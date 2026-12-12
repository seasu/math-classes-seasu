/* 幾何周長與面積 2 個單元（中年級：圖形探險島、高年級：面積大師 Level 2） */
window.MATH_UNITS = window.MATH_UNITS || {};

Object.assign(window.MATH_UNITS, {
  /* =====================================================================
     周長&面積＿中年級：圖形探險島（多長還是多大？）
     ===================================================================== */
  'geo-low-1': {
    id: 'geo-low-1',
    grade: 'low',
    gradeLabel: '低年級（1–2 年級）',
    topic: '平面圖形',
    order: 6,
    icon: '🔺',
    title: '低年級｜平面圖形小畫家',
    coverTitle: '平面圖形小畫家',
    coverDesc: '認識正方形、長方形、三角形與圓形，\n一起玩分類、數數、切割、拼裝與自由創作！',
    subtitle: '分類、數數、切割、拼裝與自由創作！',
    badgeIcon: '🔺',
    badgeName: '圖形小畫家勳章',
    summary: '認識正方形、長方形、三角形與圓形的邊角特徵，並透過動手分類、看圖數數、剪紙切割、積木拼裝與自由創作學會平面圖形！',
    missions: [
      {
        id: 'gl1_1',
        chapter: '認識正方形與長方形',
        prompt: '觀察上面的兩個圖形！哪一個圖形「四條邊一樣長，而且有四個方方的角」？',
        hint: '點按鈕顯示記號看看：正方形 4 條綠色邊一樣長，長方形則是兩長兩短喔！',
        visual: { kind: 'shape_explore', mode: 'compare', group: 'quads' },
        inputType: 'choice',
        choices: [
          { label: '🟧 正方形', value: 'square' },
          { label: '🟦 長方形', value: 'rect' },
          { label: '🔺 三角形', value: 'tri' },
          { label: '🟡 圓形', value: 'circle' }
        ],
        answer: 'square',
        answerText: '正方形（四條邊一樣長、四個方方的角）'
      },
      {
        id: 'gl1_2',
        chapter: '認識三角形與圓形',
        prompt: '再來看看三角形和圓形！哪一個圖形「圓圓的，沒有直直的邊，也沒有尖尖的角」？',
        hint: '三角形有 3 條直直的邊和 3 個尖尖的角；圓形則是圓滾滾的，沒有直邊也沒有角！',
        visual: { kind: 'shape_explore', mode: 'compare', group: 'tri_circle' },
        inputType: 'choice',
        choices: [
          { label: '🔺 三角形', value: 'tri' },
          { label: '🟡 圓形', value: 'circle' },
          { label: '🟧 正方形', value: 'square' },
          { label: '🟦 長方形', value: 'rect' }
        ],
        answer: 'circle',
        answerText: '圓形（圓圓的、沒有直邊和角）'
      },
      {
        id: 'gl1_3',
        chapter: '動手分類：圖形回家',
        prompt: '玩分類！把上面 6 張圖形卡放進正確的分類籃裡（小心：轉歪的正方形還是正方形喔！）。',
        hint: '數數看邊和角：四邊一樣長＋方角＝正方形（就算斜斜放也是！）；兩長兩短＋方角＝長方形；三邊三角＝三角形；圓圓的＝圓形！',
        visual: {
          kind: 'shape_sort',
          bins: [
            { id: 'square',   label: '🟧 正方形', bg: '#FEF3C7' },
            { id: 'rect',     label: '🟦 長方形', bg: '#DBEAFE' },
            { id: 'triangle', label: '🔺 三角形', bg: '#DCFCE7' },
            { id: 'circle',   label: '🟡 圓形',   bg: '#FCE7F3' }
          ],
          items: [
            { id: 's1', shape: 'square',   fill: '#FDE68A', rot: 0,  bin: 'square' },
            { id: 's2', shape: 'triangle', fill: '#86EFAC', rot: 0,  bin: 'triangle' },
            { id: 's3', shape: 'circle',   fill: '#F9A8D4', rot: 0,  bin: 'circle' },
            { id: 's4', shape: 'rect',     fill: '#93C5FD', rot: 0,  bin: 'rect' },
            { id: 's5', shape: 'square',   fill: '#FDBA74', rot: 45, bin: 'square' },
            { id: 's6', shape: 'rect',     fill: '#7DD3FC', rot: 90, bin: 'rect' }
          ]
        },
        inputType: 'shape_sort',
        answerText: '正方形（含旋轉 45°）、長方形（橫與直）、三角形與圓形全部分類正確！'
      },
      {
        id: 'gl1_4',
        chapter: '圖形數數：風景畫找一找',
        prompt: '點畫裡的圖形做記號數一數！這幅小屋風景畫裡，一共有幾個「三角形」？',
        hint: '找找看屋頂（1 個）和右邊的綠色松樹（上、中、下共 3 層），加起來一共有 4 個三角形喔！',
        visual: { kind: 'shape_explore', mode: 'count_scene' },
        inputType: 'number',
        unit: '個三角形',
        answer: 4,
        answerText: '4 個三角形（1 個屋頂 ＋ 3 層松樹）'
      },
      {
        id: 'gl1_5',
        chapter: '動手切割：剪開正方形',
        prompt: '按上面的「✂️ 沿對角斜線剪」剪剪看！把一張正方形色紙沿著對角斜線剪一刀，會變成什麼圖形？',
        hint: '點一下「沿對角斜線剪」，你會看到正方形裂開變成 2 個一模一樣的三角形喔！',
        visual: { kind: 'shape_explore', mode: 'cut' },
        inputType: 'choice',
        choices: [
          { label: '🔺 2 個三角形', value: '2_tri' },
          { label: '🟦 2 個長方形', value: '2_rect' },
          { label: '🟡 2 個圓形', value: '2_circle' },
          { label: '🟧 4 個正方形', value: '4_sq' }
        ],
        answer: '2_tri',
        answerText: '2 個三角形（沿中間直線剪則會變成 2 個長方形）'
      },
      {
        id: 'gl1_6',
        chapter: '動手拼裝：蓋一座小房子',
        prompt: '換你玩拼裝！挑選下面的圖形積木，放進屋頂、牆壁、大門與太陽的虛線格子裡！',
        hint: '尖尖屋頂用「三角形」、方方牆壁用「正方形」、高高大門用「長方形」、左上太陽用「圓形」！',
        visual: {
          kind: 'shape_craft',
          mode: 'assemble',
          slots: [
            { id: 'roof', need: 'triangle', hint: '屋頂？', tx: 130, ty: 72, geom: '<polygon points="130,28 192,88 68,88" fill="__FILL__" stroke="__STROKE__" stroke-width="3" __DASH__ stroke-linejoin="round"/>' },
            { id: 'wall', need: 'square',   hint: '牆壁？', tx: 108, ty: 124, geom: '<rect x="88" y="88" width="84" height="84" fill="__FILL__" stroke="__STROKE__" stroke-width="3" __DASH__/>' },
            { id: 'door', need: 'rect',     hint: '門？',   tx: 146, ty: 148, geom: '<rect x="132" y="120" width="28" height="52" fill="__FILL__" stroke="__STROKE__" stroke-width="3" __DASH__/>' },
            { id: 'sun',  need: 'circle',   hint: '太陽？', tx: 40,  ty: 44,  geom: '<circle cx="40" cy="40" r="20" fill="__FILL__" stroke="__STROKE__" stroke-width="3" __DASH__/>' }
          ]
        },
        inputType: 'shape_craft',
        answerText: '三角形屋頂 ＋ 正方形牆壁 ＋ 長方形大門 ＋ 圓形太陽！'
      },
      {
        id: 'gl1_7',
        chapter: '自由創作：我的幾何畫布',
        prompt: '小小畫家自由創作！點畫布對準放置圖形，還可以拖曳移動、換顏色、放大縮小與轉角度；用到四種圖形各至少 1 個就過關！',
        hint: '點空白處放新圖形，按住已放好的圖形就能拖曳對準；選取圖形後點調色盤可改顏色、按「➖ 縮小／➕ 放大」調大小！',
        visual: {
          kind: 'shape_craft',
          mode: 'create',
          require: ['triangle', 'square', 'rect', 'circle']
        },
        inputType: 'shape_craft',
        answerText: '太棒了！你用四種基本平面圖形完成了獨一無二的畫作！'
      }
    ]
  },

  'geo-low-2': {
    id: 'geo-low-2',
    grade: 'low',
    gradeLabel: '低年級（1–2 年級）',
    topic: '立體形體',
    order: 7,
    icon: '🧱',
    title: '低年級｜立體形體積木屋',
    coverTitle: '立體形體積木屋',
    coverDesc: '分清楚立體和平面的不同，觀察平平的面與彎曲的面，\n動手玩斜坡滾動、積木疊疊樂和生活立體物品分類！',
    subtitle: '平平的面與彎曲的面、滾動與疊積木實驗！',
    badgeIcon: '🧱',
    badgeName: '立體積木小達人勳章',
    summary: '先認識立體形體與平面圖形的不同，再觀察平平的面與彎曲的面，透過斜坡滾動動畫、會穩穩站或垮掉的疊積木動畫，以及生活立體物品動手分類學會正方體、長方體、圓柱與球！',
    missions: [
      {
        id: 'gl2_1',
        chapter: '平面和立體哪裡不一樣？',
        prompt: '先比較上面兩張圖！哪一種東西「拿在手裡胖胖的、有厚度、佔空間」，是真正的「立體形體」？',
        hint: '畫在紙上扁扁薄薄、沒有厚度的是「平面圖形」；拿在手裡胖胖的、有厚度又佔空間的是「立體形體」喔！',
        visual: { kind: 'solid_lab', mode: 'flat_vs_3d' },
        inputType: 'choice',
        choices: [
          { label: '📄 畫在紙上扁扁的正方形', value: 'flat' },
          { label: '🎲 拿在手裡有厚度的骰子和足球', value: 'solid' },
          { label: '✏️ 紙上畫的一個扁扁圓圈', value: 'circle' }
        ],
        answer: 'solid',
        answerText: '拿在手裡胖胖的、有厚度的骰子和足球（立體形體）'
      },
      {
        id: 'gl2_2',
        chapter: '認識「平平的面」與「彎曲的面」',
        prompt: '點上方切換四種立體形體觀察！哪一種立體形體「同時有平平的面，又有彎曲的面」？',
        hint: '正方體和長方體全部都是平平的面；球全部都是彎曲的面；只有圓柱上下有兩個平平的圓面、中間有一圈彎曲的面！',
        visual: { kind: 'solid_lab', mode: 'faces' },
        inputType: 'choice',
        choices: [
          { label: '🎲 正方體', value: 'cube' },
          { label: '📦 長方體', value: 'box' },
          { label: '🥫 圓柱', value: 'can' },
          { label: '⚽ 球', value: 'sphere' }
        ],
        answer: 'can',
        answerText: '圓柱（上下有 2 個平平的圓面 ＋ 中間有 1 個彎曲的面）'
      },
      {
        id: 'gl2_3',
        chapter: '斜坡滾動實驗室（動畫觀察）',
        prompt: '切換四種物品按「▶️ 放上斜坡試試看！」看看誰會一路滾下來！為什麼足球和躺著的罐頭特別「容易滾動」？',
        hint: '看看滾動動畫：有「彎曲的面」碰著斜坡就會順順滾下去；全部都是「平平的面」就會穩穩停在斜坡上！',
        visual: { kind: 'solid_lab', mode: 'roll_sim' },
        inputType: 'choice',
        choices: [
          { label: '因為它們有「彎曲的面」', value: 'curve' },
          { label: '因為它們全部都是「平平的面」', value: 'flat' },
          { label: '因為它們畫在紙上是扁的', value: 'paper' }
        ],
        answer: 'curve',
        answerText: '因為它們有「彎曲的面」（球和躺著的圓柱都容易滾動）'
      },
      {
        id: 'gl2_4',
        chapter: '積木疊疊樂（疊錯真的會垮掉！）',
        prompt: '先按「🏗️ 開始往上疊！」看看把球放底座會發生什麼事！接著調整三層積木，疊出一座「穩穩不會垮掉」的三層高塔！',
        hint: '「⚽ 足球」只有彎曲的面，放在①最下面或②中間會滾動害高塔垮掉！把底座和中間都換成有平平的面的面紙盒、方積木或站立罐頭，再測試一次吧！',
        visual: { kind: 'solid_lab', mode: 'stack_sim' },
        inputType: 'solid_stack',
        answerText: '太穩了！下面和中間都用有「平平的面」的積木，高塔就不會垮掉！'
      },
      {
        id: 'gl2_5',
        chapter: '生活物品分類①：找找它們是什麼形體',
        prompt: '玩分類！把這 6 件生活中常見的立體物品，分進正確的形體分類籃裡！',
        hint: '骰子與魔術方塊六面一樣大＝正方體；面紙盒與牛奶盒長長方方＝長方體；飲料罐＝圓柱；足球＝球！',
        visual: {
          kind: 'solid_sort',
          bins: [
            { id: 'cube',   label: '🎲 正方體', bg: '#FEF3C7' },
            { id: 'box',    label: '📦 長方體', bg: '#DBEAFE' },
            { id: 'can',    label: '🥫 圓柱',   bg: '#FCE7F3' },
            { id: 'sphere', label: '⚽ 球',     bg: '#DCFCE7' }
          ],
          items: [
            { id: 'o1', art: 'dice',   label: '骰子',     bin: 'cube' },
            { id: 'o2', art: 'tissue', label: '面紙盒',   bin: 'box' },
            { id: 'o3', art: 'can',    label: '飲料罐',   bin: 'can' },
            { id: 'o4', art: 'soccer', label: '足球',     bin: 'sphere' },
            { id: 'o5', art: 'rubik',  label: '魔術方塊', bin: 'cube' },
            { id: 'o6', art: 'milk',   label: '牛奶盒',   bin: 'box' }
          ]
        },
        inputType: 'shape_sort',
        answerText: '正方體、長方體、圓柱與球的生活物品全部分類正確！'
      },
      {
        id: 'gl2_6',
        chapter: '生活物品分類②：易堆疊 vs 易滾動',
        prompt: '依照「易堆疊（平平的面）」和「易滾動（彎曲的面）」，把 6 件生活立體物品分進這 3 個籃子裡！',
        hint: '骰子和面紙盒只有平面→只能穩穩堆疊；足球和籃球只有曲面→容易滾來滾去；飲料罐和電池平面曲面都有→站著能疊、躺著能滾！',
        visual: {
          kind: 'solid_sort',
          bins: [
            { id: 'stack_only', label: '🧱 易堆疊（只有平平的面）', bg: '#DBEAFE' },
            { id: 'roll_only',  label: '⚽ 易滾動（只有彎曲的面）', bg: '#DCFCE7' },
            { id: 'both',       label: '🥫 站著能疊・躺著能滾',     bg: '#FEF3C7' }
          ],
          items: [
            { id: 'r1', art: 'dice',       label: '骰子',   bin: 'stack_only' },
            { id: 'r2', art: 'soccer',     label: '足球',   bin: 'roll_only' },
            { id: 'r3', art: 'can',        label: '飲料罐', bin: 'both' },
            { id: 'r4', art: 'tissue',     label: '面紙盒', bin: 'stack_only' },
            { id: 'r5', art: 'basketball', label: '籃球',   bin: 'roll_only' },
            { id: 'r6', art: 'battery',    label: '電池',   bin: 'both' }
          ]
        },
        inputType: 'shape_sort',
        answerText: '平面易堆疊、曲面易滾動，圓柱站著能疊躺著能滾，全都分清楚囉！'
      },
      {
        id: 'gl2_7',
        chapter: '小小建築師大考驗',
        prompt: '可可想用「📦 面紙盒、🥫 站立罐頭、⚽ 足球」疊一座不會垮掉的三層高塔！想一想，「⚽ 足球」只能放在哪一層？',
        hint: '足球整個都是彎曲的面，如果在它上面再放別的積木一定會滑落垮掉！所以足球只能放在「最上面」喔！',
        visual: { kind: 'solid_lab', mode: 'faces' },
        inputType: 'choice',
        choices: [
          { label: '放最下面當底座', value: 'bottom' },
          { label: '放中間當夾心', value: 'mid' },
          { label: '只能放在最上面', value: 'top' }
        ],
        answer: 'top',
        answerText: '只能放在最上面（面紙盒與站立罐頭有平平的面，才適合當底座和中間層）'
      }
    ]
  },

  'geo-low-3': {
    id: 'geo-low-3',
    grade: 'low',
    gradeLabel: '低年級（1–2 年級）',
    topic: '正方長方體',
    order: 8,
    icon: '🎲',
    title: '低年級｜正方體與長方體大揭密',
    coverTitle: '正方體與長方體大揭密',
    coverDesc: '認識兩種長方體、用骨架數邊和頂點、翻轉數 6 個面，\n再把立體裁開看各種展開圖、找對面並破解骰子相加 7 點！',
    subtitle: '兩種長方體、骨架數邊頂點、3D 展開圖與骰子對面 7 點！',
    badgeIcon: '🎲',
    badgeName: '展開圖骰子偵探勳章',
    summary: '認識正方體與兩種長方體（3 組長方形；2 個正方形＋4 個長方形），透過骨架圖數 8 個頂點與 12 條邊、可翻動立體圖數 6 個面、多方向 3D 裁開展開圖、找對面遊戲與骰子對面相加 7 點推理！',
    missions: [
      {
        id: 'gl3_1',
        chapter: '正方體與「兩種」長方體',
        prompt: '點上方三個按鈕轉轉看！長方體有兩種：一種是「3 組長方形」，另一種長條餅乾盒是哪幾種面組成的？',
        hint: '點「長方體②（2 正方＋4 長方）」看看：左右兩頭是 2 個一樣大的正方形，中間圍一圈是 4 個一樣大的長方形喔！',
        visual: { kind: 'cube_lab', mode: 'types' },
        inputType: 'choice',
        choices: [
          { label: '2 個正方形 ＋ 4 個長方形', value: '2s4r' },
          { label: '6 個全部都是圓形', value: '6c' },
          { label: '3 個正方形 ＋ 3 個三角形', value: '3s3t' }
        ],
        answer: '2s4r',
        answerText: '2 個正方形 ＋ 4 個長方形（另一種長方體則是 3 組共 6 個長方形）'
      },
      {
        id: 'gl3_2',
        chapter: '透視骨架圖：數數有幾個頂點',
        prompt: '點上面透視骨架的圓點做記號（還可以左右轉動骨架看背面）！正方體和長方體一共有幾個「頂點」？',
        hint: '上面有 4 個尖尖的角（頂點），下面也有 4 個頂點，4 ＋ 4 ＝ 8 個頂點喔！',
        visual: { kind: 'cube_lab', mode: 'skeleton', focus: 'vertices' },
        inputType: 'number',
        unit: '個頂點',
        answer: 8,
        answerText: '8 個頂點（上面 4 個 ＋ 下面 4 個）'
      },
      {
        id: 'gl3_3',
        chapter: '透視骨架圖：數數有幾條邊',
        prompt: '點骨架上的棒子數數看，也可以按「🌈 按長寬高分色」！正方體和長方體一共有幾條「邊」？',
        hint: '按長寬高分成 3 種顏色：紅色 4 條 ＋ 藍色 4 條 ＋ 綠色 4 條 ＝ 12 條邊喔！',
        visual: { kind: 'cube_lab', mode: 'skeleton', focus: 'edges' },
        inputType: 'number',
        unit: '條邊',
        answer: 12,
        answerText: '12 條邊（長 4 條 ＋ 寬 4 條 ＋ 高 4 條）'
      },
      {
        id: 'gl3_4',
        chapter: '翻動立體積木：數數有幾個面',
        prompt: '用手指拖曳或按方向鈕翻轉上面的立體積木，把每一個面都點出星星！正方體和長方體一共有幾個「面」？',
        hint: '上、下、前、後、左、右各 1 個面，加起來一共有 6 個面喔！',
        visual: { kind: 'cube_lab', mode: 'spin_faces' },
        inputType: 'number',
        unit: '個面',
        answer: 6,
        answerText: '6 個面（上、下、前、後、左、右）'
      },
      {
        id: 'gl3_5',
        chapter: '裁開展開圖：由立體展開成平面！',
        prompt: '點上方切換 5 種形體（正方體十字型、階梯型、3-3 型與兩種長方體），並按「✂️ 慢速裁開成展開圖！」觀察由立體轉成平面！同一個正方體能剪出幾種展開圖？',
        hint: '從不同條邊剪開，正方體可以由立體展開成十字型、階梯型、3-3 型等多種不同形狀的展開圖（全部都是 6 個正方形）喔！',
        visual: { kind: 'cube_lab', mode: 'net_unfold' },
        inputType: 'choice',
        choices: [
          { label: '可以從不同方向剪開，變出多種不同的展開圖', value: 'many' },
          { label: '只能剪出一種十字型，其他都摺不起來', value: 'only_one' },
          { label: '剪開後會變成 8 個面', value: 'eight' }
        ],
        answer: 'many',
        answerText: '可以從不同方向剪開，變出十字型、階梯型、3-3 型等多種不同的展開圖！'
      },
      {
        id: 'gl3_6',
        chapter: '展開圖遊戲：找找正對面的面！',
        prompt: '把這張正方體展開圖摺回立體積木時，哪一個水果會在黃色框「🍇 葡萄」的「正對面」？（想不到可以按「📦 摺成立體偷看對面！」）',
        hint: '看展開圖同一排中間隔著「🍎」的兩個面：左邊的「🍇 葡萄」摺起來會和右邊的「🍊 橘子」面對面喔！',
        visual: {
          kind: 'cube_lab',
          mode: 'net_opposite',
          topology: 'cross',
          highlight: 'C',
          labels: { A: '🍎', B: '🍌', C: '🍇', D: '🍊', E: '🍓', F: '🥝' }
        },
        inputType: 'choice',
        choices: [
          { label: '🍊 橘子', value: 'D' },
          { label: '🍎 蘋果', value: 'A' },
          { label: '🥝 奇異果', value: 'F' },
          { label: '🍌 香蕉', value: 'B' }
        ],
        answer: 'D',
        answerText: '🍊 橘子（在 🍇 葡萄的正對面！）'
      },
      {
        id: 'gl3_7',
        chapter: '骰子規則：對面相加 ＝ 7 點',
        prompt: '骰子的秘密：任何一組「正對面」的點數加起來一定是 7 點！看展開圖，問號「？」在「2 點」的正對面，請問「？」是幾點？',
        hint: '點「📦 摺成立體偷看對面！」看看，問號「？」剛好在「2 點」的正對面，7 − 2 ＝ 5 點喔！',
        visual: {
          kind: 'cube_lab',
          mode: 'dice_net',
          topology: 'cross',
          highlight: 'B',
          labels: { A: 1, B: 2, C: 3, D: 4, E: null, F: 6 }
        },
        inputType: 'number',
        unit: '點',
        answer: 5,
        answerText: '5 點（2 ＋ 5 ＝ 7 點！）'
      }
    ]
  },

  'geo-low-4': {
    id: 'geo-low-4',
    grade: 'low',
    gradeLabel: '低年級（1–2 年級）',
    topic: '數小積木',
    order: 9,
    icon: '🏰',
    title: '低年級｜數小積木城堡',
    coverTitle: '數小積木城堡',
    coverDesc: '用 360° 旋轉看後面、透視拆開找躲在下面的積木！\n學會超強秘訣：「一棟一棟直向數，記在頂樓再加總」！',
    subtitle: '360° 轉動、透視下面積木與一棟一棟頂樓記數字加總！',
    badgeIcon: '🏰',
    badgeName: '積木數數小建築師勳章',
    summary: '由簡易到進階數算小正方體積木堆疊，搭配 360° 旋轉看背面與透視拆解動畫看見隱藏積木，並學會直向一棟一棟數算、在頂樓記錄數字再加總！',
    missions: [
      {
        id: 'gl4_1',
        chapter: '入門第 1 關：誰躲在下面撐住它？',
        prompt: '先按「👻 透視拆開看下面」看看！最高那棟下面還躲著 1 個小積木撐著它喔！請問一共有幾個小正方體積木？',
        hint: '點每一棟頂樓記數字：後面高樓有 2 個，旁邊兩棟各有 1 個，2 ＋ 1 ＋ 1 ＝ 4 個喔！',
        visual: { kind: 'block_count', grid: [[2, 1], [1, 0]] },
        inputType: 'number',
        unit: '個積木',
        answer: 4,
        answerText: '4 個小積木（2 ＋ 1 ＋ 1 ＝ 4，裡面有 1 個躲在下面！）'
      },
      {
        id: 'gl4_2',
        chapter: '必學秘訣：一棟一棟數，寫在頂樓再加總！',
        prompt: '試試按「🏢 一棟一棟記數字」（或親手點每一棟最上面的積木）！把每一棟疊了幾個記在頂樓，再全部加起來是多少？',
        hint: '四棟頂樓寫著 3、1、1、1，全部加起來：3 ＋ 1 ＋ 1 ＋ 1 ＝ 6 個喔！',
        visual: { kind: 'block_count', grid: [[3, 1], [1, 1]] },
        inputType: 'number',
        unit: '個積木',
        answer: 6,
        answerText: '6 個小積木（3 ＋ 1 ＋ 1 ＋ 1 ＝ 6！）'
      },
      {
        id: 'gl4_3',
        chapter: '中階第 3 關：轉到背面找躲起來的積木！',
        prompt: '前面三棟都高高的，後面角落是不是躲了一塊小積木？快按「🔄 轉到背面看後面」檢查，再一棟一棟加總，共有幾個？',
        hint: '轉到背面會發現後面角落藏著 1 棟（1 個），加上前面三棟都是 2 個：1 ＋ 2 ＋ 2 ＋ 2 ＝ 7 個！',
        visual: { kind: 'block_count', grid: [[1, 2], [2, 2]], backSpot: [0, 0] },
        inputType: 'number',
        unit: '個積木',
        answer: 7,
        answerText: '7 個小積木（後面角落 1 個 ＋ 前面 2 ＋ 2 ＋ 2 ＝ 7！）'
      },
      {
        id: 'gl4_4',
        chapter: '中階第 4 關：兩排積木小樓房',
        prompt: '變高變寬囉！用「一棟一棟記數字」把 6 棟頂樓的層數通通標出來，再全部加起來一共有幾個小積木？',
        hint: '後排三棟是 3、2、1（共 6 個），前排三棟是 2、1、1（共 4 個），6 ＋ 4 ＝ 10 個！',
        visual: { kind: 'block_count', grid: [[3, 2, 1], [2, 1, 1]] },
        inputType: 'number',
        unit: '個積木',
        answer: 10,
        answerText: '10 個小積木（3＋2＋1＋2＋1＋1 ＝ 10！）'
      },
      {
        id: 'gl4_5',
        chapter: '進階第 5 關：三層階梯小金字塔',
        prompt: '哇！有好多積木躲在下面喔！記得按「👻 透視拆開看下面」和「🏢 一棟一棟記數字」，算算看一共有幾個小積木？',
        hint: '三排每一棟頂樓數字分別是（3＋2＋1）＋（2＋2＋1）＋（1＋1）＝ 6 ＋ 5 ＋ 2 ＝ 13 個！',
        visual: { kind: 'block_count', grid: [[3, 2, 1], [2, 2, 1], [1, 1, 0]] },
        inputType: 'number',
        unit: '個積木',
        answer: 13,
        answerText: '13 個小積木（6 ＋ 5 ＋ 2 ＝ 13！）'
      }
    ]
  },

  'geo-mid-2': {
    id: 'geo-mid-2',
    grade: 'mid',
    gradeLabel: '中年級（3–4 年級）',
    topic: '幾何百科',
    order: 6,
    icon: '🔷',
    title: '中年級｜平面圖形大百科',
    coverTitle: '平面圖形大百科',
    coverDesc: '詳解平行與垂直、對角線分割與五大四邊形分類，\n還有六大三角形、內角和 180° 與角度推算！',
    subtitle: '五大四邊形、對角線、六大三角形與內角和 180°！',
    badgeIcon: '🔷',
    badgeName: '幾何大百科博士勳章',
    summary: '深入理解垂直與平行、正方形／長方形／平行四邊形／菱形／梯形的邊角與對角線分割並動手分類；完整認識六大三角形、內角和 180°、等腰頂角底角與未知角度推算！',
    missions: [
      {
        id: 'gm2_1',
        chapter: '認識角度：銳角、直角、鈍角',
        prompt: '點上方按鈕比較三種角！如果一個角量起來是「130°」（比 90° 大、小於 180°），它是哪一種角？',
        hint: '以 90° 直角為基準：小於 90° 是銳角、剛好 90° 是直角、大於 90° 且小於 180° 是鈍角！',
        visual: { kind: 'geo_mid_lab', topic: 'angles' },
        inputType: 'choice',
        choices: [
          { label: '銳角（小於 90°）', value: 'acute' },
          { label: '直角（剛好 90°）', value: 'right' },
          { label: '鈍角（大於 90° 且小於 180°）', value: 'obtuse' }
        ],
        answer: 'obtuse',
        answerText: '鈍角（130° 大於 90° 且小於 180°）'
      },
      {
        id: 'gm2_2',
        chapter: '平行與垂直的定義',
        prompt: '看上圖比較兩種直線關係！如果兩條直線「同時垂直於同一條直線，間距處處相等且永不相交」，它們是什麼關係？',
        hint: '相交成 90° 直角叫「互相垂直（⊥）」；同垂直於一條直線、間距處處相等永不相交叫「互相平行（∥）」！',
        visual: { kind: 'geo_mid_lab', topic: 'lines' },
        inputType: 'choice',
        choices: [
          { label: '互相垂直（⊥）', value: 'perp' },
          { label: '互相平行（∥）', value: 'parallel' },
          { label: '一定會相交成銳角', value: 'cross' }
        ],
        answer: 'parallel',
        answerText: '互相平行（∥，同垂直於一條直線、處處等距永不相交）'
      },
      {
        id: 'gm2_3',
        chapter: '三角形內角和 180° 與角數上限',
        prompt: '點「✂️ 剪下三個內角拼成一直線」！因為三角形內角和永遠是 180°，一個三角形「最多」會有幾個直角或幾個鈍角？',
        hint: '如果出現 2 個直角光兩角就 90°＋90°＝180°，第三角會變 0° 拼不成三角形！鈍角更大也一樣，所以最多都只有 1 個！',
        visual: { kind: 'geo_mid_lab', topic: 'tri_sum' },
        inputType: 'choice',
        choices: [
          { label: '最多 1 個直角，也最多 1 個鈍角', value: 'one' },
          { label: '最多 2 個直角，最多 1 個鈍角', value: 'two' },
          { label: '3 個角都可以是鈍角', value: 'three' }
        ],
        answer: 'one',
        answerText: '最多 1 個直角，最多也只會有 1 個鈍角（因為內角和固定 180°）'
      },
      {
        id: 'gm2_4',
        chapter: '六大三角形大百科（邊長與角度）',
        prompt: '點上方 6 種三角形卡片觀察！哪一種三角形「同時有兩條相等的邊、1 個 90° 直角，且兩個底角各是 45°」？',
        hint: '正三角形 3 角都是 60°；等腰三角形兩腰對出去的兩底角相等；當頂角剛好是 90° 就是「等腰直角三角形」（90°、45°、45°）！',
        visual: { kind: 'geo_mid_lab', topic: 'triangles' },
        inputType: 'choice',
        choices: [
          { label: '正三角形（60°・60°・60°）', value: 'equi' },
          { label: '等腰直角三角形（90°・45°・45°）', value: 'isoRight' },
          { label: '鈍角三角形', value: 'obtuse' }
        ],
        answer: 'isoRight',
        answerText: '等腰直角三角形（頂角 90°，兩個相等底角各為 45°）'
      },
      {
        id: 'gm2_5',
        chapter: '內角和 180° 角度推算（直角三角形）',
        prompt: '利用三角形內角和 180° 來推算！右邊這個直角三角形已知一個直角 90° 和一個 35° 角，剩下的「？°」是幾度？',
        hint: '180° − 90° − 35° ＝ 90° − 35° ＝ 55°！直角三角形另外兩個銳角合起來一定是 90°！',
        visual: { kind: 'geo_mid_lab', topic: 'tri_calc', mode: 'right' },
        inputType: 'number',
        unit: '度（°）',
        answer: 55,
        answerText: '55°（180° − 90° − 35° ＝ 55°）'
      },
      {
        id: 'gm2_6',
        chapter: '等腰三角形頂角與底角推算',
        prompt: '等腰三角形的兩個底角相等（兩條一樣長的腰對出去的角）！如果頂角是 40°，其中一個底角「？°」是幾度？',
        hint: '先從內角和 180° 扣掉頂角 40° 得到 140°，再平分給兩個相等的底角：140° ÷ 2 ＝ 70°！',
        visual: { kind: 'geo_mid_lab', topic: 'tri_calc', mode: 'iso' },
        inputType: 'number',
        unit: '度（°）',
        answer: 70,
        answerText: '70°（(180° − 40°) ÷ 2 ＝ 70°）'
      },
      {
        id: 'gm2_7',
        chapter: '五大四邊形詳解（邊長・角度・平行）',
        prompt: '點上方切換 5 種四邊形觀察性質！哪一種四邊形「四條邊都一樣長，兩雙對邊平行，但四個角不一定是直角」？',
        hint: '正方形與菱形都是 4 邊等長，但正方形必須有 4 個 90° 直角，菱形則是對角相等、不一定是直角喔！',
        visual: { kind: 'geo_mid_lab', topic: 'quad_5' },
        inputType: 'choice',
        choices: [
          { label: '正方形', value: 'square' },
          { label: '菱形', value: 'rhombus' },
          { label: '梯形', value: 'trapezoid' },
          { label: '長方形', value: 'rect' }
        ],
        answer: 'rhombus',
        answerText: '菱形（4 邊等長、2 雙對邊平行、對角相等）'
      },
      {
        id: 'gm2_8',
        chapter: '對角線如何分割五大四邊形',
        prompt: '在上面切換 5 種四邊形並按「✂️ 沿對角線剪開」觀察！沿「正方形」的一條對角線剪開，會分割成哪兩個全等三角形？',
        hint: '正方形 4 邊等長又有直角，沿對角線剪開剛好得到 2 個全等的「等腰直角三角形」（菱形則變 2 個等腰三角形、長方形變 2 個直角三角形）！',
        visual: { kind: 'geo_mid_lab', topic: 'quad_diag' },
        inputType: 'choice',
        choices: [
          { label: '2 個全等的「等腰直角三角形」', value: 'iso_right' },
          { label: '2 個全等的「正三角形」', value: 'equi' },
          { label: '2 個不一定全等的「鈍角三角形」', value: 'obtuse' }
        ],
        answer: 'iso_right',
        answerText: '2 個全等的等腰直角三角形（正方形對角線等長且互相垂直平分）'
      },
      {
        id: 'gm2_9',
        chapter: '四邊形家族包含關係',
        prompt: '看上面的「四邊形家族關係表」！哪一種四邊形最特別，同時滿足了長方形、菱形與平行四邊形的所有性質？',
        hint: '4 邊等長（滿足菱形）＋ 4 個直角（滿足長方形）＋ 2 雙對邊平行（滿足平行四邊形），就是正方形！',
        visual: { kind: 'geo_mid_lab', topic: 'quad_family' },
        inputType: 'choice',
        choices: [
          { label: '梯形', value: 'trap' },
          { label: '正方形', value: 'square' },
          { label: '一般的平行四邊形', value: 'para' }
        ],
        answer: 'square',
        answerText: '正方形（同時是特殊的長方形、菱形與平行四邊形）'
      },
      {
        id: 'gm2_10',
        chapter: '實戰分類：五大四邊形依特性分家',
        prompt: '最後大考驗！依照「邊長、角度與平行特性」，自己把正方形、長方形、菱形、平行四邊形、梯形分進正確的分類籃裡！',
        hint: '① 正方形、長方形有「4 個直角」；② 菱形、平行四邊形「2 雙平行但不一定是直角」；③ 梯形「只有 1 雙對邊平行」！',
        visual: {
          kind: 'shape_sort',
          bins: [
            { id: 'four_right', label: '📐 4 個直角（兩雙平行）', bg: '#DBEAFE' },
            { id: 'two_tilt',   label: '💎 兩雙平行（角不一定是直角）', bg: '#EDE9FE' },
            { id: 'one_para',   label: '🟧 只有一雙對邊平行', bg: '#FFEDD5' }
          ],
          items: [
            { id: 'q1', shape: 'square',        fill: '#FDE68A', tag: '正方形',     bin: 'four_right' },
            { id: 'q2', shape: 'trapezoid',     fill: '#FED7AA', tag: '梯形',       bin: 'one_para' },
            { id: 'q3', shape: 'rhombus',       fill: '#DDD6FE', tag: '菱形',       bin: 'two_tilt' },
            { id: 'q4', shape: 'rect',          fill: '#93C5FD', tag: '長方形',     bin: 'four_right' },
            { id: 'q5', shape: 'parallelogram', fill: '#A7F3D0', tag: '平行四邊形', bin: 'two_tilt' }
          ]
        },
        inputType: 'shape_sort',
        answerText: '五大四邊形（正方形、長方形、菱形、平行四邊形、梯形）特性全部分類正確！'
      }
    ]
  },

  'geo-mid-1': {
    id: 'geo-mid-1',
    grade: 'mid',
    gradeLabel: '中年級',
    topic: '周長與面積',
    order: 6,
    icon: '🏝️',
    title: '周長 & 面積＿中年級｜圖形探險島',
    coverTitle: '圖形探險島！',
    coverDesc: '多長還是多大呢？\n一起探索圖形的「邊邊有多長（周長）」與「面有多大（面積）」！',
    badgeIcon: '🏝️',
    badgeName: '圖形探險島勳章',
    summary: '互動切換外圍周長與內部面積、正長方形計算、反推邊長與 L 型面積',
    missions: [
      {
        id: 'gm1_1',
        chapter: '認識周長',
        prompt: '點點「📏 看外圍周長」按鈕！這個長 5 公分、寬 3 公分的長方形，周長是幾公分？',
        hint: '周長是外圍四條紅線加起來：(5 + 3) × 2 ＝ 16 公分！',
        visual: { kind: 'grid_geo', w: 5, h: 3, defaultView: 'perimeter' },
        inputType: 'number',
        unit: '公分',
        answer: 16,
        answerText: '16 公分'
      },
      {
        id: 'gm1_2',
        chapter: '認識面積',
        prompt: '再點點「🟩 看內部面積」！同一個長 5 公分、寬 3 公分的長方形，面積是多少平方公分？',
        hint: '面積是裡面總共有幾個綠色小方格：5 × 3 ＝ 15 平方公分！',
        visual: { kind: 'grid_geo', w: 5, h: 3, defaultView: 'area' },
        inputType: 'number',
        unit: '平方公分',
        answer: 15,
        answerText: '15 平方公分'
      },
      {
        id: 'gm1_3',
        chapter: '正方形周長與面積',
        prompt: '一個邊長 4 公分的正方形，它的「周長」和「面積」的數字剛好都是多少？',
        hint: '周長 ＝ 4 × 4 ＝ 16 公分；面積 ＝ 4 × 4 ＝ 16 平方公分！（數字剛好都是 16，但單位不同喔！）',
        visual: { kind: 'grid_geo', w: 4, h: 4, defaultView: 'both' },
        inputType: 'number',
        answer: 16,
        answerText: '16（周長 16 公分、面積 16 平方公分）'
      },
      {
        id: 'gm1_4',
        chapter: '面積相同，周長不同？',
        prompt: '這個長 6 公分、寬 2 公分的長方形（面積 12），它的周長是幾公分？',
        hint: '把四條邊加起來：6 + 2 + 6 + 2 ＝ (6 + 2) × 2 ＝ 16 公分！',
        visual: { kind: 'grid_geo', w: 6, h: 2, defaultView: 'perimeter' },
        inputType: 'number',
        unit: '公分',
        answer: 16,
        answerText: '16 公分'
      },
      {
        id: 'gm1_5',
        chapter: '已知周長反推邊長',
        prompt: '可可用 24 公分長的繩子圍成一個「正方形」，請問這個正方形的面積是多少平方公分？',
        hint: '先算邊長：24 ÷ 4 ＝ 6 公分！再算面積：6 × 6 ＝ 36 平方公分！',
        visual: { kind: 'grid_geo', w: 6, h: 6, defaultView: 'both', bottomLabel: '邊長 = ？', leftLabel: '？' },
        inputType: 'number',
        unit: '平方公分',
        answer: 36,
        answerText: '36 平方公分（邊長 6 公分）'
      },
      {
        id: 'gm1_6',
        chapter: 'L 型複合面積',
        prompt: '這塊 L 型草地原本是 5×4 的大長方形，右上角缺了一塊 2×2 的小正方形。請問綠色草地的面積是多少平方公分？',
        hint: '用大長方形減掉缺口：5 × 4 − 2 × 2 ＝ 20 − 4 ＝ 16 平方公分！（也可以直接數綠色格子！）',
        visual: { kind: 'grid_geo', w: 5, h: 4, cutW: 2, cutH: 2, defaultView: 'area' },
        inputType: 'number',
        unit: '平方公分',
        answer: 16,
        answerText: '16 平方公分'
      },
      {
        id: 'gm1_7',
        chapter: '文字素養｜靠牆菜園圍籬笆',
        prompt: '農夫有一塊長 8 公尺、寬 5 公尺的長方形菜園，其中一面 8 公尺長的邊靠著牆壁不用圍籬笆，其餘三面要圍木頭籬笆，最少需要幾公尺？',
        hint: '靠牆那邊不用圍！只要把另外三面加起來：寬 5 ＋ 長 8 ＋ 寬 5 ＝ 18 公尺（也可以列成 5 × 2 ＋ 8）！',
        visual: { kind: 'expr_builder', scene: 'wall_garden', nums: ['8', '5', '2'], ops: ['＋', '−', '×', '(', ')'], targetVal: 18 },
        inputType: 'number',
        unit: '公尺',
        answer: 18,
        answerText: '18 公尺（5 ＋ 8 ＋ 5 ＝ 18）'
      }
    ]
  },

  /* =====================================================================
     面積＿高年級：面積大師 Level 2（三角形、平行四邊形、梯形）
     ===================================================================== */
  'geo-high-1': {
    id: 'geo-high-1',
    grade: 'high',
    gradeLabel: '高年級',
    topic: '周長與面積',
    order: 6,
    icon: '📐',
    title: '面積＿高年級｜面積大師 Level 2',
    coverTitle: '面積大師 Level 2！',
    coverDesc: '矩形之外的面積怎麼算呢？\n動手操作三角形、平行四邊形與梯形的割補實驗，拿下面積大師勳章！',
    badgeIcon: '📐',
    badgeName: '面積大師 Level 2 勳章',
    summary: '互動割補實驗：三角形、平行四邊形（破解斜邊陷阱）、梯形與反推高',
    missions: [
      {
        id: 'gh1_1',
        chapter: '🔺 三角形面積',
        prompt: '點點看「✨ 補成長方形看看」！這個底 10 cm、高 6 cm 的三角形，面積是多少平方公分？',
        hint: '三角形面積是等底等高長方形的一半：底 × 高 ÷ 2 ＝ 10 × 6 ÷ 2 ＝ 30！',
        visual: { kind: 'shape_area', shape: 'triangle', base: 10, height: 6, apexRatio: 0.38, rectW: 170, rectH: 92 },
        inputType: 'number',
        unit: '平方公分',
        answer: 30,
        answerText: '30 平方公分'
      },
      {
        id: 'gh1_2',
        chapter: '🔺 鈍角三角形與斜邊陷阱',
        prompt: '這個鈍角三角形的底是 8 cm、外面垂直的高是 5 cm、斜邊是 7 cm。請問面積是多少平方公分？',
        hint: '鈍角三角形的高會落在底邊延長線外！算面積要用垂直的高（5 cm），不要用到斜邊（7 cm）喔：8 × 5 ÷ 2 ＝ 20！',
        visual: { kind: 'shape_area', shape: 'triangle', triType: 'obtuse', base: 8, height: 5, slant: 7 },
        inputType: 'number',
        unit: '平方公分',
        answer: 20,
        answerText: '20 平方公分'
      },
      {
        id: 'gh1_3',
        chapter: '▱ 平行四邊形面積',
        prompt: '按一下「✂️ 剪下左邊移到右邊」！這個底 12 cm、高 5 cm 的平行四邊形，面積是多少平方公分？',
        hint: '剪貼後會變成一個長 12、寬 5 的完整長方形！面積 ＝ 底 × 高 ＝ 12 × 5 ＝ 60！',
        visual: { kind: 'shape_area', shape: 'parallelogram', base: 12, height: 5, slant: 6 },
        inputType: 'number',
        unit: '平方公分',
        answer: 60,
        answerText: '60 平方公分'
      },
      {
        id: 'gh1_4',
        chapter: '⏢ 梯形面積',
        prompt: '按「✨ 倒拼成大平行四邊形」觀察！上底 6 cm、下底 10 cm、高 5 cm 的梯形，面積是多少平方公分？',
        hint: '梯形面積 ＝ (上底 ＋ 下底) × 高 ÷ 2 ＝ (6 + 10) × 5 ÷ 2 ＝ 16 × 5 ÷ 2 ＝ 40！',
        visual: { kind: 'shape_area', shape: 'trapezoid', top: 6, bottom: 10, height: 5 },
        inputType: 'number',
        unit: '平方公分',
        answer: 40,
        answerText: '40 平方公分'
      },
      {
        id: 'gh1_5',
        chapter: '反推直角三角形的高',
        prompt: '一個直角三角形的底是 12 cm，面積是 42 平方公分，請問它的「高」是多少公分？',
        hint: '先補成長方形（42 × 2 ＝ 84 平方公分），再除以底 12：84 ÷ 12 ＝ 7 公分！',
        visual: { kind: 'shape_area', shape: 'triangle', triType: 'right', base: 12, height: '？' },
        inputType: 'number',
        unit: '公分',
        answer: 7,
        answerText: '7 公分'
      },
      {
        id: 'gh1_6',
        chapter: '梯形進階挑戰',
        prompt: '一塊梯形花圃上底 8 公尺、下底 14 公尺、高 6 公尺，面積是多少平方公尺？',
        hint: '(8 + 14) × 6 ÷ 2 ＝ 22 × 6 ÷ 2 ＝ 66 平方公尺！',
        visual: { kind: 'shape_area', shape: 'trapezoid', top: 8, bottom: 14, height: 6 },
        inputType: 'number',
        unit: '平方公尺',
        answer: 66,
        answerText: '66 平方公尺'
      },
      {
        id: 'gh1_7',
        chapter: '文字素養｜公園步道與草地',
        prompt: '公園有一塊底 16 公尺、高 10 公尺的平行四邊形草地，中間開了一條寬 2 公尺、高 10 公尺的筆直石頭步道。剩下的草地面積是多少平方公尺？',
        hint: '把步道扣掉，可以列成 (16 − 2) × 10 ＝ 140，也可以列成 16 × 10 − 2 × 10 ＝ 140 平方公尺！',
        visual: { kind: 'expr_builder', scene: 'park_path', nums: ['16', '10', '2'], ops: ['＋', '−', '×', '÷', '(', ')'], targetVal: 140 },
        inputType: 'number',
        unit: '平方公尺',
        answer: 140,
        answerText: '140 平方公尺（(16 − 2) × 10 ＝ 140）'
      }
    ]
  },

  /* =====================================================================
     高年級：柱體與錐體大百科（柱錐差異、命名、表格規律、圓柱圓錐慢速展開與側面積）
     ===================================================================== */
  'geo-high-2': {
    id: 'geo-high-2',
    grade: 'high',
    gradeLabel: '高年級（5–6 年級）',
    topic: '柱體與錐體',
    order: 7,
    icon: '🏛️',
    title: '高年級｜柱體與錐體大百科',
    coverTitle: '柱體與錐體大百科！',
    coverDesc: '掌握柱體與錐體的差異、命名與頂點／邊／面系統記憶表格，\n慢速觀察圓柱與圓錐側面展開動畫，再算出圓柱側面面積！',
    subtitle: '柱錐差異、命名、頂點邊面表格、圓柱圓錐慢速展開與側面積',
    badgeIcon: '🏛️',
    badgeName: '立體柱錐建築師勳章',
    summary: '認識柱體與錐體差異、由底面形狀命名、用 3D 動畫與表格掌握頂點／邊／面公式、慢速觀察圓柱（長方形）與圓錐（扇形）展開圖，並計算圓柱側面面積',
    missions: [
      {
        id: 'gh2_1',
        chapter: '柱體 vs 錐體的差異',
        prompt: '點上方「🔄 360° 旋轉對照」與「✨ 分開底面與側面」觀察！關於「柱體」和「錐體」的差異，哪一個說法完全正確？',
        hint: '柱體像柱子一樣，有上下 2 個全等的底面、側面是長方形或正方形；錐體頂端尖尖的，只有 1 個底面、側面全部是三角形！',
        visual: { kind: 'prism_pyramid_lab', mode: 'compare' },
        inputType: 'choice',
        choices: [
          { label: '柱體有 2 個全等底面、側面是長方形或正方形；錐體只有 1 個底面、側面是三角形', value: 'right' },
          { label: '柱體只有 1 個底面、側面是三角形；錐體有 2 個全等底面', value: 'swap' },
          { label: '柱體和錐體都有 2 個全等底面，而且側面都是圓形', value: 'wrong' }
        ],
        answer: 'right',
        answerText: '柱體有 2 個全等底面、側面是長方形或正方形；錐體只有 1 個底面、側面是三角形'
      },
      {
        id: 'gh2_2',
        chapter: '立體命名規則：由底面形狀決定！',
        prompt: '柱體和錐體都是依照「底面形狀」來命名的！按「🔍 翻到底面數邊數！」觀察上面這座立體圖形，它的正確名稱是什麼？',
        hint: '先看頂端聚成一個尖尖的頂點（是錐體），再翻到底面數橘色底邊共有 5 條（五邊形）→ 所以叫做「五角錐」！',
        visual: { kind: 'prism_pyramid_lab', mode: 'naming', kindType: 'pyramid', sides: 5 },
        inputType: 'choice',
        choices: [
          { label: '五角錐', value: 'py5' },
          { label: '五角柱', value: 'pr5' },
          { label: '四角錐', value: 'py4' },
          { label: '六角錐', value: 'py6' }
        ],
        answer: 'py5',
        answerText: '五角錐（底面是五邊形 ＋ 側面是三角形聚成一頂點）'
      },
      {
        id: 'gh2_3',
        chapter: '柱體系統記憶：3D 動畫 ＋ 表格實作',
        prompt: '切換上方「五角柱、六角柱」並點「🔴 頂點／🟠 邊數／🟦 面數」觀察規律！把表格裡 5 個「？」空格填完整（柱體：頂點＝底面×2、邊＝底面×3、面＝底面＋2）：',
        hint: '五角柱（底面 5）：頂點 5×2＝10、邊 5×3＝15、面 5＋2＝7；六角柱（底面 6）：頂點 6×2＝12、面 6＋2＝8！',
        visual: {
          kind: 'prism_pyramid_lab',
          mode: 'prism_table',
          rows: [
            { name: '三角柱', n: 3, v: 6, e: 9, f: 5 },
            { name: '四角柱', n: 4, v: 8, e: 12, f: 6 },
            { name: '五角柱', n: 5, v: { key: 'p5v' }, e: { key: 'p5e' }, f: { key: 'p5f' } },
            { name: '六角柱', n: 6, v: { key: 'p6v' }, e: 18, f: { key: 'p6f' } }
          ],
          expected: { p5v: 10, p5e: 15, p5f: 7, p6v: 12, p6f: 8 }
        },
        inputType: 'table_fill',
        answerText: '五角柱（10 頂點、15 邊、7 面）；六角柱（12 頂點、18 邊、8 面）！'
      },
      {
        id: 'gh2_4',
        chapter: '錐體系統記憶：3D 動畫 ＋ 表格實作',
        prompt: '切換上方「五角錐、六角錐」並點「🔴 頂點／🟠 邊數／🟦 面數」觀察規律！把表格裡 5 個「？」空格填完整（錐體：頂點＝底面＋1、邊＝底面×2、面＝底面＋1）：',
        hint: '五角錐（底面 5）：頂點 5＋1＝6、邊 5×2＝10、面 5＋1＝6；六角錐（底面 6）：頂點 6＋1＝7、邊 6×2＝12！',
        visual: {
          kind: 'prism_pyramid_lab',
          mode: 'pyramid_table',
          rows: [
            { name: '三角錐', n: 3, v: 4, e: 6, f: 4 },
            { name: '四角錐', n: 4, v: 5, e: 8, f: 5 },
            { name: '五角錐', n: 5, v: { key: 'y5v' }, e: { key: 'y5e' }, f: { key: 'y5f' } },
            { name: '六角錐', n: 6, v: { key: 'y6v' }, e: { key: 'y6e' }, f: 7 }
          ],
          expected: { y5v: 6, y5e: 10, y5f: 6, y6v: 7, y6e: 12 }
        },
        inputType: 'table_fill',
        answerText: '五角錐（6 頂點、10 邊、6 面）；六角錐（7 頂點、12 邊、7 面）！'
      },
      {
        id: 'gh2_5',
        chapter: '系統公式活用：反推角柱面數',
        prompt: '有一個角柱一共有 24 條邊（提示：柱體的邊數 ＝ 底面邊數 × 3），請問這個角柱一共有幾個「面」？',
        hint: '先反推底面邊數：24 ÷ 3 ＝ 8，所以這是「八角柱」！八角柱的面數 ＝ 底面邊數 ＋ 2 ＝ 8 ＋ 2 ＝ 10 個面！',
        visual: { kind: 'prism_pyramid_lab', mode: 'formula_card' },
        inputType: 'number',
        unit: '個面',
        answer: 10,
        answerText: '10 個面（24 ÷ 3 ＝ 8 為八角柱，面數 ＝ 8 ＋ 2 ＝ 10）'
      },
      {
        id: 'gh2_6',
        chapter: '圓柱側面展開慢速動畫',
        prompt: '按下「✂️ 慢速展開圓柱側面！」仔細看這段慢動作（也可以拖動拉桿反覆看）：圓柱的側面展開後是什麼圖形？紅線標出的「長」剛好等於什麼？',
        hint: '圓柱側面攤平後是一個「長方形」，原本包住底面圓周的那條紅線拉直後，剛好就是長方形的「長 ＝ 底面圓周長」！',
        visual: { kind: 'prism_pyramid_lab', mode: 'cylinder_unfold' },
        inputType: 'choice',
        choices: [
          { label: '長方形；長方形的「長」等於「底面圓周長」', value: 'rect_circ' },
          { label: '三角形；底邊等於「底面半徑」', value: 'tri' },
          { label: '扇形；半徑等於「底面圓周長」', value: 'sector' }
        ],
        answer: 'rect_circ',
        answerText: '長方形；長方形的「長」＝ 底面圓周長（寬 ＝ 柱高）'
      },
      {
        id: 'gh2_7',
        chapter: '圓錐側面展開慢速動畫',
        prompt: '按下「✂️ 慢速展開圓錐側面！」仔細看慢動作：圓錐的側面展開後是什麼圖形？紅線標出的彎彎「弧長」剛好等於什麼？',
        hint: '圓錐側面從頂點剪開攤平後是一個「扇形」，原本緊貼底面圓的紅線邊緣，展開後剛好就是扇形的「弧長 ＝ 底面圓周長」！',
        visual: { kind: 'prism_pyramid_lab', mode: 'cone_unfold' },
        inputType: 'choice',
        choices: [
          { label: '扇形；扇形的「弧長」等於「底面圓周長」', value: 'sector_circ' },
          { label: '長方形；長等於「圓錐高度」', value: 'rect' },
          { label: '正方形；邊長等於「底面直徑」', value: 'sq' }
        ],
        answer: 'sector_circ',
        answerText: '扇形；扇形的「弧長」＝ 底面圓周長'
      },
      {
        id: 'gh2_8',
        chapter: '圓柱側面面積計算①（動畫觀察）',
        prompt: '按「✂️ 慢速展開看長方形面積！」看看：這個圓柱的底面圓周長是 20 公分、柱高是 8 公分，請問圓柱的「側面面積」是多少平方公分？',
        hint: '圓柱側面展開是一個「長 20 公分、寬 8 公分」的長方形，面積 ＝ 底面圓周長 × 柱高 ＝ 20 × 8 ＝ 160 平方公分！',
        visual: { kind: 'prism_pyramid_lab', mode: 'cylinder_area', circumference: 20, height: 8, unit: '公分' },
        inputType: 'number',
        unit: '平方公分',
        answer: 160,
        answerText: '160 平方公分（20 × 8 ＝ 160）'
      },
      {
        id: 'gh2_9',
        chapter: '圓柱側面面積計算②（飲料罐包裝紙）',
        prompt: '飲料罐側面貼滿一整圈不重疊的包裝紙！已知底面圓周長是 31.4 公分、柱高是 10 公分（可按慢速展開觀察），這張側面包裝紙的面積是多少平方公分？',
        hint: '包裝紙展開後就是長 31.4 公分、寬 10 公分的長方形：側面面積 ＝ 31.4 × 10 ＝ 314 平方公分！',
        visual: { kind: 'prism_pyramid_lab', mode: 'cylinder_area', circumference: 31.4, height: 10, unit: '公分' },
        inputType: 'number',
        unit: '平方公分',
        answer: 314,
        answerText: '314 平方公分（31.4 × 10 ＝ 314）'
      }
    ]
  }
});
