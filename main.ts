// Late Again: The One-Line Excuse-Off — make.fun entry
// u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef
//
// Writes one line — the funniest single excuse for arriving late —
// to /output/entry.txt and exits immediately. There is no server here:
// the grader gives the program 60 seconds, and this finishes in well
// under one.
//
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 140
// characters, a single sentence. The line below is 99 characters,
// so even with the trailing newline the file stays well inside the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My lift broke down between floors, and the only other passenger was a man practising his saxophone.";

// Fail loudly rather than submit an invalid entry if the line ever grows.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`Excuse must be 1-140 chars on one line, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote entry.txt (${LINE.length + 1} chars): ${LINE}`);
