// Copies the alphaTab browser bundle, music font and soundfont into public/ so they are served as static files.
import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "node_modules/@coderline/alphatab/dist");
const dest = join(root, "public/alphatab");

mkdirSync(join(dest, "font"), { recursive: true });
cpSync(join(src, "alphaTab.min.js"), join(dest, "alphaTab.min.js"));
cpSync(join(src, "soundfont/sonivox.sf3"), join(dest, "sonivox.sf3"));
for (const f of ["Bravura.woff2", "Bravura.woff", "Bravura.otf", "Bravura-OFL.txt"]) {
  cpSync(join(src, "font", f), join(dest, "font", f));
}
console.log("alphaTab assets copied to public/alphatab");
