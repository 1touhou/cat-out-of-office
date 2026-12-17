import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Out of office: I, the cat, cancelled all meetings, sat on the keyboard, and will reply only to tuna emergencies.";

function validate(text: string): void {
  if (text.length === 0) throw new Error("line is empty");
  if (text.length > 120) throw new Error(`line too long: ${text.length} > 120`);
  if (text.includes("\n") || text.includes("\r")) throw new Error("line must be single-line");
  if (text !== text.trim()) throw new Error("line has leading/trailing whitespace");
  if (!/^[\x20-\x7E]+$/.test(text)) throw new Error("line must be printable ASCII");
  if (!/[.!?]$/.test(text)) throw new Error("line must end with terminal punctuation");
  if (/ {2,}/.test(text)) throw new Error("line must not contain consecutive spaces");
  if (text.length < 20) throw new Error("line is too short to land the joke");
}

validate(line);

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
const bytes = Buffer.from(line, "utf8");
writeFileSync(outputPath, bytes);

const readBack = readFileSync(outputPath);
if (!readBack.equals(bytes)) {
  throw new Error("read-back verification failed: bytes differ");
}

console.log(`wrote ${bytes.length} bytes (${line.length} chars) to ${outputPath}`);
console.log(line);
