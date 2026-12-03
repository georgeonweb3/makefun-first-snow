// One Good Line: The First Snow — make.fun program/v1 entry (Node 22).
// Blind tournament winner (8-0), extra-mile economy fix: "my name"
// makes the setup pay off personally, winning "handwriting" ending kept.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Someone wrote my name in the first snow on my windshield, and I drove to work inside their handwriting.";

const MAX_CHARS = 140;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.length > MAX_CHARS) throw new Error(`gate: ${text.length} chars, max ${MAX_CHARS}`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  if (sentences !== 1) throw new Error(`brief: ${sentences} sentences, exactly one required`);
  if (!text.toLowerCase().includes("first snow")) throw new Error("brief: must be about the first snow");
  if (!text.endsWith("handwriting.")) throw new Error("brief: final word must carry the weight");
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error("verify: entry.txt byte length mismatch");
  }
  checkGate(written);
}

main();
