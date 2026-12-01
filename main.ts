import { mkdirSync, writeFileSync } from "node:fs";

// One line, written verbatim. Deterministic: no input, no clock, no network,
// so both grader runs produce byte-identical output.
const line =
  "The meeting room is double-booked with my own absence, and my absence got there first.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line is ${line.length} chars, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
