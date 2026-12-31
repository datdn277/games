// Shared drawing primitives. Each landmark stands on y = 0, centred on the road.
const town = (() => {
  const row = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
  const at = (id,x=0,y=0,s=1,rotate=0) =>
    `<use href="#${id}" transform="translate(${x} ${y}) rotate(${rotate}) scale(${s})"/>`;
  const box = (x,y,w,h,c,r=2,stroke='none',width=2) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}" stroke-width="${width}"/>`;
  const oval = (x,y,rx,ry,c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
  const dot = (x,y,r,c) => oval(x,y,r,r,c);
  const path = (d,c='none',stroke='none',w=2) => `<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
  const line = (d,c,w) => path(d,'none',c,w);
  const grad = (id, ...colors) => `<linearGradient id="${id}" x2="0" y2="1">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const paint = id => 'url(#'+id+')';
  const group = (id,content) => `<g id="${id}">${content}</g>`;
  const ink = '#884230', white = '#fffdf0', leaf = '#36883c';
  const fruit = (x,y) => dot(x,y,4,'#df4925')+dot(x,y-1,3.6,'#ff6941')+dot(x-1,y-2,1.3,'#ffdc85');
  const tree = (id,fill,light,shadow) => group(id,
    oval(0,0,28,6,'#459e4355')+
    path('M-7 0L-4 -38H5L7 0Q2 4 -7 0','#a35b32','#82452a',2.5)+line('M-2 -7V-23','#e29449',3)+
    path('M-9 -19C-28 -15 -39 -32 -29 -46Q-32 -60 -19 -64C-13 -90 19 -85 22 -62Q34 -57 31 -45C44 -26 22 -12 11 -19Q2 -13 -9 -19',shadow,leaf,2.4)+
    path('M-30 -42Q-29 -58 -18 -61C-12 -86 17 -82 21 -60Q33 -55 28 -43Q26 -29 13 -32Q-2 -19 -10 -29Q-30 -26 -30 -42',fill)+
    path('M-24 -45Q-26 -56 -14 -58Q-11 -76 5 -75Q20 -70 10 -62Q-1 -63 -3 -53Q-14 -55 -16 -44Z',light)+
    oval(-10,-62,4.5,3,'#ffffa5')+dot(-18,-49,2.5,'#ffffa5')+
    line('M14 -44l3 -4m-11 8l1 -3',light,3)+
    path('M-3 -15Q-4 -23 -15 -32Q-14 -36 -11 -34L0 -26L2 -43Q5 -45 5 -41L5 -31L15 -37Q18 -37 17 -34L5 -23L5 -15Z','#975532'));
  const flower = (id,c) => group(id,row(5,i=>`<ellipse rx="3.3" ry="4.5" cy="-4" fill="${c}" transform="rotate(${i*72})"/>`)+dot(0,0,3.2,'#ffad12'));
  const symbols = [
    grad('candy','#ff8561','#f43b32'),grad('honey','#fff393','#ffbd37'),grad('glass','#51c9f2','#a4ebff'),
    grad('blueRoof','#66dcfc','#2189d6'),grad('tealRoof','#52ebc4','#10a790'),
    grad('plum','#c198fc','#8056d5'),grad('lawn','#c3ed67','#87d64e'),
    grad('hedge','#97df35','#47b444'),grad('water','#38bfea','#80e4ef'),
    tree('oak','#74d333','#b7ed45','#3fb247'),tree('lime','#b1e336','#e1f751','#70bd25'),
    group('appleTree',at('oak')+fruit(13,-56)+fruit(-16,-42)+fruit(16,-33)+fruit(-6,-64)),
    group('pine',oval(0,0,19,4,'#42984355')+box(-4,-23,8,24,'#9e582d',2,ink)+
      path('M-22 -25Q-20 -45 -8 -72Q0 -91 8 -72Q20 -44 22 -25C23 2 -23 2 -22 -25','#24995d','#237e4c')+
      path('M-20 -32Q-16 -53 -6 -73Q0 -86 6 -73C30 -14 -21 -3 -20 -32','#54c84d')+
      line('M-12 -39Q-10 -51 -4 -63','#a3e54a',6)+line('M0 -10V-39M0 -21l10 -10M0 -29l-7 -6','#7d692a',3)),
    group('bush',oval(0,0,32,5,'#439d4244')+path('M-28 0Q-38 -15 -22 -18Q-17 -29 -7 -25Q7 -40 17 -19Q35 -19 31 0Q6 5 -28 0',paint('hedge'),leaf,2)+
      line('M-19 -15q3 -7 10 -5M-3 -23q6 -7 12 0','#ccf64e',4)+line('M8 -7l3 -4M17 -6l2 -3','#358f37',3)),
    flower('daisy',white),flower('pink','#ff7976'),flower('yellow','#ffed46'),
    group('flowers',at('bush',0,0,.76)+at('daisy',-12,-8,.68)+at('pink',2,-14,.84)+at('yellow',14,-6,.65)),
    group('grass',path('M-9 0L-14 -8Q-10 -10 -4 -4Q-7 -15 -3 -16Q1 -16 2 -5Q9 -15 12 -12L7 -1Z','#65bc3a')),
    group('fence',box(-43,-18,86,6,'#e2a66b',2)+box(-43,-20,86,6,'#fff5c8')+box(-43,-8,86,5,'#ffe3a9')+
      row(5,i=>`<g transform="translate(${i*18-36} 0)">${path('M-6 0V-23L0 -30L6 -23V0Z','#ffe8b8','#c68b52',1.5)+box(-4,-23,6,21,white)}</g>`)),
    group('bench',line('M-22 -13V0M22 -13V0M-22 -28V-10M22 -28V-10','#654139',4)+
      row(2,i=>box(-28,-29+i*9,56,8,'#ffb94a',2,ink))+box(-31,-12,62,7,'#e37e32',2,ink)+line('M-28 -11H28','#ffdc80',2)),
    group('lamp',line('M0 0V-55','#40465c',5)+box(-5,-8,10,10,'#40465c')+
      path('M-7 -50L-10 -67H10L7 -50Z','#ffea7c','#41415c',3)+path('M-12 -67L0 -78L12 -67Z','#53617a','#40465c',3)+line('M-4 -63L-3 -57',white,3)),
    group('window',box(-11,-26,22,26,white,3,'#955039',2.4)+box(-8,-23,16,20,paint('glass'),1,'#2685b9',1.5)+
      line('M-6 -14L0 -20M3 -7l3 -3','#dbfcff',2)+line('M-9 -14H9M0 -23V-3',white,2.3)+box(-13,-3,26,5,'#fff5ce',2,'#a85737',1.5)),
    group('door',path('M-14 0V-27C-14 -45 14 -45 14 -27V0Z','#b25523',ink,2.5)+
      path('M-10 0V-26Q-10 -35 0 -35T10 -26V0Z','#f39936')+box(-7,-30,14,12,paint('glass'),4,ink)+dot(6,-10,3,ink)+dot(6,-11,2,'#ffe555')),
    group('book',path('M0 -4Q-9 -11 -23 -7V-31Q-9 -35 0 -28Q9 -35 23 -31V-7Q9 -11 0 -4','#ffc642','#864318',3)+
      path('M0 -7Q-9 -14 -20 -11V-34Q-10 -36 0 -30Q10 -36 20 -34V-11Q9 -14 0 -7',white,'#864318')+
      line('M0 -29V-9','#f7bb60',2)+line('M-15 -26l9 2m-9 4l9 2M15 -26l-9 2m9 4l-9 2','#de9451',2))
  ];
  function island(width) {
    return oval(0,1,width,12,'#48983e55')+oval(0,-3,width,11,'#58b63f')+oval(0,-6,width-2,10,'#a0e344');
  }
  const gable = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})">`+
    path('M-40 0V-48L0 -84L40 -48V0Z','#ffe59a',ink,3)+path('M-38 -40L0 -73L38 -40V-51L0 -81L-38 -51Z','#fcb556')+
    path('M-49 -56L-5 -96Q0 -100 5 -96L49 -56Q55 -47 44 -44L0 -83L-44 -44Q-55 -47 -49 -56',paint('candy'),'#9d3425',3.5)+
    line('M-45 -55L-2 -93Q0 -95 4 -92L44 -56','#ffb878',3)+' </g>';
  const roof = (x,y,w,h,fill,edge) => path(`M${x} ${y}l10 -${h}h${w-20}l10 ${h}Z`,paint(fill),edge,3)+
    line(`M${x+12} ${y-h+4}h${w-24}`,'#ffffff7a',3)+row(8,i=>line(`M${x+11+(w-22)*i/7} ${y-h+8}l${i*2-7} ${h-9}`,'#00000018',3))+
    box(x-2,y-5,w+4,9,paint(fill),4,edge,2.5);
  const clock = dot(0,0,15,ink)+dot(0,0,12,white)+line('M0 -8V0L6 3','#424361',3)+dot(0,0,2,'#ff6456');
  symbols.push(
    group('house',island(83)+at('appleTree',49,-8,1.06)+at('fence',50,-3,.8)+at('pine',-55,-5,.82)+
      box(-53,-60,108,57,paint('honey'),4,ink,3)+box(-48,-92,17,36,'#e9793f',1,ink,3)+box(-51,-98,23,10,'#ff9d53',2,ink,3)+
      roof(-63,-53,128,30,'candy','#a6362c')+gable(-6,-2,1.1)+at('door',-5,-3,1.15)+at('window',-35,-18,.81)+at('window',25,-18,.81)+
      dot(-6,-68,12,ink)+dot(-6,-68,9,white)+dot(-6,-68,7,'#60ccf7')+line('M-13 -68H1M-6 -75V-61',white,2.5)+
      box(-26,-7,40,7,'#f8d297',2,ink)+at('flowers',-52,-1)+at('flowers',48,-3,.98)),
    group('school',island(103)+at('pine',-82,-5,1.15)+at('lime',79,-8,.88)+
      box(-77,-70,154,66,paint('honey'),4,ink,3)+roof(-84,-64,168,24,'candy','#9d3425')+
      row(2,i=>row(4,j=>at('window',[-64,-42,42,64][j],-38+i*27,.8)))+
      line('M0 -94V-133',ink,4)+path('M1 -130C15 -141 26 -118 43 -129L42 -109C24 -98 18 -120 1 -110Z','#ff4741','#ad3422',2)+
      dot(0,-134,3.5,'#ffc339')+gable(0,-4,.99)+`<g transform="translate(0 -63)">${clock}</g>`+
      box(-19,-38,38,34,'#36a1cf',1,ink,3)+box(-15,-34,12,19,paint('glass'),1,white)+box(3,-34,12,19,paint('glass'),1,white)+
      box(-26,-45,52,9,'#fc7541',3,ink,2.5)+box(-24,-10,48,6,'#efc078',2,ink)+box(-29,-5,58,6,'#ffe3ab',2,ink)+
      at('flowers',-72,-2)+at('flowers',76,-1)),
    group('park',island(79)+at('pine',48,-5,.93)+at('lime',-10,-12,.85)+at('appleTree',-38,-5,1.1)+at('lamp',33,-6,.9)+
      at('bush',-16,-6,.68)+at('bench',2,-3,1.12)+at('flowers',-51,-3,.77)+at('flowers',50,-2,.92)),
    group('library',island(78)+at('pine',-53,-6,.83)+at('pine',56,-4,1)+
      box(-56,-56,112,54,'#98e7da',4,'#2b627b',3)+roof(-62,-52,124,22,'blueRoof','#29598e')+
      box(-21,-57,42,55,'#fff0bd',2,'#386789',2.5)+at('book',0,-45,1.12)+
      at('window',-38,-19,1)+at('window',38,-19,1)+at('door',0,-3,1.08)+box(-22,-6,44,6,'#ffde9d',2,ink)+
      at('flowers',-51,0,.8)+at('bush',53,-2,.69))
  );
  function store(cafe) {
    const color=cafe?'#0d9478':'#ce3e30', shade=cafe?'tealRoof':'candy';
    return island(73)+at('lime',48,-5,.78)+
      box(-54,-60,108,57,cafe?'#ffcf93':'#ffdf84',3,ink,3)+
      box(-46,-43,54,32,paint('glass'),2,ink,3)+line('M-20 -42V-13',white,3)+line('M-41 -27l10 -10m18 12l7 -7','#e0ffff',4)+
      box(-49,-15,60,6,'#fff0bb',2,ink)+box(15,-43,29,40,'#cc7740',2,ink,3)+box(19,-38,21,23,paint('glass'),1,ink)+dot(21,-9,2,'#ffe841')+
      box(-53,-73,106,19,paint(shade),5,ink,3)+
      row(9,i=>`<g transform="translate(${(i-4)*13} 0)">${path('M-6.5 -61H6.5L7 -45C7 -36 -7 -36 -7 -45Z',i%2?white:paint(shade),i%2?'#c78c67':color,1.8)+line('M-4 -58H4','#ffffff88',2)}</g>`)+
      line('M-58 -62H58',ink,2.4)+
      (cafe ? path('M13 -83H23Q33 -69 13 -69',white,ink,3)+path('M-19 -86H17Q17 -63 0 -63Q-19 -63 -19 -86',white,ink,3)+
       oval(-1,-86,18,5,ink)+oval(-1,-87,14,3,'#ac622c')+line('M-7 -94q-5 -4 0 -10M4 -95q-5 -5 0 -10',white,4)+line('M-21 -65H19',ink,3):
       path('M1 -88C-29 -107 -29 -59 -6 -66Q0 -69 6 -66C28 -58 29 -106 1 -88','#ff5443','#a63429',2.7)+line('M0 -86L-3 -97',ink,3)+
       path('M0 -92Q3 -104 18 -99Q11 -88 0 -92','#7dd943',leaf,2)+oval(-12,-82,3,4,'#ffcf96'))+
      at('flowers',-53,-1,.82)+at('bush',53,-2,.62);
  }
  symbols.push(group('shop',store(false)),group('cafe',store(true)),
    group('cinema',island(74)+at('pine',50,-5,.85)+box(-55,-61,110,57,paint('plum'),4,'#543472',3)+
      box(-30,-43,60,39,'#c2edff',2,'#44315c',3)+row(3,i=>box(-27+i*18,-38,17,33,paint('glass'),1,'#325486'))+
      row(2,i=>box(-49+i*83,-33,15,20,i?'#ff7452':'#ffe377',2,white,2))+
      box(-61,-67,122,28,'#f85a4f',7,'#962d46',3)+box(-54,-60,108,14,'#ffe671',4,'#b33235')+
      row(12,i=>dot(-49+i*9,-63,1.8,white)+dot(-49+i*9,-43,1.8,white))+
      path('M-17 -76Q10 -90 36 -75L42 -66H-14Z','#4d3e60','#453b60',2)+
      dot(-7,-78,23,'#453858')+dot(-7,-78,20,'#d2edff')+dot(-7,-78,16,'#abc0e1')+dot(-7,-78,3,'#453858')+
      row(5,i=>dot(-7+Math.sin(i*1.257)*12,-78-Math.cos(i*1.257)*12,4.7,'#473f65'))+
      at('flowers',-53,-2,.74)+at('bush',52,-1,.66)));
  return {symbols,at,row,box,oval,dot,path,line,group,paint};
})();
