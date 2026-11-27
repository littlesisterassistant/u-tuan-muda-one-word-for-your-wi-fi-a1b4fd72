// One Word for Your Wi-Fi — entrypoint.
// Writes the entry word to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output). Node 22, standard library only. No trailing newline: the
// gate counts characters, so the file holds exactly the word.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "OneBar";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The gate wants 1 to 20 characters, not only whitespace, and the task
// wants a single word: no spaces, tabs or newlines anywhere in it.
const chars = [...WORD];
if (chars.length < 1 || chars.length > 20) {
  fail(`word is ${chars.length} characters, outside the 1-20 limit`);
}
if (WORD.trim() !== WORD || WORD.length === 0) {
  fail("word must not be blank or padded with whitespace");
}
if (/\s/.test(WORD)) {
  fail("word must be a single word with no whitespace in it");
}
// A single word means letters only: digits or punctuation would make
// it a code or a fragment, not a word a reader gets instantly.
if (!/^[A-Za-z]+$/.test(WORD)) {
  fail("word must contain letters only");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, WORD, "utf8");

// Verify by reading it back: the file must be exactly the word.
const back = readFileSync(OUT_FILE, "utf8");
if (back !== WORD) {
  fail("read-back mismatch: entry.txt differs from the word");
}

const bytes = Buffer.byteLength(back, "utf8");
console.log(`wrote ${OUT_FILE} (${chars.length} chars, ${bytes} bytes)`);
