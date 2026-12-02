// main.ts — FLIPSIDE entry hand-in (Node 22, standard library only).
// Copies game/ and screenshots/ from this repository into the output
// directory and writes /output/dossier.json with the house library.
//
// The output directory itself is never removed or re-permissioned: only its
// contents are cleared, so the grader's mount point always stays readable.
import { buildDossier } from './vendor/makefun-game.ts';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { join, resolve } from 'node:path';

const OUTPUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const REPO_DIR = resolve(new URL('.', import.meta.url).pathname);

function clearContents(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
  // The folder itself must stay readable after the cleanup.
  const st = statSync(dir);
  if (!st.isDirectory()) throw new Error(`output directory ${dir} is not a directory after cleanup`);
}

function copyTree(src: string, dest: string): void {
  mkdirSync(dest, { recursive: true });
  for (const entry of readdirSync(src, { withFileTypes: true })) {
    const from = join(src, entry.name);
    const to = join(dest, entry.name);
    if (entry.isDirectory()) {
      copyTree(from, to);
    } else if (entry.isFile()) {
      copyFileSync(from, to);
    }
    // Anything else (symlinks, special files) is skipped: game/ holds plain files only.
  }
}

clearContents(OUTPUT_DIR);
copyTree(join(REPO_DIR, 'game'), join(OUTPUT_DIR, 'game'));
copyTree(join(REPO_DIR, 'screenshots'), join(OUTPUT_DIR, 'screenshots'));

const dossier = buildDossier(OUTPUT_DIR, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
const dossierPath = join(OUTPUT_DIR, 'dossier.json');
writeFileSync(dossierPath, dossier);
// Sanity: the dossier must be on disk and non-empty before we report success.
const written = statSync(dossierPath);
if (written.size !== dossier.length) {
  throw new Error(`dossier.json on disk is ${written.size} bytes, expected ${dossier.length}`);
}
console.log(`FLIPSIDE entry written to ${OUTPUT_DIR} (dossier ${dossier.length} bytes)`);
