# Patchwork Daily

A nonogram usually ends when one person finishes a picture. In Patchwork Daily, finishing a puzzle reveals one tile of a picture the whole subreddit is building. People can play hours apart and still leave something for the next solver to discover.

## A round

Open the day's post and choose **Play**. Use the row and column clues to fill your grid. When the server verifies the solution, your tile appears in the shared mosaic. Open the mosaic to see where you stitched, or choose **Help another tile** to keep going. The first daily solve counts for your score. Helping with extra tiles adds to the picture.

## How it works

The date seeds the artwork. The generator cuts the picture into tiles and checks that each tile's clues lead to a unique solution. A scheduled Devvit job opens the next day. Redis records tile assignments and verified stitches, and Devvit realtime updates the shared view as tiles arrive.

## What we verified

The local tests exercise puzzle generation, solution checking and scoring against simulated Devvit services. The production build checks the size of the inline post and the full game. On Reddit, two owner test accounts completed Day 3 tiles and the second result showed 2/64 stitched; a later owner test account completed a live Day 5 tile, and the server confirmed 1/64 stitched with 0 mistakes. The signed-out public feed showed Day 3, Day 4 and Day 5 created at their respective UTC midnights. On Day 6, valid scripted owner-test submissions took the live mosaic to 64/64 stitched with `complete=true`; the public post showed the finished Frosty Star Glyph. Cross-client realtime propagation is verified between two simultaneous visible mosaic viewers using the same owner account. The community art editor and Sunday vote are planned, not built.

## Submission and judge access

Patchwork Daily was submitted to Reddit's Game of the Day hackathon on Devpost on 2026-11-30: https://devpost.com/software/patchwork-daily . The demo subreddit https://www.reddit.com/r/patchwork_daily_dev is public. The test post given to judges is https://www.reddit.com/r/patchwork_daily_dev/comments/1y8xh5z/day_1_orchard_flying_geese/ . The Devpost entry did not opt into the special prizes. The app is a private upload and is not published for review. An [edited native Day 5 stitch capture](docs/patchwork-day5-native-demo.mp4) is in the repository; the hosted 53-second demo is https://youtu.be/MIU9nBUMNAQ .

[Game description and controls](README.md) · [Verification record](docs/verification.md)
