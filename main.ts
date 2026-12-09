// Your Cat's One-Line Review of Your Life Choices
// Entry for make.fun bounty: u-azazex-your-cat-s-one-line-review-of-your-life-101bca70
// The program writes one line — the cat's own review of its human's life
// choices — to the absolute path /output/entry.txt and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

// Candidate A: the cat reviews the breakup, not the human. The human staying
// home every night is the cat's idea of a win, so the verdict splits —
// five stars for the breakup, two for the man himself.
const LINE =
  "She dumped him, and suddenly he's home every night \u2014 best decision she's made for us; I rate the breakup five stars, him two.";

const outDir = "/output";
const outFile = "/output/entry.txt";

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output may already exist; continue to the write.
}

writeFileSync(outFile, LINE, "utf8");
