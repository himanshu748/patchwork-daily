# Patchwork

Patchwork is a daily cooperative nonogram built as a
[Devvit Web Interactive Post](https://developers.reddit.com/docs). A daily post
contains one hidden 8×8 mosaic of 64 tiles. A player solves one tile from its row
and column clues to reveal that part of the shared image.

## Status

On 2026-11-30 the app was registered as `patchwork-daily` and privately uploaded as v0.0.1. The app page is https://developers.reddit.com/apps/patchwork-daily and the playtest subreddit is https://www.reddit.com/r/patchwork_daily_dev .

The install trigger created the post "Day 1 · Orchard Flying Geese" at 03:18 UTC: https://www.reddit.com/r/patchwork_daily_dev/comments/1y8xh5z/ . In the real webview the owner account was assigned a 5 by 5 tile with row clues 0 0 1 1 3 and column clues 0 0 1 1 3, and the first-move instruction was visible. Filling the five correct squares was accepted by the server. The end card showed "1/64 stitched", score 883, time 1:10 against par 1:02, 0 mistakes, rank #1 of 1, streak 1 and "Not enough solves yet to compare". "Share as comment" returned "Comment posted." The post's comment count became 2 with one reply under the app's stickied comment. "View mosaic" opened the Day 1 mosaic at 1/64 with the heat overlay toggle.

Inputs were scripted pointer events in the real webview. A second owner test account is documented in [the judge proof](../PROOF.md), public daily rollover posts through Day 5 are documented in the [verification record](docs/verification.md), and an [edited native Day 5 stitch capture](docs/patchwork-day5-native-demo.mp4) records a server-confirmed solve. On Day 6 the live server accepted valid scripted owner-test submissions through 64/64 stitched and `complete=true`; the completion evidence and exact limits are in [the judge proof](../PROOF.md). Cross-client realtime propagation is verified between simultaneous visible viewers using the same owner account. Not yet observed: moderator actions and flair.

## Submission status

Patchwork Daily was submitted to Reddit's Game of the Day hackathon on Devpost on 2026-11-30: https://devpost.com/software/patchwork-daily . The demo subreddit https://www.reddit.com/r/patchwork_daily_dev is public. The test post given to judges is https://www.reddit.com/r/patchwork_daily_dev/comments/1y8xh5z/day_1_orchard_flying_geese/ . The Devpost entry did not opt into the special prizes. The app is a private upload and is not published for review. An [edited native Day 5 stitch capture](docs/patchwork-day5-native-demo.mp4) is in the repository; the Devpost entry links the hosted 53-second demo at https://youtu.be/MIU9nBUMNAQ .

## Play a tile

1. Open [today's puzzle in the public subreddit](https://www.reddit.com/r/patchwork_daily_dev/new/)
   or [the submitted Day 1 post](https://www.reddit.com/r/patchwork_daily_dev/comments/1y8xh5z/day_1_orchard_flying_geese/)
   and choose **Play**. The numbers beside a row or column
   give the lengths of its filled runs in order. For example, `2 1` means a run
   of two filled cells, at least one gap, then a single filled cell.
2. Tap or drag to fill cells. Use the X toggle or a long press to mark cells you
   know are empty. Use the arrow keys to move with a keyboard, Space to fill,
   X to mark empty, and Backspace or Delete to clear.
3. When the grid satisfies its clues, Patchwork submits the tile. After a
   verified stitch, open the mosaic to see the reveal or **Help another tile**
   to keep stitching. Sharing a comment is a separate, optional action.

Guest practice asks the player to sign in before recording a stitch. The daily
post supports one scored tile per signed-in player. Extra tiles and tiles
solved after that UTC day help complete the mosaic without adding a daily
score. Once the mosaic is complete, visitors can reinforce a tile with fewer
solves. The completed view shows stitcher credits when available.

## Daily puzzle and streaks

Each day's scheduled post uses a UTC date. The generator seeds a procedural
pattern from that date, and the slicer checks every tile for a unique
solution. It adjusts a tile deterministically and rechecks it if needed.
Tiles are 5×5 Monday to Wednesday, 6×6 Thursday and Friday, and 7×7 on
Saturday and Sunday. See the [plan](PLAN.md#4-mosaic_generator) and the
[generator verification](docs/verification.md).

A score on the next UTC day extends a streak. A single missed day can be
forgiven once in a rolling seven-day window. The missed day adds no point.
For example, scores on Monday, Tuesday and Thursday count as a streak of
three using grace on Thursday. If Saturday is the player's next score, a
second single-day gap in that window resets the streak to one.

## Verify the code

Run from this directory with Node.js 24.18 or newer. The pinned version is in
[`.nvmrc`](.nvmrc).

```sh
npm ci
npm test
npm run build
```

The tests use local Devvit mocks. The build checks TypeScript and the launch
and full-client compressed JavaScript budgets. See the
[verification record](docs/verification.md) for exact results and for the
scope of earlier browser checks. These checks require no Reddit login.

Run `npm run preview` for a browser preview at `http://localhost:5191`. Open
`splash.html` or `game.html`. It serves the built client with the real API
routes over in-memory Redis, a fixed simulated signed-in user and a generated
local mosaic. The page is labelled `Local preview: simulated Reddit data`. It
needs no Reddit login and is not part of the Devvit server bundle.

## Judge access and owner playtest

Patchwork is unpublished. The
[Devpost entry](https://devpost.com/software/patchwork-daily) was submitted on 2026-11-30.
The editor for community art and the Sunday vote are planned work.

The owner signs in from their own terminal and runs these commands from this directory.

```sh
devvit login
npm run deploy
npm run dev
```

`npm run deploy` uploads a testable version. Follow the
[Devvit playtest guide](https://developers.reddit.com/docs/guides/tools/playtest)
to find the test subreddit. Use the live post to check the tap-through from
the feed, a scored stitch, mosaic progress in another session, a guest
practice solve, and next-day rollover. Record any failures before the owner
submits. The [event rules](https://redditgameofday2026.devpost.com/rules)
require the app listing and the test subreddit and game-post links. A video
is optional in those rules. If the owner supplies one, capture the real post
and keep it under one minute.

## Implementation

- [`src/shared/`](src/shared/) contains the deterministic generator, tile
  slicer, nonogram solver and rules.
- [`src/server/`](src/server/) assigns tiles, validates solutions, and stores
  stitches, progress, scores and credits in Devvit Redis.
- [`src/client/`](src/client/) contains the inline preview, responsive board,
  stitch animation, results and shared mosaic. Devvit realtime updates the
  mosaic with periodic refresh as a fallback.
- The app uses [Devvit Journeys](https://developers.reddit.com/docs/capabilities/analytics/devvit-journeys)
  for analytics. Journeys records nothing while this app is unpublished, and
  there are no recorded adoption figures to report.
