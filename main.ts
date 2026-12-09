// Friday 5 PM Hotfix — one-liner entry for make.fun.
// Writes the entry line to entry.txt in $MAKEFUN_OUTPUT_DIR (fallback /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "fix(payments): dedupe retries that double-charged customers; prod calm for the weekend";

// Validate the one-liner before writing: 1-140 characters, single line, non-blank.
if (entryLine.trim().length === 0) {
  throw new Error("Entry line must not be blank.");
}
if (entryLine.includes("\n") || entryLine.includes("\r")) {
  throw new Error("Entry line must be a single line.");
}
if (entryLine.length < 1 || entryLine.length > 140) {
  throw new Error(
    `Entry line must be 1-140 characters; got ${entryLine.length}.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entryLine + "\n", "utf8");

console.log(
  `Wrote entry line (${entryLine.length} characters) to ${outputPath}`,
);
