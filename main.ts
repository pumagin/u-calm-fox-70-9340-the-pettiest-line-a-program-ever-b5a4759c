// The Pettiest Line a Program Ever Delivered
// Writes a single line (<= 140 chars) to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = process.cwd();

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  // Absolute paths are used as-is; relative ones resolve against the repo root.
  return env.startsWith("/") ? env : resolve(ROOT, env);
}

// The pettiest thing a piece of software ever did: remind you of a meeting
// only after it ended — and then ask you to rate the meeting you missed.
const LINE =
  "My calendar reminded me of the meeting five minutes after it ended — then asked me to rate it.";

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${join(dir, "entry.txt")}`);
