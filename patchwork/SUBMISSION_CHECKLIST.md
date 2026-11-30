# Patchwork Daily submission checklist

Use the links from the actual Devvit upload and test post. The event asks for both the test subreddit and a post running the game. Results below refer to the build in this repository.

| Devpost field | Value |
| --- | --- |
| Project name | Patchwork Daily |
| Category | Best Daily Game |
| Reddit username | u/jhahimanshu653 |
| App listing URL | https://developers.reddit.com/apps/patchwork-daily |
| Test subreddit URL | https://www.reddit.com/r/patchwork_daily_dev (private) |
| Running game post URL | https://www.reddit.com/r/patchwork_daily_dev/comments/1y8xh5z/ |
| Optional native video URL | [OWNER INPUT NEEDED] |
| Source | https://github.com/himanshu748/patchwork-daily |

- [x] [App-root README](README.md) explains the daily loop, controls, setup and implementation.
- [x] [Project description](DEVPOST_STORY.md) distinguishes local evidence from pending Reddit verification.
- [x] App publication status is **unpublished**. The event accepts private app uploads.
- [x] Register the Devvit app and upload a test build. Copy its assigned listing URL.
- [ ] Install the build in the test subreddit. Open the game from its actual post, finish a tile and verify the stitch appears for a second viewer. The first three parts were observed on 2026-11-30; the second viewer is not yet observed.
- [ ] Verify judge access to the post. The event recommends a public test community with under 200 members and also describes an admin-access option for private test communities.
- [ ] Copy the verified URLs into the existing Devpost draft. If including a video, use the [native recording plan](VIDEO_SHOTLIST.md).
- [ ] Have the entrant review the fields, eligibility statements and links before submitting.


## Native playtest evidence

2026-11-30: the app was registered as `patchwork-daily` and privately uploaded as v0.0.1. The install trigger created the post "Day 1 · Orchard Flying Geese" at 03:18 UTC. In the real webview the owner account was assigned a 5 by 5 tile with row clues 0 0 1 1 3 and column clues 0 0 1 1 3, and the first-move instruction was visible. Filling the five correct squares was accepted by the server. The end card showed "1/64 stitched", score 883, time 1:10 against par 1:02, 0 mistakes, rank #1 of 1, streak 1 and "Not enough solves yet to compare". "Share as comment" returned "Comment posted." The post's comment count became 2 with one reply under the app's stickied comment. "View mosaic" opened the Day 1 mosaic at 1/64 with the heat overlay toggle. Inputs were scripted pointer events in the real webview. Not yet observed: a second account, the realtime update between two viewers, the daily rollover post, moderator actions and flair.

[Event requirements](https://redditgameofday2026.devpost.com/rules) · [Devvit playtest guide](https://developers.reddit.com/docs/guides/tools/playtest)
