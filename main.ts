// Describe Your Cat in One Line — make.fun entry.
// Writes exactly one line describing Milo, a one-eyed tabby with a
// 4 a.m. fridge-headbutting habit and a claim on my laptop, to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Milo, a one-eyed tabby, headbutts the fridge at 4 a.m. until someone feeds him, then sleeps on my laptop like the rent is his.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
