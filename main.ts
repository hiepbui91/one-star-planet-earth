import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of Planet Earth: a single line, written to entry.txt.
const LINE =
  "Beautiful views, but management is a joke: rent is due every month, the weather is non-refundable, and the neighbours have nukes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const text = LINE + "\n";
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("the review must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("the review must not be only whitespace");
}
if (text.length < 1 || text.length > 159) {
  throw new Error(
    `entry.txt must be 1..159 characters, got ${text.length}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
