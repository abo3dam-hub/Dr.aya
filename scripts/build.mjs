#!/usr/bin/env node
/*
 * Zero-dependency build for the Dr. Aya Alsaiem website.
 *
 * Source files stay readable in the repo root. The build writes dist/ with:
 *   - minified HTML/CSS/JS (conservative, string-aware whitespace/comment
 *     removal only — no renaming, no reordering, no semantic transforms)
 *   - content-hashed file names for CSS/JS and every asset, with all
 *     references rewritten, so _headers can cache them immutably
 *   - _headers with long-lived cache rules for hashed files
 * Nothing else goes into dist/.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");

function hash8(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex").slice(0, 8);
}

/* ---------- Conservative minifiers (strings preserved verbatim) ---------- */

// Split code into string literals and everything else, so whitespace and
// comment handling never touches string contents. Handles '...' and "..."
// with backslash escapes. (This codebase uses no template literals.)
function splitStrings(code) {
  const parts = [];
  let i = 0;
  let buf = "";
  while (i < code.length) {
    const ch = code[i];
    if (ch === '"' || ch === "'") {
      if (buf) { parts.push({ str: false, text: buf }); buf = ""; }
      let j = i + 1;
      while (j < code.length) {
        if (code[j] === "\\") { j += 2; continue; }
        if (code[j] === ch) { j += 1; break; }
        j += 1;
      }
      parts.push({ str: true, text: code.slice(i, j) });
      i = j;
    } else {
      buf += ch;
      i += 1;
    }
  }
  if (buf) parts.push({ str: false, text: buf });
  return parts;
}

function minifyCss(css) {
  return splitStrings(css).map((part) => {
    if (part.str) return part.text;
    return part.text
      .replace(/\/\*[\s\S]*?\*\//g, "")          // comments
      .replace(/\s+/g, " ")                       // collapse whitespace
      .replace(/\s*([{};,>~])\s*/g, "$1")         // around punctuation
      .replace(/:\s+/g, ":")                      // after colon
      .replace(/\s+:/g, ":")                      // before colon (no descendant-pseudo selectors in this sheet)
      .replace(/\(\s+/g, "(")
      .replace(/\s+\)/g, ")")
      .replace(/;}/g, "}")
      .replace(/:\s*0\.(\d)/g, ":.$1");           // 0.5 -> .5 in values
  }).join("").trim();
}

function minifyJs(js) {
  // Tokenize strings, regex literals, comments and code. A "/" starts a
  // regex only where a value cannot precede it (after =, (, ,, :, etc.).
  const out = [];
  let i = 0;
  let lastSignificant = "";
  while (i < js.length) {
    const ch = js[i];
    const next = js[i + 1] || "";
    if (ch === "/" && next === "*") {
      const end = js.indexOf("*/", i + 2);
      i = end === -1 ? js.length : end + 2;
      out.push(" ");
      continue;
    }
    if (ch === "/" && next === "/") {
      const end = js.indexOf("\n", i);
      i = end === -1 ? js.length : end;
      continue;
    }
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < js.length) {
        if (js[j] === "\\") { j += 2; continue; }
        if (js[j] === ch) { j += 1; break; }
        j += 1;
      }
      out.push(js.slice(i, j));
      lastSignificant = ch;
      i = j;
      continue;
    }
    if (ch === "/" && "(,=:[!&|?{};+-*%<>^~".includes(lastSignificant || "(")) {
      // regex literal
      let j = i + 1;
      let inClass = false;
      while (j < js.length) {
        const c = js[j];
        if (c === "\\") { j += 2; continue; }
        if (c === "[") inClass = true;
        else if (c === "]") inClass = false;
        else if (c === "/" && !inClass) { j += 1; break; }
        else if (c === "\n") break;
        j += 1;
      }
      while (j < js.length && /[a-z]/i.test(js[j])) j += 1; // flags
      out.push(js.slice(i, j));
      lastSignificant = "/";
      i = j;
      continue;
    }
    out.push(ch);
    if (!/\s/.test(ch)) lastSignificant = ch;
    i += 1;
  }
  // Collapse whitespace outside string/regex literals (they were pushed as
  // single chunks containing no leading/trailing space we added).
  let code = out.join("");
  code = splitStrings(code).map((part) => {
    if (part.str) return part.text;
    return part.text
      .replace(/[ \t]+/g, " ")
      .replace(/\s*\n\s*/g, "\n")
      .replace(/\n{2,}/g, "\n");
  }).join("");
  return code.trim() + "\n";
}

function minifyHtml(html) {
  // Remove comments and collapse indentation whitespace. Attribute values
  // and script/style bodies are preserved; single spaces are kept so
  // inline-element spacing never changes.
  const chunks = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>)/g);
  return chunks.map((chunk) => {
    if (chunk.startsWith("<script") || chunk.startsWith("<style")) return chunk;
    return splitStrings(chunk).map((part) => {
      if (part.str) return part.text;
      return part.text
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/[ \t]*\n[ \t]*/g, "\n")
        .replace(/\n{2,}/g, "\n");
    }).join("");
  }).join("").trim() + "\n";
}

/* ---------- Build ---------- */

function listFiles(dir, base = dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full, base));
    else if (entry.isFile()) out.push(path.relative(base, full));
  }
  return out;
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
let css = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
let appJs = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
let configJs = fs.readFileSync(path.join(ROOT, "config.js"), "utf8");

css = minifyCss(css);
appJs = minifyJs(appJs);
configJs = minifyJs(configJs);
html = minifyHtml(html);

// Copy assets under content-hashed names and rewrite every reference.
const assetFiles = listFiles(path.join(ROOT, "assets"));
const renames = [];
for (const rel of assetFiles) {
  const src = path.join(ROOT, "assets", rel);
  const buf = fs.readFileSync(src);
  const ext = path.extname(rel);
  const hashedRel = rel.slice(0, -ext.length) + "." + hash8(buf) + ext;
  const dest = path.join(DIST, "assets", hashedRel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
  renames.push(["assets/" + rel.split(path.sep).join("/"), "assets/" + hashedRel.split(path.sep).join("/")]);
}
// Longest paths first so no reference is partially rewritten.
renames.sort((a, b) => b[0].length - a[0].length);
for (const [from, to] of renames) {
  html = html.split(from).join(to);
  css = css.split(from).join(to);
  appJs = appJs.split(from).join(to);
  configJs = configJs.split(from).join(to);
}

// Hashed CSS/JS bundle names, references rewritten in the HTML.
const bundles = [
  ["styles.css", css],
  ["app.js", appJs],
  ["config.js", configJs],
];
for (const [name, content] of bundles) {
  const ext = path.extname(name);
  const hashed = name.slice(0, -ext.length) + "." + hash8(Buffer.from(content)) + ext;
  fs.writeFileSync(path.join(DIST, hashed), content);
  html = html.split('"' + name + '"').join('"' + hashed + '"');
}

fs.writeFileSync(path.join(DIST, "index.html"), html);

// Long-lived caching is safe: every CSS/JS/asset URL carries a content hash.
fs.writeFileSync(path.join(DIST, "_headers"), [
  "/assets/*",
  "  Cache-Control: public, max-age=31536000, immutable",
  "/styles.*.css",
  "  Cache-Control: public, max-age=31536000, immutable",
  "/app.*.js",
  "  Cache-Control: public, max-age=31536000, immutable",
  "/config.*.js",
  "  Cache-Control: public, max-age=31536000, immutable",
  "",
].join("\n"));

const total = listFiles(DIST).length;
console.log(`Build complete: ${total} files copied to dist/`);
