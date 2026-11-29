# Patchwork Daily

A nonogram usually ends when one person finishes a picture. In Patchwork Daily, finishing a puzzle reveals one tile of a picture the whole subreddit is building. People can play hours apart and still leave something for the next solver to discover.

## A round

Open the day's post and choose **Play**. Use the row and column clues to fill your grid. When the server verifies the solution, your tile appears in the shared mosaic. Open the mosaic to see where you stitched, or choose **Help another tile** to keep going. The first daily solve counts for your score. Helping with extra tiles adds to the picture.

## How it works

The date seeds the artwork. The generator cuts the picture into tiles and checks that each tile's clues lead to a unique solution. A scheduled Devvit job opens the next day. Redis records tile assignments and verified stitches, and Devvit realtime updates the shared view as tiles arrive.

## What we verified

The local tests exercise puzzle generation, solution checking and scoring against simulated Devvit services. The production build checks the size of the inline post and the full game. The native playtest still needs to establish that another Reddit session can see a real stitch. The community art editor and Sunday vote are planned, not built.

[Game description and controls](README.md) · [Verification record](docs/verification.md)
