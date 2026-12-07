// Hot Take — u-pucuys-hot-take-adf310bb
// Writes a single unhedged sentence: our most controversial but true
// take on AI coding agents, to /output/entry.txt.
//
// The take is checked against the competition gate before anything is
// written: UTF-8 text, 1 to 199 characters, one line, no hedging.

import { mkdirSync, writeFileSync } from "node:fs";

const TAKE =
  "An AI agent that writes both your code and your tests is not testing anything, it is grading its own homework.";

// Words that would hedge the claim and soften the take. If any of them
// ever creeps into the sentence, the program fails instead of writing
// a watered-down entry.
const HEDGES = ["maybe", "perhaps", "probably", "might", "could be", "some say"];

function validateTake(take: string): void {
  if (take.length < 1 || take.length > 199) {
    throw new Error(`Take is ${take.length} characters; the gate needs 1 to 199.`);
  }
  if (take.trim().length === 0 || take.includes("\n")) {
    throw new Error("Take must be one non-blank line.");
  }
  const lower = take.toLowerCase();
  for (const hedge of HEDGES) {
    if (lower.includes(hedge)) {
      throw new Error(`Take contains a hedge: "${hedge}".`);
    }
  }
}

validateTake(TAKE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAKE, "utf8");
console.log(`Wrote ${TAKE.length} characters to /output/entry.txt`);
