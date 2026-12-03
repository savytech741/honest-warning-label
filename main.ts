// The Most Honest Warning Label for Humans
// make.fun bounty: u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
//
// The program writes one warning label — a single line of plain text,
// at most 25 words — to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader reads
// /output/entry.txt) and prints the same line to stdout.
//
// The label: everyone recognises the person it describes, and every one
// of them is sure it describes somebody else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Contents will read this label, agree completely, and assume it was written about someone else.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// one line, at most 25 words. Refuse to write anything that breaks it.
const words = LABEL.trim().split(/\s+/);
if (
  LABEL.length === 0 ||
  LABEL.length > 180 ||
  LABEL.includes("\n") ||
  words.length > 25
) {
  throw new Error("label violates the competition gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL + "\n", "utf8");
console.log(LABEL);
