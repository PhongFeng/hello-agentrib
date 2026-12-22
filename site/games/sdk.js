(function () {
  var THEME_KEY = 'agentrib:theme';
  var LANG_KEY = 'agentrib:lang';
  var BYOK_KEY = 'agentrib:byok-config';

  function getTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    return document.documentElement.getAttribute('data-theme') || 'light';
  }

  function setTheme(theme) {
    var t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', t === 'dark' ? '#000000' : '#FFFFFF');
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    return t;
  }

  function getLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'zh';
    return /^zh/i.test(nav) ? 'zh' : 'en';
  }

  function setLang(lang) {
    var l = lang === 'en' ? 'en' : 'zh';
    document.documentElement.lang = l === 'en' ? 'en' : 'zh-CN';
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    return l;
  }

  function loadProgress(gameId) {
    try {
      var raw = localStorage.getItem('agentrib:game:' + gameId);
      return raw ? JSON.parse(raw) : { levels: {}, badges: [] };
    } catch (e) {
      return { levels: {}, badges: [] };
    }
  }

  function saveProgress(gameId, data) {
    try { localStorage.setItem('agentrib:game:' + gameId, JSON.stringify(data)); } catch (e) {}
  }

  function resetProgress(gameId) {
    try { localStorage.removeItem('agentrib:game:' + gameId); } catch (e) {}
  }

  function getForgeStats(forgeData) {
    var prog = loadProgress('agent-forge');
    var levels = (forgeData && forgeData.levels) || [];
    var totalStars = levels.length * 3;
    var earnedStars = 0;
    var passed = 0;
    levels.forEach(function (lv) {
      var st = prog.levels && prog.levels[lv.id];
      if (st && st.passed) {
        passed++;
        earnedStars += Math.min(3, Number(st.stars) || 0);
      }
    });
    return {
      passed: passed,
      totalLevels: levels.length,
      earnedStars: earnedStars,
      totalStars: totalStars,
      badges: Array.isArray(prog.badges) ? prog.badges : []
    };
  }

  /* ---------- Safe Arithmetic Expression Parser (Zero eval) ---------- */
  function safeEvalMath(expr) {
    var s = String(expr || '').replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/');
    if (!s || !/^[0-9+\-*/().]+$/.test(s)) {
      throw new Error('InvalidExpression: only numbers and + - * / ( ) are allowed.');
    }
    var pos = 0;
    function peek() { return s[pos]; }
    function parseExpr() {
      var val = parseTerm();
      while (peek() === '+' || peek() === '-') {
        var op = s[pos++];
        var rhs = parseTerm();
        val = op === '+' ? val + rhs : val - rhs;
      }
      return val;
    }
    function parseTerm() {
      var val = parseFactor();
      while (peek() === '*' || peek() === '/') {
        var op = s[pos++];
        var rhs = parseFactor();
        if (op === '/') {
          if (rhs === 0) throw new Error('ZeroDivisionError: division by zero is undefined.');
          val = val / rhs;
        } else {
          val = val * rhs;
        }
      }
      return val;
    }
    function parseFactor() {
      if (peek() === '+') { pos++; return parseFactor(); }
      if (peek() === '-') { pos++; return -parseFactor(); }
      if (peek() === '(') {
        pos++;
        var inner = parseExpr();
        if (s[pos++] !== ')') throw new Error('SyntaxError: missing closing parenthesis.');
        return inner;
      }
      var start = pos;
      while (pos < s.length && /[0-9.]/.test(s[pos])) pos++;
      if (start === pos) throw new Error('SyntaxError: expected number.');
      var num = Number(s.slice(start, pos));
      if (!Number.isFinite(num)) throw new Error('SyntaxError: invalid number.');
      return num;
    }
    var out = parseExpr();
    if (pos !== s.length) throw new Error('SyntaxError: unexpected trailing characters.');
    return Math.round(out * 1e6) / 1e6;
  }

  /* ---------- Optional BYOK OpenAI-Compatible Client ---------- */
  function loadByokConfig() {
    try {
      var raw = localStorage.getItem(BYOK_KEY);
      return raw ? JSON.parse(raw) : { baseUrl: 'https://api.deepseek.com/v1', model: 'deepseek-chat', apiKey: '' };
    } catch (e) {
      return { baseUrl: 'https://api.deepseek.com/v1', model: 'deepseek-chat', apiKey: '' };
    }
  }

  function saveByokConfig(cfg) {
    try { localStorage.setItem(BYOK_KEY, JSON.stringify(cfg)); } catch (e) {}
  }

  function clearByokConfig() {
    try { localStorage.removeItem(BYOK_KEY); } catch (e) {}
  }

  async function runByokChatCompletion(cfg, messages) {
    var base = String(cfg.baseUrl || '').replace(/\/+$/, '');
    if (!/^https?:\/\//.test(base)) {
      throw new Error('INVALID_BASE_URL');
    }
    if (!cfg.apiKey) {
      throw new Error('MISSING_API_KEY');
    }
    var endpoint = /\/chat\/completions$/i.test(base) ? base : (base + '/chat/completions');
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 25000);
    try {
      var res = await fetch(endpoint, {
        method: 'POST',
        signal: ctrl.signal,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + cfg.apiKey
        },
        body: JSON.stringify({
          model: cfg.model || 'gpt-4o-mini',
          temperature: 0.2,
          messages: messages
        })
      });
      if (!res.ok) {
        var errText = '';
        try { errText = await res.text(); } catch (e) {}
        throw new Error('HTTP ' + res.status + ': ' + errText.slice(0, 180));
      }
      var data = await res.json();
      var msg = data && data.choices && data.choices[0] && data.choices[0].message;
      return {
        content: (msg && msg.content) || '',
        usage: data && data.usage ? data.usage : null
      };
    } catch (err) {
      if (err.name === 'AbortError') throw new Error('TIMEOUT');
      if (err instanceof TypeError) throw new Error('CORS_OR_NETWORK');
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  /* ---------- Shareable Agentrib SVG Architect Badge Card ---------- */
  function escXml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function downloadArchitectCardSvg(opts) {
    var dark = opts.theme === 'dark';
    var zh = opts.lang !== 'en';
    var stats = opts.stats;
    var allBadges = opts.allBadges || [];
    var bg = dark ? '#000000' : '#FFFFFF';
    var surface = dark ? '#0A0A0A' : '#F7F7F7';
    var line = dark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.14)';
    var ink0 = dark ? '#FFFFFF' : '#000000';
    var ink1 = dark ? '#A3A3A3' : '#4A4A4A';
    var brand = dark ? '#FF6B2B' : '#C23E0B';
    var brandCore = dark ? '#FF6B2B' : '#DF4F16';
    var c1 = dark ? '#2FD6A3' : '#0D7F5C';

    var rank = stats.passed >= 7
      ? (zh ? '生产级 AI Agent 架构师' : 'Production Agent Architect')
      : (stats.passed >= 4
        ? (zh ? '进阶 Agent 工程师' : 'Agent Systems Builder')
        : (zh ? 'AI Agent 见习装配师' : 'Agent Forge Apprentice'));

    var chips = '';
    allBadges.forEach(function (b, i) {
      var unlocked = stats.badges.indexOf(b.id) >= 0;
      var col = i % 4;
      var row = Math.floor(i / 4);
      var x = 40 + col * 202;
      var y = 236 + row * 56;
      var fill = unlocked ? (dark ? 'rgba(47,214,163,0.15)' : 'rgba(13,127,92,0.10)') : surface;
      var stroke = unlocked ? c1 : line;
      var txtColor = unlocked ? ink0 : ink1;
      var label = (unlocked ? '★ ' : '○ ') + (zh ? b.title.zh : b.title.en);
      chips += '<rect x="' + x + '" y="' + y + '" width="190" height="42" rx="8" fill="' + fill + '" stroke="' + stroke + '"/>';
      chips += '<text x="' + (x + 14) + '" y="' + (y + 26) + '" font-family="\'Inter\',\'PingFang SC\',\'Microsoft YaHei\',sans-serif" font-size="12.5" font-weight="600" fill="' + txtColor + '">' + escXml(label) + '</text>';
    });

    var svg = '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 400" width="880" height="400">\n' +
      '  <rect width="880" height="400" rx="16" fill="' + bg + '"/>\n' +
      '  <rect x="0.75" y="0.75" width="878.5" height="398.5" rx="15.25" fill="none" stroke="' + line + '" stroke-width="1.5"/>\n' +
      '  <g transform="translate(40,34) scale(0.5)">\n' +
      '    <path d="M24.5 9H34L18 55H8.5L24.5 9Z" fill="' + ink0 + '"/>\n' +
      '    <path d="M35.7 17H42.3L45.6 26.5H32.4L35.7 17Z" fill="' + ink0 + '"/>\n' +
      '    <path d="M30.8 31.25H47.2L50.5 40.75H27.5L30.8 31.25Z" fill="' + brandCore + '"/>\n' +
      '    <path d="M25.8 45.5H52.2L55.5 55H22.5L25.8 45.5Z" fill="' + ink0 + '"/>\n' +
      '  </g>\n' +
      '  <text x="84" y="55" font-family="\'JetBrains Mono\',monospace" font-size="12" font-weight="700" letter-spacing="1.2" fill="' + brand + '">AGENTRIB · AGENT FORGE ARCHITECT CARD</text>\n' +
      '  <text x="840" y="55" text-anchor="end" font-family="\'JetBrains Mono\',monospace" font-size="12" fill="' + ink1 + '">agentrib.com/learn/games/</text>\n' +
      '  <line x1="40" y1="80" x2="840" y2="80" stroke="' + line + '"/>\n' +
      '  <text x="40" y="132" font-family="\'Red Hat Display\',\'PingFang SC\',\'Microsoft YaHei\',sans-serif" font-size="30" font-weight="700" fill="' + ink0 + '">' + escXml(rank) + '</text>\n' +
      '  <text x="40" y="164" font-family="\'Inter\',\'PingFang SC\',\'Microsoft YaHei\',sans-serif" font-size="15" fill="' + ink1 + '">' + escXml(zh ? '在《Agent 装配工坊》中通过真实工程用例验收，掌握现代 AI Agent 架构与安全护栏' : 'Verified through adversarial evals in Agent Forge — mastering modern AI Agent architecture') + '</text>\n' +
      '  <rect x="40" y="186" width="250" height="34" rx="8" fill="' + surface + '" stroke="' + line + '"/>\n' +
      '  <text x="56" y="208" font-family="\'JetBrains Mono\',monospace" font-size="13" font-weight="700" fill="' + brand + '">' + escXml((zh ? '通关进度: ' : 'LEVELS: ') + stats.passed + ' / ' + stats.totalLevels + '   ★ ' + stats.earnedStars + ' / ' + stats.totalStars) + '</text>\n' +
      chips + '\n' +
      '  <text x="40" y="376" font-family="\'JetBrains Mono\',monospace" font-size="11.5" fill="' + ink1 + '">GENERATED ' + new Date().toISOString().slice(0, 10) + ' · HELLO AGENTRIB OPEN LEARNING HUB</text>\n' +
      '</svg>\n';

    var blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'agentrib-architect-card.svg';
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { if (onDone) onDone(); }, function () { fallbackCopy(text, onDone); });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    if (onDone) onDone();
  }

  window.AgentribGameSDK = {
    getTheme: getTheme,
    setTheme: setTheme,
    getLang: getLang,
    setLang: setLang,
    loadProgress: loadProgress,
    saveProgress: saveProgress,
    resetProgress: resetProgress,
    getForgeStats: getForgeStats,
    safeEvalMath: safeEvalMath,
    loadByokConfig: loadByokConfig,
    saveByokConfig: saveByokConfig,
    clearByokConfig: clearByokConfig,
    runByokChatCompletion: runByokChatCompletion,
    downloadArchitectCardSvg: downloadArchitectCardSvg,
    copyText: copyText
  };
})();
