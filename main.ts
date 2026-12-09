import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A dog's one-line Yelp review of the vacuum: it screams, steals floor
// snacks, and never apologizes — so the star rating does the growling.
const review =
  "The vacuum screams at my family, eats my floor snacks, and never apologizes — 1 star, only because zero isn't an option.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
