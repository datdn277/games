import { spellingSteps } from "./pronunciation.js";

export const TONES = ["ngang", "sắc", "huyền", "hỏi", "ngã", "nặng"];

export const DIFFICULTIES = {
  easy: { label: "Dễ", choices: 3 },
  medium: { label: "Trung bình", choices: 4 },
  hard: { label: "Khó", choices: 6 },
  mixed: { label: "Ngẫu nhiên", choices: 4 }
};

export const WORDS = [
  word("ba", "b", "a", "ngang", "easy", ["m", "c", "t"], ["o", "e", "u"], ["sắc", "huyền"]),
  word("bé", "b", "e", "sắc", "easy", ["m", "c", "t"], ["a", "o", "u"], ["ngang", "huyền"]),
  word("cá", "c", "a", "sắc", "easy", ["b", "n", "m"], ["o", "e", "u"], ["ngang", "huyền"]),
  word("cò", "c", "o", "huyền", "easy", ["b", "n", "m"], ["a", "e", "u"], ["ngang", "sắc"]),
  word("to", "t", "o", "ngang", "easy", ["b", "c", "m"], ["a", "e", "u"], ["sắc", "huyền"]),
  word("mũ", "m", "u", "ngã", "easy", ["b", "n", "t"], ["a", "o", "e"], ["sắc", "nặng"]),

  word("bà", "b", "a", "huyền", "medium", ["d", "m", "đ"], ["an", "am", "at"], ["ngang", "sắc", "nặng"]),
  word("bố", "b", "ô", "sắc", "medium", ["n", "m", "v"], ["o", "ơ", "u"], ["ngang", "huyền", "nặng"]),
  word("mẹ", "m", "e", "nặng", "medium", ["n", "b", "t"], ["a", "ê", "o"], ["ngang", "sắc", "huyền"]),
  word("chó", "ch", "o", "sắc", "medium", ["nh", "c", "th"], ["ô", "a", "e"], ["ngang", "huyền", "nặng"]),
  word("mèo", "m", "eo", "huyền", "medium", ["n", "b", "v"], ["ao", "en", "êu"], ["ngang", "sắc", "nặng"]),
  word("bàn", "b", "an", "huyền", "medium", ["d", "m", "đ"], ["am", "at", "ap"], ["ngang", "sắc", "nặng"]),
  word("bút", "b", "ut", "sắc", "medium", ["n", "m", "v"], ["un", "up", "at"], ["ngang", "huyền", "nặng"]),
  word("đèn", "đ", "en", "huyền", "medium", ["d", "b", "m"], ["em", "an", "ên"], ["ngang", "sắc", "nặng"]),
  word("áo", "", "ao", "sắc", "medium", [], ["eo", "an", "au"], ["ngang", "huyền", "nặng"]),
  word("cam", "c", "am", "ngang", "medium", ["t", "b", "m"], ["an", "at", "ap"], ["sắc", "huyền", "nặng"]),
  word("hoa", "h", "oa", "ngang", "medium", ["l", "m", "th"], ["ao", "oe", "an"], ["sắc", "huyền", "nặng"]),

  word("cặp", "c", "ăp", "nặng", "hard", ["v", "b", "g", "m", "t"], ["at", "an", "am", "ac", "ap"], ["ngang", "sắc", "huyền", "hỏi", "ngã"]),
  word("kẹo", "k", "eo", "nặng", "hard", ["h", "nh", "m", "t", "b"], ["ao", "êu", "en", "ên", "em"], ["ngang", "sắc", "huyền", "hỏi", "ngã"]),
  word("sữa", "s", "ưa", "ngã", "hard", ["l", "ch", "m", "t", "b"], ["au", "ua", "ia", "ui", "ư", "âu"], ["ngang", "sắc", "huyền", "hỏi", "nặng"]),
  word("táo", "t", "ao", "sắc", "hard", ["th", "b", "c", "m", "đ"], ["eo", "au", "oa", "an", "am"], ["ngang", "huyền", "hỏi", "ngã", "nặng"]),
  word("nón", "n", "on", "sắc", "hard", ["l", "m", "b", "t", "nh"], ["ôn", "ong", "om", "an", "ot"], ["ngang", "huyền", "hỏi", "ngã", "nặng"]),
  word("thỏ", "th", "o", "hỏi", "hard", ["t", "n", "ch", "h", "kh"], ["ô", "ơ", "a", "e", "u"], ["ngang", "sắc", "huyền", "ngã", "nặng"]),
  word("gấu", "g", "âu", "sắc", "hard", ["đ", "c", "n", "m", "b"], ["au", "ao", "êu", "ui", "an"], ["ngang", "huyền", "hỏi", "ngã", "nặng"]),
  word("vịt", "v", "it", "nặng", "hard", ["d", "b", "m", "t", "ph"], ["ip", "in", "at", "ut", "an"], ["ngang", "sắc", "huyền", "hỏi", "ngã"])
];

function word(wordText, initial, rhyme, tone, level, initials, rhymes, tones) {
  return {
    word: wordText,
    initial,
    rhyme,
    tone,
    level,
    spelling: spellingSteps({ word: wordText, initial, rhyme, tone }).map(step => step.sound).join(" - "),
    initialOptions: initial ? unique([initial, ...initials]) : [],
    rhymeOptions: unique([rhyme, ...rhymes]),
    toneOptions: unique([tone, ...tones])
  };
}

function unique(values) {
  return [...new Set(values)];
}

export function getWordsForDifficulty(difficulty) {
  return difficulty === "mixed" ? WORDS : WORDS.filter((item) => item.level === difficulty);
}

export function getRoundOptions(item, type, difficulty, random = Math.random) {
  const key = `${type}Options`;
  const target = item[type];
  const wanted = DIFFICULTIES[difficulty]?.choices ?? 4;
  const shortRhyme = /(ch|[cpt])$/.test(item.rhyme);
  const distractors = item[key].filter(value => {
    if (value === target) return false;
    if (type !== "tone") return true;
    return shortRhyme ? ["sắc", "nặng"].includes(value) : value !== "ngang";
  });
  const choiceCount = Math.max(2, Math.min(wanted, distractors.length + 1));
  return shuffle([target, ...shuffle(distractors, random).slice(0, choiceCount - 1)], random);
}

export function shuffle(values, random = Math.random) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
