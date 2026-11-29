# Agent notes — Nine seconds before the deadline

## Subject (true, verified from the parent brief)

The Boost X bounty on make.fun ($100, 50 places) closed TODAY, 29 Nov 2026,
at 13:00 WIB. Seha's own entry for it was still waiting on 3 quote-post links
from @mn_seha when the clock ran out — it never went in. That is the video's
subject: the final seconds before a contest closes, entries landing, the
leaderboard locking, the moment it locks.

## What NOT to invent

No specific "last entry" — no made-up handle, entry number, or last-second
submission. The video says what was at stake ($100, 50 places, lock at
13:00 WIB) and that our entry ran out of time. Generic "entry masuk" flashes
are staging, not facts.

## Video plan (16:9, 1920x1080, ~38 s)

1. Hook (0–3 s): "9 DETIK / SEBELUM DEADLINE".
2. Countdown (3–12 s): big 9 → 1, one per second, "ENTRI MASUK" flashing,
   ticking audio.
3. Lock (12–13 s): "0 — TERKUNCI", magenta flash.
4. Stakes (13–21 s): Boost X, $100, 50 tempat, ditutup 13:00 WIB hari ini;
   entri kami masih butuh 3 tautan — jamnya habis.
5. Leaderboard (21–33 s): "PAPAN SKOR TERKUNCI", rows settling, no invented
   names or scores.
6. Bridge (33–35 s): "Kontes berikutnya sudah buka."
7. End card (35–37.5 s): make.fun referral end card (press-pack manifest,
   16:9 webm) on magenta, code `dkcwyg48` typed into the field once it rests.

## Build

- `render.sh` renders `nine-seconds.mp4` with ffmpeg (drawtext scenes +
  tick audio + end card). Run it to reproduce.
- End card: fetched at build time from
  `https://make.fun/press/referral-card/16x9/makefun-card-16x9-transparent.webm`
  (listed in `https://make.fun/press/manifest.json`), used as-is, never
  redrawn/cropped. Code drawn in DejaVu Sans Mono Bold 62 px, #191419, at the
  manifest's code box (x 432, y 694); caret covered white first.
- `main.ts` copies POST.json to /output. Test:
  `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
