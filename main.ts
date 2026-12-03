// One-star review, filed by the resident cat.
// The grievance is simple: a perfectly good box was discarded,
// so the keyboard has become the new observation post.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const REVIEW =
  "One star. He bought a $900 chair and threw away my box — the box it came in. I now audit his meetings from the keyboard.";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (fromEnv) {
    return fromEnv;
  }
  const here = fileURLToPath(new URL(".", import.meta.url));
  return join(here, "out");
}

function entryPath(dir: string): string {
  return join(dir, "entry.txt");
}

async function main(): Promise<void> {
  const dir = outputDirectory();
  await mkdir(dir, { recursive: true });
  await writeFile(entryPath(dir), REVIEW, "utf8");
}

await main();
