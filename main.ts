// The joke: the vacuum doesn't deny missing the spot — it claims the
// dust bunny living there has seniority, so it politely deferred to it.
// A machine treating a clump of dust as its elder is peak deadpan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I skipped that spot because the dust bunny there has lived here longer than me, and I respect seniority.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
