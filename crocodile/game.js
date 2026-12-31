const $ = (selector) => document.querySelector(selector);
const schools = [$('#left'), $('#right')];
const buttons = [...document.querySelectorAll('[data-turn]')];
const panel = $('#panel'),
  mascot = $('#mascot'),
  canvas = $('#animal');
const splash = waterSplash($('#splash'));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const star = '<svg viewBox="0 0 32 32"><use href="#star"/></svg>';
const limits = [5, 7, 10];
const arrange = [
  [],
  [1],
  [2],
  [1, 2],
  [2, 2],
  [2, 3],
  [2, 2, 2],
  [2, 3, 2],
  [2, 3, 3],
  [3, 3, 3],
  [2, 3, 3, 2],
];
let level,
  rounds,
  index,
  phase,
  pair,
  drag,
  target = 0,
  gape = 1;
let sound = true,
  audio,
  draw,
  hunt = null;
const timers = new Set();

function later(ms, fn) {
  const id = setTimeout(
    () => {
      timers.delete(id);
      fn();
    },
    reduced.matches && phase === 'won' ? ms * 0.45 : ms,
  );
  timers.add(id);
}

// Each set has two examples of each direction and one tie. Start with
// distinct quantities, then vary both the difference and the side.
function makeRounds(stage, first = false) {
  const max = limits[stage];
  const pick = (n) => Math.floor(Math.random() * n);
  const result = [];
  const sides = [-1, -1, 1, 1];
  if (first) {
    result.push([5, 3]);
    sides.shift();
  }
  while (sides.length) {
    const side = sides.splice(pick(sides.length), 1)[0];
    let a, b;
    do {
      const high = max - pick(Math.min(3, max - 1));
      const low = 1 + pick(high - 1);
      [a, b] = side === -1 ? [high, low] : [low, high];
    } while (result.some((r) => r[0] === a && r[1] === b));
    result.push([a, b]);
  }
  const equal = max - pick(4);
  result.splice(1 + pick(4), 0, [equal, equal]);
  return result;
}

function school(button, n, largest) {
  button.querySelector('strong').textContent = n;
  button.setAttribute('aria-label', (button.id === 'left' ? 'Bên trái' : 'Bên phải') + ', ' + n + ' con cá');
  const holder = button.querySelector('.schoolFish');
  holder.replaceChildren();
  const rows = arrange[n];
  const size = largest < 5 ? 34 : largest === 5 ? 28 : largest < 10 ? 24 : 21;
  const spacing = rows.length === 4 ? 16.5 : rows.length === 3 ? 21 : 26;
  rows.forEach((count, row) => {
    for (let i = 0; i < count; i++) {
      const fish = document.createElement('span');
      fish.className = 'fish';
      const gap = count === 3 ? size + 1.3 : Math.max(size + 4, 31);
      const left = 50 + (i - (count - 1) / 2) * gap;
      const top = 53 + (row - (rows.length - 1) / 2) * spacing;
      fish.style.cssText =
        'width:' + size + '%;left:' + left + '%;top:' + top + '%;--delay:-' + (row + i * 1.5) + 's';
      fish.innerHTML = '<img src="assets/fish.png" alt="" draggable="false">';
      holder.append(fish);
    }
  });
}

function progress(n) {
  const stars = $('#stars');
  stars.setAttribute('aria-label', n + ' trên 5 sao');
  [...stars.children].forEach((svg, i) => svg.classList.toggle('lit', i < n));
}
function startLevel(stage) {
  level = stage;
  $('#level').textContent = 'Màn ' + (level + 1);
  rounds = makeRounds(level, !rounds);
  index = 0;
  panel.close();
  startRound();
}
function startRound() {
  timers.forEach(clearTimeout);
  timers.clear();
  pair = rounds[index];
  phase = 'playing';
  document.querySelectorAll('.confetti').forEach((el) => el.remove());
  clearHunt();
  drag = null;
  pose(0, 0.26);
  progress(index);
  $('#question').textContent = 'Bên nào nhiều cá hơn?';
  $('#hint').textContent = 'Kéo cá sấu hoặc chọn dấu đúng nhé!';
  $('#choices').hidden = false;
  $('#result').hidden = true;
  for (const b of [...buttons, ...schools]) {
    b.disabled = false;
    b.classList.remove('wrong', 'correct');
  }
  schools.forEach((b, i) => school(b, pair[i], Math.max(...pair)));
}
function pose(turn, open) {
  target = turn;
  gape = open;
  mascot.classList.remove('show');
  mascot.classList.toggle('toLeft', turn < 0);
  mascot.classList.toggle('equal', open === 0);
  mascot.setAttribute(
    'aria-label',
    open === 0
      ? 'Cá sấu khép miệng'
      : turn
        ? 'Cá sấu há miệng về bên ' + (turn < 0 ? 'trái' : 'phải')
        : 'Cá sấu đang nhìn bé',
  );
}

function pop(pitch) {
  if (!sound || !window.AudioContext) return;
  if (!audio) {
    try {
      audio = new AudioContext();
    } catch {
      return;
    }
  }
  if (audio.state === 'suspended') audio.resume();
  const osc = audio.createOscillator(),
    volume = audio.createGain(),
    t = audio.currentTime;
  osc.frequency.setValueAtTime(pitch, t);
  osc.frequency.exponentialRampToValueAtTime(pitch * 2.5, t + 0.095);
  volume.gain.setValueAtTime(0.001, t);
  volume.gain.exponentialRampToValueAtTime(0.11, t + 0.012);
  volume.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
  osc.connect(volume).connect(audio.destination);
  osc.start(t);
  osc.stop(t + 0.17);
}

function pairFish() {
  const pairs = Math.min(...pair);
  for (let i = 0; i < pairs; i++) {
    later(50 * i, () => schools.forEach((s) => s.querySelectorAll('.fish')[i].classList.add('paired')));
  }
  later(50 * pairs, () => {
    for (const button of schools) {
      button.querySelectorAll('.fish').forEach((fish, i) => {
        if (i >= pairs) fish.classList.add('extra');
      });
    }
  });
}

// Keep the stationary drag area separate from the moving animal.
const swimmer = $('#swimmer');
const portrait = matchMedia('(max-aspect-ratio: 1/1)');
const smooth = (ms, from, to) => {
  const x = Math.max(0, Math.min(1, (ms - from) / (to - from)));
  return x * x * (3 - 2 * x);
};

function measureRoute() {
  if (!hunt) return;
  const { fish, side } = hunt;
  const start = mascot.getBoundingClientRect();
  const end = fish.getBoundingClientRect();
  const angle = portrait.matches ? -side * 0.86 : 0;
  const scale = portrait.matches ? 0.88 : 1;
  // Project the center of the open jaws in the side view. The rotated
  // portrait approach comes up from below the two shoals.
  const jawX = 0.355 * side * scale * start.width,
    jawY = 0.028 * scale * start.width;
  hunt.dx =
    end.left + end.width / 2 - start.left - start.width / 2 - jawX * Math.cos(angle) + jawY * Math.sin(angle);
  hunt.dy =
    end.top + end.height / 2 - start.top - start.height / 2 - jawX * Math.sin(angle) - jawY * Math.cos(angle);
  Object.assign(hunt.prey.style, {
    left: end.left + end.width / 2 + 'px',
    top: end.top + end.height / 2 + 'px',
    width: end.width + 'px',
  });
  const size = start.width * scale;
  splash.place(
    end.left + end.width / 2 - Math.sin(angle) * size * 0.047,
    end.top + end.height / 2 + Math.cos(angle) * size * 0.047,
    size * 0.5,
  );
  hunt.shrink = Math.min(1, (size * 0.108) / end.width);
  hunt.angle = angle;
  hunt.scale = scale;
}
function startHunt(side) {
  const school = schools[side < 0 ? 0 : 1];
  const score = (fish) => {
    const x = parseFloat(fish.style.left),
      y = parseFloat(fish.style.top);
    return Math.abs(x - (50 - side * 16)) + Math.abs(y - (portrait.matches ? 78 : 51));
  };
  const fish = [...school.querySelectorAll('.fish')].sort((a, b) => score(a) - score(b))[0];
  // Lift this fish above the WebGL layer as the jaws surround it.
  const prey = fish.firstElementChild.cloneNode();
  prey.className = 'catch';
  prey.hidden = true;
  $('main').append(prey);
  hunt = { side, fish, prey, elapsed: 0, initial: turn, initialGape: openAmount };
  mascot.classList.add('hunting');
  mascot.setAttribute('aria-label', 'Cá sấu bơi đến đàn cá bên ' + (side < 0 ? 'trái' : 'phải'));
  measureRoute();
}
function clearHunt() {
  if (!hunt) return;
  hunt.fish.style.removeProperty('opacity');
  hunt.prey.remove();
  splash.render(0);
  hunt = null;
  mascot.classList.remove('hunting');
  swimmer.style.removeProperty('transform');
}
window.addEventListener('resize', measureRoute);
function swimFrame(dt) {
  // One clock drives propulsion, contact, the snap and the return.
  // Cap long frames so even slower devices show the open jaws.
  hunt.elapsed += Math.min(dt, 85);
  const { elapsed: ms, side, initial, dx, dy, angle, scale, fish } = hunt;
  const face = smooth(ms, 0, 610);
  const approach = smooth(ms, 410, 1620);
  const retreat = smooth(ms, 2120, 3060);
  const distance = approach - retreat;
  const opening = smooth(ms, 1130, 1510);
  const snap = smooth(ms, 1710, 1890);
  turn = initial + (side - initial) * face;
  openAmount =
    hunt.initialGape * (1 - smooth(ms, 0, 240)) + 0.025 + 0.975 * (opening - snap + smooth(ms, 2510, 3060));
  const arc = Math.sin(distance * Math.PI) * mascot.clientWidth * 0.048;
  swimmer.style.transform =
    'translate(' +
    dx * distance +
    'px,' +
    (dy * distance + arc) +
    'px) rotate(' +
    angle * distance +
    'rad) scale(' +
    (1 + (scale - 1) * distance) +
    ')';
  // The original fish is hidden only while it is in the jaws. Return
  // it before displaying the equation to preserve the counting exercise.
  const swallow = smooth(ms, 1620, 1840);
  const shrink = 1 + (hunt.shrink - 1) * smooth(ms, 1040, 1530);
  const size = shrink * (1 - swallow);
  fish.style.opacity = ms < 1000 ? 1 : smooth(ms, 2450, 2730);
  hunt.prey.hidden = ms < 1000 || ms >= 1840;
  hunt.prey.style.transform =
    'translate(-50%,-50%) rotate(' +
    angle * distance +
    'rad) translateX(' +
    -side * swallow * mascot.clientWidth * 0.068 +
    'px) scale(' +
    side * size +
    ',' +
    size +
    ')';
  splash.render(ms - 1750);
  if (snap > 0.5 && !hunt.bit) {
    pop(170);
    hunt.bit = true;
  }
  if (ms >= 3060) {
    clearHunt();
    pose(side, 1);
    showAnswer();
  }
  return Math.max(0, face - retreat);
}

function celebrate() {
  if (reduced.matches) return;
  for (let i = 0; i < 42; i++) {
    const piece = document.createElement('i');
    piece.className = 'confetti';
    piece.style.background = ['#ffee49', '#fa6787', '#fff', '#7aff66', '#ffa71c'][i % 5];
    $('main').append(piece);
    const x = (Math.random() - 0.5) * 98,
      y = -18 - Math.random() * 39;
    const anim = piece.animate(
      [
        { transform: 'none' },
        { transform: 'translate(' + x * 0.67 + 'vw,' + y + 'vh) rotate(260deg)', offset: 0.43, opacity: 1 },
        { transform: 'translate(' + x + 'vw,36vh) rotate(730deg)', opacity: 0 },
      ],
      { duration: 980 + Math.random() * 620, easing: 'ease-out' },
    );
    anim.onfinish = () => piece.remove();
  }
}

function answer(side, button = buttons[side + 1]) {
  if (phase !== 'playing' || panel.open) return;
  drag = null;
  const [left, right] = pair;
  const expected = Math.sign(right - left);
  if (side !== expected) {
    phase = 'hint';
    pose(0, 0.26);
    pop(128);
    button.classList.add('wrong');
    $('#question').textContent = 'Thử lại nhé!';
    $('#hint').textContent = 'Ghép từng cặp cá, bên nào còn dư?';
    pairFish();
    later(50 * Math.min(...pair) + 1480, () => {
      document.querySelectorAll('.fish').forEach((f) => (f.className = 'fish'));
      phase = 'playing';
      button.classList.remove('wrong');
      $('#question').textContent = 'Bên nào nhiều cá hơn?';
      $('#hint').textContent = expected
        ? 'Miệng cá sấu mở về phía nhiều cá hơn.'
        : 'Không còn cá dư. Chọn dấu bằng nhé!';
    });
    return;
  }
  phase = 'won';
  for (const b of [...buttons, ...schools]) b.disabled = true;
  pop(380);
  pose(side, side ? 1 : 0);
  progress(index + 1);
  const word = ['lớn hơn', 'bằng', 'bé hơn'][side + 1];

  $('#question').textContent = left + ' ' + word + ' ' + right + '!';
  $('#hint').textContent = side
    ? 'Miệng cá sấu mở về phía số ' + Math.max(left, right) + '.'
    : 'Hai đàn có số cá bằng nhau.';
  schools.forEach((s, i) => s.classList.toggle('correct', side === 0 || i * 2 - 1 === side));
  if (side && !reduced.matches) startHunt(side);
  else later(420, showAnswer);
}
function showAnswer() {
  const [left, right] = pair;
  const symbol = ['&gt;', '=', '&lt;'][Math.sign(right - left) + 1];
  mascot.classList.add('show');
  pop(580);
  celebrate();
  later(520, () => {
    $('#choices').hidden = true;
    $('output').innerHTML = left + ' <b>' + symbol + '</b> ' + right;
    $('#next').firstChild.textContent = index === 4 ? 'Nhận sao ' : 'Tiếp theo ';
    $('#result').hidden = false;
    $('#next').focus({ preventScroll: true });
    phase = 'ready';
  });
}
function next() {
  if (phase !== 'ready') return;
  pop(265);
  if (index < 4) {
    index++;
    startRound();
    return;
  }
  const last = level === limits.length - 1;
  $('#prize p').textContent = last ? 'Bé đã so sánh được các số đến 10!' : 'Bé đã thu thập đủ 5 ngôi sao!';
  $('#advance').textContent = last ? 'Chơi từ đầu' : 'Đến màn ' + (level + 2);
  openPanel('prize', last ? 'Bé giỏi quá!' : 'Xong màn ' + (level + 1) + '!');
}
function openPanel(id, title) {
  if (drag) {
    drag = null;
    pose(0, 0.26);
  }
  $('#panelTitle').textContent = title;
  for (const el of panel.querySelectorAll(':scope > div')) el.hidden = el.id !== id;
  panel.showModal();
}

$('#stars').innerHTML = $('#medal').innerHTML = star.repeat(5);
limits.forEach((max, i) => {
  const button = document.createElement('button');
  button.textContent = 'Màn ' + (i + 1) + ' · Từ 1 đến ' + max;
  button.onclick = () => startLevel(i);
  $('#levels').append(button);
});
$('#level').onclick = () => openPanel('levels', 'Chọn màn');
$('#help').onclick = () => openPanel('rules', 'Cách chơi');
$('#play').onclick = $('#close').onclick = () => panel.close();
$('#sound').onclick = () => {
  sound = !sound;
  $('#sound').setAttribute('aria-pressed', sound);
  pop(330);
};
$('#retry').onclick = () => startLevel(level);
$('#advance').onclick = () => startLevel((level + 1) % limits.length);
$('#next').onclick = next;
buttons.forEach((b, i) => (b.onclick = () => answer(i - 1)));
schools.forEach((b, i) => (b.onclick = () => answer(i * 2 - 1, b)));
mascot.onpointerdown = (e) => {
  if (phase !== 'playing' || drag || e.button !== 0) return;
  mascot.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX };
};
mascot.onpointermove = (e) => {
  if (drag?.id !== e.pointerId) return;
  const amount = (e.clientX - drag.x) / Math.min(96, innerWidth * 0.17);
  pose(Math.max(-1, Math.min(1, amount)), 1);
};
mascot.onpointerup = (e) => {
  if (drag?.id !== e.pointerId) return;
  const delta = e.clientX - drag.x;
  drag = null;
  if (Math.abs(delta) > Math.min(28, innerWidth * 0.06)) answer(Math.sign(delta));
  else pose(0, 0.26);
};
mascot.onlostpointercapture = () => {
  if (drag) {
    drag = null;
    pose(0, 0.26);
  }
};
document.addEventListener('keydown', (e) => {
  if (panel.open || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return;
  const keys = { ArrowLeft: -1, ArrowRight: 1, '>': -1, '<': 1, '=': 0 };
  if (Object.hasOwn(keys, e.key)) {
    e.preventDefault();
    answer(keys[e.key]);
  }
});

// The local file version uses a bundled copy of the same Three.js model.
async function loadModel() {
  if (location.protocol !== 'file:') return import('./crocodile.js');
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = './vendor/crocodile.bundle.js';
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  });
  return { mount: window.mountCrocodile };
}
let turn = 0,
  openAmount = 0.26,
  clock = 0,
  last = 0,
  still = false;
let lastSprite;
function renderSprite() {
  const side = Math.abs(turn) > 0.48;
  const name = side ? (openAmount > 0.46 ? 'side' : 'glide') : openAmount > 0.1 ? 'front' : 'closed';
  if (name !== lastSprite) {
    canvas.style.backgroundImage = 'url(assets/' + name + '.png)';
    lastSprite = name;
  }
  canvas.style.transform = side && turn < 0 ? 'scaleX(-1)' : 'none';
}
new ResizeObserver(() => {
  still = false;
}).observe(canvas);
function frame(now) {
  requestAnimationFrame(frame);
  if (panel.open || document.hidden) {
    last = now;
    return;
  }
  if (now - last < 1000 / 40) return;
  const dt = now - last;
  last = now;
  if (still && reduced.matches && !hunt && turn === target && openAmount === gape) return;
  still = reduced.matches;
  let speed = 0;
  if (hunt) speed = swimFrame(dt);
  else {
    const blend = reduced.matches ? 1 : 1 - Math.exp(-dt / 112);
    turn += (target - turn) * blend;
    openAmount += (gape - openAmount) * blend;
  }
  const t = reduced.matches ? 0 : now / 1000;
  clock = reduced.matches ? 0 : clock + Math.min(dt, 85) * (0.0021 + 0.0078 * speed);
  const breath = phase === 'playing' && !drag ? Math.sin(t * 3.1) * 0.045 : 0;
  if (draw) draw(turn, openAmount + breath, t, speed, clock);
  else renderSprite();
  swimmer.style.setProperty('--side', Math.abs(turn));
  swimmer.style.setProperty('--wake', speed);
}

startLevel(0);
renderSprite();
requestAnimationFrame(frame);
if (canvas.getContext('webgl2', { alpha: true, antialias: true })) {
  loadModel()
    .then(({ mount }) => {
      const render = mount(canvas);
      render(turn, openAmount, 0);
      draw = render;
      canvas.style.backgroundImage = 'none';
      canvas.style.transform = 'none';
      canvas.addEventListener('webglcontextlost', () => {
        draw = null;
        still = false;
        lastSprite = null;
      });
    })
    .catch((error) => console.warn('Dùng ảnh mô hình dự phòng.', error));
}
