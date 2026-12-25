'use strict';

// Paths start on the bottom edge. The last diagonal goes from a junction
// into the centre of an adjoining house, just like the worksheet.
const directions = {
  U:[0,-1,'lên'], D:[0,1,'xuống'], L:[-1,0,'sang trái'], R:[1,0,'sang phải'],
  NE:[.5,-.5,'chéo lên bên phải'], NW:[-.5,-.5,'chéo lên bên trái'],
  SE:[.5,.5,'chéo xuống bên phải'], SW:[-.5,.5,'chéo xuống bên trái']
};
function puzzle([x, path, end]) {
  const points = [[x,4]];
  const steps = [...path,end];
  for (const step of steps) {
    const [a,b] = points.at(-1);
    const [dx,dy] = directions[step];
    points.push([a+dx,b+dy]);
  }
  const [col,row] = points.at(-1);
  return {steps,points,answer:Math.floor(row)*4+Math.floor(col)};
}
const puzzles = [
  [2,'URU','NE'], [3,'UUL','NW'], [1,'URRUU','NW'],
  [2,'UULLU','NE'], [1,'UURRDL','SW'], [1,'UURUL','SW'],
  [3,'ULULURR','NE'], [3,'UULLDR','SE'], [1,'URRULLU','NE'],
  [1,'ULURRURD','SE'], [3,'ULLUURRDL','SW'], [2,'URUULLLDDR','SW'],
  [2,'UULLURRRDD','SE'], [1,'URURULLLDR','SW'],
  [1,'UULURRDRDL','NE'], [1,'ULUURDRDRU','NW']
].map(puzzle);

const $ = selector => document.querySelector(selector);
const message = $('#message');
const action = $('#action');
const fox = $('#fox');
const start = $('#start');
const dialog = $('dialog');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const key = 'fox-home-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(key)) || {} } catch {}
let sound = saved.sound !== false;
const stars = new Set(puzzles.map((_,i)=>i).filter(i=>saved.stars?.includes?.(i)));
const roofColors = village.lots.map(([initial],i)=>{
  const color = saved.roofs?.[i];
  return Object.hasOwn(village.colors,color) ? color : initial;
});
let index, task, progress, mode, motion, audio;

function save() {
  try { localStorage.setItem(key, JSON.stringify({index,stars:[...stars],sound,roofs:roofColors})) } catch {}
}

function effect(type) {
  if (!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === 'suspended') audio.resume();
  const [from,to,time] = {
    click:[620,840,.09], hop:[470,930,.16], retry:[320,185,.22], win:[730,1580,.42]
  }[type];
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const t = audio.currentTime;
  osc.frequency.setValueAtTime(from,t);
  osc.frequency.exponentialRampToValueAtTime(to,t+time);
  gain.gain.setValueAtTime(0,t);
  gain.gain.linearRampToValueAtTime(.07,t+.014);
  gain.gain.exponentialRampToValueAtTime(.0001,t+time);
  osc.connect(gain).connect(audio.destination);
  osc.start(t);
  osc.stop(t+time);
}

function updateSound() {
  $('#audio use').setAttribute('href',sound?'#sound':'#silent');
  $('#audio').setAttribute('aria-label',sound?'Tắt âm thanh':'Bật âm thanh');
}
$('#audio').onclick = () => {
  sound = !sound;
  updateSound();
  effect('click');
  save();
};

document.body.insertAdjacentHTML('afterbegin',village.definitions);
const houses = village.lots.map((_,i)=>{
  const house = document.createElement('button');
  house.className = 'lot';
  house.setAttribute('aria-label',`Nhà hàng ${1+Math.floor(i/4)}, cột ${1+i%4}`);
  house.innerHTML = village.render(i,roofColors[i]);
  house.onclick = () => choose(i);
  house.onanimationend = () => house.classList.remove('wrong');
  $('#lots').append(house);
  return house;
});

const palette = $('#palette');
const names = {red:'đỏ',yellow:'vàng',green:'xanh lá',blue:'xanh dương',grape:'tím',pink:'hồng'};
function selectColor() {
  for (const button of palette.children) {
    button.setAttribute('aria-pressed',button.value===roofColors[task.answer]);
  }
}
for (const [color,label] of Object.entries(names)) {
  const button = document.createElement('button');
  button.setAttribute('aria-label','Mái màu '+label);
  button.value = color;
  button.style.backgroundColor = village.colors[color][1];
  button.onclick = () => {
    const i = task.answer;
    roofColors[i] = color;
    houses[i].innerHTML = village.render(i,color);
    effect('click');
    selectColor();
    save();
  };
  palette.append(button);
}

// Both views use the same 70-unit grid.
function coord([x,y]) { return `${x*70},${y*70}` }
function line(points, color, width) {
  return `<polyline points="${points.map(coord).join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
}
function dot([x,y],r,color) {
  return `<circle cx="${x*70}" cy="${y*70}" r="${r}" fill="${color}"/>`;
}

function drawDiagram() {
  const {points,steps} = task;
  const [x,y] = points[0];
  const [dx,dy] = directions[steps.at(-1)];
  const angle = Math.atan2(dy,dx)*180/Math.PI;
  const blue = '#147df0';
  let map = '<rect width="280" height="280" fill="#fffef5" rx="4"/>';
  for(let i=0;i<=4;i++) {
    map += line([[i,0],[i,4]],'#cfb887',3)+line([[0,i],[4,i]],'#cfb887',3);
    for(let j=0;j<=4;j++) map += dot([i,j],4.4,'#c9ab76');
  }
  map += line(points,'white',18) + line(points,blue,12);
  map += points.slice(1,-1).map(p=>dot(p,9,blue)+dot(p,4,'white')).join('');
  map += `<g transform="translate(${coord(points.at(-1))}) rotate(${angle})">
    <path d="M-18-14L7 0L-18 14Z" fill="${blue}" stroke="white" stroke-width="7" stroke-linejoin="round"/>
    <path d="M-22 0H-9M-18-14L7 0L-18 14Z" fill="${blue}" stroke="${blue}" stroke-width="6" stroke-linejoin="round"/>
  </g>
  <g id="traced"></g>
  <circle cx="${70*x}" cy="${70*y}" r="25" fill="#fff" stroke="${blue}" stroke-width="4"/>
  <image href="art/fox.svg" x="${70*x-21}" y="${70*y-19}" width="42" height="38"/>`;
  $('#diagram').innerHTML = map;
  $('#diagram').setAttribute('aria-label',`Bắt đầu ở vạch dọc thứ ${x+1} từ trái, dưới cùng. Đi ${steps.map(s=>directions[s][2]).join(', ')}.`);
}

function position(element,[x,y]) {
  element.style.left = x*25+'%';
  element.style.top = y*25+'%';
}

function drawTrail(points) {
  $('#trail').innerHTML = line(points,'white',6.7)+line(points,'#1380ed',4.5)
    +points.slice(0,-1).map(p=>dot(p,3.4,'#1380ed')+dot(p,1.65,'white')).join('');
}

function setAction(label, won=false) {
  action.classList.toggle('next',won);
  action.querySelector('svg').style.display = won?'none':'';
  action.querySelector('span').textContent = label;
  action.disabled = false;
}

function loadLevel(n) {
  cancelAnimationFrame(motion);
  index = n;
  task = puzzles[n];
  mode = 'play';
  progress = 0;
  $('#number').textContent = n+1;
  $('#count').textContent = stars.size;
  palette.hidden = true;
  $('.paper h2').hidden = false;
  for(const house of houses) {
    house.disabled = false;
    house.className = 'lot';
  }
  message.textContent = 'Tớ sẽ đến ngôi nhà nào nhỉ?';
  setAction('Gợi ý');
  drawDiagram();
  $('#trail').innerHTML = '';
  position(start,task.points[0]);
  position(fox,task.points[0]);
  fox.style.translate = '';
  start.hidden = fox.hidden = false;
  save();
}

function walk(until, done) {
  mode = 'moving';
  action.disabled = true;
  start.hidden = true;
  const {points} = task;
  function step() {
    if (progress === until) return done();
    const startTime = performance.now();
    const [x,y] = points[progress];
    const [a,b] = points[progress+1];
    const previous = points.slice(0,progress+1);
    effect('hop');
    function frame(now) {
      const t = reduced.matches?1:Math.min(1, Math.max(0,(now-startTime)/425));
      const point = [x+(a-x)*t,y+(b-y)*t];
      position(fox,point);
      fox.style.translate = '0 '+(-18*Math.sin(Math.PI*t))+'%';
      drawTrail([...previous,point]);
      if(t<1) {
        motion = requestAnimationFrame(frame);
      } else {
        progress++;
        const covered = points.slice(0,Math.min(progress+1,points.length-1));
        $('#traced').innerHTML = line(covered,'#0bba8e',10)
          +covered.slice(1).map(p=>dot(p,6,'#fff')).join('');
        step();
      }
    }
    motion = requestAnimationFrame(frame);
  }
  step();
}

function hint() {
  if (progress===task.steps.length) return loadLevel(index);
  const step = task.steps[progress];
  const last = progress===task.steps.length-1;
  message.textContent = last ? `Đi ${directions[step][2]} nhé!` : `Đi ${directions[step][2]} 1 ô nhé!`;
  walk(progress+1,()=>{
    mode = 'play';
    if (last) {
      fox.hidden = true;
      houses[task.answer].classList.add('hinted');
      message.textContent = 'Chạm vào nhà viền xanh nhé!';
    }
    setAction(last?'Đi lại':'Bước tiếp');
  });
}

function choose(i) {
  if(mode!=='play') return;
  if (i!==task.answer) {
    effect('retry');
    if(!reduced.matches) houses[i].classList.add('wrong');
    message.textContent = progress===task.steps.length?'Chọn nhà viền xanh nhé!':'Chưa đúng rồi. Thử lại nhé!';
    return;
  }
  houses.forEach(h=>h.disabled=true);
  message.textContent = 'Cùng xem lại đường đi nhé!';
  walk(task.steps.length,()=>{
    mode = 'won';
    fox.hidden = true;
    const house = houses[i];
    house.classList.remove('hinted');
    house.classList.add('found');
    stars.add(index);
    $('#count').textContent = stars.size;
    save();
    message.textContent = 'Đúng rồi! Tô mái nhà nhé!';
    $('.paper h2').hidden = true;
    palette.hidden = false;
    selectColor();
    setAction(index===puzzles.length-1?'Kết quả':'Màn tiếp  →',true);
    effect('win');
    celebrate(house);
    action.focus({preventScroll:true});
  });
}

function celebrate(house) {
  if (reduced.matches) return;
  const {x,y,width,height} = house.getBoundingClientRect();
  for(let n=0;n<36;n++) {
    const piece = document.createElement('i');
    piece.className = 'confetti';
    piece.style.background = ['#ff6157','#17bde5','#ffcf12','#ac70ff','#36cb72'][n%5];
    document.body.append(piece);
    const left = x+width/2;
    const top = y+height/2;
    const d = (Math.random()-.5)*width*4;
    const move = (a,b,r)=>`translate(${a}px,${b}px) rotate(${r}deg)`;
    piece.animate([
      {transform:move(left,top,0)},
      {transform:move(left+d*.65,top-height*(.35+Math.random()*1.4),280),offset:.46},
      {transform:move(left+d,top+height*1.2,620),opacity:0}
    ],{duration:850+Math.random()*500,easing:'ease-out'}).onfinish=()=>piece.remove();
  }
}

function openPanel(panel) {
  effect('click');
  for (const name of ['instructions','choices','result']) $('#'+name).hidden = name!==panel;
  $('#heading').textContent = {instructions:'Cách chơi',choices:'Chọn màn',result:'Giỏi lắm!'}[panel];
  const ok = $('#ok');
  ok.hidden = panel==='choices';
  ok.textContent = 'Đã hiểu';
  ok.onclick = ()=>dialog.close();
  if(panel==='choices') {
    $('#choices').replaceChildren();
    puzzles.forEach((_,i)=>{
      const button = document.createElement('button');
      button.textContent = i+1;
      button.setAttribute('aria-label',`Màn ${i+1}${stars.has(i)?', đã hoàn thành':''}`);
      if(i===index) button.setAttribute('aria-current','true');
      if(stars.has(i)) button.insertAdjacentHTML('beforeend','<svg><use href="#star"/></svg>');
      button.onclick = ()=>{dialog.close();loadLevel(i)};
      $('#choices').append(button);
    });
  } else if(panel==='result') {
    const missing = puzzles.findIndex((_,i)=>!stars.has(i));
    $('#result').textContent = `Bạn đã giúp Cáo tìm được ${stars.size}/${puzzles.length} ngôi nhà!`;
    ok.textContent = missing<0?'Chơi lại':'Tìm nhà tiếp';
    ok.onclick = ()=>{dialog.close();loadLevel(Math.max(0,missing))};
  }
  dialog.showModal();
}
$('#close').onclick = ()=>dialog.close();
$('#help').onclick = ()=>openPanel('instructions');
$('#levels').onclick = ()=>openPanel('choices');
action.onclick = ()=>{
  if(mode==='play') hint();
  else if(mode==='won') {
    if(index===puzzles.length-1) openPanel('result');
    else {effect('click');loadLevel(index+1)}
  }
};
updateSound();
loadLevel(Number.isInteger(saved.index)&&puzzles[saved.index]?saved.index:0);
