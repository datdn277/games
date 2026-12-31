'use strict';
const $ = id => document.getElementById(id);
const dialog = document.querySelector('dialog');
const portrait = matchMedia('(max-aspect-ratio:4/5)');
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const {levels, start, matches, progress, tap, waterSigns} = riverGame;
const colors = ['cam','tím','vàng','hồng','xanh lá','xanh dương'];
const completed = new Set();
const previousRounds = [];
let game = newRound(0);
let experiment = null;
let sound = true;
let context;
let feedbackTimer;
let showingCurrent = false;
let finished = false;

function newRound(index,from) {
  const round=start(index,{previous:previousRounds[index],from});
  // Keep the initial directions even after the child turns fish around.
  previousRounds[index]={...round,fish:[...round.fish]};
  return round;
}

function icon(name, cls='') {
  return '<svg class="'+cls+'" aria-hidden="true"><use href="#'+name+'"/></svg>';
}
function pop(high=true) {
  if (!sound || !window.AudioContext) return;
  context ??= new AudioContext();
  if (context.state === 'suspended') context.resume();
  const t = context.currentTime;
  const wave = context.createOscillator(), gain = context.createGain();
  wave.frequency.setValueAtTime(high ? 430 : 380,t);
  wave.frequency.exponentialRampToValueAtTime(high ? 1080 : 235,t+.105);
  gain.gain.setValueAtTime(.001,t);
  gain.gain.linearRampToValueAtTime(.13,t+.013);
  gain.gain.exponentialRampToValueAtTime(.001,t+.16);
  wave.connect(gain).connect(context.destination);
  wave.start(t);
  wave.stop(t+.17);
}
function speak(text) {
  const synth = window.speechSynthesis;
  if (!sound || !synth) return;
  const voice = synth.getVoices().find(v => /^vi(-|_)/i.test(v.lang));
  if (!voice) return;
  const speech = new SpeechSynthesisUtterance(text);
  speech.voice = voice;
  speech.lang = voice.lang;
  speech.rate = .92;
  synth.cancel();
  synth.speak(speech);
}
function animate(node, frames, duration) {
  if (!reduced.matches) node.animate(frames,{duration,easing:'ease-out'});
}
function term(down) {
  return down ? 'xuôi dòng' : 'ngược dòng';
}
function question() {
  const task = game.turn ? 'Quay cá cho cả đàn bơi' : 'Chạm vào cá bơi';
  $('question').innerHTML = experiment ? 'Chạm vào cá để cá <strong>quay đầu</strong>' :
    task+' <strong class="'+(game.downstream?'':'against')+'">'+term(game.downstream)+'</strong>';
}

// Place fish along the local tangent, or in rows on the straight river.
function layout() {
  const state = experiment || game;
  const river = $('river');
  const map = riverScene.build(river.clientWidth,river.clientHeight,game.bend,portrait.matches,
    state.current,waterSigns(game,showingCurrent),game.positions);
  if (game.bend) {
    const size = Math.min(map.radius*1.72,map.length/(game.fish.length*2.15),map.width*(portrait.matches ? .215 : .18));
    $('shoal').style.setProperty('--fish-size',size+'px');
    map.sites.forEach((s,i)=>{
      const node = $('shoal').children[i];
      const p = map.at(s,game.positions[i].y*.08);
      node.style.left = p.x+'px';
      node.style.top = p.y+'px';
      // Keep dorsal fins upright when the tangent points left.
      const flip = Math.cos(p.angle)<0;
      node.dataset.flip = flip ? '-1':'1';
      node.dataset.angle = p.angle;
      node.style.setProperty('--tilt',Math.atan(Math.tan(p.angle))+'rad');
      updateFish(i);
    });
    return;
  }
  $('shoal').style.removeProperty('--fish-size');
  const six = game.fish.length === 6;
  let fish;
  if (portrait.matches) {
    fish = [[24,32],[76,32],[24,72],[76,72]];
    fish.splice(2,0,...(six ? [[24,52],[76,52]] : [[50,52]]));
  } else {
    fish = [[17,36],[49,36.5],[80,36.5],...(six ? [[20,68],[51,68],[82,68]] : [[33,68],[67,68]])];
  }
  for (const [i,node] of [...$('shoal').children].entries()) {
    const {x,y}=game.positions[i];
    node.style.left = fish[i][0]+x*5.5+'%';
    node.style.top = fish[i][1]+y*(portrait.matches?1:2.2)+'%';
  }
  const water = $('current');
  water.querySelectorAll('.flow').forEach(n=>n.remove());
  const columns = portrait.matches ? 3 : 5;
  water.style.setProperty('--step',100/columns+'vw');
  for (const y of portrait.matches ? [43.5,63.5] : [53]) {
    for (let i=-1; i<columns; i++) {
      water.insertAdjacentHTML('beforeend',icon('arrow','flow'));
      water.lastElementChild.style.cssText = 'left:'+(i+.5)*100/columns+'%;top:'+y+'%';
    }
  }
}
function waterArt() {
  const water = $('current');
  let art = '';
  for (let i=0; i<44; i++) {
    const type = i%4 ? 'streak' : 'glint';
    const x = (i*37)%108 - 9, y = 25+(i*23)%55;
    const width = i%4 ? 'width:'+(3+i%5)+'rem;' : '';
    art += '<i class="'+type+'" style="left:'+x+'%;top:'+y+'%;'+width+'animation-delay:-'+i*.59+'s"></i>';
  }
  for (const [x,y] of [[6,42],[38,37],[59,80],[88,69],[16,76],[65,39],[97,37],[44,71]]) {
    for (let j=0;j<3;j++) {
      art += '<i class="bubble" style="left:'+(x+j*.8)+'%;top:'+(y-j*1.6)+'%;scale:'+(1-j*.22)+';animation-delay:-'+(x+j*.5)+'s"></i>';
    }
  }
  for (const [i,y] of [27,58,78].entries()) {
    art += '<svg class="leaf" viewBox="0 0 60 35" style="top:'+y+'%;animation-delay:-'+[7,22,13][i]+'s">'+
      '<path fill="#95e424" stroke="#3da131" stroke-width="2" d="M7 26Q12 0 56 6Q39 45 7 26Z"/>'+
      '<path fill="#ccf449" d="M10 23Q19 4 53 7Z"/><path stroke="#599727" stroke-width="3" stroke-linecap="round" d="M3 29 39 14"/></svg>';
  }
  water.innerHTML = art;
}
function updateScore() {
  $('hint').hidden = !!experiment || finished;
  $('result').hidden = !!experiment || !finished;
  const [count,goal] = progress(game);
  $('total').textContent = count+' / '+goal;
  $('score').setAttribute('aria-label',count+' trên '+goal+' chú cá');
  $('stars').innerHTML = game.turn ? '<span class="sample"><span class="sprite"></span></span>' :
    Array.from({length:goal},(_,i)=>icon('star',i<count?'star on':'star')).join('');
}
function updateFish(i) {
  const state = experiment || game;
  const dir = state.fish[i];
  const node = $('shoal').children[i];
  const down = dir === state.current;
  const picked = !experiment && (game.turn ? matches(game,i) : game.found.includes(i));
  const flip = Number(node.dataset.flip || 1);
  node.style.setProperty('--face',dir*flip);
  node.classList.toggle('picked',picked);
  node.querySelector('.mark').hidden = !picked;
  const angle = Number(node.dataset.angle || 0);
  const bearing = sign => ['phải','xuống bên phải','xuống','xuống bên trái','trái','lên bên trái','lên','lên bên phải']
    [(Math.round(angle*4/Math.PI)+(sign===1?8:12))%8];
  node.setAttribute('aria-label','Cá '+colors[game.positions[i].color]+', đầu hướng '+bearing(dir)+
    (game.bend?', nước chảy về phía '+bearing(state.current):'')+
    (experiment ? ', bơi '+term(down) : picked ? ', đúng rồi' : ''));
  const label = node.querySelector('.relation');
  label.hidden = !experiment;
  if (experiment) {
    label.textContent = down ? 'Xuôi dòng' : 'Ngược dòng';
    label.classList.toggle('against',!down);
  }
}
function setCurrent(state) {
  $('river').setAttribute('aria-label',game.bend?'Dòng sông uốn lượn':'Nước chảy sang '+(state.current===1?'phải':'trái'));
  $('current').classList.toggle('reversed',state.current<0);
}
function render() {
  clearTimeout(feedbackTimer);
  showingCurrent = false;
  const state = experiment || game;
  $('level').textContent = 'Màn '+(game.index+1);
  document.querySelector('main').classList.toggle('curved',!!game.bend);
  document.querySelector('main').classList.toggle('experiment',!!experiment);
  setCurrent(state);
  for (const id of ['score','explore']) $(id).hidden = !!experiment;
  for (const id of ['back','reverse']) $(id).hidden = !experiment;
  question();
  updateScore();
  $('shoal').innerHTML = state.fish.map((_,i)=>
    '<button class="fish" style="--delay:-'+i*1.23+'s">'+
      '<span class="heading"><span class="swimmer"><span class="sprite c'+game.positions[i].color+'"></span></span>'+
      (game.bend?'':icon('arrow','pointer'))+'</span>'+
      '<span class="mark" hidden>'+icon('tick')+'</span><span class="relation" hidden></span>'+
      '</button>').join('');
  [...$('shoal').children].forEach((node,i)=>{
    node.onclick = () => chooseFish(i);
    if (!game.bend) updateFish(i);
  });
  layout();
}
function clearFeedback() {
  clearTimeout(feedbackTimer);
  if (showingCurrent) {
    showingCurrent = false;
    riverScene.setSigns(waterSigns(game,false));
  }
  for (const node of document.querySelectorAll('.comparing')) node.classList.remove('comparing');
  question();
}
function compare(i, hint=false) {
  clearFeedback();
  const down = game.fish[i] === game.current;
  const same = down ? 'Cùng chiều nước' : 'Trái chiều nước';
  const message = hint ? (game.turn?'Thử quay đầu chú cá này nhé!':
    (game.downstream?'Xuôi dòng là cùng chiều nước':'Ngược dòng là trái chiều nước'))
    : same+' là '+term(down);
  $('question').textContent = message;
  if (!game.bend) {
    const node = $('shoal').children[i];
    node.classList.add('comparing');
    if (hint) animate(node.querySelector('.swimmer'),[{scale:1},{scale:1.14},{scale:1},{scale:1.14},{scale:1}],1400);
    animate(node.querySelector('.pointer'),[{scale:.45},{scale:1.15},{scale:1}],470);
  }
  speak(message);
  feedbackTimer = setTimeout(clearFeedback, hint?4300:2500);
}
function chooseFish(i) {
  const node = $('shoal').children[i];
  if (experiment || (game.turn && !finished)) {
    animate(node.querySelector('.swimmer'),[{scale:'-1 1'},{scale:'1 1'}],270);
  }
  if (experiment) {
    experiment.fish[i] *= -1;
    updateFish(i);
    pop();
    speak(term(experiment.fish[i]===experiment.current));
    return;
  }
  if (finished) {celebrate();return}
  const correct = tap(game,i);
  updateFish(i);
  compare(i);
  pop(correct);
  if (!game.turn) animate(node.querySelector('.swimmer'),[{scale:1},{scale:correct?1.16:.91},{scale:1}],410);
  const [count,goal] = progress(game);
  if (count === goal) {
    completed.add(game.index);
    finished = true;
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(celebrate,1600);
  }
  updateScore();
}
function modal(title,html) {
  clearFeedback();
  $('heading').textContent = title;
  $('details').innerHTML = html;
  if (!dialog.open) dialog.showModal();
}
function example(down,dir=game.current) {
  const face = down ? dir : -dir;
  const water = game.bend ?
    '<div class="drift-demo" style="transform:scaleX('+dir+')" aria-hidden="true"><span></span></div>' :
    '<div class="compare">'+icon('arrow',face<0?'left':'')+icon('arrow',dir<0?'left':'')+'</div>';
  return '<div class="pair"><div class="sample" style="transform:scaleX('+face+')"><span class="sprite"></span></div>'+
    water+
    '<span>'+(down?'Xuôi dòng':'Ngược dòng')+'<small>'+(down?'Cùng':'Trái')+' chiều nước</small></span></div>';
}
function go(index,from) {
  window.speechSynthesis?.cancel();
  dialog.close();
  game = newRound(index,from);
  finished = false;
  experiment = null;
  render();
  pop();
  speak($('question').textContent);
}
function celebrate() {
  const last = game.index === levels.length-1;
  let prediction = '';
  if (game.reverseNext) {
    prediction = '<p>Nếu nước đổi chiều, cá nào sẽ bơi '+term(game.downstream)+'?</p>';
  } else if (game.index===5) {
    prediction = '<p>Sắp đến khúc cua! Bé nhìn xem lá trôi về đâu nhé.</p>';
  } else if (game.index===7) {
    prediction = '<p>Ở màn tới, hãy nhìn lá trôi để biết chiều nước chảy nhé!</p>';
  }
  modal(last?'Tuyệt vời!':'Giỏi quá!', '<div class="prize">'+icon('star','star on').repeat(3)+'</div>'+
    '<p>'+ (last ? 'Bé đã qua màn cuối!' : 'Bé đã '+(game.turn?'giúp cả đàn':'tìm đủ '+progress(game)[1]+' chú cá')+' bơi '+term(game.downstream)+'!')+'</p>'+
    example(game.downstream)+prediction+'<div class="actions"><button id="retry">Chơi lại</button>'+
    '<button class="blue" id="next">'+(last?'Về màn 1':'Màn tiếp')+icon('arrow')+'</button></div>');
  if (prediction) speak($('details').querySelector('p:last-of-type').textContent);
  $('retry').onclick = ()=>go(game.index);
  $('next').onclick = ()=>go((game.index+1)%levels.length,game);
  animate(dialog.querySelector('.prize'),[{scale:.35},{scale:1.14},{scale:1}],520);
}
$('levels').onclick = ()=>{
  modal('Chọn màn','<div class="choices">'+levels.map((_,i)=>
    '<button class="'+(i===game.index?'active':'')+'">'+(i+1)+(completed.has(i)?icon('tick'):'')+'</button>').join('')+
    '</div><p>1 – 6 · Sông thẳng<br>7 – 12 · Sông uốn lượn</p>');
  document.querySelectorAll('.choices button').forEach((btn,i)=>btn.onclick=()=>go(i));
};
$('help').onclick = ()=>{
  const dir = (experiment || game).current;
  const guide = game.bend ?
    'Nhìn lá trôi bên cạnh từng chú cá để biết chiều nước chảy. Bấm Gợi ý để xem mũi tên.' :
    'Mũi tên trắng chỉ chiều nước chảy. Mũi tên vàng chỉ hướng cá bơi.';
  modal('Cách chơi','<p>'+guide+'</p>'+
    example(true,dir)+example(false,game.bend?-dir:dir)+'<p>'+
    (experiment?'Chạm vào cá để quay đầu. Bấm Đổi dòng rồi xem điều gì thay đổi nhé!'
      :game.turn?'Chạm vào từng chú cá cần quay đầu để cả đàn bơi '+term(game.downstream)+'.'
      :'Chạm vào tất cả các chú cá bơi '+term(game.downstream)+'.')+
    '</p><div class="actions"><button class="blue" id="understood">Chơi thôi!</button></div>');
  $('understood').onclick = ()=>dialog.close();
  speak($('details').querySelector('p').textContent+' Xuôi dòng là cùng chiều nước. Ngược dòng là trái chiều nước.');
};
$('close').onclick = ()=>dialog.close();
dialog.addEventListener('close',()=>{if ($('understood')) window.speechSynthesis?.cancel()});
$('sound').onclick = ()=>{
  sound = !sound;
  $('sound').innerHTML = icon(sound?'volume':'mute');
  $('sound').setAttribute('aria-label',sound?'Tắt âm thanh':'Bật âm thanh');
  if (!sound) window.speechSynthesis?.cancel();
  else {pop();speak($('question').textContent)}
};
$('result').onclick = celebrate;
$('hint').onclick = ()=>{
  if (game.bend) {
    clearTimeout(feedbackTimer);
    showingCurrent = true;
    riverScene.setSigns(waterSigns(game,true));
    $('question').textContent = 'Lá trôi theo chiều mũi tên trắng';
    speak($('question').textContent);
    feedbackTimer = setTimeout(clearFeedback,4300);
    pop();
    return;
  }
  const i = game.fish.findIndex((_,i)=>game.turn?!matches(game,i):matches(game,i)&&!game.found.includes(i));
  compare(i,true);
  pop();
};
$('explore').onclick = ()=>{
  experiment = {current:game.current,fish:[...game.fish]};
  render();
  pop();
  speak('Thử đổi dòng nước hoặc chạm vào cá để cá quay đầu nhé!');
};
$('back').onclick = ()=>{
  experiment = null;
  render();
  if (finished) celebrate();
  else speak($('question').textContent);
};
$('reverse').onclick = ()=>{
  experiment.current *= -1;
  setCurrent(experiment);
  riverScene.reverse(experiment.current);
  experiment.fish.forEach((_,i)=>updateFish(i));
  pop();
  speak('Nước đổi chiều. Cá nào đang bơi xuôi dòng?');
};
new ResizeObserver(layout).observe($('river'));
waterArt();
render();
