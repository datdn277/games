// Positions along the channel are measured by distance, not by x coordinate.
const riverScene = (() => {
  const routes = {
    loop: [
      [-3,31], [21,22, 33,43, 56,34], [91,20, 99,72, 75,73],
      [48,74, 36,62, 16,71], [9,75, 2,77, -3,75]
    ],
    snake: [
      [-3,25], [21,20, 43,31, 70,30], [82,30, 82,55, 70,55],
      [54,55, 45,51, 30,51], [18,51, 18,76, 30,76], [57,76, 73,83, 103,77]
    ],
    cove: [
      [-3,39], [20,43, 29,27, 51,34], [69,39, 80,23, 85,46],
      [91,73, 72,86, 53,71], [31,59, 22,86, -3,79]
    ],
    rapids: [
      [-3,31], [23,24, 49,33, 74,29], [86,27, 86,51, 74,51],
      [56,51, 44,58, 26,55], [14,53, 14,81, 26,79], [58,75, 72,69, 103,84]
    ]
  };
  const tallRoutes = {
    loop: [[-6,30],[18,29,34,44,59,36],[94,26,93,68,73,72],[39,77,32,56,-6,71]],
    snake: [[-6,33],[20,27,45,35,63,31],[94,25,98,53,68,53],
      [55,53,41,50,27,53],[5,58,9,78,36,76],[69,74,74,71,106,77]],
    cove: [[-6,39],[30,43,52,26,73,34],[95,44,87,75,64,74],[41,73,24,60,-6,76]],
    rapids: [[-6,33],[31,30,38,35,65,32],[91,28,98,48,74,53],
      [58,56,39,48,24,53],[4,59,13,80,32,76],[53,72,78,72,106,81]]
  };

  function channel(width,height,bend,tall,positions) {
    const loop = bend==='loop' || bend==='cove';
    const mirror = bend==='cove' || bend==='rapids';
    const points = bend ? (tall?tallRoutes:routes)[bend] : [[-4,52],[31,52,69,52,104,52]];
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',points.map((row,i)=>(i?'C':'M')+row.map((v,j)=>{
      if (j%2) return v*height/100;
      // Keep the return bends round on wide screens.
      if (!tall && !loop && (i===2 || i===4) && j<4) {
        v=row[4]+Math.sign(v-row[4])*Math.min(18,16*height/width);
      }
      return (mirror?100-v:v)*width/100;
    }).join(' ')).join(' '));
    const length = path.getTotalLength();
    const radius = !bend ? height*.273 : loop ? Math.min(width*.132,height*.124) :
      Math.min(width*.114,height*.085);
    const anchors = !bend ? [] : loop ? [.132,.309,.484,.69,.868] : [.105,.246,.39,.61,.754,.895];
    // Leave room for arrows at both ends and between neighbouring fish.
    const sites=anchors.map((s,i)=>{
      const end=i===0 || i===anchors.length-1;
      const range=end || (loop && width<height*1.2) ? .012 : .022;
      return s+positions[i].x*range;
    });

    // Cache a uniformly sampled centreline. Tangents and normals are in screen
    // pixels so resizing the viewport changes both the river and the fish together.
    const n = Math.ceil(length/2);
    const samples = Array.from({length:n+1},(_,i)=>path.getPointAtLength(i*length/n));
    function at(s,offset=0) {
      const t = Math.max(0,Math.min(n-.0001,s*n));
      const i = Math.floor(t), a = samples[i], b = samples[i+1];
      const dx = b.x-a.x, dy = b.y-a.y;
      const angle = Math.atan2(dy,dx);
      return {
        x:a.x+dx*(t-i)-Math.sin(angle)*offset*radius,
        y:a.y+dy*(t-i)+Math.cos(angle)*offset*radius,
        angle
      };
    }
    return {width,height,bend,length,radius,sites,at,path:new Path2D(path.getAttribute('d'))};
  }

  function canvas(id,w,h) {
    const scale = Math.min(window.devicePixelRatio||1,2);
    const layer = document.getElementById(id);
    layer.width = Math.round(w*scale);
    layer.height = Math.round(h*scale);
    const ctx = layer.getContext('2d');
    ctx.scale(scale,scale);
    ctx.lineCap = ctx.lineJoin = 'round';
    return ctx;
  }
  function dot(ctx,x,y,r,color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
  }
  function line(ctx,color,size,path) {
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.stroke(path);
  }

  function landscape(map) {
    const {width,height,bend,at,radius:r,length,path} = map;
    const ctx = canvas('banks',width,height);
    if (!bend) return;
    // Grass lip, shaded sand and a fine wet edge.
    for (const [scale,color] of [[1.16,'#698f3377'],[1.13,'#e3a341'],[1.1,'#ffda78'],
      [1.055,'#ffedac'],[1.028,'#e4fff5'],[1,'#53f9d6']]) line(ctx,color,2*r*scale,path);
    for (let i=0;i<32;i++) {
      const t = i/32, shade = (1-t)**2;
      line(ctx,'rgb(0,'+(176+69*shade)+','+(245-28*shade)+')',2*r*(1-t),path);
    }
    for (const side of [-1,1]) {
      for (let i=1;i<length/3;i++) {
        const s=i*3/length;
        const edge=at(s,side*(1+.013*Math.sin(i*.6)+.012*Math.sin(i*.17)));
        dot(ctx,edge.x,edge.y,r*(.013+.015*Math.sin(i*.3)**2),'#ffffffae');
        if (i%13===0 && Math.cos(i)>.1) {
          const p=at(s,side*(1.095+.04*Math.sin(i)));
          const k=r*(.025+.024*Math.cos(i)**2);
          dot(ctx,p.x,p.y+k*.32,k,'#925c29a6');
          dot(ctx,p.x,p.y,k,i%2?'#dcaa64':'#f7cd7b');
          dot(ctx,p.x-k*.2,p.y-k*.38,k*.44,'#ffe8b1');
        }
      }
    }
  }

  let map,ctx,frame,previous=0,travel=0,flow=1;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');

  function leaf(p,size) {
    ctx.save();
    ctx.translate(p.x,p.y);
    ctx.rotate(p.angle+(flow<0?Math.PI:0));
    ctx.scale(size,size);
    // The stem and the little wake trail behind the leaf, even with motion off.
    ctx.strokeStyle='#ddffffbd';
    ctx.lineWidth=.075;
    ctx.beginPath();
    ctx.moveTo(-1.88,-.55);ctx.quadraticCurveTo(-1,-.53,-.43,-.18);
    ctx.moveTo(-1.56,.52);ctx.quadraticCurveTo(-.98,.48,-.46,.21);
    ctx.stroke();
    dot(ctx,-2.1,-.5,.074,'#efffff');
    dot(ctx,-1.86,.46,.059,'#efffff');
    ctx.rotate(.16*Math.sin(travel*3+p.x*.01));
    ctx.beginPath();
    ctx.moveTo(-1,0);
    ctx.bezierCurveTo(-.45,-.84,.6,-.47,1,0);
    ctx.bezierCurveTo(.2,.59,-.67,.64,-1,0);
    ctx.fillStyle='#bafa37';
    ctx.fill();
    ctx.strokeStyle='#43923d';
    ctx.lineWidth=.095;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-1.23,0);ctx.lineTo(.58,-.04);
    ctx.moveTo(-.35,0);ctx.lineTo(-.03,-.27);
    ctx.moveTo(-.13,0);ctx.lineTo(.16,.21);
    ctx.stroke();
    ctx.restore();
  }
  const arrow = new Path2D('M-.43 0 H.43 M.17 -.225 L.43 0 .17 .225');
  function arrows() {
    const {sites,at,length,radius:r} = map;
    if (!sites.length) return;
    for (const i of map.signs) {
      const a=sites[i-1]??0, b=sites[i]??1;
      // Move signs up to the bends when there is room on a wide screen.
      const mid=(a+b)/2;
      const inset=Math.min((b-a)/2,1.65*r/length);
      const s=i===2 ? b-inset : i===sites.length-2 ? a+inset : mid;
      const p=at(s);
      const size=Math.min(r*.93,(b-a)*length*((a===0||b===1) ? .28 : .34));
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(p.angle+(flow<0?Math.PI:0));
      ctx.scale(size,size);
      ctx.lineWidth=.126;
      ctx.shadowColor='#0077a8a6';
      ctx.shadowOffsetY=size*.045;
      ctx.strokeStyle='white';ctx.stroke(arrow);
      ctx.restore();
    }
  }

  // Crossing ripples stretch out near the banks. Both sets of crests travel
  // downstream, at different speeds, leaving bright flecks at intersections.
  function ripples(unit) {
    const {at,length}=map;
    const segments=Math.ceil(length/unit*9);
    for (const side of [-1,1]) {
      for (let k=0;k<2;k++) {
        ctx.beginPath();
        for (let i=0;i<=segments;i++) {
          const s=i/segments;
          const phase=s*length/unit-travel*(k ? .46 : .61);
          const wave=Math.sin(phase*(k?5.3:4)+side*3);
          const lane=.87+.054*wave+.035*Math.cos(phase*7+k);
          const p=at(s,side*lane);
          if (!i) ctx.moveTo(p.x,p.y);
          else ctx.lineTo(p.x,p.y);
        }
        ctx.strokeStyle=k?'#cbffff40':'#dfffff29';
        ctx.lineWidth=Math.max(1,unit*(k ? .018 : .043));
        ctx.stroke();
      }
    }
  }

  function paint(now) {
    const {width,height,bend,at,radius:r,length} = map;
    const unit = bend?r:Math.min(width,height)*.12;
    const speed = unit*.82;
    if (!reduced.matches) travel+=flow*Math.min(65,now-previous)/1000;
    previous=now;
    ctx.clearRect(0,0,width,height);
    ripples(unit);
    // Long translucent strands move faster towards the middle of the channel.
    // Each vertex follows its own streamline, including around the hairpins.
    const count=Math.ceil(length/unit*(bend?6:10));
    for (let i=0;i<count;i++) {
      const lane=Math.sin(7.31*i)*.9;
      const velocity=speed*(1-.44*lane*lane);
      const s=((i*.618034+travel*velocity/length)%1+1)%1;
      const span=unit*(.35+.84*Math.cos(i)**2)/length;
      const edge=Math.abs(lane)>.75;
      const alpha=(edge ? .35 : .19)*(.75+.25*Math.sin(i+travel*2));
      ctx.beginPath();
      for(let j=0;j<=8;j++) {
        const u=s+span*j/8;
        const p=at(u,lane+.024*Math.sin(i+u*length/unit*6-travel*2));
        if (!j) ctx.moveTo(p.x,p.y);
        else ctx.lineTo(p.x,p.y);
      }
      ctx.strokeStyle='rgba(216,255,255,'+alpha+')';
      ctx.lineWidth=Math.max(.8,unit*(i%4 ? .018 : .05));
      ctx.stroke();
      if (i%3===0) {
        const p=at(s+span,lane);
        dot(ctx,p.x,p.y,unit*.024,'#edffffb3');
        dot(ctx,p.x+unit*.06,p.y+unit*.045,unit*.012,'#fff');
        if (edge && bend) {
          const shine=Math.max(0,Math.sin(i+travel*2.2))**4;
          const size=shine*unit;
          ctx.fillStyle='#ffffffde';
          ctx.beginPath();
          ctx.ellipse(p.x,p.y,size*.13,size*.017,p.angle,0,Math.PI*2);
          ctx.ellipse(p.x,p.y,size*.014,size*.095,p.angle,0,Math.PI*2);
          ctx.fill();
        }
      }
    }
    if (bend) {
      const leaves=map.sites.length===5 ? 7 : 10;
      for(let i=0;i<leaves;i++) {
        const s=((i/leaves+.045+travel*speed*.82/length)%1+1)%1;
        leaf(at(s,i%2 ? .64 : -.62),unit*.26);
      }
      arrows();
    }
    if(!reduced.matches) frame=requestAnimationFrame(paint);
  }
  function redraw() {
    cancelAnimationFrame(frame);
    previous=performance.now();
    paint(previous);
  }
  function build(width,height,bend,tall,dir,signs,positions) {
    map=channel(width,height,bend,tall,positions);
    map.signs=signs;
    flow=dir;
    landscape(map);
    ctx=canvas('surface',width,height);
    redraw();
    return map;
  }
  function reverse(dir) {
    flow=dir;
    redraw();
  }
  function setSigns(signs) {
    map.signs=signs;
    redraw();
  }
  reduced.addEventListener('change',redraw);
  return {build,reverse,setSigns};
})();
