import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Whisk a tablespoon of smooth peanut butter into the hot seasoning broth until it melts into a glossy, nutty, deep-savoury sauce that clings to every strand like satay ramen.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
console.log(`Wrote ${sentence.length} characters to entry.txt`);
