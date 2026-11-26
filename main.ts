import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Four billion years of wishes, howls, and 3 a.m. promises — and not one of you has ever wished me a happy birthday. Keep howling; I'm on break.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, { encoding: "utf8", mode: 0o644 });
console.log(entry);
console.log(`(${entry.length} characters)`);
process.exit(0);
