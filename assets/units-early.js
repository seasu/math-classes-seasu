/* 可可數學探險學院｜低年級啟蒙數學單元（順序與多少、比長短、10 以內的加減） */
(function (global) {
  'use strict';
  global.MATH_UNITS = global.MATH_UNITS || {};

  /* =====================================================================
     低年級啟蒙 1：順序與多少（數數看、數量配對、排隊序數、比多少、排順序）
     ===================================================================== */
  global.MATH_UNITS['early-low-1'] = {
    id: 'early-low-1',
    grade: 'low',
    gradeLabel: '低年級',
    topic: '數與量',
    order: 1,
    icon: '🔢',
    title: '低年級啟蒙 1｜順序與多少',
    coverTitle: '果園數數與排隊！',
    coverDesc: '一起數蘋果、排隊找小動物、比比誰比較多，\n完成 6 道啟蒙任務就能拿到數數小達人勳章！',
    badgeIcon: '🔢',
    badgeName: '數數順序小達人勳章',
    summary: '數數看、數字與數量配對、左右排順序、一對一比多少',
    missions: [
      {
        id: 'el1_1',
        chapter: '數數看',
        prompt: '果園裡有幾顆紅蘋果？點一點蘋果幫忙數數看！',
        hint: '點每一顆蘋果就會出現 1、2、3… 的小編號，數完總共是 7 顆喔！',
        visual: { kind: 'count_scene', itemIcon: '🍎', count: 7, itemName: '紅蘋果' },
        inputType: 'number',
        unit: '顆',
        answer: 7,
        answerText: '7 顆紅蘋果'
      },
      {
        id: 'el1_2',
        chapter: '數字與數量配對',
        prompt: '小兔要買「6 顆」草莓！請點擊格子，幫牠放進剛剛好 6 顆草莓！',
        hint: '一邊點一邊數：1、2、3、4、5、6，點亮 6 顆草莓再按確認！',
        visual: { kind: 'eggbox', total: 10, cols: 5, shaded: 0, itemIcon: '🍓', clickable: true, hideReadout: true },
        inputType: 'egg_select',
        targetCount: 6,
        answerText: '6 顆草莓'
      },
      {
        id: 'el1_3',
        chapter: '排順序（從左數）',
        prompt: '小動物從「左邊」開始排隊買冰淇淋！請問「🐼 熊貓」排在第幾個？',
        hint: '從最左邊的小兔開始點點看：第 1 是小兔、第 2 是小狗、第 3 是小貓、第 4 是熊貓！',
        visual: {
          kind: 'order_line',
          direction: 'left',
          items: [
            { icon: '🐰', name: '小兔' },
            { icon: '🐶', name: '小狗' },
            { icon: '🐱', name: '小貓' },
            { icon: '🐼', name: '熊貓' },
            { icon: '🦊', name: '狐狸' },
            { icon: '🐥', name: '小雞' }
          ]
        },
        inputType: 'choice',
        choices: [
          { label: '第 2 個', value: '2' },
          { label: '第 3 個', value: '3' },
          { label: '第 4 個', value: '4' },
          { label: '第 5 個', value: '5' }
        ],
        answer: '4',
        answerText: '第 4 個'
      },
      {
        id: 'el1_4',
        chapter: '排順序（從右數）',
        prompt: '換從「右邊」開始數！排在「第 2 個」的小動物是誰？',
        hint: '最右邊第 1 個是小雞 🐥，往左數第 2 個就是狐狸 🦊 喔！',
        visual: {
          kind: 'order_line',
          direction: 'right',
          items: [
            { icon: '🐰', name: '小兔' },
            { icon: '🐶', name: '小狗' },
            { icon: '🐱', name: '小貓' },
            { icon: '🐼', name: '熊貓' },
            { icon: '🦊', name: '狐狸' },
            { icon: '🐥', name: '小雞' }
          ]
        },
        inputType: 'choice',
        choices: [
          { label: '🐥 小雞', value: 'chick' },
          { label: '🦊 狐狸', value: 'fox' },
          { label: '🐼 熊貓', value: 'panda' },
          { label: '🐶 小狗', value: 'dog' }
        ],
        answer: 'fox',
        answerText: '🦊 狐狸'
      },
      {
        id: 'el1_5',
        chapter: '比多少',
        prompt: '紅蘋果和綠梨子，哪一種水果比較多？（可以點「一對一對齊」看看喔！）',
        hint: '按一下「✨ 一對一對齊」，每 1 顆蘋果配 1 顆梨子，會發現綠梨子還多出 2 顆！',
        visual: {
          kind: 'compare_count',
          top: { icon: '🍎', name: '紅蘋果', count: 6 },
          bottom: { icon: '🍐', name: '綠梨子', count: 8 }
        },
        inputType: 'choice',
        choices: [
          { label: '🍎 紅蘋果比較多', value: 'apple' },
          { label: '🍐 綠梨子比較多', value: 'pear' },
          { label: '一樣多', value: 'same' }
        ],
        answer: 'pear',
        answerText: '🍐 綠梨子比較多（8 > 6）'
      },
      {
        id: 'el1_6',
        chapter: '數字排順序',
        prompt: '點點氣球，把「5、2、8、4」從小排到大！排好後哪一個順序才對？',
        hint: '最小的數字是 2，接著是 4、5，最大的是 8，所以是 2 → 4 → 5 → 8！',
        visual: {
          kind: 'order_sort',
          numbers: [5, 2, 8, 4],
          caption: '點氣球照「從小到大」放進排隊格子試試看！'
        },
        inputType: 'choice',
        choices: [
          { label: '2 → 4 → 5 → 8', value: '2458' },
          { label: '2 → 5 → 4 → 8', value: '2548' },
          { label: '4 → 2 → 5 → 8', value: '4258' },
          { label: '8 → 5 → 4 → 2', value: '8542' }
        ],
        answer: '2458',
        answerText: '2 → 4 → 5 → 8'
      },
      {
        id: 'el1_7',
        chapter: '文字素養｜排隊領點心',
        prompt: '小動物們排成一列領餅乾！可可從前面數是第 3 個，可可後面還有 2 隻小動物，請問一共有幾隻小動物在排隊？',
        hint: '從前面數到可可是 3 隻（包含可可自己），再加上後面的 2 隻：3 ＋ 2 ＝ 5 隻喔！',
        visual: { kind: 'expr_builder', nums: ['3', '2', '1'], ops: ['＋', '−'], targetVal: 5 },
        explainVisual: { kind: 'queue_explain', front: 3, behind: 2, frontIcons: ['🐰', '🐶', '🐱'], behindIcons: ['🦊', '🐼'] },
        inputType: 'number',
        unit: '隻',
        answer: 5,
        answerText: '5 隻（前面數到可可 3 隻 ＋ 後面 2 隻）'
      }
    ]
  };

  /* =====================================================================
     低年級啟蒙 2：比長短（不量尺純觀察：起點對齊、捲線圈、彎路、繞圈、對折）
     ===================================================================== */
  global.MATH_UNITS['early-low-2'] = {
    id: 'early-low-2',
    grade: 'low',
    gradeLabel: '低年級',
    topic: '量與觀察',
    order: 2,
    icon: '📐',
    title: '低年級啟蒙 2｜比長短觀察課',
    coverTitle: '眼力大挑戰：比長短！',
    coverDesc: '不用尺也能一眼看出誰比較長！\n觀察捲起來的線圈、彎彎小路和對折紙條，拿走觀察力勳章！',
    badgeIcon: '🔍',
    badgeName: '長短觀察眼力勳章',
    summary: '純觀察比長短：起點對齊、捲線圈與直線、彎路與直路、繞圈與對折',
    missions: [
      {
        id: 'el2_1',
        chapter: '沒對齊起點',
        prompt: '兩支鉛筆沒有對齊左邊喔！仔細看（或點「對齊起點」），哪一支鉛筆比較長？',
        hint: '橘鉛筆只是放得比較右邊！把兩支鉛筆左邊對齊後，會發現藍鉛筆比較長喔！',
        visual: { kind: 'length_compare', scene: 'staggered' },
        inputType: 'choice',
        choices: [
          { label: '🟠 橘色鉛筆比較長', value: 'orange' },
          { label: '🔵 藍色鉛筆比較長', value: 'blue' },
          { label: '兩支一樣長', value: 'same' }
        ],
        answer: 'blue',
        answerText: '🔵 藍色鉛筆比較長'
      },
      {
        id: 'el2_2',
        chapter: '捲線圈 vs 直線',
        prompt: '上面是筆直的紅線，下面是捲成一圈一圈的藍線，兩條左右寬度看起來一樣。拉直後誰比較長？',
        hint: '藍線在同樣的寬度裡捲了好幾個圈圈，一旦拉直就會變得長很多喔！',
        visual: { kind: 'length_compare', scene: 'coil_vs_straight' },
        inputType: 'choice',
        choices: [
          { label: '🔴 筆直的紅線比較長', value: 'straight' },
          { label: '🔵 捲起來的藍線比較長', value: 'coil' },
          { label: '兩條一樣長', value: 'same' }
        ],
        answer: 'coil',
        answerText: '🔵 捲起來的藍線比較長'
      },
      {
        id: 'el2_3',
        chapter: '彎彎小路 vs 直路',
        prompt: '小狗走上面的直路、小貓走下面的彎彎小路，起點和終點都一樣，誰走的路比較長？',
        hint: '起點和終點一樣時，彎來彎去繞遠路一定比走直線更長喔！',
        visual: { kind: 'length_compare', scene: 'zigzag_vs_straight' },
        inputType: 'choice',
        choices: [
          { label: '🐶 小狗的直路比較長', value: 'straight' },
          { label: '🐱 小貓的彎路比較長', value: 'curvy' },
          { label: '兩條路一樣長', value: 'same' }
        ],
        answer: 'curvy',
        answerText: '🐱 小貓的彎路比較長'
      },
      {
        id: 'el2_4',
        chapter: '繞在木棒上的毛線',
        prompt: '兩根一樣粗的木棒上繞了毛線：黃毛線繞 3 圈、綠毛線繞 5 圈。拆開拉直後誰比較長？',
        hint: '木棒一樣粗，繞的圈數越多，毛線拉直後就越長！5 圈比 3 圈長！',
        visual: { kind: 'length_compare', scene: 'wrapped_sticks' },
        inputType: 'choice',
        choices: [
          { label: '🟡 黃毛線（3 圈）比較長', value: 'yellow' },
          { label: '🟢 綠毛線（5 圈）比較長', value: 'green' },
          { label: '兩條一樣長', value: 'same' }
        ],
        answer: 'green',
        answerText: '🟢 綠毛線（5 圈）比較長'
      },
      {
        id: 'el2_5',
        chapter: '對折紙條大觀察',
        prompt: '粉紅紙條攤平放著，紫紙條「對折成兩層」後看起來跟粉紅紙條一樣寬！打開後誰比較長？',
        hint: '紫紙條折成兩層才跟粉紅紙條一樣長，打開攤平會變成原本的 2 倍長喔！',
        visual: { kind: 'length_compare', scene: 'folded_strip' },
        inputType: 'choice',
        choices: [
          { label: '🩷 粉紅紙條比較長', value: 'pink' },
          { label: '💜 紫紙條比較長', value: 'purple' },
          { label: '兩條一樣長', value: 'same' }
        ],
        answer: 'purple',
        answerText: '💜 紫紙條比較長'
      },
      {
        id: 'el2_6',
        chapter: '方格路徑眼力王',
        prompt: '三條彩帶沿著一樣大的方格邊排開，數數看哪一條彩帶「最長」？',
        hint: '紅彩帶佔 4 格邊、黃彩帶佔 5 格邊（橫 3 ＋ 直 2）、藍彩帶佔 3 格邊，所以黃彩帶最長！',
        visual: { kind: 'length_compare', scene: 'grid_paths' },
        inputType: 'choice',
        choices: [
          { label: '🔴 紅彩帶最長', value: 'red' },
          { label: '🟡 黃彩帶最長', value: 'yellow' },
          { label: '🔵 藍彩帶最長', value: 'blue' }
        ],
        answer: 'yellow',
        answerText: '🟡 黃彩帶最長'
      },
      {
        id: 'el2_7',
        chapter: '文字素養｜打結彩帶比長短',
        prompt: '紅彩帶和藍彩帶兩端對齊一樣寬，可是藍彩帶中間打了兩個大蝴蝶結，紅彩帶拉得直直的。把蝴蝶結全部解開拉直後，哪一條彩帶其實比較長？',
        hint: '打蝴蝶結會藏住很多彩帶喔！解開拉直後，原本打結的藍彩帶會比紅彩帶更長！',
        visual: { kind: 'story_scene', scene: 'ribbon_knot' },
        inputType: 'choice',
        choices: [
          { label: '🔴 紅彩帶比較長', value: 'red' },
          { label: '🔵 藍彩帶比較長', value: 'blue' },
          { label: '一樣長', value: 'same' }
        ],
        answer: 'blue',
        answerText: '🔵 藍彩帶比較長（蝴蝶結藏住了更多長度！）'
      }
    ]
  };

  /* =====================================================================
     低年級啟蒙 3：10 以內的加減（數字分合、湊 10、雙色加法、拿走減法）
     ===================================================================== */
  global.MATH_UNITS['early-low-3'] = {
    id: 'early-low-3',
    grade: 'low',
    gradeLabel: '低年級',
    topic: '數與計算',
    order: 3,
    icon: '🍎',
    title: '低年級啟蒙 3｜10 以內的加減',
    coverTitle: '10 以內分合與加減！',
    coverDesc: '玩玩看數字分合樹、十格盤合起來與拿走，\n輕鬆學會 10 以內加減法，帶走加減小勇士勳章！',
    badgeIcon: '🍎',
    badgeName: '10 以內加減勇士勳章',
    summary: '數字分合樹、10 的好朋友、雙色十格盤加法與互動劃掉減法',
    missions: [
      {
        id: 'el3_1',
        chapter: '數字分合樹',
        prompt: '6 顆蘋果可以分成左邊 2 顆，和右邊「幾顆」？',
        hint: '共有 6 顆蘋果，扣掉左邊的 2 顆，右邊還有 4 顆（2 和 4 合起來是 6）！',
        visual: { kind: 'number_bond', total: 6, left: 2, itemIcon: '🍎' },
        inputType: 'number',
        unit: '顆',
        answer: 4,
        answerText: '4 顆（6 分成 2 和 4）'
      },
      {
        id: 'el3_2',
        chapter: '10 的好朋友',
        prompt: '10 顆星星可以分成 7 顆和「幾顆」？',
        hint: '看看十格盤：已經有 7 顆黃星星，還空著 3 格，所以 7 和 3 合起來是 10！',
        visual: { kind: 'number_bond', total: 10, left: 7, itemIcon: '⭐' },
        inputType: 'number',
        unit: '顆',
        answer: 3,
        answerText: '3 顆（7 和 3 合起來是 10）'
      },
      {
        id: 'el3_3',
        chapter: '合起來是多少',
        prompt: '草地上原本有 4 隻小橘雞，又跑來 3 隻小藍鳥，現在一共有幾隻？',
        hint: '從 4 接著往上數 3 個：5、6、7，所以 4 ＋ 3 ＝ 7 隻！',
        visual: {
          kind: 'ten_frame_op',
          op: 'add',
          baseCount: 4,
          addCount: 3,
          baseLabel: '原本 4 隻',
          addLabel: '又來 3 隻',
          interactive: false
        },
        inputType: 'number',
        unit: '隻',
        answer: 7,
        answerText: '7 隻（4 ＋ 3 ＝ 7）'
      },
      {
        id: 'el3_4',
        chapter: '動手放放看加法',
        prompt: '盤子裡已經有 5 顆橘子，再放進 4 顆，一共有幾顆？（可以點空格放放看！）',
        hint: '上面一排剛好 5 顆，下面再放 4 顆，合起來一共是 9 顆（5 ＋ 4 ＝ 9）！',
        visual: {
          kind: 'ten_frame_op',
          op: 'add',
          baseCount: 5,
          addCount: 0,
          targetAdd: 4,
          baseLabel: '原本 5 顆',
          addLabel: '再放進',
          interactive: true
        },
        inputType: 'number',
        unit: '顆',
        answer: 9,
        answerText: '9 顆（5 ＋ 4 ＝ 9）'
      },
      {
        id: 'el3_5',
        chapter: '拿走剩下幾個',
        prompt: '樹上有 8 顆蘋果，掉下來 3 顆，樹上還剩下幾顆蘋果？',
        hint: '8 顆蘋果去掉紅框劃掉的 3 顆，數數看綠色的還剩下 5 顆（8 − 3 ＝ 5）！',
        visual: {
          kind: 'ten_frame_op',
          op: 'sub',
          totalCount: 8,
          removeCount: 3,
          remainLabel: '樹上剩下的',
          removeLabel: '掉下來 3 顆',
          interactive: false
        },
        inputType: 'number',
        unit: '顆',
        answer: 5,
        answerText: '5 顆（8 − 3 ＝ 5）'
      },
      {
        id: 'el3_6',
        chapter: '互動劃掉減法',
        prompt: '可可有 9 塊餅乾，分給好朋友 4 塊，可可還剩下幾塊？（點餅乾劃掉 4 塊試試看！）',
        hint: '從 9 塊餅乾點掉 4 塊，剩下的數數看剛好是 5 塊（9 − 4 ＝ 5）！',
        visual: {
          kind: 'ten_frame_op',
          op: 'sub',
          totalCount: 9,
          removeCount: 0,
          targetRemove: 4,
          remainLabel: '剩下的餅乾',
          removeLabel: '分給朋友',
          interactive: true
        },
        inputType: 'number',
        unit: '塊',
        answer: 5,
        answerText: '5 塊（9 − 4 ＝ 5）'
      }
    ]
  };

  /* =====================================================================
     低年級第 4 單元：30 以內的加減（錢幣引導進位與借位）
     ===================================================================== */
  global.MATH_UNITS['early-low-4'] = {
    id: 'early-low-4',
    grade: 'low',
    gradeLabel: '低年級',
    topic: '30以內加減',
    order: 4,
    icon: '🪙',
    title: '低年級｜30 以內的加減',
    coverTitle: '30 以內的加減',
    coverDesc: '用 10 元和 1 元錢幣，動手換錢玩出進位與借位！',
    subtitle: '用 10 元和 1 元錢幣玩出進位與借位！',
    badgeIcon: '💰',
    badgeName: '錢幣小管家勳章',
    summary: '用 10 元與 1 元硬幣體驗二位數加減、滿十換 10 元進位與 10 元換 10 個 1 元借位。',
    missions: [
      {
        id: 'el4_1',
        chapter: '十元與一元合起來',
        prompt: '可可有 13 元，媽媽又給 4 元，現在一共有幾元？',
        hint: '1 個 10 元不變，1 元有 3 個再加 4 個是 7 個，合起來是 17 元！',
        visual: { kind: 'coin_calc', op: 'add', a: 13, b: 4 },
        inputType: 'number',
        unit: '元',
        answer: 17,
        answerText: '17 元（13 ＋ 4 ＝ 17）'
      },
      {
        id: 'el4_2',
        chapter: '滿十換十元（進位）',
        prompt: '錢包有 17 元，再存進 5 元，一共有幾元？',
        hint: '7 個 1 元加 5 個 1 元有 12 個，10 個換成 1 個 10 元後，變成 2 個 10 元和 2 個 1 元＝ 22 元！',
        visual: { kind: 'coin_calc', op: 'add', a: 17, b: 5 },
        inputType: 'number',
        unit: '元',
        answer: 22,
        answerText: '22 元（17 ＋ 5 ＝ 22）'
      },
      {
        id: 'el4_3',
        chapter: '兩隻撲滿合起來',
        prompt: '左邊撲滿有 12 元，右邊有 15 元，合起來有幾元？',
        hint: '十元區有 1＋1＝2 個 10 元，一元區有 2＋5＝7 個 1 元，合起來是 27 元！',
        visual: { kind: 'coin_calc', op: 'add', a: 12, b: 15 },
        inputType: 'number',
        unit: '元',
        answer: 27,
        answerText: '27 元（12 ＋ 15 ＝ 27）'
      },
      {
        id: 'el4_4',
        chapter: '二位數進位變三十',
        prompt: '存錢筒原有 14 元，再放進 16 元，現在一共有幾元？',
        hint: '4 個 1 元加 6 個 1 元剛好滿 10 個，換成 1 個 10 元，十元區共有 3 個 10 元＝ 30 元！',
        visual: { kind: 'coin_calc', op: 'add', a: 14, b: 16 },
        inputType: 'number',
        unit: '元',
        answer: 30,
        answerText: '30 元（14 ＋ 16 ＝ 30）'
      },
      {
        id: 'el4_5',
        chapter: '十元換開來（借位）',
        prompt: '可可有 23 元，買點心花了 6 元，還剩下幾元？',
        hint: '1 元只有 3 個不夠付 6 元，先拿 1 個 10 元換成 10 個 1 元，變成 1 個 10 元和 13 個 1 元，付掉 6 元剩 17 元！',
        visual: { kind: 'coin_calc', op: 'sub', a: 23, b: 6 },
        inputType: 'number',
        unit: '元',
        answer: 17,
        answerText: '17 元（23 − 6 ＝ 17）'
      },
      {
        id: 'el4_6',
        chapter: '二位數借位買禮物',
        prompt: '可可有 30 元，買故事書花了 14 元，還剩下幾元？（先借 10 元換開再付錢！）',
        hint: '3 個 10 元先換 1 個成 10 個 1 元，付掉 1 個 10 元和 4 個 1 元，剩下 1 個 10 元和 6 個 1 元＝ 16 元！',
        visual: { kind: 'coin_calc', op: 'sub', a: 30, b: 14 },
        inputType: 'number',
        unit: '元',
        answer: 16,
        answerText: '16 元（30 − 14 ＝ 16）'
      }
    ]
  };

  /* =====================================================================
     低年級第 5 單元：認識時間與一天（24 小時日夜軸、上午中午下午、整點半點與作息）
     ===================================================================== */
  global.MATH_UNITS['early-low-5'] = {
    id: 'early-low-5',
    grade: 'low',
    gradeLabel: '低年級',
    topic: '認識時間',
    order: 5,
    icon: '⏰',
    title: '低年級｜認識時間與一天',
    coverTitle: '認識時間與一天',
    coverDesc: '先排時間長短順序，再看太陽月亮升落，\n最後自己動手擺放時鐘短針與長針！',
    subtitle: '排時間長短、一天作息與動手擺指針！',
    badgeIcon: '⏰',
    badgeName: '小小時間管理員勳章',
    summary: '先比較生活事件的時間長短順序，再認識 24 小時日夜與整點半點，最後親手在時鐘上擺放短針和長針！',
    missions: [
      {
        id: 'el5_dur_1',
        chapter: '時間長短排一排（暖身）',
        prompt: '先來暖身！把「喝水、洗澡、晚上睡覺」由花費時間「最短 → 最長」排好順序！',
        hint: '喝一口水只要幾秒鐘最短；洗澡大概要十幾分鐘；晚上睡覺要睡好幾個小時最長喔！',
        visual: {
          kind: 'time_duration_order',
          items: [
            { id: 'bath',  art: 'bath',  label: '洗泡泡澡', rank: 2, durationNote: '約 15 分鐘' },
            { id: 'sleep', art: 'sleep', label: '晚上睡覺', rank: 3, durationNote: '約 9 小時' },
            { id: 'drink', art: 'drink', label: '喝一杯水', rank: 1, durationNote: '約幾秒鐘' }
          ]
        },
        inputType: 'time_order',
        answerText: '喝一杯水 ➔ 洗泡泡澡 ➔ 晚上睡覺'
      },
      {
        id: 'el5_dur_2',
        chapter: '一天活動比長短（4 張）',
        prompt: '挑戰 4 張卡！把「洗手、下課玩溜滑梯、上一節課、晚上睡覺」從最短排到最長！',
        hint: '洗手不到一分鐘最短；下課休息 10 分鐘；上一節課要 40 分鐘；晚上睡覺最長喔！',
        visual: {
          kind: 'time_duration_order',
          items: [
            { id: 'class',  art: 'class',  label: '上一節課', rank: 3, durationNote: '約 40 分鐘' },
            { id: 'wash',   art: 'wash',   label: '搓泡泡洗手', rank: 1, durationNote: '約半分鐘' },
            { id: 'sleep',  art: 'sleep',  label: '晚上睡覺', rank: 4, durationNote: '約 9 小時' },
            { id: 'recess', art: 'recess', label: '下課玩溜滑梯', rank: 2, durationNote: '約 10 分鐘' }
          ]
        },
        inputType: 'time_order',
        answerText: '搓泡泡洗手 ➔ 下課玩溜滑梯 ➔ 上一節課 ➔ 晚上睡覺'
      },
      {
        id: 'el5_1',
        chapter: '認識「上午」的秘密',
        prompt: '拖拉時間軸或按「播放一天」看看！「半夜、凌晨、清晨、日出、早上」全都是在哪一個大時段裡？',
        hint: '從半夜 0 時一直到中午 12 時之前，雖然天還沒亮，但半夜、凌晨、清晨、日出和早上全都屬於「上午」喔！',
        visual: { kind: 'time_day_cycle', initialHour: 4.5, interactive: true },
        inputType: 'choice',
        choices: [
          { label: '☀️ 上午', value: 'am' },
          { label: '🌞 中午', value: 'noon' },
          { label: '🌙 下午', value: 'pm' },
          { label: '只有白天才算', value: 'day' }
        ],
        answer: 'am',
        answerText: '上午（包含半夜、凌晨、清晨、日出、早上）'
      },
      {
        id: 'el5_2',
        chapter: '白天與天黑跨時段',
        prompt: '看時間軸上下兩條色帶！下午包含了「午後、下午、傍晚、日落、晚上、深夜」。下面哪一句話說得最對？',
        hint: '看兩條色帶重疊的地方：白天（6~18 時）跨了上午和下午，天黑（18~6 時）也跨了下午和上午喔！',
        visual: { kind: 'time_day_cycle', initialHour: 18, interactive: true },
        inputType: 'choice',
        choices: [
          { label: '上午全部都是白天', value: 'a' },
          { label: '下午全部都是天黑', value: 'b' },
          { label: '白天和天黑，都跨了上午和下午', value: 'c' },
          { label: '半夜和凌晨屬於下午', value: 'd' }
        ],
        answer: 'c',
        answerText: '白天和天黑，都跨了上午和下午'
      },
      {
        id: 'el5_3',
        chapter: '整點報讀：起床刷牙',
        prompt: '太陽升起來了，可可要起床刷牙！看時鐘，短針指著 7、長針指著 12，現在是上午幾點鐘？',
        hint: '長針指著 12 就是整點，短針指著 7，所以現在是上午 7 點整喔！',
        visual: { kind: 'time_day_cycle', initialHour: 7, interactive: false, hideClockText: true },
        inputType: 'number',
        unit: '點鐘',
        answer: 7,
        answerText: '上午 7 點整（起床刷牙時間）'
      },
      {
        id: 'el5_4',
        chapter: '中午 12 點吃午餐',
        prompt: '太陽公公爬到天空正中央，短針和長針都指著 12！這是「中午 12 點」，小朋友通常在做什麼？',
        hint: '中午 12 點正好是一天的正中間，太陽高高掛，是大家吃熱騰騰午餐的時候！',
        visual: { kind: 'time_day_cycle', initialHour: 12, interactive: false, hideClockText: true },
        inputType: 'choice',
        choices: [
          { label: '🥪 吃營養早餐', value: 'a' },
          { label: '🍱 吃熱騰騰的午餐', value: 'b' },
          { label: '🍪 吃下午點心', value: 'c' },
          { label: '🛌 上床睡覺', value: 'd' }
        ],
        answer: 'b',
        answerText: '🍱 吃熱騰騰的午餐（中午 12 點）'
      },
      {
        id: 'el5_5',
        chapter: '半點報讀：下午點心',
        prompt: '放學吃下午點心囉！看時鐘：長針指著 6，短針在 4 和 5 的中間，現在是下午幾點幾分？',
        hint: '長針指著 6 就是「半點」，短針剛走過 4 還沒到 5，所以是下午 4 點半喔！',
        visual: { kind: 'time_day_cycle', initialHour: 16.5, interactive: false, hideClockText: true },
        inputType: 'choice',
        choices: [
          { label: '下午 4 點整', value: 'a' },
          { label: '下午 4 點半', value: 'b' },
          { label: '下午 5 點半', value: 'c' },
          { label: '下午 6 點整', value: 'd' }
        ],
        answer: 'b',
        answerText: '下午 4 點半（長針指 6、短針在 4 和 5 中間）'
      },
      {
        id: 'el5_6',
        chapter: '傍晚、晚餐與睡覺',
        prompt: '可以拖拉時間軸看看傍晚寫功課、吃晚餐和晚上！天黑了，時鐘指著晚上 9 點，小學生最適合做什麼？',
        hint: '晚上 9 點屬於下午的晚上時段，天空已經黑了、星星月亮都出來了，是刷牙上床睡覺的好時間！',
        visual: { kind: 'time_day_cycle', initialHour: 21, interactive: true },
        inputType: 'choice',
        choices: [
          { label: '🥪 起床吃營養早餐', value: 'a' },
          { label: '🎒 背書包去上學', value: 'b' },
          { label: '🛌 刷牙上床睡覺', value: 'c' },
          { label: '🍱 吃午餐和午休', value: 'd' }
        ],
        answer: 'c',
        answerText: '🛌 刷牙上床睡覺（晚上 9 點）'
      },
      {
        id: 'el5_clk_1',
        chapter: '動手擺指針：整點 3 點鐘',
        prompt: '換你當小時鐘師傅！請把「短針（紅）」和「長針（藍）」擺成「下午 3 點整（3:00）」！',
        hint: '整點口訣：長針（藍）指著 12，幾點鐘就把短針（紅）指準那個數字（3）！',
        visual: {
          kind: 'clock_hands_place',
          targetLabel: '3:00（3 點整）',
          targetHourPos: 3,
          targetMinutePos: 12
        },
        inputType: 'clock_place',
        answerText: '短針指 3、長針指 12（3:00）'
      },
      {
        id: 'el5_clk_2',
        chapter: '動手擺指針：半點 9 點半',
        prompt: '進階挑戰！請在時鐘上擺出「晚上 9 點半（9:30）」！注意半點時短針會走到哪裡喔！',
        hint: '半點口訣：長針（藍）指著 6，短針（紅）會走到 9 和 10 的正中間（橘色圓點）喔！',
        visual: {
          kind: 'clock_hands_place',
          targetLabel: '9:30（9 點半）',
          targetHourPos: 9.5,
          targetMinutePos: 6
        },
        inputType: 'clock_place',
        answerText: '短針在 9 和 10 中間、長針指 6（9:30）'
      },
      {
        id: 'el5_clk_3',
        chapter: '動手擺指針：半點 6 點半',
        prompt: '最後一關！請在時鐘上擺出「6 點半（6:30）」吃晚餐時間！小心長針和短針很靠近喔！',
        hint: '長針（藍）指著 6，短針（紅）走過 6 一半，要停在 6 和 7 的正中間！',
        visual: {
          kind: 'clock_hands_place',
          targetLabel: '6:30（6 點半）',
          targetHourPos: 6.5,
          targetMinutePos: 6
        },
        inputType: 'clock_place',
        answerText: '短針在 6 和 7 中間、長針指 6（6:30）'
      }
    ]
  };
})(window);
