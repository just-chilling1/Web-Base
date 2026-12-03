"""Verify the external unbranded mindset video deliverables."""

from __future__ import annotations

import json
import re
from pathlib import Path

from imageio_ffmpeg import read_frames
from mutagen.mp3 import MP3


ROOT = Path(r"D:\Work\General-Mindset-Videos\unbranded")
FORBIDDEN = re.compile(
    r"nullping|activate asset|money page|affiliate link|pinterest|cyber protection|"
    r"reseller\s*&\s*license rights|guaranteed high-ticket|instant income|"
    r"automated profits|done-for-you profit",
    re.IGNORECASE,
)


def paragraphs(path: Path) -> list[str]:
    return [
        block.strip()
        for block in re.split(r"\r?\n\s*\r?\n", path.read_text(encoding="utf-8-sig"))
        if block.strip()
    ]


def main() -> int:
    results = []
    failures = []
    for script in sorted((ROOT / "scripts").glob("*.md")):
        slug = script.stem
        source_paragraphs = paragraphs(script)
        audio_dir = ROOT / "audio" / slug
        audio_files = sorted(audio_dir.glob("*.mp3"))
        video = ROOT / slug / f"{slug}.mp4"
        reasons = []
        if len(source_paragraphs) != len(audio_files):
            reasons.append("paragraph/audio count mismatch")
        if any(FORBIDDEN.search(text) for text in source_paragraphs):
            reasons.append("forbidden branded source text")
        audio_durations = [float(MP3(path).info.length) for path in audio_files]
        audio_total = sum(audio_durations)
        video_duration = 0.0
        video_size = None
        if not video.exists():
            reasons.append("missing MP4")
        else:
            metadata = next(read_frames(str(video)))
            video_duration = float(metadata.get("duration", 0))
            video_size = metadata.get("size")
            if not video_size or video_duration <= 0:
                reasons.append("invalid video stream")
            if abs(video_duration - audio_total) > 2:
                reasons.append("audio/video duration mismatch")
        if reasons:
            failures.append({"slug": slug, "reasons": reasons})
        results.append(
            {
                "slug": slug,
                "paragraphs": len(source_paragraphs),
                "audioFiles": len(audio_files),
                "audioDurationSec": round(audio_total, 3),
                "videoDurationSec": round(video_duration, 3),
                "videoSize": video_size,
                "passed": not reasons,
            }
        )

    audio_manifest = {
        "generatedBy": "render-unbranded-mindset-videos.py",
        "lessons": [
            {
                "slug": result["slug"],
                "paragraphs": result["paragraphs"],
                "audioFiles": result["audioFiles"],
                "durationSec": result["audioDurationSec"],
            }
            for result in results
        ],
    }
    (ROOT / "audio-manifest.json").write_text(
        json.dumps(audio_manifest, indent=2), encoding="utf-8"
    )
    report = {
        "outputRoot": str(ROOT),
        "lessonCount": len(results),
        "passed": len(failures) == 0,
        "lessons": results,
        "failures": failures,
    }
    (ROOT / "verification-report.json").write_text(
        json.dumps(report, indent=2), encoding="utf-8"
    )
    print(json.dumps(report, indent=2))
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
