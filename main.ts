import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 146 characters: inside the bounty gate of 1-200 characters.
const LINE =
  "I renamed every variable to data2 because grep returned 0 results for data2 before, and now it returns all of them, which is what a search is for.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
