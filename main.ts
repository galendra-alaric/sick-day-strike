// One Line: The Funniest Excuse for Calling in Sick (Node 22).
// Writes the single excuse line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR outside the grader).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I can't come in today: my immune system unionized overnight, went on strike, and my blanket is now negotiating its return-to-work terms.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), excuse + "\n", "utf8");
console.log(`Excuse filed (${excuse.length} characters) to ${join(out, "entry.txt")}.`);
