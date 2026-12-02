/*
 * Luồng chơi theo 2 bước tư duy:
 *  1. TÌM: chạm các mảnh để ghép thành hình, từ nhỏ (1 mảnh) đến lớn (nhiều mảnh).
 *  2. ĐẾM: chạm từng thẻ để đếm 1-1, rồi chọn con số.
 */
(function () {
  'use strict';

  const { WORLDS, SHAPES } = window.Levels;
  const $ = (id) => document.getElementById(id);
  const NUMBERS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười',
    'mười một', 'mười hai', 'mười ba', 'mười bốn', 'mười lăm', 'mười sáu'];
  const STORE = 'be-tim-hinh-stars';

  let view = null;
  let state = null;
  let stars = {};
  try { stars = JSON.parse(localStorage.getItem(STORE)) || {}; } catch { stars = {}; }

  const icon = (type) => `<svg viewBox="0 0 40 40" class="icon" aria-hidden="true">${SHAPES[type].icon}</svg>`;
  const pieceText = (n) => (n === 1 ? '1 mảnh' : `${n} mảnh ghép`);

  function say(text, speak = true) {
    $('bubble').textContent = text;
    if (speak) window.Sound.say(text);
  }

  // ---------- Màn hình chọn bài ----------
  function showMenu() {
    state = null;
    $('game').hidden = true;
    $('quiz').hidden = true;
    $('menu').hidden = false;
    $('worlds').innerHTML = '';
    WORLDS.forEach((world, w) => {
      const card = document.createElement('section');
      card.className = 'world';
      card.style.setProperty('--accent', world.color);
      card.innerHTML = `<h2>${icon(world.id)} ${world.title}</h2><div class="levels"></div>`;
      world.levels.forEach((_, l) => {
        const got = stars[`${world.id}-${l}`] || 0;
        const b = document.createElement('button');
        b.className = 'level';
        b.setAttribute('aria-label', `${world.title}, bài ${l + 1}, ${got} sao`);
        b.innerHTML = `<b>${l + 1}</b><small>${'★'.repeat(got)}${'☆'.repeat(3 - got)}</small>`;
        b.onclick = () => start(w, l);
        card.querySelector('.levels').appendChild(b);
      });
      $('worlds').appendChild(card);
    });
  }

  // ---------- Chuẩn bị một bài ----------
  function buildLevel(level) {
    if (level.segments) {
      const a = window.Geometry.analyze(level.segments, level.target);
      return {
        pieces: a.faces.map((polygon) => ({ polygon })),
        lines: a.edges.map(([i, j]) => [a.points[i], a.points[j]]),
        shapes: a.shapes,
        colorful: false,
      };
    }
    const pieces = level.pieces.map((p) => {
      const { x, y, w, h, r, type } = p;
      if (type === 'circle') return { type, circle: { x, y, r } };
      if (type === 'triangle') {
        return { type, polygon: [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x, y + h / 2]] };
      }
      return {
        type,
        polygon: [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]],
      };
    });
    const shapes = pieces.map((p, i) => ({ faces: [i], piece: p })).filter((s) => s.piece.type === level.target);
    return { pieces, lines: [], shapes, colorful: true };
  }

  function start(w, l) {
    const world = WORLDS[w];
    const level = world.levels[l];
    const data = buildLevel(level);
    state = {
      w, l, level, data,
      selected: new Set(),
      found: [],
      hints: 0,
      mistakes: 0,
      phase: 'find',
      hinted: null,
      counted: 0,
    };
    $('menu').hidden = true;
    $('game').hidden = false;
    $('quiz').hidden = true;
    $('game').style.setProperty('--accent', world.color);
    const name = SHAPES[level.target].name;
    $('title').innerHTML = `${icon(level.target)} <span>Tìm ${name} · Bài ${l + 1}</span>`;
    $('hint').disabled = false;
    view.load(data.pieces, data.lines, data.colorful);
    renderTray();
    say(data.lines.length
      ? `Con hãy chạm vào các mảnh để tìm ${name}. Tìm hình nhỏ trước, rồi ghép hình to nhé!`
      : `Con hãy chạm vào tất cả các ${name} nhé!`);
  }

  // ---------- Khay hình đã tìm ----------
  function thumbnail(shape) {
    const { data } = state;
    const polys = data.pieces.filter((p) => p.polygon).map((p) => p.polygon);
    if (!data.lines.length) return icon(state.level.target);
    const xs = polys.flat().map((p) => p[0]);
    const ys = polys.flat().map((p) => p[1]);
    const minX = Math.min(...xs), maxY = Math.max(...ys);
    const W = Math.max(...xs) - minX, H = maxY - Math.min(...ys);
    const k = 80 / Math.max(W, H);
    const pts = (poly) => poly.map(([x, y]) => `${(x - minX) * k + 3},${(maxY - y) * k + 3}`).join(' ');
    const lines = data.lines
      .map((l) => `<polyline points="${pts(l)}"/>`)
      .join('');
    return `<svg viewBox="0 0 ${W * k + 6} ${H * k + 6}" class="thumb" aria-hidden="true">
      <polygon class="fill" points="${pts(shape.polygon)}"/>${lines}</svg>`;
  }

  /** Nhóm theo số mảnh ghép: dạy bé tìm có thứ tự, không bỏ sót, không đếm trùng. */
  function renderTray() {
    const { data, found, phase } = state;
    const sizes = [...new Set(data.shapes.map((s) => s.faces.length))];
    const tray = $('tray');
    tray.innerHTML = '';

    if (phase === 'find') {
      sizes.forEach((n) => {
        const mine = found.filter((s) => s.faces.length === n);
        const complete = mine.length === data.shapes.filter((s) => s.faces.length === n).length;
        const group = document.createElement('div');
        group.className = 'group' + (complete ? ' complete' : '');
        const label = data.lines.length ? pieceText(n) : 'Đã tìm';
        group.innerHTML = `<span class="label">${complete ? '✅ ' : ''}${label}</span><div class="cards"></div>`;
        mine.forEach((s) => {
          const card = document.createElement('button');
          card.className = 'card';
          card.setAttribute('aria-label', 'Xem lại hình đã tìm');
          card.innerHTML = thumbnail(s);
          card.onclick = () => { view.bounce(s.faces); window.Sound.tap(); };
          group.querySelector('.cards').appendChild(card);
        });
        if (!complete) group.querySelector('.cards').insertAdjacentHTML('beforeend', '<span class="card empty">?</span>');
        tray.appendChild(group);
      });
      return;
    }

    // Bước đếm: mỗi thẻ chạm được đúng một lần.
    const cards = document.createElement('div');
    cards.className = 'cards counting';
    found.forEach((s) => {
      const card = document.createElement('button');
      card.className = 'card';
      card.setAttribute('aria-label', 'Đếm hình này');
      card.innerHTML = thumbnail(s);
      card.onclick = () => {
        view.bounce(s.faces);
        window.Sound.tap();
        if (!card.dataset.n) {
          card.dataset.n = ++state.counted;
          card.insertAdjacentHTML('beforeend', `<em>${state.counted}</em>`);
        }
        window.Sound.say(NUMBERS[card.dataset.n] || card.dataset.n);
      };
      cards.appendChild(card);
    });
    tray.appendChild(cards);
  }

  // ---------- Chạm vào mảnh ----------
  const sameSet = (faces, set) => faces.length === set.size && faces.every((f) => set.has(f));
  const unfound = () => state.data.shapes.filter((s) => !state.found.includes(s));

  function clearSelection() {
    state.selected.forEach((i) => view.setState(i, 'idle'));
    state.selected.clear();
    // Màn nhận biết: hình đã tìm giữ màu xanh.
    if (!state.data.lines.length) state.found.forEach((s) => s.faces.forEach((i) => view.setState(i, 'done')));
  }

  function tapFace(index) {
    if (!state || state.phase !== 'find') return;
    const { selected, data, level } = state;
    const name = SHAPES[level.target].name;
    if (!data.lines.length && state.found.some((s) => s.faces[0] === index)) {
      view.bounce([index]);
      say('Hình này con tìm được rồi!');
      return;
    }
    window.Sound.tap();
    if (selected.has(index)) {
      selected.delete(index);
      view.setState(index, 'idle');
    } else {
      selected.add(index);
      view.setState(index, 'picked');
    }
    if (!selected.size) return;

    const match = unfound().find((s) => sameSet(s.faces, selected));
    if (match) return collect(match);

    // Còn có thể ghép thêm thành một hình chưa tìm?
    const growing = unfound().some((s) => [...selected].every((f) => s.faces.includes(f)));
    if (growing) {
      say('Con chọn thêm mảnh bên cạnh nhé!', false);
      return;
    }
    const again = state.found.find((s) => sameSet(s.faces, selected));
    window.Sound.oops();
    view.shake([...selected]);
    if (!data.lines.length) {
      state.mistakes++;
      say(`Đây là ${SHAPES[data.pieces[index].type].name}, chưa phải ${name}.`);
    } else if (again) {
      say('Hình này con tìm được rồi. Thử hình khác nhé!');
    } else {
      say(`Chưa thành ${name} rồi. Con thử lại nhé!`);
    }
    setTimeout(() => { if (state && state.selected === selected) clearSelection(); }, 600);
  }

  function collect(shape) {
    state.found.push(shape);
    state.hinted = null;
    window.Sound.success();
    view.bounce(shape.faces);
    view.celebrate(30);
    shape.faces.forEach((i) => view.setState(i, 'done'));
    const current = state;
    const selected = [...state.selected];
    state.selected.clear();
    setTimeout(() => {
      if (state !== current || !state.data.lines.length) return;
      selected.forEach((i) => { if (!state.selected.has(i)) view.setState(i, 'idle'); });
    }, 900);
    renderTray();

    if (!unfound().length) {
      $('hint').disabled = true;
      say('Con đã tìm hết rồi!', false);
      setTimeout(() => { if (state === current) startCounting(); }, 1200);
      return;
    }
    const praise = ['Giỏi quá!', 'Đúng rồi!', 'Tuyệt vời!', 'Con tinh mắt lắm!'];
    const n = shape.faces.length;
    const groupDone = state.data.lines.length && !unfound().some((s) => s.faces.length === n);
    const next = groupDone ? ` Hết hình ${n} mảnh rồi, giờ tìm hình to hơn nhé!` : '';
    say(praise[state.found.length % praise.length] + next);
  }

  function hint() {
    if (!state || state.phase !== 'find') return;
    const target = unfound()[0]; // luôn gợi ý hình nhỏ nhất còn thiếu
    if (!target) return;
    clearSelection();
    state.hints++;
    state.hinted = target;
    target.faces.forEach((i) => view.setState(i, 'hint'));
    say(target.faces.length > 1
      ? `Nhìn này! ${target.faces.length} mảnh đang nhảy ghép thành một hình. Con chạm vào từng mảnh nhé.`
      : 'Nhìn mảnh đang nhảy kìa! Con chạm vào nhé.');
    const current = state;
    setTimeout(() => {
      if (state !== current || state.hinted !== target) return;
      target.faces.forEach((i) => { if (!state.selected.has(i)) view.setState(i, 'idle'); });
    }, 2200);
  }

  // ---------- Bước đếm và chọn đáp án ----------
  function startCounting() {
    state.phase = 'count';
    state.data.pieces.forEach((_, i) => { if (state.data.lines.length) view.setState(i, 'idle'); });
    renderTray();
    const total = state.data.shapes.length;
    const name = SHAPES[state.level.target].name;
    const options = new Set([total]);
    while (options.size < 3) {
      const o = total + Math.floor(Math.random() * 5) - 2;
      if (o > 0) options.add(o);
    }
    $('answers').innerHTML = '';
    [...options].sort((a, b) => a - b).forEach((n) => {
      const b = document.createElement('button');
      b.className = 'answer';
      b.textContent = n;
      b.onclick = () => answer(b, n, total);
      $('answers').appendChild(b);
    });
    $('quiz').hidden = false;
    say(`Con chạm từng thẻ để đếm. Có tất cả bao nhiêu ${name}?`);
  }

  function answer(button, n, total) {
    if (n !== total) {
      state.mistakes++;
      button.disabled = true;
      window.Sound.oops();
      say('Chưa đúng. Con chạm từng thẻ và đếm lại nhé!');
      return;
    }
    state.phase = 'won';
    $('quiz').hidden = true;
    const { w, l, level } = state;
    const score = Math.max(1, 3 - Math.min(1, state.hints) - Math.min(1, state.mistakes));
    const key = `${WORLDS[w].id}-${l}`;
    stars[key] = Math.max(stars[key] || 0, score);
    try { localStorage.setItem(STORE, JSON.stringify(stars)); } catch { /* chế độ riêng tư */ }
    window.Sound.win();
    view.celebrate(160);
    const next = l + 1 < WORLDS[w].levels.length ? [w, l + 1] : w + 1 < WORLDS.length ? [w + 1, 0] : null;
    $('win-stars').textContent = '★'.repeat(score) + '☆'.repeat(3 - score);
    $('win-text').textContent = `Có ${total} ${SHAPES[level.target].name}!`;
    $('next').hidden = !next;
    $('next').onclick = () => { $('win').hidden = true; start(...next); };
    $('again').onclick = () => { $('win').hidden = true; start(w, l); };
    setTimeout(() => { if (state && state.phase === 'won') $('win').hidden = false; }, 700);
    say(`Đúng rồi! Có ${NUMBERS[total] || total} ${SHAPES[level.target].name}.`);
  }

  async function init() {
    showMenu();
    $('home').onclick = () => { $('win').hidden = true; showMenu(); };
    $('hint').onclick = hint;
    $('restart').onclick = () => { if (state) { $('win').hidden = true; start(state.w, state.l); } };
    $('sound').onclick = () => {
      const on = window.Sound.toggle();
      $('sound').textContent = on ? '🔊' : '🔇';
      $('sound').setAttribute('aria-pressed', String(!on));
    };
    $('worlds').classList.add('loading');
    try {
      view = await window.createScene($('scene'), tapFace);
      $('worlds').classList.remove('loading');
    } catch (err) {
      console.error(err);
      $('error').hidden = false;
    }
  }

  window.Game = { tapFace, start, state: () => state };
  init();
})();
