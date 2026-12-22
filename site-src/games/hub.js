(function () {
  var SDK = window.AgentribGameSDK;
  var DATA = window.__AGENTRIB_GAMES_DATA__;
  if (!SDK || !DATA) return;

  var lang = SDK.getLang();
  var theme = SDK.getTheme();

  function L(v) {
    if (typeof v === 'string') return v;
    if (!v) return '';
    return v[lang] !== undefined ? v[lang] : (v.zh || v.en || '');
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function render() {
    var zh = lang === 'zh';
    var stats = SDK.getForgeStats(DATA.agentForge);

    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    document.title = zh
      ? 'Agentrib 游戏工坊｜玩游戏学 AI Agent 并亲手造出 AI'
      : 'Agentrib Game Arcade｜Learn & Build AI Agents by Playing';

    document.getElementById('hub-nav-sub').textContent = zh ? '游戏工坊' : 'Game Arcade';
    document.getElementById('hub-back-btn').textContent = zh ? '← 返回路线' : '← Roadmap';
    document.getElementById('hub-star-pill').textContent = '★ ' + stats.earnedStars + ' / ' + stats.totalStars;
    document.getElementById('hub-h1').textContent = zh ? '玩游戏学 AI，亲手装配并造出你的 Agent。' : 'Learn AI by Playing. Assemble & Ship Your Own Agent.';
    document.getElementById('hub-sub').textContent = L(DATA.registry.hubSubtitle);
    document.getElementById('cta-play').textContent = zh ? '▶ 立即开玩《Agent 装配工坊》' : '▶ Play Agent Forge Now';
    document.getElementById('cta-sandbox').textContent = zh ? '⚡ 直接进「自由造 AI 沙盒」' : '⚡ Open Free AI Sandbox';
    document.getElementById('cta-card').textContent = zh ? '⬇ 下载架构师战绩卡 (SVG)' : '⬇ Download Architect Card (SVG)';
    document.getElementById('badge-heading').textContent = zh ? '闯关成就墙（' + stats.badges.length + ' / ' + DATA.agentForge.badges.length + '）' : 'Achievements (' + stats.badges.length + ' / ' + DATA.agentForge.badges.length + ')';
    document.getElementById('ext-heading').textContent = zh ? '开放式游戏卡带架构（支持随时上线新游戏）' : 'Pluggable Cartridge Architecture (Ready for New Games)';
    document.getElementById('ext-desc').textContent = zh
      ? '每款游戏独立运行在 titles/<slug>/ 目录，既支持原生 HTML5/SVG 装配解谜，也支持未来插入 Canvas 2D、Phaser、PixiJS 或 Godot HTML5 导出包，共用一套主题、存档与 BYOK 真模型底座。'
      : 'Each game lives in an isolated titles/<slug>/ folder — supporting pure HTML5/SVG, Canvas 2D, Phaser, PixiJS, or Godot HTML5 exports while sharing theme, progress, and BYOK LLM infrastructure.';
    document.getElementById('ft-learn').textContent = zh ? '返回学习路线' : 'Back to Roadmap';
    document.getElementById('ft-video').textContent = zh ? '原创视频频道' : 'Original Videos';

    document.getElementById('lang-zh').classList.toggle('on', zh);
    document.getElementById('lang-en').classList.toggle('on', !zh);

    // Game cards
    var grid = document.getElementById('game-grid');
    grid.innerHTML = DATA.registry.games.map(function (g) {
      var isLive = g.status === 'live';
      var feats = (L(g.features) || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
      var progressBadge = (isLive && g.id === 'agent-forge')
        ? '<span class="chip chip--ok">' + (zh ? '已通关 ' : 'Cleared ') + stats.passed + '/' + stats.totalLevels + ' · ★' + stats.earnedStars + '</span>'
        : '<span class="chip">' + esc(g.engine) + '</span>';

      var actions = isLive
        ? '<a class="btn btn--main" href="' + esc(g.path) + '">' + (zh ? '开始闯关 →' : 'Play Campaign →') + '</a>' +
          '<a class="btn btn--ghost" href="' + esc(g.path) + '?mode=sandbox">' + (zh ? '自由造 AI 沙盒' : 'AI Sandbox') + '</a>'
        : '<span class="chip">' + esc(L(g.badge)) + ' · ' + esc(g.engine) + '</span>';

      return '<article class="gcard ' + (isLive ? 'gcard--live' : 'gcard--soon') + '">' +
        '<div class="gcard__top">' +
        '<span class="chip ' + (isLive ? 'chip--live' : '') + '">' + esc(L(g.badge)) + '</span>' +
        progressBadge +
        '</div>' +
        '<h2>' + esc(L(g.title)) + '</h2>' +
        '<p>' + esc(L(g.tagline)) + '</p>' +
        '<ul class="gcard__list">' + feats + '</ul>' +
        '<div class="gcard__foot">' + actions + '</div>' +
        '</article>';
    }).join('');

    // Achievement wall
    var bGrid = document.getElementById('badge-grid');
    bGrid.innerHTML = DATA.agentForge.badges.map(function (b) {
      var on = stats.badges.indexOf(b.id) >= 0;
      return '<div class="bitem' + (on ? ' is-on' : '') + '"><span>' + (on ? '★' : '○') + '</span><span>' + esc(b.level.toUpperCase()) + ' · ' + esc(L(b.title)) + '</span></div>';
    }).join('');
  }

  document.getElementById('theme-toggle').addEventListener('click', function () {
    theme = SDK.setTheme(theme === 'light' ? 'dark' : 'light');
  });
  document.getElementById('lang-zh').addEventListener('click', function () { lang = SDK.setLang('zh'); render(); });
  document.getElementById('lang-en').addEventListener('click', function () { lang = SDK.setLang('en'); render(); });
  document.getElementById('cta-card').addEventListener('click', function () {
    SDK.downloadArchitectCardSvg({
      stats: SDK.getForgeStats(DATA.agentForge),
      allBadges: DATA.agentForge.badges,
      theme: theme,
      lang: lang
    });
  });

  render();
})();
