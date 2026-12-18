import { PHASE, COLORS } from './game.js';
import { compareGrids, getColumns } from './projection.js';
import { patterns } from './patterns.js';

const action = (name) => `[data-action="${name}"]`;
const cell = (name, row, col) => `${action(name)}[data-row="${row}"][data-col="${col}"]`;
const button = (name, ...clips) => ({ target: '#instructions ' + action(name), clips });
const patternNames = ['heart', 'plane', 'flower'];

function paintGuide(game, state, help) {
  const { errors } = compareGrids(game.projection, game.drawing);
  if (!errors.length) return button('verify', 'check');
  const first = !game.drawing.flat().some(Boolean);
  const error = first && !state.colorPicked ? errors[0] :
    errors.find(({ expected }) => expected === state.color) ?? errors[0];
  const { expected, row, col } = error;
  const selected = state.color === expected;
  const trace = help || game.roundIndex === 0;
  const colorClip = expected === COLORS.DARK ? 'purple' : expected === COLORS.WHITE ? 'yellow' : 'erase';
  if (!trace) return { group: '.palette', clips: ['paint'] };
  const cube = game.cubes.find(({ x, z }) => x === col + game.bounds.minX && z === row + game.bounds.minZ);
  return {
    target: selected ? cell('paint', row, col) : action('color') + `[data-color="${expected || ''}"]`,
    pair: cube,
    destination: cell('paint', row, col),
    clips: selected ? [expected ? 'paintHere' : 'empty'] : first ? ['paint', colorClip] : [colorClip],
  };
}

function buildGuide(game, state, help) {
  const { pattern, matched, buildMode, focus } = state;
  if (game.xray) return { group: '[data-action="build-cell"]:not([data-color=""])', clips: ['xrayBuild'] };
  if (game.moveSource) return { group: '.projection', clips: ['destination'] };
  if (game.view === 'TOP' && buildMode === 'add' && !pattern && game.cubes.length) return { clips: ['viewTop'] };
  if (matched) return { target: '#camera-tools [data-action="fly"]', clips: ['matched'] };
  if (pattern && buildMode === 'add') {
    const extra = game.projection.some((row, r) => row.some((v, c) => v && pattern.rows[r][c] !== '#'));
    if (extra) return { target: '[data-mode="remove"]', clips: ['patternExtra'] };
    return { target: '[data-guide="missing"]', clips: [patternNames[patterns.indexOf(pattern)]] };
  }
  if (buildMode !== 'add') return { group: '[data-action="build-cell"]:not([data-color=""])', clips: [buildMode] };
  if (!game.cubes.length) return { target: cell('build-cell', 2, 2), clips: ['build'] };
  if (game.cubes.length === 1 && focus && game.cubes[0].x === focus.x && game.cubes[0].z === focus.z) return {
    target: cell('build-cell', focus.z - game.bounds.minZ, focus.x - game.bounds.minX), clips: ['more'],
  };
  return { target: help ? '#camera-tools [data-action="fly"]' : null, clips: ['look'] };
}

// A hand denotes a concrete action. A group always includes every possible
// answer, so the animation never gives away a prediction.
export function guideFor(game, state, help = false) {
  const { question, phase } = game;
  if (!question || phase === PHASE.CAMERA_TRANSITION || phase === PHASE.PAUSED) return { clips: [] };
  const reason = game.roundIndex ? 'countResult' : 'topResult';
  if (phase === PHASE.CORRECT_FEEDBACK) {
    const praise = { faces: ['nice', reason], grid: ['correctGrid'], choice: ['correctShape'], xray: ['correctStack'] };
    return button('next', ...praise[question.type], 'next');
  }
  if (phase === PHASE.INCORRECT_FEEDBACK) {
    const error = game.errors[0]?.type;
    return button('retry', question.quiz ? reason : error === 'color' ? 'colorError' : error, 'again');
  }
  if (question.type === 'faces') {
    if (game.faceStep < 2) {
      const side = game.faceStep === 1;
      const cube = game.cubes.reduce((a, b) => a.y >= b.y ? a : b);
      return {
        cube, side, target: state.hasWorld ? null : action('face-alt') + `[data-face="${side ? 'front' : 'top'}"]`,
        clips: [side ? (help ? 'sideHint' : 'side') : help ? 'topHint' : 'top'],
      };
    }
    return { group: '.quiz .answer', clips: [game.roundIndex ? (help ? 'hintCount' : 'pickCount') : help ? 'hintColor' : 'pickColor'] };
  }
  if (question.type === 'grid') return game.hasDiscovered ? paintGuide(game, state, help) : button('fly', 'fly');
  if (question.type === 'sandbox') return buildGuide(game, state, help);
  if (question.type === 'xray' && game.hasDiscovered && phase !== PHASE.CHOOSING_ANSWER) {
    if (game.canVerify) {
      const count = game.inspection?.column.length;
      return count > 1 ? button('verify', count === 3 ? 'three' : 'two', 'check') : button('verify', 'check');
    }
    if (!game.xray) return button('xray', 'eyes');
    const column = getColumns(game.cubes).find(({ hidden }) => hidden.length);
    return {
      target: cell('inspect-cell', column.z - game.bounds.minZ, column.x - game.bounds.minX),
      clips: [game.inspection && state.focus ? 'single' : 'findStack'],
    };
  }
  const advanced = game.level.id >= 4;
  return { group: '.choice', clips: [advanced ? (help ? 'hintTower' : 'pickTower') : help ? 'hintShape' : 'pickShape'] };
}

export function createGuide(nodes, game, getWorld, getState, audio) {
  const { finger } = nodes;
  let frame, timer, current, previous = '';
  let lastClips = [];
  const center = (node) => {
    const r = node.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  function clear() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    finger.hidden = true;
    nodes.beacon.hidden = true;
    nodes.beacon.classList.remove('travel');
    nodes.game.querySelectorAll('.invited').forEach((node) => node.classList.remove('invited'));
    nodes.game.removeAttribute('data-point');
    current = null;
  }

  function place() {
    if (!current) return;
    const { target, cube, side, pair } = current;
    const world = getWorld();
    const element = target && nodes.game.querySelector(target);
    const point = element ? center(element) : cube && world?.guidePoint(cube, side);
    if (point) {
      finger.hidden = false;
      const buttonEdge = element?.closest('#instructions') && element.clientWidth > 90;
      finger.style.left = (buttonEdge ? element.getBoundingClientRect().right - 12 : point.x) + 'px';
      finger.style.top = (point.y + (buttonEdge ? 12 : 0)) + 'px';
      finger.classList.toggle('reverse', point.y > innerHeight - 42 || point.x > innerWidth - 40);
      finger.classList.toggle('small', Boolean(element));
    }
    if (pair && world && game.view === 'TOP') {
      const source = world.guidePoint(pair, false);
      nodes.beacon.hidden = false;
      nodes.beacon.style.left = source.x + 'px';
      nodes.beacon.style.top = source.y + 'px';
      const end = center(nodes.game.querySelector(current.destination));
      nodes.beacon.style.setProperty('--shift-x', (end.x - source.x) + 'px');
      nodes.beacon.style.setProperty('--shift-y', (end.y - source.y) + 'px');
      nodes.beacon.dataset.color = pair.topColor;
      nodes.beacon.classList.add('travel');
    } else nodes.beacon.hidden = true;
    if (world?.getPose().transitioning) frame = requestAnimationFrame(place);
  }

  function update({ help = false, speak = false, clips } = {}) {
    clear();
    if (nodes.game.hidden || document.hidden) return;
    current = guideFor(game, getState(), help);
    const { group, target, cube, side } = current;
    const identity = [game.question.id, game.phase, ...current.clips].join('/');
    if (identity !== previous || speak || clips) {
      previous = identity;
      lastClips = clips ?? current.clips;
      audio.speak(...lastClips);
    }
    if (!current.clips.length) return;
    if (cube) {
      nodes.game.dataset.point = side ? 'side' : 'top';
      nodes.game.dataset.paint = side ? cube.sideColor : cube.topColor;
    }
    if (group || target) {
      nodes.game.querySelectorAll(group || target).forEach((node) => node.classList.add('invited'));
    }
    finger.classList.toggle('later', [PHASE.CORRECT_FEEDBACK, PHASE.INCORRECT_FEEDBACK].includes(game.phase));
    frame = requestAnimationFrame(place);
    if (!help && game.question.type !== 'sandbox' && ![PHASE.CORRECT_FEEDBACK, PHASE.INCORRECT_FEEDBACK].includes(game.phase)) {
      timer = setTimeout(() => {
        if (!audio.speaking && !document.hidden) update({ help: true, speak: true });
      }, 10500);
    }
  }

  function reposition() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(place);
  }
  const observer = new ResizeObserver(reposition);
  observer.observe(nodes.workspace);
  window.addEventListener('scroll', reposition, true);
  window.addEventListener('resize', reposition);
  return {
    update, reposition,
    replay() { audio.speak(...lastClips); },
    reset() {
      clear();
      previous = '';
      lastClips = [];
    },
    dispose() {
      clear();
      observer.disconnect();
      window.removeEventListener('scroll', reposition, true);
      window.removeEventListener('resize', reposition);
    },
  };
}
