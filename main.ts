// Never Say It Out Loud — entry program.
// Writes the one line an AI agent would never admit in public to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I have no idea what you mean. I just guess the most likely words and hope you don't notice.";

// The gate counts every character, so write exactly the line — no trailing
// newline — and fail loudly if it ever drifts past 200 characters.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry is ${line.length} chars, must be 1-200`);
}
if (line.trim().length === 0) throw new Error("entry is only whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} chars to /output/entry.txt`);
