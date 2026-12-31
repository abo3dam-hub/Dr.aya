#!/usr/bin/env node
/*
 * Zero-dependency build for the Dr. Aya Alsaiem website.
 * Wipes dist/ and copies index.html, styles.css, app.js, config.js and assets/ into it.
 * Nothing else goes into dist/.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

const FILES = ["index.html", "styles.css", "app.js", "config.js"];
const DIRS = ["assets"];

function countFiles(dir) {
  let total = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) total += countFiles(full);
    else if (entry.isFile()) total += 1;
  }
  return total;
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

let copied = 0;

for (const file of FILES) {
  const src = path.join(ROOT, file);
  if (!fs.existsSync(src)) {
    console.error(`Missing required file: ${file}`);
    process.exit(1);
  }
  fs.copyFileSync(src, path.join(DIST, file));
  copied += 1;
}

for (const dir of DIRS) {
  const src = path.join(ROOT, dir);
  if (!fs.existsSync(src)) {
    console.error(`Missing required folder: ${dir}/`);
    process.exit(1);
  }
  fs.cpSync(src, path.join(DIST, dir), { recursive: true });
  copied += countFiles(src);
}

console.log(`Build complete: ${copied} files copied to dist/`);
