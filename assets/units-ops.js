/* 整數四則運算單元（中年級：由左而右、先乘除後加減、括號先算、連減連除加括號變號、帶符號搬家） */
window.MATH_UNITS = window.MATH_UNITS || {};

Object.assign(window.MATH_UNITS, {
  'ops-mid-1': {
    id: 'ops-mid-1',
    grade: 'mid',
    gradeLabel: '中年級',
    topic: '四則運算',
    order: 2,
    icon: '🧮',
    title: '四則＿中年級｜整數四則運算大挑戰',
    coverTitle: '整數四則運算大挑戰！',
    coverDesc: '掌握由左而右、先乘除後加減、括號先算，\n再破解連減連除變號與帶符號搬家的祕訣！',
    badgeIcon: '🧮',
    badgeName: '四則運算達人勳章',
    summary: '由左而右、先乘除後加減、有括號先算、連減連除加括號變號與帶符號搬家',
    missions: [
      {
        id: 'om1_1',
        chapter: '規則 1：由左而右',
        prompt: '算式裡只有加和減時，要「由左而右」依序計算！請問 36 − 14 ＋ 8 等於多少？',
        hint: '千萬不能先算 14 ＋ 8 喔！要由左而右先算 36 − 14 ＝ 22，再算 22 ＋ 8 ＝ 30！',
        visual: {
          kind: 'order_ops',
          mode: 'step_highlight',
          ruleTag: '規則 1｜同級運算由左而右',
          tokens: [
            { text: '36', hi: true },
            { text: '−', op: true, hi: true },
            { text: '14', hi: true },
            { text: '＋', op: true },
            { text: '8' }
          ],
          stepLabel: '第一步先算左邊：36 − 14 ＝ 22，接著再算 22 ＋ 8！'
        },
        inputType: 'number',
        answer: 30,
        answerText: '30（36 − 14 ＝ 22，22 ＋ 8 ＝ 30）'
      },
      {
        id: 'om1_2',
        chapter: '規則 2：先乘除後加減',
        prompt: '算式裡同時有加和乘時，要「先乘除、後加減」！請問 24 ＋ 6 × 5 等於多少？',
        hint: '先算後面的乘法 6 × 5 ＝ 30，再算前面的加法 24 ＋ 30 ＝ 54！',
        visual: {
          kind: 'order_ops',
          mode: 'step_highlight',
          ruleTag: '規則 2｜先乘除、後加減',
          tokens: [
            { text: '24' },
            { text: '＋', op: true },
            { text: '6', hi: true },
            { text: '×', op: true, hi: true },
            { text: '5', hi: true }
          ],
          stepLabel: '第一步先算乘法：6 × 5 ＝ 30，接著再算 24 ＋ 30！'
        },
        inputType: 'number',
        answer: 54,
        answerText: '54（6 × 5 ＝ 30，24 ＋ 30 ＝ 54）'
      },
      {
        id: 'om1_3',
        chapter: '規則 3：有括號先算',
        prompt: '算式裡出現括號時，要「先算括號裡面」！請問 (45 − 17) ÷ 4 等於多少？',
        hint: '先算括號裡的減法 45 − 17 ＝ 28，再把結果除以 4：28 ÷ 4 ＝ 7！',
        visual: {
          kind: 'order_ops',
          mode: 'step_highlight',
          ruleTag: '規則 3｜括號裡最優先',
          tokens: [
            { text: '( 45 − 17 )', hi: true },
            { text: '÷', op: true },
            { text: '4' }
          ],
          stepLabel: '第一步先算括號裡：45 − 17 ＝ 28，接著再算 28 ÷ 4！'
        },
        inputType: 'number',
        answer: 7,
        answerText: '7（45 − 17 ＝ 28，28 ÷ 4 ＝ 7）'
      },
      {
        id: 'om1_4',
        chapter: '延伸 1：連減加括號',
        prompt: '可可有 80 元，買筆記本花 24 元，又買鉛筆花 16 元，原式是 80 − 24 − 16。把兩個減數括號起來先算「一共花多少」，會變成哪個算式？',
        hint: '連續扣掉 24 和 16，等於扣掉「24 和 16 的總和」！連減加括號時，括號裡面的減號要變成加號喔！',
        visual: {
          kind: 'order_ops',
          mode: 'compare_rule',
          ruleTag: '連減變形｜減數括起來，減號變加號',
          original: '80 − 24 − 16',
          groupPrompt: '先扣 24 元、再扣 16 元 ＝ 一共扣掉 ( 24 ？ 16 ) 元',
          revealNote: '把兩次花掉的錢「加起來」一次扣掉：減號會變成加號！'
        },
        inputType: 'choice',
        choices: [
          { label: '80 − (24 − 16)', value: 'a' },
          { label: '80 − (24 ＋ 16)', value: 'b' },
          { label: '80 ＋ (24 − 16)', value: 'c' },
          { label: '80 ＋ (24 ＋ 16)', value: 'd' }
        ],
        answer: 'b',
        answerText: '80 − (24 ＋ 16)（連減加括號，減號變加號）'
      },
      {
        id: 'om1_5',
        chapter: '延伸 2：連除加括號',
        prompt: '72 顆糖果先平分給 4 組，每組再平分給 3 人，原式是 72 ÷ 4 ÷ 3。把兩個除數括號起來先算「總人數」，會變成哪個算式？',
        hint: '先除以 4 再除以 3，等於平分給 4 × 3 ＝ 12 個人！連除加括號時，括號裡面的除號要變成乘號喔！',
        visual: {
          kind: 'order_ops',
          mode: 'compare_rule',
          ruleTag: '連除變形｜除數括起來，除號變乘號',
          original: '72 ÷ 4 ÷ 3',
          groupPrompt: '分給 4 組、每組 3 人 ＝ 一共平分給 ( 4 ？ 3 ) 人',
          revealNote: '總人數是 4 組 × 每組 3 人，所以連除加括號時，除號會變成乘號！'
        },
        inputType: 'choice',
        choices: [
          { label: '72 ÷ (4 ÷ 3)', value: 'a' },
          { label: '72 ÷ (4 ＋ 3)', value: 'b' },
          { label: '72 ÷ (4 × 3)', value: 'c' },
          { label: '72 × (4 ÷ 3)', value: 'd' }
        ],
        answer: 'c',
        answerText: '72 ÷ (4 × 3)（連除加括號，除號變乘號）'
      },
      {
        id: 'om1_6',
        chapter: '延伸 3：帶符號搬家',
        prompt: '想把 65 − 28 ＋ 35 裡的 35 移到前面和 65 先湊成 100！記住「運算符號要跟著數字一起移動」，搬家後哪個算式才是對的？',
        hint: '35 前面黏著「＋」，28 前面黏著「−」！整組一起搬家，就會變成 65 ＋ 35 − 28 ＝ 72 喔！',
        visual: {
          kind: 'order_ops',
          mode: 'carry_sign',
          ruleTag: '改變順序｜符號要黏著數字一起搬家',
          first: '65',
          carA: { sign: '−', num: '28' },
          carB: { sign: '＋', num: '35' }
        },
        inputType: 'choice',
        choices: [
          { label: '65 − 35 ＋ 28', value: 'a' },
          { label: '65 ＋ 35 − 28', value: 'b' },
          { label: '65 ＋ 28 − 35', value: 'c' },
          { label: '65 − 35 − 28', value: 'd' }
        ],
        answer: 'b',
        answerText: '65 ＋ 35 − 28（＋35 與 −28 帶著符號一起交換）'
      },
      {
        id: 'om1_7',
        chapter: '文字素養｜超市採買找零',
        prompt: '可可帶了 100 元去超市，買了 3 瓶每瓶 18 元的鮮奶和 1 個 26 元的麵包。請問老闆應該找回可可幾元？',
        hint: '列成算式是 100 − 18 × 3 − 26！先算乘法 18 × 3 ＝ 54，再由左而右算 100 − 54 ＝ 46，46 − 26 ＝ 20 元！',
        visual: { kind: 'expr_builder', nums: ['100', '18', '3', '26'], ops: ['＋', '−', '×', '÷', '(', ')'], targetVal: 20 },
        inputType: 'number',
        unit: '元',
        answer: 20,
        answerText: '20 元（100 − 18 × 3 − 26 ＝ 20）'
      }
    ]
  },

  /* =====================================================================
     高年級：速率大冒險（定義、三公式反推與意義、基礎計算、同向／相向／追趕動畫）
     ===================================================================== */
  'speed-high-1': {
    id: 'speed-high-1',
    grade: 'high',
    gradeLabel: '高年級（5–6 年級）',
    topic: '速率',
    order: 8,
    icon: '🚄',
    title: '高年級｜速率大冒險',
    coverTitle: '速率大冒險！',
    coverDesc: '認識速率＝距離÷時間與三個公式的真實意義，\n從基礎練習到同向、相向、追趕三大動畫題一次精通！',
    subtitle: '速率定義、三公式意義、基礎練習與同向／相向／追趕動畫',
    badgeIcon: '🚄',
    badgeName: '超音速速率大師勳章',
    summary: '理解速率即單位時間內移動的距離（距離÷時間）、反推距離與時間公式的意義，並透過慢速動畫掌握基礎題與同向、相向相遇、追趕問題',
    missions: [
      {
        id: 'sp1_1',
        chapter: '認識速率：比較單位時間的距離',
        prompt: '速率就是速度，用來比較「每個單位時間內移動的距離」（速率 ＝ 距離 ÷ 時間）。按「🏁 慢速起跑比較每秒距離！」觀察：可可 2 秒跑 12 公尺、狐狸 3 秒跑 15 公尺，誰比較快？',
        hint: '把兩人都換算成「每 1 秒跑幾公尺」：可可是 12 ÷ 2 ＝ 6 公尺/秒；狐狸是 15 ÷ 3 ＝ 5 公尺/秒，所以可可比較快！',
        visual: { kind: 'speed_lab', mode: 'compare_race' },
        inputType: 'choice',
        choices: [
          { label: '可可比較快（每秒 6 公尺 ＞ 狐狸每秒 5 公尺）', value: 'koko' },
          { label: '狐狸比較快（因為總共跑了 15 公尺比較長）', value: 'fox' },
          { label: '兩個人一樣快', value: 'same' }
        ],
        answer: 'koko',
        answerText: '可可比較快（12÷2＝6 公尺/秒 ＞ 15÷3＝5 公尺/秒）'
      },
      {
        id: 'sp1_2',
        chapter: '三個公式的反推與真實意義',
        prompt: '點上方切換「求速率／求距離／求時間」看移項與意義！由「速率 ＝ 距離 ÷ 時間」反推，如果想求「花了多少時間」，算式和它的意義是什麼？',
        hint: '每走 1 個單位時間就前進 1 個速率，所以把總距離拿去「除以速率」，看看總距離裡包含幾個速率，就是需要幾個單位時間！',
        visual: { kind: 'speed_lab', mode: 'formula_tri' },
        inputType: 'choice',
        choices: [
          { label: '距離 ÷ 速率（看總距離裡包含幾個「每單位時間走的距離」）', value: 'd_div_s' },
          { label: '距離 × 速率（把距離和速率直接乘起來）', value: 'd_mul_s' },
          { label: '速率 ÷ 距離（用速率去平分距離）', value: 's_div_d' }
        ],
        answer: 'd_div_s',
        answerText: '時間 ＝ 距離 ÷ 速率（看總距離包含幾個速率）'
      },
      {
        id: 'sp1_3',
        chapter: '基礎練習①：求速率（距離 ÷ 時間）',
        prompt: '按下「▶️ 慢速出發觀察軌跡！」看看：小選手花了 4 分鐘跑完 600 公尺，請問他的平均速率是每分鐘幾公尺（公尺/分）？',
        hint: '把 600 公尺平分給 4 分鐘，看看每 1 分鐘跑多遠：600 ÷ 4 ＝ 150 公尺/分！',
        visual: { kind: 'speed_lab', mode: 'basic_track', find: 'speed', dist: 600, time: 4, speed: 150, distUnit: '公尺', timeUnit: '分鐘', speedUnit: '公尺/分', emoji: '🏃' },
        inputType: 'number',
        unit: '公尺/分',
        answer: 150,
        answerText: '150 公尺/分（600 ÷ 4 ＝ 150）'
      },
      {
        id: 'sp1_4',
        chapter: '基礎練習②：求距離（速率 × 時間）',
        prompt: '按慢速出發觀察每 1 分鐘的推進！可可騎腳踏車的速率是每分鐘 250 公尺，連續騎了 6 分鐘，請問一共騎了多少公尺？',
        hint: '每 1 分鐘前進 250 公尺，連續騎 6 分鐘就是 6 個 250 公尺：250 × 6 ＝ 1500 公尺！',
        visual: { kind: 'speed_lab', mode: 'basic_track', find: 'dist', dist: 1500, time: 6, speed: 250, distUnit: '公尺', timeUnit: '分鐘', speedUnit: '公尺/分', emoji: '🚲' },
        inputType: 'number',
        unit: '公尺',
        answer: 1500,
        answerText: '1500 公尺（250 × 6 ＝ 1500）'
      },
      {
        id: 'sp1_5',
        chapter: '基礎練習③：求時間（距離 ÷ 速率）',
        prompt: '按慢速出發觀察高鐵推進！甲城到乙城相距 320 公里，高鐵的速率是每小時 80 公里，請問從甲城開到乙城需要幾小時？',
        hint: '每小時走 80 公里，看看 320 公里裡包含幾個 80 公里：320 ÷ 80 ＝ 4 小時！',
        visual: { kind: 'speed_lab', mode: 'basic_track', find: 'time', dist: 320, time: 4, speed: 80, distUnit: '公里', timeUnit: '小時', speedUnit: '公里/時', emoji: '🚄' },
        inputType: 'number',
        unit: '小時',
        answer: 4,
        answerText: '4 小時（320 ÷ 80 ＝ 4）'
      },
      {
        id: 'sp1_6',
        chapter: '進階情境①：同向而行（拉開距離）',
        prompt: '按動畫看同向出發！可可（80 公尺/分）和狐狸（50 公尺/分）同時同地往「相同方向」出發，經過 5 分鐘後，兩人相距多少公尺？',
        hint: '同向出發時，每 1 分鐘兩人差距拉開 80 − 50 ＝ 30 公尺，5 分鐘共拉開 30 × 5 ＝ 150 公尺！（也可以算 80×5 − 50×5 ＝ 400 − 250 ＝ 150）',
        visual: { kind: 'speed_lab', mode: 'same_dir', v1: 80, v2: 50, time: 5, name1: '🐱 可可', name2: '🦊 狐狸' },
        inputType: 'number',
        unit: '公尺',
        answer: 150,
        answerText: '150 公尺（(80 − 50) × 5 ＝ 150）'
      },
      {
        id: 'sp1_7',
        chapter: '進階情境②：相向而行（相遇問題）',
        prompt: '按動畫看面對面出發！兩地相距 500 公尺，小兔（60 公尺/分）與柴犬（40 公尺/分）同時「相向而行」，請問經過幾分鐘兩人會相遇？',
        hint: '相向而行時，每 1 分鐘兩人合力縮短 60 ＋ 40 ＝ 100 公尺！把 500 公尺走完需要：500 ÷ 100 ＝ 5 分鐘！',
        visual: { kind: 'speed_lab', mode: 'opposite_dir', v1: 60, v2: 40, totalDist: 500, time: 5 },
        inputType: 'number',
        unit: '分鐘',
        answer: 5,
        answerText: '5 分鐘（500 ÷ (60 ＋ 40) ＝ 5）'
      },
      {
        id: 'sp1_8',
        chapter: '進階情境③：追趕問題（後追前）',
        prompt: '按動畫看追趕過程！小龜先領先 120 公尺（速率 30 公尺/分），小兔從後方以 70 公尺/分的速率出發同向追趕，請問幾分鐘後小兔會追上小龜？',
        hint: '小兔每 1 分鐘比小龜多跑 70 − 30 ＝ 40 公尺（每分鐘追近 40 公尺）！要把原本 120 公尺的差距追平需要：120 ÷ 40 ＝ 3 分鐘！',
        visual: { kind: 'speed_lab', mode: 'chase', vFast: 70, vSlow: 30, headStart: 120, time: 3 },
        inputType: 'number',
        unit: '分鐘',
        answer: 3,
        answerText: '3 分鐘（120 ÷ (70 − 30) ＝ 3）'
      }
    ]
  }
});
