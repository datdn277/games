const $ = id => document.getElementById(id);
const {levels,places,paths,base,shortcuts} = routes;
const custom = levels.length;
let level, edges, all, route, found, guide, editing, moving, prediction, timer;
let chosen = ['hm','mb','mf'];
let sound = true, audio;
const medals = new Set();
try {
  const saved=JSON.parse(localStorage.getItem('school-paths') || '{}');
  for(const id of saved.medals||[]) medals.add(id);
  sound = saved.sound!==false;
} catch {}
function save() {
  try {localStorage.setItem('school-paths',JSON.stringify({medals:[...medals],sound}));} catch {}
}
// Short bubble sound for a step, with a brighter pop for a new route.
function pop(win=false) {
  if (!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  if(audio.state==='suspended') audio.resume();
  const osc=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime;
  osc.frequency.setValueAtTime(win?480:330,t);
  osc.frequency.exponentialRampToValueAtTime(win?1240:650,t+.11);
  gain.gain.setValueAtTime(.001,t);
  gain.gain.linearRampToValueAtTime(.065,t+.012);
  gain.gain.exponentialRampToValueAtTime(.0001,t+(win ? .32 : .16));
  osc.connect(gain).connect(audio.destination);
  osc.start(t);osc.stop(t+.34);
}
const label = id => places[id][0];
const namePath = p => [...p].map(label).join(' → ');
const complete = () => found.length===all.length;
const answerLabel = text => $('answer').querySelector('span').textContent=text;
function refresh(message) {
  board.render({edges,route,found,guide,editing});
  $('message').textContent=message;
  $('count').textContent=complete()?'?':found.length;
  $('undo').disabled=route.length===1 || editing;
  $('log').hidden=$('undo').hidden=editing;
  $('hint').lastChild.textContent=editing?'Cách tạo':'Gợi ý';
  $('number').textContent=level===custom?'Tự tạo':'Màn '+(level+1);
  $('question').textContent=editing?'Thêm hoặc bớt đường qua thư viện': 'An có mấy đường đi từ nhà đến trường?';
  answerLabel(editing?'Chơi thử':complete() && prediction===all.length?'Xem kết quả':'Trả lời');
}
function start(id,edit=false) {
  clearTimeout(timer);
  $('dialog').close();
  level=id;
  editing=edit;
  edges=id===custom?[...base,...chosen]:levels[id][1];
  all=paths(edges);
  route='h';found=[];guide=null;prediction=null;
  refresh(edit?'Chạm dấu + để nối đường, dấu − để bỏ đường.':'Theo mũi tên, chạm vào nơi An sẽ đến nhé!');
}
function changeLink(id) {
  if(!shortcuts.includes(id)) return refresh('Chỉ thay đổi các đường có dấu + hoặc − nhé!');
  chosen=chosen.includes(id)?chosen.filter(v=>v!==id):[...chosen,id];
  start(custom,true);
  pop();
}
function tryMap() {
  if(chosen.length && !chosen.some(id=>id.endsWith('m'))) return refresh('Cần có đường đi đến thư viện nữa nhé!');
  if(chosen.length && !chosen.some(id=>id.startsWith('m'))) return refresh('Hãy nối thêm đường đi ra từ thư viện nhé!');
  start(custom);
}
function picker() {
  modal('Chọn màn',`<div class="picker">${levels.map(([name],i)=>`<button data-level="${i}" aria-label="Màn ${i+1}. ${name}" class="${medals.has(i)?'done':''} ${i===level?'primary':''}">${i+1}</button>`).join('')}</div>
    <button class="gold" data-action="edit">Tự tạo bản đồ</button>
    <p>Chọn lại màn hiện tại để chơi từ đầu.</p>`);
}
function modal(title,html) {
  $('heading').textContent=title;
  $('content').innerHTML=html;
  $('dialog').showModal();
  $('dialog').scrollTop=0;
}
function help() {
  modal(editing?'Tự tạo bản đồ':'Cách chơi',editing?
    `<p>Chạm dấu <b>+</b> để thêm một đoạn đường. Chạm dấu <b>−</b> để bỏ đoạn đó.</p>
    <p>Nếu có đường vào thư viện, cần có cả đường đi ra. Thử đoán xem thêm một đoạn đường sẽ tạo được mấy cách đi mới!</p>`:
    `<ol><li>Chạm vào địa điểm hoặc mũi tên để đưa An từ <b>nhà</b> đến <b>trường</b>.</li>
    <li>Đường đang đi có màu <b>xanh dương</b>. Đoạn đã đi có màu xanh lá. Con có thể đi lại một đoạn rồi rẽ lối khác.</li>
    <li>Mở <b>Sổ hành trình</b> để đếm các đường khác nhau. Chọn <b>Trả lời</b> khi con đã biết tổng số đường.</li></ol>
    <p>Muốn thử thêm lối đi? Mở <b>Chọn màn</b> rồi chọn <b>Tự tạo bản đồ</b>.</p>`);
  $('content').insertAdjacentHTML('beforeend','<button class="primary" data-action="close">Hiểu rồi!</button>');
}
function trips(list,counting=false) {
  return '<div class="trips">'+list.map((p,i)=>{
    const action=counting?'data-tally aria-pressed="false"':`data-route="${p}"`;
    const icons=[...p].map(id=>`<svg viewBox="-97 -136 194 155" aria-hidden="true"><use href="#${places[id][1]}"/></svg>`);
    return `<button class="trip" aria-label="${namePath(p)}" ${action}><strong>${counting?'○':i+1}</strong>${icons.join(' → ')}</button>`;
  }).join('')+'</div>';
}
function tally(button) {
  const counted=document.querySelectorAll('[data-tally][aria-pressed=true]').length;
  if(button.getAttribute('aria-pressed')==='true') {
    $('feedback').textContent='Hàng này đã đếm rồi nhé!';
    return;
  }
  button.setAttribute('aria-pressed','true');
  button.querySelector('strong').textContent=counted+1;
  pop();
  $('feedback').textContent=counted+1===found.length?'Con đã đếm hết. Chọn đáp án nhé!':'Giờ con đếm tiếp một hàng khác nhé!';
  if(counted+1===found.length) $('dialog').scrollTop=0;
}
function log() {
  modal('Sổ hành trình',found.length? `<p>Con đã tìm được <b>${found.length} đường</b> khác nhau. Chạm vào một hàng để xem lại trên bản đồ.</p>${trips(found)}`:
    '<p>Mỗi lần An đến trường theo một đường mới, con sẽ có thêm một hàng hình để đếm ở đây.</p><button class="primary" data-action="close">Cùng đi nào!</button>');
}
function finish() {
  if(level!==custom) {medals.add(level);save();}
  pop(true);
  const groups=routes.groups(all);
  const sums = [...groups.values()].map(group=>group.length);
  const lesson = [
    'Từ nhà có ba lối. Theo mỗi lối, An chỉ có một cách đi tiếp đến trường.',
    'Tới cửa hàng, An có thể rẽ qua công viên hoặc thư viện. Cùng đi qua cửa hàng mà có hai đường khác nhau!',
    'Hai đường có thể cùng qua công viên. Nếu An đến đó từ hai nơi khác nhau, ta vẫn tính hai đường.',
    'Có hai cách đến thư viện. Với mỗi cách, An lại chọn qua công viên hoặc rạp chiếu phim.',
    'Từ cửa hàng, An đi thẳng đến công viên hoặc qua thư viện rồi chọn một trong hai lối. Từ quán cà phê cũng có ba cách.',
    'Từ nhà có ba lối. Đi qua cửa hàng có ba cách đến trường, qua quán cà phê có ba cách, còn đi thẳng đến thư viện có hai cách.'
  ];
  const summary=[...groups].map(([id,group])=>`<section><h3>Qua ${label(id).toLowerCase()} trước · ${group.length} đường</h3>${trips(group)}</section>`).join('');
  modal('Giỏi lắm, con tìm đủ rồi!',`<p>${lesson[level]||'Gom các đường theo nơi An đến đầu tiên, rồi cộng số đường của từng nhóm.'}</p>
    <div class="sum">${sums.join(' + ')} = ${all.length} đường</div>
    <div class="actions"><button data-action="restart">Chơi lại</button>
    <button class="primary" data-action="${level===custom?'edit':'next'}">${level===custom?'Sửa bản đồ':level===custom-1?'Tự tạo bản đồ':'Màn tiếp theo'}</button></div>
    ${summary}`);
}
function ask() {
  if(editing) return tryMap();
  if(complete() && prediction===all.length) return finish();
  modal('Có mấy đường đến trường?',`
    <p id="feedback" role="status">${complete()?'Chạm từng hàng để đếm, rồi chọn tổng số đường.':'Con thử đoán rồi cùng An đi kiểm tra nhé!'}</p>
    <div class="picker digits">${town.row(8,i=>`<button data-n="${i+1}" class="${prediction===i+1?'primary':''}">${i+1}</button>`)}</div>
    ${complete()?trips(found,true):'<button data-action="close">Tiếp tục tìm đường</button>'}`);
}
function guess(n) {
  prediction=n;
  if(!complete()) {
    $('dialog').close();
    clearTimeout(timer);
    if(route.endsWith('s')) route='h';
    refresh(n<=found.length?'Vẫn còn lối đi khác. Con thử tìm thêm nhé!':`Con đoán ${n} đường. Cùng đi để kiểm tra nhé!`);
    return;
  }
  if(n===all.length) return finish();
  $('feedback').textContent=(n<all.length?'Con đếm thiếu rồi. ':'Con đếm thừa rồi. ')+'Mỗi hàng chỉ tính một lần nhé!';
  for(const btn of document.querySelectorAll('[data-n]')) btn.classList.toggle('primary',+btn.dataset.n===n);
}
function preview(path) {
  $('dialog').close();
  clearTimeout(timer);
  guide=null;
  board.render({edges,route:path,found,guide,editing});
  $('message').textContent=namePath(path);
  moving=true;
  timer=setTimeout(()=>{
    moving=false;
    if(route.endsWith('s')&&!complete()) route='h';
    refresh(complete()?'Đã tìm đủ rồi! Con đếm được mấy đường?':'Mình cùng tìm một đường khác nhé!');
  },2300);
}
function undo() {
  if(route.length<=1||editing) return;
  clearTimeout(timer);
  guide=null;
  route=route.slice(0,-1);
  refresh('An đang ở '+label(route.at(-1))+'. Con chọn hướng nào?');
}
function hint() {
  if(editing) return help();
  clearTimeout(timer);
  const suggested=routes.hint(all,found,route);
  if(!suggested) return refresh('Mỗi hàng trong sổ là một đường. Con đếm thử nhé!');
  const prefix=suggested.slice(0,-1);
  const back=prefix!==route;
  route=prefix;
  guide=suggested.slice(-2);
  const id=suggested.at(-1);
  const side=board.direction(guide);
  refresh(back?`Quay lại ${label(prefix.at(-1))}, thử đi tới ${label(id)} nhé!`:
    `Đi ${side} tới ${label(id)} nhé!`);
}
function arrival() {
  const duplicate=found.includes(route);
  if(!duplicate) found.push(route);
  pop(!duplicate);
  if(!duplicate) board.celebrate();
  if(complete()) return refresh('Đã tìm đủ rồi! Con đếm được mấy đường?');
  refresh(duplicate?'Đường này có trong sổ rồi. Mình thử lối khác nhé!':'Thêm một đường mới vào sổ hành trình!');
  timer=setTimeout(()=>{
    route='h';
    const everyEdge=edges.every(edge=>found.some(p=>p.includes(edge)));
    refresh(everyEdge?'Thử ghép lối vào và lối ra khác ở thư viện nhé!':
      duplicate?'Thử rẽ hướng khác ở một điểm trên đường nhé!':'An đã về nhà. Con tìm thêm đường khác nhé!');
  },1700);
}
function go(id,edge) {
  if(moving) return;
  if(editing) return changeLink(edge);
  if(route.endsWith('s')) {
    if(complete()) return ask();
    clearTimeout(timer);route='h';
  }
  const from=route.at(-1);
  if(id===from && !edge) return refresh('Đi theo mũi tên để chọn điểm tiếp theo nhé!');
  if(!edges.includes(from+id) || (edge && edge[0]!==from)) {
    return refresh('Từ '+label(from)+', con có thể đi tới '+edges.filter(e=>e[0]===from).map(e=>label(e[1])).join(' hoặc ')+'.');
  }
  guide=null;
  moving=true;
  pop();
  board.move(from+id,()=>{
    moving=false;
    route+=id;
    if(id==='s') return arrival();
    refresh('An đã đến '+label(id)+'. Tiếp theo là đâu nhỉ?');
  });
}

function audioButton() {
  $('audio').querySelector('use').setAttribute('href',sound?'#sound':'#mute');
  $('audio').setAttribute('aria-label',sound?'Tắt âm thanh':'Bật âm thanh');
}
function handleMap(event) {
  const target=event.target.closest('[data-edge],[data-place]');
  if(!target) return;
  event.preventDefault();
  const {edge,place}=target.dataset;
  go(place||edge[1],edge);
}
$('map').addEventListener('click',handleMap);
$('map').addEventListener('keydown',event=>{
  if(event.key==='Enter'||event.key===' ') handleMap(event);
});
$('audio').onclick=()=>{sound=!sound;audioButton();save();pop();};
$('close').onclick=()=>$('dialog').close();
$('dialog').addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button) return;
  const data=button.dataset;
  if(button.hasAttribute('data-tally')) tally(button);
  if(data.level) start(+data.level);
  if(data.n) guess(+data.n);
  if(data.route) preview(data.route);
  if(data.action) ({
    close:()=>$('dialog').close(),restart:()=>start(level),
    edit:()=>start(custom,true),next:()=>start(level+1,level+1===custom)
  })[data.action]();
});
for (const [id,act] of Object.entries({choose:picker,help,log,answer:ask,undo,hint})) {
  $(id).onclick=()=>{if(!moving) act();};
}
new ResizeObserver(()=>{
  board.layout();
  board.render({edges,route,found,guide,editing});
}).observe($('field'));
audioButton();
board.layout();
start(0);
