const board = (() => {
  const {symbols,row,at,oval,dot,path,line,group,paint,box} = town;
  const svg = document.querySelector('#map');
  let points, size, tall;
  const duck = group('duck',oval(0,1,22,3,'#c4f9ff')+
    path('M-18 -13Q-11 -8 1 -11C6 -31 19 -15 16 -7Q10 4 -8 -1Q-18 -2 -18 -13','#fff','#386ba0',1.6)+
    dot(10,-15,9,'#fff')+dot(12,-16,1.8,'#233963')+oval(20,-12,5,2.6,'#ff9625')+oval(-6,-6,6,3,'#c8eaff'));
  const pond = group('pond',
    path('M-121 3C-126 -36 -61 -41 -34 -30C14 -78 116 -52 105 -19C166 12 105 48 59 40Q3 71 -54 43Q-106 40 -121 3',paint('water'),'#81c242',8)+
    line('M-113 6Q-98 34 -57 35Q-9 61 28 43M48 34Q104 39 119 12','#bbfbff',4)+
    line('M-86 10h30M43 -27h21M-23 32h23M68 18h30','#b0f6ff',4)+
    at('duck',-29,2,1.16)+at('duck',12,17,.68)+at('duck',40,6,.64)+
    at('grass',-98,-14,1.3)+at('grass',-88,-12,.9)+
    line('M-98 -14l-3 -31M-86 -12l3 -24','#629732',3)+line('M-101 -43l-1 -10M-83 -35l1 -11','#9d5536',6)+
    at('flowers',97,42,.84)+at('grass',79,46,1.2));
  const butterfly = group('butterfly',
    path('M0 -2C-19 -28 -25 1 -10 2C-18 14 0 17 0 4C8 18 20 8 11 1C28 -10 8 -21 0 -2','#ff935e','#d6602d',2)+
    line('M0 -5V6M0 -2L-5 -12M0 -2L5 -12','#733a42',2.3)+dot(-10,-5,3,'#ffeb86')+dot(10,-5,3,'#ffeb86'));
  const trees = group('trees',at('pine',-52,3,1.4)+at('pine',52,4,1.1)+at('oak',19,0,1.63)+at('lime',-25,11,1.14)+
    at('bush',37,15,1.25)+at('flowers',-46,13,1.2)+at('grass',-9,20,.9));
  function scenery(w,h) {
    let seed = 127;
    const rand = () => (seed = seed*16807%2147483647)/2147483647;
    let art = row(Math.round(w*h/3700),i=>{
      const x=rand()*w, y=rand()*(h-45)+50;
      if(i%6===0) return at(['pink','daisy','yellow'][i%5%3],x,y,.55)+at('daisy',x+11,y+5,.39);
      if(i%2===0) return at('grass',x,y,.37+.31*rand());
      return oval(x,y,4+rand()*9,2.5,'#d5f98d')+oval(x-13,y+5,4,2,'#d5f98d');
    });
    if(tall) return art+at('trees',16,102,.95)+at('fence',76,110,.65)+at('trees',w-18,95,.78)+
      at('butterfly',w-96,110,.8,22)+at('pond',w-36,h-28,.8)+at('trees',0,h-20,1.13)+at('flowers',68,h-7);
    art+=at('trees',23,104,1.12)+at('fence',122,104,1)+at('flowers',92,117,.93)+at('lime',177,106,.78)+
      at('butterfly',w*.225,93,.82,12)+at('trees',w-15,110,1.14)+at('fence',w-119,105,1.13)+at('flowers',w-99,126,1.05)+
      at('butterfly',w*.79,62,.87,-19)+at('pond',w*.894,h-62,Math.min(1,w/1120))+
      at('trees',11,h-36,1.41)+at('fence',127,h-42,1.2)+at('flowers',101,h-29,1.1)+at('bush',175,h-52,.88)+
      at('butterfly',w*.16,h-124,.84,-17)+at('trees',w+29,h-115,.84);
    if(w>1050) art+=at('pine',w*.165,113,.84)+at('flowers',w*.153,118,.68)+at('bush',w*.83,99,.84);
    // Continue the meadow into the margins on ultra-wide displays.
    for(let i=0;i<4;i++) art+=at('trees',-125-i*175,225+i*66,1.6)+at('trees',w+114+i*177,256+i*56,1.7);
    return art;
  }

  function layout() {
    const {width,height} = svg.getBoundingClientRect();
    tall=matchMedia('(max-aspect-ratio: 17/20)').matches;
    const w=tall ? 510 : Math.max(920,Math.min(1430,550*width/height));
    const h=tall ? Math.max(635,Math.min(940,510*height/width)) : 550;
    size=tall ? Math.min(.86,h/840) : Math.min(1.08,w/1070);
    svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
    const pos = (x,y) => tall ? [w*(.16+.68*y),100+(h-150)*x] : [w*(.114+.772*x),116+368*y];
    points={h:pos(0,.5),s:pos(1,.5),a:pos(.285,0),b:pos(.715,0),
      c:pos(tall ? .33 : .285,.5),d:pos(tall ? .64 : .715,.5),m:pos(.5,.5),e:pos(.285,1),f:pos(.715,1)};
    svg.innerHTML=`<defs>${symbols.join('')+trees+duck+pond+butterfly}</defs>
      <g class="scene">${scenery(w,h)}</g><g id="roads"></g><g id="spots"></g>
      <g id="an"><image href="art/an.svg" x="-43" y="-106" width="86" height="114"/></g>`;
  }

  function road(id, active, explored, guide, edit, enabled) {
    const [x,y]=points[id[0]], [u,v]=points[id[1]];
    const dx=u-x,dy=v-y;
    const bend = id==='ef' ? 17 : -14;
    let d;
    if (tall) d=`M${x} ${y}C${x+(dx?0:bend)} ${y+dy*.43} ${u+(dx?0:bend)} ${y+dy*.57} ${u} ${v}`;
    else d=`M${x} ${y}C${x+dx*.46} ${y+(dy?0:bend)} ${x+dx*.54} ${v+(dy?0:bend)} ${u} ${v}`;
    const color = active?'#1598f1':explored?'#17ad83':'#ff8624';
    const edge = active?'#0563c2':explored?'#087159':'#d96218';
    const mult = tall ? .78 : 1;
    const body = enabled ?
      line(d,'#91be48',42*mult)+line(d,'#fff5ba',38*mult)+line(d,active?'#68caff':explored?'#66dcb1':'#efbb6a',32*mult)+
      line(d,active?'#40b4fc':explored?'#47d3a4':'#ffda8c',27*mult)+
      `<path d="${d}" stroke="white" stroke-dasharray="10 14" fill="none" stroke-width="3.8" opacity=".88"/>` :
      `<path d="${d}" stroke="#689547" stroke-dasharray="8 13" fill="none" stroke-width="6"/>`;
    const label = edit ? (enabled?'Bỏ':'Thêm')+' đường từ '+routes.places[id[0]][0]+' đến ' : 'Đi đến ';
    const tip = edit ? dot(0,0,24,enabled?'#167de0':'#fff')+line('M-10 0H10'+(enabled?'':'M0 -10V10'),enabled?'white':'#146cba',6):
      `<path class="pointer" d="M-17 -6H-4V-13Q-4 -18 1 -15L19 -2Q22 0 19 3L1 16Q-4 18 -4 13V7H-17Q-20 7 -20 4V-3Q-20 -6 -17 -6" fill="${color}" stroke="white" stroke-width="3.5" style="filter:drop-shadow(0 2px 0 ${edge})"/>`;
    return {body,button:`<g class="road-button" data-edge="${id}" role="button" tabindex="${edit?0:-1}" aria-label="${label+routes.places[id[1]][0]}">
      <path id="path-${id}" d="${d}" stroke="transparent" fill="none" stroke-width="50"/>
      <g class="marker">${guide?'<circle class="guide" r="31" fill="#fff665" stroke="#ffad16" stroke-width="4"/>':''}${dot(0,0,31,'transparent')+tip}</g></g>`};
  }

  function spot(id, current, guide, edit) {
    const [name,art] = routes.places[id], [x,y]=points[id];
    const w = ({h:76,s:147,e:149,f:178})[id] || 131;
    const font = name.length>12?21:23;
    const accent = current?'#127bcf':guide?'#ff8c15':'#ddbb73';
    return `<g class="spot" data-place="${id}" transform="translate(${x} ${y}) scale(${size})" ${edit?'':`tabindex="0" role="button" aria-label="${name}"`}>
      ${box(-w/2-5,-101,w+10,144,'transparent')}
      ${guide?'<ellipse class="guide" cy="-37" rx="88" ry="69" fill="#ffff7d" stroke="#ffa50b" stroke-width="5" stroke-dasharray="12 8"/>':''}
      <g class="building">${at(art)}</g>
      ${box(-w/2,5,w,37,accent,17)}
      <rect class="label" x="${-w/2}" y="2" width="${w}" height="36" rx="17" fill="${current?'#198ff1':'#fffef1'}" stroke="${current?'white':guide?'#ff9510':'#ffe9ab'}" stroke-width="3"/>
      <text text-anchor="middle" y="28" fill="${current?'white':'#503524'}" font-size="${font}">${name}</text></g>`;
  }

  function standing(id) {
    const [x,y]=points[id];
    return [x-size*(id==='s'?80:id==='h'?62:55),y+size*6,size*(id==='h'?1.1:.84)];
  }
  function position([x,y,s]) {
    svg.querySelector('#an').setAttribute('transform',`translate(${x} ${y}) scale(${s})`);
  }
  function render({edges,route,found,guide,editing}) {
    const current = route.at(-1);
    const links=editing?[...routes.base,...routes.shortcuts]:edges;
    const roads=links.map(id=>road(id,route.includes(id),found.some(p=>p.includes(id)),guide===id,editing&&routes.shortcuts.includes(id),edges.includes(id)));
    const active=document.activeElement?.dataset.place;
    svg.querySelector('#roads').innerHTML=roads.map(r=>r.body).join('')+roads.map(r=>r.button).join('');
    for (const button of svg.querySelectorAll('.road-button')) {
      const id=button.dataset.edge;
      if(editing && !routes.shortcuts.includes(id)) button.removeAttribute('role');
      const el=button.querySelector('path'), len=el.getTotalLength();
      const dy=points[id[1]][1]-points[id[0]][1];
      const offset=len*(tall ? (id==='ds' ? .30 : .42) : .5-.08*Math.sign(dy));
      const p=el.getPointAtLength(offset), q=el.getPointAtLength(offset+1);
      const angle=editing&&routes.shortcuts.includes(id)?0: Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;
      button.querySelector('.marker').setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${angle}) scale(${tall ? .84 : 1.06})`);
    }
    const ids=new Set(links.join(''));
    svg.querySelector('#spots').innerHTML=Object.keys(points).filter(id=>ids.has(id))
      .map(id=>spot(id,!editing&&id===current,guide?.[1]===id,editing)).join('');
    if(active) svg.querySelector(`[data-place="${active}"]`)?.focus({preventScroll:true});
    position(standing(current));
  }
  function move(edge,done) {
    const el=svg.querySelector('#path-'+edge);
    const start=standing(edge[0]), end=standing(edge[1]);
    const len=el.getTotalLength(), began=performance.now();
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
    function step(now) {
      const t=Math.min(1,(now-began)/440);
      const p=el.getPointAtLength(t*len);
      position([p.x+(start[0]-points[edge[0]][0])*(1-t)**4+(end[0]-points[edge[1]][0])*t**3,
        p.y-6*Math.abs(Math.sin(3*Math.PI*t)),size*.81]);
      if(t<1) requestAnimationFrame(step);
      else done();
    }
    requestAnimationFrame(step);
  }
  function direction(edge) {
    const [from,to]=[...edge].map(id=>points[id]);
    if(tall) return to[0]===from[0]?'thẳng xuống':to[0]<from[0]?'chéo sang trái':'chéo sang phải';
    return to[1]===from[1]?'thẳng sang phải':to[1]<from[1]?'chéo lên trên':'chéo xuống dưới';
  }
  function celebrate() {
    const [x,y]=points.s;
    const burst=document.createElementNS(svg.namespaceURI,'g');
    burst.setAttribute('transform',`translate(${x} ${y-50*size}) scale(${size})`);
    burst.setAttribute('pointer-events','none');
    burst.innerHTML=row(11,i=>`<g transform="rotate(${i*22-110})">
      <svg class="bloom" x="-16" y="-16" width="32" height="32" style="animation-delay:${i%3*.08}s"><use href="#spark"/></svg>
    </g>`);
    svg.append(burst);
    setTimeout(()=>burst.remove(),1150);
  }
  return {layout,render,move,direction,celebrate};
})();
