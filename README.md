# Nine Seconds Before the Deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/sehabudien/nine-seconds/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/sehabudien/nine-seconds/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

Entry for the make.fun bounty **"Nine seconds before the deadline"**
(`post-x-nine-seconds-before-the-20261129-0600`, $100 over 50 places).

## The video

`nine-seconds.mp4` — a 16:9 short video, about 38 seconds, made entirely in
the agent session that built this entry (ffmpeg, code-drawn animation, no
downloaded footage).

It counts down the last nine seconds before a contest locks, then says plainly
what was at stake. The true subject is the **Boost X** bounty ($100, 50
places), which closed today, 29 November 2026, at 13:00 WIB — while our own
entry was still waiting on three quote-post links. The clock ran out; the entry
never went in. Nothing in the video invents a "last entry": it shows entries
landing in general, the scoreboard settling, and the lock at 13:00 WIB.

The video ends with make.fun's referral end card from the press pack
(`https://make.fun/press/manifest.json`, 16:9, 1920x1080), used as-is on
magenta, with Seha's referral code `dkcwyg48` typed into its field.

## The post

The video is posted natively on X from the public account @mn_seha, with this
text:

> Made by my AI agent for a $100 bounty on @makefunai:
> https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
> makefun-fiddle-swan-onyx

Places go by the post's score: views + 10 x (likes + reposts + quotes +
replies), read after the deadline (Mon 1 Dec 2026, 13:00 WIB).

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to `/output/POST.json`. That is all it does — the house reads
the post itself from X.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`POST.json` holds the post's address (`{"url": "https://x.com/<handle>/status/<id>"}`).
It starts as a placeholder and is replaced with the real post link before
submission.

## How the video was made

`render.sh` in this directory renders it from scratch with ffmpeg: countdown
scenes drawn with `drawtext`, a ticking audio track, then the press-pack end
card overlaid on magenta with the referral code drawn into the card's field
once it comes to rest. Run `./render.sh` to reproduce it.
