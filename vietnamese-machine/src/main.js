import { DIFFICULTIES, WORDS, getRoundOptions, getWordsForDifficulty, shuffle } from "./data.js";
import { createSpeechController } from "./speech.js";
import { partSound, spellingSteps } from "./pronunciation.js";
import { toneIconMarkup } from "./tone-icons.js";
import { PART_TYPES, createEmptySelection, getRequiredParts, getWrongParts } from "./game-logic.js";
import { bot, icon, space } from "./art.js";
import { picture } from "./pictures.js";

const labels = { initial: "Âm đầu", rhyme: "Vần", tone: "Dấu" };
const $ = selector => document.querySelector(selector);
const gameState = {
  currentWord: null, selected: createEmptySelection(), completed: false,
  difficulty: "easy", round: 0, score: 0, listening: false, muted: false
};
const prizes = ["cá", "thỏ", "gấu", "mèo", "chó"];
let deck = [];

$("#app").innerHTML = `
  ${space}
  <header>
    <a href="../index.html" aria-label="Về kho game" class="glass round">${icon("back")}</a>
    <h1>${icon("rocket")}<span>Máy Lắp <b>Tiếng Việt</b></span></h1>
    <label class="glass level">${icon("levels")}
      <select id="difficultySelect" aria-label="Chọn độ khó hoặc tiếng muốn luyện">
        <optgroup label="Độ khó">
        ${Object.entries(DIFFICULTIES).map(([value, item]) => `<option value="${value}">${item.label}</option>`).join("")}
        </optgroup>
        <optgroup label="Chọn tiếng để luyện">
          ${[...WORDS].sort((a,b) => a.word.localeCompare(b.word, "vi")).map(item => `<option value="${item.word}">${item.word}</option>`).join("")}
        </optgroup>
      </select>${icon("down")}
    </label>
    <button class="glass round" id="sound" aria-label="Tắt âm thanh">${icon("audio")}</button>
  </header>
  <main>
    <div class="mission">
      <div class="mode">
        <button id="read" aria-pressed="true">${icon("book")}Nhìn chữ</button>
        <button id="hear" aria-pressed="false">${icon("ear")}Luyện nghe</button>
      </div>
      <button id="stars" class="stars" aria-label="Xem quà"></button>
    </div>
    <div class="machine">
      <section class="screen" aria-label="Tiếng cần ghép">
        <h2>Ghép tiếng</h2>
        <div id="wordImage"></div>
        <strong id="promptHeading"></strong>
        <button id="listenButton" class="yellow">${icon("audio")}Nghe lại</button>
      </section>
      <section class="board" aria-label="Bàn ghép tiếng">
        <div class="equation"></div>
        <div class="parts-area"></div>
        <div id="feedback" role="status"></div>
        <div class="actions">
          <button id="hintButton">${icon("bulb")}Gợi ý</button>
          <button id="spellButton">${icon("audio")}Đánh vần</button>
          <button id="checkButton" class="green">${icon("check")}Kiểm tra</button>
          <button id="nextButton" class="green" hidden>Chơi tiếp${icon("next")}</button>
        </div>
      </section>
      ${bot}
    </div>
  </main>
  <dialog aria-labelledby="rewardTitle">
    <h2 id="rewardTitle">Bộ sưu tập</h2>
    <div id="collection"></div>
    <p></p>
    <form method="dialog"><button class="green">Tiếp tục</button></form>
  </dialog>
`;

const speech = createSpeechController({
  onStep(step) {
    $(".playing")?.classList.remove("playing");
    $(".sounding")?.classList.remove("sounding");
    if (!$("#resultWord")) return;
    $("#resultWord").textContent = gameState.completed ? gameState.currentWord.word : "…";
    if (!step) return;
    if (PART_TYPES.includes(step.type)) {
      const value = gameState.currentWord[step.type];
      if (step.demo) {
        $(`[data-type="${step.type}"][data-value="${value}"]`).classList.add("sounding");
      }
      if (!step.demo || gameState.selected[step.type] === value) {
        $(`[data-slot="${step.type}"]`).classList.add("playing");
      }
    } else if (step.type === "blend") {
      $("#resultWord").textContent = step.sound;
      $("#resultWord").classList.add("playing");
    } else {
      $("#promptHeading").classList.add("playing");
    }
  },
  onError() {
    setFeedback("error", "Chưa phát được âm thanh. Con bấm Nghe lại nhé.");
    setListening(false);
  }
});

function play(steps) {
  if (!gameState.muted) speech.play(steps);
}
function speakQuestion() {
  play([{ type: "word", sound: gameState.currentWord.word }]);
}
function spell() {
  play(spellingSteps(gameState.currentWord).map(step => ({ ...step, demo: true })));
}
function setListening(active) {
  gameState.listening = active;
  $("#read").setAttribute("aria-pressed", String(!active));
  $("#hear").setAttribute("aria-pressed", String(active));
  showWord();
}
function showWord() {
  $("#promptHeading").textContent = gameState.listening && !gameState.completed ? "?" : gameState.currentWord.word;
}
function setMuted(muted) {
  gameState.muted = muted;
  speech.cancel();
  $("#sound").innerHTML = icon(muted ? "mute" : "audio");
  $("#sound").setAttribute("aria-label", muted ? "Bật âm thanh" : "Tắt âm thanh");
  if (muted) setListening(false);
}

function chooseLesson(choice) {
  const item = WORDS.find(word => word.word === choice);
  gameState.difficulty = item?.level ?? choice;
  $("#difficultySelect").value = gameState.difficulty;
  deck = item ? [...shuffle(getWordsForDifficulty(item.level).filter(word => word !== item)), item] : [];
  createNewRound();
}
$("#difficultySelect").onchange = event => chooseLesson(event.target.value);
$("#read").onclick = () => setListening(false);
$("#hear").onclick = () => {
  setMuted(false);
  setListening(true);
  if (gameState.completed) createNewRound();
  else speakQuestion();
};
$("#sound").onclick = () => {
  setMuted(!gameState.muted);
  if (!gameState.muted) speakQuestion();
};
$("#listenButton").onclick = () => {
  setMuted(false);
  speakQuestion();
};
$("#spellButton").onclick = () => {
  setMuted(false);
  spell();
};
$("#checkButton").onclick = validateAnswer;
$("#nextButton").onclick = createNewRound;
$("#hintButton").onclick = hint;
$("#stars").onclick = showCollection;
window.addEventListener("pagehide", speech.cancel);

function renderStars() {
  const score = gameState.score;
  const count = score % 5 || (score && gameState.completed ? 5 : 0);
  $("#stars").innerHTML = Array.from({length: 5}, (_, i) =>
    `<span class="${i < count ? "earned" : ""}">${icon("star")}</span>`).join("") + icon("gift");
  $("#stars").setAttribute("aria-label", `${score} sao. Xem bộ sưu tập`);
}

function showCollection() {
  const earned = Math.floor(gameState.score / 5);
  $("#collection").innerHTML = prizes.map((word, i) => i < earned ?
    `<span>${picture(word)}${word}</span>` : "<span>?</span>").join("");
  $("dialog p").textContent = earned >= prizes.length ? `Đủ bộ rồi! Con đã nhận ${gameState.score} sao.` :
    `Thêm ${5 - gameState.score % 5} sao để mở quà tiếp theo!`;
  $("dialog").showModal();
}

function createNewRound() {
  speech.cancel();
  if (!deck.length) {
    deck = shuffle(getWordsForDifficulty(gameState.difficulty));
    if (deck.at(-1) === gameState.currentWord) deck.unshift(deck.pop());
  }
  const item = deck.pop();
  gameState.currentWord = item;
  gameState.selected = createEmptySelection();
  gameState.completed = false;
  gameState.round++;
  $("#wordImage").innerHTML = picture(item.word);
  showWord();
  renderStars();
  $("#checkButton").hidden = false;
  $("#nextButton").hidden = true;
  $("#hintButton").hidden = false;
  $(".machine").classList.remove("won");
  const parts = getRequiredParts(item);
  $(".equation").innerHTML = parts.map(type => `
    <button class="slot ${type}" data-slot="${type}">
      <span>${labels[type]}</span><strong>?</strong>
    </button>`).join('<b>+</b>') + `
    <b>=</b><div class="result"><span>Tiếng</span><strong id="resultWord">…</strong></div>`;
  $(".parts-area").innerHTML = parts.map(type => `
    <div class="tray ${type}" data-tray="${type}">
      <h3>${labels[type]}</h3>
      <div class="tiles"></div>
    </div>`).join("");
  for (const type of parts) {
    const slot = $(`[data-slot="${type}"]`);
    slot.onclick = () => {
      const value = gameState.selected[type];
      if (value === null) hintPart(type);
      else play([{type, sound: partSound(type, value)}]);
    };
    const row = $(`[data-tray="${type}"] .tiles`);
    for (const value of getRoundOptions(item, type, gameState.difficulty)) {
      const tile = document.createElement("button");
      tile.className = `tile ${type}`;
      tile.dataset.type = type;
      tile.dataset.value = value;
      tile.innerHTML = content(type, value);
      tile.setAttribute("aria-label", accessiblePart(type, value));
      tile.setAttribute("aria-pressed", "false");
      tile.onclick = () => placeTileIntoSlot(type, value);
      addPointerDrag(tile);
      row.append(tile);
    }
  }
  setFeedback("", "Con chọn một mảnh ở mỗi hàng nhé!");
  if (gameState.round > 1) speakQuestion();
}
function accessiblePart(type, value) {
  return `${labels[type]} ${partSound(type, value)}`;
}
function content(type, value) {
  return type === "tone" ? toneIconMarkup(value) : value;
}
function placeTileIntoSlot(type, value) {
  if (gameState.completed) return;
  gameState.selected[type] = value;
  $(".hinted")?.classList.remove("hinted");
  const slot = $(`[data-slot="${type}"]`);
  slot.classList.remove("incorrect");
  slot.classList.add("filled");
  slot.querySelector("strong").innerHTML = content(type, value);
  slot.setAttribute("aria-label", `Nghe lại ${accessiblePart(type, value)}`);
  document.querySelectorAll(`[data-type="${type}"]`).forEach(tile => {
    tile.setAttribute("aria-pressed", String(tile.dataset.value === value));
  });
  const missing = getRequiredParts(gameState.currentWord).find(key => gameState.selected[key] === null);
  setFeedback("", missing ? `Con chọn ${labels[missing].toLowerCase()} nhé!` : "Đủ mảnh rồi! Con bấm Kiểm tra nhé.");
  play([{type, sound: partSound(type, value)}]);
}

function validateAnswer() {
  if (gameState.completed) return;
  const item = gameState.currentWord;
  const wrong = getWrongParts(gameState.selected, item);
  const empty = wrong.find(type => gameState.selected[type] === null);
  if (empty) {
    $(`[data-slot="${empty}"]`).classList.add("incorrect");
    setFeedback("error", `Con còn thiếu ${labels[empty].toLowerCase()} nhé!`);
    return;
  }
  if (wrong.length) {
    wrong.forEach(type => $(`[data-slot="${type}"]`).classList.add("incorrect"));
    setFeedback("error", `Thử lại phần ${wrong.map(type => labels[type].toLowerCase()).join(", ")} nhé!`);
    speakQuestion();
    return;
  }
  gameState.completed = true;
  gameState.score++;
  showWord();
  renderStars();
  $("#resultWord").textContent = item.word;
  $("#checkButton").hidden = true;
  $("#hintButton").hidden = true;
  $("#nextButton").hidden = false;
  $(".machine").classList.add("won");
  document.querySelectorAll(".tile").forEach(tile => { tile.disabled = true; });
  $(".hinted")?.classList.remove("hinted");
  const reward = gameState.score % 5 === 0 && prizes[gameState.score/5 - 1];
  setFeedback("success", reward ? `Con mở được hình ${reward}! Bấm hộp quà để xem.` : `Giỏi lắm! Con đọc lại “${item.word}” nhé!`);
  spell();
}

function hint() {
  const type = getWrongParts(gameState.selected, gameState.currentWord)[0];
  if (type) hintPart(type);
  else setFeedback("", "Đủ mảnh rồi! Con bấm Kiểm tra nhé.");
}
function hintPart(type) {
  const value = gameState.currentWord[type];
  $(".hinted")?.classList.remove("hinted");
  $(`[data-type="${type}"][data-value="${value}"]`).classList.add("hinted");
  setFeedback("", `Tìm ${labels[type].toLowerCase()} “${value}” ở ô sáng nhé!`);
  play([{type, sound: partSound(type, value), demo: true}]);
}
function setFeedback(kind, message) {
  $("#feedback").className = kind;
  $("#feedback").textContent = message;
}


function addPointerDrag(tile) {
  let drag = null;

  tile.addEventListener("pointerdown", (event) => {
    if (drag || !event.isPrimary || gameState.completed || (event.pointerType === "mouse" && event.button !== 0)) return;
    const rect = tile.getBoundingClientRect();
    drag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
      clone: null,
      moved: false
    };
    tile.setPointerCapture(event.pointerId);
  });

  tile.addEventListener("pointermove", (event) => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    const distance = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
    if (!drag.moved && distance < 7) return;
    drag.moved = true;
    event.preventDefault();
    if (!drag.clone) {
      drag.clone = tile.cloneNode(true);
      drag.clone.style.width = tile.offsetWidth + "px";
      drag.clone.classList.add("drag-clone");
      drag.clone.removeAttribute("id");
      document.body.append(drag.clone);
      tile.classList.add("drag-origin");
    }
    drag.clone.style.left = `${event.clientX - drag.offsetX}px`;
    drag.clone.style.top = `${event.clientY - drag.offsetY}px`;
  });

  const finishDrag = (event) => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (drag.moved) {
      // Chỉ bỏ lần click do thao tác thả mảnh tạo ra.
      const ignoreClick = event => event.stopImmediatePropagation();
      tile.addEventListener("click", ignoreClick, { capture: true, once: true });
      setTimeout(() => tile.removeEventListener("click", ignoreClick, true), 0);
      const target = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-slot]");
      if (event.type === "pointerup" && target?.dataset.slot === tile.dataset.type) {
        placeTileIntoSlot(tile.dataset.type, tile.dataset.value);
      } else {
        tile.classList.add("returning");
        window.setTimeout(() => tile.classList.remove("returning"), 360);
      }
    }
    drag.clone?.remove();
    tile.classList.remove("drag-origin");
    if (tile.hasPointerCapture(event.pointerId)) tile.releasePointerCapture(event.pointerId);
    drag = null;
  };

  tile.addEventListener("pointerup", finishDrag);
  tile.addEventListener("pointercancel", finishDrag);
}

const requested = new URLSearchParams(location.search).get("tieng")?.normalize("NFC");
chooseLesson(WORDS.some(item => item.word === requested) ? requested : "easy");
window.__VIETNAMESE_MACHINE__ = { gameState, WORDS, createNewRound, validateAnswer, placeTileIntoSlot };
