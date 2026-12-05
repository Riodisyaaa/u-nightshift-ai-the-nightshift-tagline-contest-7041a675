import { mkdirSync, writeFileSync } from "node:fs";

// One tagline, under fifteen words, written verbatim to /output/entry.txt.
// No trailing newline: the gate counts every character (1-100).
const TAGLINE =
  "Nightshift counts every x402 agent payment on-chain, then corrects its own numbers in public.";

if (TAGLINE.length < 1 || TAGLINE.length > 100) {
  throw new Error(`tagline is ${TAGLINE.length} characters, must be 1-100`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
