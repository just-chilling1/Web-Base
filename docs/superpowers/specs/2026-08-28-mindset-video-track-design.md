# NullPing Cash Mindset Video Track

## Goal

Add a separate mindset-video companion track for the ten existing Academy lessons. The new material should help members make better decisions, build consistent habits, and avoid common strategic mistakes without changing or duplicating the current click-by-click Academy scripts.

## Deliverables

- Ten TTS-ready Markdown scripts in `training-video-system/nullping-cash/mindset/`.
- Ten 16:9 PNG thumbnails in `training-video-system/nullping-cash/thumbnails/`.
- Existing Academy scripts and dashboard scripts remain unchanged.

## Lesson roster and order

The new track follows the existing Academy order:

1. Activate Your First Asset
2. Publish Your Money Page
3. Pinterest Traffic & Results
4. Unlimited
5. Done-For-You Profit
6. Instant Income
7. Automated Profits
8. Guaranteed High-Ticket Payouts
9. Cyber Protection
10. Reseller & License Rights

Scripts use current UI labels from `training-video-system/nullping-cash/00-setup.md`. Filenames use stable slugs such as `01-activate-first-asset.md` and do not replace the existing numbered Academy files.

## Script design

Each lesson is a standalone 4–6 minute spoken lesson, written for ElevenLabs v3:

- Start with one feature-specific belief or decision the member needs.
- Explain why the feature matters before discussing habits around it.
- Give three practical mindset rules or behavior changes.
- Include one named mini-scenario tied to the feature.
- Include one “watch out” section for a strategic misuse or false expectation.
- End with one small action to complete today and a handoff to the existing feature tutorial.
- Use only spoken paragraphs and approved audio tags; no metadata, beat labels, screen cues, production notes, or unresolved owner-input placeholders.
- Do not repeat full UI walkthroughs, invent testimonials, promise income, or add free-training ads to these mindset-only lessons.

The scripts will use the established founder/tutorial register: direct, warm, conversational, honest about manual effort, and grounded in the product’s actual limits and numbers. Existing Academy scripts are the source of exact feature behavior; `00-setup.md` is the source of current names and product facts.

## Thumbnail design

Use one consistent kit across all ten images:

- 16:9 PNG output.
- Near-black NullPing Cash background.
- Cyan `#00F0FF`, blue `#2563EB`, and purple `#A855F7` accent glow.
- Bold condensed white feature title on the left.
- Consistent top-left numeric badge.
- Clearly visible `MINDSET` badge.
- NullPing Cash wordmark in a consistent corner.
- No character portrait, because these are Academy companion lessons.
- Use a simple metaphor or abstract illustration specific to each feature, without relying on generated UI copy.

The thumbnail title should use the exact current feature name where practical, with line breaks chosen for readability. Generation results will be checked for spelling, badge numbering, contrast, and consistent branding before being copied into the output folder.

## Compatibility and scope boundaries

- This request creates reviewable assets only. It does not wire the lessons into the Academy configuration or render MP4s.
- The repository currently has unrelated uncommitted changes. Those changes must be preserved. The product repo should not be pulled or reset while it is dirty; the new assets will be based on the current audited UI and existing setup documentation.
- No changes are made to `.env.local`.

## Verification

- Confirm all ten scripts exist and contain only spoken text plus approved audio tags.
- Check each script for current feature names and absence of banned income promises, old branding, UI walkthrough duplication, and free-training ad copy.
- Confirm each thumbnail is readable as a 16:9 PNG with the correct number, feature title, and `MINDSET` badge.
- Run linter/diagnostic checks only on any code files touched; this deliverable should not require application-code changes.
