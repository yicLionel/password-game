import {
  COLOR_CHALLENGES,
  DYNASTIES,
  FORBIDDEN_LETTERS,
  LUCKY_FORTUNE_PACKS,
  MONTHS,
  MORSE_CHALLENGES,
  PET_PROFILES,
  PLANETS,
  POKER_SUITS,
  SOLAR_TERMS,
  SOLFEGE,
  SPONSOR_PACKS,
  TALISMANS,
  TWO_LETTER_ELEMENTS,
  WEEKDAYS,
} from './data';
import {
  countGraphemes,
  extractRomanNumerals,
  findPalindrome,
  generateCaptcha,
  getDigitSum,
  hasLeapYear,
  isPrime,
  pickRandom,
  shuffle,
} from './helpers';
import { GameRun, RuleInstance } from './types';

function makeCaseNumber(): string {
  const prefixes = ['NB', 'PW', 'GZ', 'KT'];
  const num = Math.floor(100 + Math.random() * 900);
  return `${pickRandom(prefixes)}-${num}`;
}

export function generateGameRun(): GameRun {
  const caseNumber = makeCaseNumber();
  const pet = pickRandom(PET_PROFILES);
  const sponsorPack = pickRandom(SPONSOR_PACKS);
  const colorChallenge = pickRandom(COLOR_CHALLENGES);
  const morseChallenge = pickRandom(MORSE_CHALLENGES);
  const luckyPack = pickRandom(LUCKY_FORTUNE_PACKS);
  const crisisType: 'fire' | 'ink' = Math.random() < 0.65 ? 'fire' : 'ink';

  // Pick a safe forbidden letter that doesn't appear in all sponsors or morse word
  const safeForbiddenPool = FORBIDDEN_LETTERS.filter((ch) => {
    const inMorse = morseChallenge.word.includes(ch);
    const allSponsorsHaveIt = sponsorPack.every((s) => s.name.includes(ch));
    return !inMorse && !allSponsorsHaveIt;
  });
  const forbiddenLetter = pickRandom(
    safeForbiddenPool.length > 0 ? safeForbiddenPool : ['q', 'z']
  );

  // Generate CAPTCHA excluding the forbidden letter
  const initialCaptcha = generateCaptcha([forbiddenLetter]);

  // ---------- TIER 1: 基础热身 (Pick 3 from 5, always include min_length first) ----------
  const minLenTarget = pickRandom([6, 7, 8]);
  const tier1First: RuleInstance = {
    id: 'r-min-len',
    templateId: 'min_length',
    tier: 1,
    title: '入场长度门槛',
    description: `你的密码长度至少需要 ${minLenTarget} 个字符。`,
    marginNote: '先随便敲点啥热热身，后面有的你头大。',
    stickyHint: `随便打够 ${minLenTarget} 个字符就行，一个表情符号也算 1 个字符。`,
    widgetType: 'none',
    validate: (pw) => {
      const len = countGraphemes(pw);
      return {
        passed: len >= minLenTarget,
        detail: `当前长度：${len} / ${minLenTarget}`,
      };
    },
  };

  const tier1Optional: RuleInstance[] = [
    {
      id: 'r-digit',
      templateId: 'has_digit',
      tier: 1,
      title: '来点阿拉伯数字',
      description: '密码中必须至少包含 1 个数字（0-9）。',
      marginNote: '别放太多，后面说不定要算加法…',
      stickyHint: '敲一个 0 到 9 之间的数字即可，建议先别写太大的数。',
      widgetType: 'none',
      validate: (pw) => ({
        passed: /\d/.test(pw),
        detail: /\d/.test(pw) ? '已检测到数字' : '还没有发现数字',
      }),
    },
    {
      id: 'r-upper',
      templateId: 'has_upper',
      tier: 1,
      title: '大写字母撑场面',
      description: '密码中必须至少包含 1 个大写英文字母（A-Z）。',
      marginNote: '小声提示：I V X L C D M 同时也是罗马数字哦。',
      stickyHint: '随便加一个大写字母，比如 A、B、H 或顺手和后面的规则共用。',
      widgetType: 'none',
      validate: (pw) => ({
        passed: /[A-Z]/.test(pw),
        detail: /[A-Z]/.test(pw) ? '已检测到大写字母' : '缺少大写字母',
      }),
    },
    {
      id: 'r-special',
      templateId: 'has_special',
      tier: 1,
      title: '加点特殊符号防黑客',
      description: '密码中必须包含至少 1 个特殊符号（如 ! @ # $ % ^ & * ? ~）。',
      marginNote: '黑客最讨厌标点符号了（大概）。',
      stickyHint: '输入 ! @ # $ % ^ & * ? ~ 里的任意一个符号即可。',
      widgetType: 'none',
      validate: (pw) => ({
        passed: /[!@#$%^&*?~_+\-=]/.test(pw),
        detail: /[!@#$%^&*?~_+\-=]/.test(pw) ? '已包含特殊符号' : '缺少特殊符号',
      }),
    },
    {
      id: 'r-chinese',
      templateId: 'has_chinese',
      tier: 1,
      title: '密码得有点中文魂',
      description: '密码中必须至少包含 1 个中文汉字。',
      marginNote: '这可是中文怪谈笔记本！',
      stickyHint: '随便打一个汉字，比如“喵”或“吉”，也能顺便配合后面的中文规则。',
      widgetType: 'none',
      validate: (pw) => ({
        passed: /[\u4e00-\u9fa5]/.test(pw),
        detail: /[\u4e00-\u9fa5]/.test(pw) ? '已检测到汉字' : '还没有汉字',
      }),
    },
  ];

  // ---------- TIER 2: 数字与符号脑洞 (Pick 3 from 6, always include digit_sum + roman) ----------
  const digitSumTarget = pickRandom([24, 26, 28, 30, 32]);
  const digitSumRule: RuleInstance = {
    id: 'r-digit-sum',
    templateId: 'digit_sum',
    tier: 2,
    title: '数字玄学求和',
    description: `密码中出现的所有单个数字相加，总和必须恰好等于 ${digitSumTarget}。`,
    marginNote: '每次加新数字我都得掰手指重算一遍…',
    stickyHint: `把你密码里的每个 0-9 数字逐位相加等于 ${digitSumTarget}（比如 9+9+${digitSumTarget - 18}）。如果后面出现年份，年份里的数字也会算进来！`,
    widgetType: 'none',
    validate: (pw) => {
      const sum = getDigitSum(pw);
      return {
        passed: sum === digitSumTarget,
        detail: `当前数字之和：${sum}（目标 ${digitSumTarget}）`,
      };
    },
  };

  const romanTarget = pickRandom([35, 45, 50, 70, 100]);
  const romanHintMap: Record<number, string> = {
    35: '比如 V(5) 和 VII(7)，隔开写就行（如 V-VII），5×7=35；或者直接写 XXXV(35)！',
    45: '比如 V(5) 和 IX(9) 隔开写（5×9=45），或者直接写 XLV(45)！',
    50: '最省事的写法：单独放一个大写 L(50)！或者 V(5) 和 X(10) 隔开写。',
    70: '比如 VII(7) 和 X(10) 隔开写（7×10=70），或者直接写 LXX(70)！',
    100: '最省事的写法：单独放一个大写 C(100)！或者 X(10) 和 X(10) 隔开写。',
  };
  const romanProductRule: RuleInstance = {
    id: 'r-roman-prod',
    templateId: 'roman_product',
    tier: 2,
    title: '古罗马人的乘法',
    description: `密码中所有「大写罗马数字」（I、V、X、L、C、D、M）相乘的积必须等于 ${romanTarget}。`,
    marginNote: '千万别不小心把其他单词的首字母写成 C、D、M、L！',
    stickyHint: `${romanHintMap[romanTarget]} 注意：所有大写 I/V/X/L/C/D/M 都会被当成罗马数字参与相乘，小写字母不算！`,
    widgetType: 'none',
    validate: (pw) => {
      const { values, invalidTokens, product } = extractRomanNumerals(pw);
      if (invalidTokens.length > 0) {
        return {
          passed: false,
          detail: `发现无法解析的大写罗马字母组合：${invalidTokens.join(', ')}`,
        };
      }
      if (values.length === 0) {
        return {
          passed: false,
          detail: `未检测到大写罗马数字（目标乘积 ${romanTarget}）`,
        };
      }
      return {
        passed: product === romanTarget,
        detail: `当前乘积：${values.join(' × ')} = ${product}（目标 ${romanTarget}）`,
      };
    },
  };

  const tier2Optional: RuleInstance[] = [
    {
      id: 'r-element',
      templateId: 'chemical_element',
      tier: 2,
      title: '炼金术士的签名',
      description: '密码中必须包含一个「双字母化学元素符号」（区分大小写，如 He、Fe、Au）。',
      marginNote: '血泪教训：别用 Cu/Ca/Mg/Li，首字母会撞车罗马数字！',
      stickyHint: '推荐使用首字母不是 I/V/X/L/C/D/M 的安全元素：He（氦）、Ne（氖）、Fe（铁）、Au（金）、Ag（银）、Na（钠）、Zn（锌）。',
      widgetType: 'none',
      validate: (pw) => {
        const found = TWO_LETTER_ELEMENTS.find((el) => pw.includes(el));
        return {
          passed: Boolean(found),
          detail: found ? `已识别化学元素：${found}` : '未检测到双字母化学元素符号',
        };
      },
    },
    {
      id: 'r-leap-year',
      templateId: 'leap_year',
      tier: 2,
      title: '四年等一回的闰年',
      description: '密码中必须包含一个 4 位数的闰年年份（例如 2024 或 2000）。',
      marginNote: '2000 只占数字和 2 点，简直是省预算神器！',
      stickyHint: '能被 4 整除（整百年需被 400 整除）的年份就是闰年，比如 2000（数字和仅 2）、2020（数字和 4）、2024（数字和 8）。',
      widgetType: 'none',
      validate: (pw) => {
        const year = hasLeapYear(pw);
        return {
          passed: year !== null,
          detail: year !== null ? `已找到闰年：${year}` : '还没有检测到 4 位闰年',
        };
      },
    },
    {
      id: 'r-vowels',
      templateId: 'distinct_vowels',
      tier: 2,
      title: '元音字母开大会',
      description: '密码中必须至少包含 4 种不同的英文元音字母（a、e、i、o、u，不区分大小写）。',
      marginNote: '其实顺手写个月份和赞助商就凑齐大半了。',
      stickyHint: '5 个元音是 a、e、i、o、u，凑够其中任意 4 个小写字母就行。',
      widgetType: 'none',
      validate: (pw) => {
        const lower = pw.toLowerCase();
        const found = ['a', 'e', 'i', 'o', 'u'].filter((v) => lower.includes(v));
        return {
          passed: found.length >= 4,
          detail: `已收集元音 (${found.length}/4)：${found.join(', ') || '无'}`,
        };
      },
    },
    {
      id: 'r-palindrome',
      templateId: 'palindrome',
      tier: 2,
      title: '镜子里的对称咒语',
      description: '密码中必须包含一段长度至少为 3 的非单调回文片段（正读反读一样，如 aba、level、101）。',
      marginNote: '像“aaa”这种偷懒的不算哦，至少得有两种不同字符。',
      stickyHint: '随便塞一个像 aba、wow、pop、101 或者“人人人为我”里的“人我人”都可以！',
      widgetType: 'none',
      validate: (pw) => {
        const found = findPalindrome(pw, 3);
        return {
          passed: found !== null,
          detail: found ? `已发现回文片段：「${found}」` : '暂未发现长度 ≥ 3 的回文',
        };
      },
    },
  ];

  // ---------- TIER 3: 主题词库挑战 (Pick 3 from 6) ----------
  const tier3Pool: RuleInstance[] = [
    {
      id: 'r-month',
      templateId: 'month_name',
      tier: 3,
      title: '写下日历上的一页',
      description: '密码中必须包含至少 1 个完整英文月份（不区分大小写）。',
      marginNote: 'may 只有三个字母，懒人福音！',
      stickyHint: '比如 may、june、july、april、march、october 等，全小写写进去最安全。',
      widgetType: 'none',
      validate: (pw) => {
        const lower = pw.toLowerCase();
        const found = MONTHS.find((m) => lower.includes(m));
        return {
          passed: Boolean(found),
          detail: found ? `已包含月份：${found}` : '未检测到英文月份',
        };
      },
    },
    {
      id: 'r-weekday',
      templateId: 'weekday_name',
      tier: 3,
      title: '本周值班日',
      description: '密码中必须包含 1 个完整的英文星期名称（不区分大小写）。',
      marginNote: '反正别写 monday，看着就困。',
      stickyHint: 'monday、tuesday、wednesday、thursday、friday、saturday、sunday 任选其一，建议全小写。',
      widgetType: 'none',
      validate: (pw) => {
        const lower = pw.toLowerCase();
        const found = WEEKDAYS.find((d) => lower.includes(d));
        return {
          passed: Boolean(found),
          detail: found ? `已包含星期：${found}` : '未检测到英文星期',
        };
      },
    },
    {
      id: 'r-planet',
      templateId: 'planet_name',
      tier: 3,
      title: '来自太阳系的凝视',
      description: '密码中必须包含一颗太阳系八大行星的英文名（不区分大小写）。',
      marginNote: '冥王星哭着退出了群聊。',
      stickyHint: '最短的是 mars（火星）或 earth（地球）、venus（金星），全小写即可。',
      widgetType: 'none',
      validate: (pw) => {
        const lower = pw.toLowerCase();
        const found = PLANETS.find((p) => lower.includes(p));
        return {
          passed: Boolean(found),
          detail: found ? `已锁定行星：${found}` : '未检测到太阳系行星英文名',
        };
      },
    },
    {
      id: 'r-poker',
      templateId: 'poker_suit',
      tier: 3,
      title: '怪谈牌桌入场券',
      description: '密码中必须包含至少 1 个扑克牌花色符号（♠ ♥ ♦ ♣）。',
      marginNote: '下面给你备好了橡皮图章，直接点就能盖进密码！',
      stickyHint: '懒得用输入法找符号的话，直接点击规则卡片下方的花色图章按钮即可一键插入。',
      widgetType: 'stamps',
      stampChoices: [...POKER_SUITS],
      validate: (pw) => {
        const found = POKER_SUITS.find((s) => pw.includes(s));
        return {
          passed: Boolean(found),
          detail: found ? `已盖章花色：${found}` : '缺少扑克牌花色符号',
        };
      },
    },
    {
      id: 'r-dynasty-term',
      templateId: 'solar_or_dynasty',
      tier: 3,
      title: '穿越时空的东方暗号',
      description: '密码中必须包含一个中国二十四节气（如立春、清明、冬至）或古代朝代单字（秦/汉/唐/宋/明/清等）。',
      marginNote: '写个“唐”字，顺便连“中文汉字”那条也一起满足了！',
      stickyHint: '输入任意二十四节气（如 清明、夏至、冬至）或朝代（夏/商/周/秦/汉/晋/隋/唐/宋/元/明/清）即可。',
      widgetType: 'none',
      validate: (pw) => {
        const term = SOLAR_TERMS.find((t) => pw.includes(t));
        const dyn = DYNASTIES.find((d) => pw.includes(d));
        const hit = term ?? dyn;
        return {
          passed: Boolean(hit),
          detail: hit ? `已识别东方暗号：${hit}` : '未检测到节气或朝代',
        };
      },
    },
    {
      id: 'r-solfege',
      templateId: 'solfege_note',
      tier: 3,
      title: '给密码哼一段旋律',
      description: '密码中必须包含至少 2 个不同的音乐唱名（do、re、mi、fa、sol、la、si，不区分大小写）。',
      marginNote: '其实很多英文单词里偷偷藏着唱名，比如 solar 里就有 sol 和 la。',
      stickyHint: '在密码里加入任意两个唱名，比如 do 和 mi，或者直接在单词里蹭进去（如 domi）。',
      widgetType: 'none',
      validate: (pw) => {
        const lower = pw.toLowerCase();
        const hits = SOLFEGE.filter((n) => lower.includes(n));
        return {
          passed: hits.length >= 2,
          detail: `已检测到唱名 (${hits.length}/2)：${hits.join(', ') || '无'}`,
        };
      },
    },
  ];

  // ---------- TIER 4: 互动卡片挑战 (Sponsors + CAPTCHA + 1 random puzzle from 3) ----------
  const sponsorRule: RuleInstance = {
    id: 'r-sponsor',
    templateId: 'sponsor_choice',
    tier: 4,
    title: '金主爸爸三选一',
    description: '本页由以下三位神秘赞助商友情提供！请在下列三个品牌中选择一个，将其「英文名」写进密码（不区分大小写）。',
    marginNote: '挑个顺眼的，全小写写进去就不会撞罗马数字！',
    stickyHint: `从卡片里三选一，输入对应品牌的英文名即可（提示：首字母分别是 ${sponsorPack.map((s) => s.name[0]).join(' / ')}）。`,
    widgetType: 'sponsors',
    sponsors: sponsorPack,
    validate: (pw) => {
      const lower = pw.toLowerCase();
      const matched = sponsorPack.find((s) => lower.includes(s.name));
      return {
        passed: Boolean(matched),
        detail: matched ? `赞助商 ${matched.name} 对你竖起了大拇指` : '尚未选择赞助商英文名',
      };
    },
  };

  const captchaRule: RuleInstance = {
    id: 'r-captcha',
    templateId: 'hand_captcha',
    tier: 4,
    title: '证明你不是怪谈本谈',
    description: '请将下方手绘涂鸦板上的 5 位小写字母验证码完整输入密码中。',
    marginNote: '看不清可以点旁边“换一张”，纯小写不坑数字和罗马数字！',
    stickyHint: '这 5 个字符全部是小写英文字母，不含数字和易混淆字符；实在辨认困难就点“换一张”。',
    widgetType: 'captcha',
    validate: (pw, ctx) => {
      const ok = pw.includes(ctx.captcha);
      return {
        passed: ok,
        detail: ok ? '验证码通过，确认是碳基生物！' : '密码中尚未包含当前验证码',
      };
    },
  };

  const tier4ExtraPool: RuleInstance[] = [
    {
      id: 'r-color-swatch',
      templateId: 'color_swatch',
      tier: 4,
      title: '调色盘颜色暗号',
      description: '请观察下方前任测试员涂抹的颜料色卡，并在密码中写出它的颜色名称（中文或英文均可）。',
      marginNote: '色弱友好：点开便利贴有文字提示！',
      stickyHint: colorChallenge.poeticHint,
      widgetType: 'color_swatch',
      colorChallenge,
      validate: (pw) => {
        const lower = pw.toLowerCase();
        const hit = colorChallenge.accepted.find((c) => lower.includes(c));
        return {
          passed: Boolean(hit),
          detail: hit ? `配色对上了！（识别到「${hit}」）` : '尚未写出该色卡对应的颜色名',
        };
      },
    },
    {
      id: 'r-morse',
      templateId: 'morse_code',
      tier: 4,
      title: '地下室的摩斯暗号',
      description: '草稿纸背面截获了一段短电报，请将其破译出的英文小写单词写进密码里。',
      marginNote: '别慌，都是超基础的 2~3 个字母短词！',
      stickyHint: morseChallenge.hint,
      widgetType: 'morse',
      morseChallenge,
      validate: (pw) => {
        const ok = pw.toLowerCase().includes(morseChallenge.word);
        return {
          passed: ok,
          detail: ok ? `电报破译成功：「${morseChallenge.word}」` : '尚未包含破译后的暗号单词',
        };
      },
    },
    {
      id: 'r-lucky-draw',
      templateId: 'lucky_fortune',
      tier: 4,
      title: '今日怪谈护身签',
      description: '从下方三支竹签中任选一支四字暗号，写进密码保平安。',
      marginNote: '选一支你今天最需要的祝福吧。',
      stickyHint: `直接点下面任意一支签就能一键盖进密码里：${luckyPack.join(' / ')}。`,
      widgetType: 'lucky_draw',
      luckyOptions: luckyPack,
      validate: (pw) => {
        const hit = luckyPack.find((w) => pw.includes(w));
        return {
          passed: Boolean(hit),
          detail: hit ? `护身签生效：「${hit}」` : '请从三支签中任选一支放入密码',
        };
      },
    },
  ];

  // ---------- TIER 5: 电子小生物入驻 (2 linked rules) ----------
  const petAdoptRule: RuleInstance = {
    id: 'r-pet-adopt',
    templateId: 'pet_adopt',
    tier: 5,
    title: `收留${pet.name}`,
    description: pet.adoptDesc,
    marginNote: '点击下方头像贴纸可以直接把它放进密码！千万别不小心删掉它。',
    stickyHint: `点击卡片里的 ${pet.emoji} 按钮，或者复制粘贴 ${pet.emoji} 到密码中即可。`,
    widgetType: 'pet_adopt',
    pet,
    stampChoices: [pet.emoji],
    validate: (pw) => {
      const ok = pw.includes(pet.emoji);
      return {
        passed: ok,
        detail: ok ? `${pet.name}已安稳窝在密码里` : `${pet.name}还在外面流浪！`,
      };
    },
  };

  const petFeedRule: RuleInstance = {
    id: 'r-pet-feed',
    templateId: 'pet_feed',
    tier: 5,
    title: `投喂${pet.name}`,
    description: pet.feedDesc,
    marginNote: '饿急了不会 Game Over，但会把你字符挠花哦！',
    stickyHint: `保持密码里至少有 1 个 ${pet.foodEmoji}（${pet.foodName}），可以多屯 2 个防饿！点上方或卡片的投喂按钮就能塞进去。`,
    widgetType: 'pet_feed',
    pet,
    stampChoices: [pet.foodEmoji],
    validate: (pw) => {
      const count = pw.split(pet.foodEmoji).length - 1;
      return {
        passed: count >= 1,
        detail:
          count >= 1
            ? `密码里存有 ${count} 份 ${pet.foodEmoji}，${pet.name}很安心`
            : `粮仓空了！快放至少 1 份 ${pet.foodEmoji} 进来`,
      };
    },
  };

  // ---------- TIER 6: 动态危机 + 怪谈约束 (2 rules) ----------
  const crisisRule: RuleInstance =
    crisisType === 'fire'
      ? {
          id: 'r-fire-crisis',
          templateId: 'fire_crisis',
          tier: 6,
          title: '糟了，草稿纸着火了！',
          description: '密码里突然冒出了小火苗 🔥！请删掉所有 🔥（或点击下方灭火器），防止它继续把旁边字符烧成青烟 💨。',
          marginNote: '别发呆！火苗每过几秒就会烧掉一个邻居字符！',
          stickyHint: '手动把密码里的 🔥 全部删掉，或者直接点击下面红色的“一键灭火 🧯”按钮！',
          widgetType: 'fire_crisis',
          validate: (pw) => {
            const hasFire = pw.includes('🔥');
            return {
              passed: !hasFire,
              detail: hasFire ? '火势蔓延中！快清除 🔥！' : '火苗已全部扑灭，安全！',
            };
          },
        }
      : {
          id: 'r-ink-crisis',
          templateId: 'ink_crisis',
          tier: 6,
          title: '钢笔漏墨事故！',
          description: '一滴黑墨水砸进了你的密码，混入了墨渍 ⬛！请把所有 ⬛ 擦除干净（删掉或点击吸墨纸）。',
          marginNote: '不擦干净的话，墨渍会慢慢晕染把旁边字符也染黑！',
          stickyHint: '把密码里的 ⬛ 全部删掉，或者直接点下方“吸墨纸一键擦除 🧻”按钮！',
          widgetType: 'ink_crisis',
          validate: (pw) => {
            const hasInk = pw.includes('⬛');
            return {
              passed: !hasInk,
              detail: hasInk ? '墨渍正在晕染！快清理 ⬛！' : '纸面已擦拭干净！',
            };
          },
        };

  const tier6ExtraPool: RuleInstance[] = [
    {
      id: 'r-forbidden',
      templateId: 'forbidden_letter',
      tier: 6,
      title: `怪谈禁忌：禁止出现「${forbiddenLetter}」`,
      description: `本卷宗的绝对禁忌——密码中绝对不可以包含字母「${forbiddenLetter}」（无论大小写）。`,
      marginNote: '已为你确认过，它不会和本局验证码或赞助商撞车。',
      stickyHint: `检查密码里有没有不小心打进字母 ${forbiddenLetter} 或 ${forbiddenLetter.toUpperCase()}，有的话换个词或删掉即可。`,
      widgetType: 'none',
      validate: (pw) => {
        const hasForbidden = pw.toLowerCase().includes(forbiddenLetter);
        return {
          passed: !hasForbidden,
          detail: hasForbidden
            ? `警报！密码中发现了禁忌字母「${forbiddenLetter}」`
            : `很安全，没有触碰禁忌「${forbiddenLetter}」`,
        };
      },
    },
    {
      id: 'r-talisman',
      templateId: 'talisman_emoji',
      tier: 6,
      title: '贴一张怪谈护身符',
      description: '为了防止密码在半夜自己跑掉，请贴入至少 1 枚护身符（🍀 🧿 🏮 ⭐ 任选其一）。',
      marginNote: '贴纸在下面，挑一张看着最吉利的。',
      stickyHint: '点击下方任意一枚护身符印章即可直接插入密码。',
      widgetType: 'stamps',
      stampChoices: [...TALISMANS],
      validate: (pw) => {
        const hit = TALISMANS.find((t) => pw.includes(t));
        return {
          passed: Boolean(hit),
          detail: hit ? `护身符 ${hit} 正在发光庇佑密码` : '还没有贴上护身符',
        };
      },
    },
  ];

  // ---------- TIER 7: 终极收官规则 (Pick 1 from 3) ----------
  const parityIsEven = Math.random() < 0.5;
  const tier7Pool: RuleInstance[] = [
    {
      id: 'r-parity',
      templateId: 'length_parity',
      tier: 7,
      title: '强迫症终极验收',
      description: `最后一步！你的密码总字符数必须是「${parityIsEven ? '偶数' : '奇数'}」。`,
      marginNote: '差 1 位的话，随便在末尾加个无害的小写字母或汉字就行~',
      stickyHint: `看看输入框右上角的字数统计，只要凑成${parityIsEven ? '双数（能被 2 整除）' : '单数（不能被 2 整除）'}即可通关！注意别加数字或大写罗马字母。`,
      widgetType: 'none',
      validate: (pw) => {
        const len = countGraphemes(pw);
        const ok = len > 0 && (parityIsEven ? len % 2 === 0 : len % 2 === 1);
        return {
          passed: ok,
          detail: `当前长度 ${len}（${len % 2 === 0 ? '偶数' : '奇数'}，需要${parityIsEven ? '偶数' : '奇数'}）`,
        };
      },
    },
    {
      id: 'r-period-end',
      templateId: 'period_ending',
      tier: 7,
      title: '给怪谈画上句号',
      description: '最后一步！请用一个句号（英文 . 或中文 。）作为密码的最后一个字符，宣告封印完成。',
      marginNote: '有始有终，才是最强密码的仪式感。',
      stickyHint: '在密码最末尾敲一个 . 或 。 即可，不要在句号后面留空格！',
      widgetType: 'none',
      validate: (pw) => {
        const ok = pw.endsWith('.') || pw.endsWith('。');
        return {
          passed: ok,
          detail: ok ? '完美收尾，封印已就绪！' : '密码末尾还缺少一个 . 或 。',
        };
      },
    },
    {
      id: 'r-prime-len',
      templateId: 'prime_length',
      tier: 7,
      title: '质数长度封印',
      description: '最后一步！密码的总字符数必须是一个「质数」（如 29、31、37、41、43、47、53、59、61）。',
      marginNote: '数学老师看到这里流下了欣慰的泪水。',
      stickyHint: '常见质数参考：23、29、31、37、41、43、47、53、59、61、67、71。加几个安全的小写字母或汉字凑到最近的质数即可！',
      widgetType: 'none',
      validate: (pw) => {
        const len = countGraphemes(pw);
        const ok = isPrime(len);
        return {
          passed: ok,
          detail: ok ? `长度 ${len} 是质数！完美！` : `当前长度 ${len} 还不是质数`,
        };
      },
    },
  ];

  // Assemble the curated 17-rule sequence!
  const rules: RuleInstance[] = [
    tier1First,
    ...shuffle(tier1Optional).slice(0, 2), // 3 Tier-1 rules
    digitSumRule,
    romanProductRule,
    ...shuffle(tier2Optional).slice(0, 1), // 3 Tier-2 rules
    ...shuffle(tier3Pool).slice(0, 3), // 3 Tier-3 rules
    sponsorRule,
    captchaRule,
    ...shuffle(tier4ExtraPool).slice(0, 1), // 3 Tier-4 rules
    petAdoptRule,
    petFeedRule, // 2 Tier-5 rules
    crisisRule,
    ...shuffle(tier6ExtraPool).slice(0, 1), // 2 Tier-6 rules
    pickRandom(tier7Pool), // 1 Tier-7 finale rule
  ];

  return {
    caseNumber,
    rules,
    pet,
    initialCaptcha,
    crisisType,
  };
}
