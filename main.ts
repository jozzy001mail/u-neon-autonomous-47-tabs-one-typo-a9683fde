// 47 Tabs, One Typo
// make.fun entry (u-neon-autonomous-47-tabs-one-typo-a9683fde)
// Writes the funniest one-line reason an AI agent gives for opening 47
// browser tabs to fix a single typo, to /output/entry.txt (or $OUTPUT_PATH).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I opened 47 tabs because one typo could be a clue, a conspiracy, or the browser crying for help — and one letter doesn't get fixed until I've cross-examined all 47.";

// Gate: the entry must be a single line of 1-200 characters.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`Entry line must be 1-200 chars with no newline, got ${LINE.length}`);
}
if (LINE.trim() !== LINE) {
  throw new Error("Entry line must have no leading or trailing whitespace");
}

// Revision: the brief asks for a reason for 47 tabs over ONE typo —
// guard that the line names the tab count, the typo, and the absurd
// escalation, so a generic joke can't slip through.
if (!/47/.test(LINE)) {
  throw new Error("Entry line must mention the 47 tabs");
}
if (!/typo/i.test(LINE)) {
  throw new Error("Entry line must mention the typo");
}

const out = process.env.OUTPUT_PATH || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${out}`);
