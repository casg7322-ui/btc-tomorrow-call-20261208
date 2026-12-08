// BTC Tomorrow: Sharpest Price Call Wins
// Entry program: writes tomorrow's BTC call to entry.txt inside
// $MAKEFUN_OUTPUT_DIR (fallback "/output") and validates the gate:
// 1-400 UTF-8 characters, non-whitespace, 1-2 sentences.
// Deterministic: no Date, no random, no network, no cwd writes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final call (v2). It loses the measured Dec 8 low ($46,191) and
// sweeps to $44,800, the exact midpoint of the $40,833 to $48,767
// bounce, on the 19:00 UTC dot-plot catalyst, and is dead on an
// hourly close above the measured Dec 8 high ($48,267).
const CALL =
  "Tomorrow BTC loses the Dec 8 low at $46,191 and sweeps to $44,800, the exact midpoint of the $40,833 to $48,767 bounce, as the 19:00 UTC dot plot prints a 2027 path hawkish beyond the priced-in 25bp hike, lifting the 10-year from 5.01% toward 5.15% and stopping out Dec 5-7 bounce longs. Dead on an hourly close above $48,267, the Dec 8 high.";

function countSentences(text: string): number {
  // Count sentence-ending punctuation. Prices use commas, not periods,
  // and the call contains no abbreviations with periods, so each
  // terminal ".", "!" or "?" marks exactly one sentence.
  const matches = text.match(/[.!?]+(?=\s|$)/g);
  return matches === null ? 0 : matches.length;
}

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 400) {
    throw new Error(`entry.txt must be 1-400 chars, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be whitespace only");
  }
  const sentences = countSentences(text);
  if (sentences < 1 || sentences > 2) {
    throw new Error(`entry.txt must be 1-2 sentences, got ${sentences}`);
  }
}

function main(): void {
  validate(CALL);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
}

main();
