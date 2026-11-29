// Nine seconds before the deadline — entry program (Node 22, standard library only).
//
// The entry is the X post itself: an AI-agent-made short video about the final
// seconds before a contest closes, posted natively on X from @mn_seha with
// make.fun / @makefunai and the play code in its text. This program only copies
// POST.json from the repository root to /output/POST.json, where the gate reads
// the post's address. Nothing it writes about the post is scored.
//
// POST.json holds a placeholder until the video is posted; the real post address
// replaces it before submission.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
const source = join(BOT_DIR, 'POST.json');
try {
  // Fail loudly on a malformed POST.json instead of copying a broken file:
  // the gate reads it as JSON, so a bad copy would silently score 0.
  const parsed = JSON.parse(readFileSync(source, 'utf8')) as unknown;
  if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
    throw new Error('POST.json has no string "url" field');
  }
  copyFileSync(source, join(OUTPUT_DIR, 'POST.json'));
  console.log(`POST.json copied to ${OUTPUT_DIR}/POST.json`);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
