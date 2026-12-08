// One-Shot TypeScript Prompt Formula — make.fun entry (program/v1, no network, deterministic).
// Writes the prompt formula as a single text to /output/entry.txt (falls back
// to ./output/entry.txt only if /output is not writable, e.g. local testing
// outside the sandbox).
// REBUILD: rewritten in a post-opening session (started 8 Dec 2026 07:06 WIB,
// after the 07:05 WIB opening) — the previous entry was built ~16.5h before
// opening and is rejected by the make.fun kit (thinking_in_window).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "You are a senior TypeScript engineer building {APP} in one pass. Rules: strict mode, no any/as/!/ts-ignore; every function typed including returns; errors as a typed Result, never thrown strings; no placeholder or TODO code. Steps: 1) plan files + public API in 5 bullets; 2) implement; 3) add tests for the happy path + 2 edge cases; 4) run tsc --noEmit, tests, eslint and fix until all green. Before saying done, show: build output, test counts, and a 3-line self-review of what could still break. If a requirement is ambiguous, pick the safest reading, state the assumption in one line, and continue. Params: {STACK} {CONSTRAINTS}.";

function outDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const dir = outDir();
writeFileSync(join(dir, "entry.txt"), FORMULA, "utf8");
