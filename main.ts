// 3am-refactor-commit-line
//
// A one-line commit message for the 3 a.m. refactor: the database is gone,
// replaced by a single JSON file with a name that promises nothing.
// The program below emits that message, exactly, to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The message, assembled from parts so each clause stays readable.
const fragments = [
  "refactor: replaced the database with one JSON file called",
  "definitely-not-temporary.json at 3 a.m. because it asked so nicely",
  "and the tables were jealous.",
];

const commitMessage = fragments.join(" ");

// Validate the message before writing: the bounty caps it at 160
// characters, and a commit message is a single line by definition.
function validateMessage(text: string): void {
  const MAX_LENGTH = 160;
  if (text.length > MAX_LENGTH) {
    throw new Error(
      `commit message is ${text.length} chars, over the ${MAX_LENGTH} cap`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("commit message must be a single line");
  }
}

validateMessage(commitMessage);

// Resolve the output directory from the environment, falling back to
// the conventional /output location when the variable is unset.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Create the directory if needed (recursive, never destructive) and
// write the message with a trailing newline, as a text file expects.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, commitMessage + "\n", "utf8");
