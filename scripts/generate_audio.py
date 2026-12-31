#!/usr/bin/env python3
"""
Generate every Noor Kids audio clip as a neural-voice MP3 with edge-tts.

    pip install edge-tts==7.4.3
    python scripts/generate_audio.py               # generate missing / changed clips
    python scripts/generate_audio.py --only buddy,letters
    python scripts/generate_audio.py --force       # regenerate all generated clips
    python scripts/generate_audio.py --dry-run     # show what would be generated

The clip list comes from the app content (`node scripts/audio-jobs.mjs --json`), so file names
always match what src/lib/audioService.ts looks for.

Human recordings are safe: a file is only (re)written if it does not exist, or if this script
created it and it is still byte-for-byte what the script wrote (tracked in public/audio/.generated.json).
"""
from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO = ROOT / "public" / "audio"
STATE_FILE = AUDIO / ".generated.json"
AUDIO_EXTS = (".mp3", ".m4a", ".ogg", ".wav")
FORMAT_VERSION = 1  # bump to regenerate everything after changing text preparation

# ---------------------------------------------------------------------------------------------
# Voices. Arabic content is always Arabic script (with tashkeel) read by an Arabic voice.
# ---------------------------------------------------------------------------------------------
VOICES = {
    "ar": "ar-SA-ZariyahNeural",
    "en": "en-IN-NeerjaNeural",
    "hi": "hi-IN-SwaraNeural",  # also used for Hinglish (the app plays the Hindi files)
    "ur": "ur-PK-UzmaNeural",
}

# (rate, pitch) per clip kind: slower and slightly softer than default sounds warmer for children.
PROSODY = {
    "buddy": ("-4%", "+3Hz"),
    "letter": ("-12%", "+0Hz"),
    "example": ("-12%", "+0Hz"),
    "ayah": ("-20%", "+0Hz"),
    "dua": ("-16%", "+0Hz"),
    "phrase": ("-14%", "+0Hz"),
    "meaning": ("-8%", "-1Hz"),
    "story": ("-10%", "-1Hz"),
}

# ---------------------------------------------------------------------------------------------
# Text preparation so Islamic words are pronounced properly by each voice.
# ---------------------------------------------------------------------------------------------
SALAWAT = {
    "ar": "صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ",
    "en": "sallallaahu alaihi wa sallam",
    "hi": "सल्लल्लाहु अलैहि वसल्लम",
    "ur": "صلی اللہ علیہ وسلم",
}

# English-voice respellings (applied as whole words, case-insensitive).
EN_RESPELL = [
    (r"\(AS\)", ", alaihis salaam,"),
    (r"\(RA\)", ", radiyallaahu anhu,"),
    (r"Assalamu Alaikum", "Assalaamu alaikum"),
    (r"Assal[aā]mu ʿ?alaykum", "Assalaamu alaikum"),
    (r"MashaAllah", "Maa shaa Allaah"),
    (r"SubhanAllah", "Subhaan Allaah"),
    (r"Alhamdulillah", "Alhamdu lillaah"),
    (r"InshaAllah", "In shaa Allaah"),
    (r"Bismillah", "Bismillaah"),
    (r"JazakAllahu Khayran", "Jazaakallaahu khairan"),
    (r"Yarḥamukallāh", "Yar-hamuk-allaah"),
    (r"Shabash", "Shaabaash"),
    (r"Allah", "Allaah"),
    (r"Quran", "Qur-aan"),
    (r"Qur'an", "Qur-aan"),
    (r"Ramzan", "Ramzaan"),
    (r"Ramadan", "Ramadaan"),
    (r"wudu", "wuzoo"),
    (r"Salah", "Salaah"),
    (r"sajdah", "sajdaa"),
    (r"Makkah", "Makkaa"),
    (r"Madinah", "Madeenaa"),
    (r"Muharram", "Muharram"),
    (r"Ashura", "Aashooraa"),
    (r"Eid", "Eed"),
    (r"Nuh", "Nooh"),
    (r"Yunus", "Yoonus"),
    (r"Ibrahim", "Ibraaheem"),
    (r"Musa", "Moosaa"),
]

HI_RESPELL = [
    (r"\(अ\.स\.\)", "अलैहिस्सलाम"),
    (r"\(र\.अ\.\)", "रज़ियल्लाहु अन्हु"),
]

UR_RESPELL = [
    (r"\(AS\)", "علیہ السلام"),
]

# Quranic annotation marks (small high letters, waqf signs, end-of-ayah ornaments) and tatweel.
AR_STRIP = re.compile("[\u06d6-\u06ed\u0640\u06dd\u06de\u08d3-\u08e1]")


def strip_latin_diacritics(text: str) -> str:
    text = text.replace("ʿ", "").replace("ʾ", "").replace("‘", "'").replace("’", "'")
    decomposed = unicodedata.normalize("NFD", text)
    return unicodedata.normalize("NFC", "".join(c for c in decomposed if not unicodedata.combining(c)))


def prepare(text: str, lang: str) -> str:
    text = unicodedata.normalize("NFC", text).replace("ﷺ", f" {SALAWAT[lang]} ").replace("…", ".")
    if lang == "ar":
        text = AR_STRIP.sub("", text)
    elif lang == "en":
        for pat, rep in EN_RESPELL:
            text = re.sub(rf"(?<![\w]){pat}(?![\w])" if pat[0].isalpha() else pat, rep, text, flags=re.IGNORECASE)
        text = strip_latin_diacritics(text)
    elif lang == "hi":
        for pat, rep in HI_RESPELL:
            text = re.sub(pat, rep, text)
    elif lang == "ur":
        for pat, rep in UR_RESPELL:
            text = re.sub(pat, rep, text)
    text = re.sub(r"\s+([,.!?،۔])", r"\1", text)
    text = re.sub(r",\s*,", ",", text)
    return re.sub(r"\s{2,}", " ", text).strip()


# ---------------------------------------------------------------------------------------------


def load_jobs() -> list[dict]:
    out = subprocess.run(
        ["node", str(ROOT / "scripts" / "audio-jobs.mjs"), "--json"], capture_output=True, text=True, check=True, cwd=ROOT
    )
    return json.loads(out.stdout)


def sha1(data: bytes) -> str:
    return hashlib.sha1(data).hexdigest()


def job_hash(voice: str, rate: str, pitch: str, text: str) -> str:
    return sha1(f"{FORMAT_VERSION}|{voice}|{rate}|{pitch}|{text}".encode())


def looks_like_mp3(data: bytes) -> bool:
    return len(data) > 800 and (data[:3] == b"ID3" or (data[0] == 0xFF and (data[1] & 0xE0) == 0xE0))


def human_file(key: str, state: dict) -> Path | None:
    """An audio file for this key that the generator did not write (or that was replaced since)."""
    for ext in AUDIO_EXTS:
        p = AUDIO / f"{key}{ext}"
        if not p.exists():
            continue
        entry = state.get(key)
        if ext == ".mp3" and entry and entry.get("file_sha1") == sha1(p.read_bytes()):
            continue  # ours
        return p
    return None


async def synth(text: str, voice: str, rate: str, pitch: str, retries: int = 4) -> bytes:
    import edge_tts  # imported lazily so --dry-run works without the package

    delay = 2.0
    for attempt in range(1, retries + 1):
        try:
            chunks: list[bytes] = []
            async for msg in edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).stream():
                if msg["type"] == "audio":
                    chunks.append(msg["data"])
            data = b"".join(chunks)
            if looks_like_mp3(data):
                return data
            raise RuntimeError(f"empty or invalid audio ({len(data)} bytes)")
        except Exception as e:  # noqa: BLE001 - network errors vary
            if attempt == retries:
                raise
            print(f"    retry {attempt}/{retries - 1} after error: {e}", file=sys.stderr)
            await asyncio.sleep(delay)
            delay *= 2
    raise AssertionError("unreachable")


async def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--only", help="comma-separated top folders, e.g. buddy,letters,duas,surahs,stories,phrases")
    ap.add_argument("--force", action="store_true", help="regenerate clips this script created, even if unchanged")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--concurrency", type=int, default=6)
    ap.add_argument("--allow-failures", action="store_true", help="exit 0 even if some clips failed")
    ap.add_argument("--show-text", action="store_true", help="print the prepared text for each clip")
    args = ap.parse_args()

    jobs = load_jobs()
    if args.only:
        wanted = {x.strip() for x in args.only.split(",")}
        jobs = [j for j in jobs if j["key"].split("/")[0] in wanted]

    state: dict = json.loads(STATE_FILE.read_text()) if STATE_FILE.exists() else {}
    todo, kept_human, unchanged = [], 0, 0
    for j in jobs:
        voice = VOICES[j["lang"]]
        rate, pitch = PROSODY[j["kind"]]
        text = prepare(j["text"], j["lang"])
        h = job_hash(voice, rate, pitch, text)
        if args.show_text:
            print(f"{j['key']}: [{voice}] {text}")
        if human_file(j["key"], state):
            kept_human += 1
            continue
        target = AUDIO / f"{j['key']}.mp3"
        if target.exists() and not args.force and state.get(j["key"], {}).get("hash") == h:
            unchanged += 1
            continue
        todo.append((j, voice, rate, pitch, text, h))

    print(f"{len(jobs)} clips: {unchanged} up to date, {kept_human} human recordings kept, {len(todo)} to generate.")
    if args.dry_run:
        for j, voice, *_ in todo:
            print(f"  would generate {j['key']}.mp3  [{voice}]")
        return 0

    sem = asyncio.Semaphore(max(1, args.concurrency))
    failures: list[str] = []
    done = 0

    async def work(item):
        nonlocal done
        j, voice, rate, pitch, text, h = item
        async with sem:
            try:
                data = await synth(text, voice, rate, pitch)
            except Exception as e:  # noqa: BLE001
                failures.append(j["key"])
                print(f"  FAILED {j['key']}: {e}", file=sys.stderr)
                return
        target = AUDIO / f"{j['key']}.mp3"
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
        state[j["key"]] = {"hash": h, "file_sha1": sha1(data), "voice": voice}
        done += 1
        if done % 25 == 0 or done == len(todo):
            print(f"  {done}/{len(todo)}")

    await asyncio.gather(*(work(t) for t in todo))

    # Remove generated clips whose content no longer exists (never touches human recordings).
    valid = {j["key"] for j in load_jobs()}
    for key in [k for k in state if k not in valid]:
        p = AUDIO / f"{key}.mp3"
        if p.exists() and sha1(p.read_bytes()) == state[key].get("file_sha1"):
            p.unlink()
            print(f"  removed stale {key}.mp3")
        del state[key]

    STATE_FILE.write_text(json.dumps(dict(sorted(state.items())), indent=1, ensure_ascii=False) + "\n")
    print(f"Generated {done} clip(s); {len(failures)} failed.")
    return 1 if failures and not args.allow_failures else 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
