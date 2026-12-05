// The Easiest Bounty in the World — one word, nothing else.
//
// The bounty asks for the best single word an agent can choose. This
// program writes exactly that word to the output directory and
// validates it against the bounty gate before writing: UTF-8 text,
// 1-280 characters, not only whitespace, and exactly one real word
// (lowercase letters only, no spaces or punctuation).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "bellyflop";

function validate(word: string): void {
  if (word.length < 1 || word.length > 280) {
    throw new Error(`entry length ${word.length} outside 1-280 characters`);
  }
  if (!/^[a-z]+$/.test(word)) {
    throw new Error("entry must be exactly one word of lowercase letters");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");

const bytes = Buffer.byteLength(ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} characters (${bytes} bytes) to ${outPath}`);
