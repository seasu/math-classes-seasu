/* 可可數學探險學院｜城外大原野動物夥伴圖鑑、收服進度與跟隨隊伍系統 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'yaomi_wild_companions_v1';
  const PROGRESS_KEY = 'yaomi_math_classes_progress_v1';
  const CAMPUS_META_KEY = 'yaomi_campus_meta_v1';
  const MAX_FOLLOWING = 5;

  const WILD_ANIMALS = [
    // --- 一般動物（4 隻：一出城即可收服，小遊戲約 30–60 秒） ---
    {
      id: 'rabbit',
      name: '小白兔',
      title: '花田跳跳兔',
      badgeName: '晨露兔兔之友',
      rarity: 'normal',
      reqSolved: 0,
      biome: '北・晨露花田',
      sprite: './assets/wilds/wild_rabbit.svg?v=1.16.0',
      game: './find-paws.html?wild=rabbit&mode=normal',
      gameName: '找找肉球・入門',
      gameRule: '棋盤已先幫你放好 2 個肉球線索，找出剩下的 4 個肉球就收服成功！',
      patrol: { x: 1470, y: 410, rx: 320, ry: 150 },
      speed: 3.9,
      alertR: 250,
      catchR: 54,
      scale: 0.25,
      say: '蹦蹦跳！想收服我，先在花田幫我找出剩下的 4 個肉球吧！',
      thanks: '耶！你眼神好厲害，我要跟著可可一起跳著探險！'
    },
    {
      id: 'deer',
      name: '梅花鹿',
      title: '果林點點鹿',
      badgeName: '竹影小鹿之友',
      rarity: 'normal',
      reqSolved: 0,
      biome: '南・竹影果林',
      sprite: './assets/wilds/wild_deer.svg?v=1.16.0',
      game: './cat-match.html?wild=deer&mode=normal',
      gameName: '貓咪消消樂・限步挑戰',
      gameRule: '限 14 步內在貓咪消消樂拿到 420 分就能收服梅花鹿！',
      patrol: { x: 1480, y: 1850, rx: 340, ry: 160 },
      speed: 4.1,
      alertR: 255,
      catchR: 56,
      scale: 0.28,
      say: '輕輕踏步～在 14 步內拿到 420 分，我就跟你回村莊散步喔！',
      thanks: '太優雅了！以後我會陪可可在森林和果園一起散步！'
    },
    {
      id: 'fox',
      name: '赤狐',
      title: '微風機靈狐',
      badgeName: '微風赤狐之友',
      rarity: 'normal',
      reqSolved: 0,
      biome: '西・微風森林',
      sprite: './assets/wilds/wild_fox.svg?v=1.16.0',
      game: './cat-snake.html?wild=fox&mode=normal',
      gameName: '貓咪貪食蛇・入門',
      gameRule: '控制貪食蛇抓到 6 隻小老鼠就能收服赤狐！',
      patrol: { x: 520, y: 780, rx: 250, ry: 220 },
      speed: 4.3,
      alertR: 265,
      catchR: 54,
      scale: 0.27,
      say: '嘿嘿抓到你了！貪食蛇吃到 6 隻小老鼠，我就當你的森林響導！',
      thanks: '好身手！以後我就是可可最機靈的探險夥伴！'
    },
    {
      id: 'bear',
      name: '森林黑熊',
      title: '深林大力熊',
      badgeName: '深林黑熊之友',
      rarity: 'normal',
      reqSolved: 0,
      biome: '西南・深林營地',
      sprite: './assets/wilds/wild_bear.svg?v=1.16.0',
      game: './sudoku.html?wild=bear&mode=normal',
      gameName: '數獨樂園・4×4',
      gameRule: '解開一盤 4×4 入門數獨就能收服森林黑熊！',
      patrol: { x: 540, y: 1540, rx: 240, ry: 210 },
      speed: 3.6,
      alertR: 250,
      catchR: 60,
      scale: 0.30,
      say: '吼嗚～解開這盤 4×4 數獨，強壯的森林黑熊就跟著保護你！',
      thanks: '哈哈太聰明了！森林黑熊會一路保護可可去冒險喔！'
    },

    // --- 稀有動物（4 隻：需累積數學答對題數資格，難度較高；未達資格碰到只能逃跑！） ---
    {
      id: 'elephant',
      name: '草原大象',
      title: '星冠守護象',
      badgeName: '溪畔巨象夥伴',
      rarity: 'rare',
      reqSolved: 5,
      biome: '東南・溪畔原野',
      sprite: './assets/wilds/wild_elephant.svg?v=1.16.0',
      game: './find-paws.html?wild=elephant&mode=hard',
      gameName: '找找肉球・限時進階',
      gameRule: '限時 90 秒內完整找出全部 6 個肉球，收服稀有草原大象！',
      patrol: { x: 2440, y: 1750, rx: 290, ry: 180 },
      speed: 4.7,
      alertR: 295,
      catchR: 64,
      scale: 0.33,
      say: '叭嗚——！你有答對 5 題的實力，來挑戰限時找出 6 個肉球吧！',
      thanks: '叭嗚！可可真了不起，星冠大象願意當你的守護夥伴！'
    },
    {
      id: 'leopard',
      name: '花豹',
      title: '疾風星點豹',
      badgeName: '疾風花豹夥伴',
      rarity: 'rare',
      reqSolved: 5,
      biome: '東・黃金草原',
      sprite: './assets/wilds/wild_leopard.svg?v=1.16.0',
      game: './cat-snake.html?wild=leopard&mode=hard',
      gameName: '貓咪貪食蛇・疾風進階',
      gameRule: '在較快速度的貪食蛇抓到 12 隻小老鼠，收服稀有花豹！',
      patrol: { x: 2680, y: 1240, rx: 270, ry: 210 },
      speed: 5.4,
      alertR: 315,
      catchR: 58,
      scale: 0.31,
      say: '嗖！想跟上疾風花豹的速度，先在高速貪食蛇抓到 12 隻小老鼠！',
      thanks: '竟然跟得上我的速度！從今天起我就是你的疾風夥伴！'
    },
    {
      id: 'tiger',
      name: '老虎',
      title: '赤金猛虎王',
      badgeName: '岩丘猛虎夥伴',
      rarity: 'rare',
      reqSolved: 5,
      biome: '東北・岩丘密林',
      sprite: './assets/wilds/wild_tiger.svg?v=1.16.0',
      game: './cat-match.html?wild=tiger&mode=hard',
      gameName: '貓咪消消樂・猛虎限步',
      gameRule: '限 18 步內破冰連鎖奪下 720 分，收服稀有老虎！',
      patrol: { x: 2560, y: 540, rx: 290, ry: 190 },
      speed: 5.2,
      alertR: 310,
      catchR: 62,
      scale: 0.32,
      say: '嗷嗚！答對 5 題的勇者，在 18 步內破冰拿到 720 分我就服你！',
      thanks: '佩服佩服！猛虎夥伴正式加入可可探險隊！'
    },
    {
      id: 'lion',
      name: '獅子',
      title: '黃金王者獅',
      badgeName: '黃金獅王夥伴',
      rarity: 'rare',
      reqSolved: 5,
      biome: '東・王者高台',
      sprite: './assets/wilds/wild_lion.svg?v=1.16.0',
      game: './sudoku.html?wild=lion&mode=hard',
      gameName: '數獨樂園・6×6 王者',
      gameRule: '解開一盤 6×6 進階數獨，收服最稀有的黃金獅子！',
      patrol: { x: 3040, y: 920, rx: 210, ry: 240 },
      speed: 5.3,
      alertR: 325,
      catchR: 64,
      scale: 0.33,
      say: '王者試煉！解開 6×6 進階數獨，黃金獅子就永遠追隨你！',
      thanks: '真正的數學王者！黃金獅子向可可致敬，一起去冒險吧！'
    }
  ];

  // --- 精英怪獸洞窟（1–6 年級共 6 隻：累計答對 10 題數學即可進入挑戰，先跑酷再考對應年級數學題） ---
  const ELITE_REQ_SOLVED = 10;
  const ELITE_MONSTERS = [
    {
      id: 'elite_g1',
      grade: 1,
      gradeLabel: '一年級',
      caveLabel: '一年級精英洞窟',
      name: '晶礦小龍',
      title: '一年級翡翠晶龍',
      badgeName: '一年級晶龍霸主',
      rarity: 'elite',
      biome: '西北・微風林窟',
      cavePos: { x: 430, y: 270 },
      caveAccent: 0x10B981,
      sprite: './assets/wilds/elite_g1.svg?v=1.20.0',
      game: './elite-cave.html?grade=1&id=elite_g1',
      gameName: '洞窟跑酷＋一年級數學試煉',
      gameRule: '先在洞窟裡左右閃躲、跳過障礙衝向祭壇，再答對 3 題一年級數學就能收服晶礦小龍！',
      scale: 0.31,
      say: '閃亮亮！衝過我的翡翠洞窟跑酷，再答對 3 題一年級數學，我就當你的精英夥伴！',
      thanks: '哇～你跑得又快又會算數！翡翠晶龍要跟著可可去冒險囉！'
    },
    {
      id: 'elite_g2',
      grade: 2,
      gradeLabel: '二年級',
      caveLabel: '二年級精英洞窟',
      name: '雷翼獅鷲',
      title: '二年級閃電獅鷲',
      badgeName: '二年級雷鷲霸主',
      rarity: 'elite',
      biome: '正北・晨露石窟',
      cavePos: { x: 1520, y: 225 },
      caveAccent: 0xF59E0B,
      sprite: './assets/wilds/elite_g2.svg?v=1.20.0',
      game: './elite-cave.html?grade=2&id=elite_g2',
      gameName: '洞窟跑酷＋二年級數學試煉',
      gameRule: '衝過雷電石窟跑酷，再答對 3 題二年級乘法與應用題就能收服雷翼獅鷲！',
      scale: 0.32,
      say: '劈啪！跟得上雷電的速度嗎？過完跑酷和二年級數學考驗，我就跟你飛遍草原！',
      thanks: '好快的反應和九九乘法！雷翼獅鷲正式加入可可的精英隊伍！'
    },
    {
      id: 'elite_g3',
      grade: 3,
      gradeLabel: '三年級',
      caveLabel: '三年級精英洞窟',
      name: '冰霜獨角獸',
      title: '三年級寒晶神獸',
      badgeName: '三年級冰獸霸主',
      rarity: 'elite',
      biome: '西南・寒晶洞窟',
      cavePos: { x: 560, y: 1960 },
      caveAccent: 0x38BDF8,
      sprite: './assets/wilds/elite_g3.svg?v=1.20.0',
      game: './elite-cave.html?grade=3&id=elite_g3',
      gameName: '洞窟跑酷＋三年級數學試煉',
      gameRule: '穿越寒晶洞窟跑酷，再答對 3 題三年級分數、周長與運算就能收服冰霜獨角獸！',
      scale: 0.32,
      say: '晶瑩剔透的試煉開始囉！突破寒冰跑酷與三年級數學題，就能贏得我的信賴！',
      thanks: '真是冷靜又聰明的勇者！冰霜獨角獸會陪可可探索每個角落！'
    },
    {
      id: 'elite_g4',
      grade: 4,
      gradeLabel: '四年級',
      caveLabel: '四年級精英洞窟',
      name: '熔岩鳳凰',
      title: '四年級烈焰鳳凰',
      badgeName: '四年級火鳳霸主',
      rarity: 'elite',
      biome: '正南・赤岩洞窟',
      cavePos: { x: 1470, y: 2040 },
      caveAccent: 0xEF4444,
      sprite: './assets/wilds/elite_g4.svg?v=1.20.0',
      game: './elite-cave.html?grade=4&id=elite_g4',
      gameName: '洞窟跑酷＋四年級數學試煉',
      gameRule: '闖過赤岩火山跑酷，再答對 3 題四年級四則運算、小數與面積題收服熔岩鳳凰！',
      scale: 0.33,
      say: '熱血燃燒吧！通過赤岩洞窟的敏捷跑酷與四年級數學試煉，我將獻上烈焰之翼！',
      thanks: '太耀眼了！熔岩鳳凰願意成為可可最熱情的守護夥伴！'
    },
    {
      id: 'elite_g5',
      grade: 5,
      gradeLabel: '五年級',
      caveLabel: '五年級精英洞窟',
      name: '星海巨鯨',
      title: '五年級星辰巨鯨',
      badgeName: '五年級星鯨霸主',
      rarity: 'elite',
      biome: '東南・星潮洞窟',
      cavePos: { x: 2880, y: 2000 },
      caveAccent: 0x3B82F6,
      sprite: './assets/wilds/elite_g5.svg?v=1.20.0',
      game: './elite-cave.html?grade=5&id=elite_g5',
      gameName: '洞窟跑酷＋五年級數學試煉',
      gameRule: '閃過星潮洞窟障礙，再答對 3 題五年級異分母分數、面積與因數倍數收服星海巨鯨！',
      scale: 0.34,
      say: '嗚——星海在呼喚智者！衝出洞窟並通過五年級數學試煉，我就隨你遨遊星海！',
      thanks: '你的智慧像星海一樣深邃！星海巨鯨永遠跟隨可可探險！'
    },
    {
      id: 'elite_g6',
      grade: 6,
      gradeLabel: '六年級',
      caveLabel: '六年級精英洞窟',
      name: '光耀天龍',
      title: '六年級聖光神龍',
      badgeName: '六年級天龍霸主',
      rarity: 'elite',
      biome: '東北・聖光龍窟',
      cavePos: { x: 2720, y: 275 },
      caveAccent: 0x8B5CF6,
      sprite: './assets/wilds/elite_g6.svg?v=1.20.0',
      game: './elite-cave.html?grade=6&id=elite_g6',
      gameName: '洞窟跑酷＋六年級數學試煉',
      gameRule: '挑戰最終聖光龍窟高速跑酷，並答對 3 題六年級比值、速率與圓面積收服光耀天龍！',
      scale: 0.35,
      say: '終於來到最終聖殿！通過光耀龍窟跑酷與六年級終極數學試煉，成為傳說級數學大師吧！',
      thanks: '無可挑剔的傳說勇者！光耀天龍將與可可並肩同行，閃耀整座學院！'
    }
  ];

  const ALL_COMPANIONS = WILD_ANIMALS.concat(ELITE_MONSTERS.map(m => Object.assign(m, { reqSolved: ELITE_REQ_SOLVED })));

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const captured = Array.isArray(raw.captured) ? [...new Set(raw.captured)] : [];
      const following = Array.isArray(raw.following)
        ? [...new Set(raw.following)].filter(id => captured.includes(id))
        : [];
      return { captured, following };
    } catch (_) {
      return { captured: [], following: [] };
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        captured: [...new Set(st.captured || [])],
        following: [...new Set(st.following || [])].slice(0, MAX_FOLLOWING)
      }));
    } catch (_) {}
  }

  function getById(id) {
    return ALL_COMPANIONS.find(a => a.id === id) || null;
  }

  function getEliteUnlockStatus() {
    const solved = getTotalMathSolved();
    return {
      unlocked: solved >= ELITE_REQ_SOLVED,
      solved,
      required: ELITE_REQ_SOLVED,
      remaining: Math.max(0, ELITE_REQ_SOLVED - solved)
    };
  }

  function getRareUnlockStatus() {
    const st = loadState();
    const rareAll = WILD_ANIMALS.filter(a => a.rarity === 'rare');
    const missing = rareAll.filter(a => !st.captured.includes(a.id));
    return {
      unlocked: getTotalMathSolved() >= ELITE_REQ_SOLVED,
      capturedRare: rareAll.length - missing.length,
      totalRare: rareAll.length,
      missing
    };
  }

  function areEliteCavesUnlocked() {
    return getTotalMathSolved() >= ELITE_REQ_SOLVED;
  }

  function isCaptured(id) {
    return loadState().captured.includes(id);
  }

  function markCaptured(id) {
    const st = loadState();
    const isNew = !st.captured.includes(id);
    if (isNew) st.captured.push(id);
    if (!st.following.includes(id) && st.following.length < MAX_FOLLOWING) {
      st.following.push(id);
    }
    saveState(st);
    return isNew;
  }

  function toggleFollow(id) {
    const st = loadState();
    if (!st.captured.includes(id)) return { ok: false, following: false, reason: 'not_captured' };
    const idx = st.following.indexOf(id);
    if (idx >= 0) {
      st.following.splice(idx, 1);
      saveState(st);
      return { ok: true, following: false };
    }
    if (st.following.length >= MAX_FOLLOWING) {
      return { ok: false, following: false, reason: 'limit', max: MAX_FOLLOWING };
    }
    st.following.push(id);
    saveState(st);
    return { ok: true, following: true };
  }

  function getFollowingAnimals() {
    const st = loadState();
    return st.following.map(getById).filter(Boolean);
  }

  function getTotalMathSolved() {
    try {
      const all = (global.MathKit && global.MathKit.ProgressStore && global.MathKit.ProgressStore.loadAll)
        ? global.MathKit.ProgressStore.loadAll()
        : JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
      let sum = 0;
      if (all && typeof all === 'object') {
        for (const u of Object.values(all)) {
          if (!u || typeof u !== 'object') continue;
          if (Array.isArray(u.solvedIds)) sum += new Set(u.solvedIds).size;
          else if (typeof u.solved === 'number') sum += u.solved;
          else if (u.solved && typeof u.solved === 'object') sum += Object.keys(u.solved).length;
        }
      }
      return sum;
    } catch (_) {
      return 0;
    }
  }

  function isQualified(animal) {
    if (!animal) return false;
    return getTotalMathSolved() >= (animal.reqSolved || 0);
  }

  function clearAll() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
  }

  // 原野與精英洞窟里程碑成就勳章（與校園成就榜共用，收服後自動點亮）
  function computeAchievements() {
    const st = loadState();
    const cap = new Set(st.captured);
    const normalAll = WILD_ANIMALS.filter(a => a.rarity === 'normal');
    const rareAll = WILD_ANIMALS.filter(a => a.rarity === 'rare');
    const normalCount = normalAll.filter(a => cap.has(a.id)).length;
    const rareCount = rareAll.filter(a => cap.has(a.id)).length;
    const wildCount = WILD_ANIMALS.filter(a => cap.has(a.id)).length;
    const eliteCount = ELITE_MONSTERS.filter(e => cap.has(e.id)).length;
    return [
      {
        id: 'wild_first',
        icon: '🌿',
        name: '原野初探者',
        desc: '在城外大原野成功收服第 1 隻野生動物',
        unlocked: wildCount >= 1
      },
      {
        id: 'wild_normal_all',
        icon: '🏕️',
        name: '原野收服家',
        desc: `收服全部 ${normalAll.length} 隻一般動物（小白兔・梅花鹿・赤狐・森林黑熊）`,
        unlocked: normalCount === normalAll.length
      },
      {
        id: 'wild_rare_first',
        icon: '✨',
        name: '稀有邂逅者',
        desc: '在城外大原野成功收服任意 1 隻稀有動物',
        unlocked: rareCount >= 1
      },
      {
        id: 'wild_all',
        icon: '👑',
        name: '王者馴獸師',
        desc: `收服城外全部 ${WILD_ANIMALS.length} 隻野生動物（含 4 隻稀有王者）`,
        unlocked: wildCount === WILD_ANIMALS.length
      },
      {
        id: 'elite_first',
        icon: '⚔️',
        name: '洞窟初捷者',
        desc: '突破精英洞窟跑酷與數學試煉，收服第 1 隻精英怪獸',
        unlocked: eliteCount >= 1
      },
      {
        id: 'elite_all',
        icon: '🐉',
        name: '精英大師',
        desc: '收服 1～6 年級全部 6 隻精英洞窟怪獸',
        unlocked: eliteCount === ELITE_MONSTERS.length
      }
    ];
  }

  // 8 隻野生動物＋6 隻精英怪獸個別收服勳章（附手繪向量立繪）
  function computeAnimalMedals() {
    const cap = new Set(loadState().captured);
    return ALL_COMPANIONS.map(a => ({
      id: 'wild_medal_' + a.id,
      animalId: a.id,
      name: a.badgeName,
      animalName: a.name,
      rarity: a.rarity,
      gradeLabel: a.gradeLabel || '',
      biome: a.biome,
      sprite: a.sprite,
      desc: `收服「${a.name}」（${a.gameName}）即可獲得`,
      unlocked: cap.has(a.id)
    }));
  }

  // 記錄新解鎖的原野里程碑成就至校園共用 meta，回傳本次新解鎖清單
  function consumeNewlyUnlockedAchievements() {
    const list = computeAchievements();
    try {
      const meta = JSON.parse(localStorage.getItem(CAMPUS_META_KEY) || '{}') || {};
      const seen = new Set(Array.isArray(meta.seenAch) ? meta.seenAch : []);
      const newly = list.filter(a => a.unlocked && !seen.has(a.id));
      if (newly.length) {
        newly.forEach(a => seen.add(a.id));
        meta.seenAch = [...seen];
        localStorage.setItem(CAMPUS_META_KEY, JSON.stringify(meta));
      }
      return newly;
    } catch (_) {
      return [];
    }
  }

  // 共用：渲染 8 隻動物＋6 隻精英怪獸收服勳章（供 wilds.html 背包與 campus.html 成就榜使用）
  function renderAnimalMedalCardsHTML() {
    return computeAnimalMedals().map(m => `
      <div class="rounded-2xl border-2 p-2.5 flex items-center gap-2.5 ${
        m.unlocked
          ? (m.rarity === 'elite'
              ? 'bg-gradient-to-br from-[#F3E8FF] to-[#FCE7F3] border-violet-400'
              : (m.rarity === 'rare' ? 'bg-gradient-to-br from-[#FFF7D6] to-[#FFE7A3] border-amber-400' : 'bg-[#FFF9EB] border-amber-300'))
          : 'bg-stone-50 border-stone-200 opacity-70'
      }">
        <div class="w-12 h-12 rounded-xl shrink-0 flex items-center justify-center relative ${
          m.unlocked ? 'bg-white border-2 border-amber-300' : 'bg-[#EFE6D2] border border-stone-200'
        }">
          <img src="${m.sprite}" alt="${m.animalName}" class="w-10 h-10 object-contain select-none ${m.unlocked ? '' : 'opacity-45 grayscale'}" />
          ${m.unlocked ? `<span class="absolute -bottom-1 -right-1 w-5 h-5 rounded-full ${m.rarity === 'elite' ? 'bg-violet-500 text-white' : 'bg-amber-400'} border border-[#7A3B08] text-[11px] flex items-center justify-center">${m.rarity === 'elite' ? '👑' : '🏅'}</span>` : ''}
        </div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-1 flex-wrap">
            <span class="text-sm font-black text-[#4A2002] truncate">${m.unlocked ? m.name : `未解鎖・${m.animalName}`}</span>
            ${m.rarity === 'elite'
              ? `<span class="px-1.5 py-0.5 rounded-full bg-violet-600 text-white text-[10px] font-black leading-none">${m.gradeLabel}精英</span>`
              : (m.rarity === 'rare' ? '<span class="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-black leading-none">★</span>' : '')}
          </div>
          <div class="text-xs text-[#7A5534] leading-snug truncate">${m.unlocked ? `已收服 ${m.animalName}・專屬勳章` : m.desc}</div>
        </div>
      </div>
    `).join('');
  }

  function renderBadgesInto(container) {
    if (!container) return;
    const milestones = computeAchievements();
    const medals = computeAnimalMedals();
    const unlockedM = milestones.filter(a => a.unlocked).length;
    const unlockedA = medals.filter(m => m.unlocked).length;

    container.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2 bg-[#FFF8E6] border border-[#F0D5A3] rounded-2xl px-3.5 py-2.5 text-sm font-extrabold text-[#5C3310]">
          <span>原野里程碑 ${unlockedM} / ${milestones.length}</span>
          <span class="text-amber-700">動物勳章 ${unlockedA} / ${medals.length}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${milestones.map(a => `
            <div class="rounded-2xl border-2 p-3 flex items-center gap-3 ${
              a.unlocked ? 'bg-[#FFF8E6] border-amber-400' : 'bg-stone-50 border-stone-200 opacity-65'
            }">
              <div class="w-11 h-11 rounded-xl bg-white border border-amber-200 flex items-center justify-center text-2xl shrink-0">
                ${a.unlocked ? a.icon : '🔒'}
              </div>
              <div class="min-w-0">
                <div class="text-sm font-black text-[#4A2002] truncate">${a.name}</div>
                <div class="text-xs text-[#7A5534] leading-snug">${a.desc}</div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="text-xs font-black text-[#7A3B08] pt-1">野生動物（8）與精英洞窟怪獸（6）專屬收服勳章</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${renderAnimalMedalCardsHTML()}
        </div>
      </div>
    `;
  }

  // 共用：在背包內渲染「動物與精英怪獸圖鑑」（支援跟隨開關＋再挑戰入口＋收服勳章徽章）
  function renderPokedexInto(container, opts) {
    if (!container) return;
    const onReplay = (opts && opts.onReplay) || (() => {});
    const onToggle = (opts && opts.onToggle) || (() => {});
    const st = loadState();
    const solved = getTotalMathSolved();
    const eliteStatus = getEliteUnlockStatus();
    const wildCapCount = WILD_ANIMALS.filter(a => st.captured.includes(a.id)).length;
    const eliteCapCount = ELITE_MONSTERS.filter(e => st.captured.includes(e.id)).length;

    const renderCard = (a) => {
      const got = st.captured.includes(a.id);
      const following = st.following.includes(a.id);
      const isElite = a.rarity === 'elite';
      const qual = solved >= (a.reqSolved || 0);
      const rareBadge = isElite
        ? `<span class="px-2 py-0.5 rounded-full bg-violet-600 text-white text-xs font-black">⚔️ ${a.gradeLabel}精英</span>`
        : (a.rarity === 'rare'
            ? '<span class="px-2 py-0.5 rounded-full bg-amber-500 text-white text-xs font-black">★ 稀有</span>'
            : '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black">一般</span>');
      return `
        <div class="rounded-2xl border-2 p-3 flex flex-col gap-2.5 ${
          got
            ? (isElite ? 'bg-gradient-to-br from-white to-[#F5EEFF] border-violet-300' : 'bg-white border-[#E5C690]')
            : 'bg-[#FAF5E8] border-[#E8D9BC]'
        }">
          <div class="flex items-center gap-3">
            <div class="w-16 h-16 rounded-2xl shrink-0 flex items-center justify-center ${
              got
                ? (isElite ? 'bg-[#EFE6FF] border border-violet-300' : 'bg-[#FFF6DD] border border-[#EED29A]')
                : 'bg-[#EFE6D2] border border-[#DFCFAE]'
            }">
              <img src="${a.sprite}" alt="${a.name}" class="w-14 h-14 object-contain select-none ${got ? '' : 'opacity-45 grayscale'}" />
            </div>
            <div class="min-w-0 flex-1 space-y-0.5">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-base font-black text-[#4A2002]">${a.name}</span>
                ${rareBadge}
              </div>
              <div class="text-xs font-bold text-[#8A5A32]">${a.biome}・${a.gameName}</div>
              ${got
                ? `<div class="flex items-center gap-1.5 flex-wrap">
                     <span class="px-2 py-0.5 rounded-full ${isElite ? 'bg-violet-100 border border-violet-300 text-violet-900' : 'bg-amber-100 border border-amber-300 text-amber-900'} text-xs font-black">${isElite ? '👑' : '🏅'} ${a.badgeName}</span>
                     <span class="text-xs font-extrabold ${following ? 'text-emerald-700' : 'text-[#8A5A32]'}">${following ? '跟隨散步中' : '在村莊休息'}</span>
                   </div>`
                : isElite
                  ? `<div class="text-xs font-extrabold ${qual ? 'text-violet-700' : 'text-rose-600'}">${qual ? `已達資格（需 ${ELITE_REQ_SOLVED} 題）・前往${a.caveLabel}` : `需累計答對 ${ELITE_REQ_SOLVED} 題數學（目前 ${solved} 題）`}</div>`
                  : (a.reqSolved > 0
                      ? `<div class="text-xs font-extrabold ${qual ? 'text-emerald-700' : 'text-rose-600'}">${qual ? `已達資格（需 ${a.reqSolved} 題）` : `需答對 ${a.reqSolved} 題（目前 ${solved} 題）`}</div>`
                      : '<div class="text-xs font-extrabold text-amber-700">出城遇見即可挑戰收服</div>')
              }
            </div>
          </div>
          ${got ? `
            <div class="grid grid-cols-2 gap-2">
              <button type="button" data-wild-follow="${a.id}"
                class="${following ? 'btn-green-3d' : 'btn-cream'} py-2 px-3 rounded-full text-sm font-black cursor-pointer">
                ${following ? '跟隨中' : '帶出門'}
              </button>
              <button type="button" data-wild-replay="${a.id}"
                class="btn-honey py-2 px-3 rounded-full text-sm font-black cursor-pointer">
                再挑戰
              </button>
            </div>
          ` : ''}
        </div>
      `;
    };

    container.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2 flex-wrap bg-[#FFF8E6] border border-[#F0D5A3] rounded-2xl px-3.5 py-2.5 text-sm font-extrabold text-[#5C3310]">
          <span>原野 ${wildCapCount}/${WILD_ANIMALS.length}・精英 ${eliteCapCount}/${ELITE_MONSTERS.length}</span>
          <span class="text-amber-700">跟隨中 ${st.following.length}/${MAX_FOLLOWING}・已答對 ${solved} 題</span>
        </div>
        <div id="wild-dex-notice" class="hidden rounded-xl bg-amber-50 border border-amber-300 px-3 py-2 text-center text-sm font-extrabold text-amber-900"></div>
        <div class="text-xs font-black text-[#6D28D9] flex items-center justify-between">
          <span>⚔️ 精英怪獸洞窟（1～6 年級）</span>
          <span>${eliteStatus.unlocked ? `🔓 已達資格（需 ${ELITE_REQ_SOLVED} 題）` : `🔒 需答對 ${ELITE_REQ_SOLVED} 題（目前 ${solved} 題）`}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${ELITE_MONSTERS.map(renderCard).join('')}
        </div>
        <div class="text-xs font-black text-[#7A3B08] pt-1">🌿 原野野生動物（一般 4 ＋ 稀有 4）</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          ${WILD_ANIMALS.map(renderCard).join('')}
        </div>
      </div>
    `;

    const notice = container.querySelector('#wild-dex-notice');
    container.querySelectorAll('[data-wild-follow]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (global.MathKit && MathKit.SoundFX) MathKit.SoundFX.click();
        const res = toggleFollow(btn.dataset.wildFollow);
        if (!res.ok && res.reason === 'limit') {
          if (notice) {
            notice.textContent = `最多同時帶 ${MAX_FOLLOWING} 隻動物散步喔！先讓一隻休息再換牠出門吧。`;
            notice.classList.remove('hidden');
          }
          return;
        }
        renderPokedexInto(container, opts);
        onToggle();
      });
    });

    container.querySelectorAll('[data-wild-replay]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (global.MathKit && MathKit.SoundFX) MathKit.SoundFX.click();
        const animal = getById(btn.dataset.wildReplay);
        if (animal) onReplay(animal);
      });
    });
  }

  // 將向量 SVG 繪製到指定解析度離屏 Canvas 供 PixiJS 使用（跨瀏覽器銳利無鋸齒）
  function loadSvgTexture(url, size = 384) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const g = c.getContext('2d');
        g.drawImage(img, 0, 0, size, size);
        resolve(global.PIXI ? global.PIXI.Texture.from(c) : null);
      };
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }

  global.WildCompanions = {
    WILD_ANIMALS,
    ELITE_MONSTERS,
    ALL_COMPANIONS,
    MAX_FOLLOWING,
    loadState,
    getById,
    isCaptured,
    markCaptured,
    toggleFollow,
    getFollowingAnimals,
    getTotalMathSolved,
    isQualified,
    ELITE_REQ_SOLVED,
    getEliteUnlockStatus,
    getRareUnlockStatus,
    areEliteCavesUnlocked,
    clearAll,
    loadSvgTexture,
    computeAchievements,
    computeAnimalMedals,
    consumeNewlyUnlockedAchievements,
    renderAnimalMedalCardsHTML,
    renderBadgesInto,
    renderPokedexInto
  };
})(window);
