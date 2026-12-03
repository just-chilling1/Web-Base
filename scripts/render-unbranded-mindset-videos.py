"""Render reusable, fully unbranded mindset videos from paragraph MP3s.

The renderer intentionally avoids the app's existing Remotion branding. It
creates neutral abstract stills, applies a slow zoom with ffmpeg, burns
sentence-aware captions, and concatenates one clip per paragraph.
"""

from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

from imageio_ffmpeg import get_ffmpeg_exe
from mutagen.mp3 import MP3
from PIL import Image, ImageDraw, ImageFont


ROOT = Path(r"D:\Work\General-Mindset-Videos\unbranded")
SCRIPTS = ROOT / "scripts"
AUDIO_ROOT = ROOT / "audio"
WORK_ROOT = ROOT / "render-work"
FPS = 30
WIDTH = 1920
HEIGHT = 1080

LESSON_TITLES = {
    "01-choose-your-first-offer": "Choose Your First Offer",
    "02-publish-a-clear-page": "Publish a Clear Page",
    "03-measure-traffic-and-results": "Measure Traffic and Results",
    "04-scale-with-discipline": "Scale with Discipline",
    "05-use-done-for-you-systems": "Use Done-for-You Systems",
    "06-build-for-fast-feedback": "Build for Fast Feedback",
    "07-automate-repeatable-work": "Automate Repeatable Work",
    "08-evaluate-high-value-opportunities": "Evaluate High-Value Opportunities",
    "09-protect-accounts-and-trust": "Protect Accounts and Trust",
    "10-understand-licensing-and-resale": "Understand Licensing and Resale",
}

FORBIDDEN = re.compile(
    r"nullping|activate asset|money page|affiliate link|pinterest|cyber protection|"
    r"reseller\s*&\s*license rights|guaranteed high-ticket|instant income|"
    r"automated profits|done-for-you profit",
    re.IGNORECASE,
)

FONT_DIR = Path(r"C:\Windows\Fonts")
REGULAR_FONT = FONT_DIR / "segoeui.ttf"
BOLD_FONT = FONT_DIR / "segoeuib.ttf"


def read_paragraphs(path: Path) -> list[str]:
    blocks = re.split(r"\r?\n\s*\r?\n", path.read_text(encoding="utf-8-sig"))
    return [block.strip() for block in blocks if block.strip()]


def clean_caption_text(text: str) -> str:
    return re.sub(r"^\[[^\]]+\]\s*", "", text).strip()


def format_srt_time(seconds: float) -> str:
    millis = max(0, round(seconds * 1000))
    hours, remainder = divmod(millis, 3_600_000)
    minutes, remainder = divmod(remainder, 60_000)
    secs, millis = divmod(remainder, 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d},{millis:03d}"


def caption_chunks(text: str, duration: float) -> list[tuple[float, float, str]]:
    words = text.split()
    if not words:
        return []
    chunks: list[str] = []
    current: list[str] = []
    current_len = 0
    for word in words:
        proposed = current_len + len(word) + (1 if current else 0)
        if current and (len(current) >= 10 or proposed > 58):
            chunks.append(" ".join(current))
            current = []
            current_len = 0
        current.append(word)
        current_len += len(word) + (1 if len(current) > 1 else 0)
    if current:
        chunks.append(" ".join(current))

    total_chars = sum(len(chunk) for chunk in chunks)
    result: list[tuple[float, float, str]] = []
    cursor = 0.0
    for chunk in chunks:
        portion = len(chunk) / total_chars if total_chars else 1 / len(chunks)
        end = duration if chunk == chunks[-1] else cursor + duration * portion
        result.append((cursor, end, chunk))
        cursor = end
    return result


def write_srt(path: Path, text: str, duration: float) -> None:
    entries = []
    for index, (start, end, chunk) in enumerate(
        caption_chunks(clean_caption_text(text), duration), start=1
    ):
        entries.append(
            f"{index}\n{format_srt_time(start)} --> {format_srt_time(end)}\n{chunk}\n"
        )
    path.write_text("\n".join(entries), encoding="utf-8")


def load_font(path: Path, size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    try:
        return ImageFont.truetype(str(path), size)
    except OSError:
        return ImageFont.load_default()


def create_visual(
    path: Path,
    lesson_title: str,
    section_number: int,
    total_sections: int,
    paragraph: str,
) -> None:
    seed = section_number * 37 + sum(ord(char) for char in lesson_title)
    accent_colors = [
        (45, 212, 191),
        (251, 191, 36),
        (96, 165, 250),
        (244, 114, 182),
    ]
    accent = accent_colors[seed % len(accent_colors)]

    small = Image.new("RGB", (320, 180))
    draw_small = ImageDraw.Draw(small)
    for y in range(180):
        ratio = y / 179
        color = (
            int(12 + 10 * ratio),
            int(16 + 13 * ratio),
            int(24 + 15 * ratio),
        )
        draw_small.line((0, y, 320, y), fill=color)
    image = small.resize((WIDTH, HEIGHT), Image.Resampling.BICUBIC).convert("RGBA")

    glow = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    x = 300 + (seed * 97) % 1450
    y = 160 + (seed * 53) % 700
    for radius in range(520, 40, -40):
        alpha = int(2 + 34 * (1 - radius / 520))
        glow_draw.ellipse(
            (x - radius, y - radius, x + radius, y + radius),
            fill=(*accent, alpha),
        )
    image = Image.alpha_composite(image, glow)

    grid = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    grid_draw = ImageDraw.Draw(grid)
    for x_pos in range(0, WIDTH, 120):
        grid_draw.line((x_pos, 0, x_pos, HEIGHT), fill=(255, 255, 255, 10), width=1)
    for y_pos in range(0, HEIGHT, 120):
        grid_draw.line((0, y_pos, WIDTH, y_pos), fill=(255, 255, 255, 10), width=1)
    image = Image.alpha_composite(image, grid)

    foreground = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    draw = ImageDraw.Draw(foreground)
    regular_34 = load_font(REGULAR_FONT, 34)
    regular_42 = load_font(REGULAR_FONT, 42)
    bold_34 = load_font(BOLD_FONT, 34)
    bold_48 = load_font(BOLD_FONT, 48)
    bold_86 = load_font(BOLD_FONT, 86)
    bold_112 = load_font(BOLD_FONT, 112)

    draw.rounded_rectangle((110, 90, 485, 158), radius=34, fill=(*accent, 235))
    draw.text((145, 110), "GENERAL LESSON", font=bold_34, fill=(8, 12, 18))
    draw.text(
        (WIDTH - 390, 112),
        f"{section_number:02d} / {total_sections:02d}",
        font=bold_48,
        fill=(235, 241, 245),
    )

    title_lines = []
    words = lesson_title.split()
    line = ""
    for word in words:
        if len(line) + len(word) + 1 > 21 and line:
            title_lines.append(line)
            line = word
        else:
            line = f"{line} {word}".strip()
    if line:
        title_lines.append(line)
    title_y = 280
    for title_line in title_lines:
        draw.text((120, title_y), title_line, font=bold_112, fill=(244, 247, 250))
        title_y += 132

    excerpt = clean_caption_text(paragraph).split(".")[0].strip()
    if len(excerpt) > 96:
        excerpt = f"{excerpt[:93].rsplit(' ', 1)[0]}..."
    draw.rounded_rectangle(
        (120, 650, 1800, 790),
        radius=24,
        fill=(5, 9, 15, 205),
        outline=(*accent, 170),
        width=2,
    )
    draw.text((165, 700), excerpt, font=regular_42, fill=(214, 224, 231))

    # A simple abstract path communicates movement without depicting a product UI.
    points = [
        (1200, 320),
        (1400, 470),
        (1250, 650),
        (1580, 760),
        (1760, 500),
    ]
    draw.line(points, fill=(*accent, 220), width=8, joint="curve")
    for point in points:
        draw.ellipse(
            (point[0] - 18, point[1] - 18, point[0] + 18, point[1] + 18),
            fill=(*accent, 240),
        )
    draw.text((120, 930), "Think clearly. Test carefully. Improve deliberately.", font=regular_34, fill=(151, 166, 177))

    image = Image.alpha_composite(image, foreground)
    image.convert("RGB").save(path, format="PNG", optimize=True)


def run_ffmpeg(
    ffmpeg: str,
    image: Path,
    audio: Path,
    subtitles: Path,
    output: Path,
    duration: float,
    cwd: Path,
) -> None:
    frames = max(1, round(duration * FPS))
    subtitle_filter = (
        f"zoompan=z='min(zoom+0.00035,1.06)':d={frames}:s={WIDTH}x{HEIGHT}:fps={FPS},"
        "subtitles=p01.srt:force_style='FontName=Arial,FontSize=25,"
        "PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,Outline=2,"
        "Shadow=0,MarginV=72,Alignment=2'"
    )
    command = [
        ffmpeg,
        "-y",
        "-loop",
        "1",
        "-i",
        str(image),
        "-i",
        str(audio),
        "-vf",
        subtitle_filter,
        "-t",
        f"{duration:.3f}",
        "-r",
        str(FPS),
        "-c:v",
        "libx264",
        "-preset",
        "ultrafast",
        "-crf",
        "23",
        "-pix_fmt",
        "yuv420p",
        "-c:a",
        "aac",
        "-b:a",
        "192k",
        "-shortest",
        str(output),
    ]
    subprocess.run(command, cwd=cwd, check=True, capture_output=True, text=True)


def concat_clips(ffmpeg: str, clips: list[Path], output: Path, cwd: Path) -> None:
    concat_file = cwd / "concat.txt"
    concat_file.write_text(
        "".join(f"file '{clip.name}'\n" for clip in clips), encoding="utf-8"
    )
    command = [
        ffmpeg,
        "-y",
        "-f",
        "concat",
        "-safe",
        "0",
        "-i",
        str(concat_file),
        "-c",
        "copy",
        str(output),
    ]
    subprocess.run(command, cwd=cwd, check=True, capture_output=True, text=True)


def render_lesson(ffmpeg: str, script_path: Path) -> dict[str, object]:
    slug = script_path.stem
    paragraphs = read_paragraphs(script_path)
    audio_dir = AUDIO_ROOT / slug
    audio_files = sorted(audio_dir.glob("*.mp3"))
    if len(audio_files) != len(paragraphs):
        raise RuntimeError(
            f"{slug}: expected {len(paragraphs)} audio files, found {len(audio_files)}"
        )
    if any(FORBIDDEN.search(paragraph) for paragraph in paragraphs):
        raise RuntimeError(f"{slug}: forbidden branded text found in source")

    work_dir = WORK_ROOT / slug
    if work_dir.exists():
        shutil.rmtree(work_dir)
    work_dir.mkdir(parents=True, exist_ok=True)
    lesson_dir = ROOT / slug
    lesson_dir.mkdir(parents=True, exist_ok=True)
    final_audio_dir = lesson_dir / "audio"
    final_audio_dir.mkdir(parents=True, exist_ok=True)
    for source_audio in audio_files:
        shutil.copy2(source_audio, final_audio_dir / source_audio.name)

    durations = [float(MP3(path).info.length) for path in audio_files]
    clips: list[Path] = []
    paragraph_manifest = []
    title = LESSON_TITLES[slug]
    for index, (paragraph, audio_file, duration) in enumerate(
        zip(paragraphs, audio_files, durations), start=1
    ):
        image = work_dir / f"visual-{index:02d}.png"
        subtitle = work_dir / f"p{index:02d}.srt"
        clip = work_dir / f"clip-{index:02d}.mp4"
        create_visual(image, title, index, len(paragraphs), paragraph)
        write_srt(subtitle, paragraph, duration)

        # The filter uses a stable filename, so each paragraph runs in its own cwd.
        stable_subtitle = work_dir / "p01.srt"
        if subtitle != stable_subtitle:
            shutil.copy2(subtitle, stable_subtitle)
        run_ffmpeg(ffmpeg, image, audio_file, stable_subtitle, clip, duration, work_dir)
        clips.append(clip)
        paragraph_manifest.append(
            {
                "index": index,
                "source": paragraph,
                "audio": str((final_audio_dir / audio_file.name).relative_to(ROOT)),
                "durationSec": round(duration, 3),
            }
        )

    video_path = lesson_dir / f"{slug}.mp4"
    concat_clips(ffmpeg, clips, video_path, work_dir)
    return {
        "slug": slug,
        "title": title,
        "video": str(video_path),
        "durationSec": round(sum(durations), 3),
        "paragraphs": paragraph_manifest,
    }


def main() -> int:
    if not SCRIPTS.exists() or not AUDIO_ROOT.exists():
        print(f"Missing source directories below {ROOT}", file=sys.stderr)
        return 1
    ffmpeg = get_ffmpeg_exe()
    requested = sys.argv[1] if len(sys.argv) > 1 else None
    scripts = [SCRIPTS / f"{requested}.md"] if requested else sorted(SCRIPTS.glob("*.md"))
    if requested and not scripts[0].exists():
        print(f"Script not found: {scripts[0]}", file=sys.stderr)
        return 1
    if not requested and len(scripts) != 10:
        print(f"Expected 10 scripts, found {len(scripts)}", file=sys.stderr)
        return 1

    WORK_ROOT.mkdir(parents=True, exist_ok=True)
    results = []
    for script in scripts:
        print(f"Rendering {script.stem} ...", flush=True)
        results.append(render_lesson(ffmpeg, script))

    manifest = ROOT / "video-manifest.json"
    manifest.write_text(json.dumps(results, indent=2), encoding="utf-8")
    print(f"Rendered {len(results)} unbranded videos.")
    print(f"Manifest: {manifest}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
