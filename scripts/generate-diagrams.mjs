#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'assets', 'diagrams');

const PALETTES = {
  light: {
    bg: '#FFFFFF',
    surface: '#F7F7F7',
    panel: '#FFFFFF',
    subtle: '#F2F2F2',
    grid: 'rgba(0,0,0,0.045)',
    line: 'rgba(0,0,0,0.14)',
    lineStrong: 'rgba(0,0,0,0.28)',
    ink0: '#000000',
    ink1: '#4A4A4A',
    ink2: '#6B6B6B',
    brand: '#C23E0B',
    brandCore: '#DF4F16',
    brandSoft: 'rgba(196,65,14,0.09)',
    brandStroke: 'rgba(196,65,14,0.45)',
    c1: '#0D7F5C',
    c1Soft: 'rgba(13,127,92,0.10)',
    c2: '#BE185D',
    c2Soft: 'rgba(190,24,93,0.10)',
    c3: '#0369A1',
    c3Soft: 'rgba(3,105,161,0.10)',
    c4: '#6D28D9',
    c4Soft: 'rgba(109,40,217,0.10)',
    danger: '#B91C1C',
    dangerSoft: 'rgba(185,28,28,0.10)'
  },
  dark: {
    bg: '#000000',
    surface: '#0A0A0A',
    panel: '#121212',
    subtle: '#1A1A1A',
    grid: 'rgba(255,255,255,0.045)',
    line: 'rgba(255,255,255,0.14)',
    lineStrong: 'rgba(255,255,255,0.28)',
    ink0: '#FFFFFF',
    ink1: '#A3A3A3',
    ink2: '#8A8A8A',
    brand: '#FF6B2B',
    brandCore: '#FF6B2B',
    brandSoft: 'rgba(255,107,43,0.14)',
    brandStroke: 'rgba(255,107,43,0.48)',
    c1: '#2FD6A3',
    c1Soft: 'rgba(47,214,163,0.14)',
    c2: '#FF5D8F',
    c2Soft: 'rgba(255,93,143,0.14)',
    c3: '#38BDF8',
    c3Soft: 'rgba(56,189,248,0.14)',
    c4: '#A78BFA',
    c4Soft: 'rgba(167,139,250,0.14)',
    danger: '#F87171',
    dangerSoft: 'rgba(248,113,113,0.14)'
  }
};

const FONT_SANS = '"\'Inter\',\'PingFang SC\',\'Microsoft YaHei\',\'Noto Sans SC\',sans-serif"';
const FONT_MONO = '"\'JetBrains Mono\',\'Cascadia Mono\',Consolas,monospace"';

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapSvg({ width, height, title, kicker, subtitle, p, body }) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${esc(title)}">
  <defs>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="${p.grid}" stroke-width="1"/>
    </pattern>
    <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="${p.ink2}"/>
    </marker>
    <marker id="arr-brand" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="${p.brand}"/>
    </marker>
    <marker id="arr-c1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="${p.c1}"/>
    </marker>
    <marker id="arr-danger" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="${p.danger}"/>
    </marker>
  </defs>
  <rect width="${width}" height="${height}" rx="12" fill="${p.bg}"/>
  <rect width="${width}" height="${height}" rx="12" fill="url(#grid)"/>
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="12" fill="none" stroke="${p.line}"/>
  <g transform="translate(28, 22)">
    <g transform="scale(0.36)">
      <path d="M24.5 9H34L18 55H8.5L24.5 9Z" fill="${p.ink0}"/>
      <path d="M35.7 17H42.3L45.6 26.5H32.4L35.7 17Z" fill="${p.ink0}"/>
      <path d="M30.8 31.25H47.2L50.5 40.75H27.5L30.8 31.25Z" fill="${p.brandCore}"/>
      <path d="M25.8 45.5H52.2L55.5 55H22.5L25.8 45.5Z" fill="${p.ink0}"/>
    </g>
    <text x="32" y="16" font-family=${FONT_MONO} font-size="11" font-weight="600" letter-spacing="1.2" fill="${p.brand}">${esc(kicker)}</text>
    <text x="${width - 56}" y="16" text-anchor="end" font-family=${FONT_SANS} font-size="12" fill="${p.ink2}">${esc(subtitle)}</text>
  </g>
  <line x1="28" y1="54" x2="${width - 28}" y2="54" stroke="${p.line}"/>
  ${body}
</svg>`;
}

function box({ x, y, w, h, p, fill, stroke, rx = 10, accent = null, code = '', title = '', lines = [], badge = '' }) {
  const f = fill || p.panel;
  const s = stroke || p.lineStrong;
  let out = `<g>`;
  out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${s}" stroke-width="1.2"/>`;
  if (accent) {
    out += `<rect x="${x}" y="${y + 10}" width="3.5" height="${h - 20}" rx="2" fill="${accent}"/>`;
  }
  let ty = y + 22;
  if (code) {
    out += `<text x="${x + 14}" y="${ty}" font-family=${FONT_MONO} font-size="10.5" font-weight="600" fill="${accent || p.brand}">${esc(code)}</text>`;
    if (badge) {
      out += `<text x="${x + w - 12}" y="${ty}" text-anchor="end" font-family=${FONT_MONO} font-size="10" fill="${p.ink2}">${esc(badge)}</text>`;
    }
    ty += 20;
  }
  if (title) {
    out += `<text x="${x + 14}" y="${ty}" font-family=${FONT_SANS} font-size="13.5" font-weight="700" fill="${p.ink0}">${esc(title)}</text>`;
    ty += 18;
  }
  for (const line of lines) {
    out += `<text x="${x + 14}" y="${ty}" font-family=${FONT_SANS} font-size="11.5" fill="${p.ink1}">${esc(line)}</text>`;
    ty += 16;
  }
  out += `</g>`;
  return out;
}

function pill({ x, y, w, h = 28, p, fill, stroke, color, text }) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill || p.subtle}" stroke="${stroke || p.line}"/>
    <text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-family=${FONT_SANS} font-size="11.5" font-weight="600" fill="${color || p.ink0}">${esc(text)}</text>
  </g>`;
}

const DIAGRAMS = {
  'roadmap-overview': (p) => {
    const phases = [
      {
        x: 28, color: p.brand, soft: p.brandSoft, code: 'PHASE 01 · 零基础筑基',
        items: [
          ['00', '认识 Agent 边界', '决策频谱 · 何时不该用'],
          ['01', '循环与工具调用', 'Loop · Schema · 报错自救'],
          ['02', '上下文工程与记忆', '防腐烂 · 压缩 · Cache']
        ]
      },
      {
        x: 334, color: p.c3, soft: p.c3Soft, code: 'PHASE 02 · 现代架构与协议',
        items: [
          ['03', '现代 Agent Harness', 'Claude Code · OpenClaw'],
          ['04', '多智能体协作', '路由 · 主管 · 评审闭环'],
          ['05', 'MCP · Skills · A2A', 'USB-C 接口 · SOP 技能包']
        ]
      },
      {
        x: 640, color: p.c1, soft: p.c1Soft, code: 'PHASE 03 · 操控、评测与上线',
        items: [
          ['06', '浏览器与电脑操控', 'DOM 优先 · 安全围栏'],
          ['07', '评测、追踪与安全', 'Trace · Eval · 防注入'],
          ['08', '指挥 AI 交付上线', '一页蓝图 · 4 道上线保险']
        ]
      }
    ];
    let body = '';
    for (let i = 0; i < phases.length; i++) {
      const ph = phases[i];
      body += `<rect x="${ph.x}" y="72" width="292" height="278" rx="12" fill="${p.surface}" stroke="${p.line}"/>`;
      body += `<rect x="${ph.x + 12}" y="84" width="268" height="28" rx="6" fill="${ph.soft}"/>`;
      body += `<text x="${ph.x + 24}" y="102" font-family=${FONT_MONO} font-size="11" font-weight="600" fill="${ph.color}">${esc(ph.code)}</text>`;
      ph.items.forEach(([idx, t, sub], j) => {
        const y = 124 + j * 72;
        body += box({
          x: ph.x + 12, y, w: 268, h: 62, p, rx: 8, accent: ph.color,
          code: `STAGE ${idx}`, title: t, lines: [sub]
        });
        if (j < 2) {
          body += `<line x1="${ph.x + 146}" y1="${y + 62}" x2="${ph.x + 146}" y2="${y + 71}" stroke="${p.ink2}" stroke-width="1.3" marker-end="url(#arr)"/>`;
        }
      });
      if (i < 2) {
        body += `<line x1="${ph.x + 292}" y1="210" x2="${ph.x + 305}" y2="210" stroke="${p.brand}" stroke-width="2" marker-end="url(#arr-brand)"/>`;
      }
    }
    body += `<rect x="28" y="366" width="904" height="36" rx="8" fill="${p.subtle}" stroke="${p.line}"/>`;
    body += `<text x="480" y="388" text-anchor="middle" font-family=${FONT_SANS} font-size="12" font-weight="600" fill="${p.ink0}">图解优先  ·  4 个交互微模拟器  ·  B站 &amp; YouTube 双轨视频  ·  6 级 AI 协作实战  ·  每周自动技术雷达</text>`;
    return wrapSvg({
      width: 960, height: 420, p,
      title: 'Hello Agentrib 全景学习路线图',
      kicker: 'HELLO AGENTRIB · VISUAL ROADMAP v2026.Q4',
      subtitle: 'agentrib.com/learn/ · 零基础图解版 AI Agent 学习流',
      body
    });
  },

  '00-spectrum': (p) => {
    const cols = [
      { x: 28, color: p.ink2, code: 'LEVEL 0 · CHATBOT', title: '普通对话助手', badge: '无外部动作', lines: ['只问只答，没有手脚', '类比：只动嘴的咨询顾问', '适合：写作、翻译、头脑风暴'] },
      { x: 248, color: p.c1, code: 'LEVEL 1 · WORKFLOW', title: '固定工作流', badge: '确定性最高', lines: ['步骤提前画死 A → B → C', '类比：标准工厂流水线', '适合：审批、定时汇总、日报'] },
      { x: 468, color: p.brand, code: 'LEVEL 2 · AGENT', title: '单 Agent 循环', badge: '核心学习重点', lines: ['能查工具、看反馈、改计划', '类比：会查资料办事的实习生', '适合：调研、编码、排查故障'] },
      { x: 688, color: p.c4, code: 'LEVEL 3 · MULTI-AGENT', title: '多智能体协作', badge: '按需拆分', lines: ['隔离噪音、并行分工、独立验收', '类比：分诊台 + 专科团队', '适合：大型复杂并行工程'] }
    ];
    let body = '';
    cols.forEach((c, i) => {
      body += box({ x: c.x, y: 78, w: 204, h: 156, p, accent: c.color, code: c.code, title: c.title, badge: c.badge, lines: c.lines });
      if (i < cols.length - 1) {
        body += `<line x1="${c.x + 204}" y1="156" x2="${c.x + 219}" y2="156" stroke="${p.ink2}" stroke-width="1.5" marker-end="url(#arr)"/>`;
      }
    });
    // Autonomy bar
    body += `<text x="28" y="264" font-family=${FONT_MONO} font-size="11" fill="${p.ink2}">自主度与不确定性 / AUTONOMY &amp; COST</text>`;
    body += `<rect x="28" y="274" width="864" height="10" rx="5" fill="${p.subtle}"/>`;
    body += `<rect x="28" y="274" width="220" height="10" rx="5" fill="${p.c1}"/>`;
    body += `<rect x="252" y="274" width="380" height="10" rx="5" fill="${p.brand}"/>`;
    body += `<rect x="636" y="274" width="256" height="10" rx="5" fill="${p.c4}"/>`;
    // Decision rule
    body += `<rect x="28" y="302" width="864" height="54" rx="10" fill="${p.brandSoft}" stroke="${p.brandStroke}"/>`;
    body += `<text x="48" y="325" font-family=${FONT_MONO} font-size="11" font-weight="600" fill="${p.brand}">DECISION GATE · 黄金选型法则</text>`;
    body += `<text x="48" y="345" font-family=${FONT_SANS} font-size="12.5" font-weight="600" fill="${p.ink0}">步骤能提前写死 → 用脚本或 Workflow（最快最稳）；必须看外部工具反馈才能决定下一步 → 再上 Agent！</text>`;
    return wrapSvg({
      width: 920, height: 380, p,
      title: 'Stage 00: Chatbot vs Workflow vs Agent 决策频谱图',
      kicker: 'STAGE 00 · AUTONOMY SPECTRUM',
      subtitle: '先选对形态，再谈搭建',
      body
    });
  },

  '01-agent-loop': (p) => {
    let body = '';
    body += box({ x: 28, y: 92, w: 168, h: 108, p, accent: p.ink0, code: '00 · INPUT', title: '用户目标', lines: ['自然语言需求', '+ 可用工具说明书', '(Tool Schema)'] });
    body += `<line x1="196" y1="146" x2="232" y2="146" stroke="${p.brand}" stroke-width="2" marker-end="url(#arr-brand)"/>`;
    body += box({ x: 234, y: 80, w: 210, h: 132, p, fill: p.brandSoft, stroke: p.brandStroke, accent: p.brand, code: '01 · THINK (LLM)', title: '大模型决策大脑', lines: ['观察当前上下文', '判断：直接回答', '还是输出 JSON 调用工具？'] });
    body += `<line x1="444" y1="146" x2="480" y2="146" stroke="${p.brand}" stroke-width="2" marker-end="url(#arr-brand)"/>`;
    body += box({ x: 482, y: 80, w: 184, h: 132, p, accent: p.c3, code: '02 · SCHEMA GATE', title: '参数严格校验', lines: ['检查工具名与类型', '防胡乱传参', '控制步数上限 ≤ N'] });
    body += `<line x1="666" y1="120" x2="704" y2="120" stroke="${p.c1}" stroke-width="2" marker-end="url(#arr-c1)"/>`;
    body += box({ x: 706, y: 74, w: 186, h: 96, p, fill: p.c1Soft, stroke: p.c1, accent: p.c1, code: '03 · ACT (PASS)', title: '执行外部工具', lines: ['查接口 / 算账 / 读文件', '截取精简结果回填'] });
    // Error branch
    body += `<path d="M 574 212 L 574 270 L 444 270" fill="none" stroke="${p.danger}" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#arr-danger)"/>`;
    body += box({ x: 234, y: 228, w: 208, h: 84, p, fill: p.dangerSoft, stroke: p.danger, accent: p.danger, code: 'ERROR RECOVERY', title: '报错自救闭环', lines: ['把明确报错喂回大脑', '下一轮自动修正参数重试'] });
    body += `<line x1="338" y1="228" x2="338" y2="214" stroke="${p.danger}" stroke-width="1.8" marker-end="url(#arr-danger)"/>`;
    // Observation return path
    body += `<path d="M 799 170 L 799 334 L 112 334 L 112 204" fill="none" stroke="${p.c1}" stroke-width="1.8" marker-end="url(#arr-c1)"/>`;
    body += pill({ x: 356, y: 320, w: 268, h: 28, p, fill: p.panel, stroke: p.c1, color: p.c1, text: '04 · OBSERVE 观测结果回填上下文 → 下一轮' });
    body += pill({ x: 706, y: 214, w: 186, h: 34, p, fill: p.subtle, stroke: p.lineStrong, color: p.ink0, text: '无需工具 → 输出最终答案 ✓' });
    return wrapSvg({
      width: 920, height: 380, p,
      title: 'Stage 01: Agent 执行循环与工具调用闭环',
      kicker: 'STAGE 01 · AGENT LOOP & TOOL USE',
      subtitle: '大模型只填“点单表”，外层程序负责校验与执行',
      body
    });
  },

  '02-context-memory': (p) => {
    let body = '';
    // Bad track
    body += `<rect x="28" y="72" width="864" height="122" rx="12" fill="${p.dangerSoft}" stroke="${p.danger}" stroke-dasharray="5 4"/>`;
    body += `<text x="48" y="96" font-family=${FONT_MONO} font-size="11.5" font-weight="600" fill="${p.danger}">❌ 反模式：上下文腐烂（CONTEXT ROT）—— 桌面堆满废纸导致模型变笨</text>`;
    body += `<rect x="48" y="112" width="824" height="44" rx="8" fill="${p.panel}" stroke="${p.danger}"/>`;
    body += `<rect x="52" y="116" width="110" height="36" rx="5" fill="${p.subtle}"/>`;
    body += `<text x="107" y="138" text-anchor="middle" font-family=${FONT_SANS} font-size="11" fill="${p.ink1}">原始目标(被挤偏)</text>`;
    body += `<rect x="166" y="116" width="330" height="36" rx="5" fill="${p.dangerSoft}" stroke="${p.danger}"/>`;
    body += `<text x="331" y="138" text-anchor="middle" font-family=${FONT_SANS} font-size="11.5" font-weight="600" fill="${p.danger}">50,000 字整页原始 HTML / 广告脚本</text>`;
    body += `<rect x="500" y="116" width="240" height="36" rx="5" fill="${p.dangerSoft}" stroke="${p.danger}"/>`;
    body += `<text x="620" y="138" text-anchor="middle" font-family=${FONT_SANS} font-size="11.5" font-weight="600" fill="${p.danger}">18 轮旧报错堆栈噪音</text>`;
    body += `<rect x="744" y="116" width="124" height="36" rx="5" fill="${p.danger}"/>`;
    body += `<text x="806" y="138" text-anchor="middle" font-family=${FONT_MONO} font-size="11" font-weight="700" fill="#FFFFFF">96% FULL!</text>`;
    body += `<text x="48" y="178" font-family=${FONT_SANS} font-size="11.5" fill="${p.ink1}">后果：费用飙升 · 延迟翻倍 · 注意力被噪音稀释 · 忘记最初规则</text>`;

    // Good track
    body += `<rect x="28" y="212" width="864" height="148" rx="12" fill="${p.surface}" stroke="${p.c1}"/>`;
    body += `<text x="48" y="236" font-family=${FONT_MONO} font-size="11.5" font-weight="600" fill="${p.c1}">✅ 正解：上下文工程（CONTEXT ENGINEERING）—— 只留高信噪比工作台</text>`;
    body += box({ x: 48, y: 250, w: 230, h: 90, p, fill: p.c1Soft, stroke: p.c1, accent: p.c1, code: '01 · 固定前缀', title: 'Prompt Cache 命中', lines: ['静态指令 + 工具定义放最前', '重复调用直降 70%+ 成本'] });
    body += box({ x: 296, y: 250, w: 274, h: 90, p, fill: p.brandSoft, stroke: p.brandStroke, accent: p.brand, code: '02 · COMPACTION', title: '周期性摘要压缩', lines: ['旧试错日志 → 5 条已验证结论', '上下文始终保持在 35% 健康水位'] });
    body += box({ x: 588, y: 250, w: 284, h: 90, p, fill: p.c3Soft, stroke: p.c3, accent: p.c3, code: '03 · 外部档案柜', title: '渐进加载 + 长期记忆', lines: ['先看目录索引，按需拉取片段', '跨会话偏好存外部 RAG/Memory'] });
    return wrapSvg({
      width: 920, height: 380, p,
      title: 'Stage 02: 上下文腐烂 vs 上下文工程对比图',
      kicker: 'STAGE 02 · CONTEXT ENGINEERING & MEMORY',
      subtitle: '管理工作台面积，远比写万字 Prompt 重要',
      body
    });
  },

  '03-agent-harness': (p) => {
    let body = '';
    // Outer Harness container
    body += `<rect x="28" y="70" width="864" height="292" rx="14" fill="${p.surface}" stroke="${p.brandStroke}" stroke-width="1.6"/>`;
    body += `<text x="48" y="94" font-family=${FONT_MONO} font-size="11.5" font-weight="600" fill="${p.brand}">AGENT HARNESS · 确定性工程外壳（CLAUDE CODE / CODEX / OPENCLAW 核心秘密）</text>`;

    // Center core LLM
    body += `<rect x="348" y="156" width="224" height="120" rx="14" fill="${p.brandSoft}" stroke="${p.brand}" stroke-width="2"/>`;
    body += `<text x="460" y="186" text-anchor="middle" font-family=${FONT_MONO} font-size="11" font-weight="700" fill="${p.brand}">CORE ENGINE</text>`;
    body += `<text x="460" y="212" text-anchor="middle" font-family=${FONT_SANS} font-size="16" font-weight="700" fill="${p.ink0}">大模型引擎 (LLM)</text>`;
    body += `<text x="460" y="236" text-anchor="middle" font-family=${FONT_SANS} font-size="11.5" fill="${p.ink1}">负责推理与规划</text>`;
    body += `<text x="460" y="256" text-anchor="middle" font-family=${FONT_SANS} font-size="11" fill="${p.ink2}">裸引擎无法直接安全上路</text>`;

    // Left 3 armor plates
    body += box({ x: 48, y: 112, w: 256, h: 72, p, accent: p.c3, code: '01 · INSTRUCTIONS', title: '项目规范与 Skills 加载', lines: ['AGENTS.md · CLAUDE.md · 按需技能'] });
    body += box({ x: 48, y: 194, w: 256, h: 72, p, accent: p.c1, code: '02 · CONTEXT & CACHE', title: '上下文缓存与自动压缩', lines: ['管理长对话 · 防 Context Rot'] });
    body += box({ x: 48, y: 276, w: 256, h: 72, p, accent: p.c4, code: '03 · STATE & REPLAY', title: '状态持久化与黑匣子回放', lines: ['断点续跑 · 全链路 Trace 日志'] });

    // Right 3 armor plates
    body += box({ x: 616, y: 112, w: 256, h: 72, p, accent: p.brand, code: '04 · PERMISSION GATE', title: '分级权限与 HITL 人工审批', lines: ['只读放行 · 删除/推送强制确认'] });
    body += box({ x: 616, y: 194, w: 256, h: 72, p, accent: p.danger, code: '05 · SANDBOX ISOLATION', title: '隔离沙箱执行环境', lines: ['限制文件/终端/网络爆炸半径'] });
    body += box({ x: 616, y: 276, w: 256, h: 72, p, accent: p.c2, code: '06 · VERIFY LOOP', title: '自动测试与验证反馈', lines: ['跑单测/Lint → 报错自动回传修复'] });

    // Connector spokes
    [148, 230, 312].forEach((y) => {
      body += `<line x1="304" y1="${y}" x2="346" y2="216" stroke="${p.lineStrong}" stroke-width="1.3"/>`;
      body += `<line x1="616" y1="${y}" x2="574" y2="216" stroke="${p.lineStrong}" stroke-width="1.3"/>`;
    });

    return wrapSvg({
      width: 920, height: 380, p,
      title: 'Stage 03: Agent Harness 工程外壳六大模块架构图',
      kicker: 'STAGE 03 · AGENT HARNESS ANATOMY',
      subtitle: '好外壳让同样的模型表现提升一个量级',
      body
    });
  },

  '04-multi-agent': (p) => {
    let body = '';
    const cards = [
      { x: 28, y: 74, color: p.c3, code: '01 · ROUTER 路由分诊', title: '入口识别 → 派给最合适的专家', lines: ['输入 → 轻量分类器 → 客服 / 退款 / 技术专家', '优势：省成本、响应快、指令不打架'] },
      { x: 472, y: 74, color: p.brand, code: '02 · SUPERVISOR 主管派单', title: '主管拆任务 → 多子 Agent 并行调研', lines: ['子 Agent 独立上下文吃掉噪音，只交精炼摘要', '优势：上下文隔离 + 并行提速'] },
      { x: 28, y: 198, color: p.c1, code: '03 · PIPELINE 流水线', title: '阶段接力：调研 → 起草 → 排版', lines: ['每一站输出固定 Schema 交给下一站', '优势：边界清晰、每段可单独评测'] },
      { x: 472, y: 198, color: p.c4, code: '04 · EVALUATOR-OPTIMIZER', title: '生成者 + 独立评审挑刺闭环', lines: ['执行员产出 → 挑刺员按清单打分 → 不合格打回', '优势：显著抬高复杂内容与代码合格率'] }
    ];
    cards.forEach((c) => {
      body += box({ x: c.x, y: c.y, w: 420, h: 110, p, accent: c.color, code: c.code, title: c.title, lines: c.lines });
    });
    body += `<rect x="28" y="324" width="864" height="38" rx="8" fill="${p.dangerSoft}" stroke="${p.danger}"/>`;
    body += `<text x="460" y="347" text-anchor="middle" font-family=${FONT_SANS} font-size="12" font-weight="600" fill="${p.ink0}">避坑原则：能单 Agent 做完绝不拆分 · 禁止无秩序角色群聊 · 子 Agent 只回报结构化结论</text>`;
    return wrapSvg({
      width: 920, height: 380, p,
      title: 'Stage 04: 生产级 Multi-Agent 四种标准编排拓扑',
      kicker: 'STAGE 04 · MULTI-AGENT COORDINATION',
      subtitle: '多智能体是协调与隔离问题，不是角色扮演游戏',
      body
    });
  },

  '05-protocols-skills': (p) => {
    let body = '';
    // Top Skills Layer
    body += box({ x: 270, y: 70, w: 380, h: 74, p, fill: p.c4Soft, stroke: p.c4, accent: p.c4, code: 'SKILLS · 岗位 SOP 手册 (SKILL.md)', title: '教 Agent “怎么把活干漂亮”', lines: ['平时只露 1 句话标题，命中任务才按需加载全文'] });
    body += `<line x1="460" y1="144" x2="460" y2="176" stroke="${p.c4}" stroke-width="2" marker-end="url(#arr)"/>`;

    // Center Host
    body += box({ x: 290, y: 180, w: 340, h: 78, p, fill: p.brandSoft, stroke: p.brand, accent: p.brand, code: 'AGENT HOST / HARNESS', title: '智能体宿主中枢', lines: ['Claude Code · Cursor · OpenClaw · 自研系统'] });

    // Left MCP USB-C Layer
    body += `<line x1="290" y1="219" x2="242" y2="219" stroke="${p.c3}" stroke-width="2" marker-end="url(#arr)" marker-start="url(#arr)"/>`;
    body += box({ x: 28, y: 156, w: 210, h: 196, p, fill: p.c3Soft, stroke: p.c3, accent: p.c3, code: 'MCP · USB-C 标准接口', title: '连接一切外部工具与数据', lines: ['• 本地文件系统', '• SQL / 业务数据库', '• GitHub / 飞书 / Slack', '• MCP Apps 交互组件', '写一次 Server，到处即插即用'] });

    // Right A2A Layer
    body += `<line x1="630" y1="219" x2="678" y2="219" stroke="${p.c1}" stroke-width="2" marker-end="url(#arr)" marker-start="url(#arr)"/>`;
    body += box({ x: 682, y: 156, w: 210, h: 196, p, fill: p.c1Soft, stroke: p.c1, accent: p.c1, code: 'A2A · 跨智能体协作', title: 'Agent 间的标准外交协议', lines: ['• Agent Card 能力名片', '• 跨团队 / 跨框架互发现', '• 异步任务委派与回传', '• 不暴露内部私有提示词', '让不同系统的 Agent 互联'] });

    // Bottom distinction bar
    body += pill({ x: 270, y: 290, w: 380, h: 48, p, fill: p.subtle, stroke: p.lineStrong, color: p.ink0, text: '一句话区分：MCP 给手脚 · Skills 教经验 · A2A 找外援' });

    return wrapSvg({
      width: 920, height: 380, p,
      title: 'Stage 05: MCP、Skills 与 A2A 协议协同全景图',
      kicker: 'STAGE 05 · MCP, SKILLS & A2A STANDARDS',
      subtitle: '工具归协议，方法论归技能包，跨系统归 A2A',
      body
    });
  },

  '06-computer-use': (p) => {
    let body = '';
    // Left priority ladder
    body += box({ x: 28, y: 78, w: 236, h: 274, p, fill: p.surface, stroke: p.lineStrong, accent: p.c2, code: 'PRIORITY LADDER', title: '交互方式优先级', lines: ['① 优先：公开 API / MCP', '   速度最快 · 零 UI 抖动', '', '② 其次：DOM 无障碍树', '   读网页结构编号 · 省 Token', '', '③ 兜底：截屏视觉坐标', '   适用封闭软件 / Canvas', '   慢且贵，严控步数'] });

    // Right loop
    body += box({ x: 296, y: 78, w: 276, h: 98, p, accent: p.c3, code: '01 · PERCEIVE 感知', title: '观察当前网页/桌面', lines: ['提取精简 DOM 交互元素编号', '或标注坐标后的低噪截图'] });
    body += `<line x1="572" y1="127" x2="612" y2="127" stroke="${p.ink2}" stroke-width="1.8" marker-end="url(#arr)"/>`;
    body += box({ x: 616, y: 78, w: 276, h: 98, p, fill: p.brandSoft, stroke: p.brandStroke, accent: p.brand, code: '02 · PLAN 动作决策', title: '输出具体界面动作', lines: ['click(#14) / type("关键词")', 'scroll / wait_for_stable'] });
    body += `<line x1="754" y1="176" x2="754" y2="218" stroke="${p.brand}" stroke-width="1.8" marker-end="url(#arr-brand)"/>`;

    body += box({ x: 616, y: 222, w: 276, h: 130, p, fill: p.dangerSoft, stroke: p.danger, accent: p.danger, code: '03 · SAFETY FENCE 围栏', title: '高危动作强制拦截', lines: ['• 域名白名单校验', '• 遇登录 / 支付 / 删除 / 验证码', '  → 立即暂停交还人工操作！'] });
    body += `<line x1="616" y1="286" x2="576" y2="286" stroke="${p.c1}" stroke-width="1.8" marker-end="url(#arr-c1)"/>`;
    body += box({ x: 296, y: 222, w: 276, h: 130, p, fill: p.c1Soft, stroke: p.c1, accent: p.c1, code: '04 · ACT & VERIFY', title: '执行动作并验证结果', lines: ['在独立浏览器配置中点击', '等待页面加载稳定', '确认结果再进入下一轮'] });
    body += `<line x1="434" y1="222" x2="434" y2="180" stroke="${p.c1}" stroke-width="1.8" marker-end="url(#arr-c1)"/>`;

    return wrapSvg({
      width: 920, height: 380, p,
      title: 'Stage 06: Browser 与 Computer Use 感知-安全围栏回路',
      kicker: 'STAGE 06 · BROWSER & COMPUTER USE',
      subtitle: '能调接口不点屏幕，必须点屏幕必加围栏',
      body
    });
  },

  '07-eval-safety': (p) => {
    let body = '';
    body += box({
      x: 28, y: 78, w: 276, h: 214, p, fill: p.c3Soft, stroke: p.c3, accent: p.c3,
      code: 'PILLAR 01 · TRACE 黑匣子', title: '全链路可观测追踪',
      lines: ['记录每一步的完整现场：', '• 喂给模型的上下文快照', '• 工具入参、出参与报错', '• 步数、耗时与 Token 账单', '', '价值：翻车 10 秒定位病根']
    });
    body += box({
      x: 322, y: 78, w: 276, h: 214, p, fill: p.c1Soft, stroke: p.c1, accent: p.c1,
      code: 'PILLAR 02 · EVAL 回归考卷', title: '20–50 道真实业务测试集',
      lines: ['每次改模型/提示词必跑考卷：', '• 硬断言：Schema、工具、预算', '• 软打分：LLM-as-a-Judge', '• 线上每出 1 个 Bug 立刻入题库', '', '价值：告别凭感觉调参']
    });
    body += box({
      x: 616, y: 78, w: 276, h: 214, p, fill: p.dangerSoft, stroke: p.danger, accent: p.danger,
      code: 'PILLAR 03 · SAFETY 防火墙', title: '防提示注入与最小权限',
      lines: ['外部网页/PDF/邮件皆不可信：', '• 隔离“数据内容”与“系统指令”', '• 敏感外发/删除强制人工确认', '• 密钥绝不放进模型上下文', '', '价值：防止 AI 被暗指令拐跑']
    });

    body += `<rect x="28" y="310" width="864" height="46" rx="10" fill="${p.subtle}" stroke="${p.lineStrong}"/>`;
    body += `<text x="460" y="338" text-anchor="middle" font-family=${FONT_SANS} font-size="12.5" font-weight="700" fill="${p.ink0}">上线铁律：Trace 查问题 → 沉淀为 Eval 题 → 过安全防线 → 绿灯才发布</text>`;
    return wrapSvg({
      width: 920, height: 380, p,
      title: 'Stage 07: Trace、Eval 与 Safety 三大可靠性支柱',
      kicker: 'STAGE 07 · EVALUATION, TRACING & SAFETY',
      subtitle: '没有黑匣子和考卷的 Agent 只是抽奖机',
      body
    });
  },

  '08-production-ship': (p) => {
    let body = '';
    const steps = [
      { x: 28, color: p.brand, code: 'STEP 01', title: '写一页逻辑蓝图', lines: ['说清目标与非目标', '画清输入/工具/红线', '列出 5 道验收测试题'] },
      { x: 248, color: p.c3, code: 'STEP 02', title: '指挥 AI 编程构建', lines: ['发给 Claude Code / Cursor', '先生成最小可运行版本', '报错直接贴日志让 AI 修'] },
      { x: 468, color: p.c1, code: 'STEP 03', title: '逐条验收与 Eval', lines: ['按现象核对验收清单', '跑通边界与异常测试', '确认无编造与死循环'] },
      { x: 688, color: p.c4, code: 'STEP 04', title: '套上保险正式上线', lines: ['CLI / 网页 / 机器人入口', '收集真实 Trace 持续进化', '小步快跑迭代下一版'] }
    ];
    steps.forEach((s, i) => {
      body += box({ x: s.x, y: 78, w: 204, h: 140, p, accent: s.color, code: s.code, title: s.title, lines: s.lines });
      if (i < steps.length - 1) {
        body += `<line x1="${s.x + 204}" y1="148" x2="${s.x + 219}" y2="148" stroke="${p.brand}" stroke-width="2" marker-end="url(#arr-brand)"/>`;
      }
    });

    // Four seatbelts
    body += `<rect x="28" y="242" width="864" height="114" rx="12" fill="${p.surface}" stroke="${p.brandStroke}"/>`;
    body += `<text x="48" y="266" font-family=${FONT_MONO} font-size="11.5" font-weight="600" fill="${p.brand}">PRODUCTION SEATBELTS · 上线必配 4 道工程保险</text>`;
    const belts = [
      ['01 预算熔断', '设单次步数 & 每日费用上限'],
      ['02 超时与重试', '接口超时自动退避与降级'],
      ['03 流式反馈', '让用户看见 AI 正在干哪一步'],
      ['04 HITL 确认', '外发/写入/删改前人工点确认']
    ];
    belts.forEach(([t, d], i) => {
      const bx = 48 + i * 208;
      body += `<rect x="${bx}" y="280" width="196" height="60" rx="8" fill="${p.panel}" stroke="${p.line}"/>`;
      body += `<text x="${bx + 12}" y="303" font-family=${FONT_SANS} font-size="12.5" font-weight="700" fill="${p.ink0}">${esc(t)}</text>`;
      body += `<text x="${bx + 12}" y="324" font-family=${FONT_SANS} font-size="11" fill="${p.ink1}">${esc(d)}</text>`;
    });

    return wrapSvg({
      width: 920, height: 380, p,
      title: 'Stage 08: 指挥 AI 交付生产级 Agent 四步法与四道上线保险',
      kicker: 'STAGE 08 · SHIP WITH AI BLUEPRINT',
      subtitle: '像建筑总师一样画清蓝图与红线，让 AI 施工、按清单验收',
      body
    });
  }
};

export function generateAllDiagrams() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  let count = 0;
  for (const [name, renderFn] of Object.entries(DIAGRAMS)) {
    for (const theme of ['light', 'dark']) {
      const svg = renderFn(PALETTES[theme]);
      const filePath = path.join(OUT_DIR, `${name}-${theme}.svg`);
      fs.writeFileSync(filePath, svg + '\n', 'utf8');
      count++;
    }
  }
  return count;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const n = generateAllDiagrams();
  console.log(`Generated ${n} dual-theme SVG diagrams in ${OUT_DIR}`);
}
