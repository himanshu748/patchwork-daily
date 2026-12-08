# Patchwork Daily

A cooperative daily nonogram inside a Reddit post: solve one small tile to stitch your piece into a shared 64-tile community mosaic.

[Play today's mosaic on Reddit](https://www.reddit.com/r/patchwork_daily_dev/comments/1ydvvjn/day_7_hollow_flying_geese/) ·
[Demo subreddit](https://www.reddit.com/r/patchwork_daily_dev/) ·
[Day 5 stitch capture](https://youtu.be/MIU9nBUMNAQ) ·
[Devpost](https://devpost.com/software/patchwork-daily) ·
[Devvit app listing](https://developers.reddit.com/apps/patchwork-daily)

<img src="docs/devpost/thumbnail.png" width="640" alt="Patchwork Daily end card showing the shared 8x8 community quilt mosaic alongside score, solve time, rank, and streak">

## How a round plays

1. **Open today's post** on [r/patchwork_daily_dev](https://www.reddit.com/r/patchwork_daily_dev/comments/1ydvvjn/day_7_hollow_flying_geese/) to see how many of the 64 quilt tiles the subreddit has already uncovered, then tap **Play**.
2. **Solve your assigned nonogram tile:** Row and column numbers give the lengths of filled runs in order (e.g., `2 1` means two filled squares, at least one blank, then one filled square). Tap or drag to fill; right-click, long-press, or toggle **Mark X** to rule out empty cells. Keyboard play uses Arrow keys, `Space`, `X`, and `Backspace`.
3. **Watch your tile stitch live into the mosaic:** As soon as your grid satisfies every clue, the server verifies the solution and animates your tile straight into the shared 8×8 quilt—pushing the update live to everyone viewing the mosaic via Devvit Realtime.
4. **Keep stitching together:** Your first solve each day earns your daily score, rank, speed percentile, and streak (with one grace miss per rolling week). Tap **Help another tile** to uncover extra squares for the subreddit, toggle the **Heat overlay** on the full mosaic, and unlock **Stitcher Credits** once all 64 tiles are complete.

Tiles scale across the week—5×5 Monday through Wednesday, 6×6 Thursday and Friday, and 7×7 on weekends.

## Try it locally

The Devvit Web app lives in [`patchwork/`](patchwork/). Requires Node.js 24.18 or later:

```sh
cd patchwork
npm ci && npm run preview
```

Open `http://localhost:5191/splash.html` or `http://localhost:5191/game.html` for a local mosaic running the real API routes over in-memory Redis (no Reddit login needed).

## Under the hood

- **Architecture:** Pure deterministic TypeScript generator, tile slicer, and uniqueness-verifying nonogram solver in `patchwork/src/shared/`; Hono + Devvit Redis + Devvit Realtime server in `patchwork/src/server/`; lightweight framework-free inline launch canvas (`splash.html`, <= 15 KB gz) and React expanded client (`game.html`, <= 130 KB total JS gz) in `patchwork/src/client/`.
- **Daily automation & integrity:** A scheduled UTC midnight job generates each day's quilt motif, slices it into 64 uniquely solvable tiles, and publishes the post automatically. Every tile submission is validated on the server before stitching, broadcasting live updates via Devvit Realtime with periodic fallback refresh.
- **Verification & links:** Exact live Reddit records (including completed 64/64 Day 6 mosaic and two-window realtime propagation captures), app playtest steps, and caveats live in [PROOF.md](PROOF.md), [`patchwork/README.md`](patchwork/README.md), and [the verification record](patchwork/docs/verification.md).

## License

MIT © Himanshu Kumar ([LICENSE](LICENSE)). The app in `patchwork/` started from the Reddit Devvit template; that template's BSD-3-Clause notice is kept in [`patchwork/LICENSE-devvit-template.md`](patchwork/LICENSE-devvit-template.md).
