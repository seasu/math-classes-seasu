/* 可可數學探險學院｜低年級進階加減（50/200以內直式）與九九乘法（三關）題庫 */
(function (global) {
  'use strict';
  global.MATH_UNITS = global.MATH_UNITS || {};

  Object.assign(global.MATH_UNITS, {
    /* =====================================================================
       低年級｜50 以內的加減（二位數位值、被加數/加數/和、直式進退位）
       ===================================================================== */
    'early-low-6': {
      id: 'early-low-6',
      grade: 'low',
      gradeLabel: '低年級',
      topic: '數與計算',
      order: 0.45,
      icon: '🧮',
      title: '低年級｜50 以內的加減',
      coverTitle: '50 以內直式計算屋！',
      coverDesc: '認識個位、十位與被加數、加數、和！\n用錢幣學會直式進位與借位，再獨立練計算！',
      badgeIcon: '🧮',
      badgeName: '50以內直式小達人',
      summary: '二位數位值與名稱、10元/1元換錢進退位直式、純直式練習與文字素養題',
      missions: [
        {
          id: 'el6_1',
          chapter: '認識二位數與名稱',
          prompt: '在加法算式「34 ＋ 12 ＝ 46」中，請問哪一個數字是「被加數」？',
          hint: '原本的數寫在最前面（直式最上面），叫做「被加數」，所以 34 是被加數、12 是加數、46 是和！',
          visual: { kind: 'vertical_arith', mode: 'place_intro', a: 34, sampleB: 12, showTerm: 'add' },
          inputType: 'choice',
          choices: [
            { label: '34（原本的數）', value: '34' },
            { label: '12（加上去的數）', value: '12' },
            { label: '46（算出的結果）', value: '46' }
          ],
          answer: '34',
          answerText: '34（被加數 ＋ 加數 ＝ 和）'
        },
        {
          id: 'el6_2',
          chapter: '錢幣＋直式進位',
          prompt: '個位對齊個位、十位對齊十位，滿十進位！請問 27 ＋ 16 ＝ ？',
          hint: '個位 7 ＋ 6 ＝ 13，滿 10 進 1 到十位（上方寫小紅 1），十位 1 ＋ 2 ＋ 1 ＝ 4 → 43！',
          visual: { kind: 'vertical_arith', mode: 'coin_vert', a: 27, b: 16, op: '+' },
          inputType: 'number',
          answer: 43,
          answerText: '43（個位滿 10 進 1 到十位）'
        },
        {
          id: 'el6_3',
          chapter: '錢幣＋直式借位',
          prompt: '個位 2 不夠減 8，需要跟十位借 1 個十！請問 42 − 18 ＝ ？',
          hint: '借來的 10 先減 8 剩 2，加上原本個位的 2 等於 4；十位 3 − 1 ＝ 2 → 24！',
          visual: { kind: 'vertical_arith', mode: 'coin_vert', a: 42, b: 18, op: '-' },
          inputType: 'number',
          answer: 24,
          answerText: '24（十位退 1、個位借 10）'
        },
        {
          id: 'el6_4',
          chapter: '純直式進位練習',
          prompt: '現在拿掉硬幣自己算！個位對齊個位、十位對齊十位：19 ＋ 28 ＝ ？',
          hint: '個位 9 ＋ 8 ＝ 17（寫 7 進 1），十位 1 ＋ 1 ＋ 2 ＝ 4 → 47！',
          visual: { kind: 'vertical_arith', mode: 'pure_vert', a: 19, b: 28, op: '+' },
          inputType: 'number',
          answer: 47,
          answerText: '47'
        },
        {
          id: 'el6_5',
          chapter: '純直式借位練習',
          prompt: '拿掉硬幣直接練直式！個位 0 不夠減 6 要跟十位借 1：50 − 26 ＝ ？',
          hint: '十位 5 劃掉寫 4，個位上方寫 10：個位 10 − 6 ＝ 4，十位 4 − 2 ＝ 2 → 24！',
          visual: { kind: 'vertical_arith', mode: 'pure_vert', a: 50, b: 26, op: '-' },
          inputType: 'number',
          answer: 24,
          answerText: '24'
        },
        {
          id: 'el6_6',
          chapter: '純直式綜合挑戰',
          prompt: '再練一題純直式借位減法！請問 43 − 17 ＝ ？',
          hint: '十位 4 劃掉寫 3，個位借 10：10 − 7 ＋ 3 ＝ 6，十位 3 − 1 ＝ 2 → 26！',
          visual: { kind: 'vertical_arith', mode: 'pure_vert', a: 43, b: 17, op: '-' },
          inputType: 'number',
          answer: 26,
          answerText: '26'
        },
        {
          id: 'el6_7',
          chapter: '文字素養｜貼紙分享',
          prompt: '可可原本有 42 張星星貼紙，送給妹妹 15 張後，可可還剩下幾張貼紙？（先列式再算答案）',
          hint: '列式 42 − 15：個位 2 不夠減 5 向十位借 10，10 − 5 ＋ 2 ＝ 7，十位 3 − 1 ＝ 2 → 27 張！',
          visual: { kind: 'expr_builder', nums: ['42', '15'], ops: ['＋', '−'], targetVal: 27 },
          inputType: 'number',
          unit: '張',
          answer: 27,
          answerText: '27 張（42 − 15 ＝ 27）'
        }
      ]
    },

    /* =====================================================================
       低年級｜200 以內的加減（三位數百位 100 元、進位到百位、連續借位動畫）
       ===================================================================== */
    'early-low-7': {
      id: 'early-low-7',
      grade: 'low',
      gradeLabel: '低年級',
      topic: '數與計算',
      order: 0.48,
      icon: '💵',
      title: '低年級｜200 以內的加減',
      coverTitle: '200 以內換錢直式館！',
      coverDesc: '認識代表 100 元的「百位」！用慢速換錢動畫學會\n十位滿十進百位，以及最關鍵的「連續借位」！',
      badgeIcon: '💵',
      badgeName: '200以內換錢大師',
      summary: '三位數百位概念、進位到百位、連續借位換錢慢速動畫、純直式與素養題',
      missions: [
        {
          id: 'el7_1',
          chapter: '認識三位數與百位',
          prompt: '進入三位數囉！百位代表 100 元。數字「136」是由幾張 100 元、幾個 10 元、幾個 1 元組成的？',
          hint: '百位是 1（1 張 100 元）、十位是 3（3 個 10 元）、個位是 6（6 個 1 元）！',
          visual: { kind: 'vertical_arith', mode: 'place_intro', a: 136, sampleB: 23, hundreds: true, showTerm: 'add' },
          inputType: 'choice',
          choices: [
            { label: '1 張 100 元、3 個 10 元、6 個 1 元', value: '136' },
            { label: '1 張 100 元、6 個 10 元、3 個 1 元', value: '163' },
            { label: '3 張 100 元、1 個 10 元、6 個 1 元', value: '316' }
          ],
          answer: '136',
          answerText: '1 張 100 元、3 個 10 元、6 個 1 元'
        },
        {
          id: 'el7_2',
          chapter: '錢幣＋十位滿十進百位',
          prompt: '十位滿 10 個十元要換成 1 張 100 元進到百位！請問 68 ＋ 57 ＝ ？',
          hint: '個位 8 ＋ 7 ＝ 15（寫 5 進 1），十位 1 ＋ 6 ＋ 5 ＝ 12（寫 2 進 1 到百位）→ 125！',
          visual: { kind: 'vertical_arith', mode: 'coin_vert', a: 68, b: 57, op: '+', hundreds: true },
          inputType: 'number',
          answer: 125,
          answerText: '125（十位滿 10 進 1 到百位）'
        },
        {
          id: 'el7_3',
          chapter: '錢幣＋向百位借 10 個十',
          prompt: '十位 2 不夠減 6，要拿 1 張 100 元換成 10 個 10 元借位！請問 125 − 62 ＝ ？',
          hint: '個位 5 − 2 ＝ 3；十位借來 10 個十變成 12，12 − 6 ＝ 6 → 63！',
          visual: { kind: 'vertical_arith', mode: 'coin_vert', a: 125, b: 62, op: '-', hundreds: true },
          inputType: 'number',
          answer: 63,
          answerText: '63（百位退 1 換 10 個十）'
        },
        {
          id: 'el7_4',
          chapter: '核心重點｜連續借位慢速動畫',
          prompt: '個位 3 不夠減 8、十位又是 0：先拿 100 換 10 個十，再拿 1 個十換 10 個一！請問 103 − 28 ＝ ？',
          hint: '百位 1 變 0、十位先變 10 再退 1 剩 9、個位借到 10：個位 10 − 8 ＋ 3 ＝ 5，十位 9 − 2 ＝ 7 → 75！',
          visual: { kind: 'vertical_arith', mode: 'coin_vert', a: 103, b: 28, op: '-', hundreds: true },
          inputType: 'number',
          answer: 75,
          answerText: '75（連續借位：百換十、十再換一）'
        },
        {
          id: 'el7_5',
          chapter: '純直式進位到百位',
          prompt: '拿掉硬幣自己算！百位、十位、個位對齊好：86 ＋ 79 ＝ ？',
          hint: '個位 6 ＋ 9 ＝ 15（寫 5 進 1），十位 1 ＋ 8 ＋ 7 ＝ 16（寫 6 進 1 到百位）→ 165！',
          visual: { kind: 'vertical_arith', mode: 'pure_vert', a: 86, b: 79, op: '+', hundreds: true },
          inputType: 'number',
          answer: 165,
          answerText: '165'
        },
        {
          id: 'el7_6',
          chapter: '純直式連續借位挑戰',
          prompt: '拿掉硬幣挑戰連續借位！十位是 0 時先跟百位借：105 − 47 ＝ ？',
          hint: '百位 1 退成 0，十位先得 10 再借 1 給個位剩 9：個位 10 − 7 ＋ 5 ＝ 8，十位 9 − 4 ＝ 5 → 58！',
          visual: { kind: 'vertical_arith', mode: 'pure_vert', a: 105, b: 47, op: '-', hundreds: true },
          inputType: 'number',
          answer: 58,
          answerText: '58'
        },
        {
          id: 'el7_7',
          chapter: '文字素養｜買故事書找錢',
          prompt: '小兔帶了 120 元去書店，買了一本 65 元的繪本故事書，老闆應該找回幾元？（先列式再算答案）',
          hint: '列式 120 − 65：個位 0 不夠減 5 跟十位借，十位剩 1 不夠減 6 再跟百位借 → 55 元！',
          visual: { kind: 'expr_builder', nums: ['120', '65'], ops: ['＋', '−'], targetVal: 55 },
          inputType: 'number',
          unit: '元',
          answer: 55,
          answerText: '55 元（120 − 65 ＝ 55）'
        }
      ]
    },

    /* =====================================================================
       低年級｜九九乘法①：2、3、4、5 的乘法
       ===================================================================== */
    'mul-low-1': {
      id: 'mul-low-1',
      grade: 'low',
      gradeLabel: '低年級',
      topic: '乘法',
      order: 0.6,
      icon: '🖐️',
      title: '九九乘法①｜2、3、4、5 的乘法',
      coverTitle: '2、3、4、5 乘法樂園！',
      coverDesc: '誰在相加就放「被乘數」，有幾個就放「乘數」！\n跟著手指、橘子、筷子與小車圖示輕鬆學會乘法！',
      badgeIcon: '🖐️',
      badgeName: '乘法啟蒙小高手',
      summary: '連加變乘法（被乘數×乘數＝積）、2/3/4/5 圖像數算、倍數差與文字素養題',
      missions: [
        {
          id: 'ml1_1',
          chapter: '核心觀念｜誰在相加放被乘數',
          prompt: '一隻手有 5 根手指，3 隻手是 5＋5＋5（5 的 3 倍），應該寫成哪一個乘法算式？',
          hint: '是「5」在連續相加，所以被乘數放 5；有 3 隻手（3 倍），乘數放 3 → 寫成 5 × 3！',
          visual: { kind: 'mul_concept', mode: 'group_add', per: 5, groups: 3, iconType: 'fingers' },
          inputType: 'choice',
          choices: [
            { label: '5 × 3（5 有 3 個）', value: '5x3' },
            { label: '3 × 5（3 有 5 個）', value: '3x5' },
            { label: '5 ＋ 3', value: '5+3' }
          ],
          answer: '5x3',
          answerText: '5 × 3（誰在相加，誰放被乘數！）'
        },
        {
          id: 'ml1_2',
          chapter: '認識被乘數、乘數、積',
          prompt: '一籃橘子有 3 顆，4 籃寫成「3 × 4」。請問哪一個數字是「被乘數」？',
          hint: '每籃 3 顆在相加，寫在乘號前面的是「被乘數 3」，乘號後面是「乘數 4」，結果叫做「積」！',
          visual: { kind: 'mul_concept', mode: 'term_intro', per: 3, groups: 4, iconType: 'oranges', hideProd: true },
          inputType: 'choice',
          choices: [
            { label: '3（每籃幾顆）', value: '3' },
            { label: '4（有幾籃）', value: '4' },
            { label: '12（總共幾顆）', value: '12' }
          ],
          answer: '3',
          answerText: '3（被乘數 × 乘數 ＝ 積）'
        },
        {
          id: 'ml1_3',
          chapter: '2 的乘法｜數筷子',
          prompt: '一雙筷子有 2 根，6 雙筷子（2 × 6）一共有幾根筷子？',
          hint: '2 有 6 個：2、4、6、8、10、12 → 2 × 6 ＝ 12 根！',
          visual: { kind: 'mul_concept', mode: 'group_add', per: 2, groups: 6, iconType: 'chopsticks' },
          inputType: 'number',
          unit: '根',
          answer: 12,
          answerText: '12 根（2 × 6 ＝ 12）'
        },
        {
          id: 'ml1_4',
          chapter: '4 的乘法｜數輪子',
          prompt: '一輛小汽車有 4 個輪子，5 輛小汽車（4 × 5）一共有幾個輪子？',
          hint: '4 有 5 個：4、8、12、16、20 → 4 × 5 ＝ 20 個輪子！',
          visual: { kind: 'mul_concept', mode: 'group_add', per: 4, groups: 5, iconType: 'wheels' },
          inputType: 'number',
          unit: '個',
          answer: 20,
          answerText: '20 個（4 × 5 ＝ 20）'
        },
        {
          id: 'ml1_5',
          chapter: '3 的乘法｜數橘子',
          prompt: '一籃橘子有 3 顆，7 籃橘子（3 × 7）一共有幾顆？',
          hint: '3 有 7 個：3、6、9、12、15、18、21 → 3 × 7 ＝ 21 顆！',
          visual: { kind: 'mul_concept', mode: 'group_add', per: 3, groups: 7, iconType: 'oranges' },
          inputType: 'number',
          unit: '顆',
          answer: 21,
          answerText: '21 顆（3 × 7 ＝ 21）'
        },
        {
          id: 'ml1_6',
          chapter: '倍數差觀念｜多出幾個 5',
          prompt: '請問「5 × 6」比「5 × 2」多出幾個 5？',
          hint: '5 × 6 是 6 個 5，5 × 2 是 2 個 5，6 − 2 ＝ 4，所以多出 4 個 5！',
          visual: { kind: 'mul_concept', mode: 'mul_diff', per: 5, big: 6, small: 2, iconType: 'fingers' },
          inputType: 'number',
          unit: '個 5',
          answer: 4,
          answerText: '4 個 5（6 − 2 ＝ 4）'
        },
        {
          id: 'ml1_7',
          chapter: '文字素養｜舉手數手指',
          prompt: '一隻手有 5 根手指頭，4 位小朋友每人都舉起 1 隻手，一共舉起幾根手指頭？（先列式再算答案）',
          hint: '5 根手指有 4 隻手 → 列式 5 × 4 ＝ 20 根手指頭！',
          visual: { kind: 'expr_builder', nums: ['5', '4'], ops: ['×', '＋', '−'], targetVal: 20 },
          inputType: 'number',
          unit: '根',
          answer: 20,
          answerText: '20 根（5 × 4 ＝ 20）'
        }
      ]
    },

    /* =====================================================================
       低年級｜九九乘法②：6、7、8、9 的乘法
       ===================================================================== */
    'mul-low-2': {
      id: 'mul-low-2',
      grade: 'low',
      gradeLabel: '低年級',
      topic: '乘法',
      order: 0.65,
      icon: '🐙',
      title: '九九乘法②｜6、7、8、9 的乘法',
      coverTitle: '6、7、8、9 乘法探險！',
      coverDesc: '用雞蛋盒、週曆、章魚腳和甜甜圈盒，熟練 6～9 的\n乘法算式、被乘數與乘數意義及倍數差推理！',
      badgeIcon: '🐙',
      badgeName: '九九乘法大將軍',
      summary: '6/7/8/9 圖像連加、被乘數×乘數＝積名稱、倍數差延伸與生活應用題',
      missions: [
        {
          id: 'ml2_1',
          chapter: '位置名稱｜認識乘數',
          prompt: '一盒雞蛋有 6 顆，買 4 盒寫成「6 × 4」。在這個算式中，代表「有 4 盒（倍數）」的「乘數」是哪一個數字？',
          hint: '6 是被乘數（每盒 6 顆在相加），寫在乘號後面的 4 是「乘數」（代表有 4 盒、4 倍）！',
          visual: { kind: 'mul_concept', mode: 'term_intro', per: 6, groups: 4, iconType: 'eggs', hideProd: true },
          inputType: 'choice',
          choices: [
            { label: '4（有 4 盒）', value: '4' },
            { label: '6（每盒 6 顆）', value: '6' },
            { label: '24（全部 24 顆）', value: '24' }
          ],
          answer: '4',
          answerText: '4（乘數代表個數與倍數）'
        },
        {
          id: 'ml2_2',
          chapter: '6 的乘法｜數雞蛋',
          prompt: '一盒雞蛋有 6 顆，5 盒雞蛋（6 × 5）一共有幾顆？',
          hint: '6 有 5 個：6、12、18、24、30 → 6 × 5 ＝ 30 顆！',
          visual: { kind: 'mul_concept', mode: 'group_add', per: 6, groups: 5, iconType: 'eggs' },
          inputType: 'number',
          unit: '顆',
          answer: 30,
          answerText: '30 顆（6 × 5 ＝ 30）'
        },
        {
          id: 'ml2_3',
          chapter: '7 的乘法｜數星期',
          prompt: '一星期有 7 天，4 個星期（7 × 4）一共有幾天？',
          hint: '7 有 4 個：7、14、21、28 → 7 × 4 ＝ 28 天！',
          visual: { kind: 'mul_concept', mode: 'group_add', per: 7, groups: 4, iconType: 'days' },
          inputType: 'number',
          unit: '天',
          answer: 28,
          answerText: '28 天（7 × 4 ＝ 28）'
        },
        {
          id: 'ml2_4',
          chapter: '8 的乘法｜數章魚腳',
          prompt: '一隻章魚有 8 隻腳，6 隻章魚（8 × 6）一共有幾隻腳？',
          hint: '8 有 6 個：8、16、24、32、40、48 → 8 × 6 ＝ 48 隻腳！',
          visual: { kind: 'mul_concept', mode: 'group_add', per: 8, groups: 6, iconType: 'octopus' },
          inputType: 'number',
          unit: '隻',
          answer: 48,
          answerText: '48 隻（8 × 6 ＝ 48）'
        },
        {
          id: 'ml2_5',
          chapter: '9 的乘法｜數甜甜圈',
          prompt: '一盒甜甜圈有 9 個，7 盒甜甜圈（9 × 7）一共有幾個？',
          hint: '9 有 7 個：9 × 7 ＝ 63 個甜甜圈！',
          visual: { kind: 'mul_concept', mode: 'group_add', per: 9, groups: 7, iconType: 'donuts' },
          inputType: 'number',
          unit: '個',
          answer: 63,
          answerText: '63 個（9 × 7 ＝ 63）'
        },
        {
          id: 'ml2_6',
          chapter: '倍數差觀念｜多出幾個 7',
          prompt: '請問「7 × 8」比「7 × 5」多出幾個 7？',
          hint: '7 × 8 是 8 個 7，7 × 5 是 5 個 7，8 − 5 ＝ 3，所以多出 3 個 7！',
          visual: { kind: 'mul_concept', mode: 'mul_diff', per: 7, big: 8, small: 5, iconType: 'days' },
          inputType: 'number',
          unit: '個 7',
          answer: 3,
          answerText: '3 個 7（8 − 5 ＝ 3）'
        },
        {
          id: 'ml2_7',
          chapter: '文字素養｜派對甜甜圈',
          prompt: '一盒甜甜圈有 9 個，可可為同樂會買了 6 盒，一共買了幾個甜甜圈？（先列式再算答案）',
          hint: '每盒 9 個在相加、共有 6 盒 → 列式 9 × 6 ＝ 54 個！',
          visual: { kind: 'expr_builder', nums: ['9', '6'], ops: ['×', '＋', '−'], targetVal: 54 },
          inputType: 'number',
          unit: '個',
          answer: 54,
          answerText: '54 個（9 × 6 ＝ 54）'
        }
      ]
    },

    /* =====================================================================
       低年級｜九九乘法③：0、1 和 10 的乘法
       ===================================================================== */
    'mul-low-3': {
      id: 'mul-low-3',
      grade: 'low',
      gradeLabel: '低年級',
      topic: '乘法',
      order: 0.7,
      icon: '🍬',
      title: '九九乘法③｜0、1 和 10 的乘法',
      coverTitle: '0、1、10 神奇乘法屋！',
      coverDesc: '空盤子 0 顆餅乾、每盤 1 顆草莓、每袋 10 顆糖果！\n搞懂 0、1、10 的乘法秘密與「積」的意思！',
      badgeIcon: '🍬',
      badgeName: '乘法全能冠軍勳章',
      summary: '0 的乘法（任何數乘 0 都是 0）、1 的乘法、10 的乘法、積的名稱與文字素養題',
      missions: [
        {
          id: 'ml3_1',
          chapter: '0 的乘法①｜0 連加還是 0',
          prompt: '每個空盤子裡有 0 顆餅乾，桌上放了 5 個空盤子（0 × 5），一共有幾顆餅乾？',
          hint: '0 ＋ 0 ＋ 0 ＋ 0 ＋ 0 ＝ 0！0 不管有幾個，合起來都還是 0！',
          visual: { kind: 'mul_concept', mode: 'group_add', per: 0, groups: 5, iconType: 'empty_plate' },
          inputType: 'number',
          unit: '顆',
          answer: 0,
          answerText: '0 顆（0 × 5 ＝ 0）'
        },
        {
          id: 'ml3_2',
          chapter: '0 的乘法②｜0 組也是 0',
          prompt: '一盒雞蛋有 6 顆，可可買了 0 盒（一盒也沒買，寫成 6 × 0），一共買到幾顆雞蛋？',
          hint: '6 有 0 個，一盒都沒有買 → 6 × 0 ＝ 0 顆！任何數乘以 0 都是 0！',
          visual: { kind: 'mul_concept', mode: 'group_add', per: 6, groups: 0, iconType: 'eggs' },
          inputType: 'number',
          unit: '顆',
          answer: 0,
          answerText: '0 顆（6 × 0 ＝ 0）'
        },
        {
          id: 'ml3_3',
          chapter: '1 的乘法｜每盤 1 顆草莓',
          prompt: '每個盤子放 1 顆草莓，7 個盤子（1 × 7）一共有幾顆草莓？',
          hint: '1 有 7 個：1＋1＋1＋1＋1＋1＋1 ＝ 7 → 1 × 7 ＝ 7 顆！',
          visual: { kind: 'mul_concept', mode: 'group_add', per: 1, groups: 7, iconType: 'strawberry' },
          inputType: 'number',
          unit: '顆',
          answer: 7,
          answerText: '7 顆（1 × 7 ＝ 7）'
        },
        {
          id: 'ml3_4',
          chapter: '10 的乘法｜十個一數',
          prompt: '一袋糖果有 10 顆，4 袋糖果（10 × 4）一共有幾顆？',
          hint: '10 有 4 個：10、20、30、40 → 10 × 4 ＝ 40 顆！',
          visual: { kind: 'mul_concept', mode: 'group_add', per: 10, groups: 4, iconType: 'candy_bag' },
          inputType: 'number',
          unit: '顆',
          answer: 40,
          answerText: '40 顆（10 × 4 ＝ 40）'
        },
        {
          id: 'ml3_5',
          chapter: '位置名稱｜認識「積」',
          prompt: '乘法算出的結果叫做「積」！被乘數是 10、乘數是 8，請問「10 × 8」的積是多少？',
          hint: '10 有 8 個就是 80，所以 10 × 8 ＝ 80（積是 80）！',
          visual: { kind: 'mul_concept', mode: 'term_intro', per: 10, groups: 8, iconType: 'candy_bag', hideProd: true },
          inputType: 'number',
          answer: 80,
          answerText: '80（被乘數 10 × 乘數 8 ＝ 積 80）'
        },
        {
          id: 'ml3_6',
          chapter: '倍數差觀念｜多出幾個 10',
          prompt: '請問「10 × 6」比「10 × 4」多出幾個 10？',
          hint: '6 個 10 比 4 個 10 多出 6 − 4 ＝ 2 個 10（也就是多 20）！',
          visual: { kind: 'mul_concept', mode: 'mul_diff', per: 10, big: 6, small: 4, iconType: 'candy_bag' },
          inputType: 'number',
          unit: '個 10',
          answer: 2,
          answerText: '2 個 10（6 − 4 ＝ 2）'
        },
        {
          id: 'ml3_7',
          chapter: '文字素養｜糖果大禮包',
          prompt: '一袋糖果有 10 顆，小狐狸買了 5 袋，老闆又多送他 3 顆，小狐狸一共有幾顆糖果？（先列式再算答案）',
          hint: '先算 5 袋：10 × 5 ＝ 50 顆，再加上老闆送的 3 顆：50 ＋ 3 ＝ 53 顆！',
          visual: { kind: 'expr_builder', nums: ['10', '5', '3'], ops: ['×', '＋', '−'], targetVal: 53 },
          inputType: 'number',
          unit: '顆',
          answer: 53,
          answerText: '53 顆（10 × 5 ＋ 3 ＝ 53）'
        }
      ]
    }
  });
})(window);
