// main.ts — hands this entry in.
//
// It copies app/ and screenshots/ from this repository into the output
// directory and writes output/dossier.json with buildDossier from the
// kit's library (vendor/makefun-frontend.ts, unchanged).
//
// The grader runs it twice in a fresh container with a read-only
// repository and a writable /output; outside the grader the
// MAKEFUN_OUTPUT_DIR environment variable stands in for /output.
// Node 22 standard library only: nothing is installed before it runs.
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Start from an empty output directory so a second run writes exactly
// the same bytes as the first. buildDossier is deterministic: the same
// app/ and screenshots/ always write the same dossier.json, which is
// what the gate compares byte for byte.
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), {
  recursive: true,
});

// The caps are the competition gate's own: text 160 KiB, at most 4
// screenshots of at most 256 KiB each, app/ at most 993 entries and
// 16 MiB, paths at most 1000 bytes.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});

writeFileSync(join(outDir, "dossier.json"), dossier);
