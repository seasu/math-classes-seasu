// 每次發布前依 AGENTS.md 遞增版本號。
(() => {
  const version = '1.29.0';
  const PROD_HOST = 'yaomi-teacher.github.io';
  const UMAMI_ID = '62985d3d-5543-409e-beed-da5ba14181d7';
  const CLARITY_ID = 'zr8ty0jubm';

  let isEmbedFrame = false;
  try {
    const params = new URLSearchParams(window.location.search);
    isEmbedFrame = params.get('embed') === '1' && window.parent && window.parent !== window;
  } catch (_) {}

  // 全站匿名事件追蹤（僅正式網域載入 Umami 與 Clarity；內嵌頁改轉交外層頁避免重複計次）
  const debugLog = [];
  const pending = [];
  const isProd = (() => {
    try { return window.location.hostname === PROD_HOST; } catch (_) { return false; }
  })();

  function flushPending() {
    if (!window.umami || typeof window.umami.track !== 'function') return;
    while (pending.length) {
      const item = pending.shift();
      try {
        if (item.data) window.umami.track(item.name, item.data);
        else window.umami.track(item.name);
      } catch (_) {}
    }
  }

  function track(name, data) {
    if (!name) return;
    const cleanName = String(name);
    const cleanData = data && typeof data === 'object' ? data : undefined;
    if (isEmbedFrame) {
      try {
        if (window.parent && window.parent.YaomiAnalytics && typeof window.parent.YaomiAnalytics.track === 'function') {
          window.parent.YaomiAnalytics.track(cleanName, cleanData);
          return;
        }
      } catch (_) {}
    }
    debugLog.push({ name: cleanName, data: cleanData || null, ts: Date.now() });
    if (debugLog.length > 100) debugLog.shift();
    if (!isProd) return;
    try {
      if (window.umami && typeof window.umami.track === 'function') {
        if (cleanData) window.umami.track(cleanName, cleanData);
        else window.umami.track(cleanName);
      } else {
        pending.push({ name: cleanName, data: cleanData });
        if (pending.length > 50) pending.shift();
      }
    } catch (_) {}
    try {
      if (typeof window.clarity === 'function') window.clarity('event', cleanName);
    } catch (_) {}
  }

  window.YaomiAnalytics = {
    track,
    isProd,
    isEmbedFrame,
    _debugLog: debugLog
  };

  if (isProd && !isEmbedFrame) {
    try {
      if (!document.querySelector('script[data-website-id="' + UMAMI_ID + '"]')) {
        const u = document.createElement('script');
        u.defer = true;
        u.src = 'https://cloud.umami.is/script.js';
        u.setAttribute('data-website-id', UMAMI_ID);
        u.setAttribute('data-domains', PROD_HOST);
        u.addEventListener('load', flushPending);
        (document.head || document.documentElement).appendChild(u);
      }
    } catch (_) {}

    try {
      if (typeof window.clarity !== 'function') {
        (function (c, l, a, r, i, t, y) {
          c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
          t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
          y = l.getElementsByTagName(r)[0];
          if (y && y.parentNode) y.parentNode.insertBefore(t, y);
          else (l.head || l.documentElement).appendChild(t);
        })(window, document, 'clarity', 'script', CLARITY_ID);
      }
    } catch (_) {}
  }

  // 校園 modal 內嵌頁不顯示版本角標，避免「框中框」干擾
  if (isEmbedFrame) return;

  const badge = document.createElement('small');
  badge.id = 'site-version';
  badge.textContent = 'v' + version;
  badge.setAttribute('aria-label', '網站版本 ' + version);
  badge.style.cssText = `
    position: fixed;
    right: max(4px, env(safe-area-inset-right));
    bottom: max(2px, env(safe-area-inset-bottom));
    z-index: 2147483647;
    padding: 1px 5px;
    border-radius: 0;
    background: #fffaf0;
    color: #674423;
    font: 600 11px/1.4 system-ui, sans-serif;
    pointer-events: none;
    user-select: none;
  `;
  document.body.append(badge);
})();
