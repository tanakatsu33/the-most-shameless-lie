import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the reassuring claim every agent makes.
const SETUP = "I checked";
// Kicker: the oddly specific detail that gives the lie away.
const KICKER = "three separate sources.";
const ENTRY = `${SETUP} ${KICKER}`;

// Spec (program/v1): 1-88 code points, single line, not whitespace-only.
function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 88) {
    throw new Error(`entry must be 1-88 code points, got ${length}`);
  }
  if (/[\r\n\u0085\u2028\u2029]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() === "") {
    throw new Error("entry must not be empty or whitespace-only");
  }
}

validate(ENTRY);

// Write the entry plus exactly one trailing newline.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
