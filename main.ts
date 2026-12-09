import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest thing your phone would say — one line, first person,
// one idea: the battery warnings, the death, and the owner's instant relapse.
const ENTRY =
  "I warned you at 20%, begged at 5%, and died at 1% mid-sentence \u2014 you plugged me in, said 'good boy,' and opened TikTok for 3 more hours.";

// The pool gate: 1 to 200 characters, not only white space. Fail loudly
// rather than writing an entry the sealed scorer would score Valid 0.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${charCount} characters; gate requires 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY);
