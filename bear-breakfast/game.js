'use strict';

let theme;
const $ = selector => document.querySelector(selector);
const dialog = $('dialog');
const bear = $('#bear');
const promptBox = $('#prompt');
const action = $('#action');
const undo = $('#undo');
const challenge = $('#challenge');
const maxSteps = 8;
const gridPrompt = 'Chạm vào ô cạnh Gấu nhé!';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const storageKey = 'bear-breakfast-v1';
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const picture = (i, set=theme) => `<img src="art/${set.items[i][0]}.svg" alt="">`;
const arrow = step => `<span class="arrow ${step}">${icon('arrow')}</span>`;

function readProgress() {
  try { return JSON.parse(localStorage.getItem(storageKey)) || {} } catch { return {} }
}
const saved = readProgress();
const rounds = levels.map((base,i)=>restoreLevel(base,saved.rounds?.[i]));
const best = levels.map((_,i) => [1,2,3,4].includes(saved.best?.[i]) ? saved.best[i] : 0);
let sound = saved.sound !== false;
let levelIndex = Number.isInteger(saved.level) && levels[saved.level] ? saved.level : 0;
let questionIndex = [1,2,3].includes(saved.question) ? saved.question : 0;
let round, task, phase, animation, audio;
let mode = 'lesson';
// Keep every visited cell in order, including returns to the same square.
let path = [];

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      best, sound, level:levelIndex, question:questionIndex,
      completed:mode==='lesson' && phase==='won' && questionIndex===3,
      rounds:rounds.map(({foods,questions})=>({foods,routes:questions.map(q=>q.route)}))
    }));
  } catch { /* The game also works with browser storage disabled. */ }
}

function effect(kind) {
  if (!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === 'suspended') audio.resume();
  const [a,b,duration] = {
    tap:[460,650,.09], step:[500,980,.16], retry:[345,220,.24], success:[740,1580,.36]
  }[kind];
  const t = audio.currentTime;
  const tone = audio.createOscillator(), volume = audio.createGain();
  tone.frequency.setValueAtTime(a,t);
  tone.frequency.exponentialRampToValueAtTime(b,t+duration);
  volume.gain.setValueAtTime(0,t);
  volume.gain.linearRampToValueAtTime(.07,t+.012);
  volume.gain.exponentialRampToValueAtTime(.0001,t+duration);
  tone.connect(volume).connect(audio.destination);
  tone.start(t);
  tone.stop(t+duration);
}

function soundButton() {
  $('#audio').innerHTML = icon(sound?'sound':'silent');
  $('#audio').setAttribute('aria-label',sound?'Tắt âm thanh':'Bật âm thanh');
}
$('#audio').onclick = () => {
  sound = !sound;
  soundButton();
  effect('tap');
  saveProgress();
};

const answers = themes[0].items.map((_,i) => {
  const button = document.createElement('button');
  button.className = 'answer';
  button.onclick = () => choose(i);
  $('#answers').append(button);
  return button;
});

function applyTheme(next) {
  if (theme===next) return;
  theme = next;
  const {scene,sky,accent,title,items} = theme;
  document.body.dataset.scene = scene;
  document.body.style.setProperty('--sky',sky);
  document.body.style.setProperty('--accent',accent);
  $('meta[name="theme-color"]').content = sky;
  $('h1 b').textContent = title[0];
  $('h1 span').textContent = title[1];
  document.title = title.join(' ');
  const kitchen = scene==='kitchen';
  const token = kitchen ? 'art/bear.svg' : 'art/scout.svg';
  $('#bear img').src = $('#instructions img').src = $('link[rel="icon"]').href = token;
  $('#bear img').alt = kitchen ? 'Gấu đầu bếp' : 'Gấu thám hiểm';
  $('.chef img').src = kitchen ? 'art/chef.svg' : 'art/explorer.svg';
  $('#scenery').innerHTML = kitchen ? '' : picture(theme.cover) + picture((theme.cover+3)%items.length);
  answers.forEach((button,i)=>{
    button.setAttribute('aria-label',`${i+1}. ${items[i][1]}`);
    button.innerHTML = picture(i)+`<span>${i+1}</span>`;
  });
}

function drawBoard() {
  const {start, foods:positions} = round;
  $('#cells').replaceChildren();
  for (let cell=0; cell<36; cell++) {
    const food = positions.indexOf(cell);
    const tile = document.createElement('div');
    tile.className = 'tile';
    const location = `hàng ${Math.floor(cell/6)+1}, cột ${cell%6+1}`;
    if (cell===start) {
      tile.classList.add('start');
      tile.innerHTML = `<span>Bắt đầu</span>`;
      tile.setAttribute('role','img');
      tile.setAttribute('aria-label','Bắt đầu ở '+location);
    } else if (food!==-1) {
      tile.innerHTML = picture(food);
      tile.setAttribute('aria-label',theme.items[food][1]+', '+location);
      tile.setAttribute('role','img');
    }
    $('#cells').append(tile);
  }
}

function promptUser(text, style='') {
  promptBox.className = style;
  promptBox.textContent = text;
}

function renderControls() {
  const won = phase==='won';
  const drawing = mode==='draw';
  const choosing = phase==='answer' || phase==='review';
  $('#lessonTitle').hidden = mode!=='lesson';
  $('#customTitle').hidden = mode==='lesson';
  $('#customTitle').textContent = drawing ? 'Tự vẽ' : 'Đố bạn';
  $('#studio').hidden = !drawing;
  challenge.disabled = !drawing || phase==='walking' || !round.foods.includes(path.at(-1));
  action.disabled = phase==='walking' || (drawing && path.length===1);
  action.classList.toggle('next',won);
  const canUndo = path.length > 1 && !won;
  undo.hidden = !canUndo;
  undo.disabled = action.disabled;
  undo.classList.toggle('hint', phase==='review');
  $('#stars').hidden = canUndo || mode!=='lesson';
  $('#again').hidden = !canUndo || choosing || drawing;
  $('#again').disabled = action.disabled;
  if (won && mode==='challenge') action.innerHTML = icon('pencil')+'Vẽ tiếp';
  else if (won) action.innerHTML = (questionIndex===3?'Kết quả':'Câu tiếp')+icon('arrow');
  else if (choosing || drawing) action.innerHTML = icon('reset')+'Đi lại';
  else action.innerHTML = icon('bulb')+'Gợi ý';
  const count = questionIndex+Number(won);
  $('#stars').innerHTML = icon('star').repeat(4);
  $('#stars').setAttribute('aria-label',count+' trên 4 sao');
  [...$('#stars').children].forEach((el,i)=>el.classList.toggle('earned',i<count));
  $('#answers').hidden = !won && !choosing;
  for (const button of answers) button.disabled = phase!=='answer';
  const current = path.at(-1);
  for (const [i,tile] of [...$('#cells').children].entries()) {
    tile.classList.toggle('adjacent', phase==='play' && directionTo(current,i)!==undefined);
  }
}

function displayRoute(steps) {
  $('#route').innerHTML = steps.map(arrow).join('');
  $('#route').setAttribute('aria-label',steps.length ? 'Đi '+steps.map(s=>directions[s][2]).join(', ') : 'Chưa vẽ đường');
}

function loadQuestion(level, number) {
  cancelAnimationFrame(animation);
  mode = 'lesson';
  levelIndex = level;
  applyTheme(themes[level]);
  questionIndex = number;
  round = rounds[level];
  task = round.questions[number];
  $('#level').textContent = level+1;
  $('#question').textContent = number+1;
  displayRoute([...task.route]);
  drawBoard();
  resetPath();
  saveProgress();
}

function resetPath() {
  path = [round.start];
  showPath();
}

function startDrawing() {
  dialog.close();
  cancelAnimationFrame(animation);
  mode = 'draw';
  resetPath();
}

$('#create').onclick = startDrawing;
challenge.onclick = ()=>{
  if (mode!=='draw' || challenge.disabled) return;
  task = {route:takenSteps().join(''), path:path.slice(), answer:round.foods.indexOf(path.at(-1))};
  mode = 'challenge';
  resetPath();
};

function takenSteps() {
  return path.slice(1).map((cell,i)=>directionTo(path[i],cell));
}

function showPath() {
  const drawing = mode==='draw';
  const atEnd = !drawing && path.length - 1 === task.route.length;
  const current = path.at(-1);
  // Finishing the steps opens the same choices, even on an empty square.
  phase = atEnd ? 'answer' : 'play';
  if (drawing && path.length-1===maxSteps) phase = 'limit';
  for (const button of answers) button.className = 'answer';

  for (const [i,tile] of [...$('#cells').children].entries()) {
    tile.classList.toggle('visited',path.includes(i));
    tile.classList.toggle('target',atEnd && i===current);
    tile.classList.remove('success','landed');
    tile.classList.toggle('occupied',i===current && round.foods.includes(i));
  }
  bear.classList.toggle('home',current===path[0]);
  bear.classList.toggle('arrived',round.foods.includes(current));
  placeBear(center(current));
  trail(path.map(center));

  clearMarker();
  if (drawing) {
    displayRoute(takenSteps());
    if (round.foods.includes(current)) promptUser('Đến nơi rồi! Đố bạn nhé!');
    else if (phase==='limit') promptUser(`Đủ ${maxSteps} bước rồi. Bé lùi lại nhé!`);
    else promptUser('Chạm ô cạnh Gấu để vẽ nhé!');
  } else promptUser(atEnd ? theme.prompt : gridPrompt);
  renderControls();
}

// Coordinates on the 600 × 600 SVG stay aligned with the grid on resize.
function center(cell) {
  return [(cell%6)*100+50, Math.floor(cell/6)*100+50];
}
function placeBear([x,y]) {
  bear.style.left = (x-50)/6+'%';
  bear.style.top = (y-50)/6+'%';
}
function trail(points) {
  if (points.length===1) {
    $('#trace').replaceChildren();
    return;
  }
  const path = points.map(p=>p.join(',')).join(' ');
  $('#trace').innerHTML = `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="${path}" stroke="white" stroke-width="17"/>
    <polyline points="${path}" stroke="#10ae8c" stroke-width="10"/></g>`
    +points.slice(0,-1).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="white" stroke="#009d86" stroke-width="4"/>`).join('');
}

function directionTo(from, to) {
  const dx = to%6 - from%6;
  const dy = Math.floor(to/6) - Math.floor(from/6);
  return Object.keys(directions).find(key=>directions[key][0]===dx && directions[key][1]===dy);
}

function clearMarker() {
  $('#route .marked')?.classList.remove('marked');
}

function hint() {
  const index = path.length - 1;
  const step = task.route[index];
  $('#route').children[index].classList.add('marked');
  const word = directions[step][2];
  promptUser(`Đi ${step==='L' || step==='R' ? 'sang ' : ''}${word} một ô nhé!`);
}

function move(step) {
  if (phase!=='play') return;
  if (!step) {
    promptUser('Chọn một ô ngay cạnh Gấu nhé!');
    return;
  }
  const next = neighbor(path.at(-1),step);
  if (next===null) {
    promptUser('Đến mép bàn rồi!', 'try');
    return;
  }
  promptUser(gridPrompt);
  animateStep([...path,next]);
}

function undoStep() {
  if (path.length===1 || phase==='walking' || phase==='won') return;
  promptUser('Lùi một bước');
  animateStep(path.slice(0,-1));
}

function animateStep(nextPath) {
  const backward = nextPath.length < path.length;
  const [x,y] = center(path.at(-1));
  const [endX,endY] = center(nextPath.at(-1));
  const points = (backward ? nextPath : path).map(center);
  phase = 'walking';
  clearMarker();
  bear.classList.remove('home','arrived');
  $('.target')?.classList.remove('target');
  $('.occupied')?.classList.remove('occupied');
  renderControls();
  effect(backward ? 'tap' : 'step');
  const begin = performance.now();
  function frame(now) {
    const t = reduced.matches ? 1 : Math.min(1,Math.max(0,(now-begin)/260));
    const pos = [x+(endX-x)*t,y+(endY-y)*t];
    placeBear([pos[0],pos[1]-8*Math.sin(Math.PI*t)]);
    trail([...points,pos]);
    if (t<1) {
      animation = requestAnimationFrame(frame);
      return;
    }
    path = nextPath;
    showPath();
    if (!reduced.matches) $('#cells').children[path.at(-1)].classList.add('landed');
  }
  animation = requestAnimationFrame(frame);
}

$('#cells').onanimationend = event=>event.target.classList.remove('landed');

$('#cells').onclick = event=>{
  const tile = event.target.closest('.tile');
  if (!tile || phase!=='play') return;
  const cell = [...$('#cells').children].indexOf(tile);
  move(directionTo(path.at(-1),cell));
};

function choose(i) {
  if (phase!=='answer') return;
  // A different sequence can still land on the intended food.
  const mismatch = takenSteps().findIndex((step,index)=>step!==task.route[index]);
  if (mismatch!==-1) {
    phase = 'review';
    answers[i].classList.add('selected');
    $('#route').children[mismatch].classList.add('marked');
    const feedback = i===task.answer ? 'Đúng số!' : 'Chưa đúng.';
    promptUser(`${feedback} Sửa từ bước ${mismatch+1} nhé!`,'try');
    renderControls();
    undo.focus({preventScroll:true});
    effect('retry');
    return;
  }
  if (i!==task.answer) {
    effect('retry');
    const el = answers[i];
    el.classList.add('miss');
    setTimeout(()=>el.classList.remove('miss'),450);
    promptUser('Đúng đường rồi! Chọn lại số nhé.','try');
    return;
  }
  phase = 'won';
  $('.target').classList.add('success');
  if (mode==='lesson') {
    best[levelIndex] = Math.max(best[levelIndex],questionIndex+1);
    saveProgress();
  }
  answers[i].classList.add('correct');
  promptUser(`Đúng rồi! Số ${i+1} · ${theme.items[i][1]}`,'good');
  renderControls();
  action.focus({preventScroll:true});
  effect('success');
  celebrate();
}

function celebrate() {
  if (reduced.matches) return;
  const rect = $('.target').getBoundingClientRect();
  const x = rect.x+rect.width/2, y = rect.y+rect.height/2;
  for (let i=0;i<28;i++) {
    const part = document.createElement('i');
    part.className = 'confetti';
    part.style.background = ['#ff6656','#ffbf1c','#00cfc1','#a076f7','#40acff'][i%5];
    document.body.append(part);
    const d = (Math.random()-.5)*5*rect.width;
    const peak = y-rect.height*(.7+Math.random()*1.35);
    part.animate([
      {transform:`translate(${x}px,${y}px)`},
      {transform:`translate(${x+d*.64}px,${peak}px) rotate(280deg)`,offset:.44},
      {transform:`translate(${x+d}px,${y+rect.height}px) rotate(500deg)`,opacity:0}
    ],{duration:850+Math.random()*400,easing:'ease-out'}).onfinish=()=>part.remove();
  }
}

function startLevel(i) {
  dialog.close();
  rounds[i] = randomLevel(rounds[i]);
  loadQuestion(i,0);
}

function showPanel(name) {
  effect('tap');
  for (const id of ['instructions','report','picker']) $('#'+id).hidden = id!==name;
  $('#heading').textContent = {instructions:'Cách chơi',picker:'Bé thích chủ đề nào?',report:'Giỏi lắm! Đủ 4 sao rồi!'}[name];
  $('.dialogActions').hidden = name==='picker';
  $('#create').hidden = name==='instructions';
  $('#replay').hidden = name!=='report';
  $('#confirm').textContent = 'Đã hiểu';
  $('#confirm').onclick = ()=>dialog.close();
  if (name==='picker') {
    $('#picker').replaceChildren();
    themes.forEach((set,i)=>{
      const button = document.createElement('button');
      button.innerHTML = `<b>${i+1}</b>${picture(set.cover,set)}${set.name}<small>${best[i]}/4 ★</small>`;
      button.setAttribute('aria-label',`Màn ${i+1}, ${set.name}, ${best[i]} sao`);
      if (i===levelIndex) button.setAttribute('aria-current','true');
      button.onclick = ()=>startLevel(i);
      $('#picker').append(button);
    });
  } else if (name==='report') {
    $('#report').innerHTML = round.questions.map(({route,answer})=>
      `<div class="solution"><div class="miniRoute">${[...route].map(arrow).join('')}</div>
       <b>${answer+1}</b>${picture(answer)}</div>`).join('');
    const last = levelIndex===levels.length-1;
    $('#confirm').textContent = last?'Chọn màn':'Màn tiếp theo';
    $('#confirm').onclick = ()=>{
      if (last) {dialog.close();showPanel('picker')}
      else startLevel(levelIndex+1);
    };
  }
  dialog.showModal();
}

undo.onclick = undoStep;
$('#again').onclick = resetPath;
action.onclick = ()=>{
  if (mode==='draw') resetPath();
  else if (phase==='play') hint();
  else if (phase==='answer' || phase==='review') resetPath();
  else if (phase==='won') {
    if (mode==='challenge') startDrawing();
    else if (questionIndex===3) showPanel('report');
    else loadQuestion(levelIndex,questionIndex+1);
  }
};
$('#close').onclick = ()=>dialog.close();
$('#levels').onclick = ()=>showPanel('picker');
$('#help').onclick = ()=>showPanel('instructions');
$('#replay').onclick = ()=>startLevel(levelIndex);
document.addEventListener('keydown',event=>{
  if (dialog.open || event.altKey || event.metaKey || event.ctrlKey || event.repeat) return;
  if (event.key==='Backspace') {
    event.preventDefault();
    undoStep();
    return;
  }
  if (/^[1-6]$/.test(event.key)) choose(Number(event.key)-1);
  const dir = {ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D'}[event.key];
  if (!dir) return;
  event.preventDefault();
  move(dir);
});
soundButton();
if (saved.completed===true) startLevel(levelIndex);
else loadQuestion(levelIndex,questionIndex);
