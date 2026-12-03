# Unbranded Mindset Videos Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce ten reusable, fully unbranded mindset MP4s with brand-neutral narration, paragraph-level ElevenLabs audio, abstract motion graphics, and synchronized captions.

**Architecture:** Keep the existing NullPing Cash scripts and branded output untouched. Create a separate generic script/audio/video workspace under `d:\Work\General-Mindset-Videos\unbranded`; render each paragraph with a Python/Pillow visual generator and the bundled ffmpeg binary, then concatenate the clips with paragraph-level audio and captions.

**Tech Stack:** Python, ElevenLabs REST API, Pillow, Mutagen, imageio-ffmpeg, MP3 audio, H.264 MP4.

## Global Constraints

- No NullPing, NullPing Cash, product names, proprietary UI labels, logos, wordmarks, URLs, app screenshots, or product-specific promotional copy in the generic source, captions, filenames, or rendered visuals.
- Preserve the existing `d:\Work\General-Mindset-Videos` files and write all new assets below `d:\Work\General-Mindset-Videos\unbranded`.
- Preserve the same ten strategic lesson ideas while generalizing examples and terminology.
- Generate one ElevenLabs V3 request per paragraph with the existing configured voice and natural conversational settings.
- Render 1920×1080 MP4 at 30fps with a neutral visual palette and no embedded branding.
- Do not change `.env.local`, application code, or existing branded video assets.

---

### Task 1: Create brand-neutral source scripts

**Files:**
- Create: `d:\Work\General-Mindset-Videos\unbranded\scripts\01-choose-your-first-offer.md`
- Create: `d:\Work\General-Mindset-Videos\unbranded\scripts\02-publish-a-clear-page.md`
- Create: `d:\Work\General-Mindset-Videos\unbranded\scripts\03-measure-traffic-and-results.md`
- Create: `d:\Work\General-Mindset-Videos\unbranded\scripts\04-scale-with-discipline.md`
- Create: `d:\Work\General-Mindset-Videos\unbranded\scripts\05-use-done-for-you-systems.md`
- Create: `d:\Work\General-Mindset-Videos\unbranded\scripts\06-build-for-fast-feedback.md`
- Create: `d:\Work\General-Mindset-Videos\unbranded\scripts\07-automate-repeatable-work.md`
- Create: `d:\Work\General-Mindset-Videos\unbranded\scripts\08-evaluate-high-value-opportunities.md`
- Create: `d:\Work\General-Mindset-Videos\unbranded\scripts\09-protect-accounts-and-trust.md`
- Create: `d:\Work\General-Mindset-Videos\unbranded\scripts\10-understand-licensing-and-resale.md`

**Interfaces:**
- Consumes: Existing ten strategic lesson themes.
- Produces: Paragraph-separated TTS-ready Markdown with only generic spoken text and approved ElevenLabs V3 tags.

- [ ] Write each script as a standalone 4–6 minute lesson with a decision, three behavior rules, one named scenario, one warning, and one same-day action.
- [ ] Replace feature-specific labels with generic terms such as offer, page, channel, analytics, automation, security, and licensing.
- [ ] Run a forbidden-term scan over all ten scripts and verify each script has no product names, UI labels, URLs, or unresolved placeholders.

### Task 2: Generate paragraph audio

**Files:**
- Use: `scripts/generate-voiceover.py`
- Create: `d:\Work\General-Mindset-Videos\unbranded\audio\<lesson-slug>\*.mp3`
- Create: `d:\Work\General-Mindset-Videos\unbranded\audio-manifest.json`

**Interfaces:**
- Consumes: Ten generic scripts and `.env.local` credentials read without modification.
- Produces: One MP3 per paragraph plus a manifest containing paragraph order, source text, byte size, and duration.

- [ ] Generate every paragraph with `model_id=eleven_v3`, `stability=0.0`, `similarity_boost=0.8`, and `mp3_44100_192`.
- [ ] Retry failed requests and record failures without silently skipping a paragraph.
- [ ] Inspect every MP3 with ffprobe and require a positive duration and valid audio stream.

### Task 3: Build the neutral renderer

**Files:**
- Create: `scripts/render-unbranded-mindset-videos.py`

**Interfaces:**
- Consumes: Generic scripts, paragraph MP3s, and neutral theme data.
- Produces: One H.264 MP4 per lesson with paragraph-timed audio, abstract motion, and captions.

- [ ] Use a neutral charcoal, cream, teal, and amber palette with no reused wordmark or product gradients.
- [ ] Create abstract visual cards with generic lesson titles and topic excerpts.
- [ ] Render each paragraph as its own clip with the independently generated MP3.
- [ ] Burn captions from paragraph text using sentence-aware chunks distributed across the measured duration.
- [ ] Concatenate paragraph clips into one lesson MP4 while preserving audio/video timing.

### Task 4: Render and verify all ten MP4s

**Files:**
- Create: `d:\Work\General-Mindset-Videos\unbranded\videos\<lesson-slug>.mp4`
- Create: `d:\Work\General-Mindset-Videos\unbranded\verification-report.json`

**Interfaces:**
- Consumes: Completed Remotion project and validated audio manifest.
- Produces: Ten reusable MP4s and a machine-readable verification report.

- [ ] Run the Remotion renderer for all ten compositions at 1920×1080, 30fps, H.264 with AAC audio.
- [ ] Verify each MP4 has a video stream, an audio stream, positive duration, and duration within two seconds of its audio sum.
- [ ] Extract representative frames from each video and scan source/data text for forbidden branding.
- [ ] Confirm the original branded audio, scripts, and videos remain unchanged.
