// One-Star Review, Written by the Cat — entry program.
// Writes the cat's verdict on the home office to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "One star. He bought a $900 chair and threw away my box — the box it came in. I now audit his meetings from the keyboard.";

// The bounty gate accepts UTF-8 text of 1 to 130 characters.
const length = [...review].length;
if (length === 0 || length > 130 || review.trim().length === 0) {
  throw new Error(`invalid entry: ${length} chars`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), review, "utf8");
