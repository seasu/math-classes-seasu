/* 可可數學探險學院｜進度碼：把這台裝置的闖關進度打包成一組碼（與 QR），換裝置貼上就能接著玩
 * - 只打包遊戲進度（單元答對題號、分數、校園解鎖與成就、救援小貓、收服動物、來訪與節日小動物），不含任何姓名、帳號或可識別個人的資料。
 * - 碼只在使用者自己複製、貼上或掃描時移動；網站不上傳、不保存到任何伺服器。
 * - 匯入採「合併」：只會增加進度，不會刪掉這台裝置原本的進度。
 */
(function (global) {
  'use strict';

  const KEYS = {
    progress: 'yaomi_math_classes_progress_v1',
    meta: 'yaomi_campus_meta_v1',
    kittens: 'yaomi_campus_kittens_v1',
    kittensPaused: 'yaomi_campus_kittens_paused_v1',
    wild: 'yaomi_wild_companions_v1',
    visitors: 'yaomi_visitor_friends_v1'
  };
  const PREFIX = 'KK1';
  const MAX_FOLLOWING = 5; // 與 wild-companions.js 的跟隨上限一致

  /* ---------- 讀寫本機資料 ---------- */
  function readJSON(store, key, fallback) {
    try {
      const raw = store.getItem(key);
      if (raw == null) return fallback;
      const v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (_) {
      return fallback;
    }
  }

  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
  const strList = (v) => (Array.isArray(v) ? [...new Set(v.filter(x => typeof x === 'string' && x))] : []);
  const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
  const GRADES = ['low', 'mid', 'high'];
  const cleanDay = (d) => (typeof d === 'string' && DAY_RE.test(d) ? d : '');
  const cleanGrade = (g) => (GRADES.includes(g) ? g : '');
  function localDay() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  /** 讀出這台裝置的完整進度（標準格式） */
  function collect(store) {
    const progress = readJSON(store, KEYS.progress, {});
    const meta = readJSON(store, KEYS.meta, {});
    const wild = readJSON(store, KEYS.wild, {});
    return {
      progress: isObj(progress) ? progress : {},
      meta: isObj(meta) ? meta : {},
      kittens: strList(readJSON(store, KEYS.kittens, [])),
      kittensPaused: strList(readJSON(store, KEYS.kittensPaused, [])),
      wild: {
        captured: strList(isObj(wild) ? wild.captured : []),
        following: strList(isObj(wild) ? wild.following : [])
      },
      visitors: readVisitors(store)
    };
  }

  /** 來訪小動物（前 7 次來訪＋節日限定）：只記收服了誰、最後一次來訪是哪天、選的年級 */
  function readVisitors(store) {
    const v = readJSON(store, KEYS.visitors, {});
    const o = isObj(v) ? v : {};
    return {
      caught: strList(o.caught),
      holiday: strList(o.holiday),
      lastDay: cleanDay(o.lastDay),
      grade: cleanGrade(o.grade)
    };
  }

  /* ---------- 題號壓縮：dl1_1、dl1_2、dl1_3 → *dl1_1-3 ---------- */
  function packIds(ids) {
    const groups = new Map();
    const raw = [];
    for (const id of strList(ids)) {
      const m = /^(.+)_([1-9]\d{0,3})$/.exec(id);
      if (m) {
        if (!groups.has(m[1])) groups.set(m[1], []);
        groups.get(m[1]).push(Number(m[2]));
      } else {
        raw.push(id);
      }
    }
    const out = [];
    for (const [pre, nums] of groups) {
      nums.sort((a, b) => a - b);
      const parts = [];
      let s = nums[0], e = nums[0];
      for (let i = 1; i <= nums.length; i++) {
        if (nums[i] === e + 1) { e = nums[i]; continue; }
        parts.push(s === e ? String(s) : `${s}-${e}`);
        s = e = nums[i];
      }
      out.push(`*${pre}_${parts.join('.')}`);
    }
    return out.concat(raw);
  }

  function unpackIds(list) {
    const out = [];
    for (const tok of strList(list)) {
      if (tok[0] !== '*') { out.push(tok); continue; }
      const m = /^\*(.+)_([\d.\-]+)$/.exec(tok);
      if (!m) continue;
      for (const part of m[2].split('.')) {
        const [a, b] = part.split('-').map(Number);
        if (!Number.isInteger(a) || a < 1) continue;
        const end = Number.isInteger(b) && b >= a ? Math.min(b, a + 999) : a;
        for (let n = a; n <= end; n++) out.push(`${m[1]}_${n}`);
      }
    }
    return out;
  }

  /* ---------- 標準格式 ⇄ 精簡格式 ---------- */
  function toCompact(data) {
    const p = {};
    for (const [unitId, u] of Object.entries(data.progress || {})) {
      if (!isObj(u)) continue;
      const ids = strList(u.solvedIds);
      if (!ids.length && !u.completed && !u.score) continue;
      p[unitId] = [packIds(ids), Number(u.total) || 0, u.completed ? 1 : 0, Number(u.score) || 0];
    }
    const c = { v: 1, p };
    if (Object.keys(data.meta || {}).length) c.m = data.meta;
    if (data.kittens.length) c.k = data.kittens;
    if (data.kittensPaused.length) c.kp = data.kittensPaused;
    if (data.wild.captured.length) c.w = { c: data.wild.captured, f: data.wild.following };
    const vf = data.visitors;
    if (vf && (vf.caught.length || vf.holiday.length || vf.lastDay)) {
      c.vf = { c: vf.caught, h: vf.holiday, d: vf.lastDay, g: vf.grade };
    }
    return c;
  }

  // 匯入時只收下已知欄位與安全的字元，避免來路不明的碼寫進奇怪的資料
  const SAFE_ID = /^[A-Za-z0-9_-]{1,40}$/;
  const safeIds = (list) => strList(list).filter(id => SAFE_ID.test(id));
  function safeMeta(m) {
    if (!isObj(m)) return {};
    const out = {};
    ['unlockedMid', 'unlockedHigh', 'hasWalked', 'elderTrialDone'].forEach(k => {
      if (m[k] === true) out[k] = true;
    });
    const seen = safeIds(m.seenAch);
    if (seen.length) out.seenAch = seen;
    return out;
  }

  function fromCompact(c) {
    if (!isObj(c) || c.v !== 1 || !isObj(c.p)) throw new Error('format');
    const progress = {};
    for (const [unitId, arr] of Object.entries(c.p)) {
      if (!Array.isArray(arr) || !SAFE_ID.test(unitId)) continue;
      const solvedIds = unpackIds(arr[0]).filter(id => SAFE_ID.test(id));
      progress[unitId] = {
        solvedIds,
        total: Math.min(Math.max(Number(arr[1]) || 0, 0), 999),
        completed: !!arr[2],
        score: Math.min(Math.max(Number(arr[3]) || 0, 0), 9999999)
      };
    }
    const w = isObj(c.w) ? c.w : {};
    const vf = isObj(c.vf) ? c.vf : {};
    return {
      progress,
      meta: safeMeta(c.m),
      kittens: safeIds(c.k),
      kittensPaused: safeIds(c.kp),
      wild: { captured: safeIds(w.c), following: safeIds(w.f) },
      visitors: { caught: safeIds(vf.c), holiday: safeIds(vf.h), lastDay: cleanDay(vf.d), grade: cleanGrade(vf.g) }
    };
  }

  /* ---------- 編碼：JSON → deflate → base64url ---------- */
  function bytesToB64url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    }
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function b64urlToBytes(s) {
    const b64 = s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4);
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  const canZip = () => typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';

  async function pipeBytes(bytes, stream) {
    const res = new Response(new Blob([bytes]).stream().pipeThrough(stream));
    return new Uint8Array(await res.arrayBuffer());
  }

  async function encode(data) {
    const json = JSON.stringify(toCompact(data));
    const bytes = new TextEncoder().encode(json);
    if (canZip()) {
      const z = await pipeBytes(bytes, new CompressionStream('deflate'));
      return `${PREFIX}z.${bytesToB64url(z)}`;
    }
    return `${PREFIX}j.${bytesToB64url(bytes)}`;
  }

  /** 從使用者貼上的文字裡找出進度碼（可以是整段網址或夾雜其他字） */
  function extractCode(text) {
    const m = /KK1[zj]\.[A-Za-z0-9_-]+/.exec(String(text || ''));
    return m ? m[0] : '';
  }

  async function decode(text) {
    const code = extractCode(text);
    if (!code) throw new Error('not_found');
    const kind = code[3];
    let bytes;
    try {
      bytes = b64urlToBytes(code.slice(5));
    } catch (_) {
      throw new Error('broken');
    }
    if (kind === 'z') {
      if (!canZip()) throw new Error('old_browser');
      try {
        bytes = await pipeBytes(bytes, new DecompressionStream('deflate'));
      } catch (_) {
        throw new Error('broken');
      }
    }
    let obj;
    try {
      obj = JSON.parse(new TextDecoder().decode(bytes));
    } catch (_) {
      throw new Error('broken');
    }
    try {
      return fromCompact(obj);
    } catch (_) {
      throw new Error('broken');
    }
  }

  /* ---------- 合併：只增不減 ---------- */
  function mergeValue(a, b) {
    if (a === undefined) return b;
    if (b === undefined) return a;
    if (typeof a === 'boolean' || typeof b === 'boolean') return !!a || !!b;
    if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
    if (Array.isArray(a) && Array.isArray(b)) return [...new Set(a.concat(b))];
    if (isObj(a) && isObj(b)) {
      const out = { ...a };
      for (const k of Object.keys(b)) out[k] = mergeValue(a[k], b[k]);
      return out;
    }
    return a; // 其他型別以這台裝置為準
  }

  function merge(local, incoming) {
    const progress = { ...local.progress };
    for (const [unitId, u] of Object.entries(incoming.progress)) {
      const mine = isObj(progress[unitId]) ? progress[unitId] : null;
      if (!mine) {
        progress[unitId] = { ...u, updatedAt: Date.now() };
        continue;
      }
      const solvedIds = [...new Set(strList(mine.solvedIds).concat(u.solvedIds))];
      const total = Math.max(Number(mine.total) || 0, u.total);
      progress[unitId] = {
        ...mine,
        solvedIds,
        total,
        completed: !!mine.completed || u.completed || (total > 0 && solvedIds.length >= total),
        score: Math.max(Number(mine.score) || 0, u.score),
        updatedAt: Date.now()
      };
    }
    const following = local.wild.following.length ? local.wild.following : incoming.wild.following;
    const captured = [...new Set(local.wild.captured.concat(incoming.wild.captured))];
    return {
      progress,
      meta: mergeValue(local.meta, incoming.meta),
      kittens: [...new Set(local.kittens.concat(incoming.kittens))],
      kittensPaused: [...new Set(local.kittensPaused.concat(incoming.kittensPaused))],
      wild: {
        captured,
        following: following.filter(id => captured.includes(id)).slice(0, MAX_FOLLOWING)
      },
      visitors: mergeVisitors(local.visitors, incoming.visitors)
    };
  }

  // 收服過的只增不減；「最後來訪日」取兩台較晚的一天（但不收未來的日期），避免同一天換裝置再領一次
  function mergeVisitors(a, b) {
    const x = a || { caught: [], holiday: [], lastDay: '', grade: '' };
    const y = b || { caught: [], holiday: [], lastDay: '', grade: '' };
    const today = localDay();
    const days = [x.lastDay, y.lastDay].filter(d => d && d <= today).sort();
    return {
      caught: [...new Set(x.caught.concat(y.caught))],
      holiday: [...new Set(x.holiday.concat(y.holiday))],
      lastDay: days.length ? days[days.length - 1] : '',
      grade: x.grade || y.grade
    };
  }

  function apply(store, data) {
    store.setItem(KEYS.progress, JSON.stringify(data.progress));
    store.setItem(KEYS.meta, JSON.stringify(data.meta));
    store.setItem(KEYS.kittens, JSON.stringify(data.kittens));
    store.setItem(KEYS.kittensPaused, JSON.stringify(data.kittensPaused));
    store.setItem(KEYS.wild, JSON.stringify(data.wild));
    if (data.visitors) {
      const v = data.visitors;
      if (v.caught.length || v.holiday.length || v.lastDay || v.grade) {
        store.setItem(KEYS.visitors, JSON.stringify({ v: 1, caught: v.caught, holiday: v.holiday, lastDay: v.lastDay, grade: v.grade }));
      }
    }
  }

  /** 給畫面用的摘要數字 */
  function summarize(data) {
    let solved = 0, units = 0, done = 0;
    for (const u of Object.values(data.progress || {})) {
      if (!isObj(u)) continue;
      const n = strList(u.solvedIds).length;
      if (n > 0) units += 1;
      solved += n;
      if (u.completed) done += 1;
    }
    return {
      solved,
      units,
      completedUnits: done,
      kittens: data.kittens.length,
      animals: data.wild.captured.length,
      visitors: data.visitors ? data.visitors.caught.length + data.visitors.holiday.length : 0
    };
  }

  const isEmpty = (s) => !s.solved && !s.completedUnits && !s.kittens && !s.animals && !s.visitors;

  global.ProgressCode = {
    KEYS,
    collect,
    encode,
    decode,
    extractCode,
    merge,
    apply,
    summarize,
    isEmpty,
    _packIds: packIds,
    _unpackIds: unpackIds
  };
})(typeof window !== 'undefined' ? window : globalThis);
