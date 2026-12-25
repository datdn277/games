// Each lot is 140 units square. The space between the lawns forms the roads.
const village = (() => {
  const colors = {
    red:    ['#ff9980', '#fc5948', '#d63430', '#a82727'],
    blue:   ['#77ddff', '#349ef7', '#2671d3', '#1d5099'],
    yellow: ['#ffeb75', '#ffb82c', '#f28116', '#b9531b'],
    grape:  ['#dcb0ff', '#ac7af8', '#8350de', '#6632a4'],
    green:  ['#74ecc0', '#16c396', '#06967c', '#036a67'],
    pink:   ['#ffa7d3', '#ff679e', '#e73978', '#ad2e5f'],
  };
  const lots = [
    ['red', 'gable', 'cream'], ['blue', 'loft', 'ice'], ['yellow', 'round', 'cream'], ['grape', 'dutch', 'pink'],
    ['green', 'shop', 'mint'], ['pink', 'tower', 'pink'], ['red', 'dutch', 'cream'], ['blue', 'gable', 'ice'],
    ['grape', 'round', 'lilac'], ['yellow', 'gable', 'cream'], ['green', 'loft', 'mint'], ['pink', 'shop', 'pink'],
    ['blue', 'tower', 'ice'], ['red', 'shop', 'cream'], ['grape', 'gable', 'lilac'], ['yellow', 'loft', 'cream']
  ];
  const walls = {
    cream: ['#fff7d4','#ffda8c'], ice: ['#f4faff','#bbecff'], mint: ['#ecffed','#a2efd0'],
    pink: ['#fff7ed','#ffc7c2'], lilac: ['#fff8ff','#e7ccff']
  };
  function gradient(id, shades, x = 0) {
    return `<linearGradient id="${id}" x2="${x}" y2="1">${shades.map((c,i) =>
      `<stop offset="${i/(shades.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  }
  const definitions = `<svg class="defs" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs>
    ${Object.entries(colors).map(([id,c])=>gradient(id,c.slice(0,3),.24)).join('')}
    ${Object.entries(walls).map(([id,c])=>gradient(id,c)).join('')}
    ${gradient('glass',['#3383ac','#5ccffc','#c0f8ff'],.3)}
    ${gradient('door',['#f6aa4c','#af5324'])}
    ${gradient('grass',['#c8f477','#93da48','#7bce4c'],.25)}
    ${gradient('bush',['#b1ec49','#3db648','#1f984d'])}
    <g id="flower">
      <path d="M0-1C-9-7-9 4-3 2C-6 9 5 8 3 2C11 2 6-8 2-3C5-10-6-8 0-1" fill="currentColor"/>
      <circle r="2.5" fill="#ffbc20"/>
    </g>
    <g id="hedge">
      <path d="M-18 0Q-25-13-12-13C-10-29 11-26 10-14Q22-14 19 0Q0 6-18 0Z" stroke="#399640" stroke-width="1.4" fill="url(#bush)"/>
      <path d="M-7-16Q-3-22 3-19M-14-9l-2 2" fill="none" stroke="#d7f659" stroke-width="3" stroke-linecap="round"/>
      <use href="#flower" x="8" y="-7" color="#fff"/>
    </g>
    <g id="pane">
      <rect x="-10" y="-13" width="20" height="26" rx="5" fill="white" stroke="#b47340" stroke-width="1.7"/>
      <rect x="-7" y="-10" width="14" height="20" rx="2.5" fill="url(#glass)"/>
      <path d="M0-10V11M-8-1H8" fill="none" stroke="white" stroke-width="2"/>
      <rect x="-12" y="11" width="24" height="4" rx="2" fill="#bd6d36"/>
    </g>
    <g id="porthole">
      <circle r="12" stroke="currentColor" stroke-width="2" fill="white"/>
      <circle r="8.6" fill="url(#glass)"/>
      <path d="M0-9V9M-9 0H9" fill="none" stroke="#fff" stroke-width="2.4"/>
    </g>
    <g id="chimney" stroke="#a4482d" stroke-width="2" fill="#e77846">
      <rect x="90" y="25" width="15" height="30" rx="2"/>
      <rect x="87" y="20" width="21" height="8" rx="2" fill="#ff9973"/>
      <path d="M91 34H98M101 38H104" stroke="#ffd7ad"/>
    </g>
    <g id="frontDoor">
      <path d="M-14 0V-21A14 14 0 0 1 14-21V0" fill="currentColor"/>
      <path d="M-10 0V-21A10 10 0 0 1 10-21V0" stroke="#89401c" stroke-width="1.7" fill="url(#door)"/>
      <path d="M0-29V-2M-6-26V-2M6-26V-2" stroke="#a65024" opacity=".54" stroke-width="1.3"/>
      <circle cy="-21" r="5.6" fill="url(#glass)" stroke="#ffefb6" stroke-width="2.6"/>
      <circle cx="6" cy="-10" r="2.8" fill="#ffec47" stroke="#a95325"/>
      <rect x="-16" width="32" y="-1.5" height="5" rx="2" fill="#ffe8bc" stroke="#b67341" stroke-width="1.4"/>
    </g>
    <g id="tuft" fill="#5db939"><path d="M0 0L-5-7L1-4L2-10L5-3L11-6L7 0Z"/></g>
    <g id="lawn">
      <rect x="11" y="13" width="118" height="118" rx="21" fill="#c79142" opacity=".44"/>
      <rect x="11" y="10" width="118" height="118" rx="21" fill="#57ad39"/>
      <rect x="11" y="9" width="118" height="116" rx="21" fill="url(#grass)"/>
      <path d="M13 36Q12 11 35 11H106Q123 11 126 27" fill="none" stroke="#ebff9e" stroke-width="3"/>
      <use href="#tuft" x="21" y="54"/><use href="#tuft" x="107" y="25"/>
      <use href="#tuft" x="39" y="121"/><use href="#tuft" x="118" y="82"/>
      <ellipse cx="71" cy="108" rx="54" ry="9" fill="#348039" opacity=".4"/>
      <path d="M62 110H79L89 126H52Z" fill="#ffdb90"/>
      <path d="M62 116H80M58 122H84" stroke="#fff0bd" stroke-width="3" stroke-linecap="round"/>
    </g>
  </defs></svg>`;

  function house([roof, style, wall], i) {
    const [light,mid,dark,edge] = colors[roof];
    const paint = `url(#${roof})`;
    const body = `url(#${wall})`;
    const slab = (x,y,width) => `
      <rect x="${x}" y="${y}" width="${width}" height="${110-y}" rx="5" fill="${body}" stroke="#b26632" stroke-width="2.4"/>
      <path d="M${x+3} 106h${width-6}" stroke="#d78442" stroke-width="6" opacity=".65"/>
      <path d="M${x+3} ${y+7}h${width-6}" stroke="#be7237" stroke-width="13" opacity=".26"/>`;
    const peak = (x,y,span,h,w) => `
      <path d="M${x-span} ${y+h}l${span}-${h} ${span} ${h}" fill="${body}" stroke="${edge}" stroke-width="${w+4}"/>
      <path d="M${x-span} ${y+h-2}l${span}-${h} ${span} ${h}" fill="none" stroke="${mid}" stroke-width="${w}"/>
      <path d="M${x-span} ${y+h-w*.43}l${span}-${h} ${span} ${h}" fill="none" stroke="${light}" stroke-width="${w*.28}"/>`;
    const roofPath = d => `<path d="${d}" fill="${paint}" stroke="${edge}" stroke-width="2.5"/>`;
    const details = d => `<path d="${d}" fill="none" stroke="${edge}" stroke-width="2.6" opacity=".42"/>`;
    const shine = d => `<path d="${d}" fill="none" stroke="${light}" stroke-width="4"/>`;
    const chimney = '<use href="#chimney"/>';
    const windows = (x=41,y=87) => `<use href="#pane" x="${x}" y="${y}"/><use href="#pane" x="${140-x}" y="${y}"/>`;
    const porthole = y => `<use href="#porthole" x="70" y="${y}"/>`;
    let facade;
    switch(style) {
      case 'gable':
        facade = slab(29,57,82)+chimney+peak(70,21,47,42,11)+porthole(53)+windows(43);
        break;
      case 'loft':
        facade = slab(26,59,88)+chimney+
          roofPath('M21 59L37 27Q39 23 46 23H94Q101 23 103 28L119 59Q122 67 114 67H26Q17 67 21 59Z')+
          details('M30 44H110M25 55H115M47 25L35 64M93 25L105 64')+shine('M31 48L41 29H71')+
          '<rect x="54" y="38" width="32" height="23" rx="3" fill="#fff2ce"/>'+
          peak(70,24,20,17,6)+'<use href="#pane" transform="translate(70 47) scale(.78)"/>'+windows();
        break;
      case 'round':
        facade = slab(29,56,82)+chimney+
          roofPath('M18 55Q23 17 70 17T122 55Q126 70 106 69Q96 69 94 62Q84 75 70 64Q56 75 46 62Q31 78 19 64Q16 60 18 55Z')+
          details('M46 61Q48 31 60 20M94 61Q92 31 80 20M70 19V64')+shine('M29 42Q36 29 48 27')+porthole(46)+windows(43);
        break;
      case 'dutch':
        facade = slab(27,56,86)+chimney+
          '<path d="M24 61L38 33L70 16L102 33L116 61" fill="'+body+'" stroke="'+edge+'" stroke-width="14"/>'+
          '<path d="M24 60L38 32L70 15L102 32L116 60" fill="none" stroke="'+mid+'" stroke-width="10"/>'+
          shine('M23 57L36 30L69 13L89 23')+
          '<path fill="'+mid+'" stroke="'+edge+'" stroke-width="2" d="M70 57C42 40 65 28 70 41C75 28 98 40 70 57"/>'+
          windows()+'<rect x="24" y="63" width="92" height="7" rx="3" fill="'+mid+'" stroke="'+edge+'" stroke-width="2"/>';
        break;
      case 'tower':
        facade = slab(40,51,60)+
          '<path d="M70 23V5" stroke="#904b31" stroke-width="3"/><path d="M71 4L94 10L71 16Z" fill="#ff4736" stroke="#c43620" stroke-width="1.5"/>'+
          roofPath('M27 50Q46 41 65 19Q70 13 75 19Q94 41 113 50Q117 56 111 58Q70 66 29 58Q23 56 27 50Z')+
          shine('M42 46L65 24')+details('M54 60L70 19L85 60')+
          '<use href="#pane" transform="translate(55 74) scale(.68)"/><use href="#pane" transform="translate(85 74) scale(.68)"/>'+
          '<use href="#porthole" transform="translate(70 44) scale(.7)"/>';
        break;
      case 'shop':
        facade = slab(24,47,92)+chimney+
          roofPath('M21 44L34 24Q35 21 40 21H100Q105 21 106 24L119 44Q122 50 116 50H24Q18 50 21 44Z')+
          shine('M32 36L39 26H75')+details('M31 39H111')+
          '<path d="M25 54H115L122 72H18Z" fill="'+mid+'"/>'+
          Array.from({length:7},(_,j)=>`<path d="M${25+j*13} 54h13L${17+(j+1)*15} 68q-7 12-15 0Z" fill="${j%2?'#fff7dd':paint}" stroke="#ac63354d"/>`).join('')+
          windows(40,89)+`<circle cx="70" cy="36" r="12" fill="#fff4d2" stroke="${edge}" stroke-width="2"/>
          <path d="M70 27l2.5 6 6 .5-4.6 4 1.6 6-5.5-3-5.5 3 1.6-6-4.6-4 6-.5Z" fill="${mid}"/>`;
    }
    return `<svg viewBox="0 0 140 140" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
      <use href="#lawn" ${i%2?'transform="translate(140) scale(-1 1)"':''}/>
      <use href="#flower" x="${i%2?115:23}" y="${i%3?35:24}" color="#fff"/>
      <g class="building" color="${dark}">
        ${facade}
        <use href="#frontDoor" transform="translate(70 110) scale(${style==='tower'?.8:1})"/>
      </g>
      <use href="#hedge" transform="translate(30 110) scale(${i%2?.68:.86})"/>
      <use href="#hedge" transform="translate(108 111) scale(${i%3?-.74:-.94} ${i%3?.74:.94})"/>
      <use href="#flower" x="98" y="111" color="#ff7286"/>
      <use href="#flower" x="24" y="112" color="#ffed56"/>
    </svg>`;
  }
  function render(i, color) {
    const [roof, style, wall] = lots[i];
    return house([color || roof, style, wall], i);
  }
  return {definitions, lots, colors, render};
})();
