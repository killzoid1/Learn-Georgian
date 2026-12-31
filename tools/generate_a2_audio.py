#!/usr/bin/env python3
"""Batch TTS generator for Learn-Georgian v2 (A2 words, sentences, and dialogue lines).

Reads v2/audio_a2_manifest.json and generates missing MP3 files via Gemini TTS
(language ka-GE, voice Kore). Requires GEMINI_API_KEY in environment.

Usage examples:
  python3 v2/tools/generate_a2_audio.py --dry-run
  GEMINI_API_KEY=... python3 v2/tools/generate_a2_audio.py --only words
  GEMINI_API_KEY=... python3 v2/tools/generate_a2_audio.py --only sentences
  python3 v2/tools/generate_a2_audio.py --sync-flags
"""

import argparse
import base64
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT_V2 = Path(__file__).resolve().parent.parent
MANIFEST_PATH = ROOT_V2 / "audio_a2_manifest.json"
DICT_A2_PATH = ROOT_V2 / "data" / "dict_a2_extra.js"
DEFAULT_MODEL = "gemini-2.5-flash-preview-tts"
DEFAULT_VOICE = "Kore"


def is_ready_mp3(path: Path) -> bool:
    return path.is_file() and path.stat().st_size > 0


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(description="Generate v2 A2 audio MP3s with Gemini Kore TTS")
    p.add_argument("--dry-run", action="store_true", help="List missing files without calling the API")
    p.add_argument("--only", choices=["words", "sentences"], help="Generate only words or only sentences")
    p.add_argument("--sync-flags", action="store_true", help="Update hasAudio flags in data/dict_a2_extra.js from disk")
    p.add_argument("--delay", type=float, default=1.2, help="Pause between API requests in seconds (default: 1.2)")
    p.add_argument("--limit", type=int, default=0, help="Max files to generate in this run (0 = unlimited)")
    p.add_argument("--model", default=DEFAULT_MODEL, help=f"Gemini TTS model (default: {DEFAULT_MODEL})")
    p.add_argument("--voice", default=DEFAULT_VOICE, help=f"Voice name (default: {DEFAULT_VOICE})")
    return p.parse_args()


def sync_has_audio_flags() -> None:
    raw = DICT_A2_PATH.read_text(encoding="utf-8")
    m = re.search(r"window\.GEORGIAN_DICT_A2\s*=\s*(\[.*\]);", raw, re.S)
    if not m:
        raise RuntimeError(f"Could not parse window.GEORGIAN_DICT_A2 in {DICT_A2_PATH}")
    entries = json.loads(m.group(1))
    ready_count = 0
    for item in entries:
        mp3 = ROOT_V2 / "audio" / "words" / f"{item['id']}.mp3"
        exists = is_ready_mp3(mp3)
        item["hasAudio"] = exists
        if exists:
            ready_count += 1
    header = "// ==================== A2 EXTRA DICTIONARY (zero-build, no duplicates with dict_words.js) ====================\n"
    out = header + "window.GEORGIAN_DICT_A2 = " + json.dumps(entries, ensure_ascii=False, indent=2) + ";\n"
    DICT_A2_PATH.write_text(out, encoding="utf-8")
    print(f"Synced hasAudio flags: {ready_count}/{len(entries)} entries have MP3 on disk.")


def gemini_tts_to_mp3(text: str, out_path: Path, api_key: str, model: str, voice: str, ffmpeg_bin: str) -> None:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
    payload = {
        "contents": [{
            "parts": [{
                "text": f"Read aloud naturally in Georgian (ka-GE), clear learner pace, no extra commentary: {text}"
            }]
        }],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {
                        "voiceName": voice
                    }
                }
            }
        }
    }
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            body = json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        err_text = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {e.code}: {err_text[:400]}") from e

    part = body["candidates"][0]["content"]["parts"][0]
    inline = part.get("inlineData") or {}
    b64 = inline.get("data")
    mime = (inline.get("mimeType") or "audio/L16;rate=24000").lower()
    if not b64:
        raise RuntimeError("API response did not contain inlineData audio")

    raw_bytes = base64.b64decode(b64)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    if "mpeg" in mime or "mp3" in mime:
        out_path.write_bytes(raw_bytes)
        return

    with tempfile.NamedTemporaryFile(suffix=".pcm", delete=False) as tmp:
        tmp.write(raw_bytes)
        tmp_path = Path(tmp.name)

    try:
        rate_match = re.search(r"rate=(\d+)", mime)
        sample_rate = rate_match.group(1) if rate_match else "24000"
        cmd = [ffmpeg_bin, "-y", "-loglevel", "error"]
        if "l16" in mime or "pcm" in mime:
            cmd += ["-f", "s16le", "-ar", sample_rate, "-ac", "1", "-i", str(tmp_path)]
        else:
            cmd += ["-i", str(tmp_path)]
        cmd += ["-codec:a", "libmp3lame", "-q:a", "4", str(out_path)]
        subprocess.run(cmd, check=True)
    finally:
        tmp_path.unlink(missing_ok=True)


def main() -> int:
    args = parse_args()
    if args.sync_flags and not args.only and not args.dry_run:
        sync_has_audio_flags()
        return 0

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    voice = args.voice or manifest.get("voice") or DEFAULT_VOICE

    jobs = []
    if args.only in (None, "words"):
        for w in manifest.get("words", []):
            jobs.append(("words", w["id"], w["ka"], ROOT_V2 / w["file"]))
    if args.only in (None, "sentences"):
        for s in manifest.get("sentences", []):
            jobs.append(("sentences", s["id"], s["ka"], ROOT_V2 / s["file"]))

    missing = [j for j in jobs if not is_ready_mp3(j[3])]
    done_already = len(jobs) - len(missing)
    print(f"Manifest jobs: {len(jobs)} total | {done_already} ready | {len(missing)} missing")

    if args.dry_run:
        for group, jid, ka, out_path in missing[:25]:
            print(f"  [DRY-RUN] {group}/{jid}: {ka} -> {out_path.relative_to(ROOT_V2)}")
        if len(missing) > 25:
            print(f"  ... and {len(missing) - 25} more missing files")
        if args.sync_flags:
            sync_has_audio_flags()
        return 0

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print("ERROR: GEMINI_API_KEY environment variable is not set.", file=sys.stderr)
        print("Run with --dry-run to inspect missing files or export GEMINI_API_KEY first.", file=sys.stderr)
        return 1

    ffmpeg_bin = shutil.which("ffmpeg")
    if not ffmpeg_bin:
        for candidate in ("/opt/homebrew/bin/ffmpeg", "/usr/local/bin/ffmpeg"):
            if Path(candidate).is_file():
                ffmpeg_bin = candidate
                break
    if not ffmpeg_bin:
        print("ERROR: ffmpeg is required to convert Gemini PCM audio to MP3.", file=sys.stderr)
        return 1

    to_process = missing[: args.limit] if args.limit > 0 else missing
    ok_count = 0
    for idx, (group, jid, ka, out_path) in enumerate(to_process, 1):
        print(f"[{idx}/{len(to_process)}] Generating {group}/{jid}: {ka}")
        try:
            gemini_tts_to_mp3(ka, out_path, api_key, args.model, voice, ffmpeg_bin)
            ok_count += 1
        except Exception as exc:
            print(f"  FAILED {jid}: {exc}", file=sys.stderr)
            return 2
        if idx < len(to_process) and args.delay > 0:
            time.sleep(args.delay)

    print(f"Done: generated {ok_count}/{len(to_process)} MP3 files.")
    if args.sync_flags:
        sync_has_audio_flags()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
