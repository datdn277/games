// The demonstration borrows the board, leaving the child's choices and stars intact.
function playIntro({ draw, tell, play, firstY, tilt, spacing, reduced, sound }, finish) {
  const $ = (selector) => document.querySelector(selector);
  const { slots, depths, sheets } = Layers.levels[0];
  const colors = depths.map((depth) => sheets[depth].color);
  const root = $("main");
  const ray = $("#ray");
  const cards = $("#discoveries");
  const pause = $("#pause");
  const skip = $("#skip");
  const timeline = $("#timeline div");
  const voice = $("#narration");
  root.classList.add("teaching");
  $("#tutorial").hidden = false;
  $(".model").inert = true;
  cards.innerHTML = slots
    .map(({ x, d }, i) => {
      const [, , fill, , , edge] = Layers.palette[colors[i]];
      return `<div style="--paint:${fill};--edge:${edge}">
      <svg viewBox="${x - 61} -60 122 120">
        <path d="${d}" stroke-linejoin="round" stroke-width="4"/>
      </svg><strong>?</strong></div>`;
    })
    .join("");

  // Cue positions in intro-vi.wav, in milliseconds.
  const pink = 5600,
    diamond = 8300,
    green = 10800,
    summary = 14800,
    stack = 18000,
    overhead = 20200;
  const phases = [
    [0, "Nhìn qua hai lỗ tam giác nhé!"],
    [2700, "Tấm xanh cũng có hai lỗ ngay bên dưới."],
    [pink, "Bé nhìn xuyên xuống tận tấm hồng!", [659, 784]],
    [diamond, "Còn lỗ hình thoi thì sao?"],
    [green, "Tấm xanh không có lỗ ở giữa, nên che mất tấm hồng!", [740, 880]],
    [summary, "Hai tam giác hồng, một hình thoi xanh!"],
    [stack, "Mình xếp chồng lên nhé!"],
    [overhead, "Mắt bé thấy màu đầu tiên gặp được.", [523, 659, 784]],
    [22900, "Bé chạm vào hình giống thế này nhé!"],
  ];
  const total = 25800;
  const clamp = (t) => Math.max(0, Math.min(1, t));
  const ease = (t) => (1 - Math.cos(Math.PI * t)) / 2;
  let elapsed, last, phase, paused, frameId;
  function between(a, b) {
    return reduced.matches ? Number(elapsed >= b) : ease(clamp((elapsed - a) / (b - a)));
  }

  // Both triangles share one clock so that their rays remain parallel.
  function makeRay(i) {
    const { x, d } = slots[i];
    const endY = firstY + depths[i] * spacing;
    const fill = Layers.palette[colors[i]][2];
    const plane = (y) => `translate(0 ${y}) scale(1 ${tilt})`;
    ray.insertAdjacentHTML(
      "beforeend",
      `
      <g stroke-linejoin="round" stroke-linecap="round" fill="none">
        <path d="M${x - 11} 55l11 8 11 -8m-22 14 11 8 11 -8" stroke="#8effff" stroke-width="6"/>
        <g transform="translate(${x} 0)">
          <line y1="86" stroke="#252061" stroke-width="10" opacity=".58"/>
          <line y1="86" stroke="white" stroke-width="4"/>
        </g>
        <path d="${d}" transform="${plane(firstY)}" stroke="white" stroke-width="7"/>
        <path d="${d}" transform="${plane(firstY + spacing)}" stroke="#fff" stroke-width="7"/>
        <circle cx="${x}" r="9" fill="white" stroke="#45efff" stroke-width="4"/>
        <path d="${d}" stroke="#fff" fill="${fill}" stroke-width="6"/>
      </g>`,
    );
    const group = ray.lastElementChild;
    const [arrow, line, top, middle, dot, spot] = group.children;
    const card = cards.children[i];
    const triangle = depths[i] === 2;
    return () => {
      const active = triangle ? elapsed < diamond : elapsed >= diamond;
      const hit = triangle ? pink : green;
      const reached = elapsed >= hit;
      const shown = elapsed >= hit + 1450;
      const first = triangle ? 900 : 8850;
      const y =
        86 +
        (firstY - 86) * between(first, first + 850) +
        spacing * (triangle ? between(1900, 2900) + between(4550, pink) : between(9850, green));
      const back = between(hit + 550, hit + 1450);
      const trace = active || elapsed >= summary;
      group.style.opacity = trace || reached ? 1 : 0;
      arrow.style.opacity = line.style.opacity = top.style.opacity = trace ? 1 : 0;
      for (const stroke of line.children) stroke.setAttribute("y2", y);
      middle.style.opacity = triangle && trace && elapsed >= 2900 ? 1 : 0;
      dot.setAttribute("cy", y);
      dot.style.opacity = trace && (!reached || back > 0) ? 1 : 0;
      spot.style.opacity = reached ? 1 : 0;
      spot.setAttribute("transform", plane(endY - (endY - firstY) * back));
      card.classList.toggle("looking", active && !shown);
      if (shown !== card.classList.contains("found")) {
        card.classList.toggle("found", shown);
        card.querySelector("strong").textContent = shown ? (triangle ? "Hồng" : "Xanh lá") : "?";
      }
    };
  }
  const rays = slots.map((_, i) => makeRay(i));

  function render() {
    const next = phases.findLastIndex(([at]) => at <= elapsed);
    if (next !== phase) {
      phase = next;
      const [, text, notes] = phases[phase];
      tell(text);
      if (notes) play(notes, 0.022);
      skip.textContent = elapsed >= summary ? "Bé tự chơi" : "Bỏ qua";
    }
    timeline.style.transform = `scaleX(${elapsed / total})`;
    if (elapsed < stack) {
      rays.forEach((update) => update());
    } else {
      ray.style.opacity = 1 - between(stack, stack + 300);
      draw(between(stack + 300, overhead) - between(total - 900, total));
    }
  }
  function tick(now) {
    // Follow the actual narration even when the device buffers or drops frames.
    if (sound && !voice.error) elapsed = voice.currentTime * 1000;
    else if (last !== null) elapsed += Math.min(100, now - last);
    last = now;
    if (elapsed >= total) return end();
    render();
    frameId = requestAnimationFrame(tick);
  }
  let request = 0;
  function syncPlayback() {
    const id = ++request;
    cancelAnimationFrame(frameId);
    last = null;
    if (paused || document.hidden) {
      voice.pause();
      return;
    }
    if (sound && !voice.error) {
      voice.currentTime = elapsed / 1000;
      voice.play().catch((error) => {
        if (id !== request || error.name !== "NotAllowedError") return;
        // A gesture is required on some browsers. Keep the first words intact.
        setPaused(true, true);
      });
    } else voice.pause();
    frameId = requestAnimationFrame(tick);
  }
  function setPaused(value, blocked = false) {
    paused = value;
    pause.setAttribute("aria-pressed", paused);
    pause.classList.toggle("ready", blocked);
    pause.querySelector("span").textContent = blocked ? "Nghe hướng dẫn" : paused ? "Xem tiếp" : "Tạm dừng";
    syncPlayback();
  }
  function restart() {
    phase = -1;
    elapsed = 0;
    ray.style.opacity = 1;
    draw(0);
    render();
    setPaused(false);
  }
  function end() {
    request++;
    voice.onended = null;
    voice.pause();
    document.removeEventListener("visibilitychange", syncPlayback);
    cancelAnimationFrame(frameId);
    pause.onclick = skip.onclick = $("#rewind").onclick = null;
    root.classList.remove("teaching");
    $("#tutorial").hidden = true;
    $(".model").inert = false;
    ray.style.opacity = 1;
    finish();
  }
  pause.onclick = () => setPaused(!paused);
  skip.onclick = end;
  $("#rewind").onclick = restart;
  document.addEventListener("visibilitychange", syncPlayback);
  voice.onended = end;
  restart();
  return (enabled) => {
    sound = enabled;
    if (pause.classList.contains("ready")) setPaused(false);
    else syncPlayback();
  };
}
