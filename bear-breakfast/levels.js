'use strict';

// Zero-based cells in row order. The six positions match answer keys 1 to 6.
const directions = {
  L: [-1, 0, 'trái'], R: [1, 0, 'phải'], U: [0, -1, 'lên'], D: [0, 1, 'xuống']
};

function neighbor(cell, step) {
  const [dx, dy] = directions[step];
  const x = cell % 6 + dx, y = Math.floor(cell / 6) + dy;
  if (x < 0 || x >= 6 || y < 0 || y >= 6) return null;
  return y * 6 + x;
}

function follow(start, route) {
  const path = [start];
  for (const step of route) {
    const next = neighbor(path.at(-1),step);
    if (next === null) throw Error('Đường đi ra ngoài bàn');
    path.push(next);
  }
  return path;
}

function level(start, foods, routes) {
  const questions = routes.map(route => {
    const path = follow(start, route);
    const answer = foods.indexOf(path.at(-1));
    if (answer === -1) throw Error('Ô đích thiếu món ăn');
    return {route, path, answer};
  });
  return {start, foods, questions};
}

const levels = [
  level(14, [7, 10, 0, 25, 17, 30], ['LLDDR', 'UURRD', 'DDDLL', 'LLUR']),
  level(20, [28, 24, 9, 12, 33, 31], ['DDL', 'LLU', 'RRD', 'URU']),
  level(15, [4, 25, 33, 29, 6, 18], ['RDDR', 'LDLD', 'DRDDL', 'LULL']),
  level(21, [9, 35, 2, 18, 33, 11], ['URRU', 'DLULL', 'DRDR', 'RDLD']),
  level(9, [34, 20, 18, 35, 23, 0], ['DDDRD', 'RDDR', 'ULDDD', 'DLLLD']),
  level(19, [3, 22, 32, 1, 28, 11], ['ULUUR', 'UURUR', 'LDRDR', 'RDRUR']),
  level(26, [22, 20, 28, 24, 25, 12], ['RULLD', 'DRUUL', 'URULLL', 'DRUUR']),
  level(16, [35, 22, 5, 4, 11, 32], ['DLDDL', 'LUURDR', 'URDDL', 'DRUULU']),
  level(14, [24, 23, 30, 17, 11, 34], ['RDRUUR', 'RUURRDD', 'URDRRD', 'LDRDLL']),
  level(21, [6, 23, 13, 27, 10, 22], ['ULUULDL', 'RDDRUU', 'DRDRUUL', 'LDLDRRU']),
  level(8, [15, 30, 3, 4, 6, 1], ['LDLDDD', 'RDRURUL', 'DRURUL', 'DLDRRU']),
  level(20, [19, 5, 34, 8, 18, 11], ['ULDDDLUU', 'DLDLUUR', 'RUUURDR', 'LDLUURUR']),
];

function shuffled(values, random) {
  const result = [...values];
  for (let i=result.length-1; i>0; i--) {
    const j = Math.floor(random()*(i+1));
    [result[i],result[j]] = [result[j],result[i]];
  }
  return result;
}

// Keep the difficulty of each question. Moving all six targets to previously
// empty cells also rules out every route from the previous round.
function randomLevel(previous, random=Math.random) {
  const {start, questions} = previous;
  const available = Array.from({length:36},(_,i)=>i)
    .filter(cell=>cell!==start && !previous.foods.includes(cell));
  const routes = [];
  const targets = [];
  const steps = Object.keys(directions);

  // Try directions in random order and backtrack if a later question cannot fit.
  // Paths may share empty tiles, but a picture appears only at the last step.
  function search(path, route) {
    const cell = path.at(-1);
    if (route.length===questions[routes.length].route.length) {
      if (!available.includes(cell) || new Set(route).size<2) return false;
      if (routes.some(q=>q.path.includes(cell))) return false;
      routes.push({route,path});
      targets.push(cell);
      if (routes.length===questions.length) {
        if (emptyCells().length>=2) return true;
      } else if (search([start],'')) return true;
      targets.pop();
      routes.pop();
      return false;
    }
    for (const step of shuffled(steps,random)) {
      const next = neighbor(cell,step);
      if (next===null || path.includes(next) || targets.includes(next)) continue;
      if (search([...path,next],route+step)) return true;
    }
    return false;
  }

  function emptyCells() {
    return available.filter(cell=>!routes.some(q=>q.path.includes(cell)));
  }

  if (!search([start],'')) throw Error('Không tìm được đường đi cho màn này');
  const foods = Array(6).fill(null);
  const spares = shuffled(emptyCells(),random);
  questions.forEach(({answer},i)=>{
    const keys = foods.map((_,key)=>key).filter(key=>foods[key]===null && key!==answer);
    foods[keys[Math.floor(random()*keys.length)]] = targets[i];
  });
  return level(start,foods.map(cell=>cell ?? spares.pop()),routes.map(q=>q.route));
}

// Restore only positions and arrows. Recompute the answers from the board.
function restoreLevel(base, saved) {
  const {foods,routes} = saved ?? {};
  if (!Array.isArray(foods) || foods.length!==base.foods.length ||
      !foods.every(cell=>Number.isInteger(cell) && cell>=0 && cell<36) ||
      new Set([base.start,...foods]).size!==foods.length+1 ||
      !Array.isArray(routes) || routes.length!==base.questions.length ||
      !routes.every((r,i)=>typeof r==='string' && r.length===base.questions[i].route.length && /^[LRUD]+$/.test(r))) {
    return base;
  }
  try {
    const round = level(base.start,foods,routes);
    if (new Set(round.questions.map(q=>q.answer)).size!==routes.length ||
        round.questions.some(q=>new Set(q.path).size!==q.path.length)) return base;
    return round;
  } catch {
    return base;
  }
}
