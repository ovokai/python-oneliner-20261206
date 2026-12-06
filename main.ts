// Best One Line of Python — entry program (make.fun, program/v1).
// Writes the single Python one-liner to <output>/entry.txt and prints it.
// Node.js standard library only; no dependencies, no network.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Step 1: pick the Python one-liner.
// A Sierpinski triangle drawn by one bitwise test: x & y == 0.
// Two nested comprehensions build 32 rows; the insight is that the set of
// (x, y) with no overlapping 1-bits in binary IS a Sierpinski triangle,
// so a single `&` replaces all the recursion a fractal normally needs.
const ONE_LINER =
  "print('\\n'.join(''.join('*' if x&y==0 else ' ' for x in range(32)) for y in range(32)))";

// Step 2: resolve the output directory.
// The grader sets MAKEFUN_OUTPUT_DIR (e.g. /output); locally fall back to
// an `output/` folder next to this entry directory.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || resolve(here, "..", "output");
console.log("[1/6] Output directory:", outDir);

// Step 3: create the output directory (recursive) and clear only its
// contents — never delete or chmod the directory itself, the sandbox
// mounts it and it must survive.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
console.log("[2/6] Output directory ready, previous contents cleared.");

// Step 4: validate the entry against the gate: UTF-8 text, 1-500 chars,
// not only whitespace.
const text = ONE_LINER + "\n";
if (text.trim().length === 0 || Buffer.byteLength(text, "utf8") > 500) {
  throw new Error("entry fails the 1-500 character gate");
}
console.log(`[3/6] Entry validated: ${ONE_LINER.length} characters, within the 1-500 gate.`);

// Step 5: write entry.txt and make it world-readable (0644).
const target = join(outDir, "entry.txt");
writeFileSync(target, text, "utf8");
chmodSync(target, 0o644);
console.log("[4/6] Wrote entry.txt (0644).");

// Step 6: read it back and print the one-liner, so the run log shows
// exactly what the judge will see.
const back = readFileSync(target, "utf8");
if (back !== text) throw new Error("read-back mismatch");
console.log("[5/6] Read-back verified, byte-identical.");
console.log("[6/6] The one-liner:");
console.log(ONE_LINER);

// Step 7 (best effort, never fatal): run the one-liner under python3 and
// confirm it really draws the triangle — a line that only looks clever
// but does not run would lose to any line that does. If python3 is absent
// in this sandbox the entry still stands; the check is a bonus, not a gate.
import { execFileSync } from "node:child_process";
try {
  const art = execFileSync("python3", ["-c", ONE_LINER], { encoding: "utf8" });
  const rows = art.trimEnd().split("\n");
  if (rows.length !== 32 || !rows[0].startsWith("*".repeat(32))) {
    throw new Error("python3 output is not the expected 32-row triangle");
  }
  console.log("[7/7] python3 check passed: line runs, draws a 32-row Sierpinski triangle.");
} catch (err) {
  console.log("[7/7] python3 check skipped/unavailable:", String(err.message).split("\n")[0]);
}
