(() => {
  'use strict';
  const {levels, colors, directions, blank, translate, describe, clue, size} = flight;
  const $ = id => document.getElementById(id);
  const icon = id => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
  const dialog = document.querySelector('dialog');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const completed = new Set();
  let level = 0, editing = false, custom = false, won = false;
  let puzzle, paint, selected, history, draft, saved, animationId = 0, sound = true, context;
  try {
    const data = JSON.parse(localStorage.getItem('color-flight') || '{}');
    sound = data.sound !== false;
    for (const n of data.done || []) if (levels[n]) completed.add(n);
    if (levels[data.level]) level = data.level;
  } catch {}
  function save() {
    try {
      localStorage.setItem('color-flight', JSON.stringify({level, sound, done:[...completed]}));
    } catch {}
  }
  function pop(hz = 490, length = .12) {
    if (!sound || !window.AudioContext) return;
    context ??= new AudioContext();
    if (context.state === 'suspended') context.resume();
    const osc = context.createOscillator(), gain = context.createGain(), t = context.currentTime;
    osc.frequency.setValueAtTime(hz, t);
    osc.frequency.exponentialRampToValueAtTime(hz * 1.55, t + length);
    gain.gain.setValueAtTime(.06, t);
    gain.gain.exponentialRampToValueAtTime(.0001, t + length);
    osc.connect(gain).connect(context.destination);
    osc.start(); osc.stop(t + length);
  }
  function soundIcon() {
    $('sound').innerHTML = icon(sound ? 'volume' : 'mute');
    $('sound').setAttribute('aria-label', sound ? 'Tắt âm thanh' : 'Bật âm thanh');
  }
  $('sound').onclick = () => { sound = !sound; soundIcon(); save(); pop(); };
  function button(parent, label, html, onClick) {
    const b = document.createElement('button');
    b.setAttribute('aria-label', label);
    b.innerHTML = html;
    b.onclick = onClick;
    $(parent).append(b);
    return b;
  }
  function tile(c, extra = '') {
    return '<span class="tile ' + extra + '" data-color="' + c + '">' + icon('mark-' + c) + '</span>';
  }
  const pos = i => 'hàng ' + (1 + Math.floor(i / size)) + ', cột ' + (i % size + 1);
  const grids = {};
  for (const id of ['source','target']) {
    grids[id] = blank().map((_, i) => button(id, pos(i), '', () => {
      if (won) return;
      if (editing ? id === 'source' : id === 'target') fill(i);
      else if (!editing && puzzle.tiles[i] !== '.') {
        choose(puzzle.tiles[i]);
        grids.source[i].classList.add('focus');
        message('Từ ô ' + colors[selected] + ', đếm <b>' + command(puzzle.path) + '</b> nhé!');
      }
    }));
  }
  for (const c of ['r','y','g','b','p']) {
    const b = button('palette','Màu ' + colors[c],tile(c),() => choose(c));
    b.dataset.paint = c;
    b.title = 'Màu ' + colors[c];
  }
  $('erase').dataset.paint = '.';
  $('erase').onclick = () => choose('.');
  for (const dir in directions) {
    const b = button('pad', 'Dịch ' + directions[dir][2] + ' 1 ô',icon('up'),() => shift(dir));
    b.dataset.dir = dir;
  }
  function message(text) {
    $('message').innerHTML = text;
    $('message').classList.toggle('small', $('message').textContent.length > 34);
  }
  const command = path => describe(path).join(' rồi ');
  function prompt() {
    if (won) {
      if (custom || level % 2 === 0 || describe(puzzle.path).length > 1)
        message('Đúng rồi! <b>Cả hình</b> di chuyển, hình dạng vẫn như cũ.');
      else if (/[ud]/.test(puzzle.path)) message('Giỏi lắm! Mỗi ô đổi hàng nhưng vẫn ở <b>cột cũ</b>.');
      else message('Giỏi lắm! Mỗi ô đổi cột nhưng vẫn ở <b>hàng cũ</b>.');
    }
    else if (!editing) message('Dịch tất cả ô màu <b>' + command(puzzle.path) + '</b>');
    else if (draft.path) message('Cả hình đã dịch <b>' + command(draft.path) + '</b>');
    else if (draft.tiles.every(c => c === '.')) message('Vẽ hình của bé vào <b>bảng xanh</b> nhé!');
    else if (Object.keys(directions).some(d => translate(draft.tiles, d)))
      message('Bấm <b>mũi tên</b> để dịch cả hình!');
    else message('Hình chạm cả bốn cạnh. Bé tẩy bớt ô ở mép nhé!');
  }
  function select(c) {
    selected = c;
    document.querySelectorAll('[data-paint]').forEach(b => b.setAttribute('aria-pressed', b.dataset.paint === c));
  }
  function choose(c) {
    clearMarks();
    select(c);
    prompt();
    pop(360);
  }
  function board(id, tiles) {
    grids[id].forEach((b,i) => {
      const c = tiles[i];
      b.innerHTML = c === '.' ? '' : tile(c);
      b.disabled = won || (id === 'target' ? editing : !editing && c === '.');
      b.setAttribute('aria-label',pos(i) + ', ' + (colors[c] || 'trống'));
    });
  }
  function showMoves(path) {
    $('moves').innerHTML = flight.moves(path).map(({dir,count}) => {
      const label = directions[dir][2] + ' ' + count + ' ô';
      return '<div class="move" data-dir="' + dir + '" aria-label="' + label + '">' + icon('pointer') + count + ' ô</div>';
    }).join('');
  }
  function render() {
    clearMarks();
    $('level').textContent = editing || custom ? 'Màn chơi' : 'Màn ' + (level + 1) + '/' + levels.length;
    $('create').innerHTML = editing ? icon('undoIcon') + '<span>Quay lại</span>' : icon('wand') + '<span>Sáng tạo</span>';
    $('create').setAttribute('aria-label',editing ? 'Quay lại' : 'Sáng tạo');
    $('sourceTitle').textContent = editing ? 'Bé vẽ hình' : 'Hình mẫu';
    $('targetTitle').textContent = editing ? 'Hình đã dịch' : won ? 'Chính xác!' : 'Bé tô màu';
    $('hint').hidden = editing || won;
    $('pad').hidden = $('origin').hidden = !editing;
    $('tray').hidden = won;
    $('replay').hidden = !won || reduced.matches;
    $('undo').disabled = !history.length;
    $('action').disabled = editing && !draft.path;
    $('action').innerHTML = won ? (custom ? 'Vẽ tiếp' : level === levels.length - 1 ? 'Kết quả' : 'Màn tiếp') + icon('tick')
      : editing ? icon('wand') + 'Thử sức' : icon('tick') + 'Kiểm tra';
    board('source',puzzle.tiles);
    board('target',editing ? translate(draft.tiles, draft.path) : paint);
    showMoves(puzzle.path);
    select(selected);
    if (editing) {
      const empty = draft.tiles.every(c => c === '.');
      for (const b of $('pad').children) {
        b.disabled = empty || !translate(draft.tiles,draft.path + b.dataset.dir);
      }
      $('origin').disabled = !draft.path;
    }
    prompt();
  }
  function start(n) {
    level = n;
    saved = null;
    custom = editing = false;
    puzzle = levels[n];
    reset();
    save();
  }
  function reset() {
    document.querySelectorAll('.spark').forEach(star => star.remove());
    won = false;
    history = [];
    paint = blank();
    selected = puzzle.tiles.find(c => c !== '.') || 'r';
    render();
  }
  function clearMarks() {
    animationId++;
    $('target').classList.remove('playing');
    document.querySelectorAll('.focus,.goal,.extra').forEach(b => b.classList.remove('focus','goal','extra'));
    document.querySelectorAll('.flight,.ghost,.trace').forEach(b => b.remove());
  }
  function fill(i) {
    clearMarks();
    const tiles = editing ? draft.tiles : paint;
    const next = selected === tiles[i] ? '.' : selected;
    if (next === tiles[i]) return;
    history.push({i, before:tiles[i], path:puzzle.path});
    tiles[i] = next;
    if (editing && (!translate(tiles,draft.path) || tiles.every(c => c === '.'))) draft.path = '';
    render();
    if (next !== '.') grids[editing ? 'source' : 'target'][i].firstChild.classList.add('pop');
    pop(next === '.' ? 240 : 400 + (size - Math.floor(i/size)) * 55);
  }
  $('undo').onclick = () => {
    const {i,before,path} = history.pop();
    (editing ? draft.tiles : paint)[i] = before;
    if (editing) draft.path = path;
    pop(260);
    render();
  };
  function hint(check) {
    const focus = grids.source.findIndex(b => b.classList.contains('focus'));
    clearMarks();
    const tip = clue(puzzle,paint,selected,focus < 0 ? null : focus);
    if (!tip) {
      if (check) win();
      else message('Bé bấm <b>Kiểm tra</b> xem đã đúng chưa nhé!');
      return;
    }
    pop(check ? 210 : 510);
    if (tip.extra !== undefined) {
      grids.target[tip.extra].classList.add('extra');
      select('.');
      message('Thừa một ô rồi. Bé <b>tẩy ô có dấu ×</b> nhé!');
      return;
    }
    const {route,color} = tip, from = route[0], to = route.at(-1);
    const wrong = paint[to] !== '.';
    select(color);
    grids.source[from].classList.add('focus');
    if (check) {
      const copy = paint[from] === color && translate(puzzle.tiles,puzzle.path)[from] !== color;
      if (copy) {
        grids.target[from].classList.add('extra');
        message('Ô ' + colors[color] + ' còn ở chỗ cũ. Hãy dịch <b>' + command(puzzle.path) + '</b> nhé!');
      } else {
        if (wrong) grids.target[to].classList.add('goal');
        if (wrong) message('Ô nét đứt cần màu <b>' + colors[color] + '</b>. Bé thử lại nhé!');
        else message('Còn thiếu ô ' + colors[color] + '. Dịch <b>' + command(puzzle.path) + '</b> nhé!');
      }
      return;
    }
    message('Từ ô ' + colors[color] + ', đếm <b>' + command(puzzle.path) + '</b> nhé!');
    grids.target[to].classList.add('goal');
    if (paint[from] === '.') grids.target[from].innerHTML = tile(color,'ghost');
    drawRoute(route);
  }
  function drawRoute(route) {
    const center = i => [(i % size) * 100 + 50, Math.floor(i / size) * 100 + 50];
    const segments = route.slice(1).map((to,k) => {
      const [x,y] = center(route[k]), [a,b] = center(to);
      const angle = Math.atan2(b-y,a-x)*180/Math.PI;
      return '<path transform="translate(' + x + ' ' + y + ') rotate(' + angle + ')" d="M8 0H76M57 -16 76 0 57 16"/>';
    }).join('');
    $('target').insertAdjacentHTML('beforeend','<svg class="trace" aria-hidden="true" viewBox="0 0 500 500" fill="none" stroke-linejoin="round" stroke-linecap="round"><g stroke="white" stroke-width="18">' + segments + '</g><g stroke="#343692" stroke-width="10">' + segments + '</g></svg>');
  }
  $('hint').onclick = () => hint(false);
  // The destination grid stays fixed. All moving tiles share one offset at every step.
  function animate(tiles,path) {
    if (reduced.matches || !path) return;
    clearMarks();
    const id = animationId;
    const layer = $('target');
    layer.classList.add('playing');
    const points = [[0,0]];
    for (const d of path) {
      const [dx,dy] = directions[d], [x,y] = points.at(-1);
      points.push([x+dx,y+dy]);
    }
    const box = layer.getBoundingClientRect();
    const cells = grids.target.map(b => b.getBoundingClientRect());
    const pitch = cells[1].left - cells[0].left;
    const frames = points.map(([x,y]) => ({
      transform:'translate(' + (x * pitch) + 'px,' + (y * pitch) + 'px)',
      easing:'ease-in-out'
    }));
    const finished = [];
    tiles.forEach((c,i) => {
      if (c === '.') return;
      const item = document.createElement('span');
      item.className = 'flight';
      const cell = cells[i];
      item.style.left = (cell.left - box.left) + 'px';
      item.style.top = (cell.top - box.top) + 'px';
      item.style.width = cell.width + 'px';
      item.style.height = cell.height + 'px';
      item.innerHTML = tile(c);
      layer.append(item);
      if (won) grids.target[i].insertAdjacentHTML('beforeend',tile(c,'ghost'));
      const motion = item.animate(frames,{duration:path.length * (won ? 670 : 360),delay:won ? 430 : 0,fill:'both'});
      finished.push(motion.finished);
    });
    Promise.allSettled(finished).then(() => { if (animationId === id) clearMarks(); });
  }
  function win() {
    won = true;
    if (!custom) { completed.add(level); save(); }
    render();
    pop(750,.32);
    animate(puzzle.tiles,puzzle.path);
    if (reduced.matches) return;
    for (let i = 0; i < 30; i++) {
      const star = document.createElement('span');
      star.className = 'spark';
      star.innerHTML = icon('star');
      star.style.color = ['#ffe016','#ff528d','#99f432','white'][i%4];
      document.body.append(star);
      const x = (Math.random()-.5)*96;
      const motion = star.animate([
        {transform:'translate(0,0) scale(0)'}, {transform:'translate(' + x*.7 + 'vw,-42vh) rotate(90deg)'},
        {transform:'translate(' + x + 'vw,30vh) rotate(290deg)',opacity:0}
      ],{duration:1150+Math.random()*600,easing:'ease-out'});
      motion.onfinish = () => star.remove();
    }
  }
  $('replay').onclick = () => { pop(); animate(puzzle.tiles,puzzle.path); };
  function edit() {
    if (!custom) saved = {puzzle,paint,history,won,selected};
    draft ??= {tiles:blank(),path:''};
    puzzle = draft;
    custom = false;
    editing = true;
    reset();
  }
  $('create').onclick = () => {
    if (!editing) return edit();
    ({puzzle,paint,history,won,selected} = saved);
    editing = false;
    render();
  };
  // Cancel opposite steps so the displayed instructions give the net displacement.
  function shift(dir) {
    const prev = translate(draft.tiles,draft.path);
    let x = 0, y = 0;
    for (const d of draft.path + dir) {
      x += directions[d][0];
      y += directions[d][1];
    }
    draft.path = (x < 0 ? 'l' : 'r').repeat(Math.abs(x)) + (y < 0 ? 'u' : 'd').repeat(Math.abs(y));
    render();
    pop();
    animate(prev,dir);
  }
  $('origin').onclick = () => { draft.path = ''; render(); };
  $('action').onclick = () => {
    if (editing) {
      if (!draft.path) return prompt();
      custom = true;
      editing = false;
      reset();
    } else if (!won) hint(true);
    else if (custom) edit();
    else if (level < levels.length - 1) start(level + 1);
    else results();
  };
  function show(title,html) {
    $('heading').textContent = title;
    $('details').innerHTML = html;
    dialog.showModal();
  }
  $('close').onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog && !dialog.matches(':hover')) dialog.close(); };
  $('levels').onclick = () => {
    show('Chọn màn','<div id="choices"></div><p>Đã hoàn thành ' + completed.size + '/' + levels.length + ' màn</p>');
    levels.forEach((_,n) => {
      const done = completed.has(n);
      const b = button('choices','Màn ' + (n+1) + (done ? ', đã hoàn thành' : ''), (n+1) + (done ? icon('star') : ''),() => {
        dialog.close();
        start(n);
      });
      if (n === level && !editing && !custom) b.className = 'purple';
    });
  };
  $('help').onclick = () => {
    const steps = editing ? [
      'Chọn màu rồi vẽ lên <b>bảng xanh</b>. Chừa chỗ trống ở mép để hình có thể di chuyển.',
      'Bấm <b>mũi tên</b> và nhìn cả hình di chuyển ở bảng tím. Bấm <b>Về gốc</b> để đưa hình về chỗ cũ.',
      'Bấm <b>Thử sức</b> để ẩn kết quả rồi tự tô lại hình đã dịch.'
    ] : [
      'Chạm một <b>ô màu trên hình mẫu</b> để lấy màu. Bé cũng có thể chọn màu ở khay.',
      'Tìm đúng chỗ đó trên <b>bảng tím</b>. Từ đó, đếm theo mũi tên và chạm vào ô mới để tô.',
      'Làm như vậy với từng ô rồi bấm <b>Kiểm tra</b>. Chạm lại cùng màu để xóa hoặc dùng tẩy.'
    ];
    show('Cách chơi','<div id="steps">' + steps.map((s,i) => '<p><b>' + (i+1) + '.</b> ' + s + '</p>').join('') +
      '</div><p>Mọi ô cùng đi một hướng, cùng số bước nên khoảng cách giữa các ô vẫn như cũ.</p>');
    button('details','Đã hiểu','Đã hiểu',() => dialog.close()).className = 'green';
  };
  function results() {
    const next = levels.findIndex((_,n) => !completed.has(n));
    show(next < 0 ? 'Giỏi quá!' : 'Thành quả của bé','<img src="art/pup.png" alt=""><p>Bé đã hoàn thành ' + completed.size +
      '/' + levels.length + ' màn!</p><div class="row"></div>');
    $('details').lastChild.id = 'end';
    const label = next < 0 ? 'Chơi lại' : 'Chơi màn ' + (next+1);
    button('end',label,label,() => {dialog.close();start(Math.max(next,0));}).className = 'green';
    button('end','Sáng tạo',icon('wand') + 'Sáng tạo',() => {dialog.close();edit();}).className = 'purple';
  }
  soundIcon();
  start(level);
})();
