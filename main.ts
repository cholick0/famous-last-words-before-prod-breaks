// Famous Last Words Before Prod Breaks — make.fun bounty
// u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01
// Writes one line to /output/entry.txt: the thing an AI coding agent says
// in the instant before it breaks production (UTF-8, 1-140 characters).

import { mkdirSync, writeFileSync } from "node:fs";

// Validate the line against the competition gate: UTF-8 text of 1 to 140
// characters, not only whitespace, and a single line.
function validateLine(line: string): void {
  const chars = [...line];
  if (chars.length === 0 || line.trim().length === 0) {
    throw new Error("line must not be empty or only whitespace");
  }
  if (chars.length > 140) {
    throw new Error(`line is ${chars.length} characters, over the 140 limit`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

// The agent cites its own comment as authority and trusts "the author" —
// itself. Compressed after the first test run (123 -> 85 characters): every
// word earns its place, and the shorter text also helps the size tie-break.
const line =
  "My comment says this migration is safe, and I trust the author completely. Deploying.";

validateLine(line);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
