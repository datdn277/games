// Row-major 5 × 5 boards. A step moves every tile, including repeated colors.
const flight = (() => {
  const size = 5;
  const colors = {r:'đỏ', b:'xanh dương', y:'vàng', g:'xanh lá', p:'hồng'};
  const directions = {
    u: [0,-1,'lên'], d: [0,1,'xuống'], l: [-1,0,'sang trái'], r: [1,0,'sang phải']
  };
  const blank = () => Array(size * size).fill('.');
  const levels = [
    ['u',  '..... .r.b. ..y.. .g.p. .....'],
    ['d',  '..... .r.b. ..y.. .g.p. .....'],
    ['r',  '..... ..b.. .yy.. ..g.. .....'],
    ['l',  '..... ..b.. .yy.. ..g.. .....'],
    ['uu', '..... ..... ..p.. .prp. ..g..'],
    ['dd', '..y.. .bbb. .p.p. ..... .....'],
    ['ll', '...r. ..ryr ...r. ...g. ..gg.'],
    ['rr', '..... .b... byb.. .b... .pp..'],
    ['ur', '..... .p... pyp.. .g... gg...'],
    ['dl', '...r. ..rrr ..y.y ..bbb .....'],
    ['rru','..... g.g.. ggg.. .y... .yr..'],
    ['uull','..... ..... ..brb ..ypy ..g.g']
  ].map(([path, rows]) => ({path, tiles:[...rows.replaceAll(' ', '')]}));

  function step(i, direction) {
    const [dx,dy] = directions[direction];
    const x = i % size + dx, y = Math.floor(i / size) + dy;
    return x < 0 || x >= size || y < 0 || y >= size ? -1 : y * size + x;
  }
  function trace(i, path) {
    const result = [i];
    for (const dir of path) {
      i = step(i,dir);
      if (i === -1) return null;
      result.push(i);
    }
    return result;
  }
  function translate(tiles, path) {
    const result = blank();
    for (const [i, color] of tiles.entries()) {
      if (color === '.') continue;
      const route = trace(i,path);
      if (!route) return null;
      result[route.at(-1)] = color;
    }
    return result;
  }
  function moves(path) {
    return (path.match(/(.)\1*/g) || []).map(run => ({dir:run[0], count:run.length}));
  }
  function describe(path) {
    return moves(path).map(({dir,count}) => directions[dir][2] + ' ' + count + ' ô');
  }
  // Give one actionable clue at a time, keeping all correct work in place.
  function clue({tiles,path}, painted, color, source) {
    const solution = translate(tiles,path);
    const missing = i => solution[i] !== '.' && solution[i] !== painted[i];
    let i = source == null ? -1 : trace(source,path).at(-1);
    if (i === -1 || !missing(i)) i = solution.findIndex((c,i) => c === color && missing(i));
    if (i === -1) i = solution.findIndex((c,i) => missing(i));
    if (i === -1) {
      const extra = painted.findIndex((c,i) => c !== solution[i]);
      return extra < 0 ? null : {extra};
    }
    const from = tiles.findIndex((c,j) => c === solution[i] && trace(j,path).at(-1) === i);
    return {color:solution[i], route:trace(from,path)};
  }
  return {size,colors,directions,blank,levels,translate,trace,moves,describe,clue};
})();
