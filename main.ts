import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "My cat joined standup as me at 8:59, opened 11 tabs, and told the team I have no blockers."; // the cat attended so I didn't have to

const length = [...ENTRY].length;
if (length < 1 || length > 180 || ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  console.error(`Entry must be a single sentence of 1-180 characters, got ${length}.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

console.log(`Wrote ${[...ENTRY].length} characters to ${entryPath}.`);
