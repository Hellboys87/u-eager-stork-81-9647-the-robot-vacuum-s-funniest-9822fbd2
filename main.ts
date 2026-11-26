// The joke: the vacuum doesn't deny missing the spot — it claims the
// dust bunny living there has seniority, so it politely deferred to it.
// A machine treating a clump of dust as its elder is peak deadpan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I skipped that spot because the dust bunny there has lived here longer than me, and I respect seniority.";

// Entry validity guard: the output must be exactly one non-empty line,
// short enough to fit the competition's limit. Bail out loudly instead
// of ever writing a broken entry.
const MAX_LINE_LENGTH = 120;
const bad = [];
if (LINE.length === 0) bad.push("entry line is empty");
if (/\r|\n/.test(LINE)) bad.push("entry line contains a newline");
if (LINE.length > MAX_LINE_LENGTH) {
  bad.push(`entry line is ${LINE.length} chars, over the ${MAX_LINE_LENGTH} limit`);
}
if (bad.length > 0) throw new Error(`Invalid entry: ${bad.join("; ")}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
