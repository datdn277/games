"use strict";
const $ = (id) => document.getElementById(id);
const board = $("board");
const blue = "#2581f5",
  orange = "#ff8318",
  pink = "#ff5081";
const palette = [
  [blue, "Xanh dương"],
  [orange, "Cam"],
  ["#eb4596", "Hồng"],
  ["#9162ed", "Tím"],
  ["#00b78b", "Xanh lá"],
];
// Points are grid intersections. Each sample goes from one point on the fold to another.
const levels = [
  [
    "Trái tim",
    "x",
    [
      [5, 2],
      [4, 1],
      [2, 1],
      [1, 2],
      [1, 3],
      [5, 7],
    ],
  ],
  [
    "Khung tranh",
    "x",
    [
      [5, 1],
      [2, 1],
      [2, 7],
      [5, 7],
    ],
  ],
  [
    "Bậc thang",
    "y",
    [
      [2, 4],
      [2, 1],
      [6, 1],
      [6, 3],
      [8, 3],
      [8, 4],
    ],
  ],
  [
    "Dấu cộng",
    "y",
    [
      [2, 4],
      [2, 3],
      [4, 3],
      [4, 1],
      [6, 1],
      [6, 3],
      [8, 3],
      [8, 4],
    ],
  ],
  [
    "Ngôi nhà",
    "x",
    [
      [5, 1],
      [8, 4],
      [8, 7],
      [5, 7],
    ],
  ],
  [
    "Viên ngọc",
    "y",
    [
      [1, 4],
      [4, 7],
      [6, 7],
      [9, 4],
    ],
  ],
  [
    "Mũi tên",
    "y",
    [
      [1, 4],
      [1, 3],
      [6, 3],
      [6, 1],
      [9, 4],
    ],
  ],
  [
    "Lâu đài",
    "x",
    [
      [5, 2],
      [4, 2],
      [4, 3],
      [3, 3],
      [3, 1],
      [1, 1],
      [1, 7],
      [5, 7],
    ],
  ],
  [
    "Chiếc nơ",
    "y",
    [
      [1, 4],
      [1, 1],
      [5, 3],
      [9, 1],
      [9, 4],
    ],
  ],
  [
    "Đầu mèo",
    "x",
    [
      [5, 2],
      [7, 2],
      [9, 0],
      [9, 5],
      [7, 7],
      [5, 7],
    ],
  ],
  [
    "Tên lửa",
    "y",
    [
      [1, 4],
      [1, 5],
      [3, 5],
      [3, 7],
      [4, 7],
      [6, 5],
      [8, 5],
      [9, 4],
    ],
  ],
  [
    "Cánh bướm",
    "x",
    [
      [5, 3],
      [3, 1],
      [1, 1],
      [1, 3],
      [2, 4],
      [1, 5],
      [1, 7],
      [3, 7],
      [5, 5],
    ],
  ],
];
let level = 0,
  creative = false,
  drawing = [],
  startEnd = 0,
  hint = false,
  won = false;
let paintAxis = "x",
  ink = blue,
  strokes = [],
  pen = null,
  pointer = null,
  busy = false,
  keyboard = null;
let sound = true,
  audio;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let done = new Set();
try {
  done = new Set(JSON.parse(localStorage.getItem("mirror-wins") || "[]"));
  sound = localStorage.getItem("mirror-sound") !== "off";
} catch {}
function remember(key, value) {
  try {
    localStorage.setItem("mirror-" + key, value);
  } catch {}
}
function chime(...notes) {
  if (!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === "suspended") audio.resume();
  notes.forEach((f, i) => {
    const o = audio.createOscillator(),
      g = audio.createGain(),
      t = audio.currentTime + i * 0.12;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.014);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.33);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + 0.36);
  });
}
const narration = new Audio();
function voice(name) {
  narration.pause();
  if (!sound || !name) return;
  narration.src = "voice/" + name + ".wav";
  narration.play().catch(() => {});
}
function demoStep() {
  const t = narration.currentTime;
  const count = t < 8.58 ? 0 : t < 9.17 ? 1 : 2;
  $("countLine").style.strokeDasharray = count * 45 + " 100";
  $("cellCount").textContent = count ? count + " ô" : "";
  $("orangeDot").style.opacity = count === 2 ? 1 : 0;
  $("demo").style.animation = "none";
  const fraction = reduced ? Number(t > 12) : Math.min(1, Math.max(0, (t - 11.4) / 1.35));
  $("demo").setAttribute("cx", 180 - 90 * Math.cos(fraction * Math.PI));
  if (modal.open && !narration.paused) requestAnimationFrame(demoStep);
  else resetDemo();
}
function resetDemo() {
  $("demo").setAttribute("cx", 90);
  $("demo").style.animation = "";
  $("countLine").style.strokeDasharray = "";
  $("cellCount").textContent = "2 ô";
  $("orangeDot").style.opacity = 1;
}
function updateSound() {
  $("sound").setAttribute("aria-pressed", sound);
  $("sound").title = sound ? "Tắt âm thanh" : "Bật âm thanh";
}
$("sound").onclick = () => {
  sound = !sound;
  voice();
  updateSound();
  remember("sound", sound ? "on" : "off");
  chime(600, 800);
};
updateSound();
const axis = () => (creative ? paintAxis : levels[level][1]);
const sample = () => levels[level][2];
const vertical = () => axis() === "x";
const reflect = ([x, y]) => (vertical() ? [10 - x, y] : [x, 8 - y]);
const same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1];
const scale = ([x, y]) => [100 * x, 100 * y];
const coord = (p) => scale(p).join(",");
const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const line = (points, color, width = 12, attrs = "") =>
  `<polyline points="${points.map(coord).join(" ")}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${attrs}/>`;
const area = (pts, color) => `<polygon points="${pts.map(coord).join(" ")}" fill="${color}"/>`;
const dot = ([x, y], color, r = 13, attrs = "") =>
  `<circle cx="${100 * x}" cy="${100 * y}" r="${r}" fill="${color}" ${attrs}/>`;
const ring = (p, c, r = 15) => dot(p, "white", r, `stroke="${c}" stroke-width="8"`);
const glow = (p, c) =>
  dot(p, c, 34, 'opacity=".28" class="pulse"') + dot(p, c, 23, 'stroke="white" stroke-width="6"');
const editable = (p) =>
  creative || (vertical() ? (p[0] - 5) * (sample()[1][0] - 5) <= 0 : (p[1] - 4) * (sample()[1][1] - 4) <= 0);
const solution = () => (startEnd ? [...sample()].reverse() : sample()).map(reflect);
const current = () => (creative ? pen : drawing.at(-1) || sample()[startEnd ? sample().length - 1 : 0]);

// Compare elementary segments so a long straight line and several short lines are equivalent.
function expand(points) {
  const out = points.slice(0, 1);
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i - 1],
      dx = points[i][0] - x,
      dy = points[i][1] - y;
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    const n = gcd(Math.abs(dx), Math.abs(dy));
    for (let k = 1; k <= n; k++) out.push([x + (k * dx) / n, y + (k * dy) / n]);
  }
  return out;
}
function compare() {
  const goal = expand(solution()),
    actual = expand([solution()[0], ...drawing]);
  let count = 0;
  while (same(goal[count], actual[count])) count++;
  return {
    goal,
    actual,
    count,
    wrong: count < actual.length,
    complete: count === actual.length && count === goal.length,
  };
}
function grid() {
  let content = "";
  for (let x = 0; x <= 10; x++)
    content += line(
      [
        [x, 0],
        [x, 8],
      ],
      "#cde6fb",
      2.6,
    );
  for (let y = 0; y <= 8; y++)
    content += line(
      [
        [0, y],
        [10, y],
      ],
      "#cde6fb",
      2.6,
    );
  for (let x = 0; x <= 10; x++) for (let y = 0; y <= 8; y++) content += dot([x, y], "#89bcec", 8.2);
  $("grid").innerHTML = content;
}
function renderBase() {
  const ends = vertical()
    ? [
        [5, -0.36],
        [5, 8.36],
      ]
    : [
        [-0.36, 4],
        [10.36, 4],
      ];
  $("axis").innerHTML =
    line(ends, "#fff", 13) +
    line(ends, pink, 7.5, 'stroke-dasharray="18 17"') +
    ends.map((p) => dot(p, pink, 11)).join("");
  $("model").innerHTML = creative
    ? ""
    : area(sample(), "url(#ice)") +
      line(sample(), blue, 15) +
      sample()
        .map((p) => ring(p, blue, 13))
        .join("");
  $("levels").querySelector("span").textContent = creative ? "Chọn màn" : `Màn ${level + 1}/${levels.length}`;
  $("challenge").setAttribute("aria-pressed", !creative);
  $("create").setAttribute("aria-pressed", creative);
  $("paint").hidden = !creative;
  $("hint").hidden = creative;
  $("vertical").setAttribute("aria-pressed", vertical());
  $("horizontal").setAttribute("aria-pressed", !vertical());
  document.body.classList.toggle("creative", creative);
  render();
}
function say(title, tip) {
  $("heading").textContent = title;
  $("tip").textContent = tip;
}
function paintLines() {
  return strokes
    .map(({ a, b, color }) => line([a, b], color, 15) + line([reflect(a), reflect(b)], color, 15))
    .join("");
}
function render() {
  $("guide").innerHTML = "";
  $("cursor").innerHTML = keyboard ? ring(keyboard, "#7e38f4", 24) : "";
  $("action").innerHTML = creative
    ? icon("saveIcon") + "Lưu tranh"
    : won
      ? (done.size === levels.length && level === levels.length - 1 ? "Chơi lại" : "Màn tiếp") +
        icon("nextIcon")
      : icon("foldIcon") + "Gấp thử";
  $("undo").disabled = $("reset").disabled = !(creative ? pen || strokes.length : drawing.length || startEnd);
  $("hint").disabled = won;
  if (creative) {
    $("drawing").innerHTML = paintLines() + (pen ? glow(pen, ink) : "");
    say(
      "Gương thần kỳ",
      pen
        ? "Chạm lại chấm sáng khi muốn nhấc bút nhé!"
        : "Vẽ ở bên nào cũng được. Nhìn xem bên kia hiện ra gì nhé!",
    );
    return;
  }
  const points = [solution()[0], ...drawing];
  $("drawing").innerHTML =
    (won ? area(points, "#ffd98499") : "") +
    line(points, orange, 15) +
    points.map((p) => ring(p, orange, 13)).join("");
  if (won) {
    if (done.size === levels.length && level === levels.length - 1)
      say("Giỏi quá!", "Con đã ghép khớp cả 12 hình. Thử tự vẽ một hình mới nhé!");
    else say("Khớp rồi!", `Hai nửa ${levels[level][0].toLowerCase()} chồng khít khi gấp theo đường hồng.`);
    return;
  }
  $("guide").innerHTML = glow(current(), orange);
  if (hint) {
    showHint();
    return;
  }
  if (!drawing.length) {
    say(
      "Vẽ nửa còn lại!",
      `Từ chấm cam, nối các chấm ${vertical() ? (editable([10, 4]) ? "bên phải" : "bên trái") : editable([5, 8]) ? "phía dưới" : "phía trên"} đường hồng nhé!`,
    );
    if (level === 0 && !startEnd) {
      const first = solution()[1];
      $("guide").innerHTML =
        line([current(), first], orange, 9, 'stroke-dasharray="14 17"') +
        ring(first, orange, 13) +
        $("guide").innerHTML +
        `<image href="art/pencil.svg" x="502" y="74" width="125" height="125" transform="rotate(31 510 195)"/>`;
    }
  } else if (same(current(), solution().at(-1))) {
    say("Gấp thử nào!", "Hai nửa có chồng khít lên nhau không nhỉ?");
  } else
    say(
      "Nối tiếp nhé!",
      vertical() ? "Cùng hàng, cách đường hồng cùng số ô nhé!" : "Cùng cột, cách đường hồng cùng số ô nhé!",
    );
}
function showHint() {
  const { goal, actual, count, wrong, complete } = compare();
  if (complete) {
    say("Đủ nét rồi!", "Bấm Gấp thử để xem hai nửa có khớp nhau không nhé!");
    return;
  }
  if (wrong) {
    const a = actual[count - 1],
      b = actual[count];
    $("guide").innerHTML += line([a, b], "#ed3665", 18) + ring(b, "#ed3665", 18);
    voice("undo");
    say("Nhìn nét đỏ nhé!", "Bấm Hoàn tác để lùi một nét rồi thử đếm ô lại nhé.");
    return;
  }
  const next = solution().find((p) => goal.findIndex((q) => same(p, q)) >= count);
  pairGuide(next, true);
}
function pairGuide(next, connect) {
  const src = reflect(next),
    mid = [(src[0] + next[0]) / 2, (src[1] + next[1]) / 2];
  const n = Math.abs(vertical() ? next[0] - 5 : next[1] - 4);
  voice(n ? (vertical() ? "row" : "column") : "axis");
  let guide = connect ? line([current(), next], orange, 9, 'stroke-dasharray="14 17"') : "";
  if (n) {
    for (const [p, c] of [
      [src, blue],
      [next, orange],
    ]) {
      guide += line([mid, p], c, 7, 'stroke-dasharray="10 14"');
      const x = (p[0] + mid[0]) * 50 + (vertical() ? 0 : p[0] > 9 ? -52 : 52),
        y = (p[1] + mid[1]) * 50 + (vertical() ? (p[1] === 0 ? 54 : -51) : 0);
      guide += `<rect x="${x - 43}" y="${y - 26}" width="86" height="52" rx="21" fill="${c}"/><text x="${x}" y="${y + 12}" font-family="Baloo,sans-serif" font-weight="800" font-size="36" text-anchor="middle" fill="white">${n} ô</text>`;
    }
    say("Cùng đếm ô!", `Từ đường hồng, đếm ${n} ô mỗi bên trên cùng một ${vertical() ? "hàng" : "cột"}.`);
  } else say("Ngay trên trục!", "Chấm trên đường hồng đứng yên khi gấp. Nối tới đó nhé!");
  $("guide").innerHTML += guide + ring(src, blue, 16) + glow(next, orange);
}
function addPoint(p) {
  if (busy || (!creative && won) || !p) return;
  voice();
  if (!editable(p)) {
    if (sample().some((v) => same(v, p))) {
      hint = false;
      render();
      $("guide").innerHTML = ring(current(), orange);
      pairGuide(reflect(p), false);
      return;
    }
    say(
      "Đổi bên nhé!",
      vertical()
        ? "Vẽ bên kia đường hồng, cùng hàng với chấm xanh."
        : "Vẽ phía đối diện, cùng cột với chấm xanh.",
    );
    return;
  }
  if (creative) {
    if (pen) strokes.push({ a: pen, b: p, color: ink });
    pen = p;
  } else if (!drawing.length && (same(p, sample()[0]) || same(p, sample().at(-1)))) {
    startEnd = Number(!same(p, sample()[0]));
  } else if (!same(p, current())) {
    drawing.push(p);
  } else return;
  hint = false;
  chime([392, 440, 494, 523, 587, 659, 784, 880][(creative ? strokes.length : drawing.length) % 8]);
  render();
}
function point(e) {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(board.getScreenCTM().inverse());
  const x = Math.round(p.x / 100),
    y = Math.round(p.y / 100);
  return {
    p: x >= 0 && x <= 10 && y >= 0 && y <= 8 ? [x, y] : null,
    distance: Math.hypot(p.x - x * 100, p.y - y * 100),
  };
}
board.onpointerdown = (e) => {
  if (pointer || busy || (!creative && won) || e.button !== 0) return;
  keyboard = null;
  const { p } = point(e);
  if (!p) return;
  board.setPointerCapture(e.pointerId);
  pointer = { id: e.pointerId, lift: creative && same(p, pen), last: p };
  if (!same(current(), p)) addPoint(p);
};
board.onpointermove = (e) => {
  if (pointer?.id !== e.pointerId) return;
  const { p, distance } = point(e);
  if (p && distance < 28 && !same(p, pointer.last)) {
    pointer.lift = false;
    pointer.last = p;
    if (editable(p)) addPoint(p);
  }
};
board.onpointerup = (e) => {
  if (pointer?.id !== e.pointerId) return;
  const { p } = point(e);
  if (p && !same(p, pointer.last) && editable(p)) addPoint(p);
  else if (pointer.lift) {
    pen = null;
    render();
  }
  pointer = null;
};
board.onlostpointercapture = () => {
  pointer = null;
};
board.onkeydown = (e) => {
  if (busy || (!creative && won)) return;
  if (e.key === "Backspace") {
    e.preventDefault();
    $("undo").click();
    return;
  }
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    if (creative && pen && same(pen, keyboard)) {
      pen = null;
      render();
    } else addPoint(keyboard);
    return;
  }
  const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (!step) return;
  e.preventDefault();
  const [x, y] = keyboard || current() || [5, 4];
  keyboard = [Math.min(10, Math.max(0, x + step[0])), Math.min(8, Math.max(0, y + step[1]))];
  $("cursor").innerHTML = ring(keyboard, "#7e38f4", 24);
};
board.onblur = () => {
  keyboard = null;
  $("cursor").innerHTML = "";
};
$("undo").onclick = () => {
  if (busy) return;
  voice();
  if (creative) {
    pen = strokes.pop()?.a || null;
  } else {
    if (drawing.length) drawing.pop();
    else startEnd = 0;
    won = false;
  }
  hint = false;
  chime(350);
  render();
};
function clearChallenge() {
  drawing = [];
  startEnd = 0;
  won = hint = false;
}
$("reset").onclick = () => {
  if (busy) return;
  voice();
  if (creative) {
    strokes = [];
    pen = null;
  } else clearChallenge();
  chime(390, 330);
  render();
};
$("hint").onclick = () => {
  if (!busy) {
    voice();
    hint = !hint;
    render();
    chime(587, 784);
  }
};
function celebrate() {
  chime(523, 659, 784, 1047);
  if (reduced) return;
  for (let i = 0; i < 60; i++) {
    const el = document.createElement("i");
    el.className = "confetti";
    el.style.cssText = `left:${Math.random() * 100}%;width:12px;height:19px;border-radius:${i % 2 ? 12 : 3}px;background:${palette[i % 5][0]};--drift:${Math.random() * 180 - 90}px;animation-delay:${Math.random() * 0.7}s`;
    document.body.append(el);
    el.onanimationend = () => el.remove();
  }
}
function fold() {
  busy = true;
  pointer = null;
  board.classList.add("busy");
  $("guide").innerHTML = "";
  const { complete } = compare();
  say("Cùng quan sát!", "Khi gấp theo đường hồng, nét xanh có trùng nét cam không?");
  const flap = $("fold");
  flap.innerHTML =
    area(sample(), "#7fd5ff77") +
    line(sample(), blue, 8, 'stroke-dasharray="16 12"') +
    sample()
      .map((p) => ring(p, blue, 12))
      .join("");
  const start = performance.now();
  chime(523, 660);
  function frame(time) {
    const t = Math.max(0, time - start) / (reduced ? 600 : 2600);
    // Project a half-turn around the fold. Hold at 180° to compare the two outlines.
    const angle = Math.PI * (reduced ? 1 : Math.min(1, t * 2.45, Math.max(0, (1 - t) * 3.25)));
    const k = Math.cos(angle),
      tilt = 0.095 * Math.sin(angle);
    const matrix = vertical() ? `matrix(${k} ${tilt} 0 1 0 0)` : `matrix(1 0 ${tilt} ${k} 0 0)`;
    flap.setAttribute("transform", `translate(500 400) ${matrix} translate(-500 -400)`);
    if (t < 1) {
      requestAnimationFrame(frame);
      return;
    }
    flap.replaceChildren();
    busy = false;
    board.classList.remove("busy");
    if (complete) {
      won = true;
      done.add(level);
      remember("wins", JSON.stringify([...done]));
      celebrate();
      voice("match");
    } else {
      hint = true;
      chime(440, 392);
    }
    render();
  }
  requestAnimationFrame(frame);
}
function choose(index) {
  if (busy) return;
  voice();
  level = index;
  creative = false;
  clearChallenge();
  renderBase();
  chime(523, 659);
}
$("action").onclick = () => {
  if (busy) return;
  voice();
  if (creative) {
    save();
    return;
  }
  if (won) {
    let next = (level + 1) % levels.length;
    if (level === levels.length - 1 && done.size < levels.length)
      next = levels.findIndex((_, i) => !done.has(i));
    choose(next);
    return;
  }
  fold();
};
$("challenge").onclick = () => {
  if (!busy) {
    voice();
    creative = false;
    renderBase();
  }
};
$("create").onclick = () => {
  if (!busy) {
    voice();
    creative = true;
    renderBase();
    chime(523, 784);
  }
};
for (const [color, name] of palette) {
  const b = document.createElement("button");
  b.className = "swatch";
  b.style.setProperty("--paint", color);
  b.setAttribute("aria-label", name);
  b.setAttribute("aria-pressed", color === ink);
  b.onclick = () => {
    ink = color;
    for (const other of $("colors").children) other.setAttribute("aria-pressed", b === other);
    chime(600);
    render();
  };
  $("colors").append(b);
}
function changeAxis(value) {
  paintAxis = value;
  renderBase();
  chime(480, 640);
}
$("vertical").onclick = () => changeAxis("x");
$("horizontal").onclick = () => changeAxis("y");
function save() {
  if (!strokes.length) {
    say("Mình cùng vẽ!", "Nối ít nhất hai chấm để tạo một bức tranh nhé!");
    return;
  }
  const canvas = document.createElement("canvas");
  canvas.width = 1650;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  ctx.scale(1.5, 1.5);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, 1100, 900);
  ctx.translate(50, 50);
  ctx.lineWidth = 15;
  ctx.lineCap = "round";
  for (const { a, b, color } of strokes) {
    ctx.strokeStyle = color;
    for (const [from, to] of [
      [a, b],
      [reflect(a), reflect(b)],
    ]) {
      ctx.beginPath();
      ctx.moveTo(...scale(from));
      ctx.lineTo(...scale(to));
      ctx.stroke();
    }
  }
  const link = document.createElement("a");
  link.download = "tranh-doi-xung.png";
  link.href = canvas.toDataURL();
  link.click();
  chime(523, 784);
}
const modal = $("modal");
$("levels").onclick = () => {
  if (busy) return;
  voice();
  $("title").textContent = "Chọn màn";
  $("menu").hidden = false;
  $("lesson").hidden = true;
  $("menu").replaceChildren();
  levels.forEach(([name, axis, points], i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", `Màn ${i + 1}, ${name}${done.has(i) ? ", đã xong" : ""}`);
    b.setAttribute("aria-current", !creative && level === i);
    if (done.has(i)) b.className = "done";
    const mirror = axis === "x" ? "translate(1000 0) scale(-1 1)" : "translate(0 800) scale(1 -1)";
    b.innerHTML = `<svg viewBox="-60 -60 1120 920">${area(points, "#8acfff")}${line(points, blue, 37)}<g transform="${mirror}">${area(points, "#ffe198")}${line(points, orange, 37)}</g>${line(
      axis === "x"
        ? [
            [5, 0],
            [5, 8],
          ]
        : [
            [0, 4],
            [10, 4],
          ],
      pink,
      35,
      'stroke-dasharray="55 60"',
    )}</svg>${i + 1}`;
    b.onclick = () => {
      modal.close();
      choose(i);
    };
    $("menu").append(b);
  });
  modal.showModal();
};
$("help").onclick = () => {
  if (busy) return;
  voice();
  $("title").textContent = "Đối xứng là gì?";
  $("menu").hidden = true;
  $("lesson").hidden = false;
  $("principle").textContent =
    "Đường hồng là trục đối xứng. Gấp theo trục, hai chấm trong hình chồng khít vì chúng cùng hàng và cách trục dọc cùng số ô.";
  $("how").textContent = creative
    ? "Chạm hai chấm để nối. Chạm lại chấm đang sáng để nhấc bút. Đổi trục để xem nét vẽ phản chiếu theo hướng khác."
    : "Chạm từng chấm hoặc kéo từ chấm cam. Chạm vào góc màu xanh để xem cặp chấm đối xứng. Bấm Gấp thử để kiểm tra.";
  modal.showModal();
  resetDemo();
  if (sound) {
    narration.onplaying = () => {
      narration.onplaying = null;
      demoStep();
    };
    voice("guide");
  }
};
modal.onclose = () => {
  narration.onplaying = null;
  voice();
  resetDemo();
};
$("go").onclick = $("close").onclick = () => modal.close();
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
grid();
renderBase();
