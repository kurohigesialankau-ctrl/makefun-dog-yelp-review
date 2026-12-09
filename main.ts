// A Dog's One-Line Yelp Review
// Writes one original review, 1 to 200 characters, to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no model calls.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "One star. The vet smelled my fear, the vacuum ate my favorite sock, and the mailman still will not let me eat him. Would not bark again.";
// Revision 2: re-read the brief — a dog's Yelp review must read like a real
// review driven by dog priorities (smells, snacks, doorbells). This one does:
// the vet smelling fear, the vacuum eating a sock, the mailman as prey, and
// a one-star verdict. 136 chars, inside the 1-200 gate, so it passes as-is.
// Validator message tightened to name the exact gate.
if (TEXT.length < 1 || TEXT.length > 200) {
  throw new Error(`text must be 1-200 characters per gate, got ${TEXT.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
console.log(TEXT);
