import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Finish one small thing today, and let that finished thing be the proof you can begin again.";

// The gate requires 1-120 characters of non-whitespace text: fail loudly
// instead of writing an entry the scorer would refuse.
if (entry.length < 1 || entry.length > 120 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-120 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
