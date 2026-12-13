/* 小數全系列 6 個單元（低年級、中年級 1、中年級 2、高年級 1、高年級 1-1、高年級 2） */
window.MATH_UNITS = window.MATH_UNITS || {};

Object.assign(window.MATH_UNITS, {
  /* =====================================================================
     小數＿低年級：一位小數起步（十格條與認識 0.1）
     ===================================================================== */
  'dec-low-1': {
    id: 'dec-low-1',
    grade: 'mid',
    gradeLabel: '中年級',
    topic: '小數',
    order: 3,
    icon: '📏',
    title: '小數＿中年級｜可可量尺與一位小數',
    coverTitle: '可可量尺大冒險！',
    coverDesc: '把 1 條積木平分成 10 格，每一小格就是 0.1！\n完成 6 道任務，贏得小數起步勳章喔！',
    badgeIcon: '📏',
    badgeName: '小數起步勳章',
    summary: '認識 0.1、互動十格條點小數、10 個 0.1 是 1、一位小數比大小',
    missions: [
      {
        id: 'dl1_1',
        chapter: '認識 0.1',
        prompt: '把 1 整條積木平分成 10 格，圖中塗色的 3 格可以用哪個小數表示？',
        hint: '1 格是 0.1，3 格就是 0.3（讀作零點三）！',
        visual: { kind: 'decimal_grid', mode: 'tenths', barsCount: 1, shaded: 3, clickable: false, hideReadout: true },
        inputType: 'number',
        allowDecimal: true,
        answer: 0.3,
        answerText: '0.3'
      },
      {
        id: 'dl1_2',
        chapter: '動手點出小數',
        prompt: '請點擊十格條上的格子（或按 +0.1），塗出「0.7」！',
        hint: '0.7 就是 7 個 0.1，把十格條塗滿 7 格就對囉！',
        visual: { kind: 'decimal_grid', mode: 'tenths', barsCount: 1, shaded: 0, clickable: true },
        inputType: 'grid_select',
        targetCount: 7,
        answerText: '0.7（7 格）'
      },
      {
        id: 'dl1_3',
        chapter: '滿十進一',
        prompt: '如果把十格條的 10 格全部塗滿，10 個 0.1 合起來會等於多少？',
        hint: '10 格合起來就是完整的一整條，也就是 1（1.0）！',
        visual: { kind: 'decimal_grid', mode: 'tenths', barsCount: 1, shaded: 10, clickable: false, hideReadout: true },
        inputType: 'number',
        answer: 1,
        answerText: '1'
      },
      {
        id: 'dl1_4',
        chapter: '大於 1 的一位小數',
        prompt: '請在兩條十格條上塗出「1.4」（1 整條再加上 4 格）！',
        hint: '1.4 是 14 個 0.1，也就是塗滿第 1 條的 10 格，再塗第 2 條的 4 格！',
        visual: { kind: 'decimal_grid', mode: 'tenths', barsCount: 2, shaded: 0, clickable: true },
        inputType: 'grid_select',
        targetCount: 14,
        answerText: '1.4（14 格）'
      },
      {
        id: 'dl1_5',
        chapter: '一位小數比大小',
        prompt: '可可的鉛筆長 1.2 公尺，小兔的跳繩長 0.9 公尺。哪一個比較長？',
        hint: '先比個位數！1.2 的個位是 1，0.9 的個位是 0，所以 1.2 比 0.9 大喔！',
        visual: {
          kind: 'decimal_compare',
          mode: 'tenths',
          barsCount: 2,
          left: { label: '1.2', color: 'amber', shaded: 0 },
          right: { label: '0.9', color: 'teal', shaded: 0 },
          caption: '自己分別塗出 1.2 和 0.9，比比看哪一條比較長！'
        },
        inputType: 'choice',
        choices: [
          { label: '1.2 比較長', value: '1.2' },
          { label: '0.9 比較長', value: '0.9' }
        ],
        answer: '1.2',
        answerText: '1.2 比較長'
      },
      {
        id: 'dl1_6',
        chapter: '一位小數簡易加減',
        prompt: '杯子裡原本有 0.4 公升果汁，再倒入 0.5 公升，現在一共有幾公升？',
        hint: '4 個 0.1 加上 5 個 0.1，一共是 9 個 0.1 ＝ 0.9 公升！',
        visual: { kind: 'decimal_grid', mode: 'tenths', barsCount: 1, shaded: 4, baseShaded: 4, clickable: true },
        inputType: 'number',
        allowDecimal: true,
        unit: '公升',
        answer: 0.9,
        answerText: '0.9 公升'
      },
      {
        id: 'dl1_7',
        chapter: '文字素養｜跳遠比賽紀錄',
        prompt: '學校跳遠比賽，可可跳了 1.4 公尺，小柴犬比可可多跳了 0.3 公尺，小兔比可可少跳了 0.2 公尺。請問小柴犬跳了幾公尺？',
        hint: '題目問的是「小柴犬」喔！小柴犬比可可（1.4 公尺）多跳 0.3 公尺：1.4 ＋ 0.3 ＝ 1.7 公尺！',
        visual: { kind: 'expr_builder', scene: 'long_jump', nums: ['1.4', '0.3', '0.2'], ops: ['＋', '−'], targetVal: 1.7 },
        inputType: 'number',
        allowDecimal: true,
        unit: '公尺',
        answer: 1.7,
        answerText: '1.7 公尺（1.4 ＋ 0.3 ＝ 1.7）'
      }
    ]
  },

  /* =====================================================================
     小數＿中年級 1：二位小數與位值大探索（百格板與百分位）
     ===================================================================== */
  'dec-mid-1': {
    id: 'dec-mid-1',
    grade: 'mid',
    gradeLabel: '中年級',
    topic: '小數',
    order: 4,
    icon: '🟩',
    title: '小數＿中年級 1｜二位小數與百格板',
    coverTitle: '百格板小數探索！',
    coverDesc: '把 1 塊大積木平分成 100 小格，認識 0.01 與百分位，\n破解「0.3 和 0.29 誰大」的經典陷阱！',
    badgeIcon: '🟩',
    badgeName: '百格小數探索勳章',
    summary: '互動百格板認識 0.01、位值拆解、破解二位小數比大小迷思',
    missions: [
      {
        id: 'dm1_1',
        chapter: '認識 0.01',
        prompt: '百格板共有 100 小格，圖中塗綠色的有 25 格，請問這代表哪一個小數？',
        hint: '1 小格是 0.01，25 小格就是 0.25（讀作零點二五）！',
        visual: { kind: 'decimal_grid', mode: 'hundredths', shaded: 25, clickable: false, hideReadout: true },
        inputType: 'number',
        allowDecimal: true,
        answer: 0.25,
        answerText: '0.25'
      },
      {
        id: 'dm1_2',
        chapter: '百格板動手塗',
        prompt: '請利用下方的 +0.1 和 +0.01 按鈕（或直接點擊格子），在百格板上塗出「0.34」！',
        hint: '按 3 次 +0.1（30 格）再按 4 次 +0.01（4 格），一共 34 格就是 0.34！',
        visual: { kind: 'decimal_grid', mode: 'hundredths', shaded: 0, clickable: true },
        inputType: 'grid_select',
        targetCount: 34,
        answerText: '0.34（34 格）'
      },
      {
        id: 'dm1_3',
        chapter: '位值解碼',
        prompt: '在「3.08」這個數裡面，數字「8」是在哪一個位值？',
        hint: '小數點右邊第 1 位是十分位（0），第 2 位是百分位（8）！',
        visual: { kind: 'place_value', baseValue: 3.08, interactive: false, hideLabels: true, highlightDigit: '8', caption: '觀察小數點右邊的位置，標亮的 8 在哪一位？' },
        inputType: 'choice',
        choices: [
          { label: '個位', value: 'ones' },
          { label: '十分位', value: 'tenths' },
          { label: '百分位', value: 'hundredths' }
        ],
        answer: 'hundredths',
        answerText: '百分位'
      },
      {
        id: 'dm1_4',
        chapter: '小數組成',
        prompt: '「2 個 1、0 個 0.1 和 7 個 0.01」合起來是哪一個小數？',
        hint: '個位寫 2、十分位寫 0、百分位寫 7 → 2.07（別忘了十分位的 0 喔！）',
        visual: { kind: 'place_value', blank: true, interactive: false, caption: '對照上方的位值表想想看，每個數字應該填在哪一格？' },
        inputType: 'number',
        allowDecimal: true,
        answer: 2.07,
        answerText: '2.07'
      },
      {
        id: 'dm1_5',
        chapter: '破解比大小陷阱',
        prompt: '注意陷阱！比較「0.3」和「0.29」，哪一個比較大？',
        hint: '0.3 等於 0.30（百格板上的 30 格），而 0.29 只有 29 格！所以 0.3 比較大喔！',
        visual: {
          kind: 'decimal_compare',
          mode: 'hundredths',
          left: { label: '0.3', color: 'teal', shaded: 0 },
          right: { label: '0.29', color: 'amber', shaded: 0 },
          caption: '先在左邊塗出 0.3、右邊塗出 0.29，再比比看誰比較大！'
        },
        inputType: 'choice',
        choices: [
          { label: '0.3 比較大', value: '0.3' },
          { label: '0.29 比較大', value: '0.29' },
          { label: '一樣大', value: 'eq' }
        ],
        answer: '0.3',
        answerText: '0.3 比較大（0.30 > 0.29）'
      },
      {
        id: 'dm1_6',
        chapter: '公分與公尺換算',
        prompt: '1 公尺 ＝ 100 公分。請問「65 公分」等於幾公尺？',
        hint: '1 公分是 0.01 公尺，所以 65 公分就是 0.65 公尺！',
        visual: { kind: 'decimal_grid', mode: 'hundredths', shaded: 65, clickable: false, hideReadout: true },
        inputType: 'number',
        allowDecimal: true,
        unit: '公尺',
        answer: 0.65,
        answerText: '0.65 公尺'
      },
      {
        id: 'dm1_7',
        chapter: '文字素養｜身高成長紀錄',
        prompt: '小狐狸去年身高 1.28 公尺，今年量身高時發現比去年長高了 7 公分（也就是 0.07 公尺）。請問小狐狸今年身高幾公尺？',
        hint: '把 1.28 加上 0.07：百分位 8 ＋ 7 ＝ 15 進位到十分位，所以是 1.35 公尺！',
        visual: { kind: 'expr_builder', scene: 'height_grow', nums: ['1.28', '0.07', '0.7'], ops: ['＋', '−'], targetVal: 1.35 },
        inputType: 'number',
        allowDecimal: true,
        unit: '公尺',
        answer: 1.35,
        answerText: '1.35 公尺（1.28 ＋ 0.07 ＝ 1.35）'
      }
    ]
  },

  /* =====================================================================
     小數＿中年級 2：二位小數加減法與生活買東西
     ===================================================================== */
  'dec-mid-2': {
    id: 'dec-mid-2',
    grade: 'mid',
    gradeLabel: '中年級',
    topic: '小數',
    order: 5,
    icon: '🛒',
    title: '小數＿中年級 2｜小數加減法與生活應用',
    coverTitle: '可可便利商店！',
    coverDesc: '練習二位小數進位加法、退位減法與找錢計算，\n記住「小數點對齊」就能獲得小小店長勳章！',
    badgeIcon: '🛒',
    badgeName: '小小店長勳章',
    summary: '小數點對齊、二位小數進位加法、整數減小數與找錢應用',
    missions: [
      {
        id: 'dm2_1',
        chapter: '小數加法',
        prompt: '計算：1.24 ＋ 2.35 ＝ ？',
        hint: '小數點對齊：百分位 4+5=9、十分位 2+3=5、個位 1+2=3 → 3.59！',
        visual: { kind: 'place_value', baseValue: 1.24, secondValue: 2.35, operator: '＋', interactive: false, caption: '小數點對齊後，從最右邊的百分位開始相加！' },
        inputType: 'number',
        allowDecimal: true,
        answer: 3.59,
        answerText: '3.59'
      },
      {
        id: 'dm2_2',
        chapter: '小數進位加法',
        prompt: '可可買了一杯 1.45 公升的紅茶和 2.38 公升的牛奶，合起來共有幾公升？',
        hint: '百分位 5+8=13（寫 3 進 1），十分位 4+3+1=8，個位 1+2=3 → 3.83！',
        visual: { kind: 'place_value', baseValue: 1.45, secondValue: 2.38, operator: '＋', interactive: false, caption: '小數點對齊，注意百分位相加滿 10 要進位喔！' },
        inputType: 'number',
        allowDecimal: true,
        unit: '公升',
        answer: 3.83,
        answerText: '3.83 公升'
      },
      {
        id: 'dm2_3',
        chapter: '補零對齊加法',
        prompt: '計算：2.6 ＋ 1.35 ＝ ？（小心別對錯位喔！）',
        hint: '把 2.6 看成 2.60 再對齊小數點相加：2.60 + 1.35 = 3.95！',
        visual: { kind: 'place_value', baseValue: 2.6, secondValue: 1.35, operator: '＋', interactive: false, caption: '小數點對齊！2.6 的百分位空著可以補 0（2.60）再加！' },
        inputType: 'number',
        allowDecimal: true,
        answer: 3.95,
        answerText: '3.95'
      },
      {
        id: 'dm2_4',
        chapter: '小數退位減法',
        prompt: '一條繩子長 4.2 公尺，剪掉 1.65 公尺後，還剩下幾公尺？',
        hint: '把 4.2 寫成 4.20，再減去 1.65：4.20 − 1.65 = 2.55 公尺！',
        visual: { kind: 'place_value', baseValue: 4.2, secondValue: 1.65, operator: '−', interactive: false, caption: '小數點對齊！4.2 可看成 4.20 再退位相減喔！' },
        inputType: 'number',
        allowDecimal: true,
        unit: '公尺',
        answer: 2.55,
        answerText: '2.55 公尺'
      },
      {
        id: 'dm2_5',
        chapter: '整數減小數',
        prompt: '計算：5 − 1.25 ＝ ？',
        hint: '把 5 想成 5.00，向個位借 1 變 4.00 + 1.00：1.00 − 0.25 = 0.75，再加 3 就是 3.75！',
        visual: { kind: 'decimal_grid', mode: 'hundredths', shaded: 25, clickable: false, hideReadout: true, caption: '從 1 整塊（100 格）拿走 0.25（25 格），想想看會剩下多少？' },
        inputType: 'number',
        allowDecimal: true,
        answer: 3.75,
        answerText: '3.75'
      },
      {
        id: 'dm2_6',
        chapter: '綜合購物挑戰',
        prompt: '買一本筆記本花 3.45 美元、買一枝筆花 1.55 美元，拿一張 10 美元紙鈔付錢，應找回多少美元？',
        hint: '先算總共花多少：3.45 + 1.55 = 5.00，再用 10 − 5 = 5！',
        visual: { kind: 'place_value', baseValue: 3.45, secondValue: 1.55, operator: '＋', interactive: false, caption: '先對齊算出兩樣共花多少錢，再用 10 美元扣掉！' },
        inputType: 'number',
        allowDecimal: true,
        unit: '美元',
        answer: 5,
        answerText: '5 美元'
      }
    ]
  },

  /* =====================================================================
     小數＿高年級 1：多位小數與小數點搬家（×10、×100、÷10）
     ===================================================================== */
  'dec-high-1': {
    id: 'dec-high-1',
    grade: 'high',
    gradeLabel: '高年級',
    topic: '小數',
    order: 3,
    icon: '🚚',
    title: '小數＿高年級 1｜多位小數與小數點搬家',
    coverTitle: '小數點搬家公司！',
    coverDesc: '認識千分位與三位小數，操作小數點搬家機，\n輕鬆搞定 ×10、×100、÷10 與單位換算！',
    badgeIcon: '🚚',
    badgeName: '小數點搬家達人勳章',
    summary: '千分位讀寫、互動小數點搬家（×10/÷10）、單位換算與四捨五入',
    missions: [
      {
        id: 'dh1_1',
        chapter: '認識千分位',
        prompt: '把 1 平分成 1000 份，其中的 5 份用三位小數記作多少？',
        hint: '千分位在小數點右邊第 3 位，十分位和百分位都要補 0 → 0.005！',
        visual: { kind: 'place_value', blank: true, interactive: false, caption: '對照上方的位值表想想看，5 應該寫在千分位，前面空位要補什麼？' },
        inputType: 'number',
        allowDecimal: true,
        answer: 0.005,
        answerText: '0.005'
      },
      {
        id: 'dh1_2',
        chapter: '小數點搬家 ×10',
        prompt: '把一個小數乘以 10，小數點會向右移動 1 位。請問 3.45 × 10 ＝ ？',
        hint: '乘以 10 時，每個數字往左進一位（小數點往右移 1 位）→ 34.5！',
        visual: { kind: 'place_value', baseValue: 3.45, interactive: true },
        inputType: 'number',
        allowDecimal: true,
        answer: 34.5,
        answerText: '34.5'
      },
      {
        id: 'dh1_3',
        chapter: '小數點搬家 ×100',
        prompt: '把 0.285 放大成 100 倍（0.285 × 100）會變成多少？',
        hint: '按兩次「× 10」試試看！小數點往右移 2 位 → 28.5！',
        visual: { kind: 'place_value', baseValue: 0.285, interactive: true },
        inputType: 'number',
        allowDecimal: true,
        answer: 28.5,
        answerText: '28.5'
      },
      {
        id: 'dh1_4',
        chapter: '小數點搬家 ÷100',
        prompt: '把 46 縮小成 1/100（46 ÷ 100）會變成多少？',
        hint: '按兩次「÷ 10」觀察！小數點往左移 2 位 → 0.46！',
        visual: { kind: 'place_value', baseValue: 46, interactive: true },
        inputType: 'number',
        allowDecimal: true,
        answer: 0.46,
        answerText: '0.46'
      },
      {
        id: 'dh1_5',
        chapter: '公升與毫升換算',
        prompt: '1 公升 ＝ 1000 毫升。一罐牛奶有 350 毫升，等於幾公升？',
        hint: '350 ÷ 1000，把小數點往左移 3 位 → 0.35 公升！',
        visual: { kind: 'place_value', baseValue: 350, interactive: true },
        inputType: 'number',
        allowDecimal: true,
        unit: '公升',
        answer: 0.35,
        answerText: '0.35 公升'
      },
      {
        id: 'dh1_6',
        chapter: '四捨五入取概數',
        prompt: '將「4.368」用四捨五入法取概數到小數點後「第一位」（十分位），答案是多少？',
        hint: '看小數第二位（百分位）是 6，大於等於 5 要進位！4.3 進位變成 4.4！',
        visual: { kind: 'place_value', baseValue: 4.368, interactive: false },
        inputType: 'number',
        allowDecimal: true,
        answer: 4.4,
        answerText: '4.4'
      },
      {
        id: 'dh1_7',
        chapter: '文字素養｜影印紙厚度推理',
        prompt: '100 張一樣厚的影印紙疊起來高度是 1.25 公分，請問「10 張」這樣的影印紙疊起來大約是幾公分？',
        hint: '10 張是 100 張的 1/10，所以把 1.25 除以 10（小數點往左移 1 位）：0.125 公分！',
        visual: { kind: 'expr_builder', nums: ['1.25', '100', '10'], ops: ['×', '÷', '(', ')'], targetVal: 0.125 },
        inputType: 'number',
        allowDecimal: true,
        unit: '公分',
        answer: 0.125,
        answerText: '0.125 公分（1.25 ÷ 10 ＝ 0.125）'
      }
    ]
  },

  /* =====================================================================
     小數＿高年級 1-1：小數乘法直式特訓（末位對齊、整數相乘、除回點小數點）
     ===================================================================== */
  'dec-high-1-1': {
    id: 'dec-high-1-1',
    grade: 'high',
    gradeLabel: '高年級',
    topic: '小數',
    order: 4,
    icon: '✖️',
    title: '小數＿高年級 1-1｜小數乘法進階特訓',
    coverTitle: '小數乘法直式特訓！',
    coverDesc: '掌握「直式對齊末位、不對齊小數點」關鍵！先當整數直接乘，\n再依放大倍數除回（小數位相加）點出小數點！',
    badgeIcon: '✖️',
    badgeName: '小數乘法王勳章',
    summary: '小數×整數末位對齊、直式放大當整數乘與除回點小數點、補 0 陷阱、生活與文字素養題',
    missions: [
      {
        id: 'dh11_1',
        chapter: '觀念①｜小數 × 整數（末位對齊，不對齊小數點！）',
        prompt: '一顆蘋果重 0.35 公斤，買 4 顆一共重幾公斤？（點步驟看直式：只需對齊末位，先當 35×4 算完再除回 100 倍！）',
        hint: '乘法直式不需對齊小數點，末位對齊當整數 35 × 4 ＝ 140，再除回 100 倍（從右往左點 2 位小數）→ 1.40 ＝ 1.4 公斤！',
        visual: {
          kind: 'decimal_mul_lab',
          mode: 'align_compare',
          a: '0.35', b: '4',
          aDec: 2, bDec: 0,
          intA: 35, intB: 4, intProd: 140,
          finalStr: '1.40', cleanStr: '1.4'
        },
        inputType: 'number',
        allowDecimal: true,
        unit: '公斤',
        answer: 1.4,
        answerText: '1.4 公斤（35×4＝140，除回 100 倍得 1.40）'
      },
      {
        id: 'dh11_2',
        chapter: '直式基礎｜一位小數 × 一位小數',
        prompt: '用直式「末位對齊」計算：1.2 × 0.4 ＝ ？（兩數各放大 10 倍，積要除回 100 倍，也就是 1＋1＝2 位小數！）',
        hint: '末位對齊當 12 × 4 ＝ 48，被乘數與乘數各放大 10 倍（共 100 倍），積除回 100 倍從右往左數 2 位 → 0.48！',
        visual: {
          kind: 'decimal_mul_lab',
          mode: 'vert_mul',
          a: '1.2', b: '0.4',
          aDec: 1, bDec: 1,
          intA: 12, intB: 4, intProd: 48,
          finalStr: '0.48'
        },
        inputType: 'number',
        allowDecimal: true,
        answer: 0.48,
        answerText: '0.48（12×4＝48，共 1＋1＝2 位小數）'
      },
      {
        id: 'dh11_3',
        chapter: '直式關鍵｜小數位數不同，一樣末位對齊！',
        prompt: '1.25 有 2 位小數、0.3 有 1 位小數，直式要「末位對齊」而不是對齊小數點！請問 1.25 × 0.3 ＝ ？',
        hint: '末位 5 和 3 對齊！125 × 3 ＝ 375，共放大 100×10＝1000 倍，積除回 1000 倍（2＋1＝3 位小數）→ 0.375！',
        visual: {
          kind: 'decimal_mul_lab',
          mode: 'vert_mul',
          a: '1.25', b: '0.3',
          aDec: 2, bDec: 1,
          intA: 125, intB: 3, intProd: 375,
          finalStr: '0.375'
        },
        inputType: 'number',
        allowDecimal: true,
        answer: 0.375,
        answerText: '0.375（125×3＝375，共 2＋1＝3 位小數）'
      },
      {
        id: 'dh11_4',
        chapter: '直式補 0 陷阱｜位數不夠前面補 0',
        prompt: '用直式計算：0.25 × 0.3 ＝ ？（25×3＝75 只有兩位數，要從右往左點 2＋1＝3 位小數，前面不夠位要補 0 喔！）',
        hint: '25 × 3 ＝ 75，總共要有 2＋1＝3 位小數（÷1000），往左數 3 位不夠要在前面補 0 → 0.075！',
        visual: {
          kind: 'decimal_mul_lab',
          mode: 'vert_mul',
          a: '0.25', b: '0.3',
          aDec: 2, bDec: 1,
          intA: 25, intB: 3, intProd: 75,
          finalStr: '0.075'
        },
        inputType: 'number',
        allowDecimal: true,
        answer: 0.075,
        answerText: '0.075（75 往左點 3 位小數補 0）'
      },
      {
        id: 'dh11_5',
        chapter: '直式實戰｜二位數乘法與去尾 0',
        prompt: '直式實戰！計算：2.4 × 1.5 ＝ ？（末位對齊當 24×15 算完，再點回 1＋1＝2 位小數，末尾的 0 可省略！）',
        hint: '當整數算 24 × 15 ＝ 360，再除回 100 倍（從右往左數 1＋1＝2 位）→ 3.60 ＝ 3.6！',
        visual: {
          kind: 'decimal_mul_lab',
          mode: 'vert_mul',
          a: '2.4', b: '1.5',
          aDec: 1, bDec: 1,
          intA: 24, intB: 15,
          partials: ['120', '24'],
          intProd: 360,
          finalStr: '3.60', cleanStr: '3.6'
        },
        inputType: 'number',
        allowDecimal: true,
        answer: 3.6,
        answerText: '3.6（24×15＝360 → 3.60 ＝ 3.6）'
      },
      {
        id: 'dh11_6',
        chapter: '生活面積素養｜長方形貼紙',
        prompt: '一張長方形貼紙長 1.5 公分、寬 0.8 公分，面積是多少平方公分？',
        hint: '末位對齊先算 15 × 8 ＝ 120，兩個數各有 1 位小數（共 1＋1＝2 位），點回小數點得 1.20 ＝ 1.2 平方公分！',
        visual: { kind: 'story_scene', scene: 'rect_dec_area' },
        inputType: 'number',
        allowDecimal: true,
        unit: '平方公分',
        answer: 1.2,
        answerText: '1.2 平方公分'
      },
      {
        id: 'dh11_7',
        chapter: '文字素養｜文具店買貼紙',
        prompt: '一張星光貼紙賣 12.5 元，可可買了 4 張貼紙後，拿出 100 元付帳，請問老闆應該找回幾元？',
        hint: '先用小數×整數算 4 張貼紙：125 × 4 ＝ 500，點回 1 位小數得 50.0 ＝ 50 元，再算找回 100 − 50 ＝ 50 元！',
        visual: { kind: 'expr_builder', nums: ['100', '12.5', '4'], ops: ['＋', '−', '×', '÷', '(', ')'], targetVal: 50 },
        inputType: 'number',
        unit: '元',
        answer: 50,
        answerText: '50 元（100 − 12.5 × 4 ＝ 50）'
      }
    ]
  },

  /* =====================================================================
     小數＿高年級 2：小數除法直式、小數點位移與餘數對齊（同乘商不變概念）
     ===================================================================== */
  'dec-high-2': {
    id: 'dec-high-2',
    grade: 'high',
    gradeLabel: '高年級',
    topic: '小數',
    order: 5,
    icon: '➗',
    title: '小數＿高年級 2｜小數除法與餘數挑戰',
    coverTitle: '小數除法直式特訓！',
    coverDesc: '從「同乘同數商不變（等值分數）」出發，用直式動畫\n學會除數變整數移小數點，並破解餘數小數點對齊！',
    badgeIcon: '➗',
    badgeName: '小數除法大師勳章',
    summary: '同乘同數商不變（等值分數概念）、直式小數點位移（×10/×100）、商與餘數小數點對齊',
    missions: [
      {
        id: 'dh2_1',
        chapter: '核心觀念：同乘同數，商不變',
        prompt: '把被除數和除數「同時乘以一個不為 0 的整數」，算出的商會怎麼變化？',
        hint: '就像等值分數把分子和分母同乘 10（6/2 ＝ 60/20 ＝ 3），被除數和除數同乘一個不為 0 的整數，商完全不變！',
        visual: { kind: 'decimal_div_lab', mode: 'equiv_ratio', baseA: 6, baseB: 2 },
        inputType: 'choice',
        choices: [
          { label: '商完全不變！', value: 'same' },
          { label: '商會變大 10 倍', value: 'bigger' },
          { label: '商會縮小成 1/10', value: 'smaller' },
          { label: '商會變成 0', value: 'zero' }
        ],
        answer: 'same',
        answerText: '商完全不變！（就像等值分數分子、分母同乘一個數）'
      },
      {
        id: 'dh2_2',
        chapter: '除數變整數：同乘 10 移點',
        prompt: '把 4.8 ÷ 0.6 的被除數和除數「同時乘以 10」（小數點各往右移 1 位），答案是多少？',
        hint: '被除數 4.8 與除數 0.6 同乘 10，小數點各往右移 1 位變成 48 ÷ 6 ＝ 8！',
        visual: {
          kind: 'decimal_div_lab', mode: 'long_div',
          exprText: '4.8 ÷ 0.6', shiftedText: '48 ÷ 6',
          divisorDigits: ['0', '6'], divisorDotAfter: 1,
          dividendDigits: ['4', '8'], dividendDotAfter: 1,
          shift: 1, qLabel: '8',
          quotientCols: [{ col: 1, ch: '8' }],
          steps: [{ prodCols: [{ col: 0, ch: '4' }, { col: 1, ch: '8' }], remCols: [{ col: 1, ch: '0' }] }]
        },
        inputType: 'number',
        allowDecimal: true,
        answer: 8,
        answerText: '8（同乘 10 → 48 ÷ 6 ＝ 8）'
      },
      {
        id: 'dh2_3',
        chapter: '同乘 10 補 0：整數 ÷ 小數',
        prompt: '有 6 公升蜂蜜，每 0.5 公升裝成 1 瓶，一共可以裝滿幾瓶？',
        hint: '0.5 移 1 位變 5，整數 6（6.0）移 1 位補 0 變 60，直式算 60 ÷ 5 ＝ 12 瓶！',
        visual: {
          kind: 'decimal_div_lab', mode: 'long_div',
          exprText: '6 ÷ 0.5', shiftedText: '60 ÷ 5',
          divisorDigits: ['0', '5'], divisorDotAfter: 1,
          dividendDigits: ['6'], dividendDotAfter: 1, appendZeros: 1,
          shift: 1, qLabel: '12',
          quotientCols: [{ col: 0, ch: '1' }, { col: 1, ch: '2' }],
          steps: [
            { prodCols: [{ col: 0, ch: '5' }], remCols: [{ col: 0, ch: '1' }, { col: 1, ch: '0' }] },
            { prodCols: [{ col: 0, ch: '1' }, { col: 1, ch: '0' }], remCols: [{ col: 1, ch: '0' }] }
          ]
        },
        inputType: 'number',
        unit: '瓶',
        answer: 12,
        answerText: '12 瓶（同乘 10 → 60 ÷ 5 ＝ 12）'
      },
      {
        id: 'dh2_4',
        chapter: '同乘 100 移 2 位：二位小數',
        prompt: '除數 0.25 有兩位小數，把被除數和除數「同時乘以 100」（小數點各往右移 2 位），請問 3.75 ÷ 0.25 ＝ ？',
        hint: '同乘 100 後小數點往右跳 2 位，變成 375 ÷ 25 ＝ 15！',
        visual: {
          kind: 'decimal_div_lab', mode: 'long_div',
          exprText: '3.75 ÷ 0.25', shiftedText: '375 ÷ 25',
          divisorDigits: ['0', '2', '5'], divisorDotAfter: 1,
          dividendDigits: ['3', '7', '5'], dividendDotAfter: 1,
          shift: 2, qLabel: '15',
          quotientCols: [{ col: 1, ch: '1' }, { col: 2, ch: '5' }],
          steps: [
            { prodCols: [{ col: 0, ch: '2' }, { col: 1, ch: '5' }], remCols: [{ col: 0, ch: '1' }, { col: 1, ch: '2' }, { col: 2, ch: '5' }] },
            { prodCols: [{ col: 0, ch: '1' }, { col: 1, ch: '2' }, { col: 2, ch: '5' }], remCols: [{ col: 2, ch: '0' }] }
          ]
        },
        inputType: 'number',
        answer: 15,
        answerText: '15（同乘 100 → 375 ÷ 25 ＝ 15）'
      },
      {
        id: 'dh2_5',
        chapter: '商的小數點對齊「新」小數點',
        prompt: '算 5.4 ÷ 1.2 時，先同乘 10 變成 54 ÷ 12，商的小數點要對齊「移位後的新小數點」！請問 5.4 ÷ 1.2 ＝ ？',
        hint: '54 ÷ 12 先商 4 餘 6，補 0 成 60 再商 5；商的小數點對齊移位後的新小數點 → 4.5！',
        visual: {
          kind: 'decimal_div_lab', mode: 'long_div',
          exprText: '5.4 ÷ 1.2', shiftedText: '54 ÷ 12',
          divisorDigits: ['1', '2'], divisorDotAfter: 1,
          dividendDigits: ['5', '4'], dividendDotAfter: 1,
          extraZeroForDecimalQ: true,
          shift: 1, quotientDotAfter: 2, qLabel: '4.5',
          quotientCols: [{ col: 1, ch: '4' }, { col: 2, ch: '5' }],
          steps: [
            { prodCols: [{ col: 0, ch: '4' }, { col: 1, ch: '8' }], remCols: [{ col: 1, ch: '6' }, { col: 2, ch: '0' }] },
            { prodCols: [{ col: 1, ch: '6' }, { col: 2, ch: '0' }], remCols: [{ col: 2, ch: '0' }] }
          ]
        },
        inputType: 'number',
        allowDecimal: true,
        answer: 4.5,
        answerText: '4.5（商對齊新小數點）'
      },
      {
        id: 'dh2_6',
        chapter: '餘數小數點對齊「原」小數點①',
        prompt: '有 5.3 公升豆漿，每 0.8 公升裝 1 瓶，最多裝滿 6 瓶後，還「剩下」幾公升？（記得餘數的小數點要對齊原本的小數點喔！）',
        hint: '同乘 10 算 53 ÷ 8 ＝ 6 餘 5，但餘數小數點一定要對齊 5.3「原本的小數點」，所以剩下 0.5 公升！',
        visual: {
          kind: 'decimal_div_lab', mode: 'long_div',
          exprText: '5.3 ÷ 0.8', shiftedText: '53 ÷ 8',
          divisorDigits: ['0', '8'], divisorDotAfter: 1,
          dividendDigits: ['5', '3'], dividendDotAfter: 1,
          shift: 1, showRemainder: true, remLeadZeroCol: 0, remLabel: '0.5',
          quotientCols: [{ col: 1, ch: '6' }],
          steps: [{ prodCols: [{ col: 0, ch: '4' }, { col: 1, ch: '8' }], remCols: [{ col: 1, ch: '5' }] }]
        },
        inputType: 'number',
        allowDecimal: true,
        unit: '公升',
        answer: 0.5,
        answerText: '0.5 公升（餘數對齊 5.3 原小數點）'
      },
      {
        id: 'dh2_7',
        chapter: '餘數小數點對齊「原」小數點②',
        prompt: '可可有 1.63 公斤麵粉，每 0.25 公斤做 1 個麵包，最多做完 6 個麵包後，還「剩下」幾公斤麵粉？',
        hint: '同乘 100 算 163 ÷ 25 ＝ 6 餘 13，再從 1.63「原本的小數點」直直對下來，剩下 0.13 公斤！',
        visual: {
          kind: 'decimal_div_lab', mode: 'long_div',
          exprText: '1.63 ÷ 0.25', shiftedText: '163 ÷ 25',
          divisorDigits: ['0', '2', '5'], divisorDotAfter: 1,
          dividendDigits: ['1', '6', '3'], dividendDotAfter: 1,
          shift: 2, showRemainder: true, remLeadZeroCol: 0, remLabel: '0.13',
          quotientCols: [{ col: 2, ch: '6' }],
          steps: [{ prodCols: [{ col: 0, ch: '1' }, { col: 1, ch: '5' }, { col: 2, ch: '0' }], remCols: [{ col: 1, ch: '1' }, { col: 2, ch: '3' }] }]
        },
        inputType: 'number',
        allowDecimal: true,
        unit: '公斤',
        answer: 0.13,
        answerText: '0.13 公斤（餘數對齊 1.63 原小數點）'
      }
    ]
  }
});
