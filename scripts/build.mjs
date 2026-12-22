#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateAllDiagrams } from './generate-diagrams.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function readJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relPath), 'utf8'));
}

function normalizeLf(str) {
  return String(str).replace(/\r\n/g, '\n');
}

function writeOrCheck(absPath, content, checkOnly, diffs) {
  const next = normalizeLf(content);
  if (checkOnly) {
    if (!fs.existsSync(absPath)) {
      diffs.push(`MISSING: ${path.relative(ROOT, absPath)}`);
      return;
    }
    const cur = normalizeLf(fs.readFileSync(absPath, 'utf8'));
    if (cur !== next) {
      diffs.push(`STALE: ${path.relative(ROOT, absPath)}`);
    }
    return;
  }
  fs.mkdirSync(path.dirname(absPath), { recursive: true });
  fs.writeFileSync(absPath, next, 'utf8');
}

function pictureTag(relPrefix, name, alt) {
  return [
    '<picture>',
    `  <source media="(prefers-color-scheme: dark)" srcset="${relPrefix}${name}-dark.svg">`,
    `  <source media="(prefers-color-scheme: light)" srcset="${relPrefix}${name}-light.svg">`,
    `  <img alt="${alt}" src="${relPrefix}${name}-light.svg" width="100%">`,
    '</picture>'
  ].join('\n');
}

function validateData({ roadmap, videos, projects, radar }) {
  const stageIds = new Set(roadmap.stages.map((s) => s.id));
  if (roadmap.stages.length !== 9) {
    throw new Error(`Expected 9 stages in roadmap.json, found ${roadmap.stages.length}`);
  }
  for (const s of roadmap.stages) {
    for (const theme of ['light', 'dark']) {
      const p = path.join(ROOT, 'assets', 'diagrams', `${s.diagram}-${theme}.svg`);
      if (!fs.existsSync(p)) throw new Error(`Missing diagram: ${p}`);
    }
    if (!s.checklist || s.checklist.length === 0) throw new Error(`Stage ${s.id} has empty checklist`);
  }
  for (const v of videos.videos) {
    if (!stageIds.has(v.stageId)) throw new Error(`Video ${v.id} references unknown stage ${v.stageId}`);
    if (!/^https?:\/\//.test(v.url)) throw new Error(`Video ${v.id} has invalid URL: ${v.url}`);
  }
  for (const lv of projects.levels) {
    if (!stageIds.has(lv.stageRef)) throw new Error(`Project ${lv.id} references unknown stage ${lv.stageRef}`);
  }
  if (!Array.isArray(radar.quadrants) || !Array.isArray(radar.feed)) {
    throw new Error('radar.json missing quadrants or feed array');
  }
}

function renderReadme({ roadmap, videos, projects, radar }) {
  const simNames = {
    loop: '微模拟器 01 · 循环与报错自救',
    context: '微模拟器 02 · 上下文压缩',
    harness: '微模拟器 03 · Harness 权限门控',
    multiagent: '微模拟器 04 · 多智能体 4 拓扑'
  };

  const stageRows = roadmap.stages.map((s) => {
    const vids = videos.videos.filter((v) => v.stageId === s.id);
    const bili = vids.find((v) => v.platform === 'bilibili');
    const yt = vids.find((v) => v.platform === 'youtube');
    const vidLinks = [
      bili ? `[B站](${bili.url})` : null,
      yt ? `[YouTube](${yt.url})` : null
    ].filter(Boolean).join(' · ');
    const simLink = s.simulator
      ? `[▶ 动画](${roadmap.meta.siteUrl}#simulators)`
      : '—';
    return `| **${s.index}** | [${s.title.zh}](docs/stages/${s.id}.md) | ${s.analogy.zh} | ${vidLinks} | ${simLink} |`;
  }).join('\n');

  const personaRows = roadmap.personas.map((p) => {
    const list = p.stageIds.map((id) => `\`${id.replace('stage-', 'S')}\``).join(' → ');
    return `| **${p.label.zh}** | ${p.tagline.zh} | ${list} | ${p.duration.zh} |`;
  }).join('\n');

  const projectRows = projects.levels.map((lv) => {
    return `| **${lv.level}** | ${lv.title.zh} | ${lv.logicFlow.zh.join(' → ')} | ${lv.difficulty.zh} |`;
  }).join('\n');

  const topRadar = radar.feed.slice(0, 5).map((f) => {
    return `- **${f.date}** \`${f.tag}\` — [${f.title.zh}](${f.url})（${f.source}）`;
  }).join('\n');

  return `<div align="center">

# Hello Agentrib · 零基础图解版 AI Agent 学习路线

**少文字 · 重图解 · 玩动画 · 看视频 · 讲清实现逻辑 · 指挥 AI 交付上线**

[![交互式学习站](https://img.shields.io/badge/交互式学习站-agentrib.com%2Flearn-C4410E?style=for-the-badge)](${roadmap.meta.siteUrl})
[![B站官方频道](https://img.shields.io/badge/B站原创频道-Agentrib-BE185D?style=for-the-badge)](${videos.originalChannel.url})
[![路线图版本](https://img.shields.io/badge/Roadmap-v${roadmap.version}-0D7F5C?style=for-the-badge)](docs/radar/latest.md)
[![llms.txt](https://img.shields.io/badge/AI_Ready-llms.txt-0369A1?style=for-the-badge)](llms.txt)

<p>
  面向 <strong>零基础与 AI 协作开发时代</strong> 打造的视觉化 AI Agent 学习路线。<br/>
  由单数据源 <code>data/*.json</code> 驱动，一次构建同步生成本仓库文档与 <a href="${roadmap.meta.siteUrl}"><strong>agentrib.com/learn/</strong></a> 交互网站。
</p>

</div>

${pictureTag('assets/diagrams/', 'roadmap-overview', 'Hello Agentrib 全景学习路线图')}

---

## 30 秒找到你的入口

> 不想一口气读完？按当前目标直接切入：

| 你的定位 | 推荐学习方式 | 建议路径 | 预计投入 |
| :--- | :--- | :--- | :--- |
${personaRows}

- 🌐 **最佳沉浸体验（推荐）**：直接打开 **[agentrib.com/learn/](${roadmap.meta.siteUrl})**，内置 **4 个可交互动画微模拟器**、一键勾选进度追踪、中英双语与纯白/纯黑双主题。
- 🎬 **偏爱看视频学习**：直达 **[Agentrib 官方 B 站频道](${videos.originalChannel.url})** 或按下方表格一键跳转各阶段 B 站 / YouTube 精选教程。
- 🤖 **让你的 AI 当私教**：将本仓库的 [\`llms.txt\`](llms.txt) 或 [\`llms-full.txt\`](llms-full.txt) 喂给 Claude / ChatGPT / Cursor，即可随时随堂抽查。

---

## 9 阶段图解学习总览

点击任意阶段标题进入**独立图解页**（每页含高清双主题架构图 + Mermaid 逻辑图 + 10 行心智伪代码 + 避坑红黑榜 + 验收清单 + AI 私教抽查 Prompt）：

| 阶段 | 专题图解页 | 一句话生活类比 | 视频精讲 | 交互动画 |
| :---: | :--- | :--- | :---: | :---: |
${stageRows}

---

## 4 个交互式逻辑微模拟器（免写代码直观看懂）

在 **[agentrib.com/learn/#simulators](${roadmap.meta.siteUrl}#simulators)** 中可直接交互演练：

1. **${simNames.loop}** — 切换“实习生类比”与“JSON 协议”双视角，看清参数报错如何触发自动纠错闭环。
2. **${simNames.context}** — 亲手把 50k 网页塞进上下文看模型如何“变笨”，再一键 Compaction 压缩恢复专注。
3. **${simNames.harness}** — 热插拔 MCP 工具与 Skills 手册，亲身触发高危删除/推送时的 HITL 人工审批拦截门。
4. **${simNames.multiagent}** — 一键对比 Single / Router / Supervisor / Evaluator-Optimizer 与“反面教材自由群聊”的成本与可靠性。

---

## 6 级 AI 协作实战阶梯（讲清逻辑，指挥 AI 造出来）

> ${projects.philosophy.zh}

<details open>
<summary><strong>点击展开 / 折叠 Level 1 ~ Level 6 逻辑蓝图总表</strong></summary>

<br/>

| 级别 | 实战项目 | 核心逻辑流 | 预计耗时 |
| :---: | :--- | :--- | :---: |
${projectRows}

每个级别的**完整一键复制「指挥 AI 构建蓝图 Prompt」与可观察验收清单**均已内置在 [agentrib.com/learn/#projects](${roadmap.meta.siteUrl}#projects) 与 [\`data/projects.json\`](data/projects.json)。

</details>

---

## 最新前沿技术雷达（每周自动更新）

> 本仓库通过 [\`radar.yml\`](.github/workflows/radar.yml) 每周一自动抓取 Claude Code、Codex、OpenClaw、MCP Spec、LangGraph、browser-use 与官方博客动态，并**自动提 PR** 供审阅合并。查看完整四象限雷达：[docs/radar/latest.md](docs/radar/latest.md)（最近更新：\`${radar.updatedAt}\`）。

${topRadar}

---

## 单数据源维护与本地预览（零 \`npm\` 依赖，Node v24 原生运行）

\`\`\`bash
# 1. 修改 data/*.json 或 site-src/* 后，一键生成全部图解、README、分阶段文档、llms.txt 与静态站
node scripts/build.mjs

# 2. 本地启动预览服务器（默认 http://127.0.0.1:4173）
node scripts/serve.mjs

# 3. 手动预览本周前沿技术雷达抓取结果（不改文件）
node scripts/update-radar.mjs --dry-run

# 4. 将生成的学习站同步到 Agentrib 官网仓库（https://agentrib.com/learn/）
node scripts/sync-to-agentrib.mjs --target "D:/Github/Agentrib/learn"
\`\`\`

---

## 关于与参与贡献

- 由 [Agentrib 工作室](${roadmap.meta.homeUrl}) 维护，视觉规范与双主题交互站遵循 Agentrib 设计体系。
- 欢迎提交 Issue / PR 补充优质 B 站与 YouTube 视频教程、图解案例或前沿技术雷达信源。
`;
}

function renderStageDoc(stage, idx, roadmap, videos) {
  const prev = roadmap.stages[idx - 1];
  const next = roadmap.stages[idx + 1];
  const stageVideos = videos.videos.filter((v) => v.stageId === stage.id);

  const videoRows = stageVideos.map((v) => {
    const plat = v.isOriginalSlot ? 'Agentrib 原创 (B站)' : (v.platform === 'bilibili' ? 'Bilibili 中文' : 'YouTube');
    return `| **${plat}** | [${v.title.zh}](${v.url}) | ${v.creator} | ${v.duration} | ${v.keyTakeaway.zh} |`;
  }).join('\n');

  const antiRows = stage.antiPatterns.map((ap) => {
    return `| ❌ ${ap.bad.zh} | ✅ ${ap.good.zh} |`;
  }).join('\n');

  const checkLines = stage.checklist.map((c) => `- [ ] ${c.text.zh}`).join('\n');
  const docLines = stage.officialDocs.map((d) => `- [${d.title.zh}](${d.url})`).join('\n');

  const navLinks = [
    prev ? `[← 上一阶段：${prev.index} ${prev.title.zh}](${prev.id}.md)` : '[← 返回全景路线](../../README.md)',
    `[🌐 在交互网站打开本阶段](${roadmap.meta.siteUrl}#stage-inspector)`,
    next ? `[下一阶段：${next.index} ${next.title.zh} →](${next.id}.md)` : '[查看前沿技术雷达 →](../radar/latest.md)'
  ].join(' &nbsp;|&nbsp; ');

  return `# Stage ${stage.index}：${stage.title.zh}

> **${stage.subtitle.zh}** · 预计耗时：\`${stage.estimatedTime.zh}\` · [返回总目录](../../README.md) · [在线交互版](${roadmap.meta.siteUrl})

> 💡 **一句话生活类比**：${stage.analogy.zh}

---

## 1. 一图看懂核心架构

${pictureTag('../../assets/diagrams/', stage.diagram, `Stage ${stage.index} ${stage.title.zh}`)}

### 三条核心要点（TL;DR）

1. ${stage.tldr.zh[0]}
2. ${stage.tldr.zh[1]}
3. ${stage.tldr.zh[2]}

---

## 2. 逻辑流程图与心智模型（无需死记语法）

\`\`\`mermaid
${stage.mermaid}
\`\`\`

\`\`\`text
${stage.logicPseudo.zh}
\`\`\`

> 🧪 **5 分钟零代码体验**：${stage.noCodeTry.zh}

---

## 3. 精选视频精讲（B 站 + YouTube 双轨）

| 平台 | 视频 / 频道 | 创作者 | 时长 | 核心收获 |
| :--- | :--- | :--- | :---: | :--- |
${videoRows}

---

## 4. 避坑红黑榜（Anti-Patterns）

| ❌ 常见翻车做法 | ✅ 生产工程正解 |
| :--- | :--- |
${antiRows}

---

## 5. 验收自测 Checklist

${checkLines}

---

## 6. 一键召唤 AI 私教抽查

将下方 Prompt 复制发给 Claude / ChatGPT / Antigravity，让 AI 扮演导师抽查你是否真正吃透本阶段：

\`\`\`text
${stage.aiTutorPrompt.zh}
\`\`\`

### 延伸一手官方资料

${docLines}

---

${navLinks}
`;
}

function renderRadarDoc(radar, roadmap) {
  const ringOrder = ['adopt', 'trial', 'assess', 'hold'];
  const sections = ringOrder.map((ring) => {
    const meta = radar.ringMeta[ring];
    const items = radar.quadrants.filter((q) => q.ring === ring);
    const rows = items.map((q) => `| \`${q.tag}\` | **${q.name.zh}** (${q.name.en}) | ${q.summary.zh} |`).join('\n');
    return `### ${meta.label.zh}\n\n> ${meta.desc.zh}\n\n| 领域 | 技术 / 范式 | 核心判断 |\n| :---: | :--- | :--- |\n${rows}`;
  }).join('\n\n');

  const feedRows = radar.feed.map((f) => {
    return `| \`${f.date}\` | \`${f.tag}\` | **${f.source}** | [${f.title.zh}](${f.url})<br/>${f.summary.zh} |`;
  }).join('\n');

  return `# AI Agent 前沿技术雷达（Tech Radar）

> 路线图版本：\`v${radar.roadmapVersion}\` · 最近更新：\`${radar.updatedAt}\` · [返回总目录](../../README.md) · [在线可视化雷达](${roadmap.meta.siteUrl}#radar)

本文件由 [\`scripts/update-radar.mjs\`](../../scripts/update-radar.mjs) 与 GitHub Actions 每周自动追踪核心开源仓库 Releases 与官方技术博客生成，并以 Pull Request 方式提交审阅。

---

## 四象限技术判断

${sections}

---

## 最新追踪动态流

| 日期 | 标签 | 信源 | 动态摘要 |
| :---: | :---: | :--- | :--- |
${feedRows}
`;
}

function renderLlmsTxt({ roadmap, videos, projects, radar }) {
  const stageList = roadmap.stages.map((s) =>
    `- [Stage ${s.index}: ${s.title.zh}](${roadmap.meta.repo}/blob/main/docs/stages/${s.id}.md): ${s.analogy.zh}`
  ).join('\n');

  return `# Hello Agentrib (AI Agent Visual Learning Roadmap)

> Zero-background-friendly, diagram/animation/video-first AI Agent learning hub by Agentrib Studio.
> Interactive Website: ${roadmap.meta.siteUrl}
> GitHub Repository: ${roadmap.meta.repo}
> Official Bilibili Channel: ${videos.originalChannel.url}
> Roadmap Version: v${roadmap.version} (Updated ${roadmap.updatedAt})

## Core Philosophy
- Visual & animation first: every stage pairs an architectural SVG schematic, an everyday analogy, and <=3 crisp key takeaways.
- Logic over boilerplate: explain system mechanics, boundaries, and verification checks; direct AI coding agents via copy-paste blueprints instead of hand-coding boilerplate.
- Living roadmap: updated weekly via automated GitHub Actions Tech Radar PRs.

## Stages
${stageList}

## Additional Resources
- [Full Plain-Text Knowledge Pack](${roadmap.meta.repo}/blob/main/llms-full.txt): Complete bilingual stage takeaways, anti-patterns, project blueprints, and tech radar.
- [Living Tech Radar](${roadmap.meta.repo}/blob/main/docs/radar/latest.md): Adopt / Trial / Assess / Hold rings and latest releases (${radar.feed.length} items).
- [6-Level Project Ladder](${roadmap.meta.siteUrl}#projects): ${projects.levels.length} logic-first blueprints with AI build prompts.
`;
}

function renderLlmsFullTxt({ roadmap, videos, projects, radar }) {
  const stagesText = roadmap.stages.map((s) => {
    const anti = s.antiPatterns.map((a) => `  - AVOID: ${a.bad.zh} -> DO: ${a.good.zh}`).join('\n');
    const checks = s.checklist.map((c) => `  - [ ] ${c.text.zh}`).join('\n');
    return `## Stage ${s.index}: ${s.title.zh} (${s.title.en})
Analogy: ${s.analogy.zh}
Key Takeaways:
- ${s.tldr.zh.join('\n- ')}
Logic Mental Model:
${s.logicPseudo.zh}
Anti-Patterns:
${anti}
Acceptance Checklist:
${checks}
AI Tutor Prompt:
${s.aiTutorPrompt.zh}`;
  }).join('\n\n---\n\n');

  const projText = projects.levels.map((lv) => `### ${lv.level}: ${lv.title.zh}
Goal: ${lv.goal.zh}
Flow: ${lv.logicFlow.zh.join(' -> ')}
AI Build Blueprint Prompt:
${lv.aiBuildPrompt.zh}`).join('\n\n');

  const radarText = radar.quadrants.map((q) => `- [${q.ring.toUpperCase()}] ${q.name.zh} (${q.tag}): ${q.summary.zh}`).join('\n');

  return `# Hello Agentrib — Full Knowledge Pack (v${roadmap.version})
Site: ${roadmap.meta.siteUrl}
Repo: ${roadmap.meta.repo}
Bilibili: ${videos.originalChannel.url}

${stagesText}

---

# 6-Level Logic-First Project Ladder
${projText}

---

# Tech Radar (${radar.updatedAt})
${radarText}
`;
}

export function buildAll({ checkOnly = false } = {}) {
  if (!checkOnly) {
    generateAllDiagrams();
  }
  const bundle = {
    roadmap: readJson('data/roadmap.json'),
    videos: readJson('data/videos.json'),
    projects: readJson('data/projects.json'),
    radar: readJson('data/radar.json')
  };
  validateData(bundle);

  const diffs = [];

  // 1. README.md
  writeOrCheck(path.join(ROOT, 'README.md'), renderReadme(bundle), checkOnly, diffs);

  // 2. docs/stages/*.md
  bundle.roadmap.stages.forEach((stage, idx) => {
    writeOrCheck(
      path.join(ROOT, 'docs', 'stages', `${stage.id}.md`),
      renderStageDoc(stage, idx, bundle.roadmap, bundle.videos),
      checkOnly,
      diffs
    );
  });

  // 3. docs/radar/latest.md
  writeOrCheck(
    path.join(ROOT, 'docs', 'radar', 'latest.md'),
    renderRadarDoc(bundle.radar, bundle.roadmap),
    checkOnly,
    diffs
  );

  // 4. llms.txt & llms-full.txt
  const llmsTxt = renderLlmsTxt(bundle);
  writeOrCheck(path.join(ROOT, 'llms.txt'), llmsTxt, checkOnly, diffs);
  writeOrCheck(path.join(ROOT, 'llms-full.txt'), renderLlmsFullTxt(bundle), checkOnly, diffs);

  // 5. Static interactive site bundle -> site/
  const siteDir = path.join(ROOT, 'site');
  const srcDir = path.join(ROOT, 'site-src');
  for (const fname of ['index.html', 'learn.css', 'learn.js', 'favicon.svg']) {
    const content = fs.readFileSync(path.join(srcDir, fname), 'utf8');
    writeOrCheck(path.join(siteDir, fname), content, checkOnly, diffs);
  }
  const dataJs = `window.__HELLO_AGENTRIB_DATA__ = ${JSON.stringify(bundle, null, 2)};\n`;
  writeOrCheck(path.join(siteDir, 'learn-data.js'), dataJs, checkOnly, diffs);
  writeOrCheck(path.join(siteDir, 'llms.txt'), llmsTxt, checkOnly, diffs);

  const diagSrcDir = path.join(ROOT, 'assets', 'diagrams');
  for (const file of fs.readdirSync(diagSrcDir).sort()) {
    if (!file.endsWith('.svg')) continue;
    const svg = fs.readFileSync(path.join(diagSrcDir, file), 'utf8');
    writeOrCheck(path.join(siteDir, 'diagrams', file), svg, checkOnly, diffs);
  }

  if (checkOnly && diffs.length > 0) {
    console.error('SSOT check failed. Run `node scripts/build.mjs` to synchronize:');
    for (const d of diffs) console.error('  -', d);
    process.exit(1);
  }

  return { stages: bundle.roadmap.stages.length, videos: bundle.videos.videos.length, diffs };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const checkOnly = process.argv.includes('--check');
  const res = buildAll({ checkOnly });
  if (checkOnly) {
    console.log(`SSOT check passed (${res.stages} stages, ${res.videos} videos all in sync).`);
  } else {
    console.log(`Built README.md, docs/, llms.txt, and site/ (${res.stages} stages, ${res.videos} videos).`);
  }
}
