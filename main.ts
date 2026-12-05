// Your Alarm Clock's Resignation Letter, In One Line — make.fun entry
// u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
// Writes one resignation line to /output/entry.txt.
// Node v24 native TypeScript, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The letter: nine faithful years, a grievance (the snooze button kept
// overruling every ring), a last day (tomorrow), and a handover — the
// snooze button, which has been rehearsing the role every morning.
const LINE =
  "After nine faithful years of 6 a.m. service, I resign, effective tomorrow. My replacement needs no training: the snooze button has rehearsed my job every morning at 6:00, 6:09, and 6:18.";

const MAX_CHARS = 199;

// Count code points, not UTF-16 units.
function charCount(s: string): number {
  return [...s].length;
}

const chars = charCount(LINE);

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line is empty or only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (chars > MAX_CHARS) {
  throw new Error(
    `entry line is ${chars} code points, over the ${MAX_CHARS}-char limit (single line, one-line resignation)`,
  );
}
// It must read as a resignation, not just a complaint: the clock says so.
if (!/resign/i.test(LINE)) {
  throw new Error("entry line must state the resignation");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file must contain exactly the line,
// byte for byte, still a single line within the limit.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not equal the entry line");
}
const backChars = charCount(back);
if (backChars !== chars || backChars > MAX_CHARS) {
  throw new Error(`read-back char count ${backChars} is wrong (expected ${chars})`);
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("read-back shows a multi-line entry");
}
console.log(`Entry (${chars} chars): ${LINE}`);
console.log(`Verified read-back: ${backChars} chars, single line, exact match`);
