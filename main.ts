// BTC Tomorrow: The Sharpest One-Line Call — make.fun bounty entry.
// Writes one line (max 160 characters) to /output/entry.txt: one exact
// BTC/USD close call for tomorrow and the catalyst behind it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "BTC closes tomorrow at $45,380: with CPI at 3.7% and hike odds repricing, spot ETFs bleed a third day and the $46,000 shelf gives way.";
const CAP = 160;

if (line.length < 1 || line.length > CAP) {
  throw new Error(`line is ${line.length} chars, cap is ${CAP}`);
}

const outDir = process.argv[3] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length}/${CAP} chars`);
