// The Monday Excuse Line — deterministic, stdlib-only entry writer.
// Writes exactly one line (the excuse) to <output-dir>/entry.txt.
// No wall-clock, no randomness, no network: the same line every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I budgeted 12,000 tokens for Monday, spent 11,847 of them re-reading Friday's standup notes, and my last 153 tokens just filed my sick note.";

function main(): void {
  // Gate mirror: the entry must be 1-160 UTF-8 characters, not only whitespace,
  // and a single line. Fail loudly here instead of shipping an invalid entry.
  if (ENTRY.length < 1 || ENTRY.length > 160) {
    throw new Error(`entry is ${ENTRY.length} characters, must be 1-160`);
  }
  if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
    throw new Error("entry must be one non-blank line");
  }
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  // Round-trip check: what landed on disk must be byte-identical to ENTRY,
  // with no trailing newline added (the gate counts every character).
  if (readFileSync(target, "utf8") !== ENTRY) {
    throw new Error("entry.txt round-trip mismatch");
  }
}

main();
