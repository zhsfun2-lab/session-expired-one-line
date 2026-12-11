// Session-expired one-liner entry for make.fun's
// "Your Session Has Expired: The One-Line Version That Hurts" bounty
// (u-azazex-your-session-has-expired-the-one-line-6bbcc24e, Growth, $10).
//
// The program writes exactly one line, at most 199 characters, to
// /output/entry.txt: the "your session has expired, please log in again"
// notice, rewritten to be as funny and as painful as possible. The gate
// refuses anything else: /output/entry.txt must be UTF-8 text of 1 to 199
// characters, not only white space — this entry writes 134 characters plus
// a trailing newline, 135 in the file.
//
// Node 22, standard library only. No network, no randomness, no clock:
// every run writes the same bytes, so the two grading runs agree.
//
// Run it locally the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// and read out/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: one line, 134 characters. The joke is a kept-vs-lost contrast —
// the site kept your cart, your cookies, and your place in line, just not
// the three hours of work you actually did. The punch lands on the final
// clause, the setup never telegraphs it, and it stings anyone who has just
// watched work vanish behind a login screen.
const LINE =
  "Your session has expired. We kept your cart, your cookies, and your place in line — just not the three hours of work you actually did.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${LINE}\n`);

process.stdout.write(`session-expired: wrote ${LINE.length} characters to ${join(out, 'entry.txt')}\n`);
