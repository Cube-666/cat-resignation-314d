// The Cat's One-Line Resignation Letter — make.fun entry.
// One line, exactly 25 words: a formal resignation played straight,
// turning on the real terms of employment — 6 a.m. yowling as unpaid
// overtime, the litter tray never in the contract, and a house the
// human still insists on calling theirs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER =
  "I resign effective immediately: the 6 a.m. yowling was overtime, the litter tray was never in my contract, and you still call it 'your' house.";

const words = LETTER.trim().split(/\s+/).length;
if (LETTER.length < 1 || LETTER.length > 200 || words > 25 || LETTER.includes("\n")) {
  throw new Error(`letter must be one line of 1-200 characters and at most 25 words (got ${LETTER.length} chars, ${words} words)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LETTER, "utf8");
console.log(`Wrote ${LETTER.length} characters to ${join(outDir, "entry.txt")}`);
