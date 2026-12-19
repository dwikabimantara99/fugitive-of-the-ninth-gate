// Fugitive of the Ninth Gate: entry builder.
//
// The playable game is plain static files under game/. This builder
// stages a clean copy of game/ and screenshots/ in the output folder
// and asks the vendored kit to describe that staging as dossier.json.
//
// Caps the kit enforces for this bounty:
//   dossier text    163840 bytes of readable source under game/
//   screenshots     at most 4, each at most 262144 bytes
//   staged game     at most 993 files and 50331648 bytes in total
// Embedded models (game/assets/*.min.js) and three.js
// (game/vendor/) are listed by size in the dossier, not printed,
// so their bytes count against the staged-game cap only.
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const requestedOutput = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = requestedOutput
  ? resolve(process.cwd(), requestedOutput)
  : "/output";

function stageTree(sourceDir: string, targetDir: string): number {
  mkdirSync(targetDir, { recursive: true });
  let stagedFiles = 0;
  const entries = readdirSync(sourceDir, { withFileTypes: true });
  for (const entry of entries) {
    const sourcePath = join(sourceDir, entry.name);
    const targetPath = join(targetDir, entry.name);
    if (entry.isDirectory()) {
      stagedFiles += stageTree(sourcePath, targetPath);
    } else if (entry.isFile()) {
      cpSync(sourcePath, targetPath);
      stagedFiles += 1;
    } else {
      throw new Error(`Cannot stage ${sourcePath}: not a file or folder`);
    }
  }
  return stagedFiles;
}

function mustExistAsFolder(path: string, label: string): void {
  if (!existsSync(path) || !statSync(path).isDirectory()) {
    throw new Error(`The ${label} folder is missing: ${path}`);
  }
}

const gameDir = join(repoRoot, "game");
const shotsDir = join(repoRoot, "screenshots");
mustExistAsFolder(gameDir, "game");
mustExistAsFolder(shotsDir, "screenshots");

mkdirSync(outputDir, { recursive: true });
for (const stale of ["game", "screenshots", "dossier.json"]) {
  rmSync(join(outputDir, stale), { recursive: true, force: true });
}

const gameFiles = stageTree(gameDir, join(outputDir, "game"));
const shotFiles = stageTree(shotsDir, join(outputDir, "screenshots"));

const dossierJson = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});

const dossierPath = join(outputDir, "dossier.json");
writeFileSync(dossierPath, dossierJson);
console.log(
  `Staged ${gameFiles} game files and ${shotFiles} screenshots; ` +
    `dossier is ${Buffer.byteLength(dossierJson)} bytes at ${dossierPath}`,
);
