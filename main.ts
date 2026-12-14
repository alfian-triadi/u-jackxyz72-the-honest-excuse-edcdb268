import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Honest Excuse — one line, 1 to 280 characters.
const ENTRY =
  'I missed the deadline because on Monday I called it "90% done" to sound competent, and then spent three days meeting the other 90%.';

const length = [...ENTRY].length;
if (length < 1 || length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("round-trip check failed: /output/entry.txt differs from ENTRY");
}

console.log(ENTRY);
