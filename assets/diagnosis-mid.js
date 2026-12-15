/* 家長 10 題小診斷（中年級分數・小數）
   - 每題的每個錯誤選項都對應一個錯誤觀念（mis），報告依此告訴家長孩子可能卡在哪。
   - level：台灣課綱大約在幾年級學到（3 或 4），報告會依孩子年級判斷「還沒學到」或「可能卡住」。
   - 題目與錯誤觀念上線前須由姚老師審過；修改題目時請同步更新 PR／README 的審題清單。
   - 分數一律寫成「2/7」「2 又 1/4」，畫面由 MathKit.formatFractions 轉成上下式。 */
window.YAOMI_DIAGNOSIS = {
  id: 'diag-mid-v1',
  title: '分數・小數 10 題小診斷',
  scope: '中年級（三～四年級）分數與小數',

  misconceptions: {
    frac_equal_parts: {
      topic: '分數',
      name: '還沒抓到分數要先「平分」',
      think: '只要切成 4 塊、拿 1 塊就是 1/4，沒注意每一塊要一樣大。',
      practice: '拿紙條或吐司一起「對折再對折」，先比比看每一份是不是一樣大，再說出拿到的是幾分之幾。',
      unit: { id: 'frac-low-1', label: '分數探險樂園' }
    },
    frac_part_whole: {
      topic: '分數',
      name: '搞混「拿走的部分」和「全部」',
      think: '把塗色的和沒塗色的拿來比（像 1 塊比 4 塊），或沒數清楚全部平分成幾份。',
      practice: '先問「全部平分成幾份？」寫在下面（分母），再問「拿了幾份？」寫在上面（分子）。用蛋盒、一盒蠟筆練最方便。',
      unit: { id: 'frac-low-1', label: '分數探險樂園' }
    },
    frac_unit_size: {
      topic: '分數',
      name: '以為分母越大，分數就越大',
      think: '5 比 3 大，所以 1/5 個披薩比 1/3 個多。',
      practice: '拿兩張一樣大的紙，一張折成 3 份、一張折成 5 份，各撕 1 份比大小：切越多份，每一份越小。',
      unit: { id: 'frac-low-1', label: '分數探險樂園' }
    },
    frac_add_den: {
      topic: '分數',
      name: '分數加法連分母也一起算',
      think: '把上面加上面、下面也加下面（或乘下面），2/7 ＋ 3/7 就變成 5/14。',
      practice: '用「一盒 7 片餅乾」說故事：拿 2 片再拿 3 片是 5 片，一盒還是 7 片，所以分母不變。',
      unit: { id: 'frac-mid-2', label: '同分母加減與等值分數' }
    },
    frac_mixed: {
      topic: '分數',
      name: '帶分數和假分數換不過來',
      think: '把 2 又 1/4 的數字直接湊在一起（像 3/4、21/4），沒想到 2 個整體裡各有 4 份。',
      practice: '畫 3 個圓、每個切 4 塊，塗出 2 又 1/4，再數數一共塗了幾個 1/4。',
      unit: { id: 'frac-mid-1', label: '假分數與帶分數變身' }
    },
    frac_equiv: {
      topic: '分數',
      name: '等值分數用「加」，不是「乘」',
      think: '分母從 2 變 6 加了 4，分子也加 4；或以為分子不用跟著變。',
      practice: '把紙條對折成 2 份塗 1 份，再把每份切成 3 小份，數數看是 6 份裡的幾份。分子分母要乘同一個數。',
      unit: { id: 'frac-mid-2', label: '同分母加減與等值分數' }
    },
    dec_place: {
      topic: '小數',
      name: '小數的位值還不穩（十分位、百分位）',
      think: '0.1 和 0.01 分不清，或忘了用 0 佔位，像把 2 個 1 和 7 個 0.01 寫成 2.7。',
      practice: '拿捲尺量家人身高，說「1 公尺 7 公分」再寫成 1.07 公尺：1 公分是 0.01 公尺，十分位沒有就寫 0。',
      unit: { id: 'dec-mid-1', label: '二位小數與百格板' }
    },
    dec_longer: {
      topic: '小數',
      name: '以為小數位數越多就越大',
      think: '29 比 3 大，所以 0.29 比 0.3 大。',
      practice: '先把位數補齊再比：0.3 寫成 0.30，再和 0.29 比。也可以在 100 格方格紙上塗塗看。',
      unit: { id: 'dec-mid-1', label: '二位小數與百格板' }
    },
    dec_align: {
      topic: '小數',
      name: '小數加減沒有對齊小數點',
      think: '像整數一樣把最後一位對齊，2.6 和 1.35 就對錯位置了。',
      practice: '直式先把小數點對齊，位數不夠就在後面補 0（2.6 寫成 2.60）再算。',
      unit: { id: 'dec-mid-2', label: '小數加減法與生活應用' }
    },
    dec_borrow: {
      topic: '小數',
      name: '整數減小數不會補 0 借位',
      think: '5 − 1.25 只算 5 − 1 ＝ 4，後面 .25 直接照抄；或借了位卻忘記減掉。',
      practice: '把 5 寫成 5.00 再減，邊借邊說「借 1 個 1，變成 10 個 0.1」。用「5 公升水倒出 1.25 公升」的情境練。',
      unit: { id: 'dec-mid-2', label: '小數加減法與生活應用' }
    }
  },

  questions: [
    {
      id: 'f1',
      topic: '分數',
      level: 3,
      skill: '分數的意義（平分）',
      prompt: '哪一個圖的塗色部分是 1/4？',
      layout: 'grid',
      choices: [
        { value: 'a', label: '①', bar: { parts: [1.6, 0.6, 1, 0.8], shaded: [1] }, mis: 'frac_equal_parts', note: '切成 4 塊但沒有平分' },
        { value: 'b', label: '②', bar: { parts: [1, 1, 1, 1], shaded: [0] }, correct: true, note: '平分成 4 份塗 1 份' },
        { value: 'c', label: '③', bar: { parts: [1, 1, 1, 1, 1], shaded: [0] }, mis: 'frac_part_whole', note: '平分成 5 份塗 1 份（1 塊塗色比 4 塊沒塗）' },
        { value: 'd', label: '④', bar: { parts: [1, 1, 1, 1], shaded: [0, 1, 2] }, mis: 'frac_part_whole', note: '平分成 4 份塗 3 份' }
      ]
    },
    {
      id: 'f2',
      topic: '分數',
      level: 3,
      skill: '單位分數比大小',
      prompt: '同樣大的兩個披薩，可可吃了 1/3 個，小兔吃了 1/5 個。誰吃得比較多？',
      choices: [
        { value: 'koko', label: '可可', correct: true },
        { value: 'rabbit', label: '小兔', mis: 'frac_unit_size' },
        { value: 'same', label: '一樣多', mis: 'frac_unit_size' }
      ]
    },
    {
      id: 'f3',
      topic: '分數',
      level: 3,
      skill: '同分母分數加法',
      prompt: '2/7 ＋ 3/7 ＝ ？',
      choices: [
        { value: '5/14', label: '5/14', mis: 'frac_add_den', note: '分子加分子、分母加分母' },
        { value: '5/7', label: '5/7', correct: true },
        { value: '5/49', label: '5/49', mis: 'frac_add_den', note: '分子相加、分母相乘' }
      ]
    },
    {
      id: 'f4',
      topic: '分數',
      level: 4,
      skill: '帶分數換假分數',
      prompt: '把 2 又 1/4 換成假分數，是多少？',
      choices: [
        { value: '3/4', label: '3/4', mis: 'frac_mixed', note: '2 ＋ 1 當分子' },
        { value: '8/4', label: '8/4', mis: 'frac_mixed', note: '只算 2 × 4，漏加 1' },
        { value: '9/4', label: '9/4', correct: true },
        { value: '21/4', label: '21/4', mis: 'frac_mixed', note: '把 2 和 1 接成 21' }
      ]
    },
    {
      id: 'f5',
      topic: '分數',
      level: 4,
      skill: '等值分數',
      prompt: '1/2 ＝ □/6，□ 裡要填多少？',
      choices: [
        { value: '1', label: '1', mis: 'frac_equiv', note: '以為分子不用變' },
        { value: '3', label: '3', correct: true },
        { value: '5', label: '5', mis: 'frac_equiv', note: '分母加 4，分子也加 4' },
        { value: '12', label: '12', mis: 'frac_equiv', note: '2 × 6' }
      ]
    },
    {
      id: 'd1',
      topic: '小數',
      level: 3,
      skill: '認識 0.1',
      prompt: '3 個 0.1 合起來是多少？',
      choices: [
        { value: '0.03', label: '0.03', mis: 'dec_place', note: '0.1 和 0.01 分不清' },
        { value: '0.3', label: '0.3', correct: true },
        { value: '3', label: '3', mis: 'dec_place', note: '把 0.1 當成 1' }
      ]
    },
    {
      id: 'd2',
      topic: '小數',
      level: 4,
      skill: '二位小數比大小',
      prompt: '0.3 和 0.29，哪一個比較大？',
      choices: [
        { value: '0.3', label: '0.3 比較大', correct: true },
        { value: '0.29', label: '0.29 比較大', mis: 'dec_longer', note: '29 比 3 大' },
        { value: 'eq', label: '一樣大', mis: 'dec_longer' }
      ]
    },
    {
      id: 'd3',
      topic: '小數',
      level: 4,
      skill: '小數的位值',
      prompt: '2 個 1、0 個 0.1 和 7 個 0.01，合起來是多少？',
      choices: [
        { value: '2.7', label: '2.7', mis: 'dec_place', note: '十分位沒有用 0 佔位' },
        { value: '2.07', label: '2.07', correct: true },
        { value: '2.007', label: '2.007', mis: 'dec_place', note: '把百分位放到千分位' },
        { value: '207', label: '207', mis: 'dec_place', note: '忽略小數點' }
      ]
    },
    {
      id: 'd4',
      topic: '小數',
      level: 4,
      skill: '小數加法（對齊小數點）',
      prompt: '2.6 ＋ 1.35 ＝ ？',
      choices: [
        { value: '3.41', label: '3.41', mis: 'dec_align', note: '把 2.6 當成 2.06' },
        { value: '3.95', label: '3.95', correct: true },
        { value: '1.61', label: '1.61', mis: 'dec_align', note: '末位對齊，像 26 ＋ 135' }
      ]
    },
    {
      id: 'd5',
      topic: '小數',
      level: 4,
      skill: '整數減小數（補 0 借位）',
      prompt: '5 − 1.25 ＝ ？',
      choices: [
        { value: '4.25', label: '4.25', mis: 'dec_borrow', note: '5 − 1 ＝ 4，.25 照抄' },
        { value: '3.75', label: '3.75', correct: true },
        { value: '4.75', label: '4.75', mis: 'dec_borrow', note: '小數部分借了位，個位忘記減 1' },
        { value: '1.20', label: '1.20', mis: 'dec_align', note: '把 5 對到最後一位，當成 0.05' }
      ]
    }
  ]
};
