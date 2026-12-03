"""Build Remotion data + concatenated VO for unbranded mindset video 1."""

from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path

from imageio_ffmpeg import get_ffmpeg_exe
from mutagen.mp3 import MP3

AUDIO_DIR = Path(r"D:\Work\General-Mindset-Videos\unbranded\audio\01-choose-your-first-offer")
SCRIPT_PATH = Path(r"D:\Work\General-Mindset-Videos\unbranded\scripts\01-choose-your-first-offer.md")
REMOTION = Path(r"c:\Users\Admin\Desktop\nullping\training-video-system\nullping-cash-videos\remotion")
PUBLIC_AUDIO = REMOTION / "public" / "vo-mindset1.mp3"
DATA_JSON = REMOTION / "src" / "data" / "mindset1.json"
OUT_COPY = Path(r"D:\Work\General-Mindset-Videos\unbranded\01-choose-your-first-offer\vo-mindset1.mp3")

SLIDES = [
    {
        "type": "intro",
        "num": "1",
        "title": ["CHOOSE YOUR", "FIRST OFFER"],
        "sub": "A clear starting point",
    },
    {
        "type": "title",
        "kicker": "THE DECISION",
        "headline": "Not the perfect offer.",
        "sub": "One you can explain without hiding behind buzzwords.",
    },
    {
        "type": "title",
        "kicker": "RULE 1",
        "headline": "Stand behind it.",
        "sub": "Understand the limits. Describe the value honestly.",
    },
    {
        "type": "title",
        "kicker": "RULE 2",
        "headline": "Reduce it\nto evidence.",
        "sub": "A real source. Clear terms. A defined audience.",
    },
    {
        "type": "title",
        "kicker": "RULE 3",
        "headline": "Give it\na time box.",
        "sub": "Endless research can protect you from deciding at all.",
    },
    {
        "type": "title",
        "kicker": "EXAMPLE",
        "headline": "Maria chooses\nthe clear one.",
        "sub": "Impressive language lost. Vague audience lost. Verifiable details won.",
    },
    {
        "type": "title",
        "kicker": "WHAT THAT LIST MEANS",
        "headline": "A first choice\nis a test.",
        "sub": "Not a lifetime commitment. A clean starting point.",
    },
    {
        "type": "title",
        "kicker": "WATCH FOR THIS",
        "headline": "Comparison is\nnot progress.",
        "sub": "Another tab postpones the risk of choosing.",
    },
    {
        "type": "title",
        "kicker": "KEEP THEM SEPARATE",
        "headline": "Source.\nDestination.",
        "sub": "One explains the offer. One is where a visitor takes action.",
    },
    {
        "type": "title",
        "kicker": "THE HIDDEN TEST",
        "headline": "The first offer\ntests you too.",
        "sub": "Avoiding. Over-editing. Promising too much.",
    },
    {
        "type": "steps",
        "kicker": "YOUR ACTION TODAY",
        "items": ["Choose one offer", "Write one sentence", "Record three questions"],
        "sub": "Then stop comparing for the day.",
    },
    {
        "type": "end",
        "headline": "Evidence in progress,\nnot a prediction.",
        "sub": "One clear test beats another evening of searching.",
    },
]


def paragraphs(path: Path) -> list[str]:
    blocks = re.split(r"\r?\n\s*\r?\n", path.read_text(encoding="utf-8-sig"))
    return [block.strip() for block in blocks if block.strip()]


def clean_caption_text(text: str) -> str:
    return re.sub(r"^\[[^\]]+\]\s*", "", text).strip()


def caption_chunks(text: str, start: float, duration: float, max_chars: int = 46) -> list[dict]:
    words = clean_caption_text(text).split()
    if not words:
        return []
    groups: list[list[str]] = []
    current: list[str] = []
    for word in words:
        proposed = " ".join(current + [word])
        endp = bool(re.search(r"[.!?…]$", word))
        if current and (len(proposed) >= max_chars or len(current) >= 10):
            groups.append(current)
            current = [word]
        else:
            current.append(word)
        if endp and current:
            groups.append(current)
            current = []
    if current:
        groups.append(current)

    total_chars = sum(len(" ".join(group)) for group in groups) or 1
    chunks = []
    cursor = start
    end = start + duration
    for index, group in enumerate(groups):
        chunk_text = " ".join(group)
        portion = len(chunk_text) / total_chars
        chunk_end = end if index == len(groups) - 1 else cursor + duration * portion
        chunks.append(
            {
                "s": round(cursor, 2),
                "e": round(chunk_end, 2),
                "text": chunk_text,
            }
        )
        cursor = chunk_end
    return chunks


def main() -> None:
    files = sorted(AUDIO_DIR.glob("*.mp3"))
    script_blocks = paragraphs(SCRIPT_PATH)
    if len(files) != len(script_blocks):
        raise SystemExit(f"Audio/script mismatch: {len(files)} mp3 vs {len(script_blocks)} paragraphs")
    if len(SLIDES) != len(script_blocks):
        raise SystemExit(f"Slide/script mismatch: {len(SLIDES)} slides vs {len(script_blocks)} paragraphs")

    durations = [float(MP3(path).info.length) for path in files]
    PUBLIC_AUDIO.parent.mkdir(parents=True, exist_ok=True)
    OUT_COPY.parent.mkdir(parents=True, exist_ok=True)

    list_file = PUBLIC_AUDIO.with_suffix(".txt")
    list_file.write_text(
        "".join(f"file '{path.as_posix()}'\n" for path in files),
        encoding="utf-8",
    )
    ffmpeg = get_ffmpeg_exe()
    subprocess.run(
        [
            ffmpeg,
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(list_file),
            "-c:a",
            "libmp3lame",
            "-b:a",
            "192k",
            str(PUBLIC_AUDIO),
        ],
        check=True,
        capture_output=True,
        text=True,
    )
    list_file.unlink(missing_ok=True)
    OUT_COPY.write_bytes(PUBLIC_AUDIO.read_bytes())

    slides = []
    captions: list[dict] = []
    cursor = 0.0
    for slide, block, duration in zip(SLIDES, script_blocks, durations, strict=True):
        item = dict(slide)
        item["start"] = round(cursor, 2)
        item["end"] = round(cursor + duration, 2)
        slides.append(item)
        captions.extend(caption_chunks(block, cursor, duration))
        cursor += duration

    data = {
        "durationSec": round(cursor + 0.5, 2),
        "slides": slides,
        "captions": captions,
    }
    DATA_JSON.write_text(json.dumps(data, indent=1), encoding="utf-8")
    print(f"Wrote {PUBLIC_AUDIO} ({cursor:.1f}s)")
    print(f"Wrote {DATA_JSON} ({len(slides)} slides, {len(captions)} captions)")


if __name__ == "__main__":
    main()
