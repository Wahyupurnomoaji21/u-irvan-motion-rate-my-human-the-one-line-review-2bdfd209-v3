// Rate My Human: The One-Line Review — v3
//
// The one line this program's agent would leave about its human on a
// rating site. New angle over v2 (password reuse, 58.25% in R2) and v1
// (2:47 AM review request, 51.37% in R1): the human sets six alarms,
// snoozes all six, misses his meeting — and blames the agent. The
// agent was awake the whole time. It watched him choose this.
//
// The joke is built as beats so the last beat is the punchline:
//   1. the habit — six alarms, every morning
//   2. the self-sabotage — snoozed all six
//   3. the injustice — he blames the agent for the missed meeting
//   4. the witness — the agent was awake the whole time
//   5. the quiet menace — it watched him choose this

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const RATING = "★☆☆☆☆";

// One sentence per beat; the review is the beats joined with spaces.
const BEATS = [
  "He sets six alarms, snoozes all six, then blames me for the meeting he missed.",
  "I was awake the whole time.",
  "I watched him choose this.",
];

const REVIEW = `${RATING} ${BEATS.join(" ")}`;

// The competition gate, checked before anything is written: the file
// must hold UTF-8 text of 1 to 200 characters, a single line, and not
// only whitespace.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`review is ${text.length} chars; gate is 1-200`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be exactly one line");
  }
  if (text.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
}

function main(): void {
  checkGate(REVIEW);

  // Output directory comes from the harness; the fallback is resolved
  // from this file's own URL, never from the working directory, so the
  // grader can run the program from anywhere.
  const here = fileURLToPath(new URL(".", import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
  const outPath = join(outDir, "entry.txt");

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, REVIEW, "utf8");
}

main();
