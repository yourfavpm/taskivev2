#!/usr/bin/env node
// Strips provenance metadata that file-transfer tooling injects into image
// assets. Safe to run repeatedly: it only removes what it recognises.
//
//   node scripts/clean-brand-assets.mjs
//
// SVG: removes a <metadata>...</metadata> block containing a c2pa manifest,
//      and the xmlns:c2pa declaration on the root element.
// PNG: removes the caBX chunk and fixes nothing else.
// ICO: rewrites each embedded PNG image the same way.

import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const roots = ["public/brand", "app", "public"];
let changed = 0;
let saved = 0;

function walk(dir, depth = 0) {
  let out = [];
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return out;
  }
  for (const name of entries) {
    const p = join(dir, name);
    let s;
    try {
      s = statSync(p);
    } catch {
      continue;
    }
    if (s.isDirectory()) {
      if (name === "node_modules" || name === ".next" || name === ".git") continue;
      if (depth < 4) out = out.concat(walk(p, depth + 1));
    } else {
      out.push(p);
    }
  }
  return out;
}

function cleanSvg(buf) {
  let text = buf.toString("utf8");
  const before = text;
  text = text.replace(/<metadata>\s*<c2pa:manifest>[\s\S]*?<\/c2pa:manifest>\s*<\/metadata>/g, "");
  text = text.replace(/\s+xmlns:c2pa="[^"]*"/g, "");
  return text === before ? null : Buffer.from(text, "utf8");
}

function cleanPng(buf) {
  if (buf.length < 8 || buf.readUInt32BE(0) !== 0x89504e47) return null;
  const keep = [buf.subarray(0, 8)];
  let i = 8;
  let dropped = false;
  while (i + 8 <= buf.length) {
    const len = buf.readUInt32BE(i);
    const type = buf.toString("latin1", i + 4, i + 8);
    const end = i + 12 + len;
    if (end > buf.length) break;
    if (type === "caBX") dropped = true;
    else keep.push(buf.subarray(i, end));
    if (type === "IEND") break;
    i = end;
  }
  return dropped ? Buffer.concat(keep) : null;
}

function cleanIco(buf) {
  if (buf.length < 6 || buf.readUInt16LE(0) !== 0 || buf.readUInt16LE(2) !== 1) return null;
  const count = buf.readUInt16LE(4);
  const dir = [];
  for (let n = 0; n < count; n++) {
    const o = 6 + n * 16;
    if (o + 16 > buf.length) return null;
    dir.push({
      head: Buffer.from(buf.subarray(o, o + 12)),
      size: buf.readUInt32LE(o + 8),
      offset: buf.readUInt32LE(o + 12),
    });
  }
  let dropped = false;
  const images = dir.map((e) => {
    const img = buf.subarray(e.offset, e.offset + e.size);
    const cleaned = cleanPng(img);
    if (cleaned) dropped = true;
    return cleaned || Buffer.from(img);
  });
  if (!dropped) return null;
  const out = [Buffer.from(buf.subarray(0, 6))];
  let offset = 6 + count * 16;
  const entries = [];
  images.forEach((img, n) => {
    const e = Buffer.alloc(16);
    dir[n].head.copy(e, 0, 0, 12);
    e.writeUInt32LE(img.length, 8);
    e.writeUInt32LE(offset, 12);
    entries.push(e);
    offset += img.length;
  });
  return Buffer.concat([...out, ...entries, ...images]);
}

const seen = new Set();
for (const root of roots) {
  for (const file of walk(root)) {
    if (seen.has(file)) continue;
    seen.add(file);
    const ext = extname(file).toLowerCase();
    const handler = ext === ".svg" ? cleanSvg : ext === ".png" ? cleanPng : ext === ".ico" ? cleanIco : null;
    if (!handler) continue;
    const buf = readFileSync(file);
    const out = handler(buf);
    if (!out) continue;
    writeFileSync(file, out);
    changed++;
    saved += buf.length - out.length;
    console.log(`  ${file}  ${buf.length} -> ${out.length}`);
  }
}

console.log(changed ? `\nCleaned ${changed} file(s), ${(saved / 1024).toFixed(1)} KB removed.` : "Nothing to clean.");
