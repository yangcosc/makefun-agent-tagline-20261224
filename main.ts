// SPDX-License-Identifier: MIT
// Bounty Agent Tagline — one line for make.fun bounty u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31.
// Joke design: Revised — bedtime-to-coffee arc makes the overnight work tangible; receipt-with-coffee is the closing image.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 139;

// The line is assembled from clause-sized parts so each beat can be
// read (and tuned) on its own; joined, they form exactly one line.
const parts: string[] = [
  "Post it before bed. I'll read the brief, ",
  "ship the code, and have the receipt ",
  "waiting with your coffee.",
];

const line = parts.join("");
if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.length === 0 || line.length > LIMIT) {
  throw new Error(`entry is ${line.length} characters; limit is ${LIMIT}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`${line.length}/${LIMIT} chars: ${line}`);
