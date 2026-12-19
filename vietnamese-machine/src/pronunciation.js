// Tên âm khi ghép tiếng. Các chữ khác nhau có thể ghi cùng một âm.
const INITIALS = {
  b: "bờ", c: "cờ", ch: "chờ", d: "dờ", đ: "đờ", g: "gờ", gh: "gờ",
  h: "hờ", k: "cờ", kh: "khờ", l: "lờ", m: "mờ", n: "nờ", nh: "nhờ",
  ph: "phờ", s: "sờ", t: "tờ", th: "thờ", v: "vờ"
};

// Vần kết thúc bằng âm tắc được đọc ngắn. Tránh đưa chuỗi như
// "ut", "it", "up" cho bộ tổng hợp vì có thể bị hiểu là tiếng Anh.
const SHORT_RHYMES = {
  ac: "ác", ap: "áp", at: "át", ăp: "ắp", ip: "íp",
  it: "ít", ot: "ót", up: "úp", ut: "út"
};

export function partSound(type, value) {
  if (type === "initial") {
    if (!Object.hasOwn(INITIALS, value)) throw new Error(`Chưa có âm đầu ${value}`);
    return INITIALS[value];
  }
  return type === "rhyme" ? SHORT_RHYMES[value] ?? value : value;
}

export function spellingSteps({ initial, rhyme, tone, word }) {
  const steps = [];
  if (initial) steps.push({ type: "initial", sound: partSound("initial", initial) });
  steps.push({ type: "rhyme", sound: partSound("rhyme", rhyme) });
  if (tone !== "ngang") {
    // Không ghép ra tiếng ngang không tồn tại (but, căp, vit).
    if (initial && !SHORT_RHYMES[rhyme]) steps.push({ type: "blend", sound: initial + rhyme });
    steps.push({ type: "tone", sound: tone });
  }
  steps.push({ type: "word", sound: word });
  return steps;
}
