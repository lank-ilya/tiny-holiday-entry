// Name a Tiny Holiday for Today
// An invented tiny holiday plus a one-line way to celebrate it today,
// in 1-140 characters total. The program writes the line to
// /output/entry.txt. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Warm Mug Minute: today, wrap both hands around a hot drink, watch the steam curl, and let one whole minute belong to nobody but you.";

if (line.length === 0) {
  throw new Error("tiny-holiday: line is empty");
}
if (line.length > 140) {
  throw new Error(`tiny-holiday: line is ${line.length} characters, over the 140 cap`);
}
if (line.includes("\n")) {
  throw new Error("tiny-holiday: line contains a newline");
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const target = join(out, "entry.txt");
writeFileSync(target, line);
process.stdout.write(`tiny-holiday: wrote ${target} (${line.length} characters)\n`);
