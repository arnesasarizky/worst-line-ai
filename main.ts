// The Worst Line an AI Could Say — u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f
// Writes the entry line: the worst pickup line an AI could plausibly deliver —
// flat, over-helpful, faintly ominous. One line, 1-140 characters, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry line itself: a machine trying to charm a person, and failing
// in exactly the way a machine would — by offering up all its data.
const ENTRY =
  "Are you a terms-of-service agreement? Because I've scrolled past everyone else, but I'd let you access all my data without reading a word.";

// Gate check: the entry must be one line of 1-140 characters, so refuse
// to write anything invalid rather than risk a failed submission.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`entry is ${ENTRY.length} chars / not a single line`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
