/* 可可數學探險學院｜8 大互動教學教具模組（平順原地更新、零干擾動畫） */
(function (global) {
  'use strict';

  function fmt(s) {
    let out = (global.MathKit && global.MathKit.formatFractions) ? global.MathKit.formatFractions(s) : String(s || '');
    if (global.ZH_LOW_ACTIVE && global.ZhuyinLow) out = global.ZhuyinLow.annotate(out);
    return out;
  }

  function svgFrac(cx, cy, num, den, fill, size) {
    const x = Number(cx);
    const y = Number(cy);
    const fs = size || 10;
    const w = Math.max(String(num).length, String(den).length) * fs * 0.68 + 6;
    const half = w / 2;
    const c = fill || '#4A2002';
    return `<g>` +
      `<text x="${x.toFixed(1)}" y="${(y - fs * 0.28).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${c}">${num}</text>` +
      `<line x1="${(x - half).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + half).toFixed(1)}" y2="${y.toFixed(1)}" stroke="${c}" stroke-width="${fs >= 11 ? 1.8 : 1.5}" stroke-linecap="round"/>` +
      `<text x="${x.toFixed(1)}" y="${(y + fs * 1.02).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="900" fill="${c}">${den}</text>` +
    `</g>`;
  }

  function polar(cx, cy, r, deg) {
    const rad = ((deg - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function slicePath(cx, cy, r, startDeg, endDeg) {
    const [x1, y1] = polar(cx, cy, r, startDeg);
    const [x2, y2] = polar(cx, cy, r, endDeg);
    const largeArc = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
  }

  /* =====================================================================
     1. 互動切蛋糕／披薩圓餅教具 (pie)
     ===================================================================== */
  function renderPie(container, cfg, vState, onChange) {
    if (vState.den === undefined) vState.den = cfg.den || 4;
    if (vState.selected === undefined) {
      vState.selected = Array.from({ length: cfg.shaded || 0 }, (_, i) => i);
    }
    const den = vState.den;
    const baseShaded = typeof cfg.baseShaded === 'number' ? cfg.baseShaded : null;
    const removedCount = typeof cfg.removedCount === 'number' ? cfg.removedCount : 0;
    const selSet = new Set(vState.selected.filter(i => i < den));
    if (baseShaded !== null) {
      for (let i = 0; i < Math.min(baseShaded, den); i++) selSet.add(i);
    }
    const fillColor = cfg.fillColor || '#F59E0B';
    const addColor = cfg.addColor || '#F59E0B';
    const removedColor = cfg.removedColor || '#FDA4AF';
    const baseColor = cfg.baseColor || '#FEF3C7';
    const clickable = cfg.clickable !== false;
    const cx = 90, cy = 90, r = 74;

    let slices = '';
    if (den === 1) {
      const on = selSet.has(0);
      slices = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${on ? fillColor : baseColor}" stroke="#7A3B08" stroke-width="3" data-slice="0" class="${clickable ? 'cursor-pointer' : ''}"/>`;
    } else if (cfg.unequal) {
      // 示範「沒有平分」的蛋糕（故意切一塊特別小、一塊特別大）
      const cuts = [0, 70, 210, 360];
      for (let i = 0; i < 3; i++) {
        slices += `<path d="${slicePath(cx, cy, r, cuts[i], cuts[i + 1])}" fill="${i === 0 ? '#FB923C' : baseColor}" stroke="#7A3B08" stroke-width="3"/>`;
      }
    } else {
      const step = 360 / den;
      for (let i = 0; i < den; i++) {
        let col = baseColor;
        const isLockedBase = baseShaded !== null && i < baseShaded;
        if (removedCount > 0) {
          col = i < (den - removedCount) ? fillColor : removedColor;
        } else if (isLockedBase) {
          col = fillColor;
        } else if (selSet.has(i)) {
          col = baseShaded !== null ? addColor : fillColor;
        }
        const canClick = clickable && !isLockedBase;
        slices += `<path d="${slicePath(cx, cy, r, i * step, (i + 1) * step)}" fill="${col}" stroke="#7A3B08" stroke-width="2.8" ${canClick ? `data-slice="${i}"` : ''} class="${canClick ? 'cursor-pointer hover:opacity-90' : ''}"/>`;
      }
    }

    const cutButtons = Array.isArray(cfg.cutOptions) ? `
      <div class="flex flex-wrap items-center justify-center gap-1.5">
        <span class="text-xs font-bold text-[#8A5A32]">切份數：</span>
        ${cfg.cutOptions.map(c => `
          <button type="button" data-cut="${c}"
            class="px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer border-2 ${
              den === c ? 'bg-amber-500 text-white border-amber-600' : 'btn-cream'
            }">${c === 1 ? '完整 1 個' : `平分成 ${c} 份`}</button>
        `).join('')}
      </div>
    ` : '';

    const addedCount = baseShaded !== null ? Math.max(0, selSet.size - baseShaded) : 0;
    const legendHtml = baseShaded !== null ? `
      <div class="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-extrabold text-[#7A3B08]">
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${fillColor}"></span>${fmt(cfg.baseLabel || `原本 ${baseShaded}/${den}`)}</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${addColor}"></span>${fmt(cfg.addLabel || '再放入')} ${addedCount > 0 ? fmt(`${addedCount}/${den}`) : '0 份'}</span>
      </div>
    ` : (removedCount > 0 ? `
      <div class="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-extrabold text-[#7A3B08]">
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${fillColor}"></span>${fmt(cfg.remainLabel || '剩下的部分')}</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${removedColor}"></span>${fmt(cfg.removedLabel || `拿走 ${removedCount}/${den}`)}</span>
      </div>
    ` : '');

    container.innerHTML = `
      <div class="flex flex-col items-center gap-3">
        ${cutButtons}
        <svg viewBox="0 0 180 180" class="w-[204px] h-[204px] sm:w-[236px] sm:h-[236px] select-none">
          ${slices}
          <circle cx="${cx}" cy="${cy}" r="4.5" fill="#7A3B08"/>
        </svg>
        ${legendHtml}
        <div class="text-xs sm:text-sm font-extrabold text-[#7A3B08] bg-white border-2 border-[#EEDAB6] rounded-full px-3.5 py-1.5 tabular-nums">
          ${cfg.unequal
            ? '⚠️ 仔細看看這 3 塊的大小一樣大嗎？'
            : cfg.hideReadout
              ? (baseShaded !== null
                  ? `已多放入 ${addedCount} 份（點擊空白蛋糕塊可增加或取消）`
                  : (clickable ? `已選取 ${selSet.size} 份（點擊蛋糕塊可選取或取消）` : fmt(cfg.caption || `平分成 ${den} 份`)))
              : `目前選取：<strong class="text-amber-600">${fmt(`${selSet.size}/${den}`)}</strong>（平分成 ${den} 份中的 ${selSet.size} 份）`}
        </div>
      </div>
    `;

    if (clickable && !cfg.unequal) {
      container.querySelectorAll('[data-slice]').forEach(el => {
        el.addEventListener('click', () => {
          MathKit.SoundFX.pop(Number(el.dataset.slice));
          const idx = Number(el.dataset.slice);
          if (baseShaded !== null && idx < baseShaded) return;
          if (selSet.has(idx)) selSet.delete(idx);
          else selSet.add(idx);
          vState.selected = Array.from(selSet).sort((a, b) => a - b);
          renderPie(container, cfg, vState, onChange);
          if (onChange) onChange(vState);
        });
      });
    }

    container.querySelectorAll('[data-cut]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.den = Number(btn.dataset.cut);
        vState.selected = [];
        renderPie(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });
  }

  /* =====================================================================
     2. 互動雞蛋盒／集合分數教具 (eggbox)
     ===================================================================== */
  function renderEggbox(container, cfg, vState, onChange) {
    const total = cfg.total || 6;
    const cols = cfg.cols || Math.min(total, 6);
    const icon = cfg.itemIcon || '🥚';
    const clickable = cfg.clickable !== false;
    if (vState.selected === undefined) {
      vState.selected = Array.from({ length: cfg.shaded || 0 }, (_, i) => i);
    }
    const selSet = new Set(vState.selected);

    container.innerHTML = `
      <div class="space-y-3 text-center">
        <div class="inline-grid gap-2 p-3 rounded-2xl bg-[#FFF4D6] border-2 border-[#D9B382]" style="grid-template-columns: repeat(${cols}, minmax(0, 1fr));">
          ${Array.from({ length: total }, (_, i) => {
            const on = selSet.has(i);
            return `
              <button type="button" data-egg="${i}" ${clickable ? '' : 'disabled'}
                class="w-11 h-11 sm:w-12 sm:h-12 rounded-xl border-2 flex items-center justify-center text-2xl transition-colors ${
                  on ? 'bg-amber-400 border-amber-600 shadow-sm' : 'bg-white border-[#E6C99E]'
                } ${clickable ? 'cursor-pointer hover:bg-amber-100' : ''}">
                ${on ? icon : `<span class="opacity-35">${icon}</span>`}
              </button>
            `;
          }).join('')}
        </div>
        <div class="text-xs sm:text-sm font-extrabold text-[#7A3B08]">
          ${cfg.hideReadout
            ? `一盒共 ${total} 個，目前已點亮 <strong class="text-amber-600">${selSet.size}</strong> 個`
            : `已拿取：<strong class="text-amber-600">${fmt(`${selSet.size}/${total}`)}</strong> 盒（共 ${total} 個中的 ${selSet.size} 個）`}
        </div>
      </div>
    `;

    if (clickable) {
      container.querySelectorAll('[data-egg]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.egg);
          MathKit.SoundFX.pop(i);
          if (selSet.has(i)) selSet.delete(i);
          else selSet.add(i);
          vState.selected = Array.from(selSet).sort((a, b) => a - b);
          renderEggbox(container, cfg, vState, onChange);
          if (onChange) onChange(vState);
        });
      });
    }
  }

  /* =====================================================================
     3. 互動分數條／等值分數與比大小教具 (bar_compare)
     ===================================================================== */
  function renderBarCompare(container, cfg, vState) {
    const bars = cfg.bars || [];
    if (vState.mult === undefined) vState.mult = 1;
    const multOptions = cfg.multOptions || null;
    const interactive = !!cfg.interactive;
    if (interactive && !vState.barCounts) {
      vState.barCounts = bars.map(b => (typeof b.shaded === 'number' ? b.shaded : 0));
    }

    container.innerHTML = `
      <div class="space-y-3 max-w-md mx-auto">
        ${cfg.caption ? `<div class="text-xs sm:text-sm font-bold text-[#8A5A32] text-center">${fmt(cfg.caption)}</div>` : ''}
        ${bars.map((b, bi) => {
          const mult = b.scalable ? vState.mult : 1;
          const d = b.den * mult;
          const targetN = b.num * mult;
          const n = interactive ? vState.barCounts[bi] : targetN;
          const matched = interactive && n === targetN;
          const col = b.color || (bi === 0 ? '#F59E0B' : '#0EA5E9');
          return `
            <div class="space-y-1.5 ${interactive ? `p-2.5 rounded-2xl border-2 transition-colors ${matched ? 'bg-emerald-50/75 border-emerald-400' : 'bg-[#FFFDF7] border-[#EEDAB6]'}` : ''}">
              <div class="flex items-center justify-between gap-2 text-xs sm:text-sm font-extrabold">
                <span>${fmt(b.label || `分數 ${bi + 1}`)}</span>
                <span class="flex items-center gap-1.5 tabular-nums" style="color:${col}">
                  ${interactive
                    ? `<span>已塗：${n > 0 ? fmt(`${n}/${d}`) : '0 格'}</span>${matched ? '<span class="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[11px] font-black">✅ 塗好了</span>' : ''}`
                    : (b.hideLabel ? '？' : fmt(`${n}/${d}`))}
                </span>
              </div>
              <div class="flex w-full h-10 sm:h-9 rounded-xl overflow-hidden border-2 border-[#7A3B08] bg-white">
                ${Array.from({ length: d }, (_, i) => `
                  <div ${interactive ? `data-bc-cell="${bi}:${i}"` : ''}
                    class="flex-1 border-r last:border-r-0 border-[#7A3B08]/40 transition-colors ${interactive ? 'cursor-pointer hover:opacity-85' : ''}"
                    style="background:${i < n ? col : '#FFFDF7'};"></div>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}
        ${multOptions ? `
          <div class="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            <span class="text-xs font-bold text-[#8A5A32]">等值細切觀察：</span>
            ${multOptions.map(m => `
              <button type="button" data-bm="${m}"
                class="px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer border-2 ${
                  vState.mult === m ? 'bg-amber-500 text-white border-amber-600' : 'btn-cream'
                }">${m === 1 ? '原分數' : `各切細 ×${m}`}</button>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;

    if (interactive) {
      container.querySelectorAll('[data-bc-cell]').forEach(el => {
        el.addEventListener('click', () => {
          const [biStr, ciStr] = el.dataset.bcCell.split(':');
          const bi = Number(biStr), ci = Number(ciStr);
          MathKit.SoundFX.pop(ci);
          vState.barCounts[bi] = (vState.barCounts[bi] === ci + 1) ? ci : (ci + 1);
          renderBarCompare(container, cfg, vState);
        });
      });
    }

    container.querySelectorAll('[data-bm]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.mult = Number(btn.dataset.bm);
        renderBarCompare(container, cfg, vState);
      });
    });
  }

  /* =====================================================================
     4. 帶分數與假分數圓餅教具 (mixed_pie)
     ===================================================================== */
  function renderMixedPie(container, cfg, vState) {
    const num = cfg.num || 7;
    const den = cfg.den || 4;
    const baseNum = typeof cfg.baseNum === 'number' ? cfg.baseNum : null;
    const removedNum = typeof cfg.removedNum === 'number' ? cfg.removedNum : 0;
    const totalNum = removedNum > 0 ? (cfg.totalNum || (num + removedNum)) : num;
    const wholes = Math.floor(num / den);
    const rem = num % den;
    const count = Math.ceil(totalNum / den);
    if (vState.mode === undefined) vState.mode = 'improper';

    const col1 = cfg.color1 || '#F59E0B';
    const col2 = cfg.color2 || '#0EA5E9';
    const removedCol = cfg.removedColor || '#FDA4AF';
    const remainCol = cfg.remainColor || '#10B981';

    function drawOne(pieIdx) {
      const cx = 44, cy = 44, r = 36;
      const step = 360 / den;
      let s = '';
      for (let i = 0; i < den; i++) {
        const gIdx = pieIdx * den + i;
        let fill = '#FEF3C7';
        if (removedNum > 0) {
          if (gIdx < removedNum) fill = removedCol;
          else if (gIdx < totalNum) fill = remainCol;
        } else if (baseNum !== null) {
          if (gIdx < baseNum) fill = col1;
          else if (gIdx < num) fill = col2;
        } else {
          if (gIdx < num) fill = col1;
        }
        s += `<path d="${slicePath(cx, cy, r, i * step, (i + 1) * step)}" fill="${fill}" stroke="#7A3B08" stroke-width="2.2"/>`;
      }
      return `<svg viewBox="0 0 88 88" width="84" height="84">${s}</svg>`;
    }

    const pies = [];
    for (let p = 0; p < count; p++) {
      pies.push(drawOne(p));
    }

    const legendHtml = baseNum !== null ? `
      <div class="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-extrabold text-[#7A3B08]">
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${col1}"></span>${fmt(cfg.legend1 || `原本 ${baseNum}/${den}`)}</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${col2}"></span>${fmt(cfg.legend2 || `再增加 ${num - baseNum}/${den}`)}</span>
      </div>
    ` : (removedNum > 0 ? `
      <div class="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-extrabold text-[#7A3B08]">
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${removedCol}"></span>${fmt(cfg.removedLabel || `用掉 ${removedNum}/${den}`)}</span>
        <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm border border-[#7A3B08]" style="background:${remainCol}"></span>${fmt(cfg.remainLabel || '剩下的部分')}</span>
      </div>
    ` : '');

    container.innerHTML = `
      <div class="space-y-3 text-center">
        <div class="flex flex-wrap items-center justify-center gap-3">${pies.join('')}</div>
        ${legendHtml}
        ${removedNum === 0 ? `
          <div class="flex flex-wrap items-center justify-center gap-2">
            <button type="button" data-mm="improper" class="px-3 py-1 rounded-full text-xs font-extrabold border-2 cursor-pointer ${vState.mode === 'improper' ? 'bg-amber-500 text-white border-amber-600' : 'btn-cream'}">
              看全部小塊（假分數）
            </button>
            <button type="button" data-mm="mixed" class="px-3 py-1 rounded-full text-xs font-extrabold border-2 cursor-pointer ${vState.mode === 'mixed' ? 'bg-amber-500 text-white border-amber-600' : 'btn-cream'}">
              看完整圓（帶分數）
            </button>
          </div>
        ` : ''}
        <div class="text-sm sm:text-base font-extrabold text-[#7A3B08]">
          ${cfg.caption
            ? fmt(cfg.caption)
            : (cfg.hideAnswer
                ? (vState.mode === 'improper' ? `每 1 個圓平分成 ${den} 塊，數數看塗色共有幾塊！` : `先數有幾個完整圓，再看最後一個圓塗了幾分之幾！`)
                : (vState.mode === 'improper'
                    ? fmt(`共有 ${num} 塊 1/${den} ＝ ${num}/${den}`)
                    : (rem ? fmt(`共有 ${wholes} 又 ${rem}/${den} 個圓`) : `共有 ${wholes} 個完整圓`)))}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-mm]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.mode = btn.dataset.mm;
        renderMixedPie(container, cfg, vState);
      });
    });
  }

  /* =====================================================================
     4b. 互動式雙分數圓餅塗色比較教具 (mixed_pie_compare)
     讓孩子自行點擊圓餅扇形塗出兩個分數（如 9/4 與 2 又 3/4），上下對齊比較
     ===================================================================== */
  function renderMixedPieCompare(container, cfg, vState, onChange) {
    const items = cfg.items || [];
    if (!vState.pieCompareMasks) {
      vState.pieCompareMasks = items.map(it => {
        const total = (it.piesCount || 3) * (it.den || 4);
        const init = it.shaded || 0;
        return Array.from({ length: total }, (_, i) => i < init);
      });
    }

    function formatReadout(cnt, den, mode) {
      if (cnt === 0) return '還沒塗色';
      if (mode === 'mixed') {
        const w = Math.floor(cnt / den);
        const r = cnt % den;
        if (w === 0) return fmt(`${r}/${den}`);
        if (r === 0) return `${w} 個整圓`;
        return fmt(`${w} 又 ${r}/${den}`);
      }
      return fmt(`${cnt}/${den}`);
    }

    container.innerHTML = `
      <div class="space-y-3">
        ${cfg.caption ? `<div class="text-sm font-bold text-[#8A5A32] text-center">${fmt(cfg.caption)}</div>` : ''}
        <div class="space-y-2.5">
          ${items.map((it, idx) => {
            const den = it.den || 4;
            const piesCount = it.piesCount || 3;
            const total = piesCount * den;
            const mask = vState.pieCompareMasks[idx];
            const cnt = mask.filter(Boolean).length;
            const matched = typeof it.target === 'number' && cnt === it.target;
            const col = it.color || (idx === 0 ? '#F59E0B' : '#0EA5E9');
            const baseCol = it.baseColor || (idx === 0 ? '#FEF3C7' : '#E0F2FE');
            const step = 360 / den;

            const piesHtml = Array.from({ length: piesCount }, (_, p) => {
              let paths = '';
              for (let s = 0; s < den; s++) {
                const gIdx = p * den + s;
                const filled = mask[gIdx];
                paths += `<path d="${slicePath(40, 40, 33, s * step, (s + 1) * step)}"
                  fill="${filled ? col : baseCol}" stroke="#7A3B08" stroke-width="2.1"
                  data-mpc-slice="${idx}:${gIdx}" class="cursor-pointer transition-colors hover:opacity-85"/>`;
              }
              return `<svg viewBox="0 0 80 80" width="76" height="76" class="shrink-0 select-none">${paths}</svg>`;
            }).join('');

            return `
              <div class="rounded-2xl border-2 p-3 space-y-2.5 transition-colors ${
                matched ? 'bg-emerald-50/75 border-emerald-400' : 'bg-[#FFFDF7] border-[#EEDAB6]'
              }">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2 text-base font-black text-[#7A3B08]">
                    <span class="inline-block w-3 h-3 rounded-full shrink-0" style="background:${col}"></span>
                    <span>請塗出 ${fmt(it.label)}</span>
                  </div>
                  <div class="flex items-center gap-1.5 text-sm font-extrabold">
                    <span class="text-[#6E533B]">已塗：</span>
                    <span class="tabular-nums" style="color:${col}">${formatReadout(cnt, den, it.displayMode)}</span>
                    ${matched ? `<span class="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-xs font-black">✅ 塗好了</span>` : ''}
                  </div>
                </div>
                <div class="flex items-center justify-center gap-2.5 sm:gap-4 py-0.5">
                  ${piesHtml}
                </div>
                <div class="flex flex-wrap items-center justify-center gap-1.5">
                  <button type="button" data-mpc-step="${idx}:-1"
                    class="btn-cream px-2.5 py-1 rounded-full text-xs font-extrabold cursor-pointer">－1 塊</button>
                  <button type="button" data-mpc-step="${idx}:1"
                    class="btn-cream px-2.5 py-1 rounded-full text-xs font-extrabold cursor-pointer">＋1 塊</button>
                  <button type="button" data-mpc-step="${idx}:${den}"
                    class="btn-cream px-2.5 py-1 rounded-full text-xs font-extrabold cursor-pointer">＋1 整圓</button>
                  <button type="button" data-mpc-clear="${idx}"
                    class="btn-cream px-2.5 py-1 rounded-full text-xs font-extrabold cursor-pointer text-[#8A5A32]">清空</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-mpc-slice]').forEach(el => {
      el.addEventListener('click', () => {
        const [idxStr, gIdxStr] = el.dataset.mpcSlice.split(':');
        const idx = Number(idxStr), gIdx = Number(gIdxStr);
        MathKit.SoundFX.click();
        vState.pieCompareMasks[idx][gIdx] = !vState.pieCompareMasks[idx][gIdx];
        renderMixedPieCompare(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });

    container.querySelectorAll('[data-mpc-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [idxStr, deltaStr] = btn.dataset.mpcStep.split(':');
        const idx = Number(idxStr), delta = Number(deltaStr);
        const mask = vState.pieCompareMasks[idx];
        const nextCnt = Math.max(0, Math.min(mask.length, mask.filter(Boolean).length + delta));
        MathKit.SoundFX.click();
        vState.pieCompareMasks[idx] = mask.map((_, i) => i < nextCnt);
        renderMixedPieCompare(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });

    container.querySelectorAll('[data-mpc-clear]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.mpcClear);
        MathKit.SoundFX.click();
        vState.pieCompareMasks[idx] = vState.pieCompareMasks[idx].map(() => false);
        renderMixedPieCompare(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });
  }

  /* =====================================================================
     5. 互動十格條／百格板小數教具 (decimal_grid)
     ===================================================================== */
  function renderDecimalGrid(container, cfg, vState, onChange) {
    const mode = cfg.mode || 'tenths'; // 'tenths' | 'hundredths'
    const maxCount = mode === 'tenths' ? (cfg.barsCount || 1) * 10 : 100;
    const stepVal = mode === 'tenths' ? 0.1 : 0.01;
    const decimals = mode === 'tenths' ? 1 : 2;
    const clickable = cfg.clickable !== false;
    const baseShaded = typeof cfg.baseShaded === 'number' ? cfg.baseShaded : null;
    const minCount = baseShaded !== null ? baseShaded : 0;
    if (vState.count === undefined) vState.count = cfg.shaded !== undefined ? cfg.shaded : minCount;

    const valStr = (vState.count * stepVal).toFixed(decimals);
    const baseStr = baseShaded !== null ? (baseShaded * stepVal).toFixed(decimals) : '';
    const addedCount = baseShaded !== null ? Math.max(0, vState.count - baseShaded) : 0;
    const addedStr = (addedCount * stepVal).toFixed(decimals);

    let gridHTML = '';
    if (mode === 'tenths') {
      const bars = cfg.barsCount || 1;
      gridHTML = Array.from({ length: bars }, (_, bi) => `
        <div class="flex w-full max-w-md mx-auto h-12 rounded-xl overflow-hidden border-2 border-[#7A3B08] bg-white">
          ${Array.from({ length: 10 }, (_, ci) => {
            const idx = bi * 10 + ci;
            const on = idx < vState.count;
            const isAdded = baseShaded !== null && idx >= baseShaded && on;
            const fillCls = !on ? 'bg-[#FFFDF7]' : (isAdded ? 'bg-teal-500' : 'bg-amber-400');
            const hoverCls = clickable ? (baseShaded !== null && idx < baseShaded ? 'cursor-default' : 'cursor-pointer hover:bg-teal-100') : '';
            return `<button type="button" data-dg="${idx}" ${clickable ? '' : 'disabled'}
              class="flex-1 border-r last:border-r-0 border-[#7A3B08]/35 transition-colors ${fillCls} ${hoverCls}"></button>`;
          }).join('')}
        </div>
      `).join('');
    } else {
      gridHTML = `
        <div class="grid grid-cols-10 gap-0.5 w-52 h-52 sm:w-56 sm:h-56 mx-auto p-1.5 rounded-2xl bg-[#FFF4D6] border-2 border-[#7A3B08]">
          ${Array.from({ length: 100 }, (_, i) => {
            const on = i < vState.count;
            const isAdded = baseShaded !== null && i >= baseShaded && on;
            const fillCls = !on ? 'bg-white' : (isAdded ? 'bg-amber-500' : 'bg-teal-500');
            return `<button type="button" data-dg="${i}" ${clickable ? '' : 'disabled'}
              class="rounded-[2px] border border-[#7A3B08]/20 ${fillCls} ${clickable ? 'cursor-pointer' : ''}"></button>`;
          }).join('')}
        </div>
      `;
    }

    const readoutHTML = baseShaded !== null
      ? `
        <div class="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#EEDAB6] tabular-nums text-xs sm:text-sm font-extrabold">
          <span class="inline-flex items-center gap-1 text-[#7A3B08]">
            <span class="w-3 h-3 rounded-sm bg-amber-400 border border-[#7A3B08]/50 inline-block"></span>
            原本 <strong class="text-amber-600">${baseStr}</strong>
          </span>
          <span class="text-[#8A5A32]">＋</span>
          <span class="inline-flex items-center gap-1 text-[#7A3B08]">
            <span class="w-3 h-3 rounded-sm bg-teal-500 border border-[#7A3B08]/50 inline-block"></span>
            再倒入 <strong class="text-teal-600">${addedStr}</strong>
          </span>
        </div>
      `
      : `
        <div class="inline-block px-3.5 py-1 rounded-full bg-white border-2 border-[#EEDAB6] tabular-nums text-xs sm:text-sm font-extrabold">
          ${cfg.hideReadout ? `已塗色 <strong class="text-amber-600">${vState.count}</strong> 格` : `目前小數：<strong class="text-amber-600">${valStr}</strong>`}
        </div>
      `;

    container.innerHTML = `
      <div class="space-y-3 text-center">
        ${gridHTML}
        ${clickable ? `
          <div class="space-y-2">
            ${readoutHTML}
            <div class="flex flex-wrap items-center justify-center gap-1.5 text-xs font-extrabold">
              ${mode === 'hundredths' ? `<button type="button" data-dstep="-10" class="btn-cream min-h-[38px] px-3 py-1.5 rounded-full cursor-pointer">−0.1</button>` : ''}
              <button type="button" data-dstep="-1" class="btn-cream min-h-[38px] px-3.5 py-1.5 rounded-full cursor-pointer">−${stepVal}</button>
              <button type="button" data-dstep="1" class="btn-cream min-h-[38px] px-3.5 py-1.5 rounded-full cursor-pointer">+${stepVal}</button>
              ${mode === 'hundredths' ? `<button type="button" data-dstep="10" class="btn-cream min-h-[38px] px-3 py-1.5 rounded-full cursor-pointer">+0.1</button>` : ''}
            </div>
          </div>
        ` : `
          <div class="text-xs sm:text-sm font-extrabold text-[#7A3B08]">
            ${fmt(cfg.caption || (cfg.hideReadout ? `數數看塗色了幾格！（1 格 ＝ ${stepVal}）` : `塗色代表：${valStr}`))}
          </div>
        `}
      </div>
    `;

    if (clickable) {
      container.querySelectorAll('[data-dg]').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.dg);
          if (i < minCount) return;
          MathKit.SoundFX.click();
          const next = (i + 1 === vState.count) ? i : i + 1;
          vState.count = Math.max(minCount, next);
          renderDecimalGrid(container, cfg, vState, onChange);
          if (onChange) onChange(vState);
        });
      });
      container.querySelectorAll('[data-dstep]').forEach(btn => {
        btn.addEventListener('click', () => {
          const d = Number(btn.dataset.dstep);
          MathKit.SoundFX.click();
          vState.count = Math.max(minCount, Math.min(maxCount, vState.count + d));
          renderDecimalGrid(container, cfg, vState, onChange);
          if (onChange) onChange(vState);
        });
      });
    }
  }

  /* =====================================================================
     6. 位值表與小數點搬家機 (place_value — 手機直式獨立小數點欄不重疊、空白格不放黑點)
     ===================================================================== */
  function renderPlaceValue(container, cfg, vState) {
    const isBlank = !!cfg.blank;
    const hideLabels = !!cfg.hideLabels;
    const base = cfg.baseValue !== undefined ? cfg.baseValue : 3.45;
    const hasSecond = cfg.secondValue !== undefined;
    if (vState.shift === undefined) vState.shift = 0;

    function splitDigits(n) {
      const fixed = Number(n.toPrecision(10)).toFixed(3);
      const [intPart, rawDecPart] = fixed.split('.');
      const decPart = rawDecPart.replace(/0+$/, '');
      const padded = intPart.padStart(3, ' ');
      return {
        left: [
          padded[padded.length - 3].trim() || '',
          padded[padded.length - 2].trim() || '',
          padded[padded.length - 1]
        ],
        right: [
          decPart[0] || '',
          decPart[1] || '',
          decPart[2] || ''
        ]
      };
    }

    const val = Number((base * Math.pow(10, vState.shift)).toPrecision(10));
    const d1 = splitDigits(val);
    const d2 = hasSecond ? splitDigits(cfg.secondValue) : null;

    const leftMeta = [
      { label: '百', full: '百位' },
      { label: '十', full: '十位' },
      { label: '個', full: '個位' }
    ];
    const rightMeta = [
      { label: '十分', full: '十分位' },
      { label: '百分', full: '百分位' },
      { label: '千分', full: '千分位' }
    ];

    const colCard = (meta, val1, val2) => {
      const digit1 = isBlank ? '' : val1;
      const digit2 = hasSecond ? val2 : '';
      const isHighlight = !isBlank && !hasSecond && cfg.highlightDigit !== undefined && digit1 === String(cfg.highlightDigit);
      return `
        <div class="flex-1 min-w-0 ${isHighlight ? 'bg-amber-50 border-amber-400' : 'bg-white border-[#EEDAB6]'} border-2 rounded-xl py-2 px-0.5 sm:px-1.5">
          <div class="text-[11px] sm:text-xs font-bold ${isHighlight ? 'text-amber-700' : 'text-[#8A5A32]'} whitespace-nowrap">
            ${hideLabels
              ? (isHighlight ? '？位' : '&nbsp;')
              : `<span class="sm:hidden">${meta.label}</span><span class="hidden sm:inline">${meta.full}</span>`}
          </div>
          <div class="text-xl sm:text-2xl font-black tabular-nums ${isHighlight ? 'text-amber-700' : 'text-[#5C3310]'} mt-0.5 min-h-[1.75rem] sm:min-h-[2rem]">${digit1 === '' ? '&nbsp;' : digit1}</div>
          ${hasSecond ? `<div class="text-xl sm:text-2xl font-black tabular-nums text-sky-600 mt-1 pt-1 border-t border-dashed border-[#EEDAB6] min-h-[1.95rem] sm:min-h-[2.2rem]">${digit2 === '' ? '&nbsp;' : digit2}</div>` : ''}
        </div>
      `;
    };

    container.innerHTML = `
      <div class="space-y-3 text-center">
        <div class="flex items-stretch gap-1 sm:gap-1.5 max-w-lg mx-auto">
          ${hasSecond && cfg.operator ? `
            <div class="flex flex-col justify-end pb-2.5 w-6 sm:w-7 shrink-0 text-xl sm:text-2xl font-black text-sky-600 leading-none">${cfg.operator}</div>
          ` : ''}
          ${leftMeta.map((m, i) => colCard(m, d1.left[i], d2 ? d2.left[i] : '')).join('')}
          <div class="flex flex-col ${hasSecond ? 'justify-end gap-2 pb-2' : 'justify-end pb-1.5'} items-center w-3 sm:w-4 shrink-0 text-2xl sm:text-3xl font-black text-rose-500 leading-none">
            <span>.</span>
            ${hasSecond ? '<span>.</span>' : ''}
          </div>
          ${rightMeta.map((m, i) => colCard(m, d1.right[i], d2 ? d2.right[i] : '')).join('')}
        </div>
        ${cfg.caption ? `<p class="text-xs sm:text-sm font-bold text-[#8A5A32]">${fmt(cfg.caption)}</p>` : ''}
        ${!isBlank && !hasSecond && cfg.interactive !== false ? `
          <div class="grid grid-cols-3 gap-1.5 max-w-md mx-auto text-xs font-extrabold">
            <button type="button" data-pv="-1" class="btn-cream min-h-[38px] px-2 py-1.5 rounded-full cursor-pointer">÷ 10</button>
            <button type="button" data-pv="0" class="btn-cream min-h-[38px] px-2 py-1.5 rounded-full cursor-pointer">還原 ${base}</button>
            <button type="button" data-pv="1" class="btn-cream min-h-[38px] px-2 py-1.5 rounded-full cursor-pointer">× 10</button>
          </div>
          <div class="text-xs font-extrabold text-[#7A3B08] tabular-nums">
            目前數值：<strong class="text-amber-600 text-base">${val}</strong>
          </div>
        ` : ''}
      </div>
    `;

    container.querySelectorAll('[data-pv]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        const op = Number(btn.dataset.pv);
        if (op === 0) vState.shift = 0;
        else vState.shift = Math.max(-3, Math.min(3, vState.shift + op));
        renderPlaceValue(container, cfg, vState);
      });
    });
  }

  /* =====================================================================
     7. 互動方格周長與面積實驗板 (grid_geo — 圖形探險島)
     ===================================================================== */
  function renderGridGeo(container, cfg, vState) {
    const w = cfg.w || 4;
    const h = cfg.h || 3;
    const cutW = cfg.cutW || 0;
    const cutH = cfg.cutH || 0;
    if (vState.view === undefined) vState.view = cfg.defaultView || 'both'; // 'perimeter' | 'area' | 'both'

    const cell = 34, pad = 26;
    const svgW = w * cell + pad * 2;
    const svgH = h * cell + pad * 2;

    let cells = '';
    for (let r = 0; r < h; r++) {
      for (let c = 0; c < w; c++) {
        if (cutW > 0 && cutH > 0 && r < cutH && c >= w - cutW) continue;
        const x = pad + c * cell;
        const y = pad + r * cell;
        const fill = (vState.view === 'area' || vState.view === 'both') ? '#A7F3D0' : '#FFFFFF';
        cells += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${fill}" stroke="#94A3B8" stroke-width="1.2"/>`;
      }
    }

    // 外圍周長線
    let outlinePath = '';
    if (cutW > 0 && cutH > 0) {
      const x0 = pad, y0 = pad;
      const x1 = pad + (w - cutW) * cell;
      const y1 = pad + cutH * cell;
      const x2 = pad + w * cell;
      const y2 = pad + h * cell;
      outlinePath = `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${y1} L ${x2} ${y1} L ${x2} ${y2} L ${x0} ${y2} Z`;
    } else {
      outlinePath = `M ${pad} ${pad} H ${pad + w * cell} V ${pad + h * cell} H ${pad} Z`;
    }
    const perimStroke = (vState.view === 'perimeter' || vState.view === 'both') ? '#E11D48' : '#7A3B08';
    const perimWidth = (vState.view === 'perimeter' || vState.view === 'both') ? 4.5 : 2.5;

    const unit = cfg.unit || '公分';

    container.innerHTML = `
      <div class="space-y-3 text-center">
        <svg viewBox="0 0 ${svgW} ${svgH}" width="${Math.min(260, svgW)}" height="${Math.min(210, svgH)}" class="mx-auto">
          ${cells}
          <path d="${outlinePath}" fill="none" stroke="${perimStroke}" stroke-width="${perimWidth}" stroke-linejoin="round"/>
          <text x="${pad + (w * cell) / 2}" y="${pad + h * cell + 19}" text-anchor="middle" font-size="13" font-weight="800" fill="#7A3B08">${cfg.bottomLabel || `${w} ${unit}`}</text>
          <text x="${pad - 12}" y="${pad + (h * cell) / 2 + 4}" text-anchor="middle" font-size="13" font-weight="800" fill="#7A3B08">${cfg.leftLabel || `${h}`}</text>
        </svg>
        <div class="flex flex-wrap items-center justify-center gap-1.5 text-xs font-extrabold">
          <button type="button" data-gv="perimeter" class="px-3 py-1 rounded-full border-2 cursor-pointer ${vState.view === 'perimeter' ? 'bg-rose-500 text-white border-rose-600' : 'btn-cream'}">📏 看外圍周長（紅線）</button>
          <button type="button" data-gv="area" class="px-3 py-1 rounded-full border-2 cursor-pointer ${vState.view === 'area' ? 'bg-emerald-500 text-white border-emerald-600' : 'btn-cream'}">🟩 看內部面積（綠格）</button>
          <button type="button" data-gv="both" class="px-3 py-1 rounded-full border-2 cursor-pointer ${vState.view === 'both' ? 'bg-amber-500 text-white border-amber-600' : 'btn-cream'}">👀 同時觀察</button>
        </div>
        <div class="text-xs font-bold text-[#8A5A32]">
          每一小格邊長都是 1 ${unit}（1 格面積 ＝ 1 平方${unit}）
        </div>
      </div>
    `;

    container.querySelectorAll('[data-gv]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.view = btn.dataset.gv;
        renderGridGeo(container, cfg, vState);
      });
    });
  }

  /* =====================================================================
     8. 高年級幾何面積割補實驗板 (shape_area — 面積大師 Level 2)
     ===================================================================== */
  function renderShapeArea(container, cfg, vState) {
    const shape = cfg.shape || 'triangle'; // 'triangle' | 'parallelogram' | 'trapezoid'
    if (vState.transformed === undefined) vState.transformed = false;

    let svgBody = '';
    let toggleText = '';
    let formulaTip = '';

    if (shape === 'triangle') {
      const b = cfg.base || 10, h = cfg.height || 6;
      const triType = cfg.triType || 'acute';

      if (triType === 'obtuse') {
        // 鈍角三角形（高落在底邊延長線外側！複製倒拼成同底等高平行四邊形）
        const bx1 = 104, bx2 = 224, botY = 120; // 底長 120
        const ax = 54, topY = 36;               // 頂點伸出左側（鈍角在 bx1！）
        const done = !!vState.transformed;
        toggleText = done ? '↩ 還原單一鈍角三角形' : '✨ 複製倒拼成平行四邊形看看！';
        formulaTip = done
          ? '兩個全等的鈍角三角形（○＝○）倒拼成同底等高平行四邊形！所以 1 塊面積一樣是 底 × 高 ÷ 2！'
          : '鈍角三角形的「高」會落在底邊延長線的外面，記得用垂直的高喔！';
        // 黃色鈍角三角形重心 & 倒拼藍色鈍角三角形重心（平行四邊形頂點 bx1,botY -> bx2,botY -> bx2-(bx1-ax)=174,topY -> ax,topY）
        const pTopRight = bx2 - (bx1 - ax); // 174
        const ycX = ((bx1 + bx2 + ax) / 3).toFixed(1), ycY = ((botY * 2 + topY) / 3).toFixed(1);
        const bcX = ((ax + pTopRight + bx2) / 3).toFixed(1), bcY = ((topY * 2 + botY) / 3).toFixed(1);

        svgBody = `
          <!-- 底邊向左延伸的虛線（為了畫出外面的高） -->
          <line x1="${ax}" y1="${botY}" x2="${bx1}" y2="${botY}" stroke="#94A3B8" stroke-width="2.2" stroke-dasharray="5 4"/>
          <!-- 黃色鈍角三角形 -->
          <polygon points="${bx1},${botY} ${bx2},${botY} ${ax},${topY}" fill="#FDE68A" stroke="#7A3B08" stroke-width="3" stroke-linejoin="round"/>
          ${done ? `
            <!-- 藍色倒拼全等鈍角三角形，合體成平行四邊形 -->
            <polygon points="${ax},${topY} ${pTopRight},${topY} ${bx2},${botY}" fill="#BFDBFE" fill-opacity="0.78" stroke="#2563EB" stroke-width="2.6" stroke-dasharray="5 3" stroke-linejoin="round"/>
            <circle cx="${ycX}" cy="${ycY}" r="9" fill="none" stroke="#B45309" stroke-width="3"/>
            <circle cx="${bcX}" cy="${bcY}" r="9" fill="none" stroke="#1D4ED8" stroke-width="3"/>
          ` : ''}
          <!-- 外部垂直高（紅虛線＋直角符號） -->
          <line x1="${ax}" y1="${topY}" x2="${ax}" y2="${botY}" stroke="#E11D48" stroke-width="2.6" stroke-dasharray="5 3"/>
          <rect x="${ax}" y="${botY - 12}" width="12" height="12" fill="none" stroke="#E11D48" stroke-width="2"/>
          <text x="${ax - 6}" y="${(topY + botY) / 2 + 4}" text-anchor="end" font-size="13" font-weight="900" fill="#E11D48">高 = ${h} cm</text>
          <text x="${(bx1 + bx2) / 2}" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="#7A3B08">底 = ${b} cm</text>
          ${cfg.slant && !done ? `<text x="96" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#64748B">斜邊 ${cfg.slant} cm</text>` : ''}
        `;
      } else if (triType === 'right') {
        // 直角三角形（左邊垂直邊就是高！補 1 塊全等直角三角形直接變長方形 ○＝○）
        const rx = 54, ry = 28, rw = 162, rh = 92;
        const rightX = rx + rw, botY = ry + rh;
        const done = !!vState.transformed;
        toggleText = done ? '↩ 還原單一直角三角形' : '✨ 補成長方形看看（為什麼要 ÷2？）';
        formulaTip = done
          ? '兩塊全等的直角三角形（○＝○）剛好拼成一個完整長方形！所以長方形面積 ＝ 三角形面積 × 2！'
          : '直角三角形兩條互相垂直的邊，就是「底」和「高」！';
        const ycX = ((rx * 2 + rightX) / 3).toFixed(1), ycY = ((ry + botY * 2) / 3).toFixed(1);
        const bcX = ((rx + rightX * 2) / 3).toFixed(1), bcY = ((ry * 2 + botY) / 3).toFixed(1);

        svgBody = `
          <rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="none" stroke="#D97706" stroke-width="2" stroke-dasharray="6 4"/>
          <polygon points="${rx},${ry} ${rx},${botY} ${rightX},${botY}" fill="#FDE68A" stroke="#7A3B08" stroke-width="3" stroke-linejoin="round"/>
          ${done ? `
            <polygon points="${rx},${ry} ${rightX},${ry} ${rightX},${botY}" fill="#BFDBFE" fill-opacity="0.76" stroke="#2563EB" stroke-width="2.6" stroke-dasharray="5 3" stroke-linejoin="round"/>
            <circle cx="${ycX}" cy="${ycY}" r="9.5" fill="none" stroke="#B45309" stroke-width="3.2"/>
            <circle cx="${bcX}" cy="${bcY}" r="9.5" fill="none" stroke="#1D4ED8" stroke-width="3.2"/>
          ` : ''}
          <line x1="${rx}" y1="${ry}" x2="${rx}" y2="${botY}" stroke="#E11D48" stroke-width="3.2"/>
          <rect x="${rx}" y="${botY - 13}" width="13" height="13" fill="none" stroke="#E11D48" stroke-width="2.2"/>
          <text x="${rx - 8}" y="${ry + rh / 2 + 5}" text-anchor="end" font-size="13" font-weight="900" fill="#E11D48">高 = ${h} cm</text>
          <text x="${rx + rw / 2}" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="#7A3B08">底 = ${b} cm</text>
        `;
      } else {
        // 銳角三角形（補成長方形，左 ○＝○、右 ✕＝✕）
        const rw = cfg.rectW || 170;
        const rh = cfg.rectH || 92;
        const rx = 38;
        const ry = 120 - rh;
        const ratio = cfg.apexRatio !== undefined ? cfg.apexRatio : 0.38;
        const ax = rx + Math.round(rw * ratio);
        const rightX = rx + rw;
        const botY = ry + rh;

        const leftW = ax - rx;
        const rightW = rightX - ax;
        const markR = Math.max(6, Math.min(8.5, Math.min(leftW, rightW) * 0.17));

        const tlX = ((rx * 2 + ax) / 3).toFixed(1), tlY = ((ry * 2 + botY) / 3).toFixed(1);
        const blX = ((rx + ax * 2) / 3).toFixed(1), blY = ((ry + botY * 2) / 3).toFixed(1);
        const trX = ((ax + rightX * 2) / 3).toFixed(1), trY = ((ry * 2 + botY) / 3).toFixed(1);
        const brX = ((ax * 2 + rightX) / 3).toFixed(1), brY = ((ry + botY * 2) / 3).toFixed(1);
        const cr = (markR * 0.85).toFixed(1);

        toggleText = vState.transformed ? '↩ 還原成單一三角形' : '✨ 補成長方形看看（為什麼要 ÷2？）';
        formulaTip = vState.transformed
          ? '左邊 ○＝○、右邊 ✕＝✕！黃色三角形（○＋✕）剛好是整個長方形的一半 → 底 × 高 ÷ 2'
          : '三角形面積 ＝ 底 × 高 ÷ 2';
        svgBody = `
          <rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="${vState.transformed ? '#FEF3C7' : 'none'}" stroke="#D97706" stroke-width="2" stroke-dasharray="6 4"/>
          <polygon points="${rx},${botY} ${rightX},${botY} ${ax},${ry}" fill="#FDE68A" stroke="#7A3B08" stroke-width="3" stroke-linejoin="round"/>
          ${vState.transformed ? `
            <polygon points="${rx},${botY} ${ax},${ry} ${rx},${ry}" fill="#BFDBFE" fill-opacity="0.74" stroke="#2563EB" stroke-width="2" stroke-dasharray="4 3"/>
            <polygon points="${rightX},${botY} ${ax},${ry} ${rightX},${ry}" fill="#BFDBFE" fill-opacity="0.74" stroke="#2563EB" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="${tlX}" cy="${tlY}" r="${markR.toFixed(1)}" fill="none" stroke="#1D4ED8" stroke-width="3"/>
            <circle cx="${blX}" cy="${blY}" r="${markR.toFixed(1)}" fill="none" stroke="#B45309" stroke-width="3"/>
            <g stroke="#1D4ED8" stroke-width="3" stroke-linecap="round">
              <line x1="${(Number(trX) - Number(cr)).toFixed(1)}" y1="${(Number(trY) - Number(cr)).toFixed(1)}" x2="${(Number(trX) + Number(cr)).toFixed(1)}" y2="${(Number(trY) + Number(cr)).toFixed(1)}"/>
              <line x1="${(Number(trX) + Number(cr)).toFixed(1)}" y1="${(Number(trY) - Number(cr)).toFixed(1)}" x2="${(Number(trX) - Number(cr)).toFixed(1)}" y2="${(Number(trY) + Number(cr)).toFixed(1)}"/>
            </g>
            <g stroke="#B45309" stroke-width="3" stroke-linecap="round">
              <line x1="${(Number(brX) - Number(cr)).toFixed(1)}" y1="${(Number(brY) - Number(cr)).toFixed(1)}" x2="${(Number(brX) + Number(cr)).toFixed(1)}" y2="${(Number(brY) + Number(cr)).toFixed(1)}"/>
              <line x1="${(Number(brX) + Number(cr)).toFixed(1)}" y1="${(Number(brY) - Number(cr)).toFixed(1)}" x2="${(Number(brX) - Number(cr)).toFixed(1)}" y2="${(Number(brY) + Number(cr)).toFixed(1)}"/>
            </g>
          ` : ''}
          <line x1="${ax}" y1="${ry}" x2="${ax}" y2="${botY}" stroke="#E11D48" stroke-width="2.6" stroke-dasharray="5 3"/>
          <rect x="${ratio > 0.6 ? ax - 12 : ax}" y="${botY - 12}" width="12" height="12" fill="none" stroke="#E11D48" stroke-width="2"/>
          <text x="${rx + rw / 2}" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="#7A3B08">底 = ${b} cm</text>
          <text x="${rightX + 9}" y="${ry + rh / 2 + 5}" font-size="13" font-weight="900" fill="#E11D48">高 = ${h} cm</text>
          ${cfg.slant && !vState.transformed ? `<text x="${rx + Math.round(leftW * 0.42)}" y="${ry + Math.round(rh * 0.36)}" text-anchor="middle" font-size="12" font-weight="800" fill="#64748B">斜邊 ${cfg.slant} cm</text>` : ''}
        `;
      }
    } else if (shape === 'parallelogram') {
      const b = cfg.base || 12, h = cfg.height || 5;
      const done = !!vState.transformed;
      const dx = done ? 145 : 0;
      toggleText = done ? '↩ 還原平行四邊形' : '✂️ 剪下左邊直角三角形平移到右邊！';
      formulaTip = done
        ? '左邊藍色三角形「平移」到右邊，和黃色部分拼成完整長方形 → 面積 ＝ 底 × 高！'
        : '平行四邊形面積 ＝ 底 × 高（不是乘斜邊喔！）';
      svgBody = `
        <!-- 左邊原位虛線空位（平移後顯示原本剪下的地方） -->
        <polygon id="sa-para-ghost" points="70,30 70,120 35,120" fill="#E0F2FE" fill-opacity="0.35" stroke="#0284C7" stroke-width="2" stroke-dasharray="5 4" opacity="${done ? 1 : 0}"/>
        <!-- 黃色不動主體（右邊梯形） -->
        <polygon points="70,30 215,30 180,120 70,120" fill="#FDE68A" stroke="#7A3B08" stroke-width="3" stroke-linejoin="round"/>
        <!-- 剪下並水平平移的藍色直角三角形（明顯顏色對比） -->
        <g id="sa-para-tri" transform="translate(${dx} 0)">
          <polygon points="70,30 70,120 35,120" fill="#7DD3FC" stroke="#0369A1" stroke-width="3" stroke-linejoin="round"/>
        </g>
        <!-- 頂部水平平移箭頭指示 -->
        <g id="sa-para-arrow" opacity="${done ? 1 : 0}">
          <line x1="62" y1="16" x2="196" y2="16" stroke="#0284C7" stroke-width="2.4" stroke-dasharray="5 3"/>
          <polygon points="194,11 204,16 194,21" fill="#0284C7"/>
          <text x="130" y="12" text-anchor="middle" font-size="11" font-weight="900" fill="#0369A1">水平平移 →</text>
        </g>
        <line x1="70" y1="30" x2="70" y2="120" stroke="#E11D48" stroke-width="2.6" stroke-dasharray="5 3"/>
        <rect x="70" y="108" width="12" height="12" fill="none" stroke="#E11D48" stroke-width="2"/>
        <text id="sa-para-bot" x="${done ? 142 : 108}" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="${done ? '#065F46' : '#7A3B08'}">${done ? `長（底）= ${b} cm` : `底 = ${b} cm`}</text>
        <text x="114" y="80" text-anchor="middle" font-size="13" font-weight="900" fill="#E11D48">高 = ${h} cm</text>
        ${cfg.slant ? `<text id="sa-para-slant" x="224" y="80" font-size="12" font-weight="800" fill="#64748B" opacity="${done ? 0 : 1}">斜邊 ${cfg.slant}</text>` : ''}
      `;
    } else {
      const top = cfg.top || 6, bot = cfg.bottom || 10, h = cfg.height || 5;
      const done = !!vState.transformed;
      toggleText = done ? '↩ 還原單一梯形' : '✨ 倒拼成大平行四邊形看看！';
      formulaTip = done
        ? `大平行四邊形的底 ＝ 上底(${top}) ＋ 下底(${bot})，1 塊黃色梯形剛好是一半 → (${top} ＋ ${bot}) × ${h} ÷ 2`
        : '梯形面積 ＝ (上底 ＋ 下底) × 高 ÷ 2';
      svgBody = `
        <polygon points="55,32 135,32 165,120 35,120" fill="#FDE68A" stroke="#7A3B08" stroke-width="3" stroke-linejoin="round"/>
        ${done ? `
          <polygon points="135,32 265,32 245,120 165,120" fill="#BFDBFE" fill-opacity="0.78" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 3"/>
          <!-- 倒拼藍色梯形的上、下底標示（對照為什麼要「上底 ＋ 下底」） -->
          <text x="200" y="23" text-anchor="middle" font-size="13" font-weight="900" fill="#7A3B08">＋ 下底 = ${bot} cm</text>
          <text x="205" y="142" text-anchor="middle" font-size="13" font-weight="900" fill="#0284C7">＋ 上底 = ${top} cm</text>
        ` : ''}
        <line x1="55" y1="32" x2="55" y2="120" stroke="#E11D48" stroke-width="2.6" stroke-dasharray="5 3"/>
        <rect x="55" y="108" width="12" height="12" fill="none" stroke="#E11D48" stroke-width="2"/>
        <text x="95" y="23" text-anchor="middle" font-size="13" font-weight="900" fill="#0284C7">上底 = ${top} cm</text>
        <text x="100" y="142" text-anchor="middle" font-size="13" font-weight="900" fill="#7A3B08">下底 = ${bot} cm</text>
        <text x="100" y="80" text-anchor="middle" font-size="13" font-weight="900" fill="#E11D48">高 = ${h} cm</text>
      `;
    }

    container.innerHTML = `
      <div class="space-y-2.5 text-center">
        <svg viewBox="0 0 286 154" class="w-full max-w-[300px] sm:max-w-[380px] mx-auto block overflow-visible">
          ${svgBody}
        </svg>
        <button type="button" data-stoggle="1" class="btn-cream px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold cursor-pointer">
          ${toggleText}
        </button>
        <div class="text-xs sm:text-sm font-bold text-[#8A5A32]">💡 ${formulaTip}</div>
      </div>
    `;

    container.querySelector('[data-stoggle]').addEventListener('click', () => {
      MathKit.SoundFX.click();
      if (shape === 'parallelogram') {
        if (vState.paraRaf) cancelAnimationFrame(vState.paraRaf);
        const target = !vState.transformed;
        const fromDx = target ? 0 : 145;
        const toDx = target ? 145 : 0;
        const tri = container.querySelector('#sa-para-tri');
        const ghost = container.querySelector('#sa-para-ghost');
        const arrow = container.querySelector('#sa-para-arrow');
        const slant = container.querySelector('#sa-para-slant');
        const btn = container.querySelector('[data-stoggle]');
        if (btn) btn.disabled = true;
        const t0 = performance.now();
        const dur = 1350;
        const step = (ts) => {
          if (!container.isConnected) { vState.paraRaf = null; return; }
          const raw = Math.min(1, (ts - t0) / dur);
          const p = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
          const curDx = fromDx + (toDx - fromDx) * p;
          const progress = curDx / 145;
          if (tri) tri.setAttribute('transform', `translate(${curDx.toFixed(1)} 0)`);
          if (ghost) ghost.setAttribute('opacity', Math.min(1, progress * 1.6).toFixed(2));
          if (arrow) arrow.setAttribute('opacity', Math.min(1, progress * 1.4).toFixed(2));
          if (slant) slant.setAttribute('opacity', Math.max(0, 1 - progress * 2).toFixed(2));
          if (raw < 1) {
            vState.paraRaf = requestAnimationFrame(step);
          } else {
            vState.paraRaf = null;
            vState.transformed = target;
            MathKit.SoundFX.pop(target ? 2 : 0);
            renderShapeArea(container, cfg, vState);
          }
        };
        vState.paraRaf = requestAnimationFrame(step);
        return;
      }
      vState.transformed = !vState.transformed;
      renderShapeArea(container, cfg, vState);
    });
  }

  /* =====================================================================
     5b. 雙小數並排互動塗色對照板 (decimal_compare — 讓孩子自己分別塗出兩數再比大小)
     ===================================================================== */
  function renderDecimalCompare(container, cfg, vState, onChange) {
    const mode = cfg.mode || 'hundredths'; // 'hundredths' | 'tenths'
    const barsCount = cfg.barsCount || 2;
    const maxCount = mode === 'tenths' ? barsCount * 10 : 100;
    const stepVal = mode === 'tenths' ? 0.1 : 0.01;
    const leftCfg = cfg.left || { label: '0.3', color: 'teal' };
    const rightCfg = cfg.right || { label: '0.29', color: 'amber' };

    if (!vState.compareCounts) {
      vState.compareCounts = [leftCfg.shaded || 0, rightCfg.shaded || 0];
    }

    const palette = {
      teal:  { cell: 'bg-teal-500',  badge: 'bg-teal-600 text-white',  border: 'border-teal-300',  text: 'text-teal-700' },
      amber: { cell: 'bg-amber-500', badge: 'bg-amber-500 text-white', border: 'border-amber-300', text: 'text-amber-700' }
    };

    const buildBoard = (item, idx) => {
      const count = vState.compareCounts[idx];
      const pal = palette[item.color] || (idx === 0 ? palette.teal : palette.amber);

      if (mode === 'tenths') {
        const barsHTML = Array.from({ length: barsCount }, (_, bi) => `
          <div class="flex w-full h-9 sm:h-10 rounded-xl overflow-hidden border-2 border-[#7A3B08] bg-white">
            ${Array.from({ length: 10 }, (_, ci) => {
              const cellIdx = bi * 10 + ci;
              const on = cellIdx < count;
              return `<button type="button" data-dc-cell="${idx}:${cellIdx}"
                class="flex-1 border-r last:border-r-0 border-[#7A3B08]/35 transition-colors cursor-pointer ${on ? pal.cell : 'bg-[#FFFDF7]'}"></button>`;
            }).join('')}
          </div>
        `).join('');

        return `
          <div class="bg-white border-2 ${pal.border} rounded-2xl p-2.5 sm:p-3 space-y-2">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <span class="px-3 py-0.5 rounded-full text-xs sm:text-sm font-black ${pal.badge}">塗出 ${item.label}</span>
              <span class="text-xs sm:text-sm font-extrabold ${pal.text} tabular-nums">已塗 ${count} 格</span>
            </div>
            <div class="space-y-1.5">${barsHTML}</div>
            <div class="flex items-center justify-center gap-1.5 text-xs font-extrabold">
              <button type="button" data-dc-step="${idx}:-1" class="btn-cream min-h-[34px] px-3 py-1 rounded-full cursor-pointer">−0.1</button>
              <button type="button" data-dc-step="${idx}:1" class="btn-cream min-h-[34px] px-3 py-1 rounded-full cursor-pointer">+0.1</button>
              <button type="button" data-dc-clear="${idx}" class="btn-cream min-h-[34px] px-2.5 py-1 rounded-full cursor-pointer">清空</button>
            </div>
          </div>
        `;
      }

      // 並排雙百格板（手機直式 grid-cols-2 同排對照超直覺！）
      return `
        <div class="bg-white border-2 ${pal.border} rounded-2xl p-2 sm:p-3 space-y-2 flex flex-col items-center">
          <div class="flex items-center justify-between w-full gap-1">
            <span class="px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-black ${pal.badge} whitespace-nowrap">塗出 ${item.label}</span>
            <span class="text-xs font-extrabold ${pal.text} tabular-nums whitespace-nowrap">${count} 格</span>
          </div>
          <div class="grid grid-cols-10 gap-[1.5px] w-full max-w-[164px] aspect-square p-1 rounded-xl bg-[#FFF4D6] border-2 border-[#7A3B08]">
            ${Array.from({ length: 100 }, (_, i) => {
              const on = i < count;
              return `<button type="button" data-dc-cell="${idx}:${i}"
                class="rounded-[1.5px] border border-[#7A3B08]/20 cursor-pointer ${on ? pal.cell : 'bg-white'}"></button>`;
            }).join('')}
          </div>
          <div class="grid grid-cols-2 gap-1 w-full max-w-[164px] text-xs font-extrabold">
            <button type="button" data-dc-step="${idx}:10" class="btn-cream min-h-[34px] py-1 rounded-lg cursor-pointer">+0.1</button>
            <button type="button" data-dc-step="${idx}:1" class="btn-cream min-h-[34px] py-1 rounded-lg cursor-pointer">+0.01</button>
            <button type="button" data-dc-step="${idx}:-10" class="btn-cream min-h-[34px] py-1 rounded-lg cursor-pointer">−0.1</button>
            <button type="button" data-dc-step="${idx}:-1" class="btn-cream min-h-[34px] py-1 rounded-lg cursor-pointer">−0.01</button>
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="space-y-2.5 text-center">
        <div class="${mode === 'tenths' ? 'space-y-2.5 max-w-md mx-auto' : 'grid grid-cols-2 gap-2 sm:gap-3.5 max-w-md mx-auto'}">
          ${buildBoard(leftCfg, 0)}
          ${buildBoard(rightCfg, 1)}
        </div>
        ${cfg.caption ? `<p class="text-xs sm:text-sm font-extrabold text-[#7A3B08]">${cfg.caption}</p>` : ''}
      </div>
    `;

    container.querySelectorAll('[data-dc-cell]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [idxStr, cellStr] = btn.dataset.dcCell.split(':');
        const idx = Number(idxStr), ci = Number(cellStr);
        MathKit.SoundFX.click();
        vState.compareCounts[idx] = (ci + 1 === vState.compareCounts[idx]) ? ci : ci + 1;
        renderDecimalCompare(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });

    container.querySelectorAll('[data-dc-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [idxStr, deltaStr] = btn.dataset.dcStep.split(':');
        const idx = Number(idxStr), d = Number(deltaStr);
        MathKit.SoundFX.click();
        vState.compareCounts[idx] = Math.max(0, Math.min(maxCount, vState.compareCounts[idx] + d));
        renderDecimalCompare(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });

    container.querySelectorAll('[data-dc-clear]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.dcClear);
        MathKit.SoundFX.click();
        vState.compareCounts[idx] = 0;
        renderDecimalCompare(container, cfg, vState, onChange);
        if (onChange) onChange(vState);
      });
    });
  }

  /* =====================================================================
     9. 低年級點數場景教具 (count_scene) — 點擊物件依序標出 1, 2, 3...
     ===================================================================== */
  function renderCountScene(container, cfg, vState) {
    const total = cfg.count || 7;
    const icon = cfg.itemIcon || '🍎';
    if (!Array.isArray(vState.tappedOrder)) vState.tappedOrder = [];

    const posPreset = [
      [18, 22], [46, 16], [76, 24],
      [30, 52], [62, 50],
      [20, 78], [52, 80], [82, 74], [38, 32], [70, 38]
    ];

    container.innerHTML = `
      <div class="space-y-2.5 text-center">
        <div class="relative mx-auto w-full max-w-xs h-44 rounded-2xl border-2 border-[#EEDAB6] bg-gradient-to-b from-[#F4FCE3] to-[#E6F4C7] overflow-hidden select-none">
          ${Array.from({ length: total }, (_, i) => {
            const [px, py] = posPreset[i % posPreset.length];
            const orderIdx = vState.tappedOrder.indexOf(i);
            const counted = orderIdx >= 0;
            return `
              <button type="button" data-cs-idx="${i}"
                style="left:${px}%;top:${py}%;transform:translate(-50%,-50%);"
                class="absolute w-12 h-12 rounded-full flex items-center justify-center text-3xl cursor-pointer transition-transform active:scale-90 ${
                  counted ? 'bg-amber-100/90 ring-2 ring-amber-500 scale-105' : 'hover:scale-110'
                }">
                <span>${icon}</span>
                ${counted ? `<span class="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-amber-500 text-white text-xs font-black flex items-center justify-center shadow">${orderIdx + 1}</span>` : ''}
              </button>
            `;
          }).join('')}
        </div>
        <div class="flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold text-[#7A3B08]">
          <span>點擊${cfg.itemName || '圖案'}可以幫忙標記 1、2、3 喔！</span>
          ${vState.tappedOrder.length > 0 ? `<button type="button" data-cs-reset="1" class="btn-cream px-2.5 py-0.5 rounded-full text-xs cursor-pointer">重新數</button>` : ''}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-cs-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.csIdx);
        const pos = vState.tappedOrder.indexOf(i);
        if (pos >= 0) vState.tappedOrder.splice(pos, 1);
        else vState.tappedOrder.push(i);
        MathKit.SoundFX.pop(vState.tappedOrder.length % 6);
        renderCountScene(container, cfg, vState);
      });
    });
    const rst = container.querySelector('[data-cs-reset]');
    if (rst) rst.addEventListener('click', () => {
      MathKit.SoundFX.click();
      vState.tappedOrder = [];
      renderCountScene(container, cfg, vState);
    });
  }

  /* =====================================================================
     10. 排隊序數教具 (order_line) — 從左數／從右數，點擊可顯示第幾個
     ===================================================================== */
  function renderOrderLine(container, cfg, vState) {
    const items = cfg.items || [];
    const dir = cfg.direction || 'left';
    if (!vState.checkedIdx) vState.checkedIdx = {};

    container.innerHTML = `
      <div class="space-y-2.5 text-center">
        <div class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs sm:text-sm font-black ${
          dir === 'left' ? 'bg-amber-100 text-amber-800' : 'bg-sky-100 text-sky-800'
        }">
          ${dir === 'left' ? '👉 從左邊開始數 ➔' : '⬅ 從右邊開始數 👈'}
        </div>
        <div class="grid grid-cols-6 gap-1.5 max-w-md mx-auto">
          ${items.map((it, i) => {
            const ord = dir === 'left' ? (i + 1) : (items.length - i);
            const shown = !!vState.checkedIdx[i];
            return `
              <button type="button" data-ol-idx="${i}"
                class="flex flex-col items-center gap-0.5 py-2 px-1 rounded-2xl border-2 cursor-pointer transition-all ${
                  shown ? 'bg-amber-50 border-amber-400 scale-105' : 'bg-white border-[#EEDAB6] hover:bg-amber-50/50'
                }">
                <span class="text-2xl sm:text-3xl leading-none">${it.icon}</span>
                <span class="text-[11px] font-extrabold text-[#6E533B]">${it.name}</span>
                <span class="text-[11px] font-black px-1.5 py-0.5 rounded-full ${
                  shown ? 'bg-amber-500 text-white' : 'bg-stone-100 text-stone-400'
                }">${shown ? `第${ord}` : '？'}</span>
              </button>
            `;
          }).join('')}
        </div>
        <div class="text-xs font-bold text-[#8A5A32]">點一點小動物，可以幫忙標出排在第幾個喔！</div>
      </div>
    `;

    container.querySelectorAll('[data-ol-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.olIdx);
        MathKit.SoundFX.pop(i % 6);
        vState.checkedIdx[i] = !vState.checkedIdx[i];
        renderOrderLine(container, cfg, vState);
      });
    });
  }

  /* =====================================================================
     11. 一對一比多少教具 (compare_count) — 可切換「一對一對齊比較」
     ===================================================================== */
  function renderCompareCount(container, cfg, vState) {
    if (vState.aligned === undefined) vState.aligned = false;
    const top = cfg.top || { icon: '🍎', name: '蘋果', count: 6 };
    const bot = cfg.bottom || { icon: '🍐', name: '梨子', count: 8 };
    const maxN = Math.max(top.count, bot.count);
    const minN = Math.min(top.count, bot.count);

    container.innerHTML = `
      <div class="space-y-3 text-center">
        ${vState.aligned ? `
          <div class="bg-white border-2 border-[#EEDAB6] rounded-2xl p-3 max-w-md mx-auto space-y-1.5">
            <div class="grid gap-1" style="grid-template-columns:repeat(${maxN}, minmax(0, 1fr));">
              ${Array.from({ length: maxN }, (_, i) => `
                <div class="flex flex-col items-center gap-0.5">
                  <span class="text-2xl sm:text-3xl leading-none">${i < top.count ? top.icon : '&nbsp;'}</span>
                  <span class="text-xs font-black ${i < minN ? 'text-amber-500' : 'text-transparent'}">┆</span>
                  <span class="text-2xl sm:text-3xl leading-none">${i < bot.count ? bot.icon : '&nbsp;'}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : `
          <div class="bg-white border-2 border-[#EEDAB6] rounded-2xl p-3 max-w-md mx-auto space-y-2.5">
            <div class="flex flex-wrap items-center justify-center gap-2">
              ${Array.from({ length: top.count }, () => `<span class="text-2xl sm:text-3xl">${top.icon}</span>`).join('')}
            </div>
            <div class="border-t-2 border-dashed border-[#F1DFC0]"></div>
            <div class="flex flex-wrap items-center justify-center gap-1.5">
              ${Array.from({ length: bot.count }, () => `<span class="text-2xl sm:text-3xl">${bot.icon}</span>`).join('')}
            </div>
          </div>
        `}
        <button type="button" data-cc-toggle="1"
          class="${vState.aligned ? 'bg-amber-500 text-white border-amber-600' : 'btn-cream'} px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border-2 cursor-pointer">
          ${vState.aligned ? '🔀 恢復原本排列' : '✨ 一對一排整齊比較'}
        </button>
      </div>
    `;

    const tBtn = container.querySelector('[data-cc-toggle]');
    if (tBtn) tBtn.addEventListener('click', () => {
      MathKit.SoundFX.click();
      vState.aligned = !vState.aligned;
      renderCompareCount(container, cfg, vState);
    });
  }

  /* =====================================================================
     12. 數字氣球排順序教具 (order_sort) — 點擊氣球練習由小排到大
     ===================================================================== */
  function renderOrderSort(container, cfg, vState) {
    const nums = cfg.numbers || [5, 2, 8, 4];
    if (!Array.isArray(vState.picked)) vState.picked = [];

    container.innerHTML = `
      <div class="space-y-3 text-center">
        ${cfg.caption ? `<div class="text-xs sm:text-sm font-bold text-[#8A5A32]">${cfg.caption}</div>` : ''}
        <div class="flex items-center justify-center gap-2.5">
          ${nums.map((n, i) => {
            const used = vState.picked.includes(i);
            return `
              <button type="button" data-os-pick="${i}" ${used ? 'disabled' : ''}
                class="w-14 h-14 rounded-full border-2 text-2xl font-black tabular-nums flex items-center justify-center transition-all ${
                  used ? 'bg-stone-100 text-stone-300 border-stone-200 scale-90' : 'bg-[#FFF3C4] text-[#7A3B08] border-[#E0A94B] shadow cursor-pointer hover:scale-105'
                }">${n}</button>
            `;
          }).join('')}
        </div>
        <div class="flex items-center justify-center gap-1.5">
          ${nums.map((_, slot) => {
            const val = vState.picked[slot] !== undefined ? nums[vState.picked[slot]] : '';
            return `
              <div class="w-12 h-12 rounded-xl border-2 border-dashed ${
                val !== '' ? 'bg-emerald-50 border-emerald-400 text-emerald-700' : 'bg-white border-[#DFC398] text-stone-300'
              } text-xl font-black tabular-nums flex items-center justify-center">${val !== '' ? val : (slot + 1)}</div>
              ${slot < nums.length - 1 ? '<span class="text-amber-600 font-black">→</span>' : ''}
            `;
          }).join('')}
        </div>
        ${vState.picked.length > 0 ? `
          <button type="button" data-os-clear="1" class="btn-cream px-3.5 py-1 rounded-full text-xs font-extrabold cursor-pointer">🔄 重新排排看</button>
        ` : ''}
      </div>
    `;

    container.querySelectorAll('[data-os-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.osPick);
        if (!vState.picked.includes(i)) {
          MathKit.SoundFX.pop(vState.picked.length);
          vState.picked.push(i);
          renderOrderSort(container, cfg, vState);
        }
      });
    });
    const clr = container.querySelector('[data-os-clear]');
    if (clr) clr.addEventListener('click', () => {
      MathKit.SoundFX.click();
      vState.picked = [];
      renderOrderSort(container, cfg, vState);
    });
  }

  /* =====================================================================
     13. 純觀察比長短教具 (length_compare) — 不使用尺與測量單位，附平滑拉直／展開真實長度動畫！
     ===================================================================== */
  function renderLengthCompare(container, cfg, vState) {
    const scene = cfg.scene || 'coil_vs_straight';
    if (vState.expanded === undefined) vState.expanded = false;
    if (vState.animT === undefined) vState.animT = vState.expanded ? 1 : 0;
    if (vState.rafId) { cancelAnimationFrame(vState.rafId); vState.rafId = null; }

    const btnLabels = {
      staggered:          ['✨ 移到左邊對齊起點', '↩️ 放回原本位置'],
      coil_vs_straight:   ['✨ 拉直看看真實長度', '↩️ 捲回原本樣子'],
      zigzag_vs_straight: ['✨ 把彎路拉直比比看', '↩️ 恢復原本路線'],
      wrapped_sticks:     ['✨ 拆開拉直比比看', '↩️ 繞回木棒上'],
      folded_strip:       ['✨ 打開紙條看真實長度', '↩️ 折回對折樣子'],
      grid_paths:         ['✨ 三條拉直對齊比比看', '↩️ 放回方格點上']
    };
    const [openLbl, closeLbl] = btnLabels[scene] || ['✨ 展開看真實長度', '↩️ 恢復原狀'];

    function lerp(a, b, t) { return a + (b - a) * t; }

    function buildSvg(t) {
      if (scene === 'staggered') {
        const ox = lerp(96, 34, t);
        const bx = 34;
        return `
          <svg viewBox="0 0 300 132" class="w-full max-w-sm mx-auto select-none">
            <line x1="34" y1="14" x2="34" y2="120" stroke="#EF4444" stroke-width="2" stroke-dasharray="5 4" opacity="${(t * 0.85).toFixed(2)}"/>
            <g transform="translate(${ox.toFixed(1)}, 28)">
              <rect x="0" y="0" width="124" height="24" rx="5" fill="#F59E0B" stroke="#7A3B08" stroke-width="2.2"/>
              <rect x="0" y="0" width="16" height="24" rx="4" fill="#FDA4AF" stroke="#7A3B08" stroke-width="2.2"/>
              <polygon points="124,0 146,12 124,24" fill="#FDE68A" stroke="#7A3B08" stroke-width="2.2"/>
              <polygon points="139,8.5 146,12 139,15.5" fill="#4A2002"/>
            </g>
            <g transform="translate(${bx}, 80)">
              <rect x="0" y="0" width="158" height="24" rx="5" fill="#0EA5E9" stroke="#7A3B08" stroke-width="2.2"/>
              <rect x="0" y="0" width="16" height="24" rx="4" fill="#FDA4AF" stroke="#7A3B08" stroke-width="2.2"/>
              <polygon points="158,0 180,12 158,24" fill="#FDE68A" stroke="#7A3B08" stroke-width="2.2"/>
              <polygon points="173,8.5 180,12 173,15.5" fill="#4A2002"/>
            </g>
          </svg>
        `;
      }

      if (scene === 'coil_vs_straight') {
        // 參數化螺旋線圈：t=0 時捲成 4 圈（寬度 24..160 與紅線完全相同），t=1 時拉成筆直長藍線（24..276）！
        const x0 = 24, redEnd = 160;
        const curEnd = lerp(redEnd, 276, t);
        const loopR = 16 * (1 - t);
        const ampY = 20 * (1 - t);
        const pts = [];
        const steps = 96;
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const theta = u * 4 * Math.PI * 2; // 4 圈完整螺旋
          const env = Math.sin(u * Math.PI); // 兩端平順收斂至起終點
          const px = x0 + u * (curEnd - x0) - Math.sin(theta) * loopR * env;
          const py = 102 - Math.sin(theta) * ampY * env * 0.25 - (1 - Math.cos(theta)) * ampY * 0.55 * env + (1 - t) * 6 * env;
          pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
        }
        return `
          <svg viewBox="0 0 300 148" class="w-full max-w-sm mx-auto select-none">
            <line x1="${x0}" y1="14" x2="${x0}" y2="134" stroke="#B45309" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.55"/>
            <line x1="${redEnd}" y1="14" x2="${redEnd}" y2="134" stroke="#B45309" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.55"/>
            <line x1="${x0}" y1="42" x2="${redEnd}" y2="42" stroke="#EF4444" stroke-width="7" stroke-linecap="round"/>
            <circle cx="${x0}" cy="42" r="5" fill="#B91C1C"/>
            <circle cx="${redEnd}" cy="42" r="5" fill="#B91C1C"/>
            <polyline points="${pts.join(' ')}" fill="none" stroke="#0284C7" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="${x0}" cy="102" r="5" fill="#0369A1"/>
            <circle cx="${curEnd.toFixed(1)}" cy="102" r="5" fill="#0369A1"/>
          </svg>
        `;
      }

      if (scene === 'zigzag_vs_straight') {
        // 參數化波浪彎路：t=0 與直路同樣 44..196，t=1 拉直延伸至 268！
        const x0 = 44, straightEnd = 196;
        const curEnd = lerp(straightEnd, 268, t);
        const amp = 24 * (1 - t);
        const pts = [];
        for (let i = 0; i <= 64; i++) {
          const u = i / 64;
          const px = x0 + u * (curEnd - x0);
          const py = 104 - Math.sin(u * Math.PI * 5) * amp;
          pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
        }
        const treeX = lerp(214, 282, t);
        return `
          <svg viewBox="0 0 300 144" class="w-full max-w-sm mx-auto select-none">
            <line x1="${straightEnd}" y1="18" x2="${straightEnd}" y2="128" stroke="#B45309" stroke-width="1.5" stroke-dasharray="4 4" opacity="${(0.15 + t * 0.5).toFixed(2)}"/>
            <line x1="${x0}" y1="40" x2="${straightEnd}" y2="40" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
            <text x="120" y="28" text-anchor="middle" font-size="18">🐶</text>
            <polyline points="${pts.join(' ')}" fill="none" stroke="#10B981" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="${lerp(120, 156, t).toFixed(1)}" y="${lerp(82, 92, t).toFixed(1)}" text-anchor="middle" font-size="18">🐱</text>
            <text x="22" y="47" text-anchor="middle" font-size="22">🏠</text>
            <text x="22" y="111" text-anchor="middle" font-size="22">🏠</text>
            <text x="214" y="47" text-anchor="middle" font-size="22">🌳</text>
            <text x="${treeX.toFixed(1)}" y="111" text-anchor="middle" font-size="22">🌳</text>
          </svg>
        `;
      }

      if (scene === 'wrapped_sticks') {
        // t=0 繞在木棒上（3 圈 vs 5 圈），t=1 木棒淡出、兩條毛線拆開拉直對齊（3:5 真實比例！）
        const stickAlpha = Math.max(0, 1 - t * 1.4);
        const lineAlpha = Math.min(1, t * 1.3);
        const drawLoops = (y, count, col) => {
          let out = `<g opacity="${stickAlpha.toFixed(2)}"><rect x="44" y="${y}" width="212" height="22" rx="10" fill="#D6A46E" stroke="#7A3B08" stroke-width="2.2"/>`;
          const gap = 30;
          const startX = 150 - ((count - 1) * gap) / 2;
          for (let i = 0; i < count; i++) {
            const lx = startX + i * gap;
            out += `<path d="M ${lx - 7} ${y - 2} C ${lx - 2} ${y + 8}, ${lx + 6} ${y + 14}, ${lx + 8} ${y + 24}" fill="none" stroke="${col}" stroke-width="6.5" stroke-linecap="round"/>`;
          }
          out += `</g>`;
          return out;
        };
        const yLen = lerp(40, 138, t);
        const gLen = lerp(40, 230, t);
        return `
          <svg viewBox="0 0 300 132" class="w-full max-w-sm mx-auto select-none">
            <line x1="34" y1="22" x2="34" y2="118" stroke="#B45309" stroke-width="1.6" stroke-dasharray="4 4" opacity="${(t * 0.65).toFixed(2)}"/>
            ${drawLoops(26, 3, '#F59E0B')}
            <g opacity="${lineAlpha.toFixed(2)}">
              <line x1="34" y1="37" x2="${(34 + yLen).toFixed(1)}" y2="37" stroke="#F59E0B" stroke-width="8" stroke-linecap="round"/>
              <circle cx="34" cy="37" r="4.5" fill="#B45309"/>
              <circle cx="${(34 + yLen).toFixed(1)}" cy="37" r="4.5" fill="#B45309"/>
            </g>
            <text x="150" y="18" text-anchor="middle" font-size="13" font-weight="900" fill="#92400E">黃毛線（繞 3 圈）</text>
            ${drawLoops(84, 5, '#10B981')}
            <g opacity="${lineAlpha.toFixed(2)}">
              <line x1="34" y1="95" x2="${(34 + gLen).toFixed(1)}" y2="95" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>
              <circle cx="34" cy="95" r="4.5" fill="#065F46"/>
              <circle cx="${(34 + gLen).toFixed(1)}" cy="95" r="4.5" fill="#065F46"/>
            </g>
            <text x="150" y="76" text-anchor="middle" font-size="13" font-weight="900" fill="#065F46">綠毛線（繞 5 圈）</text>
          </svg>
        `;
      }

      if (scene === 'folded_strip') {
        // t=0 粉紅紙條 26..146（寬 120）對比對折紫紙條 26..146；t=1 紫紙條展開成 26..266（2 倍長！）
        const x0 = 26, halfEnd = 146;
        const unfoldTipX = lerp(x0, 266, t);
        const upperY = lerp(82, 98, t);
        const foldArc = (1 - t) * 10;
        const purplePath = t < 0.96
          ? `M ${x0} 102 H ${halfEnd} Q ${halfEnd + foldArc} ${(102 + upperY) / 2}, ${halfEnd} ${upperY} H ${unfoldTipX.toFixed(1)}`
          : `M ${x0} 102 H 266`;
        return `
          <svg viewBox="0 0 300 138" class="w-full max-w-sm mx-auto select-none">
            <line x1="${x0}" y1="14" x2="${x0}" y2="124" stroke="#B45309" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.5"/>
            <line x1="${halfEnd}" y1="14" x2="${halfEnd}" y2="124" stroke="#B45309" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.5"/>
            <rect x="${x0}" y="30" width="120" height="18" rx="4" fill="#F472B6" stroke="#831843" stroke-width="2.2"/>
            <text x="86" y="22" text-anchor="middle" font-size="12" font-weight="900" fill="#9D174D">粉紅紙條（攤平）</text>
            <path d="${purplePath}" fill="none" stroke="#8B5CF6" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="${purplePath}" fill="none" stroke="#4C1D95" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="${lerp(86, 146, t).toFixed(1)}" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="#5B21B6">${t > 0.5 ? '紫紙條（展開後變 2 倍長！）' : '紫紙條（對折成兩層）'}</text>
          </svg>
        `;
      }

      // grid_paths: t=0 三條在方格點上，t=1 三條平滑拉直從左對齊（紅 4 格、黃 5 格、藍 3 格）
      const gridAlpha = Math.max(0.15, 1 - t * 0.85);
      let dots = `<g opacity="${gridAlpha.toFixed(2)}">`;
      for (let r = 0; r <= 3; r++) {
        for (let c = 0; c <= 6; c++) {
          const x = 36 + c * 38, y = 22 + r * 36;
          if (c < 6) dots += `<line x1="${x}" y1="${y}" x2="${x + 38}" y2="${y}" stroke="#E5D5B8" stroke-width="1.4"/>`;
          if (r < 3) dots += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 36}" stroke="#E5D5B8" stroke-width="1.4"/>`;
          dots += `<circle cx="${x}" cy="${y}" r="2.2" fill="#B89B72"/>`;
        }
      }
      dots += '</g>';

      // 紅：4 格（y=22 → y=32）
      const rY = lerp(22, 34, t);
      // 黃：橫 3 + 直 2 = 5 格（36,58 → 150,58 → 150,130 平滑展開至 36,78 → 150,78 → 226,78）
      const yY = lerp(58, 78, t);
      const yEndX = lerp(150, 226, t);
      const yEndY = lerp(130, 78, t);
      // 藍：橫 2 + 直 1 = 3 格（188,94 → 264,94 → 264,130 平滑移到左邊展開至 36,122 → 112,122 → 150,122）
      const bX0 = lerp(188, 36, t);
      const bX1 = lerp(264, 112, t);
      const bY = lerp(94, 122, t);
      const bEndX = lerp(264, 150, t);
      const bEndY = lerp(130, 122, t);

      return `
        <svg viewBox="0 0 300 152" class="w-full max-w-sm mx-auto select-none">
          ${dots}
          <line x1="36" y1="18" x2="36" y2="138" stroke="#B45309" stroke-width="1.6" stroke-dasharray="4 4" opacity="${(t * 0.65).toFixed(2)}"/>
          <polyline points="36,${rY.toFixed(1)} 188,${rY.toFixed(1)}" fill="none" stroke="#EF4444" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="36,${yY.toFixed(1)} 150,${yY.toFixed(1)} ${yEndX.toFixed(1)},${yEndY.toFixed(1)}" fill="none" stroke="#F59E0B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="${bX0.toFixed(1)},${bY.toFixed(1)} ${bX1.toFixed(1)},${bY.toFixed(1)} ${bEndX.toFixed(1)},${bEndY.toFixed(1)}" fill="none" stroke="#0EA5E9" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `;
    }

    container.innerHTML = `
      <div class="space-y-2.5 text-center">
        <div id="lc-svg-host" class="bg-white border-2 border-[#EEDAB6] rounded-2xl p-2.5">${buildSvg(vState.animT)}</div>
        <button type="button" data-lc-anim="1"
          class="${vState.expanded ? 'bg-amber-500 text-white border-amber-600' : 'btn-cream'} px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border-2 cursor-pointer">
          ${vState.expanded ? closeLbl : openLbl}
        </button>
      </div>
    `;

    const aBtn = container.querySelector('[data-lc-anim]');
    const host = container.querySelector('#lc-svg-host');
    if (aBtn && host) {
      aBtn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.expanded = !vState.expanded;
        aBtn.className = `${vState.expanded ? 'bg-amber-500 text-white border-amber-600' : 'btn-cream'} px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold border-2 cursor-pointer`;
        aBtn.textContent = vState.expanded ? closeLbl : openLbl;

        const fromT = vState.animT;
        const toT = vState.expanded ? 1 : 0;
        const dur = 760;
        const t0 = performance.now();
        if (vState.rafId) cancelAnimationFrame(vState.rafId);

        function tick(now) {
          const p = Math.min(1, (now - t0) / dur);
          const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
          vState.animT = fromT + (toT - fromT) * ease;
          host.innerHTML = buildSvg(vState.animT);
          if (p < 1) vState.rafId = requestAnimationFrame(tick);
          else vState.rafId = null;
        }
        vState.rafId = requestAnimationFrame(tick);
      });
    }
  }

  /* =====================================================================
     14. 數字分合樹教具 (number_bond) — 低年級 10 以內分與合
     ===================================================================== */
  function renderNumberBond(container, cfg, vState) {
    const total = cfg.total || 6;
    const left = cfg.left || 2;
    const icon = cfg.itemIcon || '🍎';
    if (vState.filledRight === undefined) vState.filledRight = 0;

    container.innerHTML = `
      <div class="space-y-3 text-center">
        <svg viewBox="0 0 220 112" width="210" height="108" class="mx-auto select-none">
          <line x1="110" y1="30" x2="54" y2="82" stroke="#7A3B08" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="110" y1="30" x2="166" y2="82" stroke="#7A3B08" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="110" cy="28" r="22" fill="#FEF3C7" stroke="#7A3B08" stroke-width="3"/>
          <text x="110" y="36" text-anchor="middle" font-size="22" font-weight="900" fill="#7A3B08">${total}</text>
          <circle cx="54" cy="84" r="22" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>
          <text x="54" y="92" text-anchor="middle" font-size="22" font-weight="900" fill="#92400E">${left}</text>
          <circle cx="166" cy="84" r="22" fill="#E0F2FE" stroke="#0284C7" stroke-width="3" stroke-dasharray="5 3"/>
          <text x="166" y="92" text-anchor="middle" font-size="22" font-weight="900" fill="#0369A1">？</text>
        </svg>
        <div class="grid grid-cols-5 gap-1.5 max-w-xs mx-auto p-2 bg-white border-2 border-[#EEDAB6] rounded-2xl">
          ${Array.from({ length: total }, (_, i) => {
            const isLeft = i < left;
            const isRightOn = !isLeft && (i - left) < vState.filledRight;
            return `
              <button type="button" ${!isLeft ? `data-nb-idx="${i - left}"` : 'disabled'}
                class="h-11 rounded-xl border-2 text-2xl flex items-center justify-center transition-all ${
                  isLeft
                    ? 'bg-amber-100 border-amber-400 cursor-default'
                    : isRightOn
                      ? 'bg-sky-100 border-sky-400 cursor-pointer scale-105'
                      : 'bg-[#FFFDF7] border-dashed border-[#DFC398] cursor-pointer hover:bg-sky-50'
                }">${isLeft || isRightOn ? icon : ''}</button>
            `;
          }).join('')}
        </div>
        <div class="text-xs font-bold text-[#8A5A32]">點點右邊的空格補滿，數數看需要幾顆！</div>
      </div>
    `;

    container.querySelectorAll('[data-nb-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = Number(btn.dataset.nbIdx);
        MathKit.SoundFX.pop(k % 6);
        vState.filledRight = (vState.filledRight === k + 1) ? k : (k + 1);
        renderNumberBond(container, cfg, vState);
      });
    });
  }

  /* =====================================================================
     15. 十格盤雙色加減教具 (ten_frame_op) — 原本＋再增加（雙色）／拿走劃掉
     ===================================================================== */
  function renderTenFrameOp(container, cfg, vState) {
    const op = cfg.op || 'add';
    const interactive = !!cfg.interactive;

    if (op === 'add') {
      const base = cfg.baseCount || 4;
      if (vState.added === undefined) vState.added = cfg.addCount || 0;
      const added = vState.added;
      container.innerHTML = `
        <div class="space-y-2.5 text-center">
          <div class="grid grid-cols-5 gap-1.5 max-w-xs mx-auto p-2.5 bg-white border-2 border-[#7A3B08] rounded-2xl">
            ${Array.from({ length: 10 }, (_, i) => {
              const isBase = i < base;
              const isAdd = !isBase && i < base + added;
              return `
                <button type="button" ${interactive && !isBase ? `data-tf-add="${i - base}"` : 'disabled'}
                  class="h-11 rounded-xl border-2 flex items-center justify-center transition-all ${
                    isBase
                      ? 'bg-amber-400 border-amber-600 cursor-default'
                      : isAdd
                        ? 'bg-sky-400 border-sky-600 cursor-pointer'
                        : `bg-[#FFFDF7] border-[#EEDAB6] ${interactive ? 'cursor-pointer hover:bg-sky-50' : ''}`
                  }">
                  ${isBase || isAdd ? '<span class="w-5 h-5 rounded-full bg-white/40"></span>' : ''}
                </button>
              `;
            }).join('')}
          </div>
          <div class="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-extrabold text-[#7A3B08]">
            <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm bg-amber-400 border border-[#7A3B08]"></span>${cfg.baseLabel || `原本 ${base}`}</span>
            <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm bg-sky-400 border border-[#7A3B08]"></span>${cfg.addLabel || '再增加'}${interactive ? ` ${added} 顆` : ''}</span>
          </div>
        </div>
      `;
      if (interactive) {
        container.querySelectorAll('[data-tf-add]').forEach(btn => {
          btn.addEventListener('click', () => {
            const k = Number(btn.dataset.tfAdd);
            MathKit.SoundFX.pop(k % 6);
            vState.added = (vState.added === k + 1) ? k : (k + 1);
            renderTenFrameOp(container, cfg, vState);
          });
        });
      }
    } else {
      const total = cfg.totalCount || 8;
      if (vState.removed === undefined) vState.removed = cfg.removeCount || 0;
      const removed = vState.removed;
      container.innerHTML = `
        <div class="space-y-2.5 text-center">
          <div class="grid grid-cols-5 gap-1.5 max-w-xs mx-auto p-2.5 bg-white border-2 border-[#7A3B08] rounded-2xl">
            ${Array.from({ length: 10 }, (_, i) => {
              const exists = i < total;
              const isRemoved = exists && i >= (total - removed);
              return `
                <button type="button" ${interactive && exists ? `data-tf-sub="${i}"` : 'disabled'}
                  class="h-11 rounded-xl border-2 text-lg font-black flex items-center justify-center transition-all ${
                    !exists
                      ? 'bg-stone-50 border-stone-200 cursor-default'
                      : isRemoved
                        ? 'bg-rose-100 border-rose-400 text-rose-500 cursor-pointer'
                        : `bg-emerald-400 border-emerald-600 text-white ${interactive ? 'cursor-pointer hover:opacity-90' : ''}`
                  }">
                  ${isRemoved ? '✕' : (exists ? '●' : '')}
                </button>
              `;
            }).join('')}
          </div>
          <div class="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-extrabold text-[#7A3B08]">
            <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm bg-emerald-400 border border-[#7A3B08]"></span>${cfg.remainLabel || '剩下的'}</span>
            <span class="inline-flex items-center gap-1.5"><span class="w-3.5 h-3.5 rounded-sm bg-rose-200 border border-rose-500"></span>${cfg.removeLabel || '拿走'}${interactive ? ` ${removed} 塊` : ''}</span>
          </div>
        </div>
      `;
      if (interactive) {
        container.querySelectorAll('[data-tf-sub]').forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.tfSub);
            const nextRem = total - idx;
            MathKit.SoundFX.click();
            vState.removed = (vState.removed === nextRem) ? (nextRem - 1) : nextRem;
            renderTenFrameOp(container, cfg, vState);
          });
        });
      }
    }
  }

  /* =====================================================================
     12. 30 以內錢幣加減互動教具 (coin_calc：10元/1元、湊十進位、退一當十借位)
     ===================================================================== */
  function coinTenHTML(variant) {
    let ring = 'bg-gradient-to-b from-[#FFFDF5] to-[#E6D3B0] border-[#7A4B1E] text-[#4A2509]';
    if (variant === 'addend') {
      ring = 'bg-gradient-to-b from-[#E0F2FE] to-[#7DD3FC] border-[#0369A1] text-[#0C4A6E]';
    } else if (variant === 'carry' || variant === 'new') {
      ring = 'bg-gradient-to-b from-[#FEF08A] to-[#F59E0B] border-[#B45309] text-[#5C2B04] ring-2 ring-amber-400/80';
    } else if (variant === 'paid') {
      ring = 'bg-slate-100 border-slate-300 text-slate-400 opacity-45 line-through';
    }
    return `<span class="inline-flex flex-col items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border-[3px] shadow-sm font-black leading-none select-none ${ring}">
      <span class="text-xs sm:text-sm tabular-nums">10</span>
      <span class="text-[8px] font-extrabold -mt-0.5">元</span>
    </span>`;
  }

  function coinOneHTML(variant) {
    let ring = 'bg-gradient-to-b from-[#FCD38D] to-[#D97706] border-[#7C3A0A] text-[#451A03]';
    if (variant === 'addend') {
      ring = 'bg-gradient-to-b from-[#A7F3D0] to-[#34D399] border-[#047857] text-[#064E3B]';
    } else if (variant === 'new') {
      ring = 'bg-gradient-to-b from-[#FEF08A] to-[#F59E0B] border-[#B45309] text-[#5C2B04] ring-2 ring-amber-300';
    } else if (variant === 'paid') {
      ring = 'bg-rose-50 border-rose-300 text-rose-400 opacity-45 line-through';
    }
    return `<span class="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 shadow-sm text-xs sm:text-sm font-black tabular-nums select-none ${ring}">1</span>`;
  }

  function renderCoinCalc(container, cfg, vState) {
    const op = cfg.op || 'add';
    const a = Number(cfg.a || 0);
    const b = Number(cfg.b || 0);
    const aT = Math.floor(a / 10), aO = a % 10;
    const bT = Math.floor(b / 10), bO = b % 10;

    if (op === 'add') {
      const exchanged = !!vState.exchanged;
      const canCarry = (aO + bO) >= 10;

      // 上框格（被加數）：進位後把滿 10 換出的 10 元放進被加數的十元欄！
      const augTens = [];
      for (let i = 0; i < aT; i++) augTens.push(coinTenHTML('base'));
      if (exchanged && canCarry) augTens.push(coinTenHTML('carry'));

      const augOnes = [];
      if (!(exchanged && canCarry)) {
        for (let i = 0; i < aO; i++) augOnes.push(coinOneHTML('base'));
      }

      // 下框格（加數）：十元與一元上下嚴格對齊；若無 10 元則左欄留空對齊
      const addTens = [];
      for (let i = 0; i < bT; i++) addTens.push(coinTenHTML('addend'));

      const addOnes = [];
      const addOnesCount = (exchanged && canCarry) ? (aO + bO - 10) : bO;
      for (let i = 0; i < addOnesCount; i++) addOnes.push(coinOneHTML('addend'));

      container.innerHTML = `
        <div class="space-y-2">
          <div class="flex items-center justify-center gap-2 flex-wrap">
            <span class="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-sm sm:text-base font-black text-[#7A3B08] tabular-nums">
              ${a} ＋ ${b} ＝ ？
            </span>
            ${canCarry ? `
              <button type="button" data-coin-carry
                class="${exchanged ? 'btn-cream' : 'btn-amber-3d'} px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
                ${exchanged ? '↩️ 換回 10 個 1 元看看' : '🔄 10 個 1 元換 1 個 10 元！'}
              </button>
            ` : ''}
          </div>

          <!-- 上下對齊位值標題列 -->
          <div class="grid grid-cols-[4fr_6fr] text-[11px] sm:text-xs font-extrabold text-[#8A5A32] px-2">
            <div class="text-center">十元（10 元）</div>
            <div class="text-center">一元（1 元）</div>
          </div>

          <!-- 上框格：被加數（左 10 元、右 1 元；進位 10 元放入此格左欄） -->
          <div class="rounded-2xl bg-[#FFF8E6] border-2 border-[#E4BE82] px-2.5 py-2 space-y-1">
            <div class="flex items-center justify-between text-[11px] font-extrabold text-[#8A4F16]">
              <span>原本 ${a} 元${exchanged && canCarry ? ' ＋ 進位 10 元 ✨' : ''}</span>
              <span class="text-[#A86B2D]">被加數</span>
            </div>
            <div class="grid grid-cols-[4fr_6fr] items-center min-h-[46px]">
              <div class="flex flex-wrap items-center justify-center gap-1.5 pr-2 border-r-2 border-dashed border-[#E4BE82]">
                ${augTens.length ? augTens.join('') : '<span class="text-[11px] text-[#C8A474] font-bold">（無）</span>'}
              </div>
              <div class="flex flex-wrap items-center justify-center gap-1 pl-2">
                ${augOnes.length
                  ? augOnes.join('')
                  : (exchanged && canCarry
                    ? '<span class="text-[11px] font-extrabold text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded-full">滿 10 進位囉 ✨</span>'
                    : '<span class="text-[11px] text-[#C8A474] font-bold">（無）</span>')}
              </div>
            </div>
          </div>

          <!-- 下框格：加數（左 10 元、右 1 元；無 10 元時左欄留白對齊） -->
          <div class="rounded-2xl bg-[#EEF9F7] border-2 border-[#8ED1C5] px-2.5 py-2 space-y-1">
            <div class="flex items-center justify-between text-[11px] font-extrabold text-[#0F6A5A]">
              <span>＋ 加上 ${b} 元</span>
              <span class="text-[#2B8A78]">加數</span>
            </div>
            <div class="grid grid-cols-[4fr_6fr] items-center min-h-[46px]">
              <div class="flex flex-wrap items-center justify-center gap-1.5 pr-2 border-r-2 border-dashed border-[#A6DBD1]">
                ${addTens.length ? addTens.join('') : '<span class="text-[11px] text-[#7FB8AE] font-bold">—</span>'}
              </div>
              <div class="flex flex-wrap items-center justify-center gap-1 pl-2">
                ${addOnes.length
                  ? addOnes.join('')
                  : '<span class="text-[11px] text-[#7FB8AE] font-bold">（剛好換完！）</span>'}
              </div>
            </div>
          </div>

          <div class="text-center text-xs sm:text-sm font-bold text-[#8A5A32]">
            ${canCarry
              ? (exchanged
                ? fmt('太棒了！滿 10 個 1 元換成 1 個 10 元放進上面了，把左邊十元和右邊一元合起來數數看！')
                : fmt('右邊一元滿 10 個了！點上方「🔄 換 1 個 10 元」放進上面框格看看！'))
              : fmt('左邊十元對十元、右邊一元對一元，上下合起來數數看喔！')}
          </div>
        </div>
      `;

      const carryBtn = container.querySelector('[data-coin-carry]');
      if (carryBtn) {
        carryBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.exchanged = !vState.exchanged;
          renderCoinCalc(container, cfg, vState);
        });
      }
      return;
    }

    // 減法模式（支援 10 元換 10 個 1 元借位 + 付掉體驗）
    const needBorrow = aO < bO;
    const borrowed = !!vState.borrowed;
    const paid = !!vState.paid;

    const curT = borrowed && needBorrow ? (aT - 1) : aT;
    const curO = borrowed && needBorrow ? (aO + 10) : aO;
    const canPayNow = !needBorrow || borrowed;

    const tensHtml = [];
    for (let i = 0; i < curT; i++) {
      const isPaidTen = paid && canPayNow && i >= (curT - bT);
      tensHtml.push(coinTenHTML(isPaidTen ? 'paid' : 'base'));
    }

    const onesHtml = [];
    for (let i = 0; i < curO; i++) {
      const isPaidOne = paid && canPayNow && i >= (curO - bO);
      const isNewOne = borrowed && needBorrow && i >= aO;
      onesHtml.push(coinOneHTML(isPaidOne ? 'paid' : (isNewOne ? 'new' : 'base')));
    }

    const remT = (paid && canPayNow) ? (curT - bT) : curT;
    const remO = (paid && canPayNow) ? (curO - bO) : curO;

    container.innerHTML = `
      <div class="space-y-2.5">
        <div class="flex items-center justify-center gap-2 flex-wrap">
          <span class="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-sm sm:text-base font-black text-rose-700 tabular-nums">
            ${a} − ${b} ＝ ？
          </span>
          ${needBorrow ? `
            <button type="button" data-coin-borrow
              class="${borrowed ? 'btn-cream' : 'btn-amber-3d'} px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              ${borrowed ? '↩️ 換回 10 元' : '🔄 1 個 10 元換 10 個 1 元'}
            </button>
          ` : ''}
          ${canPayNow ? `
            <button type="button" data-coin-pay
              class="${paid ? 'btn-cream' : 'btn-green-3d'} px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              ${paid ? '↩️ 收回錢幣' : `💸 付掉 ${b} 元`}
            </button>
          ` : ''}
        </div>

        <div class="grid grid-cols-2 gap-2 sm:gap-3">
          <div class="bg-[#FFF9E8] border-2 border-[#EEDAB6] rounded-2xl p-2.5 flex flex-col items-center gap-2 min-h-[104px]">
            <div class="text-xs font-extrabold text-[#8A5A32]">十元區（剩 ${remT} 個）</div>
            <div class="flex flex-wrap items-center justify-center gap-1.5">
              ${tensHtml.length ? tensHtml.join('') : '<span class="text-xs text-[#B5895A] font-bold py-2">（0 個）</span>'}
            </div>
          </div>
          <div class="bg-[#FFF9E8] border-2 border-[#EEDAB6] rounded-2xl p-2.5 flex flex-col items-center gap-2 min-h-[104px]">
            <div class="text-xs font-extrabold text-[#8A5A32]">一元區（剩 ${remO} 個）</div>
            <div class="flex flex-wrap items-center justify-center gap-1">
              ${onesHtml.length ? onesHtml.join('') : '<span class="text-xs text-[#B5895A] font-bold py-2">（0 個）</span>'}
            </div>
          </div>
        </div>

        <div class="text-center text-xs sm:text-sm font-bold text-[#8A5A32]">
          ${needBorrow && !borrowed
            ? fmt(`一元區只有 ${aO} 個，不夠付 ${bO} 個 1 元！先點「🔄 1 個 10 元換 10 個 1 元」借位吧！`)
            : (!paid
              ? fmt(`現在 1 元夠付囉！點「💸 付掉 ${b} 元」看看剩下多少元！`)
              : fmt('已經付掉囉！數數看沒被劃掉的十元和一元還剩多少元？'))}
        </div>
      </div>
    `;

    const borrowBtn = container.querySelector('[data-coin-borrow]');
    if (borrowBtn) {
      borrowBtn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.borrowed = !vState.borrowed;
        if (!vState.borrowed) vState.paid = false;
        renderCoinCalc(container, cfg, vState);
      });
    }
    const payBtn = container.querySelector('[data-coin-pay]');
    if (payBtn) {
      payBtn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.paid = !vState.paid;
        renderCoinCalc(container, cfg, vState);
      });
    }
  }

  /* =====================================================================
     13. 整數四則運算互動教具 (order_ops：步驟高亮、括號變號對照、帶符號搬家車廂)
     ===================================================================== */
  function renderOrderOps(container, cfg, vState) {
    const mode = cfg.mode || 'step_highlight';

    if (mode === 'step_highlight') {
      const showStep = !!vState.showStep;
      container.innerHTML = `
        <div class="space-y-2.5 text-center">
          <div class="inline-block px-3 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-xs font-black text-[#7A3B08]">
            ${cfg.ruleTag || '四則運算規則'}
          </div>
          <div class="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 py-1">
            ${(cfg.tokens || []).map(tk => {
              const active = showStep && tk.hi;
              const cls = active
                ? 'bg-amber-200 border-amber-500 text-[#5C2B04] ring-2 ring-amber-400/70 scale-105'
                : (tk.op ? 'bg-[#FFF5DC] border-[#E4BE82] text-[#9A5B25]' : 'bg-white border-[#D9B682] text-[#4A2002]');
              return `<span class="px-3 py-1.5 rounded-xl border-2 text-lg sm:text-xl font-black tabular-nums transition-all ${cls}">${tk.text}</span>`;
            }).join('')}
          </div>
          <div>
            <button type="button" data-ops-step
              class="${showStep ? 'btn-cream' : 'btn-amber-3d'} px-4 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              ${showStep ? '🙈 收起第一步提示' : '🔍 標出第一步要算哪裡！'}
            </button>
          </div>
          ${showStep ? `
            <div class="rounded-xl bg-amber-50 border border-amber-300 px-3 py-2 text-xs sm:text-sm font-extrabold text-[#7A3B08]">
              ✨ ${cfg.stepLabel}
            </div>
          ` : ''}
        </div>
      `;
      const btn = container.querySelector('[data-ops-step]');
      if (btn) btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.showStep = !vState.showStep;
        renderOrderOps(container, cfg, vState);
      });
      return;
    }

    if (mode === 'compare_rule') {
      const expanded = !!vState.expanded;
      container.innerHTML = `
        <div class="space-y-2.5 text-center">
          <div class="inline-block px-3 py-0.5 rounded-full bg-sky-100 border border-sky-300 text-xs font-black text-sky-900">
            ${cfg.ruleTag || '括號變號觀察'}
          </div>
          <div class="rounded-2xl bg-[#FFF8E6] border-2 border-[#E4BE82] px-4 py-2.5 inline-block">
            <div class="text-[11px] font-extrabold text-[#9A5B25]">原本算式</div>
            <div class="text-xl sm:text-2xl font-black text-[#4A2002] tabular-nums tracking-wide">${cfg.original}</div>
          </div>
          <div>
            <button type="button" data-ops-cmp
              class="${expanded ? 'btn-cream' : 'btn-amber-3d'} px-4 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              ${expanded ? '↩️ 收起想法卡' : '🔄 看看括號起來的意思！'}
            </button>
          </div>
          ${expanded ? `
            <div class="rounded-2xl bg-[#EEF9F7] border-2 border-[#8ED1C5] px-3.5 py-2.5 space-y-1 text-left sm:text-center">
              <div class="text-sm font-black text-[#0F6A5A]">${cfg.groupPrompt}</div>
              <div class="text-xs sm:text-sm font-bold text-[#2B7A6B]">💡 ${cfg.revealNote}</div>
            </div>
          ` : ''}
        </div>
      `;
      const btn = container.querySelector('[data-ops-cmp]');
      if (btn) btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.expanded = !vState.expanded;
        renderOrderOps(container, cfg, vState);
      });
      return;
    }

    // mode === 'carry_sign'（帶符號搬家彩色車廂）
    const swapped = !!vState.swapped;
    const carA = cfg.carA || { sign: '−', num: '28' };
    const carB = cfg.carB || { sign: '＋', num: '35' };
    const carHtml = (car, isB) => `
      <div class="inline-flex items-center gap-1 px-3 py-2 rounded-2xl border-2 shadow-sm font-black text-lg sm:text-xl tabular-nums ${
        isB
          ? 'bg-[#E6F8F3] border-[#34D399] text-[#065F46]'
          : 'bg-[#FFF1F2] border-[#FB7185] text-[#9F1239]'
      }">
        <span class="px-1.5 py-0.5 rounded-lg text-sm font-black ${isB ? 'bg-[#A7F3D0]' : 'bg-[#FECDD3]'}">${car.sign}</span>
        <span>${car.num}</span>
      </div>
    `;
    const middleCars = swapped ? `${carHtml(carB, true)}${carHtml(carA, false)}` : `${carHtml(carA, false)}${carHtml(carB, true)}`;

    container.innerHTML = `
      <div class="space-y-2.5 text-center">
        <div class="inline-block px-3 py-0.5 rounded-full bg-emerald-100 border border-emerald-300 text-xs font-black text-emerald-900">
          ${cfg.ruleTag || '帶符號搬家'}
        </div>
        <div class="flex flex-wrap items-center justify-center gap-2 py-1">
          <div class="inline-flex items-center px-3.5 py-2 rounded-2xl border-2 border-[#E4BE82] bg-[#FFF8E6] text-[#4A2002] font-black text-lg sm:text-xl tabular-nums shadow-sm">
            ${cfg.first}
          </div>
          ${middleCars}
        </div>
        <div>
          <button type="button" data-ops-swap
            class="${swapped ? 'btn-cream' : 'btn-amber-3d'} px-4 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            ${swapped ? '↩️ 搬回原來的位置' : '🚚 讓數字「帶著符號」交換位置！'}
          </button>
        </div>
        <div class="text-xs sm:text-sm font-bold text-[#7A5534]">
          ${swapped
            ? '看！每個數字前面黏著的符號都一起搬家了，這樣 65 ＋ 35 ＝ 100 就超好算！'
            : '注意看：每個數字和它前面的運算符號是一起裝在同一個車廂裡的喔！'}
        </div>
      </div>
    `;
    const btn = container.querySelector('[data-ops-swap]');
    if (btn) btn.addEventListener('click', () => {
      MathKit.SoundFX.click();
      vState.swapped = !vState.swapped;
      renderOrderOps(container, cfg, vState);
    });
  }

  /* =====================================================================
     14. 一整天 24 小時日夜變化、時鐘整點半點與作息互動教具 (time_day_cycle)
     ===================================================================== */
  function getTimeInfo(hr) {
    const h = ((hr % 24) + 24) % 24;
    const isNoon = Math.abs(h - 12) < 0.01;
    const major = isNoon ? '中午' : (h < 12 ? '上午' : '下午');
    const isDay = h >= 6 && h <= 18;
    let sub = '半夜';
    if (h < 3) sub = '半夜';
    else if (h < 5) sub = '凌晨';
    else if (h < 6) sub = '清晨';
    else if (h < 7) sub = '日出';
    else if (h < 12) sub = '早上';
    else if (isNoon) sub = '中午';
    else if (h < 14) sub = '午後';
    else if (h < 17) sub = '下午';
    else if (h < 18) sub = '傍晚';
    else if (h < 19) sub = '日落';
    else if (h < 22) sub = '晚上';
    else sub = '深夜';

    let routine = '😴 呼呼大睡';
    if (h < 6) routine = '😴 呼呼大睡';
    else if (h < 7) routine = '🌅 太陽公公起床';
    else if (h < 7.5) routine = '🛏️ 起床刷牙洗臉';
    else if (h < 8) routine = '🥪 吃營養早餐';
    else if (h < 12) routine = '🎒 上學開心學習';
    else if (h < 12.5) routine = '🍱 吃熱騰騰的午餐';
    else if (h < 14) routine = '💤 午休小睡一下';
    else if (h < 16) routine = '✏️ 下午上課與社團';
    else if (h < 17) routine = '🍪 放學吃下午點心';
    else if (h < 18) routine = '📝 寫功課、公園玩';
    else if (h < 19.5) routine = '🍲 和家人吃晚餐';
    else if (h < 21) routine = '📖 洗澡、看故事書';
    else if (h < 22) routine = '🛌 刷牙上床睡覺';
    else routine = '🌙 進入甜美夢鄉';

    const wholeH = Math.floor(h);
    const isHalf = (h - wholeH) >= 0.45;
    const h12 = wholeH % 12 === 0 ? 12 : wholeH % 12;
    const readText = `${major} ${h12} 點${isHalf ? '半' : '整'}`;
    return { h, major, sub, isDay, isNoon, routine, h12, isHalf, readText };
  }

  function skyPaletteForHour(h) {
    // [skyTop, skyBot, hillFar, hillNear, starOp, cloudOp, villageFilter, lampOp]
    if (h < 4.5 || h >= 20) {
      return ['#1C2747', '#33466E', '#3A534B', '#293D38', 0.95, 0.12, 'brightness(0.66) saturate(0.88) hue-rotate(-10deg)', 0.95];
    }
    if (h < 5.75) {
      return ['#354275', '#9C7BA8', '#526B55', '#3B5441', 0.55, 0.35, 'brightness(0.78) sepia(0.14)', 0.65];
    }
    if (h < 7) {
      return ['#7B8CC9', '#FBD3A4', '#7DA45D', '#5F8745', 0.12, 0.72, 'sepia(0.16) saturate(1.12) brightness(0.96)', 0.25];
    }
    if (h < 10.5) {
      return ['#7BC8F6', '#FFF6DA', '#99C767', '#79AD4E', 0, 0.92, 'brightness(1.02)', 0];
    }
    if (h < 15.5) {
      return ['#67BEEF', '#E9F7FE', '#93C463', '#73A84A', 0, 0.95, 'brightness(1.03)', 0];
    }
    if (h < 17.25) {
      return ['#78BEE4', '#FDE9B5', '#96B85C', '#769B44', 0, 0.85, 'sepia(0.10) saturate(1.08)', 0.1];
    }
    if (h < 18.75) {
      return ['#D97757', '#FCE0A8', '#7B8B4C', '#5D6E3B', 0.18, 0.72, 'sepia(0.26) saturate(1.18) brightness(0.92)', 0.55];
    }
    return ['#2D3561', '#7A5975', '#46584D', '#32443B', 0.72, 0.25, 'brightness(0.72) saturate(0.9)', 0.85];
  }

  function renderTimeDayCycle(container, cfg, vState) {
    if (vState.hour === undefined) vState.hour = typeof cfg.initialHour === 'number' ? cfg.initialHour : 8;
    const interactive = cfg.interactive !== false;
    const hideClockText = !!cfg.hideClockText;
    let playing = false;
    let rafId = null;
    let lastTs = 0;

    // 刻度數字 1..12
    const clockNums = Array.from({ length: 12 }, (_, idx) => {
      const n = idx + 1;
      const rad = ((n * 30 - 90) * Math.PI) / 180;
      const nx = (50 + Math.cos(rad) * 35).toFixed(1);
      const ny = (50 + Math.sin(rad) * 35 + 3.5).toFixed(1);
      return `<text x="${nx}" y="${ny}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#5C3310">${n}</text>`;
    }).join('');

    container.innerHTML = `
      <div class="space-y-2">
        <!-- 1. 手繪繪本風 24 小時日夜村莊天空（與首頁／RPG 村莊同畫風精靈！） -->
        <div class="relative rounded-2xl overflow-hidden border-2 border-[#C89B65] shadow-inner h-[116px] sm:h-[126px]">
          <svg viewBox="0 0 320 116" preserveAspectRatio="none" class="absolute inset-0 w-full h-full block select-none">
            <defs>
              <linearGradient id="tdc-sky" x1="0" y1="0" x2="0" y2="1">
                <stop id="tdc-sky-top" offset="0%" stop-color="#7BC8F6"/>
                <stop id="tdc-sky-bot" offset="100%" stop-color="#FFF6DA"/>
              </linearGradient>
              <radialGradient id="tdc-sun-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#FEF08A" stop-opacity="0.75"/>
                <stop offset="100%" stop-color="#FEF08A" stop-opacity="0"/>
              </radialGradient>
              <radialGradient id="tdc-moon-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#FEF9C3" stop-opacity="0.55"/>
                <stop offset="100%" stop-color="#FEF9C3" stop-opacity="0"/>
              </radialGradient>
              <radialGradient id="tdc-lamp-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#FDE047" stop-opacity="0.65"/>
                <stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="320" height="116" fill="url(#tdc-sky)"/>

            <!-- 柔美手繪四角星群（夜間閃爍） -->
            <g id="tdc-stars" opacity="0" fill="#FFF7CC">
              <path d="M42 16 L43.2 19.5 L46.5 20.5 L43.2 21.5 L42 25 L40.8 21.5 L37.5 20.5 L40.8 19.5 Z"/>
              <path d="M98 11 L99 13.8 L101.8 14.8 L99 15.8 L98 18.5 L97 15.8 L94.2 14.8 L97 13.8 Z" opacity="0.85"/>
              <path d="M168 18 L169.3 21.5 L172.8 22.8 L169.3 24 L168 27.5 L166.7 24 L163.2 22.8 L166.7 21.5 Z"/>
              <path d="M236 12 L237 14.6 L239.6 15.5 L237 16.4 L236 19 L235 16.4 L232.4 15.5 L235 14.6 Z" opacity="0.9"/>
              <path d="M284 22 L285.2 25.2 L288.4 26.4 L285.2 27.6 L284 30.8 L282.8 27.6 L279.6 26.4 L282.8 25.2 Z"/>
              <circle cx="66" cy="36" r="1.4" opacity="0.8"/>
              <circle cx="132" cy="31" r="1.2" opacity="0.75"/>
              <circle cx="206" cy="35" r="1.5" opacity="0.8"/>
              <circle cx="264" cy="40" r="1.2" opacity="0.75"/>
            </g>

            <!-- 蓬鬆繪本水彩雲朵（白天／晨昏柔和漂浮） -->
            <g id="tdc-clouds" opacity="0.9" fill="#FFFDF7">
              <g opacity="0.82">
                <ellipse cx="56" cy="34" rx="18" ry="7"/>
                <circle cx="48" cy="30" r="8"/>
                <circle cx="60" cy="28" r="9.5"/>
                <circle cx="70" cy="32" r="6.5"/>
              </g>
              <g opacity="0.75">
                <ellipse cx="256" cy="28" rx="20" ry="7.5"/>
                <circle cx="246" cy="24" r="8.5"/>
                <circle cx="259" cy="22" r="10"/>
                <circle cx="271" cy="26" r="7"/>
              </g>
            </g>

            <!-- 暖陽太陽（6:00 東升 → 12:00 最高 → 18:00 西落） -->
            <g id="tdc-sun" transform="translate(160 30)">
              <circle r="24" fill="url(#tdc-sun-glow)"/>
              <circle r="11" fill="#FDE047" stroke="#F59E0B" stroke-width="1.8"/>
              <circle cx="-3" cy="-3" r="3.2" fill="#FFFBEB" opacity="0.7"/>
            </g>

            <!-- 真實弦月路徑（無深色遮罩邊緣！） -->
            <g id="tdc-moon" transform="translate(160 130)">
              <circle r="21" fill="url(#tdc-moon-glow)"/>
              <path d="M 3 -10 A 10.5 10.5 0 1 0 10 6 A 8.2 8.2 0 1 1 3 -10 Z" fill="#FFF7CC" stroke="#FDE68A" stroke-width="0.9"/>
            </g>

            <!-- 層次水彩草坡 -->
            <path id="tdc-hill-far" d="M0 90 Q78 68 160 82 Q242 66 320 88 L320 116 L0 116 Z" fill="#99C767"/>
            <path id="tdc-hill-near" d="M0 98 Q106 84 214 96 Q274 88 320 97 L320 116 L0 116 Z" fill="#79AD4E"/>
            <!-- 夜間小屋暖燈光暈 -->
            <ellipse id="tdc-lamp" cx="160" cy="84" rx="40" ry="22" fill="url(#tdc-lamp-glow)" opacity="0"/>
          </svg>

          <!-- 手繪村莊真實精靈前景（自動隨日夜／夕陽調光！） -->
          <div id="tdc-village" class="absolute inset-x-0 bottom-1.5 flex items-end justify-center pointer-events-none select-none transition-all duration-300">
            <img src="../assets/village/tree_sakura.webp" alt="" class="w-12 sm:w-14 -mr-2 mb-0.5 drop-shadow" />
            <img src="../assets/village/cottage_slate.webp" alt="" class="w-16 sm:w-[72px] z-10 drop-shadow-md" />
            <img src="../assets/village/tree_orange.webp" alt="" class="w-12 sm:w-14 -ml-2 mb-0.5 drop-shadow" />
          </div>

          <!-- 東方／西方柔和膠囊標示 -->
          <span class="absolute left-2 bottom-1.5 px-2 py-0.5 rounded-full bg-black/30 text-[10px] font-extrabold text-[#FFFDF7] backdrop-blur-sm pointer-events-none select-none">東（日出）</span>
          <span class="absolute right-2 bottom-1.5 px-2 py-0.5 rounded-full bg-black/30 text-[10px] font-extrabold text-[#FFFDF7] backdrop-blur-sm pointer-events-none select-none">西（日落）</span>
        </div>

        <!-- 2. 左：同步時鐘（整點／半點）｜右：時段與小朋友作息卡 -->
        <div class="grid grid-cols-[96px_1fr] sm:grid-cols-[108px_1fr] gap-2.5 items-center bg-[#FFF9E8] border-2 border-[#EEDAB6] rounded-2xl p-2.5">
          <div class="flex flex-col items-center">
            <svg viewBox="0 0 100 100" width="90" height="90" class="select-none drop-shadow-sm">
              <circle cx="50" cy="50" r="46" fill="#FFFDF7" stroke="#7C471E" stroke-width="4.5"/>
              <circle cx="50" cy="50" r="42" fill="none" stroke="#E5BA7A" stroke-width="1.5"/>
              ${clockNums}
              <!-- 短針（時針：暖紅棕） -->
              <line id="tdc-hhand" x1="50" y1="50" x2="50" y2="26" stroke="#C2410C" stroke-width="4.5" stroke-linecap="round"/>
              <!-- 長針（分針：晴空藍） -->
              <line id="tdc-mhand" x1="50" y1="50" x2="50" y2="16" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>
              <circle cx="50" cy="50" r="3.6" fill="#5C3310"/>
            </svg>
          </div>

          <div class="min-w-0 space-y-1.5">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span id="tdc-major-pill" class="px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-black"></span>
              <span id="tdc-sub-pill" class="px-2 py-0.5 rounded-full bg-white border border-[#E4BE82] text-xs font-extrabold text-[#6B3A18]"></span>
              <span id="tdc-day-pill" class="px-2 py-0.5 rounded-full text-xs font-extrabold"></span>
            </div>
            ${hideClockText
              ? `<div class="text-sm font-black text-[#8A5A32]">👀 看左邊時鐘的短針和長針喔！</div>`
              : `<div id="tdc-readout" class="text-base sm:text-lg font-black text-[#4A2002] tabular-nums"></div>`}
            <div id="tdc-routine" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-[#EEDAB6] text-xs sm:text-sm font-extrabold text-[#5C3310]"></div>
          </div>
        </div>

        <!-- 3. 24 小時雙層對照時間軸（上午/中午/下午 vs 白天/天黑）＋ 播放鈕 -->
        ${interactive ? `
          <div class="bg-white border-2 border-[#EEDAB6] rounded-2xl p-2.5 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-black text-[#6B3A18]">⏰ 24 小時時間軸（拖動或播放！）</span>
              <button type="button" id="tdc-play" class="btn-amber-3d px-3 py-1 rounded-full text-xs font-black cursor-pointer">
                ▶ 播放一天
              </button>
            </div>
            <!-- 雙層色帶：一眼看出「白天/天黑」都跨了上午和下午！ -->
            <div class="space-y-1 select-none">
              <div class="grid grid-cols-[11fr_2fr_11fr] h-4 rounded-full overflow-hidden text-[10px] font-black text-center leading-4">
                <div class="bg-amber-200 text-[#6B3A18]">上午（0~12）</div>
                <div class="bg-orange-400 text-white">中午</div>
                <div class="bg-indigo-200 text-indigo-950">下午（12~24）</div>
              </div>
              <div class="grid grid-cols-[1fr_2fr_1fr] h-4 rounded-full overflow-hidden text-[10px] font-black text-center leading-4">
                <div class="bg-slate-700 text-amber-200">🌙 天黑</div>
                <div class="bg-sky-300 text-sky-950">☀️ 白天（跨上午與下午）</div>
                <div class="bg-slate-700 text-amber-200">🌙 天黑</div>
              </div>
            </div>
            <input id="tdc-slider" type="range" min="0" max="23.5" step="0.5" value="${vState.hour}"
              class="w-full accent-amber-500 cursor-pointer" />
            <div class="flex justify-between text-[10px] font-extrabold text-[#8A5A32] tabular-nums px-0.5">
              <span>0時(半夜)</span><span>6時(日出)</span><span>12時(中午)</span><span>18時(日落)</span><span>24時</span>
            </div>
          </div>
        ` : ''}
      </div>
    `;

    const skyTop = container.querySelector('#tdc-sky-top');
    const skyBot = container.querySelector('#tdc-sky-bot');
    const hillFar = container.querySelector('#tdc-hill-far');
    const hillNear = container.querySelector('#tdc-hill-near');
    const starsG = container.querySelector('#tdc-stars');
    const cloudsG = container.querySelector('#tdc-clouds');
    const sunG = container.querySelector('#tdc-sun');
    const moonG = container.querySelector('#tdc-moon');
    const lampEl = container.querySelector('#tdc-lamp');
    const villageEl = container.querySelector('#tdc-village');
    const hHand = container.querySelector('#tdc-hhand');
    const mHand = container.querySelector('#tdc-mhand');
    const majorPill = container.querySelector('#tdc-major-pill');
    const subPill = container.querySelector('#tdc-sub-pill');
    const dayPill = container.querySelector('#tdc-day-pill');
    const readout = container.querySelector('#tdc-readout');
    const routineEl = container.querySelector('#tdc-routine');
    const slider = container.querySelector('#tdc-slider');
    const playBtn = container.querySelector('#tdc-play');

    function applyHour(hr) {
      const info = getTimeInfo(hr);
      const [cTop, cBot, cHillFar, cHillNear, starOp, cloudOp, vFilter, lampOp] = skyPaletteForHour(info.h);
      skyTop.setAttribute('stop-color', cTop);
      skyBot.setAttribute('stop-color', cBot);
      hillFar.setAttribute('fill', cHillFar);
      hillNear.setAttribute('fill', cHillNear);
      starsG.setAttribute('opacity', String(starOp));
      cloudsG.setAttribute('opacity', String(cloudOp));
      lampEl.setAttribute('opacity', String(lampOp));
      if (villageEl) villageEl.style.filter = vFilter;

      // 太陽弧線（6:00 東升 → 12:00 最高 → 18:00 西落）
      if (info.h >= 5.5 && info.h <= 18.5) {
        const p = (info.h - 6) / 12; // 0..1
        const sx = 28 + p * 264;
        const sy = 80 - Math.sin(Math.max(0, Math.min(1, p)) * Math.PI) * 58;
        sunG.setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);
        sunG.setAttribute('opacity', '1');
      } else {
        sunG.setAttribute('opacity', '0');
      }

      // 月亮弧線（18:00 升起 → 0:00 最高 → 6:00 落下）
      if (info.h >= 17.5 || info.h <= 6.5) {
        const nh = info.h >= 17.5 ? (info.h - 18) : (info.h + 6); // 0..12
        const mp = Math.max(0, Math.min(1, nh / 12));
        const mx = 28 + mp * 264;
        const my = 78 - Math.sin(mp * Math.PI) * 54;
        moonG.setAttribute('transform', `translate(${mx.toFixed(1)} ${my.toFixed(1)})`);
        moonG.setAttribute('opacity', '1');
      } else {
        moonG.setAttribute('opacity', '0');
      }

      // 時鐘指針角度（整點指向正數字、半點短針在兩數字正中間）
      const minDeg = info.isHalf ? 180 : 0;
      const hrDeg = ((info.h % 12) / 12) * 360;
      const hrRad = ((hrDeg - 90) * Math.PI) / 180;
      const mnRad = ((minDeg - 90) * Math.PI) / 180;
      hHand.setAttribute('x2', (50 + Math.cos(hrRad) * 23).toFixed(1));
      hHand.setAttribute('y2', (50 + Math.sin(hrRad) * 23).toFixed(1));
      mHand.setAttribute('x2', (50 + Math.cos(mnRad) * 33).toFixed(1));
      mHand.setAttribute('y2', (50 + Math.sin(mnRad) * 33).toFixed(1));

      // 更新時段與作息標籤
      if (info.isNoon) {
        majorPill.className = 'px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-black bg-orange-500 text-white';
        majorPill.textContent = '🌞 中午';
      } else if (info.major === '上午') {
        majorPill.className = 'px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-black bg-amber-400 text-[#4A2002]';
        majorPill.textContent = '☀️ 上午';
      } else {
        majorPill.className = 'px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-black bg-indigo-500 text-white';
        majorPill.textContent = '🌙 下午';
      }
      subPill.textContent = info.sub;
      dayPill.className = info.isDay
        ? 'px-2 py-0.5 rounded-full text-xs font-extrabold bg-sky-100 text-sky-900'
        : 'px-2 py-0.5 rounded-full text-xs font-extrabold bg-slate-700 text-amber-200';
      dayPill.textContent = info.isDay ? '☀️ 白天' : '🌙 天黑';
      if (readout) readout.textContent = info.readText;
      routineEl.textContent = info.routine;
      if (slider) slider.value = String(Math.round(info.h * 2) / 2);
    }

    applyHour(vState.hour);

    if (slider) {
      slider.addEventListener('input', () => {
        if (playing) {
          playing = false;
          if (rafId) cancelAnimationFrame(rafId);
          if (playBtn) playBtn.textContent = '▶ 播放一天';
        }
        vState.hour = Number(slider.value);
        applyHour(vState.hour);
      });
    }

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        playing = !playing;
        playBtn.textContent = playing ? '⏸ 暫停' : '▶ 播放一天';
        if (playing) {
          lastTs = performance.now();
          const tick = (ts) => {
            if (!playing || !container.isConnected) { playing = false; return; }
            const dt = (ts - lastTs) / 1000;
            lastTs = ts;
            vState.hour = (vState.hour + dt * 2.2) % 24;
            applyHour(Math.floor(vState.hour * 2) / 2);
            rafId = requestAnimationFrame(tick);
          };
          rafId = requestAnimationFrame(tick);
        } else if (rafId) {
          cancelAnimationFrame(rafId);
        }
      });
    }
  }

  /* =====================================================================
     14B. 低年級「排時間長短順序」互動教具 (time_duration_order)
     ===================================================================== */
  const TIME_ACTIVITY_SVG = {
    drink: `<svg viewBox="0 0 84 84" class="w-14 h-14 sm:w-16 sm:h-16 mx-auto" aria-hidden="true">
      <rect x="4" y="4" width="76" height="76" rx="18" fill="#E0F2FE"/>
      <path d="M24 24 L60 24 L54 68 Q42 73 30 68 Z" fill="#FFFFFF" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/>
      <path d="M27 39 Q35 35 42 39 Q49 43 57 39 L53 66 Q42 70 31 66 Z" fill="#38BDF8"/>
      <path d="M27 39 Q35 35 42 39 Q49 43 57 39" fill="none" stroke="#0284C7" stroke-width="2.5"/>
      <path d="M59 30 Q68 32 67 44 Q66 54 56 54" fill="none" stroke="#4E290D" stroke-width="3" stroke-linecap="round"/>
      <circle cx="36" cy="52" r="2.2" fill="#0C4A6E"/><circle cx="48" cy="52" r="2.2" fill="#0C4A6E"/>
      <path d="M38 57 Q42 61 46 57" fill="none" stroke="#0C4A6E" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M40 12 Q43 17 40 20 Q37 17 40 12 Z" fill="#0EA5E9"/>
      <path d="M51 15 Q53.5 19 51 21.5 Q48.5 19 51 15 Z" fill="#38BDF8"/>
    </svg>`,
    wash: `<svg viewBox="0 0 84 84" class="w-14 h-14 sm:w-16 sm:h-16 mx-auto" aria-hidden="true">
      <rect x="4" y="4" width="76" height="76" rx="18" fill="#ECFEFF"/>
      <path d="M18 18 L46 18 Q54 18 54 26 L54 31 L44 31 L44 26 L18 26 Z" fill="#94A3B8" stroke="#4E290D" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="30" y="12" width="12" height="6" rx="3" fill="#CBD5E1" stroke="#4E290D" stroke-width="2.2"/>
      <path d="M46 32 Q49 42 46 50 M52 32 Q50 42 52 50" stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="34" cy="59" rx="14" ry="9" transform="rotate(-14 34 59)" fill="#FDBA74" stroke="#4E290D" stroke-width="2.6"/>
      <ellipse cx="52" cy="60" rx="14" ry="9" transform="rotate(14 52 60)" fill="#FED7AA" stroke="#4E290D" stroke-width="2.6"/>
      <circle cx="38" cy="49" r="6" fill="#FFFFFF" stroke="#38BDF8" stroke-width="2"/>
      <circle cx="48" cy="46" r="7" fill="#FFFFFF" stroke="#38BDF8" stroke-width="2"/>
      <circle cx="58" cy="52" r="4.5" fill="#FFFFFF" stroke="#38BDF8" stroke-width="2"/>
      <circle cx="28" cy="50" r="4" fill="#FFFFFF" stroke="#38BDF8" stroke-width="1.8"/>
    </svg>`,
    recess: `<svg viewBox="0 0 84 84" class="w-14 h-14 sm:w-16 sm:h-16 mx-auto" aria-hidden="true">
      <rect x="4" y="4" width="76" height="76" rx="18" fill="#FEF9C3"/>
      <rect x="4" y="58" width="76" height="22" rx="10" fill="#86EFAC"/>
      <circle cx="66" cy="18" r="8" fill="#FACC15" stroke="#D97706" stroke-width="2"/>
      <path d="M22 64 L22 26 L36 26 L36 64" fill="none" stroke="#4E290D" stroke-width="3" stroke-linecap="round"/>
      <path d="M22 36 L36 36 M22 46 L36 46 M22 56 L36 56" stroke="#4E290D" stroke-width="2.5"/>
      <path d="M36 28 Q50 32 58 60 L66 60" fill="none" stroke="#EF4444" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M36 28 Q50 32 58 60 L66 60" fill="none" stroke="#FCA5A5" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="20" cy="64" r="6" fill="#38BDF8" stroke="#4E290D" stroke-width="2.2"/>
    </svg>`,
    bath: `<svg viewBox="0 0 84 84" class="w-14 h-14 sm:w-16 sm:h-16 mx-auto" aria-hidden="true">
      <rect x="4" y="4" width="76" height="76" rx="18" fill="#FCE7F3"/>
      <circle cx="24" cy="40" r="9" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="2"/>
      <circle cx="38" cy="36" r="10" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="2"/>
      <circle cx="52" cy="38" r="9" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="2"/>
      <circle cx="62" cy="42" r="7" fill="#FFFFFF" stroke="#7DD3FC" stroke-width="2"/>
      <circle cx="44" cy="27" r="7" fill="#FDE047" stroke="#4E290D" stroke-width="2.2"/>
      <path d="M50 27 L55 28.5 L50 30 Z" fill="#F97316"/>
      <circle cx="46" cy="25.5" r="1.3" fill="#4E290D"/>
      <path d="M13 44 L71 44 L66 66 Q42 72 18 66 Z" fill="#FFFFFF" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/>
      <rect x="10" y="40" width="64" height="7" rx="3.5" fill="#F8FAFC" stroke="#4E290D" stroke-width="2.6"/>
      <path d="M22 68 L19 74 M62 68 L65 74" stroke="#4E290D" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,
    class: `<svg viewBox="0 0 84 84" class="w-14 h-14 sm:w-16 sm:h-16 mx-auto" aria-hidden="true">
      <rect x="4" y="4" width="76" height="76" rx="18" fill="#FEF3C7"/>
      <rect x="12" y="14" width="60" height="38" rx="6" fill="#166534" stroke="#92400E" stroke-width="4"/>
      <text x="42" y="38" text-anchor="middle" fill="#FFFDF7" font-size="16" font-weight="900">1+2=3</text>
      <rect x="20" y="58" width="44" height="14" rx="4" fill="#D97706" stroke="#4E290D" stroke-width="2.5"/>
      <rect x="28" y="51" width="18" height="10" rx="2" fill="#FFFFFF" stroke="#4E290D" stroke-width="2"/>
      <path d="M54 48 L62 60" stroke="#FACC15" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
    sleep: `<svg viewBox="0 0 84 84" class="w-14 h-14 sm:w-16 sm:h-16 mx-auto" aria-hidden="true">
      <rect x="4" y="4" width="76" height="76" rx="18" fill="#1E1B4B"/>
      <path d="M56 14 A11 11 0 1 0 68 27 A8.5 8.5 0 1 1 56 14 Z" fill="#FDE047"/>
      <circle cx="24" cy="20" r="2.2" fill="#FEF08A"/><circle cx="38" cy="15" r="1.8" fill="#FEF08A"/><circle cx="32" cy="28" r="1.5" fill="#FEF08A"/>
      <text x="16" y="37" fill="#A5B4FC" font-size="10" font-weight="900">Zz</text>
      <rect x="12" y="46" width="60" height="24" rx="6" fill="#92400E" stroke="#4E290D" stroke-width="2.5"/>
      <rect x="15" y="42" width="18" height="11" rx="5" fill="#FFFDF7" stroke="#4E290D" stroke-width="2"/>
      <path d="M30 43 L69 43 Q72 43 72 48 L72 64 L15 64 L15 53 Q24 43 30 43 Z" fill="#818CF8" stroke="#4E290D" stroke-width="2.2"/>
      <path d="M15 54 L72 54" stroke="#C7D2FE" stroke-width="3"/>
    </svg>`
  };

  function renderTimeDurationOrder(container, cfg, vState) {
    const items = cfg.items || [];
    const n = items.length;
    if (!Array.isArray(vState.order) || vState.order.length !== n) {
      vState.order = vState.solved ? items.slice().sort((a, b) => a.rank - b.rank).map(it => it.id) : Array(n).fill(null);
    }
    const byId = new Map(items.map(it => [it.id, it]));
    const placedSet = new Set(vState.order.filter(Boolean));
    const wrongSlots = Array.isArray(vState.wrongSlots) ? vState.wrongSlots : [];

    const draw = () => {
      const placed = new Set(vState.order.filter(Boolean));
      const slotLabels = n === 3 ? ['① 最短', '② 中間', '③ 最長'] : ['① 最短', '② 第 2 短', '③ 第 3 短', '④ 最長'];
      container.innerHTML = `
        <div class="w-full space-y-3">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-xs sm:text-sm font-black text-[#6B3A18]">
              ⏱️ 由短到長排一排（點下方圖片放進格子，點格子可退回）
            </span>
            ${!vState.solved ? `<button type="button" data-tdo-reset class="px-3 py-1 rounded-full bg-[#FFF8E6] border-2 border-[#DFC59A] text-xs font-black text-[#7A3B08] cursor-pointer">🔄 重排</button>` : ''}
          </div>

          <!-- 順序槽（短 → 長） -->
          <div class="grid ${n === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'} gap-2">
            ${vState.order.map((id, idx) => {
              const it = id ? byId.get(id) : null;
              const isWrong = !vState.solved && wrongSlots[idx];
              const borderCls = vState.solved
                ? 'border-emerald-400 bg-emerald-50/70'
                : isWrong
                  ? 'border-rose-400 bg-rose-50'
                  : it
                    ? 'border-[#D98A2B] bg-white shadow-sm'
                    : 'border-dashed border-[#D6B98C] bg-[#FFF9EB]';
              return `
                <button type="button" data-tdo-slot="${idx}" ${vState.solved ? 'disabled' : ''}
                  class="rounded-2xl border-[2.5px] ${borderCls} p-2 min-h-[118px] flex flex-col items-center justify-between gap-1 cursor-pointer transition active:scale-95">
                  <span class="px-2 py-0.5 rounded-full text-[11px] font-black ${
                    idx === 0 ? 'bg-sky-100 text-sky-900' : (idx === n - 1 ? 'bg-violet-100 text-violet-900' : 'bg-amber-100 text-amber-900')
                  }">${slotLabels[idx]}</span>
                  ${it
                    ? `${TIME_ACTIVITY_SVG[it.art] || ''}
                       <div class="text-sm font-black text-[#4A2002] leading-tight">${it.label}</div>
                       ${vState.solved && it.durationNote ? `<span class="text-[11px] font-extrabold text-emerald-700">${it.durationNote}</span>` : ''}`
                    : `<div class="my-auto text-xs font-extrabold text-[#B08A60]">點下方圖片<br/>放到這裡</div>`
                  }
                </button>
              `;
            }).join('')}
          </div>

          <!-- 待選圖片卡片區 -->
          ${!vState.solved ? `
            <div class="bg-[#FFF8E6] border-2 border-[#EED29A] rounded-2xl p-2.5">
              <div class="text-xs font-black text-[#8A5A32] mb-2 text-center">
                ${placed.size === n ? '🎉 全部排好囉！點下方「✅ 確認順序！」檢查答案！' : '👇 點選圖片卡片，依序排到上面的格子裡：'}
              </div>
              <div class="grid ${n === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'} gap-2">
                ${items.map(it => {
                  const used = placed.has(it.id);
                  return `
                    <button type="button" data-tdo-pick="${it.id}" ${used ? 'disabled' : ''}
                      class="rounded-2xl border-2 p-2 flex flex-col items-center gap-1 transition ${
                        used
                          ? 'bg-stone-100 border-stone-200 opacity-35 cursor-default'
                          : 'bg-white border-[#C99D63] shadow-[0_3px_0_#C99D63] cursor-pointer active:translate-y-0.5'
                      }">
                      ${TIME_ACTIVITY_SVG[it.art] || ''}
                      <span class="text-sm font-black text-[#4A2002]">${it.label}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;

      container.querySelectorAll('[data-tdo-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          const emptyIdx = vState.order.indexOf(null);
          if (emptyIdx < 0) return;
          MathKit.SoundFX.click();
          vState.order[emptyIdx] = btn.dataset.tdoPick;
          vState.wrongSlots = [];
          draw();
        });
      });

      container.querySelectorAll('[data-tdo-slot]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.tdoSlot);
          if (!vState.order[idx] || vState.solved) return;
          MathKit.SoundFX.click();
          vState.order[idx] = null;
          vState.wrongSlots = [];
          draw();
        });
      });

      const resetBtn = container.querySelector('[data-tdo-reset]');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.order = Array(n).fill(null);
          vState.wrongSlots = [];
          draw();
        });
      }
    };

    draw();
  }

  /* =====================================================================
     14C. 低年級「自己擺放時鐘短針與長針」互動教具 (clock_hands_place)
     ===================================================================== */
  function formatClockPosLabel(pos, isHour) {
    if (pos == null) return '還沒放上';
    const norm = ((pos - 1) % 12 + 12) % 12 + 1; // 1..12.5
    const whole = Math.floor(norm);
    const isHalf = Math.abs(norm - whole - 0.5) < 0.1;
    if (isHour && isHalf) {
      const next = whole === 12 ? 1 : whole + 1;
      return `${whole} 和 ${next} 的中間`;
    }
    return `指著 ${whole}`;
  }

  function renderClockHandsPlace(container, cfg, vState) {
    if (!vState.activeHand) vState.activeHand = 'hour';
    if (vState.solved) {
      vState.hourPos = cfg.targetHourPos;
      vState.minutePos = cfg.targetMinutePos;
    } else {
      if (vState.hourPos === undefined) vState.hourPos = null;
      if (vState.minutePos === undefined) vState.minutePos = null;
    }

    const CX = 112, CY = 112, R = 94;
    const posToRad = (pos) => ((pos % 12) * 30 - 90) * Math.PI / 180;
    const polar = (pos, rad) => {
      const a = posToRad(pos);
      return { x: CX + Math.cos(a) * rad, y: CY + Math.sin(a) * rad };
    };

    let dragging = false;
    let placedHourFirstTime = false;

    const draw = () => {
      const hPos = vState.hourPos;
      const mPos = vState.minutePos;
      const isH = vState.activeHand === 'hour';

      // 12 數字與 12 個半點中間圓點
      let dialMarks = '';
      for (let i = 1; i <= 12; i++) {
        const pTickOut = polar(i, R - 4);
        const pTickIn = polar(i, R - 13);
        const pNum = polar(i, R - 26);
        const isMajor = i % 3 === 0;
        dialMarks += `<line x1="${pTickIn.x.toFixed(1)}" y1="${pTickIn.y.toFixed(1)}" x2="${pTickOut.x.toFixed(1)}" y2="${pTickOut.y.toFixed(1)}" stroke="#7A3B08" stroke-width="${isMajor ? 3.2 : 2}" stroke-linecap="round"/>`;
        dialMarks += `<text x="${pNum.x.toFixed(1)}" y="${(pNum.y + 6).toFixed(1)}" text-anchor="middle" fill="#4A2002" font-size="${isMajor ? 18 : 15}" font-weight="900" style="pointer-events:none;user-select:none">${i}</text>`;

        // 兩數字正中間小圓點（擺放半點短針的清楚參考點！）
        const pMid = polar(i + 0.5, R - 10);
        dialMarks += `<circle cx="${pMid.x.toFixed(1)}" cy="${pMid.y.toFixed(1)}" r="${isH && !vState.solved ? 3.6 : 2.3}" fill="${isH && !vState.solved ? '#F97316' : '#D6B98C'}" opacity="${isH && !vState.solved ? 0.9 : 0.65}"/>`;
      }

      // 長針（藍）與短針（紅橘）
      let handsSvg = '';
      if (mPos != null) {
        const tip = polar(mPos, 74);
        const tail = polar(mPos + 6, 12);
        handsSvg += `
          <line x1="${tail.x.toFixed(1)}" y1="${tail.y.toFixed(1)}" x2="${tip.x.toFixed(1)}" y2="${tip.y.toFixed(1)}" stroke="#2563EB" stroke-width="6" stroke-linecap="round"/>
          <circle cx="${tip.x.toFixed(1)}" cy="${tip.y.toFixed(1)}" r="6" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2.5"/>
        `;
      }
      if (hPos != null) {
        const tip = polar(hPos, 48);
        const tail = polar(hPos + 6, 10);
        handsSvg += `
          <line x1="${tail.x.toFixed(1)}" y1="${tail.y.toFixed(1)}" x2="${tip.x.toFixed(1)}" y2="${tip.y.toFixed(1)}" stroke="#DC2626" stroke-width="8.5" stroke-linecap="round"/>
          <circle cx="${tip.x.toFixed(1)}" cy="${tip.y.toFixed(1)}" r="6.5" fill="#FCA5A5" stroke="#B91C1C" stroke-width="2.5"/>
        `;
      }

      container.innerHTML = `
        <div class="w-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
          <!-- 左：互動大時鐘 -->
          <div class="flex flex-col items-center gap-1.5 shrink-0">
            <svg data-clock-svg viewBox="0 0 224 224" class="w-[216px] h-[216px] sm:w-[232px] sm:h-[232px] select-none" style="touch-action:none;cursor:${vState.solved ? 'default' : 'pointer'}">
              <circle cx="${CX}" cy="${CY}" r="${R + 10}" fill="#D98A2B" stroke="#7A3B08" stroke-width="4"/>
              <circle cx="${CX}" cy="${CY}" r="${R}" fill="#FFFDF7" stroke="#EED29A" stroke-width="2.5"/>
              ${dialMarks}
              ${handsSvg}
              <circle cx="${CX}" cy="${CY}" r="7.5" fill="#FBBF24" stroke="#7A3B08" stroke-width="3"/>
            </svg>
            ${!vState.solved ? `<div class="text-xs font-extrabold text-[#8A5A32]">👆 點選或拖曳鐘面擺放目前選中的指針</div>` : ''}
          </div>

          <!-- 右：目標時間＋短針／長針選擇器＋微調鈕 -->
          <div class="w-full max-w-[260px] space-y-2">
            <div class="rounded-2xl bg-[#FFF7DF] border-2 border-[#E5B869] px-3 py-2 text-center">
              <div class="text-xs font-black text-[#8A5A32]">題目目標時間</div>
              <div class="text-xl sm:text-2xl font-black text-[#4A2002] tabular-nums">${cfg.targetLabel || ''}</div>
            </div>

            <button type="button" data-pick-hand="hour" ${vState.solved ? 'disabled' : ''}
              class="w-full rounded-2xl border-[2.5px] px-3 py-2 flex items-center justify-between gap-2 text-left cursor-pointer transition ${
                isH && !vState.solved ? 'bg-rose-50 border-rose-500 shadow-sm' : 'bg-white border-[#E5CFA8]'
              }">
              <span class="flex items-center gap-2 font-black text-sm text-[#4A2002]">
                <span class="w-4 h-2 rounded-full bg-red-600 inline-block"></span>
                短針（時針）
              </span>
              <span class="text-xs font-extrabold ${hPos != null ? 'text-rose-700' : 'text-[#A08060]'}">${formatClockPosLabel(hPos, true)}</span>
            </button>

            <button type="button" data-pick-hand="minute" ${vState.solved ? 'disabled' : ''}
              class="w-full rounded-2xl border-[2.5px] px-3 py-2 flex items-center justify-between gap-2 text-left cursor-pointer transition ${
                !isH && !vState.solved ? 'bg-blue-50 border-blue-500 shadow-sm' : 'bg-white border-[#E5CFA8]'
              }">
              <span class="flex items-center gap-2 font-black text-sm text-[#4A2002]">
                <span class="w-5 h-1.5 rounded-full bg-blue-600 inline-block"></span>
                長針（分針）
              </span>
              <span class="text-xs font-extrabold ${mPos != null ? 'text-blue-700' : 'text-[#A08060]'}">${formatClockPosLabel(mPos, false)}</span>
            </button>

            ${!vState.solved ? `
              <div class="grid grid-cols-3 gap-1.5 pt-0.5">
                <button type="button" data-clock-step="-1" class="btn-cream py-1.5 px-1 rounded-xl text-xs font-black cursor-pointer inline-flex items-center justify-center gap-1">
                  <svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M 12 19.5 A 7.5 7.5 0 1 0 6.7 6.7"/>
                    <path d="M 7.3 2.7 L 6.7 6.7 L 10.7 6.1"/>
                  </svg>
                  <span>逆時針</span>
                </button>
                <button type="button" data-clock-step="1" class="btn-cream py-1.5 px-1 rounded-xl text-xs font-black cursor-pointer inline-flex items-center justify-center gap-1">
                  <svg viewBox="0 0 24 24" class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M 12 19.5 A 7.5 7.5 0 1 1 17.3 6.7"/>
                    <path d="M 16.7 2.7 L 17.3 6.7 L 13.3 6.1"/>
                  </svg>
                  <span>順時針</span>
                </button>
                <button type="button" data-clock-clear class="btn-cream py-1.5 px-1 rounded-xl text-xs font-black cursor-pointer inline-flex items-center justify-center gap-1">🔄 重擺</button>
              </div>
            ` : ''}
          </div>
        </div>
      `;

      if (vState.solved) return;

      container.querySelectorAll('[data-pick-hand]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.activeHand = btn.dataset.pickHand;
          draw();
        });
      });

      const applyPointer = (e, isDown) => {
        const svg = container.querySelector('[data-clock-svg]');
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 224;
        const y = ((e.clientY - rect.top) / rect.height) * 224;
        const dx = x - CX, dy = y - CY;
        if (Math.hypot(dx, dy) < 10) return;

        // 若兩根針都已放上且按下位置非常靠近另一根針的針頭，自動改拖曳那一根針
        if (isDown && vState.hourPos != null && vState.minutePos != null) {
          const hTip = polar(vState.hourPos, 48);
          const mTip = polar(vState.minutePos, 74);
          const dh = Math.hypot(x - hTip.x, y - hTip.y);
          const dm = Math.hypot(x - mTip.x, y - mTip.y);
          if (dh < 20 && dh < dm) vState.activeHand = 'hour';
          else if (dm < 20 && dm < dh) vState.activeHand = 'minute';
        }

        let deg = (Math.atan2(dy, dx) * 180 / Math.PI) + 90;
        if (deg < 0) deg += 360;

        if (vState.activeHand === 'hour') {
          const rawHalf = Math.round(deg / 15) * 0.5; // 0, 0.5, ..., 11.5
          const val = rawHalf < 1 ? rawHalf + 12 : rawHalf; // 1..12.5
          if (isDown && vState.hourPos === null && vState.minutePos === null) placedHourFirstTime = true;
          if (vState.hourPos !== val) {
            vState.hourPos = val;
            MathKit.SoundFX.click();
            draw();
          }
        } else {
          let whole = Math.round(deg / 30);
          if (whole === 0 || whole === 12) whole = 12;
          if (vState.minutePos !== whole) {
            vState.minutePos = whole;
            MathKit.SoundFX.click();
            draw();
          }
        }
      };

      const svg = container.querySelector('[data-clock-svg]');
      svg.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        dragging = true;
        placedHourFirstTime = false;
        try { svg.setPointerCapture(e.pointerId); } catch (_) {}
        applyPointer(e, true);
      });
      svg.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        applyPointer(e, false);
      });
      const stopDrag = () => {
        if (!dragging) return;
        dragging = false;
        if (placedHourFirstTime && vState.hourPos != null && vState.minutePos === null) {
          placedHourFirstTime = false;
          vState.activeHand = 'minute';
          draw();
        }
      };
      svg.addEventListener('pointerup', stopDrag);
      svg.addEventListener('pointercancel', stopDrag);

      container.querySelectorAll('[data-clock-step]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          const dir = Number(btn.dataset.clockStep);
          if (vState.activeHand === 'hour') {
            const cur = vState.hourPos == null ? 12 : vState.hourPos;
            let next = cur + dir * 0.5;
            if (next < 1) next += 12;
            if (next >= 13) next -= 12;
            vState.hourPos = next;
          } else {
            const cur = vState.minutePos == null ? 12 : vState.minutePos;
            let next = cur + dir;
            if (next < 1) next = 12;
            if (next > 12) next = 1;
            vState.minutePos = next;
          }
          draw();
        });
      });

      const clrBtn = container.querySelector('[data-clock-clear]');
      if (clrBtn) {
        clrBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.hourPos = null;
          vState.minutePos = null;
          vState.activeHand = 'hour';
          draw();
        });
      }
    };

    draw();
  }

  /* =====================================================================
     14D. 平面圖形共用渲染與教具（低年級認識／數數／切割／分類／拼裝創作 ＋ 中年級詳細百科）
     ===================================================================== */
  function miniShapeSVG(shape, opts) {
    const o = opts || {};
    const fill = o.fill || '#FDBA74';
    const stroke = o.stroke || '#4E290D';
    const rot = o.rot || 0;
    const sz = o.size || 64;
    let body = '';
    if (shape === 'square') body = `<rect x="18" y="18" width="44" height="44" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="3.2"/>`;
    else if (shape === 'rect') body = `<rect x="10" y="24" width="60" height="32" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="3.2"/>`;
    else if (shape === 'triangle') body = `<polygon points="40,14 68,64 12,64" fill="${fill}" stroke="${stroke}" stroke-width="3.2" stroke-linejoin="round"/>`;
    else if (shape === 'right_tri') body = `<polygon points="18,16 18,64 64,64" fill="${fill}" stroke="${stroke}" stroke-width="3.2" stroke-linejoin="round"/><path d="M18,54 L28,54 L28,64" fill="none" stroke="${stroke}" stroke-width="2.2"/>`;
    else if (shape === 'circle') body = `<circle cx="40" cy="40" r="24" fill="${fill}" stroke="${stroke}" stroke-width="3.2"/>`;
    else if (shape === 'parallelogram') body = `<polygon points="24,22 70,22 56,58 10,58" fill="${fill}" stroke="${stroke}" stroke-width="3.2" stroke-linejoin="round"/>`;
    else if (shape === 'trapezoid') body = `<polygon points="24,22 56,22 70,58 10,58" fill="${fill}" stroke="${stroke}" stroke-width="3.2" stroke-linejoin="round"/>`;
    else if (shape === 'rhombus') body = `<polygon points="40,12 64,40 40,68 16,40" fill="${fill}" stroke="${stroke}" stroke-width="3.2" stroke-linejoin="round"/>`;
    return `<svg viewBox="0 0 80 80" width="${sz}" height="${sz}" class="mx-auto shrink-0" aria-hidden="true"><g transform="rotate(${rot} 40 40)">${body}</g></svg>`;
  }

  function renderShapeExplore(container, cfg, vState) {
    if (cfg.mode === 'compare') {
      if (vState.showMarks === undefined) vState.showMarks = true;
      const draw = () => {
        const m = vState.showMarks;
        const shapesHtml = cfg.group === 'quads'
          ? `
            <div class="grid grid-cols-2 gap-3">
              <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 text-center space-y-1.5">
                <svg viewBox="0 0 120 100" class="w-28 h-24 mx-auto">
                  <rect x="26" y="16" width="68" height="68" fill="#FDE68A" stroke="#7A3B08" stroke-width="3.5"/>
                  ${m ? `
                    <path d="M26,28 L38,28 L38,16 M94,28 L82,28 L82,16 M26,72 L38,72 L38,84 M94,72 L82,72 L82,84" fill="none" stroke="#DC2626" stroke-width="2.4"/>
                    <line x1="60" y1="10" x2="60" y2="22" stroke="#059669" stroke-width="3"/>
                    <line x1="60" y1="78" x2="60" y2="90" stroke="#059669" stroke-width="3"/>
                    <line x1="20" y1="50" x2="32" y2="50" stroke="#059669" stroke-width="3"/>
                    <line x1="88" y1="50" x2="100" y2="50" stroke="#059669" stroke-width="3"/>
                  ` : ''}
                </svg>
                <div class="text-base font-black text-[#4A2002]">正方形</div>
                <div class="text-xs font-bold text-[#6E4014]">4 個邊一樣長・4 個方方的角</div>
              </div>
              <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 text-center space-y-1.5">
                <svg viewBox="0 0 120 100" class="w-28 h-24 mx-auto">
                  <rect x="12" y="24" width="96" height="52" fill="#BAE6FD" stroke="#7A3B08" stroke-width="3.5"/>
                  ${m ? `
                    <path d="M12,35 L23,35 L23,24 M108,35 L97,35 L97,24 M12,65 L23,65 L23,76 M108,65 L97,65 L97,76" fill="none" stroke="#DC2626" stroke-width="2.4"/>
                    <line x1="56" y1="18" x2="56" y2="30" stroke="#2563EB" stroke-width="2.8"/><line x1="64" y1="18" x2="64" y2="30" stroke="#2563EB" stroke-width="2.8"/>
                    <line x1="56" y1="70" x2="56" y2="82" stroke="#2563EB" stroke-width="2.8"/><line x1="64" y1="70" x2="64" y2="82" stroke="#2563EB" stroke-width="2.8"/>
                    <line x1="6" y1="50" x2="18" y2="50" stroke="#059669" stroke-width="2.8"/>
                    <line x1="102" y1="50" x2="114" y2="50" stroke="#059669" stroke-width="2.8"/>
                  ` : ''}
                </svg>
                <div class="text-base font-black text-[#4A2002]">長方形</div>
                <div class="text-xs font-bold text-[#6E4014]">兩長兩短・4 個方方的角</div>
              </div>
            </div>`
          : `
            <div class="grid grid-cols-2 gap-3">
              <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 text-center space-y-1.5">
                <svg viewBox="0 0 120 100" class="w-28 h-24 mx-auto">
                  <polygon points="60,14 102,84 18,84" fill="#BBF7D0" stroke="#7A3B08" stroke-width="3.5" stroke-linejoin="round"/>
                  ${m ? `
                    <circle cx="60" cy="18" r="5" fill="#EF4444"/><circle cx="22" cy="81" r="5" fill="#EF4444"/><circle cx="98" cy="81" r="5" fill="#EF4444"/>
                  ` : ''}
                </svg>
                <div class="text-base font-black text-[#4A2002]">三角形</div>
                <div class="text-xs font-bold text-[#6E4014]">3 條直直的邊・3 個尖尖的角</div>
              </div>
              <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 text-center space-y-1.5">
                <svg viewBox="0 0 120 100" class="w-28 h-24 mx-auto">
                  <circle cx="60" cy="50" r="34" fill="#FBCFE8" stroke="#7A3B08" stroke-width="3.5"/>
                  ${m ? `<circle cx="60" cy="50" r="27" fill="none" stroke="#DB2777" stroke-width="2.2" stroke-dasharray="5 4"/>` : ''}
                </svg>
                <div class="text-base font-black text-[#4A2002]">圓形</div>
                <div class="text-xs font-bold text-[#6E4014]">圓圓的・沒有直直的邊和角</div>
              </div>
            </div>`;
        container.innerHTML = `
          <div class="w-full space-y-2">
            ${shapesHtml}
            <div class="text-center">
              <button type="button" data-toggle-marks class="btn-cream px-4 py-1.5 rounded-full text-xs font-black cursor-pointer">
                ${m ? '👀 隱藏邊與角記號' : '🔍 顯示邊與角記號'}
              </button>
            </div>
          </div>
        `;
        container.querySelector('[data-toggle-marks]').addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.showMarks = !vState.showMarks;
          draw();
        });
      };
      draw();
      return;
    }

    if (cfg.mode === 'count_scene') {
      if (!Array.isArray(vState.marked)) vState.marked = [];
      // 固定可愛小房子風景畫：4 個三角形（屋頂1＋松樹3）、2 個正方形（房子本體1＋窗戶1）、2 個長方形（大門1＋樹幹1）、2 個圓形（太陽1＋花心1）
      const parts = [
        { id: 'roof', kind: 'triangle', el: '<polygon points="105,36 168,88 42,88" fill="#FB7185" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/>', cx: 105, cy: 68 },
        { id: 'wall', kind: 'square', el: '<rect x="60" y="88" width="90" height="90" fill="#FEF3C7" stroke="#4E290D" stroke-width="3"/>', cx: 105, cy: 110 },
        { id: 'win',  kind: 'square', el: '<rect x="70" y="102" width="26" height="26" fill="#BAE6FD" stroke="#4E290D" stroke-width="2.5"/>', cx: 83, cy: 115 },
        { id: 'door', kind: 'rect', el: '<rect x="112" y="124" width="28" height="54" fill="#D97706" stroke="#4E290D" stroke-width="2.6"/>', cx: 126, cy: 151 },
        { id: 'tree1', kind: 'triangle', el: '<polygon points="244,44 274,84 214,84" fill="#4ADE80" stroke="#4E290D" stroke-width="2.8" stroke-linejoin="round"/>', cx: 244, cy: 68 },
        { id: 'tree2', kind: 'triangle', el: '<polygon points="244,74 282,118 206,118" fill="#22C55E" stroke="#4E290D" stroke-width="2.8" stroke-linejoin="round"/>', cx: 244, cy: 100 },
        { id: 'tree3', kind: 'triangle', el: '<polygon points="244,106 288,150 200,150" fill="#16A34A" stroke="#4E290D" stroke-width="2.8" stroke-linejoin="round"/>', cx: 244, cy: 132 },
        { id: 'trunk', kind: 'rect', el: '<rect x="234" y="150" width="20" height="28" fill="#92400E" stroke="#4E290D" stroke-width="2.6"/>', cx: 244, cy: 164 },
        { id: 'sun',   kind: 'circle', el: '<circle cx="44" cy="36" r="18" fill="#FACC15" stroke="#D97706" stroke-width="2.8"/>', cx: 44, cy: 36 },
        { id: 'ball',  kind: 'circle', el: '<circle cx="182" cy="164" r="13" fill="#F472B6" stroke="#4E290D" stroke-width="2.6"/>', cx: 182, cy: 164 }
      ];
      const draw = () => {
        container.innerHTML = `
          <div class="w-full flex flex-col items-center gap-2">
            <div class="text-xs font-black text-[#8A5A32]">👆 點擊畫裡的圖形可以做記號幫忙數數喔！（已標記 ${vState.marked.length} 個）</div>
            <svg viewBox="0 0 310 194" class="w-full max-w-[330px] rounded-2xl border-2 border-[#EED29A] bg-gradient-to-b from-[#E0F2FE] to-[#DCFCE7] select-none">
              <rect x="0" y="176" width="310" height="18" fill="#86EFAC"/>
              ${parts.map(p => {
                const idx = vState.marked.indexOf(p.id);
                return `
                  <g data-mark-part="${p.id}" style="cursor:pointer">
                    ${p.el}
                    ${idx >= 0 ? `<circle cx="${p.cx}" cy="${p.cy}" r="11" fill="#7A3B08" stroke="#FFFDF7" stroke-width="2"/><text x="${p.cx}" y="${p.cy + 4.5}" text-anchor="middle" fill="#FDE047" font-size="13" font-weight="900">${idx + 1}</text>` : ''}
                  </g>
                `;
              }).join('')}
            </svg>
          </div>
        `;
        container.querySelectorAll('[data-mark-part]').forEach(g => {
          g.addEventListener('click', () => {
            MathKit.SoundFX.click();
            const id = g.getAttribute('data-mark-part');
            const pos = vState.marked.indexOf(id);
            if (pos >= 0) vState.marked.splice(pos, 1);
            else vState.marked.push(id);
            draw();
          });
        });
      };
      draw();
      return;
    }

    if (cfg.mode === 'cut') {
      if (!vState.cutMode) vState.cutMode = 'whole';
      const draw = () => {
        const cm = vState.cutMode;
        const svgInner = cm === 'diag'
          ? `<g transform="translate(-8,-5)"><polygon points="50,24 170,24 50,144" fill="#FDE68A" stroke="#7A3B08" stroke-width="3.5" stroke-linejoin="round"/><text x="86" y="72" text-anchor="middle" fill="#7A3B08" font-size="14" font-weight="900">三角形</text></g>
             <g transform="translate(8,5)"><polygon points="170,24 170,144 50,144" fill="#FDBA74" stroke="#7A3B08" stroke-width="3.5" stroke-linejoin="round"/><text x="134" y="114" text-anchor="middle" fill="#7A3B08" font-size="14" font-weight="900">三角形</text></g>`
          : cm === 'mid'
            ? `<g transform="translate(-8,0)"><rect x="50" y="24" width="60" height="120" fill="#BAE6FD" stroke="#7A3B08" stroke-width="3.5"/><text x="80" y="90" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="900">長方形</text></g>
               <g transform="translate(8,0)"><rect x="110" y="24" width="60" height="120" fill="#93C5FD" stroke="#7A3B08" stroke-width="3.5"/><text x="140" y="90" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="900">長方形</text></g>`
            : `<rect x="50" y="24" width="120" height="120" fill="#FDE68A" stroke="#7A3B08" stroke-width="3.5"/>
               <line x1="170" y1="24" x2="50" y2="144" stroke="#DC2626" stroke-width="3" stroke-dasharray="7 5"/>
               <text x="110" y="18" text-anchor="middle" fill="#DC2626" font-size="12" font-weight="900">✂️ 沿紅虛線對角剪開試試看！</text>`;
        container.innerHTML = `
          <div class="w-full flex flex-col items-center gap-2">
            <svg viewBox="0 0 220 168" class="w-56 h-42 bg-white rounded-2xl border-2 border-[#EED29A]">
              ${svgInner}
            </svg>
            <div class="flex flex-wrap justify-center gap-2">
              <button type="button" data-cut="diag" class="${cm === 'diag' ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">✂️ 沿對角斜線剪</button>
              <button type="button" data-cut="mid" class="${cm === 'mid' ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">✂️ 沿中間直線剪</button>
              <button type="button" data-cut="whole" class="btn-cream px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">🔄 還原紙張</button>
            </div>
          </div>
        `;
        container.querySelectorAll('[data-cut]').forEach(btn => {
          btn.addEventListener('click', () => {
            MathKit.SoundFX.click();
            vState.cutMode = btn.dataset.cut;
            draw();
          });
        });
      };
      draw();
    }
  }

  /* =====================================================================
     14E. 通用平面圖形互動分類籃 (shape_sort：低年級 4 基本形 & 中年級進階幾何共用)
     ===================================================================== */
  function renderShapeSort(container, cfg, vState) {
    const items = cfg.items || [];
    const bins = cfg.bins || [];
    if (!vState.placed || typeof vState.placed !== 'object') {
      vState.placed = {};
      if (vState.solved) items.forEach(it => { vState.placed[it.id] = it.bin; });
    }
    if (!vState.wrongIds) vState.wrongIds = [];

    const pickNextUnplaced = () => {
      const next = items.find(it => !vState.placed[it.id]);
      return next ? next.id : null;
    };
    if (!vState.activeItemId || vState.placed[vState.activeItemId]) {
      vState.activeItemId = pickNextUnplaced();
    }

    const draw = () => {
      const unplaced = items.filter(it => !vState.placed[it.id]);
      if (!vState.activeItemId || vState.placed[vState.activeItemId]) {
        vState.activeItemId = unplaced.length ? unplaced[0].id : null;
      }
      const wrongSet = new Set(vState.wrongIds || []);
      container.innerHTML = `
        <div class="w-full space-y-2.5">
          <!-- 待分類圖形卡 -->
          ${!vState.solved ? `
            <div class="bg-[#FFF8E6] border-2 border-[#EED29A] rounded-2xl p-2.5">
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-xs font-black text-[#7A3B08]">
                  ${unplaced.length ? '👆 ① 選一張圖形卡 → ② 點下面對應的分類籃！' : '🎉 全部放進籃子了！點下方「✅ 確認分類！」檢查！'}
                </span>
                <button type="button" data-ss-reset class="px-2.5 py-0.5 rounded-full bg-white border border-[#DFC59A] text-xs font-black text-[#7A3B08] cursor-pointer">🔄 重分</button>
              </div>
              <div class="flex flex-wrap justify-center gap-2">
                ${items.map(it => {
                  const isPlaced = !!vState.placed[it.id];
                  const isSel = vState.activeItemId === it.id;
                  return `
                    <button type="button" data-ss-item="${it.id}" ${isPlaced ? 'disabled' : ''}
                      class="rounded-2xl border-2 p-1.5 flex flex-col items-center transition ${
                        isPlaced
                          ? 'bg-stone-100 border-stone-200 opacity-30 cursor-default'
                          : isSel
                            ? 'bg-amber-50 border-[#D97706] ring-2 ring-amber-300 scale-105 cursor-pointer'
                            : 'bg-white border-[#D6B98C] cursor-pointer'
                      }">
                      ${miniShapeSVG(it.shape, { fill: it.fill, rot: it.rot || 0, size: 52 })}
                      ${it.tag ? `<span class="text-[11px] font-black text-[#5C3310]">${it.tag}</span>` : ''}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          <!-- 分類籃 -->
          <div class="grid ${bins.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'} gap-2">
            ${bins.map(b => {
              const inside = items.filter(it => vState.placed[it.id] === b.id);
              return `
                <div data-ss-bin="${b.id}" class="rounded-2xl border-[2.5px] p-2 min-h-[108px] flex flex-col gap-1.5 transition ${
                  !vState.solved && vState.activeItemId
                    ? 'bg-white border-[#C99D63] hover:border-[#D97706] cursor-pointer'
                    : 'bg-[#FFFDF7] border-[#E5CFA8]'
                }">
                  <div class="text-center rounded-xl px-2 py-1 text-xs sm:text-sm font-black" style="background:${b.bg || '#FEF3C7'};color:#4A2002">
                    ${b.label}
                  </div>
                  <div class="flex flex-wrap justify-center gap-1 my-auto">
                    ${inside.length
                      ? inside.map(it => `
                          <button type="button" data-ss-remove="${it.id}" ${vState.solved ? 'disabled' : ''}
                            title="點擊取出"
                            class="rounded-xl border-2 p-0.5 cursor-pointer ${wrongSet.has(it.id) ? 'border-rose-500 bg-rose-50' : 'border-emerald-300 bg-emerald-50/40'}">
                            ${miniShapeSVG(it.shape, { fill: it.fill, rot: it.rot || 0, size: 38 })}
                          </button>
                        `).join('')
                      : `<span class="text-[11px] font-bold text-[#B08A60]">點這裡放入</span>`
                    }
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      if (vState.solved) return;

      container.querySelectorAll('[data-ss-item]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.activeItemId = btn.dataset.ssItem;
          draw();
        });
      });

      container.querySelectorAll('[data-ss-bin]').forEach(binEl => {
        binEl.addEventListener('click', (e) => {
          if (e.target.closest('[data-ss-remove]')) return;
          if (!vState.activeItemId) return;
          MathKit.SoundFX.click();
          vState.placed[vState.activeItemId] = binEl.dataset.ssBin;
          vState.wrongIds = [];
          vState.activeItemId = pickNextUnplaced();
          draw();
        });
      });

      container.querySelectorAll('[data-ss-remove]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          MathKit.SoundFX.click();
          const id = btn.dataset.ssRemove;
          delete vState.placed[id];
          vState.activeItemId = id;
          vState.wrongIds = [];
          draw();
        });
      });

      const resetBtn = container.querySelector('[data-ss-reset]');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.placed = {};
          vState.wrongIds = [];
          vState.activeItemId = items[0] ? items[0].id : null;
          draw();
        });
      }
    };

    draw();
  }

  /* =====================================================================
     14F. 低年級「平面圖形拼裝與自由創作畫板」 (shape_craft)
     ===================================================================== */
  function renderShapeCraft(container, cfg, vState) {
    if (cfg.mode === 'assemble') {
      // 拼裝任務：用 3 個基本圖形（三角形屋頂＋正方形房子＋長方形門）拼出指定目標圖案！
      const slots = cfg.slots || [];
      if (!vState.filled || typeof vState.filled !== 'object') {
        vState.filled = {};
        if (vState.solved) slots.forEach(s => { vState.filled[s.id] = s.need; });
      }
      if (!vState.pickedShape) vState.pickedShape = 'triangle';
      const palette = [
        { shape: 'triangle', label: '三角形', fill: '#FB7185' },
        { shape: 'square',   label: '正方形', fill: '#FDE68A' },
        { shape: 'rect',     label: '長方形', fill: '#93C5FD' },
        { shape: 'circle',   label: '圓形',   fill: '#FACC15' }
      ];
      const fillOf = (sh) => (palette.find(p => p.shape === sh) || {}).fill || '#FDBA74';

      const draw = () => {
        container.innerHTML = `
          <div class="w-full flex flex-col items-center gap-2.5">
            <div class="text-xs font-black text-[#7A3B08]">👆 ① 選一個下方積木 → ② 點虛線拼圖框放上去，拼出可愛小房子！</div>
            <svg viewBox="0 0 260 190" class="w-full max-w-[290px] rounded-2xl border-2 border-[#EED29A] bg-gradient-to-b from-[#E0F2FE] to-[#DCFCE7] select-none">
              <rect x="0" y="172" width="260" height="18" fill="#86EFAC"/>
              ${slots.map(s => {
                const got = vState.filled[s.id];
                const col = got ? fillOf(got) : 'rgba(255,255,255,0.65)';
                const dash = got ? '' : 'stroke-dasharray="6 4"';
                const stroke = got ? '#4E290D' : '#D97706';
                return `
                  <g data-asm-slot="${s.id}" style="cursor:${vState.solved ? 'default' : 'pointer'}">
                    ${s.geom.replace('__FILL__', col).replace('__STROKE__', stroke).replace('__DASH__', dash)}
                    ${!got ? `<text x="${s.tx}" y="${s.ty}" text-anchor="middle" fill="#B45309" font-size="12" font-weight="900">${s.hint}</text>` : ''}
                  </g>
                `;
              }).join('')}
            </svg>
            ${!vState.solved ? `
              <div class="flex flex-wrap justify-center gap-2">
                ${palette.map(p => `
                  <button type="button" data-asm-pick="${p.shape}"
                    class="rounded-2xl border-2 px-2.5 py-1.5 flex items-center gap-1.5 text-xs sm:text-sm font-black cursor-pointer ${
                      vState.pickedShape === p.shape ? 'bg-amber-100 border-[#D97706] ring-2 ring-amber-300' : 'bg-white border-[#DFC59A]'
                    }">
                    ${miniShapeSVG(p.shape, { fill: p.fill, size: 28 })}
                    <span>${p.label}</span>
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>
        `;
        if (vState.solved) return;
        container.querySelectorAll('[data-asm-pick]').forEach(btn => {
          btn.addEventListener('click', () => {
            MathKit.SoundFX.click();
            vState.pickedShape = btn.dataset.asmPick;
            draw();
          });
        });
        container.querySelectorAll('[data-asm-slot]').forEach(g => {
          g.addEventListener('click', () => {
            const sid = g.getAttribute('data-asm-slot');
            MathKit.SoundFX.click();
            if (vState.filled[sid] === vState.pickedShape) delete vState.filled[sid];
            else vState.filled[sid] = vState.pickedShape;
            draw();
          });
        });
      };
      draw();
      return;
    }

    // 自由創作畫板 (mode === 'create'：支援對準放置／格線吸附／拖曳移動／調整大小／8 色更換／旋轉)
    if (!Array.isArray(vState.stamps)) {
      vState.stamps = vState.solved
        ? [
            { id: 'd1', shape: 'triangle', fill: '#FB7185', x: 165, y: 75,  scale: 1.2, rot: 0 },
            { id: 'd2', shape: 'square',   fill: '#FDE047', x: 165, y: 135, scale: 1.2, rot: 0 },
            { id: 'd3', shape: 'rect',     fill: '#D97706', x: 165, y: 150, scale: 0.8, rot: 90 },
            { id: 'd4', shape: 'circle',   fill: '#FDBA74', x: 60,  y: 45,  scale: 0.8, rot: 0 }
          ]
        : [];
    }
    if (!vState.curShape) vState.curShape = 'triangle';
    if (!vState.curColor) vState.curColor = '#FB7185';
    if (typeof vState.curScale !== 'number') vState.curScale = 1.0;
    if (typeof vState.curRot !== 'number') vState.curRot = 0;
    if (vState.gridSnap === undefined) vState.gridSnap = true;
    if (vState.selectedIdx === undefined) vState.selectedIdx = -1;
    if (!vState.nextId) vState.nextId = 1;

    const shapeOpts = [
      { id: 'triangle', label: '三角形' },
      { id: 'square',   label: '正方形' },
      { id: 'rect',     label: '長方形' },
      { id: 'circle',   label: '圓形' }
    ];
    const colorOpts = [
      { hex: '#FB7185', name: '粉紅' },
      { hex: '#FDBA74', name: '橘色' },
      { hex: '#FDE047', name: '黃色' },
      { hex: '#4ADE80', name: '綠色' },
      { hex: '#60A5FA', name: '藍色' },
      { hex: '#C084FC', name: '紫色' },
      { hex: '#D97706', name: '棕色' },
      { hex: '#FFFFFF', name: '白色' }
    ];
    const reqs = cfg.require || ['triangle', 'square', 'rect', 'circle'];
    const W = 320, H = 204, STEP = 15;

    const snapCoord = (v, minV, maxV) => {
      const clamped = Math.max(minV, Math.min(maxV, v));
      return vState.gridSnap ? Math.round(clamped / STEP) * STEP : Math.round(clamped);
    };

    const shapeLocalGeom = (shape, fill, isGhost) => {
      const stroke = isGhost ? '#D97706' : '#4E290D';
      const sw = isGhost ? 2.2 : 2.6;
      const dash = isGhost ? 'stroke-dasharray="5 3" fill-opacity="0.45"' : '';
      if (shape === 'square') return `<rect x="-24" y="-24" width="48" height="48" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${dash}/>`;
      if (shape === 'rect') return `<rect x="-32" y="-16" width="64" height="32" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${dash}/>`;
      if (shape === 'triangle') return `<polygon points="0,-28 30,22 -30,22" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" ${dash}/>`;
      return `<circle cx="0" cy="0" r="22" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${dash}/>`;
    };

    const renderStampGroup = (st, idx) => {
      const sc = st.scale || 1;
      const rot = st.rot || 0;
      const isSel = !vState.solved && idx === vState.selectedIdx;
      return `
        <g data-stamp-idx="${idx}" transform="translate(${st.x},${st.y}) rotate(${rot}) scale(${sc.toFixed(2)})" style="cursor:${vState.solved ? 'default' : 'grab'}">
          ${shapeLocalGeom(st.shape, st.fill, false)}
          ${isSel ? `<rect x="-35" y="-32" width="70" height="62" rx="8" fill="none" stroke="#EA580C" stroke-width="${(2.2 / sc).toFixed(2)}" stroke-dasharray="5 3"/>` : ''}
        </g>
      `;
    };

    // 淡色 30px 對齊格線點
    let gridLinesSvg = '';
    for (let gx = 30; gx < W; gx += 30) {
      gridLinesSvg += `<line x1="${gx}" y1="0" x2="${gx}" y2="${H}" stroke="#94A3B8" stroke-width="0.7" stroke-dasharray="2 4" opacity="0.45"/>`;
    }
    for (let gy = 30; gy < H; gy += 30) {
      gridLinesSvg += `<line x1="0" y1="${gy}" x2="${W}" y2="${gy}" stroke="#94A3B8" stroke-width="0.7" stroke-dasharray="2 4" opacity="0.45"/>`;
    }

    const draw = () => {
      if (vState.selectedIdx >= vState.stamps.length) vState.selectedIdx = vState.stamps.length - 1;
      const selStamp = vState.selectedIdx >= 0 ? vState.stamps[vState.selectedIdx] : null;
      const activeColor = selStamp ? selStamp.fill : vState.curColor;
      const activeScale = selStamp ? (selStamp.scale || 1) : vState.curScale;

      const counts = { triangle: 0, square: 0, rect: 0, circle: 0 };
      vState.stamps.forEach(s => { if (counts[s.shape] !== undefined) counts[s.shape]++; });
      const labelMap = { triangle: '三角形', square: '正方形', rect: '長方形', circle: '圓形' };

      container.innerHTML = `
        <div class="w-full flex flex-col items-center gap-2">
          <!-- 創作任務清單 -->
          <div class="flex flex-wrap justify-center gap-1.5">
            ${reqs.map(r => {
              const ok = counts[r] >= 1;
              return `<span class="px-2.5 py-0.5 rounded-full text-xs font-black border ${
                ok ? 'bg-emerald-100 border-emerald-400 text-emerald-800' : 'bg-amber-50 border-amber-300 text-[#7A3B08]'
              }">${ok ? '✅' : '⬜'} ${labelMap[r]}（${counts[r]}）</span>`;
            }).join('')}
          </div>

          <!-- 互動創作畫布 -->
          <svg data-craft-canvas viewBox="0 0 ${W} ${H}" class="w-full max-w-[360px] rounded-2xl border-[2.5px] border-[#C99D63] bg-gradient-to-b from-[#E0F2FE] via-[#F0FDF4] to-[#BBF7D0] select-none" style="cursor:${vState.solved ? 'default' : 'crosshair'};touch-action:none">
            <rect x="0" y="174" width="${W}" height="30" fill="#86EFAC"/>
            ${vState.gridSnap && !vState.solved ? `<g pointer-events="none">${gridLinesSvg}</g>` : ''}
            ${selStamp && !vState.solved ? `
              <g data-sel-guides pointer-events="none" opacity="0.55">
                <line x1="${selStamp.x}" y1="0" x2="${selStamp.x}" y2="${H}" stroke="#EA580C" stroke-width="1" stroke-dasharray="4 4"/>
                <line x1="0" y1="${selStamp.y}" x2="${W}" y2="${selStamp.y}" stroke="#EA580C" stroke-width="1" stroke-dasharray="4 4"/>
              </g>
            ` : ''}
            <g data-stamps-layer>
              ${vState.stamps.map(renderStampGroup).join('')}
            </g>
            <g data-ghost-preview pointer-events="none" style="display:none"></g>
            ${!vState.stamps.length ? `<text x="${W / 2}" y="102" text-anchor="middle" fill="#8A5A32" font-size="13.5" font-weight="900" pointer-events="none">👆 點空白處放圖形・按住圖形可拖曳對準！</text>` : ''}
          </svg>

          ${!vState.solved ? `
            <div class="w-full max-w-[380px] rounded-2xl bg-[#FFF8E6] border-2 border-[#EED29A] p-2 space-y-2">
              <!-- ① 選圖形 -->
              <div class="grid grid-cols-4 gap-1.5">
                ${shapeOpts.map(s => `
                  <button type="button" data-cr-shape="${s.id}"
                    class="rounded-xl border-2 py-1 px-1 flex flex-col items-center gap-0.5 text-[11px] sm:text-xs font-black cursor-pointer transition ${
                      vState.curShape === s.id ? 'bg-amber-100 border-[#D97706] shadow-sm' : 'bg-white border-[#DFC59A]'
                    }">
                    ${miniShapeSVG(s.id, { fill: vState.curColor, size: 22 })}
                    <span>${s.label}</span>
                  </button>
                `).join('')}
              </div>

              <!-- ② 更改顏色（8 色蠟筆盤：點色票直接改選中圖形或新圖形顏色） -->
              <div class="flex items-center justify-center gap-1.5 flex-wrap">
                <span class="text-xs font-black text-[#7A3B08]">🎨 顏色：</span>
                ${colorOpts.map(c => {
                  const isCur = activeColor.toLowerCase() === c.hex.toLowerCase();
                  return `
                    <button type="button" data-cr-color="${c.hex}" title="${c.name}" aria-label="${c.name}"
                      class="w-7 h-7 rounded-full border-2 cursor-pointer transition ${
                        isCur ? 'border-[#4A2002] scale-110 ring-2 ring-amber-400' : 'border-[#B08A60]'
                      }"
                      style="background:${c.hex}"></button>
                  `;
                }).join('')}
              </div>

              <!-- ③ 調整大小・旋轉・格線對齊・刪除 -->
              <div class="flex items-center justify-center gap-1.5 flex-wrap">
                <button type="button" data-cr-size="-0.2" class="btn-cream px-2.5 py-1 rounded-xl text-xs font-black cursor-pointer">➖ 縮小</button>
                <span class="px-2 py-0.5 rounded-lg bg-white border border-[#E5CFA8] text-xs font-black text-[#4A2002] tabular-nums min-w-[46px] text-center">${Math.round(activeScale * 100)}%</span>
                <button type="button" data-cr-size="0.2" class="btn-cream px-2.5 py-1 rounded-xl text-xs font-black cursor-pointer">➕ 放大</button>
                <button type="button" data-cr-rot class="btn-cream px-2.5 py-1 rounded-xl text-xs font-black cursor-pointer">🔄 轉角</button>
                <button type="button" data-cr-grid class="${vState.gridSnap ? 'bg-emerald-100 border-2 border-emerald-400 text-emerald-900' : 'btn-cream'} px-2.5 py-1 rounded-xl text-xs font-black cursor-pointer">🧲 對齊${vState.gridSnap ? '開' : '關'}</button>
                <button type="button" data-cr-del class="btn-cream px-2.5 py-1 rounded-xl text-xs font-black cursor-pointer">${selStamp ? '🗑️ 刪這個' : '↩️ 退回'}</button>
                <button type="button" data-cr-clear class="btn-cream px-2.5 py-1 rounded-xl text-xs font-black cursor-pointer">🧹 清空</button>
              </div>
              <div class="text-[11px] font-extrabold text-[#8A5A32] text-center">
                ${selStamp
                  ? `✨ 已選取「${labelMap[selStamp.shape]}」：可直接拖曳對準位置、改顏色、調整大小或轉角度！`
                  : '💡 點空白處放新圖形；點已放好的圖形可拖曳對準、換色或改大小！'}
              </div>
            </div>
          ` : ''}
        </div>
      `;

      if (vState.solved) return;

      // 選圖形（切換準備新放的圖形；同時取消目前選取避免誤會）
      container.querySelectorAll('[data-cr-shape]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.curShape = btn.dataset.crShape;
          vState.selectedIdx = -1;
          draw();
        });
      });

      // 更改顏色（若有選中畫布圖形，立刻改它的顏色！）
      container.querySelectorAll('[data-cr-color]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          const col = btn.dataset.crColor;
          vState.curColor = col;
          if (vState.selectedIdx >= 0 && vState.stamps[vState.selectedIdx]) {
            vState.stamps[vState.selectedIdx].fill = col;
          }
          draw();
        });
      });

      // 調整大小（0.6x ～ 1.8x）
      container.querySelectorAll('[data-cr-size]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          const delta = Number(btn.dataset.crSize);
          const clampScale = (s) => Math.round(Math.max(0.6, Math.min(1.8, s)) * 10) / 10;
          if (vState.selectedIdx >= 0 && vState.stamps[vState.selectedIdx]) {
            const nextS = clampScale((vState.stamps[vState.selectedIdx].scale || 1) + delta);
            vState.stamps[vState.selectedIdx].scale = nextS;
            vState.curScale = nextS;
          } else {
            vState.curScale = clampScale((vState.curScale || 1) + delta);
          }
          draw();
        });
      });

      // 旋轉 45°
      container.querySelector('[data-cr-rot]').addEventListener('click', () => {
        MathKit.SoundFX.click();
        if (vState.selectedIdx >= 0 && vState.stamps[vState.selectedIdx]) {
          const st = vState.stamps[vState.selectedIdx];
          st.rot = ((st.rot || 0) + 45) % 360;
        } else {
          vState.curRot = ((vState.curRot || 0) + 45) % 360;
        }
        draw();
      });

      // 格線對齊開關
      container.querySelector('[data-cr-grid]').addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.gridSnap = !vState.gridSnap;
        draw();
      });

      // 刪這個 / 退回
      container.querySelector('[data-cr-del]').addEventListener('click', () => {
        MathKit.SoundFX.click();
        if (vState.selectedIdx >= 0 && vState.stamps[vState.selectedIdx]) {
          vState.stamps.splice(vState.selectedIdx, 1);
          vState.selectedIdx = -1;
        } else {
          vState.stamps.pop();
        }
        draw();
      });

      // 清空
      container.querySelector('[data-cr-clear]').addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.stamps = [];
        vState.selectedIdx = -1;
        draw();
      });

      // 畫布互動：放新圖形 + 選取拖曳對準 + 滑鼠幽靈瞄準預覽
      const cv = container.querySelector('[data-craft-canvas]');
      const ghost = cv.querySelector('[data-ghost-preview]');
      const toSvgXY = (e) => {
        const rect = cv.getBoundingClientRect();
        return {
          x: ((e.clientX - rect.left) / rect.width) * W,
          y: ((e.clientY - rect.top) / rect.height) * H
        };
      };

      let dragIdx = -1;
      let dragOffX = 0, dragOffY = 0;
      let dragMoved = false;

      cv.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        const pt = toSvgXY(e);
        const hitG = e.target.closest('[data-stamp-idx]');
        if (hitG) {
          const idx = Number(hitG.getAttribute('data-stamp-idx'));
          const st = vState.stamps[idx];
          if (!st) return;
          vState.selectedIdx = idx;
          vState.curColor = st.fill;
          vState.curScale = st.scale || 1;
          dragIdx = idx;
          dragOffX = st.x - pt.x;
          dragOffY = st.y - pt.y;
          dragMoved = false;
          try { cv.setPointerCapture(e.pointerId); } catch (_) {}
          MathKit.SoundFX.click();
          if (ghost) ghost.style.display = 'none';
          return;
        }

        // 點在空白處：直接在對準的位置放上新圖形並自動選取！
        const nx = snapCoord(pt.x, 18, W - 18);
        const ny = snapCoord(pt.y, 18, H - 18);
        MathKit.SoundFX.pop(3);
        vState.stamps.push({
          id: 's' + (vState.nextId++),
          shape: vState.curShape,
          fill: vState.curColor,
          x: nx,
          y: ny,
          scale: vState.curScale || 1,
          rot: vState.curRot || 0
        });
        if (vState.stamps.length > 24) vState.stamps.shift();
        vState.selectedIdx = vState.stamps.length - 1;
        draw();
      });

      cv.addEventListener('pointermove', (e) => {
        const pt = toSvgXY(e);
        if (dragIdx >= 0 && vState.stamps[dragIdx]) {
          dragMoved = true;
          const st = vState.stamps[dragIdx];
          st.x = snapCoord(pt.x + dragOffX, 18, W - 18);
          st.y = snapCoord(pt.y + dragOffY, 18, H - 18);
          const g = cv.querySelector(`[data-stamp-idx="${dragIdx}"]`);
          if (g) g.setAttribute('transform', `translate(${st.x},${st.y}) rotate(${st.rot || 0}) scale(${(st.scale || 1).toFixed(2)})`);
          const guides = cv.querySelector('[data-sel-guides]');
          if (guides) {
            const lines = guides.querySelectorAll('line');
            if (lines[0]) { lines[0].setAttribute('x1', st.x); lines[0].setAttribute('x2', st.x); }
            if (lines[1]) { lines[1].setAttribute('y1', st.y); lines[1].setAttribute('y2', st.y); }
          }
          return;
        }
        // 滑鼠懸停空白處時顯示半透明對齊預覽圖形
        if (e.pointerType === 'mouse' && ghost) {
          if (e.target.closest('[data-stamp-idx]')) {
            ghost.style.display = 'none';
          } else {
            const gx = snapCoord(pt.x, 18, W - 18);
            const gy = snapCoord(pt.y, 18, H - 18);
            ghost.style.display = '';
            ghost.setAttribute('transform', `translate(${gx},${gy}) rotate(${vState.curRot || 0}) scale(${(vState.curScale || 1).toFixed(2)})`);
            ghost.innerHTML = shapeLocalGeom(vState.curShape, vState.curColor, true);
          }
        }
      });

      const finishDrag = () => {
        if (dragIdx >= 0) {
          dragIdx = -1;
          draw();
        }
      };
      cv.addEventListener('pointerup', finishDrag);
      cv.addEventListener('pointercancel', finishDrag);
      cv.addEventListener('pointerleave', () => {
        if (ghost) ghost.style.display = 'none';
      });
    };
    draw();
  }

  /* =====================================================================
     14G. 中年級「平面圖形詳細介紹」互動幾何百科 (geo_mid_lab)
     ===================================================================== */
  function renderGeoMidLab(container, cfg, vState) {
    const topic = cfg.topic || 'angles';

    if (topic === 'angles') {
      if (!vState.angTab) vState.angTab = 'right';
      const specs = {
        acute:  { title: '銳角（小於 90°）', desc: '比直角小、尖尖的角（例如 45°、60°）', deg: 50, col: '#059669' },
        right:  { title: '直角（剛好 90°）', desc: '像課本角落和三角板的方角，記作 ∟', deg: 90, col: '#DC2626' },
        obtuse: { title: '鈍角（大於 90° 且小於 180°）', desc: '比直角大、張得開開的角（例如 130°）', deg: 130, col: '#7C3AED' }
      };
      const draw = () => {
        const s = specs[vState.angTab] || specs.right;
        const rad = s.deg * Math.PI / 180;
        const ox = 110, oy = 116, L = 76;
        const x2 = ox + Math.cos(-rad) * L;
        const y2 = oy + Math.sin(-rad) * L;
        container.innerHTML = `
          <div class="w-full space-y-2">
            <div class="flex justify-center gap-2">
              ${Object.entries(specs).map(([k, v]) => `
                <button type="button" data-ang="${k}" class="${vState.angTab === k ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">${v.title.split('（')[0]}</button>
              `).join('')}
            </div>
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <svg viewBox="0 0 220 136" class="w-52 h-32 shrink-0">
                <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - 72}" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="4 4"/>
                <line x1="${ox}" y1="${oy}" x2="${ox + L}" y2="${oy}" stroke="#4E290D" stroke-width="4" stroke-linecap="round"/>
                <line x1="${ox}" y1="${oy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${s.col}" stroke-width="4" stroke-linecap="round"/>
                ${s.deg === 90
                  ? `<path d="M${ox},${oy - 18} L${ox + 18},${oy - 18} L${ox + 18},${oy}" fill="none" stroke="#DC2626" stroke-width="3"/>`
                  : `<path d="M${ox + 26},${oy} A26,26 0 0,0 ${(ox + Math.cos(-rad) * 26).toFixed(1)},${(oy + Math.sin(-rad) * 26).toFixed(1)}" fill="none" stroke="${s.col}" stroke-width="3"/>`}
                <circle cx="${ox}" cy="${oy}" r="4.5" fill="#4E290D"/>
                <text x="${ox + 38}" y="${oy - 32}" fill="${s.col}" font-size="14" font-weight="900">${s.deg}°</text>
              </svg>
              <div class="text-left space-y-1">
                <div class="text-base font-black" style="color:${s.col}">${s.title}</div>
                <div class="text-xs sm:text-sm font-bold text-[#5C3310] leading-snug">${s.desc}</div>
              </div>
            </div>
          </div>
        `;
        container.querySelectorAll('[data-ang]').forEach(b => b.addEventListener('click', () => { MathKit.SoundFX.click(); vState.angTab = b.dataset.ang; draw(); }));
      };
      draw();
      return;
    }

    if (topic === 'lines') {
      container.innerHTML = `
        <div class="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 text-center space-y-1">
            <svg viewBox="0 0 180 110" class="w-40 h-24 mx-auto">
              <line x1="20" y1="68" x2="160" y2="68" stroke="#2563EB" stroke-width="4" stroke-linecap="round"/>
              <line x1="90" y1="14" x2="90" y2="100" stroke="#DC2626" stroke-width="4" stroke-linecap="round"/>
              <path d="M90,52 L106,52 L106,68" fill="none" stroke="#DC2626" stroke-width="2.6"/>
              <text x="122" y="48" fill="#DC2626" font-size="12" font-weight="900">90° 直角</text>
            </svg>
            <div class="text-base font-black text-[#4A2002]">互相垂直（⊥）</div>
            <div class="text-xs font-bold text-[#6E4014]">兩條直線相交成 90° 直角</div>
          </div>
          <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 text-center space-y-1">
            <svg viewBox="0 0 180 110" class="w-40 h-24 mx-auto">
              <line x1="20" y1="30" x2="160" y2="30" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
              <line x1="20" y1="78" x2="160" y2="78" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
              <line x1="56" y1="30" x2="56" y2="78" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="4 3"/>
              <line x1="124" y1="30" x2="124" y2="78" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="4 3"/>
              <path d="M56,38 L64,38 L64,30 M124,70 L132,70 L132,78" fill="none" stroke="#D97706" stroke-width="2"/>
              <text x="90" y="58" text-anchor="middle" fill="#B45309" font-size="12" font-weight="900">同垂直線・等距</text>
            </svg>
            <div class="text-base font-black text-[#4A2002]">互相平行（∥）</div>
            <div class="text-xs font-bold text-[#6E4014]">同時垂直於同一條直線，間距處處相等、永不相交</div>
          </div>
        </div>
      `;
      return;
    }

    if (topic === 'tri_sum') {
      // 精確幾何座標：確保三個剪下的扇形旋轉滑動後嚴絲合縫拼出 180° 半圓
      const A = { x: 130, y: 24 }, B = { x: 38, y: 128 }, C = { x: 242, y: 128 }, O = { x: 140, y: 128 };
      const R = 42;
      const angBA = Math.atan2(A.y - B.y, A.x - B.x);
      const angBC = 0;
      const angCB = Math.PI;
      const angCA = Math.atan2(A.y - C.y, A.x - C.x);
      const angAC = Math.atan2(C.y - A.y, C.x - A.x);
      const angAB = Math.atan2(B.y - A.y, B.x - A.x);

      const sectorPath = (a1, a2, r) => {
        const x1 = Math.cos(a1) * r, y1 = Math.sin(a1) * r;
        const x2 = Math.cos(a2) * r, y2 = Math.sin(a2) * r;
        return `M0,0 L${x1.toFixed(2)},${y1.toFixed(2)} A${r},${r} 0 0,1 ${x2.toFixed(2)},${y2.toFixed(2)} Z`;
      };
      const midPt = (a1, a2, r) => {
        let d = a2 - a1;
        while (d < 0) d += Math.PI * 2;
        const am = a1 + d / 2;
        return { x: Math.cos(am) * r, y: Math.sin(am) * r };
      };
      const m1 = midPt(angAC, angAB, 24);
      const m2 = midPt(angBA, angBC, 25);
      const m3 = midPt(angCB, angCA, 25);

      if (typeof vState.triProg !== 'number') vState.triProg = 0;
      let rafId = null;
      let playing = false;

      container.innerHTML = `
        <div class="w-full space-y-2 text-center">
          <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 space-y-2">
            <svg data-trisum-svg viewBox="0 0 280 156" class="w-full max-w-[300px] h-auto mx-auto select-none">
              <!-- 底邊延伸平角參考線 -->
              <line data-ts-flatline x1="20" y1="128" x2="260" y2="128" stroke="#4E290D" stroke-width="3.5" stroke-linecap="round" opacity="0"/>
              <!-- 原三角形外框與底色 -->
              <polygon data-ts-body points="${A.x},${A.y} ${C.x},${C.y} ${B.x},${B.y}" fill="#FEF3C7" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/>
              <!-- 虛線殘影輪廓 -->
              <polygon data-ts-ghost points="${A.x},${A.y} ${C.x},${C.y} ${B.x},${B.y}" fill="none" stroke="#D6B98C" stroke-width="1.8" stroke-dasharray="5 4" opacity="0"/>

              <!-- ∠2（藍） -->
              <g data-ts-w2 transform="translate(${B.x},${B.y})">
                <path d="${sectorPath(angBA, angBC, R)}" fill="#38BDF8" fill-opacity="0.88" stroke="#0369A1" stroke-width="2" stroke-linejoin="round"/>
                <text x="${m2.x.toFixed(1)}" y="${(m2.y + 4).toFixed(1)}" text-anchor="middle" fill="#0C4A6E" font-size="11.5" font-weight="900">∠2</text>
              </g>
              <!-- ∠3（綠） -->
              <g data-ts-w3 transform="translate(${C.x},${C.y})">
                <path d="${sectorPath(angCB, angCA, R)}" fill="#4ADE80" fill-opacity="0.88" stroke="#15803D" stroke-width="2" stroke-linejoin="round"/>
                <text x="${m3.x.toFixed(1)}" y="${(m3.y + 4).toFixed(1)}" text-anchor="middle" fill="#14532D" font-size="11.5" font-weight="900">∠3</text>
              </g>
              <!-- ∠1（粉紅，旋轉 180° 後完美卡進中間！） -->
              <g data-ts-w1 transform="translate(${A.x},${A.y}) rotate(0)">
                <path d="${sectorPath(angAC, angAB, R)}" fill="#FB7185" fill-opacity="0.9" stroke="#BE123C" stroke-width="2" stroke-linejoin="round"/>
                <text data-ts-t1 x="${m1.x.toFixed(1)}" y="${(m1.y + 4).toFixed(1)}" text-anchor="middle" fill="#881337" font-size="11.5" font-weight="900">∠1</text>
              </g>

              <!-- 拼合完成後的 180° 外弧標示與說明 -->
              <g data-ts-done opacity="0">
                <path d="M${O.x - 50},${O.y} A50,50 0 0,1 ${O.x + 50},${O.y}" fill="none" stroke="#D97706" stroke-width="3" stroke-dasharray="6 4"/>
                <circle cx="${O.x}" cy="${O.y}" r="4" fill="#4E290D"/>
                <text x="140" y="34" text-anchor="middle" fill="#B45309" font-size="14" font-weight="900">∠3 ＋ ∠1 ＋ ∠2 ＝ 180°</text>
                <text x="140" y="53" text-anchor="middle" fill="#059669" font-size="12" font-weight="900">剛好拼成一條平角直線！</text>
              </g>
            </svg>
            <div data-ts-caption class="text-xs sm:text-sm font-bold text-[#6E4014] min-h-[2.4em] flex items-center justify-center">
              把三個內角慢慢剪下來拼在一起，觀察它們會排成幾度！
            </div>
            <!-- 可拖拉慢看進度條 -->
            <div class="flex items-center gap-2 max-w-[260px] mx-auto pt-0.5">
              <span class="text-[11px] font-black text-[#8A5A32]">原圖</span>
              <input data-ts-slider type="range" min="0" max="100" value="${Math.round(vState.triProg * 100)}" class="flex-1 accent-[#D97706] cursor-pointer" aria-label="內角和拼合動畫進度" />
              <span class="text-[11px] font-black text-[#B45309]">180°</span>
            </div>
          </div>
          <div class="flex items-center justify-center gap-2 flex-wrap">
            <button type="button" data-tri-merge class="btn-amber-3d px-4 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              ✂️ 慢速剪下三個內角拼成一直線！
            </button>
            <button type="button" data-tri-reset class="btn-cream px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              ↩️ 還原
            </button>
          </div>
        </div>
      `;

      const elBody = container.querySelector('[data-ts-body]');
      const elGhost = container.querySelector('[data-ts-ghost]');
      const elFlat = container.querySelector('[data-ts-flatline]');
      const elW1 = container.querySelector('[data-ts-w1]');
      const elT1 = container.querySelector('[data-ts-t1]');
      const elW2 = container.querySelector('[data-ts-w2]');
      const elW3 = container.querySelector('[data-ts-w3]');
      const elDone = container.querySelector('[data-ts-done]');
      const elCap = container.querySelector('[data-ts-caption]');
      const elSlider = container.querySelector('[data-ts-slider]');
      const btnPlay = container.querySelector('[data-tri-merge]');
      const btnReset = container.querySelector('[data-tri-reset]');

      const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      const seg = (p, a, b) => ease(Math.max(0, Math.min(1, (p - a) / (b - a))));

      const applyFrame = (p) => {
        vState.triProg = p;
        if (elSlider) elSlider.value = String(Math.round(p * 100));

        // 階段 1 (0.00 ~ 0.20)：剪開、原三角形淡出
        const s1 = seg(p, 0.0, 0.20);
        // 階段 2 (0.20 ~ 0.52)：∠2、∠3 沿底邊水平滑向中央點 O
        const s2 = seg(p, 0.20, 0.52);
        // 階段 3 (0.52 ~ 0.90)：∠1 慢慢旋轉 180° 並降落到 O 正中間
        const s3 = seg(p, 0.52, 0.90);
        // 階段 4 (0.90 ~ 1.00)：顯示 180° 標註
        const s4 = seg(p, 0.90, 1.00);

        elBody.setAttribute('opacity', (1 - s1).toFixed(3));
        elGhost.setAttribute('opacity', (s1 * (1 - s4 * 0.65)).toFixed(3));
        elFlat.setAttribute('opacity', Math.min(1, s1 * 0.6 + s2 * 0.4).toFixed(3));

        // ∠2 從 B(38,128) → 先微微往左外拔 4px → 再滑到 O(140,128)
        const x2 = B.x - 4 * s1 * (1 - s2) + (O.x - B.x) * s2;
        const y2 = B.y;
        elW2.setAttribute('transform', `translate(${x2.toFixed(2)},${y2.toFixed(2)})`);

        // ∠3 從 C(242,128) → 先微微往右外拔 4px → 再滑到 O(140,128)
        const x3 = C.x + 4 * s1 * (1 - s2) + (O.x - C.x) * s2;
        const y3 = C.y;
        elW3.setAttribute('transform', `translate(${x3.toFixed(2)},${y3.toFixed(2)})`);

        // ∠1 從 A(130,24) → 先輕輕上提 6px → 再慢慢旋轉 180° 並緩緩下降到 O(140,128)
        const lift1 = -6 * s1 * (1 - s3);
        const x1 = A.x + (O.x - A.x) * s3;
        const y1 = A.y + lift1 + (O.y - A.y) * s3;
        const rot1 = 180 * s3;
        elW1.setAttribute('transform', `translate(${x1.toFixed(2)},${y1.toFixed(2)}) rotate(${rot1.toFixed(2)})`);
        // 讓「∠1」文字跟著反向旋轉保持正向易讀！
        elT1.setAttribute('transform', `rotate(${(-rot1).toFixed(2)} ${m1.x.toFixed(1)} ${(m1.y + 1).toFixed(1)})`);

        elDone.setAttribute('opacity', s4.toFixed(3));

        if (p <= 0.01) {
          elCap.textContent = '把三個內角慢慢剪下來拼在一起，觀察它們會排成幾度！';
          elCap.className = 'text-xs sm:text-sm font-bold text-[#6E4014] min-h-[2.4em] flex items-center justify-center';
        } else if (p < 0.22) {
          elCap.textContent = '✂️ 第 1 步：沿虛線把 ∠1、∠2、∠3 從三個角剪下來…';
          elCap.className = 'text-xs sm:text-sm font-black text-amber-800 min-h-[2.4em] flex items-center justify-center';
        } else if (p < 0.54) {
          elCap.textContent = '➡️ 第 2 步：把藍色的 ∠2 和綠色的 ∠3 沿底邊慢慢滑到中間…';
          elCap.className = 'text-xs sm:text-sm font-black text-sky-800 min-h-[2.4em] flex items-center justify-center';
        } else if (p < 0.92) {
          elCap.textContent = '🔄 第 3 步：把粉紅色的 ∠1 慢慢轉 180°，輕輕放進中間空位…';
          elCap.className = 'text-xs sm:text-sm font-black text-rose-700 min-h-[2.4em] flex items-center justify-center';
        } else {
          elCap.textContent = '✨ 三個角剛好拼成 180° 平角直線！所以最多只會有 1 個直角或 1 個鈍角！';
          elCap.className = 'text-xs sm:text-sm font-black text-emerald-700 min-h-[2.4em] flex items-center justify-center';
        }
      };

      const stopAnim = () => {
        playing = false;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      };

      const updatePlayLabel = () => {
        if (playing) btnPlay.textContent = '⏸️ 暫停觀察';
        else if (vState.triProg >= 0.99) btnPlay.textContent = '🔄 再慢速播放一次';
        else if (vState.triProg > 0.01) btnPlay.textContent = '▶️ 繼續慢速拼合';
        else btnPlay.textContent = '✂️ 慢速剪下三個內角拼成一直線！';
      };

      const startAnim = () => {
        if (vState.triProg >= 0.99) vState.triProg = 0;
        playing = true;
        updatePlayLabel();
        const TOTAL_MS = 5600; // 慢速柔和 5.6 秒，讓小朋友清楚看懂每一步！
        const startProg = vState.triProg;
        const startTs = performance.now();
        const tick = (now) => {
          if (!playing || !container.isConnected) { stopAnim(); return; }
          const nextP = Math.min(1, startProg + (now - startTs) / TOTAL_MS);
          applyFrame(nextP);
          if (nextP < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            stopAnim();
            updatePlayLabel();
            MathKit.SoundFX.pop(4);
          }
        };
        rafId = requestAnimationFrame(tick);
      };

      btnPlay.addEventListener('click', () => {
        MathKit.SoundFX.click();
        if (playing) { stopAnim(); updatePlayLabel(); }
        else startAnim();
      });

      btnReset.addEventListener('click', () => {
        MathKit.SoundFX.click();
        stopAnim();
        applyFrame(0);
        updatePlayLabel();
      });

      elSlider.addEventListener('input', () => {
        stopAnim();
        applyFrame(Number(elSlider.value) / 100);
        updatePlayLabel();
      });

      applyFrame(vState.triProg);
      updatePlayLabel();
      return;
    }

    if (topic === 'triangles') {
      if (!vState.triTab) vState.triTab = 'equi';
      const tris = {
        equi:     { name: '正三角形',     pts: '90,14 146,110 34,110', fill: '#BBF7D0', note: '依邊長：3 邊等長、3 角相等；180° ÷ 3 ＝ 每個內角 60°！', extra: '<text x="90" y="42" text-anchor="middle" fill="#166534" font-size="11" font-weight="900">60°</text><text x="56" y="102" fill="#166534" font-size="11" font-weight="900">60°</text><text x="116" y="102" fill="#166534" font-size="11" font-weight="900">60°</text>' },
        iso:      { name: '等腰三角形',   pts: '90,12 138,112 42,112', fill: '#FDE68A', note: '依邊長：有 2 條相等的腰、1 個頂角與 2 個相等的底角（兩腰對出去的角相等）！', extra: '<line x1="60" y1="62" x2="72" y2="66" stroke="#DC2626" stroke-width="3"/><line x1="120" y1="62" x2="108" y2="66" stroke="#DC2626" stroke-width="3"/><text x="90" y="38" text-anchor="middle" fill="#B45309" font-size="11" font-weight="900">頂角</text><text x="60" y="104" fill="#DC2626" font-size="11" font-weight="900">底角</text><text x="104" y="104" fill="#DC2626" font-size="11" font-weight="900">底角</text>' },
        acute:    { name: '銳角三角形',   pts: '82,16 148,108 32,108', fill: '#A7F3D0', note: '依角度：3 個內角全部都小於 90°（3 個都是銳角）！', extra: '<text x="86" y="76" text-anchor="middle" fill="#065F46" font-size="12" font-weight="900">3 個角都＜90°</text>' },
        right:    { name: '直角三角形',   pts: '42,18 42,110 148,110', fill: '#BAE6FD', note: '依角度：有 1 個 90° 直角，另外 2 個角都是銳角（兩銳角和＝90°）！', extra: '<path d="M42,94 L58,94 L58,110" fill="none" stroke="#DC2626" stroke-width="2.8"/><text x="72" y="102" fill="#DC2626" font-size="11" font-weight="900">90°</text>' },
        obtuse:   { name: '鈍角三角形',   pts: '30,36 74,108 158,108', fill: '#DDD6FE', note: '依角度：有 1 個大於 90° 的鈍角，另外 2 個角都是銳角！', extra: '<text x="76" y="96" fill="#6D28D9" font-size="12" font-weight="900">＞90° 鈍角</text>' },
        isoRight: { name: '等腰直角三角形', pts: '46,20 46,110 136,110', fill: '#FBCFE8', note: '同時滿足等腰＋直角：兩股等長，頂角 90°，兩個底角都是 (180°−90°)÷2 ＝ 45°！', extra: '<path d="M46,94 L62,94 L62,110" fill="none" stroke="#DC2626" stroke-width="2.8"/><line x1="40" y1="65" x2="52" y2="65" stroke="#BE185D" stroke-width="3"/><line x1="91" y1="104" x2="91" y2="116" stroke="#BE185D" stroke-width="3"/><text x="54" y="46" fill="#9D174D" font-size="11" font-weight="900">45°</text><text x="106" y="103" fill="#9D174D" font-size="11" font-weight="900">45°</text>' }
      };
      const draw = () => {
        const t = tris[vState.triTab] || tris.equi;
        container.innerHTML = `
          <div class="w-full space-y-2">
            <div class="flex justify-center gap-1.5 flex-wrap">
              ${Object.entries(tris).map(([k, v]) => `
                <button type="button" data-tri="${k}" class="${vState.triTab === k ? 'btn-amber-3d' : 'btn-cream'} px-2.5 py-1 rounded-full text-xs font-black cursor-pointer">${v.name}</button>
              `).join('')}
            </div>
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <svg viewBox="0 0 180 124" class="w-44 h-28 shrink-0">
                <polygon points="${t.pts}" fill="${t.fill}" stroke="#4E290D" stroke-width="3.2" stroke-linejoin="round"/>
                ${t.extra}
              </svg>
              <div class="text-left space-y-1">
                <div class="text-base font-black text-[#4A2002]">${t.name}</div>
                <div class="text-xs sm:text-sm font-bold text-[#6E4014] leading-snug">${t.note}</div>
              </div>
            </div>
          </div>
        `;
        container.querySelectorAll('[data-tri]').forEach(b => b.addEventListener('click', () => { MathKit.SoundFX.click(); vState.triTab = b.dataset.tri; draw(); }));
      };
      draw();
      return;
    }

    if (topic === 'tri_calc') {
      if (cfg.mode === 'right') {
        container.innerHTML = `
          <div class="w-full rounded-2xl bg-white border-2 border-[#EED29A] p-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <svg viewBox="0 0 210 132" class="w-52 h-32 shrink-0">
              <polygon points="34,20 34,112 178,112" fill="#BAE6FD" stroke="#4E290D" stroke-width="3.2" stroke-linejoin="round"/>
              <path d="M34,94 L52,94 L52,112" fill="none" stroke="#DC2626" stroke-width="2.8"/>
              <text x="58" y="106" fill="#DC2626" font-size="13" font-weight="900">90°</text>
              <text x="134" y="105" fill="#1D4ED8" font-size="13" font-weight="900">35°</text>
              <text x="42" y="54" fill="#B45309" font-size="15" font-weight="900">？°</text>
            </svg>
            <div class="text-left space-y-1 text-xs sm:text-sm font-bold text-[#5C3310]">
              <div class="text-base font-black text-[#4A2002]">📐 三角形內角和 ＝ 180°</div>
              <div>已知兩個角：直角 <span class="text-red-600 font-black">90°</span> 與 <span class="text-blue-700 font-black">35°</span></div>
              <div class="text-amber-800 font-black">算式：180° − 90° − 35° ＝ ？°</div>
            </div>
          </div>
        `;
      } else {
        container.innerHTML = `
          <div class="w-full rounded-2xl bg-white border-2 border-[#EED29A] p-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <svg viewBox="0 0 210 138" class="w-52 h-34 shrink-0">
              <polygon points="105,16 158,120 52,120" fill="#FDE68A" stroke="#4E290D" stroke-width="3.2" stroke-linejoin="round"/>
              <!-- 兩條等腰記號 -->
              <line x1="72" y1="66" x2="84" y2="71" stroke="#DC2626" stroke-width="3.2"/>
              <line x1="138" y1="66" x2="126" y2="71" stroke="#DC2626" stroke-width="3.2"/>
              <text x="105" y="48" text-anchor="middle" fill="#B45309" font-size="13" font-weight="900">頂角 40°</text>
              <text x="64" y="112" fill="#DC2626" font-size="14" font-weight="900">？°</text>
              <text x="128" y="112" fill="#DC2626" font-size="14" font-weight="900">？°</text>
            </svg>
            <div class="text-left space-y-1 text-xs sm:text-sm font-bold text-[#5C3310]">
              <div class="text-base font-black text-[#4A2002]">🔺 等腰三角形：兩腰等長 ➔ 兩底角相等！</div>
              <div>頂角是 <span class="text-amber-700 font-black">40°</span>，剩下兩個底角一樣大</div>
              <div class="text-rose-700 font-black">算式：(180° − 40°) ÷ 2 ＝ ？°</div>
            </div>
          </div>
        `;
      }
      return;
    }

    if (topic === 'quad_5') {
      if (!vState.qTab) vState.qTab = 'square';
      const quads = {
        square:        { name: '正方形',     shape: 'square',        fill: '#FDE68A', sides: '4 條邊一樣長',       angles: '4 個都是 90° 直角',     para: '2 雙對邊互相平行' },
        rect:          { name: '長方形',     shape: 'rect',          fill: '#BAE6FD', sides: '兩雙對邊一樣長',     angles: '4 個都是 90° 直角',     para: '2 雙對邊互相平行' },
        rhombus:       { name: '菱形',       shape: 'rhombus',       fill: '#DDD6FE', sides: '4 條邊一樣長',       angles: '對角相等（不一定是直角）', para: '2 雙對邊互相平行' },
        parallelogram: { name: '平行四邊形', shape: 'parallelogram', fill: '#A7F3D0', sides: '兩雙對邊一樣長',     angles: '對角相等',             para: '2 雙對邊互相平行' },
        trapezoid:     { name: '梯形',       shape: 'trapezoid',     fill: '#FED7AA', sides: '上底、下底與兩腰',   angles: '不一定相等',           para: '只有 1 雙對邊平行' }
      };
      const draw = () => {
        const q = quads[vState.qTab] || quads.square;
        container.innerHTML = `
          <div class="w-full space-y-2">
            <div class="flex justify-center gap-1.5 flex-wrap">
              ${Object.entries(quads).map(([k, v]) => `
                <button type="button" data-q5="${k}" class="${vState.qTab === k ? 'btn-amber-3d' : 'btn-cream'} px-2.5 py-1 rounded-full text-xs font-black cursor-pointer">${v.name}</button>
              `).join('')}
            </div>
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              ${miniShapeSVG(q.shape, { fill: q.fill, size: 86 })}
              <div class="text-left space-y-1 text-xs sm:text-sm font-bold text-[#5C3310]">
                <div class="text-base font-black text-[#4A2002]">${q.name}</div>
                <div>📏 <b>邊長：</b>${q.sides}</div>
                <div>📐 <b>角度：</b>${q.angles}</div>
                <div>🛤️ <b>平行：</b>${q.para}</div>
              </div>
            </div>
          </div>
        `;
        container.querySelectorAll('[data-q5]').forEach(b => b.addEventListener('click', () => { MathKit.SoundFX.click(); vState.qTab = b.dataset.q5; draw(); }));
      };
      draw();
      return;
    }

    if (topic === 'quad_diag') {
      if (!vState.dTab) vState.dTab = 'square';
      if (vState.dSplit === undefined) vState.dSplit = true;
      const dSpecs = {
        square: {
          name: '正方形',
          prop: '兩條對角線等長、互相垂直平分',
          res: '沿一條對角線剪開 ➔ 2 個全等的「等腰直角三角形」！',
          svg: (sp) => sp
            ? `<g transform="translate(-5,-4)"><polygon points="50,20 140,20 50,110" fill="#FDE68A" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/><path d="M50,34 L64,34 L64,20" fill="none" stroke="#DC2626" stroke-width="2.4"/></g>
               <g transform="translate(5,4)"><polygon points="140,20 140,110 50,110" fill="#FDBA74" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/><path d="M140,96 L126,96 L126,110" fill="none" stroke="#DC2626" stroke-width="2.4"/></g>`
            : `<rect x="50" y="20" width="90" height="90" fill="#FEF3C7" stroke="#4E290D" stroke-width="3"/><line x1="50" y1="20" x2="140" y2="110" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5 4"/><line x1="140" y1="20" x2="50" y2="110" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M95,55 L105,65 L95,75" fill="none" stroke="#DC2626" stroke-width="2"/>`
        },
        rect: {
          name: '長方形',
          prop: '兩條對角線等長、互相平分（不垂直）',
          res: '沿一條對角線剪開 ➔ 2 個全等的「直角三角形」！',
          svg: (sp) => sp
            ? `<g transform="translate(-5,-4)"><polygon points="30,26 160,26 30,104" fill="#BAE6FD" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/><path d="M30,40 L44,40 L44,26" fill="none" stroke="#DC2626" stroke-width="2.4"/></g>
               <g transform="translate(5,4)"><polygon points="160,26 160,104 30,104" fill="#93C5FD" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/><path d="M160,90 L146,90 L146,104" fill="none" stroke="#DC2626" stroke-width="2.4"/></g>`
            : `<rect x="30" y="26" width="130" height="78" fill="#E0F2FE" stroke="#4E290D" stroke-width="3"/><line x1="30" y1="26" x2="160" y2="104" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5 4"/><line x1="160" y1="26" x2="30" y2="104" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 4"/>`
        },
        rhombus: {
          name: '菱形',
          prop: '兩條對角線互相「垂直平分」（不等長）',
          res: '沿一條對角線剪開 ➔ 2 個全等的「等腰三角形」（兩條全剪變 4 個全等直角三角形）！',
          svg: (sp) => sp
            ? `<g transform="translate(-6,0)"><polygon points="95,14 95,116 38,65" fill="#DDD6FE" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/></g>
               <g transform="translate(6,0)"><polygon points="95,14 152,65 95,116" fill="#C4B5FD" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/></g>`
            : `<polygon points="95,14 152,65 95,116 38,65" fill="#EDE9FE" stroke="#4E290D" stroke-width="3"/><line x1="95" y1="14" x2="95" y2="116" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5 4"/><line x1="38" y1="65" x2="152" y2="65" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M95,55 L105,55 L105,65" fill="none" stroke="#DC2626" stroke-width="2"/>`
        },
        parallelogram: {
          name: '平行四邊形',
          prop: '兩條對角線互相平分（不等長、不垂直）',
          res: '沿一條對角線剪開 ➔ 2 個「全等三角形」！',
          svg: (sp) => sp
            ? `<g transform="translate(-5,-4)"><polygon points="56,24 166,24 26,104" fill="#A7F3D0" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/></g>
               <g transform="translate(5,4)"><polygon points="166,24 136,104 26,104" fill="#6EE7B7" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/></g>`
            : `<polygon points="56,24 166,24 136,104 26,104" fill="#D1FAE5" stroke="#4E290D" stroke-width="3"/><line x1="56" y1="24" x2="136" y2="104" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5 4"/><line x1="166" y1="24" x2="26" y2="104" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 4"/>`
        },
        trapezoid: {
          name: '梯形',
          prop: '兩條對角線一般不互相平分',
          res: '沿一條對角線剪開 ➔ 2 個「不一定全等」的三角形！',
          svg: (sp) => sp
            ? `<g transform="translate(-5,-4)"><polygon points="58,24 132,24 26,104" fill="#FED7AA" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/></g>
               <g transform="translate(5,4)"><polygon points="132,24 164,104 26,104" fill="#FDBA74" stroke="#4E290D" stroke-width="3" stroke-linejoin="round"/></g>`
            : `<polygon points="58,24 132,24 164,104 26,104" fill="#FFEDD5" stroke="#4E290D" stroke-width="3"/><line x1="58" y1="24" x2="164" y2="104" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="5 4"/><line x1="132" y1="24" x2="26" y2="104" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="5 4"/>`
        }
      };
      const draw = () => {
        const d = dSpecs[vState.dTab] || dSpecs.square;
        container.innerHTML = `
          <div class="w-full space-y-2">
            <div class="flex justify-center gap-1.5 flex-wrap">
              ${Object.entries(dSpecs).map(([k, v]) => `
                <button type="button" data-qd="${k}" class="${vState.dTab === k ? 'btn-amber-3d' : 'btn-cream'} px-2.5 py-1 rounded-full text-xs font-black cursor-pointer">${v.name}</button>
              `).join('')}
            </div>
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <svg viewBox="0 0 192 130" class="w-48 h-32 shrink-0">${d.svg(vState.dSplit)}</svg>
              <div class="text-left space-y-1.5">
                <div class="text-sm font-black text-[#4A2002]">${d.name}的對角線</div>
                <div class="text-xs font-bold text-[#6E4014]">🔹 性質：${d.prop}</div>
                <div class="text-xs font-black text-emerald-800">✂️ 分割：${d.res}</div>
                <button type="button" data-qd-toggle class="btn-cream px-3 py-1 rounded-full text-xs font-black cursor-pointer">
                  ${vState.dSplit ? '👀 看兩條對角線交叉' : '✂️ 沿對角線剪開看看！'}
                </button>
              </div>
            </div>
          </div>
        `;
        container.querySelectorAll('[data-qd]').forEach(b => b.addEventListener('click', () => { MathKit.SoundFX.click(); vState.dTab = b.dataset.qd; draw(); }));
        container.querySelector('[data-qd-toggle]').addEventListener('click', () => { MathKit.SoundFX.click(); vState.dSplit = !vState.dSplit; draw(); });
      };
      draw();
      return;
    }

    // quad_family：四邊形家族包含關係圖
    container.innerHTML = `
      <div class="w-full rounded-2xl bg-white border-2 border-[#EED29A] p-3 space-y-2 text-center">
        <div class="text-xs font-black text-[#8A5A32]">🏰 四邊形家族關係表（越往下條件越嚴格！）</div>
        <div class="inline-block px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-xs font-black text-[#4A2002]">四邊形（4 條邊、4 個角）</div>
        <div class="grid grid-cols-2 gap-2 text-xs font-black">
          <div class="rounded-xl bg-orange-50 border border-orange-300 p-2 text-orange-900">梯形<br/><span class="font-bold text-[11px]">只有 1 雙對邊平行</span></div>
          <div class="rounded-xl bg-emerald-50 border border-emerald-300 p-2 text-emerald-900">平行四邊形<br/><span class="font-bold text-[11px]">2 雙對邊平行</span></div>
        </div>
        <div class="grid grid-cols-2 gap-2 text-xs font-black">
          <div class="rounded-xl bg-sky-50 border border-sky-300 p-1.5 text-sky-900">長方形（＋4 個直角）</div>
          <div class="rounded-xl bg-violet-50 border border-violet-300 p-1.5 text-violet-900">菱形（＋4 邊等長）</div>
        </div>
        <div class="rounded-xl bg-gradient-to-r from-amber-100 to-yellow-100 border-2 border-amber-400 p-2 text-xs sm:text-sm font-black text-[#4A2002]">
          👑 正方形 ＝ 同時滿足「4 邊等長」＋「4 個直角」＋「兩雙對邊平行」
        </div>
      </div>
    `;
  }

  /* =====================================================================
     14H. 低年級「立體形體」互動實驗室與生活分類 (solid_lab / solid_sort)
     ===================================================================== */
  const SOLID_ITEM_SVG = {
    dice: `<svg viewBox="0 0 80 80" class="w-12 h-12 sm:w-14 sm:h-14 mx-auto shrink-0" aria-hidden="true">
      <polygon points="40,12 66,25 40,38 14,25" fill="#FFFDF7" stroke="#4E290D" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="14,25 40,38 40,66 14,53" fill="#FEF3C7" stroke="#4E290D" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="66,25 40,38 40,66 66,53" fill="#FDE68A" stroke="#4E290D" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="40" cy="25" r="3.6" fill="#DC2626"/>
      <circle cx="23" cy="39" r="2.7" fill="#4E290D"/><circle cx="31" cy="51" r="2.7" fill="#4E290D"/>
      <circle cx="49" cy="44" r="2.5" fill="#4E290D"/><circle cx="53" cy="49" r="2.5" fill="#4E290D"/><circle cx="58" cy="54" r="2.5" fill="#4E290D"/>
    </svg>`,
    rubik: `<svg viewBox="0 0 80 80" class="w-12 h-12 sm:w-14 sm:h-14 mx-auto shrink-0" aria-hidden="true">
      <polygon points="40,12 66,25 40,38 14,25" fill="#FDE047" stroke="#4E290D" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="14,25 40,38 40,66 14,53" fill="#60A5FA" stroke="#4E290D" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="66,25 40,38 40,66 66,53" fill="#FB7185" stroke="#4E290D" stroke-width="2.6" stroke-linejoin="round"/>
      <line x1="27" y1="18.5" x2="53" y2="31.5" stroke="#4E290D" stroke-width="2"/>
      <line x1="53" y1="18.5" x2="27" y2="31.5" stroke="#4E290D" stroke-width="2"/>
      <line x1="27" y1="31.5" x2="27" y2="59.5" stroke="#4E290D" stroke-width="2"/>
      <line x1="14" y1="39" x2="40" y2="52" stroke="#4E290D" stroke-width="2"/>
      <line x1="53" y1="31.5" x2="53" y2="59.5" stroke="#4E290D" stroke-width="2"/>
      <line x1="66" y1="39" x2="40" y2="52" stroke="#4E290D" stroke-width="2"/>
    </svg>`,
    tissue: `<svg viewBox="0 0 80 80" class="w-12 h-12 sm:w-14 sm:h-14 mx-auto shrink-0" aria-hidden="true">
      <polygon points="12,34 48,22 70,32 34,44" fill="#BAE6FD" stroke="#4E290D" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="12,34 34,44 34,64 12,54" fill="#7DD3FC" stroke="#4E290D" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="34,44 70,32 70,52 34,64" fill="#38BDF8" stroke="#4E290D" stroke-width="2.5" stroke-linejoin="round"/>
      <ellipse cx="41" cy="33" rx="10" ry="3.5" fill="#E0F2FE" stroke="#4E290D" stroke-width="1.8"/>
      <path d="M35,33 Q34,15 44,18 Q50,20 46,33 Z" fill="#FFFFFF" stroke="#4E290D" stroke-width="2"/>
    </svg>`,
    milk: `<svg viewBox="0 0 80 80" class="w-12 h-12 sm:w-14 sm:h-14 mx-auto shrink-0" aria-hidden="true">
      <polygon points="24,18 46,14 60,22 38,26" fill="#E0F2FE" stroke="#4E290D" stroke-width="2.4" stroke-linejoin="round"/>
      <polygon points="24,18 38,26 38,66 24,58" fill="#FFFFFF" stroke="#4E290D" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="38,26 60,22 60,62 38,66" fill="#BAE6FD" stroke="#4E290D" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="42" y="34" width="14" height="16" rx="2" fill="#38BDF8"/>
      <circle cx="49" cy="42" r="4" fill="#FFFFFF"/>
    </svg>`,
    can: `<svg viewBox="0 0 80 80" class="w-12 h-12 sm:w-14 sm:h-14 mx-auto shrink-0" aria-hidden="true">
      <path d="M22,24 L22,58 A18,7 0 0,0 58,58 L58,24 Z" fill="#FB7185" stroke="#4E290D" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="24" y="34" width="32" height="15" fill="#FDE047" opacity="0.9"/>
      <ellipse cx="40" cy="24" rx="18" ry="7" fill="#E2E8F0" stroke="#4E290D" stroke-width="2.6"/>
      <ellipse cx="40" cy="24" rx="12" ry="4" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
      <line x1="29" y1="31" x2="29" y2="57" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" opacity="0.45"/>
    </svg>`,
    battery: `<svg viewBox="0 0 80 80" class="w-12 h-12 sm:w-14 sm:h-14 mx-auto shrink-0" aria-hidden="true">
      <path d="M25,24 L25,60 A15,6 0 0,0 55,60 L55,24 Z" fill="#4ADE80" stroke="#4E290D" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M25,24 L25,38 A15,6 0 0,0 55,38 L55,24 Z" fill="#FACC15" stroke="#4E290D" stroke-width="2.2"/>
      <ellipse cx="40" cy="24" rx="15" ry="6" fill="#E2E8F0" stroke="#4E290D" stroke-width="2.5"/>
      <rect x="35" y="16" width="10" height="6" rx="2" fill="#CBD5E1" stroke="#4E290D" stroke-width="2.2"/>
      <text x="40" y="54" text-anchor="middle" fill="#14532D" font-size="14" font-weight="900">＋</text>
    </svg>`,
    soccer: `<svg viewBox="0 0 80 80" class="w-12 h-12 sm:w-14 sm:h-14 mx-auto shrink-0" aria-hidden="true">
      <circle cx="40" cy="40" r="26" fill="#FFFFFF" stroke="#4E290D" stroke-width="2.8"/>
      <circle cx="40" cy="40" r="26" fill="url(#socGrad)" opacity="0.25"/>
      <polygon points="40,28 49,35 46,46 34,46 31,35" fill="#334155"/>
      <line x1="40" y1="28" x2="40" y2="14" stroke="#334155" stroke-width="2.2"/>
      <line x1="49" y1="35" x2="64" y2="30" stroke="#334155" stroke-width="2.2"/>
      <line x1="31" y1="35" x2="16" y2="30" stroke="#334155" stroke-width="2.2"/>
      <line x1="46" y1="46" x2="56" y2="60" stroke="#334155" stroke-width="2.2"/>
      <line x1="34" y1="46" x2="24" y2="60" stroke="#334155" stroke-width="2.2"/>
      <ellipse cx="30" cy="26" rx="6" ry="3.5" transform="rotate(-30 30 26)" fill="#FFFFFF" opacity="0.75"/>
    </svg>`,
    basketball: `<svg viewBox="0 0 80 80" class="w-12 h-12 sm:w-14 sm:h-14 mx-auto shrink-0" aria-hidden="true">
      <circle cx="40" cy="40" r="26" fill="#FB923C" stroke="#4E290D" stroke-width="2.8"/>
      <line x1="14" y1="40" x2="66" y2="40" stroke="#4E290D" stroke-width="2.2"/>
      <line x1="40" y1="14" x2="40" y2="66" stroke="#4E290D" stroke-width="2.2"/>
      <path d="M23,20 Q36,40 23,60" fill="none" stroke="#4E290D" stroke-width="2.2"/>
      <path d="M57,20 Q44,40 57,60" fill="none" stroke="#4E290D" stroke-width="2.2"/>
      <ellipse cx="30" cy="25" rx="6" ry="3.5" transform="rotate(-30 30 25)" fill="#FED7AA" opacity="0.75"/>
    </svg>`
  };

  function renderSolidLab(container, cfg, vState) {
    const mode = cfg.mode || 'flat_vs_3d';

    // ① 平面圖形 vs 立體形體的差別（真實 3D 同步旋轉：側面看平面變薄薄一條線 vs 立體依然胖胖有厚度！）
    if (mode === 'flat_vs_3d') {
      let rafId = null;
      let angle = 0; // radians, 0 = 正面, Math.PI/2 = 側面 90°
      let playing = false;

      // 簡易 3D 骰子面（6 面投影，轉動時真的露出側面與不同點數！）
      const DICE_VERTS = [
        [-1,-1,-1], [1,-1,-1], [1,1,-1], [-1,1,-1],
        [-1,-1, 1], [1,-1, 1], [1,1, 1], [-1,1, 1]
      ];
      const DICE_FACES = [
        { idx: [4,5,6,7], pips: 1, fill: '#FEF3C7', pipColor: '#DC2626' }, // Front
        { idx: [1,0,3,2], pips: 6, fill: '#FDE68A', pipColor: '#4E290D' }, // Back
        { idx: [5,1,2,6], pips: 2, fill: '#FCD34D', pipColor: '#4E290D' }, // Right
        { idx: [0,4,7,3], pips: 5, fill: '#FBBF24', pipColor: '#4E290D' }, // Left
        { idx: [0,1,5,4], pips: 3, fill: '#FFFBEB', pipColor: '#4E290D' }, // Top
        { idx: [7,6,2,3], pips: 4, fill: '#F59E0B', pipColor: '#4E290D' }  // Bottom
      ];
      const PIP_UV = {
        1: [[0,0]],
        2: [[-0.45,-0.45],[0.45,0.45]],
        3: [[-0.48,-0.48],[0,0],[0.48,0.48]],
        4: [[-0.45,-0.45],[0.45,-0.45],[-0.45,0.45],[0.45,0.45]],
        5: [[-0.48,-0.48],[0.48,-0.48],[0,0],[-0.48,0.48],[0.48,0.48]],
        6: [[-0.45,-0.5],[0.45,-0.5],[-0.45,0],[0.45,0],[-0.45,0.5],[0.45,0.5]]
      };

      const render3dDiceAndBall = (yaw) => {
        const pitch = 0.36;
        const cy = Math.cos(yaw), sy = Math.sin(yaw);
        const cx = Math.cos(pitch), sx = Math.sin(pitch);
        const R = 17;
        const ox = 34, oy = 42;
        const rot = ([x, y, z]) => {
          const x1 = x * cy + z * sy;
          const z1 = -x * sy + z * cy;
          const y2 = y * cx - z1 * sx;
          const z2 = y * sx + z1 * cx;
          return [x1, y2, z2];
        };
        const proj = ([x, y, z]) => {
          const s = 4.6 / (4.6 - z * 0.45);
          return [ox + x * R * s, oy + y * R * s, z];
        };
        const tv = DICE_VERTS.map(rot);
        const pv = tv.map(proj);
        const faces = DICE_FACES.map(f => {
          const pts = f.idx.map(i => pv[i]);
          const area = (pts[1][0]-pts[0][0])*(pts[2][1]-pts[0][1]) - (pts[1][1]-pts[0][1])*(pts[2][0]-pts[0][0]);
          const avgZ = f.idx.reduce((s,i) => s + tv[i][2], 0) / 4;
          return { f, pts, area, avgZ };
        }).filter(d => d.area > 0).sort((a,b) => a.avgZ - b.avgZ);

        let diceSvg = `<ellipse cx="${ox}" cy="69" rx="22" ry="5" fill="#D97706" opacity="0.22"/>`;
        faces.forEach(({ f, pts }) => {
          const pStr = pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
          diceSvg += `<polygon points="${pStr}" fill="${f.fill}" stroke="#4E290D" stroke-width="2.2" stroke-linejoin="round"/>`;
          // 投影面上的點數
          const [p0, p1, p2, p3] = f.idx.map(i => tv[i]);
          const c = [0,1,2].map(k => (p0[k]+p1[k]+p2[k]+p3[k])/4);
          const u = [0,1,2].map(k => (p1[k]-p0[k])/2);
          const v = [0,1,2].map(k => (p3[k]-p0[k])/2);
          (PIP_UV[f.pips] || []).forEach(([pu, pv2]) => {
            const pt = proj([c[0]+u[0]*pu+v[0]*pv2, c[1]+u[1]*pu+v[1]*pv2, c[2]+u[2]*pu+v[2]*pv2]);
            diceSvg += `<circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="${f.pips === 1 ? 3.2 : 2.1}" fill="${f.pipColor}"/>`;
          });
        });

        // 右側 3D 旋轉足球（球面五邊形隨 yaw 繞行！）
        const bx = 88, by = 43, br = 20;
        let ballSvg = `
          <ellipse cx="${bx}" cy="69" rx="19" ry="4.8" fill="#D97706" opacity="0.22"/>
          <circle cx="${bx}" cy="${by}" r="${br}" fill="#FFFFFF" stroke="#4E290D" stroke-width="2.4"/>
          <circle cx="${bx - 6}" cy="${by - 6}" r="5.5" fill="#F8FAFC" opacity="0.9"/>
        `;
        // 3 顆環繞球面的深灰紋路，呈現真實球體自轉
        [0, 2.09, 4.19].forEach((offset, k) => {
          const a = yaw + offset;
          const cz = Math.cos(a);
          if (cz > -0.15) {
            const sx2 = bx + Math.sin(a) * (br * 0.72);
            const sy2 = by + (k === 1 ? -5 : k === 2 ? 6 : -1);
            const rx = Math.max(1.4, Math.abs(cz) * 6.2);
            const ry = 5.6;
            ballSvg += `<ellipse cx="${sx2.toFixed(1)}" cy="${sy2.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry}" fill="#334155" opacity="${(0.35 + Math.max(0, cz) * 0.65).toFixed(2)}"/>`;
          }
        });
        // 弧形經線強調球面立體弧度
        const merX = Math.sin(yaw) * br * 0.85;
        ballSvg += `<path d="M ${bx} ${by - br} Q ${(bx + merX).toFixed(1)} ${by} ${bx} ${by + br}" fill="none" stroke="#94A3B8" stroke-width="1.5" opacity="0.7"/>`;
        return diceSvg + ballSvg;
      };

      const renderFlatCardSvg = (yaw) => {
        const cosA = Math.cos(yaw);
        const absC = Math.abs(cosA);
        const edgeMode = absC < 0.16;
        // 轉到 90° 時真的壓扁成紙片細線！
        const sx = Math.max(0.03, absC);
        return `
          <ellipse cx="60" cy="70" rx="${(36 * sx + 4).toFixed(1)}" ry="3.5" fill="#94A3B8" opacity="0.22"/>
          <g transform="translate(60,40) scale(${sx.toFixed(3)},1) translate(-60,-40)">
            <rect x="14" y="10" width="92" height="58" rx="8" fill="${cosA >= 0 ? '#FFFDF7' : '#F1F5F9'}" stroke="${edgeMode ? '#0284C7' : '#94A3B8'}" stroke-width="${edgeMode ? 3.5 : 2}" stroke-dasharray="${edgeMode ? 'none' : '4 3'}"/>
            ${cosA >= 0 ? `
              <rect x="24" y="23" width="30" height="30" fill="#FDE68A" stroke="#7A3B08" stroke-width="2.5"/>
              <circle cx="80" cy="38" r="15" fill="#BAE6FD" stroke="#7A3B08" stroke-width="2.5"/>
            ` : `
              <text x="60" y="43" text-anchor="middle" font-size="11" font-weight="900" fill="#64748B">紙張背面</text>
            `}
          </g>
          ${edgeMode ? `
            <line x1="60" y1="9" x2="60" y2="69" stroke="#0284C7" stroke-width="3.2" stroke-linecap="round"/>
            <rect x="14" y="2" width="92" height="16" rx="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.3"/>
            <text x="60" y="13" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0369A1">薄薄一條線！</text>
          ` : ''}
        `;
      };

      container.innerHTML = `
        <div class="w-full grid grid-cols-2 gap-2.5 sm:gap-3">
          <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2.5 sm:p-3 text-center space-y-1">
            <div class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900 text-xs font-black">扁扁的・沒有厚度</div>
            <svg data-fv3-flat viewBox="0 0 120 78" class="w-full max-w-[140px] h-auto mx-auto"></svg>
            <div class="text-sm sm:text-base font-black text-[#4A2002]">平面圖形</div>
            <div data-fv3-flat-note class="text-xs font-bold text-[#6E4014] min-h-[2.4em]">畫在紙上平平扁扁的，沒有厚度</div>
          </div>
          <div class="rounded-2xl bg-white border-2 border-[#D98A2B] p-2.5 sm:p-3 text-center space-y-1 shadow-sm">
            <div class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-black">胖胖的・有厚度佔空間</div>
            <svg data-fv3-solid viewBox="0 0 120 78" class="w-full max-w-[140px] h-auto mx-auto"></svg>
            <div class="text-sm sm:text-base font-black text-[#4A2002]">立體形體</div>
            <div data-fv3-solid-note class="text-xs font-bold text-[#6E4014] min-h-[2.4em]">拿在手裡胖胖的，有厚度、佔空間</div>
          </div>
        </div>
        <div class="flex justify-center gap-2 flex-wrap mt-2.5">
          <button type="button" data-solid-spin class="btn-amber-3d px-4 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            🔄 拿起來轉一圈看側面厚度！
          </button>
          <button type="button" data-solid-side class="btn-cream px-3.5 py-1.5 rounded-full text-xs font-black cursor-pointer">
            👀 定格看側面（90°）
          </button>
        </div>
      `;

      const flatSvgEl = container.querySelector('[data-fv3-flat]');
      const solidSvgEl = container.querySelector('[data-fv3-solid]');
      const flatNoteEl = container.querySelector('[data-fv3-flat-note]');
      const solidNoteEl = container.querySelector('[data-fv3-solid-note]');
      const spinBtn = container.querySelector('[data-solid-spin]');
      const sideBtn = container.querySelector('[data-solid-side]');

      const paintFrame = (yaw) => {
        flatSvgEl.innerHTML = renderFlatCardSvg(yaw);
        solidSvgEl.innerHTML = render3dDiceAndBall(yaw);
        const isSide = Math.abs(Math.cos(yaw)) < 0.22;
        if (isSide) {
          flatNoteEl.textContent = '👀 側過來看扁扁一條線，完全沒厚度！';
          flatNoteEl.className = 'text-xs font-black text-sky-700 min-h-[2.4em]';
          solidNoteEl.textContent = '✨ 轉到側面還是胖胖的，看得到其他面！';
          solidNoteEl.className = 'text-xs font-black text-amber-800 min-h-[2.4em]';
        } else {
          flatNoteEl.textContent = '畫在紙上平平扁扁的，沒有厚度';
          flatNoteEl.className = 'text-xs font-bold text-[#6E4014] min-h-[2.4em]';
          solidNoteEl.textContent = '拿在手裡胖胖的，有厚度、佔空間';
          solidNoteEl.className = 'text-xs font-bold text-[#6E4014] min-h-[2.4em]';
        }
      };

      const stopSpin = () => {
        playing = false;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        if (spinBtn) spinBtn.textContent = '🔄 拿起來轉一圈看側面厚度！';
      };

      const startSpin = () => {
        if (rafId) cancelAnimationFrame(rafId);
        playing = true;
        if (spinBtn) spinBtn.textContent = '⏸ 暫停旋轉';
        const startA = angle;
        const startTs = performance.now();
        const dur = 4800; // 慢速轉完整一圈，並在 90° 處稍放慢讓小孩看清楚！
        const step = (now) => {
          if (!container.isConnected || !playing) return;
          const t = Math.min(1, (now - startTs) / dur);
          // 柔和變速，轉過 90° 側面時稍微放慢
          angle = startA + t * Math.PI * 2;
          paintFrame(angle);
          if (t < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            angle = startA;
            paintFrame(angle);
            stopSpin();
          }
        };
        rafId = requestAnimationFrame(step);
      };

      paintFrame(0.32); // 預設微微斜角，一眼就看出右邊骰子有三個面！

      spinBtn.addEventListener('click', () => {
        MathKit.SoundFX.pop(2);
        if (playing) stopSpin();
        else startSpin();
      });

      sideBtn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        stopSpin();
        // 在正面 (0.32) 與正側面 (Math.PI/2) 之間切換定格
        angle = Math.abs(Math.cos(angle)) < 0.25 ? 0.32 : Math.PI / 2;
        paintFrame(angle);
        sideBtn.textContent = Math.abs(Math.cos(angle)) < 0.25 ? '↩️ 轉回正面' : '👀 定格看側面（90°）';
      });
      return;
    }

    // ② 平平的面 vs 彎曲的面（四大立體形體觀察）
    if (mode === 'faces') {
      if (!vState.faceTab) vState.faceTab = 'can';
      const specs = {
        cube:   { name: '正方體', art: SOLID_ITEM_SVG.dice,   flat: '全部 6 個都是「平平的面」', curve: '沒有彎曲的面', tag: '🧱 只適合堆疊' },
        box:    { name: '長方體', art: SOLID_ITEM_SVG.tissue, flat: '全部 6 個都是「平平的面」', curve: '沒有彎曲的面', tag: '🧱 只適合堆疊' },
        can:    { name: '圓柱',   art: SOLID_ITEM_SVG.can,    flat: '上下有 2 個「平平的圓面」', curve: '中間有 1 個「彎曲的面」', tag: '✨ 站著能疊・躺著能滾！' },
        sphere: { name: '球',     art: SOLID_ITEM_SVG.soccer, flat: '沒有平平的面',             curve: '整個都是「彎曲的面」',   tag: '⚽ 超級容易滾動！' }
      };
      const draw = () => {
        const s = specs[vState.faceTab] || specs.can;
        container.innerHTML = `
          <div class="w-full space-y-2">
            <div class="flex justify-center gap-1.5 flex-wrap">
              ${Object.entries(specs).map(([k, v]) => `
                <button type="button" data-sf-tab="${k}" class="${vState.faceTab === k ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1 rounded-full text-xs sm:text-sm font-black cursor-pointer">${v.name}</button>
              `).join('')}
            </div>
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <div class="scale-125 p-2">${s.art}</div>
              <div class="text-left space-y-1 text-xs sm:text-sm font-bold text-[#5C3310]">
                <div class="text-base font-black text-[#4A2002]">${s.name} <span class="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">${s.tag}</span></div>
                <div>🟦 <b>平平的面：</b>${s.flat}</div>
                <div>🟠 <b>彎曲的面：</b>${s.curve}</div>
              </div>
            </div>
          </div>
        `;
        container.querySelectorAll('[data-sf-tab]').forEach(b => b.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.faceTab = b.dataset.sfTab;
          draw();
        }));
      };
      draw();
      return;
    }

    // ③ 斜坡滾動實驗室（requestAnimationFrame 慢速滾動 vs 平平的面卡住停下！）
    if (mode === 'roll_sim') {
      if (!vState.rollItem) vState.rollItem = 'soccer';
      let rafId = null;

      const items = [
        { id: 'dice',   label: '🎲 骰子（正方體）', rolls: false, msg: '🧱 卡住停下來了！骰子都是「平平的面」，不容易滾動喔！' },
        { id: 'tissue', label: '📦 面紙盒（長方體）', rolls: false, msg: '🧱 停在斜坡上！面紙盒都是「平平的面」，穩穩不容易滾動！' },
        { id: 'can',    label: '🥫 躺著的罐頭（圓柱）', rolls: true,  msg: '💨 呼～順順滾到底！罐頭側面是「彎曲的面」，躺著就容易滾動！' },
        { id: 'soccer', label: '⚽ 足球（球）', rolls: true,  msg: '💨 呼～滾得又快又遠！足球整個都是「彎曲的面」，超級容易滾動！' }
      ];

      const shapeOnRamp = (id) => {
        if (id === 'dice') return `<rect x="-15" y="-15" width="30" height="30" rx="3" fill="#FEF3C7" stroke="#4E290D" stroke-width="2.6"/><circle cx="0" cy="0" r="3.5" fill="#DC2626"/>`;
        if (id === 'tissue') return `<rect x="-22" y="-12" width="44" height="24" rx="3" fill="#7DD3FC" stroke="#4E290D" stroke-width="2.6"/><rect x="-10" y="-15" width="20" height="5" rx="2" fill="#FFFFFF" stroke="#4E290D" stroke-width="1.8"/>`;
        if (id === 'can') {
          // 2.5D 橫躺罐頭：看得到後面延伸出來的紅色圓柱罐身＋黃色標籤，加上前面會轉動的銀色罐頭蓋！
          return `
            <g data-can-rolling>
              <!-- 罐頭圓柱身體（立體透視往右上後方延伸，滾動時固定朝向不亂翻） -->
              <path d="M -8,-14 L 10,-21 A 15,15 0 0 1 18,7 L 0,14 Z" fill="#FB7185" stroke="#4E290D" stroke-width="2.3" stroke-linejoin="round"/>
              <path d="M -3,-16 L 5,-19 A 15,15 0 0 1 13,9 L 5,12 Z" fill="#FDE047" opacity="0.95"/>
              <ellipse cx="14" cy="-7" rx="12" ry="14.5" transform="rotate(-18 14 -7)" fill="#E11D48" stroke="#4E290D" stroke-width="2"/>
              <!-- 前方圓形罐頭蓋（只有這層與輻條跟著滾動角度旋轉！） -->
              <g data-can-wheel>
                <circle cx="-2" cy="0" r="15" fill="#E2E8F0" stroke="#4E290D" stroke-width="2.5"/>
                <circle cx="-2" cy="0" r="10.5" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>
                <line x1="-13" y1="0" x2="9" y2="0" stroke="#64748B" stroke-width="2"/>
                <line x1="-2" y1="-11" x2="-2" y2="11" stroke="#64748B" stroke-width="2"/>
                <circle cx="-2" cy="-5.5" r="2.2" fill="#EF4444"/>
              </g>
            </g>
          `;
        }
        return `<circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#4E290D" stroke-width="2.6"/><polygon points="0,-7 6,-2 4,6 -4,6 -6,-2" fill="#334155"/><line x1="0" y1="-7" x2="0" y2="-16" stroke="#334155" stroke-width="1.8"/><line x1="6" y1="-2" x2="15" y2="-5" stroke="#334155" stroke-width="1.8"/><line x1="-6" y1="-2" x2="-15" y2="-5" stroke="#334155" stroke-width="1.8"/>`;
      };

      // 準備階段先顯示「站立完整 3D 罐頭」，讓小孩一眼認出是罐頭，按開始後再放倒滾下去！
      const standingCanSvg = () => `
        <g data-can-stand transform="translate(58, 30)">
          <rect x="-15" y="-18" width="30" height="32" rx="3" fill="#FB7185" stroke="#4E290D" stroke-width="2.4"/>
          <rect x="-13.8" y="-8" width="27.6" height="13" fill="#FDE047"/>
          <circle cx="0" cy="-1.5" r="4" fill="#EF4444"/>
          <ellipse cx="0" cy="14" rx="15" ry="4.5" fill="#F43F5E" stroke="#4E290D" stroke-width="2.2"/>
          <ellipse cx="0" cy="-18" rx="15" ry="4.8" fill="#E2E8F0" stroke="#4E290D" stroke-width="2.3"/>
          <ellipse cx="0" cy="-18" rx="9" ry="2.6" fill="none" stroke="#94A3B8" stroke-width="1.3"/>
          <text x="23" y="-6" font-size="10" font-weight="900" fill="#9A3412">🥫 罐頭本尊！</text>
          <text x="23" y="7" font-size="9" font-weight="800" fill="#B45309">⤵️ 按開始放倒滾</text>
        </g>
      `;

      const renderScene = () => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        const cur = items.find(i => i.id === vState.rollItem) || items[3];
        // 斜坡起點 (42, 46) → 斜坡底 (206, 128) → 平地 (276, 128)
        const rampDeg = Math.atan2(128 - 46, 206 - 42) * 180 / Math.PI; // ~26.56 deg
        const isCan = cur.id === 'can';

        container.innerHTML = `
          <div class="w-full space-y-2 text-center">
            <div class="flex justify-center gap-1.5 flex-wrap">
              ${items.map(it => `
                <button type="button" data-roll-pick="${it.id}" class="${vState.rollItem === it.id ? 'btn-amber-3d' : 'btn-cream'} px-2.5 py-1 rounded-full text-xs font-black cursor-pointer">${it.label}</button>
              `).join('')}
            </div>
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2.5 space-y-1.5">
              <svg viewBox="0 0 300 156" class="w-full max-w-[330px] h-auto mx-auto rounded-xl bg-gradient-to-b from-[#E0F2FE] to-[#F0FDF4]">
                <!-- 木頭斜坡與地板 -->
                <polygon points="20,48 214,145 20,145" fill="#FDBA74" stroke="#7A3B08" stroke-width="3" stroke-linejoin="round"/>
                <line x1="12" y1="145" x2="290" y2="145" stroke="#7A3B08" stroke-width="4" stroke-linecap="round"/>
                ${isCan ? standingCanSvg() : ''}
                <!-- 移動中的立體物件 -->
                <g data-roll-obj transform="translate(56,48) rotate(${isCan ? 0 : rampDeg.toFixed(1)})" style="${isCan ? 'opacity:0' : ''}">
                  ${shapeOnRamp(cur.id)}
                </g>
              </svg>
              <div data-roll-msg class="text-xs sm:text-sm font-black text-[#6E4014] min-h-[2.2em] flex items-center justify-center">
                ${isCan
                  ? '先看看上面站著的「🥫 圓柱罐頭」，按下面按鈕把它放倒上斜坡滾滾看！'
                  : `點下面按鈕，把「${cur.label}」放上木頭斜坡測試看看！`}
              </div>
            </div>
            <button type="button" data-roll-go class="btn-green-3d px-5 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              ${isCan ? '▶️ 把罐頭放倒滾滾看！' : '▶️ 放上斜坡試試看！'}
            </button>
          </div>
        `;

        container.querySelectorAll('[data-roll-pick]').forEach(btn => {
          btn.addEventListener('click', () => {
            MathKit.SoundFX.click();
            vState.rollItem = btn.dataset.rollPick;
            renderScene();
          });
        });

        container.querySelector('[data-roll-go]').addEventListener('click', () => {
          MathKit.SoundFX.click();
          if (rafId) cancelAnimationFrame(rafId);
          const objEl = container.querySelector('[data-roll-obj]');
          const standEl = container.querySelector('[data-can-stand]');
          const wheelEl = container.querySelector('[data-can-wheel]');
          const msgEl = container.querySelector('[data-roll-msg]');
          const startTs = performance.now();
          const dur = isCan ? 3100 : (cur.rolls ? 2400 : 1200);
          msgEl.textContent = isCan
            ? '👀 先把直立的罐頭輕輕放倒躺上斜坡…'
            : (cur.rolls ? '👀 哇！開始順著斜坡滾動囉…' : '👀 放在斜坡上看看會不會滾…');

          const step = (now) => {
            if (!container.isConnected) return;
            const t = Math.min(1, (now - startTs) / dur);
            if (isCan) {
              // Phase 1 (0..0.28): 站立罐頭慢慢傾倒 90° 並放到斜坡頂端，接著無縫切換成 2.5D 橫躺滾動罐頭！
              if (t < 0.28) {
                const u = t / 0.28;
                const eu = u * u * (3 - 2 * u);
                const tipDeg = eu * 88;
                const cx = 58 - 2 * eu;
                const cy = 30 + 18 * eu;
                if (standEl) {
                  standEl.style.opacity = String(u < 0.78 ? 1 : (1 - (u - 0.78) / 0.22));
                  standEl.setAttribute('transform', `translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${tipDeg.toFixed(1)})`);
                }
                objEl.style.opacity = String(u < 0.7 ? 0 : (u - 0.7) / 0.3);
                objEl.setAttribute('transform', `translate(56,48)`);
              } else {
                if (standEl) standEl.style.opacity = '0';
                objEl.style.opacity = '1';
                const rt = (t - 0.28) / 0.72;
                if (rt < 0.08) msgEl.textContent = '👀 躺下來啦！圓柱彎彎的身體順著斜坡滾動囉…';
                let x, y, spin;
                if (rt < 0.72) {
                  const u = rt / 0.72;
                  const eu = u * u;
                  x = 56 + (210 - 56) * eu;
                  y = 48 + (125 - 48) * eu;
                  spin = eu * 440;
                } else {
                  const u = (rt - 0.72) / 0.28;
                  const eu = 1 - (1 - u) * (1 - u);
                  x = 210 + (266 - 210) * eu;
                  y = 129;
                  spin = 440 + eu * 180;
                }
                // 保持 2.5D 罐身方向不顛倒，只讓前方圓形蓋子與輻條旋轉！
                objEl.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
                if (wheelEl) wheelEl.setAttribute('transform', `rotate(${spin.toFixed(1)} -2 0)`);
              }
            } else if (cur.rolls) {
              // 0..0.72 沿斜坡加速滾下 (56,48) → (210,125)，0.72..1.0 在平地繼續滑滾到 (268,129)
              let x, y, rot;
              if (t < 0.72) {
                const u = t / 0.72;
                const eu = u * u;
                x = 56 + (210 - 56) * eu;
                y = 48 + (125 - 48) * eu;
                rot = rampDeg + eu * 420;
              } else {
                const u = (t - 0.72) / 0.28;
                const eu = 1 - (1 - u) * (1 - u);
                x = 210 + (268 - 210) * eu;
                y = 129;
                rot = rampDeg + 420 + eu * 180;
              }
              objEl.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)})`);
            } else {
              // 平平的面：只微微滑一點點就靠摩擦力卡住停下！
              const eu = 1 - Math.pow(1 - t, 3);
              const x = 56 + 16 * eu;
              const y = 48 + 8 * eu;
              const wobble = t < 0.6 ? Math.sin(t * 25) * 1.5 : 0;
              objEl.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(rampDeg + wobble).toFixed(1)})`);
            }
            if (t < 1) {
              rafId = requestAnimationFrame(step);
            } else {
              rafId = null;
              msgEl.textContent = cur.msg;
              msgEl.className = `text-xs sm:text-sm font-black min-h-[2.2em] flex items-center justify-center ${cur.rolls ? 'text-emerald-700' : 'text-amber-800'}`;
              MathKit.SoundFX.pop(cur.rolls ? 4 : 1);
            }
          };
          rafId = requestAnimationFrame(step);
        });
      };
      renderScene();
      return;
    }

    // ④ 積木疊疊樂實驗室（疊對穩穩站、把球放下面或中間真的會搖晃垮掉的動畫！！）
    if (mode === 'stack_sim') {
      if (!Array.isArray(vState.layers)) {
        vState.layers = vState.solved ? ['tissue', 'can', 'dice'] : ['soccer', 'tissue', 'dice'];
      }
      if (vState.towerBuiltStable === undefined) vState.towerBuiltStable = !!vState.solved;
      if (vState.activeSlot === undefined) vState.activeSlot = 0;
      let rafId = null;

      const blockOpts = [
        { id: 'tissue', label: '📦 面紙盒', shape: '長方體', flatTop: true,  w: 68, h: 32 },
        { id: 'dice',   label: '🎲 方積木', shape: '正方體', flatTop: true,  w: 44, h: 38 },
        { id: 'can',    label: '🥫 站立罐頭', shape: '圓柱',  flatTop: true,  w: 44, h: 38 },
        { id: 'soccer', label: '⚽ 足球',   shape: '球',     flatTop: false, w: 38, h: 38 }
      ];
      const byId = new Map(blockOpts.map(b => [b.id, b]));

      const blockSvg = (id) => {
        if (id === 'tissue') return `<rect x="-34" y="-16" width="68" height="32" rx="4" fill="#7DD3FC" stroke="#4E290D" stroke-width="2.6"/><rect x="-12" y="-19" width="24" height="5" rx="2" fill="#FFFFFF" stroke="#4E290D" stroke-width="1.6"/>`;
        if (id === 'dice')   return `<rect x="-22" y="-19" width="44" height="38" rx="4" fill="#FDE68A" stroke="#4E290D" stroke-width="2.6"/><circle cx="0" cy="0" r="4" fill="#DC2626"/><circle cx="-10" cy="-9" r="2.5" fill="#4E290D"/><circle cx="10" cy="9" r="2.5" fill="#4E290D"/>`;
        if (id === 'can')    return `<rect x="-21" y="-19" width="42" height="38" rx="3" fill="#FB7185" stroke="#4E290D" stroke-width="2.6"/><rect x="-19" y="-8" width="38" height="14" fill="#FDE047"/><ellipse cx="0" cy="-19" rx="21" ry="4.5" fill="#E2E8F0" stroke="#4E290D" stroke-width="2"/>`;
        return `<circle cx="0" cy="0" r="19" fill="#FFFFFF" stroke="#4E290D" stroke-width="2.6"/><polygon points="0,-8 7,-2 4,7 -4,7 -7,-2" fill="#334155"/><line x1="0" y1="-8" x2="0" y2="-19" stroke="#334155" stroke-width="1.8"/><line x1="7" y1="-2" x2="18" y2="-6" stroke="#334155" stroke-width="1.8"/><line x1="-7" y1="-2" x2="-18" y2="-6" stroke="#334155" stroke-width="1.8"/>`;
      };

      const renderStack = () => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        const b0 = byId.get(vState.layers[0]);
        const b1 = byId.get(vState.layers[1]);
        const b2 = byId.get(vState.layers[2]);
        const floorY = 166;
        const y0 = floorY - b0.h / 2;
        const y1 = y0 - b0.h / 2 - b1.h / 2;
        const y2 = y1 - b1.h / 2 - b2.h / 2;
        const slotNames = ['① 最下面（底座）', '② 中間層', '③ 最上面'];

        container.innerHTML = `
          <div class="w-full space-y-2 text-center">
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2.5 space-y-1.5">
              <svg viewBox="0 0 300 184" class="w-full max-w-[330px] h-auto mx-auto rounded-xl bg-gradient-to-b from-[#FFF7ED] to-[#FEF3C7]">
                <rect x="0" y="${floorY}" width="300" height="18" fill="#D98A2B"/>
                <line x1="0" y1="${floorY}" x2="300" y2="${floorY}" stroke="#7A3B08" stroke-width="3"/>
                <!-- 三層積木（初始停在桌上準備位置或已疊好位置） -->
                <g data-st-b0 transform="translate(150,${y0})">${blockSvg(b0.id)}</g>
                <g data-st-b1 transform="translate(150,${y1})">${blockSvg(b1.id)}</g>
                <g data-st-b2 transform="translate(150,${y2})">${blockSvg(b2.id)}</g>
                <text data-st-boom x="150" y="54" text-anchor="middle" fill="#DC2626" font-size="22" font-weight="900" opacity="0">💥 垮掉啦！</text>
                <text data-st-yay  x="150" y="30" text-anchor="middle" fill="#059669" font-size="16" font-weight="900" opacity="0">✨ 穩穩站住囉！✨</text>
              </svg>
              <div data-st-msg class="text-xs sm:text-sm font-black text-[#6E4014] min-h-[2.4em] flex items-center justify-center">
                ${vState.towerBuiltStable
                  ? '🎉 你已經成功疊出穩穩不會垮掉的三層高塔囉！'
                  : '先按「🏗️ 開始往上疊！」看看會不會垮掉，再換掉會滾動的底座試試！'}
              </div>
            </div>

            ${!vState.solved ? `
              <!-- 選層與選積木 -->
              <div class="bg-[#FFF8E6] border-2 border-[#EED29A] rounded-2xl p-2 space-y-2">
                <div class="grid grid-cols-3 gap-1.5">
                  ${[0, 1, 2].map(idx => {
                    const b = byId.get(vState.layers[idx]);
                    const sel = vState.activeSlot === idx;
                    return `
                      <button type="button" data-st-slot="${idx}" class="rounded-xl border-2 p-1.5 text-center cursor-pointer transition ${
                        sel ? 'bg-amber-100 border-[#D97706] ring-2 ring-amber-300' : 'bg-white border-[#DFC59A]'
                      }">
                        <div class="text-[11px] font-black text-[#8A5A32]">${slotNames[idx]}</div>
                        <div class="text-xs sm:text-sm font-black text-[#4A2002]">${b.label}</div>
                      </button>
                    `;
                  }).join('')}
                </div>
                <div class="flex justify-center gap-1.5 flex-wrap">
                  ${blockOpts.map(b => `
                    <button type="button" data-st-pick="${b.id}" class="${vState.layers[vState.activeSlot] === b.id ? 'btn-amber-3d' : 'btn-cream'} px-2.5 py-1 rounded-full text-xs font-black cursor-pointer">
                      ${b.label}
                    </button>
                  `).join('')}
                </div>
              </div>
              <button type="button" data-st-run class="btn-green-3d px-6 py-2 rounded-full text-sm font-black cursor-pointer">
                🏗️ 開始往上疊！（測試會不會垮掉）
              </button>
            ` : ''}
          </div>
        `;

        if (vState.solved) return;

        container.querySelectorAll('[data-st-slot]').forEach(btn => {
          btn.addEventListener('click', () => {
            MathKit.SoundFX.click();
            vState.activeSlot = Number(btn.dataset.stSlot);
            renderStack();
          });
        });
        container.querySelectorAll('[data-st-pick]').forEach(btn => {
          btn.addEventListener('click', () => {
            MathKit.SoundFX.click();
            vState.layers[vState.activeSlot] = btn.dataset.stPick;
            vState.towerBuiltStable = false;
            renderStack();
          });
        });

        container.querySelector('[data-st-run]').addEventListener('click', () => {
          MathKit.SoundFX.click();
          if (rafId) cancelAnimationFrame(rafId);
          const el0 = container.querySelector('[data-st-b0]');
          const el1 = container.querySelector('[data-st-b1]');
          const el2 = container.querySelector('[data-st-b2]');
          const boomEl = container.querySelector('[data-st-boom]');
          const yayEl = container.querySelector('[data-st-yay]');
          const msgEl = container.querySelector('[data-st-msg]');

          // 判斷是否穩固：第 1 層（底座）與第 2 層（中間）必須是有平平的面的形體（不能是球！）
          const unstable = !b0.flatTop || !b1.flatTop;
          const dur = unstable ? 2800 : 1800;
          const startTs = performance.now();
          boomEl.setAttribute('opacity', '0');
          yayEl.setAttribute('opacity', '0');
          msgEl.textContent = '🏗️ 一層一層慢慢往上疊…看看穩不穩！';
          msgEl.className = 'text-xs sm:text-sm font-black text-amber-800 min-h-[2.4em] flex items-center justify-center';

          const step = (now) => {
            if (!container.isConnected) return;
            const t = Math.min(1, (now - startTs) / dur);

            // 0..0.48：三層依序從上方降落到位
            const drop = (u) => {
              const c = Math.max(0, Math.min(1, u));
              return 1 - Math.pow(1 - c, 3);
            };
            const d0 = drop(t / 0.16);
            const d1 = drop((t - 0.16) / 0.16);
            const d2 = drop((t - 0.32) / 0.16);

            let x0 = 150, curY0 = -30 + (y0 + 30) * d0, r0 = 0;
            let x1 = 150, curY1 = -40 + (y1 + 40) * d1, r1 = 0;
            let x2 = 150, curY2 = -40 + (y2 + 40) * d2, r2 = 0;

            if (unstable && t > 0.48) {
              const u = (t - 0.48) / 0.52;
              if (u < 0.45) {
                // 左右劇烈搖晃警告！
                const w = u / 0.45;
                const sway = Math.sin(w * Math.PI * 5) * (4 + w * 14);
                if (!b0.flatTop) {
                  x0 = 150 - sway * 0.45;
                  r0 = -sway * 2;
                  x1 = 150 + sway * 0.7;
                  r1 = sway * 1.1;
                  x2 = 150 + sway * 1.2;
                  r2 = sway * 1.5;
                } else {
                  // 中間層是球：中間與最上層劇烈搖晃！
                  x1 = 150 - sway * 0.35;
                  r1 = -sway * 2;
                  x2 = 150 + sway * 1.3;
                  r2 = sway * 1.8;
                }
              } else {
                // 碰一聲垮掉摔散！
                const c = (u - 0.45) / 0.55;
                const ec = c * c;
                boomEl.setAttribute('opacity', Math.min(1, c * 2.5).toFixed(2));
                if (!b0.flatTop) {
                  // 底座球向左滾走，中層與上層向右翻倒落地！
                  x0 = 150 - 78 * ec;
                  curY0 = y0;
                  r0 = -320 * ec;
                  x1 = 150 + 52 * ec;
                  curY1 = y1 + (floorY - b1.h / 2 - y1) * ec;
                  r1 = 78 * ec;
                  x2 = 150 + 96 * ec;
                  curY2 = y2 + (floorY - b2.h / 2 - y2) * ec;
                  r2 = 135 * ec;
                } else {
                  // 中間球滾落左邊，最上層翻摔右邊！
                  x1 = 150 - 74 * ec;
                  curY1 = y1 + (floorY - b1.h / 2 - y1) * ec;
                  r1 = -260 * ec;
                  x2 = 150 + 72 * ec;
                  curY2 = y2 + (floorY - b2.h / 2 - y2) * ec;
                  r2 = 115 * ec;
                }
              }
            }

            el0.setAttribute('transform', `translate(${x0.toFixed(1)},${curY0.toFixed(1)}) rotate(${r0.toFixed(1)})`);
            el1.setAttribute('transform', `translate(${x1.toFixed(1)},${curY1.toFixed(1)}) rotate(${r1.toFixed(1)})`);
            el2.setAttribute('transform', `translate(${x2.toFixed(1)},${curY2.toFixed(1)}) rotate(${r2.toFixed(1)})`);

            if (t < 1) {
              rafId = requestAnimationFrame(step);
            } else {
              rafId = null;
              if (unstable) {
                vState.towerBuiltStable = false;
                msgEl.textContent = '💥 哎呀！高塔垮掉啦！「⚽ 足球」只有彎曲的面，放在下面或中間撐不住喔！換成有平平的面的積木再試試！';
                msgEl.className = 'text-xs sm:text-sm font-black text-rose-600 min-h-[2.4em] flex items-center justify-center';
                MathKit.SoundFX.wrong();
              } else {
                vState.towerBuiltStable = true;
                yayEl.setAttribute('opacity', '1');
                msgEl.textContent = '🎉 成功！三層高塔穩穩站住不會垮掉！按下方「🏗️ 確認穩固高塔！」過關！';
                msgEl.className = 'text-xs sm:text-sm font-black text-emerald-700 min-h-[2.4em] flex items-center justify-center';
                MathKit.SoundFX.pop(5);
              }
            }
          };
          rafId = requestAnimationFrame(step);
        });
      };
      renderStack();
    }
  }

  function renderSolidSort(container, cfg, vState) {
    const items = cfg.items || [];
    const bins = cfg.bins || [];
    if (!vState.placed || typeof vState.placed !== 'object') {
      vState.placed = {};
      if (vState.solved) items.forEach(it => { vState.placed[it.id] = it.bin; });
    }
    if (!vState.wrongIds) vState.wrongIds = [];
    const pickNext = () => {
      const nxt = items.find(it => !vState.placed[it.id]);
      return nxt ? nxt.id : null;
    };
    if (!vState.activeItemId || vState.placed[vState.activeItemId]) vState.activeItemId = pickNext();

    const draw = () => {
      const unplaced = items.filter(it => !vState.placed[it.id]);
      if (!vState.activeItemId || vState.placed[vState.activeItemId]) {
        vState.activeItemId = unplaced.length ? unplaced[0].id : null;
      }
      const wrongSet = new Set(vState.wrongIds || []);
      container.innerHTML = `
        <div class="w-full space-y-2.5">
          ${!vState.solved ? `
            <div class="bg-[#FFF8E6] border-2 border-[#EED29A] rounded-2xl p-2.5">
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="text-xs font-black text-[#7A3B08]">
                  ${unplaced.length ? '👆 ① 選一件生活物品 → ② 點下方對應的分類籃！' : '🎉 全部放進籃子了！點下方「✅ 確認分類！」檢查！'}
                </span>
                <button type="button" data-sld-reset class="px-2.5 py-0.5 rounded-full bg-white border border-[#DFC59A] text-xs font-black text-[#7A3B08] cursor-pointer">🔄 重分</button>
              </div>
              <div class="flex flex-wrap justify-center gap-2">
                ${items.map(it => {
                  const isPlaced = !!vState.placed[it.id];
                  const isSel = vState.activeItemId === it.id;
                  return `
                    <button type="button" data-sld-item="${it.id}" ${isPlaced ? 'disabled' : ''}
                      class="rounded-2xl border-2 p-1.5 flex flex-col items-center gap-0.5 transition ${
                        isPlaced
                          ? 'bg-stone-100 border-stone-200 opacity-30 cursor-default'
                          : isSel
                            ? 'bg-amber-50 border-[#D97706] ring-2 ring-amber-300 scale-105 cursor-pointer'
                            : 'bg-white border-[#D6B98C] cursor-pointer'
                      }">
                      ${SOLID_ITEM_SVG[it.art] || ''}
                      <span class="text-xs font-black text-[#4A2002]">${it.label}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          <div class="grid ${bins.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3'} gap-2">
            ${bins.map(b => {
              const inside = items.filter(it => vState.placed[it.id] === b.id);
              return `
                <div data-sld-bin="${b.id}" class="rounded-2xl border-[2.5px] p-2 min-h-[104px] flex flex-col gap-1.5 transition ${
                  !vState.solved && vState.activeItemId
                    ? 'bg-white border-[#C99D63] hover:border-[#D97706] cursor-pointer'
                    : 'bg-[#FFFDF7] border-[#E5CFA8]'
                }">
                  <div class="text-center rounded-xl px-2 py-1 text-xs sm:text-sm font-black" style="background:${b.bg || '#FEF3C7'};color:#4A2002">
                    ${b.label}
                  </div>
                  <div class="flex flex-wrap justify-center gap-1.5 my-auto">
                    ${inside.length
                      ? inside.map(it => `
                          <button type="button" data-sld-remove="${it.id}" ${vState.solved ? 'disabled' : ''}
                            class="rounded-xl border-2 px-1.5 py-0.5 flex flex-col items-center cursor-pointer ${wrongSet.has(it.id) ? 'border-rose-500 bg-rose-50' : 'border-emerald-300 bg-emerald-50/40'}">
                            <div class="scale-75 -my-1.5">${SOLID_ITEM_SVG[it.art] || ''}</div>
                            <span class="text-[11px] font-black text-[#4A2002]">${it.label}</span>
                          </button>
                        `).join('')
                      : `<span class="text-[11px] font-bold text-[#B08A60]">點這裡放入</span>`
                    }
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      if (vState.solved) return;

      container.querySelectorAll('[data-sld-item]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.activeItemId = btn.dataset.sldItem;
          draw();
        });
      });
      container.querySelectorAll('[data-sld-bin]').forEach(binEl => {
        binEl.addEventListener('click', (e) => {
          if (e.target.closest('[data-sld-remove]')) return;
          if (!vState.activeItemId) return;
          MathKit.SoundFX.click();
          vState.placed[vState.activeItemId] = binEl.dataset.sldBin;
          vState.wrongIds = [];
          vState.activeItemId = pickNext();
          draw();
        });
      });
      container.querySelectorAll('[data-sld-remove]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          MathKit.SoundFX.click();
          const id = btn.dataset.sldRemove;
          delete vState.placed[id];
          vState.activeItemId = id;
          vState.wrongIds = [];
          draw();
        });
      });
      const rBtn = container.querySelector('[data-sld-reset]');
      if (rBtn) {
        rBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.placed = {};
          vState.wrongIds = [];
          vState.activeItemId = items[0] ? items[0].id : null;
          draw();
        });
      }
    };
    draw();
  }

  /* =====================================================================
     14I. 低年級「正方體與長方體（骨架、翻動數面、3D 展開圖、找對面與骰子規則）」(cube_lab)
     ===================================================================== */
  function renderCubeLab(container, cfg, vState) {
    const mode = cfg.mode || 'types';

    // 共用 3D 投影與旋轉工具
    const rot3D = (p, rx, ry) => {
      const cy = Math.cos(ry), sy = Math.sin(ry);
      const x1 = p[0] * cy + p[2] * sy;
      const z1 = -p[0] * sy + p[2] * cy;
      const cx = Math.cos(rx), sx = Math.sin(rx);
      const y2 = p[1] * cx - z1 * sx;
      const z2 = p[1] * sx + z1 * cx;
      return [x1, y2, z2];
    };
    const proj3D = (p, cx, cy, scale) => {
      const d = 380;
      const f = (d / (d - p[2])) * (scale || 1);
      return [cx + p[0] * f, cy + p[1] * f, p[2]];
    };

    // 共用：依樹狀展開結構計算任意折疊角度 (0°=平面展開圖, 90°=密合 3D 立體) 的 6 個面 3D 頂點
    const foldNetFaces = (tree, thetaDeg) => {
      const th = thetaDeg * Math.PI / 180;
      const c = Math.cos(th), s = Math.sin(th);
      const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
      const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
      const lin = (O, ux, uy, uz, x, y, z) => add(O, add(mul(ux, x), add(mul(uy, y), mul(uz, z))));
      const faces = [];
      const walk = (node, O, ux, uy, uz) => {
        const hw = node.w / 2, hh = node.h / 2;
        const corners = [
          lin(O, ux, uy, uz, -hw, -hh, 0),
          lin(O, ux, uy, uz,  hw, -hh, 0),
          lin(O, ux, uy, uz,  hw,  hh, 0),
          lin(O, ux, uy, uz, -hw,  hh, 0)
        ];
        faces.push({ node, center: O, ux, uy, uz, corners });
        for (const ch of (node.children || [])) {
          let nO, nUx = ux, nUy = uy, nUz = uz;
          if (ch.dir === 'right') {
            const H = lin(O, ux, uy, uz, node.w / 2, 0, 0);
            nUx = add(mul(ux, c), mul(uz, s));
            nUz = add(mul(ux, -s), mul(uz, c));
            nO = add(H, mul(nUx, ch.w / 2));
          } else if (ch.dir === 'left') {
            const H = lin(O, ux, uy, uz, -node.w / 2, 0, 0);
            nUx = add(mul(ux, c), mul(uz, -s));
            nUz = add(mul(ux, s), mul(uz, c));
            nO = add(H, mul(nUx, -ch.w / 2));
          } else if (ch.dir === 'bottom') {
            const H = lin(O, ux, uy, uz, 0, node.h / 2, 0);
            nUy = add(mul(uy, c), mul(uz, s));
            nUz = add(mul(uy, -s), mul(uz, c));
            nO = add(H, mul(nUy, ch.h / 2));
          } else if (ch.dir === 'top') {
            const H = lin(O, ux, uy, uz, 0, -node.h / 2, 0);
            nUy = add(mul(uy, c), mul(uz, -s));
            nUz = add(mul(uy, s), mul(uz, c));
            nO = add(H, mul(nUy, -ch.h / 2));
          }
          walk(ch, nO, nUx, nUy, nUz);
        }
      };
      walk(tree, [0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
      // 自動把整體幾何中心置中於 (0,0,0)
      let sx = 0, sy = 0, sz = 0;
      faces.forEach(f => { sx += f.center[0]; sy += f.center[1]; sz += f.center[2]; });
      const mx = sx / faces.length, my = sy / faces.length, mz = sz / faces.length;
      faces.forEach(f => {
        f.center = [f.center[0] - mx, f.center[1] - my, f.center[2] - mz];
        f.corners = f.corners.map(pt => [pt[0] - mx, pt[1] - my, pt[2] - mz]);
      });
      return faces;
    };

    // 共用：繪製 1~6 骰子點數（在面中心附近以相對座標渲染，支援 3D 透視投影！）
    const PIP_COORDS = {
      1: [[0, 0]],
      2: [[-0.28, -0.28], [0.28, 0.28]],
      3: [[-0.28, -0.28], [0, 0], [0.28, 0.28]],
      4: [[-0.28, -0.28], [0.28, -0.28], [-0.28, 0.28], [0.28, 0.28]],
      5: [[-0.28, -0.28], [0.28, -0.28], [0, 0], [-0.28, 0.28], [0.28, 0.28]],
      6: [[-0.28, -0.30], [0.28, -0.30], [-0.28, 0], [0.28, 0], [-0.28, 0.30], [0.28, 0.30]]
    };

    const renderPips3D = (face, val, rx, ry, cx, cy, scale) => {
      const coords = PIP_COORDS[val] || [];
      const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
      const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
      return coords.map(([u, v]) => {
        const p3 = add(face.center, add(mul(face.ux, u * face.node.w), mul(face.uy, v * face.node.h)));
        const r3 = rot3D(p3, rx, ry);
        const p2 = proj3D(r3, cx, cy, scale);
        const col = (val === 1 || val === 4) ? '#DC2626' : '#1E293B';
        return `<circle cx="${p2[0].toFixed(1)}" cy="${p2[1].toFixed(1)}" r="${val === 1 ? 5.2 : 3.4}" fill="${col}" pointer-events="none"/>`;
      }).join('');
    };

    // ① 正方體 vs 兩種長方體認識 (types)
    if (mode === 'types') {
      if (!vState.typeTab) vState.typeTab = 'cuboid2';
      const specs = {
        cube:    { name: '正方體',               dims: [52, 52, 52], colors: ['#FDE68A', '#FDE68A', '#FDE68A', '#FDE68A', '#FDE68A', '#FDE68A'], desc: '6 個面全部都是「一樣大的正方形」，12 條邊一樣長！', badges: ['🟨 6 個正方形（全部一樣大）'] },
        cuboid1: { name: '長方體①（3 組長方形）', dims: [78, 52, 34], colors: ['#FDE68A', '#FDE68A', '#BAE6FD', '#BAE6FD', '#FBCFE8', '#FBCFE8'], desc: '6 個面全部都是長方形！上下、前後、左右分成「3 組相對一樣大的長方形」！', badges: ['🟨 上下 2 個', '🟦 前後 2 個', '🩷 左右 2 個'] },
        cuboid2: { name: '長方體②（2 正方＋4 長方）', dims: [82, 42, 42], colors: ['#BAE6FD', '#BAE6FD', '#BAE6FD', '#BAE6FD', '#86EFAC', '#86EFAC'], desc: '像長條餅乾盒！左右兩頭是「2 個一樣大的正方形」，中間一圈是「4 個一樣大的長方形」！', badges: ['🟩 2 個正方形（左右）', '🟦 4 個長方形（圍一圈）'] }
      };

      const renderBoxSvg = (sp, ry, rx) => {
        const [lx, ly, lz] = sp.dims;
        const hx = lx / 2, hy = ly / 2, hz = lz / 2;
        const V = [
          [-hx,-hy,-hz],[hx,-hy,-hz],[hx,hy,-hz],[-hx,hy,-hz],
          [-hx,-hy, hz],[hx,-hy, hz],[hx,hy, hz],[-hx,hy, hz]
        ];
        const F = [
          { idx:[0,1,2,3], c: sp.colors[0] }, // back
          { idx:[4,5,6,7], c: sp.colors[1] }, // front
          { idx:[0,1,5,4], c: sp.colors[2] }, // top
          { idx:[3,2,6,7], c: sp.colors[3] }, // bottom
          { idx:[0,3,7,4], c: sp.colors[4] }, // left
          { idx:[1,2,6,5], c: sp.colors[5] }  // right
        ];
        const rv = V.map(p => rot3D(p, rx, ry));
        const pv = rv.map(p => proj3D(p, 96, 68, 1.04));
        const sorted = F.map(f => {
          const z = f.idx.reduce((s, i) => s + rv[i][2], 0) / 4;
          return { ...f, z };
        }).sort((a, b) => a.z - b.z);
        return sorted.map(f => {
          const pts = f.idx.map(i => `${pv[i][0].toFixed(1)},${pv[i][1].toFixed(1)}`).join(' ');
          return `<polygon points="${pts}" fill="${f.c}" stroke="#4E290D" stroke-width="2.6" stroke-linejoin="round"/>`;
        }).join('');
      };

      if (typeof vState.typeRot !== 'number') vState.typeRot = 0.62;
      if (typeof vState.typeRx !== 'number') vState.typeRx = -0.45;
      let spinRaf = null;
      let spinning = false;

      const draw = () => {
        if (spinRaf) { cancelAnimationFrame(spinRaf); spinRaf = null; spinning = false; }
        const sp = specs[vState.typeTab] || specs.cuboid2;
        container.innerHTML = `
          <div class="w-full space-y-2">
            <div class="flex justify-center gap-1.5 flex-wrap">
              ${Object.entries(specs).map(([k, v]) => `
                <button type="button" data-ct-tab="${k}" class="${vState.typeTab === k ? 'btn-amber-3d' : 'btn-cream'} px-2.5 py-1 rounded-full text-xs font-black cursor-pointer">${v.name}</button>
              `).join('')}
            </div>
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <div class="flex flex-col items-center gap-1.5 shrink-0 select-none">
                <svg data-ct-svg viewBox="0 0 192 136" class="w-48 h-36 touch-none cursor-grab active:cursor-grabbing">${renderBoxSvg(sp, vState.typeRot, vState.typeRx)}</svg>
                <div class="flex items-center justify-center gap-1.5 flex-wrap">
                  <button type="button" data-ct-spin class="btn-amber-3d px-3 py-1 rounded-full text-xs font-black cursor-pointer">🔄 360° 翻轉看全部</button>
                  <button type="button" data-ct-flip class="btn-cream px-2.5 py-1 rounded-full text-xs font-black cursor-pointer">↕️ 翻看下面</button>
                </div>
              </div>
              <div class="text-left space-y-1.5">
                <div class="text-base font-black text-[#4A2002]">${sp.name}</div>
                <div class="text-xs sm:text-sm font-bold text-[#6E4014] leading-snug">${sp.desc}</div>
                <div class="flex flex-wrap gap-1">
                  ${sp.badges.map(b => `<span class="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-300 text-xs font-black text-[#5C3310]">${b}</span>`).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
        const svgEl = container.querySelector('[data-ct-svg]');
        const spinBtn = container.querySelector('[data-ct-spin]');
        const flipBtn = container.querySelector('[data-ct-flip]');

        const stopSpin = () => {
          spinning = false;
          if (spinRaf) { cancelAnimationFrame(spinRaf); spinRaf = null; }
          if (spinBtn) spinBtn.textContent = '🔄 360° 翻轉看全部';
        };

        const startSpin = () => {
          if (spinRaf) cancelAnimationFrame(spinRaf);
          spinning = true;
          spinBtn.textContent = '⏸ 暫停翻轉';
          const startRy = vState.typeRot;
          const startRx = vState.typeRx;
          const t0 = performance.now();
          const dur = 4800; // 完整 360° 水平旋轉＋上下大角度翻轉（-0.65 到 +1.05 rad），上、下、前、後、左、右 6 個面全部清楚看到！
          const step = (now) => {
            if (!container.isConnected || !spinning) return;
            const u = Math.min(1, (now - t0) / dur);
            vState.typeRot = startRy + u * Math.PI * 2;
            // 前半段抬起翻出「底面」(rx > 0)，後半段再翻回看「頂面」(rx < 0)
            vState.typeRx = startRx + Math.sin(u * Math.PI * 2) * 1.15;
            svgEl.innerHTML = renderBoxSvg(sp, vState.typeRot, vState.typeRx);
            if (u < 1) {
              spinRaf = requestAnimationFrame(step);
            } else {
              vState.typeRot = startRy;
              vState.typeRx = startRx;
              svgEl.innerHTML = renderBoxSvg(sp, vState.typeRot, vState.typeRx);
              stopSpin();
            }
          };
          spinRaf = requestAnimationFrame(step);
        };

        // 一鍵平滑翻到底面／翻回上面，方便靜態仔細看下面的面！
        flipBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          stopSpin();
          const fromRx = vState.typeRx;
          const toRx = fromRx < 0.1 ? 0.92 : -0.45;
          flipBtn.textContent = toRx > 0 ? '↕️ 翻回上面' : '↕️ 翻看下面';
          const t0 = performance.now(), dur = 750;
          const step = (now) => {
            if (!container.isConnected) return;
            const u = Math.min(1, (now - t0) / dur);
            const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
            vState.typeRx = fromRx + (toRx - fromRx) * e;
            svgEl.innerHTML = renderBoxSvg(sp, vState.typeRot, vState.typeRx);
            if (u < 1) spinRaf = requestAnimationFrame(step);
            else spinRaf = null;
          };
          spinRaf = requestAnimationFrame(step);
        });

        // 支援手指／滑鼠 360° 自由拖曳翻轉立體形體
        let drag = false, lx = 0, ly = 0;
        svgEl.addEventListener('pointerdown', (e) => {
          stopSpin();
          drag = true; lx = e.clientX; ly = e.clientY;
          try { svgEl.setPointerCapture(e.pointerId); } catch {}
        });
        svgEl.addEventListener('pointermove', (e) => {
          if (!drag) return;
          vState.typeRot += (e.clientX - lx) * 0.022;
          vState.typeRx += (e.clientY - ly) * 0.022;
          lx = e.clientX; ly = e.clientY;
          svgEl.innerHTML = renderBoxSvg(sp, vState.typeRot, vState.typeRx);
        });
        const endDrag = () => { drag = false; };
        svgEl.addEventListener('pointerup', endDrag);
        svgEl.addEventListener('pointercancel', endDrag);

        container.querySelectorAll('[data-ct-tab]').forEach(b => b.addEventListener('click', () => {
          MathKit.SoundFX.click();
          stopSpin();
          vState.typeTab = b.dataset.ctTab;
          draw();
        }));
        spinBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          if (spinning) stopSpin();
          else startSpin();
        });
      };
      draw();
      return;
    }

    // ② 透視骨架圖：點數 8 個頂點與 12 條邊 (skeleton)
    if (mode === 'skeleton') {
      const focus = cfg.focus || 'vertices'; // 'vertices' | 'edges'
      if (!Array.isArray(vState.litV)) vState.litV = [];
      if (!Array.isArray(vState.litE)) vState.litE = [];
      if (typeof vState.skRy !== 'number') vState.skRy = 0.55;
      if (vState.colorByAxis === undefined) vState.colorByAxis = false;

      const hx = 56, hy = 40, hz = 36;
      const V = [
        [-hx,-hy,-hz],[hx,-hy,-hz],[hx,-hy,hz],[-hx,-hy,hz], // 上面 4 個頂點 (0..3)
        [-hx, hy,-hz],[hx, hy,-hz],[hx, hy,hz],[-hx, hy,hz]  // 下面 4 個頂點 (4..7)
      ];
      const E = [
        [0,1,'x'],[2,3,'x'],[4,5,'x'],[6,7,'x'], // 4 條「長」邊 (紅)
        [0,3,'z'],[1,2,'z'],[4,7,'z'],[5,6,'z'], // 4 條「寬」邊 (藍)
        [0,4,'y'],[1,5,'y'],[2,6,'y'],[3,7,'y']  // 4 條「高」邊 (綠)
      ];
      const axisCol = { x: '#EF4444', z: '#2563EB', y: '#16A34A' };

      const draw = () => {
        const rx = -0.36;
        const rv = V.map(p => rot3D(p, rx, vState.skRy));
        const pv = rv.map(p => proj3D(p, 130, 82, 1.05));

        const edgesSvg = E.map(([a, b, ax], idx) => {
          const lit = vState.litE.includes(idx);
          const col = vState.colorByAxis ? axisCol[ax] : (lit ? '#D97706' : '#94A3B8');
          const sw = (focus === 'edges' && lit) || vState.colorByAxis ? 5 : 3.2;
          return `
            <g data-sk-e="${idx}" style="cursor:${focus === 'edges' ? 'pointer' : 'default'}">
              <line x1="${pv[a][0].toFixed(1)}" y1="${pv[a][1].toFixed(1)}" x2="${pv[b][0].toFixed(1)}" y2="${pv[b][1].toFixed(1)}" stroke="transparent" stroke-width="14"/>
              <line x1="${pv[a][0].toFixed(1)}" y1="${pv[a][1].toFixed(1)}" x2="${pv[b][0].toFixed(1)}" y2="${pv[b][1].toFixed(1)}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>
            </g>
          `;
        }).join('');

        const vertsSvg = pv.map((p, idx) => {
          const lit = vState.litV.includes(idx);
          const num = vState.litV.indexOf(idx) + 1;
          const r = focus === 'vertices' ? (lit ? 11 : 8.5) : 5;
          const fill = focus === 'vertices' ? (lit ? '#F59E0B' : '#FFFDF7') : '#4E290D';
          return `
            <g data-sk-v="${idx}" style="cursor:${focus === 'vertices' ? 'pointer' : 'default'}">
              <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${fill}" stroke="#7A3B08" stroke-width="2.5"/>
              ${focus === 'vertices' && lit ? `<text x="${p[0].toFixed(1)}" y="${(p[1] + 4).toFixed(1)}" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="900" pointer-events="none">${num}</text>` : ''}
            </g>
          `;
        }).join('');

        container.innerHTML = `
          <div class="w-full flex flex-col items-center gap-2">
            <div class="text-xs font-black text-[#7A3B08]">
              ${focus === 'vertices'
                ? `👆 點骨架上的圓點數數看有幾個頂點！（已點亮 ${vState.litV.length} / 8 個）`
                : `👆 點骨架上的每一根棒子數數看有幾條邊！（已點亮 ${vState.litE.length} / 12 條）`}
            </div>
            <svg viewBox="0 0 260 164" class="w-full max-w-[290px] bg-white rounded-2xl border-2 border-[#EED29A] select-none">
              ${edgesSvg}
              ${vertsSvg}
            </svg>
            <div class="flex flex-wrap justify-center gap-1.5">
              <button type="button" data-sk-rot="-0.45" class="btn-cream px-3 py-1 rounded-full text-xs font-black cursor-pointer">◀ 左轉骨架</button>
              <button type="button" data-sk-rot="0.45" class="btn-cream px-3 py-1 rounded-full text-xs font-black cursor-pointer">右轉骨架 ▶</button>
              ${focus === 'edges' ? `<button type="button" data-sk-axis class="${vState.colorByAxis ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1 rounded-full text-xs font-black cursor-pointer">🌈 按長寬高分色（4＋4＋4）</button>` : ''}
              <button type="button" data-sk-all class="btn-cream px-3 py-1 rounded-full text-xs font-black cursor-pointer">✨ 全部點亮</button>
            </div>
          </div>
        `;

        container.querySelectorAll('[data-sk-rot]').forEach(b => b.addEventListener('click', () => { MathKit.SoundFX.click(); vState.skRy += Number(b.dataset.skRot); draw(); }));
        const axBtn = container.querySelector('[data-sk-axis]');
        if (axBtn) axBtn.addEventListener('click', () => { MathKit.SoundFX.click(); vState.colorByAxis = !vState.colorByAxis; draw(); });
        container.querySelector('[data-sk-all]').addEventListener('click', () => {
          MathKit.SoundFX.pop(3);
          if (focus === 'vertices') vState.litV = [0,1,2,3,4,5,6,7];
          else vState.litE = [0,1,2,3,4,5,6,7,8,9,10,11];
          draw();
        });
        if (focus === 'vertices') {
          container.querySelectorAll('[data-sk-v]').forEach(g => g.addEventListener('click', () => {
            MathKit.SoundFX.click();
            const i = Number(g.getAttribute('data-sk-v'));
            const pos = vState.litV.indexOf(i);
            if (pos >= 0) vState.litV.splice(pos, 1);
            else vState.litV.push(i);
            draw();
          }));
        } else {
          container.querySelectorAll('[data-sk-e]').forEach(g => g.addEventListener('click', () => {
            MathKit.SoundFX.click();
            const i = Number(g.getAttribute('data-sk-e'));
            const pos = vState.litE.indexOf(i);
            if (pos >= 0) vState.litE.splice(pos, 1);
            else vState.litE.push(i);
            draw();
          }));
        }
      };
      draw();
      return;
    }

    // ③ 可自由翻動的 3D 立體圖：翻轉點面數算 6 個面 (spin_faces)
    if (mode === 'spin_faces') {
      if (!Array.isArray(vState.markedFaces)) vState.markedFaces = [];
      if (typeof vState.spRx !== 'number') vState.spRx = -0.45;
      if (typeof vState.spRy !== 'number') vState.spRy = 0.58;

      const hx = 46, hy = 46, hz = 46;
      const V = [
        [-hx,-hy,-hz],[hx,-hy,-hz],[hx,hy,-hz],[-hx,hy,-hz],
        [-hx,-hy, hz],[hx,-hy, hz],[hx,hy, hz],[-hx,hy, hz]
      ];
      const FACES = [
        { id: 'front',  name: '前面', idx: [4,5,6,7], fill: '#FDE68A' },
        { id: 'back',   name: '後面', idx: [1,0,3,2], fill: '#FED7AA' },
        { id: 'top',    name: '上面', idx: [0,1,5,4], fill: '#BAE6FD' },
        { id: 'bottom', name: '下面', idx: [7,6,2,3], fill: '#DDD6FE' },
        { id: 'left',   name: '左面', idx: [0,4,7,3], fill: '#BBF7D0' },
        { id: 'right',  name: '右面', idx: [5,1,2,6], fill: '#FBCFE8' }
      ];

      const draw = () => {
        const rv = V.map(p => rot3D(p, vState.spRx, vState.spRy));
        const pv = rv.map(p => proj3D(p, 130, 86, 1.05));
        // 依 z 深度排序且只繪製朝向鏡頭的面（用 2D 叉積或法向量）
        const visible = FACES.map(f => {
          const p0 = pv[f.idx[0]], p1 = pv[f.idx[1]], p2 = pv[f.idx[2]];
          const cross = (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p1[1] - p0[1]) * (p2[0] - p0[0]);
          const z = f.idx.reduce((s, i) => s + rv[i][2], 0) / 4;
          const cx = f.idx.reduce((s, i) => s + pv[i][0], 0) / 4;
          const cy = f.idx.reduce((s, i) => s + pv[i][1], 0) / 4;
          return { ...f, cross, z, cx, cy };
        }).filter(f => f.cross > 0).sort((a, b) => a.z - b.z);

        container.innerHTML = `
          <div class="w-full flex flex-col items-center gap-2">
            <div class="text-xs font-black text-[#7A3B08]">
              👆 按方向鈕或拖曳翻轉立體積木，點擊每個面貼星星數數看！（已找到 ${vState.markedFaces.length} / 6 個面）
            </div>
            <svg data-sp-svg viewBox="0 0 260 172" class="w-full max-w-[290px] bg-white rounded-2xl border-2 border-[#EED29A] select-none" style="touch-action:none;cursor:grab">
              ${visible.map(f => {
                const pts = f.idx.map(i => `${pv[i][0].toFixed(1)},${pv[i][1].toFixed(1)}`).join(' ');
                const mIdx = vState.markedFaces.indexOf(f.id);
                return `
                  <g data-sp-face="${f.id}" style="cursor:pointer">
                    <polygon points="${pts}" fill="${f.fill}" stroke="#4E290D" stroke-width="2.8" stroke-linejoin="round"/>
                    <text x="${f.cx.toFixed(1)}" y="${(f.cy + (mIdx >= 0 ? -4 : 5)).toFixed(1)}" text-anchor="middle" fill="#4E290D" font-size="13" font-weight="900" pointer-events="none">${f.name}</text>
                    ${mIdx >= 0 ? `<text x="${f.cx.toFixed(1)}" y="${(f.cy + 15).toFixed(1)}" text-anchor="middle" fill="#DC2626" font-size="13" font-weight="900" pointer-events="none">⭐ 第 ${mIdx + 1} 面</text>` : ''}
                  </g>
                `;
              }).join('')}
            </svg>
            <div class="flex flex-wrap justify-center gap-1.5">
              <button type="button" data-sp-dir="left"  class="btn-cream px-3 py-1 rounded-full text-xs font-black cursor-pointer">⬅️ 左轉</button>
              <button type="button" data-sp-dir="right" class="btn-cream px-3 py-1 rounded-full text-xs font-black cursor-pointer">➡️ 右轉</button>
              <button type="button" data-sp-dir="up"    class="btn-cream px-3 py-1 rounded-full text-xs font-black cursor-pointer">⬆️ 上翻</button>
              <button type="button" data-sp-dir="down"  class="btn-cream px-3 py-1 rounded-full text-xs font-black cursor-pointer">⬇️ 下翻</button>
            </div>
          </div>
        `;

        container.querySelectorAll('[data-sp-dir]').forEach(b => b.addEventListener('click', () => {
          MathKit.SoundFX.click();
          const d = b.dataset.spDir;
          if (d === 'left') vState.spRy -= 0.7;
          else if (d === 'right') vState.spRy += 0.7;
          else if (d === 'up') vState.spRx -= 0.7;
          else if (d === 'down') vState.spRx += 0.7;
          draw();
        }));

        const svg = container.querySelector('[data-sp-svg]');
        let dragging = false, sx = 0, sy = 0, moved = false;
        svg.addEventListener('pointerdown', (e) => {
          dragging = true; moved = false; sx = e.clientX; sy = e.clientY;
          try { svg.setPointerCapture(e.pointerId); } catch (_) {}
        });
        svg.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          const dx = e.clientX - sx, dy = e.clientY - sy;
          if (Math.abs(dx) + Math.abs(dy) > 5) moved = true;
          if (!moved) return;
          sx = e.clientX; sy = e.clientY;
          vState.spRy += dx * 0.015;
          vState.spRx += dy * 0.015;
          draw();
        });
        svg.addEventListener('pointerup', (e) => {
          if (!dragging) return;
          dragging = false;
          if (!moved) {
            const g = e.target.closest('[data-sp-face]');
            if (g) {
              MathKit.SoundFX.pop(3);
              const fid = g.getAttribute('data-sp-face');
              if (!vState.markedFaces.includes(fid)) vState.markedFaces.push(fid);
              draw();
            }
          }
        });
      };
      draw();
      return;
    }

    // ④ 互動 3D 裁開與展開圖實驗室（由立體 3D → 慢速裁開展開成平面！正方體多種方向＋兩種長方體）(net_unfold)
    if (mode === 'net_unfold') {
      if (!vState.netKey) vState.netKey = 'cube_cross';
      if (typeof vState.unfoldPct !== 'number') vState.unfoldPct = 0; // 0 = 立體積木, 100 = 裁開成平面展開圖
      let rafId = null;

      const S = 40;
      const NETS = {
        cube_cross: {
          name: '正方體・十字型',
          desc: '沿邊剪開成「1-4-1 十字型」，6 個面都是一樣大的正方形！',
          tree: { id:'A', w:S, h:S, fill:'#FDE68A', lbl:'底', children:[
            { id:'B', dir:'top', w:S, h:S, fill:'#BAE6FD', lbl:'後' },
            { id:'C', dir:'left', w:S, h:S, fill:'#BBF7D0', lbl:'左' },
            { id:'D', dir:'right', w:S, h:S, fill:'#BBF7D0', lbl:'右' },
            { id:'E', dir:'bottom', w:S, h:S, fill:'#BAE6FD', lbl:'前', children:[
              { id:'F', dir:'bottom', w:S, h:S, fill:'#FDE68A', lbl:'頂' }
            ]}
          ]}
        },
        cube_stair: {
          name: '正方體・階梯型',
          desc: '換個方向剪開！變成「2-2-2 階梯型」展開圖，摺起來一樣是正方體！',
          tree: { id:'A', w:34, h:34, fill:'#FDE68A', lbl:'1', children:[
            { id:'B', dir:'right', w:34, h:34, fill:'#BAE6FD', lbl:'2', children:[
              { id:'C', dir:'bottom', w:34, h:34, fill:'#BBF7D0', lbl:'3', children:[
                { id:'D', dir:'right', w:34, h:34, fill:'#FDE68A', lbl:'4', children:[
                  { id:'E', dir:'bottom', w:34, h:34, fill:'#BAE6FD', lbl:'5', children:[
                    { id:'F', dir:'right', w:34, h:34, fill:'#BBF7D0', lbl:'6' }
                  ]}
                ]}
              ]}
            ]}
          ]}
        },
        cube_bolt: {
          name: '正方體・3-3 型',
          desc: '分成上下兩排各 3 格的「3-3 型」展開圖，也能完美摺回正方體！',
          tree: { id:'A', w:36, h:36, fill:'#FDE68A', lbl:'1', children:[
            { id:'B', dir:'left', w:36, h:36, fill:'#BAE6FD', lbl:'2', children:[
              { id:'C', dir:'left', w:36, h:36, fill:'#FDE68A', lbl:'3' }
            ]},
            { id:'D', dir:'bottom', w:36, h:36, fill:'#BBF7D0', lbl:'4', children:[
              { id:'E', dir:'right', w:36, h:36, fill:'#BAE6FD', lbl:'5', children:[
                { id:'F', dir:'right', w:36, h:36, fill:'#BBF7D0', lbl:'6' }
              ]}
            ]}
          ]}
        },
        cuboid_3rect: {
          name: '長方體・3 組長方形',
          desc: '展開後清清楚楚看到「黃、藍、粉紅」共 3 組相對一樣大的長方形！',
          tree: { id:'A', w:56, h:38, fill:'#FDE68A', lbl:'大', children:[
            { id:'B', dir:'top', w:56, h:24, fill:'#BAE6FD', lbl:'中' },
            { id:'C', dir:'left', w:24, h:38, fill:'#FBCFE8', lbl:'小' },
            { id:'D', dir:'right', w:24, h:38, fill:'#FBCFE8', lbl:'小' },
            { id:'E', dir:'bottom', w:56, h:24, fill:'#BAE6FD', lbl:'中', children:[
              { id:'F', dir:'bottom', w:56, h:38, fill:'#FDE68A', lbl:'大' }
            ]}
          ]}
        },
        cuboid_2sq4rect: {
          name: '長方體・2 正方＋4 長方',
          desc: '展開後看到左右 2 個綠色正方形，加上中間一排 4 個一樣大的藍色長方形！',
          tree: { id:'A', w:56, h:32, fill:'#BAE6FD', lbl:'長', children:[
            { id:'B', dir:'top', w:56, h:32, fill:'#BAE6FD', lbl:'長' },
            { id:'C', dir:'left', w:32, h:32, fill:'#86EFAC', lbl:'正' },
            { id:'D', dir:'right', w:32, h:32, fill:'#86EFAC', lbl:'正' },
            { id:'E', dir:'bottom', w:56, h:32, fill:'#BAE6FD', lbl:'長', children:[
              { id:'F', dir:'bottom', w:56, h:32, fill:'#BAE6FD', lbl:'長' }
            ]}
          ]}
        }
      };

      const renderFoldSvg = (net, pct) => {
        const theta = (pct / 100) * 90;
        const faces = foldNetFaces(net.tree, theta);
        // 平展開時正視 (rx=-0.08, ry=0)，摺成 3D 時轉向舒適斜視角 (rx=-0.52, ry=0.58)
        const k = pct / 100;
        const rx = -0.05 - 0.50 * k;
        const ry = 0.58 * k;
        const projected = faces.map(f => {
          const rc = f.corners.map(pt => rot3D(pt, rx, ry));
          const pc = rc.map(pt => proj3D(pt, 150, 96, 1.0));
          const z = rc.reduce((s, p) => s + p[2], 0) / 4;
          const rCenter = rot3D(f.center, rx, ry);
          const pCenter = proj3D(rCenter, 150, 96, 1.0);
          return { ...f, pc, z, pCenter };
        }).sort((a, b) => a.z - b.z);

        return projected.map(f => {
          const pts = f.pc.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
          return `
            <polygon points="${pts}" fill="${f.node.fill}" fill-opacity="0.93" stroke="#4E290D" stroke-width="2.2" stroke-linejoin="round"/>
            <text x="${f.pCenter[0].toFixed(1)}" y="${(f.pCenter[1] + 4.5).toFixed(1)}" text-anchor="middle" fill="#4E290D" font-size="11.5" font-weight="900" pointer-events="none">${f.node.lbl || ''}</text>
          `;
        }).join('');
      };

      const draw = () => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        const net = NETS[vState.netKey] || NETS.cube_cross;
        const foldFromUnfold = (u) => 100 - u; // unfold=0 → 立體(fold=100), unfold=100 → 展開平面(fold=0)
        container.innerHTML = `
          <div class="w-full space-y-2 text-center">
            <div class="flex justify-center gap-1 flex-wrap">
              ${Object.entries(NETS).map(([k, v]) => `
                <button type="button" data-nu-tab="${k}" class="${vState.netKey === k ? 'btn-amber-3d' : 'btn-cream'} px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-black cursor-pointer">${v.name}</button>
              `).join('')}
            </div>
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2.5 space-y-1.5">
              <svg data-nu-svg viewBox="0 0 300 192" class="w-full max-w-[330px] h-auto mx-auto select-none">
                ${renderFoldSvg(net, foldFromUnfold(vState.unfoldPct))}
              </svg>
              <div class="text-xs font-bold text-[#6E4014]">${net.desc}</div>
              <div class="flex items-center gap-2 max-w-[250px] mx-auto">
                <span class="text-[11px] font-black text-[#8A5A32]">📦 立體</span>
                <input data-nu-slider type="range" min="0" max="100" value="${Math.round(vState.unfoldPct)}" class="flex-1 accent-[#D97706] cursor-pointer" />
                <span class="text-[11px] font-black text-[#8A5A32]">✂️ 展開</span>
              </div>
            </div>
            <button type="button" data-nu-anim class="btn-green-3d px-5 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              ${vState.unfoldPct < 50 ? '✂️ 慢速裁開成展開圖！' : '📦 慢速摺回立體積木！'}
            </button>
          </div>
        `;

        const svgEl = container.querySelector('[data-nu-svg]');
        const slider = container.querySelector('[data-nu-slider]');
        const animBtn = container.querySelector('[data-nu-anim]');

        container.querySelectorAll('[data-nu-tab]').forEach(b => b.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.netKey = b.dataset.nuTab;
          vState.unfoldPct = 0; // 切換形狀時先呈現完整立體，方便再次體驗由立體裁開成平面！
          draw();
        }));
        slider.addEventListener('input', () => {
          if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
          vState.unfoldPct = Number(slider.value);
          svgEl.innerHTML = renderFoldSvg(net, foldFromUnfold(vState.unfoldPct));
          animBtn.textContent = vState.unfoldPct < 50 ? '✂️ 慢速裁開成展開圖！' : '📦 慢速摺回立體積木！';
        });
        animBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          if (rafId) cancelAnimationFrame(rafId);
          const from = vState.unfoldPct;
          const to = from < 50 ? 100 : 0; // 預設 0(立體) → 100(平面展開圖)！
          const startTs = performance.now();
          const dur = 2200;
          const step = (now) => {
            if (!container.isConnected) return;
            const u = Math.min(1, (now - startTs) / dur);
            const eu = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
            vState.unfoldPct = from + (to - from) * eu;
            slider.value = String(Math.round(vState.unfoldPct));
            svgEl.innerHTML = renderFoldSvg(net, foldFromUnfold(vState.unfoldPct));
            if (u < 1) rafId = requestAnimationFrame(step);
            else {
              rafId = null;
              animBtn.textContent = vState.unfoldPct < 50 ? '✂️ 慢速裁開成展開圖！' : '📦 慢速摺回立體積木！';
            }
          };
          rafId = requestAnimationFrame(step);
        });
      };
      draw();
      return;
    }

    // ⑤ 展開圖找對面 & 骰子對面相加=7 互動遊戲 (net_opposite / dice_net)
    if (mode === 'net_opposite' || mode === 'dice_net') {
      const S = 44;
      const topology = cfg.topology || 'cross';
      const buildTree = () => {
        if (topology === 'stair') {
          const d = 36;
          return { id:'A', w:d, h:d, children:[
            { id:'B', dir:'right', w:d, h:d, children:[
              { id:'C', dir:'bottom', w:d, h:d, children:[
                { id:'D', dir:'right', w:d, h:d, children:[
                  { id:'E', dir:'bottom', w:d, h:d, children:[
                    { id:'F', dir:'right', w:d, h:d }
                  ]}
                ]}
              ]}
            ]}
          ]};
        }
        return { id:'A', w:S, h:S, children:[
          { id:'B', dir:'top', w:S, h:S },
          { id:'C', dir:'left', w:S, h:S },
          { id:'D', dir:'right', w:S, h:S },
          { id:'E', dir:'bottom', w:S, h:S, children:[
            { id:'F', dir:'bottom', w:S, h:S }
          ]}
        ]};
      };

      const tree = buildTree();
      const labels = cfg.labels || {};      // { A: '🍎', ... } or dice values { A: 1, B: 2, ... }
      const blanks = cfg.blanks || [];      // e.g. ['D', 'E', 'F'] for interactive dice fill
      const highlight = cfg.highlight || '';
      if (typeof vState.foldPct !== 'number') vState.foldPct = 0;
      if (!vState.diceAns || typeof vState.diceAns !== 'object') {
        vState.diceAns = {};
        if (vState.solved && cfg.expected) Object.assign(vState.diceAns, cfg.expected);
      }
      if (!vState.activeBlank && blanks.length) vState.activeBlank = blanks[0];
      let rafId = null;

      const renderScene = () => {
        const pct = vState.foldPct;
        const theta = (pct / 100) * 90;
        const faces = foldNetFaces(tree, theta);
        const k = pct / 100;
        const rx = -0.04 - 0.50 * k;
        const ry = 0.58 * k;
        const projected = faces.map(f => {
          const rc = f.corners.map(pt => rot3D(pt, rx, ry));
          const pc = rc.map(pt => proj3D(pt, 150, 98, 1.0));
          const z = rc.reduce((s, p) => s + p[2], 0) / 4;
          const rCenter = rot3D(f.center, rx, ry);
          const pCenter = proj3D(rCenter, 150, 98, 1.0);
          return { ...f, pc, z, pCenter };
        }).sort((a, b) => a.z - b.z);

        return projected.map(f => {
          const id = f.node.id;
          const pts = f.pc.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
          const isBlank = blanks.includes(id);
          const isAct = !vState.solved && isBlank && vState.activeBlank === id;
          const isHi = id === highlight;
          const fill = isHi ? '#FEF08A' : isAct ? '#FFEDD5' : isBlank ? '#FFF7ED' : '#FFFFFF';
          const stroke = isAct ? '#EA580C' : isHi ? '#D97706' : '#4E290D';
          const sw = (isAct || isHi) ? 3.2 : 2.3;

          let inner = '';
          if (mode === 'dice_net') {
            const val = isBlank ? vState.diceAns[id] : labels[id];
            if (typeof val === 'number') {
              inner = renderPips3D(f, val, rx, ry, 150, 98, 1.0);
            } else {
              const qLbl = (cfg.blankLabels && cfg.blankLabels[id]) || '？';
              inner = `<text x="${f.pCenter[0].toFixed(1)}" y="${(f.pCenter[1] + 5).toFixed(1)}" text-anchor="middle" fill="#DC2626" font-size="14" font-weight="900" pointer-events="none">${qLbl}</text>`;
            }
          } else {
            inner = `<text x="${f.pCenter[0].toFixed(1)}" y="${(f.pCenter[1] + 6).toFixed(1)}" text-anchor="middle" fill="#4A2002" font-size="16" font-weight="900" pointer-events="none">${labels[id] || id}</text>`;
          }

          return `
            <g ${isBlank ? `data-dn-blank="${id}" style="cursor:pointer"` : ''}>
              <polygon points="${pts}" fill="${fill}" fill-opacity="0.95" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
              ${inner}
            </g>
          `;
        }).join('');
      };

      const draw = () => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        container.innerHTML = `
          <div class="w-full space-y-2 text-center">
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2.5 space-y-1.5">
              ${mode === 'dice_net' ? `<div class="inline-block px-3 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-xs font-black text-rose-700">🎲 骰子秘密：任何一組「正對面」的點數相加 ＝ 7！</div>` : ''}
              <svg data-dn-svg viewBox="0 0 300 196" class="w-full max-w-[330px] h-auto mx-auto select-none">
                ${renderScene()}
              </svg>
              <div class="flex items-center justify-center gap-2">
                <button type="button" data-dn-fold class="btn-cream px-4 py-1 rounded-full text-xs font-black cursor-pointer">
                  ${vState.foldPct >= 50 ? '✂️ 展開平放看' : '📦 摺成立體偷看對面！'}
                </button>
              </div>
            </div>

            ${blanks.length && !vState.solved ? `
              <div class="bg-[#FFF8E6] border-2 border-[#EED29A] rounded-2xl p-2 space-y-2">
                <div class="flex justify-center gap-1.5 flex-wrap">
                  ${blanks.map(bid => {
                    const qLbl = (cfg.blankLabels && cfg.blankLabels[bid]) || bid;
                    const got = vState.diceAns[bid];
                    const isAct = vState.activeBlank === bid;
                    return `
                      <button type="button" data-dn-pick-blank="${bid}" class="px-3 py-1 rounded-xl border-2 text-xs font-black cursor-pointer ${
                        isAct ? 'bg-amber-100 border-[#D97706] ring-2 ring-amber-300' : 'bg-white border-[#DFC59A]'
                      }">${qLbl}：${got ? got + ' 點' : '還沒填'}</button>
                    `;
                  }).join('')}
                </div>
                <div class="flex justify-center gap-1.5 flex-wrap">
                  ${[1, 2, 3, 4, 5, 6].map(num => `
                    <button type="button" data-dn-val="${num}" class="${vState.diceAns[vState.activeBlank] === num ? 'btn-amber-3d' : 'btn-cream'} w-10 h-10 rounded-xl text-base font-black cursor-pointer">${num}</button>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        `;

        const svgEl = container.querySelector('[data-dn-svg]');
        const foldBtn = container.querySelector('[data-dn-fold]');
        foldBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          if (rafId) cancelAnimationFrame(rafId);
          const from = vState.foldPct;
          const to = from >= 50 ? 0 : 100;
          const startTs = performance.now();
          const dur = 1800;
          const step = (now) => {
            if (!container.isConnected) return;
            const u = Math.min(1, (now - startTs) / dur);
            const eu = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
            vState.foldPct = from + (to - from) * eu;
            svgEl.innerHTML = renderScene();
            if (u < 1) rafId = requestAnimationFrame(step);
            else {
              rafId = null;
              foldBtn.textContent = vState.foldPct >= 50 ? '✂️ 展開平放看' : '📦 摺成立體偷看對面！';
            }
          };
          rafId = requestAnimationFrame(step);
        });

        container.querySelectorAll('[data-dn-blank], [data-dn-pick-blank]').forEach(el => {
          el.addEventListener('click', () => {
            MathKit.SoundFX.click();
            vState.activeBlank = el.getAttribute('data-dn-blank') || el.getAttribute('data-dn-pick-blank');
            draw();
          });
        });

        container.querySelectorAll('[data-dn-val]').forEach(b => {
          b.addEventListener('click', () => {
            MathKit.SoundFX.click();
            if (!vState.activeBlank) return;
            vState.diceAns[vState.activeBlank] = Number(b.dataset.dnVal);
            // 自動跳到下一個還沒填的問號面
            const nextEmpty = blanks.find(bid => !vState.diceAns[bid]);
            if (nextEmpty) vState.activeBlank = nextEmpty;
            draw();
          });
        });
      };
      draw();
    }
  }

  /* =====================================================================
     15. 互動算式列式積木教具 (expr_builder：支援整數、小數、分數列式並即時驗證)
     ===================================================================== */
  function evalMathExpr(tokens) {
    if (!Array.isArray(tokens) || tokens.length < 3) return { ok: false, reason: 'too_short' };
    const opMap = { '＋': '+', '−': '-', '×': '*', '÷': '/', '(': '(', ')': ')' };
    const jsParts = [];
    let prevKind = 'start'; // 'start' | 'num' | 'op' | 'lparen' | 'rparen'
    for (const raw of tokens) {
      const t = String(raw).trim();
      if (opMap[t]) {
        const ch = opMap[t];
        if (ch === '(') {
          if (prevKind === 'num' || prevKind === 'rparen') return { ok: false, reason: 'syntax' };
          jsParts.push('(');
          prevKind = 'lparen';
        } else if (ch === ')') {
          if (prevKind !== 'num' && prevKind !== 'rparen') return { ok: false, reason: 'syntax' };
          jsParts.push(')');
          prevKind = 'rparen';
        } else {
          if (prevKind !== 'num' && prevKind !== 'rparen') return { ok: false, reason: 'syntax' };
          jsParts.push(ch);
          prevKind = 'op';
        }
      } else if (/^\d+(\.\d+)?$/.test(t)) {
        if (prevKind === 'num' || prevKind === 'rparen') return { ok: false, reason: 'syntax' };
        jsParts.push(t);
        prevKind = 'num';
      } else if (/^\d+\/\d+$/.test(t)) {
        if (prevKind === 'num' || prevKind === 'rparen') return { ok: false, reason: 'syntax' };
        jsParts.push(`(${t})`);
        prevKind = 'num';
      } else {
        return { ok: false, reason: 'syntax' };
      }
    }
    if (prevKind !== 'num' && prevKind !== 'rparen') return { ok: false, reason: 'syntax' };
    try {
      const val = new Function(`return (${jsParts.join(' ')});`)();
      if (typeof val !== 'number' || !Number.isFinite(val)) return { ok: false, reason: 'syntax' };
      return { ok: true, value: val };
    } catch (_) {
      return { ok: false, reason: 'syntax' };
    }
  }

  /* 圓單元應用題專屬動畫輔助圖解 */
  function renderCircleScene(host, scene, vState) {
    if (!host || !scene) return;
    if (vState.sceneRaf) { cancelAnimationFrame(vState.sceneRaf); vState.sceneRaf = null; }
    const done = !!vState.sceneDone;
    const ease = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

    const btnLabels = {
      cookies_line: ['▶ 動畫排隊量總長', '↩️ 重播餅乾排隊'],
      paper_max_circle: ['▶ 動畫試剪最大圓', '↩️ 重播試剪動畫'],
      ferris_wheel: ['▶ 動畫轉一圈！', '↩️ 再轉一圈'],
      tree_tape: ['▶ 動畫繞樹幹測量', '↩️ 重測一次'],
      quarter_pizza: ['▶ 動畫切出 1/4 塊', '↩️ 拼回完整披薩'],
      semi_fence: ['▶ 動畫圍一圈籬笆', '↩️ 重播圍籬笆'],
      ring_path: ['▶ 動畫分解大圓減小圓', '↩️ 放回水池重看'],
      park_path: ['▶ 動畫抽掉步道拼合草地！', '↩️ 放回石頭步道'],
      wall_garden: ['▶ 動畫沿三邊圍籬笆！', '↩️ 重播圍籬笆'],
      ribbon_knot: ['▶ 動畫解開蝴蝶結拉直！', '↩️ 綁回蝴蝶結'],
      pizza_17: ['▶ 動畫每 6 片裝成 1 整個！', '↩️ 重看分裝'],
      rect_dec_area: ['▶ 動畫看長 × 寬面積！', '↩️ 重看圖解'],
      long_jump: ['▶ 動畫看小柴犬跳遠！', '↩️ 重播跳遠'],
      height_grow: ['▶ 動畫長高 0.07 公尺！', '↩️ 回到去年身高']
    };
    const [playLbl, replayLbl] = btnLabels[scene] || ['▶ 播放動畫提示', '↩️ 重播動畫'];

    let svgHtml = '';
    let caption = '';

    if (scene === 'cookies_line') {
      const xs = [52, 108, 164, 220];
      svgHtml = `
        <svg viewBox="0 0 276 124" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          ${xs.map((cx, i) => `
            <g class="sc-cookie" data-i="${i}" transform="translate(${done || i === 0 ? 0 : 28} 0)" opacity="${done || i === 0 ? 1 : 0.28}">
              <circle cx="${cx}" cy="56" r="28" fill="#FDE68A" stroke="#B45309" stroke-width="2.6"/>
              <circle cx="${cx - 9}" cy="48" r="2.6" fill="#92400E" opacity="0.6"/>
              <circle cx="${cx + 8}" cy="46" r="2.3" fill="#92400E" opacity="0.6"/>
              <circle cx="${cx + 4}" cy="64" r="2.6" fill="#92400E" opacity="0.6"/>
              <line class="sc-diam" x1="${cx - 28}" y1="56" x2="${cx + 28}" y2="56" stroke="#0284C7" stroke-width="3" opacity="${done ? 1 : 0}"/>
              ${i === 0 ? `
                <line x1="${cx}" y1="56" x2="${cx + 28}" y2="56" stroke="#10B981" stroke-width="3.6"/>
                <circle cx="${cx}" cy="56" r="3.2" fill="#DC2626"/>
                <text x="${cx + 14}" y="47" text-anchor="middle" font-size="9.5" font-weight="900" fill="#047857">半徑3</text>
              ` : ''}
              <text class="sc-dlbl" x="${cx}" y="73" text-anchor="middle" font-size="10" font-weight="900" fill="#0369A1" opacity="${done ? 1 : 0}">直徑6</text>
            </g>
          `).join('')}
          <g id="sc-total" opacity="${done ? 1 : 0}">
            <line x1="24" y1="98" x2="248" y2="98" stroke="#EA580C" stroke-width="2.4"/>
            <line x1="24" y1="93" x2="24" y2="103" stroke="#EA580C" stroke-width="2.4"/>
            <line x1="248" y1="93" x2="248" y2="103" stroke="#EA580C" stroke-width="2.4"/>
            <text x="136" y="114" text-anchor="middle" font-size="11" font-weight="900" fill="#C2410C">4 片排一直線 ＝ 4 條直徑（每片 3×2）</text>
          </g>
        </svg>
      `;
      caption = done
        ? '✨ 每片餅乾半徑 3 → 直徑是 3 × 2 ＝ 6 公分，4 片緊緊排成一直線就是 4 條直徑！'
        : '點按鈕看 4 片餅乾排成一直線，總長和「半徑 3 公分」有什麼關係！';
    } else if (scene === 'paper_max_circle') {
      const rNow = done ? 52 : 16;
      svgHtml = `
        <svg viewBox="0 0 288 152" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <rect x="64" y="26" width="156" height="104" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="2.6"/>
          <text x="142" y="18" text-anchor="middle" font-size="11" font-weight="900" fill="#7C471E">長 18 公分</text>
          <text x="34" y="82" text-anchor="middle" font-size="11" font-weight="900" fill="#B91C1C">寬 12</text>
          <circle id="sc-grow-c" cx="142" cy="78" r="${rNow}" fill="#BAE6FD" fill-opacity="0.72" stroke="#0284C7" stroke-width="3"/>
          <g id="sc-stop" opacity="${done ? 1 : 0}">
            <line x1="86" y1="26" x2="198" y2="26" stroke="#DC2626" stroke-width="3.5"/>
            <line x1="86" y1="130" x2="198" y2="130" stroke="#DC2626" stroke-width="3.5"/>
            <line x1="142" y1="26" x2="142" y2="130" stroke="#0369A1" stroke-width="2.8" stroke-dasharray="4 3"/>
            <line x1="142" y1="78" x2="194" y2="78" stroke="#059669" stroke-width="3.4"/>
            <circle cx="142" cy="78" r="3.6" fill="#DC2626"/>
            <text x="168" y="72" text-anchor="middle" font-size="10.5" font-weight="900" fill="#047857">半徑＝？</text>
            <text x="142" y="146" text-anchor="middle" font-size="10.5" font-weight="900" fill="#BE123C">上下被「寬 12」卡住 → 最大圓直徑 ＝ 12！</text>
          </g>
        </svg>
      `;
      caption = done
        ? '✨ 最大圓會被較短的「寬 12 公分」卡住，所以最大圓直徑是 12，半徑就是 12 ÷ 2！'
        : '點按鈕把圓慢慢放大，看看它會先碰到「長 18」還是「寬 12」？';
    } else if (scene === 'ferris_wheel') {
      const barW = done ? 132 : 0;
      svgHtml = `
        <svg viewBox="0 0 296 132" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <line x1="68" y1="62" x2="46" y2="114" stroke="#92400E" stroke-width="3.2"/>
          <line x1="68" y1="62" x2="90" y2="114" stroke="#92400E" stroke-width="3.2"/>
          <line x1="34" y1="114" x2="104" y2="114" stroke="#78350F" stroke-width="3"/>
          <g id="sc-fw" transform="translate(68 62) rotate(${done ? 360 : 0})">
            <circle r="40" fill="#FFF8E6" stroke="#EA580C" stroke-width="3.5"/>
            <line x1="-40" y1="0" x2="40" y2="0" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="4 3"/>
            <line x1="0" y1="-40" x2="0" y2="40" stroke="#CBD5E1" stroke-width="1.6"/>
            <circle cx="0" cy="-40" r="6" fill="#EF4444" stroke="#FFFFFF" stroke-width="1.8"/>
            <circle r="4" fill="#7C471E"/>
          </g>
          <text x="68" y="126" text-anchor="middle" font-size="10" font-weight="900" fill="#0369A1">直徑 20 公尺</text>
          <!-- 右側展開距離條（1倍、2倍、3倍直徑） -->
          <text x="208" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#6B3A18">轉 1 圈移動距離（約 3 倍直徑）</text>
          <rect x="142" y="54" width="132" height="16" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>
          <rect id="sc-fw-bar" x="142" y="54" width="${barW}" height="16" rx="8" fill="#F59E0B"/>
          ${[1, 2, 3].map(k => `
            <line x1="${142 + k * 44}" y1="50" x2="${142 + k * 44}" y2="76" stroke="#7C471E" stroke-width="1.8"/>
            <text x="${142 + k * 44 - 22}" y="89" text-anchor="middle" font-size="10" font-weight="900" fill="#B45309">${k}倍(20)</text>
          `).join('')}
          <text id="sc-fw-res" x="208" y="110" text-anchor="middle" font-size="11" font-weight="900" fill="#047857" opacity="${done ? 1 : 0}">✨ 20 × 3 ＝ ？ 公尺</text>
        </svg>
      `;
      caption = done
        ? '✨ 摩天輪轉完 1 圈剛好是一個圓周長，大約是直徑 20 公尺的 3 倍！'
        : '點按鈕讓紅色車廂搭摩天輪轉完 1 圈，看看移動了幾倍直徑！';
    } else if (scene === 'tree_tape') {
      const C = (2 * Math.PI * 46).toFixed(1);
      svgHtml = `
        <svg viewBox="0 0 288 140" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <circle cx="144" cy="70" r="46" fill="#FDE68A" stroke="#92400E" stroke-width="4"/>
          <circle cx="144" cy="70" r="34" fill="none" stroke="#D97706" stroke-width="1.4" opacity="0.5"/>
          <circle cx="144" cy="70" r="20" fill="none" stroke="#D97706" stroke-width="1.4" opacity="0.5"/>
          <circle id="sc-tape" cx="144" cy="70" r="49" fill="none" stroke="#F59E0B" stroke-width="6.5"
            stroke-dasharray="${C}" stroke-dashoffset="${done ? 0 : C}" transform="rotate(-90 144 70)"/>
          <g id="sc-tree-d" opacity="${done ? 1 : 0}">
            <line x1="98" y1="70" x2="190" y2="70" stroke="#0284C7" stroke-width="3.6" stroke-dasharray="6 4"/>
            <rect x="108" y="57" width="72" height="24" rx="12" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
            <text x="144" y="73" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0369A1">直徑 ＝ ？</text>
            <text x="144" y="133" text-anchor="middle" font-size="11" font-weight="900" fill="#B45309">布尺 1 圈 ＝ 圓周長 62.8 公分 → 直徑 ＝ 62.8 ÷ 3.14</text>
          </g>
        </svg>
      `;
      caption = done
        ? '✨ 已知圓周長 62.8 公分，把「圓周長 ＝ 直徑 × 3.14」倒推回去，直徑就是 62.8 ÷ 3.14！'
        : '點按鈕看金色布尺繞樹幹 1 圈，想想怎麼從圓周長反推直徑！';
    } else if (scene === 'quarter_pizza') {
      const dx = done ? 16 : 0, dy = done ? -12 : 0;
      svgHtml = `
        <svg viewBox="0 0 288 142" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <circle cx="136" cy="76" r="46" fill="#FEF3C7" stroke="#D97706" stroke-width="3" opacity="${done ? 0.45 : 1}"/>
          <line x1="90" y1="76" x2="182" y2="76" stroke="#B45309" stroke-width="1.8" stroke-dasharray="4 3"/>
          <line x1="136" y1="30" x2="136" y2="122" stroke="#B45309" stroke-width="1.8" stroke-dasharray="4 3"/>
          <g id="sc-slice" transform="translate(${dx} ${dy})">
            <path d="M 136 76 L 136 30 A 46 46 0 0 1 182 76 Z" fill="#FBBF24" stroke="#B45309" stroke-width="3"/>
            <circle cx="152" cy="56" r="4.5" fill="#EF4444"/>
            <circle cx="164" cy="66" r="4" fill="#EF4444"/>
            <line x1="136" y1="76" x2="182" y2="76" stroke="#059669" stroke-width="3.2"/>
            <text x="160" y="90" text-anchor="middle" font-size="10.5" font-weight="900" fill="#047857">半徑 4</text>
          </g>
          <g id="sc-q-lbl" opacity="${done ? 1 : 0}">
            ${svgFrac(200, 39, 1, 4, '#C2410C', 10.5)}
            <text x="238" y="43" text-anchor="middle" font-size="11" font-weight="900" fill="#C2410C">圓（90°）</text>
          </g>
          <text x="144" y="135" text-anchor="middle" font-size="10.5" font-weight="900" fill="#6B3A18">完整圓平分成 4 等分，90° 剛好佔其中 1 份！</text>
        </svg>
      `;
      caption = done
        ? '✨ 90° 剛好是完整圓的 1/4，所以算出整個圓面積（4 × 4 × 3.14）後再乘以 1/4！'
        : '點按鈕把圓形披薩切成 4 等分，看看 90° 的扇形佔了幾個圓！';
    } else if (scene === 'semi_fence') {
      const arcLen = (Math.PI * 62).toFixed(1);
      svgHtml = `
        <svg viewBox="0 0 288 138" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <path d="M 82 102 A 62 62 0 0 1 206 102 Z" fill="#DCFCE7" stroke="#86EFAC" stroke-width="2"/>
          <!-- ① 上方半圓弧籬笆 -->
          <path id="sc-sf-arc" d="M 82 102 A 62 62 0 0 1 206 102" fill="none" stroke="#EA580C" stroke-width="6"
            stroke-linecap="round" stroke-dasharray="${arcLen}" stroke-dashoffset="${done ? 0 : arcLen}"/>
          <!-- ② 底部直徑籬笆 -->
          <line id="sc-sf-base" x1="82" y1="102" x2="${done ? 206 : 82}" y2="102" stroke="#0284C7" stroke-width="6" stroke-linecap="round"/>
          <g id="sc-sf-lbl1" opacity="${done ? 1 : 0}">
            <rect x="64" y="10" width="160" height="22" rx="11" fill="#FFF7ED" stroke="#FB923C" stroke-width="1.4"/>
            <text x="144" y="25" text-anchor="middle" font-size="10.5" font-weight="900" fill="#C2410C">① 半圓弧：10 × 3.14 ÷ 2</text>
          </g>
          <g id="sc-sf-lbl2" opacity="${done ? 1 : 0}">
            <text x="144" y="124" text-anchor="middle" font-size="11" font-weight="900" fill="#0369A1">② 還要加上底部直徑 10 公尺！</text>
          </g>
        </svg>
      `;
      caption = done
        ? '✨ 看清楚囉！半圓形外圍籬笆 ＝「① 橘色半圓弧」＋「② 藍色直徑 10」，少加直徑就圍不起來！'
        : '點按鈕看籬笆怎麼沿著半圓花圃圍一整圈，小心別漏掉哪一段喔！';
    } else if (scene === 'ring_path') {
      const dx = done ? 108 : 0;
      svgHtml = `
        <svg viewBox="0 0 308 156" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <!-- 外圈大圓（黃色環形步道） -->
          <circle cx="100" cy="76" r="54" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>
          <circle cx="100" cy="76" r="32" fill="#FFFDF7" stroke="#D97706" stroke-width="1.8" stroke-dasharray="4 3"/>

          <!-- 走道寬度 4（靜態即標示，不提前劇透大圓半徑） -->
          <line x1="132" y1="76" x2="154" y2="76" stroke="#B45309" stroke-width="3.6" stroke-linecap="round"/>
          <text id="sc-ring-w4" x="150" y="65" text-anchor="start" font-size="11" font-weight="900" fill="#B45309" opacity="${done ? 0 : 1}">走道寬 4</text>

          <!-- 階段一動畫：紅色大圓半徑從圓心延伸到最外圈（6 ＋ 4 ＝ 10） -->
          <g id="sc-ring-bigr" opacity="${done ? 1 : 0}">
            <line id="sc-ring-rline" x1="100" y1="76" x2="${done ? 154 : 100}" y2="76" stroke="#DC2626" stroke-width="3.8" stroke-linecap="round"/>
            <circle cx="100" cy="76" r="3.6" fill="#DC2626"/>
            <rect x="28" y="4" width="146" height="20" rx="10" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.4"/>
            <text x="101" y="18" text-anchor="middle" font-size="10.5" font-weight="900" fill="#B91C1C">① 大圓半徑 ＝ 6 ＋ 4 ＝ 10</text>
          </g>

          <!-- 階段二動畫：減號與向右平移挖開的藍色小水池 -->
          <text id="sc-ring-minus" x="166" y="83" text-anchor="middle" font-size="24" font-weight="900" fill="#DC2626" opacity="${done ? 1 : 0}">−</text>
          <g id="sc-pond" transform="translate(${dx} 0)">
            <circle cx="100" cy="76" r="32" fill="#7DD3FC" stroke="#0284C7" stroke-width="2.8"/>
            <line x1="100" y1="76" x2="132" y2="76" stroke="#0369A1" stroke-width="3" stroke-linecap="round"/>
            <circle cx="100" cy="76" r="3" fill="#0369A1"/>
            <text x="100" y="68" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0C4A6E">水池半徑 6</text>
          </g>

          <!-- 底部說明 -->
          <text id="sc-ring-lbl0" x="154" y="146" text-anchor="middle" font-size="11" font-weight="900" fill="#7C471E" opacity="${done ? 0 : 1}">觀察圖中「水池半徑 6」和「走道寬 4」，想想大圓半徑是多少！</text>
          <text id="sc-ring-lbl" x="154" y="146" text-anchor="middle" font-size="11" font-weight="900" fill="#047857" opacity="${done ? 1 : 0}">② 大圓（半徑 10） − 小圓（半徑 6） ＝ 環形步道！</text>
        </svg>
      `;
      caption = done
        ? '✨ 先把「水池半徑 6 ＋ 走道寬 4 ＝ 大圓半徑 10」算出來，再算「大圓面積 − 小圓面積」！'
        : '點按鈕先看大圓半徑怎麼出現，再看大圓怎麼減掉中間小水池！';
    } else if (scene === 'park_path') {
      const dx = done ? -24 : 0;
      svgHtml = `
        <svg viewBox="0 0 296 142" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <!-- 左側綠色草地（不動） -->
          <polygon points="64,26 136,26 136,104 40,104" fill="#86EFAC" stroke="#15803D" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- 中間筆直石頭步道（寬 2 公尺，動畫時淡出上移） -->
          <g id="sc-pp-path" transform="translate(0 ${done ? -14 : 0})" opacity="${done ? 0 : 1}">
            <rect x="136" y="26" width="24" height="78" fill="#E2E8F0" stroke="#64748B" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="144" cy="44" r="3" fill="#94A3B8"/>
            <circle cx="152" cy="64" r="3.5" fill="#94A3B8"/>
            <circle cx="145" cy="86" r="3" fill="#94A3B8"/>
            <text x="148" y="18" text-anchor="middle" font-size="10.5" font-weight="900" fill="#475569">步道寬 2</text>
          </g>
          <!-- 右側綠色草地（動畫時向左平移 24 拼合！） -->
          <g id="sc-pp-right" transform="translate(${dx} 0)">
            <polygon points="160,26 256,26 232,104 160,104" fill="#86EFAC" stroke="#15803D" stroke-width="2.6" stroke-linejoin="round"/>
          </g>
          <!-- 垂直高標示 -->
          <line x1="64" y1="26" x2="64" y2="104" stroke="#E11D48" stroke-width="2.4" stroke-dasharray="5 3"/>
          <rect x="64" y="93" width="11" height="11" fill="none" stroke="#E11D48" stroke-width="1.8"/>
          <text x="86" y="69" font-size="11.5" font-weight="900" fill="#E11D48">高 10</text>
          <!-- 底部寬度標示 -->
          <text id="sc-pp-lbl0" x="148" y="128" text-anchor="middle" font-size="11.5" font-weight="900" fill="#166534" opacity="${done ? 0 : 1}">原本草地：底 16 公尺、高 10 公尺</text>
          <text id="sc-pp-lbl1" x="148" y="128" text-anchor="middle" font-size="12" font-weight="900" fill="#047857" opacity="${done ? 1 : 0}">✨ 拼合後新底 ＝ 16 − 2 ＝ 14 公尺</text>
        </svg>
      `;
      caption = done
        ? '✨ 抽掉寬 2 公尺步道並把左右草地靠攏合體，剩下的草地就是底 (16 − 2)、高 10 的平行四邊形！'
        : '點按鈕把中間 2 公尺石頭步道抽掉，看看左右兩塊草地拼起來會變成什麼！';
    } else if (scene === 'wall_garden') {
      const fLen = 78 + 136 + 78;
      svgHtml = `
        <svg viewBox="0 0 296 144" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <!-- 上方磚牆（靠牆免圍！） -->
          <rect x="44" y="10" width="208" height="22" rx="4" fill="#CBD5E1" stroke="#64748B" stroke-width="2"/>
          <text x="148" y="25" text-anchor="middle" font-size="11" font-weight="900" fill="#334155">🧱 牆壁（這面 8 公尺不用圍！）</text>
          <!-- 綠色長方形菜園 -->
          <rect x="80" y="32" width="136" height="78" fill="#DCFCE7" stroke="#86EFAC" stroke-width="2"/>
          <text x="148" y="75" text-anchor="middle" font-size="12" font-weight="900" fill="#166534">🥬 長方形菜園</text>
          <!-- 三面橘色木頭籬笆（左 5 + 下 8 + 右 5） -->
          <path id="sc-wg-fence" d="M 80 32 L 80 110 L 216 110 L 216 32" fill="none" stroke="#EA580C" stroke-width="6"
            stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${fLen}" stroke-dashoffset="${done ? 0 : fLen}"/>
          <text x="54" y="74" text-anchor="middle" font-size="11.5" font-weight="900" fill="#C2410C">寬 5</text>
          <text x="242" y="74" text-anchor="middle" font-size="11.5" font-weight="900" fill="#C2410C">寬 5</text>
          <text x="148" y="130" text-anchor="middle" font-size="12" font-weight="900" fill="#C2410C">長 8 公尺（共圍三面：5 ＋ 8 ＋ 5）</text>
        </svg>
      `;
      caption = done
        ? '✨ 上面靠牆不用圍，只要圍「左寬 5 ＋ 下長 8 ＋ 右寬 5」這三面就好！'
        : '點按鈕沿著菜園圍籬笆，數數看一共圍了哪幾條邊！';
    } else if (scene === 'ribbon_knot') {
      const blueEndX = done ? 268 : 196;
      const drawRibbonBow = (id, bx, by) => `
        <g id="${id}" transform="translate(${bx} ${by})">
          <!-- 飄逸彩帶尾（燕尾切口） -->
          <path d="M -2 2 Q -9 13 -17 21 L -10 19 L -7 24 Q -2 14 1 5 Z" fill="#0EA5E9" stroke="#0369A1" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M 2 2 Q 9 13 17 21 L 10 19 L 7 24 Q 2 14 -1 5 Z" fill="#0EA5E9" stroke="#0369A1" stroke-width="1.6" stroke-linejoin="round"/>
          <!-- 左蝴蝶結耳 -->
          <path d="M -3 -1 C -13 -19 -28 -14 -25 0 C -23 11 -10 10 -3 2 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M -5 0 C -11 -7 -18 -5 -17 0 C -16 4 -10 4 -5 1 Z" fill="#0284C7" opacity="0.38"/>
          <path d="M -7 -7 C -13 -12 -19 -10 -20 -4" fill="none" stroke="#E0F2FE" stroke-width="1.6" stroke-linecap="round"/>
          <!-- 右蝴蝶結耳 -->
          <path d="M 3 -1 C 13 -19 28 -14 25 0 C 23 11 10 10 3 2 Z" fill="#38BDF8" stroke="#0369A1" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M 5 0 C 11 -7 18 -5 17 0 C 16 4 10 4 5 1 Z" fill="#0284C7" opacity="0.38"/>
          <path d="M 7 -7 C 13 -12 19 -10 20 -4" fill="none" stroke="#E0F2FE" stroke-width="1.6" stroke-linecap="round"/>
          <!-- 中央立體結心 -->
          <rect x="-5" y="-6.5" width="10" height="13" rx="4.5" fill="#0284C7" stroke="#0369A1" stroke-width="1.8"/>
          <line x1="-1.8" y1="-3.2" x2="-1.8" y2="3.2" stroke="#BAE6FD" stroke-width="1.5" stroke-linecap="round"/>
        </g>
      `;
      svgHtml = `
        <svg viewBox="0 0 296 142" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <line x1="34" y1="16" x2="34" y2="118" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="196" y1="16" x2="196" y2="118" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="4 3"/>
          <!-- 紅彩帶（拉直） -->
          <line x1="34" y1="40" x2="196" y2="40" stroke="#EF4444" stroke-width="9" stroke-linecap="round"/>
          <line x1="37" y1="38" x2="193" y2="38" stroke="#FCA5A5" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
          <text x="115" y="25" text-anchor="middle" font-size="11" font-weight="900" fill="#B91C1C">紅彩帶（原本就拉直）</text>
          <!-- 藍彩帶（解開蝴蝶結會變長） -->
          <line id="sc-rk-blue" x1="34" y1="84" x2="${blueEndX}" y2="84" stroke="#0284C7" stroke-width="9" stroke-linecap="round"/>
          <line id="sc-rk-blue-hi" x1="37" y1="82" x2="${blueEndX - 3}" y2="82" stroke="#7DD3FC" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
          <g id="sc-rk-bows" opacity="${done ? 0 : 1}">
            ${drawRibbonBow('sc-rk-bow-1', 86, 84)}
            ${drawRibbonBow('sc-rk-bow-2', 148, 84)}
          </g>
          <text x="148" y="128" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0369A1">${done ? '✨ 蝴蝶結解開拉直後，藍彩帶多出好長一段！' : '藍彩帶（中間打了兩個大蝴蝶結）'}</text>
        </svg>
      `;
      caption = fmt(done
        ? '✨ 藍彩帶把藏在蝴蝶結裡的長度全部拉直後，變得比紅彩帶更長喔！'
        : '點按鈕把藍彩帶上的兩個蝴蝶結解開拉直，比比看哪一條比較長！');
    } else if (scene === 'pizza_17') {
      const pCenters = [66, 148, 230];
      const slicesSvg = pCenters.map((cx, pIdx) => {
        const fillCnt = pIdx < 2 ? 6 : 5;
        return Array.from({ length: 6 }, (_, s) => {
          const a1 = s * 60, a2 = (s + 1) * 60;
          const filled = s < fillCnt;
          return `<path d="${slicePath(cx, 62, 32, a1, a2)}" fill="${filled ? '#FBBF24' : '#FFF8E6'}" stroke="#B45309" stroke-width="1.6"/>`;
        }).join('') + (pIdx < 2
          ? `<text x="${cx}" y="111" text-anchor="middle" font-size="11" font-weight="900" fill="#047857" opacity="${done ? 1 : 0}">6片＝1個</text>`
          : `<g opacity="${done ? 1 : 0}"><text x="${cx - 19}" y="111" text-anchor="middle" font-size="10.5" font-weight="900" fill="#C2410C">剩5片＝</text>${svgFrac(cx + 12, 107, 5, 6, '#C2410C', 9.5)}<text x="${cx + 27}" y="111" text-anchor="middle" font-size="10.5" font-weight="900" fill="#C2410C">個</text></g>`);
      }).join('');
      svgHtml = `
        <svg viewBox="0 0 296 126" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          ${slicesSvg}
          <text x="148" y="20" text-anchor="middle" font-size="11.5" font-weight="900" fill="#7C471E">共 17 片披薩（每 6 片裝成 1 整個）</text>
        </svg>
      `;
      caption = done
        ? '✨ 17 片可以裝滿 2 個完整披薩（12 片），還剩下 5 片（5/6 個）！'
        : '數數看 17 片披薩每 6 片湊成 1 整個，能湊成幾個完整披薩又多幾片？';
    } else if (scene === 'rect_dec_area') {
      svgHtml = `
        <svg viewBox="0 0 296 136" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <rect id="sc-rda-fill" x="78" y="34" width="150" height="80" rx="6" fill="#FDE68A" fill-opacity="${done ? 0.9 : 0.28}" stroke="#B45309" stroke-width="3"/>
          <line x1="178" y1="34" x2="178" y2="114" stroke="#D97706" stroke-width="1.8" stroke-dasharray="4 3" opacity="${done ? 0.85 : 0.35}"/>
          <text x="153" y="24" text-anchor="middle" font-size="12.5" font-weight="900" fill="#7C471E">長 ＝ 1.5 cm</text>
          <text x="44" y="78" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0369A1">寬 0.8</text>
          <text id="sc-rda-txt" x="153" y="79" text-anchor="middle" font-size="13" font-weight="900" fill="#92400E" opacity="${done ? 1 : 0.45}">面積 ＝ 1.5 × 0.8</text>
        </svg>
      `;
      caption = done
        ? '✨ 長方形面積 ＝ 長 × 寬 ＝ 1.5 × 0.8，先算 15 × 8 ＝ 120 再點兩位小數！'
        : '點按鈕把貼紙鋪滿，觀察長方形面積怎麼用「長 × 寬」計算！';
    } else if (scene === 'long_jump') {
      const shibaX = done ? 214 : 154;
      svgHtml = `
        <svg viewBox="0 0 296 124" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <line x1="34" y1="88" x2="264" y2="88" stroke="#7C471E" stroke-width="3" stroke-linecap="round"/>
          ${[1.0, 1.2, 1.4, 1.6, 1.8, 2.0].map((v, i) => {
            const x = 44 + i * 40;
            return `<line x1="${x}" y1="82" x2="${x}" y2="94" stroke="#7C471E" stroke-width="2"/><text x="${x}" y="110" text-anchor="middle" font-size="10" font-weight="900" fill="#6B3A18">${v.toFixed(1)}</text>`;
          }).join('')}
          <!-- 可可 1.4m -->
          <circle cx="124" cy="88" r="5" fill="#F59E0B"/>
          <text x="124" y="74" text-anchor="middle" font-size="10.5" font-weight="900" fill="#B45309">🐱 可可 1.4</text>
          <!-- 小柴犬 +0.3m -->
          <path id="sc-lj-arc" d="M 124 84 Q 154 34 184 84" fill="none" stroke="#10B981" stroke-width="3" stroke-dasharray="5 3" opacity="${done ? 1 : 0}"/>
          <circle id="sc-lj-dot" cx="${done ? 184 : 124}" cy="88" r="5.5" fill="#10B981"/>
          <text id="sc-lj-lbl" x="184" y="42" text-anchor="middle" font-size="11" font-weight="900" fill="#047857" opacity="${done ? 1 : 0}">🐕 小柴（＋0.3）</text>
          <text x="84" y="44" text-anchor="middle" font-size="10" font-weight="800" fill="#94A3B8">🐰 小兔少 0.2（干擾資訊）</text>
        </svg>
      `;
      caption = done
        ? '✨ 題目問的是「小柴犬」：從可可的 1.4 公尺再往前多跳 0.3 公尺 → 1.4 ＋ 0.3！'
        : '點按鈕看小柴犬比可可多跳 0.3 公尺，往數線右邊跳到哪裡！';
    } else if (scene === 'height_grow') {
      const barTop = done ? 34 : 58;
      svgHtml = `
        <svg viewBox="0 0 296 132" class="w-full max-w-[360px] sm:max-w-[460px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <rect x="64" y="58" width="52" height="54" rx="8" fill="#FDE68A" stroke="#D97706" stroke-width="2.4"/>
          <text x="90" y="88" text-anchor="middle" font-size="12" font-weight="900" fill="#92400E">🦊 去年</text>
          <text x="90" y="126" text-anchor="middle" font-size="11" font-weight="900" fill="#7C471E">1.28 公尺</text>
          <!-- 今年身高柱 -->
          <rect id="sc-hg-bar" x="172" y="${barTop}" width="52" height="${112 - barTop}" rx="8" fill="#A7F3D0" stroke="#059669" stroke-width="2.4"/>
          <line x1="116" y1="58" x2="232" y2="58" stroke="#D97706" stroke-width="1.8" stroke-dasharray="4 3"/>
          <text x="198" y="88" text-anchor="middle" font-size="12" font-weight="900" fill="#065F46">🦊 今年</text>
          <text id="sc-hg-up" x="198" y="24" text-anchor="middle" font-size="11.5" font-weight="900" fill="#047857" opacity="${done ? 1 : 0}">↑ 長高 0.07 公尺</text>
          <text x="198" y="126" text-anchor="middle" font-size="11" font-weight="900" fill="#047857">${done ? '1.28 ＋ 0.07 ＝ ？' : '今年身高 ＝ ？'}</text>
        </svg>
      `;
      caption = done
        ? '✨ 小心 7 公分是 0.07 公尺（不是 0.7）！在去年 1.28 公尺上再加 0.07 公尺！'
        : '點按鈕看小狐狸今年比去年長高 7 公分（0.07 公尺）的變化！';
    }

    host.innerHTML = `
      <div class="space-y-1.5 text-center pb-2 border-b-2 border-dashed border-[#EEDAB6]">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <span class="text-xs sm:text-sm font-black text-[#6B3A18]">🎬 圖解動畫輔助</span>
          <button type="button" data-sc-play class="${done ? 'btn-cream' : 'btn-amber-3d'} px-3 py-1 rounded-full text-xs font-black cursor-pointer">
            ${fmt(done ? replayLbl : playLbl)}
          </button>
        </div>
        ${svgHtml}
        <div data-sc-cap class="text-xs sm:text-sm font-bold text-[#6B3A18]">${fmt(caption)}</div>
      </div>
    `;

    const playBtn = host.querySelector('[data-sc-play]');
    if (!playBtn) return;
    playBtn.addEventListener('click', () => {
      MathKit.SoundFX.click();
      if (vState.sceneRaf) cancelAnimationFrame(vState.sceneRaf);
      vState.sceneDone = false;
      playBtn.disabled = true;
      const t0 = performance.now();
      const dur = scene === 'semi_fence' ? 2500 : 2100;

      const tick = (ts) => {
        if (!host.isConnected) { vState.sceneRaf = null; return; }
        const raw = Math.min(1, (ts - t0) / dur);
        const p = ease(raw);

        if (scene === 'cookies_line') {
          const cookies = host.querySelectorAll('.sc-cookie');
          cookies.forEach((el, i) => {
            const local = i === 0 ? 1 : Math.max(0, Math.min(1, (raw - (0.2 + (i - 1) * 0.22)) / 0.25));
            const e = ease(local);
            if (i > 0) {
              el.setAttribute('transform', `translate(${(28 * (1 - e)).toFixed(1)} 0)`);
              el.setAttribute('opacity', (0.28 + 0.72 * e).toFixed(2));
            }
            const dShow = Math.max(0, Math.min(1, (raw - 0.15 - i * 0.18) / 0.2));
            const dm = el.querySelector('.sc-diam');
            const dl = el.querySelector('.sc-dlbl');
            if (dm) dm.setAttribute('opacity', dShow.toFixed(2));
            if (dl) dl.setAttribute('opacity', dShow.toFixed(2));
          });
          const tot = host.querySelector('#sc-total');
          if (tot) tot.setAttribute('opacity', Math.max(0, (raw - 0.75) / 0.25).toFixed(2));
        } else if (scene === 'paper_max_circle') {
          const c = host.querySelector('#sc-grow-c');
          if (c) c.setAttribute('r', (16 + 36 * Math.min(1, p / 0.78)).toFixed(1));
          const st = host.querySelector('#sc-stop');
          if (st) st.setAttribute('opacity', Math.max(0, (raw - 0.72) / 0.28).toFixed(2));
        } else if (scene === 'ferris_wheel') {
          const fw = host.querySelector('#sc-fw');
          const bar = host.querySelector('#sc-fw-bar');
          const res = host.querySelector('#sc-fw-res');
          if (fw) fw.setAttribute('transform', `translate(68 62) rotate(${(360 * p).toFixed(1)})`);
          if (bar) bar.setAttribute('width', (132 * p).toFixed(1));
          if (res) res.setAttribute('opacity', Math.max(0, (raw - 0.8) / 0.2).toFixed(2));
        } else if (scene === 'tree_tape') {
          const C = 2 * Math.PI * 46;
          const tape = host.querySelector('#sc-tape');
          const td = host.querySelector('#sc-tree-d');
          if (tape) tape.setAttribute('stroke-dashoffset', (C * (1 - Math.min(1, p / 0.78))).toFixed(1));
          if (td) td.setAttribute('opacity', Math.max(0, (raw - 0.72) / 0.28).toFixed(2));
        } else if (scene === 'quarter_pizza') {
          const sl = host.querySelector('#sc-slice');
          const ql = host.querySelector('#sc-q-lbl');
          if (sl) sl.setAttribute('transform', `translate(${(16 * p).toFixed(1)} ${(-12 * p).toFixed(1)})`);
          if (ql) ql.setAttribute('opacity', Math.max(0, (raw - 0.6) / 0.4).toFixed(2));
        } else if (scene === 'semi_fence') {
          const arcLen = Math.PI * 62;
          const arc = host.querySelector('#sc-sf-arc');
          const base = host.querySelector('#sc-sf-base');
          const l1 = host.querySelector('#sc-sf-lbl1');
          const l2 = host.querySelector('#sc-sf-lbl2');
          const p1 = ease(Math.min(1, raw / 0.58));
          const p2 = ease(Math.max(0, (raw - 0.62) / 0.35));
          if (arc) arc.setAttribute('stroke-dashoffset', (arcLen * (1 - p1)).toFixed(1));
          if (l1) l1.setAttribute('opacity', Math.min(1, p1 * 1.4).toFixed(2));
          if (base) base.setAttribute('x2', (82 + 124 * p2).toFixed(1));
          if (l2) l2.setAttribute('opacity', p2.toFixed(2));
        } else if (scene === 'ring_path') {
          const pond = host.querySelector('#sc-pond');
          const bigr = host.querySelector('#sc-ring-bigr');
          const rline = host.querySelector('#sc-ring-rline');
          const w4 = host.querySelector('#sc-ring-w4');
          const minus = host.querySelector('#sc-ring-minus');
          const lbl0 = host.querySelector('#sc-ring-lbl0');
          const lbl = host.querySelector('#sc-ring-lbl');
          const p1 = ease(Math.min(1, raw / 0.45));
          const p2 = ease(Math.max(0, (raw - 0.5) / 0.5));
          if (bigr) bigr.setAttribute('opacity', Math.min(1, p1 * 1.5).toFixed(2));
          if (rline) rline.setAttribute('x2', (100 + 54 * p1).toFixed(1));
          if (w4) w4.setAttribute('opacity', Math.max(0, 1 - p2 * 2).toFixed(2));
          if (pond) pond.setAttribute('transform', `translate(${(108 * p2).toFixed(1)} 0)`);
          if (minus) minus.setAttribute('opacity', p2.toFixed(2));
          if (lbl0) lbl0.setAttribute('opacity', Math.max(0, 1 - p2 * 2).toFixed(2));
          if (lbl) lbl.setAttribute('opacity', p2.toFixed(2));
        } else if (scene === 'park_path') {
          const pathEl = host.querySelector('#sc-pp-path');
          const rightEl = host.querySelector('#sc-pp-right');
          const l0 = host.querySelector('#sc-pp-lbl0');
          const l1 = host.querySelector('#sc-pp-lbl1');
          const p1 = ease(Math.min(1, raw / 0.45));
          const p2 = ease(Math.max(0, (raw - 0.4) / 0.6));
          if (pathEl) {
            pathEl.setAttribute('transform', `translate(0 ${(-14 * p1).toFixed(1)})`);
            pathEl.setAttribute('opacity', (1 - p1).toFixed(2));
          }
          if (rightEl) rightEl.setAttribute('transform', `translate(${(-24 * p2).toFixed(1)} 0)`);
          if (l0) l0.setAttribute('opacity', Math.max(0, 1 - p2 * 2).toFixed(2));
          if (l1) l1.setAttribute('opacity', p2.toFixed(2));
        } else if (scene === 'wall_garden') {
          const f = host.querySelector('#sc-wg-fence');
          if (f) f.setAttribute('stroke-dashoffset', ((78 + 136 + 78) * (1 - p)).toFixed(1));
        } else if (scene === 'ribbon_knot') {
          const b = host.querySelector('#sc-rk-blue');
          const bhi = host.querySelector('#sc-rk-blue-hi');
          const bows = host.querySelector('#sc-rk-bows');
          const bow1 = host.querySelector('#sc-rk-bow-1');
          const bow2 = host.querySelector('#sc-rk-bow-2');
          const endX = 196 + 72 * p;
          if (b) b.setAttribute('x2', endX.toFixed(1));
          if (bhi) bhi.setAttribute('x2', (endX - 3).toFixed(1));
          const sx = (1 + 0.22 * p).toFixed(2);
          const sy = Math.max(0.06, 1 - p * 1.15).toFixed(2);
          if (bow1) bow1.setAttribute('transform', `translate(${(86 + 18 * p).toFixed(1)} 84) scale(${sx} ${sy})`);
          if (bow2) bow2.setAttribute('transform', `translate(${(148 + 38 * p).toFixed(1)} 84) scale(${sx} ${sy})`);
          if (bows) bows.setAttribute('opacity', Math.max(0, 1 - p * 1.25).toFixed(2));
        } else if (scene === 'rect_dec_area') {
          const fill = host.querySelector('#sc-rda-fill');
          const txt = host.querySelector('#sc-rda-txt');
          if (fill) fill.setAttribute('fill-opacity', (0.28 + 0.62 * p).toFixed(2));
          if (txt) txt.setAttribute('opacity', (0.45 + 0.55 * p).toFixed(2));
        } else if (scene === 'long_jump') {
          const dot = host.querySelector('#sc-lj-dot');
          const arc = host.querySelector('#sc-lj-arc');
          const lbl = host.querySelector('#sc-lj-lbl');
          if (dot) dot.setAttribute('cx', (124 + 60 * p).toFixed(1));
          if (arc) arc.setAttribute('opacity', p.toFixed(2));
          if (lbl) lbl.setAttribute('opacity', Math.max(0, (raw - 0.5) / 0.5).toFixed(2));
        } else if (scene === 'height_grow') {
          const bar = host.querySelector('#sc-hg-bar');
          const up = host.querySelector('#sc-hg-up');
          const topY = 58 - 24 * p;
          if (bar) {
            bar.setAttribute('y', topY.toFixed(1));
            bar.setAttribute('height', (112 - topY).toFixed(1));
          }
          if (up) up.setAttribute('opacity', p.toFixed(2));
        }

        if (raw < 1) {
          vState.sceneRaf = requestAnimationFrame(tick);
        } else {
          vState.sceneRaf = null;
          vState.sceneDone = true;
          MathKit.SoundFX.pop(2);
          renderCircleScene(host, scene, vState);
        }
      };
      vState.sceneRaf = requestAnimationFrame(tick);
    });
  }

  // =========================================================================
  // 數小正方體積木城堡實驗室（360° 轉動看後面 + 透視拆開看下面 + 一棟一棟數頂樓標數字）
  // =========================================================================
  function renderBlockCountLab(container, cfg, vState) {
    const grid = cfg.grid || [[2, 1], [1, 0]];
    const rows = grid.length;
    const cols = grid[0].length;
    const totalBlocks = grid.flat().reduce((s, h) => s + h, 0);
    const hiddenUnderCount = grid.flat().reduce((s, h) => s + Math.max(0, h - 1), 0);
    const towers = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (grid[r][c] > 0) towers.push({ key: `${r},${c}`, r, c, h: grid[r][c] });
      }
    }

    if (vState.bcYaw === undefined) vState.bcYaw = 0.62;
    if (vState.bcLift === undefined) vState.bcLift = 0; // 0..1 透視拆開幅度
    if (vState.bcXray === undefined) vState.bcXray = false;
    if (vState.bcBackView === undefined) vState.bcBackView = false;
    if (!vState.bcStamped) vState.bcStamped = {};
    if (vState.bcActiveCol === undefined) vState.bcActiveCol = null;

    let rafId = null;
    let demoTimer = null;

    const stopAnims = () => {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      if (demoTimer) { clearTimeout(demoTimer); demoTimer = null; }
    };

    const cxGrid = (cols - 1) / 2;
    const czGrid = (rows - 1) / 2;
    const maxH = Math.max(...grid.flat(), 1);
    const pitch = 0.56; // 32° 俯角，看得到頂樓也能清楚數樓層
    const sinP = Math.sin(pitch), cosP = Math.cos(pitch);
    // 依格數與高度自適應方塊邊長，確保手機與桌機完整置中不裁切
    const unit = Math.min(34, Math.floor(150 / Math.max(rows + cols - 0.3, maxH + 1.4)));

    const projectPt = (x, y, z, yaw, ox, oy) => {
      const sy = Math.sin(yaw), cy = Math.cos(yaw);
      const vx = x * cy - z * sy;
      const vz = x * sy + z * cy;
      const sx = ox + vx * unit;
      const py = oy + (-y * cosP + vz * sinP) * unit;
      const depth = vz * cosP + y * sinP;
      return [sx, py, depth];
    };

    // 柔和木積木色系：依樓層微調亮度；透視模式下「藏在下面」的積木會亮珊瑚橘星光！
    const LAYER_PALETTE = [
      { top: '#FEF3C7', right: '#F59E0B', left: '#FCD34D' }, // 1 樓（底座）
      { top: '#DBEAFE', right: '#3B82F6', left: '#93C5FD' }, // 2 樓
      { top: '#DCFCE7', right: '#10B981', left: '#6EE7B7' }, // 3 樓
      { top: '#FCE7F3', right: '#EC4899', left: '#F9A8D4' }  // 4 樓
    ];
    const HIDDEN_PALETTE = { top: '#FFEDD5', right: '#EA580C', left: '#FB923C' };

    const buildCubeSvg = (r, c, layer, h, yaw, lift, ox, oy, isXray, activeKey, stampedMap) => {
      const key = `${r},${c}`;
      const isTop = layer === h - 1;
      const isUnder = !isTop;
      const isBackTarget = cfg.backSpot && cfg.backSpot[0] === r && cfg.backSpot[1] === c;
      const isActive = activeKey === key;

      const x0 = c - cxGrid - 0.48, x1 = c - cxGrid + 0.48;
      const z0 = r - czGrid - 0.48, z1 = r - czGrid + 0.48;
      const gap = lift * 0.56;
      const colPop = isActive ? 0.24 : 0;
      const y0 = layer * (1 + gap) + colPop;
      const y1 = y0 + 0.96;

      // 8 個頂點
      const V = [
        projectPt(x0, y0, z0, yaw, ox, oy), // 0
        projectPt(x1, y0, z0, yaw, ox, oy), // 1
        projectPt(x1, y0, z1, yaw, ox, oy), // 2
        projectPt(x0, y0, z1, yaw, ox, oy), // 3
        projectPt(x0, y1, z0, yaw, ox, oy), // 4
        projectPt(x1, y1, z0, yaw, ox, oy), // 5
        projectPt(x1, y1, z1, yaw, ox, oy), // 6
        projectPt(x0, y1, z1, yaw, ox, oy)  // 7
      ];

      const pal = (isXray && isUnder)
        ? HIDDEN_PALETTE
        : LAYER_PALETTE[layer % LAYER_PALETTE.length];

      // 6 個面，篩選朝向鏡頭的面（2D 叉積決定可見度）
      const sinY = Math.sin(yaw), cosY = Math.cos(yaw);
      // 每個面的外法線 dot 鏡頭方向 (sinY*cosP, sinP, cosY*cosP)
      const faceDefs = [
        { idx: [4, 5, 6, 7], dot: sinP, fill: pal.top, isTopFace: true },          // +y 頂面
        { idx: [3, 2, 6, 7], dot: cosY * cosP, fill: pal.left },                   // +z
        { idx: [0, 1, 5, 4], dot: -cosY * cosP, fill: pal.left },                  // -z
        { idx: [1, 2, 6, 5], dot: sinY * cosP, fill: pal.right },                  // +x
        { idx: [0, 3, 7, 4], dot: -sinY * cosP, fill: pal.right }                  // -x
      ].filter(f => f.dot > 0.02);

      // 透視模式：上面的積木半透明，讓藏在下面的橘色積木超清楚！
      const opacity = isXray ? (isUnder ? 0.98 : 0.42) : 1;
      const stroke = isActive
        ? '#B45309'
        : (isXray && isUnder ? '#9A3412' : '#5C3310');
      const sw = isActive ? 2.6 : (isXray && isUnder ? 2.2 : 1.7);

      let svg = `<g opacity="${opacity.toFixed(2)}" ${isTop ? `data-bc-col="${key}" style="cursor:pointer"` : ''}>`;
      faceDefs.forEach(f => {
        const pts = f.idx.map(i => `${V[i][0].toFixed(1)},${V[i][1].toFixed(1)}`).join(' ');
        svg += `<polygon points="${pts}" fill="${f.fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      });

      // 頂面互動徽章：如果已標記這棟的高度，印在最上面積木上！
      if (isTop) {
        const tc = projectPt(c - cxGrid, y1, r - czGrid, yaw, ox, oy);
        if (stampedMap[key]) {
          svg += `
            <circle cx="${tc[0].toFixed(1)}" cy="${tc[1].toFixed(1)}" r="10.5" fill="#FFFFFF" stroke="#B45309" stroke-width="2.2"/>
            <text x="${tc[0].toFixed(1)}" y="${(tc[1] + 4.3).toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#7A3B08">${h}</text>
          `;
        } else if (isBackTarget && Math.cos(yaw) < -0.25) {
          // 轉到背面時特別閃亮提示「躲在後面」！
          svg += `
            <circle cx="${tc[0].toFixed(1)}" cy="${tc[1].toFixed(1)}" r="9" fill="#FEF08A" stroke="#DC2626" stroke-width="2"/>
            <text x="${tc[0].toFixed(1)}" y="${(tc[1] + 3.6).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#B91C1C">👀</text>
          `;
        }
      } else if (isXray && isUnder) {
        // 透視拆開時在「藏在下面」的積木頂面印一顆星星標記！
        const tc = projectPt(c - cxGrid, y1, r - czGrid, yaw, ox, oy);
        svg += `<text x="${tc[0].toFixed(1)}" y="${(tc[1] + 3.5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="900" fill="#9A3412">⭐</text>`;
      }

      svg += `</g>`;
      return svg;
    };

    const drawScene = () => {
      const svgEl = container.querySelector('[data-bc-svg]');
      const sumEl = container.querySelector('[data-bc-sum]');
      const noteEl = container.querySelector('[data-bc-note]');
      if (!svgEl) return;

      const W = 310, H = 228;
      const ox = W / 2;
      const oy = H * 0.66 + (maxH >= 4 ? 14 : 6);
      const yaw = vState.bcYaw;
      const lift = vState.bcLift;

      // 畫底部木頭底板格線，幫助小朋友對照每一棟的位置！
      let floorSvg = '';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x0 = c - cxGrid - 0.5, x1 = c - cxGrid + 0.5;
          const z0 = r - czGrid - 0.5, z1 = r - czGrid + 0.5;
          const p = [
            projectPt(x0, 0, z0, yaw, ox, oy),
            projectPt(x1, 0, z0, yaw, ox, oy),
            projectPt(x1, 0, z1, yaw, ox, oy),
            projectPt(x0, 0, z1, yaw, ox, oy)
          ];
          const hasTower = grid[r][c] > 0;
          floorSvg += `<polygon points="${p.map(pt => `${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(' ')}" fill="${hasTower ? '#FDE68A' : '#FEF9C3'}" fill-opacity="${hasTower ? 0.55 : 0.25}" stroke="#D97706" stroke-width="1" stroke-dasharray="3 2"/>`;
        }
      }

      // 依嚴格 3D 拓撲深度排序所有小正方體（360° 零破圖！）
      const cubes = [];
      const sinY = Math.sin(yaw), cosY = Math.cos(yaw);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const h = grid[r][c];
          for (let layer = 0; layer < h; layer++) {
            const x = c - cxGrid;
            const z = r - czGrid;
            const y = layer * (1 + lift * 0.56);
            const depth = (x * sinY + z * cosY) * cosP + y * sinP;
            cubes.push({ r, c, layer, h, depth });
          }
        }
      }
      cubes.sort((a, b) => a.depth - b.depth);

      const cubesSvg = cubes.map(cb =>
        buildCubeSvg(cb.r, cb.c, cb.layer, cb.h, yaw, lift, ox, oy, vState.bcXray, vState.bcActiveCol, vState.bcStamped)
      ).join('');

      const viewTag = Math.cos(yaw) < -0.25 ? '👀 目前視角：背面（後面一目了然！）' : '👀 目前視角：正面（左右拖曳可 360° 旋轉）';
      svgEl.innerHTML = `
        <rect x="0" y="0" width="${W}" height="${H}" rx="14" fill="url(#bcSkyGrad)"/>
        <defs>
          <linearGradient id="bcSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFFBEB"/>
            <stop offset="100%" stop-color="#FEF3C7"/>
          </linearGradient>
        </defs>
        ${floorSvg}
        ${cubesSvg}
        <rect x="8" y="8" width="${W - 16}" height="22" rx="11" fill="#FFFFFF" fill-opacity="0.86" stroke="#EED29A" stroke-width="1.2"/>
        <text x="${W / 2}" y="22.5" text-anchor="middle" font-size="11" font-weight="900" fill="#7A3B08">${viewTag}</text>
      `;

      // 點擊任一棟最上面的積木，即時在頂樓印出該棟疊了幾個！
      svgEl.querySelectorAll('[data-bc-col]').forEach(el => {
        el.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const key = el.dataset.bcCol;
          const [r, c] = key.split(',').map(Number);
          const h = grid[r][c];
          if (vState.bcStamped[key]) {
            delete vState.bcStamped[key];
            MathKit.SoundFX.click();
          } else {
            vState.bcStamped[key] = h;
            vState.bcActiveCol = key;
            MathKit.SoundFX.pop(Math.min(5, h));
            setTimeout(() => {
              if (vState.bcActiveCol === key) {
                vState.bcActiveCol = null;
                drawScene();
              }
            }, 340);
          }
          drawScene();
        });
      });

      // 更新「一棟一棟頂樓記錄」加總算式列（未過關前保留 ＝ ？ 讓孩子自己相加！）
      if (sumEl) {
        const stampedList = towers.filter(t => vState.bcStamped[t.key]);
        if (stampedList.length === 0) {
          sumEl.innerHTML = `<span class="text-[#8A5A32]">💡 小撇步：點每一棟「最上面的積木」，把那棟有幾層記在頂樓，全部加起來就不會漏算！</span>`;
        } else {
          const expr = stampedList.map(t => `<span class="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-amber-100 text-[#7A3B08] font-black">${t.h}</span>`).join('<span class="font-black text-[#B45309]">＋</span>');
          const allMarked = stampedList.length === towers.length;
          sumEl.innerHTML = allMarked
            ? `🏢 已記完全部 ${towers.length} 棟：${expr} <span class="font-black text-[#B45309]">＝</span> <span class="font-black text-emerald-700">${vState.solved ? totalBlocks + ' 個' : '？'}</span>`
            : `🏢 已記 ${stampedList.length}/${towers.length} 棟：${expr} <span class="text-xs text-[#9A5B1F]">（繼續點其他棟！）</span>`;
        }
      }

      if (noteEl) {
        if (vState.bcXray) {
          noteEl.textContent = hiddenUnderCount > 0
            ? `👻 透視拆開中！亮橘色 ⭐ 就是躲在下面撐住上層的 ${hiddenUnderCount} 個積木！`
            : '👻 透視拆開中！這一棟只有 1 層，沒有躲在下面的積木喔！';
          noteEl.className = 'text-xs font-black text-orange-800';
        } else if (Math.cos(yaw) < -0.25) {
          noteEl.textContent = '🔄 已經轉到背面啦！看看剛剛有沒有躲在後面的小積木？';
          noteEl.className = 'text-xs font-black text-sky-800';
        } else {
          noteEl.textContent = '👆 左右滑動可轉動積木，或點按鈕「看後面／透視下面／一棟一棟數」！';
          noteEl.className = 'text-xs font-bold text-[#6E4014]';
        }
      }
    };

    const animateTo = (opts, dur = 900, onDone) => {
      stopAnims();
      const startYaw = vState.bcYaw;
      const startLift = vState.bcLift;
      const targetYaw = opts.yaw !== undefined ? opts.yaw : startYaw;
      const targetLift = opts.lift !== undefined ? opts.lift : startLift;
      const t0 = performance.now();
      const step = (now) => {
        if (!container.isConnected) return;
        const t = Math.min(1, (now - t0) / dur);
        const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        vState.bcYaw = startYaw + (targetYaw - startYaw) * e;
        vState.bcLift = startLift + (targetLift - startLift) * e;
        drawScene();
        if (t < 1) rafId = requestAnimationFrame(step);
        else {
          rafId = null;
          if (onDone) onDone();
        }
      };
      rafId = requestAnimationFrame(step);
    };

    const hideTips = !!cfg.hideTips;
    container.innerHTML = `
      <div class="w-full space-y-2 text-center select-none">
        <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2 space-y-1.5">
          <svg data-bc-svg viewBox="0 0 310 228" class="w-full max-w-[330px] h-auto mx-auto rounded-xl touch-none cursor-grab active:cursor-grabbing"></svg>
          ${hideTips ? '' : '<div data-bc-note class="text-xs font-bold text-[#6E4014]"></div>'}
          ${hideTips ? '' : '<div data-bc-sum class="rounded-xl bg-[#FFF8E6] border border-[#EED29A] px-2.5 py-1.5 text-xs sm:text-sm font-bold text-[#5C3310] leading-relaxed"></div>'}
        </div>
        <div class="flex justify-center gap-1.5 flex-wrap">
          <button type="button" data-bc-back class="btn-amber-3d px-3 py-1.5 rounded-full text-xs font-black cursor-pointer">
            🔄 轉到背面看後面
          </button>
          <button type="button" data-bc-xray class="btn-cream px-3 py-1.5 rounded-full text-xs font-black cursor-pointer">
            👻 透視拆開看下面
          </button>
          ${hideTips ? '' : '<button type="button" data-bc-towers class="btn-green-3d px-3 py-1.5 rounded-full text-xs font-black cursor-pointer">🏢 一棟一棟記數字</button>'}
          <button type="button" data-bc-clear class="btn-cream px-2.5 py-1.5 rounded-full text-xs font-black cursor-pointer">
            🧹 重數
          </button>
        </div>
      </div>
    `;

    // 支援手指／滑鼠左右拖曳 360° 自由旋轉
    const svgEl = container.querySelector('[data-bc-svg]');
    let dragging = false, lastX = 0;
    svgEl.addEventListener('pointerdown', (e) => {
      if (e.target.closest('[data-bc-col]')) return;
      stopAnims();
      dragging = true;
      lastX = e.clientX;
      try { svgEl.setPointerCapture(e.pointerId); } catch {}
    });
    svgEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      vState.bcYaw += dx * 0.015;
      drawScene();
    });
    const endDrag = () => { dragging = false; };
    svgEl.addEventListener('pointerup', endDrag);
    svgEl.addEventListener('pointercancel', endDrag);

    // 按鈕 ①：平滑轉到背面／轉回正面
    const backBtn = container.querySelector('[data-bc-back]');
    backBtn.addEventListener('click', () => {
      MathKit.SoundFX.click();
      vState.bcBackView = !vState.bcBackView;
      backBtn.textContent = vState.bcBackView ? '↩️ 轉回正面' : '🔄 轉到背面看後面';
      animateTo({ yaw: vState.bcBackView ? 0.62 + Math.PI : 0.62 }, 1100);
    });

    // 按鈕 ②：透視拆開看下面躲起來的積木
    const xrayBtn = container.querySelector('[data-bc-xray]');
    xrayBtn.addEventListener('click', () => {
      MathKit.SoundFX.pop(2);
      vState.bcXray = !vState.bcXray;
      xrayBtn.textContent = vState.bcXray ? '🧱 合回原本積木' : '👻 透視拆開看下面';
      xrayBtn.className = `${vState.bcXray ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1.5 rounded-full text-xs font-black cursor-pointer`;
      animateTo({ lift: vState.bcXray ? 1 : 0 }, 750);
    });

    // 按鈕 ③：逐棟動態示範「直向一棟一棟數，把每棟數量記在最上面的積木上」！
    const towersBtn = container.querySelector('[data-bc-towers]');
    if (towersBtn) towersBtn.addEventListener('click', () => {
      stopAnims();
      MathKit.SoundFX.click();
      vState.bcStamped = {};
      vState.bcActiveCol = null;
      drawScene();
      let idx = 0;
      const tickNext = () => {
        if (!container.isConnected) return;
        if (idx >= towers.length) {
          vState.bcActiveCol = null;
          drawScene();
          MathKit.SoundFX.pop(4);
          return;
        }
        const tw = towers[idx++];
        vState.bcActiveCol = tw.key;
        vState.bcStamped[tw.key] = tw.h;
        MathKit.SoundFX.pop(Math.min(5, tw.h));
        drawScene();
        demoTimer = setTimeout(tickNext, 520);
      };
      demoTimer = setTimeout(tickNext, 160);
    });

    // 按鈕 ④：重設視角與清除頂樓數字
    container.querySelector('[data-bc-clear]').addEventListener('click', () => {
      stopAnims();
      MathKit.SoundFX.click();
      vState.bcStamped = {};
      vState.bcActiveCol = null;
      vState.bcXray = false;
      vState.bcBackView = false;
      backBtn.textContent = '🔄 轉到背面看後面';
      xrayBtn.textContent = '👻 透視拆開看下面';
      xrayBtn.className = 'btn-cream px-3 py-1.5 rounded-full text-xs font-black cursor-pointer';
      animateTo({ yaw: 0.62, lift: 0 }, 500);
    });

    drawScene();
  }

  // =========================================================================
  // 高年級｜柱體與錐體大百科互動實驗室（3D 旋轉對照、頂點/邊/面動畫＋表格、圓柱圓錐慢速展開與側面積）
  // =========================================================================
  function renderPrismPyramidLab(container, cfg, vState) {
    const mode = cfg.mode || 'compare';

    const rot3D = (p, rx, ry) => {
      const cy = Math.cos(ry), sy = Math.sin(ry);
      const x1 = p[0] * cy + p[2] * sy;
      const z1 = -p[0] * sy + p[2] * cy;
      const cx = Math.cos(rx), sx = Math.sin(rx);
      const y2 = p[1] * cx - z1 * sx;
      const z2 = p[1] * sx + z1 * cx;
      return [x1, y2, z2];
    };
    const proj = (p, cx, cy, scale = 1) => {
      const d = 420;
      const f = (d / (d - p[2])) * scale;
      return [cx + p[0] * f, cy + p[1] * f, p[2]];
    };

    // 共用：繪製任意 n 邊形柱體／錐體（支援 360° 旋轉、頂點亮燈、邊分色、底面與側面真實 3D 分離不拉長！）
    const drawPolySolid = (opts) => {
      const { kind, n, yaw, pitch = -0.44, cx, cy, R = 42, H = 64, hl = 'none', explode = 0, highlightBase = false } = opts;
      const isPrism = kind === 'prism';
      const yTop = -H / 2;
      const yBot = H / 2;
      // 真實分開：底面獨立沿上下軸移開，側面保持原始高度不拉長並沿法線微向外浮開！
      const expBaseY = explode * 20;
      const expSideR = explode * 9;

      // 原始（未移動）頂點 — 供側面與邊／頂點模式維持正確比例
      const baseBotPts = [];
      const baseTopPts = [];
      const sideBotPts = [];
      const sideTopPts = [];
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.PI / n;
        const px = Math.cos(a) * R, pz = Math.sin(a) * R;
        sideBotPts.push([px, yBot, pz]);
        sideTopPts.push([px, yTop, pz]);
        baseBotPts.push([px, yBot + expBaseY, pz]);
        baseTopPts.push([px, yTop - expBaseY, pz]);
      }
      const apex = [0, yTop - 6, 0];

      const rBotBase = baseBotPts.map(p => rot3D(p, pitch, yaw));
      const rTopBase = baseTopPts.map(p => rot3D(p, pitch, yaw));
      const pBotBase = rBotBase.map(p => proj(p, cx, cy));
      const pTopBase = rTopBase.map(p => proj(p, cx, cy));

      const rBot = sideBotPts.map(p => rot3D(p, pitch, yaw));
      const rTop = sideTopPts.map(p => rot3D(p, pitch, yaw));
      const rApex = rot3D(apex, pitch, yaw);
      const pBot = rBot.map(p => proj(p, cx, cy));
      const pTop = rTop.map(p => proj(p, cx, cy));
      const pApex = proj(rApex, cx, cy);

      const faces = [];
      // 下底面（獨立於側面，explode > 0 時平滑往下分離）
      const botZ = rBotBase.reduce((s, p) => s + p[2], 0) / n;
      faces.push({
        pts: pBotBase, z: botZ,
        fill: highlightBase ? '#FDE047' : (hl === 'faces' ? '#FDE047' : '#FEF08A'),
        stroke: highlightBase ? '#CA8A04' : '#7A3B08',
        sw: highlightBase ? 3 : 2,
        opacity: hl === 'edges' || hl === 'vertices' ? 0.38 : 0.94
      });

      if (isPrism) {
        // 上底面（獨立於側面，explode > 0 時平滑往上分離）
        const topZ = rTopBase.reduce((s, p) => s + p[2], 0) / n;
        faces.push({
          pts: pTopBase, z: topZ,
          fill: highlightBase ? '#FDE047' : (hl === 'faces' ? '#FDE047' : '#FEF08A'),
          stroke: highlightBase ? '#CA8A04' : '#7A3B08',
          sw: highlightBase ? 3 : 2,
          opacity: hl === 'edges' || hl === 'vertices' ? 0.38 : 0.95
        });
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          // 側面保持原始高度 yTop..yBot，explode > 0 時沿該面外法線微浮開，絕不拉長！
          const midA = ((i + 0.5) / n) * Math.PI * 2 + Math.PI / n;
          const dx = Math.cos(midA) * expSideR, dz = Math.sin(midA) * expSideR;
          const rawFace = [
            [sideTopPts[i][0] + dx, sideTopPts[i][1], sideTopPts[i][2] + dz],
            [sideTopPts[j][0] + dx, sideTopPts[j][1], sideTopPts[j][2] + dz],
            [sideBotPts[j][0] + dx, sideBotPts[j][1], sideBotPts[j][2] + dz],
            [sideBotPts[i][0] + dx, sideBotPts[i][1], sideBotPts[i][2] + dz]
          ];
          const rFace = rawFace.map(p => rot3D(p, pitch, yaw));
          const pts = rFace.map(p => proj(p, cx, cy));
          const z = rFace.reduce((s, p) => s + p[2], 0) / 4;
          faces.push({
            pts, z,
            fill: hl === 'faces' ? (i % 2 === 0 ? '#93C5FD' : '#60A5FA') : (i % 2 === 0 ? '#BAE6FD' : '#7DD3FC'),
            stroke: '#4E290D', sw: 1.9,
            opacity: hl === 'edges' || hl === 'vertices' ? 0.24 : 0.88
          });
        }
      } else {
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          // 錐體三角形側面保持原始高度，explode > 0 時沿各面外法線微微浮開與下底面分離！
          const midA = ((i + 0.5) / n) * Math.PI * 2 + Math.PI / n;
          const dx = Math.cos(midA) * expSideR * 0.85, dz = Math.sin(midA) * expSideR * 0.85;
          const dyLift = -explode * 4;
          const rawFace = [
            [apex[0] + dx * 0.55, apex[1] + dyLift, apex[2] + dz * 0.55],
            [sideBotPts[i][0] + dx, sideBotPts[i][1] + dyLift, sideBotPts[i][2] + dz],
            [sideBotPts[j][0] + dx, sideBotPts[j][1] + dyLift, sideBotPts[j][2] + dz]
          ];
          const rFace = rawFace.map(p => rot3D(p, pitch, yaw));
          const pts = rFace.map(p => proj(p, cx, cy));
          const z = rFace.reduce((s, p) => s + p[2], 0) / 3;
          faces.push({
            pts, z,
            fill: hl === 'faces' ? (i % 2 === 0 ? '#DDD6FE' : '#C4B5FD') : (i % 2 === 0 ? '#E9D5FF' : '#D8B4FE'),
            stroke: '#4E290D', sw: 1.9,
            opacity: hl === 'edges' || hl === 'vertices' ? 0.24 : 0.88
          });
        }
      }

      faces.sort((a, b) => a.z - b.z);
      let svg = faces.map(f => {
        const s = f.pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
        return `<polygon points="${s}" fill="${f.fill}" fill-opacity="${f.opacity}" stroke="${f.stroke}" stroke-width="${f.sw}" stroke-linejoin="round"/>`;
      }).join('');

      // 邊數分色高亮模式（柱體 3 色：上底紅＋下底綠＋側邊藍；錐體 2 色：底邊綠＋側邊橘）
      if (hl === 'edges') {
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          svg += `<line x1="${pBot[i][0].toFixed(1)}" y1="${pBot[i][1].toFixed(1)}" x2="${pBot[j][0].toFixed(1)}" y2="${pBot[j][1].toFixed(1)}" stroke="#059669" stroke-width="3.6" stroke-linecap="round"/>`;
          if (isPrism) {
            svg += `<line x1="${pTop[i][0].toFixed(1)}" y1="${pTop[i][1].toFixed(1)}" x2="${pTop[j][0].toFixed(1)}" y2="${pTop[j][1].toFixed(1)}" stroke="#DC2626" stroke-width="3.6" stroke-linecap="round"/>`;
            svg += `<line x1="${pTop[i][0].toFixed(1)}" y1="${pTop[i][1].toFixed(1)}" x2="${pBot[i][0].toFixed(1)}" y2="${pBot[i][1].toFixed(1)}" stroke="#2563EB" stroke-width="3.6" stroke-linecap="round"/>`;
          } else {
            svg += `<line x1="${pApex[0].toFixed(1)}" y1="${pApex[1].toFixed(1)}" x2="${pBot[i][0].toFixed(1)}" y2="${pBot[i][1].toFixed(1)}" stroke="#EA580C" stroke-width="3.6" stroke-linecap="round"/>`;
          }
        }
      }

      // 頂點亮燈模式（柱體：上底紅＋下底藍；錐體：底面藍＋最頂端紅星！）
      if (hl === 'vertices') {
        pBot.forEach(p => {
          svg += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5.6" fill="#2563EB" stroke="#FFFFFF" stroke-width="2"/>`;
        });
        if (isPrism) {
          pTop.forEach(p => {
            svg += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5.6" fill="#DC2626" stroke="#FFFFFF" stroke-width="2"/>`;
          });
        } else {
          svg += `<circle cx="${pApex[0].toFixed(1)}" cy="${pApex[1].toFixed(1)}" r="7.5" fill="#DC2626" stroke="#FEF08A" stroke-width="2.6"/>`;
        }
      }

      // 命名關：標記底面邊數 1..n 幫助學生直接數清楚！
      if (highlightBase) {
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          svg += `<line x1="${pBot[i][0].toFixed(1)}" y1="${pBot[i][1].toFixed(1)}" x2="${pBot[j][0].toFixed(1)}" y2="${pBot[j][1].toFixed(1)}" stroke="#EA580C" stroke-width="4" stroke-linecap="round"/>`;
          svg += `<circle cx="${pBot[i][0].toFixed(1)}" cy="${pBot[i][1].toFixed(1)}" r="4.5" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.6"/>`;
        }
      }

      return svg;
    };

    // ① 柱體 vs 錐體差異對照 (compare)
    if (mode === 'compare') {
      let yaw = 0.55;
      let rafId = null;
      let expRafId = null;
      let spinning = false;
      let hlBase = false;
      let expVal = 0;

      container.innerHTML = `
        <div class="w-full space-y-2.5 text-center">
          <div class="grid grid-cols-2 gap-2.5">
            <div class="rounded-2xl bg-white border-2 border-[#7DD3FC] p-2.5 space-y-1">
              <div class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900 text-xs font-black">🏛️ 柱體（像柱子）</div>
              <svg data-pp-prism viewBox="0 0 160 156" class="w-full max-w-[162px] h-auto mx-auto"></svg>
              <div class="text-xs font-extrabold text-[#4A2002] space-y-0.5 text-left px-1">
                <div>🟨 <b>2 個</b>上下全等的底面</div>
                <div>🟦 側面是<b>長方形或正方形</b></div>
              </div>
            </div>
            <div class="rounded-2xl bg-white border-2 border-[#C4B5FD] p-2.5 space-y-1">
              <div class="inline-block px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-900 text-xs font-black">🔺 錐體（頂端尖尖）</div>
              <svg data-pp-pyr viewBox="0 0 160 156" class="w-full max-w-[162px] h-auto mx-auto"></svg>
              <div class="text-xs font-extrabold text-[#4A2002] space-y-0.5 text-left px-1">
                <div>🟨 只有 <b>1 個</b>底面</div>
                <div>🟪 側面全部是<b>三角形</b></div>
              </div>
            </div>
          </div>
          <div class="flex justify-center gap-2 flex-wrap">
            <button type="button" data-pp-spin class="btn-amber-3d px-4 py-1.5 rounded-full text-xs font-black cursor-pointer">🔄 360° 旋轉對照</button>
            <button type="button" data-pp-hl class="btn-cream px-3.5 py-1.5 rounded-full text-xs font-black cursor-pointer">✨ 分開底面與側面</button>
          </div>
        </div>
      `;

      const pSvg = container.querySelector('[data-pp-prism]');
      const ySvg = container.querySelector('[data-pp-pyr]');
      const spinBtn = container.querySelector('[data-pp-spin]');
      const hlBtn = container.querySelector('[data-pp-hl]');

      const paint = () => {
        pSvg.innerHTML = drawPolySolid({ kind: 'prism', n: 4, yaw, cx: 80, cy: 78, R: 32, H: 48, hl: expVal > 0.1 ? 'faces' : 'none', explode: expVal });
        ySvg.innerHTML = drawPolySolid({ kind: 'pyramid', n: 4, yaw, cx: 80, cy: 78, R: 35, H: 54, hl: expVal > 0.1 ? 'faces' : 'none', explode: expVal });
      };
      paint();

      spinBtn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        if (spinning) {
          spinning = false;
          if (rafId) cancelAnimationFrame(rafId);
          spinBtn.textContent = '🔄 360° 旋轉對照';
          return;
        }
        spinning = true;
        spinBtn.textContent = '⏸ 暫停旋轉';
        const sYaw = yaw, t0 = performance.now(), dur = 4200;
        const step = (now) => {
          if (!container.isConnected || !spinning) return;
          const u = Math.min(1, (now - t0) / dur);
          yaw = sYaw + u * Math.PI * 2;
          paint();
          if (u < 1) rafId = requestAnimationFrame(step);
          else { spinning = false; yaw = sYaw; paint(); spinBtn.textContent = '🔄 360° 旋轉對照'; }
        };
        rafId = requestAnimationFrame(step);
      });

      hlBtn.addEventListener('click', () => {
        MathKit.SoundFX.pop(2);
        hlBase = !hlBase;
        hlBtn.textContent = hlBase ? '🧱 合回原狀' : '✨ 分開底面與側面';
        if (expRafId) cancelAnimationFrame(expRafId);
        const from = expVal, to = hlBase ? 1 : 0, t0 = performance.now(), dur = 480;
        const stepExp = (now) => {
          if (!container.isConnected) return;
          const u = Math.min(1, (now - t0) / dur);
          const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          expVal = from + (to - from) * e;
          paint();
          if (u < 1) expRafId = requestAnimationFrame(stepExp); else expRafId = null;
        };
        expRafId = requestAnimationFrame(stepExp);
      });
      return;
    }

    // ② 命名規則：由底面形狀決定 (naming)
    if (mode === 'naming') {
      let yaw = 0.48, pitch = -0.58;
      let rafId = null;
      let showBase = false;
      const targetKind = cfg.kindType || 'pyramid';
      const targetN = cfg.sides || 5;

      container.innerHTML = `
        <div class="w-full space-y-2 text-center select-none">
          <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2.5 space-y-1.5">
            <div class="inline-block px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-black">
              🏷️ 命名秘訣：先看「底面形狀」，再看是「柱體」還是「錐體」！
            </div>
            <svg data-nm-svg viewBox="0 0 280 164" class="w-full max-w-[300px] h-auto mx-auto touch-none cursor-grab active:cursor-grabbing"></svg>
            <div class="text-xs font-bold text-[#6E4014]">👆 左右上下滑動可 360° 翻看底面形狀，或點按鈕「翻到底面數邊數」！</div>
          </div>
          <div class="flex justify-center gap-2 flex-wrap">
            <button type="button" data-nm-base class="btn-amber-3d px-4 py-1.5 rounded-full text-xs font-black cursor-pointer">🔍 翻到底面數邊數！</button>
            <button type="button" data-nm-spin class="btn-cream px-3.5 py-1.5 rounded-full text-xs font-black cursor-pointer">🔄 360° 旋轉觀察</button>
          </div>
        </div>
      `;

      const svgEl = container.querySelector('[data-nm-svg]');
      const baseBtn = container.querySelector('[data-nm-base]');
      const spinBtn = container.querySelector('[data-nm-spin]');

      const paint = () => {
        svgEl.innerHTML = drawPolySolid({
          kind: targetKind, n: targetN, yaw, pitch, cx: 140, cy: 84, R: 52, H: 74, highlightBase: showBase
        });
      };
      paint();

      let drag = false, lx = 0, ly = 0;
      svgEl.addEventListener('pointerdown', (e) => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        drag = true; lx = e.clientX; ly = e.clientY;
        try { svgEl.setPointerCapture(e.pointerId); } catch {}
      });
      svgEl.addEventListener('pointermove', (e) => {
        if (!drag) return;
        yaw += (e.clientX - lx) * 0.02;
        pitch = Math.max(-1.45, Math.min(1.45, pitch + (e.clientY - ly) * 0.02));
        lx = e.clientX; ly = e.clientY;
        paint();
      });
      svgEl.addEventListener('pointerup', () => { drag = false; });
      svgEl.addEventListener('pointercancel', () => { drag = false; });

      baseBtn.addEventListener('click', () => {
        MathKit.SoundFX.pop(2);
        if (rafId) cancelAnimationFrame(rafId);
        showBase = !showBase;
        const p0 = pitch, p1 = showBase ? 1.18 : -0.58;
        baseBtn.textContent = showBase ? '↩️ 轉回立體正面' : '🔍 翻到底面數邊數！';
        const t0 = performance.now(), dur = 750;
        const step = (now) => {
          if (!container.isConnected) return;
          const u = Math.min(1, (now - t0) / dur);
          const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          pitch = p0 + (p1 - p0) * e;
          paint();
          if (u < 1) rafId = requestAnimationFrame(step); else rafId = null;
        };
        rafId = requestAnimationFrame(step);
      });

      spinBtn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        if (rafId) cancelAnimationFrame(rafId);
        const y0 = yaw, t0 = performance.now(), dur = 3600;
        const step = (now) => {
          if (!container.isConnected) return;
          const u = Math.min(1, (now - t0) / dur);
          yaw = y0 + u * Math.PI * 2;
          paint();
          if (u < 1) rafId = requestAnimationFrame(step); else rafId = null;
        };
        rafId = requestAnimationFrame(step);
      });
      return;
    }

    // ③ & ④ 柱體／錐體 3D 動畫觀察 ＋ 系統規律互動表格填寫 (prism_table / pyramid_table)
    if (mode === 'prism_table' || mode === 'pyramid_table') {
      const isPrism = mode === 'prism_table';
      const rows = cfg.rows || [];
      const blankKeys = [];
      rows.forEach(r => {
        ['v', 'e', 'f'].forEach(col => {
          if (r[col] && typeof r[col] === 'object' && r[col].key) blankKeys.push(r[col].key);
        });
      });

      if (!vState.ppSides) vState.ppSides = 5;
      if (!vState.ppHl) vState.ppHl = 'edges';
      if (typeof vState.ppYaw !== 'number') vState.ppYaw = 0.52;
      if (!vState.tableAns || typeof vState.tableAns !== 'object') {
        vState.tableAns = {};
        if (vState.solved && cfg.expected) {
          Object.entries(cfg.expected).forEach(([k, val]) => { vState.tableAns[k] = String(val); });
        }
      }
      if (!vState.activeCell && blankKeys.length) vState.activeCell = blankKeys[0];
      if (!Array.isArray(vState.tableWrong)) vState.tableWrong = [];

      let rafId = null;
      const shapeNames = { 3: isPrism ? '三角柱' : '三角錐', 4: isPrism ? '四角柱' : '四角錐', 5: isPrism ? '五角柱' : '五角錐', 6: isPrism ? '六角柱' : '六角錐' };

      const hlLegend = () => {
        const n = vState.ppSides;
        if (vState.ppHl === 'vertices') {
          return isPrism
            ? `🔴 頂點數：上底 ${n} 個（紅）＋ 下底 ${n} 個（藍）＝ 底面頂點 × 2 ＝ ${n * 2} 個`
            : `🔴 頂點數：底面 ${n} 個（藍）＋ 最頂端 1 個（紅）＝ 底面頂點 ＋ 1 ＝ ${n + 1} 個`;
        }
        if (vState.ppHl === 'edges') {
          return isPrism
            ? `🟠 邊數：上底 ${n} 條（紅）＋ 下底 ${n} 條（綠）＋ 側邊 ${n} 條（藍）＝ 底面邊數 × 3 ＝ ${n * 3} 條`
            : `🟠 邊數：底面 ${n} 條（綠）＋ 側邊 ${n} 條（橘）＝ 底面邊數 × 2 ＝ ${n * 2} 條`;
        }
        return isPrism
          ? `🟦 面數：側面 ${n} 個（底面邊數決定）＋ 上下 2 個底面 ＝ ${n} ＋ 2 ＝ ${n + 2} 個面`
          : `🟦 面數：側面 ${n} 個（底面邊數決定）＋ 下方 1 個底面 ＝ ${n} ＋ 1 ＝ ${n + 1} 個面`;
      };

      const draw = () => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        const n = vState.ppSides;
        const svgContent = drawPolySolid({
          kind: isPrism ? 'prism' : 'pyramid',
          n, yaw: vState.ppYaw, cx: 120, cy: 82, R: 36, H: 50,
          hl: vState.ppHl, explode: vState.ppHl === 'faces' ? 1 : 0
        });

        const cellHtml = (val) => {
          if (typeof val !== 'object') {
            return `<td class="py-1.5 px-1 font-extrabold text-[#5C3310] tabular-nums">${val}</td>`;
          }
          const k = val.key;
          const cur = vState.tableAns[k] || '';
          const isAct = !vState.solved && vState.activeCell === k;
          const isBad = vState.tableWrong.includes(k);
          return `
            <td class="py-1 px-1">
              <button type="button" data-tbl-cell="${k}" class="w-11 sm:w-12 h-9 rounded-xl border-2 text-sm sm:text-base font-black tabular-nums cursor-pointer transition ${
                vState.solved
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                  : isBad
                    ? 'bg-rose-50 border-rose-500 text-rose-700 ring-2 ring-rose-300'
                    : isAct
                      ? 'bg-amber-100 border-[#D97706] text-[#7A3B08] ring-2 ring-amber-300'
                      : 'bg-white border-[#D9B98A] text-[#4A2002]'
              }">${cur || '？'}</button>
            </td>
          `;
        };

        container.innerHTML = `
          <div class="w-full space-y-2.5 text-center select-none">
            <!-- 上半部：互動 3D 動畫觀察台 -->
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2.5 space-y-1.5">
              <div class="flex justify-center gap-1 flex-wrap">
                ${[3, 4, 5, 6].map(s => `
                  <button type="button" data-pp-sides="${s}" class="${n === s ? 'btn-amber-3d' : 'btn-cream'} px-2.5 py-1 rounded-full text-xs font-black cursor-pointer">${shapeNames[s]}</button>
                `).join('')}
              </div>
              <div class="flex flex-col sm:flex-row items-center justify-center gap-2">
                <svg data-pp-3d viewBox="0 0 240 164" class="w-56 h-36 touch-none cursor-grab active:cursor-grabbing shrink-0">${svgContent}</svg>
                <div class="flex sm:flex-col justify-center gap-1.5 flex-wrap">
                  <button type="button" data-pp-hl="vertices" class="${vState.ppHl === 'vertices' ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1 rounded-full text-xs font-black cursor-pointer">🔴 頂點（${isPrism ? '×2' : '+1'}）</button>
                  <button type="button" data-pp-hl="edges"    class="${vState.ppHl === 'edges'    ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1 rounded-full text-xs font-black cursor-pointer">🟠 邊數（${isPrism ? '×3' : '×2'}）</button>
                  <button type="button" data-pp-hl="faces"    class="${vState.ppHl === 'faces'    ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1 rounded-full text-xs font-black cursor-pointer">🟦 面數（${isPrism ? '+2' : '+1'}）</button>
                  <button type="button" data-pp-spin          class="btn-cream px-3 py-1 rounded-full text-xs font-black cursor-pointer">🔄 旋轉 360°</button>
                </div>
              </div>
              <div class="rounded-xl bg-[#FFF8E6] border border-[#EED29A] px-2.5 py-1 text-xs font-black text-[#6E4014]">${hlLegend()}</div>
            </div>

            <!-- 下半部：系統記憶觀察表格 -->
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2 overflow-x-auto">
              <table class="w-full text-xs sm:text-sm text-center border-collapse">
                <thead>
                  <tr class="bg-amber-50 text-[#7A3B08] font-black border-b-2 border-[#EED29A]">
                    <th class="py-1.5 px-1">名稱</th>
                    <th class="py-1.5 px-1">底面邊數</th>
                    <th class="py-1.5 px-1">頂點數<div class="text-[10px] text-rose-600">${isPrism ? '底面×2' : '底面+1'}</div></th>
                    <th class="py-1.5 px-1">邊數<div class="text-[10px] text-amber-700">${isPrism ? '底面×3' : '底面×2'}</div></th>
                    <th class="py-1.5 px-1">面數<div class="text-[10px] text-sky-700">${isPrism ? '底面+2' : '底面+1'}</div></th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#F3E5C8]">
                  ${rows.map(r => `
                    <tr>
                      <td class="py-1.5 px-1 font-black text-[#4A2002] whitespace-nowrap">${r.name}</td>
                      <td class="py-1.5 px-1 font-black text-amber-800">${r.n}</td>
                      ${cellHtml(r.v)}
                      ${cellHtml(r.e)}
                      ${cellHtml(r.f)}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>

            ${!vState.solved ? `
              <div class="bg-[#FFF8E6] border-2 border-[#EED29A] rounded-2xl p-2 space-y-1.5">
                <div class="text-xs font-extrabold text-[#7A3B08]">👆 先點上面表格的「？」空格，再按下方數字鍵填寫（最多兩位數）：</div>
                <div class="grid grid-cols-6 gap-1.5 max-w-xs mx-auto">
                  ${[1,2,3,4,5,6,7,8,9,0].map(d => `
                    <button type="button" data-tbl-key="${d}" class="btn-cream h-10 rounded-xl text-base font-black cursor-pointer">${d}</button>
                  `).join('')}
                  <button type="button" data-tbl-key="back" class="btn-cream h-10 rounded-xl text-sm font-black cursor-pointer">⌫</button>
                  <button type="button" data-tbl-key="next" class="btn-amber-3d h-10 rounded-xl text-xs font-black cursor-pointer">下一格</button>
                </div>
              </div>
            ` : ''}
          </div>
        `;

        // 3D 拖曳旋轉
        const svgEl = container.querySelector('[data-pp-3d]');
        let drag = false, lx = 0;
        svgEl.addEventListener('pointerdown', (e) => {
          if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
          drag = true; lx = e.clientX;
          try { svgEl.setPointerCapture(e.pointerId); } catch {}
        });
        svgEl.addEventListener('pointermove', (e) => {
          if (!drag) return;
          vState.ppYaw += (e.clientX - lx) * 0.02;
          lx = e.clientX;
          svgEl.innerHTML = drawPolySolid({
            kind: isPrism ? 'prism' : 'pyramid',
            n: vState.ppSides, yaw: vState.ppYaw, cx: 120, cy: 82, R: 36, H: 50,
            hl: vState.ppHl, explode: vState.ppHl === 'faces' ? 1 : 0
          });
        });
        svgEl.addEventListener('pointerup', () => { drag = false; });
        svgEl.addEventListener('pointercancel', () => { drag = false; });

        container.querySelectorAll('[data-pp-sides]').forEach(b => b.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.ppSides = Number(b.dataset.ppSides);
          draw();
        }));
        container.querySelectorAll('[data-pp-hl]').forEach(b => b.addEventListener('click', () => {
          MathKit.SoundFX.pop(2);
          vState.ppHl = b.dataset.ppHl;
          draw();
        }));
        container.querySelector('[data-pp-spin]').addEventListener('click', () => {
          MathKit.SoundFX.click();
          if (rafId) cancelAnimationFrame(rafId);
          const y0 = vState.ppYaw, t0 = performance.now(), dur = 3200;
          const step = (now) => {
            if (!container.isConnected) return;
            const u = Math.min(1, (now - t0) / dur);
            vState.ppYaw = y0 + u * Math.PI * 2;
            svgEl.innerHTML = drawPolySolid({
              kind: isPrism ? 'prism' : 'pyramid',
              n: vState.ppSides, yaw: vState.ppYaw, cx: 120, cy: 82, R: 36, H: 50,
              hl: vState.ppHl, explode: vState.ppHl === 'faces' ? 1 : 0
            });
            if (u < 1) rafId = requestAnimationFrame(step); else rafId = null;
          };
          rafId = requestAnimationFrame(step);
        });

        container.querySelectorAll('[data-tbl-cell]').forEach(b => b.addEventListener('click', () => {
          if (vState.solved) return;
          MathKit.SoundFX.click();
          vState.activeCell = b.dataset.tblCell;
          vState.tableWrong = vState.tableWrong.filter(x => x !== vState.activeCell);
          draw();
        }));
        container.querySelectorAll('[data-tbl-key]').forEach(b => b.addEventListener('click', () => {
          if (vState.solved || !vState.activeCell) return;
          const key = b.dataset.tblKey;
          const k = vState.activeCell;
          vState.tableWrong = vState.tableWrong.filter(x => x !== k);
          if (key === 'next') {
            MathKit.SoundFX.click();
            const idx = blankKeys.indexOf(k);
            vState.activeCell = blankKeys[(idx + 1) % blankKeys.length];
            draw();
            return;
          }
          if (key === 'back') {
            MathKit.SoundFX.click();
            vState.tableAns[k] = (vState.tableAns[k] || '').slice(0, -1);
            draw();
            return;
          }
          MathKit.SoundFX.pop(1);
          const cur = vState.tableAns[k] || '';
          vState.tableAns[k] = (cur.length >= 2 ? key : cur + key);
          draw();
        }));
      };
      draw();
      return;
    }

    // ⑥ & ⑧ 圓柱側面慢速展開動畫（真實沿底面圓周切線拉開：圓柱滾動攤平 → 紅線底面圓周長連續拉直成長方形的長！）
    if (mode === 'cylinder_unfold' || mode === 'cylinder_area') {
      const isArea = mode === 'cylinder_area';
      const circVal = cfg.circumference || 20;
      const heightVal = cfg.height || 8;
      const unitLbl = cfg.unit || '公分';
      if (typeof vState.cylPct !== 'number') vState.cylPct = 0;
      let rafId = null;
      let playing = false;

      const renderCylinderFrame = (pct) => {
        // 0..18: 紅線沿底面圓周一圈標記「底面圓周長」；18..100: 沿著底面切線平滑拉開成長方形！
        const pTrace = Math.min(1, pct / 18);
        const uRaw = Math.max(0, Math.min(1, (pct - 18) / 82));
        const u = uRaw < 0.5 ? 2 * uRaw * uRaw : 1 - Math.pow(-2 * uRaw + 2, 2) / 2;

        const W = 320, H = 228;
        const R0 = 24;
        const L = 2 * Math.PI * R0; // ≈ 150.8 px，精準等於展開後的長方形寬度！
        const cylH = 66;
        const ry3d = R0 * 0.36; // ≈ 8.64 px
        const rectTopY = 82;
        const rectBotY = rectTopY + cylH; // 148
        const cylTopCy = rectTopY - ry3d; // 73.36（使圓柱前緣底點精準貼齊 rectTopY）
        const cylBotCy = rectBotY - ry3d; // 139.36（使圓柱前緣底點精準貼齊 rectBotY）

        // 隨拉開進度 u，圓柱中心往左平滑滾動，讓「剩餘圓柱＋已拉平長方形」始終置中！
        const canX = 160 - (u * L) / 2;
        const peeledW = u * L;
        const rightEdgeX = canX + peeledW;

        const wrapThetaMax = (1 - u) * Math.PI * 2;
        const ptRim = (theta, cyBase) => [canX + R0 * Math.sin(theta), cyBase + ry3d * Math.cos(theta)];

        // 輔助：畫某段角度區間 [a0, a1] 的光滑曲面（無條紋接縫！）
        const buildArcRibbonPath = (a0, a1) => {
          const steps = Math.max(8, Math.ceil(Math.abs(a1 - a0) * 14));
          let d = '';
          for (let i = 0; i <= steps; i++) {
            const th = a0 + (a1 - a0) * (i / steps);
            const [x, y] = ptRim(th, cylTopCy);
            d += (i === 0 ? 'M' : 'L') + `${x.toFixed(1)},${y.toFixed(1)} `;
          }
          for (let i = steps; i >= 0; i--) {
            const th = a0 + (a1 - a0) * (i / steps);
            const [x, y] = ptRim(th, cylBotCy);
            d += `L${x.toFixed(1)},${y.toFixed(1)} `;
          }
          return d + 'Z';
        };
        const buildRimStrokePath = (a0, a1, cyBase) => {
          const steps = Math.max(8, Math.ceil(Math.abs(a1 - a0) * 16));
          let d = '';
          for (let i = 0; i <= steps; i++) {
            const th = a0 + (a1 - a0) * (i / steps);
            const [x, y] = ptRim(th, cyBase);
            d += (i === 0 ? 'M' : 'L') + `${x.toFixed(1)},${y.toFixed(1)} `;
          }
          return d;
        };

        const gId = isArea ? 'cylGradArea' : 'cylGradUnfold';
        const flatFill = isArea ? '#FEF08A' : '#BAE6FD';

        let svg = `
          <defs>
            <linearGradient id="${gId}" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="${isArea ? '#FDE68A' : '#7DD3FC'}"/>
              <stop offset="35%" stop-color="${isArea ? '#FEF9C3' : '#E0F2FE'}"/>
              <stop offset="72%" stop-color="${isArea ? '#FDE047' : '#BAE6FD'}"/>
              <stop offset="100%" stop-color="${isArea ? '#F59E0B' : '#38BDF8'}"/>
            </linearGradient>
          </defs>
        `;

        // 1. 淡虛線滾動底圓參考（讓孩子感覺圓柱沿著底面邊滾邊拉平）
        const ghostOp = u < 0.96 ? Math.max(0.15, (1 - u) * 0.55) : 0;
        if (ghostOp > 0.02) {
          svg += `<ellipse cx="${canX.toFixed(1)}" cy="${cylBotCy.toFixed(1)}" rx="${R0}" ry="${ry3d.toFixed(1)}" fill="#FEF9C3" fill-opacity="${(ghostOp * 0.7).toFixed(2)}" stroke="#B45309" stroke-width="1.3" stroke-dasharray="3 2" opacity="${ghostOp.toFixed(2)}"/>`;
        }

        // 2. 背面尚包覆的弧段（θ ∈ [π/2, 3π/2] 與 [0, wrapThetaMax] 的交集）
        const backStart = Math.max(Math.PI * 0.5, 0);
        const backEnd = Math.min(Math.PI * 1.5, wrapThetaMax);
        if (backEnd > backStart + 0.02) {
          svg += `<path d="${buildArcRibbonPath(backStart, backEnd)}" fill="${isArea ? '#FDE68A' : '#7DD3FC'}" fill-opacity="0.55" stroke="#4E290D" stroke-width="1.4"/>`;
          if (pct > 0) {
            const trEnd = Math.min(backEnd, pTrace * Math.PI * 2);
            if (trEnd > backStart + 0.02) {
              svg += `<path d="${buildRimStrokePath(backStart, trEnd, cylBotCy)}" fill="none" stroke="#DC2626" stroke-width="3.2" stroke-linecap="round" opacity="0.55"/>`;
            }
          }
        }

        // 3. 上下圓形底面（滾動過程緊貼圓柱；u >= 0.78 時優雅翻平貼齊展開後的長方形上下緣！）
        const pFlip = Math.max(0, Math.min(1, (u - 0.78) / 0.22));
        const eFlip = pFlip < 0.5 ? 2 * pFlip * pFlip : 1 - Math.pow(-2 * pFlip + 2, 2) / 2;
        const baseCx = canX + (160 - canX) * eFlip;
        const baseRy = ry3d + (R0 - ry3d) * eFlip;
        const botDiskCy = cylBotCy + ((rectBotY + R0) - cylBotCy) * eFlip;
        const topDiskCy = cylTopCy + ((rectTopY - R0) - cylTopCy) * eFlip;

        svg += `<ellipse cx="${baseCx.toFixed(1)}" cy="${botDiskCy.toFixed(1)}" rx="${R0}" ry="${baseRy.toFixed(1)}" fill="#FEF08A" stroke="#7A3B08" stroke-width="2.1"/>`;
        const topDiskOp = isArea ? Math.max(0, 1 - u * 1.4) : 1;
        if (topDiskOp > 0.03) {
          svg += `<ellipse cx="${baseCx.toFixed(1)}" cy="${topDiskCy.toFixed(1)}" rx="${R0}" ry="${baseRy.toFixed(1)}" fill="#FEF08A" stroke="#7A3B08" stroke-width="2.1" opacity="${topDiskOp.toFixed(2)}"/>`;
        }

        // 4. 正面尚包覆的弧段（段 A：[0, min(π/2, wrapThetaMax)]，段 B：[3π/2, wrapThetaMax]）
        const drawFrontArc = (a0, a1) => {
          if (a1 <= a0 + 0.02) return;
          svg += `<path d="${buildArcRibbonPath(a0, a1)}" fill="url(#${gId})" stroke="#4E290D" stroke-width="2" stroke-linejoin="round"/>`;
          const trLim = pTrace * Math.PI * 2;
          const r1 = Math.min(a1, trLim);
          if (r1 > a0 + 0.01) {
            svg += `<path d="${buildRimStrokePath(a0, r1, cylBotCy)}" fill="none" stroke="#DC2626" stroke-width="4.2" stroke-linecap="round"/>`;
          }
        };
        drawFrontArc(0, Math.min(Math.PI * 0.5, wrapThetaMax));
        if (wrapThetaMax > Math.PI * 1.5 + 0.02) {
          drawFrontArc(Math.PI * 1.5, wrapThetaMax);
        }

        if (u < 0.12) {
          svg += `<ellipse cx="${canX.toFixed(1)}" cy="${cylTopCy.toFixed(1)}" rx="${R0}" ry="${ry3d.toFixed(1)}" fill="#FEF08A" stroke="#7A3B08" stroke-width="2.1"/>`;
        }

        // 5. 已經沿底面切線拉平的長方形側面（寬度 = u × 圓周長 L，無縫銜接在 canX！）
        if (peeledW > 0.8) {
          svg += `<rect x="${canX.toFixed(1)}" y="${rectTopY}" width="${peeledW.toFixed(1)}" height="${cylH}" fill="${flatFill}" stroke="#4E290D" stroke-width="2.1" stroke-linejoin="round"/>`;
          svg += `<line x1="${canX.toFixed(1)}" y1="${rectBotY}" x2="${rightEdgeX.toFixed(1)}" y2="${rectBotY}" stroke="#DC2626" stroke-width="4.4" stroke-linecap="round"/>`;
        }

        // 6. 亮藍色「剪開邊／柱高」（在拉開最右端帶著拉動箭頭！）
        svg += `<line x1="${rightEdgeX.toFixed(1)}" y1="${rectTopY}" x2="${rightEdgeX.toFixed(1)}" y2="${rectBotY}" stroke="#2563EB" stroke-width="3.6" stroke-linecap="round"/>`;
        if (u > 0.03 && u < 0.96) {
          svg += `<text x="${(rightEdgeX + 8).toFixed(1)}" y="${(rectTopY + 14).toFixed(1)}" font-size="11" font-weight="900" fill="#2563EB">→ 拉開</text>`;
        } else if (u <= 0.03) {
          svg += `<text x="${(canX + R0 + 6).toFixed(1)}" y="${(rectTopY + 8).toFixed(1)}" font-size="12">✂️</text>`;
        }

        // 7. 頂部說明膠囊 ＋ 零重疊標註標籤
        const badgeText = u > 0.92
          ? (isArea
              ? `✨ 拉平完成：長 ${circVal}${unitLbl} × 寬 ${heightVal}${unitLbl} ＝ ${vState.solved ? (circVal * heightVal) + ' 平方' + unitLbl : '？'}`
              : '✨ 拉平完成！側面是「長方形」，紅線的長 ＝ 底面圓周長！')
          : u > 0.04
            ? '👉 沿著底面圓周慢慢往右拉平…紅線長度完全不變喔！'
            : '🔴 紅線繞底面一圈是「底面圓周長」，藍線是「柱高」！';

        const lenLbl = isArea ? `長 ＝ 圓周長 ${circVal} ${unitLbl}` : (u > 0.65 ? '長 ＝ 底面圓周長' : '底面圓周長');
        const hLbl = isArea ? `高 ${heightVal}${unitLbl}` : '柱高';
        const lblY = u > 0.78 ? 215 : 176;
        const hLblX = Math.min(W - 30, Math.max(canX + R0 + 22, rightEdgeX + 24));

        svg += `
          <rect x="10" y="6" width="${W - 20}" height="22" rx="11" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.3"/>
          <text x="${W / 2}" y="21" text-anchor="middle" font-size="10.8" font-weight="900" fill="#7A3B08">${badgeText}</text>
          <rect x="${(160 - 66).toFixed(1)}" y="${(lblY - 13).toFixed(1)}" width="132" height="18" rx="9" fill="#FFFFFF" fill-opacity="0.92" stroke="#FCA5A5" stroke-width="1.2"/>
          <text x="160" y="${lblY}" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">${lenLbl}</text>
          <text x="${hLblX.toFixed(1)}" y="${(rectTopY + cylH / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="900" fill="#1D4ED8">${hLbl}</text>
        `;
        return svg;
      };

      const draw = () => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; playing = false; }
        container.innerHTML = `
          <div class="w-full space-y-2 text-center select-none">
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2.5 space-y-2">
              <svg data-cyl-svg viewBox="0 0 320 228" class="w-full max-w-[340px] h-auto mx-auto rounded-xl bg-gradient-to-b from-[#F8FAFC] to-[#FFFDF7]">
                ${renderCylinderFrame(vState.cylPct)}
              </svg>
              <div class="flex items-center gap-2 max-w-[260px] mx-auto">
                <span class="text-[11px] font-black text-[#8A5A32]">🥫 圓柱</span>
                <input data-cyl-slider type="range" min="0" max="100" value="${Math.round(vState.cylPct)}" class="flex-1 accent-[#D97706] cursor-pointer" />
                <span class="text-[11px] font-black text-[#8A5A32]">▭ 長方形</span>
              </div>
            </div>
            <div class="flex justify-center gap-2 flex-wrap">
              <button type="button" data-cyl-play class="btn-green-3d px-5 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
                ${vState.cylPct >= 95 ? '🔄 捲回圓柱再慢速看一次！' : (isArea ? '✂️ 沿底面慢慢拉開看面積！' : '✂️ 沿底面慢慢拉開圓柱側面！')}
              </button>
            </div>
          </div>
        `;

        const svgEl = container.querySelector('[data-cyl-svg]');
        const slider = container.querySelector('[data-cyl-slider]');
        const playBtn = container.querySelector('[data-cyl-play]');

        slider.addEventListener('input', () => {
          playing = false;
          if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
          vState.cylPct = Number(slider.value);
          svgEl.innerHTML = renderCylinderFrame(vState.cylPct);
          playBtn.textContent = vState.cylPct >= 95 ? '🔄 捲回圓柱再慢速看一次！' : (isArea ? '✂️ 沿底面慢慢拉開看面積！' : '✂️ 沿底面慢慢拉開圓柱側面！');
        });

        playBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          if (playing) {
            playing = false;
            if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
            playBtn.textContent = '▶️ 繼續慢速拉開';
            return;
          }
          if (vState.cylPct >= 95) vState.cylPct = 0;
          playing = true;
          playBtn.textContent = '⏸ 暫停觀察';
          const from = vState.cylPct;
          const dur = Math.max(1200, ((100 - from) / 100) * 4800);
          const t0 = performance.now();
          const step = (now) => {
            if (!container.isConnected || !playing) return;
            const u = Math.min(1, (now - t0) / dur);
            vState.cylPct = from + (100 - from) * u;
            slider.value = String(Math.round(vState.cylPct));
            svgEl.innerHTML = renderCylinderFrame(vState.cylPct);
            if (u < 1) rafId = requestAnimationFrame(step);
            else {
              playing = false; rafId = null;
              playBtn.textContent = '🔄 捲回圓柱再慢速看一次！';
              MathKit.SoundFX.pop(3);
            }
          };
          rafId = requestAnimationFrame(step);
        });
      };
      draw();
      return;
    }

    // ⑦ 圓錐側面慢速展開動畫（真實 3D 剛性沿底面圓周展開：母線 S 與弧長 2πR 恆定不變，平滑展開成乾淨無條紋扇形！）
    if (mode === 'cone_unfold') {
      if (typeof vState.conePct !== 'number') vState.conePct = 0;
      let rafId = null;
      let playing = false;

      const renderConeFrame = (pct) => {
        // 0..18: 紅線繞底面圓周一圈；18..100: 沿著底面圓周對稱平滑拉開成「扇形」！
        const pTrace = Math.min(1, pct / 18);
        const uRaw = Math.max(0, Math.min(1, (pct - 18) / 82));
        const e = uRaw < 0.5 ? 2 * uRaw * uRaw : 1 - Math.pow(-2 * uRaw + 2, 2) / 2;

        const W = 320, H = 228;
        const cx = 160, apexY = 38;
        const R = 26;                  // 底面圓半徑
        const S = 96;                  // 圓錐母線（扇形半徑，全程保持嚴格等長！）
        const beta0 = Math.asin(R / S); // 封閉圓錐半頂角
        // 剛性幾何展開：半頂角 β 從 beta0 平滑張開到 π/2（完全攤平），包覆角 Ω = 2πR / (S sin β) 確保弧長全程精準等於 2πR！
        const beta = beta0 + e * (Math.PI / 2 - beta0);
        const phi = e * (Math.PI / 2);
        const omega = (2 * Math.PI * R) / (S * Math.sin(beta));
        const pitch = -0.34 * (1 - e);
        const cosP = Math.cos(pitch), sinP = Math.sin(pitch);

        const projectRim = (t) => {
          const ang = t * omega;
          const x = S * Math.sin(beta) * Math.sin(ang);
          const y3 = S * Math.cos(beta) * Math.cos(phi) + S * Math.sin(beta) * Math.cos(ang) * Math.sin(phi);
          const z3 = -S * Math.cos(beta) * Math.sin(phi) + S * Math.sin(beta) * Math.cos(ang) * Math.cos(phi);
          const py = y3 * cosP - z3 * sinP;
          // 使用相對軸線的局部前後 cos(ang) 判斷正背面，確保閉合圓錐 100% 呈現完整立體外殼！
          return [cx + x, apexY + py, Math.cos(ang)];
        };

        const N = 64;
        const pts = [];
        for (let i = 0; i <= N; i++) pts.push(projectRim(-0.5 + i / N));
        const midPt = pts[N / 2];

        let backSegs = [];
        let frontPts = [];
        let curBack = [];
        for (let i = 0; i <= N; i++) {
          const p = pts[i];
          if (p[2] < -0.02) {
            curBack.push(p);
          } else {
            if (curBack.length >= 2) backSegs.push(curBack);
            curBack = [];
            frontPts.push(p);
          }
        }
        if (curBack.length >= 2) backSegs.push(curBack);

        let svg = `
          <defs>
            <linearGradient id="coneMantleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="${e > 0.7 ? '#DDD6FE' : '#C4B5FD'}"/>
              <stop offset="35%" stop-color="#F3E8FF"/>
              <stop offset="68%" stop-color="#E9D5FF"/>
              <stop offset="100%" stop-color="${e > 0.7 ? '#DDD6FE' : '#A78BFA'}"/>
            </linearGradient>
          </defs>
        `;

        // 1. 背面尚未完全展開的弧面（平滑單片，無條紋）
        backSegs.forEach(seg => {
          const d = `M${cx},${apexY} ` + seg.map(p => `L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ') + ' Z';
          svg += `<path d="${d}" fill="#C4B5FD" fill-opacity="0.58" stroke="#7C3AED" stroke-width="1"/>`;
        });

        // 2. 黃色圓形底面：閉合時精準對齊圓錐底部橢圓，隨展開進度 (e > 0.35) 平滑往下翻平貼齊扇形底弧！
        const pDisk = Math.max(0, Math.min(1, (e - 0.35) / 0.65));
        const eDisk = pDisk < 0.5 ? 2 * pDisk * pDisk : 1 - Math.pow(-2 * pDisk + 2, 2) / 2;
        const baseRy = R * (0.34 + 0.66 * eDisk);
        const cyClosed = midPt[1] - R * 0.34;
        const cyOpen = midPt[1] + R;
        const baseCy = cyClosed + (cyOpen - cyClosed) * eDisk;
        svg += `<ellipse cx="${cx}" cy="${Math.min(H - R - 26, baseCy).toFixed(1)}" rx="${R}" ry="${baseRy.toFixed(1)}" fill="#FEF08A" stroke="#7A3B08" stroke-width="2.2"/>`;

        // 3. 正面平滑圓錐／扇形主體（單一光滑漸層路徑，質感如繪本紙模！）
        if (frontPts.length >= 2) {
          const dFront = `M${cx},${apexY} ` + frontPts.map(p => `L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ') + ' Z';
          svg += `<path d="${dFront}" fill="url(#coneMantleGrad)" stroke="#4E290D" stroke-width="2.1" stroke-linejoin="round"/>`;
        }

        // 兩條展開邊（展開後呈現扇形半徑；未展開時標出剪開位置）
        if (e > 0.04) {
          svg += `<line x1="${cx}" y1="${apexY}" x2="${pts[0][0].toFixed(1)}" y2="${pts[0][1].toFixed(1)}" stroke="#4E290D" stroke-width="2.3" stroke-linecap="round"/>`;
          svg += `<line x1="${cx}" y1="${apexY}" x2="${pts[N][0].toFixed(1)}" y2="${pts[N][1].toFixed(1)}" stroke="#4E290D" stroke-width="2.3" stroke-linecap="round"/>`;
        } else {
          svg += `<text x="${(cx + R + 6).toFixed(1)}" y="${(apexY + 52).toFixed(1)}" font-size="12">✂️</text>`;
        }
        svg += `<circle cx="${cx}" cy="${apexY}" r="4.2" fill="#7C3AED" stroke="#FFFFFF" stroke-width="1.6"/>`;

        // 4. 亮紅色「底面圓周長 → 扇形弧長」追蹤弧線
        const halfSteps = Math.max(1, Math.round((N / 2) * pTrace));
        const iStart = Math.max(0, N / 2 - halfSteps);
        const iEnd = Math.min(N, N / 2 + halfSteps);
        let redArc = '';
        for (let i = iStart; i <= iEnd; i++) {
          if (pts[i][2] < -0.02 && e < 0.1) continue;
          redArc += (redArc ? 'L' : 'M') + `${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)} `;
        }
        if (redArc) svg += `<path d="${redArc}" fill="none" stroke="#DC2626" stroke-width="4.4" stroke-linecap="round"/>`;

        // 5. 頂部說明膠囊 ＋ 零重疊白底標籤膠囊（統一放在底圓下方，不遮擋紫扇形也不壓紅線！）
        const badgeText = e > 0.9
          ? '✨ 拉開完成！側面是「扇形」，紅線弧長 ＝ 底面圓周長！'
          : e > 0.04
            ? '👉 沿著底面圓周往兩側慢慢拉開成「扇形」…紅線長度不變！'
            : '🔴 紅線繞底面一圈就是「底面圓周長」！';

        const pillY = eDisk > 0.4 ? 215 : 178;
        const lblText = e > 0.65 ? '弧長 ＝ 底面圓周長' : '底面圓周長';

        svg += `
          <rect x="10" y="6" width="${W - 20}" height="22" rx="11" fill="#F5F3FF" stroke="#8B5CF6" stroke-width="1.3"/>
          <text x="${W / 2}" y="21" text-anchor="middle" font-size="10.8" font-weight="900" fill="#5B21B6">${badgeText}</text>
          <rect x="${(cx - 64).toFixed(1)}" y="${(pillY - 13).toFixed(1)}" width="128" height="18" rx="9" fill="#FFFFFF" fill-opacity="0.94" stroke="#FCA5A5" stroke-width="1.2"/>
          <text x="${cx}" y="${pillY}" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">${lblText}</text>
        `;
        return svg;
      };

      const draw = () => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; playing = false; }
        container.innerHTML = `
          <div class="w-full space-y-2 text-center select-none">
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2.5 space-y-2">
              <svg data-cone-svg viewBox="0 0 320 228" class="w-full max-w-[340px] h-auto mx-auto rounded-xl bg-gradient-to-b from-[#FAF5FF] to-[#FFFDF7]">
                ${renderConeFrame(vState.conePct)}
              </svg>
              <div class="flex items-center gap-2 max-w-[260px] mx-auto">
                <span class="text-[11px] font-black text-[#8A5A32]">🍦 圓錐</span>
                <input data-cone-slider type="range" min="0" max="100" value="${Math.round(vState.conePct)}" class="flex-1 accent-[#7C3AED] cursor-pointer" />
                <span class="text-[11px] font-black text-[#8A5A32]">🪭 扇形</span>
              </div>
            </div>
            <div class="flex justify-center gap-2 flex-wrap">
              <button type="button" data-cone-play class="btn-green-3d px-5 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
                ${vState.conePct >= 95 ? '🔄 捲回圓錐再慢速看一次！' : '✂️ 沿底面慢慢拉開圓錐側面！'}
              </button>
            </div>
          </div>
        `;

        const svgEl = container.querySelector('[data-cone-svg]');
        const slider = container.querySelector('[data-cone-slider]');
        const playBtn = container.querySelector('[data-cone-play]');

        slider.addEventListener('input', () => {
          playing = false;
          if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
          vState.conePct = Number(slider.value);
          svgEl.innerHTML = renderConeFrame(vState.conePct);
          playBtn.textContent = vState.conePct >= 95 ? '🔄 捲回圓錐再慢速看一次！' : '✂️ 沿底面慢慢拉開圓錐側面！';
        });

        playBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          if (playing) {
            playing = false;
            if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
            playBtn.textContent = '▶️ 繼續慢速拉開';
            return;
          }
          if (vState.conePct >= 95) vState.conePct = 0;
          playing = true;
          playBtn.textContent = '⏸ 暫停觀察';
          const from = vState.conePct;
          const dur = Math.max(1200, ((100 - from) / 100) * 4800);
          const t0 = performance.now();
          const step = (now) => {
            if (!container.isConnected || !playing) return;
            const u = Math.min(1, (now - t0) / dur);
            vState.conePct = from + (100 - from) * u;
            slider.value = String(Math.round(vState.conePct));
            svgEl.innerHTML = renderConeFrame(vState.conePct);
            if (u < 1) rafId = requestAnimationFrame(step);
            else {
              playing = false; rafId = null;
              playBtn.textContent = '🔄 捲回圓錐再慢速看一次！';
              MathKit.SoundFX.pop(3);
            }
          };
          rafId = requestAnimationFrame(step);
        });
      };
      draw();
      return;
    }
  }

  // =========================================================================
  // 高年級｜速率大冒險互動動畫實驗室（比快慢、公式三角、基礎軌跡、同向／相向／追趕動畫）
  // =========================================================================
  function renderSpeedLab(container, cfg, vState) {
    const mode = cfg.mode || 'compare_race';

    // ① 認識速率：起跑比較「每 1 秒」移動的距離 (compare_race)
    if (mode === 'compare_race') {
      if (typeof vState.raceT !== 'number') vState.raceT = 0; // 0..3 秒
      let rafId = null;
      let playing = false;

      const drawFrame = (t) => {
        // 可可：2 秒跑 12m (6 m/s)；狐狸：3 秒跑 15m (5 m/s)
        const dA = Math.min(12, t * 6);
        const dB = Math.min(15, t * 5);
        const toX = (m) => 38 + (m / 16) * 244;
        const xA = toX(dA), xB = toX(dB);
        const x1sA = toX(6), x1sB = toX(5);

        return `
          <rect x="0" y="0" width="310" height="172" rx="14" fill="#FFFDF7"/>
          <rect x="10" y="7" width="290" height="22" rx="11" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.2"/>
          <text x="155" y="21.5" text-anchor="middle" font-size="11" font-weight="900" fill="#7A3B08">⏱️ 目前時間：${t.toFixed(1)} 秒（觀察 t＝1 秒時誰跑得比較遠！）</text>

          <!-- 跑道 A：可可 -->
          <text x="14" y="54" font-size="11" font-weight="900" fill="#B45309">可可</text>
          <line x1="38" y1="62" x2="286" y2="62" stroke="#E5D3B3" stroke-width="6" stroke-linecap="round"/>
          <line x1="38" y1="62" x2="${xA.toFixed(1)}" y2="62" stroke="#F59E0B" stroke-width="6" stroke-linecap="round"/>
          ${t >= 1 ? `<line x1="${x1sA.toFixed(1)}" y1="45" x2="${x1sA.toFixed(1)}" y2="75" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="3 2"/><text x="${x1sA.toFixed(1)}" y="43" text-anchor="middle" font-size="9.5" font-weight="900" fill="#DC2626">1秒：6m</text>` : ''}
          <text x="${xA.toFixed(1)}" y="66" text-anchor="middle" font-size="19">🐱</text>
          <text x="292" y="52" text-anchor="end" font-size="10" font-weight="900" fill="#92400E">${dA.toFixed(1)}m / 2秒12m</text>

          <!-- 跑道 B：狐狸 -->
          <text x="14" y="114" font-size="11" font-weight="900" fill="#0369A1">狐狸</text>
          <line x1="38" y1="122" x2="286" y2="122" stroke="#E5D3B3" stroke-width="6" stroke-linecap="round"/>
          <line x1="38" y1="122" x2="${xB.toFixed(1)}" y2="122" stroke="#38BDF8" stroke-width="6" stroke-linecap="round"/>
          ${t >= 1 ? `<line x1="${x1sB.toFixed(1)}" y1="105" x2="${x1sB.toFixed(1)}" y2="135" stroke="#0284C7" stroke-width="1.8" stroke-dasharray="3 2"/><text x="${x1sB.toFixed(1)}" y="103" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0369A1">1秒：5m</text>` : ''}
          <text x="${xB.toFixed(1)}" y="126" text-anchor="middle" font-size="19">🦊</text>
          <text x="292" y="112" text-anchor="end" font-size="10" font-weight="900" fill="#075985">${dB.toFixed(1)}m / 3秒15m</text>

          <!-- 尺規刻度 -->
          ${[0, 5, 10, 15].map(m => {
            const x = toX(m);
            return `<line x1="${x.toFixed(1)}" y1="146" x2="${x.toFixed(1)}" y2="153" stroke="#94A3B8" stroke-width="1.5"/><text x="${x.toFixed(1)}" y="165" text-anchor="middle" font-size="10" font-weight="800" fill="#64748B">${m}m</text>`;
          }).join('')}
        `;
      };

      container.innerHTML = `
        <div class="w-full space-y-2 text-center select-none">
          <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2 space-y-1.5">
            <svg data-sp-svg viewBox="0 0 310 172" class="w-full max-w-[340px] h-auto mx-auto rounded-xl border border-[#F3E5C8]">
              ${drawFrame(vState.raceT)}
            </svg>
            <div class="flex items-center gap-2 max-w-[260px] mx-auto">
              <span class="text-[11px] font-black text-[#8A5A32]">0 秒</span>
              <input data-sp-slider type="range" min="0" max="30" value="${Math.round(vState.raceT * 10)}" class="flex-1 accent-[#D97706] cursor-pointer" />
              <span class="text-[11px] font-black text-[#8A5A32]">3 秒</span>
            </div>
          </div>
          <button type="button" data-sp-play class="btn-green-3d px-5 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            🏁 慢速起跑比較每秒距離！
          </button>
        </div>
      `;

      const svgEl = container.querySelector('[data-sp-svg]');
      const slider = container.querySelector('[data-sp-slider]');
      const playBtn = container.querySelector('[data-sp-play]');

      slider.addEventListener('input', () => {
        playing = false; if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        vState.raceT = Number(slider.value) / 10;
        svgEl.innerHTML = drawFrame(vState.raceT);
        playBtn.textContent = vState.raceT >= 2.95 ? '🔄 再跑一次比較！' : '🏁 慢速起跑比較每秒距離！';
      });
      playBtn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        if (playing) { playing = false; if (rafId) cancelAnimationFrame(rafId); playBtn.textContent = '▶️ 繼續跑'; return; }
        if (vState.raceT >= 2.95) vState.raceT = 0;
        playing = true;
        playBtn.textContent = '⏸ 暫停觀察';
        const from = vState.raceT, t0 = performance.now(), dur = Math.max(900, ((3 - from) / 3) * 3800);
        const step = (now) => {
          if (!container.isConnected || !playing) return;
          const u = Math.min(1, (now - t0) / dur);
          vState.raceT = from + (3 - from) * u;
          slider.value = String(Math.round(vState.raceT * 10));
          svgEl.innerHTML = drawFrame(vState.raceT);
          if (u < 1) rafId = requestAnimationFrame(step);
          else { playing = false; rafId = null; playBtn.textContent = '🔄 再跑一次比較！'; MathKit.SoundFX.pop(3); }
        };
        rafId = requestAnimationFrame(step);
      });
      return;
    }

    // ② 速率・距離・時間三個公式反推與意義互動三角 (formula_tri)
    if (mode === 'formula_tri') {
      if (!vState.ftTab) vState.ftTab = 'speed';
      const tabs = {
        speed: {
          title: '求速率', formula: '速率 ＝ 距離 ÷ 時間', example: '120 公尺 ÷ 4 秒 ＝ 30 公尺/秒',
          meaning: '把總距離「平分」給每 1 個單位時間，就能算出每單位時間移動多遠！',
          color: 'amber'
        },
        dist: {
          title: '求距離', formula: '距離 ＝ 速率 × 時間', example: '30 公尺/秒 × 4 秒 ＝ 120 公尺',
          meaning: '每 1 個單位時間前進 1 個速率，連續走幾個單位時間，就全部「乘起來」！',
          color: 'sky'
        },
        time: {
          title: '求時間', formula: '時間 ＝ 距離 ÷ 速率', example: '120 公尺 ÷ 30 公尺/秒 ＝ 4 秒',
          meaning: '每花 1 個單位時間就走 1 個速率，看總距離裡「包含幾個速率」，就是需要的時間！',
          color: 'emerald'
        }
      };

      const draw = () => {
        const cur = tabs[vState.ftTab] || tabs.speed;
        const hi = vState.ftTab;
        container.innerHTML = `
          <div class="w-full space-y-2.5 text-center select-none">
            <div class="flex justify-center gap-1.5 flex-wrap">
              ${Object.entries(tabs).map(([k, v]) => `
                <button type="button" data-ft-tab="${k}" class="${hi === k ? 'btn-amber-3d' : 'btn-cream'} px-3.5 py-1 rounded-full text-xs sm:text-sm font-black cursor-pointer">${v.title}</button>
              `).join('')}
            </div>
            <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <!-- 距離在頂、速率與時間在底的魔法三角 -->
              <svg viewBox="0 0 156 126" class="w-36 h-28 shrink-0">
                <polygon points="78,10 144,114 12,114" fill="#FFFBEB" stroke="#7A3B08" stroke-width="3" stroke-linejoin="round"/>
                <line x1="40" y1="68" x2="116" y2="68" stroke="#7A3B08" stroke-width="2.6"/>
                <line x1="78" y1="68" x2="78" y2="114" stroke="#7A3B08" stroke-width="2.6"/>
                <circle cx="78" cy="46" r="20" fill="${hi === 'dist' ? '#38BDF8' : '#FEF3C7'}" stroke="#7A3B08" stroke-width="2"/>
                <text x="78" y="51" text-anchor="middle" font-size="13" font-weight="900" fill="${hi === 'dist' ? '#FFFFFF' : '#7A3B08'}">距離</text>
                <circle cx="48" cy="94" r="18" fill="${hi === 'speed' ? '#F59E0B' : '#FEF3C7'}" stroke="#7A3B08" stroke-width="2"/>
                <text x="48" y="99" text-anchor="middle" font-size="12" font-weight="900" fill="${hi === 'speed' ? '#FFFFFF' : '#7A3B08'}">速率</text>
                <circle cx="108" cy="94" r="18" fill="${hi === 'time' ? '#10B981' : '#FEF3C7'}" stroke="#7A3B08" stroke-width="2"/>
                <text x="108" y="99" text-anchor="middle" font-size="12" font-weight="900" fill="${hi === 'time' ? '#FFFFFF' : '#7A3B08'}">時間</text>
                <text x="78" y="98" text-anchor="middle" font-size="12" font-weight="900" fill="#B45309">×</text>
              </svg>
              <div class="text-left space-y-1.5 flex-1">
                <div class="inline-block px-3 py-1 rounded-xl bg-amber-100 border border-amber-300 text-sm sm:text-base font-black text-[#7A3B08]">${cur.formula}</div>
                <div class="text-xs sm:text-sm font-bold text-[#4A2002] leading-snug">💡 <b>意義：</b>${cur.meaning}</div>
                <div class="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1">例：${cur.example}</div>
              </div>
            </div>
          </div>
        `;
        container.querySelectorAll('[data-ft-tab]').forEach(b => b.addEventListener('click', () => {
          MathKit.SoundFX.pop(2);
          vState.ftTab = b.dataset.ftTab;
          draw();
        }));
      };
      draw();
      return;
    }

    // ③ 基礎題慢速軌跡動畫：求速率／求距離／求時間 (basic_track)
    if (mode === 'basic_track') {
      const find = cfg.find || 'speed'; // 'speed' | 'dist' | 'time'
      const dist = cfg.dist || 600;
      const time = cfg.time || 4;
      const speed = cfg.speed || (dist / time);
      const dU = cfg.distUnit || '公尺';
      const tU = cfg.timeUnit || '分鐘';
      const sU = cfg.speedUnit || '公尺/分';
      const emoji = cfg.emoji || '🏃';
      if (typeof vState.btPct !== 'number') vState.btPct = 0;
      let rafId = null;
      let playing = false;

      const drawTrack = (pct) => {
        const u = pct / 100;
        const curT = time * u;
        const curD = dist * u;
        const x0 = 28, x1 = 282;
        const xCur = x0 + (x1 - x0) * u;
        const segW = (x1 - x0) / time;

        // 繪製每一單位時間的分段弧線，直觀呈現「平分」或「連加幾次」
        let segs = '';
        for (let i = 0; i < time; i++) {
          const sx = x0 + i * segW;
          const ex = sx + segW;
          const reached = curT >= i + 0.99;
          const lbl = find === 'speed' ? (vState.solved ? `${speed}` : '？') : `${speed}`;
          segs += `
            <path d="M ${sx.toFixed(1)},92 Q ${((sx + ex) / 2).toFixed(1)},68 ${ex.toFixed(1)},92" fill="none" stroke="${reached ? '#F59E0B' : '#CBD5E1'}" stroke-width="${reached ? 2.4 : 1.5}" stroke-dasharray="${reached ? 'none' : '3 2'}"/>
            <text x="${((sx + ex) / 2).toFixed(1)}" y="74" text-anchor="middle" font-size="9.5" font-weight="900" fill="${reached ? '#B45309' : '#94A3B8'}">${lbl}</text>
            <line x1="${ex.toFixed(1)}" y1="90" x2="${ex.toFixed(1)}" y2="104" stroke="#94A3B8" stroke-width="1.5"/>
            <text x="${ex.toFixed(1)}" y="116" text-anchor="middle" font-size="9" font-weight="800" fill="#64748B">${find === 'time' && !vState.solved ? (i === 0 ? '1' + tU : '') : (i + 1) + tU}</text>
          `;
        }

        const headerInfo =
          find === 'speed'
            ? `總距離 ${dist} ${dU} ・ 總時間 ${time} ${tU} ・ 速率 ＝ ${vState.solved ? speed + ' ' + sU : '？ ' + sU}`
            : find === 'dist'
              ? `速率 ${speed} ${sU} ・ 時間 ${time} ${tU} ・ 總距離 ＝ ${vState.solved ? dist + ' ' + dU : '？ ' + dU}`
              : `總距離 ${dist} ${dU} ・ 速率 ${speed} ${sU} ・ 時間 ＝ ${vState.solved ? time + ' ' + tU : '？ ' + tU}`;

        return `
          <rect x="0" y="0" width="310" height="148" rx="14" fill="#FFFDF7"/>
          <rect x="10" y="8" width="290" height="24" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.2"/>
          <text x="155" y="23.5" text-anchor="middle" font-size="10.8" font-weight="900" fill="#7A3B08">${headerInfo}</text>

          ${segs}
          <line x1="${x0}" y1="96" x2="${x1}" y2="96" stroke="#E5D3B3" stroke-width="7" stroke-linecap="round"/>
          <line x1="${x0}" y1="96" x2="${xCur.toFixed(1)}" y2="96" stroke="#10B981" stroke-width="7" stroke-linecap="round"/>
          <text x="${x0}" y="116" text-anchor="middle" font-size="9" font-weight="800" fill="#64748B">起點</text>
          <text x="${xCur.toFixed(1)}" y="99" text-anchor="middle" font-size="22">${emoji}</text>
          <text x="155" y="138" text-anchor="middle" font-size="10.8" font-weight="900" fill="#047857">
            ${find === 'dist' && !vState.solved
              ? `⏱️ 已前進 ${curT.toFixed(1)} ${tU}（每 1 ${tU} 走 ${speed} ${dU}）`
              : find === 'time' && !vState.solved
                ? `📏 已前進 ${Math.round(curD)} / ${dist} ${dU}（每段 ${speed} ${dU}）`
                : `⏱️ ${curT.toFixed(1)} ${tU} ・ 📏 已走 ${Math.round(curD)} / ${dist} ${dU}`}
          </text>
        `;
      };

      container.innerHTML = `
        <div class="w-full space-y-2 text-center select-none">
          <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2 space-y-1.5">
            <svg data-bt-svg viewBox="0 0 310 148" class="w-full max-w-[340px] h-auto mx-auto rounded-xl border border-[#F3E5C8]">
              ${drawTrack(vState.btPct)}
            </svg>
            <div class="flex items-center gap-2 max-w-[260px] mx-auto">
              <span class="text-[11px] font-black text-[#8A5A32]">起點</span>
              <input data-bt-slider type="range" min="0" max="100" value="${Math.round(vState.btPct)}" class="flex-1 accent-[#10B981] cursor-pointer" />
              <span class="text-[11px] font-black text-[#8A5A32]">終點</span>
            </div>
          </div>
          <button type="button" data-bt-play class="btn-green-3d px-5 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            ▶️ 慢速出發觀察軌跡！
          </button>
        </div>
      `;

      const svgEl = container.querySelector('[data-bt-svg]');
      const slider = container.querySelector('[data-bt-slider]');
      const playBtn = container.querySelector('[data-bt-play]');

      slider.addEventListener('input', () => {
        playing = false; if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        vState.btPct = Number(slider.value);
        svgEl.innerHTML = drawTrack(vState.btPct);
        playBtn.textContent = vState.btPct >= 98 ? '🔄 再走一次！' : '▶️ 慢速出發觀察軌跡！';
      });
      playBtn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        if (playing) { playing = false; if (rafId) cancelAnimationFrame(rafId); playBtn.textContent = '▶️ 繼續走'; return; }
        if (vState.btPct >= 98) vState.btPct = 0;
        playing = true; playBtn.textContent = '⏸ 暫停觀察';
        const from = vState.btPct, t0 = performance.now(), dur = Math.max(900, ((100 - from) / 100) * 3800);
        const step = (now) => {
          if (!container.isConnected || !playing) return;
          const u = Math.min(1, (now - t0) / dur);
          vState.btPct = from + (100 - from) * u;
          slider.value = String(Math.round(vState.btPct));
          svgEl.innerHTML = drawTrack(vState.btPct);
          if (u < 1) rafId = requestAnimationFrame(step);
          else { playing = false; rafId = null; playBtn.textContent = '🔄 再走一次！'; MathKit.SoundFX.pop(3); }
        };
        rafId = requestAnimationFrame(step);
      });
      return;
    }

    // ④ 進階三種經典情境慢速動畫：同向 (same_dir)／相向 (opposite_dir)／追趕 (chase)
    if (mode === 'same_dir' || mode === 'opposite_dir' || mode === 'chase') {
      if (typeof vState.scPct !== 'number') vState.scPct = 0;
      let rafId = null;
      let playing = false;

      const drawScenario = (pct) => {
        const u = pct / 100;
        const x0 = 26, x1 = 284, span = x1 - x0;

        if (mode === 'same_dir') {
          const { v1 = 80, v2 = 50, time = 5, name1 = '🐱 可可', name2 = '🦊 狐狸' } = cfg;
          const maxD = v1 * time;
          const curT = time * u;
          const d1 = v1 * curT, d2 = v2 * curT;
          const px1 = x0 + (d1 / maxD) * span;
          const px2 = x0 + (d2 / maxD) * span;
          const gap = Math.round(d1 - d2);
          const showGapVal = curT <= 2.05 || vState.solved;

          return `
            <rect x="0" y="0" width="310" height="170" rx="14" fill="#FFFDF7"/>
            <rect x="10" y="7" width="290" height="22" rx="11" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.2"/>
            <text x="155" y="21.5" text-anchor="middle" font-size="10.8" font-weight="900" fill="#7A3B08">➡️ 同向而行：每 1 分鐘拉開 ${v1} − ${v2} ＝ ${v1 - v2} 公尺！</text>

            <!-- 軌道 1：快者 -->
            <line x1="${x0}" y1="62" x2="${x1}" y2="62" stroke="#E5D3B3" stroke-width="5" stroke-linecap="round"/>
            <line x1="${x0}" y1="62" x2="${px1.toFixed(1)}" y2="62" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
            <text x="${px1.toFixed(1)}" y="65" text-anchor="middle" font-size="19">🐱</text>
            <text x="${x0}" y="48" font-size="10" font-weight="900" fill="#B45309">${name1}（${v1} 公尺/分）</text>

            <!-- 軌道 2：慢者 -->
            <line x1="${x0}" y1="118" x2="${x1}" y2="118" stroke="#E5D3B3" stroke-width="5" stroke-linecap="round"/>
            <line x1="${x0}" y1="118" x2="${px2.toFixed(1)}" y2="118" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
            <text x="${px2.toFixed(1)}" y="121" text-anchor="middle" font-size="19">🦊</text>
            <text x="${x0}" y="104" font-size="10" font-weight="900" fill="#0369A1">${name2}（${v2} 公尺/分）</text>

            <!-- 兩人拉開的距離雙箭頭 -->
            ${px1 - px2 > 4 ? `
              <line x1="${px2.toFixed(1)}" y1="88" x2="${px1.toFixed(1)}" y2="88" stroke="#DC2626" stroke-width="2.8"/>
              <line x1="${px2.toFixed(1)}" y1="74" x2="${px2.toFixed(1)}" y2="108" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="3 2"/>
              <line x1="${px1.toFixed(1)}" y1="70" x2="${px1.toFixed(1)}" y2="96" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="3 2"/>
              <text x="${((px1 + px2) / 2).toFixed(1)}" y="83" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">相距 ${showGapVal ? gap + 'm' : '？m'}</text>
            ` : ''}

            <text x="155" y="154" text-anchor="middle" font-size="11" font-weight="900" fill="#6E4014">
              ⏱️ 經過 ${curT.toFixed(1)} / ${time} 分鐘（同向相距 ＝ 速率差 × 時間）
            </text>
          `;
        }

        if (mode === 'opposite_dir') {
          const { v1 = 60, v2 = 40, totalDist = 500, time = 5 } = cfg;
          const curT = time * u;
          const d1 = v1 * curT;
          const d2 = v2 * curT;
          const px1 = x0 + (d1 / totalDist) * span;
          const px2 = x1 - (d2 / totalDist) * span;
          const remain = Math.max(0, Math.round(totalDist - d1 - d2));
          const met = u >= 0.99;
          const timeLbl = (curT <= 2.05 || vState.solved) ? `${curT.toFixed(1)} 分鐘` : '第 ？ 分鐘';

          return `
            <rect x="0" y="0" width="310" height="170" rx="14" fill="#FFFDF7"/>
            <rect x="10" y="7" width="290" height="22" rx="11" fill="#ECFDF5" stroke="#10B981" stroke-width="1.2"/>
            <text x="155" y="21.5" text-anchor="middle" font-size="10.8" font-weight="900" fill="#065F46">➡️ ⬅️ 相向而行：每 1 分鐘靠近 ${v1} ＋ ${v2} ＝ ${v1 + v2} 公尺！</text>

            <text x="${x0}" y="52" font-size="10" font-weight="900" fill="#B45309">🐰 ${v1} 公尺/分 →</text>
            <text x="${x1}" y="52" text-anchor="end" font-size="10" font-weight="900" fill="#0369A1">← 🐕 ${v2} 公尺/分</text>

            <!-- 共同道路 -->
            <line x1="${x0}" y1="92" x2="${x1}" y2="92" stroke="#E5D3B3" stroke-width="8" stroke-linecap="round"/>
            <line x1="${x0}" y1="92" x2="${px1.toFixed(1)}" y2="92" stroke="#F59E0B" stroke-width="8" stroke-linecap="round"/>
            <line x1="${x1}" y1="92" x2="${px2.toFixed(1)}" y2="92" stroke="#38BDF8" stroke-width="8" stroke-linecap="round"/>

            <text x="${px1.toFixed(1)}" y="96" text-anchor="middle" font-size="21">🐰</text>
            <text x="${px2.toFixed(1)}" y="96" text-anchor="middle" font-size="21">🐕</text>

            ${met
              ? `<text x="${px1.toFixed(1)}" y="68" text-anchor="middle" font-size="12" font-weight="900" fill="#059669">🤝 相遇啦！</text>`
              : `<line x1="${(px1 + 10).toFixed(1)}" y1="72" x2="${(px2 - 10).toFixed(1)}" y2="72" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 2"/>
                 <text x="${((px1 + px2) / 2).toFixed(1)}" y="67" text-anchor="middle" font-size="10" font-weight="900" fill="#DC2626">還差 ${remain}m</text>`}

            <!-- 總距離底線 -->
            <line x1="${x0}" y1="126" x2="${x1}" y2="126" stroke="#7A3B08" stroke-width="1.8"/>
            <text x="155" y="140" text-anchor="middle" font-size="10.5" font-weight="900" fill="#7A3B08">兩地總距離 ＝ ${totalDist} 公尺</text>
            <text x="155" y="158" text-anchor="middle" font-size="10.8" font-weight="900" fill="#047857">⏱️ ${timeLbl}（相遇時間 ＝ 總距離 ÷ 速率和）</text>
          `;
        }

        // chase：追趕問題
        const { vFast = 70, vSlow = 30, headStart = 120, time = 3 } = cfg;
        const catchDist = vFast * time; // 210m
        const curT = time * u;
        const dFast = vFast * curT;
        const dSlow = headStart + vSlow * curT;
        const pxFast = x0 + (dFast / catchDist) * span;
        const pxSlow = x0 + (dSlow / catchDist) * span;
        const remain = Math.max(0, Math.round(dSlow - dFast));
        const caught = u >= 0.99;
        const timeLbl = (curT <= 1.55 || vState.solved) ? `${curT.toFixed(1)} 分鐘` : '第 ？ 分鐘';

        return `
          <rect x="0" y="0" width="310" height="170" rx="14" fill="#FFFDF7"/>
          <rect x="10" y="7" width="290" height="22" rx="11" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.2"/>
          <text x="155" y="21.5" text-anchor="middle" font-size="10.8" font-weight="900" fill="#991B1B">🏃 追趕問題：每 1 分鐘多追近 ${vFast} − ${vSlow} ＝ ${vFast - vSlow} 公尺！</text>

          <text x="${x0}" y="48" font-size="10" font-weight="900" fill="#B45309">🐰 ${vFast} 公尺/分（後面追）</text>
          <text x="${x1}" y="48" text-anchor="end" font-size="10" font-weight="900" fill="#059669">🐢 ${vSlow} 公尺/分（先領先 ${headStart}m）</text>

          <!-- 軌道 -->
          <line x1="${x0}" y1="96" x2="${x1}" y2="96" stroke="#E5D3B3" stroke-width="8" stroke-linecap="round"/>
          <line x1="${x0}" y1="96" x2="${pxFast.toFixed(1)}" y2="96" stroke="#F59E0B" stroke-width="8" stroke-linecap="round"/>
          <line x1="${(x0 + (headStart / catchDist) * span).toFixed(1)}" y1="86" x2="${(x0 + (headStart / catchDist) * span).toFixed(1)}" y2="108" stroke="#059669" stroke-width="1.8" stroke-dasharray="3 2"/>

          <text x="${pxFast.toFixed(1)}" y="100" text-anchor="middle" font-size="21">🐰</text>
          <text x="${pxSlow.toFixed(1)}" y="100" text-anchor="middle" font-size="21">🐢</text>

          ${caught
            ? `<text x="${pxSlow.toFixed(1)}" y="70" text-anchor="middle" font-size="12" font-weight="900" fill="#DC2626">🎉 追上啦！</text>`
            : `<line x1="${(pxFast + 10).toFixed(1)}" y1="73" x2="${(pxSlow - 10).toFixed(1)}" y2="73" stroke="#DC2626" stroke-width="2.4"/>
               <text x="${((pxFast + pxSlow) / 2).toFixed(1)}" y="68" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">差距 ${remain}m</text>`}

          <text x="155" y="134" text-anchor="middle" font-size="10.5" font-weight="900" fill="#7A3B08">起初領先距離 ＝ ${headStart} 公尺</text>
          <text x="155" y="156" text-anchor="middle" font-size="10.8" font-weight="900" fill="#B91C1C">⏱️ ${timeLbl}（追趕時間 ＝ 原本距離差 ÷ 速率差）</text>
        `;
      };

      const btnTextMap = {
        same_dir: '▶️ 慢速出發看「同向拉開距離」！',
        opposite_dir: '▶️ 慢速出發看「相向相遇」！',
        chase: '▶️ 慢速出發看「後面追上前面」！'
      };

      container.innerHTML = `
        <div class="w-full space-y-2 text-center select-none">
          <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2 space-y-1.5">
            <svg data-sc-svg viewBox="0 0 310 170" class="w-full max-w-[340px] h-auto mx-auto rounded-xl border border-[#F3E5C8]">
              ${drawScenario(vState.scPct)}
            </svg>
            <div class="flex items-center gap-2 max-w-[260px] mx-auto">
              <span class="text-[11px] font-black text-[#8A5A32]">出發</span>
              <input data-sc-slider type="range" min="0" max="100" value="${Math.round(vState.scPct)}" class="flex-1 accent-[#D97706] cursor-pointer" />
              <span class="text-[11px] font-black text-[#8A5A32]">結果</span>
            </div>
          </div>
          <button type="button" data-sc-play class="btn-green-3d px-5 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            ${btnTextMap[mode]}
          </button>
        </div>
      `;

      const svgEl = container.querySelector('[data-sc-svg]');
      const slider = container.querySelector('[data-sc-slider]');
      const playBtn = container.querySelector('[data-sc-play]');

      slider.addEventListener('input', () => {
        playing = false; if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        vState.scPct = Number(slider.value);
        svgEl.innerHTML = drawScenario(vState.scPct);
        playBtn.textContent = vState.scPct >= 98 ? '🔄 再慢速看一次！' : btnTextMap[mode];
      });
      playBtn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        if (playing) { playing = false; if (rafId) cancelAnimationFrame(rafId); playBtn.textContent = '▶️ 繼續播放'; return; }
        if (vState.scPct >= 98) vState.scPct = 0;
        playing = true; playBtn.textContent = '⏸ 暫停觀察';
        const from = vState.scPct, t0 = performance.now(), dur = Math.max(1000, ((100 - from) / 100) * 4200);
        const step = (now) => {
          if (!container.isConnected || !playing) return;
          const u = Math.min(1, (now - t0) / dur);
          vState.scPct = from + (100 - from) * u;
          slider.value = String(Math.round(vState.scPct));
          svgEl.innerHTML = drawScenario(vState.scPct);
          if (u < 1) rafId = requestAnimationFrame(step);
          else { playing = false; rafId = null; playBtn.textContent = '🔄 再慢速看一次！'; MathKit.SoundFX.pop(3); }
        };
        rafId = requestAnimationFrame(step);
      });
      return;
    }
  }

  // 排隊問題慢速動畫詳解（例：可可從前面數是第 3 個，後面還有 2 隻 → 3 + 2 = 5 隻）
  function renderQueueExplain(container, cfg, vState) {
    const front = cfg.front || 3;
    const behind = cfg.behind || 2;
    const total = front + behind;
    const frontIcons = cfg.frontIcons || ['🐰', '🐶', '🐱'];
    const behindIcons = cfg.behindIcons || ['🦊', '🐼'];
    if (typeof vState.qStep !== 'number') vState.qStep = 3; // 預設先呈現完整排隊圖，點動畫從頭慢速分步播放
    let timerId = null;

    const draw = () => {
      const s = vState.qStep;
      const items = [];
      for (let i = 0; i < front; i++) {
        items.push({
          idx: i + 1,
          icon: frontIcons[i % frontIcons.length],
          label: i === front - 1 ? '可可' : `第${i + 1}`,
          group: 'front',
          shown: s >= 1
        });
      }
      for (let i = 0; i < behind; i++) {
        items.push({
          idx: front + i + 1,
          icon: behindIcons[i % behindIcons.length],
          label: `後${i + 1}`,
          group: 'behind',
          shown: s >= 2
        });
      }

      const caption =
        s === 0 ? '👆 點「▶ 慢速排隊動畫」一步一步看小動物怎麼排隊！'
        : s === 1 ? `① 從前面數到可可是第 ${front} 個 → 前面這組有 ${front} 隻！`
        : s === 2 ? `② 可可後面還有 ${behind} 隻小動物排隊加入！`
        : `✨ 全部排好：前 ${front} 隻 ＋ 後 ${behind} 隻 ＝ 共 ${total} 隻！`;

      const colCount = Math.min(7, total + 1);
      container.innerHTML = `
        <div class="w-full space-y-2.5 text-center select-none">
          <div class="rounded-2xl bg-white border-2 border-[#EED29A] p-2.5 sm:p-3 space-y-2.5">
            <div class="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs sm:text-sm font-black">${caption}</div>
            <div class="grid gap-1 sm:gap-2 items-end pt-1 pb-0.5" style="grid-template-columns: repeat(${colCount}, minmax(0, 1fr));">
              <div class="flex flex-col items-center justify-end py-1.5 pr-1 border-r-2 border-dashed border-[#EED29A]">
                <span class="text-xl sm:text-3xl leading-none">🍪</span>
                <span class="text-[10px] sm:text-[11px] font-black text-[#8A5A32] mt-1 whitespace-nowrap">餅乾攤</span>
                <span class="text-[9px] font-bold text-[#B08A5A]">起點</span>
              </div>
              ${items.map(it => {
                const isFront = it.group === 'front';
                const isKoko = it.idx === front;
                const boxCls = !it.shown
                  ? 'opacity-20 scale-90 border-dashed border-[#D9C3A3] bg-[#FFFDF7]'
                  : isKoko
                    ? 'border-amber-500 bg-amber-100 shadow-sm ring-2 ring-amber-300/70'
                    : isFront
                      ? 'border-sky-400 bg-sky-50'
                      : 'border-emerald-400 bg-emerald-50';
                return `
                  <div class="flex flex-col items-center px-0.5 sm:px-2 py-1.5 rounded-xl sm:rounded-2xl border-2 transition-all duration-300 ${boxCls}">
                    <span class="text-xl sm:text-3xl leading-none">${it.icon}</span>
                    <span class="text-[10px] sm:text-[11px] font-black mt-1 whitespace-nowrap ${isKoko ? 'text-amber-800' : isFront ? 'text-sky-800' : 'text-emerald-800'}">${it.label}</span>
                    <span class="text-[9px] sm:text-[10px] font-extrabold text-[#8A5A32] whitespace-nowrap">${it.shown ? `第${it.idx}` : '?'}</span>
                  </div>
                `;
              }).join('')}
            </div>
            <div class="flex items-center justify-center flex-wrap gap-1.5 text-xs sm:text-sm font-black">
              <span class="px-2.5 py-0.5 rounded-full ${s >= 1 ? 'bg-sky-100 text-sky-800 border border-sky-300' : 'bg-gray-100 text-gray-400'}">前排到可可：${front} 隻</span>
              <span class="text-[#7A3B08]">＋</span>
              <span class="px-2.5 py-0.5 rounded-full ${s >= 2 ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-gray-100 text-gray-400'}">可可後面：${behind} 隻</span>
              ${s >= 3 ? `<span class="text-[#7A3B08]">＝</span><span class="px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900 border border-amber-400">共 ${total} 隻</span>` : ''}
            </div>
          </div>
          <div class="flex justify-center gap-1.5 flex-wrap">
            <button type="button" data-q-play class="btn-green-3d px-4 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">▶ 慢速排隊動畫</button>
            <button type="button" data-q-step="1" class="${s === 1 ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1.5 rounded-full text-xs font-black cursor-pointer">① 前 ${front} 隻</button>
            <button type="button" data-q-step="2" class="${s === 2 ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1.5 rounded-full text-xs font-black cursor-pointer">② 後 ${behind} 隻</button>
            <button type="button" data-q-step="3" class="${s === 3 ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1.5 rounded-full text-xs font-black cursor-pointer">③ 合起來</button>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-q-step]').forEach(b => b.addEventListener('click', () => {
        if (timerId) { clearTimeout(timerId); timerId = null; }
        MathKit.SoundFX.pop(1);
        vState.qStep = Number(b.dataset.qStep);
        draw();
      }));
      const playBtn = container.querySelector('[data-q-play]');
      playBtn.addEventListener('click', () => {
        if (timerId) { clearTimeout(timerId); timerId = null; }
        MathKit.SoundFX.click();
        vState.qStep = 1;
        draw();
        const runStep = (next) => {
          timerId = setTimeout(() => {
            if (!container.isConnected) return;
            MathKit.SoundFX.pop(next);
            vState.qStep = next;
            draw();
            if (next < 3) runStep(next + 1);
            else timerId = null;
          }, 950);
        };
        runStep(2);
      });
    };
    draw();
  }

  function renderExprBuilder(container, cfg, vState) {
    if (!Array.isArray(vState.exprTokens)) vState.exprTokens = [];
    const tokens = vState.exprTokens;
    const nums = cfg.nums || [];
    const ops = cfg.ops || ['＋', '−', '×', '÷', '(', ')'];
    const targetVal = Number(cfg.targetVal);

    const evaluated = evalMathExpr(tokens);
    const isMatch = evaluated.ok && Math.abs(evaluated.value - targetVal) < 1e-5;
    vState.exprValid = isMatch;

    const opSet = new Set(['＋', '−', '×', '÷', '(', ')']);
    const trayHtml = tokens.length
      ? tokens.map(t => {
          const isOp = opSet.has(t);
          return `<span class="px-2.5 py-1 rounded-xl border-2 text-base sm:text-lg font-black tabular-nums ${
            isOp ? 'bg-[#E6F8F3] border-[#6EE7B7] text-[#065F46]' : 'bg-white border-[#E4BE82] text-[#4A2002]'
          }">${fmt(t)}</span>`;
        }).join('')
      : `<span class="text-xs sm:text-sm font-bold text-[#A57A4B]">${fmt('點下方數字與符號積木列出算式！')}</span>`;

    const statusHtml = vState.exprChecked
      ? (isMatch
          ? `<div class="rounded-xl bg-emerald-50 border border-emerald-300 px-3 py-1.5 text-xs sm:text-sm font-black text-emerald-700">✨ ${fmt('列式完全正確！現在照著你列的算式算出答案填入下方吧！')}</div>`
          : `<div class="rounded-xl bg-rose-50 border border-rose-300 px-3 py-1.5 text-xs sm:text-sm font-extrabold text-rose-600">${
              tokens.length < 3
                ? fmt('算式還沒列完整喔！請把數字和運算符號都排上去。')
                : (!evaluated.ok
                    ? fmt('算式的符號或括號排法怪怪的喔，再檢查一下！')
                    : fmt('這個算式算出來和題目意思不太一樣喔，再想想看要怎麼列！'))
            }</div>`)
      : '';

    container.innerHTML = `
      <div class="space-y-2.5">
        ${cfg.scene ? '<div id="expr-scene-box"></div>' : ''}
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <span class="text-xs sm:text-sm font-black text-[#6B3A18]">📝 ${fmt('第一步：動手列算式')}</span>
          <button type="button" data-expr-check
            class="${isMatch && vState.exprChecked ? 'btn-green-3d' : 'btn-cream'} px-3 py-1 rounded-full text-xs font-black cursor-pointer">
            ${isMatch && vState.exprChecked ? '✅ 列式正確！' : '✅ 檢查列式'}
          </button>
        </div>

        <!-- 算式展示軌道 -->
        <div class="min-h-[50px] rounded-2xl bg-[#FFF8E6] border-2 ${
          vState.exprChecked ? (isMatch ? 'border-emerald-400' : 'border-rose-300') : 'border-[#E4BE82]'
        } px-3 py-2 flex flex-wrap items-center justify-center gap-1.5">
          ${trayHtml}
        </div>

        ${statusHtml}

        <!-- 題目數字積木列（可重複點選） -->
        <div class="flex flex-wrap items-center justify-center gap-1.5">
          ${nums.map(n => `
            <button type="button" data-expr-tok="${n}"
              class="key-tile min-w-[48px] min-h-[40px] px-3 py-1.5 rounded-xl text-base font-black tabular-nums cursor-pointer flex items-center justify-center">
              ${fmt(String(n))}
            </button>
          `).join('')}
        </div>

        <!-- 運算符號與清除列 -->
        <div class="flex flex-wrap items-center justify-center gap-1.5">
          ${ops.map(op => `
            <button type="button" data-expr-tok="${op}"
              class="min-w-[40px] min-h-[38px] px-2.5 py-1 rounded-xl bg-[#EEF9F7] hover:bg-[#DCF4EF] border-2 border-[#8ED1C5] text-[#0F6A5A] text-base font-black cursor-pointer flex items-center justify-center">
              ${op}
            </button>
          `).join('')}
          <button type="button" data-expr-back
            class="min-h-[38px] px-3 py-1 rounded-xl bg-rose-50 hover:bg-rose-100 border-2 border-rose-200 text-rose-600 text-xs sm:text-sm font-black cursor-pointer">
            ⌫ 退一格
          </button>
          <button type="button" data-expr-clear
            class="min-h-[38px] px-3 py-1 rounded-xl bg-stone-100 hover:bg-stone-200 border-2 border-stone-300 text-stone-600 text-xs sm:text-sm font-black cursor-pointer">
            🔄 清空
          </button>
        </div>
      </div>
    `;

    if (cfg.scene) {
      renderCircleScene(container.querySelector('#expr-scene-box'), cfg.scene, vState);
    }

    container.querySelectorAll('[data-expr-tok]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        if (vState.exprTokens.length < 15) {
          vState.exprTokens.push(btn.dataset.exprTok);
          vState.exprChecked = false;
          renderExprBuilder(container, cfg, vState);
        }
      });
    });
    const backBtn = container.querySelector('[data-expr-back]');
    if (backBtn) backBtn.addEventListener('click', () => {
      MathKit.SoundFX.click();
      vState.exprTokens.pop();
      vState.exprChecked = false;
      renderExprBuilder(container, cfg, vState);
    });
    const clearBtn = container.querySelector('[data-expr-clear]');
    if (clearBtn) clearBtn.addEventListener('click', () => {
      MathKit.SoundFX.click();
      vState.exprTokens = [];
      vState.exprChecked = false;
      renderExprBuilder(container, cfg, vState);
    });
    const checkBtn = container.querySelector('[data-expr-check]');
    if (checkBtn) checkBtn.addEventListener('click', () => {
      vState.exprChecked = true;
      const ev = evalMathExpr(vState.exprTokens);
      if (ev.ok && Math.abs(ev.value - targetVal) < 1e-5) MathKit.SoundFX.pop(3);
      else MathKit.SoundFX.wrong();
      renderExprBuilder(container, cfg, vState);
    });
  }

  /* =====================================================================
     16. 圓形互動實驗室 (circle_lab：圓心/圓周/半徑/直徑、滾動量圓周動畫、扇形拼長方形)
     ===================================================================== */
  function renderCircleLab(container, cfg, vState) {
    const mode = cfg.mode || 'parts';

    if (mode === 'parts') {
      if (!vState.partTab) vState.partTab = cfg.defaultTab || 'all';
      const tab = vState.partTab;
      const showMany = tab === 'many';
      const showCenter = tab === 'all' || tab === 'center' || tab === 'both' || tab === 'radius' || tab === 'diameter' || showMany;
      const showCircum = tab === 'all' || tab === 'circum';
      const showRadius = tab === 'all' || tab === 'radius' || tab === 'both';
      const showDiam = tab === 'all' || tab === 'diameter' || tab === 'both';

      const manyLines = showMany ? Array.from({ length: 8 }, (_, i) => {
        const ang = (i * Math.PI) / 8;
        const x1 = (140 + Math.cos(ang) * 90).toFixed(1), y1 = (118 + Math.sin(ang) * 90).toFixed(1);
        const x2 = (140 - Math.cos(ang) * 90).toFixed(1), y2 = (118 - Math.sin(ang) * 90).toFixed(1);
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#F59E0B" stroke-width="2.4" opacity="0.65"/>`;
      }).join('') : '';

      const nonDiamHtml = cfg.showNonDiameter ? `
        <line x1="66" y1="68" x2="214" y2="68" stroke="#E11D48" stroke-width="3.2" stroke-dasharray="6 5"/>
        <text x="140" y="60" text-anchor="middle" font-size="13" font-weight="900" fill="#BE123C">沒通過圓心 ✕</text>
      ` : '';

      const noteMap = {
        all: '圓心在正中央（只有 1 個）；圓周是外圍一圈；半徑連圓心與圓周；直徑通過圓心且兩端在圓周上！',
        center: '🎯 圓心：圓正中央唯一的那個點，圓規針尖就插在這裡！（只有 1 個）',
        circum: '⭕ 圓周：圓最外面那一整圈封閉的曲線！',
        radius: '📏 半徑：從「圓心」連到「圓周」的線段，同一圓內每條半徑都一樣長！',
        diameter: '↔️ 直徑：必須「通過圓心」且兩端都在圓周上！直徑 ＝ 半徑 × 2。',
        both: `📏 半徑${cfg.radiusLabel ? `（${cfg.radiusLabel}）` : ''} × 2 ＝ ↔️ 直徑！一條直徑剛好是兩條半徑接起來！`,
        many: '✨ 只要通過圓心，就能畫出「無限多條」半徑和直徑，而且每一條都一樣長喔！'
      };

      const tabs = [
        { k: 'center', l: '🎯 圓心' },
        { k: 'circum', l: '⭕ 圓周' },
        { k: 'radius', l: '📏 半徑' },
        { k: 'diameter', l: '↔️ 直徑' },
        { k: 'many', l: '✨ 看數量' }
      ];

      container.innerHTML = `
        <div class="space-y-2.5 text-center">
          <div class="flex flex-wrap items-center justify-center gap-1.5">
            ${tabs.map(t => `
              <button type="button" data-cl-tab="${t.k}"
                class="${tab === t.k ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1 rounded-full text-xs sm:text-sm font-black cursor-pointer">
                ${t.l}
              </button>
            `).join('')}
          </div>
          <svg viewBox="0 0 280 236" class="w-full max-w-[280px] sm:max-w-[380px] mx-auto block select-none">
            <!-- 圓盤底色 -->
            <circle cx="140" cy="118" r="90" fill="#FFF8E6" stroke="${showCircum ? '#EA580C' : '#C89B65'}" stroke-width="${showCircum ? 6.5 : 3.5}"/>
            ${showCircum ? `
              <rect x="108" y="4" width="64" height="22" rx="11" fill="#FFF7ED" stroke="#EA580C" stroke-width="1.8"/>
              <text x="140" y="19" text-anchor="middle" font-size="13" font-weight="900" fill="#C2410C">圓周</text>
            ` : ''}
            ${manyLines}
            ${nonDiamHtml}
            ${showDiam ? `
              <line x1="50" y1="118" x2="230" y2="118" stroke="#0284C7" stroke-width="4.6" stroke-linecap="round"/>
              <text x="92" y="139" text-anchor="middle" font-size="15" font-weight="900" fill="#0369A1">直徑</text>
            ` : ''}
            ${showRadius ? `
              <line x1="140" y1="118" x2="203.6" y2="54.4" stroke="#10B981" stroke-width="4.6" stroke-linecap="round"/>
              <text x="192" y="96" text-anchor="middle" font-size="15" font-weight="900" fill="#047857">${cfg.radiusLabel || '半徑'}</text>
            ` : ''}
            ${showCenter ? `
              <circle cx="140" cy="118" r="${tab === 'center' ? 9 : 6.2}" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.4"/>
              <text x="140" y="164" text-anchor="middle" font-size="14" font-weight="900" fill="#B91C1C">${tab === 'center' ? '圓心（唯一 1 個）' : '圓心'}</text>
            ` : ''}
          </svg>
          <div class="rounded-xl bg-[#FFF8E6] border border-[#E4BE82] px-3 py-2 text-xs sm:text-sm font-bold text-[#6B3A18]">
            ${noteMap[tab] || noteMap.all}
          </div>
        </div>
      `;

      container.querySelectorAll('[data-cl-tab]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.partTab = (vState.partTab === btn.dataset.clTab) ? 'all' : btn.dataset.clTab;
          renderCircleLab(container, cfg, vState);
        });
      });
      return;
    }

    if (mode === 'roll_pi') {
      if (!vState.rollMode) vState.rollMode = cfg.defaultRollMode || 'roll';
      if (vState.wrapRaf) { cancelAnimationFrame(vState.wrapRaf); vState.wrapRaf = null; }

      const modeToggleHtml = `
        <div class="flex flex-wrap items-center justify-center gap-1.5">
          <button type="button" data-cl-rmode="roll"
            class="${vState.rollMode === 'roll' ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            🛞 滾動量圓周
          </button>
          <button type="button" data-cl-rmode="wrap"
            class="${vState.rollMode === 'wrap' ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            🧵 紅線貼圓周（3 次）
          </button>
        </div>
      `;

      // 子模式 B：紅色直徑線依序緊貼圍繞圓周（約貼 3 次多一小段）
      if (vState.rollMode === 'wrap') {
        if (vState.wrapCount === undefined) vState.wrapCount = 0;
        const CX = 150, CY = 116, R = 64;
        const startBase = -Math.PI / 2;
        const stripCols = ['#EF4444', '#DC2626', '#B91C1C'];

        const arcPath = (a1, a2, r) => {
          const x1 = (CX + r * Math.cos(a1)).toFixed(2);
          const y1 = (CY + r * Math.sin(a1)).toFixed(2);
          const x2 = (CX + r * Math.cos(a2)).toFixed(2);
          const y2 = (CY + r * Math.sin(a2)).toFixed(2);
          const large = (a2 - a1) > Math.PI ? 1 : 0;
          return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
        };

        // 計算第 k 條紅線在進度 u ∈ [0, 1] 時的等長彎曲路徑（0..0.35 移到切線；0.35..1 緊貼彎折到圓周）
        const buildWrapPath = (k, u) => {
          const midAng = startBase + k * 2 + 1;
          const samples = 24;
          const pts = [];
          const ease = (t) => t * t * (3 - 2 * t);

          if (u <= 0.35) {
            const m = ease(u / 0.35);
            // 起點：水平直徑 (CX + s*R, CY)；終點：切於 midAng 的直線段
            const tx = -Math.sin(midAng), ty = Math.cos(midAng);
            const mx = CX + R * Math.cos(midAng), my = CY + R * Math.sin(midAng);
            for (let i = 0; i <= samples; i++) {
              const s = -1 + (2 * i) / samples;
              const x0 = CX + s * R, y0 = CY;
              const x1 = mx + s * R * tx, y1 = my + s * R * ty;
              pts.push(`${(x0 + (x1 - x0) * m).toFixed(2)},${(y0 + (y1 - y0) * m).toFixed(2)}`);
            }
          } else {
            const w = ease((u - 0.35) / 0.65);
            for (let i = 0; i <= samples; i++) {
              const s = -1 + (2 * i) / samples;
              let px, py;
              if (Math.abs(s) <= w) {
                const a = midAng + s;
                px = CX + R * Math.cos(a);
                py = CY + R * Math.sin(a);
              } else if (s > w) {
                const a = midAng + w;
                const d = (s - w) * R;
                px = CX + R * Math.cos(a) + d * (-Math.sin(a));
                py = CY + R * Math.sin(a) + d * (Math.cos(a));
              } else {
                const a = midAng - w;
                const d = (-s - w) * R;
                px = CX + R * Math.cos(a) + d * (Math.sin(a));
                py = CY + R * Math.sin(a) + d * (-Math.cos(a));
              }
              pts.push(`${px.toFixed(2)},${py.toFixed(2)}`);
            }
          }
          return `M ${pts[0]} L ${pts.slice(1).join(' L ')}`;
        };

        const doneCount = vState.wrapCount;
        const gapArc = arcPath(startBase + 6, startBase + Math.PI * 2, R);

        const stuckArcsHtml = [0, 1, 2].map(k => {
          const a1 = startBase + k * 2, a2 = a1 + 2;
          const midA = a1 + 1;
          const bx = (CX + (R + 20) * Math.cos(midA)).toFixed(1);
          const by = (CY + (R + 20) * Math.sin(midA)).toFixed(1);
          const ex = (CX + R * Math.cos(a2)).toFixed(1);
          const ey = (CY + R * Math.sin(a2)).toFixed(1);
          const vis = k < doneCount ? '1' : '0';
          return `
            <g id="cl-wrap-done-${k}" opacity="${vis}">
              <path d="${arcPath(a1, a2, R)}" fill="none" stroke="${stripCols[k]}" stroke-width="7.5" stroke-linecap="butt"/>
              <circle cx="${ex}" cy="${ey}" r="3.4" fill="#FFFFFF" stroke="#7C471E" stroke-width="1.4"/>
              <circle cx="${bx}" cy="${by}" r="11" fill="${stripCols[k]}" stroke="#FFFFFF" stroke-width="1.8"/>
              <text x="${bx}" y="${(Number(by) + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">${k + 1}</text>
            </g>
          `;
        }).join('');

        const startDotX = CX.toFixed(1), startDotY = (CY - R).toFixed(1);

        container.innerHTML = `
          <div class="space-y-2 text-center">
            ${modeToggleHtml}
            <div class="flex flex-wrap items-center justify-center gap-1.5">
              <button type="button" id="cl-wrap-auto" class="${doneCount >= 3 ? 'btn-cream' : 'btn-amber-3d'} px-3.5 py-1 rounded-full text-xs sm:text-sm font-black cursor-pointer">
                ${doneCount >= 3 ? '↩️ 重看慢速黏貼 3 次' : '▶ 慢速黏貼 3 次'}
              </button>
              <button type="button" id="cl-wrap-one" class="btn-green-3d px-3.5 py-1 rounded-full text-xs sm:text-sm font-black cursor-pointer">
                ${doneCount >= 3 ? '🔄 撕掉重貼' : `＋ 手動貼第 ${doneCount + 1} 條`}
              </button>
            </div>
            <svg viewBox="0 0 300 228" class="w-full max-w-[320px] sm:max-w-[420px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
              <!-- 底圓與圓周輪廓 -->
              <circle cx="${CX}" cy="${CY}" r="${R}" fill="#FFF8E6" stroke="#D6B98C" stroke-width="4.5"/>
              <!-- 中心參考紅線：1 條直徑 -->
              <line x1="${CX - R}" y1="${CY}" x2="${CX + R}" y2="${CY}" stroke="#EF4444" stroke-width="4.5" stroke-linecap="round"/>
              <circle cx="${CX}" cy="${CY}" r="4.2" fill="#991B1B" stroke="#FFFFFF" stroke-width="1.6"/>
              <rect x="${CX - 54}" y="${CY + 10}" width="108" height="20" rx="10" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.3"/>
              <text x="${CX}" y="${CY + 24}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#B91C1C">紅線 ＝ 1 條直徑</text>

              <!-- 已貼好的第 1、2、3 條紅線弧 -->
              ${stuckArcsHtml}
              <!-- 起點標記（12 點鐘） -->
              <circle cx="${startDotX}" cy="${startDotY}" r="4.2" fill="#FFFFFF" stroke="#B91C1C" stroke-width="2"/>

              <!-- 貼完 3 條後，標示剩下的那一小段（約 0.14 條直徑） -->
              <g id="cl-wrap-gap" opacity="${doneCount >= 3 ? '1' : '0'}">
                <path d="${gapArc}" fill="none" stroke="#10B981" stroke-width="7.5" stroke-dasharray="4 3"/>
                <rect x="8" y="8" width="136" height="24" rx="12" fill="#10B981"/>
                <text x="76" y="24" text-anchor="middle" font-size="10.5" font-weight="900" fill="#FFFFFF">
                  ${cfg.showExactPi ? '剩 0.14 條 → 約 3.14 倍' : '還多一小段 → 3 倍多一點'}
                </text>
              </g>

              <!-- 動畫中正在彎曲黏貼的紅線 -->
              <path id="cl-wrap-active" d="" fill="none" stroke="#EF4444" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
            </svg>
            <div id="cl-wrap-msg" class="rounded-xl bg-[#FFF8E6] border border-[#E4BE82] px-3 py-1.5 text-xs sm:text-sm font-bold text-[#6B3A18]">
              ${doneCount === 0
                ? '把中間這條「紅色直徑線」拿起來，緊貼著圓周一條一條黏上去，看看能貼幾次！'
                : doneCount < 3
                  ? `已緊貼了 ${doneCount} 條紅色直徑，還沒圍滿一整圈！繼續點「＋ 手動貼第 ${doneCount + 1} 條」看看！`
                  : (cfg.showExactPi
                    ? '✨ 貼完 3 條紅線還剩一小段（約 0.14 條直徑），所以一整圈圓周長大約是直徑的 3.14 倍！'
                    : '✨ 看！把紅色直徑緊貼圓周黏 3 次後，還多出短短一小段，所以圓周長大約是直徑的「3 倍多一點」！')}
            </div>
          </div>
        `;

        container.querySelectorAll('[data-cl-rmode]').forEach(btn => {
          btn.addEventListener('click', () => {
            MathKit.SoundFX.click();
            if (vState.wrapRaf) { cancelAnimationFrame(vState.wrapRaf); vState.wrapRaf = null; }
            vState.rollMode = btn.dataset.clRmode;
            renderCircleLab(container, cfg, vState);
          });
        });

        const activePath = container.querySelector('#cl-wrap-active');
        const autoBtn = container.querySelector('#cl-wrap-auto');
        const oneBtn = container.querySelector('#cl-wrap-one');
        const msgEl = container.querySelector('#cl-wrap-msg');

        const animateStrip = (k, onDone) => {
          if (vState.wrapRaf) cancelAnimationFrame(vState.wrapRaf);
          if (activePath) {
            activePath.setAttribute('stroke', stripCols[k]);
            activePath.setAttribute('opacity', '1');
          }
          if (msgEl) msgEl.textContent = `🧵 正在把第 ${k + 1} 條紅色直徑緊貼到圓周上…`;
          const t0 = performance.now();
          const dur = 1650;
          const tick = (ts) => {
            if (!container.isConnected) { vState.wrapRaf = null; return; }
            const u = Math.min(1, (ts - t0) / dur);
            if (activePath) activePath.setAttribute('d', buildWrapPath(k, u));
            if (u < 1) {
              vState.wrapRaf = requestAnimationFrame(tick);
            } else {
              vState.wrapRaf = null;
              if (activePath) activePath.setAttribute('opacity', '0');
              vState.wrapCount = k + 1;
              const doneEl = container.querySelector(`#cl-wrap-done-${k}`);
              if (doneEl) doneEl.setAttribute('opacity', '1');
              MathKit.SoundFX.pop(k);
              if (onDone) onDone();
            }
          };
          vState.wrapRaf = requestAnimationFrame(tick);
        };

        if (oneBtn) {
          oneBtn.addEventListener('click', () => {
            MathKit.SoundFX.click();
            if (vState.wrapRaf) return;
            if (vState.wrapCount >= 3) {
              vState.wrapCount = 0;
              renderCircleLab(container, cfg, vState);
              return;
            }
            if (autoBtn) autoBtn.disabled = true;
            oneBtn.disabled = true;
            animateStrip(vState.wrapCount, () => renderCircleLab(container, cfg, vState));
          });
        }

        if (autoBtn) {
          autoBtn.addEventListener('click', () => {
            MathKit.SoundFX.click();
            if (vState.wrapRaf) return;
            if (vState.wrapCount >= 3) {
              vState.wrapCount = 0;
              [0, 1, 2].forEach(k => {
                const el = container.querySelector(`#cl-wrap-done-${k}`);
                if (el) el.setAttribute('opacity', '0');
              });
              const gapEl = container.querySelector('#cl-wrap-gap');
              if (gapEl) gapEl.setAttribute('opacity', '0');
            }
            autoBtn.disabled = true;
            if (oneBtn) oneBtn.disabled = true;
            const playNext = () => {
              if (!container.isConnected) return;
              if (vState.wrapCount < 3) {
                animateStrip(vState.wrapCount, () => setTimeout(playNext, 260));
              } else {
                renderCircleLab(container, cfg, vState);
              }
            };
            playNext();
          });
        }
        return;
      }

      const multiSize = !!cfg.multiSize;
      const sizes = [
        { key: 's', label: '小圓（直徑 5）', dCm: 5, cCm: '15.7', D: 44 },
        { key: 'm', label: '中圓（直徑 10）', dCm: 10, cCm: '31.4', D: 56 },
        { key: 'l', label: '大圓（直徑 20）', dCm: 20, cCm: '62.8', D: 68 }
      ];
      if (multiSize && !vState.sizeKey) vState.sizeKey = 'm';
      if (multiSize && !vState.testedSizes) vState.testedSizes = {};
      const curSize = multiSize ? (sizes.find(s => s.key === vState.sizeKey) || sizes[1]) : { dCm: 10, cCm: '31.4', D: 68 };

      const done = multiSize ? !!vState.testedSizes[curSize.key] : !!vState.rolled;
      const D = curSize.D;
      const R = D / 2;
      const startX = 42;
      const trackY = 92;
      const endX = startX + D * 3.14159;

      container.innerHTML = `
        <div class="space-y-2 text-center">
          ${modeToggleHtml}
          ${multiSize ? `
            <div class="flex flex-wrap items-center justify-center gap-1.5">
              ${sizes.map(s => {
                const active = s.key === curSize.key;
                const tested = !!vState.testedSizes[s.key];
                return `
                  <button type="button" data-cl-size="${s.key}"
                    class="${active ? 'btn-amber-3d' : 'btn-cream'} px-2.5 py-1 rounded-full text-xs sm:text-sm font-black cursor-pointer">
                    ${tested ? '✅ ' : ''}${s.label}
                  </button>
                `;
              }).join('')}
            </div>
          ` : ''}
          <div class="flex items-center justify-center gap-2 flex-wrap">
            <button type="button" id="cl-roll-btn" class="${done ? 'btn-cream' : 'btn-amber-3d'} px-4 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              ${done ? '↩️ 重設輪子再滾一次' : '▶ 滾動一圈量圓周！'}
            </button>
          </div>
          <svg viewBox="0 0 300 124" class="w-full max-w-[360px] sm:max-w-[520px] mx-auto block select-none">
            <!-- 尺軌刻度（1×、2×、3× 直徑） -->
            <line x1="${startX}" y1="${trackY}" x2="286" y2="${trackY}" stroke="#7C471E" stroke-width="3" stroke-linecap="round"/>
            ${[0, 1, 2, 3].map(k => {
              const tx = (startX + k * D).toFixed(1);
              return `
                <line x1="${tx}" y1="${trackY - 5}" x2="${tx}" y2="${trackY + 6}" stroke="#7C471E" stroke-width="2.2"/>
                <text x="${tx}" y="${trackY + 19}" text-anchor="middle" font-size="10" font-weight="900" fill="#6B3A18">${k === 0 ? '0' : `${k}倍直徑`}</text>
              `;
            }).join('')}
            <!-- 展開的金色圓周緞帶 -->
            <line id="cl-ribbon" x1="${startX}" y1="${trackY - 2}" x2="${done ? endX.toFixed(1) : startX}" y2="${trackY - 2}"
              stroke="#F59E0B" stroke-width="6" stroke-linecap="round"/>
            <!-- 滾動圓輪 -->
            <g id="cl-wheel" transform="translate(${done ? endX.toFixed(1) : startX} ${trackY - R}) rotate(${done ? 360 : 0})">
              <circle r="${R}" fill="#FEF3C7" stroke="#D97706" stroke-width="4"/>
              <line x1="${-R}" y1="0" x2="${R}" y2="0" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="4 3"/>
              <line x1="0" y1="0" x2="0" y2="${R}" stroke="#DC2626" stroke-width="3"/>
              <circle cx="0" cy="${R - 2}" r="4" fill="#DC2626"/>
              <circle r="3.5" fill="#7C471E"/>
            </g>
            <!-- 終點標記 -->
            <g id="cl-pi-badge" opacity="${done ? 1 : 0}">
              <rect x="${Math.min(202, Math.max(8, endX - 50)).toFixed(1)}" y="6" width="100" height="22" rx="11" fill="#10B981"/>
              <text x="${Math.min(252, Math.max(58, endX)).toFixed(1)}" y="20.5" text-anchor="middle" font-size="10.5" font-weight="900" fill="#FFFFFF">
                ${cfg.showExactPi ? '約 3.14 倍直徑！' : '3 倍多一點！'}
              </text>
            </g>
          </svg>
          <div class="rounded-xl bg-[#FFF8E6] border border-[#E4BE82] px-3 py-1.5 text-xs sm:text-sm font-bold text-[#6B3A18]">
            ${done
              ? (multiSize
                ? `✨ 直徑 ${curSize.dCm} 公分 → 圓周長約 ${curSize.cCm} 公分 → ${curSize.cCm} ÷ ${curSize.dCm} ＝ <span class="text-emerald-700 font-black">3.14</span>（圓周率）！切換其他圓比比看！`
                : (cfg.showExactPi
                  ? '✨ 滾完一圈剛好落在 3.14 倍直徑處，所以「圓周長 ＝ 直徑 × 3.14」！'
                  : '✨ 看！輪子滾完一整圈，展開的圓周長剛好超過 3 倍直徑一點點！'))
              : (multiSize
                ? `點上方按鈕讓「${curSize.label}」滾動一圈，看看圓周長 ÷ 直徑是不是都約等於 3.14！`
                : '點上方按鈕讓圓輪滾動一整圈，看看紅點再次著地時停在幾倍直徑！')}
          </div>
        </div>
      `;

      let raf = null;
      container.querySelectorAll('[data-cl-rmode]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          if (raf) cancelAnimationFrame(raf);
          vState.rollMode = btn.dataset.clRmode;
          renderCircleLab(container, cfg, vState);
        });
      });

      container.querySelectorAll('[data-cl-size]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          if (raf) cancelAnimationFrame(raf);
          vState.sizeKey = btn.dataset.clSize;
          renderCircleLab(container, cfg, vState);
        });
      });

      const rollBtn = container.querySelector('#cl-roll-btn');
      const wheel = container.querySelector('#cl-wheel');
      const ribbon = container.querySelector('#cl-ribbon');
      const badge = container.querySelector('#cl-pi-badge');

      if (rollBtn) {
        rollBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          if (raf) cancelAnimationFrame(raf);
          if (done) {
            if (multiSize) vState.testedSizes[curSize.key] = false;
            else vState.rolled = false;
            renderCircleLab(container, cfg, vState);
            return;
          }
          rollBtn.disabled = true;
          rollBtn.textContent = '🛞 慢慢滾動測量中…';
          const t0 = performance.now();
          const dur = multiSize ? 2100 : 1800;
          const step = (ts) => {
            if (!container.isConnected) return;
            const rawP = Math.min(1, (ts - t0) / dur);
            const p = rawP < 0.5 ? 2 * rawP * rawP : 1 - Math.pow(-2 * rawP + 2, 2) / 2;
            const cx = startX + (endX - startX) * p;
            const deg = 360 * p;
            wheel.setAttribute('transform', `translate(${cx.toFixed(1)} ${trackY - R}) rotate(${deg.toFixed(1)})`);
            ribbon.setAttribute('x2', cx.toFixed(1));
            if (rawP < 1) {
              raf = requestAnimationFrame(step);
            } else {
              if (multiSize) vState.testedSizes[curSize.key] = true;
              else vState.rolled = true;
              badge.setAttribute('opacity', '1');
              renderCircleLab(container, cfg, vState);
            }
          };
          raf = requestAnimationFrame(step);
        });
      }
      return;
    }

    // mode === 'sector_area'（高年級慢速詳細動畫＋手動操作：8/16/32 等分扇形拼成近似長方形）
    if (!vState.secN) vState.secN = cfg.defaultN || 8;
    if (vState.secP === undefined) vState.secP = 0;
    if (vState.secRaf) { cancelAnimationFrame(vState.secRaf); vState.secRaf = null; }

    const N = vState.secN;
    const H = N / 2;
    const R = 48;
    const CX = 160;
    const CY = 88;
    const dA = (2 * Math.PI) / N;
    const W = 2 * R * Math.sin(dA / 2);
    const halfH = R * Math.cos(dA / 2);
    const leftX = CX - (H * W + W / 2) / 2;
    const yTopTarget = 114;
    const yBotTarget = yTopTarget - halfH;

    // 單片標準扇形（尖端在 (0,0)，弧線朝正上方 -Y）
    const sx1 = (R * Math.sin(-dA / 2)).toFixed(2);
    const sy1 = (-R * Math.cos(-dA / 2)).toFixed(2);
    const sx2 = (R * Math.sin(dA / 2)).toFixed(2);
    const sy2 = (-R * Math.cos(dA / 2)).toFixed(2);
    const wedgeD = `M 0 0 L ${sx1} ${sy1} A ${R} ${R} 0 0 1 ${sx2} ${sy2} Z`;
    const arcD = `M ${sx1} ${sy1} A ${R} ${R} 0 0 1 ${sx2} ${sy2}`;

    const topWedgesHtml = Array.from({ length: H }, (_, i) => `
      <g class="cl-sec-w" data-half="top" data-idx="${i}">
        <path d="${wedgeD}" fill="#FDE68A" stroke="#B45309" stroke-width="${N >= 32 ? 0.7 : 1.1}"/>
        <path d="${arcD}" fill="none" stroke="#EA580C" stroke-width="3.5" stroke-linecap="round"/>
        ${i === 0 ? `<line x1="0" y1="0" x2="${sx1}" y2="${sy1}" stroke="#DC2626" stroke-width="2.8" stroke-linecap="round"/>` : ''}
      </g>
    `).join('');

    const botWedgesHtml = Array.from({ length: H }, (_, j) => `
      <g class="cl-sec-w" data-half="bot" data-idx="${j}">
        <path d="${wedgeD}" fill="#A7F3D0" stroke="#047857" stroke-width="${N >= 32 ? 0.7 : 1.1}"/>
        <path d="${arcD}" fill="none" stroke="#059669" stroke-width="3.5" stroke-linecap="round"/>
      </g>
    `).join('');

    const rectLeft = leftX.toFixed(1);
    const rectRight = (leftX + H * W).toFixed(1);
    const rectMidX = (leftX + (H * W) / 2).toFixed(1);
    const radiusTxt = cfg.radiusLabel || '半徑';

    container.innerHTML = `
      <div class="space-y-2 text-center">
        <!-- 第一列：慢速動畫播放 + 等分數切換 -->
        <div class="flex flex-wrap items-center justify-center gap-1.5">
          <button type="button" id="cl-sec-play" class="btn-amber-3d px-3.5 py-1 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            ▶ 慢速動畫引導
          </button>
          ${[8, 16, 32].map(n => `
            <button type="button" data-sec-n="${n}"
              class="${N === n ? 'btn-green-3d' : 'btn-cream'} px-2.5 py-1 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              切 ${n} 等分
            </button>
          `).join('')}
        </div>

        <!-- SVG 慢速變形舞台 -->
        <svg viewBox="0 0 320 176" class="w-full max-w-[360px] sm:max-w-[520px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          ${topWedgesHtml}
          ${botWedgesHtml}

          <!-- 階段 0：原始圓的半徑標示 -->
          <g id="cl-sec-orig-label" opacity="1">
            <circle cx="${CX}" cy="${CY}" r="3.6" fill="#DC2626"/>
            <text x="${CX}" y="24" text-anchor="middle" font-size="11.5" font-weight="900" fill="#C2410C">橘色弧 ＝ 上半圓周</text>
            <text x="${CX}" y="162" text-anchor="middle" font-size="11.5" font-weight="900" fill="#047857">綠色弧 ＝ 下半圓周</text>
          </g>

          <!-- 階段 4：拼成長方形後的長、寬與公式標註 -->
          <g id="cl-sec-rect-label" opacity="0">
            <!-- 上方括號：長 ≈ 半圓周（半徑 × 3.14） -->
            <line x1="${rectLeft}" y1="49" x2="${rectRight}" y2="49" stroke="#EA580C" stroke-width="2.2"/>
            <line x1="${rectLeft}" y1="45" x2="${rectLeft}" y2="53" stroke="#EA580C" stroke-width="2.2"/>
            <line x1="${rectRight}" y1="45" x2="${rectRight}" y2="53" stroke="#EA580C" stroke-width="2.2"/>
            <rect x="${(Number(rectMidX) - 104).toFixed(1)}" y="15" width="208" height="24" rx="12" fill="#FFF7ED" stroke="#FB923C" stroke-width="1.6"/>
            <text x="${rectMidX}" y="31" text-anchor="middle" font-size="11.5" font-weight="900" fill="#C2410C">長 ≈ 圓周長一半 ＝ 半徑 × 3.14</text>

            <!-- 左側括號：寬 ＝ 半徑 -->
            <line x1="${(leftX - 10).toFixed(1)}" y1="${yBotTarget.toFixed(1)}" x2="${(leftX - 10).toFixed(1)}" y2="${yTopTarget}" stroke="#DC2626" stroke-width="2.2"/>
            <line x1="${(leftX - 14).toFixed(1)}" y1="${yBotTarget.toFixed(1)}" x2="${(leftX - 6).toFixed(1)}" y2="${yBotTarget.toFixed(1)}" stroke="#DC2626" stroke-width="2.2"/>
            <line x1="${(leftX - 14).toFixed(1)}" y1="${yTopTarget}" x2="${(leftX - 6).toFixed(1)}" y2="${yTopTarget}" stroke="#DC2626" stroke-width="2.2"/>
            <text x="${(leftX - 16).toFixed(1)}" y="${((yBotTarget + yTopTarget) / 2 + 4).toFixed(1)}" text-anchor="end" font-size="11.5" font-weight="900" fill="#B91C1C">寬＝${radiusTxt}</text>

            <!-- 底部公式條 -->
            <rect x="18" y="136" width="284" height="26" rx="13" fill="#ECFDF5" stroke="#34D399" stroke-width="1.6"/>
            <text x="160" y="153" text-anchor="middle" font-size="11.5" font-weight="900" fill="#065F46">面積 ＝ (半徑 × 3.14) × 半徑 ＝ 半徑 × 半徑 × 3.14</text>
          </g>
        </svg>

        <!-- 第二列：4 步驟快捷鈕 + 手動拖曳拉桿 -->
        <div class="flex flex-wrap items-center justify-center gap-1">
          ${[
            { p: 0, l: '① 切開' },
            { p: 40, l: '② 展開兩排' },
            { p: 80, l: '③ 交錯拼合' },
            { p: 100, l: '④ 看長寬公式' }
          ].map(st => `
            <button type="button" data-sec-step="${st.p}"
              class="btn-cream px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-black cursor-pointer">
              ${st.l}
            </button>
          `).join('')}
        </div>
        <div class="flex items-center gap-2 px-2 max-w-[340px] sm:max-w-[460px] mx-auto">
          <span class="text-[11px] sm:text-xs font-black text-[#8A5A32] shrink-0">手動拉：</span>
          <input id="cl-sec-slider" type="range" min="0" max="100" step="1" value="${Math.round(vState.secP)}"
            class="w-full accent-amber-500 cursor-pointer h-2 rounded-lg" aria-label="扇形拼成長方形進度"/>
          <span id="cl-sec-pct" class="text-xs font-black text-[#7A3B08] w-9 text-right tabular-nums">${Math.round(vState.secP)}%</span>
        </div>

        <!-- 步驟解說卡 -->
        <div id="cl-sec-caption" class="rounded-xl bg-[#FFF8E6] border border-[#E4BE82] px-3 py-1.5 text-xs sm:text-sm font-bold text-[#6B3A18]"></div>
      </div>
    `;

    const wedges = Array.from(container.querySelectorAll('.cl-sec-w'));
    const origLabel = container.querySelector('#cl-sec-orig-label');
    const rectLabel = container.querySelector('#cl-sec-rect-label');
    const slider = container.querySelector('#cl-sec-slider');
    const pctEl = container.querySelector('#cl-sec-pct');
    const captionEl = container.querySelector('#cl-sec-caption');
    const playBtn = container.querySelector('#cl-sec-play');
    const stepBtns = Array.from(container.querySelectorAll('[data-sec-step]'));

    const smooth = (t) => t * t * (3 - 2 * t);

    function applyProgress(rawP) {
      const p = Math.max(0, Math.min(100, rawP));
      vState.secP = p;
      const t1 = smooth(Math.min(1, p / 40));             // 0..40：展開成上下兩排
      const t2 = smooth(Math.max(0, Math.min(1, (p - 40) / 40))); // 40..80：交錯拼合
      const t3 = smooth(Math.max(0, Math.min(1, (p - 80) / 20))); // 80..100：浮現長寬與公式

      wedges.forEach(el => {
        const half = el.dataset.half;
        const idx = Number(el.dataset.idx);
        let x0 = CX, y0 = CY, a0, x1, y1, a1, y2;
        if (half === 'top') {
          a0 = -90 + (idx + 0.5) * (180 / H);
          x1 = leftX + (idx + 0.5) * W;
          y1 = 70;
          a1 = 0;
          y2 = yTopTarget;
        } else {
          a0 = 270 - (idx + 0.5) * (180 / H);
          x1 = leftX + (idx + 1.0) * W;
          y1 = 106;
          a1 = 180;
          y2 = yBotTarget;
        }
        const x = x0 + (x1 - x0) * t1;
        const y = (y0 + (y1 - y0) * t1) + (y2 - y1) * t2;
        const a = a0 + (a1 - a0) * t1;
        el.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${a.toFixed(2)})`);
      });

      if (origLabel) origLabel.setAttribute('opacity', Math.max(0, 1 - t1 * 2.2).toFixed(2));
      if (rectLabel) rectLabel.setAttribute('opacity', t3.toFixed(2));
      if (slider && document.activeElement !== slider) slider.value = Math.round(p);
      if (pctEl) pctEl.textContent = `${Math.round(p)}%`;

      const activeStep = p < 20 ? 0 : (p < 60 ? 40 : (p < 90 ? 80 : 100));
      stepBtns.forEach(b => {
        const isAct = Number(b.dataset.secStep) === activeStep;
        b.className = `${isAct ? 'btn-amber-3d' : 'btn-cream'} px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-black cursor-pointer`;
      });

      if (captionEl) {
        if (p < 15) {
          captionEl.textContent = `① 先把圓平分成 ${N} 片小扇形（上半圓橘色、下半圓綠色）。點「▶ 慢速動畫引導」或自己拉拉桿！`;
        } else if (p < 48) {
          captionEl.textContent = `② 慢慢展開！上半圓的 ${H} 片排上面、下半圓的 ${H} 片排下面，每一片面積都完全沒變喔！`;
        } else if (p < 85) {
          captionEl.textContent = `③ 上下兩排像牙齒一樣交錯拼合！試著點「切 16 等分 / 32 等分」，邊緣會越來越直、越像長方形！`;
        } else {
          captionEl.textContent = `④ 發現了嗎？長方形的「長 ≈ 半圓周（半徑 × 3.14）」、「寬 ＝ 半徑」，所以 圓面積 ＝ 半徑 × 半徑 × 3.14！`;
        }
      }
    }

    function stopAnim() {
      if (vState.secRaf) { cancelAnimationFrame(vState.secRaf); vState.secRaf = null; }
      vState.secPlaying = false;
      if (playBtn) playBtn.textContent = vState.secP >= 99 ? '↩️ 再慢速看一次' : '▶ 慢速動畫引導';
    }

    function animateTo(targetP, durationMs) {
      stopAnim();
      vState.secPlaying = true;
      if (playBtn) playBtn.textContent = '⏸ 暫停觀察';
      const startP = vState.secP;
      const t0 = performance.now();
      const tick = (ts) => {
        if (!container.isConnected) { vState.secRaf = null; return; }
        const raw = Math.min(1, (ts - t0) / durationMs);
        applyProgress(startP + (targetP - startP) * raw);
        if (raw < 1) {
          vState.secRaf = requestAnimationFrame(tick);
        } else {
          stopAnim();
        }
      };
      vState.secRaf = requestAnimationFrame(tick);
    }

    applyProgress(vState.secP);

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        if (vState.secPlaying) {
          stopAnim();
          return;
        }
        if (vState.secP >= 98) applyProgress(0);
        // 全程慢速 6.8 秒，按剩餘距離等比計算
        const rem = Math.max(10, 100 - vState.secP);
        animateTo(100, (rem / 100) * 6800);
      });
    }

    stepBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        const target = Number(btn.dataset.secStep);
        const dist = Math.abs(target - vState.secP);
        animateTo(target, Math.max(650, (dist / 100) * 3200));
      });
    });

    if (slider) {
      slider.addEventListener('input', () => {
        if (vState.secPlaying) stopAnim();
        applyProgress(Number(slider.value));
      });
    }

    container.querySelectorAll('[data-sec-n]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        stopAnim();
        vState.secN = Number(btn.dataset.secN);
        renderCircleLab(container, cfg, vState);
      });
    });
  }

  /* =====================================================================
     17. 高年級小數除法直式與小數點位移實驗室 (decimal_div_lab)
         - mode: 'equiv_ratio'（被除數/除數同乘不為 0 整數，連結等值分數概念）
         - mode: 'long_div'（直式除法：小數點右移弧線動畫、直式過程、商與餘數小數點對齊線）
     ===================================================================== */
  function renderDecimalDivLab(container, cfg, vState) {
    const mode = cfg.mode || 'long_div';
    if (vState.divRaf) { cancelAnimationFrame(vState.divRaf); vState.divRaf = null; }

    if (mode === 'equiv_ratio') {
      if (!vState.mult) vState.mult = 1;
      const m = vState.mult;
      const baseA = cfg.baseA || 6;
      const baseB = cfg.baseB || 2;
      const q = baseA / baseB;
      const curA = baseA * m;
      const curB = baseB * m;

      container.innerHTML = `
        <div class="space-y-2.5 text-center">
          <div class="flex flex-wrap items-center justify-center gap-1.5">
            ${[1, 2, 3, 10, 100].map(k => `
              <button type="button" data-eq-m="${k}"
                class="${m === k ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1 rounded-full text-xs sm:text-sm font-black cursor-pointer">
                ${k === 1 ? '原式（× 1）' : `同乘 ${k}`}
              </button>
            `).join('')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-[460px] mx-auto">
            <!-- 左卡片：除法算式 -->
            <div class="rounded-2xl bg-[#FFFDF7] border-2 border-[#E4BE82] px-3 py-3 space-y-1">
              <div class="text-xs font-black text-[#8A5A32]">➗ 除法算式（被除數 ÷ 除數）</div>
              <div class="text-xl sm:text-2xl font-black text-[#4A2002] tabular-nums">
                <span class="${m > 1 ? 'text-rose-600' : ''}">${curA}</span>
                ÷
                <span class="${m > 1 ? 'text-sky-700' : ''}">${curB}</span>
                ＝
                <span class="text-emerald-700">${q}</span>
              </div>
              <div class="text-xs font-extrabold text-[#A5692B]">
                ${m === 1 ? '點上方按鈕把兩個數同時放大！' : `被除數 ×${m}、除數 ×${m} → 商還是 ${q}！`}
              </div>
            </div>

            <!-- 右卡片：等值分數對照 -->
            <div class="rounded-2xl bg-[#EEF9F7] border-2 border-[#8ED1C5] px-3 py-3 flex flex-col items-center justify-center gap-1">
              <div class="text-xs font-black text-[#0F6A5A]">🍰 就像等值分數（分子／分母）</div>
              <div class="inline-flex items-center gap-2 text-lg sm:text-xl font-black text-[#065F46] tabular-nums">
                <span class="inline-flex flex-col items-center leading-tight">
                  <span>${baseA}${m > 1 ? `<span class="text-rose-600 text-xs"> ×${m}</span>` : ''}</span>
                  <span class="w-full h-[2.5px] bg-[#065F46] my-0.5"></span>
                  <span>${baseB}${m > 1 ? `<span class="text-sky-700 text-xs"> ×${m}</span>` : ''}</span>
                </span>
                <span>＝</span>
                <span class="inline-flex flex-col items-center leading-tight">
                  <span class="text-rose-600">${curA}</span>
                  <span class="w-full h-[2.5px] bg-[#065F46] my-0.5"></span>
                  <span class="text-sky-700">${curB}</span>
                </span>
                <span>＝</span>
                <span class="text-emerald-700 text-2xl">${q}</span>
              </div>
            </div>
          </div>

          <div class="rounded-xl bg-[#FFF8E6] border border-[#E4BE82] px-3 py-2 text-xs sm:text-sm font-bold text-[#6B3A18]">
            💡 <span class="text-rose-700 font-black">重要觀念</span>：被除數和除數「同時乘以一個不為 0 的整數」，商完全不變！所以算小數除法時，可以同乘 10 或 100 把除數變成整數喔！
          </div>
        </div>
      `;

      container.querySelectorAll('[data-eq-m]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.mult = Number(btn.dataset.eqM);
          renderDecimalDivLab(container, cfg, vState);
        });
      });
      return;
    }

    // mode === 'long_div'（直式小數除法：小數點位移弧線＋直式展開＋餘數/商小數點對齊）
    if (vState.divStep === undefined) vState.divStep = 0; // 0: 原式, 1: 同乘移點, 2: 直式計算, 3: 小數點對齊
    const step = vState.divStep;

    const shift = cfg.shift || 1;
    const multLabel = shift === 2 ? '× 100' : '× 10';
    const dsrDigits = cfg.divisorDigits || ['0', '6'];
    const dsrDot = cfg.divisorDotAfter || 1;
    const dvdDigits = cfg.dividendDigits || ['4', '8'];
    const dvdDot = cfg.dividendDotAfter || 1;
    const appendZ = cfg.appendZeros || 0;
    const extraDecZ = !!cfg.extraZeroForDecimalQ;
    const showRem = !!cfg.showRemainder;

    const colW = 28;
    const divX = 148;
    const rowY = 82; // 被除數與除數基準線 y
    const qY = 44;   // 商基準線 y
    const dsrStartX = divX - 18 - dsrDigits.length * colW;
    const allDvdDigits = dvdDigits.concat(Array(appendZ).fill('0'));
    const totalDvdCols = allDvdDigits.length + (extraDecZ ? 1 : 0);
    const barEndX = divX + Math.max(totalDvdCols, 2) * colW + 18;

    // 計算除數與被除數的小數點 X 座標
    const dsrOldDotX = dsrStartX + dsrDot * colW;
    const dsrNewDotX = dsrStartX + (dsrDot + shift) * colW;
    const dvdOldDotX = divX + dvdDot * colW;
    const dvdNewDotX = divX + (dvdDot + shift) * colW;

    // 畫小數點右移弧線（1 格或 2 格）
    const buildHops = (startX, count, yBase) => {
      return Array.from({ length: count }, (_, i) => {
        const x1 = startX + i * colW;
        const x2 = x1 + colW;
        const mx = (x1 + x2) / 2;
        return `<path d="M ${x1} ${yBase + 4} Q ${mx} ${yBase + 19} ${x2} ${yBase + 4}" fill="none" stroke="#EF4444" stroke-width="2.4" stroke-linecap="round"/>`;
      }).join('') + `<polygon points="${startX + count * colW - 3},${yBase + 7} ${startX + count * colW + 3},${yBase + 2} ${startX + count * colW + 2},${yBase + 10}" fill="#EF4444"/>`;
    };

    const stepsList = cfg.steps || [];
    const svgH = stepsList.length >= 2 ? 236 : 196;
    const lastRemY = rowY + 34 + (stepsList.length - 1) * 62 + 30;

    // 直式各層乘積與餘數 HTML
    const calcRowsHtml = stepsList.map((st, idx) => {
      const prodY = rowY + 34 + idx * 62;
      const lineY = prodY + 8;
      const remY = prodY + 30;
      const isLast = idx === stepsList.length - 1;
      const prodCols = (st.prodCols || []).map(p =>
        `<text x="${divX + p.col * colW + colW / 2}" y="${prodY}" text-anchor="middle" font-size="22" font-weight="900" fill="#4A2002">${p.ch}</text>`
      ).join('');
      const remCols = (st.remCols || []).map(r =>
        `<text x="${divX + r.col * colW + colW / 2}" y="${remY}" text-anchor="middle" font-size="22" font-weight="900" fill="${isLast && showRem && step >= 3 ? '#047857' : '#4A2002'}">${r.ch}</text>`
      ).join('');
      return `
        ${prodCols}
        <line x1="${divX + 2}" y1="${lineY}" x2="${barEndX - 8}" y2="${lineY}" stroke="#7C471E" stroke-width="2.4" stroke-linecap="round"/>
        ${remCols}
      `;
    }).join('');

    // 商的數字 HTML
    const qColsHtml = (cfg.quotientCols || []).map(q =>
      `<text x="${divX + q.col * colW + colW / 2}" y="${qY}" text-anchor="middle" font-size="22" font-weight="900" fill="#0369A1">${q.ch}</text>`
    ).join('');

    const stepCaptions = [
      `① 原式：${cfg.exprText}。除數是小數不好直接除，點「② 同乘移點」把除數變成整數！`,
      `② 根據「同乘同數商不變」，被除數和除數同時 ${multLabel}，小數點各往右移 ${shift} 位${appendZ ? '（空位補 0）' : ''}！`,
      `③ 變成整數除法 ${cfg.shiftedText}！照平常的直式除法算出商和下面剩下的數！`,
      showRem
        ? `④ 關鍵！商看「新」小數點，但餘數一定要對齊被除數「原本的」小數點（綠虛線直直對下來）→ 餘數是 ${cfg.remLabel}！`
        : (cfg.quotientDotAfter
          ? `④ 關鍵！商的小數點要對齊「移位後的新小數點」（藍虛線直直對上去）→ 商是 ${cfg.qLabel}！`
          : `④ 完成！被除數與除數同乘 ${shift === 2 ? 100 : 10} 後商完全不變 → 商是 ${cfg.qLabel}！`)
    ];

    container.innerHTML = `
      <div class="space-y-2 text-center">
        <!-- 動畫與步驟控制列 -->
        <div class="flex flex-wrap items-center justify-center gap-1.5">
          <button type="button" id="dd-play-btn" class="${step >= 3 ? 'btn-cream' : 'btn-amber-3d'} px-3.5 py-1 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            ${step >= 3 ? '↩️ 重播慢速直式動畫' : '▶ 慢速逐步動畫'}
          </button>
          ${[
            { k: 0, l: '① 原式' },
            { k: 1, l: `② 同乘${shift === 2 ? '100' : '10'}移點` },
            { k: 2, l: '③ 直式計算' },
            { k: 3, l: showRem ? '④ 餘數對齊' : '④ 商的定位' }
          ].map(s => `
            <button type="button" data-dd-step="${s.k}"
              class="${step === s.k ? 'btn-green-3d' : 'btn-cream'} px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-black cursor-pointer">
              ${s.l}
            </button>
          `).join('')}
        </div>

        <!-- 直式除法 SVG 舞台 -->
        <svg viewBox="0 0 368 ${svgH}" class="w-full max-w-[360px] sm:max-w-[520px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <!-- 上方同乘倍數標誌（step >= 1 顯示） -->
          <g opacity="${step >= 1 ? 1 : 0}">
            <rect x="12" y="8" width="124" height="22" rx="11" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.4"/>
            <text x="74" y="23" text-anchor="middle" font-size="11" font-weight="900" fill="#B91C1C">同乘 ${shift === 2 ? 100 : 10}（右移 ${shift} 位）</text>
          </g>

          <!-- 除號廠字框 -->
          <path d="M ${divX - 10} ${rowY + 8} Q ${divX - 1} ${rowY - 8} ${divX - 2} ${rowY - 27} L ${barEndX} ${rowY - 27}"
            fill="none" stroke="#7C471E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- 除數數字 -->
          ${dsrDigits.map((ch, i) => `
            <text x="${dsrStartX + i * colW + colW / 2}" y="${rowY}" text-anchor="middle" font-size="22" font-weight="900"
              fill="${step >= 1 && i === 0 && ch === '0' ? '#CBD5E1' : '#4A2002'}">${ch}</text>
            ${step >= 1 && i === 0 && ch === '0' ? `<line x1="${dsrStartX + i * colW + 7}" y1="${rowY - 16}" x2="${dsrStartX + i * colW + colW - 7}" y2="${rowY + 2}" stroke="#94A3B8" stroke-width="2.2"/>` : ''}
          `).join('')}

          <!-- 除數原小數點（step >= 1 畫斜線劃掉） -->
          <circle cx="${dsrOldDotX}" cy="${rowY - 2}" r="3.4" fill="${step >= 1 ? '#94A3B8' : '#7C471E'}"/>
          ${step >= 1 ? `
            <line x1="${dsrOldDotX - 5}" y1="${rowY + 4}" x2="${dsrOldDotX + 5}" y2="${rowY - 9}" stroke="#EF4444" stroke-width="2.2"/>
            ${buildHops(dsrOldDotX, shift, rowY)}
            <circle cx="${dsrNewDotX}" cy="${rowY - 2}" r="3.8" fill="#EF4444"/>
          ` : ''}

          <!-- 被除數原始數字 -->
          ${dvdDigits.map((ch, i) => `
            <text x="${divX + i * colW + colW / 2}" y="${rowY}" text-anchor="middle" font-size="22" font-weight="900" fill="#4A2002">${ch}</text>
          `).join('')}

          <!-- 補 0（整數移位補紅 0） -->
          ${appendZ > 0 && step >= 1 ? Array.from({ length: appendZ }, (_, i) => `
            <text x="${divX + (dvdDigits.length + i) * colW + colW / 2}" y="${rowY}" text-anchor="middle" font-size="22" font-weight="900" fill="#EF4444">0</text>
          `).join('') : ''}

          <!-- 小數商補 0（step >= 2 顯示） -->
          ${extraDecZ && step >= 2 ? `
            <text x="${divX + allDvdDigits.length * colW + colW / 2}" y="${rowY}" text-anchor="middle" font-size="22" font-weight="900" fill="#0284C7">0</text>
          ` : ''}

          <!-- 被除數原小數點 -->
          <circle cx="${dvdOldDotX}" cy="${rowY - 2}" r="${step >= 3 && showRem ? 4.8 : 3.4}" fill="${step >= 3 && showRem ? '#10B981' : (step >= 1 ? '#94A3B8' : '#7C471E')}"/>
          ${step >= 1 ? `
            <line x1="${dvdOldDotX - 5}" y1="${rowY + 4}" x2="${dvdOldDotX + 5}" y2="${rowY - 9}" stroke="#EF4444" stroke-width="2.2"/>
            ${buildHops(dvdOldDotX, shift, rowY)}
            <circle cx="${dvdNewDotX}" cy="${rowY - 2}" r="4.2" fill="#EF4444"/>
          ` : ''}

          <!-- 步驟 ③：商與直式乘減過程 -->
          <g opacity="${step >= 2 ? 1 : 0}">
            ${qColsHtml}
            ${calcRowsHtml}
          </g>

          <!-- 步驟 ④（全題統一）：商對齊「移位後的新小數點」（垂直藍虛線往上對齊） -->
          ${step >= 3 ? `
            <line x1="${dvdNewDotX}" y1="${rowY - 8}" x2="${dvdNewDotX}" y2="${qY + 2}" stroke="#0284C7" stroke-width="2.8" stroke-dasharray="5 4"/>
            <circle cx="${dvdNewDotX}" cy="${qY - 2}" r="4.4" fill="#0284C7" stroke="#FFFFFF" stroke-width="1.4"/>
            <rect x="${Math.min(246, Math.max(dvdNewDotX + 10, barEndX - 6))}" y="${qY - 19}" width="114" height="24" rx="12" fill="#0284C7"/>
            <text x="${Math.min(246, Math.max(dvdNewDotX + 10, barEndX - 6)) + 57}" y="${qY - 3}" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">${cfg.qLabel ? `商對齊新點 → ${cfg.qLabel}` : '商對齊新小數點'}</text>
          ` : ''}

          <!-- 步驟 ④（餘數題同時顯示）：餘數小數點對齊「原本的小數點」（垂直綠虛線往下對齊） -->
          ${showRem && step >= 3 ? `
            <line x1="${dvdOldDotX}" y1="${rowY + 4}" x2="${dvdOldDotX}" y2="${lastRemY + 2}" stroke="#10B981" stroke-width="2.8" stroke-dasharray="5 4"/>
            <text x="${divX + (cfg.remLeadZeroCol || 0) * colW + colW / 2}" y="${lastRemY}" text-anchor="middle" font-size="22" font-weight="900" fill="#047857">0</text>
            <circle cx="${dvdOldDotX}" cy="${lastRemY - 2}" r="4.8" fill="#10B981" stroke="#FFFFFF" stroke-width="1.4"/>
            <rect x="${Math.min(244, barEndX - 8)}" y="${lastRemY - 24}" width="116" height="26" rx="13" fill="#10B981"/>
            <text x="${Math.min(244, barEndX - 8) + 58}" y="${lastRemY - 7}" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">餘數對齊原點→${cfg.remLabel}</text>
          ` : ''}
        </svg>

        <div class="rounded-xl bg-[#FFF8E6] border border-[#E4BE82] px-3 py-2 text-xs sm:text-sm font-bold text-[#6B3A18]">
          ${stepCaptions[step]}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-dd-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        if (vState.divTimer) { clearTimeout(vState.divTimer); vState.divTimer = null; }
        vState.divStep = Number(btn.dataset.ddStep);
        renderDecimalDivLab(container, cfg, vState);
      });
    });

    const playBtn = container.querySelector('#dd-play-btn');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        if (vState.divTimer) { clearTimeout(vState.divTimer); vState.divTimer = null; }
        vState.divStep = 0;
        renderDecimalDivLab(container, cfg, vState);
        const advance = () => {
          if (!container.isConnected) return;
          if (vState.divStep < 3) {
            vState.divStep += 1;
            MathKit.SoundFX.pop(vState.divStep);
            renderDecimalDivLab(container, cfg, vState);
            if (vState.divStep < 3) {
              vState.divTimer = setTimeout(advance, 1450);
            }
          }
        };
        vState.divTimer = setTimeout(advance, 950);
      });
    }
  }

  /* =====================================================================
     18. 高年級分數除法與倒數推導實驗室 (frac_div_lab)
         - mode: 'div_int'（圖像切細：÷2 就是分母變 2 倍 ＝ × 1/2）
         - mode: 'div_then_mul'（圖像：先 ÷2 再 ×3 ＝ × 3/2）
         - mode: 'common_den'（通分分母 4 步驟推導：除以分數 ＝ 乘以倒數）
         - mode: 'reciprocal_flip'（乘以倒數翻轉動畫練習輔助）
     ===================================================================== */
  function renderFracDivLab(container, cfg, vState) {
    const mode = cfg.mode || 'div_int';
    const fracSpan = (n, d, cls) => `
      <span class="inline-flex flex-col items-center leading-none align-middle mx-0.5 ${cls || ''}">
        <span class="px-1">${n}</span>
        <span class="w-full h-[2.2px] bg-current my-0.5"></span>
        <span class="px-1">${d}</span>
      </span>
    `;

    if (mode === 'div_int') {
      const cut = !!vState.fdCut;
      const cols = 4;
      const cellW = 54, cellH = 72, sx = 42, sy = 26;
      const rects = Array.from({ length: cols }, (_, i) => {
        const x = sx + i * cellW;
        const filled = i < 3;
        if (!cut) {
          return `<rect x="${x}" y="${sy}" width="${cellW}" height="${cellH}" fill="${filled ? '#FDE68A' : '#FFFDF7'}" stroke="#7C471E" stroke-width="2.4"/>`;
        }
        return `
          <rect x="${x}" y="${sy}" width="${cellW}" height="${cellH / 2}" fill="${filled ? '#6EE7B7' : '#FFFDF7'}" stroke="#047857" stroke-width="2"/>
          <rect x="${x}" y="${sy + cellH / 2}" width="${cellW}" height="${cellH / 2}" fill="${filled ? '#FEF3C7' : '#FFFDF7'}" stroke="#7C471E" stroke-width="2" opacity="${filled ? 0.55 : 1}"/>
        `;
      }).join('');

      container.innerHTML = `
        <div class="space-y-2 text-center">
          <button type="button" id="fd-cut-btn" class="${cut ? 'btn-cream' : 'btn-amber-3d'} px-4 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            ${fmt(cut ? '↩️ 還原成原本的 3/4' : '✂️ 再平分成 2 份（÷ 2 ＝ × 1/2）！')}
          </button>
          <div class="w-full max-w-[360px] sm:max-w-[480px] mx-auto bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6] px-3 py-2 space-y-1.5">
            <div class="text-xs sm:text-sm font-black ${cut ? 'text-emerald-700' : 'text-[#7C471E]'}">
              ${fmt(cut ? '切細變 8 格（分母 4×2＝8），取綠色 3 格！' : '原本的 3/4 塊巧克力（4 格中塗色 3 格）')}
            </div>
            <svg viewBox="0 24 300 76" class="w-full block select-none">
              ${rects}
              ${cut ? `<line x1="${sx - 8}" y1="${sy + cellH / 2}" x2="${sx + cols * cellW + 8}" y2="${sy + cellH / 2}" stroke="#DC2626" stroke-width="2.8" stroke-dasharray="6 4"/>` : ''}
            </svg>
            <div class="text-xs sm:text-sm font-black ${cut ? 'text-rose-700' : 'text-[#6B3A18]'}">
              ${fmt(cut ? '✨ 3/4 ÷ 2 ＝ 3 / (4×2) ＝ 3/4 × 1/2 ＝ 3/8' : '點按鈕把每格再平分成 2 份，看看分母怎麼變！')}
            </div>
          </div>
        </div>
      `;
      container.querySelector('#fd-cut-btn').addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.fdCut = !vState.fdCut;
        renderFracDivLab(container, cfg, vState);
      });
      return;
    }

    if (mode === 'div_then_mul') {
      if (vState.fdStep === undefined) vState.fdStep = 0; // 0: 原量 4/5, 1: ÷2 (= ×1/2), 2: 再 ×3 (= ×3/2)
      const st = vState.fdStep;
      const makeMiniBar = (x, y, w, h, filledCols, totalCols, halfOnly, fillCol) => {
        const cw = w / totalCols;
        return Array.from({ length: totalCols }, (_, i) => {
          const isF = i < filledCols;
          if (!halfOnly) {
            return `<rect x="${(x + i * cw).toFixed(1)}" y="${y}" width="${cw.toFixed(1)}" height="${h}" fill="${isF ? fillCol : '#FFFDF7'}" stroke="#7C471E" stroke-width="1.6"/>`;
          }
          return `
            <rect x="${(x + i * cw).toFixed(1)}" y="${y}" width="${cw.toFixed(1)}" height="${h / 2}" fill="${isF ? fillCol : '#FFFDF7'}" stroke="#047857" stroke-width="1.4"/>
            <rect x="${(x + i * cw).toFixed(1)}" y="${y + h / 2}" width="${cw.toFixed(1)}" height="${h / 2}" fill="#FFFDF7" stroke="#CBD5E1" stroke-width="1.2"/>
          `;
        }).join('');
      };

      let headHtml = '', svgInner = '', footHtml = '';
      if (st === 0) {
        headHtml = `<div class="text-xs sm:text-sm font-black text-[#7C471E]">${fmt('① 原量：4/5（5 格中佔 4 格）')}</div>`;
        svgInner = `${makeMiniBar(50, 8, 200, 48, 4, 5, false, '#FDE68A')}`;
        footHtml = `<div class="text-xs sm:text-sm font-black text-[#6B3A18]">先「÷ 2」再「× 3」，一步步看它變成乘多少！</div>`;
      } else if (st === 1) {
        headHtml = `<div class="text-xs sm:text-sm font-black text-emerald-700">${fmt('② 先 ÷ 2 ＝ × 1/2（切細變 10 格，取一半）')}</div>`;
        svgInner = `${makeMiniBar(50, 8, 200, 48, 4, 5, true, '#6EE7B7')}`;
        footHtml = `<div class="text-xs sm:text-sm font-black text-emerald-700">${fmt('4/5 ÷ 2 ＝ 4/5 × 1/2（得到 1 份半量）')}</div>`;
      } else {
        headHtml = `<div class="text-xs sm:text-sm font-black text-rose-700">${fmt('③ 再 × 3（把剛剛的 1/2 複製成 3 份！）')}</div>`;
        svgInner = `
          ${makeMiniBar(22, 12, 78, 40, 4, 5, true, '#6EE7B7')}
          ${makeMiniBar(111, 12, 78, 40, 4, 5, true, '#6EE7B7')}
          ${makeMiniBar(200, 12, 78, 40, 4, 5, true, '#6EE7B7')}
        `;
        footHtml = `
          <div class="text-xs sm:text-sm font-black text-emerald-700">${fmt('1/2 ＋ 1/2 ＋ 1/2 ＝ 3 個 1/2 ＝ 3/2')}</div>
          <div class="text-xs sm:text-sm font-black text-rose-700">${fmt('✨ ÷ 2 × 3 ＝ × 1/2 × 3 ＝ 直接「× 3/2」！')}</div>
        `;
      }

      container.innerHTML = `
        <div class="space-y-2 text-center">
          <div class="flex flex-wrap items-center justify-center gap-1.5">
            ${[{ k: 0, l: '① 原量 4/5' }, { k: 1, l: '② 先 ÷ 2（＝×1/2）' }, { k: 2, l: '③ 再 × 3（＝×3/2）' }].map(s => `
              <button type="button" data-fd-s="${s.k}" class="${st === s.k ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1 rounded-full text-xs font-black cursor-pointer">
                ${fmt(s.l)}
              </button>
            `).join('')}
          </div>
          <div class="w-full max-w-[360px] sm:max-w-[480px] mx-auto bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6] px-3 py-2 space-y-1.5">
            ${headHtml}
            <svg viewBox="0 0 300 64" class="w-full block select-none">
              ${svgInner}
            </svg>
            ${footHtml}
          </div>
        </div>
      `;
      container.querySelectorAll('[data-fd-s]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.fdStep = Number(btn.dataset.fdS);
          renderFracDivLab(container, cfg, vState);
        });
      });
      return;
    }

    if (mode === 'common_den') {
      if (vState.cdStep === undefined) vState.cdStep = 0; // 0: 原式, 1: 通分同分母, 2: 分子相除, 3: 變乘以倒數
      const st = vState.cdStep;

      const stepCards = [
        `
          <div class="text-xs font-extrabold text-[#8A5A32]">① 原式：分母 4 和 5 不一樣，先用「通分」把分母變相同！</div>
          <div class="text-xl sm:text-2xl font-black text-[#4A2002] py-2">
            ${fracSpan(3, 4, 'text-amber-700')} ÷ ${fracSpan(2, 5, 'text-sky-700')}
          </div>
        `,
        `
          <div class="text-xs font-extrabold text-[#0F6A5A]">${fmt('② 通分成同分母（4 × 5 ＝ 20 等分），兩邊都是「每份 1/20」！')}</div>
          <div class="text-lg sm:text-xl font-black text-[#4A2002] py-2">
            ${fracSpan('3 × 5', '4 × 5', 'text-amber-700')} ÷ ${fracSpan('2 × 4', '5 × 4', 'text-sky-700')}
          </div>
          <div class="text-xs font-bold text-[#047857]">分母一樣都是 20，代表單位相同，接下來直接拿分子相除！</div>
        `,
        `
          <div class="text-xs font-extrabold text-[#B45309]">③ 分母相同直接「分子 ÷ 分子」，寫成分數形式：</div>
          <div class="text-lg sm:text-xl font-black text-[#4A2002] py-2">
            (3 × 5) ÷ (2 × 4) ＝ ${fracSpan('3 × 5', '4 × 2', 'text-rose-700')}
          </div>
          <div class="text-xs font-bold text-[#8A5A32]">仔細看分子是 3 × 5、分母是 4 × 2，可以拆成哪兩個分數相乘？</div>
        `,
        `
          <div class="text-xs font-extrabold text-emerald-700">④ 拆成兩個分數相乘 → 發現「除以分數 ＝ 乘以倒數」！</div>
          <div class="text-lg sm:text-2xl font-black text-[#4A2002] py-2">
            ${fracSpan(3, 4, 'text-amber-700')} ÷ ${fracSpan(2, 5, 'text-sky-700')}
            ＝ ${fracSpan('3 × 5', '4 × 2', 'text-rose-700')}
            ＝ ${fracSpan(3, 4, 'text-amber-700')} × ${fracSpan(5, 2, 'text-emerald-700')}
          </div>
          <div class="rounded-xl bg-emerald-50 border border-emerald-300 px-3 py-1 text-xs sm:text-sm font-black text-emerald-800">
            ${fmt('✨ ÷ 2/5 變成 × 5/2（分子分母上下顛倒＝倒數）！')}
          </div>
        `
      ];

      container.innerHTML = `
        <div class="space-y-2 text-center">
          <div class="flex flex-wrap items-center justify-center gap-1.5">
            ${[
              { k: 0, l: '① 原式' },
              { k: 1, l: '② 通分同分母' },
              { k: 2, l: '③ 分子相除' },
              { k: 3, l: '④ 變乘倒數！' }
            ].map(s => `
              <button type="button" data-cd-s="${s.k}" class="${st === s.k ? 'btn-amber-3d' : 'btn-cream'} px-2.5 py-1 rounded-full text-xs font-black cursor-pointer">
                ${s.l}
              </button>
            `).join('')}
          </div>
          <div class="rounded-2xl bg-[#FFFDF7] border-2 border-[#E4BE82] px-3 py-3 space-y-1.5 max-w-[460px] mx-auto">
            ${stepCards[st]}
          </div>
        </div>
      `;
      container.querySelectorAll('[data-cd-s]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.cdStep = Number(btn.dataset.cdS);
          renderFracDivLab(container, cfg, vState);
        });
      });
      return;
    }

    // mode === 'reciprocal_flip'（實戰練習：除號變乘號、除數上下翻轉成倒數！）
    const flipped = !!vState.rfFlipped;
    const leftHtml = cfg.leftDen
      ? fracSpan(cfg.leftNum, cfg.leftDen, 'text-amber-800')
      : `<span class="text-amber-800 px-1">${cfg.leftNum}</span>`;
    const origDivHtml = fracSpan(cfg.divNum, cfg.divDen, 'text-sky-700');
    const flipDivHtml = fracSpan(cfg.divDen, cfg.divNum, 'text-emerald-700');

    container.innerHTML = `
      <div class="space-y-2 text-center">
        <button type="button" id="fd-flip-btn" class="${flipped ? 'btn-cream' : 'btn-amber-3d'} px-4 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
          ${flipped ? '↩️ 看原本的除法算式' : '🔄 除號變乘號，除數翻轉成倒數！'}
        </button>
        <div class="rounded-2xl bg-[#FFFDF7] border-2 ${flipped ? 'border-emerald-400' : 'border-[#E4BE82]'} px-4 py-3 max-w-[440px] mx-auto space-y-1.5">
          <div class="text-xl sm:text-2xl font-black text-[#4A2002] flex items-center justify-center gap-2 flex-wrap">
            ${leftHtml}
            <span class="${flipped ? 'text-emerald-600 scale-110' : 'text-rose-600'} transition-transform inline-block">${flipped ? '×' : '÷'}</span>
            <span class="inline-flex items-center px-2 py-1 rounded-xl ${flipped ? 'bg-emerald-50 border-2 border-emerald-400' : 'bg-sky-50 border-2 border-sky-300'}">
              ${flipped ? flipDivHtml : origDivHtml}
            </span>
            <span class="text-[#8A5A32]">＝ ？</span>
          </div>
          <div class="text-xs sm:text-sm font-bold ${flipped ? 'text-emerald-700' : 'text-[#8A5A32]'}">
            ${flipped
              ? fmt(cfg.flipTip || `✨ 除以 ${cfg.divNum}/${cfg.divDen} ＝ 乘以倒數 ${cfg.divDen}/${cfg.divNum}！試著先約分再相乘算出答案！`)
              : '記得「除以分數 ＝ 乘以倒數」！點上方按鈕把除數上下翻轉看看！'}
          </div>
        </div>
      </div>
    `;
    container.querySelector('#fd-flip-btn').addEventListener('click', () => {
      MathKit.SoundFX.click();
      vState.rfFlipped = !vState.rfFlipped;
      renderFracDivLab(container, cfg, vState);
    });
  }

  /* =====================================================================
     19. 高年級分數乘法互動教具 (frac_mul_grid)
         支援 4 種模式：
         - mul_int:     分數 × 整數（點擊增加倍數 → 觀察分母不變、只有分子變倍數）
         - mul_unit:    分數 × 單位分數（兩步驟：先橫切細分分母 → 再取 1 層）
         - mul_combine: 統整「分母×分母、分子×分子」（兩步驟：先橫切細分分母 → 再取 n 層倍數）
         - default:     一鍵直切 × 橫切面積網格
     ===================================================================== */
  function renderFracMulGrid(container, cfg, vState) {
    const mode = cfg.mode || 'default';

    /* ---- 模式 A：乘以整數倍（只有分子變倍數、分母不變） ---- */
    if (mode === 'mul_int') {
      const num = cfg.num || 2;
      const den = cfg.den || 7;
      const maxK = cfg.mult || 3;
      if (typeof vState.fmIntK !== 'number') vState.fmIntK = 1;
      const k = vState.fmIntK;

      const palette = ['#F59E0B', '#38BDF8', '#34D399', '#A78BFA'];
      const bx = 22, by = 38, bw = 256, bh = 46;
      const cw = bw / den;

      let cells = '';
      for (let i = 0; i < den; i++) {
        const groupIdx = Math.floor(i / num);
        const isFilled = i < num * k;
        const fill = isFilled ? palette[groupIdx % palette.length] : '#FFFDF7';
        cells += `<rect x="${(bx + i * cw).toFixed(1)}" y="${by}" width="${cw.toFixed(1)}" height="${bh}" fill="${fill}" stroke="#78350F" stroke-width="1.8"/>`;
        if (isFilled) {
          cells += svgFrac((bx + i * cw + cw / 2).toFixed(1), by + bh / 2, 1, den, '#FFFFFF', 10);
        }
      }

      // 標示每一倍的括弧標籤
      let groupLabels = '';
      for (let g = 0; g < k; g++) {
        const gx1 = bx + g * num * cw + 2;
        const gx2 = bx + (g + 1) * num * cw - 2;
        const mid = (gx1 + gx2) / 2;
        groupLabels += `
          <line x1="${gx1.toFixed(1)}" y1="${by + bh + 8}" x2="${gx2.toFixed(1)}" y2="${by + bh + 8}" stroke="${palette[g % palette.length]}" stroke-width="2.5" stroke-linecap="round"/>
          <text x="${mid.toFixed(1)}" y="${by + bh + 22}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#78350F">第 ${g + 1} 倍</text>
        `;
      }

      const eqText = k === 1
        ? `原本 1 倍：${num}/${den}（整條平分 ${den} 格，塗 ${num} 格）`
        : `${num}/${den} × ${k} ＝ (${num}×${k})/${den} ＝ ${num * k}/${den}`;

      const footText = k < maxK
        ? `點上方「＋1 倍」，觀察每格大小（分母）有沒有變？`
        : `✨ 分母不變（仍是 ${den} 格），只有分子變 ${maxK} 倍！`;

      container.innerHTML = `
        <div class="space-y-2 text-center">
          <div class="flex flex-wrap justify-center gap-2">
            <button type="button" id="fm-int-add" class="${k < maxK ? 'btn-amber-3d' : 'btn-cream'} px-4 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer" ${k >= maxK ? 'disabled' : ''}>
              ${k < maxK ? `➕ 再複製 1 倍（變 ×${k + 1}）` : `✅ 已操作到 ×${maxK} 倍`}
            </button>
            <button type="button" id="fm-int-reset" class="btn-cream px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              ↩️ 重來（×1）
            </button>
          </div>
          <div class="w-full max-w-[360px] sm:max-w-[480px] mx-auto bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6] px-3 py-2 space-y-1.5">
            <div class="text-xs sm:text-sm font-black ${k === maxK ? 'text-emerald-700' : 'text-amber-700'}">${fmt(eqText)}</div>
            <svg viewBox="0 30 300 84" class="w-full block select-none">
              ${cells}
              ${groupLabels}
            </svg>
            <div class="text-xs sm:text-sm font-black ${k === maxK ? 'text-emerald-700' : 'text-[#6B3A18]'}">${fmt(footText)}</div>
          </div>
        </div>
      `;
      const addBtn = container.querySelector('#fm-int-add');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          if (vState.fmIntK < maxK) {
            MathKit.SoundFX.click();
            vState.fmIntK += 1;
            renderFracMulGrid(container, cfg, vState);
          }
        });
      }
      container.querySelector('#fm-int-reset').addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.fmIntK = 1;
        renderFracMulGrid(container, cfg, vState);
      });
      return;
    }

    /* ---- 模式 B & C：兩段式互動（先橫切細分分母 → 再取 1 層或 n 層） ---- */
    if (mode === 'mul_unit' || mode === 'mul_combine') {
      const n2 = cfg.n2 || 3, d2 = cfg.d2 || 4; // 原本分數（直切 d2 欄取 n2 欄）
      const n1 = mode === 'mul_unit' ? 1 : (cfg.n1 || 2); // 乘數分子（取幾層）
      const d1 = cfg.d1 || 2; // 乘數分母（橫切幾層）
      if (typeof vState.fmStep !== 'number') vState.fmStep = 0; // 0=原圖, 1=已橫切細分分母, 2=已取層數
      const step = vState.fmStep;

      const gw = 190, gh = 96, sx = 58, sy = 28;
      const cw = gw / d2;
      const rows = step >= 1 ? d1 : 1;
      const ch = gh / rows;

      let cells = '';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < d2; c++) {
          const inCol = c < n2;
          const inRow = r < n1;
          let fill = '#FFFDF7';
          if (step === 0) {
            if (inCol) fill = '#FDE68A';
          } else if (step === 1) {
            if (inCol) fill = '#FDE68A';
          } else {
            if (inCol && inRow) fill = '#34D399';
            else if (inCol) fill = '#FEF3C7';
            else if (inRow) fill = '#E0F2FE';
          }
          cells += `<rect x="${(sx + c * cw).toFixed(1)}" y="${(sy + r * ch).toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" fill="${fill}" stroke="${step >= 1 ? '#475569' : '#B45309'}" stroke-width="${step >= 1 ? 1.5 : 1.8}"/>`;
        }
      }

      // 步驟 1 時加上紅色橫切虛線，強調「分母變多份」
      let cutLines = '';
      if (step === 1) {
        for (let r = 1; r < d1; r++) {
          const y = sy + r * ch;
          cutLines += `<line x1="${sx - 4}" y1="${y.toFixed(1)}" x2="${sx + gw + 4}" y2="${y.toFixed(1)}" stroke="#EF4444" stroke-width="2" stroke-dasharray="4 3"/>`;
        }
      }

      const topText = step === 0
        ? `原本有 ${n2}/${d2}（直切 ${d2} 份取 ${n2} 份）`
        : step === 1
          ? `橫切 ${d1} 層 → 總共變成 ${d2}×${d1}＝${d2 * d1} 小格！`
          : `${n2}/${d2} × ${n1}/${d1} ＝ (${n2}×${n1})/(${d2}×${d1}) ＝ ${n2 * n1}/${d2 * d1}`;

      const leftSvg = step === 0
        ? `<text x="${sx - 8}" y="${sy + gh / 2 + 4}" text-anchor="end" font-size="11" font-weight="900" fill="#94A3B8">原圖</text>`
        : step === 1
          ? `<text x="${sx - 8}" y="${sy + gh / 2 + 4}" text-anchor="end" font-size="11" font-weight="900" fill="#DC2626">切 ${d1} 層</text>`
          : `<text x="${sx - 30}" y="${sy + gh / 2 + 4}" text-anchor="end" font-size="11" font-weight="900" fill="#047857">取</text>${svgFrac(sx - 16, sy + gh / 2, n1, d1, '#047857', 10)}`;

      const footText = step === 0
        ? `先點「① 橫切 ${d1} 層」，看分母怎麼變細！`
        : step === 1
          ? (mode === 'mul_unit'
              ? `每格切 ${d1} 份 → 分母變 ${d2}×${d1}＝${d2 * d1}！再點「② 取 1 層」`
              : `分母變成 ${d2}×${d1}＝${d2 * d1}！再點「② 取 ${n1} 層（分子×${n1}）」`)
          : (mode === 'mul_unit'
              ? `✨ 乘以 1/${d1}：分母細分成 ${d2}×${d1}＝${d2 * d1} 份，取 ${n2} 格！`
              : `✨ 統整：分子 ${n2}×${n1}＝${n2 * n1}，分母 ${d2}×${d1}＝${d2 * d1}！`);

      const btn1Label = `① ✂️ 橫切 ${d1} 層（×1/${d1}）`;
      const btn2Label = mode === 'mul_unit'
        ? `② 🎯 取其中 1 層`
        : `② 🎨 取其中 ${n1} 層（×${n1}）`;

      container.innerHTML = `
        <div class="space-y-2 text-center">
          <div class="flex flex-wrap justify-center gap-1.5">
            <button type="button" id="fm-st-0" class="${step === 0 ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              ${fmt(`原圖 ${n2}/${d2}`)}
            </button>
            <button type="button" id="fm-st-1" class="${step === 1 ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              ${fmt(btn1Label)}
            </button>
            <button type="button" id="fm-st-2" class="${step === 2 ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
              ${fmt(btn2Label)}
            </button>
          </div>
          <div class="w-full max-w-[360px] sm:max-w-[480px] mx-auto bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6] px-3 py-2 space-y-1.5">
            <div class="text-xs sm:text-sm font-black ${step === 2 ? 'text-emerald-700' : step === 1 ? 'text-rose-600' : 'text-amber-700'}">${fmt(topText)}</div>
            <svg viewBox="0 22 300 108" class="w-full block select-none">
              ${cells}
              ${cutLines}
              ${leftSvg}
            </svg>
            <div class="text-xs sm:text-sm font-black ${step === 2 ? 'text-emerald-700' : 'text-[#6B3A18]'}">${fmt(footText)}</div>
          </div>
        </div>
      `;
      [0, 1, 2].forEach(s => {
        container.querySelector(`#fm-st-${s}`).addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.fmStep = s;
          renderFracMulGrid(container, cfg, vState);
        });
      });
      return;
    }

    /* ---- 預設模式：一鍵直切 × 橫切面積網格 ---- */
    const n1 = cfg.n1 || 1, d1 = cfg.d1 || 2;
    const n2 = cfg.n2 || 3, d2 = cfg.d2 || 4;
    const overlaid = !!vState.fmOverlay;

    const gw = 192, gh = 104, sx = 58, sy = 26;
    const cw = gw / d2, ch = gh / d1;
    let cells = '';
    for (let r = 0; r < d1; r++) {
      for (let c = 0; c < d2; c++) {
        const inCol = c < n2;
        const inRow = r < n1;
        let fill = '#FFFDF7';
        if (!overlaid) {
          if (inCol) fill = '#FDE68A';
        } else {
          if (inCol && inRow) fill = '#34D399';
          else if (inCol) fill = '#FEF3C7';
          else if (inRow) fill = '#E0F2FE';
        }
        cells += `<rect x="${(sx + c * cw).toFixed(1)}" y="${(sy + r * ch).toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" fill="${fill}" stroke="${overlaid ? '#475569' : '#B45309'}" stroke-width="${overlaid ? 1.5 : 1.8}"/>`;
      }
    }

    const quickLeftSvg = overlaid
      ? `<text x="${sx - 30}" y="${sy + gh / 2 + 4}" text-anchor="end" font-size="11" font-weight="900" fill="#047857">取</text>${svgFrac(sx - 16, sy + gh / 2, n1, d1, '#047857', 10)}`
      : `<text x="${sx - 8}" y="${sy + gh / 2 + 4}" text-anchor="end" font-size="11" font-weight="900" fill="#94A3B8">${d1} 層</text>`;

    container.innerHTML = `
      <div class="space-y-2 text-center">
        <button type="button" id="fm-grid-btn" class="${overlaid ? 'btn-cream' : 'btn-amber-3d'} px-4 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
          ${fmt(overlaid ? `↩️ 先看原本的 ${n2}/${d2}` : `✂️ 橫切 ${d1} 層取 ${n1} 層（× ${n1}/${d1}）！`)}
        </button>
        <div class="w-full max-w-[360px] sm:max-w-[480px] mx-auto bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6] px-3 py-2 space-y-1.5">
          <div class="text-xs sm:text-sm font-black text-amber-700">
            ${fmt(`直切 ${d2} 欄取 ${n2} 欄（${n2}/${d2}）`)}
          </div>
          <svg viewBox="0 20 300 116" class="w-full block select-none">
            ${cells}
            ${quickLeftSvg}
          </svg>
          <div class="text-xs sm:text-sm font-black ${overlaid ? 'text-emerald-700' : 'text-[#6B3A18]'}">
            ${fmt(overlaid
              ? `✨ 重疊 ${n1}×${n2}＝${n1 * n2} 格，共 ${d1}×${d2}＝${d1 * d2} 格 → (${n1}×${n2})/(${d1}×${d2})`
              : `點上方按鈕橫切出 ${n1}/${d1}，看重疊幾格、全部幾格！`)}
          </div>
        </div>
      </div>
    `;
    container.querySelector('#fm-grid-btn').addEventListener('click', () => {
      MathKit.SoundFX.click();
      vState.fmOverlay = !vState.fmOverlay;
      renderFracMulGrid(container, cfg, vState);
    });
  }

  /* =====================================================================
     20. 高年級小數乘法直式互動教具 (decimal_mul_lab)
         支援 2 種模式：
         - align_compare: 小數×整數引入（對比「加減對齊小數點 vs 乘法末位對齊」＋3步驟直式）
         - vert_mul:      小數×小數直式（①末位對齊 → ②放大當整數乘 → ③除回10/100/1000倍點小數點）
     ===================================================================== */
  function renderDecimalMulLab(container, cfg, vState) {
    const mode = cfg.mode || 'vert_mul';
    const aStr = String(cfg.a);
    const bStr = String(cfg.b);
    const aDec = cfg.aDec || 0;
    const bDec = cfg.bDec || 0;
    const totalDec = aDec + bDec;
    const intA = cfg.intA;
    const intB = cfg.intB;
    const intProd = cfg.intProd;
    const partials = cfg.partials || null; // 例如 ['120', '24']（第二層左移 1 位）
    const finalStr = cfg.finalStr;
    const cleanStr = cfg.cleanStr || null;

    if (typeof vState.dmStep !== 'number') vState.dmStep = 0; // 0=末位對齊, 1=放大當整數乘, 2=除回點小數點
    const step = vState.dmStep;

    const aFactor = Math.pow(10, aDec);
    const bFactor = Math.pow(10, bDec);
    const totalFactor = Math.pow(10, totalDec);

    // 輔助：把數字字串以末位對齊畫在固定欄寬上（小數點畫在欄位邊界，不佔數字欄寬）
    const colW = 19;
    const rightX = 166; // 最右邊末位數字的中心 X

    function drawRightAlignedNumber(str, y, opts) {
      const o = opts || {};
      const color = o.color || '#3E2009';
      const dotColor = o.dotColor || '#DC2626';
      const shiftCols = o.shiftCols || 0; // 兩位數乘法第二層部分積往左移 1 格
      const hideDot = !!o.hideDot;
      const highlightPadCount = o.highlightPadCount || 0; // 前面補 0 的紅色高亮個數
      const strikeLastZero = !!o.strikeLastZero;

      const dotIdx = str.indexOf('.');
      const digits = str.replace('.', '');
      const len = digits.length;
      let out = '';

      for (let i = 0; i < len; i++) {
        const colFromRight = (len - 1 - i) + shiftCols;
        const cx = rightX - colFromRight * colW;
        const isPadZero = i < highlightPadCount;
        const fill = isPadZero ? '#DC2626' : color;
        out += `<text x="${cx}" y="${y}" text-anchor="middle" font-size="18" font-weight="900" font-family="ui-monospace, Menlo, monospace" fill="${fill}">${digits[i]}</text>`;
        if (strikeLastZero && i === len - 1 && digits[i] === '0') {
          out += `<line x1="${cx - 6}" y1="${y - 12}" x2="${cx + 6}" y2="${y + 2}" stroke="#EF4444" stroke-width="2.2" stroke-linecap="round"/>`;
        }
      }

      if (dotIdx !== -1 && !hideDot) {
        // 小數點在 digits 中第 dotIdx 個字元之前（也就是右邊數來 len - dotIdx 格的左邊界）
        const colsRightOfDot = (len - dotIdx) + shiftCols;
        const dx = rightX - colsRightOfDot * colW + colW / 2;
        out += `<circle cx="${dx}" cy="${y - 2}" r="2.7" fill="${dotColor}"/>`;
      }
      return out;
    }

    // 計算垂直座標
    const yA = 46;
    const yB = 72;
    const yLine1 = 82;
    const hasPartials = Array.isArray(partials) && partials.length > 0;
    const yP1 = 104;
    const yP2 = 126;
    const yLine2 = 135;
    const yProd = hasPartials ? 158 : 108;
    const svgH = hasPartials ? 210 : 168;

    // 步驟 0/1/2 要顯示的被乘數與乘數
    const dispA = step === 1 ? String(intA) : aStr;
    const dispB = step === 1 ? String(intB) : bStr;

    // 步驟 2（除回點小數點）要顯示的積與紅色跳躍弧線
    let prodSvg = '';
    if (step === 0) {
      prodSvg = `<text x="${rightX - 18}" y="${yProd - 2}" text-anchor="middle" font-size="13" font-weight="900" fill="#94A3B8">？</text>`;
    } else if (step === 1) {
      if (hasPartials) {
        prodSvg += drawRightAlignedNumber(partials[0], yP1, { color: '#64748B' });
        prodSvg += drawRightAlignedNumber(partials[1], yP2, { color: '#64748B', shiftCols: 1 });
        prodSvg += `<line x1="72" y1="${yLine2}" x2="${rightX + 14}" y2="${yLine2}" stroke="#78350F" stroke-width="1.8"/>`;
      }
      prodSvg += drawRightAlignedNumber(String(intProd), yProd, { color: '#B45309' });
    } else {
      if (hasPartials) {
        prodSvg += drawRightAlignedNumber(partials[0], yP1, { color: '#94A3B8' });
        prodSvg += drawRightAlignedNumber(partials[1], yP2, { color: '#94A3B8', shiftCols: 1 });
        prodSvg += `<line x1="72" y1="${yLine2}" x2="${rightX + 14}" y2="${yLine2}" stroke="#78350F" stroke-width="1.8"/>`;
      }
      const rawDigitsLen = String(intProd).length;
      const finalDigitsLen = finalStr.replace('.', '').length;
      const padCount = Math.max(0, finalDigitsLen - rawDigitsLen);
      prodSvg += drawRightAlignedNumber(finalStr, yProd, {
        color: '#047857',
        dotColor: '#DC2626',
        highlightPadCount: padCount,
        strikeLastZero: !!cleanStr
      });

      // 從最右邊邊界往左畫 totalDec 個紅色跳躍弧線
      const startEdgeX = rightX + colW / 2;
      const arcY = yProd + 5;
      for (let j = 0; j < totalDec; j++) {
        const x1 = startEdgeX - j * colW;
        const x2 = startEdgeX - (j + 1) * colW;
        const mx = (x1 + x2) / 2;
        prodSvg += `<path d="M ${x1} ${arcY} Q ${mx} ${arcY + 13} ${x2} ${arcY}" fill="none" stroke="#EF4444" stroke-width="1.8" stroke-linecap="round"/>`;
      }
      // 落點小箭頭指向新小數點
      const endX = startEdgeX - totalDec * colW;
      prodSvg += `<polygon points="${endX},${arcY - 3} ${endX - 3.5},${arcY + 3.5} ${endX + 3.5},${arcY + 3.5}" fill="#EF4444"/>`;
    }

    // 右側提示標籤（放大倍數 / 小數位數）
    let rightNotes = '';
    const noteX = 190;
    if (step === 0) {
      rightNotes = `
        <text x="${noteX}" y="${yA - 2}" font-size="11" font-weight="900" fill="#B45309">${aDec > 0 ? `${aDec} 位小數` : '整數（0 位小數）'}</text>
        <text x="${noteX}" y="${yB - 2}" font-size="11" font-weight="900" fill="#B45309">${bDec > 0 ? `${bDec} 位小數` : '整數（0 位小數）'}</text>
        <text x="${noteX}" y="${yLine1 + 20}" font-size="10.5" font-weight="900" fill="#0284C7">← 只需末位對齊！</text>
      `;
    } else if (step === 1) {
      rightNotes = `
        <text x="${noteX}" y="${yA - 2}" font-size="11" font-weight="900" fill="#EA580C">${aDec > 0 ? `×${aFactor} 變整數 ${intA}` : `維持整數 ${intA}`}</text>
        <text x="${noteX}" y="${yB - 2}" font-size="11" font-weight="900" fill="#EA580C">${bDec > 0 ? `×${bFactor} 變整數 ${intB}` : `維持整數 ${intB}`}</text>
        <text x="${noteX}" y="${yProd - 2}" font-size="11" font-weight="900" fill="#B45309">共放大 ${totalFactor} 倍</text>
      `;
    } else {
      rightNotes = `
        <text x="${noteX}" y="${yA - 2}" font-size="11" font-weight="900" fill="#64748B">${aDec} 位小數</text>
        <text x="${noteX}" y="${yB - 2}" font-size="11" font-weight="900" fill="#64748B">${bDec} 位小數</text>
        <text x="${noteX}" y="${yLine1 + 18}" font-size="11" font-weight="900" fill="#DC2626">積 ÷${totalFactor}</text>
        <text x="${noteX}" y="${yLine1 + 34}" font-size="10.5" font-weight="900" fill="#047857">共 ${aDec}＋${bDec}＝${totalDec} 位小數</text>
      `;
    }

    const footText = step === 0
      ? '乘法直式「對齊末位」就好，不用對齊小數點！'
      : step === 1
        ? `先當整數乘：${intA} × ${intB} ＝ ${intProd}（放大 ${totalFactor} 倍）`
        : (cleanStr
            ? `✨ 除回 ${totalFactor} 倍點 ${totalDec} 位小數：${finalStr} ＝ ${cleanStr}！`
            : `✨ 除回 ${totalFactor} 倍：從右往左數 ${aDec}＋${bDec}＝${totalDec} 位點小數點！`);

    // 觀念對決橫幅（僅 mode === 'align_compare' 顯示，強調乘法與加減法差異）
    const compareBanner = mode === 'align_compare' ? `
      <div class="grid grid-cols-2 gap-2 max-w-[360px] sm:max-w-[480px] mx-auto text-left text-[11px] sm:text-xs font-extrabold">
        <div class="rounded-xl bg-rose-50 border border-rose-200 px-2.5 py-1.5 text-rose-700">
          ❌ 小數加減：才要對齊小數點
        </div>
        <div class="rounded-xl bg-emerald-50 border border-emerald-300 px-2.5 py-1.5 text-emerald-800">
          ✅ 小數乘法：只需「末位對齊」！
        </div>
      </div>
    ` : '';

    container.innerHTML = `
      <div class="space-y-2 text-center">
        ${compareBanner}
        <div class="flex flex-wrap justify-center gap-1.5">
          <button type="button" id="dm-st-0" class="${step === 0 ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            ① 末位對齊
          </button>
          <button type="button" id="dm-st-1" class="${step === 1 ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            ② 當整數乘
          </button>
          <button type="button" id="dm-st-2" class="${step === 2 ? 'btn-amber-3d' : 'btn-cream'} px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            ③ 除回點小數點
          </button>
        </div>
        <svg viewBox="0 0 320 ${svgH}" class="w-full max-w-[360px] sm:max-w-[480px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border border-[#EEDAB6]">
          <!-- 末位對齊藍色輔助虛線 -->
          <line x1="${rightX}" y1="22" x2="${rightX}" y2="${yProd + 8}" stroke="#38BDF8" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.85"/>
          <text x="${rightX}" y="17" text-anchor="middle" font-size="10" font-weight="900" fill="#0284C7">末位對齊</text>

          <!-- 乘號與直式橫線 -->
          <text x="80" y="${yB}" text-anchor="middle" font-size="17" font-weight="900" fill="#78350F">×</text>
          ${drawRightAlignedNumber(dispA, yA, { color: '#3E2009', dotColor: '#B45309' })}
          ${drawRightAlignedNumber(dispB, yB, { color: '#3E2009', dotColor: '#B45309' })}
          <line x1="68" y1="${yLine1}" x2="${rightX + 14}" y2="${yLine1}" stroke="#78350F" stroke-width="2.2"/>

          ${prodSvg}
          ${rightNotes}

          <!-- 底部重點 -->
          <text x="160" y="${svgH - 12}" text-anchor="middle" font-size="11" font-weight="900" fill="${step === 2 ? '#047857' : '#6B3A18'}">${footText}</text>
        </svg>
      </div>
    `;

    [0, 1, 2].forEach(s => {
      container.querySelector(`#dm-st-${s}`).addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.dmStep = s;
        renderDecimalMulLab(container, cfg, vState);
      });
    });
  }

  /* =====================================================================
     21. 低年級直式加減＋錢幣換錢互動教具 (vertical_arith)
         支援 3 種模式：
         - place_intro: 位值認識（百位100元/十位10元/個位1元）＋被加數/加數/和名稱介紹
         - coin_vert:   直式進位/借位/連續借位 ＋ 右側錢幣換錢步驟（含慢速動畫）
         - pure_vert:   拿掉硬幣的純直式對齊練習（含「看進退位標示」輔助開關）
     ===================================================================== */
  function renderVerticalArith(container, cfg, vState) {
    const mode = cfg.mode || 'coin_vert';
    const a = cfg.a || 0;
    const b = cfg.b || 0;
    const op = cfg.op || '+';
    const showHundreds = !!cfg.hundreds || a >= 100 || b >= 100 || (op === '+' && a + b >= 100);
    const ans = op === '+' ? a + b : a - b;

    if (vState.vaTimer) {
      clearInterval(vState.vaTimer);
      vState.vaTimer = null;
    }

    /* ---- 模式 1：位值與算式名稱介紹 (place_intro) ---- */
    if (mode === 'place_intro') {
      const h = Math.floor(a / 100);
      const t = Math.floor((a % 100) / 10);
      const o = a % 10;
      const showTerm = cfg.showTerm || 'add'; // 'add' 介紹被加數/加數/和, 'sub' 介紹被減數/減數/差
      const termFocus = vState.vaTermFocus || 0; // 0=全部, 1=第一個數, 2=第二個數, 3=結果

      const bill100 = (n) => Array.from({ length: n }, () =>
        `<span class="inline-flex items-center justify-center px-2 py-1 rounded-lg bg-rose-100 border-2 border-rose-400 text-rose-800 text-xs font-black shadow-sm">💵 100</span>`
      ).join('');
      const coin10 = (n) => Array.from({ length: n }, () =>
        `<span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-300 border-2 border-amber-600 text-amber-950 text-[11px] font-black shadow-sm">10</span>`
      ).join('');
      const coin1 = (n) => Array.from({ length: n }, () =>
        `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-orange-200 border-2 border-orange-500 text-orange-950 text-[11px] font-black shadow-sm">1</span>`
      ).join('');

      const t1 = showTerm === 'sub' ? '被減數' : '被加數';
      const t2 = showTerm === 'sub' ? '減數' : '加數';
      const t3 = showTerm === 'sub' ? '差' : '和';
      const opSym = showTerm === 'sub' ? '−' : '＋';
      const sampleB = cfg.sampleB || (showTerm === 'sub' ? 12 : 13);
      const sampleAns = showTerm === 'sub' ? (a - sampleB) : (a + sampleB);

      container.innerHTML = `
        <div class="space-y-2.5 text-center max-w-[460px] mx-auto">
          <!-- 位值與錢幣對應卡片 -->
          <div class="grid ${showHundreds ? 'grid-cols-3' : 'grid-cols-2'} gap-2">
            ${showHundreds ? `
              <div class="rounded-2xl bg-rose-50 border-2 border-rose-200 p-2">
                <div class="text-xs font-black text-rose-700">百位（代表 100）</div>
                <div class="text-2xl font-black text-rose-800 my-0.5">${h}</div>
                <div class="flex flex-wrap justify-center gap-1 min-h-[28px]">${bill100(h) || '<span class="text-xs text-rose-400 font-bold">0 張</span>'}</div>
              </div>
            ` : ''}
            <div class="rounded-2xl bg-amber-50 border-2 border-amber-300 p-2">
              <div class="text-xs font-black text-amber-800">十位（代表 10）</div>
              <div class="text-2xl font-black text-amber-900 my-0.5">${t}</div>
              <div class="flex flex-wrap justify-center gap-1 min-h-[28px]">${coin10(t) || '<span class="text-xs text-amber-500 font-bold">0 個</span>'}</div>
            </div>
            <div class="rounded-2xl bg-orange-50 border-2 border-orange-200 p-2">
              <div class="text-xs font-black text-orange-800">個位（代表 1）</div>
              <div class="text-2xl font-black text-orange-900 my-0.5">${o}</div>
              <div class="flex flex-wrap justify-center gap-1 min-h-[28px]">${coin1(o) || '<span class="text-xs text-orange-400 font-bold">0 個</span>'}</div>
            </div>
          </div>

          <!-- 算式位置名稱認識 -->
          <div class="rounded-2xl bg-[#FFFDF7] border-2 border-[#EEDAB6] p-2.5 space-y-1.5">
            <div class="text-xs font-black text-[#7A3B08]">📌 點數字認識位置名稱：</div>
            <div class="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
              <button type="button" data-tf="1" class="px-2.5 py-1 rounded-xl border-2 cursor-pointer transition ${termFocus === 1 ? 'bg-amber-200 border-amber-600' : 'bg-amber-50 border-amber-200'}">
                <div class="text-base font-black text-[#4A2002]">${a}</div>
                <div class="text-[11px] font-black text-amber-800">${t1}</div>
              </button>
              <span class="text-lg font-black text-[#7A3B08]">${opSym}</span>
              <button type="button" data-tf="2" class="px-2.5 py-1 rounded-xl border-2 cursor-pointer transition ${termFocus === 2 ? 'bg-sky-200 border-sky-600' : 'bg-sky-50 border-sky-200'}">
                <div class="text-base font-black text-[#0C4A6E]">${sampleB}</div>
                <div class="text-[11px] font-black text-sky-700">${t2}</div>
              </button>
              <span class="text-lg font-black text-[#7A3B08]">＝</span>
              <button type="button" data-tf="3" class="px-2.5 py-1 rounded-xl border-2 cursor-pointer transition ${termFocus === 3 ? 'bg-emerald-200 border-emerald-600' : 'bg-emerald-50 border-emerald-200'}">
                <div class="text-base font-black text-emerald-900">${cfg.hideSampleAns ? '？' : sampleAns}</div>
                <div class="text-[11px] font-black text-emerald-700">${t3}</div>
              </button>
            </div>
            <div class="text-xs font-bold text-[#6B3A18]">
              ${termFocus === 1 ? `「${t1}」是原本的數量（寫在直式上面）` :
                termFocus === 2 ? `「${t2}」是加上去（或減掉）的數量（寫在直式下面）` :
                termFocus === 3 ? `「${t3}」是算完的結果（寫在橫線下面）` :
                `記起來：${t1} ${opSym} ${t2} ＝ ${t3}！`}
            </div>
          </div>
        </div>
      `;
      container.querySelectorAll('[data-tf]').forEach(btn => {
        btn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.vaTermFocus = Number(btn.dataset.tf);
          renderVerticalArith(container, cfg, vState);
        });
      });
      return;
    }

    /* ---- 輔助：繪製標準直式 SVG（支援百/十/個對齊、進位紅1、借位劃線寫退位與10） ---- */
    const aH = Math.floor(a / 100), aT = Math.floor((a % 100) / 10), aO = a % 10;
    const bH = Math.floor(b / 100), bT = Math.floor((b % 100) / 10), bO = b % 10;
    const rH = Math.floor(ans / 100), rT = Math.floor((ans % 100) / 10), rO = ans % 10;

    // 判斷進位與借位類型
    const carryOnes = op === '+' && (aO + bO >= 10);
    const carryTens = op === '+' && (aT + bT + (carryOnes ? 1 : 0) >= 10);
    const borrowFromTens = op === '-' && (aO < bO);
    const chainBorrow = borrowFromTens && (aT === 0) && (aH > 0); // 連續借位（例如 103 - 28）
    const borrowFromHundreds = op === '-' && !chainBorrow && ((aT - (borrowFromTens ? 1 : 0)) < bT);

    // 決定步驟數（coin_vert 用）
    // 連續借位有 4 步（0:原題, 1:百位換10個十, 2:十位換10個一, 3:完成計算）
    // 一般進位/借位有 3 步（0:原題, 1:換錢進/借位, 2:完成計算）
    const maxStep = chainBorrow ? 3 : 2;
    if (typeof vState.vaStep !== 'number') vState.vaStep = 0;
    const step = mode === 'pure_vert' ? (vState.vaShowGuide ? maxStep - 1 : 0) : vState.vaStep;

    function buildVerticalSvg(w, h) {
      const colO = showHundreds ? 128 : 114;
      const colT = colO - 32;
      const colH = colT - 32;
      const opX = (showHundreds ? colH : colT) - 28;
      const yHead = 16;
      const yTopMark = 36;
      const yTopMark2 = 24;
      const yA = 64;
      const yB = 92;
      const yLine = 102;
      const yAns = 128;

      let marks = '';
      // 位值輔助線與表頭
      marks += `
        <line x1="${colO - 16}" y1="6" x2="${colO - 16}" y2="${yAns + 6}" stroke="#EEDAB6" stroke-width="1.2" stroke-dasharray="3 3"/>
        ${showHundreds ? `<line x1="${colT - 16}" y1="6" x2="${colT - 16}" y2="${yAns + 6}" stroke="#EEDAB6" stroke-width="1.2" stroke-dasharray="3 3"/>` : ''}
        ${showHundreds ? `<text x="${colH}" y="${yHead}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#BE123C">百位</text>` : ''}
        <text x="${colT}" y="${yHead}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#B45309">十位</text>
        <text x="${colO}" y="${yHead}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0284C7">個位</text>
      `;

      // 被加/減數與加/減數
      const numFont = 'font-size="22" font-weight="900" font-family="ui-monospace, Menlo, monospace"';
      if (showHundreds && aH > 0) marks += `<text x="${colH}" y="${yA}" text-anchor="middle" ${numFont} fill="#3E2009">${aH}</text>`;
      if (a >= 10) marks += `<text x="${colT}" y="${yA}" text-anchor="middle" ${numFont} fill="#3E2009">${aT}</text>`;
      marks += `<text x="${colO}" y="${yA}" text-anchor="middle" ${numFont} fill="#3E2009">${aO}</text>`;

      marks += `<text x="${opX}" y="${yB}" text-anchor="middle" font-size="20" font-weight="900" fill="#78350F">${op === '+' ? '＋' : '−'}</text>`;
      if (showHundreds && bH > 0) marks += `<text x="${colH}" y="${yB}" text-anchor="middle" ${numFont} fill="#3E2009">${bH}</text>`;
      if (b >= 10) marks += `<text x="${colT}" y="${yB}" text-anchor="middle" ${numFont} fill="#3E2009">${bT}</text>`;
      marks += `<text x="${colO}" y="${yB}" text-anchor="middle" ${numFont} fill="#3E2009">${bO}</text>`;
      marks += `<line x1="${opX - 10}" y1="${yLine}" x2="${colO + 16}" y2="${yLine}" stroke="#78350F" stroke-width="2.4"/>`;

      // 台灣國小課綱進位 / 借位標示
      if (step >= 1) {
        if (op === '+') {
          if (carryOnes) {
            marks += `<circle cx="${colT}" cy="${yTopMark - 4}" r="8.5" fill="#FEE2E2" stroke="#EF4444" stroke-width="1.3"/>`;
            marks += `<text x="${colT}" y="${yTopMark}" text-anchor="middle" font-size="12" font-weight="900" fill="#DC2626">1</text>`;
          }
          if (carryTens && showHundreds) {
            marks += `<circle cx="${colH}" cy="${yTopMark - 4}" r="8.5" fill="#FEE2E2" stroke="#EF4444" stroke-width="1.3"/>`;
            marks += `<text x="${colH}" y="${yTopMark}" text-anchor="middle" font-size="12" font-weight="900" fill="#DC2626">1</text>`;
          }
        } else {
          // 減法借位（被借位劃斜線＋上方寫退1後數字＋低位上方寫10）
          if (chainBorrow) {
            // 步驟 1：百位 1 劃掉變 0，十位上方寫 10
            marks += `<line x1="${colH - 8}" y1="${yA - 16}" x2="${colH + 8}" y2="${yA + 2}" stroke="#EF4444" stroke-width="2.2" stroke-linecap="round"/>`;
            marks += `<text x="${colH}" y="${yTopMark + 2}" text-anchor="middle" font-size="13" font-weight="900" fill="#DC2626">${aH - 1}</text>`;
            if (step === 1) {
              marks += `<text x="${colT}" y="${yTopMark + 2}" text-anchor="middle" font-size="13" font-weight="900" fill="#DC2626">10</text>`;
            } else {
              // 步驟 2 以上：十位 10 再劃掉變 9，個位上方寫 10
              marks += `<text x="${colT}" y="${yTopMark + 4}" text-anchor="middle" font-size="12" font-weight="900" fill="#94A3B8">10</text>`;
              marks += `<line x1="${colT - 9}" y1="${yTopMark - 6}" x2="${colT + 9}" y2="${yTopMark + 5}" stroke="#EF4444" stroke-width="2" stroke-linecap="round"/>`;
              marks += `<text x="${colT}" y="${yTopMark2 + 1}" text-anchor="middle" font-size="12.5" font-weight="900" fill="#DC2626">9</text>`;
              marks += `<text x="${colO}" y="${yTopMark + 2}" text-anchor="middle" font-size="13" font-weight="900" fill="#DC2626">10</text>`;
            }
          } else if (borrowFromTens) {
            marks += `<line x1="${colT - 8}" y1="${yA - 16}" x2="${colT + 8}" y2="${yA + 2}" stroke="#EF4444" stroke-width="2.2" stroke-linecap="round"/>`;
            marks += `<text x="${colT}" y="${yTopMark + 2}" text-anchor="middle" font-size="13" font-weight="900" fill="#DC2626">${aT - 1}</text>`;
            marks += `<text x="${colO}" y="${yTopMark + 2}" text-anchor="middle" font-size="13" font-weight="900" fill="#DC2626">10</text>`;
          } else if (borrowFromHundreds && showHundreds) {
            marks += `<line x1="${colH - 8}" y1="${yA - 16}" x2="${colH + 8}" y2="${yA + 2}" stroke="#EF4444" stroke-width="2.2" stroke-linecap="round"/>`;
            marks += `<text x="${colH}" y="${yTopMark + 2}" text-anchor="middle" font-size="13" font-weight="900" fill="#DC2626">${aH - 1}</text>`;
            marks += `<text x="${colT}" y="${yTopMark + 2}" text-anchor="middle" font-size="13" font-weight="900" fill="#DC2626">10</text>`;
          }
        }
      }

      // 答案列（pure_vert 隱藏答案讓學生自己填；coin_vert 在最後一步顯示答案？不，留問號或僅顯示提示避免直接爆雷！
      // 只有當 cfg.revealFinal 為 true 才顯示答案，預設最後一步顯示「？」引導學生算出答案！）
      if (mode === 'coin_vert' && step === maxStep && cfg.revealFinal) {
        if (showHundreds && rH > 0) marks += `<text x="${colH}" y="${yAns}" text-anchor="middle" ${numFont} fill="#047857">${rH}</text>`;
        if (ans >= 10) marks += `<text x="${colT}" y="${yAns}" text-anchor="middle" ${numFont} fill="#047857">${rT}</text>`;
        marks += `<text x="${colO}" y="${yAns}" text-anchor="middle" ${numFont} fill="#047857">${rO}</text>`;
      } else {
        marks += `<text x="${(colT + colO) / 2}" y="${yAns - 2}" text-anchor="middle" font-size="16" font-weight="900" fill="#94A3B8">？</text>`;
      }

      return `<svg viewBox="0 0 ${w} ${h}" class="w-full max-w-[170px] mx-auto block select-none bg-[#FFFDF7] rounded-2xl border-2 border-[#EEDAB6]">${marks}</svg>`;
    }

    /* ---- 模式 3：拿掉硬幣後的純直式對齊練習 (pure_vert) ---- */
    if (mode === 'pure_vert') {
      const showGuide = !!vState.vaShowGuide;
      const tipText = !showGuide
        ? '個位對齊個位、十位對齊十位，直接用紙筆或心算算算看！'
        : (op === '+'
            ? (carryOnes || carryTens ? '紅圈「1」代表滿 10 進位到前一位！' : '每位對齊直接相加就可以了！')
            : (chainBorrow ? '十位是 0 不夠借：先向百位借 1 變 10，再退 1 剩 9 借給個位 10！'
              : borrowFromTens ? '個位不夠減：十位劃掉退 1，個位上方寫 10 再減！'
              : '十位不夠減：百位劃掉退 1，十位上方寫 10 再減！'));

      container.innerHTML = `
        <div class="space-y-2 text-center">
          <button type="button" id="va-guide-btn" class="${showGuide ? 'btn-amber-3d' : 'btn-cream'} px-4 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            ${showGuide ? '🙈 隱藏進退位記號' : '💡 看進退位標示'}
          </button>
          ${buildVerticalSvg(160, 146)}
          <div class="text-xs sm:text-sm font-extrabold text-[#6B3A18] px-2">${tipText}</div>
        </div>
      `;
      container.querySelector('#va-guide-btn').addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.vaShowGuide = !vState.vaShowGuide;
        renderVerticalArith(container, cfg, vState);
      });
      return;
    }

    /* ---- 模式 2：左側直式 ＋ 右側互動錢幣換錢動畫 (coin_vert) ---- */
    // 計算右側要顯示的 100 / 10 / 1 錢幣狀態
    let c100 = aH, c10 = aT, c1 = aO;
    let coinNote = '';
    if (op === '+') {
      if (step === 0) {
        c100 = aH + bH; c10 = aT + bT; c1 = aO + bO;
        coinNote = carryOnes
          ? `個位共有 ${aO}＋${bO}＝${c1} 個 1 元（滿 10 個了！點「① 換錢進位」）`
          : (carryTens ? `十位共有 ${aT}＋${bT}＝${c10} 個 10 元（滿 10 個了！點「① 換 100 元」）`
            : `把兩邊的錢幣合在一起數一數！`);
      } else {
        c100 = rH; c10 = rT; c1 = rO;
        coinNote = carryOnes && carryTens
          ? `✨ 10 個 1 元換 1 個 10 元、10 個 10 元換 1 張 100 元！`
          : carryOnes
            ? `✨ 10 個 1 元換成 1 個 10 元（直式十位上方記「1」），剩 ${rO} 個 1 元！`
            : `✨ 10 個 10 元換成 1 張 100 元（直式百位上方記「1」），剩 ${rT} 個 10 元！`;
      }
    } else {
      // 減法借位 / 連續借位
      if (chainBorrow) {
        if (step === 0) {
          c100 = aH; c10 = aT; c1 = aO;
          coinNote = `個位 ${aO} 不夠減 ${bO}，十位卻是 0！點「① 100 換 10 個十」`;
        } else if (step === 1) {
          c100 = aH - 1; c10 = 10; c1 = aO;
          coinNote = `💵 1 張 100 元換成 10 個 10 元！再點「② 10 換 10 個一」`;
        } else if (step === 2) {
          c100 = aH - 1; c10 = 9; c1 = 10 + aO;
          coinNote = `🪙 拿 1 個 10 元換成 10 個 1 元！現在有 9 個十、${10 + aO} 個一，夠減了！`;
        } else {
          c100 = rH; c10 = rT; c1 = rO;
          coinNote = `✨ 個位 ${10 + aO}−${bO}＝${rO}、十位 9−${bT}＝${rT}，數數看剩多少元！`;
        }
      } else if (borrowFromTens) {
        if (step === 0) {
          c100 = aH; c10 = aT; c1 = aO;
          coinNote = `個位 ${aO} 個 1 元不夠減 ${bO}！點「① 拿 10 元換 10 個 1 元」`;
        } else if (step === 1) {
          c100 = aH; c10 = aT - 1; c1 = 10 + aO;
          coinNote = `🪙 1 個 10 元換成 10 個 1 元（十位剩 ${aT - 1}，個位變 10＋${aO}），夠減了！`;
        } else {
          c100 = rH; c10 = rT; c1 = rO;
          coinNote = `✨ 扣掉 ${b} 元後：個位 10−${bO}＋${aO}＝${rO}，十位 ${aT - 1}−${bT}＝${rT}！`;
        }
      } else {
        // 百位借十位（如 125 - 62）
        if (step === 0) {
          c100 = aH; c10 = aT; c1 = aO;
          coinNote = `十位 ${aT} 個 10 元不夠減 ${bT}！點「① 拿 100 元換 10 個 10 元」`;
        } else if (step === 1) {
          c100 = aH - 1; c10 = 10 + aT; c1 = aO;
          coinNote = `💵 1 張 100 元換成 10 個 10 元（十位變 ${10 + aT} 個十），夠減了！`;
        } else {
          c100 = rH; c10 = rT; c1 = rO;
          coinNote = `✨ 扣掉 ${b} 元後，數數看還剩多少元！`;
        }
      }
    }

    const renderMoneyGroup = (label, hundreds, tens, ones) => {
      const b100 = Array.from({ length: hundreds }, () =>
        `<span class="inline-flex items-center px-1.5 py-0.5 rounded bg-rose-100 border border-rose-400 text-rose-800 text-[10px] font-black">100</span>`
      ).join('');
      const b10 = Array.from({ length: tens }, (_, idx) =>
        `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full ${step >= 1 && idx >= aT ? 'bg-amber-400 ring-2 ring-rose-400' : 'bg-amber-200'} border border-amber-600 text-amber-950 text-[10px] font-black">10</span>`
      ).join('');
      const b1 = Array.from({ length: ones }, (_, idx) =>
        `<span class="inline-flex items-center justify-center w-5 h-5 rounded-full ${step >= 1 && idx >= aO ? 'bg-sky-200 ring-2 ring-rose-400' : 'bg-orange-200'} border border-orange-500 text-orange-950 text-[10px] font-black">1</span>`
      ).join('');
      return `
        <div class="bg-[#FFFDF7] rounded-2xl border-2 border-[#EEDAB6] p-2.5 text-left space-y-1.5 flex-1">
          <div class="text-[11px] font-black text-[#7A3B08]">${label}</div>
          ${showHundreds ? `<div class="flex flex-wrap items-center gap-1"><span class="text-[10px] font-black text-rose-700 w-7 shrink-0">百元</span>${b100 || '<span class="text-[10px] text-slate-400 font-bold">0</span>'}</div>` : ''}
          <div class="flex flex-wrap items-center gap-1"><span class="text-[10px] font-black text-amber-800 w-7 shrink-0">十元</span>${b10 || '<span class="text-[10px] text-slate-400 font-bold">0</span>'}</div>
          <div class="flex flex-wrap items-center gap-1"><span class="text-[10px] font-black text-orange-700 w-7 shrink-0">一元</span>${b1 || '<span class="text-[10px] text-slate-400 font-bold">0</span>'}</div>
        </div>
      `;
    };

    const stepLabels = chainBorrow
      ? ['原題', '① 百換十', '② 十換一', '③ 減減看']
      : (op === '+'
          ? ['原題', '① 滿十進位', '② 算算看']
          : ['原題', '① 換錢借位', '② 減減看']);

    container.innerHTML = `
      <div class="space-y-2 text-center max-w-[480px] mx-auto">
        <div class="flex flex-wrap justify-center gap-1.5">
          ${stepLabels.map((lbl, idx) => `
            <button type="button" data-vastep="${idx}" class="${step === idx ? 'btn-amber-3d' : 'btn-cream'} px-2.5 py-1 rounded-full text-xs font-black cursor-pointer">
              ${lbl}
            </button>
          `).join('')}
          <button type="button" id="va-play-btn" class="btn-cream px-2.5 py-1 rounded-full text-xs font-black cursor-pointer">
            ▶ 慢速播放
          </button>
        </div>
        <div class="flex flex-col sm:flex-row items-stretch gap-2">
          <div class="shrink-0">${buildVerticalSvg(160, 146)}</div>
          <div class="flex-1 min-w-0 space-y-1.5 text-left">
            <div class="text-xs font-black text-[#7A3B08]">💰 錢幣換錢台</div>
            ${op === '+' && step === 0
              ? renderMoneyGroup(`被加數　${a} 元`, aH, aT, aO) + renderMoneyGroup(`加數　${b} 元`, bH, bT, bO)
              : renderMoneyGroup(op === '+' ? '合起來' : '目前的錢幣', c100, c10, c1)}
          </div>
        </div>
        <div class="text-xs sm:text-sm font-extrabold ${step === maxStep ? 'text-emerald-700' : 'text-[#6B3A18]'} px-1">
          ${coinNote}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-vastep]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.vaStep = Number(btn.dataset.vastep);
        renderVerticalArith(container, cfg, vState);
      });
    });
    const playBtn = container.querySelector('#va-play-btn');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.vaStep = 0;
        renderVerticalArith(container, cfg, vState);
        vState.vaTimer = setInterval(() => {
          if (vState.vaStep < maxStep) {
            vState.vaStep += 1;
            renderVerticalArith(container, cfg, vState);
          } else {
            clearInterval(vState.vaTimer);
            vState.vaTimer = null;
          }
        }, 1500);
      });
    }
  }

  /* =====================================================================
     22. 低年級九九乘法圖像連加、倍數差與位置名稱教具 (mul_concept)
         支援 3 種模式：
         - group_add: 可愛生活圖片分組（點「➕ 再加 1 組」從連加推導出 被乘數 × 乘數）
         - mul_diff:  倍數差比較（例如 5×6 比 5×2 多出 4 個 5）
         - term_intro: 認識「被乘數 × 乘數 ＝ 積」位置名稱
     ===================================================================== */
  function renderMulConcept(container, cfg, vState) {
    const mode = cfg.mode || 'group_add';
    const per = typeof cfg.per === 'number' ? cfg.per : 5; // 被乘數（每組有幾個，誰在相加）
    const groups = typeof cfg.groups === 'number' ? cfg.groups : 3; // 乘數（有幾組、幾倍）
    const iconType = cfg.iconType || 'fingers';

    // 各生活物件卡片圖示（呈現清楚的「每組數量」）
    const ICON_META = {
      chopsticks: { emoji: '🥢', unit: '根筷子', groupName: '雙' },
      oranges:    { emoji: '🍊', unit: '顆橘子', groupName: '籃' },
      wheels:     { emoji: '🚗', unit: '個輪子', groupName: '輛' },
      fingers:    { emoji: '🖐️', unit: '根手指', groupName: '隻手' },
      eggs:       { emoji: '🥚', unit: '顆雞蛋', groupName: '盒' },
      days:       { emoji: '📅', unit: '天',     groupName: '星期' },
      octopus:    { emoji: '🐙', unit: '隻腳',   groupName: '隻章魚' },
      donuts:     { emoji: '🍩', unit: '個甜甜圈', groupName: '盒' },
      empty_plate:{ emoji: '🍽️', unit: '顆餅乾', groupName: '盤' },
      strawberry: { emoji: '🍓', unit: '顆草莓', groupName: '盤' },
      candy_bag:  { emoji: '🍬', unit: '顆糖果', groupName: '袋' }
    };
    const meta = ICON_META[iconType] || ICON_META.fingers;

    function renderGroupBadge(idx, highlight) {
      return `
        <div class="inline-flex flex-col items-center justify-center rounded-xl border-2 px-2 py-1.5 min-w-[54px] ${highlight ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-200' : 'bg-[#FFFDF7] border-[#EEDAB6]'}">
          <div class="text-xl leading-none">${meta.emoji}</div>
          <div class="text-[11px] font-black ${highlight ? 'text-emerald-800' : 'text-[#7A3B08]'} mt-0.5">${per} ${per === 0 ? '顆' : ''}</div>
          <div class="text-[9px] font-bold text-[#9A6B42]">第 ${idx + 1} ${meta.groupName}</div>
        </div>
      `;
    }

    /* ---- 模式 1：分組連加 → 乘法（誰在相加放被乘數！） ---- */
    if (mode === 'group_add') {
      if (typeof vState.mcShown !== 'number') {
        vState.mcShown = groups === 0 ? 0 : (cfg.startShown || 1);
      }
      const shown = vState.mcShown;
      const addStr = shown === 0
        ? '0 組（沒有拿任何一組）'
        : Array.from({ length: shown }, () => per).join(' ＋ ');

      container.innerHTML = `
        <div class="space-y-2 text-center max-w-[480px] mx-auto">
          ${groups > 0 ? `
            <div class="flex flex-wrap justify-center gap-1.5">
              <button type="button" id="mc-add" class="${shown < groups ? 'btn-amber-3d' : 'btn-cream'} px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer" ${shown >= groups ? 'disabled' : ''}>
                ${shown < groups ? `➕ 再數 1 ${meta.groupName}（${shown + 1}/${groups}）` : `✅ 共數完 ${groups} ${meta.groupName}！`}
              </button>
              <button type="button" id="mc-all" class="btn-cream px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
                👀 全部展開
              </button>
              <button type="button" id="mc-reset" class="btn-cream px-3 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
                ↩️ 重數
              </button>
            </div>
          ` : ''}

          <div class="flex flex-wrap justify-center gap-1.5 py-1">
            ${shown === 0
              ? `<div class="rounded-xl bg-slate-50 border-2 border-dashed border-slate-300 px-4 py-3 text-xs font-black text-slate-500">0 ${meta.groupName}（一組也沒有！）</div>`
              : Array.from({ length: shown }, (_, i) => renderGroupBadge(i, i === shown - 1 && shown > 1)).join('')}
          </div>

          <div class="rounded-2xl bg-[#FFF8E6] border-2 border-[#EEDAB6] px-3 py-2 space-y-1">
            <div class="text-xs sm:text-sm font-black text-[#7A3B08]">
              連加：${addStr}
            </div>
            <div class="text-xs sm:text-sm font-black text-emerald-700">
              ${per} 有 ${shown} 個（${per} 的 ${shown} 倍）→ 記作 <span class="px-1.5 py-0.5 rounded bg-emerald-100">${per} × ${shown}</span>
            </div>
            <div class="text-[11px] font-bold text-[#8A5A32]">
              📌 <span class="text-amber-800 font-black">${per}（被乘數：誰在加）</span> × <span class="text-sky-700 font-black">${shown}（乘數：有幾個）</span> ＝ 積
            </div>
          </div>
        </div>
      `;
      const addBtn = container.querySelector('#mc-add');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          if (vState.mcShown < groups) {
            MathKit.SoundFX.click();
            vState.mcShown += 1;
            renderMulConcept(container, cfg, vState);
          }
        });
      }
      const allBtn = container.querySelector('#mc-all');
      if (allBtn) {
        allBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.mcShown = groups;
          renderMulConcept(container, cfg, vState);
        });
      }
      const resetBtn = container.querySelector('#mc-reset');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          MathKit.SoundFX.click();
          vState.mcShown = 1;
          renderMulConcept(container, cfg, vState);
        });
      }
      return;
    }

    /* ---- 模式 2：倍數差比較（例如 5×6 比 5×2 多出幾個 5） ---- */
    if (mode === 'mul_diff') {
      const big = cfg.big || 6;
      const small = cfg.small || 2;
      const showDiff = !!vState.mcDiff;
      container.innerHTML = `
        <div class="space-y-2 text-center max-w-[480px] mx-auto">
          <button type="button" id="mc-diff-btn" class="${showDiff ? 'btn-cream' : 'btn-amber-3d'} px-4 py-1.5 rounded-full text-xs sm:text-sm font-black cursor-pointer">
            ${showDiff ? '↩️ 恢復原本顏色' : `🔍 圈出「${per}×${big}」比「${per}×${small}」多出來的部分！`}
          </button>
          <div class="rounded-2xl bg-[#FFFDF7] border-2 border-[#EEDAB6] p-2.5 space-y-2 text-left">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-xs font-black text-amber-800 w-12 shrink-0">${per} × ${small}：</span>
              ${Array.from({ length: small }, () => `<span class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg bg-amber-100 border border-amber-300 text-xs font-black">${meta.emoji}${per}</span>`).join('')}
            </div>
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-xs font-black text-emerald-800 w-12 shrink-0">${per} × ${big}：</span>
              ${Array.from({ length: big }, (_, i) => {
                const isExtra = i >= small;
                return `<span class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg text-xs font-black ${showDiff && isExtra ? 'bg-emerald-200 border-2 border-emerald-500 text-emerald-900' : 'bg-amber-100 border border-amber-300'}">${meta.emoji}${per}</span>`;
              }).join('')}
            </div>
          </div>
          <div class="text-xs sm:text-sm font-extrabold ${showDiff ? 'text-emerald-700' : 'text-[#6B3A18]'}">
            ${showDiff
              ? `✨ 綠色框起來的地方，就是多出來的 ${big}−${small} ＝ ${big - small} 個 ${per}！`
              : `比比看上下兩排，${per}×${big} 比 ${per}×${small} 多了幾個 ${per}？`}
          </div>
        </div>
      `;
      container.querySelector('#mc-diff-btn').addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.mcDiff = !vState.mcDiff;
        renderMulConcept(container, cfg, vState);
      });
      return;
    }

    /* ---- 模式 3：認識「被乘數 × 乘數 ＝ 積」位置名稱 (term_intro) ---- */
    const focus = vState.mcTerm || 0;
    const prod = per * groups;
    container.innerHTML = `
      <div class="space-y-2 text-center max-w-[460px] mx-auto">
        <div class="flex flex-wrap justify-center gap-1.5">
          ${Array.from({ length: groups }, (_, i) => renderGroupBadge(i, false)).join('')}
        </div>
        <div class="rounded-2xl bg-[#FFFDF7] border-2 border-[#EEDAB6] p-2.5 space-y-1.5">
          <div class="text-xs font-black text-[#7A3B08]">📌 點數字認識乘法位置名稱：</div>
          <div class="flex items-center justify-center gap-2 flex-wrap">
            <button type="button" data-mt="1" class="px-3 py-1 rounded-xl border-2 cursor-pointer ${focus === 1 ? 'bg-amber-200 border-amber-600' : 'bg-amber-50 border-amber-200'}">
              <div class="text-lg font-black text-[#4A2002]">${per}</div>
              <div class="text-[11px] font-black text-amber-800">被乘數</div>
            </button>
            <span class="text-lg font-black text-[#7A3B08]">×</span>
            <button type="button" data-mt="2" class="px-3 py-1 rounded-xl border-2 cursor-pointer ${focus === 2 ? 'bg-sky-200 border-sky-600' : 'bg-sky-50 border-sky-200'}">
              <div class="text-lg font-black text-[#0C4A6E]">${groups}</div>
              <div class="text-[11px] font-black text-sky-700">乘數</div>
            </button>
            <span class="text-lg font-black text-[#7A3B08]">＝</span>
            <button type="button" data-mt="3" class="px-3 py-1 rounded-xl border-2 cursor-pointer ${focus === 3 ? 'bg-emerald-200 border-emerald-600' : 'bg-emerald-50 border-emerald-200'}">
              <div class="text-lg font-black text-emerald-900">${cfg.hideProd ? '？' : prod}</div>
              <div class="text-[11px] font-black text-emerald-700">積</div>
            </button>
          </div>
          <div class="text-xs font-bold text-[#6B3A18]">
            ${focus === 1 ? `「被乘數」＝ 誰在重複相加（每 ${meta.groupName} 有 ${per} 個）` :
              focus === 2 ? `「乘數」＝ 有幾個、幾倍（總共有 ${groups} ${meta.groupName}）` :
              focus === 3 ? `「積」＝ 乘出來的總結果！` :
              `口訣：被乘數（誰在加）× 乘數（有幾個）＝ 積！`}
          </div>
        </div>
      </div>
    `;
    container.querySelectorAll('[data-mt]').forEach(btn => {
      btn.addEventListener('click', () => {
        MathKit.SoundFX.click();
        vState.mcTerm = Number(btn.dataset.mt);
        renderMulConcept(container, cfg, vState);
      });
    });
  }

  /* 分派入口 */
  function renderVisual(container, visualCfg, vState, onChange) {
    if (!visualCfg) { container.innerHTML = ''; return; }
    switch (visualCfg.kind) {
      case 'pie': return renderPie(container, visualCfg, vState, onChange);
      case 'eggbox': return renderEggbox(container, visualCfg, vState, onChange);
      case 'bar_compare': return renderBarCompare(container, visualCfg, vState);
      case 'mixed_pie': return renderMixedPie(container, visualCfg, vState);
      case 'mixed_pie_compare': return renderMixedPieCompare(container, visualCfg, vState, onChange);
      case 'decimal_grid': return renderDecimalGrid(container, visualCfg, vState, onChange);
      case 'decimal_compare': return renderDecimalCompare(container, visualCfg, vState, onChange);
      case 'place_value': return renderPlaceValue(container, visualCfg, vState);
      case 'grid_geo': return renderGridGeo(container, visualCfg, vState);
      case 'shape_area': return renderShapeArea(container, visualCfg, vState);
      case 'count_scene': return renderCountScene(container, visualCfg, vState);
      case 'order_line': return renderOrderLine(container, visualCfg, vState);
      case 'compare_count': return renderCompareCount(container, visualCfg, vState);
      case 'order_sort': return renderOrderSort(container, visualCfg, vState);
      case 'length_compare': return renderLengthCompare(container, visualCfg, vState);
      case 'number_bond': return renderNumberBond(container, visualCfg, vState);
      case 'ten_frame_op': return renderTenFrameOp(container, visualCfg, vState);
      case 'coin_calc': return renderCoinCalc(container, visualCfg, vState);
      case 'order_ops': return renderOrderOps(container, visualCfg, vState);
      case 'time_day_cycle': return renderTimeDayCycle(container, visualCfg, vState);
      case 'time_duration_order': return renderTimeDurationOrder(container, visualCfg, vState);
      case 'clock_hands_place': return renderClockHandsPlace(container, visualCfg, vState);
      case 'shape_explore': return renderShapeExplore(container, visualCfg, vState);
      case 'shape_sort': return renderShapeSort(container, visualCfg, vState);
      case 'shape_craft': return renderShapeCraft(container, visualCfg, vState);
      case 'geo_mid_lab': return renderGeoMidLab(container, visualCfg, vState);
      case 'solid_lab': return renderSolidLab(container, visualCfg, vState);
      case 'solid_sort': return renderSolidSort(container, visualCfg, vState);
      case 'cube_lab': return renderCubeLab(container, visualCfg, vState);
      case 'block_count': return renderBlockCountLab(container, visualCfg, vState);
      case 'prism_pyramid_lab': return renderPrismPyramidLab(container, visualCfg, vState);
      case 'speed_lab': return renderSpeedLab(container, visualCfg, vState);
      case 'queue_explain': return renderQueueExplain(container, visualCfg, vState);
      case 'expr_builder': return renderExprBuilder(container, visualCfg, vState);
      case 'circle_lab': return renderCircleLab(container, visualCfg, vState);
      case 'decimal_div_lab': return renderDecimalDivLab(container, visualCfg, vState);
      case 'story_scene': return renderCircleScene(container, visualCfg.scene, vState);
      case 'frac_div_lab': return renderFracDivLab(container, visualCfg, vState);
      case 'frac_mul_grid': return renderFracMulGrid(container, visualCfg, vState);
      case 'decimal_mul_lab': return renderDecimalMulLab(container, visualCfg, vState);
      case 'vertical_arith': return renderVerticalArith(container, visualCfg, vState);
      case 'mul_concept': return renderMulConcept(container, visualCfg, vState);
      default: container.innerHTML = '';
    }
  }

  global.MathVisuals = { renderVisual };
})(window);
