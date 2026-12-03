import { copyFileSync, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
const brandDir = join(root, "brand-assets");
mkdirSync(publicDir, { recursive: true });
mkdirSync(brandDir, { recursive: true });


function firstExisting(candidates) {
  for (const path of candidates) {
    if (path && existsSync(path)) return path;
  }
  return null;
}

const wordmarkSrc = firstExisting([join(brandDir, "logo.png")]);
const iconSrc = firstExisting([join(brandDir, "logo-icon.png")]);

const report = [];

if (!wordmarkSrc || !iconSrc) {
  report.push("skipped: PNG sources not found (using committed assets in public/)");
  report.push(`wordmark=${wordmarkSrc ?? "missing"}`);
  report.push(`icon=${iconSrc ?? "missing"}`);
  writeFileSync(join(root, "scripts", "copy-logos-report.txt"), report.join("\n") + "\n", "utf8");
  console.log(report.join("\n"));
  process.exit(0);
}

const targets = [
  [wordmarkSrc, join(publicDir, "logo.png")],
  [iconSrc, join(publicDir, "logo-icon.png")],
  [wordmarkSrc, join(brandDir, "logo.png")],
  [iconSrc, join(brandDir, "logo-icon.png")],
];

for (const [src, dest] of targets) {
  copyFileSync(src, dest);
  report.push(`${dest} ${statSync(dest).size} bytes`);
}

writeFileSync(join(root, "scripts", "copy-logos-report.txt"), report.join("\n") + "\n", "utf8");
writeFileSync(join(root, "scripts", "copy-logos-done.txt"), new Date().toISOString() + "\n", "utf8");
console.log(report.join("\n"));
