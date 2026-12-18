'use strict';

const $ = (selector) => document.querySelector(selector);
const tray = $('.pieces');
const board = $('.panes');
const dialog = $('#victory');
const picker = $('#levels');
const soundButton = $('#sound');
const cheer = $('#cheer');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const storageKey = 'assembly-block.progress.v1';
const saved = loadProgress();
const completed = new Set(saved.completed);
let current = saved.current;
let shapes = levels[current].shapes;
let nextLevel;
let selected = null;
let drag = null;
let score = 0;
let hintTimer, statusTimer, thanksTimer, winTimer;
let audio;
let sound = true;
let stopIntro;

function shuffle(items) {
  const result = items.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function loadProgress() {
  const valid = (index) => Number.isInteger(index) && index >= 0 && index < levels.length;
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    if (valid(data?.current) && Array.isArray(data.completed)) {
      return { current: data.current, completed: data.completed.filter(valid) };
    }
  } catch {
    // Storage may be unavailable when the HTML file is opened directly.
  }
  return { current: 0, completed: [] };
}

function saveProgress(index) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ current: index, completed: [...completed] }));
  } catch {
    // Keep playing with in-memory progress.
  }
}

function showLevels() {
  stopIntro?.();
  cancelDrag();
  clearHint();
  $('#level-list').innerHTML = levels
    .map((level, i) => {
      const done = completed.has(i);

      return `<button class="level-card" data-level="${i}" aria-current="${i === current}" aria-label="Màn ${i + 1}, ${level.name}${done ? ', đã hoàn thành' : ''}">
      <span>${i + 1}</span>
      ${done ? '<svg class="badge" aria-hidden="true"><use href="#star"/></svg>' : ''}
      ${preview(level)}
      ${level.name}
    </button>`;
    })
    .join('');
  picker.showModal();
  picker.querySelector('[aria-current=true]').focus({ preventScroll: true });
}

function win() {
  const newFinish = !completed.has(current);
  completed.add(current);
  const allDone = completed.size === levels.length;
  const finale = allDone && (newFinish || current === levels.length - 1);
  nextLevel = current + 1;
  if (finale) nextLevel = 0;
  else if (nextLevel === levels.length) nextLevel = levels.findIndex((_, i) => !completed.has(i));
  saveProgress(nextLevel);
  $('#message').textContent = finale ? 'Xuất sắc!' : 'Giỏi quá!';
  $('#result').textContent = finale
    ? `Bé đã hoàn thành cả ${levels.length} màn!`
    : `Bé đã vượt qua màn ${current + 1}!`;
  $('#next span').textContent = finale ? 'Chơi từ đầu' : `Đến màn ${nextLevel + 1}`;
  $('#hint').disabled = true;
  $('#choose').disabled = true;
  burst(board, true);
  $('header p').textContent = 'Bé đã ghép đủ 6 mảnh kính!';
  $('.friend').classList.remove('happy');
  $('.friend').classList.add('celebrating');
  chime([523, 659, 784, 1047], 0.1);
  // Start the local clip on the winning gesture, including on mobile.
  // The bubble follows the applause even if the sound is muted.
  if (sound)
    cheer.play().catch(() => {
      // The speech bubble still shows the message if media playback is blocked.
    });
  thanksTimer = setTimeout(() => {
    $('#thanks').textContent = 'Cảm ơn bé nhiều lắm!';
  }, 1360);
  winTimer = setTimeout(() => dialog.showModal(), 3150);
}

function preview(level) {
  // Assemble all six pieces without the frame for the level menu.
  const paths = level.shapes.map(({ path }, id) => {
    const x = (id % 2) * paneWidth;
    const y = Math.floor(id / 2) * paneHeight;
    return `<path transform="translate(${x} ${y})" d="${path}"/>`;
  });
  return `<svg viewBox="0 0 436 402" aria-hidden="true" style="--tint:${level.hue}deg">
    <g class="tint" fill="url(#crystal)" stroke="#126bb5" stroke-width="10" stroke-linejoin="round">${paths.join('')}</g>
  </svg>`;
}

function glass(shape, key) {
  const { path, viewBox } = shape;
  return `<svg viewBox="${viewBox.join(' ')}" aria-hidden="true" style="--tint:${levels[current].hue}deg">
    <defs><clipPath id="${key}"><path d="${path}"/></clipPath></defs>
    <g class="tint" stroke-linejoin="round">
      <path transform="translate(0 3)" d="${path}" fill="#1581db" stroke="#07529f" stroke-width="5"/>
      <path d="${path}" fill="url(#crystal)" stroke="#0966ac" stroke-width="5"/>
      <g clip-path="url(#${key})">
        <path d="${path}" fill="url(#reflection)" stroke="#2b9ffc" stroke-width="12"/>
        <path d="${path}" fill="none" stroke="#deffff" stroke-width="7"/>
        <use href="#shine" x="${shape.x - 11}" y="${shape.y - 16}" width="20" height="26" color="white"/>
      </g>
    </g>
  </svg>`;
}

function hole(shape, number) {
  const { path, crack, x, y } = shape;
  return `<svg viewBox="0 0 ${paneWidth} ${paneHeight}" preserveAspectRatio="none" aria-hidden="true">
    <path class="shadow" d="${path}" fill="#2866b6"/>
    <path class="fracture" pathLength="1" d="${crack}" fill="none" stroke="#174b86" stroke-width="4" stroke-linejoin="round"/>
    <text x="${x}" y="${y + 14}" font-size="43" text-anchor="middle" font-weight="800" fill="white">${number}</text>
  </svg>`;
}

function start(index) {
  stopIntro?.();
  current = index;
  shapes = levels[index].shapes;
  saveProgress(index);
  $('#level').textContent = `Màn ${index + 1} / ${levels.length}`;
  $('#choose').disabled = false;
  $('#choose').setAttribute('aria-label', `Chọn màn chơi. Màn ${index + 1}, ${levels[index].name}`);
  $('header p').textContent =
    index === 0 ? 'Kéo mảnh kính vào đúng chỗ trên cửa sổ nhé!' : `Màn ${index + 1} · ${levels[index].name}`;
  cancelDrag();
  clearHint();
  clearTimeout(thanksTimer);
  clearTimeout(winTimer);
  $('.friend').classList.remove('celebrating');
  $('#thanks').textContent = '';
  cheer.pause();
  cheer.currentTime = 0;
  announce('');
  if (dialog.open) dialog.close();
  $('.effects').replaceChildren();
  select(null);
  score = 0;
  $('#progress').textContent = '0 / 6';
  $('#hint').disabled = false;
  // Pane positions are coupled by the crack. Only shuffle the tray.
  const order = shapes.map((_, i) => i);
  const pieces = shuffle(order);
  if (pieces.every((id, i) => id === order[i])) pieces.push(pieces.shift());
  tray.innerHTML = pieces
    .map(
      (id) =>
        `<button class="piece" data-id="${id}" aria-pressed="false" aria-label="Chọn ${shapes[id].name}">${glass(shapes[id], 'piece' + id)}</button>`,
    )
    .join('');
  board.innerHTML = order
    .map(
      (id, i) =>
        `<button class="pane" data-id="${id}" aria-label="Ô ${i + 1}, ${shapes[id].name}">${hole(shapes[id], i + 1)}</button>`,
    )
    .join('');
  if (motion.matches) {
    stopIntro = playIntro({
      board,
      tray,
      shapes,
      onSound(notes, duration) {
        if (navigator.userActivation?.hasBeenActive || audio?.state === 'running') chime(notes, duration);
      },
      onDone() {
        stopIntro = null;
      },
    });
  }
}

function announce(text) {
  clearTimeout(statusTimer);
  $('#status').replaceChildren();
  if (!text) return;
  const span = document.createElement('span');
  span.textContent = text;
  $('#status').append(span);
  statusTimer = setTimeout(() => announce(''), 1500);
}

function chime(notes, length = 0.13) {
  if (!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === 'suspended') audio.resume();
  notes.forEach((frequency, i) => {
    const osc = audio.createOscillator();
    const volume = audio.createGain();
    const t = audio.currentTime + i * length;
    osc.frequency.value = frequency;
    volume.gain.setValueAtTime(0.001, t);
    volume.gain.exponentialRampToValueAtTime(0.12, t + 0.012);
    volume.gain.exponentialRampToValueAtTime(0.001, t + length + 0.22);
    osc.connect(volume).connect(audio.destination);
    osc.start(t);
    osc.stop(t + length + 0.24);
  });
}

function burst(element, finale = false) {
  if (!motion.matches) return;
  const rect = element.getBoundingClientRect();
  for (let i = 0; i < (finale ? 86 : 14); i++) {
    const part = document.createElement('div');
    part.className = 'particle';
    const size = 10 + Math.random() * (finale ? 9 : 19);
    const x = finale ? Math.random() * innerWidth : rect.x + rect.width / 2 - size / 2;
    const y = finale ? -40 : rect.y + rect.height / 2 - size / 2;
    part.style.width = part.style.height = size + 'px';
    if (finale && i % 4) {
      part.style.background = ['#ff617a', '#0fc6ff', '#ffde27', '#7bd446', '#ae75ff'][i % 5];
      part.style.height = size * 0.55 + 'px';
    } else {
      part.innerHTML = `<svg><use href="#${i % 2 ? 'shine' : 'star'}"/></svg>`;
    }
    $('.effects').append(part);
    const angle = (i * Math.PI) / 7;
    const r = rect.width * (0.38 + Math.random() * 0.45);
    const dx = finale ? Math.random() * 300 - 150 : r * Math.cos(angle);
    const dy = finale ? innerHeight + 80 : r * Math.sin(angle);
    const animation = part.animate(
      [
        { transform: `translate(${x}px,${y}px) scale(.5)`, opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { opacity: 1, offset: 0.7 },
        { transform: `translate(${x + dx}px,${y + dy}px) rotate(${finale ? 600 : 160}deg)`, opacity: 0 },
      ],
      {
        duration: finale ? 1000 + Math.random() * 950 : 670,
        delay: finale ? Math.random() * 400 : 0,
        easing: finale ? 'ease-in' : 'ease-out',
      },
    );
    animation.onfinish = () => part.remove();
  }
}

function clearHint() {
  clearTimeout(hintTimer);
  document.querySelectorAll('.guide').forEach((el) => el.classList.remove('guide'));
}

function select(piece) {
  if (piece && selected === piece) return;
  clearHint();
  selected?.classList.remove('selected');
  selected?.setAttribute('aria-pressed', 'false');
  selected = piece;
  piece?.classList.add('selected');
  piece?.setAttribute('aria-pressed', 'true');
  board.querySelectorAll('.pane').forEach((p) => p.classList.toggle('ready', !!piece && !p.disabled));
}

function targetFor(piece) {
  return board.querySelector(`[data-id="${piece.dataset.id}"]`);
}

function hint() {
  const piece = selected || tray.querySelector(':enabled');
  if (!piece) return;
  clearHint();
  select(piece);
  const target = targetFor(piece);
  piece.classList.add('guide');
  target.classList.add('guide');
  hintTimer = setTimeout(clearHint, 4200);
  chime([523, 784]);
}

function place(piece, pane) {
  if (piece.disabled || pane.disabled) return;
  if (pane !== targetFor(piece)) {
    chime([392, 330], 0.09);
    if (motion.matches)
      piece.animate(
        [0, -7, 7, -4, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })),
        { duration: 340 },
      );
    announce('Thử ô khác nhé!');
    return;
  }
  select(null);
  announce('');
  piece.disabled = pane.disabled = true;
  pane.classList.add('filled');
  // Let the original unbroken glass show through after a brief glint.
  pane.innerHTML = `<svg viewBox="0 0 ${paneWidth} ${paneHeight}" preserveAspectRatio="none" aria-hidden="true">
    <path d="${shapes[piece.dataset.id].path}" fill="url(#crystal)"/>
  </svg>`;
  pane.setAttribute('aria-label', 'Đã ghép ' + pane.getAttribute('aria-label'));
  piece.innerHTML =
    '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="#83d849" stroke="#5bb939" stroke-width="3"/><path d="m17 33 10 10 20-22" stroke="white" stroke-width="8" stroke-linecap="round" fill="none"/></svg>';
  piece.setAttribute('aria-label', 'Đã ghép');
  score++;
  $('#progress').textContent = score + ' / 6';
  restartAnimation($('.count'), 'bump');
  burst(pane);
  if (score === shapes.length) {
    win();
  } else {
    restartAnimation($('.friend'), 'happy');
    const note = [523, 587, 659, 698, 784][score - 1];
    chime([note, note * 1.25, note * 1.5], 0.1);
  }
}

function restartAnimation(element, name) {
  element.classList.remove(name);
  void element.offsetWidth;
  element.classList.add(name);
}

// Accept the whole pane, including a little of its frame, and allow an
// off-centre grip. The floating glass and the fingertip are both checked.
function near(pane, x, y) {
  const r = pane.getBoundingClientRect();
  const pad = Math.min(18, r.height * 0.12);
  return x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad;
}

function move(event) {
  if (!drag || drag.pointer !== event.pointerId) return;
  const { piece, target, startX, startY, width, height } = drag;
  const { clientX: x, clientY: y } = event;
  if (!drag.ghost) {
    if (Math.hypot(x - startX, y - startY) < 6) return;
    const ghost = document.createElement('div');
    ghost.className = 'ghost';
    ghost.style.width = width + 'px';
    ghost.style.height = height + 'px';
    ghost.innerHTML = glass(shapes[piece.dataset.id], 'floating');
    document.body.append(ghost);
    drag.ghost = ghost;
    piece.classList.add('dragging');
  }
  const cx = x + drag.dx;
  const cy = y + drag.dy;
  drag.ghost.style.transform = `translate(${cx - width / 2}px,${cy - height / 2}px)`;
  drag.matches = near(target, x, y) || near(target, cx, cy);
  target.classList.toggle('lit', drag.matches);
}

function cancelDrag() {
  if (!drag) return;
  const { piece, pointer, ghost, target } = drag;
  drag = null;
  ghost?.remove();
  piece.classList.remove('dragging');
  target.classList.remove('lit');
  if (piece.hasPointerCapture(pointer)) piece.releasePointerCapture(pointer);
}

tray.addEventListener('pointerdown', (event) => {
  const piece = event.target.closest('.piece');
  if (!piece || piece.disabled || drag || event.button !== 0 || !event.isPrimary) return;
  const target = targetFor(piece);
  const r = piece.getBoundingClientRect();
  const [, , w, h] = shapes[piece.dataset.id].viewBox;
  const scale = target.getBoundingClientRect().width / paneWidth;
  const lift = event.pointerType === 'touch' ? h * scale * 0.32 : 0;
  piece.setPointerCapture(event.pointerId);
  drag = {
    piece,
    target,
    pointer: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    width: w * scale,
    height: h * scale,
    dx: (r.x + r.width / 2 - event.clientX) * 0.6,
    dy: (r.y + r.height / 2 - event.clientY) * 0.6 - lift,
  };
  select(piece);
  announce('');
  chime([587], 0.06);
});
tray.addEventListener('pointermove', move);
tray.addEventListener('pointerup', (event) => {
  if (!drag || drag.pointer !== event.pointerId) return;
  move(event);
  const { piece, target, matches, ghost } = drag;
  cancelDrag();
  if (!ghost) return;
  if (matches) place(piece, target);
  else {
    const pane = [...board.children].find((p) => near(p, event.clientX, event.clientY));
    if (pane && !pane.disabled) place(piece, pane);
    else select(null);
  }
});
tray.addEventListener('lostpointercapture', (event) => {
  if (event.pointerId === drag?.pointer) cancelDrag();
});
window.addEventListener('blur', cancelDrag);
window.addEventListener('resize', cancelDrag);
tray.addEventListener('click', (event) => {
  // Keyboard and assistive technology activate buttons without a pointer.
  const piece = event.target.closest('.piece');
  if (piece && !piece.disabled && event.detail === 0) select(piece);
});
board.addEventListener('click', (event) => {
  const pane = event.target.closest('.pane');
  if (!pane || pane.disabled || drag) return;
  if (selected) place(selected, pane);
  else announce('Bé chọn một mảnh kính trước nhé!');
});
soundButton.addEventListener('click', () => {
  sound = !sound;
  cheer.muted = !sound;
  soundButton.setAttribute('aria-pressed', String(sound));
  if (!sound) audio?.suspend();
  else chime([659, 784]);
});
$('#hint').addEventListener('click', hint);
$('#restart').addEventListener('click', () => start(current));
$('#replay').addEventListener('click', () => start(current));
$('#next').addEventListener('click', () => start(nextLevel));
dialog.addEventListener('cancel', (event) => event.preventDefault());
$('#choose').addEventListener('click', showLevels);
$('#close-levels').addEventListener('click', () => picker.close());
$('#level-list').addEventListener('click', (event) => {
  const button = event.target.closest('.level-card');
  if (!button) return;
  picker.close();
  const index = Number(button.dataset.level);
  if (index !== current) start(index);
});
start(current);
