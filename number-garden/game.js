const $ = selector => document.querySelector(selector)
const board = $('#board'), panel = $('article'), keys = $('footer')
const tabs = [...document.querySelectorAll('nav button')]
// Each branch lists the whole first, followed by its two parts.
const trees = [
  [[8,5,3,2,3],[2,4]],
  [[7,4,3,1,3],[0,3]],
  [[9,6,3,4,2],[1,3]],
  [[9,1,8,6,2,3,3],[0,4,6],true],
  [[10,3,7,5,2,3,2],[2,3,5],true],
  [[10,2,8,4,4,1,3],[0,2,5],true]
]
const grids = [[2,3,4,1],[4,2,5,3],[1,6,7,2],[5,3,4,2],[3,5,6,3],[6,4,3,1]]
let mode=0, level=0, answers, values, branches, focus, hint, message, solved
let total=8, left=3, audio, muted=false
function tone(freq){
  if(muted || !window.AudioContext)return
  audio ||= new AudioContext()
  const osc=audio.createOscillator(), gain=audio.createGain()
  osc.frequency.value=freq
  gain.gain.value=.08
  gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.33)
  osc.connect(gain).connect(audio.destination)
  osc.start()
  osc.stop(audio.currentTime+.35)
}
$('#sound').onclick=()=>{
  muted=!muted
  $('#waves').setAttribute('d',muted?'M16 9L22 15M16 15L22 9':'M16 8Q20 12 16 16M19 4Q27 12 19 20')
  if(!muted)tone(550)
}
$('#help').onclick=()=>{
  $('dialog p').textContent=[
    'Mỗi quả ở trên bằng tổng hai quả nối với nó ở dưới. Chạm vào dấu hỏi rồi chọn số. Nếu chưa biết, hãy tìm nhánh chỉ còn một dấu hỏi.',
    'Mỗi ô dùng chung cho một hàng và một cột. Cộng hàng trên, trừ hàng dưới từ trái sang phải và cộng từng cột từ trên xuống. Chạm vào ô để sửa số. Các số có thể lặp lại.',
    'Dùng nút + và − để chọn tổng số quả. Chọn một số ở dưới để chia bấy nhiêu quả vào nhóm xanh. Đếm xem nhóm vàng còn mấy quả nhé!'
  ][mode]
  $('dialog').showModal()
}
tabs.forEach((tab,i)=>tab.onclick=()=>{if(mode!==i){mode=i;level=0;start()}})
function ready(i){
  return branches.find(row=>row.includes(i)&&row.filter(k=>values[k]==null).length===1)
}
function start(){
  tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',i===mode))
  solved=false
  if(mode===0){
    const [nums,gaps,deep]=trees[level]
    answers=nums
    values=nums.map((n,i)=>gaps.includes(i)?null:n)
    branches=deep?[[0,1,2],[2,3,4],[3,5,6]]:[[0,1,2],[1,3,4]]
    select(gaps.find(ready))
  }else if(mode===1){
    answers=grids[level]
    values=answers.map((n,i)=>level<2&&i===0?n:null)
    select(level<2?1:0)
  }else select(0)
}
function select(i){
  focus=i
  message=''
  hint=false
  render()
}
function fruit(n,style=''){
  return ('<span class="'+style+'"></span>').repeat(n)
}
function action(label,fn){
  const button=document.createElement('button')
  button.className='action'
  button.textContent=label
  button.onclick=fn
  panel.append(button)
}
function tree(){
  const deep=values.length===7
  const points=deep?[[45,12],[19,37],[69,37],[44,63],[87,63],[22,88],[64,88]]:
    [[50,15],[32,50],[76,50],[13,85],[51,85]]
  let lines=''
  for(const [a,b,c] of branches){
    for(const k of [b,c]){
      const [x,y]=points[a], [u,v]=points[k]
      lines+='<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="#79bb69" stroke-width="8" vector-effect="non-scaling-stroke"/>'
    }
  }
  board.innerHTML='<svg class="tree" viewBox="0 0 100 100" preserveAspectRatio="none">'+lines+'</svg>'
  values.forEach((n,i)=>{
    const node=document.createElement(n==null?'button':'div')
    node.textContent=n??'?'
    node.className='node '+(i===0?'root ':'')+(focus===i&&n==null?'selected':'')
    node.style.left=points[i][0]+'%'
    node.style.top=points[i][1]+'%'
    if(deep)node.style.width='clamp(44px, min(6.9vh, 15vw), 74px)'
    if(n==null)node.onclick=()=>select(i)
    board.append(node)
  })
  if(solved)return
  const row=ready(focus)
  if(!row){
    panel.textContent='Nhánh này còn hai ô trống. Tìm nhánh chỉ thiếu một số nhé!'
    action('Chỉ cho mình',()=>select(values.findIndex((n,i)=>n==null&&ready(i))))
    return
  }
  const [a,b,c]=row
  const sum=answers[a], part=focus===b?answers[c]:answers[b]
  const combine=focus===a
  const display=i=>values[i]??'<b>?</b>'
  panel.innerHTML='<div>'+(message||(combine?'Gộp hai nhóm được mấy quả?':'Tách '+sum+' thành '+part+' và mấy nữa?'))+'</div><strong>'+display(b)+' + '+display(c)+' = '+display(a)+'</strong><div class="fruits">'+fruit(part)+fruit(sum-part,combine||hint?'gold':'empty')+'</div>'
  if(hint)panel.insertAdjacentHTML('beforeend',combine?'Đếm cả hai nhóm nhé!':'Đếm các quả vàng nhé!')
  else action('Gợi ý',()=>{hint=true;render()})
}
function equations(nums){
  const [a,b,c,d]=nums
  return [[a,'+',b],[c,'−',d],[a,'+',c],[b,'+',d]].map(([x,op,y])=>x==null||y==null?null:op==='+'?x+y:x-y)
}
function grid(){
  const targets=equations(answers), current=equations(values)
  const result=i=>'<span class="'+(current[i]===targets[i]?'ok':'')+'">'+targets[i]+'</span>'
  const box=i=>level<2&&i===0?values[i]:'<button data-cell="'+i+'" class="'+(focus===i&&!solved?'selected':'')+'">'+(values[i]??'?')+'</button>'
  board.innerHTML='<div class="grid">'+[box(0),'+',box(1),'=',result(0),'+','','+','','',box(2),'−',box(3),'=',result(1),'=','','=','','',result(2),'',result(3),'',''].map(x=>typeof x==='string'&&x.startsWith('<')?x:'<span>'+x+'</span>').join('')+'</div>'
  if(solved)return
  board.querySelectorAll('button').forEach(btn=>btn.onclick=()=>select(+btn.dataset.cell))
  const pairs=[[0,1],[2,3],[0,2],[1,3]]
  const i=pairs.findIndex(p=>p.includes(focus)&&p.some(k=>k!==focus&&values[k]!=null))
  const line=i<0?Math.floor(focus/2):i
  const [x,y]=pairs[line]
  panel.innerHTML='<div>'+(message||'Mỗi ô thuộc cả hàng và cột!')+'</div><strong>'+(values[x]??'?')+(line===1?' − ':' + ')+(values[y]??'?')+' = '+targets[line]+'</strong>'
  if(hint){
    const other=x===focus?y:x
    const known=values[other]
    const aim=targets[line]
    let clue='Thử một cách tách '+aim+' rồi dùng hai cột để tìm hàng dưới.'
    if(line===1)clue='Ô bên trái lớn hơn ô bên phải '+aim+' đơn vị.'
    if(known!=null){
      const calc=line!==1?aim+' − '+known:x===focus?aim+' + '+known:known+' − '+aim
      clue='Nếu giữ số '+known+', hãy tính '+calc+' để tìm ô này.'
    }
    if(known!=null && (line!==1 || y===focus) && known>aim)
      clue='Số '+known+' lớn hơn '+aim+'. Thử giảm số đó trước nhé!'
    panel.insertAdjacentHTML('beforeend',clue)
    action('Xem một bước',()=>choose(answers[focus]))
  }else action('Gợi ý',()=>{hint=true;render()})
}
function explore(){
  board.innerHTML='<div class="free"><button aria-label="Bớt quả">−</button><strong>'+total+' quả</strong><button aria-label="Thêm quả">+</button></div><div class="free"><div class="fruits">'+fruit(left)+'</div><div class="fruits">'+fruit(total-left,'gold')+'</div></div><strong>'+left+' + '+(total-left)+' = '+total+'</strong>'
  board.querySelectorAll('button').forEach((btn,i)=>{
    btn.disabled=i?total===10:total===1
    btn.onclick=()=>{total+=i?1:-1;left=Math.min(left,total);render()}
  })
  panel.innerHTML='Chọn số quả xanh bên dưới. Khi đổi chỗ hai nhóm, tổng có thay đổi không?'
  action('Đổi chỗ',()=>choose(total-left))
}
function choose(n){
  if(solved)return
  if(mode===2){left=n;tone(330+n*45);render();return}
  if(mode===0){
    if(!ready(focus))return
    if(n!==answers[focus]){
      message=n<answers[focus]?'Còn thiếu '+(answers[focus]-n)+' quả nữa!':'Thừa '+(n-answers[focus])+' quả rồi!'
      tone(260);render();return
    }
    values[focus]=n
    focus=values.findIndex((v,i)=>v==null&&ready(i))
    solved=focus<0
  }else{
    values[focus]=n
    const targets=equations(answers), actual=equations(values)
    const bad=actual.findIndex((v,i)=>v!=null&&v!==targets[i])
    solved=!values.includes(null)&&bad<0
    message=bad<0?'':['Hàng trên','Hàng dưới','Cột trái','Cột phải'][bad]+' ra '+actual[bad]+', cần bằng '+targets[bad]+'. Thử sửa một ô nhé!'
    if(bad<0&&!solved)focus=values.indexOf(null)
  }
  hint=false
  tone(solved?880:550)
  render()
}
function render(){
  $('#progress').innerHTML=mode===2?'Chia quả theo ý thích':'<span>Màn '+(level+1)+' / 6</span>'+Array.from({length:6},(_,i)=>'<i class="'+(i<level||i===level&&solved?'on':i===level?'current':'')+'"></i>').join('')
  board.replaceChildren()
  panel.replaceChildren()
  keys.replaceChildren()
  ;[tree,grid,explore][mode]()
  if(solved){
    panel.innerHTML='<strong>Giỏi quá!</strong>'+(mode?'Cả hai hàng và hai cột đều đúng!':branches.map(([a,b,c])=>values[b]+' + '+values[c]+' = '+values[a]).join('<br>'))
    action(level===5?'Chơi lại':'Màn tiếp theo →',()=>{level=(level+1)%6;start()})
    keys.hidden=true
    return
  }
  keys.hidden=false
  for(let i=0;i<=(mode===2?total:10);i++){
    const key=document.createElement('button')
    key.textContent=i
    key.onclick=()=>choose(i)
    keys.append(key)
  }
}
start()
