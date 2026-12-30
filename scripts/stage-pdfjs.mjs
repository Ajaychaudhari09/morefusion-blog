import { cpSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const source = dirname(require.resolve("pdfjs-dist/package.json"));
const target = new URL("../public/vendor/pdfjs/", import.meta.url);
mkdirSync(target, { recursive: true });

for (const file of ["pdf.min.mjs", "pdf.worker.min.mjs", "pdf.renderer.min.mjs"]) {
  cpSync(join(source, "build", file), new URL(file, target));
}
for (const entry of ["cmaps", "iccs", "standard_fonts", "wasm", "LICENSE"]) {
  cpSync(join(source, entry), new URL(entry, target), { recursive: true });
}
