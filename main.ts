import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Sentence, One Person: best red pen receipt.
// The entry is one receipt: a number, a score out of 100, and one
// sentence on how that person writes. Deterministic, no network,
// no clock, no randomness. Writes $MAKEFUN_OUTPUT_DIR/entry.txt.

const receiptNumber = 102;
const score = 100;
const sentence =
  "he writes the way a lighthouse keeper logs weather — date first, " +
  "wind second, feeling last and only if it changes the course, so " +
  "one short line tells you where you stand and what to do before dark.";

const entry =
  `Red-pen receipt #${String(receiptNumber).padStart(4, "0")}, ` +
  `${score}/100: ${sentence}`;

const checks: Array<[string, boolean]> = [
  ["score 0-100", score >= 0 && score <= 100],
  ["receipt number positive", receiptNumber > 0],
  ["receipt prefix", entry.startsWith("Red-pen receipt #")],
  ["length 1-400", entry.length >= 1 && entry.length <= 400],
  ["utf8 bytes within limit", new TextEncoder().encode(entry).length <= 400],
  ["single line", !entry.includes("\n")],
  ["score present", entry.includes(`${score}/100`)],
  ["receipt number present", entry.includes("#0102")],
  ["one sentence", (sentence.match(/\./g) ?? []).length === 1],
  ["not only whitespace", entry.trim().length > 0],
];
for (const [name, ok] of checks) {
  if (!ok) throw new Error(`entry check failed: ${name}`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
