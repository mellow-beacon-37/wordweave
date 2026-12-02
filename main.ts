// WordWeave — make.fun word-game entry (program/v1, node22).
// The grader runs `node /bot/main.ts` with MAKEFUN_OUTPUT_DIR set.
// This entrypoint copies the self-contained game (game/index.html, no
// network requests, no external assets) to the output directory as
// index.html, mirrors game/ and screenshots/ into the output directory,
// and writes /output/dossier.json by calling the competition's vendor
// buildDossier on the output directory (vendor/makefun-game.ts, copied
// byte-for-byte from the competition kit, used exactly as its header
// directs). The copy is byte-for-byte deterministic: no clock, no
// randomness, no network, no environment reads besides the output dir.
import { copyFileSync, cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "game", "index.html"), join(outDir, "index.html"));
console.log("WordWeave written to " + join(outDir, "index.html"));

// Mirror game/ and screenshots/ into the output directory so the
// scorer can recompute the dossier from exactly what was handed in.
cpSync(join(here, "game"), join(outDir, "game"), { recursive: true });
cpSync(join(here, "screenshots"), join(outDir, "screenshots"), {
  recursive: true,
});

// The dossier, built from the output directory's own game/ and
// screenshots/ with the caps the vendor file's header documents for
// this bounty (text_max_bytes, screenshots, game_max_files,
// game_max_bytes). buildDossier is deterministic: the same directory
// writes the same bytes.
const dossier: Uint8Array = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log("Dossier written to " + join(outDir, "dossier.json"));
