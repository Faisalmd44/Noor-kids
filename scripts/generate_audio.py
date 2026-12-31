#!/usr/bin/env python3
"""
Generate Noor Kids audio clips into public/audio/ with two providers:

  * ElevenLabs `eleven_multilingual_v2`: warm, expressive narration for English / Hindi (and
    Hinglish, which plays the Hindi files) in buddy/, stories/ and duas/meaning/.
  * edge-tts (Microsoft neural voices, free): every Arabic clip (letters, example words, duas,
    surahs, phrases) and anything ElevenLabs is not used for.

Arabic is never sent to ElevenLabs. letters/ and surahs/ keep their file names so real Qari
recordings can replace them at any time.

    pip install edge-tts==7.4.3
    export ELEVENLABS_API_KEY=...            # optional; without it everything uses edge-tts
    export ELEVENLABS_VOICE_ID=...           # optional; default: a warm, friendly premade voice

    python scripts/generate_audio.py --dry-run                       # what would run, and character cost
    python scripts/generate_audio.py --provider elevenlabs --category buddy,stories,duas --only-missing
    python scripts/generate_audio.py --provider edge                 # free edge-tts only

Rules that protect your files and your ElevenLabs credits:
  * A file this script did not write (a human recording) is never touched.
  * A clip is never downgraded: an edge-tts run does not replace an ElevenLabs clip with the same text.
  * --only-missing: only clips that have no file from the chosen provider yet. Clips that are already
    done are skipped even if their text or settings changed.
  * --max-chars caps ElevenLabs characters per run (default: what is left on your plan, if readable).
  * When ElevenLabs reports the quota is used up, the run stops cleanly: completed clips are saved,
    the rest keep their edge-tts audio, and the next run continues where this one stopped.
"""
from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import os
import re
import subprocess
import sys
import unicodedata
import urllib.error
import urllib.request
from dataclasses import dataclass
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO = ROOT / "public" / "audio"
STATE_FILE = AUDIO / ".generated.json"
AUDIO_EXTS = (".mp3", ".m4a", ".ogg", ".wav")

# ---------------------------------------------------------------------------------------------
# Providers
# ---------------------------------------------------------------------------------------------
# Arabic voice for letters, example words, duas and phrases (surah clips keep their own voice and
# real Qari recordings are never touched). Saudi MSA voice: reads full tashkeel cleanly and pronounces
# ج as "j", which matters for Qaida. Override with ARABIC_VOICE (e.g. ar-EG-SalmaNeural); compare
# candidates with --compare-arabic.
ARABIC_VOICE = os.environ.get("ARABIC_VOICE", "").strip() or "ar-SA-HamedNeural"
ARABIC_KINDS = {"letter", "example", "dua", "phrase"}
ARABIC_CANDIDATES = [
    "ar-SA-HamedNeural",
    "ar-SA-ZariyahNeural",
    "ar-EG-SalmaNeural",
    "ar-EG-ShakirNeural",
    "ar-AE-FatimaNeural",
    "ar-JO-SanaNeural",
    "ar-SY-AmanyNeural",
    "ar-KW-NouraNeural",
]

EDGE_VOICES = {
    "ar": "ar-SA-ZariyahNeural",  # surahs/kursi phrase clips (unchanged)
    "en": "en-IN-NeerjaNeural",
    "hi": "hi-IN-SwaraNeural",  # also used for Hinglish (the app plays the Hindi files)
    "ur": "ur-PK-UzmaNeural",
}

# (rate, pitch) per clip kind for edge-tts: a little slower and softer sounds warmer for children.
EDGE_PROSODY = {
    "buddy": ("-4%", "+3Hz"),
    "letter": ("-10%", "+0Hz"),
    "example": ("-10%", "+0Hz"),
    "ayah": ("-20%", "+0Hz"),
    "dua": ("-10%", "+0Hz"),
    "phrase": ("-10%", "+0Hz"),
    "meaning": ("-8%", "-1Hz"),
    "story": ("-10%", "-1Hz"),
    "ayah-meaning": ("-8%", "-1Hz"),
    "step": ("-8%", "-1Hz"),
    "adab": ("-8%", "-1Hz"),
    "quiz": ("-6%", "+0Hz"),
    "special": ("-8%", "-1Hz"),
}


def edge_voice(lang: str, kind: str) -> str:
    return ARABIC_VOICE if lang == "ar" and kind in ARABIC_KINDS else EDGE_VOICES[lang]

ELEVEN_MODEL = "eleven_multilingual_v2"
ELEVEN_API = os.environ.get("ELEVENLABS_API_BASE", "https://api.elevenlabs.io").rstrip("/")
# Matilda, an ElevenLabs premade voice described as warm and friendly. Override with ELEVENLABS_VOICE_ID.
ELEVEN_DEFAULT_VOICE = "XrExE9yKIg1WjnnlVkGX"
ELEVEN_FORMAT = "mp3_44100_64"  # small files, available on the free tier
# Only spoken-language narration goes to ElevenLabs. Arabic content never does.
ELEVEN_KINDS = {"buddy", "story", "meaning", "ayah-meaning", "step", "adab", "quiz", "special"}
# Urdu is not one of eleven_multilingual_v2's supported languages, so it stays on edge-tts unless enabled.
ELEVEN_DEFAULT_LANGS = ("en", "hi")
ELEVEN_SETTINGS = {
    # Lower stability = more expressive; buddy lines a touch livelier, stories a touch calmer.
    "buddy": {"stability": 0.40, "similarity_boost": 0.75, "style": 0.35, "use_speaker_boost": True, "speed": 0.95},
    "story": {"stability": 0.45, "similarity_boost": 0.75, "style": 0.25, "use_speaker_boost": True, "speed": 0.9},
    "meaning": {"stability": 0.45, "similarity_boost": 0.75, "style": 0.2, "use_speaker_boost": True, "speed": 0.9},
}
for _k in ("ayah-meaning", "step", "adab", "special"):
    ELEVEN_SETTINGS[_k] = ELEVEN_SETTINGS["meaning"]
ELEVEN_SETTINGS["quiz"] = {"stability": 0.42, "similarity_boost": 0.75, "style": 0.3, "use_speaker_boost": True, "speed": 0.95}

# Quality rank: a clip is never replaced by a lower-ranked provider when its text is unchanged.
RANK = {"edge": 1, "elevenlabs": 2}
# Real recitations fetched by scripts/fetch_qari.py. This script never overwrites or deletes them.
PROTECTED_PROVIDERS = {"qari"}

# ---------------------------------------------------------------------------------------------
# Text preparation so Islamic words are pronounced properly by each voice.
# ---------------------------------------------------------------------------------------------
SALAWAT = {
    "ar": "صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ",
    "en": "sallallaahu alaihi wa sallam",
    "hi": "सल्लल्लाहु अलैहि वसल्लम",
    "ur": "صلی اللہ علیہ وسلم",
}
HONORIFICS = {
    "en": [(r"\(AS\)", ", alaihis salaam,"), (r"\(RA\)", ", radiyallaahu anhu,")],
    "hi": [(r"\(अ\.स\.\)", "अलैहिस्सलाम"), (r"\(र\.अ\.\)", "रज़ियल्लाहु अन्हु")],
    "ur": [(r"\(AS\)", "علیہ السلام")],
}
# Respellings for edge-tts English. ElevenLabs reads these words naturally, so it only gets a few.
EN_RESPELL_EDGE = [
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
EN_RESPELL_ELEVEN = [
    (r"MashaAllah", "Masha Allah"),
    (r"SubhanAllah", "Subhan Allah"),
    (r"InshaAllah", "Insha Allah"),
    (r"Shabash", "Shaabaash"),
    (r"Yarḥamukallāh", "Yarhamuk-Allah"),
]
AR_STRIP = re.compile("[\u06d6-\u06ed\u0640\u06dd\u06de\u08d3-\u08e1]")


def strip_latin_diacritics(text: str) -> str:
    text = text.replace("ʿ", "").replace("ʾ", "").replace("‘", "'").replace("’", "'")
    decomposed = unicodedata.normalize("NFD", text)
    return unicodedata.normalize("NFC", "".join(c for c in decomposed if not unicodedata.combining(c)))


def prepare(text: str, lang: str, provider: str = "edge") -> str:
    text = unicodedata.normalize("NFC", text).replace("ﷺ", f" {SALAWAT[lang]} ").replace("…", ".")
    for pat, rep in HONORIFICS.get(lang, []):
        text = re.sub(pat, rep, text)
    if lang == "ar":
        text = AR_STRIP.sub("", text)
    elif lang == "en":
        for pat, rep in EN_RESPELL_ELEVEN if provider == "elevenlabs" else EN_RESPELL_EDGE:
            text = re.sub(rf"(?<![\w]){pat}(?![\w])", rep, text, flags=re.IGNORECASE)
        text = strip_latin_diacritics(text)
    text = re.sub(r"\s+([,.!?،۔])", r"\1", text)
    text = re.sub(r",\s*,", ",", text)
    return re.sub(r"\s{2,}", " ", text).strip()


# ---------------------------------------------------------------------------------------------
# Jobs and state
# ---------------------------------------------------------------------------------------------
@dataclass
class Task:
    key: str
    kind: str
    lang: str
    provider: str
    voice: str
    text: str  # prepared text
    text_hash: str  # content identity (independent of provider)
    render_hash: str  # provider + voice + settings
    reason: str


def sha1(data: bytes | str) -> str:
    return hashlib.sha1(data.encode() if isinstance(data, str) else data).hexdigest()


def load_jobs() -> list[dict]:
    out = subprocess.run(
        ["node", str(ROOT / "scripts" / "audio-jobs.mjs"), "--json"], capture_output=True, text=True, check=True, cwd=ROOT
    )
    return json.loads(out.stdout)


def load_state(jobs: list[dict]) -> dict:
    state: dict = json.loads(STATE_FILE.read_text()) if STATE_FILE.exists() else {}
    # Migrate entries written by the first version of this script (edge-tts only, combined hash).
    by_key = {j["key"]: j for j in jobs}
    for key, e in state.items():
        if "provider" in e:
            continue  # includes "qari" entries
        e["provider"] = "edge"
        j = by_key.get(key)
        if j:
            rate, pitch = EDGE_PROSODY[j["kind"]]
            text = prepare(j["text"], j["lang"], "edge")
            legacy = sha1(f"1|{e.get('voice')}|{rate}|{pitch}|{text}")
            if legacy == e.get("hash"):
                e["text_hash"] = sha1(f"{j['lang']}|{j['text']}")
                e["render_hash"] = sha1(f"edge|{e.get('voice')}|{rate}|{pitch}")
        e.pop("hash", None)
    return state


def human_file(key: str, state: dict) -> Path | None:
    """An audio file for this key that the generator did not write (or that was replaced since),
    or a Qari recitation fetched by scripts/fetch_qari.py."""
    entry = state.get(key)
    if entry and entry.get("provider") in PROTECTED_PROVIDERS and (AUDIO / f"{key}.mp3").exists():
        return AUDIO / f"{key}.mp3"
    for ext in AUDIO_EXTS:
        p = AUDIO / f"{key}{ext}"
        if not p.exists():
            continue
        entry = state.get(key)
        if ext == ".mp3" and entry and entry.get("file_sha1") == sha1(p.read_bytes()):
            continue
        return p
    return None


def looks_like_mp3(data: bytes) -> bool:
    return len(data) > 800 and (data[:3] == b"ID3" or (data[0] == 0xFF and (data[1] & 0xE0) == 0xE0))


# ---------------------------------------------------------------------------------------------
# Synthesis
# ---------------------------------------------------------------------------------------------
class QuotaExceeded(Exception):
    pass


class FatalElevenError(Exception):
    pass


async def edge_synth(text: str, voice: str, kind: str, retries: int = 4) -> bytes:
    import edge_tts  # imported lazily: not needed for --dry-run or ElevenLabs-only runs

    rate, pitch = EDGE_PROSODY[kind]
    delay = 2.0
    for attempt in range(1, retries + 1):
        try:
            chunks = [m["data"] async for m in edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).stream() if m["type"] == "audio"]
            data = b"".join(chunks)
            if looks_like_mp3(data):
                return data
            raise RuntimeError(f"empty or invalid audio ({len(data)} bytes)")
        except Exception as e:  # noqa: BLE001 - network errors vary
            if attempt == retries:
                raise
            print(f"    edge retry {attempt}/{retries - 1}: {e}", file=sys.stderr)
            await asyncio.sleep(delay)
            delay *= 2
    raise AssertionError("unreachable")


def _eleven_request(path: str, api_key: str, body: dict | None = None, timeout: int = 120) -> tuple[int, bytes]:
    req = urllib.request.Request(
        ELEVEN_API + path,
        data=json.dumps(body).encode() if body is not None else None,
        method="POST" if body is not None else "GET",
        headers={"xi-api-key": api_key, "Content-Type": "application/json", "Accept": "audio/mpeg, application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:  # noqa: S310 - fixed https host
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.read()


def _error_detail(raw: bytes) -> tuple[str, str]:
    try:
        d = json.loads(raw).get("detail", {})
        if isinstance(d, dict):
            return str(d.get("status", "")), str(d.get("message", ""))
        return "", str(d)
    except Exception:  # noqa: BLE001
        return "", raw[:200].decode(errors="replace")


async def eleven_synth(text: str, voice: str, kind: str, api_key: str, retries: int = 5) -> bytes:
    body = {"text": text, "model_id": ELEVEN_MODEL, "voice_settings": ELEVEN_SETTINGS[kind]}
    path = f"/v1/text-to-speech/{voice}?output_format={ELEVEN_FORMAT}"
    delay = 3.0
    for attempt in range(1, retries + 1):
        status, raw = await asyncio.to_thread(_eleven_request, path, api_key, body)
        if status == 200 and looks_like_mp3(raw):
            return raw
        code, msg = _error_detail(raw)
        if code == "quota_exceeded" or "quota" in msg.lower() or "credits" in msg.lower():
            raise QuotaExceeded(msg or code)
        if status in (401, 403) or code in ("invalid_api_key", "voice_not_found", "missing_permissions"):
            raise FatalElevenError(f"HTTP {status} {code}: {msg}")
        if status == 400:
            raise RuntimeError(f"HTTP 400 {code}: {msg}")
        if attempt == retries:
            raise RuntimeError(f"HTTP {status} {code}: {msg}")
        # 429 (too many concurrent requests / rate limit) and 5xx: back off and retry.
        print(f"    elevenlabs retry {attempt}/{retries - 1} after HTTP {status} {code}", file=sys.stderr)
        await asyncio.sleep(delay)
        delay *= 2
    raise AssertionError("unreachable")


def eleven_chars_left(api_key: str) -> int | None:
    """Characters left on the plan, or None if the key cannot read the subscription."""
    try:
        status, raw = _eleven_request("/v1/user/subscription", api_key, timeout=20)
        if status != 200:
            return None
        d = json.loads(raw)
        return max(0, int(d["character_limit"]) - int(d["character_count"]))
    except Exception:  # noqa: BLE001
        return None


# ---------------------------------------------------------------------------------------------
# Planning
# ---------------------------------------------------------------------------------------------
CATEGORY_ALIASES = {"story": "stories", "letter": "letters", "surah": "surahs", "dua": "duas", "phrase": "phrases"}
# ElevenLabs order when credits are limited: Noor's voice first, then dua meanings, then stories.
ELEVEN_PRIORITY = {"buddy": 0, "meaning": 1, "quiz": 2, "adab": 3, "step": 4, "ayah-meaning": 5, "special": 6, "story": 7}


def choose_provider(job: dict, mode: str, eleven_ok: bool, eleven_langs: set[str]) -> str | None:
    eligible = job["kind"] in ELEVEN_KINDS and job["lang"] in eleven_langs
    if mode == "edge":
        return "edge"
    if mode == "elevenlabs":
        return "elevenlabs" if eligible else None  # non-eligible clips are left alone in this mode
    return "elevenlabs" if eligible and eleven_ok else "edge"


def plan(jobs, state, args, eleven_ok, eleven_langs, voices) -> tuple[list[Task], dict]:
    stats = {"human": 0, "done": 0, "kept_better": 0, "stale_kept": 0, "not_selected": 0}
    tasks: list[Task] = []
    for j in jobs:
        provider = choose_provider(j, args.provider, eleven_ok, eleven_langs)
        if provider is None:
            stats["not_selected"] += 1
            continue
        if provider == "edge":
            voice = edge_voice(j["lang"], j["kind"])
            rate, pitch = EDGE_PROSODY[j["kind"]]
            render = sha1(f"edge|{voice}|{rate}|{pitch}")
        else:
            voice = voices.get(j["lang"], voices["default"])
            render = sha1(f"elevenlabs|{ELEVEN_MODEL}|{voice}|{ELEVEN_FORMAT}|{json.dumps(ELEVEN_SETTINGS[j['kind']], sort_keys=True)}")
        text = prepare(j["text"], j["lang"], provider)
        text_hash = sha1(f"{j['lang']}|{j['text']}")
        task = Task(j["key"], j["kind"], j["lang"], provider, voice, text, text_hash, render, "")

        if human_file(j["key"], state):
            stats["human"] += 1
            continue
        e = state.get(j["key"])
        exists = (AUDIO / f"{j['key']}.mp3").exists()
        if not exists or not e:
            task.reason = "missing"
        elif args.force:
            task.reason = "forced"
        elif RANK[provider] < RANK[e["provider"]]:
            # Never downgrade, unless the text changed (wrong audio is worse than a cheaper voice).
            if e.get("text_hash") == text_hash or args.only_missing:
                stats["kept_better"] += 1
                continue
            task.reason = "text changed"
        elif RANK[provider] > RANK[e["provider"]]:
            task.reason = f"upgrade from {e['provider']}"
        elif args.only_missing:
            if e.get("text_hash") != text_hash:
                stats["stale_kept"] += 1
            else:
                stats["done"] += 1
            continue
        elif e.get("text_hash") != text_hash:
            task.reason = "text changed"
        elif e.get("render_hash") != render:
            task.reason = "voice/settings changed"
        else:
            stats["done"] += 1
            continue
        tasks.append(task)
    return tasks, stats


# ---------------------------------------------------------------------------------------------


COMPARE_KEYS = ["letters/jim", "letters/ain", "letters/examples/qaf", "duas/sleeping", "duas/travelling", "phrases/salah-09"]


async def compare_arabic(voices: list[str]) -> int:
    """Same samples in every candidate voice, into audio-samples/<voice>/, for listening side by side."""
    jobs = {j["key"]: j for j in load_jobs()}
    out = ROOT / "audio-samples"
    failures = 0
    for voice in voices:
        for key in COMPARE_KEYS:
            j = jobs[key]
            try:
                data = await edge_synth(prepare(j["text"], "ar"), voice, j["kind"])
            except Exception as e:  # noqa: BLE001
                failures += 1
                print(f"  FAILED {voice} {key}: {e}", file=sys.stderr)
                continue
            p = out / voice / f"{key.replace('/', '_')}.mp3"
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_bytes(data)
        print(f"  {voice}: done")
    print(f"Samples in {out.relative_to(ROOT)}/ ({len(voices)} voices x {len(COMPARE_KEYS)} clips). "
          "Pick one and set ARABIC_VOICE (workflow input arabic_voice).")
    if failures:
        print(f"{failures} sample(s) failed (service hiccup); the other samples are still usable.", file=sys.stderr)
    return 0


async def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--provider", choices=["auto", "edge", "elevenlabs"], default="auto",
                    help="auto (default): ElevenLabs for eligible narration when ELEVENLABS_API_KEY is set, edge-tts for the rest; "
                         "elevenlabs: only the ElevenLabs-eligible clips; edge: edge-tts only")
    ap.add_argument("--category", "--only", dest="category",
                    help="comma-separated folders: buddy,stories,duas,letters,surahs,phrases")
    ap.add_argument("--only-missing", action="store_true",
                    help="skip every clip that already has a file from the chosen provider, even if its text changed")
    ap.add_argument("--max-chars", type=int, default=None,
                    help="ElevenLabs character budget for this run (default: characters left on the plan, if readable)")
    ap.add_argument("--elevenlabs-langs", default=os.environ.get("ELEVENLABS_LANGS", ",".join(ELEVEN_DEFAULT_LANGS)),
                    help="languages sent to ElevenLabs (default en,hi; add ur to try Urdu)")
    ap.add_argument("--force", action="store_true", help="regenerate selected clips this script created")
    ap.add_argument("--dry-run", action="store_true", help="show the plan and ElevenLabs character cost; generate nothing")
    ap.add_argument("--concurrency", type=int, default=6, help="parallel edge-tts requests")
    ap.add_argument("--eleven-concurrency", type=int, default=2, help="parallel ElevenLabs requests (free tier allows 2)")
    ap.add_argument("--allow-failures", action="store_true", help="exit 0 even if some clips failed")
    ap.add_argument("--show-text", action="store_true", help="print the prepared text of each planned clip")
    ap.add_argument("--compare-arabic", nargs="?", const=",".join(ARABIC_CANDIDATES), metavar="VOICES",
                    help="write the same sample clips with several Arabic voices to audio-samples/ to listen and compare")
    args = ap.parse_args()

    if args.compare_arabic:
        return await compare_arabic([v.strip() for v in args.compare_arabic.split(",") if v.strip()])

    api_key = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    voices = {"default": os.environ.get("ELEVENLABS_VOICE_ID", "").strip() or ELEVEN_DEFAULT_VOICE}
    for lang in ("en", "hi", "ur"):  # optional per-language voices, e.g. ELEVENLABS_VOICE_ID_HI
        v = os.environ.get(f"ELEVENLABS_VOICE_ID_{lang.upper()}", "").strip()
        if v:
            voices[lang] = v
    eleven_langs = {x.strip() for x in args.elevenlabs_langs.split(",") if x.strip()}
    if args.provider == "elevenlabs" and not api_key:
        print("ELEVENLABS_API_KEY is not set. Add it as a repository secret (or export it locally).", file=sys.stderr)
        return 2

    jobs = load_jobs()
    if args.category:
        # A category is a top folder (buddy, quiz, …) or any path prefix (surahs/meaning, duas/meaning/en).
        wanted = [CATEGORY_ALIASES.get(c.strip(), c.strip()).strip("/") for c in args.category.split(",") if c.strip()]
        match = lambda key, c: key == c or key.startswith(c + "/")  # noqa: E731
        unknown = [c for c in wanted if not any(match(j["key"], c) for j in jobs)]
        if unknown:
            print(f"Unknown category: {', '.join(unknown)}", file=sys.stderr)
            return 2
        jobs = [j for j in jobs if any(match(j["key"], c) for c in wanted)]

    state = load_state(load_jobs())
    tasks, stats = plan(jobs, state, args, bool(api_key), eleven_langs, voices)
    edge_tasks = [t for t in tasks if t.provider == "edge"]
    eleven_tasks = sorted((t for t in tasks if t.provider == "elevenlabs"), key=lambda t: (ELEVEN_PRIORITY[t.kind], t.key))

    # Character budget for ElevenLabs.
    budget = args.max_chars
    if eleven_tasks and budget is None and api_key and not args.dry_run:
        budget = eleven_chars_left(api_key)
        if budget is not None:
            print(f"ElevenLabs: {budget} characters left on the plan.")
    deferred: list[Task] = []
    if budget is not None:
        used, kept = 0, []
        for t in eleven_tasks:
            if used + len(t.text) <= budget:
                kept.append(t)
                used += len(t.text)
            else:
                deferred.append(t)
        eleven_tasks = kept

    eleven_chars = sum(len(t.text) for t in eleven_tasks)
    print(
        f"{len(jobs)} clips selected: {stats['done']} done, {stats['human']} human/Qari recordings kept, "
        f"{stats['kept_better']} better-quality clips kept, {stats['stale_kept']} changed but skipped (--only-missing), "
        f"{stats['not_selected']} not handled by this provider."
    )
    print(f"To generate: {len(edge_tasks)} with edge-tts, {len(eleven_tasks)} with ElevenLabs ({eleven_chars} characters).")
    if deferred:
        print(f"Deferred (over the character budget): {len(deferred)} clips, {sum(len(t.text) for t in deferred)} characters. "
              "Run again when credits renew; existing audio is kept meanwhile.")
    if args.show_text or args.dry_run:
        for t in edge_tasks + eleven_tasks:
            line = f"  {t.provider:10} {t.key}.mp3  [{t.voice}] ({t.reason})"
            print(line + (f"\n             {t.text}" if args.show_text else ""))
    if args.dry_run:
        return 0

    failures: list[str] = []
    quota_hit = False
    fatal: str | None = None
    done = {"edge": 0, "elevenlabs": 0}
    total = len(edge_tasks) + len(eleven_tasks)

    def save(t: Task, data: bytes):
        target = AUDIO / f"{t.key}.mp3"
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
        state[t.key] = {
            "provider": t.provider,
            "voice": t.voice,
            "text_hash": t.text_hash,
            "render_hash": t.render_hash,
            "file_sha1": sha1(data),
        }
        done[t.provider] += 1
        n = done["edge"] + done["elevenlabs"]
        if n % 25 == 0 or n == total:
            print(f"  {n}/{total}")
        if n % 20 == 0:  # save progress so an interrupted run never pays twice
            write_state()

    def write_state():
        STATE_FILE.write_text(json.dumps(dict(sorted(state.items())), indent=1, ensure_ascii=False) + "\n")

    async def run_edge(t: Task, sem: asyncio.Semaphore):
        async with sem:
            try:
                save(t, await edge_synth(t.text, t.voice, t.kind))
            except Exception as e:  # noqa: BLE001
                failures.append(t.key)
                print(f"  FAILED {t.key}: {e}", file=sys.stderr)

    async def run_eleven(t: Task, sem: asyncio.Semaphore):
        nonlocal quota_hit, fatal
        async with sem:
            if quota_hit or fatal:
                return
            try:
                save(t, await eleven_synth(t.text, t.voice, t.kind, api_key))
            except QuotaExceeded as e:
                if not quota_hit:
                    print(f"  ElevenLabs quota reached ({e}). Stopping ElevenLabs requests.", file=sys.stderr)
                quota_hit = True
            except FatalElevenError as e:
                if not fatal:
                    print(f"  ElevenLabs error: {e}. Stopping ElevenLabs requests.", file=sys.stderr)
                fatal = str(e)
            except Exception as e:  # noqa: BLE001
                failures.append(t.key)
                print(f"  FAILED {t.key}: {e}", file=sys.stderr)

    edge_sem = asyncio.Semaphore(max(1, args.concurrency))
    eleven_sem = asyncio.Semaphore(max(1, args.eleven_concurrency))
    try:
        await asyncio.gather(*(run_edge(t, edge_sem) for t in edge_tasks), *(run_eleven(t, eleven_sem) for t in eleven_tasks))
        # In auto mode, clips ElevenLabs could not make and that have no audio at all get edge-tts audio.
        if args.provider == "auto":
            gaps = [t for t in eleven_tasks + deferred if not (AUDIO / f"{t.key}.mp3").exists()]
            if gaps:
                print(f"  {len(gaps)} clip(s) without audio: filling them with edge-tts for now.")
                fill = []
                for t in gaps:
                    voice = edge_voice(t.lang, t.kind)
                    rate, pitch = EDGE_PROSODY[t.kind]
                    fill.append(Task(t.key, t.kind, t.lang, "edge", voice, prepare(next(j["text"] for j in jobs if j["key"] == t.key), t.lang, "edge"),
                                     t.text_hash, sha1(f"edge|{voice}|{rate}|{pitch}"), "fallback"))
                total += len(fill)
                await asyncio.gather(*(run_edge(t, edge_sem) for t in fill))
    finally:
        # Remove generated clips whose content no longer exists (never touches human recordings).
        valid = {j["key"] for j in load_jobs()}
        for key in [k for k in state if k not in valid and state[k].get("provider") not in PROTECTED_PROVIDERS]:
            p = AUDIO / f"{key}.mp3"
            if p.exists() and sha1(p.read_bytes()) == state[key].get("file_sha1"):
                p.unlink()
                print(f"  removed stale {key}.mp3")
            del state[key]
        write_state()

    left = len(eleven_tasks) - done["elevenlabs"] - sum(1 for t in eleven_tasks if t.key in failures)
    print(f"Generated {done['edge']} edge-tts and {done['elevenlabs']} ElevenLabs clip(s); {len(failures)} failed.")
    if quota_hit or deferred:
        print(f"ElevenLabs: {left + len(deferred)} clip(s) still to upgrade; they keep their current audio. "
              "Run again (with --only-missing) after your credits renew.")
    if fatal:
        print(f"ElevenLabs could not be used: {fatal}", file=sys.stderr)
        return 1
    return 1 if failures and not args.allow_failures else 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
