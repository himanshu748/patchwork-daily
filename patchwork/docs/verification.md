# Verification record

Measured values from test runs and manual checks, newest first. Every entry names the
method and the date. The step report copies its numbers from here.

## Completed Day 6 mosaic (2026-12-05)

On 2026-12-05 UTC, valid scripted owner-test submissions through the real webview API took the live Day 6 mosaic from 20/64 to 64/64. Starting from 20/64, 44 additional unique tiles were accepted; three further valid submissions reinforced Tiles 0–2, which were already stitched by the other owner test account. At 13:08:46 UTC `/api/mosaic` reported `stitchedTotal: 64`, `complete: true`, `completeAtMs: 1796476126643` and version 67. Evidence files: [raw mosaic response](../../docs/evidence/live-day-6-complete-mosaic.json), [completed public post capture](../../docs/evidence/live-day-6-complete-64.png), [end card response](../../docs/evidence/live-day-6-endcard.json) and [credits response](../../docs/evidence/live-day-6-credits.json). The end card reported `complete: true`, help count 64 and all 64 tile indexes for the owner account. These are scripted valid inputs by owner test accounts: they verify server acceptance, completion state, mosaic accumulation and credits, not human performance or independent players.

## Realtime channel fix and Day 6 depth check (2026-12-05)

Machine: Linux, Node v24.22.3, run from `patchwork/` on the realtime-channel branch.

| What | Observed result |
| --- | --- |
| `npm test` | 172 tests passed in 34 files. No failures or skips. One pre-existing ESLint warning in `src/client/game.tsx`. |
| `npm run build` | Passed TypeScript, Vite and bundle checks. |
| Client JavaScript | 88,505 bytes gzipped of 133,120 allowed. |
| Launch-screen JavaScript | 11,777 bytes gzipped of 15,360 allowed. |

During the live Day 6 check, the open expanded mosaic did not receive a realtime message after a valid extra stitch, then caught up through fallback polling. The installed `@devvit/realtime` 0.15.4 client rejects channel names containing anything other than letters, numbers and underscores; the app was using hyphenated Day_Key channels such as `pw-2026-12-05`. In the live webview, direct use of the bundled `connectRealtime` threw `invalid channel name "pw-2026-12-05"`, while the underscore channel `pw_2026_12_05` received the platform's realtime subscribed acknowledgement and then disconnected cleanly. The current [Devvit realtime overview](https://github.com/reddit/devvit-docs/blob/main/docs/capabilities/realtime/overview.md) documents only the `:` restriction and even shows hyphenated example channels, so this is a docs-versus-installed-runtime disagreement. The code now uses underscore channels such as `pw_2026_12_05` on both publisher and subscriber. The fixed branch was privately uploaded as 0.0.5 with the allowed `npm run deploy` and installed in `r/patchwork_daily_dev` after explicit owner authorization. In the live Day 6 Mosaic_View, valid extra Tile 19 was accepted by the real server and the open view changed from 18/64 to 19/64 in about 0.7 seconds. Instrumentation recorded zero additional `/api/mosaic` fetches between the submission and the update, so the change arrived by realtime push rather than fallback polling. The input was scripted and owner-controlled, so this verifies realtime delivery, not human performance or independent players. A follow-up two-client check then opened Mosaic_View in two visible side-by-side Chrome windows using the same owner account. The first window submitted valid extra Tile 20 through the real webview API; the observer window changed from 19/64 to 20/64 in about 0.6 seconds while recording zero `/api/mosaic` fetches. This verifies cross-client realtime propagation between simultaneous visible clients, not independent users.

## Day 6 scored and extra stitches (2026-12-05)

On 2026-12-05 UTC, `u/Sad-Magazine9819` solved assigned 7×7 Tile 0 in the live [Day 6 · Frosty Star Glyph](https://www.reddit.com/r/patchwork_daily_dev/comments/1yd3br1/day_6_frosty_star_glyph/) post. The real Devvit server accepted it as a scored stitch with Solve_Count 1, score 4585, solve time 26.605 seconds against par 122 seconds and 0 mistakes. The same session then solved extra Tile 1; the server accepted it with `kind: "extra"` and Solve_Count 1. Inputs were valid grids submitted through the real webview API, so this is live server evidence rather than human performance evidence. Independent multi-player propagation, moderator actions and flair remain unverified.

## Native Day 5 stitch capture (2026-12-04)

On 2026-12-04 UTC, `u/Sad-Magazine9819` solved the assigned 6×6 tile in the live [Day 5 · Linen Basketweave](https://www.reddit.com/r/patchwork_daily_dev/comments/1yc9gkx/day_5_linen_basketweave/) post. The server-confirmed end card showed 1/64 stitched, score 238, time 7:36 against par 1:49, 0 mistakes, rank #1 of 1 and streak 2. The mosaic view showed the stitched tile at 1/64. The [edited 53-second native capture](patchwork-day5-native-demo.mp4) was cut from one continuous cloud-browser recording; pauses were removed and one input sequence was slowed for legibility. Inputs were scripted pointer events, so the time and score are server evidence but not human performance evidence. A later signed-out incognito second-viewer check reached Reddit's anti-bot challenge, so independent second-viewer propagation is not verified here.

## Public rollover check (2026-12-04)

On 2026-12-04 UTC, a signed-out cloud browser read the public subreddit feed. It showed [Day 3 · Hollow Star Glyph](https://www.reddit.com/r/patchwork_daily_dev/comments/1yajcht/day_3_hollow_star_glyph/) created at 00:00:01 UTC on December 2, [Day 4 · Bright Flying Geese](https://www.reddit.com/r/patchwork_daily_dev/comments/1ybexr6/day_4_bright_flying_geese/) created at 00:00:02 UTC on December 3, and [Day 5 · Linen Basketweave](https://www.reddit.com/r/patchwork_daily_dev/comments/1yc9gkx/day_5_linen_basketweave/) created at 00:00:00 UTC on December 4. This verifies scheduled daily rollover posts through Day 5. It does not verify realtime propagation between simultaneous viewers, moderator actions or flair.

## Native Reddit playtest (2026-11-30)

On 2026-11-30 the app was registered as `patchwork-daily` and privately uploaded as v0.0.1. App page: https://developers.reddit.com/apps/patchwork-daily . Private playtest subreddit: https://www.reddit.com/r/patchwork_daily_dev .

The install trigger created the post "Day 1 · Orchard Flying Geese" at 03:18 UTC: https://www.reddit.com/r/patchwork_daily_dev/comments/1y8xh5z/ .

In the real webview the owner account was assigned a 5 by 5 tile with row clues 0 0 1 1 3 and column clues 0 0 1 1 3, and the first-move instruction was visible. Filling the five correct squares was accepted by the server. The end card showed "1/64 stitched", score 883, time 1:10 against par 1:02, 0 mistakes, rank #1 of 1, streak 1 and "Not enough solves yet to compare". "Share as comment" returned "Comment posted." The post's comment count became 2 with one reply under the app's stickied comment. "View mosaic" opened the Day 1 mosaic at 1/64 with the heat overlay toggle.

Inputs were scripted pointer events in the real webview. As of this check, not yet observed: a second account, the realtime update between two viewers, the daily rollover post, moderator actions and flair. A second owner account and public rollover posts were verified in later entries above.

## Repository audit (2026-11-28)

Scope: application source at `737963ee261f17f4ebd0a4ee89b4fe4f2d28da1e`.
Linux, Node v24.22.3, with both commands run from `patchwork/`.

| What | Observed result |
| --- | --- |
| `npm test` | 162 tests passed in 31 files. No failures or skips. |
| `npm run build` | Passed TypeScript, Vite and bundle checks. |
| Client JavaScript | 87,548 bytes gzipped of 133,120 allowed. |
| Launch-screen JavaScript | 11,163 bytes gzipped of 15,360 allowed. |
| Offline Chromium, guest practice | At 360 px, solved a 5×5 tile by touch. At 1440 px, solved it with the keyboard. Both showed the sign-in prompt. Neither sent a submission request or logged a client error. |

The browser loaded the built game from a local test server with a fixed
assignment response. This checks the built client, layout and guest
interaction. An owner-authorized native Reddit playtest, judge-accessible
post is still pending.

## Step 5: Mosaic_View, Credits_View and completed state (2026-11-26, date of the runs)

Machine: macOS (darwin), Node v24.22.1, run from `patchwork/`.

| What | Value | Method |
|---|---|---|
| `npm test` | 162 passed, 0 failed, 0 skipped; 31 files; 25.52 s | `vitest --run` summary line after the final change. |
| `npm run build` | pass | `tsc --build` with 0 errors, `vite build`, `tools/check-bundle.mjs`. |
| Client JavaScript total, Req 27.3 | 87,548 bytes gzipped of 133,120 | `check-bundle.mjs`: `game.js` 76,385, `track.js` 10,583, `default.js` 580. |
| Launch screen JavaScript, Req 27.3 | 11,163 bytes gzipped of 15,360 | same script: `default.js` plus its static import `track.js`. |
| Credits, Property 29 | 100 generated complete-mosaic cases pass | `src/server/core/credits.test.ts`: exact 64 First_Stitcher rows, at most 10 helpers in score order, unavailable users as null and expired helper data. |
| Live snapshot ordering, Property 54 | pass in the same `vitest --run` | `src/shared/wire.test.ts`; `src/client/lib/live.ts` calls the same `isNewerSnapshot` rule. |
| Devvit playtest startup | client and server rebuilds pass; playtest stops before connecting because the app does not exist yet | `npm run dev` output: `Server rebuild complete`, `Client rebuild complete`, then `Your app doesn't exist yet - you'll need to run 'npx devvit init' before you can playtest your app.` |

Found and fixed during the step: Devvit Redis rejects `limit` on a rank-ordered `zRange`; top helpers now read ranks 0 to 9 with `reverse: true` and no `limit`. Realtime messages of a different generation are not merged into stale metadata, so a regeneration falls back to the next full snapshot fetch.

## Step 4: Scheduler, Tile_Assigner, Validator, Leaderboard, Streak_Tracker and Flair_Manager (2026-11-25, date of the runs)

Machine: macOS (darwin), Node v24.22.1, run from `patchwork/`.

| What | Value | Method |
|---|---|---|
| `npm test` | 159 passed, 0 failed, 0 skipped; 30 files; 27.80 s | `vitest --run` summary line after the final change. |
| `npm run build` | pass | `tsc --build` with 0 errors, `vite build`, `tools/check-bundle.mjs`. |
| Client JavaScript total, Req 27.3 | 85,732 bytes gzipped of 133,120 | `check-bundle.mjs`: `game.js` 75,029, `track.js` 10,121, `default.js` 582. |
| Launch screen JavaScript, Req 27.3 | 10,703 bytes gzipped of 15,360 | same script: `default.js` plus its static import `track.js`. |
| Concurrent assignment, Req 28.5 | examples at 100 and 1,000 users pass; Property 20 passes 100 generated interleavings at 1 to 120 users | `src/server/core/assign.test.ts` with `fc.scheduler()` driving the instrumented Redis mock. |
| Concurrent Stitches, Req 28.6 | repeated same-user submissions record exactly one Stitch; 2 to 100 concurrent users record the expected Solve_Count and one First_Stitcher | `src/server/core/stitch.test.ts` Properties 25 and 26. |
| Redis failure handling, Req 9.12, Req 12.8, Req 27.9 | every generated single-command assignment failure retries within the documented residue; every generated Stitch failure is either not saved with state unchanged or saved once | `src/server/core/failures.test.ts` Property 30, 100 generated cases for assignment and 100 for Stitch. |
| Generation switch failure, Req 22.3, Req 22.4 | a failure at any generated command index leaves generation 0 active, removes replacement Tiles and allows a clean retry | `src/server/core/generation.test.ts` Property 61, 100 generated cases. |
| Validator, scoring, streak and flair properties | all pass in the same `vitest --run` | `validate.test.ts`, `stitch.test.ts`, `streak.test.ts`, `leaderboard.test.ts`, `flair.test.ts`. |

Found and fixed during the step closeout: `@devvit/test` restores `vi.spyOn` mocks after every test, which silently disabled the Redis fault injector after the first test. The harness now monkey-patches Redis once and clears hooks after each test. Two property tests also reused player identities across generated cases; their users are now unique per case. The generation fault property now injects one failing command rather than a permanent outage, matching the retryable-failure requirement.

## Step 3: Play_Screen, Stitch_Animation, End_Card (2026-11-20, date of the runs)

Machine: macOS (darwin), Node v24.22.1, run from `patchwork/`.

| What | Value | Method |
|---|---|---|
| `npm test` | 97 passed, 0 failed, 0 skipped; 18 files | `vitest --run` summary line, run 3 times in a row after the last change, all green. The 3 repository checks skipped in step 2 now run. |
| `npm run build` | pass | `tsc --build` (0 errors), `vite build`, `tools/check-bundle.mjs`. |
| Client JavaScript total, Req 27.3 | 85,732 bytes gzipped of 133,120 | `check-bundle.mjs`: gzip level 9 of every `.js` file in `dist/client` (`game.js` 75,029, `track.js` 10,121, `default.js` 582). |
| Launch screen JavaScript, Req 27.3 | 10,703 bytes gzipped of 15,360 | same script: `default.js` (582) plus its static import `track.js` (10,121, the shared chunk with the Journeys client, tokens and the client-side Shared_Logic). |
| 360 px layout, Tile_Size 7, Req 10.7, Req 26.7 | Cells 44×44 CSS px spanning x = 48 to 356 (308 px), first row level with the first row Clue (y = 136); page `scrollWidth` 360 = viewport width (no horizontal scroll) | `format.test.ts` (`playLayout(7, 360)`) and the built `game.html` in Chromium (Playwright) at 360×740, reading `getBoundingClientRect` of the Cells. |
| Full flow in a browser, light and dark | Ghost_Hand plays and stops; a drag-solved Tile submits once; Stitch_Animation flies the Tile into the Mosaic; End_Card shows; "Help another tile" opens a new Tile; launch screen paints from `postData`. 0 console errors and 0 warnings after the favicon fix. | Built `dist/client` served by a scratch Node server outside the workspace that answered `/api/*` with Tiles from `generateMosaic`/`sliceToTiles` for 2026-11-21 and fixed End_Card values; deleted after the run. This is a layout and flow check only, not a playtest: the real Server routes come in step 4. |
| Analytics isolation, Property 47 | `track` returns synchronously with no escaped rejection and no leftover timer when the Journeys client resolves, rejects, throws or never settles (100 generated cases) | `src/client/lib/track.test.ts` with the Journeys client module mocked. |

Found and fixed during the step: the grid's 2 px border pushed the Cells 2 px off the Clues and the pointer maths (now an outline); the missing favicon caused one console error (now `<link rel="icon" href="data:,">`); Property 50's generator could produce an all-empty grid, which no real Tile is (Req 4.9), and failed on seed 1058802080 (now filtered).

## Step 2: Shared_Logic (2026-11-16, date of the run)

Machine: macOS (darwin), Node v24.22.1, run from `patchwork/`.

| What | Value | Method |
|---|---|---|
| `npm test` | 70 passed, 0 failed, 3 skipped; 13 files; about 6 s | `vitest --run` summary line. The 3 skips are the `tools/repo.test.ts` checks for `tokens.css`, `src/client/` and `devvit.json`, which do not exist until the owner-created template lands (D3). |
| `npm run build` | pass | `tsc --build`, 0 errors. |
| 120-day window, Req 28.3 | 7,680 Tiles, each uniquely solvable by a fresh `solveNonogram` call equal to the stored Solution | `src/shared/day120.test.ts` over 2026-11-30 to 2027-03-29. |
| Solver timing, Req 4.4/5.5 | longest single `solveNonogram` 0.13 ms (limit 50 ms) | `performance.now()` inside the window test, one untimed warm-up day first. A cold first run measured 12.70 ms. |
| Slicer timing, Req 4.10 | longest `sliceToTiles` 4.9 ms (limit 5 s) | same test; a cold first run measured 128.4 ms. |
| Weekly curve, Req 28.4 | 0 failures over the window's 17 complete weeks; mean per-Tile difficulty Monday to Sunday: 15.8, 17.7, 19.0, 26.4, 28.8, 39.2, 41.4 | Property 18 in `day120.test.ts`. |
| Curve robustness beyond the window | 0 failures over 104 weeks from 2025-01-06 | calibration search run before the candidate settings were frozen (D29); the calibration files were deleted after the constants were frozen. |
| Perturbation mix over the window | 6,470 unchanged (84.2%), 1,108 perturbed (14.4%), 102 fallback (1.3%) of 7,680 Tiles | counters in `day120.test.ts`. |
| Largest `postData` case | 1,186 bytes (limit 2,000) | `wire.test.ts`: complete 56×56 Mosaic, Day_Number 99,999, generation 999, 40-character Motif name. Matches the 1,186 bytes computed in design.md (h). |
| Palette, Req 26 (D31) | `checkPalette` and `checkTextContrast` pass in light and dark mode; a deliberately bad palette fails both checkers | `palette.test.ts` (Property 66). Frozen values: Navy #0e192f/#a8bde6, Rust #ce7955/#a65430, Teal #15473b/#b6f7ee, Ochre #826026/#c18215. The search kept a margin of about 8% (light) and 4% (dark) above the 1.5:1 pairwise floor under the worst colour-vision simulation. |

Later steps append their playtest and performance records below this line.
