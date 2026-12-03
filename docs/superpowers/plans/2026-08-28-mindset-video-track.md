# NullPing Cash Mindset Video Track Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Create ten standalone mindset scripts and ten branded 16:9 thumbnails for the existing NullPing Cash Academy feature lessons.

**Architecture:** Add a dedicated `mindset/` asset directory so the existing Academy and dashboard scripts remain unchanged. Generate each thumbnail as a no-character Academy companion using one shared NullPing Cash visual kit and a feature-specific metaphor.

**Tech Stack:** Markdown, Cursor image generation, PNG assets, existing NullPing Cash UI copy and brand configuration.

## Global Constraints

- Create exactly ten lessons matching the existing Academy order.
- Preserve all existing uncommitted repository changes.
- Do not modify `.env.local`.
- Do not wire the lessons into Academy configuration.
- Do not render MP4s.
- Scripts are pure spoken paragraphs plus approved ElevenLabs v3 audio tags.
- Scripts must use current user-facing names from `training-video-system/nullping-cash/00-setup.md`.
- Scripts must not repeat full UI walkthroughs, invent testimonials, promise income, or include free-training ads.
- Thumbnails use 16:9 PNG, near-black background, cyan `#00F0FF`, blue `#2563EB`, purple `#A855F7`, a number badge, a `MINDSET` badge, and the NullPing Cash wordmark.
- Do not commit changes.

---

### Task 1: Confirm source facts and output paths

**Files:**
- Read: `training-video-system/nullping-cash/00-setup.md`
- Read: `training-video-system/nullping-cash/04-activate-first-asset.md`
- Read: `training-video-system/nullping-cash/05-publish-money-page.md`
- Read: `training-video-system/nullping-cash/06-pinterest-traffic-results.md`
- Read: `training-video-system/nullping-cash/07-unlimited.md`
- Read: `training-video-system/nullping-cash/08-done-for-you-profit.md`
- Read: `training-video-system/nullping-cash/09-instant-income.md`
- Read: `training-video-system/nullping-cash/10-automated-profits.md`
- Read: `training-video-system/nullping-cash/11-guaranteed-high-ticket-payouts.md`
- Read: `training-video-system/nullping-cash/12-cyber-protection.md`
- Read: `training-video-system/nullping-cash/13-reseller-license-rights.md`
- Read: `src/config/brand.config.ts`

**Produces:**
- A fixed roster of ten current feature names, current limits, and feature-specific strategic themes.
- Output directories `training-video-system/nullping-cash/mindset/` and `training-video-system/nullping-cash/thumbnails/`.

- [ ] Verify the repository is still dirty only in the already observed files and that no `.env.local` change is made.
- [ ] Verify the existing setup document still names the ten lesson topics and their current UI labels.
- [ ] Use the existing local audited UI as the source because the repository is dirty and must not be pulled or reset.

### Task 2: Write the ten mindset scripts

**Files:**
- Create: `training-video-system/nullping-cash/mindset/01-activate-first-asset.md`
- Create: `training-video-system/nullping-cash/mindset/02-publish-money-page.md`
- Create: `training-video-system/nullping-cash/mindset/03-pinterest-traffic-results.md`
- Create: `training-video-system/nullping-cash/mindset/04-unlimited.md`
- Create: `training-video-system/nullping-cash/mindset/05-done-for-you-profit.md`
- Create: `training-video-system/nullping-cash/mindset/06-instant-income.md`
- Create: `training-video-system/nullping-cash/mindset/07-automated-profits.md`
- Create: `training-video-system/nullping-cash/mindset/08-guaranteed-high-ticket-payouts.md`
- Create: `training-video-system/nullping-cash/mindset/09-cyber-protection.md`
- Create: `training-video-system/nullping-cash/mindset/10-reseller-license-rights.md`

**Produces:**
- Ten TTS-ready scripts, each 4–6 minutes, with one feature-specific belief, three practical behavior rules, one named scenario, one strategic warning, one action close, and a handoff to the matching existing Academy tutorial.

- [ ] Keep each lesson separate from the existing tutorial so the new track adds strategy rather than duplicate clicks.
- [ ] Ground advice in the existing feature behavior and numbers: five daily pin generations, ten pins, three-kit assets, ten Facebook variants, twenty-five to fifty groups per day, one hundred eighty sources, one hundred authority guides, and the actual account and license states where relevant.
- [ ] Use the approved conversational founder voice with short sentences, contractions, occasional audio tags, and honest manual-effort framing.
- [ ] Avoid unsupported income outcomes, testimonials, guarantees, old internal feature names, and free-training copy.
- [ ] End each lesson with a concrete same-day action and a reference to the matching existing tutorial.

### Task 3: Generate the ten thumbnails

**Files:**
- Create: `training-video-system/nullping-cash/thumbnails/nc-mindset-01-activate-first-asset.png`
- Create: `training-video-system/nullping-cash/thumbnails/nc-mindset-02-publish-money-page.png`
- Create: `training-video-system/nullping-cash/thumbnails/nc-mindset-03-pinterest-traffic-results.png`
- Create: `training-video-system/nullping-cash/thumbnails/nc-mindset-04-unlimited.png`
- Create: `training-video-system/nullping-cash/thumbnails/nc-mindset-05-done-for-you-profit.png`
- Create: `training-video-system/nullping-cash/thumbnails/nc-mindset-06-instant-income.png`
- Create: `training-video-system/nullping-cash/thumbnails/nc-mindset-07-automated-profits.png`
- Create: `training-video-system/nullping-cash/thumbnails/nc-mindset-08-guaranteed-high-ticket-payouts.png`
- Create: `training-video-system/nullping-cash/thumbnails/nc-mindset-09-cyber-protection.png`
- Create: `training-video-system/nullping-cash/thumbnails/nc-mindset-10-reseller-license-rights.png`

**Produces:**
- Ten no-character Academy companion thumbnails with consistent NullPing Cash branding and feature-specific abstract metaphors.

- [ ] Use the same near-black, cyan, blue, and purple visual kit in every prompt.
- [ ] Put the exact current feature title on the left, a readable `MINDSET` badge, the correct number badge, and the NullPing Cash wordmark in consistent positions.
- [ ] Use metaphors that reinforce the lesson: a blueprint for activation, a storefront for publishing, a steady signal for traffic, a portfolio grid for Unlimited, a campaign bundle for Done-For-You Profit, varied conversation cards for Instant Income, a route map for Automated Profits, an authority document stack for Guaranteed High-Ticket Payouts, a shield and status light for Cyber Protection, and a key/license seal for Reseller & License Rights.
- [ ] Inspect generated image text for spelling before saving final PNGs.

### Task 4: Validate the review package

**Files:**
- Read: `training-video-system/nullping-cash/mindset/*.md`
- Read: `training-video-system/nullping-cash/thumbnails/*.png`

**Produces:**
- A review-ready package containing exactly ten scripts and ten thumbnails.

- [ ] Confirm every script contains only spoken paragraphs and approved audio tags.
- [ ] Search the scripts for banned meta language, old/internal names, unsupported money claims, and free-training mentions.
- [ ] Confirm each script contains its exact current feature name and a same-day action.
- [ ] Confirm every PNG is 16:9, non-empty, readable, correctly numbered, and visibly branded.
- [ ] Run `ReadLints` only if any application code is touched; this plan should not touch application code.
- [ ] Leave all changes uncommitted for user review.
