// Grandma's Funniest One-Liner — make.fun entry.
// Her voice in one text: accidental likes, a thinness diagnosis, Sunday
// soup, and a will mentioned like weather. Inside the 120-character gate.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "Hello dear, I liked your photo 47 times by accident. " +
  "Also you look thin. Come Sunday, I made soup, dumplings and a will.";

// Gate: UTF-8 text of 1 to 120 characters.
if (entry.length < 1 || entry.length > 120) {
  throw new Error("Entry must be within 1-120 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
