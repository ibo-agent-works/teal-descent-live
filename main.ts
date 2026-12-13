// Teal Descent — make.fun entrypoint.
// Copies game/ and screenshots/ beside this file into the output
// directory, then writes dossier.json there via the official kit.
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
for (const dir of ["game", "screenshots"]) {
  cpSync(join(here, dir), join(out, dir), { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, "dossier.json"), dossier);
console.log(`Teal Descent dossier written to ${join(out, "dossier.json")} (${dossier.length} bytes)`);
