const $ = (selector) => document.querySelector(selector);
const dial = $("#dial");
const piece = $("#piece");
const words = $("#words");
const demo = $("#demo");
const menu = $("#menu");
const answerList = $("#answers");
const question = $("#question");
const voice = new Audio();
const lesson = new Audio();
let audioContext;
let sound = true;
let level = 0,
  id,
  animal,
  start,
  steps,
  turn,
  solved,
  playing,
  drag,
  epoch = 0;
let earned = new Set();
try {
  const saved = JSON.parse(localStorage.getItem("rotate-shapes-v1"));
  earned = new Set(saved.filter((i) => Number.isInteger(i) && levels[i]));
} catch {
  /* Progress stays in memory when storage is unavailable. */
}

function tone(pitch, delay = 0, duration = 0.2) {
  if (!sound || !window.AudioContext) return;
  audioContext ??= new AudioContext();
  if (audioContext.state === "suspended") audioContext.resume();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const time = audioContext.currentTime + delay;
  oscillator.frequency.value = pitch;
  gain.gain.setValueAtTime(0.001, time);
  gain.gain.exponentialRampToValueAtTime(0.11, time + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start(time);
  oscillator.stop(time + duration);
}

function toggleSound(enabled) {
  sound = enabled;
  $("#mute").setAttribute("aria-pressed", sound);
  if (!sound) stopVoice();
}
function stopVoice() {
  voice.pause();
  lesson.pause();
}
function explain(count) {
  if (!sound) return;
  stopVoice();
  lesson.src = `voice/learn-${count}.wav`;
  lesson.play().catch(() => {});
}
$("#mute").onclick = () => {
  toggleSound(!sound);
  tone(660);
};
$("#speech").onclick = () => {
  toggleSound(true);
  stopVoice();
  if (solved && !playing) {
    explain(Math.abs(steps));
    return;
  }
  voice.currentTime = 0;
  voice.play().catch(() => {});
  promptTurn();
};

function say(html, small = false) {
  words.classList.toggle("small", small);
  words.innerHTML = html;
}
function promptTurn() {
  say(`Xoay <strong>${fractions[Math.abs(steps)]} vòng</strong><br>sang ${steps > 0 ? "phải" : "trái"} nhé!`);
}
function reminder() {
  if (!solved)
    question.textContent = `Xoay ${fractions[Math.abs(steps)]} vòng sang ${steps > 0 ? "phải" : "trái"} nhé!`;
}
function describe(direction) {
  return `${animal.mark} hướng ${directions[wrap(direction)]}`;
}
function refreshScore() {
  $("#score span").textContent = earned.size;
  $("#score").setAttribute("aria-label", `${earned.size} ngôi sao`);
}

function drawArrow(origin = 0) {
  const length = Math.abs(steps) * 90;
  const end = ((length - 6) * Math.PI) / 180;
  const x = 180 + 179 * Math.sin(end);
  const y = 180 - 179 * Math.cos(end);
  const path = `M180 1 A179 179 0 ${length > 180 ? 1 : 0} 1 ${x} ${y}`;
  $("#track").setAttribute("d", path);
  $("#line").setAttribute("d", path);
  $("#tip").setAttribute("transform", `translate(${x} ${y}) rotate(${length - 96})`);
  const mirror = steps < 0 ? "translate(360 0) scale(-1 1)" : "";
  $("#arrow").setAttribute("transform", `rotate(${origin * 90} 180 180) ${mirror}`);
}
function pose(n) {
  turn = n;
  piece.style.transform = `rotate(${(start + n - animal.upright) * 90}deg)`;
  $("#pin").setAttribute("transform", `rotate(${(start + n) * 90} 180 180)`);
  const radians = (Math.min(3.999, Math.abs(n)) * Math.sign(n) * Math.PI) / 2;
  const x = 180 + 151 * Math.sin(radians);
  const y = 180 - 151 * Math.cos(radians);
  $("#trail").setAttribute(
    "d",
    n ? `M180 29 A151 151 0 ${Math.abs(n) > 2 ? 1 : 0} ${n > 0 ? 1 : 0} ${x} ${y}` : "",
  );
  piece.alt = animal.name + ". " + describe(start + Math.round(n));
}
function controls() {
  demo.classList.toggle("back", turn !== 0);
  demo.querySelector("span").textContent = turn !== 0 ? "Đặt lại" : "Xoay thử";
  demo.disabled = playing;
  $("#how").disabled = playing;
  $("#hint").hidden = solved;
  $("#hint").disabled = playing;
  $("#next").hidden = !solved || playing;
  for (const card of answerList.children) card.disabled = solved || playing;
  dial.setAttribute("aria-busy", playing);
}
function reset() {
  $("#pin").setAttribute("visibility", "hidden");
  if (!solved) question.textContent = "Hình nào đúng sau khi xoay?";
  drawArrow();
  promptTurn();
  pose(0);
  controls();
}
function load(index, puzzle = levels[index]) {
  epoch++;
  stopVoice();
  menu.close();
  level = index;
  [id, start, steps] = puzzle;
  animal = pieces[id];
  solved = playing = false;
  drag = null;
  voice.src = `voice/${steps}.wav`;
  $("#levels span").textContent = level === null ? "Tự tạo" : `Màn ${level + 1}/${levels.length}`;
  $("#next span").textContent = level === null ? "Tạo mới" : "Tiếp theo";
  demo.classList.toggle("left", steps < 0);
  piece.src = `art/${id}.svg`;
  $("#trail").setAttribute("transform", `rotate(${start * 90} 180 180)`);
  answerList.replaceChildren();
  // Each orientation occurs exactly once.
  const options = [0, 1, 2, 3];
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  options.forEach((direction, i) => {
    const card = document.createElement("button");
    const letter = "ABCD"[i];
    card.innerHTML = `<b>${letter}</b><img alt="" draggable="false" src="${piece.getAttribute("src")}" style="transform:rotate(${(direction - animal.upright) * 90}deg)">`;
    card.setAttribute("aria-label", letter + ". " + describe(direction));
    card.onclick = () => choose(card, direction);
    answerList.append(card);
  });
  refreshScore();
  reset();
}

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
async function animateTurn() {
  stopVoice();
  const run = epoch;
  playing = true;
  controls();
  pose(0);
  drawArrow(start);
  $("#pin").setAttribute("visibility", "visible");
  const count = Math.abs(steps);
  const duration = reduced.matches ? 320 : 690;
  for (let i = 1; i <= count; i++) {
    const begin = performance.now();
    await new Promise((resolve) => {
      function tick(time) {
        if (run !== epoch) return resolve();
        const t = Math.max(0, Math.min(1, (time - begin) / duration));
        const progress = reduced.matches ? Math.floor(t) : (1 - Math.cos(t * Math.PI)) / 2;
        pose((i - 1 + progress) * Math.sign(steps));
        if (t === 1) resolve();
        else requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
    if (run !== epoch) return;
    tone(390 + 85 * i);
    say(`<strong>${fractions[i]} vòng</strong><br>${describe(start + turn)}.`, true);
    if (i < count) await new Promise((resolve) => setTimeout(resolve, 320));
    if (run !== epoch) return;
  }
  if (count === 4) say("Một vòng tròn!<br>Hình lại như lúc đầu.", true);
  if (count === 2) say("Nửa vòng rồi!<br>Hai hướng đối nhau.", true);
  playing = false;
  controls();
  explain(count);
}
demo.onclick = () => {
  if (drag || playing) return;
  if (turn !== 0) reset();
  else {
    promptTurn();
    animateTurn();
  }
};
$("#hint").onclick = () => {
  if (drag || playing) return;
  pose(0);
  controls();
  drawArrow(start);
  reminder();
  $("#pin").setAttribute("visibility", "visible");
  say(`Kéo chấm vàng đi <strong>${Math.abs(steps)} mốc</strong> theo mũi tên nhé!`, true);
  explain(0);
};
async function choose(card, direction) {
  if (drag || solved || playing) return;
  stopVoice();
  if (direction !== wrap(start + steps)) {
    reminder();
    tone(340);
    tone(275, 0.12);
    card.classList.remove("wrong");
    void card.offsetWidth;
    card.classList.add("wrong");
    say(`${describe(direction)}.<br>Con thử lại nhé!`, true);
    return;
  }
  const run = epoch;
  solved = true;
  if (level !== null) {
    earned.add(level);
    try {
      localStorage.setItem("rotate-shapes-v1", JSON.stringify([...earned]));
    } catch {}
  }
  refreshScore();
  for (const other of answerList.children) other.classList.remove("wrong");
  card.classList.add("correct");
  question.textContent = "Đúng rồi! Cùng xem lại nhé!";
  promptTurn();
  await animateTurn();
  if (epoch !== run) return;
  question.textContent = "Chính xác! Con giỏi quá!";
  [520, 660, 784, 1046].forEach((f, i) => tone(f, i * 0.105, 0.38));
  celebrate(card);
}

function celebrate(card) {
  if (reduced.matches) return;
  const rect = card.getBoundingClientRect();
  for (let i = 0; i < 14; i++) {
    const star = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    star.innerHTML = '<use href="#star"/>';
    star.style.cssText = `position:fixed;pointer-events:none;left:${rect.left + rect.width / 2}px;top:${rect.top}px`;
    document.body.append(star);
    const dx = (Math.random() - 0.5) * 300;
    const dy = -60 - Math.random() * 140;
    star.animate(
      [
        { transform: "scale(.1)" },
        { transform: `translate(${dx}px,${dy}px) rotate(120deg)` },
        { transform: `translate(${dx * 1.3}px,${dy + 85}px) rotate(200deg)`, opacity: 0 },
      ],
      950,
    ).onfinish = () => star.remove();
  }
}

// Accumulate small angle changes across the -π / π boundary.
function angle(event) {
  const rect = dial.getBoundingClientRect();
  const dx = event.clientX - rect.left - rect.width / 2;
  const dy = event.clientY - rect.top - rect.height / 2;
  // The direction is unstable when a finger crosses the center of the disc.
  return Math.hypot(dx, dy) < rect.width * 0.08 ? null : Math.atan2(dy, dx);
}
dial.onpointerdown = (event) => {
  if (playing || drag || event.button !== 0) return;
  dial.setPointerCapture(event.pointerId);
  drag = { pointer: event.pointerId, angle: angle(event) };
  $("#pin").setAttribute("visibility", "visible");
};
dial.onpointermove = (event) => {
  if (drag?.pointer !== event.pointerId) return;
  const current = angle(event);
  if (current === null || drag.angle === null) {
    drag.angle = current;
    return;
  }
  const diff = current - drag.angle;
  drag.angle = current;
  pose(turn + (Math.atan2(Math.sin(diff), Math.cos(diff)) * 2) / Math.PI);
};
function snap(value) {
  pose(Math.round(value));
  reminder();
  tone(445 + wrap(turn) * 70);
  const count = Math.abs(turn);
  const distance = count <= 4 ? fractions[count] : count + "/4";
  say(
    count
      ? `<strong>${distance} vòng ${turn > 0 ? "phải" : "trái"}</strong><br>${describe(start + turn)}.`
      : "Về vị trí ban đầu!",
    true,
  );
  controls();
}
dial.onlostpointercapture = (event) => {
  if (drag?.pointer !== event.pointerId) return;
  drag = null;
  snap(turn);
};
dial.onkeydown = (event) => {
  if (playing || drag || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  $("#pin").setAttribute("visibility", "visible");
  snap(turn + (event.key === "ArrowRight" ? 1 : -1));
};

function openMenu(finished = false) {
  stopVoice();
  $("#designer").hidden = true;
  $("#heading").textContent = finished ? "Khám phá thành công!" : "Chọn màn chơi";
  const choices = $("#choices");
  choices.hidden = false;
  choices.replaceChildren();
  if (finished) {
    choices.innerHTML =
      '<img src="art/buddy.svg" alt=""><p>Con đã thu thập đủ ' +
      levels.length +
      ' sao!<br>Bốn lần xoay ¼ vòng sẽ đưa hình về vị trí ban đầu.</p><button class="again">Chơi lại</button>';
    choices.querySelector("button").onclick = () => load(0);
  } else {
    levels.forEach((_, i) => {
      const button = document.createElement("button");
      button.innerHTML = i + 1 + (earned.has(i) ? '<svg><use href="#star"/></svg>' : "");
      button.setAttribute("aria-label", "Màn " + (i + 1) + (earned.has(i) ? ", đã nhận sao" : ""));
      if (i === level) button.className = "current";
      button.onclick = () => load(i);
      choices.append(button);
    });
    const create = document.createElement("button");
    create.className = "again";
    create.textContent = "Tự tạo câu đố";
    create.onclick = design;
    choices.append(create);
  }
  menu.showModal();
}
$("#levels").onclick = () => openMenu();
$("#close").onclick = () => menu.close();
$("#next").onclick = () => {
  if (level === null) design();
  else if (level + 1 < levels.length) load(level + 1);
  else if (earned.size === levels.length) openMenu(true);
  else load(levels.findIndex((_, i) => !earned.has(i)));
};

for (const [key, subject] of Object.entries(pieces)) {
  const button = document.createElement("button");
  button.type = "button";
  button.value = key;
  button.innerHTML = `<img src="art/${key}.svg" alt="${subject.name}">`;
  $("#subjects").append(button);
}
function design() {
  stopVoice();
  $("#choices").hidden = true;
  $("#designer").hidden = false;
  $("#heading").textContent = "Tự tạo câu đố";
  let subject = id,
    initial = start,
    amount = Math.abs(steps),
    sign = Math.sign(steps);
  function update() {
    const preview = $("#preview");
    preview.src = `art/${subject}.svg`;
    preview.alt = pieces[subject].name + " hướng " + directions[initial];
    preview.style.transform = `rotate(${(initial - pieces[subject].upright) * 90}deg)`;
    for (const [group, value] of Object.entries({ subjects: subject, direction: sign, amount })) {
      for (const button of $("#" + group).children) {
        button.setAttribute("aria-pressed", button.value === String(value));
      }
    }
    $("#create").textContent = `Đố bạn xoay ${fractions[amount]} vòng sang ${sign > 0 ? "phải" : "trái"}!`;
  }
  for (const button of $("#subjects").children)
    button.onclick = () => {
      subject = button.value;
      initial = pieces[subject].upright;
      update();
    };
  for (const button of $("#amount").children)
    button.onclick = () => {
      amount = Number(button.value);
      update();
    };
  for (const button of $("#direction").children)
    button.onclick = () => {
      sign = Number(button.value);
      update();
    };
  $("#left").onclick = () => {
    initial = wrap(initial - 1);
    update();
  };
  $("#right").onclick = () => {
    initial = wrap(initial + 1);
    update();
  };
  $("#designer").onsubmit = (event) => {
    event.preventDefault();
    load(null, [subject, initial, sign * amount]);
  };
  update();
  if (!menu.open) menu.showModal();
}

for (let i = 0; i < 4; i++) {
  $("#points").innerHTML +=
    `<circle cx="180" cy="29" r="9" transform="rotate(${90 * i} 180 180)" fill="#38badc" stroke="white" stroke-width="3"/>`;
}
for (const [x, y, size] of [
  [4, 32, 32],
  [8, 39, 14],
  [10, 28, 9],
  [17, 15, 14],
  [14, 51, 23],
  [29, 17, 24],
  [31, 22, 10],
  [34, 49, 12],
  [62, 13, 15],
  [68, 46, 25],
  [71, 50, 10],
  [76, 20, 11],
  [87, 41, 21],
  [93, 31, 48],
  [96, 26, 14],
  [97, 47, 17],
  [7, 55, 10],
  [52, 57, 8],
]) {
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.style.cssText = `left:${x}%;top:${y}%;width:${size / 14}vw;animation-delay:-${size / 8}s`;
  $("#bubbles").append(bubble);
}
load(0);
