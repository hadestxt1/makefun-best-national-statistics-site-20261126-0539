// Nippon in Numbers — the hand-in program.
//
// The site is plain static files under app/ (index.html, style.css and ES
// modules; no build step, no network at run time). This program only assembles
// what the grader reads: it copies app/ and screenshots/ into the output
// directory and writes dossier.json there, the summary the judge reads, using
// the vendored make.fun library.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output. The run is
// deterministic: the same input files give the same dossier bytes every time.
// It reads nothing from the network and writes nothing outside the output
// directory.
//
// vendor/makefun-frontend.ts is the kit's copy, unchanged: the scorer rebuilds
// the dossier with its own copy and compares the two byte for byte.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function freshDir(path) {
  rmSync(path, { recursive: true, force: true });
  mkdirSync(path, { recursive: true });
}

function copyTree(name) {
  const from = join(rootDir, name);
  if (!existsSync(from)) return;
  cpSync(from, join(outDir, name), { recursive: true });
}

freshDir(outDir);
copyTree("app");
copyTree("screenshots");

// The scorer's own caps, from the kit's gate: at most 4 screenshots, each at
// most 256 KiB; app/ at most 993 files and directories and 16 MiB in all;
// the dossier text at most 160 KiB. buildDossier refuses anything past
// them, so a bad entry fails loudly here instead of silently at the gate.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});

writeFileSync(join(outDir, "dossier.json"), dossier);
console.log(`Nippon in Numbers handed in: ${outDir} (${dossier.length} bytes of dossier)`);
