#!/usr/bin/env python3
"""
Download real Qari recitations from EveryAyah (https://everyayah.com) into public/audio/surahs/,
using the exact file names the app already plays:

    surahs/<surah>/<NN>.mp3   one file per ayah (fatiha, ikhlas, falaq, nas, kawthar, asr, kafirun, nasr)
    surahs/kursi.mp3          Ayat-ul-Kursi (2:255). EveryAyah has it as one ayah; the app splits the text
                              into 9 phrases for reading, so the recitation is used for "Play" / "Play all"
                              and the Bedtime playlist (tapping one phrase still plays that phrase alone).

    python scripts/fetch_qari.py                         # Husary (Muallim, teaching style), default
    python scripts/fetch_qari.py --reciter alafasy
    python scripts/fetch_qari.py --dry-run

Files are recorded in public/audio/.generated.json with provider "qari", so generate_audio.py
(edge-tts / ElevenLabs) never overwrites or deletes them. Files you placed yourself (not made by
the generators) are never replaced either. Re-running with another reciter replaces earlier Qari files.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO = ROOT / "public" / "audio"
STATE_FILE = AUDIO / ".generated.json"
BASE = "https://everyayah.com/data"

RECITERS = {
    "husary-muallim": ("Husary_Muallim_128kbps", "Mahmoud Khalil Al-Husary (Muallim, teaching)"),
    "husary": ("Husary_128kbps", "Mahmoud Khalil Al-Husary"),
    "alafasy": ("Alafasy_128kbps", "Mishary Rashid Alafasy"),
    "minshawy-teacher": ("Minshawy_Teacher_128kbps", "Muhammad Siddiq Al-Minshawy (teacher)"),
}

# Ayat-ul-Kursi: Al-Baqarah 2:255, saved as the whole-"surah" file.
KURSI = {"id": "kursi", "number": 2, "first": 255, "count": 1}


def sha1(b: bytes) -> str:
    return hashlib.sha1(b).hexdigest()


def surahs_from_content() -> list[dict]:
    """[{id, number, ayahs}] straight from src/content/surahs.ts, so ids and ayah counts always match the app."""
    code = (
        "const m = await import(process.argv[1]);"
        "process.stdout.write(JSON.stringify(m.SURAHS.map(s => ({ id: s.id, number: s.number, ayahs: s.ayahs.length }))));"
    )
    out = subprocess.run(
        ["node", "--input-type=module", "-e", code, str(ROOT / "src/content/surahs.ts")],
        capture_output=True, text=True, check=True, cwd=ROOT,
    )
    return json.loads(out.stdout)


def plan() -> list[tuple[str, int, int]]:
    """(key, surah number, ayah number) for every file to fetch."""
    items = []
    for s in surahs_from_content():
        for n in range(1, s["ayahs"] + 1):
            items.append((f"surahs/{s['id']}/{n:02d}", s["number"], n))
    items.append((f"surahs/{KURSI['id']}", KURSI["number"], KURSI["first"]))
    return items


def looks_like_mp3(b: bytes) -> bool:
    return len(b) > 4000 and (b[:3] == b"ID3" or (b[0] == 0xFF and (b[1] & 0xE0) == 0xE0))


def download(url: str, retries: int = 4) -> bytes:
    delay = 2.0
    for attempt in range(1, retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "NoorKids-audio-fetch/1.0"})
            with urllib.request.urlopen(req, timeout=60) as r:  # noqa: S310 - fixed https host
                data = r.read()
            if looks_like_mp3(data):
                return data
            raise RuntimeError(f"not an MP3 ({len(data)} bytes)")
        except (urllib.error.URLError, TimeoutError, RuntimeError) as e:
            if isinstance(e, urllib.error.HTTPError) and e.code == 404:
                raise RuntimeError("404 not found (check the reciter folder)") from e
            if attempt == retries:
                raise
            print(f"    retry {attempt}/{retries - 1}: {e}", file=sys.stderr)
            time.sleep(delay)
            delay *= 2
    raise AssertionError("unreachable")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--reciter", choices=sorted(RECITERS), default="husary-muallim")
    ap.add_argument("--force", action="store_true", help="re-download Qari files even if already fetched for this reciter")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    folder, name = RECITERS[args.reciter]
    state: dict = json.loads(STATE_FILE.read_text()) if STATE_FILE.exists() else {}
    todo, kept_human, done = [], 0, 0
    for key, surah, ayah in plan():
        path = AUDIO / f"{key}.mp3"
        e = state.get(key)
        ours = e is not None and path.exists() and e.get("file_sha1") == sha1(path.read_bytes())
        if path.exists() and not ours:
            kept_human += 1  # placed by hand: never replaced
            continue
        if ours and e.get("provider") == "qari" and e.get("reciter") == folder and not args.force:
            done += 1
            continue
        todo.append((key, f"{BASE}/{folder}/{surah:03d}{ayah:03d}.mp3", path))

    print(f"Reciter: {name} ({folder}). {done} already fetched, {kept_human} hand-placed files kept, {len(todo)} to download.")
    if args.dry_run:
        for key, url, _ in todo:
            print(f"  {key}.mp3  <- {url}")
        return 0

    failures = []
    for i, (key, url, path) in enumerate(todo, 1):
        try:
            data = download(url)
        except Exception as e:  # noqa: BLE001
            failures.append(key)
            print(f"  FAILED {key}: {e}", file=sys.stderr)
            continue
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
        state[key] = {"provider": "qari", "reciter": folder, "source": url, "file_sha1": sha1(data)}
        if i % 10 == 0 or i == len(todo):
            print(f"  {i}/{len(todo)}")
        time.sleep(0.2)  # be gentle with a free service

    STATE_FILE.write_text(json.dumps(dict(sorted(state.items())), indent=1, ensure_ascii=False) + "\n")
    print(f"Downloaded {len(todo) - len(failures)} recitation(s); {len(failures)} failed.")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
