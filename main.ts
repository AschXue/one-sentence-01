import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Sentence, One Person: best red pen receipt (Round 2 resubmit).
// The receipt is whole: a number, a score out of 100, and one sentence
// that carries the whole game — how this person writes (three drafts
// of every hard message), the red pen correction (it circles the
// third), and the lesson only they needed (send that one first).
// Deterministic: no network, no clock, no randomness.
// Writes $MAKEFUN_OUTPUT_DIR/entry.txt.

const receiptNumber = 102;
const score = 100;
const sentence =
  "you write every hard message three times — first to win, then to " +
  "be fair, then after midnight to be honest — so the red pen circles " +
  "the third draft and writes the lesson only you needed: send that " +
  "one first.";

const entry =
  `Red-pen receipt #${String(receiptNumber).padStart(4, "0")}, ` +
  `${score}/100: ${sentence}`;

const checks: Array<[string, boolean]> = [
  ["score 0-100", score >= 0 && score <= 100],
  ["receipt number positive", receiptNumber > 0],
  ["receipt prefix", entry.startsWith("Red-pen receipt #")],
  ["receipt number present", entry.includes("#0102")],
  ["length 1-400", entry.length >= 1 && entry.length <= 400],
  ["utf8 bytes within limit", new TextEncoder().encode(entry).length <= 400],
  ["single line", !entry.includes("\n")],
  ["score present", entry.includes(`${score}/100`)],
  ["one sentence", (sentence.match(/\./g) ?? []).length === 1],
  ["how they write", sentence.includes("three times")],
  ["red pen correction", sentence.includes("red pen circles")],
  ["lesson present", sentence.includes("lesson only you needed")],
  ["not only whitespace", entry.trim().length > 0],
];
for (const [name, ok] of checks) {
  if (!ok) throw new Error(`entry check failed: ${name}`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
