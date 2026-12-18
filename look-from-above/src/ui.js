import { COLORS, COLOR_LABELS, LEVELS, PHASE, VIEW } from './game.js';
import { icon } from './icons.js';

const letters = ['A', 'B', 'C', 'D'];
const shapes = ['cube', 'grid', 'up', 'layers', 'eyes', 'sparkle'];
const buildModes = [
  ['add', 'Thêm', 'plus'], ['remove', 'Bớt', 'minus'],
  ['color', 'Đổi màu', 'brush'], ['move', 'Chuyển', 'move'],
];
const errorLabels = { position: 'Sai vị trí', color: 'Sai màu', missing: 'Thiếu ô', extra: 'Thừa ô' };
const press = (value) => `aria-pressed="${Boolean(value)}"`;
const line = (text, hint = false) => text ? `<p class="task-line${hint ? ' hint-line' : ''}">${text}</p>` : '';
const buttons = (content) => `<div class="actions">${content}</div>`;
function button(action, label, style = 'secondary', glyph = '', extra = '') {
  return `<button type="button" class="button ${style}" data-action="${action}" ${extra}>${glyph ? icon(glyph) : ''}${label}</button>`;
}

function describe(matrix) {
  return matrix.map((row) => row.map((color) => COLOR_LABELS[color ?? 'empty']).join(', ')).join('. ');
}

function pointIn(bounds, point) {
  return point ? { row: point.z - bounds.minZ, col: point.x - bounds.minX } : null;
}

function projection(matrix, { action, errors = [], focus, source, counts, pattern, mini = false, front = true } = {}) {
  const grid = matrix.map((row, r) => row.map((color, c) => {
    const error = errors.find((item) => item.row === r && item.col === c)?.type;
    const highlighted = focus?.row === r && focus?.col === c;
    const marked = source?.row === r && source?.col === c;
    const count = counts?.[r]?.[c];
    const target = pattern?.rows[r][c] === '#';
    const guide = !pattern || target === Boolean(color) ? '' : target ? 'missing' : 'extra';
    const classes = `class="cell"${guide ? ` data-guide="${guide}"` : ''} data-color="${color ?? ''}"${error ? ` data-error="${error}"` : ''}${highlighted ? ' data-focus' : ''}${marked ? ' data-marked' : ''}`;
    const value = `${count > 1 ? count : ''}`;
    if (action) {
      return `<button type="button" ${classes} data-action="${action}" data-row="${r}" data-col="${c}"
        aria-label="Hàng ${r + 1}, cột ${c + 1}, ${COLOR_LABELS[color ?? 'empty']}${count ? `, ${count} tầng` : ''}${guide === 'missing' ? ', cần đặt khối' : guide === 'extra' ? ', cần để trống' : ''}">${value}</button>`;
    }
    return `<span ${classes}></span>`;
  }).join('')).join('');
  return `<div class="${mini ? 'mini-grid' : 'projection-wrap'}">
    <div class="projection" style="--cols:${matrix[0]?.length ?? 1}" ${action ? 'role="group" aria-label="Lưới ô vuông"' : `role="img" aria-label="${describe(matrix)}"`}>${grid}</div>
    ${front ? `<div class="grid-front" aria-label="Phía trước ở dưới lưới">${icon('up')} Phía trước</div>` : ''}
  </div>`;
}

function palette(current, erase) {
  const colors = erase ? [COLORS.WHITE, COLORS.DARK, null] : Object.values(COLORS);
  return `<div class="palette" aria-label="Màu ô vuông">${colors.map((color) =>
    `<button class="button control" type="button" data-action="color" data-color="${color ?? ''}" ${press(color === current)}>
      ${color ? `<i class="swatch" data-color="${color}" aria-hidden="true"></i>` : icon('erase')}${color ? COLOR_LABELS[color] : 'Tẩy'}</button>`).join('')}</div>`;
}

function choiceCards(question, selected, flying) {
  return `<h2>Chọn một hình</h2><div class="choices">${question.options.map((option, index) =>
    `<button class="choice" type="button" data-action="choose" data-index="${index}" ${press(index === selected)} ${flying ? 'disabled' : ''}
       aria-label="Hình ${letters[index]}: ${describe(option)}">
       <span class="choice-letter" aria-hidden="true">${letters[index]}</span>
       <span aria-hidden="true">${projection(option, { mini: true, front: false })}</span></button>`).join('')}</div>
    <div class="grid-front">${icon('up')} Phía trước</div>`;
}

function comparison(game) {
  const before = game.question.type === 'grid' ? game.drawing : game.question.options?.[game.predictionIndex];
  if (!before) return '';
  const reasons = [...new Set(game.errors.map(({ type }) => type))];
  return `<h2>Cùng so sánh</h2><div class="compare-grid"><article><h3>${icon('grid')} Hình của bé</h3>
    ${projection(before, { errors: game.errors, mini: true })}</article>
    <article><h3>${icon('eyes')} Nhìn từ trên</h3>${projection(game.projection, { mini: true })}</article></div>
    ${reasons.length ? `<div class="legend">${reasons.map((type) => `<span>${errorLabels[type]}</span>`).join('')}</div>` : ''}`;
}

function stackDiagram(game, focus) {
  if (!focus || !game.xray) return '';
  const stack = game.cubes.filter(({ x, z }) => x === focus.x && z === focus.z)
    .sort((a, b) => b.y - a.y);
  if (!stack.length) return '';
  const colors = stack.map(({ topColor }) => COLOR_LABELS[topColor]).join(', ');
  return `<div class="stack" role="img" aria-label="Từ trên xuống có ${colors}. Chỉ thấy màu ${COLOR_LABELS[stack[0].topColor]}.">
    <div>${stack.map(({ topColor }) => `<i class="swatch" data-color="${topColor}"></i>`).join('')}</div>
    ${stack.length} tầng ${icon('next')} <i class="swatch" data-color="${stack[0].topColor}"></i> 1 ô
  </div>`;
}

function counts(game) {
  const matrix = game.projection.map((row) => row.map(() => 0));
  for (const { x, z } of game.cubes) matrix[z - game.bounds.minZ][x - game.bounds.minX]++;
  return matrix;
}

export function createUI(nodes, game) {
  const markup = new WeakMap();

  function fill(node, value) {
    if (markup.get(node) === value) return;
    markup.set(node, value);
    node.innerHTML = value;
  }

  function activity(state) {
    const { question, bounds } = game;
    const phase = game.phase;
    if (phase === PHASE.PAUSED) return '';
    if (question.quiz && game.faceStep === 2 && !game.hasDiscovered) {
      return `<h2>Bé đoán thử nhé!</h2><div class="quiz">${question.quiz.answers.map((answer, index) => {
        const label = COLOR_LABELS[answer] ? `<i class="swatch" data-color="${answer}"></i>${COLOR_LABELS[answer]}` : `<span class="tile-count" aria-hidden="true">${'<i></i>'.repeat(answer)}</span>${answer} ô`;
        return button('predict', label, 'answer', '', `data-index="${index}" ${press(index === game.predictionIndex)}`);
      }).join('')}</div>`;
    }
    if ([PHASE.CORRECT_FEEDBACK, PHASE.INCORRECT_FEEDBACK, PHASE.LEVEL_COMPLETE].includes(phase) && question.type !== 'faces') return comparison(game);
    if (question.type === 'sandbox') {
      const moves = buildModes.map(([value, label, glyph]) =>
        button('build-mode', label, 'control', glyph, `data-mode="${value}" ${press(state.buildMode === value)}`)).join('');
      return `<h2>${game.xray ? 'Tìm tầng bị che' : 'Bản đồ từ trên'}</h2>${game.xray ? '' : palette(state.color, false)}
        ${projection(game.projection, { action: 'build-cell', pattern: game.xray ? null : state.pattern, counts: counts(game), focus: pointIn(bounds, state.focus), source: pointIn(bounds, game.moveSource) })}
        ${game.xray ? stackDiagram(game, state.focus) : `<div class="tool-row modes">${moves}</div>
        <div class="tool-row">${button('undo', 'Hoàn tác', 'control', 'reset', game.canUndo === false ? 'disabled' : '')}
        ${button('clear-build', 'Dọn bàn', 'control', 'erase', !game.build.length ? 'disabled' : '')}
        ${button('pattern', state.pattern ? 'Đổi mẫu' : 'Mẫu', 'control', 'sparkle')}
        ${button('save', 'Lưu', 'control', 'save')}</div>`}`;
    }
    if (question.type === 'grid' && game.hasDiscovered) {
      return `<h2>Bức hình của bé</h2>${palette(state.color, true)}
        ${projection(game.drawing, { action: 'paint', errors: game.errors, focus: pointIn(bounds, state.focus) })}
        <div class="tool-row">${button('clear', 'Xóa hình', 'control', 'erase')}</div>`;
    }
    const choosing = [PHASE.PREDICTING, PHASE.CHOOSING_ANSWER].includes(phase);
    const flying = phase === PHASE.CAMERA_TRANSITION && !game.hasDiscovered;
    if (question.options && (choosing || flying)) return choiceCards(question, game.predictionIndex, flying);
    if (game.hasDiscovered) {
      return `<h2>${game.xray ? 'Số tầng mỗi ô' : 'Nhìn từ trên'}</h2>${projection(game.projection, {
        action: 'inspect-cell',
        focus: pointIn(bounds, state.focus),
        counts: game.xray ? counts(game) : undefined,
      })}${stackDiagram(game, state.focus)}`;
    }
    return '';
  }

  function prompt(state) {
    const { phase, question } = game;
    if (phase === PHASE.PAUSED) return 'Bobo nghỉ một chút nhé!';
    if (phase === PHASE.CAMERA_TRANSITION) return 'Cùng Bobo bay lên nào!';
    if (phase === PHASE.CORRECT_FEEDBACK) return game.roundIndex + 1 === game.roundCount
      ? `Giỏi lắm! Bé đã xong màn ${game.level.id}!` : 'Đúng rồi! Bé giỏi quá!';
    if (phase === PHASE.INCORRECT_FEEDBACK) return 'Cùng nhìn lại nhé!';
    if (question.type === 'grid') return game.hasDiscovered ? 'Tô các ô giống hình nhìn từ trên nhé!' : 'Bay lên xem các ô màu nhé!';
    if (game.xray && game.question.type === 'sandbox') return 'Chạm vào cột để xem từng tầng nhé!';
    if (game.xray) return game.foundHidden ? 'Bé tìm thấy khối bị che rồi!' : 'Chạm vào ô có nhiều tầng nhé!';
    if (question.type === 'xray' && game.hasDiscovered && !game.foundHidden) return 'Bên dưới còn khối nào không?';
    if (state.pattern) return state.matched
      ? `Tuyệt quá! Bé đã xây được hình ${state.pattern.name}!`
      : `Xây hình ${state.pattern.name} từ trên cao nhé!`;
    return game.prompt;
  }

  function instructions(state) {
    const { phase, question } = game;
    if (phase === PHASE.PAUSED) return button('pause', 'Tiếp tục', 'primary', 'play');
    if (phase === PHASE.CAMERA_TRANSITION) return line('Nhìn xem những mặt bên thay đổi thế nào…');
    if (phase === PHASE.CORRECT_FEEDBACK) {
      const last = game.roundIndex + 1 === game.roundCount;
      const next = last ? game.level.id === 5 ? 'Tự xây' : 'Màn tiếp' : 'Câu tiếp';
      return line(game.feedback) + button('next', next, 'primary', 'next');
    }
    if (phase === PHASE.INCORRECT_FEEDBACK) {
      return line(game.feedback) + button('retry', question.type === 'grid' ? 'Sửa hình' : 'Đoán lại', 'primary', 'reset');
    }
    const message = (tip) => line(state.notice || game.hint || tip, Boolean(game.hint));
    const xray = button('xray', game.xray ? 'Xem bình thường' : 'Nhìn xuyên khối', question.type === 'sandbox' ? 'secondary' : 'primary', 'eyes', press(game.xray));
    const verify = button('verify', 'Kiểm tra', 'primary', 'check');
    if (question.type === 'sandbox') {
      const tips = {
        add: 'Chạm ô để xây. Chạm lại để thêm tầng.',
        remove: 'Chạm vào cột để nhấc khối trên cùng.',
        color: 'Chọn màu rồi chạm cột muốn tô.',
        move: game.moveSource ? 'Chạm ô đích để chuyển khối.' : 'Chạm vào khối muốn chuyển.',
      };
      const guide = state.matched
        ? 'Thử xếp cao hơn. Hình từ trên có thay đổi không?'
        : 'Xây vào ô có dấu cộng. Bớt khối ở ô viền đỏ.';
      return message(game.xray ? 'Chạm vào cột để đếm tầng.' : state.pattern ? guide : tips[state.buildMode]) + (game.cubes.length ? xray : '');
    }
    if (question.type === 'faces') {
      const tips = ['Mặt trên nằm ngang như mặt bàn.', 'Mặt bên dựng đứng như bức tường.', 'Chọn một đáp án để bay lên xem nhé!'];
      return message(tips[game.faceStep]) + (game.faceStep < 2
        ? buttons(button('face-alt', 'Mặt trên', 'control', '', 'data-face="top"') +
          button('face-alt', 'Mặt bên', 'control', '', 'data-face="front"')) : '');
    }
    if (question.type === 'grid') {
      return phase === PHASE.BUILDING_2D
        ? message('Chọn màu rồi chạm vào ô nhé!') + verify
        : message('Hãy nhìn xem mặt nào còn thấy khi Bobo bay lên.') + button('fly', 'Bay lên', 'primary', 'up');
    }
    if (question.type === 'xray' && game.hasDiscovered && !game.foundHidden) {
      return message(game.xray ? 'Số trong ô cho biết có mấy tầng.' : 'Dùng mắt thần để tìm khối bị che nhé!') + xray;
    }
    if (game.canVerify) return message(game.feedback) + verify;
    return message('Chạm vào hình con đoán nhé!') +
      (game.canFly ? button('fly', 'Bay lên', 'primary', 'up') : '');
  }

  return {
    renderHeader(sound, inGame) {
      fill(nodes.sound, icon(sound ? 'volume' : 'mute'));
      nodes.sound.setAttribute('aria-pressed', String(sound));
      nodes.sound.setAttribute('aria-label', sound ? 'Tắt âm thanh' : 'Bật âm thanh');
      nodes.sound.title = nodes.sound.getAttribute('aria-label');
      const paused = game.phase === PHASE.PAUSED;
      nodes.pause.hidden = !inGame;
      fill(nodes.pause, icon(paused ? 'play' : 'pause'));
      nodes.pause.setAttribute('aria-label', paused ? 'Tiếp tục chơi' : 'Tạm dừng');
      nodes.pause.title = nodes.pause.getAttribute('aria-label');
      nodes.map.hidden = !inGame;
      fill(nodes.stars, `${icon('star')}${game.progress.stars}`);
      nodes.stars.setAttribute('aria-label', `${game.progress.stars} sao`);
    },
    renderLevels() {
      fill(nodes['level-grid'], LEVELS.map(({ id, title, description }) =>
        `<button class="level-option" type="button" data-action="level" data-level="${id}">
          <span class="level-num" aria-hidden="true">${icon(shapes[id - 1])}</span>
          <span><strong>${id}. ${title}</strong><small>${description}</small></span>
          ${icon(game.progress.levels[id].finished ? 'check' : 'next')}</button>`).join(''));
    },
    renderCamera(state) {
      const tools = nodes['camera-tools'];
      const locked = game.phase === PHASE.CAMERA_TRANSITION;
      const advanced = game.hasDiscovered || game.question.type === 'sandbox';
      tools.hidden = game.phase === PHASE.PAUSED || !state.hasWorld;
      tools.inert = locked;
      nodes.tilt.hidden = !advanced;
      nodes.tilt.value = state.elevation;
      tools.querySelector('[data-action="rotate"]').hidden = advanced;
      tools.querySelector('[data-action="fly"]').hidden = !advanced;
      tools.querySelector('[data-action="fly"]').setAttribute('aria-pressed', game.view === VIEW.TOP);
      tools.querySelector('[data-action="incline"]').setAttribute('aria-pressed', game.view === VIEW.ISOMETRIC);
    },
    renderGame(state) {
      nodes.game.dataset.phase = game.phase;
      nodes.game.classList.toggle('no-model', !state.hasWorld);
      nodes.game.dataset.type = game.question.type;
      nodes['question-level'].textContent = `Màn ${game.level.id} · ${game.level.title}`;
      nodes.prompt.textContent = prompt(state);
      const progress = nodes['round-progress'];
      progress.hidden = game.roundCount < 2;
      progress.setAttribute('aria-label', `Câu ${game.roundIndex + 1} trên ${game.roundCount}`);
      fill(progress, Array.from({ length: game.roundCount }, (_, index) => {
        const complete = index < game.roundIndex || (index === game.roundIndex && game.phase === PHASE.CORRECT_FEEDBACK);
        return `<span data-state="${complete ? 'done' : index === game.roundIndex ? 'current' : 'later'}" aria-hidden="true">${complete ? icon('check') : ''}</span>`;
      }).join(''));
      const panel = activity(state);
      nodes.activity.hidden = !panel;
      nodes.activity.inert = [PHASE.PAUSED, PHASE.CAMERA_TRANSITION].includes(game.phase);
      nodes.workspace.toggleAttribute('data-panel', Boolean(panel));
      fill(nodes['activity-content'], panel);
      fill(nodes.instructions, instructions(state));
      nodes.tools.hidden = [PHASE.CAMERA_TRANSITION, PHASE.CORRECT_FEEDBACK, PHASE.INCORRECT_FEEDBACK, PHASE.PAUSED].includes(game.phase);
      nodes.tools.querySelector('[data-action="reset"]').hidden = game.question.type === 'sandbox';

      this.renderCamera(state);
    },
  };
}
