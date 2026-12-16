// GIANT PANDA TWINS — entry point. Copies the playable game and its
// screenshots into the output directory. Root comes from this file's
// location, never from the process working directory.
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "output");

mkdirSync(out, { recursive: true });
for (const name of ["game", "screenshots"]) {
  const src = join(root, name);
  if (existsSync(src)) cpSync(src, join(out, name), { recursive: true });
}

for (const name of ["README.md", "shots.json"]) {
  const src = join(root, name);
  if (existsSync(src)) cpSync(src, join(out, name));
}
console.log("GIANT PANDA TWINS ready:", out);
