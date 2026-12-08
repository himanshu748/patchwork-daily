# Patchwork Daily — First-30-Seconds UX & Polish Audit

Audit of what a first-time player or reviewer hits in the first 30 seconds of opening Patchwork Daily, grounded in the built client (`patchwork/src/client/splash.ts`, `patchwork/src/client/play/PlayScreen.tsx`, `patchwork/src/client/play/useCellInput.ts`, `patchwork/src/client/end/EndCard.tsx`, `patchwork/src/client/mosaic/MosaicView.tsx`, `patchwork/src/client/game.css`, `patchwork/src/client/launch.css`).

## Fixed on this branch (`hark/devpost-polish`)

1. **Right-click on desktop cells opened the browser menu instead of marking X (`patchwork/src/client/play/useCellInput.ts`)**
   - *Before:* `onPointerDown` ignored non-left mouse buttons without handling `contextmenu`, so desktop nonogram players trying the universal right-click-to-X reflex popped up the browser context menu instead.
   - *Fix:* Added `onContextMenu` to `useCellInput` to prevent the context menu on grid cells and toggle `KeyX` directly on the clicked cell (with a regression test in `useCellInput.test.ts`).

2. **Play screen lacked tile & mosaic context (`patchwork/src/client/play/PlayScreen.tsx`, `patchwork/src/client/game.css`)**
   - *Before:* Dropping from the splash into `PlayScreen` showed only the timer and toggle buttons with no indication of which day or which of the 64 mosaic tiles the player was solving (or whether it was a scored tile, extra helper tile, or guest practice).
   - *Fix:* Added a compact `.play-head` line (`Day N · Tile X/64` plus an optional `Extra tile` / `Guest practice` / `Past mosaic` label) right above the instructions.

3. **Desktop `1280×800` EndCard pushed all actions below the fold & capped full Mosaic view at 360px (`patchwork/src/client/game.css`)**
   - *Before:* `.end` stacked the 360px mosaic above `.end-body` in a single narrow vertical column, pushing `View mosaic`, `Help another tile`, `Share as comment`, and the next-puzzle countdown below 800px; meanwhile `.mosaic-canvas` stayed tiny at 360px on wide screens.
   - *Fix:* Added a balanced two-column `@media (min-width: 780px)` layout for `.end` (mosaic on left, score/stats/percentile/actions on right—all visible above the fold at `1280×800`) and allowed `.mosaic-canvas` to scale smoothly up to `480px` while respecting viewport height.

4. **Missing cell hover cue and unstyled default blue `Report an issue` link (`patchwork/src/client/game.css`, `patchwork/src/client/launch.css`)**
   - *Before:* Empty grid cells had no hover highlight on desktop pointers, and `#support` on `splash.html` rendered in default browser blue against the warm paper/ink palette.
   - *Fix:* Added a subtle `@media (hover: hover)` tint on unfilled `.cell` buttons and styled `#support` using `--colour-ink-muted` (maintaining 100% token compliance with `tools/repo.test.ts`).

## Remaining gaps (not shipped here)

1. **Top remaining gap — No visual preview of *where* your assigned tile sits on the 8×8 mosaic while you are solving it:** During `PlayScreen`, you now see `Tile 28/64`, but you don't see a tiny 8×8 mini-map highlighting slot 28 in the partially stitched quilt until *after* you solve and watch the stitch animation. Adding a small 48×48 corner mini-mosaic with your pulsing tile slot would make the cooperative connection visceral from the very first tap.
2. **No drag-to-mark-X with right-mouse button held on desktop:** Single right-click now marks/unmarks `X` cleanly, while dragging across multiple cells to mark a row of `X`s still requires toggling **Mark X** first. Extending `useCellInput`'s pointer drag state to honor `button === 2` would make desktop keyboard-free play even smoother.
3. **Auto-submission on clue match gives no undo/reset button when a player paints a wrong guess mid-tile:** Players can click individual cells to toggle them off, or clear with Backspace, but a compact **Clear** or **Undo** button in `.play-bar` would help newcomers recover quickly on 7×7 weekend grids.
4. **Community quilt editor & Sunday vote are planned rather than live:** While the server error codes and moderator review menu scaffolding exist, the player-facing art editor and Sunday motif vote are still roadmap work.
