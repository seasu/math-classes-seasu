(() => {
  const params = new URLSearchParams(location.search);
  const wildId = params.get('wild') || '';
  const wildMode = params.get('mode') || '';
  if (params.get('embed') === '1') {
    document.documentElement.classList.add('is-embed');
  }

  const width = 8;
  // 依模式分級：有限步數＋冰封障礙格＋更多貓咪種類，須善用四連消／連鎖／破冰才能達標
  const cfg = wildId
    ? (wildMode === 'hard'
        ? { targetScore: 720, maxMoves: 18, kindCount: 7, iceCount: 6, allIceBonus: 80 }
        : { targetScore: 420, maxMoves: 14, kindCount: 6, iceCount: 3, allIceBonus: 40 })
    : { targetScore: 600, maxMoves: 18, kindCount: 6, iceCount: 4, allIceBonus: 60 };

  const targetScore = cfg.targetScore;
  const maxMoves = cfg.maxMoves;
  const kindCount = Math.min(cfg.kindCount, gameKittens.length);

  const reward = document.querySelector('#reward');
  const restart = document.querySelector('#restart');
  const scoreEl = document.querySelector('#score');
  const movesEl = document.querySelector('#moves');
  const iceEl = document.querySelector('#ice-count');
  document.querySelector('#koko').innerHTML = MathKit.bearSVG('cheer', 110);

  const colors = ['#ffdfaa', '#ffc6cc', '#d0eac0', '#c5e4fa', '#e2d1f0', '#fff0af', '#ffd6b0', '#cceee6', '#f7d6e6'];
  const board = document.querySelector('#cats');
  const status = document.querySelector('#message');

  let tiles = [];
  let frozen = new Set();
  let hadIce = false;
  let allIceRewarded = false;
  let selected = -1;
  let score = 0;
  let movesLeft = maxMoves;
  let busy = false;
  let finished = false;
  let drag = null;

  const randomCat = () => Math.floor(Math.random() * kindCount);
  const cells = Array.from({ length: 64 }, (_, i) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.dataset.idx = String(i);
    // 支援鍵盤無障礙與點擊備援
    cell.addEventListener('click', (e) => {
      if (e.detail === 0) choose(i);
    });
    board.append(cell);
    return cell;
  });

  function matches() {
    const found = new Set();
    for (let i = 0; i < 64; i++) {
      for (const step of [1, width]) {
        if (step === 1 && i % width > 5) continue;
        if (tiles[i] === tiles[i + step] && tiles[i] === tiles[i + 2 * step]) {
          [i, i + step, i + 2 * step].forEach(index => found.add(index));
        }
      }
    }
    return found;
  }

  function swap(a, b) {
    [tiles[a], tiles[b]] = [tiles[b], tiles[a]];
  }

  function playable() {
    for (let i = 0; i < 64; i++) {
      if (frozen.has(i)) continue;
      for (const j of [i % width < 7 ? i + 1 : 64, i + width]) {
        if (j >= 64 || frozen.has(j)) continue;
        swap(i, j);
        const ok = matches().size > 0;
        swap(i, j);
        if (ok) return true;
      }
    }
    return false;
  }

  function placeIceTiles() {
    frozen = new Set();
    hadIce = cfg.iceCount > 0;
    allIceRewarded = false;
    if (cfg.iceCount <= 0) return;
    // 將冰封格分散在中央 6×6 區塊，避免緊貼邊角造成死局
    const candidates = [];
    for (let r = 1; r <= 6; r++) {
      for (let c = 1; c <= 6; c++) candidates.push(r * width + c);
    }
    for (let i = candidates.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
    }
    for (const idx of candidates) {
      if (frozen.size >= cfg.iceCount) break;
      const r = Math.floor(idx / width), c = idx % width;
      const tooClose = [...frozen].some(f => {
        const fr = Math.floor(f / width), fc = f % width;
        return Math.abs(fr - r) + Math.abs(fc - c) <= 1;
      });
      if (!tooClose) frozen.add(idx);
    }
  }

  function deal(keepIce = false) {
    if (!keepIce) placeIceTiles();
    let tries = 0;
    do {
      tries++;
      tiles = [];
      for (let i = 0; i < 64; i++) {
        let cat;
        do { cat = randomCat(); } while (
          (i % width >= 2 && tiles[i - 1] === cat && tiles[i - 2] === cat) ||
          (i >= 16 && tiles[i - width] === cat && tiles[i - 16] === cat)
        );
        tiles.push(cat);
      }
    } while (!playable() && tries < 40);
  }

  function render(removed = new Set()) {
    cells.forEach((cell, i) => {
      const kind = tiles[i];
      const isIce = frozen.has(i);
      cell.innerHTML = `<img src="${gameKittens[kind].src}" alt="" draggable="false">`;
      cell.style.backgroundColor = colors[kind % colors.length];
      cell.style.transform = '';
      cell.classList.remove('dragging');
      cell.classList.toggle('frozen', isIce);
      cell.setAttribute(
        'aria-label',
        `第 ${Math.floor(i / width) + 1} 列第 ${i % width + 1} 格，${gameKittens[kind].name}${isIce ? '（冰封中）' : ''}`
      );
      cell.setAttribute('aria-pressed', selected === i);
      cell.classList.toggle('matched', removed.has(i));
    });
    scoreEl.textContent = `得分 ${score}／${targetScore}`;
    if (movesEl) {
      movesEl.textContent = `剩 ${movesLeft} 步`;
      movesEl.classList.toggle('is-warn', movesLeft <= 5 && movesLeft > 3);
      movesEl.classList.toggle('is-danger', movesLeft <= 3);
    }
    if (iceEl) {
      if (hadIce) {
        iceEl.hidden = false;
        iceEl.textContent = frozen.size > 0 ? `🧊 ${frozen.size}` : '✨ 冰塊全破';
      } else {
        iceEl.hidden = true;
      }
    }
  }

  function clearDragVisual() {
    if (!drag) return;
    const cell = cells[drag.index];
    if (cell) {
      cell.style.transform = '';
      cell.classList.remove('dragging');
    }
    drag = null;
  }

  function shakeCells(indices) {
    for (const idx of indices) {
      const c = cells[idx];
      if (!c) continue;
      c.classList.remove('swap-invalid');
      void c.offsetWidth;
      c.classList.add('swap-invalid');
    }
  }

  async function trySwap(a, b) {
    if (busy || finished) return;
    if (a < 0 || b < 0 || a >= 64 || b >= 64) return;
    if (Math.abs((a % width) - (b % width)) + Math.abs(Math.floor(a / width) - Math.floor(b / width)) !== 1) return;

    selected = -1;
    if (frozen.has(a) || frozen.has(b)) {
      if (window.MathKit && MathKit.SoundFX) MathKit.SoundFX.wrong();
      status.textContent = '🧊 冰封格不能直接拖動！用旁邊同款貓咪連成三消就能敲破它！';
      render();
      shakeCells([a, b]);
      return;
    }

    swap(a, b);
    let removed = matches();
    if (!removed.size) {
      swap(a, b);
      if (window.MathKit && MathKit.SoundFX) MathKit.SoundFX.wrong();
      status.textContent = '沒有連成三隻，往別的方向拖拖看！';
      render();
      shakeCells([a, b]);
      return;
    }

    busy = true;
    restart.disabled = true;
    movesLeft = Math.max(0, movesLeft - 1);

    let chain = 0;
    while (removed.size) {
      chain++;
      // 基礎 10 分/隻 ＋ 四消以上額外加分 ＋ 連鎖加乘 ＋ 破冰加分
      const basePts = removed.size * 10;
      const multiBonus = removed.size > 3 ? (removed.size - 3) * 15 : 0;
      const chainMult = 1 + (chain - 1) * 0.5;
      let brokenIce = 0;
      for (const idx of removed) {
        if (frozen.has(idx)) {
          frozen.delete(idx);
          brokenIce++;
        }
      }
      const icePts = brokenIce * 25;
      let gained = Math.round((basePts + multiBonus) * chainMult) + icePts;
      let clearIceMsg = '';
      if (hadIce && !allIceRewarded && frozen.size === 0) {
        allIceRewarded = true;
        gained += cfg.allIceBonus;
        clearIceMsg = `・全破冰 +${cfg.allIceBonus}！`;
      }
      score += gained;

      if (window.MathKit && MathKit.SoundFX) MathKit.SoundFX.pop(Math.min(6, 2 + chain));
      render(removed);
      const extras = [];
      if (removed.size >= 4) extras.push(`${removed.size}連消！`);
      if (chain > 1) extras.push(`連鎖 ×${chain}`);
      if (brokenIce > 0) extras.push(`破冰 ×${brokenIce}`);
      status.textContent = `消除 ${removed.size} 隻貓咪 +${gained} 分${extras.length ? '（' + extras.join('・') + '）' : ''}${clearIceMsg}`;

      await new Promise(resolve => setTimeout(resolve, 240));
      for (let col = 0; col < width; col++) {
        let write = 56 + col;
        for (let read = write; read >= 0; read -= width) {
          if (!removed.has(read)) {
            tiles[write] = tiles[read];
            write -= width;
          }
        }
        for (; write >= 0; write -= width) tiles[write] = randomCat();
      }
      removed = matches();
    }

    if (score >= targetScore) {
      finished = true;
      reward.hidden = false;
      cells.forEach(cell => { cell.disabled = true; });
      restart.textContent = '再玩一局';
      status.textContent = `通關了！剩餘 ${movesLeft} 步拿到 ${score} 分，可可為你比讚！`;
      if (window.MathKit && MathKit.SoundFX) MathKit.SoundFX.victory();
      if (wildId && window.parent && window.parent !== window) {
        try { window.parent.postMessage({ type: 'yaomi-wild-win', animalId: wildId }, '*'); } catch (_) {}
      }
    } else if (movesLeft <= 0) {
      finished = true;
      cells.forEach(cell => { cell.disabled = true; });
      restart.textContent = '再試一次';
      const diff = targetScore - score;
      status.textContent = `步數用完了！拿到 ${score} 分，還差 ${diff} 分達標，多找四連消和破冰再挑戰一次！`;
      if (window.MathKit && MathKit.SoundFX) MathKit.SoundFX.wrong();
    } else if (!playable()) {
      deal(true);
      status.textContent = '沒有可交換的組合了，已為你重新排列棋盤！';
    }

    render();
    busy = false;
    restart.disabled = false;
  }

  async function choose(i) {
    if (busy || finished) return;
    if (frozen.has(i)) {
      if (window.MathKit && MathKit.SoundFX) MathKit.SoundFX.wrong();
      status.textContent = '🧊 這格被冰封住了！交換旁邊的貓咪來敲破冰塊吧！';
      shakeCells([i]);
      return;
    }
    if (selected === i) { selected = -1; render(); return; }
    if (selected < 0 || Math.abs(i % width - selected % width) + Math.abs(Math.floor(i / width) - Math.floor(selected / width)) !== 1) {
      selected = i;
      render();
      return;
    }
    await trySwap(selected, i);
  }

  // 直接拖動／滑動交換（手機、iPad 觸控與滑鼠皆順暢零捲動干擾）
  board.addEventListener('pointerdown', (e) => {
    if (busy || finished) return;
    if (e.button !== undefined && e.button !== 0) return;
    const btn = e.target.closest('button[data-idx]');
    if (!btn) return;
    e.preventDefault();
    const index = Number(btn.dataset.idx);
    if (frozen.has(index)) {
      if (window.MathKit && MathKit.SoundFX) MathKit.SoundFX.wrong();
      status.textContent = '🧊 冰封格不能直接拖動！用旁邊同款貓咪三消敲破它！';
      shakeCells([index]);
      return;
    }
    const rect = btn.getBoundingClientRect();
    drag = {
      index,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      cellSize: Math.max(28, rect.width),
      swapped: false
    };
    try { board.setPointerCapture(e.pointerId); } catch (_) {}
    btn.classList.add('dragging');
  });

  board.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pointerId || drag.swapped) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const absX = Math.abs(dx), absY = Math.abs(dy);
    const cell = cells[drag.index];
    const maxShift = drag.cellSize * 0.42;

    if (cell) {
      if (absX >= absY) {
        const tx = Math.max(-maxShift, Math.min(maxShift, dx));
        cell.style.transform = `translate(${tx}px, 0) scale(1.06)`;
      } else {
        const ty = Math.max(-maxShift, Math.min(maxShift, dy));
        cell.style.transform = `translate(0, ${ty}px) scale(1.06)`;
      }
    }

    const threshold = Math.max(16, Math.min(28, drag.cellSize * 0.34));
    if (Math.max(absX, absY) < threshold) return;

    const r = Math.floor(drag.index / width);
    const c = drag.index % width;
    let nr = r, nc = c;
    if (absX >= absY) nc += dx > 0 ? 1 : -1;
    else nr += dy > 0 ? 1 : -1;

    const fromIdx = drag.index;
    drag.swapped = true;
    try { board.releasePointerCapture(e.pointerId); } catch (_) {}
    clearDragVisual();

    if (nr >= 0 && nr < width && nc >= 0 && nc < width) {
      trySwap(fromIdx, nr * width + nc);
    }
  });

  function onPointerEnd(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    const d = drag;
    try { board.releasePointerCapture(e.pointerId); } catch (_) {}
    clearDragVisual();
    if (!d.swapped) {
      const moved = Math.hypot(e.clientX - d.startX, e.clientY - d.startY);
      if (moved < 12) choose(d.index);
    }
  }
  board.addEventListener('pointerup', onPointerEnd);
  board.addEventListener('pointercancel', () => clearDragVisual());

  function start() {
    clearDragVisual();
    reward.hidden = true;
    restart.textContent = '重新開始';
    cells.forEach(cell => { cell.disabled = false; });
    score = 0;
    movesLeft = maxMoves;
    selected = -1;
    busy = false;
    finished = false;
    deal(false);
    render();
    status.textContent = `限 ${maxMoves} 步拿到 ${targetScore} 分！四連消、連鎖與敲破 🧊 冰塊能大幅加分！`;
  }
  document.querySelector('#restart').onclick = start;
  start();

  // 供自動化驗證與除錯
  window.__CAT_MATCH_API__ = {
    cfg,
    getState: () => ({ score, targetScore, movesLeft, maxMoves, kindCount, iceLeft: frozen.size, finished }),
    findFirstMove: () => {
      for (let i = 0; i < 64; i++) {
        if (frozen.has(i)) continue;
        for (const j of [i % width < 7 ? i + 1 : 64, i + width]) {
          if (j >= 64 || frozen.has(j)) continue;
          swap(i, j);
          const ok = matches().size > 0;
          swap(i, j);
          if (ok) return [i, j];
        }
      }
      return null;
    },
    trySwap
  };
})();
