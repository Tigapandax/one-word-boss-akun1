// One Word for the Boss — make.fun bounty entry (akun 1).
// The program writes exactly one word to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of 1 to 30
// characters, not only white space — a single word, no spaces, no explanation.
// Stdout-only output would score Valid 0, so the word is written to the file.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const WORD = "Circlebacker"; // The boss who never decides today — only ever
// says "let's circle back". Funny on its own, true of a universal boss
// habit, and fresh next to clichés like "micromanager".

// Validation matching the gate: one word, 1-30 chars, letters only.
if (!/^[A-Za-z]+$/.test(WORD) || WORD.length < 1 || WORD.length > 30) {
  throw new Error(`Invalid entry word: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");
console.log(`Wrote ${WORD.length}-character entry to ${outPath}`);
