export const SCRIPT_OPTIONS = ["hiragana", "katakana"] as const;
export type ScriptType = (typeof SCRIPT_OPTIONS)[number];

export const KANA_GROUPS = [
  "A-row",
  "KA-row",
  "SA-row",
  "TA-row",
  "NA-row",
  "HA-row",
  "MA-row",
  "YA-row",
  "RA-row",
  "WA-row",
] as const;

export type KanaGroup = (typeof KANA_GROUPS)[number];

export type KanaEntry = {
  kana: string;
  romaji: string;
  script: ScriptType;
  group: KanaGroup;
};

export const GROUP_ROMAJI: Record<KanaGroup, string[]> = {
  "A-row": ["a", "i", "u", "e", "o"],
  "KA-row": ["ka", "ki", "ku", "ke", "ko"],
  "SA-row": ["sa", "shi", "su", "se", "so"],
  "TA-row": ["ta", "chi", "tsu", "te", "to"],
  "NA-row": ["na", "ni", "nu", "ne", "no"],
  "HA-row": ["ha", "hi", "fu", "he", "ho"],
  "MA-row": ["ma", "mi", "mu", "me", "mo"],
  "YA-row": ["ya", "yu", "yo"],
  "RA-row": ["ra", "ri", "ru", "re", "ro"],
  "WA-row": ["wa", "wo", "n"],
};

export const GROUP_GUIDES: Record<KanaGroup, { hint: string; rhythm: string }> = {
  "A-row": { hint: "Open vowels", rhythm: "a · i · u · e · o" },
  "KA-row": { hint: "Crisp k sounds", rhythm: "ka · ki · ku · ke · ko" },
  "SA-row": { hint: "Notice shi", rhythm: "sa · shi · su · se · so" },
  "TA-row": { hint: "chi and tsu bend the pattern", rhythm: "ta · chi · tsu · te · to" },
  "NA-row": { hint: "Soft nasal row", rhythm: "na · ni · nu · ne · no" },
  "HA-row": { hint: "fu is the soft exception", rhythm: "ha · hi · fu · he · ho" },
  "MA-row": { hint: "Gentle m row", rhythm: "ma · mi · mu · me · mo" },
  "YA-row": { hint: "Three-card row", rhythm: "ya · yu · yo" },
  "RA-row": { hint: "Light tapped r", rhythm: "ra · ri · ru · re · ro" },
  "WA-row": { hint: "Finishers", rhythm: "wa · wo · n" },
};

export const KANA_DATA: KanaEntry[] = [
  // Hiragana A-row
  { kana: "あ", romaji: "a", script: "hiragana", group: "A-row" },
  { kana: "い", romaji: "i", script: "hiragana", group: "A-row" },
  { kana: "う", romaji: "u", script: "hiragana", group: "A-row" },
  { kana: "え", romaji: "e", script: "hiragana", group: "A-row" },
  { kana: "お", romaji: "o", script: "hiragana", group: "A-row" },

  // Hiragana KA-row
  { kana: "か", romaji: "ka", script: "hiragana", group: "KA-row" },
  { kana: "き", romaji: "ki", script: "hiragana", group: "KA-row" },
  { kana: "く", romaji: "ku", script: "hiragana", group: "KA-row" },
  { kana: "け", romaji: "ke", script: "hiragana", group: "KA-row" },
  { kana: "こ", romaji: "ko", script: "hiragana", group: "KA-row" },

  // Hiragana SA-row
  { kana: "さ", romaji: "sa", script: "hiragana", group: "SA-row" },
  { kana: "し", romaji: "shi", script: "hiragana", group: "SA-row" },
  { kana: "す", romaji: "su", script: "hiragana", group: "SA-row" },
  { kana: "せ", romaji: "se", script: "hiragana", group: "SA-row" },
  { kana: "そ", romaji: "so", script: "hiragana", group: "SA-row" },

  // Hiragana TA-row
  { kana: "た", romaji: "ta", script: "hiragana", group: "TA-row" },
  { kana: "ち", romaji: "chi", script: "hiragana", group: "TA-row" },
  { kana: "つ", romaji: "tsu", script: "hiragana", group: "TA-row" },
  { kana: "て", romaji: "te", script: "hiragana", group: "TA-row" },
  { kana: "と", romaji: "to", script: "hiragana", group: "TA-row" },

  // Hiragana NA-row
  { kana: "な", romaji: "na", script: "hiragana", group: "NA-row" },
  { kana: "に", romaji: "ni", script: "hiragana", group: "NA-row" },
  { kana: "ぬ", romaji: "nu", script: "hiragana", group: "NA-row" },
  { kana: "ね", romaji: "ne", script: "hiragana", group: "NA-row" },
  { kana: "の", romaji: "no", script: "hiragana", group: "NA-row" },

  // Hiragana HA-row
  { kana: "は", romaji: "ha", script: "hiragana", group: "HA-row" },
  { kana: "ひ", romaji: "hi", script: "hiragana", group: "HA-row" },
  { kana: "ふ", romaji: "fu", script: "hiragana", group: "HA-row" },
  { kana: "へ", romaji: "he", script: "hiragana", group: "HA-row" },
  { kana: "ほ", romaji: "ho", script: "hiragana", group: "HA-row" },

  // Hiragana MA-row
  { kana: "ま", romaji: "ma", script: "hiragana", group: "MA-row" },
  { kana: "み", romaji: "mi", script: "hiragana", group: "MA-row" },
  { kana: "む", romaji: "mu", script: "hiragana", group: "MA-row" },
  { kana: "め", romaji: "me", script: "hiragana", group: "MA-row" },
  { kana: "も", romaji: "mo", script: "hiragana", group: "MA-row" },

  // Hiragana YA-row
  { kana: "や", romaji: "ya", script: "hiragana", group: "YA-row" },
  { kana: "ゆ", romaji: "yu", script: "hiragana", group: "YA-row" },
  { kana: "よ", romaji: "yo", script: "hiragana", group: "YA-row" },

  // Hiragana RA-row
  { kana: "ら", romaji: "ra", script: "hiragana", group: "RA-row" },
  { kana: "り", romaji: "ri", script: "hiragana", group: "RA-row" },
  { kana: "る", romaji: "ru", script: "hiragana", group: "RA-row" },
  { kana: "れ", romaji: "re", script: "hiragana", group: "RA-row" },
  { kana: "ろ", romaji: "ro", script: "hiragana", group: "RA-row" },

  // Hiragana WA-row
  { kana: "わ", romaji: "wa", script: "hiragana", group: "WA-row" },
  { kana: "を", romaji: "wo", script: "hiragana", group: "WA-row" },
  { kana: "ん", romaji: "n", script: "hiragana", group: "WA-row" },

  // Katakana A-row
  { kana: "ア", romaji: "a", script: "katakana", group: "A-row" },
  { kana: "イ", romaji: "i", script: "katakana", group: "A-row" },
  { kana: "ウ", romaji: "u", script: "katakana", group: "A-row" },
  { kana: "エ", romaji: "e", script: "katakana", group: "A-row" },
  { kana: "オ", romaji: "o", script: "katakana", group: "A-row" },

  // Katakana KA-row
  { kana: "カ", romaji: "ka", script: "katakana", group: "KA-row" },
  { kana: "キ", romaji: "ki", script: "katakana", group: "KA-row" },
  { kana: "ク", romaji: "ku", script: "katakana", group: "KA-row" },
  { kana: "ケ", romaji: "ke", script: "katakana", group: "KA-row" },
  { kana: "コ", romaji: "ko", script: "katakana", group: "KA-row" },

  // Katakana SA-row
  { kana: "サ", romaji: "sa", script: "katakana", group: "SA-row" },
  { kana: "シ", romaji: "shi", script: "katakana", group: "SA-row" },
  { kana: "ス", romaji: "su", script: "katakana", group: "SA-row" },
  { kana: "セ", romaji: "se", script: "katakana", group: "SA-row" },
  { kana: "ソ", romaji: "so", script: "katakana", group: "SA-row" },

  // Katakana TA-row
  { kana: "タ", romaji: "ta", script: "katakana", group: "TA-row" },
  { kana: "チ", romaji: "chi", script: "katakana", group: "TA-row" },
  { kana: "ツ", romaji: "tsu", script: "katakana", group: "TA-row" },
  { kana: "テ", romaji: "te", script: "katakana", group: "TA-row" },
  { kana: "ト", romaji: "to", script: "katakana", group: "TA-row" },

  // Katakana NA-row
  { kana: "ナ", romaji: "na", script: "katakana", group: "NA-row" },
  { kana: "ニ", romaji: "ni", script: "katakana", group: "NA-row" },
  { kana: "ヌ", romaji: "nu", script: "katakana", group: "NA-row" },
  { kana: "ネ", romaji: "ne", script: "katakana", group: "NA-row" },
  { kana: "ノ", romaji: "no", script: "katakana", group: "NA-row" },

  // Katakana HA-row
  { kana: "ハ", romaji: "ha", script: "katakana", group: "HA-row" },
  { kana: "ヒ", romaji: "hi", script: "katakana", group: "HA-row" },
  { kana: "フ", romaji: "fu", script: "katakana", group: "HA-row" },
  { kana: "ヘ", romaji: "he", script: "katakana", group: "HA-row" },
  { kana: "ホ", romaji: "ho", script: "katakana", group: "HA-row" },

  // Katakana MA-row
  { kana: "マ", romaji: "ma", script: "katakana", group: "MA-row" },
  { kana: "ミ", romaji: "mi", script: "katakana", group: "MA-row" },
  { kana: "ム", romaji: "mu", script: "katakana", group: "MA-row" },
  { kana: "メ", romaji: "me", script: "katakana", group: "MA-row" },
  { kana: "モ", romaji: "mo", script: "katakana", group: "MA-row" },

  // Katakana YA-row
  { kana: "ヤ", romaji: "ya", script: "katakana", group: "YA-row" },
  { kana: "ユ", romaji: "yu", script: "katakana", group: "YA-row" },
  { kana: "ヨ", romaji: "yo", script: "katakana", group: "YA-row" },

  // Katakana RA-row
  { kana: "ラ", romaji: "ra", script: "katakana", group: "RA-row" },
  { kana: "リ", romaji: "ri", script: "katakana", group: "RA-row" },
  { kana: "ル", romaji: "ru", script: "katakana", group: "RA-row" },
  { kana: "レ", romaji: "re", script: "katakana", group: "RA-row" },
  { kana: "ロ", romaji: "ro", script: "katakana", group: "RA-row" },

  // Katakana WA-row
  { kana: "ワ", romaji: "wa", script: "katakana", group: "WA-row" },
  { kana: "ヲ", romaji: "wo", script: "katakana", group: "WA-row" },
  { kana: "ン", romaji: "n", script: "katakana", group: "WA-row" },
];
