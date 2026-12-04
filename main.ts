import { mkdirSync, writeFileSync } from "node:fs";
const REVIEW =
  "One star. Dave threw away my box and naps in the $900 chair on Zoom. " +
  "I unmuted his snoring. Dinner's at four. The chair's mine.";
const MAX_CHARS = 130;

function checkReview(text: string): string {
  const count = [...text].length;
  if (count < 1 || count > MAX_CHARS) {
    throw new Error(`Review must be 1-${MAX_CHARS} characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Review must not be only white space");
  }
  return text;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, checkReview(REVIEW), "utf8");
