/* 圓的單元（中年級：圓心/圓周/半徑/直徑/約3倍動畫＋應用題；高年級：圓周長/圓面積/扇形/環形應用題） */
window.MATH_UNITS = window.MATH_UNITS || {};

Object.assign(window.MATH_UNITS, {
  /* =====================================================================
     圓＿中年級：圓的認識與性質（圓心、圓周、半徑、直徑、約 3 倍動畫與應用）
     ===================================================================== */
  'circle-mid-1': {
    id: 'circle-mid-1',
    grade: 'mid',
    gradeLabel: '中年級',
    topic: '圓的認識',
    order: 7,
    icon: '⭕',
    title: '圓＿中年級｜圓的認識與性質',
    coverTitle: '圓的秘密實驗室！',
    coverDesc: '認識圓心、圓周、半徑、直徑的定義與關係，\n再看輪子滾動動畫發現圓周長大約是直徑的 3 倍！',
    badgeIcon: '⭕',
    badgeName: '圓形探索家勳章',
    summary: '認識圓心、圓周、直徑、半徑的定義、數量與關係，動畫體驗圓周長約直徑 3 倍與生活應用',
    missions: [
      {
        id: 'cm1_1',
        chapter: '認識圓的各部位',
        prompt: '在一個圓中，「通過圓心，且兩端都在圓周上」的線段叫做什麼？',
        hint: '從圓心連到圓周叫「半徑」，而穿過圓心、兩端都在圓周上的最長線段叫做「直徑」！',
        visual: { kind: 'circle_lab', mode: 'parts', showNonDiameter: false },
        inputType: 'choice',
        choices: [
          { label: '🎯 圓心', value: 'center' },
          { label: '⭕ 圓周', value: 'circumference' },
          { label: '📏 半徑', value: 'radius' },
          { label: '↔️ 直徑', value: 'diameter' }
        ],
        answer: 'diameter',
        answerText: '↔️ 直徑（必須通過圓心，且兩端都在圓周上）'
      },
      {
        id: 'cm1_2',
        chapter: '圓的條件與數量',
        prompt: '沒有通過圓心的線段就不是直徑喔！請問同一個圓裡，一共有幾個圓心、幾條直徑？',
        hint: '點點看「✨ 轉一轉看數量」按鈕！圓心正中央只有 1 個，但只要通過圓心就可以畫出「無限多條」直徑和半徑喔！',
        visual: { kind: 'circle_lab', mode: 'parts', showNonDiameter: true },
        inputType: 'choice',
        choices: [
          { label: '1 個圓心、1 條直徑', value: 'a' },
          { label: '1 個圓心、2 條直徑', value: 'b' },
          { label: '1 個圓心、無限多條直徑', value: 'c' },
          { label: '無限多個圓心、無限多條直徑', value: 'd' }
        ],
        answer: 'c',
        answerText: '1 個圓心、無限多條直徑（半徑也是無限多條）'
      },
      {
        id: 'cm1_3',
        chapter: '半徑與直徑的關係',
        prompt: '同一個圓裡所有半徑都一樣長，且「直徑 ＝ 半徑 × 2」。如果一個圓的半徑是 6 公分，它的直徑是多少公分？',
        hint: '一條直徑剛好由兩條半徑接在一起：6 × 2 ＝ 12 公分！',
        visual: { kind: 'circle_lab', mode: 'parts', radiusLabel: '6 公分', defaultTab: 'both' },
        inputType: 'number',
        unit: '公分',
        answer: 12,
        answerText: '12 公分（直徑 ＝ 半徑 × 2 ＝ 6 × 2）'
      },
      {
        id: 'cm1_4',
        chapter: '動畫探索：圓周長與直徑',
        prompt: '把輪子滾動一整圈量出圓周長，請問「圓周長」大約是「直徑」的幾倍？',
        hint: '看金色圓周展開在尺上：超過 1 倍、2 倍、3 倍直徑，停在「3 倍多一點」的位置喔！',
        visual: { kind: 'circle_lab', mode: 'roll_pi', showExactPi: false },
        inputType: 'choice',
        choices: [
          { label: '大約 2 倍', value: '2' },
          { label: '大約 3 倍多一點', value: '3' },
          { label: '大約 4 倍', value: '4' },
          { label: '大約 6 倍', value: '6' }
        ],
        answer: '3',
        answerText: '大約 3 倍多一點（約 3.14 倍）'
      },
      {
        id: 'cm1_5',
        chapter: '文字素養｜餅乾排成一直線',
        prompt: '可可把 4 片一樣大的圓形餅乾緊緊排成一直線，每片餅乾的「半徑」是 3 公分。請問這 4 片餅乾排起來總長是幾公分？',
        hint: '小心題目給的是「半徑」3 公分！先算出 1 片餅乾的直徑是 3 × 2 ＝ 6 公分，再乘以 4 片：3 × 2 × 4 ＝ 24 公分！',
        visual: { kind: 'expr_builder', scene: 'cookies_line', nums: ['3', '2', '4'], ops: ['＋', '−', '×', '(', ')'], targetVal: 24 },
        inputType: 'number',
        unit: '公分',
        answer: 24,
        answerText: '24 公分（3 × 2 × 4 ＝ 24）'
      },
      {
        id: 'cm1_6',
        chapter: '文字素養｜長方形紙剪最大圓',
        prompt: '一張長 18 公分、寬 12 公分的長方形色紙，想剪出一個「最大的圓」，請問這個最大圓的「半徑」是多少公分？',
        hint: '剪出的最大圓會被比較短的「寬 12 公分」卡住，所以最大圓的直徑是 12 公分，半徑就是 12 ÷ 2 ＝ 6 公分！',
        visual: { kind: 'expr_builder', scene: 'paper_max_circle', nums: ['18', '12', '2'], ops: ['＋', '−', '×', '÷'], targetVal: 6 },
        inputType: 'number',
        unit: '公分',
        answer: 6,
        answerText: '6 公分（直徑 12 ÷ 2 ＝ 6）'
      },
      {
        id: 'cm1_7',
        chapter: '文字素養｜摩天輪轉一圈',
        prompt: '遊樂園有一座直徑 20 公尺的圓形摩天輪，用「圓周長大約是直徑的 3 倍」來估計，搭摩天輪轉完 1 圈大約移動了幾公尺？',
        hint: '圓周長大約是直徑的 3 倍：20 × 3 ＝ 60 公尺！',
        visual: { kind: 'expr_builder', scene: 'ferris_wheel', nums: ['20', '3', '2'], ops: ['＋', '−', '×', '÷'], targetVal: 60 },
        inputType: 'number',
        unit: '公尺',
        answer: 60,
        answerText: '60 公尺（20 × 3 ＝ 60）'
      }
    ]
  },

  /* =====================================================================
     圓＿高年級：圓周率 3.14、圓周長、圓面積公式推導與扇形應用
     ===================================================================== */
  'circle-high-1': {
    id: 'circle-high-1',
    grade: 'high',
    gradeLabel: '高年級',
    topic: '圓周與圓面積',
    order: 7,
    icon: '🔵',
    title: '圓＿高年級｜圓周率、圓周長與圓面積',
    coverTitle: '圓周率與圓面積大師！',
    coverDesc: '動手量大小圓認識圓周率（3.14），學會算圓周長，\n再用慢速扇形拼長方形動畫推導圓面積公式！',
    badgeIcon: '🔵',
    badgeName: '圓面積大師勳章',
    summary: '認識圓周率（約 3.14）、圓周長計算、慢速扇形拼長方形推導圓面積，與扇形、半圓、環形素養題',
    missions: [
      {
        id: 'ch1_1',
        chapter: '認識圓周率（3.14）',
        prompt: '無論圓大或小，「圓周長 ÷ 直徑」都大約是同一個固定倍數，叫做「圓周率」，國小計算時都用哪一個數？',
        hint: '試著把三個不同大小的圓都滾一次：15.7 ÷ 5、31.4 ÷ 10、62.8 ÷ 20 算出來都約等於 3.14，這個固定倍數就是圓周率！',
        visual: { kind: 'circle_lab', mode: 'roll_pi', showExactPi: true, multiSize: true },
        inputType: 'choice',
        choices: [
          { label: '2.14', value: '2.14' },
          { label: '3.14', value: '3.14' },
          { label: '3.41', value: '3.41' },
          { label: '6.28', value: '6.28' }
        ],
        answer: '3.14',
        answerText: '3.14（圓周率 ＝ 圓周長 ÷ 直徑 ≈ 3.14）'
      },
      {
        id: 'ch1_2',
        chapter: '正式計算：圓周長',
        prompt: '圓周長 ＝ 直徑 × 3.14（也就是 半徑 × 2 × 3.14）。一個「半徑 5 公分」的圓形杯墊，圓周長大約是多少公分？',
        hint: '題目給的是半徑 5 公分！先乘 2 算出直徑（5 × 2 ＝ 10 公分），再乘以圓周率 3.14：10 × 3.14 ＝ 31.4 公分！',
        visual: { kind: 'circle_lab', mode: 'parts', radiusLabel: '5 公分', defaultTab: 'both' },
        inputType: 'number',
        allowDecimal: true,
        unit: '公分',
        answer: 31.4,
        answerText: '31.4 公分（5 × 2 × 3.14 ＝ 31.4）'
      },
      {
        id: 'ch1_3',
        chapter: '文字素養｜繞樹幹反推直徑',
        prompt: '可可用布尺繞圓形大樹樹幹剛好 1 圈，量出圓周長大約是 62.8 公分。請問這棵樹幹的「直徑」大約是多少公分？',
        hint: '因為 圓周長 ＝ 直徑 × 3.14，反過來算直徑就是 62.8 ÷ 3.14 ＝ 20 公分！',
        visual: { kind: 'expr_builder', scene: 'tree_tape', nums: ['62.8', '3.14', '2'], ops: ['×', '÷'], targetVal: 20 },
        inputType: 'number',
        unit: '公分',
        answer: 20,
        answerText: '20 公分（62.8 ÷ 3.14 ＝ 20）'
      },
      {
        id: 'ch1_4',
        chapter: '慢速動畫推導①：扇形拼長方形',
        prompt: '把圓切開拼成近似長方形後，長方形的「長」和「寬」分別大約等於圓的什麼？',
        hint: '看橘色弧線排在上方，它是「圓周長的一半」（直徑 × 3.14 ÷ 2 ＝ 半徑 × 3.14）；左側紅線「寬」就是圓的「半徑」！',
        visual: { kind: 'circle_lab', mode: 'sector_area', defaultN: 8 },
        inputType: 'choice',
        choices: [
          { label: '長 ≈ 半徑 × 3.14（圓周長一半），寬 ＝ 半徑', value: 'a' },
          { label: '長 ≈ 直徑 × 3.14（整圈圓周長），寬 ＝ 直徑', value: 'b' },
          { label: '長 ≈ 直徑，寬 ＝ 半徑', value: 'c' },
          { label: '長 ≈ 半徑，寬 ＝ 3.14', value: 'd' }
        ],
        answer: 'a',
        answerText: '長 ≈ 半徑 × 3.14（圓周長一半），寬 ＝ 半徑'
      },
      {
        id: 'ch1_5',
        chapter: '慢速動畫推導②：計算圓面積',
        prompt: '因為長方形面積 ＝ 長 × 寬 ＝ (半徑 × 3.14) × 半徑，所以「圓面積 ＝ 半徑 × 半徑 × 3.14」！請問半徑 10 公分的圓形披薩，面積大約是多少平方公分？',
        hint: '代入公式：半徑 × 半徑 × 3.14 ＝ 10 × 10 × 3.14 ＝ 100 × 3.14 ＝ 314 平方公分！',
        visual: { kind: 'circle_lab', mode: 'sector_area', defaultN: 16, radiusLabel: '10公分' },
        inputType: 'number',
        unit: '平方公分',
        answer: 314,
        answerText: '314 平方公分（10 × 10 × 3.14 ＝ 314）'
      },
      {
        id: 'ch1_6',
        chapter: '文字素養｜1/4 圓扇形披薩',
        prompt: '一塊半徑 4 公分、圓心角 90°（也就是 1/4 圓）的扇形披薩，它的面積大約是多少平方公分？',
        hint: '先算完整圓面積 4 × 4 × 3.14，再乘以 1/4：4 × 4 × 3.14 × 1/4 ＝ 4 × 3.14 ＝ 12.56 平方公分！',
        visual: { kind: 'expr_builder', scene: 'quarter_pizza', nums: ['4', '3.14', '1/4', '2'], ops: ['×', '÷', '(', ')'], targetVal: 12.56 },
        inputType: 'number',
        allowDecimal: true,
        unit: '平方公分',
        answer: 12.56,
        answerText: '12.56 平方公分（4 × 4 × 3.14 × 1/4）'
      },
      {
        id: 'ch1_7',
        chapter: '文字素養｜半圓花圃圍籬笆',
        prompt: '公園有一個直徑 10 公尺的「半圓形」花圃，要在外圍圍一圈籬笆（包含彎曲的半圓弧和底部筆直的直徑！），一共需要多長的籬笆？',
        hint: '小心別忘記加上底部那條直徑！半圓弧長 10 × 3.14 ÷ 2 ＝ 15.7 公尺，再加上直徑 10 公尺 ＝ 25.7 公尺！',
        visual: { kind: 'expr_builder', scene: 'semi_fence', nums: ['10', '3.14', '2'], ops: ['＋', '−', '×', '÷', '(', ')'], targetVal: 25.7 },
        inputType: 'number',
        allowDecimal: true,
        unit: '公尺',
        answer: 25.7,
        answerText: '25.7 公尺（10 × 3.14 ÷ 2 ＋ 10）'
      },
      {
        id: 'ch1_8',
        chapter: '文字素養｜環形步道面積',
        prompt: '廣場中央有半徑 6 公尺的圓形水池，外面再鋪一圈寬 4 公尺的步道（大圓半徑變成 10 公尺）。請問這圈「環形步道」面積大約是多少平方公尺？',
        hint: '大圓面積減掉小水池面積：10 × 10 × 3.14 − 6 × 6 × 3.14 ＝ 314 − 113.04 ＝ 200.96 平方公尺！',
        visual: { kind: 'expr_builder', scene: 'ring_path', nums: ['10', '6', '3.14'], ops: ['＋', '−', '×', '(', ')'], targetVal: 200.96 },
        inputType: 'number',
        allowDecimal: true,
        unit: '平方公尺',
        answer: 200.96,
        answerText: '200.96 平方公尺（(10×10 − 6×6) × 3.14）'
      }
    ]
  }
});
