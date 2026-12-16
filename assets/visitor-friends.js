/* 可可數學探險學院｜來訪小動物收集冊（只在可可校園 RPG 出現）
 * - 前 7 次來訪：每次（以裝置本地日期算，同一天最多一隻）可以解 3 題收服一隻新的小動物，7 隻收齊就結束。
 * - 節日限定：在設定的日期區間內進校園就會遇到，同樣解 3 題收服，每個節日一隻、收服一次。
 * - 題目依孩子選的年級（低／中／高）由程式即時出題，答案由程式計算，不用另外維護題庫。
 * - 資料只存在這台裝置的 localStorage，不蒐集姓名或任何可識別個人的資料；可隨進度碼換裝置。
 *
 * 儲存鍵：yaomi_visitor_friends_v1
 *   { v: 1, caught: ['hedgehog', ...], lastDay: 'YYYY-MM-DD', holiday: ['xmas_reindeer', ...], grade: 'low'|'mid'|'high' }
 *   caught   已收服的來訪小動物 id
 *   lastDay  最後一次收服來訪小動物的本地日期（同一天只能再收服節日款）
 *   holiday  已收服的節日小動物 id
 *   grade    孩子選的年級
 * 介面用（不進進度碼）：yaomi_visitor_board_day_v1 = 'YYYY-MM-DD'，當天已自動打開過收集冊
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'yaomi_visitor_friends_v1';
  const BOARD_DAY_KEY = 'yaomi_visitor_board_day_v1';
  const ASSET_VER = '1.29.0';
  const QUESTIONS_PER_CATCH = 3;

  /* ---------- 7 隻來訪小動物（依順序出現） ---------- */
  const VISITORS = [
    {
      id: 'hedgehog', name: '栗栗', species: '小刺蝟', sprite: 'visitors/visitor_hedgehog.svg',
      theme: { item: '蘋果', unit: '顆', cake: '蘋果派' },
      intro: '嗨！我是愛吃蘋果的小刺蝟栗栗，陪我算 3 題就跟你回家！',
      thanks: '刺刺不扎人喔！以後我會在校園裡等你！'
    },
    {
      id: 'squirrel', name: '蓬蓬', species: '小松鼠', sprite: 'visitors/visitor_squirrel.svg',
      theme: { item: '松果', unit: '顆', cake: '核桃蛋糕' },
      intro: '我是小松鼠蓬蓬！我在數松果，可以幫我算嗎？',
      thanks: '松果全部算清楚了！我要當你的好朋友！'
    },
    {
      id: 'penguin', name: '啾啾', species: '小企鵝', sprite: 'visitors/visitor_penguin.svg',
      theme: { item: '小魚', unit: '條', cake: '冰淇淋蛋糕' },
      intro: '我是從南邊游過來的小企鵝啾啾，陪我解 3 題吧！',
      thanks: '啾啾啾！謝謝你，我搖搖擺擺跟你走！'
    },
    {
      id: 'otter', name: '浪浪', species: '小水獺', sprite: 'visitors/visitor_otter.svg',
      theme: { item: '貝殼', unit: '個', cake: '海苔捲' },
      intro: '我是小水獺浪浪！我撿了好多貝殼，一起來算算看！',
      thanks: '這個最漂亮的貝殼送給你！我們是朋友了！'
    },
    {
      id: 'frog', name: '呱寶', species: '小青蛙', sprite: 'visitors/visitor_frog.svg',
      theme: { item: '荷葉', unit: '片', cake: '抹茶蛋糕' },
      intro: '呱呱！我是小青蛙呱寶，跳過來找你算數學！',
      thanks: '呱呱～你好厲害！我要跳著跟你去探險！'
    },
    {
      id: 'raccoon', name: '圓圓', species: '小浣熊', sprite: 'visitors/visitor_raccoon.svg',
      theme: { item: '餅乾', unit: '片', cake: '巧克力蛋糕' },
      intro: '我是戴眼罩的小浣熊圓圓！算對 3 題，餅乾分你吃！',
      thanks: '餅乾分你一半！以後我們一起解題！'
    },
    {
      id: 'duck', name: '嘎嘎', species: '小鴨', sprite: 'visitors/visitor_duck.svg',
      theme: { item: '麵包', unit: '塊', cake: '鬆餅' },
      intro: '嘎嘎！我是最後一位小訪客，算完 3 題就收齊囉！',
      thanks: '嘎嘎嘎！七位小訪客都到齊了，你最棒！'
    }
  ];

  /* ---------- 節日限定（日期用台灣本地日期，含首尾兩天；之後新增節日在這裡加一筆） ---------- */
  const HOLIDAYS = [
    {
      id: 'xmas_reindeer', festival: '耶誕節', name: '雪鈴', species: '耶誕小馴鹿',
      sprite: 'visitors/holiday_xmas_reindeer.svg',
      start: '2026-12-20', end: '2026-12-31',
      theme: { item: '禮物', unit: '個', cake: '耶誕蛋糕' },
      intro: '叮叮噹！我是耶誕小馴鹿雪鈴，幫我把禮物算清楚，我就留下來陪你過節！',
      thanks: '耶誕快樂！鈴鐺響叮噹，我要跟你一起過節！'
    },
    {
      id: 'cny_goat', festival: '農曆新年', name: '咩福', species: '新春小羊',
      sprite: 'visitors/holiday_cny_goat.svg',
      // 2027 年農曆正月初一為 2/6（丁未羊年，香港天文台年曆）
      start: '2027-02-01', end: '2027-02-15',
      theme: { item: '湯圓', unit: '顆', cake: '年糕' },
      intro: '新年快樂！我是新春小羊咩福，解開 3 題新年題，紅包分你一個！',
      thanks: '咩～恭喜發財！新的一年我陪你一起學數學！'
    }
  ];

  /* ---------- 小工具 ---------- */
  let nowFn = () => new Date();
  const pad = (n) => String(n).padStart(2, '0');
  function dayKey(d) {
    const x = d || nowFn();
    return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`;
  }
  const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
  const GRADES = ['low', 'mid', 'high'];
  const GRADE_LABEL = { low: '1–2 年級', mid: '3–4 年級', high: '5–6 年級' };
  const md = (s) => `${Number(s.slice(5, 7))}/${Number(s.slice(8, 10))}`;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (s) => (global.MathKit && global.MathKit.formatFractions) ? global.MathKit.formatFractions(s) : esc(s);
  const sfx = (name, arg) => { try { if (global.MathKit && MathKit.SoundFX && MathKit.SoundFX[name]) MathKit.SoundFX[name](arg); } catch (_) {} };
  const track = (name, data) => { try { if (global.YaomiAnalytics) global.YaomiAnalytics.track(name, data); } catch (_) {} };

  function assetBase() {
    try {
      const s = document.querySelector('script[src*="visitor-friends.js"]');
      if (s) return s.getAttribute('src').replace(/visitor-friends\.js.*$/, '');
    } catch (_) {}
    return './assets/';
  }
  const spriteUrl = (a, base) => `${base || assetBase()}${a.sprite}?v=${ASSET_VER}`;
  const allAnimals = () => VISITORS.concat(HOLIDAYS);
  const getById = (id) => allAnimals().find(a => a.id === id) || null;
  const isHoliday = (a) => !!(a && a.festival);

  /* ---------- 存檔 ---------- */
  function normalize(raw) {
    const o = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    const ids = (list, pool) => (Array.isArray(list) ? [...new Set(list.filter(id => pool.some(a => a.id === id)))] : []);
    return {
      v: 1,
      caught: ids(o.caught, VISITORS),
      lastDay: typeof o.lastDay === 'string' && DAY_RE.test(o.lastDay) ? o.lastDay : '',
      holiday: ids(o.holiday, HOLIDAYS),
      grade: GRADES.includes(o.grade) ? o.grade : ''
    };
  }
  function loadState(store) {
    try { return normalize(JSON.parse((store || localStorage).getItem(STORAGE_KEY) || '{}')); } catch (_) { return normalize({}); }
  }
  function saveState(st, store) {
    try { (store || localStorage).setItem(STORAGE_KEY, JSON.stringify(normalize(st))); } catch (_) {}
  }

  /** 目前狀態：今天能不能收服、下一隻是誰、節日款 */
  function status(st) {
    const s = st || loadState();
    const today = dayKey();
    const caughtList = VISITORS.filter(a => s.caught.includes(a.id));
    const next = VISITORS.find(a => !s.caught.includes(a.id)) || null;
    const dailyAvailable = !!next && s.lastDay !== today;
    const activeHoliday = HOLIDAYS.find(h => today >= h.start && today <= h.end) || null;
    const holidayAvailable = !!activeHoliday && !s.holiday.includes(activeHoliday.id);
    const upcomingHoliday = HOLIDAYS.filter(h => h.start > today).sort((a, b) => (a.start < b.start ? -1 : 1))[0] || null;
    return {
      today,
      state: s,
      caughtList,
      caughtCount: caughtList.length,
      total: VISITORS.length,
      allDone: !next,
      next,
      dailyAvailable,
      activeHoliday,
      holidayAvailable,
      upcomingHoliday,
      anyAvailable: dailyAvailable || holidayAvailable
    };
  }

  /** 每天第一次進校園、而且今天有小動物可收服時，才自動打開 */
  function shouldAutoOpen() {
    try {
      if (localStorage.getItem(BOARD_DAY_KEY) === dayKey()) return false;
    } catch (_) {}
    return status().anyAvailable;
  }
  function markAutoShown() {
    try { localStorage.setItem(BOARD_DAY_KEY, dayKey()); } catch (_) {}
  }

  /* ---------- 出題（答案由程式計算） ---------- */
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const fixDec = (x) => String(Math.round(x * 100) / 100);
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  /** 正解＋干擾選項（去重、排除不合理值），湊滿 4 個 */
  function buildChoices(answer, wrongs, unitText, fillers) {
    const seen = new Set([String(answer)]);
    const out = [{ value: String(answer), mis: null }];
    for (const w of wrongs.concat(fillers || [])) {
      if (out.length >= 4) break;
      const v = String(w.value !== undefined ? w.value : w);
      if (seen.has(v) || v === '' || v === 'NaN' || /^-/.test(v) || v === '0') continue;
      seen.add(v);
      out.push({ value: v, mis: w.mis || null });
    }
    // 干擾選項撞在一起時補滿 4 個：整數／小數往上加，分數把分子往上加
    const fm = /^(\d+)\/(\d+)$/.exec(String(answer));
    for (let k = 2; out.length < 4 && k < 40; k++) {
      const v = fm ? `${Number(fm[1]) + k}/${fm[2]}` : fixDec(Number(answer) + (String(answer).includes('.') ? k / 10 : k));
      if (seen.has(v)) continue;
      seen.add(v);
      out.push({ value: v, mis: null });
    }
    return shuffle(out).map(c => ({ ...c, label: unitText ? `${c.value} ${unitText}` : c.value }));
  }

  const GENERATORS = {
    low: [
      function addCarry(t, who) {
        // 一定要進位：個位相加滿 10
        const a1 = rnd(3, 9), b1 = rnd(11 - a1, 9);
        const a = rnd(1, 4) * 10 + a1, b = rnd(1, 3) * 10 + b1;
        const ans = a + b;
        const noCarry = Math.floor(a / 10) * 10 + Math.floor(b / 10) * 10 + ((a % 10 + b % 10) % 10);
        return {
          id: 'v-low-add', text: `${who}先拿到 ${a} ${t.unit}${t.item}，又拿到 ${b} ${t.unit}，一共有幾${t.unit}？`,
          answer: String(ans),
          choices: buildChoices(ans, [{ value: noCarry, mis: 'add_carry' }, ans + 10, ans + 1, ans - 1], t.unit),
          hint: `先算個位 ${a % 10} ＋ ${b % 10}，滿 10 要進 1 到十位喔！`
        };
      },
      function subBorrow(t, who) {
        // 一定要借位：被減數個位比減數個位小
        const a1 = rnd(0, 6), b1 = rnd(a1 + 1, 9);
        const a10 = rnd(4, 9), b10 = rnd(1, a10 - 2);
        const a = a10 * 10 + a1, b = b10 * 10 + b1;
        const ans = a - b;
        const wrongBorrow = Math.abs(a % 10 - b % 10) + (Math.floor(a / 10) - Math.floor(b / 10)) * 10;
        return {
          id: 'v-low-sub', text: `${who}有 ${a} ${t.unit}${t.item}，送給朋友 ${b} ${t.unit}，還剩幾${t.unit}？`,
          answer: String(ans),
          choices: buildChoices(ans, [{ value: wrongBorrow, mis: 'sub_borrow' }, ans + 10, ans - 1, ans + 1], t.unit),
          hint: `個位不夠減，要跟十位借 1 個十喔！可以先算 ${a} − ${Math.floor(b / 10) * 10}，再減 ${b % 10}。`
        };
      },
      function groups(t, who) {
        const x = pick([2, 5, 10]), y = rnd(3, 9);
        const ans = x * y;
        return {
          id: 'v-low-group', text: `${who}把${t.item}裝成 ${y} 盒，每盒 ${x} ${t.unit}，一共有幾${t.unit}？`,
          answer: String(ans),
          choices: buildChoices(ans, [x + y, ans + x, ans - x, ans + 1], t.unit),
          hint: `${x} 個 ${x} 個數：${Array.from({ length: Math.min(y, 4) }, (_, i) => x * (i + 1)).join('、')}…數 ${y} 次！`
        };
      }
    ],
    mid: [
      function mul(t, who) {
        const a = rnd(13, 49), b = rnd(3, 9);
        const ans = a * b;
        const noCarry = Math.floor(a / 10) * b * 10 + ((a % 10) * b) % 10;
        return {
          id: 'v-mid-mul', text: `${who}每天準備 ${a} ${t.unit}${t.item}，${b} 天一共準備幾${t.unit}？`,
          answer: String(ans),
          choices: buildChoices(ans, [{ value: noCarry, mis: 'mul_carry' }, ans + b, ans - a, a + b], t.unit),
          hint: `拆開算：${Math.floor(a / 10) * 10} × ${b} ＝ ${Math.floor(a / 10) * 10 * b}，${a % 10} × ${b} ＝ ${(a % 10) * b}，再加起來！`
        };
      },
      function fracSame(t, who) {
        const n = rnd(5, 10);
        const a = rnd(1, n - 3);
        const b = rnd(1, n - 1 - a);
        const ans = `${a + b}/${n}`;
        return {
          id: 'v-mid-frac', text: `一個${t.cake}平分成 ${n} 塊，${who}先吃了 ${a}/${n} 個，又吃了 ${b}/${n} 個，一共吃了幾個？`,
          answer: ans,
          choices: buildChoices(ans, [
            { value: `${a + b}/${n + n}`, mis: 'frac_add_den' },
            { value: `${n - a - b}/${n}`, mis: null },
            `${a + b + 1}/${n}`, `${Math.max(1, a + b - 1)}/${n}`
          ], '個'),
          hint: `分母一樣時，分母不變，只把分子加起來：${a} ＋ ${b} ＝ ${a + b}。`
        };
      },
      function decAdd(t, who) {
        const a = rnd(3, 9), b = rnd(11 - a, 9);
        const ans = fixDec((a + b) / 10);
        return {
          id: 'v-mid-dec', text: `${who}去散步，先走了 0.${a} 公里，又走了 0.${b} 公里，一共走了幾公里？`,
          answer: ans,
          choices: buildChoices(ans, [
            { value: `0.${a + b}`, mis: 'dec_place' },
            fixDec((a + b) / 10 + 1), fixDec((a + b - 1) / 10), fixDec((a + b + 1) / 10)
          ], '公里'),
          hint: `${a} 個 0.1 加 ${b} 個 0.1 是 ${a + b} 個 0.1，滿 10 個 0.1 就是 1！`
        };
      }
    ],
    high: [
      function fracDiff(t, who) {
        const [p, q] = pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [2, 7], [3, 7]]);
        const ans = `${p + q}/${p * q}`;
        return {
          id: 'v-high-frac', text: `${who}喝果汁，早上喝了 1/${p} 瓶，下午喝了 1/${q} 瓶，一共喝了幾瓶？`,
          answer: ans,
          choices: buildChoices(ans, [
            { value: `2/${p + q}`, mis: 'frac_add_den' },
            `2/${p * q}`, `${p + q + 1}/${p * q}`, `${p * q}/${p + q}`
          ], '瓶'),
          hint: `先通分成分母 ${p * q}：1/${p} ＝ ${q}/${p * q}，1/${q} ＝ ${p}/${p * q}，再把分子相加。`
        };
      },
      function decMul(t, who) {
        const a = rnd(12, 48);
        const tenths = a % 10 === 0 ? a + 1 : a;
        const n = rnd(3, 9);
        const ans = fixDec((tenths * n) / 10);
        return {
          id: 'v-high-dec', text: `一袋${t.item}重 ${fixDec(tenths / 10)} 公斤，${who}買了 ${n} 袋，一共幾公斤？`,
          answer: ans,
          choices: buildChoices(ans, [
            { value: String(tenths * n), mis: 'dec_place' },
            { value: fixDec((tenths * n) / 100), mis: 'dec_place' },
            fixDec((tenths * n) / 10 + n), fixDec((tenths * n + 1) / 10)
          ], '公斤'),
          hint: `先算 ${tenths} × ${n} ＝ ${tenths * n}，被乘數有 1 位小數，答案也要有 1 位小數。`
        };
      },
      function triArea(t, who) {
        const b = rnd(2, 8) * 2, h = rnd(3, 9);
        const ans = (b * h) / 2;
        return {
          id: 'v-high-area', text: `${who}做了一面三角形小旗子，底 ${b} 公分、高 ${h} 公分，面積是多少平方公分？`,
          answer: String(ans),
          choices: buildChoices(ans, [b * h, b + h, ans + b, ans + h], '平方公分'),
          hint: `三角形面積 ＝ 底 × 高 ÷ 2 ＝ ${b} × ${h} ÷ 2。`
        };
      }
    ]
  };

  function makeQuestions(animal, grade) {
    const g = GRADES.includes(grade) ? grade : 'mid';
    return GENERATORS[g].map(fn => fn(animal.theme, animal.name));
  }

  /* ---------- 畫面 ---------- */
  function ensureStyles() {
    if (document.getElementById('vf-styles')) return;
    const st = document.createElement('style');
    st.id = 'vf-styles';
    st.textContent = `
      .vf-sil { filter: brightness(0); opacity: .28; }
      .vf-slot { border-radius: 18px; background: #FFFDF7; border: 2px solid #F0D5A3; }
      .vf-slot.is-next { border: 2.5px dashed #F59E0B; background: #FFF8E6; }
      .vf-slot.is-caught { background: #FFF3C4; border-color: #F5C451; }
      .vf-hero { border-radius: 22px; background: linear-gradient(180deg,#FFF6D6,#FFE9A8); border: 3px solid #F59E0B; }
      .vf-hero.is-holiday { background: linear-gradient(180deg,#FFF1F2,#FFE4E6); border-color: #F43F5E; }
      @keyframes vfBob { 0%,100% { transform: translateY(0) rotate(-2deg); } 50% { transform: translateY(-6px) rotate(2deg); } }
      .vf-bob { animation: vfBob 1.6s ease-in-out infinite; }
      @keyframes vfJoy { 0%,100% { transform: translateY(0) scale(1); } 30% { transform: translateY(-12px) scale(1.06,.95); } 60% { transform: translateY(0) scale(.97,1.04); } }
      .vf-joy { animation: vfJoy .7s ease-in-out infinite; }
      @keyframes vfPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(251,191,36,.75); } 50% { box-shadow: 0 0 0 8px rgba(251,191,36,0); } }
      .vf-pulse { animation: vfPulse 1.4s ease-out infinite; }
      .vf-dot { width: 10px; height: 10px; border-radius: 999px; background: #F59E0B; display: inline-block; }
      .vf-dot.is-on { background: #16A34A; }
      @media (prefers-reduced-motion: reduce) { .vf-bob, .vf-joy, .vf-pulse { animation: none !important; } }
    `;
    document.head.appendChild(st);
  }

  const imgTag = (a, size, { sil = false, cls = '' } = {}) =>
    `<img src="${spriteUrl(a)}" width="${size}" height="${size}" alt="${sil ? '還沒遇到的小動物剪影' : esc(a.species + a.name)}" class="select-none shrink-0 ${sil ? 'vf-sil' : ''} ${cls}" draggable="false" />`;

  let openOverlay = null;

  function openBoard(opts) {
    const o = opts || {};
    const onClose = o.onClose || (() => {});
    const onCaught = o.onCaught || (() => {});
    ensureStyles();
    if (openOverlay) openOverlay.remove();

    const overlay = document.createElement('div');
    overlay.id = 'visitor-board-modal';
    overlay.className = 'fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#141E28]/65 backdrop-blur-sm';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', '小訪客收集冊');
    openOverlay = overlay;

    let view = 'board';
    let quiz = null; // { animal, questions, idx, wrong, showHint, msg }
    let lastCaught = null;
    let gradeFor = null;

    function close() {
      document.removeEventListener('keydown', onKey);
      overlay.remove();
      if (openOverlay === overlay) openOverlay = null;
      onClose();
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

    function frame(title, body) {
      overlay.innerHTML = `
        <div class="yaomi-modal-card w-full max-w-md sm:max-w-lg relative z-10 flex flex-col">
          <div class="yaomi-modal-bar shrink-0">
            <div class="yaomi-modal-title">${title}</div>
            <button type="button" data-vf="close" class="yaomi-modal-x" aria-label="關閉">✕</button>
          </div>
          <div class="overflow-y-auto max-h-[min(84dvh,760px)] p-3.5 sm:p-5 space-y-3.5">${body}</div>
        </div>`;
      overlay.querySelectorAll('[data-vf]').forEach(btn => btn.addEventListener('click', onAction));
    }

    function heroHTML(a, holiday) {
      return `
        <div class="vf-hero ${holiday ? 'is-holiday' : ''} p-3.5 flex items-center gap-3">
          <div class="vf-bob">${imgTag(a, 96)}</div>
          <div class="min-w-0 flex-1 space-y-2">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="px-2.5 py-0.5 rounded-full ${holiday ? 'bg-rose-600' : 'bg-[#7A3B08]'} text-white text-[13px] font-black">${holiday ? `${esc(a.festival)}限定` : '今天來找你'}</span>
              <span class="text-[13px] font-extrabold text-[#8A5A32]">${holiday ? `${md(a.start)}–${md(a.end)}` : `第 ${VISITORS.indexOf(a) + 1} 位・共 ${VISITORS.length} 位`}</span>
            </div>
            <div class="text-lg font-black text-[#4A2002] leading-snug">${esc(a.species)}「${esc(a.name)}」來了！</div>
            <button type="button" data-vf="catch" data-id="${a.id}"
              class="btn-green-3d w-full min-h-[48px] rounded-full text-base font-black cursor-pointer">解 3 題，帶牠回家</button>
          </div>
        </div>`;
    }

    function renderBoard() {
      const s = status();
      let heroes = '';
      if (s.holidayAvailable) heroes += heroHTML(s.activeHoliday, true);
      if (s.dailyAvailable) heroes += heroHTML(s.next, false);
      if (!heroes) {
        heroes = s.allDone
          ? `<div class="vf-hero p-4 text-center space-y-2">
               <div class="text-xl font-black text-[#7A3B08]">7 位小訪客全部收齊了！</div>
               <p class="text-[15px] font-bold text-[#6E4420]">牠們都住進校園了，謝謝你每次來陪牠們解題！</p>
             </div>`
          : `<div class="vf-hero p-3.5 flex items-center gap-3">
               ${imgTag(s.next, 84, { sil: true })}
               <div class="min-w-0 space-y-1">
                 <div class="text-lg font-black text-[#4A2002] leading-snug">今天的小訪客已經收服囉！</div>
                 <p class="text-[15px] font-bold text-[#6E4420]">下次再來，會遇到這位新朋友，猜猜是誰？</p>
               </div>
             </div>`;
      }

      const slots = VISITORS.map((a, i) => {
        const caught = s.state.caught.includes(a.id);
        const isNext = s.next && s.next.id === a.id;
        const label = caught ? esc(a.name) : isNext ? (s.dailyAvailable ? '今天' : '下次') : `第 ${i + 1} 次`;
        return `
          <div class="vf-slot ${caught ? 'is-caught' : isNext ? 'is-next' : ''} p-1.5 flex flex-col items-center gap-0.5">
            ${caught || isNext ? imgTag(a, 56, { sil: !caught }) : '<div class="w-14 h-14 flex items-center justify-center text-2xl font-black text-[#D9B077]">?</div>'}
            <span class="text-[13px] font-black ${caught ? 'text-[#7A3B08]' : 'text-[#A0784E]'} whitespace-nowrap">${label}</span>
          </div>`;
      }).join('');

      const hols = HOLIDAYS.map(h => {
        const caught = s.state.holiday.includes(h.id);
        const active = s.today >= h.start && s.today <= h.end;
        const past = s.today > h.end;
        const tag = caught ? '已收服' : active ? '現在出現中' : past ? '已經結束' : `${md(h.start)} 開始`;
        return `
          <div class="vf-slot ${caught ? 'is-caught' : active ? 'is-next' : ''} p-2 flex items-center gap-2">
            ${imgTag(h, 52, { sil: !caught && !active })}
            <div class="min-w-0">
              <div class="text-[15px] font-black text-[#4A2002] leading-tight">${esc(h.festival)}・${caught || active ? esc(h.species) : '神秘嘉賓'}</div>
              <div class="text-[13px] font-extrabold ${caught ? 'text-emerald-700' : active ? 'text-rose-600' : 'text-[#A0784E]'}">${tag}</div>
            </div>
          </div>`;
      }).join('');

      frame('🎁 小訪客收集冊', `
        ${heroes}
        <section class="space-y-2">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-black text-[#4A2002]">前 7 次來訪・每次一位</h3>
            <span class="px-2.5 py-0.5 rounded-full bg-amber-400 text-[#3D1F05] text-sm font-black tabular-nums">${s.caughtCount}/${s.total}</span>
          </div>
          <div class="grid grid-cols-4 sm:grid-cols-7 gap-1.5">${slots}</div>
          <p class="text-[15px] font-bold text-[#8A5A32]">一天最多遇到一位，解 3 題就能收服。</p>
        </section>
        <section class="space-y-2">
          <h3 class="text-base font-black text-[#4A2002]">節日限定</h3>
          <div class="grid grid-cols-2 gap-1.5">${hols}</div>
        </section>
        <button type="button" data-vf="close" class="btn-cream w-full min-h-[46px] rounded-full text-base font-black cursor-pointer">繼續逛校園</button>
      `);
    }

    function renderGrade() {
      frame('你現在幾年級？', `
        <div class="flex items-center gap-3 bg-[#FFF8E6] border-2 border-[#F0D5A3] rounded-2xl p-3">
          ${imgTag(gradeFor, 64)}
          <p class="text-[15px] font-bold text-[#6E4420]">選你的年級，${esc(gradeFor.name)}會出適合你的題目！</p>
        </div>
        <div class="grid grid-cols-1 gap-2">
          ${GRADES.map(g => `<button type="button" data-vf="grade" data-grade="${g}" class="key-tile min-h-[52px] rounded-xl text-lg font-black cursor-pointer">${GRADE_LABEL[g]}</button>`).join('')}
        </div>
        <button type="button" data-vf="back" class="btn-cream w-full min-h-[44px] rounded-full text-base font-extrabold cursor-pointer">先回收集冊</button>
      `);
    }

    function startQuiz(animal) {
      const st = loadState();
      if (!st.grade) { gradeFor = animal; view = 'grade'; renderGrade(); return; }
      quiz = { animal, grade: st.grade, questions: makeQuestions(animal, st.grade), idx: 0, showHint: false, msg: '' };
      view = 'quiz';
      const s = status(st);
      if (isHoliday(animal)) track('節日小動物-出現', { 節日: animal.festival, 小動物: animal.species, 年級: GRADE_LABEL[st.grade] });
      else track('來訪小動物-出現', { 小動物: animal.species, 第幾隻: s.caughtCount + 1, 年級: GRADE_LABEL[st.grade] });
      renderQuiz();
    }

    function renderQuiz() {
      const a = quiz.animal;
      const q = quiz.questions[quiz.idx];
      const dots = quiz.questions.map((_, i) => `<span class="vf-dot ${i < quiz.idx ? 'is-on' : ''}"></span>`).join('');
      frame(`${a.festival === '耶誕節' ? '🎄' : a.festival ? '🧧' : '🐾'} 幫${esc(a.name)}解題`, `
        <div class="flex items-center gap-3 bg-[#FFF8E6] border-2 border-[#F0D5A3] rounded-2xl p-3">
          <div class="vf-bob">${imgTag(a, 72)}</div>
          <p class="text-[15px] font-bold text-[#6E4420] leading-relaxed">${esc(quiz.idx === 0 ? a.intro : (quiz.idx === 1 ? '答對了！再 2 題！' : '最後 1 題，加油！'))}</p>
        </div>
        <div class="flex items-center justify-between">
          <span class="text-[15px] font-black text-[#7A3B08]">第 ${quiz.idx + 1} / ${QUESTIONS_PER_CATCH} 題</span>
          <span class="flex items-center gap-1.5" aria-hidden="true">${dots}</span>
        </div>
        <div class="bg-white border-2 border-[#EEDAB6] rounded-2xl p-3.5 space-y-3">
          <p class="text-base font-black text-[#4A2002] leading-relaxed">${fmt(q.text)}</p>
          <div class="grid grid-cols-2 gap-2">
            ${q.choices.map(c => `<button type="button" data-vf="answer" data-val="${esc(c.value)}" class="key-tile min-h-[52px] px-2 py-2 rounded-xl text-base font-black cursor-pointer flex items-center justify-center text-center">${fmt(c.label)}</button>`).join('')}
          </div>
        </div>
        ${quiz.msg ? `<div class="rounded-xl px-3.5 py-2 text-center text-[15px] font-extrabold bg-rose-50 text-rose-600 border border-rose-300">${esc(quiz.msg)}</div>` : ''}
        ${quiz.showHint ? `<div class="rounded-xl bg-amber-50 border border-amber-300 px-3.5 py-2.5 text-[15px] font-bold text-amber-900 leading-relaxed">💡 提示：${fmt(q.hint)}</div>` : ''}
        <div class="flex items-center justify-between gap-2">
          <button type="button" data-vf="back" class="btn-cream px-4 min-h-[44px] rounded-full text-base font-extrabold cursor-pointer">先回收集冊</button>
          <button type="button" data-vf="hint" class="btn-cream px-4 min-h-[44px] rounded-full text-base font-extrabold cursor-pointer">💡 ${quiz.showHint ? '隱藏提示' : '看提示'}</button>
        </div>
        <button type="button" data-vf="regrade" class="block mx-auto text-base font-extrabold text-[#8A5A32] underline underline-offset-4 cursor-pointer">現在是 ${GRADE_LABEL[quiz.grade]}・換年級</button>
      `);
    }

    function answer(val) {
      const q = quiz.questions[quiz.idx];
      const ok = val === q.answer;
      const choice = q.choices.find(c => c.value === val);
      try {
        if (global.YaomiAnswerLog) {
          global.YaomiAnswerLog.record({ src: 'visitor', unit: `visitor-${quiz.grade}`, q: q.id, pick: val, ok, mis: ok ? null : (choice && choice.mis) || null });
        }
      } catch (_) {}
      if (!ok) {
        sfx('wrong');
        quiz.msg = '差一點點！看看提示再試一次。';
        quiz.showHint = true;
        track(isHoliday(quiz.animal) ? '節日小動物-答錯' : '來訪小動物-答錯', { 小動物: quiz.animal.species, 年級: GRADE_LABEL[quiz.grade] });
        renderQuiz();
        return;
      }
      quiz.idx += 1;
      quiz.msg = '';
      quiz.showHint = false;
      if (quiz.idx < QUESTIONS_PER_CATCH) { sfx('correct', quiz.idx); renderQuiz(); return; }
      finishCatch();
    }

    function finishCatch() {
      const a = quiz.animal;
      const st = loadState();
      if (isHoliday(a)) {
        if (!st.holiday.includes(a.id)) st.holiday.push(a.id);
        saveState(st);
        track('節日小動物-收服', { 節日: a.festival, 小動物: a.species, 年級: GRADE_LABEL[quiz.grade] });
      } else {
        if (!st.caught.includes(a.id)) st.caught.push(a.id);
        st.lastDay = dayKey();
        saveState(st);
        const n = VISITORS.filter(v => st.caught.includes(v.id)).length;
        track('來訪小動物-收服', { 小動物: a.species, 第幾隻: n, 年級: GRADE_LABEL[quiz.grade] });
        if (n === VISITORS.length) track('來訪小動物-收齊', { 年級: GRADE_LABEL[quiz.grade] });
      }
      sfx('victory');
      lastCaught = a;
      view = 'done';
      try { onCaught(a); } catch (_) {}
      renderDone();
    }

    function renderDone() {
      const a = lastCaught;
      const s = status();
      let teaser = '';
      if (isHoliday(a)) {
        teaser = s.dailyAvailable
          ? `<p class="text-[15px] font-bold text-[#6E4420]">今天還有一位小訪客在等你喔！</p>`
          : '';
      } else if (s.allDone) {
        teaser = `
          <div class="rounded-2xl bg-[#FFF3C4] border-2 border-[#F5C451] p-3 space-y-2">
            <div class="text-lg font-black text-[#7A3B08]">7 位小訪客全部收齊！</div>
            <div class="flex flex-wrap justify-center gap-1">${VISITORS.map(v => imgTag(v, 40)).join('')}</div>
          </div>`;
      } else {
        teaser = `
          <div class="rounded-2xl bg-white border-2 border-dashed border-[#F59E0B] p-3 flex items-center gap-3 text-left">
            ${imgTag(s.next, 64, { sil: true })}
            <div class="min-w-0">
              <div class="text-base font-black text-[#4A2002]">下次來會遇到誰呢？</div>
              <p class="text-[15px] font-bold text-[#8A5A32]">還有 ${s.total - s.caughtCount} 位小訪客，明天再來看看！</p>
            </div>
          </div>`;
      }
      frame(`🎉 收服${esc(a.name)}！`, `
        <div class="flex flex-col items-center text-center gap-2.5 bg-[#FFF8E6] border-2 border-[#F0D5A3] rounded-2xl p-4">
          <div class="vf-joy">${imgTag(a, 128)}</div>
          <div class="flex items-center gap-1.5 flex-wrap justify-center">
            <span class="text-lg font-black text-[#4A2002]">${esc(a.name)}</span>
            <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-sm font-extrabold">${esc(a.species)}</span>
          </div>
          <p class="text-[15px] font-bold text-[#6E4420] leading-relaxed">${esc(a.thanks)}</p>
        </div>
        ${teaser}
        <div class="grid grid-cols-2 gap-2">
          <button type="button" data-vf="back" class="btn-cream min-h-[48px] rounded-full text-base font-black cursor-pointer">看收集冊</button>
          <button type="button" data-vf="close" class="btn-green-3d min-h-[48px] rounded-full text-base font-black cursor-pointer">繼續探險</button>
        </div>
      `);
    }

    function onAction(e) {
      const btn = e.currentTarget;
      const act = btn.dataset.vf;
      if (act !== 'answer') sfx('click');
      if (act === 'close') return close();
      if (act === 'back') { view = 'board'; quiz = null; return renderBoard(); }
      if (act === 'catch') {
        const a = getById(btn.dataset.id);
        const s = status();
        const allowed = a && ((isHoliday(a) && s.holidayAvailable && s.activeHoliday.id === a.id) || (!isHoliday(a) && s.dailyAvailable && s.next.id === a.id));
        if (allowed) startQuiz(a); else renderBoard();
        return;
      }
      if (act === 'grade') {
        const st = loadState();
        st.grade = btn.dataset.grade;
        saveState(st);
        track('來訪小動物-選年級', { 年級: GRADE_LABEL[st.grade] });
        const a = gradeFor || (quiz && quiz.animal);
        gradeFor = null;
        if (a) startQuiz(a); else renderBoard();
        return;
      }
      if (act === 'regrade') {
        gradeFor = quiz.animal;
        const st = loadState();
        st.grade = '';
        saveState(st);
        view = 'grade';
        return renderGrade();
      }
      if (act === 'hint') { quiz.showHint = !quiz.showHint; return renderQuiz(); }
      if (act === 'answer') return answer(btn.dataset.val);
    }

    document.body.appendChild(overlay);
    track('來訪小動物-開啟收集冊', { 來源: o.source || '圖示' });
    renderBoard();
    const x = overlay.querySelector('[data-vf="close"]');
    if (x) try { x.focus({ preventScroll: true }); } catch (_) {}
    return { close };
  }

  /* ---------- 校園外的提示小卡：告訴孩子進可可校園可以收集小動物 ---------- */
  function promoCardHTML(opts) {
    const o = opts || {};
    const base = o.base || assetBase();
    const href = o.href || './campus.html';
    const s = status();
    const faces = VISITORS.map(a => {
      const caught = s.state.caught.includes(a.id);
      return `<img src="${spriteUrl(a, base)}" width="36" height="36" alt="" class="select-none ${caught ? '' : 'vf-sil'}" draggable="false" />`;
    }).join('');
    const hol = s.activeHoliday || s.upcomingHoliday;
    if (o.compact) return compactPromoHTML(s, base, href, hol);
    const holLine = hol && !s.state.holiday.includes(hol.id) ? `${hol.festival}還有限定${s.activeHoliday ? '小動物出現中' : `小動物（${md(hol.start)} 開始）`}！` : '';
    return `
      <a href="${href}" data-vf-promo="1"
        class="block rounded-[20px] bg-[#FFF8E6] border-2 border-[#F0D5A3] p-3.5 space-y-2 no-underline text-[#4A2002] hover:bg-[#FFF3D6]">
        <div class="flex items-center justify-between gap-2">
          <span class="text-base font-black">進可可校園，收集小訪客</span>
          <span class="px-2 py-0.5 rounded-full bg-amber-400 text-[#3D1F05] text-[13px] font-black tabular-nums shrink-0">${s.caughtCount}/${s.total}</span>
        </div>
        <div class="flex items-center gap-1 flex-wrap" aria-hidden="true">
          ${faces}
          ${hol ? `<span class="mx-0.5 text-[#D9B077] font-black">＋</span><img src="${spriteUrl(hol, base)}" width="36" height="36" alt="" class="select-none ${s.state.holiday.includes(hol.id) ? '' : 'vf-sil'}" draggable="false" />` : ''}
        </div>
        <p class="text-[15px] font-bold text-[#6E4420] leading-relaxed">${s.allDone ? '7 位小訪客都收齊了！' : '前 7 次來，每次可以解 3 題收服一位新朋友。'}${esc(holLine)}</p>
        <span class="block text-[15px] font-black text-[#B45309]">去校園看看 ›</span>
      </a>`;
  }

  /** 精簡版（清單頁用）：一排小剪影＋一句話，不把單元清單往下推太多 */
  function compactPromoHTML(s, base, href, hol) {
    const list = VISITORS.slice();
    if (hol) list.push(hol);
    const faces = list.map(a => {
      const got = s.state.caught.includes(a.id) || s.state.holiday.includes(a.id);
      return `<img src="${spriteUrl(a, base)}" width="30" height="30" alt="" class="select-none -mr-1 ${got ? '' : 'vf-sil'}" draggable="false" />`;
    }).join('');
    const line = s.allDone ? '7 位都收齊了，去校園看看牠們！' : '進校園 RPG，前 7 次來每次收服一隻';
    return `
      <a href="${href}" data-vf-promo="1"
        class="flex items-center gap-2.5 rounded-[18px] bg-[#FFF8E6] border-2 border-[#F0D5A3] px-3 py-2.5 no-underline text-[#4A2002] hover:bg-[#FFF3D6]">
        <span class="min-w-0 flex-1 space-y-1">
          <span class="flex items-center gap-2">
            <span class="text-[15px] font-black leading-tight">收集小訪客</span>
            <span class="px-2 py-0.5 rounded-full bg-amber-400 text-[#3D1F05] text-[13px] font-black tabular-nums">${s.caughtCount}/${s.total}</span>
          </span>
          <span class="flex items-center overflow-hidden" aria-hidden="true">${faces}</span>
          <span class="block text-[15px] font-bold text-[#6E4420] leading-snug">${esc(line)}</span>
        </span>
        <span class="shrink-0 text-[15px] font-black text-[#B45309]">去看看 ›</span>
      </a>`;
  }

  function mountPromo(el, opts) {
    if (!el) return;
    ensureStyles();
    const o = opts || {};
    el.innerHTML = promoCardHTML(o);
    const a = el.querySelector('[data-vf-promo]');
    if (a) a.addEventListener('click', () => track('收集提示-點擊', { 來源: o.source || '未知' }));
  }

  /* ---------- 進度碼合併用（只增不減） ---------- */
  function mergeStates(local, incoming) {
    const a = normalize(local), b = normalize(incoming);
    const today = dayKey();
    const days = [a.lastDay, b.lastDay].filter(d => d && d <= today).sort();
    return normalize({
      caught: a.caught.concat(b.caught),
      holiday: a.holiday.concat(b.holiday),
      lastDay: days.length ? days[days.length - 1] : '',
      grade: a.grade || b.grade
    });
  }

  global.VisitorFriends = {
    STORAGE_KEY,
    BOARD_DAY_KEY,
    VISITORS,
    HOLIDAYS,
    GRADE_LABEL,
    dayKey,
    loadState,
    saveState,
    normalize,
    status,
    shouldAutoOpen,
    markAutoShown,
    makeQuestions,
    openBoard,
    promoCardHTML,
    mountPromo,
    mergeStates,
    spriteUrl,
    _setNow(fn) { nowFn = typeof fn === 'function' ? fn : () => new Date(); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
