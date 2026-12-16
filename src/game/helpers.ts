const segmenter =
  typeof Intl !== 'undefined' && 'Segmenter' in Intl
    ? new Intl.Segmenter('zh', { granularity: 'grapheme' })
    : null;

/** Split string into visual characters (grapheme clusters) so emojis count as 1 */
export function splitGraphemes(str: string): string[] {
  if (segmenter) {
    return Array.from(segmenter.segment(str), (s) => s.segment);
  }
  return Array.from(str);
}

export function countGraphemes(str: string): number {
  return splitGraphemes(str).length;
}

export function getDigits(str: string): number[] {
  const matches = str.match(/\d/g);
  return matches ? matches.map(Number) : [];
}

export function getDigitSum(str: string): number {
  return getDigits(str).reduce((acc, n) => acc + n, 0);
}

const ROMAN_MAP: Record<string, number> = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

const VALID_ROMAN_REGEX =
  /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;

export function parseSingleRoman(token: string): number | null {
  if (!token || !VALID_ROMAN_REGEX.test(token)) return null;
  let total = 0;
  for (let i = 0; i < token.length; i++) {
    const curr = ROMAN_MAP[token[i]];
    const next = ROMAN_MAP[token[i + 1]] ?? 0;
    if (curr < next) {
      total -= curr;
    } else {
      total += curr;
    }
  }
  return total > 0 ? total : null;
}

/** Extract contiguous uppercase Roman numeral sequences [IVXLCDM]+ */
export function extractRomanNumerals(str: string): {
  tokens: string[];
  values: number[];
  invalidTokens: string[];
  product: number;
} {
  const rawTokens = str.match(/[IVXLCDM]+/g) ?? [];
  const values: number[] = [];
  const invalidTokens: string[] = [];

  for (const t of rawTokens) {
    const val = parseSingleRoman(t);
    if (val !== null) {
      values.push(val);
    } else {
      invalidTokens.push(t);
    }
  }

  const product =
    values.length === 0 ? 0 : values.reduce((acc, n) => acc * n, 1);

  return { tokens: rawTokens, values, invalidTokens, product };
}

export function hasLeapYear(str: string): number | null {
  const matches = str.match(/\d{4}/g);
  if (!matches) return null;
  for (const m of matches) {
    const y = Number(m);
    if (y >= 1000 && y <= 2999 && ((y % 4 === 0 && y % 100 !== 0) || y % 400 === 0)) {
      return y;
    }
  }
  return null;
}

export function findPalindrome(str: string, minLen = 3): string | null {
  const chars = splitGraphemes(str.toLowerCase()).filter((c) => !/\s/.test(c));
  for (let i = 0; i <= chars.length - minLen; i++) {
    for (let len = minLen; i + len <= chars.length && len <= 7; len++) {
      const slice = chars.slice(i, i + len);
      // Avoid trivial all-same chars like "aaa" or "111" so it feels like a real palindrome
      const unique = new Set(slice);
      if (unique.size < 2) continue;
      const joined = slice.join('');
      const reversed = [...slice].reverse().join('');
      if (joined === reversed) {
        return joined;
      }
    }
  }
  return null;
}

export function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

/** Generate a 5-letter lowercase CAPTCHA free of digits, Roman uppercase, and confusing letters */
const SAFE_CAPTCHA_CHARS = 'abdefghkmnpqrtwyz';

export function generateCaptcha(exclude: string[] = []): string {
  const excluded = new Set(exclude.map((c) => c.toLowerCase()));
  const pool = SAFE_CAPTCHA_CHARS.split('').filter((c) => !excluded.has(c));
  let result = '';
  for (let i = 0; i < 5; i++) {
    result += pool[Math.floor(Math.random() * pool.length)];
  }
  return result;
}

export function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
