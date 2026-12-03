"""Build Remotion data + concatenated VO for all unbranded mindset videos."""

from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

from imageio_ffmpeg import get_ffmpeg_exe
from mutagen.mp3 import MP3

ROOT = Path(r"D:\Work\General-Mindset-Videos\unbranded")
SCRIPTS = ROOT / "scripts"
AUDIO_ROOT = ROOT / "audio"
REMOTION = Path(r"c:\Users\Admin\Desktop\nullping\training-video-system\nullping-cash-videos\remotion")

LESSONS = [
    {
        "slug": "01-choose-your-first-offer",
        "num": "1",
        "composition": "Mindset1-ChooseYourFirstOffer",
        "intro": {"title": ["CHOOSE YOUR", "FIRST OFFER"], "sub": "A clear starting point"},
        "end": {
            "headline": "Evidence in progress,\nnot a prediction.",
            "sub": "One clear test beats another evening of searching.",
        },
        "steps": {
            "items": ["Choose one offer", "Write one sentence", "Record three questions"],
            "sub": "Then stop comparing for the day.",
        },
        "slides": [
            {"type": "title", "kicker": "THE DECISION", "headline": "Not the perfect offer.", "sub": "One you can explain without hiding behind buzzwords."},
            {"type": "title", "kicker": "RULE 1", "headline": "Stand behind it.", "sub": "Understand the limits. Describe the value honestly."},
            {"type": "title", "kicker": "RULE 2", "headline": "Reduce it\nto evidence.", "sub": "A real source. Clear terms. A defined audience."},
            {"type": "title", "kicker": "RULE 3", "headline": "Give it\na time box.", "sub": "Endless research can protect you from deciding at all."},
            {"type": "title", "kicker": "EXAMPLE", "headline": "Maria chooses\nthe clear one.", "sub": "Impressive language lost. Vague audience lost. Verifiable details won."},
            {"type": "title", "kicker": "WHAT THAT LIST MEANS", "headline": "A first choice\nis a test.", "sub": "Not a lifetime commitment. A clean starting point."},
            {"type": "title", "kicker": "WATCH FOR THIS", "headline": "Comparison is\nnot progress.", "sub": "Another tab postpones the risk of choosing."},
            {"type": "title", "kicker": "KEEP THEM SEPARATE", "headline": "Source.\nDestination.", "sub": "One explains the offer. One is where a visitor takes action."},
            {"type": "title", "kicker": "THE HIDDEN TEST", "headline": "The first offer\ntests you too.", "sub": "Avoiding. Over-editing. Promising too much."},
        ],
    },
    {
        "slug": "02-publish-a-clear-page",
        "num": "2",
        "composition": "Mindset2-PublishAClearPage",
        "intro": {"title": ["PUBLISH A", "CLEAR PAGE"], "sub": "Make the work real"},
        "end": {"headline": "Publishing makes\nthe work real.", "sub": "It is the moment the work becomes real enough to teach you something."},
        "steps": {"items": ["Write a clear headline", "Test the action link", "Publish the useful version"], "sub": "Write down one question the live page should answer."},
        "slides": [
            {"type": "title", "kicker": "THE REAL JOB", "headline": "Not a design award.", "sub": "A page a visitor can open, understand, and use."},
            {"type": "title", "kicker": "START HERE", "headline": "Message\nbefore decoration.", "sub": "What it is. Who it is for. What to do next."},
            {"type": "title", "kicker": "LAYOUT", "headline": "Choose the frame\ndeliberately.", "sub": "Match the template to the audience before rewriting every section."},
            {"type": "title", "kicker": "EDIT SMART", "headline": "Only what needs\nyour voice.", "sub": "Improvement is not measured by words replaced."},
            {"type": "title", "kicker": "THE BRIDGE", "headline": "Test every\naction link.", "sub": "A page can look complete while sending visitors nowhere useful."},
            {"type": "title", "kicker": "EXAMPLE", "headline": "Daniel uses\na stopping rule.", "sub": "Publish, then improve the live version instead of starting over."},
            {"type": "title", "kicker": "WHY PUBLISH", "headline": "A live page\nteaches you.", "sub": "Only a live page shows where people pause and what they understand."},
            {"type": "title", "kicker": "WATCH FOR THIS", "headline": "Perfectionism\ndressed as quality.", "sub": "Nobody can respond to a page they cannot open."},
            {"type": "title", "kicker": "ONE CHANGE", "headline": "Do not redesign\neverything at once.", "sub": "Changing five things turns feedback into guesswork."},
        ],
    },
    {
        "slug": "03-measure-traffic-and-results",
        "num": "3",
        "composition": "Mindset3-MeasureTrafficAndResults",
        "intro": {"title": ["MEASURE TRAFFIC", "AND RESULTS"], "sub": "Ask better questions"},
        "end": {"headline": "Numbers support\nthe decision.", "sub": "They make the next decision less dependent on guesswork."},
        "steps": {"items": ["Define three numbers", "Verify measurement", "Pick one variable"], "sub": "Set a date for review."},
        "slides": [
            {"type": "title", "kicker": "NOT A VERDICT", "headline": "Separate attention,\naction, outcome.", "sub": "Connected, but not the same number."},
            {"type": "title", "kicker": "DEFINITIONS", "headline": "Visitor.\nAction.\nOutcome.", "sub": "Know what each signal actually measures."},
            {"type": "title", "kicker": "RULE 1", "headline": "Check the\ninstrument first.", "sub": "Verify the measurement before you change the message."},
            {"type": "title", "kicker": "RULE 2", "headline": "Look for\npatterns.", "sub": "One day is noisy. A week can be more informative."},
            {"type": "title", "kicker": "RULE 3", "headline": "Change one\nvariable.", "sub": "Keep a simple experiment note."},
            {"type": "title", "kicker": "EXAMPLE", "headline": "Priya fixes\nthe next step.", "sub": "The page explained the problem but not what to do next."},
            {"type": "title", "kicker": "RELEVANCE", "headline": "Ten relevant visitors\nbeat a hundred clicks.", "sub": "Measure clarity alongside volume."},
            {"type": "title", "kicker": "WATCH FOR THIS", "headline": "Dashboard\ntheater.", "sub": "Refreshing a graph rarely improves the decision."},
            {"type": "title", "kicker": "STAY HONEST", "headline": "A click is not\na purchase.", "sub": "Know where each number comes from."},
        ],
    },
    {
        "slug": "04-scale-with-discipline",
        "num": "4",
        "composition": "Mindset4-ScaleWithDiscipline",
        "intro": {"title": ["SCALE WITH", "DISCIPLINE"], "sub": "Repeat without losing quality"},
        "end": {"headline": "Scale what you\ncan still understand.", "sub": "It is the discipline of doing more of what you can stand behind."},
        "steps": {"items": ["Document one loop", "Name current capacity", "Choose the next increase"], "sub": "Record what changed and when you will inspect it."},
        "slides": [
            {"type": "title", "kicker": "MORE IS NOT MORE", "headline": "What can you\nrepeat safely?", "sub": "Sustainable growth starts with a different question."},
            {"type": "title", "kicker": "DEFINITION", "headline": "Useful output\nyou can track.", "sub": "Not pressing every available button."},
            {"type": "title", "kicker": "RULE 1", "headline": "Stabilize one\nsmall loop.", "sub": "Without a baseline, every experiment looks like progress."},
            {"type": "title", "kicker": "RULE 2", "headline": "Document what\nmatters.", "sub": "A one-page checklist is enough."},
            {"type": "title", "kicker": "RULE 3", "headline": "Increase in\nmeasured steps.", "sub": "Keep the increase only if the process still serves the audience."},
            {"type": "title", "kicker": "EXAMPLE", "headline": "Evan expands\nwith restraint.", "sub": "He can see why one topic performs differently."},
            {"type": "title", "kicker": "PROTECT THE ASSET", "headline": "Speed without review\nmultiplies problems.", "sub": "Restraint is not a lack of ambition."},
            {"type": "title", "kicker": "WATCH FOR THIS", "headline": "Unlimited\nis not free.", "sub": "Every process has real limits."},
            {"type": "title", "kicker": "SCALE GATE", "headline": "Fix quality\nbefore volume.", "sub": "A reliable smaller system beats a large confusing one."},
        ],
    },
    {
        "slug": "05-use-done-for-you-systems",
        "num": "5",
        "composition": "Mindset5-UseDoneForYouSystems",
        "intro": {"title": ["USE DONE-FOR-YOU", "SYSTEMS"], "sub": "Less repetition, not less responsibility"},
        "end": {"headline": "Less repetition,\nnot less responsibility.", "sub": "The strongest systems give you more room to think clearly."},
        "steps": {"items": ["Choose one task", "Define the inputs", "Create a review checklist"], "sub": "Inspect the next output line by line."},
        "slides": [
            {"type": "title", "kicker": "THE RIGHT MINDSET", "headline": "You stay responsible\nfor the result.", "sub": "The system handles repeatable parts, not judgment."},
            {"type": "title", "kicker": "UNDERSTAND FIRST", "headline": "Convenience is not\nunderstanding.", "sub": "Learn what was created before you publish it."},
            {"type": "title", "kicker": "RULE 1", "headline": "Define\nthe input.", "sub": "A vague request produces a vague result."},
            {"type": "title", "kicker": "RULE 2", "headline": "Own the\nfinal edit.", "sub": "Replace any sentence you cannot defend."},
            {"type": "title", "kicker": "RULE 3", "headline": "Keep a human\nquality check.", "sub": "It needs to happen every time the output is public."},
            {"type": "title", "kicker": "EXAMPLE", "headline": "Leah removes\nthe guarantee.", "sub": "The system saved setup time. Her review protected the message."},
            {"type": "title", "kicker": "THE BOUNDARY", "headline": "Tools assemble.\nYou own meaning.", "sub": "Automation does not make a bad claim less real."},
            {"type": "title", "kicker": "WATCH FOR THIS", "headline": "Completion is not\nreadiness.", "sub": "Do not confuse a fast draft with a finished page."},
            {"type": "title", "kicker": "LEARN FROM USE", "headline": "Keep a feedback\nnote.", "sub": "Turn repeated use into a better process."},
        ],
    },
    {
        "slug": "06-build-for-fast-feedback",
        "num": "6",
        "composition": "Mindset6-BuildForFastFeedback",
        "intro": {"title": ["BUILD FOR", "FAST FEEDBACK"], "sub": "Learn sooner, not promise more"},
        "end": {"headline": "Learn, improve,\ntest again.", "sub": "The fastest path helps you learn without losing trust."},
        "steps": {"items": ["Define one small test", "Name the first signal", "Set a review date"], "sub": "Make one clear improvement after review."},
        "slides": [
            {"type": "title", "kicker": "NOT INSTANT SUCCESS", "headline": "Fast feedback\nis not a payout.", "sub": "The promise is that you can learn sooner."},
            {"type": "title", "kicker": "THE SEQUENCE", "headline": "Choose. Publish.\nWatch. Improve.", "sub": "Replace assumptions with information."},
            {"type": "title", "kicker": "RULE 1", "headline": "Smallest useful\ntest.", "sub": "One audience. One problem. One action."},
            {"type": "title", "kicker": "RULE 2", "headline": "Measure the\nright delay.", "sub": "Know what you can learn today and what needs time."},
            {"type": "title", "kicker": "RULE 3", "headline": "Change one\nspecific thing.", "sub": "Not every problem is a motivation problem."},
            {"type": "title", "kicker": "EXAMPLE", "headline": "Jon asks two\nreaders.", "sub": "The headline was clear about the topic, vague about the outcome."},
            {"type": "title", "kicker": "HONEST EXPECTATIONS", "headline": "Activity is not\nproof.", "sub": "The first goal is relevance and clarity."},
            {"type": "title", "kicker": "WATCH FOR THIS", "headline": "Urgency without\ncare.", "sub": "Move quickly through the process, not blindly through decisions."},
            {"type": "title", "kicker": "LEARNING LOG", "headline": "Write the hypothesis\nand the change.", "sub": "Prevent memory from rewriting the story."},
        ],
    },
    {
        "slug": "07-automate-repeatable-work",
        "num": "7",
        "composition": "Mindset7-AutomateRepeatableWork",
        "intro": {"title": ["AUTOMATE", "REPEATABLE WORK"], "sub": "Protect your attention"},
        "end": {"headline": "Repeat good work,\nnot careless work.", "sub": "Automation should make good work easier to repeat."},
        "steps": {"items": ["Map one process", "Mark human judgment", "Automate stable steps only"], "sub": "Review a sample before expanding."},
        "slides": [
            {"type": "title", "kicker": "NOT A SHORTCUT", "headline": "Protect attention\nfrom patterns.", "sub": "Unclear patterns make confusion move faster."},
            {"type": "title", "kicker": "FIND REPETITION", "headline": "Can this be\nrepeated safely?", "sub": "That is the real automation question."},
            {"type": "title", "kicker": "RULE 1", "headline": "Map before\nautomating.", "sub": "If you cannot explain the flow, you cannot debug it."},
            {"type": "title", "kicker": "RULE 2", "headline": "Keep an approval\npoint.", "sub": "Meaning can change even when data moves reliably."},
            {"type": "title", "kicker": "RULE 3", "headline": "Monitor the result,\nnot only the run.", "sub": "Failures should be visible."},
            {"type": "title", "kicker": "EXAMPLE", "headline": "Sam improves\nthe template.", "sub": "He notices the same correction appearing repeatedly."},
            {"type": "title", "kicker": "MATURE LOOP", "headline": "Use. Observe.\nImprove. Review.", "sub": "The system becomes consistent because the owner learns."},
            {"type": "title", "kicker": "WATCH FOR THIS", "headline": "Passive results\nare a fantasy.", "sub": "Review assumptions on a schedule."},
            {"type": "title", "kicker": "KEEP IT SIMPLE", "headline": "Sometimes a checklist\nis enough.", "sub": "Fewer moving parts can beat a clever integration."},
        ],
    },
    {
        "slug": "08-evaluate-high-value-opportunities",
        "num": "8",
        "composition": "Mindset8-EvaluateHighValueOpportunities",
        "intro": {"title": ["EVALUATE HIGH-VALUE", "OPPORTUNITIES"], "sub": "Bigger reward, more care"},
        "end": {"headline": "Clear problem.\nCredible solution.", "sub": "A valuable opportunity is defined by a process people can understand."},
        "steps": {"items": ["Choose one opportunity", "Complete a one-page evaluation", "Write the open question"], "sub": "Build a message that earns attention without overpromising."},
        "slides": [
            {"type": "title", "kicker": "BIGGER REWARD", "headline": "More evaluation,\nnot less.", "sub": "Can you explain value, effort, risk, and path?"},
            {"type": "title", "kicker": "START WITH OFFER", "headline": "What problem\ndoes it solve?", "sub": "A large price does not make a vague offer clearer."},
            {"type": "title", "kicker": "RULE 1", "headline": "Understand the\ndecision-maker.", "sub": "Identify concerns before they delay the decision."},
            {"type": "title", "kicker": "RULE 2", "headline": "Match promise\nto proof.", "sub": "Do not turn a possibility into a certainty."},
            {"type": "title", "kicker": "RULE 3", "headline": "Calculate the\nwork around it.", "sub": "Nominal value can still be a poor fit."},
            {"type": "title", "kicker": "EXAMPLE", "headline": "Nadia narrows\nthe audience.", "sub": "Strong for an experienced team, confusing for a beginner."},
            {"type": "title", "kicker": "REMOVE UNCERTAINTY", "headline": "High-value means\nclear fit.", "sub": "The buyer should not have to decode the offer."},
            {"type": "title", "kicker": "WATCH FOR THIS", "headline": "Guarantees and\nstatus chasing.", "sub": "Evaluate fit and process, not the feeling of advancement."},
            {"type": "title", "kicker": "EVALUATION SHEET", "headline": "Make hidden\nassumptions visible.", "sub": "Audience, proof, process, constraints, effort."},
        ],
    },
    {
        "slug": "09-protect-accounts-and-trust",
        "num": "9",
        "composition": "Mindset9-ProtectAccountsAndTrust",
        "intro": {"title": ["PROTECT ACCOUNTS", "AND TRUST"], "sub": "Security is part of the work"},
        "end": {"headline": "Quiet decisions\nevery day.", "sub": "Security protects the work every day."},
        "steps": {"items": ["Review active sessions", "Remove unnecessary access", "Enable stronger sign-in"], "sub": "Write one recovery step."},
        "slides": [
            {"type": "title", "kicker": "PART OF THE WORK", "headline": "Security protects\nyou and visitors.", "sub": "Not a technical decoration around the work."},
            {"type": "title", "kicker": "SEPARATE SIGNALS", "headline": "Account health is not\npromotion performance.", "sub": "Green status does not prove the message works."},
            {"type": "title", "kicker": "RULE 1", "headline": "Protect\naccess.", "sub": "Unique passwords. Multi-factor. No casual credential sharing."},
            {"type": "title", "kicker": "RULE 2", "headline": "Limit each\nconnection.", "sub": "Remove old integrations you no longer recognize."},
            {"type": "title", "kicker": "RULE 3", "headline": "Verify before\nyou trust.", "sub": "Urgency is not proof that a message is legitimate."},
            {"type": "title", "kicker": "EXAMPLE", "headline": "Marcus pauses\nbefore clicking.", "sub": "He opens the service through his saved address."},
            {"type": "title", "kicker": "RECOVERY PLAN", "headline": "Plan before\na problem.", "sub": "Calmer than improvisation during one."},
            {"type": "title", "kicker": "WATCH FOR THIS", "headline": "False\nreassurance.", "sub": "Security is a set of habits, not a badge."},
            {"type": "title", "kicker": "PUBLIC TRUST", "headline": "Respect attention\nand information.", "sub": "Do not use fear to force action."},
        ],
    },
    {
        "slug": "10-understand-licensing-and-resale",
        "num": "10",
        "composition": "Mindset10-UnderstandLicensingAndResale",
        "intro": {"title": ["UNDERSTAND LICENSING", "AND RESALE"], "sub": "Permission before promotion"},
        "end": {"headline": "Permission to build\ncarefully.", "sub": "Resale rights are not a shortcut to responsibility."},
        "steps": {"items": ["Read the license", "List rights and limits", "Draft a customer handoff"], "sub": "Do not promote until permission and promise match."},
        "slides": [
            {"type": "title", "kicker": "REAL FLEXIBILITY", "headline": "Also real\nresponsibility.", "sub": "What can you change, preserve, and support?"},
            {"type": "title", "kicker": "READ FIRST", "headline": "Terms before\nbuilding.", "sub": "Never rely on a summary when the actual terms exist."},
            {"type": "title", "kicker": "RULE 1", "headline": "Ownership is not\npermission.", "sub": "A license grants specific rights, not everything."},
            {"type": "title", "kicker": "RULE 2", "headline": "Audience before\nbrand.", "sub": "A different logo is not a business model."},
            {"type": "title", "kicker": "RULE 3", "headline": "Document every\npromise.", "sub": "Clear boundaries protect you and the customer."},
            {"type": "title", "kicker": "EXAMPLE", "headline": "Victor prepares\nbefore requesting.", "sub": "Permission first, positioning second, promotion third."},
            {"type": "title", "kicker": "THE HANDOFF", "headline": "What happens\nafter purchase?", "sub": "Your explanation still shapes customer trust."},
            {"type": "title", "kicker": "WATCH FOR THIS", "headline": "Borrowed\ncredibility.", "sub": "Be accurate about your role and your proof."},
            {"type": "title", "kicker": "CLEAR BRANDING", "headline": "Name, domain,\nand promise align.", "sub": "A polished surface cannot hide unclear responsibility."},
        ],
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
        chunks.append({"s": round(cursor, 2), "e": round(chunk_end, 2), "text": chunk_text})
        cursor = chunk_end
    return chunks


def lesson_slides(lesson: dict) -> list[dict]:
    intro = {
        "type": "intro",
        "num": lesson["num"],
        "title": lesson["intro"]["title"],
        "sub": lesson["intro"]["sub"],
    }
    body = lesson["slides"]
    steps = {
        "type": "steps",
        "kicker": "YOUR ACTION TODAY",
        "items": lesson["steps"]["items"],
        "sub": lesson["steps"]["sub"],
    }
    end = {"type": "end", **lesson["end"]}
    return [intro, *body, steps, end]


def build_lesson(lesson: dict, ffmpeg: str) -> dict:
    slug = lesson["slug"]
    script_path = SCRIPTS / f"{slug}.md"
    audio_dir = AUDIO_ROOT / slug
    vo_name = f"vo-mindset{lesson['num']}.mp3"
    public_audio = REMOTION / "public" / vo_name
    data_json = REMOTION / "src" / "data" / f"mindset{lesson['num']}.json"
    out_dir = ROOT / slug
    out_copy = out_dir / vo_name

    files = sorted(audio_dir.glob("*.mp3"))
    script_blocks = paragraphs(script_path)
    slides_template = lesson_slides(lesson)

    if len(files) != len(script_blocks):
        raise RuntimeError(f"{slug}: {len(files)} mp3 vs {len(script_blocks)} paragraphs")
    if len(slides_template) != len(script_blocks):
        raise RuntimeError(f"{slug}: {len(slides_template)} slides vs {len(script_blocks)} paragraphs")

    durations = [float(MP3(path).info.length) for path in files]
    public_audio.parent.mkdir(parents=True, exist_ok=True)
    out_dir.mkdir(parents=True, exist_ok=True)

    list_file = public_audio.with_suffix(".txt")
    list_file.write_text("".join(f"file '{path.as_posix()}'\n" for path in files), encoding="utf-8")
    subprocess.run(
        [ffmpeg, "-y", "-f", "concat", "-safe", "0", "-i", str(list_file), "-c:a", "libmp3lame", "-b:a", "192k", str(public_audio)],
        check=True,
        capture_output=True,
        text=True,
    )
    list_file.unlink(missing_ok=True)
    out_copy.write_bytes(public_audio.read_bytes())

    slides = []
    captions: list[dict] = []
    cursor = 0.0
    for slide, block, duration in zip(slides_template, script_blocks, durations, strict=True):
        item = dict(slide)
        item["start"] = round(cursor, 2)
        item["end"] = round(cursor + duration, 2)
        slides.append(item)
        captions.extend(caption_chunks(block, cursor, duration))
        cursor += duration

    data = {"durationSec": round(cursor + 0.5, 2), "slides": slides, "captions": captions}
    data_json.write_text(json.dumps(data, indent=1), encoding="utf-8")
    print(f"{slug}: {data_json.name} ({cursor:.1f}s, {len(slides)} slides)")
    return {"slug": slug, "composition": lesson["composition"], "vo": vo_name, "durationSec": data["durationSec"]}


def write_root(manifest: list[dict]) -> None:
    imports = ['import React from "react";', 'import { Composition } from "remotion";', 'import { TrainingVideo, VideoData } from "./TrainingVideo";', 'import video1 from "./data/video1.json";', 'import video2 from "./data/video2.json";']
    for item in manifest:
        num = item["slug"].split("-")[0]
        imports.append(f'import mindset{int(num)} from "./data/mindset{int(num)}.json";')
    lines = imports + ["", "const FPS = 30;", "", "export const RemotionRoot: React.FC = () => {", "  return (", "    <>"]
    lines += [
        '      <Composition',
        '        id="Video1-WatchThisFirst"',
        "        component={TrainingVideo}",
        "        durationInFrames={Math.ceil((video1 as VideoData).durationSec * FPS)}",
        "        fps={FPS}",
        "        width={1920}",
        "        height={1080}",
        '        defaultProps={{ data: video1 as VideoData, audio: "vo1.mp3" }}',
        "      />",
        '      <Composition',
        '        id="Video2-HowTheMoneyFlows"',
        "        component={TrainingVideo}",
        "        durationInFrames={Math.ceil((video2 as VideoData).durationSec * FPS)}",
        "        fps={FPS}",
        "        width={1920}",
        "        height={1080}",
        '        defaultProps={{ data: video2 as VideoData, audio: "vo2.mp3" }}',
        "      />",
    ]
    for item in manifest:
        num = int(item["slug"].split("-")[0])
        lines += [
            "      <Composition",
            f'        id="{item["composition"]}"',
            "        component={TrainingVideo}",
            f"        durationInFrames={{Math.ceil((mindset{num} as VideoData).durationSec * FPS)}}",
            "        fps={FPS}",
            "        width={1920}",
            "        height={1080}",
            "        defaultProps={{",
            f"          data: mindset{num} as VideoData,",
            f'          audio: "{item["vo"]}",',
            "          unbranded: true,",
            "        }}",
            "      />",
        ]
    lines += ["    </>", "  );", "};", ""]
    (REMOTION / "src" / "Root.tsx").write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote Root.tsx with {len(manifest)} mindset compositions")


def main() -> int:
    only = sys.argv[1:] if len(sys.argv) > 1 else None
    selected = [l for l in LESSONS if not only or l["slug"] in only or l["num"] in only]
    if not selected:
        print("No matching lessons", file=sys.stderr)
        return 1
    ffmpeg = get_ffmpeg_exe()
    manifest = [build_lesson(lesson, ffmpeg) for lesson in selected]
    if len(selected) == len(LESSONS):
        write_root(manifest)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
