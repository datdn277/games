import '@fontsource-variable/baloo-2';
import '@fontsource-variable/nunito';
import './styles.css';
import { createGuide } from './guide.js';
import { playStory } from './story.js';
import { createAudio } from './audio.js';
import { COLORS, Game, LEVELS, PHASE, VIEW } from './game.js';
import { patterns, matchesPattern } from './patterns.js';
import { icon } from './icons.js';
import { createUI } from './ui.js';
import { createWorld } from './world.js';

const nodes = Object.fromEntries([...document.querySelectorAll('[id]')].map((node) => [node.id, node]));
const app = nodes.app;
const canvas = nodes.studio;
const progressKey = 'look-from-above:progress:v1';
const buildKey = 'look-from-above:build:v1';
const soundKey = 'look-from-above:sound';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function load(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const game = new Game(load(progressKey), load(buildKey));
const ui = createUI(nodes, game);
let sound = load(soundKey) !== false;
const audio = createAudio(sound, (active) => app.classList.toggle('speaking', active));
const storyKey = 'look-from-above:story:v1';
let story;
let storyLevel;
const guide = createGuide(nodes, game, () => world, state, audio);
let world;
let screen = '';
let elevation = 0;
let focus = null;
let brush = COLORS.WHITE;
let colorPicked = false;
let buildMode = 'add';
let notice = '';
let pattern = null;
let matched = false;
let gesture = null;
let flight = null;

for (const element of app.querySelectorAll('[data-icon]')) element.innerHTML = icon(element.dataset.icon);
nodes.collection.hidden = !import.meta.env.PROD || !/\/look-from-above\/static(?:\/|$)/.test(location.pathname);

function announce(text) {
  if (!text) return;
  nodes.announcement.textContent = text;
}

function pauseEffects() {
  const paused = document.hidden || game.phase === PHASE.PAUSED || story?.paused === true;
  world?.setPaused(paused || !['game', 'story'].includes(screen));
  audio.setPaused(paused);
}

function openScreen(name) {
  if (screen === name) return;
  screen = name;
  nodes.watch.hidden = name !== 'menu';
  for (const section of ['menu', 'levels', 'game', 'story']) nodes[section].hidden = section !== name;
  if (name === 'story') nodes.theater.prepend(nodes['stage-frame']);
  if (name === 'game') nodes['model-card'].prepend(nodes['stage-frame']);
  if ((name === 'game' || name === 'story') && !world) {
    try {
      world = createWorld(canvas, { reducedMotion });
    } catch {
      nodes['webgl-note'].hidden = false;
    }
  }
  window.scrollTo(0, 0);
  pauseEffects();
}

function state() {
  return { elevation, focus, pattern, matched, colorPicked, color: brush, buildMode, notice, hasWorld: Boolean(world) };
}

function sceneEffects() {
  if (!world || screen !== 'game') return;
  const discovering = game.view === VIEW.TOP && game.hasDiscovered;
  const selected = game.inspection;
  world.setXRay(game.xray, game.xray && focus ? focus : null);
  world.setGrid(true);
  const inspecting = (game.question.type !== 'faces' || game.hasDiscovered) && selected && focus && selected.cube.x === focus.x && selected.cube.z === focus.z;
  world.setHighlights({
    id: inspecting && !discovering ? selected.cube.id : undefined,
    face: inspecting && !discovering ? selected.face : 'top',
    visibleTops: discovering && !game.xray && [PHASE.TOP_VIEW_EXPLORATION, PHASE.BUILDING_2D].includes(game.phase),
    hidden: game.xray,
    cell: game.question.type === 'faces' && !game.hasDiscovered ? null : focus,
  });
}

function render(options) {
  if (game.phase === PHASE.MAIN_MENU) openScreen('menu');
  else if (game.phase === PHASE.LEVEL_SELECT) {
    openScreen('levels');
    ui.renderLevels();
  } else {
    openScreen('game');
    sceneEffects();
    ui.renderGame(state());
    guide.update(options);
  }
  ui.renderHeader(sound, screen === 'game');
}

function focusControl(action, match = '') {
  app.querySelector(`[data-action="${action}"]${match}:not([hidden])`)?.focus({ preventScroll: true });
}

function cancelFlight() {
  flight = null;
  world?.cancelTransition();
}

function clearUI() {
  story?.stop();
  story = null;
  guide.reset();
  cancelFlight();
  pattern = null;
  matched = false;
  elevation = 0;
  focus = null;
  brush = COLORS.WHITE;
  colorPicked = false;
  buildMode = 'add';
  notice = '';
  gesture = null;
  audio.stopSpeech();
}

function loadRound() {
  openScreen('game');
  world?.setBoard(game.cubes, { bounds: game.bounds });
  world?.setView(VIEW.ISOMETRIC, { immediate: true });
  render();
}

function resumeLevel() {
  return LEVELS.find(({ id }) => !game.progress.levels[id].finished)?.id ?? 1;
}

function finishStory() {
  save(storyKey, true);
  startLevel(storyLevel);
}

function watch(id) {
  clearUI();
  storyLevel = id;
  openScreen('story');
  if (!world) return startLevel(id);
  pauseEffects();
  story = playStory(nodes, world, audio, reducedMotion, finishStory);
  pauseEffects();
  nodes.transport.focus({ preventScroll: true });
}

function startLevel(id) {
  if (!game.startLevel(id)) return;
  clearUI();
  game.begin();
  loadRound();
  announce(nodes.prompt.textContent);
  nodes.prompt.focus({ preventScroll: true });
}

function incline() {
  if (!game.canInspect) return;
  game.showIncline();
  elevation = 0;
  world?.setView(VIEW.ISOMETRIC);
  render({ clips: ['viewSide'] });
}

function fly() {
  const token = game.startFlight();
  if (token === null) return;
  const first = !game.hasDiscovered;
  flight = token;
  focus = null;
  notice = '';
  audio.play('flying');
  render();
  const onDone = () => {
    if (flight !== token || !game.finishFlight(token)) return;
    flight = null;
    elevation = 100;
    if (first && game.question.type === 'grid') game.beginDrawing();
    if (first && game.question.type !== 'grid' && game.canVerify) {
      verify();
      return;
    }
    audio.play('reveal');
    render(game.question.type === 'sandbox' ? { clips: ['viewTop'] } : undefined);
    announce(nodes.prompt.textContent);
    nodes.prompt.focus({ preventScroll: true });
  };
  if (world) world.setView(VIEW.TOP, { onDone });
  else onDone();
}

function orbit(horizontal, vertical = 0) {
  if (!world || !game.canInspect) return;
  if (game.view === VIEW.TOP) {
    game.setView(VIEW.FREE_ORBIT);
    world.setView(VIEW.FREE_ORBIT, { immediate: true });
  }
  const allowedVertical = game.canFly || game.hasDiscovered ? vertical : 0;
  if (!world.orbit(horizontal, allowedVertical)) return;
  game.setView(VIEW.FREE_ORBIT);
  elevation = Math.round(world.getPose().elevation * 100);
  sceneEffects();
  ui.renderCamera(state());
  guide.reposition();
}

function changeElevation() {
  if (!game.canInspect || (!game.hasDiscovered && game.question.type !== 'sandbox')) return;
  elevation = Number(nodes.tilt.value);
  if (elevation === 100) {
    fly();
    return;
  }
  game.setView(elevation ? VIEW.FREE_ORBIT : VIEW.ISOMETRIC);
  world.setElevation(elevation / 100);
  sceneEffects();
  ui.renderCamera(state());
  guide.reposition();
}

function toggleXRay() {
  if (!game.toggleXRay()) return;
  game.cancelMove();
  if (game.xray && game.view === VIEW.TOP) {
    game.showIncline();
    elevation = 0;
    world?.setView(VIEW.ISOMETRIC);
  }
  notice = '';
  focus = null;
  audio.play('reveal');
  render({ speak: true });
  announce(game.xray ? 'Chạm một chồng khối để tìm tầng đang bị che.' : 'Chỉ còn thấy các mặt trên cao nhất khi nhìn từ trên.');
}

function inspect(id, face) {
  const step = game.faceStep;
  if (!game.inspect(id, face)) return;
  const { cube } = game.inspection;
  focus = { x: cube.x, z: cube.z };
  notice = game.feedback;
  if (game.faceStep !== step) {
    focus = null;
    notice = '';
  }
  audio.play('select');
  save(progressKey, game.progress);
  if (game.question.quiz && step === game.faceStep && step < 2) render({ help: true, speak: true });
  else if (game.xray && game.question.type === 'sandbox') {
    render({ clips: [game.inspection.column.length === 3 ? 'three' : game.inspection.column.length === 2 ? 'two' : 'single'] });
  } else render({ speak: game.xray });
  announce(notice || game.prompt);
  if (step !== game.faceStep && game.faceStep === 2) focusControl('predict');
}

function inspectCell(x, z) {
  const cube = game.cubes.filter((item) => item.x === x && item.z === z).reduce(
    (top, item) => top && top.y > item.y ? top : item, null);
  if (cube) inspect(cube.id, 'top');
  else if (game.canInspect) {
    focus = { x, z };
    notice = 'Ô này trống vì không có khối nào ở đó.';
    render({ clips: ['empty'] });
    announce(notice);
  }
}

function commitBuild(clips) {
  if (pattern) {
    const complete = matchesPattern(game.projection, pattern);
    if (complete && !matched) {
      audio.play('correct');
      world?.react('happy');
      clips = ['matched'];
    }
    matched = complete;
  }
  world?.setBoard(game.cubes, { bounds: game.bounds });
  save(buildKey, game.build);
  render({ clips });
}

function edit(x, z) {
  if (game.phase !== PHASE.BUILDING_3D) return;
  if (game.xray) {
    inspectCell(x, z);
    return;
  }
  const source = game.moveSource;
  if (!game.edit(buildMode, x, z, brush)) {
    notice = buildMode === 'add' ? 'Cột này đã cao nhất rồi. Bé chọn ô khác nhé!' :
      buildMode === 'move' ? 'Chọn một cột có khối, rồi chọn ô đích còn chỗ.' : 'Bé chọn một ô có khối nhé!';
    render({ clips: [buildMode === 'add' ? 'full' : 'occupied'] });
    announce(notice);
    return;
  }
  focus = { x, z };
  if (buildMode === 'move' && game.moveSource && !source) {
    notice = 'Đã chọn khối. Bây giờ chạm vào ô đích.';
    audio.play('select');
    render({ clips: ['destination'] });
    announce(notice);
    return;
  }
  const stack = game.cubes.filter((cube) => cube.x === x && cube.z === z);
  notice = !pattern && stack.length > 1 ? `${stack.length} tầng, vẫn chỉ một ô! Bé nhìn màu của khối trên cùng nhé.` : '';
  audio.play('place');
  commitBuild(notice ? [stack.length === 3 ? 'three' : 'two'] : undefined);
}

function verify() {
  const result = game.verify();
  if (result === null) return;
  focus = null;
  notice = '';
  save(progressKey, game.progress);
  render();
  if (result) {
    world?.react('happy');
    audio.play('correct');
    announce(`Giỏi lắm! ${game.feedback}`);
    focusControl('next');
  } else {
    audio.play('retry');
    announce(game.feedback);
    focusControl('retry');
  }
}

function next() {
  if (!game.next()) return;
  clearUI();
  if (game.phase === PHASE.LEVEL_COMPLETE) {
    audio.play('level');
    game.next();
  }
  if (game.phase === PHASE.TUTORIAL) game.begin();
  loadRound();
  announce(nodes.prompt.textContent);
  nodes.prompt.focus({ preventScroll: true });
}

function reset() {
  if (!game.reset()) return;
  clearUI();
  loadRound();
  pauseEffects();
  announce(nodes.prompt.textContent);
  nodes.prompt.focus({ preventScroll: true });
}

function pause() {
  if (game.phase === PHASE.PAUSED) {
    if (!game.resume()) return;
  } else if (!game.pause()) return;
  gesture = null;
  pauseEffects();
  render();
  if (game.phase === PHASE.PAUSED) nodes.instructions.querySelector('[data-action="pause"]')?.focus();
  else nodes.pause.focus({ preventScroll: true });
}

const cellCoords = ({ row, col }) => ({
  x: Number(col) + game.bounds.minX, z: Number(row) + game.bounds.minZ,
});
const attrCell = ({ row, col }) => `[data-row="${row}"][data-col="${col}"]`;

const actions = {
  home: () => {
    clearUI();
    game.openMenu();
    render();
    audio.speak('menu');
    nodes.title.focus({ preventScroll: true });
  },
  levels: () => {
    clearUI();
    game.openLevels();
    render();
    audio.speak('levels');
    nodes['levels-title'].focus({ preventScroll: true });
  },
  start: () => load(storyKey) ? startLevel(resumeLevel()) : watch(resumeLevel()),
  watch: () => watch(screen === 'story' ? storyLevel : 1),
  transport: () => { story.toggle(); pauseEffects(); },
  skip: finishStory,
  level: ({ level }) => startLevel(Number(level)),
  incline,
  predict: ({ index }) => {
    if (game.predictFace(Number(index))) fly();
  },
  fly: () => fly(),
  rotate: () => orbit(Math.PI / 4),
  'face-alt': ({ face }) => { if (game.cubes[0]) inspect(game.cubes[0].id, face); },
  xray: toggleXRay,
  choose: ({ index }) => {
    if (!game.choose(Number(index))) return;
    notice = '';
    audio.play('select');
    if (game.hasDiscovered) verify();
    else fly();
  },
  color: ({ color }) => {
    brush = color || null;
    colorPicked = true;
    if (game.question.type === 'sandbox' && !['add', 'color'].includes(buildMode)) {
      game.cancelMove();
      buildMode = 'add';
    }
    notice = '';
    audio.play('click');
    render(game.question.type === 'grid' ? { help: true } : undefined);
    focusControl('color', `[data-color="${color}"]`);
  },
  paint: (cell) => {
    if (!game.paint(Number(cell.row), Number(cell.col), brush)) return;
    focus = cellCoords(cell);
    notice = '';
    audio.play('place');
    render({ help: game.errors.length > 0 });
    focusControl('paint', attrCell(cell));
  },
  clear: () => {
    if (!game.clearDrawing()) return;
    colorPicked = false;
    focus = null;
    notice = '';
    render();
    focusControl('paint');
  },
  'inspect-cell': (cell) => {
    const { x, z } = cellCoords(cell);
    inspectCell(x, z);
    focusControl('inspect-cell', attrCell(cell));
  },
  'build-cell': (cell) => {
    const { x, z } = cellCoords(cell);
    edit(x, z);
    focusControl('build-cell', attrCell(cell));
  },
  'build-mode': ({ mode }) => {
    game.cancelMove();
    buildMode = mode;
    notice = '';
    render({ speak: true });
    focusControl('build-mode', `[data-mode="${mode}"]`);
  },
  'clear-build': () => {
    if (!game.clearBuild()) return;
    notice = 'Bàn đã trống. Bé có thể bấm Hoàn tác để lấy lại.';
    focus = null;
    commitBuild(['clear']);
  },
  undo: () => {
    if (!game.undo()) return;
    focus = null;
    notice = 'Đã hoàn tác bước vừa rồi.';
    commitBuild(['undo']);
  },
  pattern: () => {
    pattern = patterns[patterns.indexOf(pattern) + 1] ?? null;
    matched = Boolean(pattern && matchesPattern(game.projection, pattern));
    game.cancelMove();
    buildMode = 'add';
    focus = null;
    notice = '';
    render();
    audio.play('click');
    announce(nodes.prompt.textContent);
    focusControl('pattern');
  },
  save: () => {
    const saved = save(buildKey, game.build);
    notice = saved ? 'Đã lưu công trình trên thiết bị này.' : 'Thiết bị chưa lưu được công trình.';
    audio.play('click');
    render({ clips: [saved ? 'saved' : 'unsaved'] });
    announce(notice);
  },
  verify,
  retry: () => {
    if (!game.retry()) return;
    notice = '';
    focus = null;
    save(progressKey, game.progress);
    render({ help: game.question.type === 'grid' });
    if (game.question.type === 'faces') {
      elevation = 0;
      world?.setView(VIEW.ISOMETRIC);
      focusControl('predict');
    } else focusControl(game.question.type === 'grid' ? 'paint' : 'choose');
    announce(nodes.prompt.textContent);
  },
  next,
  reset,
  pause,
  listen: () => {
    if (!sound) actions.sound();
    else guide.replay();
  },
  hint: () => {
    if (!game.useHint()) return;
    notice = '';
    save(progressKey, game.progress);
    audio.play('click');
    render({ help: true, speak: true });
    announce(game.hint);
  },
  sound: () => {
    sound = !sound;
    save(soundKey, sound);
    audio.setEnabled(sound);
    ui.renderHeader(sound, screen === 'game');
    if (sound) {
      if (story) story.unmute();
      else if (screen === 'game') guide.replay();
      else audio.speak(screen);
    }
  },
};

function click(event) {
  const button = event.target.closest('[data-action]');
  if (!button || button.disabled) return;
  audio.unlock();
  actions[button.dataset.action]?.(button.dataset);
}

function pointDown(event) {
  if (!game.canInspect || !world || event.button !== 0 || !event.isPrimary) return;
  gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, drag: false };
  canvas.setPointerCapture(event.pointerId);
}

function pointMove(event) {
  if (!gesture || gesture.id !== event.pointerId) return;
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  if (!gesture.drag && Math.hypot(dx, dy) < 7) return;
  gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, drag: true };
  orbit(-dx * .011, dy * .008);
}

function pointUp(event) {
  if (!gesture || gesture.id !== event.pointerId) return;
  const { drag } = gesture;
  gesture = null;
  if (drag || !game.canInspect) return;
  const hit = world?.hit(event.clientX, event.clientY);
  if (!hit) return;
  audio.unlock();
  if (game.phase === PHASE.BUILDING_3D) edit(hit.x, hit.z);
  else if (hit.id) inspect(hit.id, hit.face);
  else if (game.hasDiscovered) inspectCell(hit.x, hit.z);
}

function cancelPointer() { gesture = null; }

function contextLost() {
  world?.dispose();
  world = null;
  nodes['webgl-note'].hidden = false;
  if (story) {
    finishStory();
    return;
  }
  if (game.phase === PHASE.PAUSED && game.phaseBeforePause === PHASE.CAMERA_TRANSITION) reset();
  else if (flight !== null && game.finishFlight(flight)) {
    flight = null;
    elevation = 100;
    if (game.question.type === 'grid') game.beginDrawing();
    else if (game.canVerify) verify();
  }
  render();
}

function teardown(event) {
  if (event.persisted) return;
  nodes.tilt.removeEventListener('input', changeElevation);
  guide.dispose();
  story?.stop();
  app.removeEventListener('click', click);
  canvas.removeEventListener('pointerdown', pointDown);
  canvas.removeEventListener('pointermove', pointMove);
  canvas.removeEventListener('pointerup', pointUp);
  canvas.removeEventListener('pointercancel', cancelPointer);
  canvas.removeEventListener('webglcontextlost', contextLost);
  document.removeEventListener('visibilitychange', pauseEffects);
  world?.dispose();
  audio.dispose();
}

nodes.tilt.addEventListener('input', changeElevation);
app.addEventListener('click', click);
canvas.addEventListener('pointerdown', pointDown);
canvas.addEventListener('pointermove', pointMove);
canvas.addEventListener('pointerup', pointUp);
canvas.addEventListener('pointercancel', cancelPointer);
canvas.addEventListener('webglcontextlost', contextLost);
document.addEventListener('visibilitychange', pauseEffects);
window.addEventListener('pagehide', teardown);
render();
