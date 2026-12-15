/* 全站作答紀錄（只存在這台裝置的 localStorage，不上傳）
   記下每次作答選了什麼、對不對、對應哪個錯誤觀念，給家長報告與週報使用。

   儲存鍵：yaomi_answer_log_v1
   格式：{ v: 1, items: [ { t, src, unit, q, pick, ok, mis } ] }
     t     作答時間（毫秒時間戳）
     src   來源：'diagnosis'（家長小診斷）、'unit'（單元題）等
     unit  單元或診斷 id，例如 'diag-mid-v1'、'dec-mid-1'
     q     題目 id，例如 'd2'、'dm1_5'
     pick  孩子選的值（選擇題為選項 value；跳過記 'skip'）
     ok    是否答對（true / false；跳過為 false）
     mis   錯誤選項對應的錯誤觀念 key（答對或沒有對應時為 null）
   最多保留最近 300 筆。 */
(function (global) {
  'use strict';
  const KEY = 'yaomi_answer_log_v1';
  const MAX = 300;

  function read() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (data && data.v === 1 && Array.isArray(data.items)) return data;
    } catch (_) {}
    return { v: 1, items: [] };
  }

  function write(data) {
    try {
      if (data.items.length > MAX) data.items = data.items.slice(-MAX);
      localStorage.setItem(KEY, JSON.stringify(data));
      return true;
    } catch (_) {
      return false;
    }
  }

  function clean(entry) {
    const e = entry || {};
    return {
      t: Number(e.t) || Date.now(),
      src: String(e.src || 'unit'),
      unit: String(e.unit || ''),
      q: String(e.q || ''),
      pick: e.pick === undefined || e.pick === null ? '' : String(e.pick),
      ok: !!e.ok,
      mis: e.mis ? String(e.mis) : null
    };
  }

  function record(entry) {
    const data = read();
    data.items.push(clean(entry));
    return write(data);
  }

  function recordMany(entries) {
    const data = read();
    (entries || []).forEach(e => data.items.push(clean(e)));
    return write(data);
  }

  global.YaomiAnswerLog = {
    KEY,
    record,
    recordMany,
    all() { return read().items.slice(); },
    clear() { try { localStorage.removeItem(KEY); } catch (_) {} }
  };
})(window);
