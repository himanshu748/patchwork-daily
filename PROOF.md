# Judge proof

A cooperative Reddit nonogram: solve a tile to reveal part of the daily mosaic.

[Open the submitted Reddit post](https://www.reddit.com/r/patchwork_daily_dev/comments/1y8xh5z/).

| Claim | Evidence | How to verify |
| --- | --- | --- |
| Devpost showed this entry submitted to Reddit’s Game of the Day Hackathon. | [Devpost screenshot](docs/evidence/devpost-submitted-2026-12-02.png) | The December 2, 2026 capture shows the project title and “Submitted to” event. |
| The submitted Reddit post opens the installed app. | [Open evidence](https://devpost.com/software/patchwork-daily) | Confirmed Devpost status and opened the app in signed-in Chrome at 390px on Dec 2; this account reached an existing result screen. |

**Limits.** Moderator actions, flair, and the realtime update between two simultaneous viewers were not verified. [Local verification](patchwork/docs/verification.md) is separate from the live test below.

## Owner test accounts

On December 2, 2026, at 390px, `u/jhahimanshu653` reopened an [existing result](docs/evidence/owner-primary-390.png) showing 4/64 stitched and rank 1 of 1. In a separate signed-in Chrome profile, `u/Sad-Magazine9819` opened the [past mosaic puzzle](docs/evidence/owner-secondary-390.png) and toggled Mark X without submitting a tile on that past mosaic.

On December 2, 2026 UTC, `u/jhahimanshu653` and `u/Sad-Magazine9819` each solved one tile in [live Day 3 · Hollow Star Glyph](https://www.reddit.com/r/patchwork_daily_dev/comments/1yajcht/) from separate signed-in Chrome profiles at 390px. The [first result](docs/evidence/live-day-3-primary-390.png) showed 1/64 stitched and rank 1 of 1; the [second result](docs/evidence/live-day-3-secondary-390.png) showed 2/64 stitched and rank 2 of 2. Both are real owner test solves. The inputs were scripted from the displayed clues, so the recorded timings are not human performance evidence. The app still said there were too few solves to compare.

On December 5, 2026 UTC, `u/Sad-Magazine9819` solved assigned 7×7 Tile 0 in live Day 6. The real server accepted it as a scored stitch with score 4585, 0 mistakes and Solve_Count 1. The same session then solved extra Tile 1, accepted with `kind: "extra"` and Solve_Count 1; a second extra Tile 2 was also accepted for that owner test account. `u/jhahimanshu653` then solved assigned 7×7 Tile 3, accepted as a scored stitch with score 5273, 1 mistake and Solve_Count 1 after one rejected incorrect grid. The live mosaic then showed [4/64 stitched](docs/evidence/live-day-6-four-tiles.png), with Tiles 0–3 visible. Inputs were valid grids submitted through the real webview API, so this is live server evidence rather than human performance evidence. These are still owner test accounts, not independent players.

On December 4, 2026 UTC, `u/Sad-Magazine9819` solved a live Day 5 6×6 tile. The server-confirmed end card showed 1/64 stitched, score 238, 0 mistakes, rank #1 of 1 and streak 2, and the mosaic view showed the stitched tile. The [edited 53-second native capture](patchwork/docs/patchwork-day5-native-demo.mp4) was cut from one continuous cloud-browser recording; inputs were scripted pointer events, so it is server evidence rather than human performance evidence. A signed-out incognito second-viewer check reached Reddit's anti-bot challenge, so independent second-viewer propagation is not verified.

On December 4, 2026 UTC, a signed-out cloud browser read the public subreddit feed. It showed [Day 3 · Hollow Star Glyph](https://www.reddit.com/r/patchwork_daily_dev/comments/1yajcht/day_3_hollow_star_glyph/) created at 00:00:01 UTC on December 2, [Day 4 · Bright Flying Geese](https://www.reddit.com/r/patchwork_daily_dev/comments/1ybexr6/day_4_bright_flying_geese/) created at 00:00:02 UTC on December 3, and [Day 5 · Linen Basketweave](https://www.reddit.com/r/patchwork_daily_dev/comments/1yc9gkx/day_5_linen_basketweave/) created at 00:00:00 UTC on December 4. This verifies scheduled daily rollover posts through Day 5; it does not verify realtime propagation, moderator actions, or flair.

Later on December 5, 2026 UTC, `u/jhahimanshu653` solved valid extra Tiles 5–18 except Tile 4 in the same live Day 6 mosaic. The real server accepted each submission with `kind: "extra"` and Solve_Count 1; Tile 4 was assigned once but never submitted and remains open. The already-open expanded mosaic view then showed [18/64 stitched](docs/evidence/live-day-6-eighteen-tiles.png). These extra solves used valid scripted grids through the real webview API, so they verify server acceptance, mosaic accumulation and playable depth, not human performance or independent players. During this check the open view caught up through fallback polling; realtime push and simultaneous-viewer propagation remain unverified.
