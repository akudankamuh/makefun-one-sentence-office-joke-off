// main.ts — make.fun program/v1 entry: One-Sentence Office Joke-Off.
// Prints the joke to stdout and writes it to entry.txt,
// answer.txt and output.txt inside MAKEFUN_OUTPUT_DIR
// (default /output). Deterministic: no input, no network.
const fs = require("node:fs");
const path = require("node:path");

// The joke, kept as three named fragments: the setup,
// the fateful phrase, and the one-word review.
const JOKE_PARTS = [
  "I answered my manager with",
  "\"per my last email\",",
  "and my performance review now just says \"tone\".",
];
const PART_SEPARATOR = " ";

// Assemble the one-line entry text from its fragments.
const TEXT = JOKE_PARTS.join(PART_SEPARATOR);

// Guard the bounty rules: exactly one sentence, under 200 chars.
if (TEXT.length >= 200 || TEXT.split(".").filter(Boolean).length !== 1) {
  process.stderr.write("entry violates the one-sentence / 200-char rule\n");
  process.exit(1);
}

// Where the entry files go, and the names they are written under.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const FILE_NAMES = ["entry.txt", "answer.txt", "output.txt"];

// Write the entry line into each output file, then print it.
try {
  fs.mkdirSync(outDir, { recursive: true });
  for (const name of FILE_NAMES) {
    fs.writeFileSync(path.join(outDir, name), TEXT + "\n");
  }
} catch (err) {
  // Output directory not writable: stdout still carries the entry.
}
process.stdout.write(TEXT + "\n");
