# Patchwork Daily

**Tagline:** Solve one crisp nonogram tile and watch it stitch live into a 64-tile mosaic the entire subreddit uncovers together.

## Inspiration

Nonograms are usually solitary: you fill a grid, reveal a small pixel picture, and close the tab. Patchwork Daily turns that calm 60-second logic puzzle into a shared community quilt. Every Redditor who opens today's post solves one piece of a hidden 8×8 artwork—so players dropping in hours apart each leave colorful stitches for the next person to discover until all 64 tiles come together into one finished picture.

## What it does

- **Instant live mosaic right in the Reddit feed:** The inline post card renders today's 8×8 mosaic directly from `postData`—showing uncovered indigo, terracotta, pine, and ochre quilt squares beside the stitched counter (`47/64 stitched`) and motif name—then quietly refreshes from `/api/mosaic` without blocking a tap on **Play**.
- **Clean, responsive nonogram play:** Each player is assigned an unstitched tile scaled to the day of the week (5×5 Mon–Wed, 6×6 Thu–Fri, 7×7 Sat–Sun). Drag to paint runs, right-click or toggle **Mark X** to cross out blanks, or play entirely by keyboard (`Arrows`, `Space`, `X`, `Backspace`), with satisfied clues striking through automatically and a gentle first-time ghost-hand hint.
- **Live realtime stitching & post-solve depth:** When your grid matches every clue, the server verifies the solution and flies your solved tile directly into its slot on the shared mosaic. Open viewers see newly stitched tiles pop in within a second via Devvit Realtime. Your result card displays your score, time vs. par, mistake count, daily rank, speed percentile histogram, rolling grace streak, opt-in streak flair, and an optional comment share.
- **Cooperative finish & Stitcher Credits:** After your daily scored tile, tap **Help another tile** to pitch in on remaining squares without inflating your score, explore the full mosaic with a **Heat overlay** showing tile activity, and unlock the **Credits** wall celebrating top helpers and all 64 first stitchers when the quilt hits `64/64`.

## How we built it

- **Deterministic quilt generator & uniqueness solver (`patchwork/src/shared/`):** Every UTC date seeds a procedural quilt motif (Flying Geese, Star Glyph, Basketweave, and more) in a WCAG-checked four-color palette. The slicer cuts the artwork into 64 tiles and runs a dedicated nonogram solver on every single tile—deterministically adjusting any ambiguous tile until all 64 have a provably unique logical solution.
- **Compact bit-packed wire format & strict budgets:** All 64 tiles' 2-bit palette pixels and stitched bitmask pack into under 2 KB for Devvit's `postData`, keeping the framework-free inline splash under 15 KB gzipped and total client JS under 130 KB gzipped (enforced on every build via `tools/check-bundle.mjs`).
- **Devvit Web + Hono + Redis + Realtime (`patchwork/src/server/`):** Handles fair tile assignment, server-side grid validation, atomic stitch recording, real-time channel broadcasts to concurrent mosaic viewers, UTC midnight scheduling, and moderator regenerate/skip/review menus.

## Challenges we ran into

- **Guaranteeing 64 uniquely solvable tiles from procedural art:** Pretty quilt motifs frequently contain 2×2 checkerboard ambiguities that make a nonogram unfair to deduce. Building an automatic uniqueness checker and deterministic tie-breaking adjuster into the slicer guarantees every tile on every day is 100% logically deducible—verified across 120 consecutive simulated days in our test suite.
- **Fitting a full 64-tile color mosaic into `postData`:** Encoding a 64-tile 7×7 four-color mosaic naively blows past Devvit's 2 KB inline payload limit. Tight 2-bit pixel packing paired with a 16-hex-character stitched bitmask keeps every daily post fast and self-contained in the feed.
- **Keeping concurrent mosaic viewers smoothly in sync:** Devvit Realtime updates the shared canvas immediately when any player finishes a stitch, while monotonic `(gen, version)` checks and fallback polling guarantee open mosaics never jump backward or go silently stale.

## Accomplishments that we're proud of

- **A genuinely cooperative Reddit game:** Instead of isolating every player on an identical solo grid, Patchwork gives every solver a distinct piece of a shared canvas—turning individual 60-second puzzles into a collective `64/64` finish with real Stitcher Credits.
- **Disciplined craft and automated guardrails:** Every design token is validated against `src/shared/palette.ts` in both light and dark modes, zero unallowlisted dependencies or external fetches exist, inline JS stays well under 15 KB gzipped, and the full Vitest + property-based test suite verifies solver soundness, realtime monotonicity, privacy, and resilience.

## What's next for Patchwork Daily

- **Community Quilt Editor & Sunday Vote:** Let players paint their own four-color quilt patterns (validated live by the same uniqueness slicer) and vote on Sunday's featured community mosaic.
- **Completed Quilt Gallery:** Archive finished subreddit mosaics in a browsable seasonal wall with stitcher credits and completion times.
- **Co-op Speed Milestones:** Celebrate community-wide completion streaks and fastest full-quilt finishes across the subreddit.

## Built with

`devvit` `devvit-web` `react` `typescript` `hono` `redis` `devvit-realtime` `canvas` `vite` `vitest` `fast-check`

## Links

- **Play today's mosaic:** https://www.reddit.com/r/patchwork_daily_dev/comments/1ydvvjn/day_7_hollow_flying_geese/
- **Demo subreddit:** https://www.reddit.com/r/patchwork_daily_dev/
- **Devvit app listing:** https://developers.reddit.com/apps/patchwork-daily
- **Day 5 stitch video:** https://youtu.be/MIU9nBUMNAQ
- **Repository:** https://github.com/himanshu748/patchwork-daily
- **Devpost:** https://devpost.com/software/patchwork-daily
