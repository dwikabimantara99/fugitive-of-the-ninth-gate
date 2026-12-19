// Entry builder: copies game/ (the playable static game) and screenshots/
// (3-4 renders, first is the cover) into the output directory, then writes
// dossier.json with the vendored kit builder. Dossier text cap is 163,840
// bytes and counts only source files under game/ (.html/.js/.css/... not
// under vendor/ and not *.min.js); embedded model data in
// game/assets/*.min.js and three.js in game/vendor/ are listed by size,
// not shown, and count toward the game file/byte caps instead. This file
// and README.md are repository text, outside the dossier.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.cwd(), process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

function copyDirectoryTree(source: string, destination: string): void {
  mkdirSync(destination, { recursive: true });
  for (const entry of readdirSync(source, { withFileTypes: true })) {
    const from = join(source, entry.name);
    const to = join(destination, entry.name);
    if (entry.isDirectory()) copyDirectoryTree(from, to);
    else if (entry.isFile()) cpSync(from, to);
    else throw new Error(`Unsupported entry in ${source}: ${entry.name}`);
  }
}

function requireDirectory(path: string): void {
  if (!existsSync(path) || !statSync(path).isDirectory()) {
    throw new Error(`Missing required directory: ${path}`);
  }
}

const gameSource = join(root, "game");
const screenshotSource = join(root, "screenshots");
requireDirectory(gameSource);
requireDirectory(screenshotSource);

mkdirSync(output, { recursive: true });
for (const name of ["game", "screenshots", "dossier.json"]) {
  rmSync(join(output, name), { recursive: true, force: true });
}

copyDirectoryTree(gameSource, join(output, "game"));
copyDirectoryTree(screenshotSource, join(output, "screenshots"));

const dossier = buildDossier(output, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000
});
writeFileSync(join(output, "dossier.json"), dossier);
console.log(`Wrote ${join(output, "dossier.json")} (${Buffer.byteLength(dossier)} bytes)`);
