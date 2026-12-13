/* 分數全系列 6 個單元（低年級 1、低年級 2 烘焙屋、中年級 1、中年級 2、高年級 1、高年級 2） */
window.MATH_UNITS = window.MATH_UNITS || {};

Object.assign(window.MATH_UNITS, {
  /* =====================================================================
     分數＿低年級 1：分數探險樂園（平分概念、蛋糕平分、雞蛋農場、比大小）
     ===================================================================== */
  'frac-low-1': {
    id: 'frac-low-1',
    grade: 'low',
    gradeLabel: '低年級',
    topic: '分數',
    order: 1,
    icon: '🍕',
    title: '分數＿低年級 1｜分數探險樂園',
    coverTitle: '分數探險樂園！',
    coverDesc: '歡迎來到蛋糕店與雞蛋農場！\n學會「平分」與認識分數，就能獲得分數探險家勳章喔！',
    badgeIcon: '🍕',
    badgeName: '分數探險家勳章',
    summary: '平分概念、認識 1/2 與 1/4、雞蛋盒分數、同分母比大小',
    missions: [
      {
        id: 'fl1_1',
        chapter: '蛋糕平分概念',
        prompt: '看看這個切成 3 塊的蛋糕，塗橘色的那一塊可以叫做「1/3 個蛋糕」嗎？',
        hint: '分數最重要的規則是「平分」（每一份都要一樣大）！這 3 塊大小不一樣，所以不能用 1/3 表示喔。',
        visual: { kind: 'pie', unequal: true, clickable: false },
        inputType: 'choice',
        choices: [
          { label: '可以，因為分成 3 塊', value: 'yes' },
          { label: '不可以，因為沒有平分（每塊大小不同）', value: 'no' }
        ],
        answer: 'no',
        answerText: '不可以，因為沒有平分'
      },
      {
        id: 'fl1_2',
        chapter: '蛋糕平分操作',
        prompt: '請先按「平分成 2 份」，再點擊蛋糕，拿取 1/2 個蛋糕！',
        hint: '平分成 2 份後，點亮其中 1 塊就是 1/2（二分之一）個蛋糕！',
        visual: { kind: 'pie', den: 1, shaded: 0, cutOptions: [1, 2, 4], clickable: true, fillColor: '#F59E0B' },
        inputType: 'pie_select',
        targetDen: 2,
        targetNum: 1,
        answerText: '1/2 個蛋糕'
      },
      {
        id: 'fl1_3',
        chapter: '蛋糕平分操作',
        prompt: '把蛋糕「平分成 4 份」後，點擊拿取 3/4 個蛋糕！',
        hint: '分母 4 代表平分成 4 份，分子 3 代表點選其中的 3 塊！',
        visual: { kind: 'pie', den: 4, shaded: 0, cutOptions: [2, 4], clickable: true, fillColor: '#FB923C' },
        inputType: 'pie_select',
        targetDen: 4,
        targetNum: 3,
        answerText: '3/4 個蛋糕'
      },
      {
        id: 'fl1_4',
        chapter: '雞蛋農場',
        prompt: '一盒雞蛋共有 6 顆。媽媽做早餐拿走了 2 顆，請點擊盒裡 2 顆蛋，拿走的是幾分之幾盒？',
        hint: '一盒平分成 6 顆，拿走 2 顆就是「6 分之 2」盒！',
        visual: { kind: 'eggbox', total: 6, cols: 3, shaded: 2, itemIcon: '🥚', clickable: true, hideReadout: true },
        inputType: 'choice',
        choices: [
          { label: '2/6 盒', value: '2/6' },
          { label: '4/6 盒', value: '4/6' },
          { label: '1/2 盒', value: '1/2' },
          { label: '2/4 盒', value: '2/4' }
        ],
        answer: '2/6',
        answerText: '2/6 盒'
      },
      {
        id: 'fl1_5',
        chapter: '班級應用',
        prompt: '一盒彩色筆有 8 枝，可可用了其中的 5 枝。請問還「剩下」幾分之幾盒沒有用？',
        hint: '先用點亮看看：總共 8 枝，用了 5 枝，還剩下 8 − 5 = 3 枝，也就是 3/8 盒！',
        visual: { kind: 'eggbox', total: 8, cols: 4, shaded: 5, itemIcon: '🖍️', clickable: true, hideReadout: true },
        inputType: 'fraction',
        answer: '3/8',
        answerText: '3/8 盒'
      },
      {
        id: 'fl1_6',
        chapter: '比大小挑戰',
        prompt: '同樣大的兩條巧克力，可可吃了 1/2 條，小兔吃了 1/4 條。先塗一塗，再比比看誰吃得多？',
        hint: '看看兩條分數條！同樣 1 條巧克力，平分成 2 份的 1 份，會比平分成 4 份的 1 份更大塊喔！',
        visual: {
          kind: 'bar_compare',
          interactive: true,
          caption: '先分別點格子塗出 1/2 條和 1/4 條，再比比看誰吃得多！',
          bars: [
            { label: '🐱 可可（請塗 1/2 條）', num: 1, den: 2, color: '#F59E0B' },
            { label: '🐰 小兔（請塗 1/4 條）', num: 1, den: 4, color: '#0EA5E9' }
          ]
        },
        inputType: 'choice',
        choices: [
          { label: '🐱 可可（1/2 條比較多）', value: 'bear' },
          { label: '🐰 小兔（1/4 條比較多）', value: 'rabbit' },
          { label: '一樣多', value: 'same' }
        ],
        answer: 'bear',
        answerText: '可可（1/2 > 1/4）'
      }
    ]
  },

  /* =====================================================================
     分數＿低年級 2(音效版)：可可烘焙屋開張！（點單接案互動版）
     ===================================================================== */
  'frac-low-2': {
    id: 'frac-low-2',
    grade: 'low',
    gradeLabel: '低年級',
    topic: '分數',
    order: 2,
    icon: '🧁',
    title: '分數＿低年級 2｜可可烘焙屋開張！',
    coverTitle: '可可烘焙屋開張！',
    coverDesc: '這是一個適合低年級的分數冒險。\n幫可可店長完成烘焙訂單，就能獲得分數大師勳章喔！',
    badgeIcon: '🧁',
    badgeName: '烘焙分數大師勳章',
    summary: '互動點擊烘焙訂單、認識 1/3・3/4・5/8 與湊滿 1 個蛋糕',
    missions: [
      {
        id: 'fl2_1',
        chapter: '訂單 1｜草莓鮮奶油派',
        prompt: '第一位客人點了「1/3 個草莓派」！請在平分成 3 份的派上點擊選取 1/3。',
        hint: '分母是 3、分子是 1，點亮其中 1 塊草莓派就可以出餐囉！',
        visual: { kind: 'pie', den: 3, shaded: 0, clickable: true, fillColor: '#FB7185', baseColor: '#FFE4E6' },
        inputType: 'pie_select',
        targetDen: 3,
        targetNum: 1,
        answerText: '1/3 個草莓派'
      },
      {
        id: 'fl2_2',
        chapter: '訂單 2｜蜂蜜起司蛋糕',
        prompt: '第二位客人點了「2/4 個起司蛋糕」！請點擊蛋糕塊裝盒出貨。',
        hint: '平分成 4 塊，點擊其中的 2 塊就是 2/4 個蛋糕！',
        visual: { kind: 'pie', den: 4, shaded: 0, clickable: true, fillColor: '#F59E0B', baseColor: '#FEF3C7' },
        inputType: 'pie_select',
        targetDen: 4,
        targetNum: 2,
        answerText: '2/4 個起司蛋糕'
      },
      {
        id: 'fl2_3',
        chapter: '訂單 3｜綜合水果披薩',
        prompt: '派對訂單來了！客人要「5/8 個水果披薩」，請點亮正確的塊數！',
        hint: '平分成 8 塊的披薩，數 5 塊點亮就是 5/8 個！',
        visual: { kind: 'pie', den: 8, shaded: 0, clickable: true, fillColor: '#EA580C', baseColor: '#FFEDD5' },
        inputType: 'pie_select',
        targetDen: 8,
        targetNum: 5,
        answerText: '5/8 個水果披薩'
      },
      {
        id: 'fl2_4',
        chapter: '訂單 4｜杯子蛋糕禮盒',
        prompt: '一盒杯子蛋糕有 6 個，客人要買「4/6 盒」，請點擊放入 4 個杯子蛋糕！',
        hint: '一盒共 6 格，點擊亮起 4 個杯子蛋糕就剛好是 4/6 盒！',
        visual: { kind: 'eggbox', total: 6, cols: 3, shaded: 0, itemIcon: '🧁', clickable: true },
        inputType: 'egg_select',
        targetCount: 4,
        answerText: '4/6 盒杯子蛋糕'
      },
      {
        id: 'fl2_5',
        chapter: '訂單 5｜湊成完整的 1 個蛋糕',
        prompt: '烤盤上已經有 3/6 個抹茶蛋糕，還要再放「幾分之幾」個，才會剛好湊成完整的 1 個蛋糕？',
        hint: '完整 1 個蛋糕是 6/6！現在已經有 3 塊，還差 6 − 3 = 3 塊，也就是 3/6 個喔！',
        visual: { kind: 'pie', den: 6, shaded: 3, baseShaded: 3, clickable: true, fillColor: '#10B981', addColor: '#F59E0B', baseColor: '#ECFDF5', baseLabel: '原本 3/6', addLabel: '再放入', hideReadout: true },
        inputType: 'fraction',
        answer: '3/6',
        answerText: '3/6 個蛋糕'
      },
      {
        id: 'fl2_6',
        chapter: '訂單 6｜店長比一比',
        prompt: '小貓買了 3/5 條吐司，小狗買了 4/5 條吐司。先塗一塗，再比比看誰買得多？',
        hint: '分母都是 5（每份一樣大），只要比分子：4 份比 3 份多！',
        visual: {
          kind: 'bar_compare',
          interactive: true,
          caption: '先分別點格子塗出 3/5 條和 4/5 條，再比比看誰買得多！',
          bars: [
            { label: '🐱 小貓（請塗 3/5 條）', num: 3, den: 5, color: '#F59E0B' },
            { label: '🐶 小狗（請塗 4/5 條）', num: 4, den: 5, color: '#10B981' }
          ]
        },
        inputType: 'choice',
        choices: [
          { label: '🐱 小貓（3/5 條）', value: 'cat' },
          { label: '🐶 小狗（4/5 條）', value: 'dog' }
        ],
        answer: 'dog',
        answerText: '小狗（4/5 > 3/5）'
      }
    ]
  },

  /* =====================================================================
     分數＿中年級 1：真分數、假分數與帶分數轉換
     ===================================================================== */
  'frac-mid-1': {
    id: 'frac-mid-1',
    grade: 'mid',
    gradeLabel: '中年級',
    topic: '分數',
    order: 2,
    icon: '🍰',
    title: '分數＿中年級 1｜假分數與帶分數變身',
    coverTitle: '分數變身工坊！',
    coverDesc: '認識真分數、假分數與帶分數，\n學會它們之間的互換魔法，就能獲得分數變身勳章喔！',
    badgeIcon: '🍰',
    badgeName: '分數變身勳章',
    summary: '辨認真/假/帶分數、假分數與帶分數互換、分數大小比較',
    missions: [
      {
        id: 'fm1_1',
        chapter: '分數分類',
        prompt: '下面哪一個分數是「假分數」（分子大於或等於分母）？',
        hint: '真分數的分子比分母小；假分數的分子會「大於或等於」分母，例如 5/4 或 4/4！',
        visual: { kind: 'mixed_pie', num: 7, den: 4, hideAnswer: true, caption: '假分數示範：分子大於或等於分母時，會滿 1 個完整的圓以上喔！' },
        inputType: 'choice',
        choices: [
          { label: '3/4', value: '3/4' },
          { label: '5/4', value: '5/4' },
          { label: '1/2', value: '1/2' },
          { label: '2/5', value: '2/5' }
        ],
        answer: '5/4',
        answerText: '5/4'
      },
      {
        id: 'fm1_2',
        chapter: '假分數變帶分數',
        prompt: '圖上有 7/4 個披薩，換成帶分數是「1 又幾分之幾」？請填入分數部分。',
        hint: '點點「看完整圓」按鈕！7 ÷ 4 = 1 餘 3，所以是 1 個完整披薩再加 3/4 個！',
        visual: { kind: 'mixed_pie', num: 7, den: 4, hideAnswer: true },
        inputType: 'fraction',
        answer: '3/4',
        answerText: '1 又 3/4（分數部分為 3/4）'
      },
      {
        id: 'fm1_3',
        chapter: '假分數變整數',
        prompt: '每盒鳳梨酥有 4 塊，可可買了 12/4 盒，也就是剛好幾個完整的盒子？',
        hint: '12 塊每 4 塊裝成 1 盒：12 ÷ 4 = ？',
        visual: { kind: 'mixed_pie', num: 12, den: 4, hideAnswer: true },
        inputType: 'number',
        unit: '盒',
        answer: 3,
        answerText: '3 盒'
      },
      {
        id: 'fm1_4',
        chapter: '假分數變帶分數',
        prompt: '把假分數 11/3 換成帶分數，整數部分會是多少？（11/3 ＝ □ 又 2/3）',
        hint: '算算看 11 裡面有幾個 3：11 ÷ 3 = 3 餘 2，所以是 3 又 2/3！',
        visual: { kind: 'mixed_pie', num: 11, den: 3, hideAnswer: true },
        inputType: 'number',
        answer: 3,
        answerText: '3（3 又 2/3）'
      },
      {
        id: 'fm1_5',
        chapter: '帶分數變假分數',
        prompt: '把帶分數「2 又 1/4」換成假分數是多少？',
        hint: '2 個完整圓各有 4 塊（2 × 4 = 8 塊），再加上剩下的 1 塊，總共是 9 塊 1/4 ＝ 9/4！',
        visual: { kind: 'mixed_pie', num: 9, den: 4, hideAnswer: true },
        inputType: 'fraction',
        answer: '9/4',
        answerText: '9/4'
      },
      {
        id: 'fm1_6',
        chapter: '分數比大小',
        prompt: '比比看，9/4 和 2 又 3/4 哪一個比較大？',
        hint: '先把 9/4 換成帶分數：9 ÷ 4 = 2 餘 1 → 2 又 1/4。再跟 2 又 3/4 比大小就一目了然！',
        visual: {
          kind: 'mixed_pie_compare',
          caption: '點圓餅上的小塊（或用按鈕）分別塗出兩個分數，再上下對齊比比看！',
          items: [
            { label: '9/4', den: 4, piesCount: 3, target: 9, shaded: 0, displayMode: 'improper', color: '#F59E0B', baseColor: '#FEF3C7' },
            { label: '2 又 3/4', den: 4, piesCount: 3, target: 11, shaded: 0, displayMode: 'mixed', color: '#0EA5E9', baseColor: '#E0F2FE' }
          ]
        },
        inputType: 'choice',
        choices: [
          { label: '9/4 比較大', value: '9/4' },
          { label: '2 又 3/4 比較大', value: '2_3/4' },
          { label: '一樣大', value: 'equal' }
        ],
        answer: '2_3/4',
        answerText: '2 又 3/4（因為 9/4 = 2 又 1/4）'
      },
      {
        id: 'fm1_7',
        chapter: '文字素養｜園遊會披薩分裝',
        prompt: '園遊會每個大披薩平分成 6 片，班上同學一共吃了 17 片披薩。請問大家一共吃了「幾個又幾分之幾個」披薩？',
        hint: '17 ÷ 6 ＝ 2 餘 5！代表吃了 2 個完整的披薩，還多吃了 5/6 個，也就是「2 又 5/6 個」！',
        visual: { kind: 'story_scene', scene: 'pizza_17' },
        inputType: 'choice',
        choices: [
          { label: '2 又 3/6 個', value: 'a' },
          { label: '2 又 5/6 個', value: 'b' },
          { label: '3 又 1/6 個', value: 'c' },
          { label: '1 又 5/6 個', value: 'd' }
        ],
        answer: 'b',
        answerText: '2 又 5/6 個（17/6 ＝ 2 又 5/6）'
      }
    ]
  },

  /* =====================================================================
     分數＿中年級 2：同分母加減與等值分數探險
     ===================================================================== */
  'frac-mid-2': {
    id: 'frac-mid-2',
    grade: 'mid',
    gradeLabel: '中年級',
    topic: '分數',
    order: 3,
    icon: '🧩',
    title: '分數＿中年級 2｜同分母加減與等值分數',
    coverTitle: '等值分數探險隊！',
    coverDesc: '練習同分母分數加減與神奇的等值分數，\n幫可可解開所有拼圖，帶走等值達人勳章！',
    badgeIcon: '🧩',
    badgeName: '等值分數達人勳章',
    summary: '同分母加減、整數減分數、分數條觀察等值分數',
    missions: [
      {
        id: 'fm2_1',
        chapter: '同分母加法',
        prompt: '計算：2/7 ＋ 3/7 ＝ ？',
        hint: '同分母相加時，分母保持 7 不變，分子相加：2 + 3 = 5！',
        visual: {
          kind: 'bar_compare',
          bars: [
            { label: '2/7', num: 2, den: 7, color: '#F59E0B' },
            { label: '3/7', num: 3, den: 7, color: '#10B981' }
          ]
        },
        inputType: 'fraction',
        answer: '5/7',
        answerText: '5/7'
      },
      {
        id: 'fm2_2',
        chapter: '同分母進位加法',
        prompt: '可可早上喝了 3/5 瓶牛奶，下午又喝了 4/5 瓶，一共喝了幾瓶？（可用假分數作答）',
        hint: '分母 5 不變，分子 3 + 4 = 7，所以是 7/5 瓶（也就是 1 又 2/5 瓶）！',
        visual: { kind: 'mixed_pie', num: 7, den: 5, baseNum: 3, color1: '#F59E0B', color2: '#0EA5E9', legend1: '早上 3/5', legend2: '下午 4/5', hideAnswer: true },
        inputType: 'fraction',
        answer: '7/5',
        answerText: '7/5 瓶（1 又 2/5 瓶）'
      },
      {
        id: 'fm2_3',
        chapter: '整數減分數',
        prompt: '一整個披薩（1 個），吃掉了 3/8 個，還剩下幾個披薩？',
        hint: '把 1 個完整披薩想成 8/8，吃掉 3/8，剩下 8 − 3 = 5 塊，也就是 5/8 個！',
        visual: { kind: 'pie', den: 8, removedCount: 3, clickable: false, fillColor: '#10B981', removedColor: '#FDA4AF', remainLabel: '剩下的披薩', removedLabel: '吃掉 3/8', hideReadout: true, caption: '原本 1 個披薩（8/8），粉紅色是吃掉的 3/8，數數看綠色還剩幾分之幾！' },
        inputType: 'fraction',
        answer: '5/8',
        answerText: '5/8 個披薩'
      },
      {
        id: 'fm2_4',
        chapter: '等值分數探索',
        prompt: '請問 1/2 和幾分之 3 一樣大？（1/2 ＝ 3/□，請填分母）',
        hint: '觀察分數條：把 1/2 切細 3 倍，分子 1×3=3，分母 2×3=6，所以 1/2 = 3/6！',
        visual: {
          kind: 'bar_compare',
          bars: [
            { label: '基準條（1/2）', num: 1, den: 2, color: '#F59E0B', scalable: false },
            { label: '可細切條', num: 1, den: 2, color: '#0EA5E9', scalable: true }
          ],
          multOptions: [1, 2, 3, 4]
        },
        inputType: 'number',
        answer: 6,
        answerText: '6（1/2 ＝ 3/6）'
      },
      {
        id: 'fm2_5',
        chapter: '等值分數應用',
        prompt: '請找出和 2/3 相等的分數：2/3 ＝ □/9（請填分子 □）',
        hint: '分母從 3 變成 9 乘了 3 倍，分子也要跟著乘 3 倍：2 × 3 = ？',
        visual: {
          kind: 'bar_compare',
          bars: [
            { label: '原本 2/3', num: 2, den: 3, color: '#F59E0B' },
            { label: '切細成 9 份', num: 2, den: 3, color: '#10B981', scalable: true, hideLabel: true }
          ],
          multOptions: [1, 2, 3]
        },
        inputType: 'number',
        answer: 6,
        answerText: '6（2/3 ＝ 6/9）'
      },
      {
        id: 'fm2_6',
        chapter: '生活分數應用',
        prompt: '一條長 2 公尺的彩帶，包裝禮物用掉 5/4 公尺，還剩下幾分之幾公尺？',
        hint: '把 2 公尺換成 8/4 公尺，再減掉 5/4 公尺：8/4 − 5/4 = 3/4 公尺！',
        visual: { kind: 'mixed_pie', num: 3, den: 4, totalNum: 8, removedNum: 5, removedLabel: '用掉 5/4 公尺', remainLabel: '剩下的彩帶', hideAnswer: true, caption: '原本 2 公尺（2 個完整圓 = 8/4），粉紅色是用掉的 5/4，數數看綠色剩下幾分之幾！' },
        inputType: 'fraction',
        answer: '3/4',
        answerText: '3/4 公尺'
      },
      {
        id: 'fm2_7',
        chapter: '文字素養｜運動會喝水紀錄',
        prompt: '小狗早上跑完步喝了 4/9 公升的水，中午喝了 3/9 公升，下午又喝了 5/9 公升。他今天一共喝了幾公升的水？（可用假分數作答）',
        hint: '同分母直接把分子相加：4 ＋ 3 ＋ 5 ＝ 12，所以一共喝了 12/9 公升（約分後也是 4/3 公升）！',
        visual: { kind: 'expr_builder', nums: ['4/9', '3/9', '5/9'], ops: ['＋', '−'], targetVal: 12 / 9 },
        inputType: 'fraction',
        answer: '12/9',
        answerText: '12/9 公升（＝ 4/3 公升）'
      }
    ]
  },

  /* =====================================================================
     分數＿高年級 1：約分、擴分、通分與異分母加減
     ===================================================================== */
  'frac-high-1': {
    id: 'frac-high-1',
    grade: 'high',
    gradeLabel: '高年級',
    topic: '分數',
    order: 1,
    icon: '⚗️',
    title: '分數＿高年級 1｜約分通分與異分母加減',
    coverTitle: '分數煉金實驗室！',
    coverDesc: '運用擴分、約分與通分的力量，\n破解異分母分數加減挑戰，贏得通分煉金師勳章！',
    badgeIcon: '⚗️',
    badgeName: '通分煉金師勳章',
    summary: '約分至最簡分數、通分比較異分母、異分母分數加減',
    missions: [
      {
        id: 'fh1_1',
        chapter: '約分練習',
        prompt: '請將 6/8 約分成「最簡分數」！（提示：分子與分母同除以最大公因數）',
        hint: '6 和 8 都能被 2 整除：6÷2 = 3，8÷2 = 4，所以最簡分數是 3/4！',
        visual: {
          kind: 'bar_compare',
          bars: [
            { label: '6/8', num: 6, den: 8, color: '#F59E0B' },
            { label: '約分後最簡分數', num: 3, den: 4, color: '#10B981', hideLabel: true }
          ]
        },
        inputType: 'fraction',
        requireSimplified: true,
        answer: '3/4',
        answerText: '3/4'
      },
      {
        id: 'fh1_2',
        chapter: '約分進階',
        prompt: '請將 12/18 約分成「最簡分數」！',
        hint: '12 和 18 的最大公因數是 6：12÷6 = 2，18÷6 = 3 → 2/3！',
        visual: {
          kind: 'bar_compare',
          bars: [
            { label: '12/18', num: 12, den: 18, color: '#0EA5E9' },
            { label: '最簡分數', num: 2, den: 3, color: '#10B981', hideLabel: true }
          ]
        },
        inputType: 'fraction',
        requireSimplified: true,
        answer: '2/3',
        answerText: '2/3'
      },
      {
        id: 'fh1_3',
        chapter: '通分比大小',
        prompt: '先塗出 2/3 和 3/4，再比比看哪一個分數比較大？',
        hint: '把分母 3 和 4 通分成 12：2/3 = 8/12，3/4 = 9/12，所以 3/4 比較大！',
        visual: {
          kind: 'bar_compare',
          interactive: true,
          caption: '先分別點格子塗出 2/3 和 3/4，再比比看哪一條比較長！',
          bars: [
            { label: '請塗出 2/3', num: 2, den: 3, color: '#F59E0B' },
            { label: '請塗出 3/4', num: 3, den: 4, color: '#0EA5E9' }
          ]
        },
        inputType: 'choice',
        choices: [
          { label: '2/3 比較大', value: '2/3' },
          { label: '3/4 比較大', value: '3/4' },
          { label: '兩者相等', value: 'eq' }
        ],
        answer: '3/4',
        answerText: '3/4（9/12 > 8/12）'
      },
      {
        id: 'fh1_4',
        chapter: '異分母加法',
        prompt: '計算：1/2 ＋ 1/3 ＝ ？（請填最簡分數）',
        hint: '分母 2 和 3 的最小公倍數是 6：1/2 = 3/6，1/3 = 2/6，合起來 3/6 + 2/6 = 5/6！',
        visual: {
          kind: 'bar_compare',
          bars: [
            { label: '1/2（= 3/6）', num: 3, den: 6, color: '#F59E0B' },
            { label: '1/3（= 2/6）', num: 2, den: 6, color: '#10B981' }
          ]
        },
        inputType: 'fraction',
        requireSimplified: true,
        answer: '5/6',
        answerText: '5/6'
      },
      {
        id: 'fh1_5',
        chapter: '異分母加法',
        prompt: '計算：1/4 ＋ 2/3 ＝ ？（請填最簡分數）',
        hint: '通分成 12：1/4 = 3/12，2/3 = 8/12，相加等於 11/12！',
        visual: {
          kind: 'bar_compare',
          bars: [
            { label: '1/4（= 3/12）', num: 3, den: 12, color: '#F59E0B' },
            { label: '2/3（= 8/12）', num: 8, den: 12, color: '#0EA5E9' }
          ]
        },
        inputType: 'fraction',
        requireSimplified: true,
        answer: '11/12',
        answerText: '11/12'
      },
      {
        id: 'fh1_6',
        chapter: '異分母減法',
        prompt: '一瓶果汁有 5/6 公升，喝掉 1/4 公升後，還剩下幾公升？（請填最簡分數）',
        hint: '6 和 4 的最小公倍數是 12：5/6 = 10/12，1/4 = 3/12，相減得 7/12 公升！',
        visual: {
          kind: 'bar_compare',
          bars: [
            { label: '原有 5/6（= 10/12）', num: 10, den: 12, color: '#F59E0B' },
            { label: '喝掉 1/4（= 3/12）', num: 3, den: 12, color: '#F43F5E' }
          ]
        },
        inputType: 'fraction',
        requireSimplified: true,
        answer: '7/12',
        answerText: '7/12 公升'
      },
      {
        id: 'fh1_7',
        chapter: '文字素養｜鬆餅量杯調配',
        prompt: '做鬆餅需要 1/3 杯鮮奶和 1/2 杯豆漿，小廚師拿一個容量剛好 1 杯的量杯來裝。倒完兩種飲品後，量杯還剩下幾分之幾杯的空間？（請填最簡分數）',
        hint: '先通分相加：1/3 ＋ 1/2 ＝ 2/6 ＋ 3/6 ＝ 5/6 杯，再用 1 減掉 5/6，還剩下 1/6 杯的空間！',
        visual: { kind: 'expr_builder', nums: ['1', '1/3', '1/2'], ops: ['＋', '−', '(', ')'], targetVal: 1 / 6 },
        inputType: 'fraction',
        requireSimplified: true,
        answer: '1/6',
        answerText: '1/6 杯（1 − 1/3 − 1/2 ＝ 1/6）'
      }
    ]
  },

  /* =====================================================================
     分數＿高年級 2：分數乘法特訓（分子×分子、分母×分母、交叉約分）
     ===================================================================== */
  'frac-high-mul': {
    id: 'frac-high-mul',
    grade: 'high',
    gradeLabel: '高年級',
    topic: '分數',
    order: 2,
    icon: '✖️',
    title: '分數＿高年級 2｜分數乘法特訓',
    coverTitle: '分數乘法工坊！',
    coverDesc: '先操作「乘整數倍→分子變倍數、分母不變」，再操作「乘單位分數→分母更細」，\n自然統整出「分子×分子、分母×分母」，打好分數除法基礎！',
    badgeIcon: '✖️',
    badgeName: '分數乘法達人勳章',
    summary: '操作整數倍（分子變倍數）與單位分數（分母再細分）→ 統整分子×分子、分母×分母與約分',
    missions: [
      {
        id: 'fhm_1',
        chapter: '觀念①｜乘以整數倍（分子變倍數、分母不變）',
        prompt: '一條彩帶原本塗了 2/7，變成 3 倍後每格大小（分母）沒變，只有塗的格數（分子）變 3 倍。請問 2/7 × 3 ＝ ？',
        hint: '每份大小維持 1/7（分母不變），分子從 2 格變 3 倍：2 × 3 ＝ 6 格 → 6/7！',
        visual: { kind: 'frac_mul_grid', mode: 'mul_int', num: 2, den: 7, mult: 3 },
        inputType: 'fraction',
        requireSimplified: true,
        answer: '6/7',
        answerText: '6/7（分母不變，分子 2×3＝6）'
      },
      {
        id: 'fhm_2',
        chapter: '觀念②｜乘以單位分數（分母再細分更多等份）',
        prompt: '把 3/4 乘以單位分數 1/2，代表每份再細分成 2 等份（分母變 4×2＝8）。請問 3/4 × 1/2 ＝ ？',
        hint: '乘以單位分數 1/2 就是把原本 4 等份再各切 2 份 → 分母變成 4×2＝8 份，其中取 3 格 ＝ 3/8！',
        visual: { kind: 'frac_mul_grid', mode: 'mul_unit', n2: 3, d2: 4, d1: 2 },
        inputType: 'fraction',
        requireSimplified: true,
        answer: '3/8',
        answerText: '3/8（分母細分 4×2＝8，分子 3×1＝3）'
      },
      {
        id: 'fhm_3',
        chapter: '觀念統整③｜分子×分子、分母×分母',
        prompt: '分子乘分子、分母乘分母！請問 2/3 × 4/5 ＝ ？',
        hint: '先乘以 1/5 讓分母細分成 3×5＝15 份，再乘以 4 倍讓分子變成 2×4＝8 格 → 統整：分子×分子、分母×分母 ＝ 8/15！',
        visual: { kind: 'frac_mul_grid', mode: 'mul_combine', n2: 2, d2: 3, n1: 4, d1: 5 },
        inputType: 'fraction',
        requireSimplified: true,
        answer: '8/15',
        answerText: '8/15（(2×4)/(3×5)）'
      },
      {
        id: 'fhm_4',
        chapter: '交叉約分乘法',
        prompt: '計算 2/5 × 5/6 ＝ ？（試著先把分子的 5 和分母的 5 約掉，再填最簡分數！）',
        hint: '分子 5 和分母 5 約成 1，分子 2 和分母 6 同除以 2 變成 1 和 3 → 1/3！',
        visual: { kind: 'frac_mul_grid', n1: 2, d1: 5, n2: 5, d2: 6 },
        inputType: 'fraction',
        requireSimplified: true,
        answer: '1/3',
        answerText: '1/3（交叉約分更快！）'
      },
      {
        id: 'fhm_5',
        chapter: '帶分數 × 分數',
        prompt: '先把帶分數化成假分數再相乘！請問「1 又 1/2 × 2/3」等於多少？',
        hint: '1 又 1/2 ＝ 3/2，再算 3/2 × 2/3：分子 3 與分母 3 約掉、2 與 2 約掉 ＝ 1！',
        visual: { kind: 'mixed_pie', num: 3, den: 2, hideAnswer: false },
        inputType: 'number',
        answer: 1,
        answerText: '1（3/2 × 2/3 ＝ 1）'
      },
      {
        id: 'fhm_6',
        chapter: '文字素養｜果園藍莓分裝',
        prompt: '果農採收了 4/5 公斤的藍莓，把其中的 1/2 送給鄰居品嘗。請問送給鄰居的藍莓重幾公斤？（先列式再填最簡分數）',
        hint: '4/5 公斤的 1/2 就是 4/5 × 1/2 ＝ 4/10 ＝ 2/5 公斤！',
        visual: { kind: 'expr_builder', nums: ['4/5', '1/2', '2'], ops: ['×', '＋', '−'], targetVal: 0.4 },
        inputType: 'fraction',
        requireSimplified: true,
        answer: '2/5',
        answerText: '2/5 公斤（4/5 × 1/2 ＝ 2/5）'
      }
    ]
  },

  /* =====================================================================
     分數＿高年級 3：分數除法與「乘以倒數」公式推導與應用
     ===================================================================== */
  'frac-high-2': {
    id: 'frac-high-2',
    grade: 'high',
    gradeLabel: '高年級',
    topic: '分數',
    order: 2.5,
    icon: '🚀',
    title: '分數＿高年級 3｜分數除法與倒數大挑戰',
    coverTitle: '分數除法與倒數基地！',
    coverDesc: '學會分數乘法後，從圖像看懂「÷2 ＝ ×1/2」、「÷2×3 ＝ ×3/2」，\n再用通分推導「除以分數 ＝ 乘以倒數」並完成實戰！',
    badgeIcon: '🚀',
    badgeName: '分數領航勳章',
    summary: '圖像引導 ÷2＝×1/2 與 ÷2×3＝×3/2、通分推導「除以分數＝乘以倒數」與倒數應用練習',
    missions: [
      {
        id: 'fh2_1',
        chapter: '觀念①：÷ 2 就是 × 1/2',
        prompt: '把 3/4 塊巧克力再平分成 2 份，分母會切得更細（變 2 倍），所以「除以 2」和「乘以 1/2」完全一樣！請問 3/4 ÷ 2 ＝ ？',
        hint: '3/4 ÷ 2 ＝ 3/4 × 1/2 ＝ 3 / (4 × 2) ＝ 3/8！',
        visual: { kind: 'frac_div_lab', mode: 'div_int' },
        inputType: 'fraction',
        requireSimplified: true,
        answer: '3/8',
        answerText: '3/8（3/4 ÷ 2 ＝ 3/4 × 1/2）'
      },
      {
        id: 'fh2_2',
        chapter: '觀念②：÷ 2 再 × 3 ＝ × 3/2',
        prompt: '依序點看①→②→③！先把 4/5「除以 2（變 × 1/2）」再「乘以 3」，合起來可以直接寫成 4/5 乘以哪一個分數？',
        hint: '「÷ 2」就是「× 1/2」，再「× 3」就是 3 個 1/2，合起來直接寫成「× 3/2」！',
        visual: { kind: 'frac_div_lab', mode: 'div_then_mul' },
        inputType: 'choice',
        choices: [
          { label: '× 2/3', value: 'a' },
          { label: '× 3/2', value: 'b' },
          { label: '× 1/6', value: 'c' },
          { label: '× 6', value: 'd' }
        ],
        answer: 'b',
        answerText: '× 3/2（÷ 2 × 3 ＝ × 1/2 × 3 ＝ × 3/2）'
      },
      {
        id: 'fh2_3',
        chapter: '觀念③：通分推導「乘以倒數」',
        prompt: '依序點①→②→③→④用「通分分母」推導 3/4 ÷ 2/5！請問除以 2/5 最後會等於 3/4 乘以哪一個數（倒數）？',
        hint: '通分後 (3×5)/(4×5) ÷ (2×4)/(5×4) ＝ (3×5)/(4×2) ＝ 3/4 × 5/2！所以「除以分數 ＝ 乘以倒數」！',
        visual: { kind: 'frac_div_lab', mode: 'common_den' },
        inputType: 'choice',
        choices: [
          { label: '× 2/5', value: 'a' },
          { label: '× 5/2', value: 'b' },
          { label: '× 4/3', value: 'c' },
          { label: '× 1/5', value: 'd' }
        ],
        answer: 'b',
        answerText: '× 5/2（除以分數 ＝ 乘以倒數）'
      },
      {
        id: 'fh2_4',
        chapter: '倒數練習①：分數 ÷ 分數',
        prompt: '用「除以分數 ＝ 乘以倒數」計算：2/3 ÷ 4/5 ＝ ？（請填最簡分數）',
        hint: '2/3 ÷ 4/5 ＝ 2/3 × 5/4，先約分（2 和 4 同除以 2）→ 1/3 × 5/2 ＝ 5/6！',
        visual: { kind: 'frac_div_lab', mode: 'reciprocal_flip', leftNum: 2, leftDen: 3, divNum: 4, divDen: 5, flipTip: '✨ 2/3 × 5/4，分子 2 和分母 4 可以先約分喔！' },
        inputType: 'fraction',
        requireSimplified: true,
        answer: '5/6',
        answerText: '5/6（2/3 × 5/4 ＝ 5/6）'
      },
      {
        id: 'fh2_5',
        chapter: '倒數練習②：整數 ÷ 分數',
        prompt: '用「除以分數 ＝ 乘以倒數」計算：6 ÷ 3/4 ＝ ？',
        hint: '6 ÷ 3/4 ＝ 6 × 4/3，先約分（6 和 3 同除以 3 變 2）→ 2 × 4 ＝ 8！',
        visual: { kind: 'frac_div_lab', mode: 'reciprocal_flip', leftNum: 6, divNum: 3, divDen: 4, flipTip: '✨ 6 × 4/3，整數 6 和分母 3 先約分變成 2 × 4！' },
        inputType: 'number',
        answer: 8,
        answerText: '8（6 × 4/3 ＝ 8）'
      },
      {
        id: 'fh2_6',
        chapter: '倒數應用①：緞帶剪成幾段',
        prompt: '一條長 3/2 公尺的緞帶，每 3/8 公尺剪成 1 段，用「乘以倒數」算算看，一共可以剪成幾段？',
        hint: '3/2 ÷ 3/8 ＝ 3/2 × 8/3，分子分母的 3 約掉、8 ÷ 2 ＝ 4 段！',
        visual: { kind: 'frac_div_lab', mode: 'reciprocal_flip', leftNum: 3, leftDen: 2, divNum: 3, divDen: 8, flipTip: '✨ 3/2 × 8/3，分子和分母的 3 直接約掉，剩下 8/2！' },
        inputType: 'number',
        unit: '段',
        answer: 4,
        answerText: '4 段（3/2 × 8/3 ＝ 4）'
      },
      {
        id: 'fh2_7',
        chapter: '文字素養｜柳橙汁分裝（乘以倒數）',
        prompt: '可可榨了 5/2 公升的柳橙汁，每 5/6 公升裝成 1 壺，用「乘以倒數」算算看，一共可以裝滿幾壺？',
        hint: '5/2 ÷ 5/6 ＝ 5/2 × 6/5，分子分母的 5 約掉，剩下 6/2 ＝ 3 壺！',
        visual: { kind: 'frac_div_lab', mode: 'reciprocal_flip', leftNum: 5, leftDen: 2, divNum: 5, divDen: 6, flipTip: '✨ 5/2 × 6/5，分子和分母的 5 直接約掉，剩下 6/2！' },
        inputType: 'number',
        unit: '壺',
        answer: 3,
        answerText: '3 壺（5/2 × 6/5 ＝ 3）'
      }
    ]
  }
});
