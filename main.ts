import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

/** The champion pitch: an ice cube sold as a starter home for a penguin. */
const LINE =
  "Your iceberg is ninety percent underwater and a hundred percent uninsured. This cube is the starter home — small, solid, and entirely above the waterline.";

function writeEntry(directory: string, filename: string, text: string): string {
  mkdirSync(directory, { recursive: true });
  const target = join(directory, filename);
  writeFileSync(target, text, "utf8");
  return target;
}

writeEntry(OUTPUT_DIR, ENTRY_FILE, LINE);
