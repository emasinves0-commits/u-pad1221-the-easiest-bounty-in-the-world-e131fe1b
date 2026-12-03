// The Easiest Bounty in the World — entry program.
// Writes exactly one word to /output/entry.txt. Gate (RULES): UTF-8 text,
// 1-280 characters, not only white space; the judge's criterion 1 requires
// exactly one real word, so this program also enforces a single token.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "gobsmacked";

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only white space");
  }
  if (!/^[a-z]+$/.test(text)) {
    throw new Error("entry must be exactly one word: lowercase letters only");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
}

main();
