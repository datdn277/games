'use strict';

// One clock keeps the boot, ball, impact and glass in sync, even on slower devices.
function playIntro({ board, tray, shapes, onSound, onDone }) {
  const main = document.querySelector('main');
  const gnome = document.querySelector('#gnome');
  const boot = document.querySelector('#boot');
  const torso = document.querySelector('#torso');
  const arm = document.querySelector('#arm');
  const ball = document.querySelector('#football');
  const trail = document.querySelector('#kick-trail');
  const friend = gnome.parentElement;
  const skip = document.querySelector('#skip');
  const hint = document.querySelector('#hint');
  const header = document.querySelector('header p');
  const instruction = header.textContent;
  const kick = 810;
  const hit = kick + 590;
  const lift = hit + 465;
  const flightTime = 380;
  const end = lift + flightTime + 80;

  main.classList.add('opening');
  friend.classList.remove('happy');
  header.textContent = 'Cùng xem chú lùn đá bóng nhé!';
  board.inert = tray.inert = true;
  hint.hidden = true;
  skip.hidden = false;

  // Express the impact point on pane 3 in the character's own SVG coordinates.
  const bounds = board.getBoundingClientRect();
  const target = new DOMPoint(
    bounds.left + bounds.width * 0.39,
    bounds.top + bounds.height * 0.5,
  ).matrixTransform(gnome.getScreenCTM().inverse());
  const zoom = gnome.getBoundingClientRect().width / friend.offsetWidth;
  const originalBall = ball.getAttribute('transform');
  board.insertAdjacentHTML(
    'beforeend',
    `<svg aria-hidden="true" class="impact" viewBox="-100 -100 200 200">
    <g stroke-linejoin="round" stroke-width="3" stroke="white">
      <path fill="#ffcf29" d="M-10-36 16-87 23-30 83-60 47-10 94 10 40 22 59 70 6 43-21 89-29 34-83 57-47 7-92-24-35-27-48-79Z"/>
      <path fill="#fffce0" d="M-5-22 6-46 13-15 46-31 21-5 48 8 16 12 30 38 0 21-10 47-14 16-38 26-21 4-48-12-16-12-24-37Z"/>
    </g>
  </svg>`,
  );
  const impact = board.querySelector('.impact');
  const pieces = [...tray.children].map((piece) => {
    const id = Number(piece.dataset.id);
    const pane = board.children[id];
    const rect = pane.getBoundingClientRect();
    const svg = piece.querySelector('svg');
    const slot = svg.getBoundingClientRect();
    const [x, y, w, h] = shapes[id].viewBox;
    const scale = rect.width / paneWidth;
    // Offset from the final slot to the exact bounds of the broken piece.
    return {
      piece,
      svg,
      dx: rect.left + (x + w / 2) * scale - (slot.left + slot.width / 2),
      dy: rect.top + (y + h / 2) * scale - (slot.top + slot.height / 2),
      scale: scale / Math.min(slot.width / w, slot.height / h),
      side: id % 2 ? 1 : -1,
      row: Math.floor(id / 2) - 1,
      shadow: pane.querySelector('.shadow'),
      line: pane.querySelector('.fracture'),
      number: pane.querySelector('text'),
    };
  });

  function progress(t, start, duration) {
    return Math.max(0, Math.min(1, (t - start) / duration));
  }

  function smooth(p) {
    return p * p * (3 - 2 * p);
  }

  function pose(t) {
    const windup = smooth(progress(t, 250, 380));
    const swing = smooth(progress(t, 630, 330));
    const recover = smooth(progress(t, 990, 450));
    const lean = windup * 4 - swing * 10 + recover * 6;
    const release = smooth(progress(t, 135, 360)) - smooth(progress(t, hit + 430, 300));
    torso.setAttribute('transform', `rotate(${lean} 140 295)`);
    const backswing = windup * (1 - smooth(progress(t, 630, 195)));
    const reach = smooth(progress(t, kick, 145)) - recover;
    boot.setAttribute(
      'transform',
      `translate(${reach * 25 - backswing * 16} ${-backswing * 28}) rotate(${windup * 32 - swing * 90 + recover * 58} 160 292)`,
    );
    arm.setAttribute('transform', `rotate(${lean} 140 295) rotate(${release * 34} 76 257)`);

    // Drop to the toe, arc to the window, then rebound into the gnome's hands.
    const drop = progress(t, 170, 453);
    const flight = progress(t, kick, hit - kick);
    const rebound = progress(t, hit, 710);
    const x = 185 + 103 * drop + (target.x - 288) * flight + (185 - target.x) * rebound;
    const y =
      270 +
      36 * drop * drop -
      12 * Math.sin(Math.PI * drop) +
      (target.y - 306) * flight -
      230 * flight * (1 - flight) +
      (270 - target.y) * rebound -
      350 * rebound * (1 - rebound);
    const angle = 9 + 90 * drop + 450 * flight - 540 * rebound;
    const size = 1 - 0.24 * (flight - rebound);
    const direction = (Math.atan2(target.y - 306 - 230 * (1 - 2 * flight), target.x - 288) * 180) / Math.PI;
    trail.setAttribute('opacity', 0.94 * Math.sin(Math.PI * flight));
    trail.setAttribute('transform', `translate(${x} ${y}) rotate(${direction}) scale(${size})`);
    ball.setAttribute('transform', `translate(${x} ${y}) rotate(${angle}) scale(${size})`);
    if (t > lift) {
      friend.style.transform = `scale(${zoom + (1 - zoom) * smooth(progress(t, lift, flightTime))})`;
    }
  }

  function breakGlass(t) {
    const flash = progress(t, hit, 385);
    impact.style.opacity = 1 - flash * flash;
    impact.style.transform = `translate(-50%,-50%) scale(${0.12 + Math.sqrt(flash)}) rotate(${flash * 20}deg)`;
    const shake = progress(t, hit, 310);
    const offset = Math.sin(6 * Math.PI * shake) * (1 - shake) * bounds.width * 0.018;
    board.style.transform = board.previousElementSibling.style.transform = `translateX(${offset}px)`;

    // Move the whole set at once, then reveal the numbered targets.
    const move = smooth(progress(t, lift, flightTime));
    const pop = Math.sin(Math.PI * move);
    const arc = bounds.height * pop;
    for (const p of pieces) {
      const spread = progress(t, hit + Math.abs(p.row) * 100, 260);
      p.line.style.strokeDashoffset = p.row < 0 ? spread - 1 : 1 - spread;
      const appear = progress(t, hit + 280, 185);
      p.svg.style.opacity = appear;
      p.shadow.style.opacity = appear;
      const dx = p.dx * (1 - move) + p.side * arc * 0.095;
      const dy = p.dy * (1 - move) - arc * (0.16 - p.row * 0.05);
      const size = p.scale + (1 - p.scale) * move + pop * 0.12;
      p.svg.style.transform = `translate(${dx}px,${dy}px) scale(${size}) rotate(${pop * p.side * 15}deg)`;
      p.piece.style.zIndex = move > 0 && move < 1 ? 2 : 1;
      p.number.style.opacity = progress(t, lift + flightTime - 60, 140);
    }
  }

  let frame,
    origin,
    last = -1;
  function tick(now) {
    origin ??= now;
    const time = now - origin;
    pose(time);
    if (last < kick && time >= kick) onSound([170, 265], 0.065);
    if (last < hit && time >= hit) {
      header.textContent = 'Ôi, cửa sổ vỡ rồi!';
      onSound([1568, 1175, 2093, 1319, 1760], 0.052);
    }
    if (time >= hit) breakGlass(time);
    if (last < lift && time >= lift) onSound([784, 988, 1175, 1319], 0.075);
    last = time;
    if (time < end) frame = requestAnimationFrame(tick);
    else finish();
  }

  function finish() {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', finish);
    skip.removeEventListener('click', finish);
    impact.remove();
    for (const p of pieces) {
      p.piece.style.zIndex = '';
      p.svg.style.transform = p.svg.style.opacity = '';
      p.shadow.style.opacity = p.line.style.strokeDashoffset = p.number.style.opacity = '';
    }
    board.style.transform = board.previousElementSibling.style.transform = '';
    friend.style.transform = '';
    for (const part of [boot, arm, torso]) part.removeAttribute('transform');
    ball.setAttribute('transform', originalBall);
    trail.setAttribute('opacity', 0);
    trail.removeAttribute('transform');
    main.classList.remove('opening');
    header.textContent = instruction;
    board.inert = tray.inert = false;
    skip.hidden = true;
    hint.hidden = false;
    onDone();
  }
  skip.addEventListener('click', finish);
  window.addEventListener('resize', finish);
  frame = requestAnimationFrame(tick);
  return finish;
}
