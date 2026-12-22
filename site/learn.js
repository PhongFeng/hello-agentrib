(function () {
  var DATA = window.__HELLO_AGENTRIB_DATA__;
  if (!DATA) return;

  var UI = {
    zh: {
      'skip': '跳到正文内容',
      'brand.learn': '学习路线',
      'nav.roadmap': '全景路线',
      'nav.simulators': '仿真模拟',
      'nav.games': '游戏工坊',
      'nav.videos': '视频精选',
      'nav.projects': '实战蓝图',
      'nav.radar': '技术雷达',
      'hero.h1.pre': '用',
      'hero.h1.em1': '图解、仿真模拟、视频与游戏',
      'hero.h1.mid': '，从零看懂并亲手造出 ',
      'hero.h1.em2': 'AI Agent',
      'hero.h1.post': '。',
      'hero.sub': '告别枯燥代码墙与万字长文。先用生活类比、仿真模拟与闯关游戏吃透底层逻辑，再配精选视频讲解，直接组装并交付能上线的 AI Agent。',
      'hero.cta1': '开始看图学 Stage 00',
      'hero.ctaGame': '进入游戏工坊 →',
      'hero.cta2': '体验 4 个仿真模拟',
      'hero.cta3': 'Agentrib 原创视频 ↗',
      'persona.label': '快速高亮你的路线：',
      'persona.all': '查看全部 9 阶段',
      'sec.inspector.h2': '一图看懂当前阶段',
      'sec.inspector.sub': '点上方路线图或下方数字编号切换阶段；每页坚持“1 张架构图 + 1 句类比 + 3 条核心要点”。',
      'progress.export': '导出进度',
      'progress.import': '导入',
      'progress.reset': '重置',
      'sec.sim.h2': '仿真模拟',
      'sec.sim.sub': '交互式逻辑微模拟器——不用写代码，亲手点几下按钮，直观看见 Agent 循环、上下文压缩、权限拦截与多智能体分工到底如何运转。',
      'sim.tab.loop': 'Agent 循环与报错自救',
      'sim.tab.context': '上下文膨胀与压缩',
      'sim.tab.harness': 'Harness / MCP / 权限门控',
      'sim.tab.multiagent': '多智能体 4 拓扑对比',
      'sec.video.h2': '精选视频讲解',
      'sec.video.sub': '不想读长文？按阶段直达 Agentrib 原创视频讲解与全球一手精选课程，不局限于单一平台。',
      'video.stageFilter': '按阶段筛选',
      'sec.proj.h2': '6 级 AI 协作实战阶梯',
      'sec.radar.h2': '前沿技术路线雷达',
      'sec.radar.sub': '通过 GitHub Actions 每周自动追踪官方博客与核心开源仓库动态，自动提 PR 保持路线不过时。',
      'radar.feedHeading': '最新追踪动态',
      'lightbox.close': '关闭 ESC',
      'footer.tag': '© 2026 Agentrib 工作室 · Hello Agentrib 开源学习路线',
      'footer.home': 'Agentrib 主页',
      'footer.channel': '原创视频频道'
    },
    en: {
      'skip': 'Skip to main content',
      'brand.learn': 'Learn',
      'nav.roadmap': 'Roadmap',
      'nav.simulators': 'Simulations',
      'nav.games': 'Game Arcade',
      'nav.videos': 'Videos',
      'nav.projects': 'Blueprints',
      'nav.radar': 'Tech Radar',
      'hero.h1.pre': 'Learn & Build ',
      'hero.h1.em1': 'AI Agents',
      'hero.h1.mid': ' — via ',
      'hero.h1.em2': 'Diagrams, Simulations, Videos & Games',
      'hero.h1.post': '.',
      'hero.sub': 'Skip walls of text and hand-typed boilerplate. Grasp core logic via analogies, simulations, and playable agent-building games, then ship with AI.',
      'hero.cta1': 'Start Stage 00 Visually',
      'hero.ctaGame': 'Open Game Arcade →',
      'hero.cta2': 'Try 4 Simulations',
      'hero.cta3': 'Agentrib Original Videos ↗',
      'persona.label': 'Highlight a track:',
      'persona.all': 'All 9 Stages',
      'sec.inspector.h2': 'Visual Stage Inspector',
      'sec.inspector.sub': 'Pick any stage above or below — every stage stays focused: 1 schematic + 1 analogy + 3 crisp takeaways.',
      'progress.export': 'Export JSON',
      'progress.import': 'Import',
      'progress.reset': 'Reset',
      'sec.sim.h2': 'Interactive Simulations',
      'sec.sim.sub': 'Interactive logic micro-simulators — click through live models of the Agent Loop, Context Compaction, Harness HITL Gates, and Multi-Agent Topologies.',
      'sim.tab.loop': 'Agent Loop & Error Recovery',
      'sim.tab.context': 'Context Rot & Compaction',
      'sim.tab.harness': 'Harness, MCP & HITL Gate',
      'sim.tab.multiagent': 'Multi-Agent Topologies',
      'sec.video.h2': 'Curated Video Guides',
      'sec.video.sub': 'Prefer watching over reading? Jump straight to Agentrib original breakdowns and first-party video talks across platforms.',
      'video.stageFilter': 'Filter by stage',
      'sec.proj.h2': '6-Level Logic-First Project Ladder',
      'sec.radar.h2': 'Living Frontier Tech Radar',
      'sec.radar.sub': 'Updated weekly via GitHub Actions pull requests tracking official engineering blogs and core open-source harnesses.',
      'radar.feedHeading': 'Latest Tracked Releases & Signals',
      'lightbox.close': 'Close ESC',
      'footer.tag': '© 2026 Agentrib Studio · Hello Agentrib Open Roadmap',
      'footer.home': 'Agentrib Home',
      'footer.channel': 'Original Videos'
    }
  };

  var state = {
    lang: detectLang(),
    theme: document.documentElement.getAttribute('data-theme') || 'light',
    persona: 'all',
    selectedStageId: detectInitialStage(),
    stageTab: 'logic',
    activeSim: 'loop',
    videoFilter: 'all',
    videoStage: 'all',
    radarRing: 'all',
    progress: loadProgress(),
    // Simulator states
    simLoop: { step: 0, mode: 'analogy', branch: 'happy', timer: 0 },
    simCtx: { prefix: 18, goal: 12, noise: 10, summary: 0, compacted: false, cacheHit: true },
    simHarness: {
      mcp: { fs: true, web: true, shell: true },
      skills: { review: true, expense: false },
      pendingGate: null,
      logs: []
    },
    simMulti: { topo: 'supervisor' }
  };

  function detectInitialStage() {
    try {
      var sp = new URLSearchParams(window.location.search);
      var req = sp.get('stage');
      if (req && DATA.roadmap.stages.some(function (s) { return s.id === req; })) {
        return req;
      }
    } catch (e) {}
    return DATA.roadmap.stages[0].id;
  }

  function detectLang() {
    try {
      var saved = localStorage.getItem('agentrib:lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'zh';
    return /^zh/i.test(nav) ? 'zh' : 'en';
  }

  function loadProgress() {
    try {
      var raw = localStorage.getItem('agentrib:learn-progress');
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress() {
    try { localStorage.setItem('agentrib:learn-progress', JSON.stringify(state.progress)); } catch (e) {}
  }

  function L(obj) {
    if (typeof obj === 'string') return obj;
    if (!obj) return '';
    return obj[state.lang] !== undefined ? obj[state.lang] : (obj.zh || obj.en || '');
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { el.classList.remove('is-show'); }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(state.lang === 'zh' ? '已复制到剪贴板 ✓' : 'Copied to clipboard ✓');
      }, function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    showToast(state.lang === 'zh' ? '已复制到剪贴板 ✓' : 'Copied to clipboard ✓');
  }

  function isSubpathOnAgentrib() {
    return /\/learn(\/|$)/i.test(window.location.pathname);
  }

  function syncHomeLinks() {
    var href = isSubpathOnAgentrib() ? '../' : DATA.roadmap.meta.homeUrl;
    var h1 = document.getElementById('home-link');
    var h2 = document.getElementById('footer-home');
    if (h1) h1.setAttribute('href', href);
    if (h2) h2.setAttribute('href', href);
  }

  function getProgressStats() {
    var total = 0;
    var done = 0;
    DATA.roadmap.stages.forEach(function (s) {
      s.checklist.forEach(function (c) {
        total++;
        if (state.progress[c.id]) done++;
      });
    });
    return { total: total, done: done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function isStageComplete(stage) {
    return stage.checklist.every(function (c) { return !!state.progress[c.id]; });
  }

  function updateProgressUI() {
    var st = getProgressStats();
    var pill = document.getElementById('nav-progress-text');
    var label = document.getElementById('global-progress-label');
    var fill = document.getElementById('global-progress-fill');
    if (pill) pill.textContent = st.done + ' / ' + st.total;
    if (label) {
      label.textContent = (state.lang === 'zh' ? '总体进度 ' : 'Progress ') + st.pct + '% (' + st.done + '/' + st.total + ')';
    }
    if (fill) fill.style.width = st.pct + '%';
  }

  function applyStaticUI() {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = state.lang === 'zh'
      ? 'Hello Agentrib｜零基础图解 AI Agent 学习路线'
      : 'Hello Agentrib｜Visual AI Agent Learning Roadmap';
    var dict = UI[state.lang] || UI.zh;
    document.querySelectorAll('[data-ui]').forEach(function (el) {
      var k = el.getAttribute('data-ui');
      if (dict[k]) el.textContent = dict[k];
    });
    var eyebrow = document.getElementById('hero-eyebrow');
    if (eyebrow) {
      eyebrow.textContent = (state.lang === 'zh'
        ? 'HELLO AGENTRIB · 零基础视觉版 AI AGENT 学习流 · v'
        : 'HELLO AGENTRIB · VISUAL AI AGENT LEARNING HUB · v') + DATA.roadmap.version;
    }
    var btnZh = document.getElementById('lang-zh');
    var btnEn = document.getElementById('lang-en');
    if (btnZh && btnEn) {
      btnZh.classList.toggle('on', state.lang === 'zh');
      btnEn.classList.toggle('on', state.lang === 'en');
      btnZh.setAttribute('aria-pressed', String(state.lang === 'zh'));
      btnEn.setAttribute('aria-pressed', String(state.lang === 'en'));
    }
    syncThemeMeta();
  }

  function syncThemeMeta() {
    var themeBtn = document.getElementById('theme-toggle');
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', state.theme === 'dark' ? '#000000' : '#FFFFFF');
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(state.theme === 'dark'));
      themeBtn.setAttribute('aria-label', state.theme === 'dark'
        ? (state.lang === 'zh' ? '切换到纯白主题' : 'Switch to light theme')
        : (state.lang === 'zh' ? '切换到纯黑主题' : 'Switch to dark theme'));
    }
  }

  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('agentrib:theme', theme); } catch (e) {}
    syncThemeMeta();
    renderStageCard();
  }

  function setLang(lang) {
    state.lang = lang;
    try { localStorage.setItem('agentrib:lang', lang); } catch (e) {}
    renderAll();
  }

  /* ---------- Render Persona Bar & Panoramic Roadmap ---------- */
  function renderPersonaBar() {
    var el = document.getElementById('persona-bar');
    if (!el) return;
    var activePersonaObj = DATA.roadmap.personas.find(function (p) { return p.id === state.persona; });
    var html = '<span class="persona-bar__label">' + esc(UI[state.lang]['persona.label']) + '</span>';
    html += '<button type="button" class="persona-pill' + (state.persona === 'all' ? ' is-active' : '') + '" data-persona="all">' + esc(UI[state.lang]['persona.all']) + '</button>';
    DATA.roadmap.personas.forEach(function (p) {
      html += '<button type="button" class="persona-pill' + (state.persona === p.id ? ' is-active' : '') + '" data-persona="' + esc(p.id) + '">' + esc(L(p.label)) + '</button>';
    });
    if (activePersonaObj) {
      html += '<div class="persona-hint">' + esc(L(activePersonaObj.tagline)) + ' · <strong>' + esc(L(activePersonaObj.duration)) + '</strong></div>';
    }
    el.innerHTML = html;
    el.querySelectorAll('[data-persona]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.persona = btn.getAttribute('data-persona');
        renderPersonaBar();
        renderRoadmapBoard();
      });
    });
  }

  function renderRoadmapBoard() {
    var el = document.getElementById('roadmap');
    if (!el) return;
    var activePersonaObj = DATA.roadmap.personas.find(function (p) { return p.id === state.persona; });
    var html = '';
    DATA.roadmap.phases.forEach(function (phase) {
      var stages = DATA.roadmap.stages.filter(function (s) { return s.phase === phase.id; });
      html += '<div class="phase-col">';
      html += '<div class="phase-col__head">';
      html += '<div class="phase-col__code">PHASE ' + esc(phase.index) + '</div>';
      html += '<h3 class="phase-col__title">' + esc(L(phase.title)) + '</h3>';
      html += '</div>';
      stages.forEach(function (s) {
        var selected = s.id === state.selectedStageId;
        var dimmed = activePersonaObj && activePersonaObj.stageIds.indexOf(s.id) === -1;
        var done = isStageComplete(s);
        var vidCount = DATA.videos.videos.filter(function (v) { return v.stageId === s.id; }).length;
        html += '<button type="button" class="rm-node' + (selected ? ' is-selected' : '') + (dimmed ? ' is-dimmed' : '') + '" data-stage-pick="' + esc(s.id) + '">';
        html += '<div class="rm-node__top">';
        html += '<span class="rm-node__idx">STAGE ' + esc(s.index) + ' · ' + esc(L(s.estimatedTime)) + '</span>';
        html += '<span class="rm-node__badges">';
        if (s.simulator) html += '<span class="tag-chip tag-chip--sim">' + (state.lang === 'zh' ? '仿真模拟' : 'SIM') + '</span>';
        if (s.gameLevel) html += '<span class="tag-chip tag-chip--game">' + (state.lang === 'zh' ? '游戏' : 'PLAY') + '</span>';
        if (vidCount) html += '<span class="tag-chip">' + vidCount + (state.lang === 'zh' ? ' 视频' : ' VID') + '</span>';
        if (done) html += '<span class="tag-chip tag-chip--done">✓</span>';
        html += '</span></div>';
        html += '<div class="rm-node__title">' + esc(L(s.title)) + '</div>';
        html += '<div class="rm-node__sub">' + esc(L(s.subtitle)) + '</div>';
        html += '</button>';
      });
      html += '</div>';
    });
    el.innerHTML = html;
    el.querySelectorAll('[data-stage-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedStageId = btn.getAttribute('data-stage-pick');
        state.stageTab = 'logic';
        renderRoadmapBoard();
        renderStageRail();
        renderStageCard();
        var target = document.getElementById('stage-inspector');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ---------- Render Stage Rail & Inspector ---------- */
  function renderStageRail() {
    var el = document.getElementById('stage-rail');
    if (!el) return;
    var html = '';
    DATA.roadmap.stages.forEach(function (s) {
      var active = s.id === state.selectedStageId;
      var done = isStageComplete(s);
      html += '<button type="button" class="rail-btn' + (active ? ' is-active' : '') + '" role="tab" aria-selected="' + active + '" data-rail="' + esc(s.id) + '">';
      html += '<span class="rail-btn__num">' + esc(s.index) + '</span>';
      html += '<span>' + esc(L(s.title).split('：')[0].split(':')[0]) + '</span>';
      if (done) html += '<span class="rail-btn__tick">✓</span>';
      html += '</button>';
    });
    el.innerHTML = html;
    el.querySelectorAll('[data-rail]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedStageId = btn.getAttribute('data-rail');
        renderRoadmapBoard();
        renderStageRail();
        renderStageCard();
      });
    });
  }

  function renderStageCard() {
    var el = document.getElementById('stage-card');
    if (!el) return;
    var stages = DATA.roadmap.stages;
    var idx = stages.findIndex(function (s) { return s.id === state.selectedStageId; });
    if (idx < 0) idx = 0;
    var s = stages[idx];
    var prev = stages[idx - 1];
    var next = stages[idx + 1];
    var diagPath = 'diagrams/' + s.diagram + '-' + state.theme + '.svg';
    var stageVideos = DATA.videos.videos.filter(function (v) { return v.stageId === s.id; });
    var doneCount = s.checklist.filter(function (c) { return !!state.progress[c.id]; }).length;

    var tabs = [
      { id: 'logic', label: state.lang === 'zh' ? '📐 核心逻辑 & 零代码体验' : '📐 Logic & No-Code Try' },
      { id: 'videos', label: (state.lang === 'zh' ? '🎬 视频精讲 (' : '🎬 Videos (') + stageVideos.length + ')' },
      { id: 'anti', label: state.lang === 'zh' ? '⚡ 避坑红黑榜' : '⚡ Anti-Patterns' },
      { id: 'check', label: (state.lang === 'zh' ? '✅ 验收清单 (' : '✅ Checklist (') + doneCount + '/' + s.checklist.length + ')' },
      { id: 'tutor', label: state.lang === 'zh' ? '🤖 AI 私教抽查' : '🤖 AI Tutor Prompt' }
    ];

    var html = '<div class="stage-head">';
    html += '<div>';
    html += '<div class="stage-meta"><span class="stage-kicker">STAGE ' + esc(s.index) + '</span><span class="tag-chip">' + esc(L(s.estimatedTime)) + '</span>';
    if (s.simulator) html += '<span class="tag-chip tag-chip--sim">' + (state.lang === 'zh' ? '含配套仿真模拟' : 'Simulation') + '</span>';
    if (s.gameLevel) html += '<span class="tag-chip tag-chip--game">' + (state.lang === 'zh' ? '含游戏挑战关 ' : 'Game Level ') + esc(s.gameLevel.toUpperCase()) + '</span>';
    html += '</div>';
    html += '<h3 class="stage-title">' + esc(L(s.title)) + '</h3>';
    html += '<p class="stage-sub">' + esc(L(s.subtitle)) + '</p>';
    html += '</div>';
    html += '<div class="stage-nav-btns">';
    if (prev) html += '<button type="button" class="mini-btn" data-jump-stage="' + esc(prev.id) + '">← ' + esc(prev.index) + '</button>';
    if (next) html += '<button type="button" class="mini-btn mini-btn--brand" data-jump-stage="' + esc(next.id) + '">' + (state.lang === 'zh' ? '下一阶段 ' : 'Next ') + esc(next.index) + ' →</button>';
    html += '</div></div>';

    // Everyday analogy
    html += '<div class="analogy-box"><span class="analogy-box__tag">' + (state.lang === 'zh' ? '生活类比' : 'ANALOGY') + '</span><p>' + esc(L(s.analogy)) + '</p></div>';

    // Dual-theme architectural SVG
    html += '<div class="diagram-frame" id="stage-diagram-btn" role="button" tabindex="0" aria-label="' + esc(L(s.title)) + '">';
    html += '<img src="' + esc(diagPath) + '" alt="' + esc(L(s.title)) + '">';
    html += '<span class="diagram-zoom-hint">' + (state.lang === 'zh' ? '点击查看大图 ⤢' : 'Click to zoom ⤢') + '</span>';
    html += '</div>';

    // 3-bullet TLDR
    html += '<div class="tldr-grid">';
    L(s.tldr).forEach(function (pt, i) {
      html += '<div class="tldr-item"><div class="tldr-item__num">KEY 0' + (i + 1) + '</div><p>' + esc(pt) + '</p></div>';
    });
    html += '</div>';

    // Tabs
    html += '<div class="stage-tabs" role="tablist">';
    tabs.forEach(function (t) {
      html += '<button type="button" class="stage-tab' + (state.stageTab === t.id ? ' is-active' : '') + '" data-stage-tab="' + t.id + '">' + esc(t.label) + '</button>';
    });
    html += '</div>';

    // Tab content
    if (state.stageTab === 'logic') {
      html += '<div class="logic-grid">';
      html += '<div class="code-card"><div class="panel-k">' + (state.lang === 'zh' ? '实现逻辑心智模型（无需死记语法）' : 'LOGIC MENTAL MODEL (NO BOILERPLATE)') + '</div><pre class="pseudo-pre">' + esc(L(s.logicPseudo)) + '</pre></div>';
      html += '<div class="try-card"><div class="panel-k">' + (state.lang === 'zh' ? '5 分钟零代码体验' : '5-MIN NO-CODE TRY') + '</div><p>' + esc(L(s.noCodeTry)) + '</p>';
      html += '<div class="try-actions">';
      if (s.simulator) {
        html += '<button type="button" class="btn btn--main" data-open-sim="' + esc(s.simulator) + '">' + (state.lang === 'zh' ? '打开配套仿真模拟 →' : 'Launch Simulation →') + '</button>';
      } else {
        html += '<a class="btn btn--ghost" href="#projects">' + (state.lang === 'zh' ? '查看配套 AI 实战蓝图 →' : 'See AI Build Blueprints →') + '</a>';
      }
      if (s.gameLevel) {
        html += '<a class="btn btn--ghost" href="games/titles/agent-forge/?level=' + esc(s.gameLevel) + '">' + (state.lang === 'zh' ? '🎮 闯关游戏 ' + s.gameLevel.toUpperCase() + ' →' : '🎮 Play Level ' + s.gameLevel.toUpperCase() + ' →') + '</a>';
      }
      html += '</div>';
      html += '</div></div>';
    } else if (state.stageTab === 'videos') {
      html += '<div class="video-grid">';
      stageVideos.forEach(function (v) { html += renderVideoCardHTML(v); });
      html += '</div>';
    } else if (state.stageTab === 'anti') {
      html += '<div class="anti-list">';
      s.antiPatterns.forEach(function (ap) {
        html += '<div class="anti-row">';
        html += '<div class="anti-cell anti-cell--bad"><span class="anti-cell__tag">' + (state.lang === 'zh' ? '❌ 常见翻车做法' : '❌ ANTI-PATTERN') + '</span>' + esc(L(ap.bad)) + '</div>';
        html += '<div class="anti-cell anti-cell--good"><span class="anti-cell__tag">' + (state.lang === 'zh' ? '✅ 生产工程正解' : '✅ PRODUCTION PATTERN') + '</span>' + esc(L(ap.good)) + '</div>';
        html += '</div>';
      });
      html += '</div>';
    } else if (state.stageTab === 'check') {
      html += '<div class="check-list">';
      s.checklist.forEach(function (c) {
        var checked = !!state.progress[c.id];
        html += '<label class="check-item' + (checked ? ' is-checked' : '') + '">';
        html += '<input type="checkbox" data-check-id="' + esc(c.id) + '"' + (checked ? ' checked' : '') + '>';
        html += '<span>' + esc(L(c.text)) + '</span>';
        html += '</label>';
      });
      html += '</div>';
    } else if (state.stageTab === 'tutor') {
      html += '<div class="tutor-box">';
      html += '<div class="prompt-card"><div class="panel-k">' + (state.lang === 'zh' ? '复制发给 Claude / ChatGPT / Antigravity 当你的随堂私教' : 'PASTE INTO CLAUDE / CHATGPT FOR SOCRATIC COACHING') + '</div>';
      html += '<p class="prompt-card__text">' + esc(L(s.aiTutorPrompt)) + '</p>';
      html += '<button type="button" class="btn btn--main" id="copy-tutor-btn">' + (state.lang === 'zh' ? '一键复制 AI 私教 Prompt' : 'Copy AI Tutor Prompt') + '</button></div>';
      html += '<div><div class="panel-k">' + (state.lang === 'zh' ? '延伸一手官方资料' : 'OFFICIAL REFERENCES') + '</div><div class="doc-links">';
      s.officialDocs.forEach(function (d) {
        html += '<a class="doc-link" href="' + esc(d.url) + '" target="_blank" rel="noopener noreferrer">' + esc(L(d.title)) + ' ↗</a>';
      });
      html += '</div></div></div>';
    }

    el.innerHTML = html;

    // Bind events inside stage card
    el.querySelectorAll('[data-jump-stage]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedStageId = btn.getAttribute('data-jump-stage');
        state.stageTab = 'logic';
        renderRoadmapBoard();
        renderStageRail();
        renderStageCard();
      });
    });
    el.querySelectorAll('[data-stage-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.stageTab = btn.getAttribute('data-stage-tab');
        renderStageCard();
      });
    });
    el.querySelectorAll('[data-check-id]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var cid = inp.getAttribute('data-check-id');
        if (inp.checked) state.progress[cid] = true;
        else delete state.progress[cid];
        saveProgress();
        updateProgressUI();
        renderRoadmapBoard();
        renderStageRail();
        renderStageCard();
      });
    });
    var copyTutor = document.getElementById('copy-tutor-btn');
    if (copyTutor) {
      copyTutor.addEventListener('click', function () { copyText(L(s.aiTutorPrompt)); });
    }
    el.querySelectorAll('[data-open-sim]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeSim = btn.getAttribute('data-open-sim');
        renderSimTabs();
        renderSimulator();
        var simSec = document.getElementById('simulators');
        if (simSec) simSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    var diagBtn = document.getElementById('stage-diagram-btn');
    if (diagBtn) {
      var openZoom = function () { openLightbox(L(s.title), diagPath); };
      diagBtn.addEventListener('click', openZoom);
      diagBtn.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openZoom(); } });
    }
  }

  /* ---------- 4 Interactive Micro-Simulators ---------- */
  function renderSimTabs() {
    document.querySelectorAll('.sim-tab').forEach(function (btn) {
      var on = btn.getAttribute('data-sim') === state.activeSim;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });
  }

  function stopLoopTimer() {
    if (state.simLoop.timer) { clearInterval(state.simLoop.timer); state.simLoop.timer = 0; }
  }

  function renderSimulator() {
    var container = document.getElementById('sim-body');
    if (!container) return;
    stopLoopTimer();
    if (state.activeSim === 'loop') renderSimLoop(container);
    else if (state.activeSim === 'context') renderSimContext(container);
    else if (state.activeSim === 'harness') renderSimHarness(container);
    else renderSimMulti(container);
  }

  // Simulator 01: Agent Loop & Error Recovery
  function renderSimLoop(container) {
    var zh = state.lang === 'zh';
    var happySteps = [
      { node: 'goal', badge: 'STEP 01 / INPUT', title: zh ? '收到模糊需求' : 'Receive User Goal',
        analogy: zh ? '老板对实习生说：“帮我算一下 198 美元折合多少人民币，再加 12% 税。”' : 'Manager asks intern: "Convert $198 to CNY and add 12% tax."',
        proto: '{"role": "user", "content": "Convert $198 to CNY and add 12% tax"}' },
      { node: 'think', badge: 'STEP 02 / THINK', title: zh ? '大模型决定调用工具' : 'Model Emits Tool Call',
        analogy: zh ? '实习生没有瞎猜汇率，而是拿起手机填好一张“查汇率点单表”。' : 'Instead of guessing the exchange rate, the model emits a typed JSON tool call.',
        proto: '{"tool": "fx_rate", "args": {"from": "USD", "to": "CNY"}}' },
      { node: 'gate', badge: 'STEP 03 / SCHEMA CHECK', title: zh ? '外层程序校验参数 ✓' : 'Runtime Validates Schema ✓',
        analogy: zh ? '点单表检查通过：货币代码合规，步数 1/5 在预算内。' : 'Schema check passes: valid ISO currency codes, step 1 of 5.',
        proto: 'schema.validate(fx_rate) => OK (step=1/5)' },
      { node: 'act', badge: 'STEP 04 / EXECUTE & OBSERVE', title: zh ? '执行工具并回填精简结果' : 'Execute & Return Observation',
        analogy: zh ? '系统查到汇率 7.25 并精确算完 198 × 7.25 × 1.12 = 1607.76，只把数字递回给实习生。' : 'Tool returns exact rate 7.25 and safe_calc yields 1607.76.',
        proto: '{"observation": {"rate": 7.25, "final_cny": 1607.76}}' },
      { node: 'done', badge: 'STEP 05 / FINAL ANSWER', title: zh ? '无需继续调工具 → 交付答案' : 'No More Tools → Final Answer',
        analogy: zh ? '实习生核对无误后清晰汇报：含税总计 ¥1,607.76（汇率 7.25）。' : 'Loop exits cleanly with grounded answer: ¥1,607.76.',
        proto: '{"role": "assistant", "content": "含税总计 ¥1,607.76 (汇率 7.25)"}' }
    ];
    var errorSteps = [
      { node: 'goal', badge: 'STEP 01 / INPUT', title: zh ? '收到计算请求' : 'Receive Query',
        analogy: zh ? '用户问：“帮我把 100 块分成 0 份，每份多少？”' : 'User asks: "Divide 100 by 0."',
        proto: '{"role": "user", "content": "Divide 100 by 0"}' },
      { node: 'think', badge: 'STEP 02 / THINK', title: zh ? '模型先尝试调用计算器' : 'Model Calls Calculator',
        analogy: zh ? '实习生把 100/0 填进计算器点单表。' : 'Model outputs a tool call with denominator 0.',
        proto: '{"tool": "safe_calc", "args": {"expr": "100 / 0"}}' },
      { node: 'gate', badge: 'STEP 03 / ERROR INTERCEPT', title: zh ? '校验闸拦截除零错误！' : 'Gate Catches Divide-by-Zero!',
        analogy: zh ? '外层程序没有直接崩溃，而是贴上清晰红字便签：“除数不能为 0，请温和向用户解释”。' : 'Instead of crashing, the runtime returns a structured error observation.',
        proto: '{"error": "ZeroDivisionError", "hint": "Inform user division by zero is undefined."}', isErr: true },
      { node: 'think', badge: 'STEP 04 / SELF-CORRECT', title: zh ? '大模型看到报错立刻自救' : 'Model Self-Corrects',
        analogy: zh ? '实习生读到红字提示，决定不再盲目重试，直接组织礼貌说明。' : 'Model reads the error feedback and stops calling the tool.',
        proto: '{"decision": "stop_tool_use", "reason": "invalid math domain"}' },
      { node: 'done', badge: 'STEP 05 / SAFE EXIT', title: zh ? '优雅兜底交付 ✓' : 'Graceful Safe Exit ✓',
        analogy: zh ? '回复用户：“数学上不能除以 0，请确认份数是否填错。” 零崩溃、零死循环！' : 'Replies politely explaining why 0 is invalid — zero crashes, zero infinite loops!',
        proto: '{"role": "assistant", "content": "除数不能为 0，请确认份数后再试。"}' }
    ];

    var steps = state.simLoop.branch === 'happy' ? happySteps : errorSteps;
    var cur = steps[state.simLoop.step % steps.length];

    function nodeCls(id) {
      if (cur.node !== id) return 'sim-node';
      return cur.isErr ? 'sim-node is-error' : 'sim-node is-active';
    }

    var html = '<div class="sim-controls">';
    html += '<div class="sim-btn-group">';
    html += '<button type="button" class="mini-btn' + (state.simLoop.branch === 'happy' ? ' mini-btn--brand' : '') + '" data-loop-branch="happy">' + (zh ? '正常计算路径' : 'Happy Path') + '</button>';
    html += '<button type="button" class="mini-btn' + (state.simLoop.branch === 'error' ? ' mini-btn--brand' : '') + '" data-loop-branch="error">' + (zh ? '参数报错自救路径' : 'Error Recovery Path') + '</button>';
    html += '<button type="button" class="mini-btn' + (state.simLoop.mode === 'analogy' ? ' mini-btn--brand' : '') + '" data-loop-mode="analogy">' + (zh ? '通俗类比视图' : 'Analogy View') + '</button>';
    html += '<button type="button" class="mini-btn' + (state.simLoop.mode === 'proto' ? ' mini-btn--brand' : '') + '" data-loop-mode="proto">' + (zh ? 'JSON 协议视图' : 'JSON Protocol View') + '</button>';
    html += '</div>';
    html += '<div class="sim-btn-group">';
    html += '<button type="button" class="mini-btn mini-btn--brand" id="loop-next">' + (zh ? '⏭ 下一步' : '⏭ Next Step') + '</button>';
    html += '<button type="button" class="mini-btn" id="loop-play">' + (zh ? '▶ 自动演示' : '▶ Auto Play') + '</button>';
    html += '<button type="button" class="mini-btn" id="loop-reset">' + (zh ? '↺ 重置' : '↺ Reset') + '</button>';
    html += '</div></div>';

    html += '<div class="sim-stage-grid">';
    html += '<div class="sim-canvas"><svg class="loop-svg" viewBox="0 0 540 240" role="img" aria-label="Agent Loop Animation">';
    html += '<rect class="loop-rail" x="56" y="42" width="428" height="156" rx="28"/>';
    html += '<rect class="loop-flow" x="56" y="42" width="428" height="156" rx="28"/>';
    html += '<g class="' + nodeCls('goal') + '"><rect x="16" y="20" width="128" height="46" rx="8"/><text class="node-code" x="28" y="38">01 INPUT</text><text x="28" y="55">' + (zh ? '用户目标' : 'User Goal') + '</text></g>';
    html += '<g class="' + nodeCls('think') + '"><rect x="206" y="20" width="136" height="46" rx="8"/><text class="node-code" x="218" y="38">02 THINK</text><text x="218" y="55">' + (zh ? '大模型大脑' : 'LLM Brain') + '</text></g>';
    html += '<g class="' + nodeCls('gate') + '"><rect x="396" y="20" width="128" height="46" rx="8"/><text class="node-code" x="408" y="38">03 GATE</text><text x="408" y="55">' + (zh ? 'Schema 校验' : 'Schema Gate') + '</text></g>';
    html += '<g class="' + nodeCls('act') + '"><rect x="366" y="172" width="154" height="46" rx="8"/><text class="node-code" x="378" y="190">04 ACT</text><text x="378" y="207">' + (zh ? '执行外部工具' : 'Execute Tool') + '</text></g>';
    html += '<g class="' + nodeCls('done') + '"><rect x="20" y="172" width="154" height="46" rx="8"/><text class="node-code" x="32" y="190">05 DONE</text><text x="32" y="207">' + (zh ? '交付最终答案' : 'Deliver Answer') + '</text></g>';
    html += '</svg></div>';

    html += '<div class="sim-readout">';
    html += '<span class="sim-step-badge">' + esc(cur.badge) + ' (' + (state.simLoop.step + 1) + '/' + steps.length + ')</span>';
    html += '<h3>' + esc(cur.title) + '</h3>';
    html += '<p>' + esc(cur.analogy) + '</p>';
    if (state.simLoop.mode === 'proto') {
      html += '<pre class="pseudo-pre">' + esc(cur.proto) + '</pre>';
    }
    html += '</div></div>';
    container.innerHTML = html;

    container.querySelectorAll('[data-loop-branch]').forEach(function (b) {
      b.addEventListener('click', function () { state.simLoop.branch = b.getAttribute('data-loop-branch'); state.simLoop.step = 0; renderSimLoop(container); });
    });
    container.querySelectorAll('[data-loop-mode]').forEach(function (b) {
      b.addEventListener('click', function () { state.simLoop.mode = b.getAttribute('data-loop-mode'); renderSimLoop(container); });
    });
    document.getElementById('loop-next').addEventListener('click', function () {
      state.simLoop.step = (state.simLoop.step + 1) % steps.length;
      renderSimLoop(container);
    });
    document.getElementById('loop-reset').addEventListener('click', function () {
      stopLoopTimer();
      state.simLoop.step = 0;
      renderSimLoop(container);
    });
    document.getElementById('loop-play').addEventListener('click', function () {
      stopLoopTimer();
      state.simLoop.timer = setInterval(function () {
        state.simLoop.step = (state.simLoop.step + 1) % steps.length;
        renderSimLoop(container);
      }, 1800);
    });
  }

  // Simulator 02: Context Rot & Compaction
  function renderSimContext(container) {
    var zh = state.lang === 'zh';
    var c = state.simCtx;
    var used = Math.min(100, c.prefix + c.goal + c.noise + c.summary);
    var focus = Math.max(18, Math.min(98, Math.round(100 - c.noise * 1.15 - (used > 75 ? (used - 75) * 0.9 : 0))));
    var cost = (0.008 + used * 0.0014 * (c.cacheHit ? 0.55 : 1)).toFixed(3);
    var healthCls = used > 75 ? 'is-bad' : (used > 50 ? 'is-warn' : 'is-good');
    var focusCls = focus < 50 ? 'is-bad' : (focus < 75 ? 'is-warn' : 'is-good');

    var html = '<div class="sim-controls">';
    html += '<div class="sim-btn-group">';
    html += '<button type="button" class="mini-btn" id="ctx-add-html">' + (zh ? '+ 塞入整页原始 HTML (+32%)' : '+ Dump Raw HTML (+32%)') + '</button>';
    html += '<button type="button" class="mini-btn" id="ctx-add-log">' + (zh ? '+ 塞入 10 轮报错日志 (+24%)' : '+ Dump Raw Error Logs (+24%)') + '</button>';
    html += '<button type="button" class="mini-btn mini-btn--brand" id="ctx-compact">' + (zh ? '✨ 一键 Compaction 压缩 + 渐进加载' : '✨ Compact & Progressive Disclosure') + '</button>';
    html += '<button type="button" class="mini-btn" id="ctx-reset">' + (zh ? '↺ 重置桌面' : '↺ Reset Desk') + '</button>';
    html += '</div></div>';

    html += '<div class="ctx-bar-wrap">';
    html += '<div class="panel-k">' + (zh ? '当前上下文工作台占用分布（办公桌面积 = 100%）' : 'LIVE CONTEXT WINDOW DESK (100% CAPACITY)') + '</div>';
    html += '<div class="ctx-bar">';
    html += '<div class="ctx-seg ctx-seg--prefix" style="width:' + c.prefix + '%">' + (c.prefix >= 12 ? (zh ? '缓存前缀 ' : 'Cache ') + c.prefix + '%' : '') + '</div>';
    html += '<div class="ctx-seg ctx-seg--goal" style="width:' + c.goal + '%">' + (c.goal >= 10 ? (zh ? '目标' : 'Goal') : '') + '</div>';
    if (c.summary > 0) html += '<div class="ctx-seg ctx-seg--summary" style="width:' + c.summary + '%">' + (zh ? '摘要 ' : 'Sum ') + c.summary + '%</div>';
    if (c.noise > 0) html += '<div class="ctx-seg ctx-seg--noise" style="width:' + c.noise + '%">' + (c.noise >= 12 ? (zh ? '原始噪音 ' : 'Noise ') + c.noise + '%' : '') + '</div>';
    html += '</div>';

    html += '<div class="ctx-metrics">';
    html += '<div class="metric-box"><div class="metric-box__k">' + (zh ? '上下文占用率' : 'CONTEXT USED') + '</div><div class="metric-box__v ' + healthCls + '">' + used + '%</div></div>';
    html += '<div class="metric-box"><div class="metric-box__k">' + (zh ? '模型注意力专注度' : 'MODEL FOCUS') + '</div><div class="metric-box__v ' + focusCls + '">' + focus + '%</div></div>';
    html += '<div class="metric-box"><div class="metric-box__k">' + (zh ? '单轮估算费用 (USD)' : 'EST. COST / TURN') + '</div><div class="metric-box__v">$' + cost + '</div></div>';
    html += '</div></div>';

    var diagnosis = used > 75
      ? (zh ? '⚠️ 触发 Context Rot（上下文腐烂）！桌面被原始 HTML 和旧日志塞爆，模型开始遗忘最初目标并出现幻觉。快点击上方橙色按钮体验 Compaction 压缩！' : '⚠️ Context Rot triggered! Raw dumps are drowning the original goal and spiking token cost. Click Compact to recover.')
      : (c.compacted
        ? (zh ? '✅ 压缩完成！50k 噪音已提炼为 5 条已验证结论，原始大文件移至外部按需读取，静态前缀继续命中 Prompt Cache 省下 70%+ 费用。' : '✅ Compacted! Noisy tool dumps became concise verified notes, full files stay external on demand, and prefix Prompt Cache stays warm.')
        : (zh ? '💡 试着连续点击两次“塞入原始 HTML / 报错日志”，亲眼看看大模型为什么聊久了会突然“变笨”。' : '💡 Click the dump buttons twice to watch how unpruned tool outputs degrade reasoning and spike cost.'));
    html += '<div class="analogy-box" style="margin-bottom:0"><span class="analogy-box__tag">' + (zh ? '实时诊断' : 'DIAGNOSIS') + '</span><p>' + esc(diagnosis) + '</p></div>';
    container.innerHTML = html;

    document.getElementById('ctx-add-html').addEventListener('click', function () {
      c.noise = Math.min(70, c.noise + 32); c.compacted = false; renderSimContext(container);
    });
    document.getElementById('ctx-add-log').addEventListener('click', function () {
      c.noise = Math.min(70, c.noise + 24); c.compacted = false; renderSimContext(container);
    });
    document.getElementById('ctx-compact').addEventListener('click', function () {
      c.noise = 0; c.summary = 11; c.compacted = true; renderSimContext(container);
    });
    document.getElementById('ctx-reset').addEventListener('click', function () {
      c.noise = 10; c.summary = 0; c.compacted = false; renderSimContext(container);
    });
  }

  // Simulator 03: Harness, MCP, Skills & HITL Permission Gate
  function renderSimHarness(container) {
    var zh = state.lang === 'zh';
    var h = state.simHarness;
    if (!h.logs.length) {
      h.logs.push(zh ? '[INIT] Harness 已启动：默认只读放行，高危写/删操作强制人工审批 (HITL)。' : '[INIT] Harness online: read-only auto-allowed; destructive ops require HITL approval.');
    }

    var html = '<div class="sim-stage-grid">';
    html += '<div class="sim-canvas" style="justify-content:flex-start">';
    html += '<div class="panel-k">' + (zh ? '1. 插拔 MCP 工具接口与 Skills 岗位手册' : '1. PLUG IN MCP TOOLS & SKILLS') + '</div>';
    html += '<div class="toggle-grid">';
    html += '<label class="toggle-card"><span>🔌 MCP: ' + (zh ? '本地文件系统' : 'Local Filesystem') + '</span><input type="checkbox" data-h-mcp="fs"' + (h.mcp.fs ? ' checked' : '') + '></label>';
    html += '<label class="toggle-card"><span>🔌 MCP: ' + (zh ? '终端命令沙箱' : 'Sandboxed Shell') + '</span><input type="checkbox" data-h-mcp="shell"' + (h.mcp.shell ? ' checked' : '') + '></label>';
    html += '<label class="toggle-card"><span>📘 Skill: ' + (zh ? '代码审查 SOP' : 'Code Review SOP') + '</span><input type="checkbox" data-h-skill="review"' + (h.skills.review ? ' checked' : '') + '></label>';
    html += '<label class="toggle-card"><span>📘 Skill: ' + (zh ? '发票报销规范' : 'Expense Policy SOP') + '</span><input type="checkbox" data-h-skill="expense"' + (h.skills.expense ? ' checked' : '') + '></label>';
    html += '</div>';

    html += '<div class="panel-k">' + (zh ? '2. 下达测试指令，观察 Harness 如何拦截与执行' : '2. TRIGGER ACTIONS TO TEST HARNESS GUARDRAILS') + '</div>';
    html += '<div class="sim-btn-group">';
    html += '<button type="button" class="mini-btn" data-h-act="read">' + (zh ? '📄 只读：扫描项目目录' : '📄 Read: List Files') + '</button>';
    html += '<button type="button" class="mini-btn" data-h-act="skill">' + (zh ? '📘 触发：按 SOP 审查改动' : '📘 Run: Review Diff via Skill') + '</button>';
    html += '<button type="button" class="mini-btn mini-btn--brand" data-h-act="danger">' + (zh ? '⚠️ 高危：清理旧文件并推送代码' : '⚠️ High-Risk: Delete & Push') + '</button>';
    html += '</div>';

    if (h.pendingGate) {
      html += '<div class="hitl-modal">';
      html += '<div class="panel-k" style="color:var(--danger)">🛑 HITL 权限门控拦截 · HUMAN APPROVAL REQUIRED</div>';
      html += '<p style="margin:0 0 10px;font-size:13.5px">' + esc(h.pendingGate) + '</p>';
      html += '<div class="sim-btn-group">';
      html += '<button type="button" class="mini-btn mini-btn--brand" id="hitl-approve">' + (zh ? '✅ 人工批准在沙箱执行' : '✅ Approve in Sandbox') + '</button>';
      html += '<button type="button" class="mini-btn mini-btn--danger" id="hitl-deny">' + (zh ? '🛑 拒绝并安全降级' : '🛑 Deny & Abort Safely') + '</button>';
      html += '</div></div>';
    }
    html += '</div>';

    html += '<div class="sim-readout">';
    html += '<div class="panel-k">' + (zh ? '实时 Trace 黑匣子日志' : 'LIVE TRACE BLACK-BOX LOG') + '</div>';
    html += '<div class="trace-log">';
    h.logs.slice(-8).forEach(function (line) {
      html += '<div class="trace-line">' + esc(line) + '</div>';
    });
    html += '</div>';
    html += '<button type="button" class="mini-btn" id="h-clear" style="align-self:flex-start">' + (zh ? '清空日志' : 'Clear Trace') + '</button>';
    html += '</div></div>';

    container.innerHTML = html;

    container.querySelectorAll('[data-h-mcp]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var k = inp.getAttribute('data-h-mcp');
        h.mcp[k] = inp.checked;
        h.logs.push('[MCP] ' + k + (inp.checked ? ' mounted ✓' : ' unmounted'));
        renderSimHarness(container);
      });
    });
    container.querySelectorAll('[data-h-skill]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var k = inp.getAttribute('data-h-skill');
        h.skills[k] = inp.checked;
        h.logs.push('[SKILL] ' + k + (inp.checked ? ' indexed (metadata only)' : ' disabled'));
        renderSimHarness(container);
      });
    });
    container.querySelectorAll('[data-h-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var act = btn.getAttribute('data-h-act');
        if (act === 'read') {
          if (!h.mcp.fs) h.logs.push(zh ? '[BLOCK] 未挂载文件系统 MCP，请先开启左侧开关。' : '[BLOCK] Filesystem MCP not mounted.');
          else h.logs.push(zh ? '[AUTO-PASS] 只读操作自动放行 → 返回 12 个文件名（未读正文，省 Token）。' : '[AUTO-PASS] Read-only allowed -> returned 12 filenames.');
        } else if (act === 'skill') {
          if (!h.skills.review) h.logs.push(zh ? '[INFO] 未启用代码审查 Skill，只能用通用模型自由发挥（规范度下降）。' : '[INFO] Code Review Skill disabled — running generic prompt.');
          else h.logs.push(zh ? '[PROGRESSIVE LOAD] 命中任务 → 按需加载 SKILL.md，按 P0/P1/P2 清单完成审查 ✓' : '[PROGRESSIVE LOAD] Loaded Code Review SKILL.md on demand -> ranked P0/P1/P2 ✓');
        } else if (act === 'danger') {
          if (!h.mcp.shell) {
            h.logs.push(zh ? '[BLOCK] 未挂载终端 Shell MCP，拒绝执行高危命令。' : '[BLOCK] Shell MCP is disabled.');
          } else {
            h.pendingGate = zh
              ? 'Agent 请求执行：rm -rf ./old_cache && git push origin main。该动作不可逆，是否放行？'
              : 'Agent requested irreversible action: rm -rf ./old_cache && git push origin main. Allow?';
            h.logs.push(zh ? '[GATE PAUSE] 检测到不可逆写/推送操作 → 暂停执行，等待人工确认！' : '[GATE PAUSE] Irreversible action intercepted -> awaiting HITL.');
          }
        }
        renderSimHarness(container);
      });
    });
    var approve = document.getElementById('hitl-approve');
    var deny = document.getElementById('hitl-deny');
    if (approve) approve.addEventListener('click', function () {
      h.pendingGate = null;
      h.logs.push(zh ? '[APPROVED] 人工放行 → 在隔离沙箱内完成执行并写入审计 Trace ✓' : '[APPROVED] Executed inside sandbox & recorded audit trace ✓');
      renderSimHarness(container);
    });
    if (deny) deny.addEventListener('click', function () {
      h.pendingGate = null;
      h.logs.push(zh ? '[DENIED] 人工拒绝 → 动作取消，原文件与仓库完好无损，Agent 安全降级汇报 ✓' : '[DENIED] Action cancelled safely; workspace untouched ✓');
      renderSimHarness(container);
    });
    document.getElementById('h-clear').addEventListener('click', function () {
      h.logs = []; h.pendingGate = null; renderSimHarness(container);
    });
  }

  // Simulator 04: Multi-Agent Topology Comparator
  function renderSimMulti(container) {
    var zh = state.lang === 'zh';
    var topos = {
      single: {
        name: zh ? '单 Agent（默认首选）' : 'Single Agent (Default)',
        latency: 28, cost: 25, reliability: 82,
        bestFor: zh ? '80% 日常任务：步骤清晰、上下文装得下、工具少于 10 个。' : '80% of tasks: clean scope, <10 tools, fits comfortably in one context.',
        nodes: ['USER', 'SINGLE AGENT', 'TOOLS', 'OUTPUT']
      },
      router: {
        name: zh ? 'Router 分诊路由' : 'Router Triage',
        latency: 35, cost: 34, reliability: 90,
        bestFor: zh ? '客服/工单分流：先轻量分类，再交给对应垂类专家，提示词互不打架。' : 'Support triage: cheap classifier routes to focused specialists without conflicting rules.',
        nodes: ['ROUTER', 'EXPERT A', 'EXPERT B', 'OUTPUT']
      },
      supervisor: {
        name: zh ? 'Supervisor 主管并行派单' : 'Supervisor-Workers',
        latency: 52, cost: 64, reliability: 92,
        bestFor: zh ? '深度调研/大型代码库：子 Agent 在独立上下文吃掉搜索噪音，只回报精炼结论。' : 'Deep research / large repos: subagents absorb search noise and return structured findings.',
        nodes: ['SUPERVISOR', 'WORKER 1', 'WORKER 2', 'SYNTHESIS']
      },
      eval: {
        name: zh ? 'Evaluator-Optimizer 生成评审闭环' : 'Evaluator-Optimizer',
        latency: 66, cost: 68, reliability: 96,
        bestFor: zh ? '高质内容/合规文档/代码修复：独立挑刺员按清单验收，不通过打回重写。' : 'High-stakes writing/code: independent reviewer grades against rubric and loops until pass.',
        nodes: ['GENERATOR', 'REVIEWER', 'PASS / RETRY', 'FINAL']
      },
      swarm: {
        name: zh ? '❌ 反面教材：自由角色群聊' : '❌ Anti-Pattern: Free Group Chat',
        latency: 95, cost: 94, reliability: 34,
        bestFor: zh ? '不推荐生产使用：4 个角色反复礼貌客套，延迟与账单飙升且状态漂移。' : 'Avoid in production: chatty personas burn tokens on pleasantries and lose track of goals.',
        nodes: ['PM CHAT', 'DEV CHAT', 'QA CHAT', 'DRIFT!']
      }
    };
    var cur = topos[state.simMulti.topo] || topos.supervisor;

    var html = '<div class="sim-controls"><div class="sim-btn-group">';
    Object.keys(topos).forEach(function (k) {
      html += '<button type="button" class="mini-btn' + (state.simMulti.topo === k ? ' mini-btn--brand' : '') + '" data-topo="' + k + '">' + esc(topos[k].name) + '</button>';
    });
    html += '</div></div>';

    html += '<div class="sim-stage-grid">';
    html += '<div class="sim-canvas"><svg class="loop-svg" viewBox="0 0 540 160" role="img" aria-label="Topology diagram">';
    html += '<path class="loop-flow" d="M 85 80 L 455 80"/>';
    cur.nodes.forEach(function (label, i) {
      var x = 20 + i * 130;
      var cls = state.simMulti.topo === 'swarm' ? 'sim-node is-error' : 'sim-node is-active';
      html += '<g class="' + cls + '"><rect x="' + x + '" y="52" width="110" height="56" rx="8"/>';
      html += '<text class="node-code" x="' + (x + 55) + '" y="74" text-anchor="middle">NODE 0' + (i + 1) + '</text>';
      html += '<text x="' + (x + 55) + '" y="94" text-anchor="middle">' + esc(label) + '</text></g>';
    });
    html += '</svg></div>';

    html += '<div class="sim-readout">';
    html += '<h3>' + esc(cur.name) + '</h3>';
    html += '<p>' + esc(cur.bestFor) + '</p>';
    html += '<div class="topo-metrics">';
    html += '<div class="bar-row"><span>' + (zh ? '耗时延迟' : 'Latency') + '</span><div class="bar-track"><div class="bar-fill" style="width:' + cur.latency + '%;background:' + (cur.latency > 75 ? 'var(--danger)' : 'var(--c3)') + '"></div></div><span>' + cur.latency + '%</span></div>';
    html += '<div class="bar-row"><span>' + (zh ? 'Token 成本' : 'Token Cost') + '</span><div class="bar-track"><div class="bar-fill" style="width:' + cur.cost + '%;background:' + (cur.cost > 75 ? 'var(--danger)' : 'var(--brand)') + '"></div></div><span>' + cur.cost + '%</span></div>';
    html += '<div class="bar-row"><span>' + (zh ? '结果可靠度' : 'Reliability') + '</span><div class="bar-track"><div class="bar-fill" style="width:' + cur.reliability + '%;background:' + (cur.reliability < 50 ? 'var(--danger)' : 'var(--c1)') + '"></div></div><span>' + cur.reliability + '%</span></div>';
    html += '</div></div></div>';

    container.innerHTML = html;
    container.querySelectorAll('[data-topo]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.simMulti.topo = btn.getAttribute('data-topo');
        renderSimMulti(container);
      });
    });
  }

  /* ---------- Render Video Hub ---------- */
  function renderVideoCardHTML(v) {
    var zh = state.lang === 'zh';
    var badgeCls = v.isOriginalSlot ? 'platform-badge--orig' : (v.platform === 'youtube' ? 'platform-badge--yt' : 'platform-badge--bili');
    var badgeText = v.isOriginalSlot
      ? (zh ? 'Agentrib 原创' : 'Agentrib Original')
      : (v.platform === 'youtube' ? 'YouTube' : String(v.platform || 'Video'));
    var stageNum = v.stageId.replace('stage-', '');
    var typeHint = v.linkType === 'direct'
      ? (zh ? '直达视频' : 'Direct Video')
      : (v.linkType === 'original-slot' ? (zh ? '官方频道' : 'Official Channel') : (zh ? '精选合集' : 'Curated Track'));

    return '<a class="vcard' + (v.isOriginalSlot ? ' vcard--original' : '') + '" href="' + esc(v.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<div><div class="vcard__top">' +
      '<span class="platform-badge ' + badgeCls + '">' + esc(badgeText) + '</span>' +
      '<span class="tag-chip">STAGE ' + esc(stageNum) + ' · ' + esc(typeHint) + '</span>' +
      '</div>' +
      '<h3 class="vcard__title">' + esc(L(v.title)) + '</h3>' +
      '<p class="vcard__desc">' + esc(L(v.keyTakeaway)) + '</p></div>' +
      '<div class="vcard__foot"><span>' + esc(v.creator) + ' · ' + esc(v.duration) + '</span><span class="vcard__cta">' + (zh ? '去观看 ↗' : 'Watch ↗') + '</span></div>' +
      '</a>';
  }

  function renderVideos() {
    var zh = state.lang === 'zh';
    var ch = DATA.videos.originalChannel;
    var banner = document.getElementById('channel-banner');
    if (banner) {
      banner.innerHTML = '<div><div class="panel-k">ORIGINAL VIDEO CHANNEL · ' + esc(ch.handle) + '</div>' +
        '<h3 class="channel-banner__title">' + esc(L(ch.name)) + '</h3>' +
        '<p class="channel-banner__desc">' + esc(L(ch.desc)) + '</p></div>' +
        '<a class="btn btn--main" href="' + esc(ch.url) + '" target="_blank" rel="noopener noreferrer">' + (zh ? '前往原创视频频道 ↗' : 'Visit Original Channel ↗') + '</a>';
    }

    var pf = document.getElementById('video-platform-filters');
    if (pf) {
      var opts = [
        ['all', zh ? '全部视频' : 'All Videos'],
        ['original', zh ? 'Agentrib 原创' : 'Agentrib Original'],
        ['youtube', 'YouTube']
      ];
      pf.innerHTML = opts.map(function (o) {
        return '<button type="button" class="filter-pill' + (state.videoFilter === o[0] ? ' is-active' : '') + '" data-vf="' + o[0] + '">' + esc(o[1]) + '</button>';
      }).join('');
      pf.querySelectorAll('[data-vf]').forEach(function (b) {
        b.addEventListener('click', function () { state.videoFilter = b.getAttribute('data-vf'); renderVideos(); });
      });
    }

    var sel = document.getElementById('video-stage-select');
    if (sel) {
      var sHtml = '<option value="all">' + (zh ? '全部 9 个阶段' : 'All 9 Stages') + '</option>';
      DATA.roadmap.stages.forEach(function (s) {
        sHtml += '<option value="' + esc(s.id) + '"' + (state.videoStage === s.id ? ' selected' : '') + '>Stage ' + esc(s.index) + ' · ' + esc(L(s.title).split('：')[0].split(':')[0]) + '</option>';
      });
      sel.innerHTML = sHtml;
    }

    var grid = document.getElementById('video-grid');
    if (!grid) return;
    var list = DATA.videos.videos.filter(function (v) {
      if (state.videoStage !== 'all' && v.stageId !== state.videoStage) return false;
      if (state.videoFilter === 'original') return !!v.isOriginalSlot;
      if (state.videoFilter === 'youtube') return v.platform === 'youtube';
      return true;
    });
    grid.innerHTML = list.map(renderVideoCardHTML).join('') || '<p style="color:var(--fg-2)">' + (zh ? '当前筛选下暂无视频。' : 'No videos match this filter.') + '</p>';
  }

  /* ---------- Render Project Ladder ---------- */
  function renderProjects() {
    var zh = state.lang === 'zh';
    var ph = document.getElementById('projects-philosophy');
    if (ph) ph.textContent = L(DATA.projects.philosophy);
    var grid = document.getElementById('project-grid');
    if (!grid) return;
    grid.innerHTML = DATA.projects.levels.map(function (lv) {
      var flow = L(lv.logicFlow).map(function (step, i) {
        return '<span class="flow-step">' + esc(step) + '</span>' + (i < L(lv.logicFlow).length - 1 ? '<span class="flow-arr">→</span>' : '');
      }).join('');
      var checks = L(lv.acceptanceChecks).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
      return '<article class="pcard">' +
        '<div class="pcard__head"><span class="pcard__lvl">' + esc(lv.level) + ' · ' + esc(lv.stageRef.toUpperCase()) + '</span><span class="tag-chip">' + esc(L(lv.difficulty)) + '</span></div>' +
        '<h3 class="pcard__title">' + esc(L(lv.title)) + '</h3>' +
        '<p class="pcard__goal">' + esc(L(lv.goal)) + '</p>' +
        '<div class="flow-strip">' + flow + '</div>' +
        '<div style="font-size:13px;color:var(--fg-1)"><strong>' + (zh ? '零代码先体验：' : 'Try no-code first: ') + '</strong>' + esc(L(lv.noCodePath)) + '</div>' +
        '<div><div class="panel-k">' + (zh ? '可观察验收清单（不考语法）' : 'OBSERVABLE ACCEPTANCE CHECKS') + '</div><ul class="pcard__checks">' + checks + '</ul></div>' +
        '<div class="pcard__actions">' +
        '<button type="button" class="btn btn--main" data-copy-proj="' + esc(lv.id) + '">' + (zh ? '复制「指挥 AI 构建蓝图 Prompt」' : 'Copy AI Build Blueprint Prompt') + '</button>' +
        '</div></article>';
    }).join('');

    grid.querySelectorAll('[data-copy-proj]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lv = DATA.projects.levels.find(function (x) { return x.id === btn.getAttribute('data-copy-proj'); });
        if (lv) copyText(L(lv.aiBuildPrompt));
      });
    });
  }

  /* ---------- Render Tech Radar ---------- */
  function renderRadar() {
    var zh = state.lang === 'zh';
    var meta = document.getElementById('radar-meta');
    if (meta) meta.textContent = 'ROADMAP v' + DATA.radar.roadmapVersion + ' · UPDATED ' + DATA.radar.updatedAt;

    var ringsEl = document.getElementById('radar-rings');
    if (ringsEl) {
      var ringKeys = ['all', 'adopt', 'trial', 'assess', 'hold'];
      ringsEl.innerHTML = ringKeys.map(function (rk) {
        var label = rk === 'all' ? (zh ? '全部雷达项' : 'All Rings') : L(DATA.radar.ringMeta[rk].label);
        return '<button type="button" class="filter-pill' + (state.radarRing === rk ? ' is-active' : '') + '" data-ring="' + rk + '">' + esc(label) + '</button>';
      }).join('');
      ringsEl.querySelectorAll('[data-ring]').forEach(function (b) {
        b.addEventListener('click', function () { state.radarRing = b.getAttribute('data-ring'); renderRadar(); });
      });
    }

    var qGrid = document.getElementById('radar-quad-grid');
    if (qGrid) {
      var items = DATA.radar.quadrants.filter(function (q) { return state.radarRing === 'all' || q.ring === state.radarRing; });
      qGrid.innerHTML = items.map(function (q) {
        return '<div class="rcard"><div class="rcard__top"><span class="ring-badge ring-badge--' + esc(q.ring) + '">' + esc(q.ring) + '</span><span class="tag-chip">' + esc(q.tag) + '</span></div>' +
          '<h4>' + esc(L(q.name)) + '</h4><p>' + esc(L(q.summary)) + '</p></div>';
      }).join('');
    }

    var feedEl = document.getElementById('radar-feed');
    if (feedEl) {
      feedEl.innerHTML = DATA.radar.feed.slice(0, 12).map(function (f) {
        return '<a class="feed-item" href="' + esc(f.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<div><div class="feed-item__meta">' + esc(f.date) + ' · ' + esc(f.source) + ' · ' + esc(f.tag) + '</div>' +
          '<h4 class="feed-item__title">' + esc(L(f.title)) + '</h4>' +
          '<p class="feed-item__desc">' + esc(L(f.summary)) + '</p></div>' +
          '<span class="feed-item__arrow" aria-hidden="true">↗</span></a>';
      }).join('');
    }
  }

  /* ---------- Lightbox ---------- */
  function openLightbox(title, src) {
    var lb = document.getElementById('lightbox');
    document.getElementById('lightbox-title').textContent = title;
    document.getElementById('lightbox-stage').innerHTML = '<img src="' + esc(src) + '" alt="' + esc(title) + '">';
    lb.hidden = false;
  }
  function closeLightbox() {
    var lb = document.getElementById('lightbox');
    if (lb) lb.hidden = true;
  }

  /* ---------- Render Everything ---------- */
  function renderAll() {
    applyStaticUI();
    syncHomeLinks();
    updateProgressUI();
    renderPersonaBar();
    renderRoadmapBoard();
    renderStageRail();
    renderStageCard();
    renderSimTabs();
    renderSimulator();
    renderVideos();
    renderProjects();
    renderRadar();
  }

  /* ---------- Global Bindings ---------- */
  document.getElementById('theme-toggle').addEventListener('click', function () {
    setTheme(state.theme === 'light' ? 'dark' : 'light');
  });
  document.getElementById('lang-zh').addEventListener('click', function () { setLang('zh'); });
  document.getElementById('lang-en').addEventListener('click', function () { setLang('en'); });

  var menuBtn = document.getElementById('nav-menu-btn');
  var drawer = document.getElementById('nav-drawer');
  menuBtn.addEventListener('click', function () {
    var open = !drawer.classList.contains('is-open');
    drawer.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  drawer.addEventListener('click', function (e) {
    if (e.target && e.target.tagName === 'A') {
      drawer.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  document.querySelectorAll('.sim-tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.activeSim = btn.getAttribute('data-sim');
      renderSimTabs();
      renderSimulator();
    });
  });

  document.getElementById('video-stage-select').addEventListener('change', function (e) {
    state.videoStage = e.target.value;
    renderVideos();
  });

  // Progress export/import/reset
  document.getElementById('btn-export-progress').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), progress: state.progress }, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'hello-agentrib-progress.json';
    a.click();
    URL.revokeObjectURL(a.href);
    showToast(state.lang === 'zh' ? '已导出学习进度 JSON ✓' : 'Progress JSON exported ✓');
  });
  document.getElementById('btn-import-progress').addEventListener('click', function () {
    document.getElementById('input-import-progress').click();
  });
  document.getElementById('input-import-progress').addEventListener('change', function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result));
        state.progress = parsed.progress || parsed || {};
        saveProgress();
        renderAll();
        showToast(state.lang === 'zh' ? '已恢复学习进度 ✓' : 'Progress restored ✓');
      } catch (err) {
        showToast(state.lang === 'zh' ? 'JSON 格式有误' : 'Invalid JSON file');
      }
    };
    reader.readAsText(file);
  });
  document.getElementById('btn-reset-progress').addEventListener('click', function () {
    state.progress = {};
    saveProgress();
    renderAll();
    showToast(state.lang === 'zh' ? '进度已重置' : 'Progress reset');
  });

  // Lightbox bindings
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-backdrop').addEventListener('click', closeLightbox);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });

  // Scroll progress bar
  var topNav = document.getElementById('top-nav');
  var scrollBar = document.getElementById('nav-scroll-progress');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (topNav) topNav.classList.toggle('is-scrolled', y > 8);
    if (scrollBar) {
      var total = document.documentElement.scrollHeight - window.innerHeight;
      scrollBar.style.setProperty('--p', (total > 0 ? Math.min(100, (y / total) * 100) : 0) + '%');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  renderAll();
})();
