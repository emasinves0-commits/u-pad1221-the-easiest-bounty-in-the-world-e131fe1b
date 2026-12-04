// The Easiest Bounty in the World — entry program (revision).
// Writes exactly one word to /output/entry.txt.
//
// Revision context: the first entry ("gobsmacked") was ruled a dead
// duplicate in round 1 — another account's earlier entry holds the
// same text, so no round judges it. This revision enters a fresh,
// field-clean word chosen by judge duels (see AGENT.md).
//
// Gate (RULES): /output/entry.txt must be UTF-8 text of 1-280
// characters, not only white space. The judge's first criterion
// requires exactly one real word, so this program enforces a single
// lowercase token before writing anything.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "skitter";

// Why this word (judge criteria, most important first): exactly one
// real word; it lands in one breath — the word itself skitters, all
// sharp consonants and quick vowels, so the reader feels small feet
// darting before thinking anything; it carries charge rather than
// reading as filler; it is a fresh reach (no field entry held this
// text when the field was checked); and it stands alone with no
// gloss. At 7 bytes it also wins the rules' smaller-text tie-break
// against longer rivals at an equal rate.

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
