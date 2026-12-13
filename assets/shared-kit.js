/* 可可數學探險學院｜共用工具套件（三花貓吉祥物、音效、彩帶、全站進度紀錄） */
(function (global) {
  'use strict';

  /* 1. 可愛向量三花貓角色（款式 D｜日系呆萌八字瀏海胖臉三花貓） */
  let _catSvgSeq = 0;
  function bearSVG(mood = 'happy', size = 96) {
    const uid = `catD_${++_catSvgSeq}`;
    const crown = mood === 'crown' ? `
      <g transform="translate(0, -1)">
        <path d="M36 22 L43 8 L50 18 L57 8 L64 22 Z" fill="#FBBF24" stroke="#B45309" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="43" cy="7" r="2.4" fill="#F43F5E"/>
        <circle cx="57" cy="7" r="2.4" fill="#38BDF8"/>
      </g>
    ` : '';

    const eyes = mood === 'cheer' || mood === 'crown' ? `
      <path d="M30 57 Q35 50 40 57" fill="none" stroke="#2D1B12" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M60 57 Q65 50 70 57" fill="none" stroke="#2D1B12" stroke-width="3.6" stroke-linecap="round"/>
    ` : `
      <circle cx="35" cy="56" r="3.8" fill="#2D1B12"/>
      <circle cx="65" cy="56" r="3.8" fill="#2D1B12"/>
      <circle cx="33.7" cy="54.6" r="1.4" fill="#FFFFFF"/>
      <circle cx="63.7" cy="54.6" r="1.4" fill="#FFFFFF"/>
    `;

    const mouth = mood === 'think' ? `
      <circle cx="50" cy="65" r="3.2" fill="none" stroke="#3B2314" stroke-width="2.6"/>
    ` : mood === 'cheer' || mood === 'crown' ? `
      <path d="M43 63 Q46.5 67 50 63 Q53.5 67 57 63" fill="none" stroke="#3B2314" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M46 65 Q50 73 54 65 Z" fill="#FB7185" stroke="#3B2314" stroke-width="2" stroke-linejoin="round"/>
    ` : `
      <path d="M43 63 Q46.5 68 50 63.5 Q53.5 68 57 63" fill="none" stroke="#3B2314" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
    `;

    const thinkBubble = mood === 'think' ? `
      <circle cx="88" cy="22" r="9" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
      <text x="88" y="26.5" text-anchor="middle" font-size="12" font-weight="900" fill="#B45309">?</text>
    ` : '';

    const sparkles = mood === 'cheer' || mood === 'crown' ? `
      <text x="4" y="22" font-size="13">✨</text>
      <text x="82" y="22" font-size="13">✨</text>
    ` : '';

    return `
      <svg viewBox="0 0 100 94" width="${size}" height="${Math.round(size * 0.94)}" class="mx-auto overflow-visible select-none">
        <defs>
          <clipPath id="${uid}">
            <rect x="13" y="27" width="74" height="58" rx="31"/>
          </clipPath>
        </defs>
        ${crown}
        <path d="M22 42 L24 20 Q26 16 31 19 L43 31 Z" fill="#EE8B28" stroke="#6B3A14" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M78 42 L76 20 Q74 16 69 19 L57 31 Z" fill="#462C20" stroke="#6B3A14" stroke-width="2.8" stroke-linejoin="round"/>
        <rect x="13" y="27" width="74" height="58" rx="31" fill="#FFFDF8"/>
        <g clip-path="url(#${uid})">
          <path d="M10 24 L50 24 Q46 43 10 47 Z" fill="#EE8B28"/>
          <path d="M90 24 L50 24 Q54 43 90 47 Z" fill="#462C20"/>
          <ellipse cx="18" cy="74" rx="10" ry="8" fill="#EE8B28" opacity="0.85"/>
        </g>
        <rect x="13" y="27" width="74" height="58" rx="31" fill="none" stroke="#6B3A14" stroke-width="2.8"/>
        <ellipse cx="26" cy="62" rx="5.8" ry="3.4" fill="#FDA4AF" opacity="0.72"/>
        <ellipse cx="74" cy="62" rx="5.8" ry="3.4" fill="#FDA4AF" opacity="0.72"/>
        ${eyes}
        <g stroke="#6B3A14" stroke-width="2" stroke-linecap="round">
          <line x1="9" y1="57" x2="17" y2="58"/>
          <line x1="9" y1="63" x2="17" y2="62.5"/>
          <line x1="91" y1="57" x2="83" y2="58"/>
          <line x1="91" y1="63" x2="83" y2="62.5"/>
        </g>
        <ellipse cx="50" cy="59.5" rx="2.8" ry="2" fill="#F472B6"/>
        ${mouth}
        ${thinkBubble}
        ${sparkles}
      </svg>
    `;
  }

  /* 2. Web Audio 合成音效引擎 */
  const SoundFX = (() => {
    let ctx = null;
    let enabled = true;

    try {
      const saved = localStorage.getItem('math_classes_sound');
      if (saved === 'off') enabled = false;
    } catch (_) {}

    function getCtx() {
      if (!enabled) return null;
      try {
        if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
          navigator.audioSession.type = 'playback';
        }
      } catch (_) {}
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
      return ctx;
    }

    function tone(freq, dur, type = 'sine', vol = 0.14, delay = 0) {
      const c = getCtx();
      if (!c) return;
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    return {
      isEnabled: () => enabled,
      toggle() {
        enabled = !enabled;
        try { localStorage.setItem('math_classes_sound', enabled ? 'on' : 'off'); } catch (_) {}
        if (enabled) this.click();
        return enabled;
      },
      click() { tone(620, 0.055, 'triangle', 0.1); },
      start() { [523.25, 659.25, 783.99].forEach((f, i) => tone(f, 0.12, 'triangle', 0.13, i * 0.06)); },
      pop(step = 0) { tone(430 + (step % 8) * 38, 0.075, 'sine', 0.12); },
      hint() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.14, 'sine', 0.08, i * 0.05)); },
      wrong() {
        tone(270, 0.13, 'triangle', 0.12, 0);
        tone(215, 0.18, 'triangle', 0.12, 0.11);
      },
      correct(combo = 1) {
        const lift = Math.min(combo - 1, 5) * 18;
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f + lift, 0.15, 'triangle', 0.14, i * 0.07));
      },
      victory() {
        [
          { f: 523.25, t: 0, d: 0.13 },
          { f: 659.25, t: 0.11, d: 0.13 },
          { f: 783.99, t: 0.22, d: 0.13 },
          { f: 1046.5, t: 0.34, d: 0.2 },
          { f: 987.77, t: 0.52, d: 0.13 },
          { f: 1046.5, t: 0.65, d: 0.52 },
          { f: 1318.5, t: 0.65, d: 0.52 }
        ].forEach(n => tone(n.f, n.d, 'triangle', 0.14, n.t));
      }
    };
  })();

  /* 3. 彩帶特效引擎 */
  function createConfetti(canvasId = 'confetti-canvas') {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return { launch() {} };
    const ctx = canvas.getContext('2d');
    let parts = [];
    let raf = null;
    const palette = ['#F59E0B', '#EA580C', '#10B981', '#06B6D4', '#F43F5E', '#FBBF24', '#3B82F6'];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      parts = parts.filter(p => p.life > 0 && p.y < canvas.height + 30);
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.26;
        p.vx *= 0.985;
        p.rot += p.vr;
        p.life -= 0.011;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.circle) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
        }
        ctx.restore();
      }
      raf = parts.length ? requestAnimationFrame(loop) : null;
    }

    return {
      launch(n = 60) {
        for (let i = 0; i < n; i++) {
          const ang = Math.random() * Math.PI * 0.8 + Math.PI * 0.1;
          const spd = 5 + Math.random() * 8.5;
          parts.push({
            x: canvas.width * (0.25 + Math.random() * 0.5),
            y: canvas.height * 0.36,
            vx: Math.cos(ang) * spd * (Math.random() < 0.5 ? -1 : 1),
            vy: -Math.sin(ang) * spd - 2,
            size: 6 + Math.random() * 6,
            color: palette[i % palette.length],
            rot: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.25,
            life: 1,
            circle: Math.random() < 0.35
          });
        }
        if (!raf) loop();
      }
    };
  }

  function floatToast(text, anchorEl, color = '#059669') {
    const el = document.createElement('div');
    el.className = 'floating-score text-lg sm:text-xl';
    el.style.color = color;
    el.textContent = text;
    const r = anchorEl
      ? anchorEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0 };
    el.style.left = `${Math.min(window.innerWidth - 130, Math.max(20, r.left + r.width / 2 - 42))}px`;
    el.style.top = `${Math.max(40, r.top - 12)}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1050);
  }

  /* 4. 全站學習進度儲存 (localStorage) */
  const STORAGE_KEY = 'yaomi_math_classes_progress_v1';
  const ProgressStore = {
    loadAll() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      } catch (_) {
        return {};
      }
    },
    getUnit(unitId) {
      const all = this.loadAll();
      return all[unitId] || { solvedIds: [], total: 0, completed: false, score: 0 };
    },
    saveUnit(unitId, data) {
      try {
        const all = this.loadAll();
        all[unitId] = {
          solvedIds: data.solvedIds || [],
          total: data.total || 0,
          completed: !!data.completed,
          score: data.score || 0,
          updatedAt: Date.now()
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      } catch (_) {}
    },
    clearAll() {
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
    }
  };

  /* 5. 數學分數與小數解析比對工具 */
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { const t = a % b; a = b; b = t; }
    return a || 1;
  }

  function parseMathAnswer(raw) {
    const s = String(raw || '').trim().replace(/\s+/g, '');
    if (!s) return null;
    if (s.includes('/')) {
      const parts = s.split('/');
      if (parts.length !== 2) return null;
      const n = Number(parts[0]), d = Number(parts[1]);
      if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) return null;
      return { kind: 'frac', n, d, value: n / d };
    }
    const num = Number(s);
    if (Number.isNaN(num)) return null;
    return { kind: 'num', value: num };
  }

  function checkMathMatch(raw, expected, options = {}) {
    const parsed = parseMathAnswer(raw);
    if (!parsed) return { ok: false, reason: 'empty' };

    if (typeof expected === 'string' && expected.includes('/')) {
      const [en, ed] = expected.split('/').map(Number);
      if (parsed.kind !== 'frac') {
        if (Math.abs(parsed.value - en / ed) < 1e-6 && !options.requireFraction) {
          return { ok: true };
        }
        return { ok: false, reason: 'format_frac' };
      }
      if (options.requireSimplified) {
        if (parsed.n * ed === en * parsed.d) {
          if (gcd(parsed.n, parsed.d) !== 1) {
            return { ok: false, reason: 'not_simplified' };
          }
          return { ok: true };
        }
        return { ok: false, reason: 'wrong' };
      }
      return { ok: parsed.n * ed === en * parsed.d, reason: 'wrong' };
    }

    const expNum = Number(expected);
    return { ok: Math.abs(parsed.value - expNum) < 1e-6, reason: 'wrong' };
  }

  /* 6. 國小標準上下式分數與帶分數格式化工具（不破壞既有 HTML 標籤） */
  function formatFractions(input) {
    if (input === null || input === undefined) return '';
    const str = String(input);
    if (!str.includes('/')) return str;
    return str.split(/(<[^>]+>)/g).map(part => {
      if (!part || part.startsWith('<')) return part;
      // 先處理帶分數：「2 又 1/4」或「□ 又 2/3」→ 整數位於上下式分數左側正中央
      let out = part.replace(/(\d+|□)\s*又\s*(\d+|□)\s*\/\s*(\d+|□)/g, (_, w, n, d) =>
        `<span class="math-mixed"><span class="math-mixed-whole">${w}</span><span class="math-frac"><span class="math-frac-num">${n}</span><span class="math-frac-den">${d}</span></span></span>`
      );
      // 再處理一般分數與假分數（含分子或分母帶括號算式，如「2/5」、「3 / (4×2)」、「(2×3)/7」、「□/9」）→ 分子在上、分母在下
      out = out.replace(/(\([^()/]+\)|\d+|□)\s*\/\s*(\([^()/]+\)|\d+|□)/g, (_, n, d) => {
        const cleanN = n.startsWith('(') && n.endsWith(')') ? n.slice(1, -1).trim() : n;
        const cleanD = d.startsWith('(') && d.endsWith(')') ? d.slice(1, -1).trim() : d;
        return `<span class="math-frac"><span class="math-frac-num">${cleanN}</span><span class="math-frac-den">${cleanD}</span></span>`;
      });
      return out;
    }).join('');
  }

  /* 7. 童話村莊與城外原野背景音樂合成器（純 Web Audio API、零外部音檔、雙曲目＋追逐動態節奏） */
  const VillageBGM = (function () {
    const BGM_KEY = 'yaomi_village_bgm_v1';
    const STEP_KEYS = {
      village: 'yaomi_village_bgm_step_v1',
      wilds: 'yaomi_wilds_bgm_step_v1'
    };
    let enabled = true;
    try {
      const saved = localStorage.getItem(BGM_KEY);
      if (saved === '0') enabled = false;
    } catch (_) {}

    let ctx = null;
    let master = null;
    let noiseBuffer = null;
    let masterVol = 0.24;
    let timer = null;
    let track = 'village';
    let intensity = 'normal'; // 'normal' | 'chase'（僅城外原野生效）
    let step = 0;
    let playing = false;
    let armed = false;

    const NOTE = {
      E2: 82.41, F2: 87.31, G2: 98.00, A2: 110.00, Bb2: 116.54, B2: 123.47,
      C3: 130.81, Cs3: 138.59, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, Bb3: 233.08, B3: 246.94,
      C4: 261.63, Cs4: 277.18, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, Bb4: 466.16, B4: 493.88,
      C5: 523.25, Cs5: 554.37, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, Bb5: 932.33, B5: 987.77,
      C6: 1046.50
    };

    // 曲目一：8 小節（64 步）輕快 C 大調五聲童話小鎮旋律
    const VILLAGE_MELODY = [
      'E5', null, 'G5', null, 'A5', null, 'G5', 'E5',
      'C5', null, 'D5', 'E5', 'G5', null, null, null,
      'F5', null, 'A5', null, 'G5', null, 'E5', 'D5',
      'C5', null, 'D5', null, 'E5', null, null, null,
      'G5', null, 'E5', 'G5', 'A5', null, 'C6', null,
      'A5', null, 'G5', 'E5', 'D5', null, 'C5', null,
      'D5', 'E5', 'F5', null, 'G5', null, 'E5', 'D5',
      'C5', null, 'E5', 'G5', 'C5', null, null, null
    ];
    const VILLAGE_CHORDS = [
      ['C4', 'E4', 'G4', 'E4'],
      ['A3', 'C4', 'E4', 'C4'],
      ['F3', 'A3', 'C4', 'A3'],
      ['G3', 'B4', 'D4', 'G4'],
      ['C4', 'E4', 'G4', 'E4'],
      ['A3', 'C4', 'E4', 'C4'],
      ['F3', 'A3', 'G3', 'D4'],
      ['C4', 'E4', 'G4', 'C4']
    ];
    const VILLAGE_BASS = ['C3', 'A3', 'F3', 'G3', 'C3', 'A3', 'F3', 'C3'];

    // 曲目二：16 小節（128 步）D 小調輕快緊張冒險配樂（A 段叢林探索 + B 段熱血衝刺）
    const WILDS_MELODY = [
      // A 段（Bars 0-7）：輕快跳躍又帶危機感
      'D5', null, 'F5', 'E5', 'D5', 'A4', 'D5', 'E5',
      'F5', null, 'E5', 'D5', 'A4', null, null, 'A4',
      'Bb4', null, 'D5', 'C5', 'Bb4', 'F4', 'Bb4', 'C5',
      'C5', null, 'E5', 'D5', 'C5', null, 'G4', null,
      'D5', null, 'F5', 'G5', 'A5', null, 'G5', 'F5',
      'G5', null, 'F5', 'E5', 'D5', null, 'Bb4', null,
      'E5', null, 'Cs5', 'E5', 'G5', null, 'F5', 'E5',
      'D5', null, 'A4', 'D5', 'D5', null, null, null,
      // B 段（Bars 8-15）：昂揚冒險副歌與緊湊爬升
      'A5', null, 'F5', 'G5', 'A5', null, 'C6', 'A5',
      'G5', null, 'E5', 'F5', 'G5', null, 'E5', 'C5',
      'D5', null, 'G5', 'F5', 'G5', null, 'Bb5', 'G5',
      'A5', null, 'G5', 'F5', 'E5', null, 'Cs5', null,
      'F5', null, 'D5', 'E5', 'F5', 'G5', 'A5', 'F5',
      'G5', null, 'E5', 'F5', 'G5', 'A5', 'G5', 'E5',
      'A5', 'G5', 'F5', 'E5', 'Cs5', 'E5', 'G5', 'A5',
      'D5', null, 'F5', 'A5', 'D5', null, null, null
    ];
    const WILDS_ARP = [
      ['D4', 'F4', 'A4', 'F4'],
      ['D4', 'F4', 'A4', 'F4'],
      ['Bb3', 'D4', 'F4', 'D4'],
      ['C4', 'E4', 'G4', 'E4'],
      ['D4', 'F4', 'A4', 'F4'],
      ['G3', 'Bb3', 'D4', 'Bb3'],
      ['A3', 'Cs4', 'E4', 'G4'],
      ['D4', 'F4', 'A4', 'D4'],
      ['F4', 'A4', 'C5', 'A4'],
      ['E4', 'G4', 'C5', 'G4'],
      ['G4', 'Bb4', 'D5', 'Bb4'],
      ['E4', 'G4', 'A4', 'Cs5'],
      ['D4', 'F4', 'Bb4', 'F4'],
      ['E4', 'G4', 'C5', 'G4'],
      ['A3', 'Cs4', 'E4', 'G4'],
      ['D4', 'F4', 'A4', 'D5']
    ];
    const WILDS_BASS = [
      ['D3', 'D3', 'A2', 'D3', 'F3', 'D3', 'A2', 'C3'],
      ['D3', 'D3', 'A2', 'D3', 'F3', 'E3', 'D3', 'C3'],
      ['Bb2', 'Bb2', 'F2', 'Bb2', 'D3', 'Bb2', 'F2', 'Bb2'],
      ['C3', 'C3', 'G2', 'C3', 'E3', 'C3', 'G2', 'C3'],
      ['D3', 'D3', 'A2', 'D3', 'F3', 'D3', 'A2', 'D3'],
      ['G2', 'G2', 'D3', 'G2', 'Bb2', 'G2', 'D3', 'G2'],
      ['A2', 'A2', 'E2', 'A2', 'Cs3', 'A2', 'E2', 'G2'],
      ['D3', 'D3', 'A2', 'D3', 'D3', 'A2', 'D3', null],
      ['F2', 'F2', 'C3', 'F2', 'A2', 'F2', 'C3', 'F2'],
      ['C3', 'C3', 'G2', 'C3', 'E3', 'C3', 'G2', 'C3'],
      ['G2', 'G2', 'D3', 'G2', 'Bb2', 'G2', 'D3', 'G2'],
      ['A2', 'A2', 'E2', 'A2', 'Cs3', 'E3', 'A2', null],
      ['Bb2', 'Bb2', 'F2', 'Bb2', 'D3', 'Bb2', 'F2', 'Bb2'],
      ['C3', 'C3', 'G2', 'C3', 'E3', 'C3', 'G2', 'C3'],
      ['A2', 'A2', 'Cs3', 'E3', 'A2', 'Cs3', 'E3', 'G3'],
      ['D3', 'D3', 'A2', 'D3', 'D3', null, 'A2', 'C3']
    ];

    function getTrackLength(t) {
      return t === 'wilds' ? WILDS_MELODY.length : VILLAGE_MELODY.length;
    }

    function getStepIntervalMs() {
      if (track === 'wilds') return intensity === 'chase' ? 152 : 178;
      return 245;
    }

    function loadSavedStep(t) {
      try {
        const savedStep = Number(sessionStorage.getItem(STEP_KEYS[t] || STEP_KEYS.village));
        if (!Number.isNaN(savedStep) && savedStep >= 0) return savedStep % getTrackLength(t);
      } catch (_) {}
      return 0;
    }
    step = loadSavedStep(track);

    let unlockedOnce = false;
    let lastUnlockAt = 0;
    let silentMediaPrimed = false;

    function primeIOSAudioSession(c) {
      // iPadOS / iOS Safari 16.4+：切換為 playback，避免靜音鍵開啟時 Web Audio 完全無聲
      try {
        if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
          navigator.audioSession.type = 'playback';
        }
      } catch (_) {}
      // 舊版 iPadOS：在首次手勢內播放極短無聲 WAV，協助解除硬體靜音鍵限制
      if (!silentMediaPrimed && typeof Audio !== 'undefined') {
        silentMediaPrimed = true;
        try {
          const el = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');
          el.setAttribute('playsinline', '');
          el.volume = 0.01;
          const pr = el.play();
          if (pr && typeof pr.catch === 'function') pr.catch(() => {});
        } catch (_) {}
      }
      // WebKit 手勢解鎖：在同步互動事件中播放 1-sample 無聲緩衝以喚醒 iPad 音訊管線
      if (!c) return;
      try {
        const buf = c.createBuffer(1, 1, 22050);
        const src = c.createBufferSource();
        src.buffer = buf;
        src.connect(c.destination);
        if (src.start) src.start(0);
      } catch (_) {}
    }

    function ensureCtx(onRunning, fromGesture) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      if (ctx && ctx.state === 'closed') ctx = null;
      if (!ctx) {
        try {
          if (navigator.audioSession && navigator.audioSession.type !== 'playback') {
            navigator.audioSession.type = 'playback';
          }
        } catch (_) {}
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = masterVol;
        master.connect(ctx.destination);
        ctx.onstatechange = () => {
          if (ctx && ctx.state === 'running') {
            if (!unlockedOnce) {
              unlockedOnce = true;
              lastUnlockAt = Date.now();
            }
            if (playing && enabled) tick();
          }
          notifyState();
        };
      }
      if (fromGesture) primeIOSAudioSession(ctx);
      // 同時處理 suspended 與 iPadOS Safari 特有的 interrupted 狀態
      if (ctx.state !== 'running') {
        try {
          const p = ctx.resume();
          if (p && typeof p.then === 'function') {
            p.then(() => {
              if (ctx && ctx.state === 'running') {
                if (!unlockedOnce) {
                  unlockedOnce = true;
                  lastUnlockAt = Date.now();
                }
                if (onRunning) onRunning();
                else notifyState();
              }
            }).catch(() => {});
          }
        } catch (_) {}
      } else {
        if (!unlockedOnce) {
          unlockedOnce = true;
          lastUnlockAt = Date.now();
        }
        if (onRunning) onRunning();
      }
      return ctx;
    }

    function getNoiseBuffer() {
      if (!ctx) return null;
      if (!noiseBuffer) {
        const len = Math.max(1, Math.floor(ctx.sampleRate * 0.08));
        noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      }
      return noiseBuffer;
    }

    function playTone(freq, type, startTime, dur, vol) {
      if (!ctx || !master || !freq) return;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(vol, startTime + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
      osc.connect(g);
      g.connect(master);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.02);
    }

    function playFilteredTone(freq, type, startTime, dur, vol, cutoffHz) {
      if (!ctx || !master || !freq) return;
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(cutoffHz || 1800, startTime);
      flt.Q.value = 1.2;
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(vol, startTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
      osc.connect(flt);
      flt.connect(g);
      g.connect(master);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.02);
    }

    function playKick(startTime, vol) {
      if (!ctx || !master) return;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(142, startTime);
      osc.frequency.exponentialRampToValueAtTime(48, startTime + 0.072);
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(vol, startTime + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.088);
      osc.connect(g);
      g.connect(master);
      osc.start(startTime);
      osc.stop(startTime + 0.1);
    }

    function playHiHat(startTime, vol, open) {
      const buf = getNoiseBuffer();
      if (!ctx || !master || !buf) return;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const flt = ctx.createBiquadFilter();
      flt.type = 'highpass';
      flt.frequency.setValueAtTime(6800, startTime);
      const g = ctx.createGain();
      const dur = open ? 0.062 : 0.028;
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(vol, startTime + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
      src.connect(flt);
      flt.connect(g);
      g.connect(master);
      src.start(startTime);
      src.stop(startTime + dur + 0.01);
    }

    function playSnare(startTime, vol) {
      const buf = getNoiseBuffer();
      if (!ctx || !master || !buf) return;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const flt = ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(1900, startTime);
      flt.Q.value = 0.9;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(vol, startTime + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.064);
      src.connect(flt);
      flt.connect(g);
      g.connect(master);
      src.start(startTime);
      src.stop(startTime + 0.075);
      playTone(195, 'triangle', startTime, 0.04, vol * 0.45);
    }

    let lastTickAt = 0;
    function tick() {
      if (!playing || !enabled) return;
      const c = ensureCtx();
      if (!c || c.state !== 'running') return;
      const nowMs = Date.now();
      const minGap = Math.floor(getStepIntervalMs() * 0.72);
      if (nowMs - lastTickAt < minGap) return;
      lastTickAt = nowMs;

      const now = c.currentTime + 0.02;
      const bar = Math.floor(step / 8);
      const sub = step % 8;

      if (track === 'wilds') {
        const isChase = intensity === 'chase';
        const isSectionB = bar >= 8;
        const mNote = WILDS_MELODY[step];
        if (mNote && NOTE[mNote]) {
          // 輕快清脆冒險主旋律（暖濾波方波＋三角波亮點）
          playFilteredTone(NOTE[mNote], 'square', now, isChase ? 0.14 : 0.165, isChase ? 0.135 : 0.12, isChase ? 2600 : 2100);
          playTone(NOTE[mNote], 'triangle', now, 0.19, 0.15);
          if (isSectionB || isChase) {
            playTone(NOTE[mNote] * 2, 'sine', now, 0.09, 0.032);
          }
        }
        // 反拍跳躍分解和弦撥弦，營造奔跑推進感
        if (sub % 2 === 1) {
          const arpNote = WILDS_ARP[bar][Math.floor(sub / 2)];
          if (arpNote && NOTE[arpNote]) {
            playTone(NOTE[arpNote], 'triangle', now, 0.11, isSectionB ? 0.095 : 0.078);
          }
        }
        // 急促八分音符貝斯驅動
        const bNote = WILDS_BASS[bar][sub];
        if (bNote && NOTE[bNote]) {
          const accent = sub === 0 || sub === 4;
          playFilteredTone(NOTE[bNote], 'sawtooth', now, accent ? 0.15 : 0.11, accent ? 0.095 : 0.068, isChase ? 820 : 640);
          playTone(NOTE[bNote], 'triangle', now, accent ? 0.17 : 0.12, accent ? 0.13 : 0.09);
        }
        // 輕快冒險鼓組（大鼓＋軍鼓＋反拍沙鈴）
        if (sub === 0 || sub === 4 || ((isSectionB || isChase) && sub === 3)) {
          playKick(now, sub === 0 ? 0.2 : 0.155);
        }
        if (sub === 2 || sub === 6) {
          playSnare(now, isChase ? 0.115 : 0.088);
        }
        if (sub % 2 === 1 || isChase) {
          playHiHat(now, sub % 2 === 1 ? (isChase ? 0.062 : 0.048) : 0.03, sub === 7 && (bar % 2 === 1));
        }

        step = (step + 1) % WILDS_MELODY.length;
        try { sessionStorage.setItem(STEP_KEYS.wilds, String(step)); } catch (_) {}
        return;
      }

      const mNote = VILLAGE_MELODY[step];
      if (mNote && NOTE[mNote]) {
        playTone(NOTE[mNote], 'triangle', now, 0.34, 0.24);
        playTone(NOTE[mNote] * 2, 'sine', now, 0.16, 0.055);
      }
      if (sub % 2 === 0) {
        const arp = VILLAGE_CHORDS[bar][sub / 2];
        if (arp && NOTE[arp]) playTone(NOTE[arp], 'triangle', now, 0.22, 0.09);
      }
      if (sub === 0 || sub === 4) {
        const bNote = VILLAGE_BASS[bar];
        if (bNote && NOTE[bNote]) playTone(NOTE[bNote], 'sine', now, 0.42, 0.14);
      }

      step = (step + 1) % VILLAGE_MELODY.length;
      try { sessionStorage.setItem(STEP_KEYS.village, String(step)); } catch (_) {}
    }

    function restartTimer() {
      if (timer) { clearInterval(timer); timer = null; }
      if (playing) {
        timer = setInterval(tick, getStepIntervalMs());
      }
    }

    let stateCb = null;
    function notifyState() {
      if (stateCb) stateCb(!!(ctx && ctx.state === 'running' && playing && enabled));
    }

    function setTrack(name) {
      const next = name === 'wilds' ? 'wilds' : 'village';
      if (next === track) return track;
      track = next;
      if (track !== 'wilds') intensity = 'normal';
      step = loadSavedStep(track);
      lastTickAt = 0;
      if (playing) restartTimer();
      return track;
    }

    function setIntensity(mode) {
      const next = mode === 'chase' ? 'chase' : 'normal';
      if (next === intensity) return intensity;
      intensity = next;
      if (playing && track === 'wilds') restartTimer();
      return intensity;
    }

    function start(fromGesture) {
      if (!enabled) return;
      if (!playing) {
        playing = true;
        restartTimer();
      }
      ensureCtx(() => {
        tick();
        notifyState();
      }, !!fromGesture);
    }

    function stop() {
      playing = false;
      if (timer) { clearInterval(timer); timer = null; }
      notifyState();
    }

    function setVolume(v) {
      masterVol = Math.max(0.05, Math.min(0.45, Number(v) || 0.24));
      if (master && ctx) {
        try { master.gain.setValueAtTime(masterVol, ctx.currentTime); } catch (_) { master.gain.value = masterVol; }
      }
    }

    function setEnabled(on) {
      enabled = !!on;
      try { localStorage.setItem(BGM_KEY, enabled ? '1' : '0'); } catch (_) {}
      if (enabled) start(true);
      else stop();
      return enabled;
    }

    function toggle() {
      return setEnabled(!enabled);
    }

    function handleButtonClick() {
      if (!enabled) {
        setEnabled(true);
        return true;
      }
      const running = !!(ctx && ctx.state === 'running' && playing && enabled);
      // 防止在 iPad 上：點擊「點我開音樂」時 capture pointerdown 剛解鎖、接著 click 又把它切成靜音
      if (!running || (Date.now() - lastUnlockAt < 500)) {
        start(true);
        return true;
      }
      return setEnabled(false);
    }

    function armAutoStart(onStateChange) {
      if (onStateChange) stateCb = onStateChange;
      if (armed) { notifyState(); return; }
      armed = true;
      const wake = (ev) => {
        if (!enabled) return;
        // 若使用者直接點擊音樂開關鈕，交由按鈕自己的 click 處理，避免雙重切換
        const target = ev && ev.target;
        if (target && target.closest && target.closest('#btn-bgm, #btn-bgm-toggle')) return;
        const alreadyRunning = !!(ctx && ctx.state === 'running' && playing);
        if (alreadyRunning) return;
        start(true);
      };
      // 嘗試立即啟動（若瀏覽器允許自動播放會直接開播；若被 iPad/iOS 擋則在首次任意觸碰立刻喚醒）
      if (enabled) start(false);

      // 使用 capture: true，確保任何元件的 stopPropagation 都不會攔截 iPad / 手機音訊解鎖！
      ['touchstart', 'touchend', 'pointerdown', 'pointerup', 'click', 'keydown'].forEach(ev => {
        global.addEventListener(ev, wake, { capture: true, passive: true });
      });
      global.addEventListener('pageshow', () => {
        if (enabled) start(false);
      });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop();
        else if (enabled) start(false);
      });
    }

    return {
      start,
      stop,
      toggle,
      handleButtonClick,
      setEnabled,
      setVolume,
      setTrack,
      setIntensity,
      getTrack: () => track,
      getIntensity: () => intensity,
      armAutoStart,
      isEnabled: () => enabled,
      isPlaying: () => playing,
      isRunning: () => !!(ctx && ctx.state === 'running' && playing && enabled)
    };
  })();

  /* 校園 iframe 嵌入：藏重複離開鈕，改由外層咖啡色框 ✕ 關閉 */
  function bindCampusEmbed() {
    const params = new URLSearchParams(window.location.search);
    const isEmbed = params.get('embed') === '1' && window.parent && window.parent !== window;
    if (!isEmbed) return false;
    // 注意：play.html 會提早加 campus-embed class 擋背景圖，不可用該 class 當「已綁定」判斷，否則去雙框 CSS 永遠不會注入
    document.documentElement.classList.add('campus-embed');
    if (document.body) document.body.classList.add('campus-embed');
    if (document.documentElement.dataset.campusEmbedBound === '1') return true;
    document.documentElement.dataset.campusEmbedBound = '1';
    const style = document.createElement('style');
    style.setAttribute('data-campus-embed-style', '1');
    style.textContent = `
      /* 嵌入校園 modal：內容鋪平，避免「框中框／內嵌網頁」感 */
      html.campus-embed, body.campus-embed {
        background: #FFFDF7 !important;
        background-image: none !important;
        min-height: 100% !important;
        margin: 0 !important;
        overflow-x: hidden !important;
      }
      body.campus-embed main.story-card,
      body.campus-embed > main,
      html.campus-embed main.story-card,
      html.campus-embed main.play-stage-card,
      html.campus-embed #main-card {
        width: 100% !important;
        max-width: none !important;
        margin: 0 !important;
        border: 0 !important;
        box-shadow: none !important;
        border-radius: 0 !important;
        min-height: 0 !important;
        background: transparent !important;
      }
      body.campus-embed header a[href*="campus.html"],
      body.campus-embed header a[href*="index.html"],
      body.campus-embed a[data-embed-hide],
      body.campus-embed #go-campus,
      html.campus-embed #site-version,
      body.campus-embed #site-version {
        display: none !important;
      }
      body.campus-embed .play-hero-bg,
      body.campus-embed .play-hero-scrim,
      body.campus-embed > img[aria-hidden="true"] {
        display: none !important;
      }
      body.campus-embed.play-portal,
      body.campus-embed.play-embed {
        background: #FFFDF7 !important;
      }
      body.campus-embed .relative.z-10,
      html.campus-embed .relative.z-10,
      body.campus-embed > .max-w-2xl,
      html.campus-embed > body > .max-w-2xl {
        width: 100% !important;
        max-width: none !important;
        margin: 0 !important;
        box-sizing: border-box !important;
        padding: 6px 12px 12px !important;
      }
      html.campus-embed header,
      body.campus-embed header {
        display: none !important;
      }
      html.campus-embed .relative.z-10 > main,
      body.campus-embed .relative.z-10 > main,
      html.campus-embed .max-w-2xl > main,
      body.campus-embed .max-w-2xl > main {
        margin-top: 0 !important;
      }
      /* 外層 modal 已是咖啡色唯一邊框；內頁主卡去框，避免雙框 */
      html.campus-embed .play-stage-card,
      html.campus-embed #main-card.story-card,
      html.campus-embed #main-card,
      body.campus-embed .play-stage-card,
      body.campus-embed #main-card.story-card,
      body.campus-embed #main-card {
        border: 0 !important;
        border-width: 0 !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        background: transparent !important;
        min-height: 0 !important;
      }
      body.campus-embed .glass-pill {
        background: #FFF8E6 !important;
        color: #5C3310 !important;
        border: 2px solid #E0C08A !important;
        box-shadow: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      body.campus-embed .play-progress-track {
        background: #F3E6C8 !important;
        border-color: #E0C08A !important;
        backdrop-filter: none !important;
      }
    `;
    document.head.appendChild(style);
    document.querySelectorAll('header a[href*="campus.html"]').forEach((a) => {
      a.setAttribute('data-embed-hide', '1');
      a.setAttribute('hidden', '');
    });
    document.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href.indexOf('campus.html') !== -1 || href === '#') {
        e.preventDefault();
        try { window.parent.postMessage({ type: 'yaomi-close-unit' }, '*'); } catch (_) {}
      }
    }, true);
    return true;
  }

  /* 1b. 姚老師（貓頭鷹校長）頭像 SVG：用於「幫幫我」按鈕與解說彈窗左上角 */
  function teacherYaoSVG(cls = 'w-6 h-6') {
    return `
      <svg viewBox="16 14 68 78" class="${cls} shrink-0 select-none" aria-hidden="true">
        <ellipse cx="50" cy="66" rx="26" ry="24" fill="#9A6334" stroke="#542D0F" stroke-width="3.2"/>
        <ellipse cx="50" cy="76" rx="15" ry="12" fill="#FEF3C7"/>
        <path d="M50 17 L78 33 L50 42 L22 33 Z" fill="#3B2314" stroke="#241309" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M74 34 L77 45" stroke="#F59E0B" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="77" cy="46.5" r="2.6" fill="#FBBF24"/>
        <circle cx="38" cy="56" r="11.5" fill="#FFFFFF" stroke="#542D0F" stroke-width="2.6"/>
        <circle cx="62" cy="56" r="11.5" fill="#FFFFFF" stroke="#542D0F" stroke-width="2.6"/>
        <circle cx="38" cy="56" r="5" fill="#2B1808"/>
        <circle cx="62" cy="56" r="5" fill="#2B1808"/>
        <circle cx="36.2" cy="54.2" r="1.8" fill="#FFFFFF"/>
        <circle cx="60.2" cy="54.2" r="1.8" fill="#FFFFFF"/>
        <path d="M45 65.5 L55 65.5 L50 72 Z" fill="#F59E0B" stroke="#B45309" stroke-width="1" stroke-linejoin="round"/>
        <path d="M42.5 76.5 Q50 82 57.5 76.5" fill="none" stroke="#5C3310" stroke-width="2.3" stroke-linecap="round"/>
        <ellipse cx="29" cy="72" rx="4.8" ry="2.8" fill="#FDBA74" opacity="0.78"/>
        <ellipse cx="71" cy="72" rx="4.8" ry="2.8" fill="#FDBA74" opacity="0.78"/>
      </svg>
    `;
  }

  global.MathKit = {
    bearSVG,
    teacherYaoSVG,
    SoundFX,
    VillageBGM,
    createConfetti,
    floatToast,
    ProgressStore,
    parseMathAnswer,
    checkMathMatch,
    gcd,
    formatFractions,
    bindCampusEmbed
  };

  function autoBindCampusEmbed() {
    if (!document.body) return;
    bindCampusEmbed();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoBindCampusEmbed);
  } else {
    autoBindCampusEmbed();
  }
})(window);

