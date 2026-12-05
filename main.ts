import { closeSync, mkdirSync, openSync, writeSync } from "node:fs";
import { dirname, join } from "node:path";

const REVIEW_TEXT =
  "One star. Dave naps in the $900 chair on Zoom. I am his mouse jiggler. His boss promoted me. Dinner's at four, employee.";

function resolveOutputPath(): string {
  const base = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  return join(base, "entry.txt");
}

function emitEntry(target: string, text: string): void {
  mkdirSync(dirname(target), { recursive: true });
  const fd = openSync(target, "w");
  try {
    writeSync(fd, text, 0, "utf8");
  } finally {
    closeSync(fd);
  }
}

emitEntry(resolveOutputPath(), REVIEW_TEXT);
