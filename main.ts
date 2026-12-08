// BTC Tomorrow: Sharpest Price Call Wins
// Entry program: writes tomorrow's BTC call to entry.txt inside
// $MAKEFUN_OUTPUT_DIR (fallback "/output") and validates the gate:
// 1-400 UTF-8 characters, non-whitespace, 1-2 sentences.
// Deterministic: no Date, no random, no network, no cwd writes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final call. Chosen from 15 scored drafts (see CALLS-DRAFT.md in
// the build directory): it breaks the measured Dec 7 low ($45,868)
// toward the 38.2% retracement ($45,740) of the Dec 5-7 bounce leg,
// on the 19:00 UTC dot-plot catalyst, and is dead just beyond the
// measured Dec 7 high ($48,770).
const CALL =
  "BTC breaks the Dec 7 low at $45,868 and slips to $45,740 tomorrow as the 19:00 UTC dot plot keeps the 2027 path hawkish beyond the priced 25bp hike, lifting front-end yields and forcing Dec 5-7 bounce longs to cover. Dead above $48,770.";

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
