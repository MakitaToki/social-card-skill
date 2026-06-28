#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const editorialThemes = new Set([
  "ink-classic",
  "indigo-porcelain",
  "forest-ink",
  "kraft-paper",
  "dune",
  "midnight-ink",
]);

const swissAccents = new Set([
  "ikb",
  "lemon-yellow",
  "lemon-green",
  "safety-orange",
]);

function usage() {
  console.error(`usage:
  node scripts/create-themed-starter.mjs editorial <theme> <output.html>
  node scripts/create-themed-starter.mjs swiss <accent> <output.html>

examples:
  node scripts/create-themed-starter.mjs editorial midnight-ink social-card-demo/index.html
  node scripts/create-themed-starter.mjs swiss safety-orange social-card-demo/index.html`);
}

function readSeed(style) {
  const fileName = style === "editorial"
    ? "template-editorial-card.html"
    : "template-swiss-card.html";
  const filePath = path.join(root, "assets", fileName);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing seed template: ${path.relative(root, filePath)}`);
  }
  return fs.readFileSync(filePath, "utf8");
}

function applyTheme(html, style, token) {
  if (style === "editorial") {
    return html.replace(
      /<html\s+lang="zh-CN"\s+data-theme="[^"]+">/,
      `<html lang="zh-CN" data-theme="${token}">`,
    );
  }
  return html.replace(
    /<html\s+lang="zh-CN"\s+data-accent="[^"]+">/,
    `<html lang="zh-CN" data-accent="${token}">`,
  );
}

function resolveOutput(outputArg) {
  return path.resolve(process.cwd(), outputArg);
}

const [, , styleArg, tokenArg, outputArg] = process.argv;

if (!styleArg || !tokenArg || !outputArg) {
  usage();
  process.exit(2);
}

const style = styleArg.toLowerCase();
const token = tokenArg.toLowerCase();

if (style !== "editorial" && style !== "swiss") {
  console.error(`Unknown style: ${styleArg}`);
  usage();
  process.exit(2);
}

if (style === "editorial" && !editorialThemes.has(token)) {
  console.error(`Unknown Editorial theme: ${tokenArg}`);
  console.error(`Allowed: ${Array.from(editorialThemes).join(", ")}`);
  process.exit(2);
}

if (style === "swiss" && !swissAccents.has(token)) {
  console.error(`Unknown Swiss accent: ${tokenArg}`);
  console.error(`Allowed: ${Array.from(swissAccents).join(", ")}`);
  process.exit(2);
}

const outputPath = resolveOutput(outputArg);
const seed = readSeed(style);
const themed = applyTheme(seed, style, token);

const expected = style === "editorial"
  ? `<html lang="zh-CN" data-theme="${token}">`
  : `<html lang="zh-CN" data-accent="${token}">`;

if (!themed.includes(expected)) {
  throw new Error(`Failed to apply ${style} theme token: ${token}`);
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, themed, "utf8");

console.log(`Created ${path.relative(process.cwd(), outputPath)} from ${style} ${token}`);
