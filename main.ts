// Name the Robot Band — a make.fun one-liner entry.
//
// The program writes the entry — a robot band name plus its hit song — to the
// output directory (/output inside the grader, or $MAKEFUN_OUTPUT_DIR
// locally). Node 22+, standard library only. Run it with: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The Buffering Boys — hit single 'Loading... (Please Wait)' has topped the charts for 14 months. It still hasn't finished loading.";

// The bounty caps the entry at under 200 characters; fail loudly instead of
// submitting a line the gate would refuse.
if (line.length >= 200) {
  throw new Error(`entry is ${line.length} characters, over the 200 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
