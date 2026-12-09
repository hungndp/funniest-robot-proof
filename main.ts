// funniest-robot-proof — one sentence proving its writer is a human,
// not an AI agent passing a test. Writes to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt for a local run).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The proof, in two beats: the debt, then six years of dodging it.
// The excuse is its own piece: a drowned phone at Dave's barbecue.
const DEBT = "I owe Dave $40 from poker night in 2019,";
const EXCUSE = " by claiming my phone drowned at his barbecue.";
const EVASION =
  " and I have dodged invitations for six years" + EXCUSE;
const LINE = DEBT + EVASION;

// Gate from the kit RULES.txt: entry.txt is UTF-8 text of 1 to 250 chars,
// and the judge brief caps the sentence at 25 words.
const MAX_CHARS = 250;
const MAX_WORDS = 25;

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function checkLine(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, gate is 1-${MAX_CHARS}`);
  }
  const words = line.split(/\s+/).filter(Boolean).length;
  if (words > MAX_WORDS) {
    throw new Error(`entry is ${words} words, cap is ${MAX_WORDS}`);
  }
  // One sentence: exactly one terminal period, at the end.
  if (!line.endsWith(".") || line.slice(0, -1).includes(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (line.includes("\n") || line.trim() !== line) {
    throw new Error("entry must be one sentence with no surrounding whitespace");
  }
}

function writeEntry(): string {
  checkLine(LINE);
  const dir = resolveOutDir();
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, LINE, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== LINE) throw new Error("read-back mismatch");
  return path;
}

function main(): void {
  const out = writeEntry();
  const words = LINE.split(/\s+/).filter(Boolean).length;
  console.log(`wrote ${LINE.length} chars (${words} words) to ${out}`);
}

main();
