#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildAll } from './build.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const RADAR_PATH = path.join(ROOT, 'data', 'radar.json');

const dryRun = process.argv.includes('--dry-run');
const headers = {
  'User-Agent': 'hello-agentrib-radar/1.0 (+https://github.com/PhongFeng/hello-agentrib)',
  'Accept': 'application/vnd.github+json, application/xml, text/xml;q=0.9, */*;q=0.8'
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchWithTimeout(url, timeoutMs = 10000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { headers, signal: ctrl.signal });
    return res;
  } finally {
    clearTimeout(timer);
  }
}

function decodeEntities(s) {
  return String(s || '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

function cleanText(s, maxLen = 180) {
  const plain = decodeEntities(
    String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  )
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#*`>_]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length > maxLen ? plain.slice(0, maxLen - 1) + '…' : plain;
}

async function fetchGithubRelease(src) {
  const apiUrl = `https://api.github.com/repos/${src.repo}/releases/latest`;
  const res = await fetchWithTimeout(apiUrl);
  if (res.ok) {
    const data = await res.json();
    const date = String(data.published_at || data.created_at || new Date().toISOString()).slice(0, 10);
    const tagName = data.tag_name || data.name || 'latest';
    const summaryEn = cleanText(data.body || `${src.label} published release ${tagName}.`, 160);
    return {
      id: `gh-${src.repo.replace('/', '-')}-${tagName}`,
      date,
      source: `${src.label} (GitHub)`,
      tag: src.tag,
      title: {
        zh: `${src.label} 发布 ${tagName}`,
        en: `${src.label} released ${tagName}`
      },
      summary: {
        zh: summaryEn || `${src.label} 发布最新开源版本 ${tagName}，点击查看变更说明。`,
        en: summaryEn || `${src.label} published ${tagName}.`
      },
      url: data.html_url || `https://github.com/${src.repo}/releases`
    };
  }
  // Graceful fallback to public GitHub Releases Atom feed when unauthenticated API hits 403/429
  if (res.status === 403 || res.status === 429) {
    const atomRes = await fetchWithTimeout(`https://github.com/${src.repo}/releases.atom`);
    if (!atomRes.ok) throw new Error(`API HTTP ${res.status}, Atom HTTP ${atomRes.status}`);
    const xml = await atomRes.text();
    const entry = (xml.match(/<entry\b[\s\S]*?<\/entry>/i) || [])[0];
    if (!entry) throw new Error('No release entries in Atom feed');
    const titleRaw = cleanText(extractXmlTag(entry, 'title'), 80) || 'latest';
    const hrefMatch = entry.match(/<link[^>]+href=["']([^"']+)["']/i);
    const link = hrefMatch ? hrefMatch[1] : `https://github.com/${src.repo}/releases`;
    const updated = extractXmlTag(entry, 'updated') || new Date().toISOString();
    const date = updated.slice(0, 10);
    const summaryEn = cleanText(extractXmlTag(entry, 'content'), 160) || `${src.label} released ${titleRaw}.`;
    return {
      id: `gh-${src.repo.replace('/', '-')}-${titleRaw.replace(/\s+/g, '-')}`,
      date,
      source: `${src.label} (GitHub)`,
      tag: src.tag,
      title: { zh: `${src.label} 发布 ${titleRaw}`, en: `${src.label} released ${titleRaw}` },
      summary: { zh: summaryEn, en: summaryEn },
      url: link
    };
  }
  throw new Error(`HTTP ${res.status}`);
}

function extractXmlTag(block, tag) {
  const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return m ? m[1].trim() : '';
}

async function fetchRss(src) {
  const res = await fetchWithTimeout(src.url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const items = [];
  const matches = xml.match(/<(?:item|entry)\b[\s\S]*?<\/(?:item|entry)>/gi) || [];
  const kws = (src.keywords || []).map((k) => k.toLowerCase());

  for (const block of matches.slice(0, 25)) {
    const title = cleanText(extractXmlTag(block, 'title'), 120);
    let link = extractXmlTag(block, 'link');
    if (!link) {
      const hrefMatch = block.match(/<link[^>]+href=["']([^"']+)["']/i);
      link = hrefMatch ? hrefMatch[1] : '';
    }
    const rawDate = extractXmlTag(block, 'pubDate') || extractXmlTag(block, 'updated') || extractXmlTag(block, 'published');
    const summary = cleanText(extractXmlTag(block, 'description') || extractXmlTag(block, 'summary'), 160);
    const hay = `${title} ${summary}`.toLowerCase();
    if (kws.length && !kws.some((k) => hay.includes(k))) continue;
    if (!title || !/^https?:\/\//.test(link)) continue;
    const parsedDate = rawDate ? new Date(rawDate) : new Date();
    const date = Number.isNaN(parsedDate.getTime()) ? new Date().toISOString().slice(0, 10) : parsedDate.toISOString().slice(0, 10);
    items.push({
      id: `rss-${Buffer.from(link).toString('base64url').slice(0, 16)}`,
      date,
      source: src.label,
      tag: src.tag,
      title: { zh: title, en: title },
      summary: { zh: summary || title, en: summary || title },
      url: link
    });
    if (items.length >= 3) break;
  }
  return items;
}

async function main() {
  const radar = JSON.parse(fs.readFileSync(RADAR_PATH, 'utf8'));
  const incoming = [];
  let fetchedSources = 0;

  for (const src of radar.sources || []) {
    try {
      if (src.type === 'github-release') {
        incoming.push(await fetchGithubRelease(src));
        fetchedSources++;
      } else if (src.type === 'rss') {
        const rssItems = await fetchRss(src);
        incoming.push(...rssItems);
        fetchedSources++;
      }
    } catch (err) {
      console.warn(`[WARN] Skipped ${src.label} (${src.repo || src.url}): ${err.message}`);
    }
  }

  const byUrl = new Map();
  for (const item of [...incoming, ...(radar.feed || [])]) {
    if (!item || !item.url) continue;
    if (!byUrl.has(item.url)) byUrl.set(item.url, item);
  }
  const merged = Array.from(byUrl.values())
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, 30);

  const prevUrls = new Set((radar.feed || []).map((f) => f.url));
  const newlyAdded = incoming.filter((i) => !prevUrls.has(i.url));

  console.log(`Fetched ${fetchedSources}/${(radar.sources || []).length} sources; discovered ${newlyAdded.length} new radar entries.`);

  if (dryRun) {
    for (const item of newlyAdded.slice(0, 8)) {
      console.log(`  + [${item.date}] (${item.tag}) ${item.title.en} -> ${item.url}`);
    }
    console.log('Dry-run complete (no files modified).');
    return;
  }

  const changed = JSON.stringify(merged) !== JSON.stringify(radar.feed || []);

  if (changed) {
    radar.feed = merged;
    radar.updatedAt = new Date().toISOString().slice(0, 10);
    fs.writeFileSync(RADAR_PATH, JSON.stringify(radar, null, 2) + '\n', 'utf8');
    buildAll();
    console.log(`Updated data/radar.json and rebuilt all outputs (${newlyAdded.length} new, feed refreshed).`);
  } else {
    console.log('No new frontier updates found; repository stays clean.');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
