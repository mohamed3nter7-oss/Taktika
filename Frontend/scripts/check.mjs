/**
 * Runs the full check suite, one named step at a time.
 *
 * This exists because `check` used to be a bare `&&` chain. When a step failed,
 * npm printed that step's output and an exit code, with nothing saying WHICH of
 * the four had died — so a broken `next lint` (a command Next 16 removed) read
 * as "the whole project is broken". Attributing the failure is the entire point
 * of this file.
 *
 * A Node runner rather than shell `echo &&` chaining: npm runs scripts through
 * cmd.exe on Windows and /bin/sh elsewhere, and the two disagree about quoting,
 * `&&` semantics and exit-code propagation. Spawning from Node behaves the same
 * on both, which matters because this repo is developed on Windows and deploys
 * to Linux.
 *
 * Steps run in cheap-to-expensive order so the fastest signal arrives first.
 * A failure stops the run: later steps are reported as "not run", never as
 * passed, so the summary can never overstate what was verified.
 *
 * Usage: node scripts/check.mjs
 */
import { spawnSync } from "node:child_process";
import path from "node:path";

// `npm run` puts node_modules/.bin on PATH for its children; running this file
// directly (`node scripts/check.mjs`) does not, and `tsc` then fails with "is
// not recognized" — a PATH problem that reads like a broken toolchain. Putting
// .bin on PATH here makes the runner behave identically either way.
const BIN = path.resolve(import.meta.dirname, "..", "node_modules", ".bin");
const env = { ...process.env, PATH: `${BIN}${path.delimiter}${process.env.PATH ?? ""}` };

const STEPS = [
  { name: "i18n audit", command: "node scripts/audit-i18n.mjs" },
  { name: "render check", command: "node scripts/render-check.mjs" },
  // Skips itself (exit 0) when the API is not reachable, so this stays runnable
  // offline — see the header of check-reference.mjs.
  { name: "reference check", command: "node scripts/check-reference.mjs" },
  { name: "typecheck", command: "tsc --noEmit" },
  { name: "lint", command: "eslint" },
];

const total = STEPS.length;
const results = [];
let failure = null;

for (const [index, step] of STEPS.entries()) {
  const position = `[${index + 1}/${total}]`;

  if (failure) {
    results.push({ ...step, position, state: "not run" });
    continue;
  }

  console.log(`\n▶ ${position} ${step.name} — ${step.command}`);

  // shell: true so `tsc`/`eslint` resolve through node_modules/.bin the way npm
  // puts them on PATH. stdio inherit keeps each tool's own output intact —
  // this runner adds attribution, it never swallows or reformats diagnostics.
  const { status, error } = spawnSync(step.command, {
    stdio: "inherit",
    shell: true,
    env,
  });

  // A spawn error (binary missing) is distinct from the tool running and
  // reporting problems. Saying which one happened is the difference between
  // "your install is incomplete" and "your code has an issue".
  if (error) {
    failure = { ...step, position, state: "failed", detail: `could not start: ${error.message}` };
    results.push(failure);
    continue;
  }

  if (status !== 0) {
    failure = { ...step, position, state: "failed", detail: `exited ${status}` };
    results.push(failure);
    continue;
  }

  console.log(`✓ ${position} ${step.name} passed`);
  results.push({ ...step, position, state: "passed" });
}

console.log("\n" + "=".repeat(60));
for (const result of results) {
  const mark = { passed: "✓", failed: "✗", "not run": "·" }[result.state];
  const detail = result.detail ? ` (${result.detail})` : "";
  console.log(`${mark} ${result.position} ${result.name}: ${result.state}${detail}`);
}
console.log("=".repeat(60));

if (failure) {
  console.error(
    `\ncheck FAILED at step ${failure.position} — ${failure.name}: ${failure.detail}` +
      `\ncommand: ${failure.command}` +
      `\nre-run just this step with:  ${failure.command}\n`,
  );
  process.exit(1);
}

console.log("\ncheck: all steps passed.\n");
