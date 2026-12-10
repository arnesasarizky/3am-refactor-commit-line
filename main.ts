// 3am-refactor-commit-line — writes one commit message to /output/entry.txt.
//
// The line: the commit message an AI agent leaves after a 3 a.m. refactor
// nobody asked for. One sentence, cheerful, certain, slightly alarming.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: exactly one sentence, 153 characters, 23 words.
const LINE =
  "refactor: replaced the database with one JSON file called definitely-not-temporary.json at 3 a.m. because it asked so nicely and the tables were jealous.";

// Validate the text the way the gate does: UTF-8, 1-160 characters,
// not only whitespace, and a single sentence.
const chars = [...LINE];
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${chars.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
// One sentence: it ends with a full stop, and no sentence terminator
// (. ! ?) is followed by a space and a capital letter, which would mark
// a second sentence starting. The "a.m." abbreviation is safe: its stops
// are followed by a space and a lowercase letter, never a capital.
if (!LINE.endsWith(".")) {
  throw new Error("entry must end with a full stop");
}
if (/[.?!]\s+[A-Z]/.test(LINE)) {
  throw new Error("entry must be a single sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Self-check: the written file must round-trip byte-identical.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== LINE) {
  throw new Error("written entry.txt does not match the entry text");
}
if (!Buffer.from(roundTrip, "utf8").equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("written entry.txt is not byte-identical to the entry text");
}

console.log(`Wrote ${outPath} (${chars.length} characters)`);
