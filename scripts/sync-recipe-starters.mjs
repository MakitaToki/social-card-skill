#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assetsDir = path.join(root, "assets");
const startersDir = path.join(assetsDir, "recipe-starters");
const editorialSeedPath = path.join(assetsDir, "template-editorial-card.html");

function readFile(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing file: ${path.relative(root, filePath)}`);
  }
  return fs.readFileSync(filePath, "utf8");
}

function writeFile(fileName, html) {
  fs.mkdirSync(startersDir, { recursive: true });
  fs.writeFileSync(path.join(startersDir, fileName), html, "utf8");
}

function setEditorialTheme(html, theme) {
  return html.replace(
    /<html\s+lang="zh-CN"\s+data-theme="[^"]+">/,
    `<html lang="zh-CN" data-theme="${theme}">`,
  );
}

function replacePosters(html, postersHtml) {
  const pattern = /    <!-- POSTERS_HERE -->[\s\S]*?  <\/main>/;
  if (!pattern.test(html)) {
    throw new Error("Could not find POSTERS_HERE block in Editorial seed");
  }
  return html.replace(pattern, `    <!-- POSTERS_HERE -->\n${postersHtml}\n  </main>`);
}

const m16KeyArtPoster = String.raw`
    <!-- ============================================================
         M16B Editorial Key Art Cover · Midnight Ink
         Replace the placeholder background with real key art:
           assets/keyart-hero.jpg
         Keep the subject map updated before moving title text.
         ============================================================ -->
    <section class="poster xhs" id="xhs-01-keyart-cover" style="background:#0e0d0c;">
      <!-- subject map:
           face/focal feature: replace after inspecting the key art
           subject silhouette: replace after inspecting the key art
           safe text zone: bottom band by default; move title only after mapping
           quiet-zone test: TODO
           light test: TODO
      -->
      <div class="hero-bleed" style="
        position:absolute; inset:0;
        background-image:
          radial-gradient(70% 42% at 26% 82%, rgba(12, 8, 4, .30) 0%, rgba(12, 8, 4, 0) 72%),
          linear-gradient(180deg, rgba(14,13,12,.10) 0%, rgba(14,13,12,.06) 42%, rgba(14,13,12,.24) 100%),
          url('assets/keyart-hero.jpg');
        background-size: cover;
        background-position: center 45%;
      "></div>
      <div class="grain" style="opacity:.18; mix-blend-mode:screen;"></div>
      <div class="content" style="
        position:relative; z-index:2; height:100%;
        padding:72px 76px 70px;
        display:flex; flex-direction:column;
        color:#f5f1e8;
      ">
        <div style="
          display:flex; justify-content:space-between; align-items:center;
          font-family:var(--mono); font-size:19px; letter-spacing:.20em;
          text-transform:uppercase; color:rgba(245,241,232,.78);
        ">
          <span>[系列/栏目占位]</span>
          <span>[内容类型占位]</span>
        </div>

        <div style="flex:1;"></div>

        <div style="max-width:780px;">
          <p style="
            margin:0 0 14px;
            font-family:var(--mono); font-size:22px; letter-spacing:.22em;
            text-transform:uppercase; color:rgba(212,160,74,.92);
          ">[眉标题占位] · [主题标签占位]</p>
          <h1 style="
            margin:0;
            font-family:'Noto Serif SC', var(--serif-zh), serif;
            font-weight:500; font-size:96px; line-height:1.12;
            letter-spacing:.10em; color:#f5f1e8;
          ">[标题占位]<br>替换为真实文案</h1>
          <div style="
            margin-top:22px; padding-top:16px;
            border-top:1px solid rgba(245,241,232,.34);
            display:flex; justify-content:space-between; gap:28px;
            font-family:var(--mono); font-size:19px; letter-spacing:.18em;
            text-transform:uppercase; color:rgba(245,241,232,.78);
          ">
            <span>[左侧元信息占位]</span>
            <span>[右侧元信息占位]</span>
          </div>
        </div>
      </div>
    </section>`;

let html = readFile(editorialSeedPath);
html = setEditorialTheme(html, "midnight-ink");
html = replacePosters(html, m16KeyArtPoster);

writeFile("editorial-midnight-ink-m16-keyart-cover.html", html);

const outputPath = path.join(startersDir, "editorial-midnight-ink-m16-keyart-cover.html");
const output = readFile(outputPath);
if (!output.includes('data-theme="midnight-ink"') || !output.includes("M16B Editorial Key Art Cover")) {
  throw new Error("Generated M16B key art starter failed validation");
}

console.log(`Generated recipe starter: ${path.relative(root, outputPath)}`);
