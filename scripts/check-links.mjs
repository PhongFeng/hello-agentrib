#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const offline = process.argv.includes('--offline');

function readJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
}

function collectUrls() {
  const roadmap = readJson('data/roadmap.json');
  const videos = readJson('data/videos.json');
  const radar = readJson('data/radar.json');
  const urls = new Set();

  urls.add(roadmap.meta.repo);
  urls.add(roadmap.meta.siteUrl);
  urls.add(roadmap.meta.homeUrl);
  urls.add(videos.originalChannel.url);

  for (const s of roadmap.stages) {
    for (const d of s.officialDocs || []) urls.add(d.url);
  }
  for (const v of videos.videos) {
    urls.add(v.url);
    if (v.searchFallbackUrl) urls.add(v.searchFallbackUrl);
  }
  for (const f of radar.feed || []) {
    urls.add(f.url);
  }
  return Array.from(urls);
}

function checkInternalIntegrity() {
  const errors = [];
  const roadmap = readJson('data/roadmap.json');
  const games = readJson('data/games.json');
  const required = [
    'README.md',
    'docs/radar/latest.md',
    'site/index.html',
    'site/learn-data.js',
    'site/games/index.html',
    'site/games/sdk.js',
    'site/games/games-data.js'
  ];
  for (const rel of required) {
    if (!fs.existsSync(path.join(ROOT, rel))) errors.push(`Missing generated artifact: ${rel}`);
  }
  for (const g of games.games || []) {
    if (g.status === 'live') {
      const target = path.join(ROOT, 'site', 'games', g.path, 'index.html');
      if (!fs.existsSync(target)) errors.push(`Missing live game entry: ${target}`);
    }
  }
  for (const s of roadmap.stages) {
    const md = path.join(ROOT, 'docs', 'stages', `${s.id}.md`);
    if (!fs.existsSync(md)) errors.push(`Missing stage doc: docs/stages/${s.id}.md`);
    for (const theme of ['light', 'dark']) {
      const svg = path.join(ROOT, 'site', 'diagrams', `${s.diagram}-${theme}.svg`);
      if (!fs.existsSync(svg)) errors.push(`Missing site diagram: site/diagrams/${s.diagram}-${theme}.svg`);
    }
  }
  return errors;
}

async function checkExternal(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: ctrl.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; hello-agentrib-link-checker/1.0)' }
    });
    if (res.status >= 200 && res.status < 400) return { url, status: 'ok', code: res.status };
    if (res.status === 403 || res.status === 412 || res.status === 429) {
      return { url, status: 'warn', code: res.status };
    }
    return { url, status: 'fail', code: res.status };
  } catch (err) {
    return { url, status: 'warn', code: err.name === 'AbortError' ? 'TIMEOUT' : err.message };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const internalErrors = checkInternalIntegrity();
  const urls = collectUrls();

  const invalidSyntax = urls.filter((u) => {
    try { new URL(u); return false; } catch { return true; }
  });

  if (internalErrors.length || invalidSyntax.length) {
    for (const e of internalErrors) console.error('ERROR:', e);
    for (const u of invalidSyntax) console.error('INVALID URL:', u);
    process.exit(1);
  }

  console.log(`Internal integrity passed. Validated syntax for ${urls.length} external URLs.`);
  if (offline) return;

  let ok = 0; let warn = 0; let fail = 0;
  for (const u of urls) {
    const res = await checkExternal(u);
    if (res.status === 'ok') ok++;
    else if (res.status === 'warn') { warn++; console.log(`  [WARN ${res.code}] ${res.url}`); }
    else { fail++; console.error(`  [FAIL ${res.code}] ${res.url}`); }
  }
  console.log(`External link check complete: ${ok} ok, ${warn} warn (anti-bot/timeout), ${fail} hard failures.`);
  if (fail > 0) process.exit(1);
}

main();
