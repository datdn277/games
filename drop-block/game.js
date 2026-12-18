(() => {
  const levels = [
    ["hook", "wave", "step"],
    ["key", "crank", "bridge"],
    ["tower", "fork", "crown"],
    ["lightning", "wave", "fin", "stepFlip"],
    ["rail", "towerFlip", "crownFlip", "fork"],
    ["keyFlip", "hookFlip", "step", "bridgeFlip"],
    ["hook", "hookFlip", "key", "keyFlip"],
    ["tower", "towerFlip", "crown", "crownFlip"],
    ["step", "stepFlip", "rail", "railFlip", "crank", "crankFlip"],
    ["lightning", "lightningFlip", "fin", "finFlip", "wave", "waveFlip"],
    ["bridge", "bridgeFlip", "key", "keyFlip", "hook", "hookFlip"],
    ["tower", "towerFlip", "fork", "forkFlip", "crown", "crownFlip"],
  ];
  const $ = (sel) => document.querySelector(sel);
  const main = $("main"),
    boxes = $("#boxes"),
    pieces = $("#pieces"),
    effects = $("#effects");
  const victory = $("#victory"),
    menu = $("#menu");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const completed = new Set();
  const rotationStart = 6; // Zero-based index of the first level with rotation.

  function requiresRotation() {
    return level >= rotationStart;
  }

  function instruct(feedback) {
    const instruction = requiresRotation()
      ? "Chạm để xoay, kéo vào đúng hộp nhé!"
      : "Kéo khối hình vào đúng chiếc hộp nhé!";
    $("#instruction").textContent = feedback || instruction;
    $("#instruction").classList.toggle("feedback", Boolean(feedback));
  }
  let level,
    round = 0,
    score,
    selected,
    drag,
    hintTimer,
    finishTimer,
    busy;
  let context,
    sound = true;
  const shuffle = (list) => {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const star = '<svg class="star" viewBox="0 0 50 50" aria-hidden="true"><use href="#star"/></svg>';

  function play(notes, spacing = 0.09) {
    if (!sound || !window.AudioContext) return;
    context ??= new AudioContext();
    if (context.state === "suspended") context.resume();
    notes.forEach((frequency, i) => {
      const oscillator = context.createOscillator(),
        gain = context.createGain();
      const t = context.currentTime + i * spacing;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, t);
      oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.04, t + 0.1);
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.14, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(t);
      oscillator.stop(t + 0.45);
    });
  }

  function start(index) {
    cancelDrag();
    clearHint();
    clearTimeout(finishTimer);
    round++;
    level = index;
    busy = false;
    score = 0;
    selected = null;
    menu.close();
    victory.close();
    effects.replaceChildren();
    instruct();
    const shapes = levels[level];
    const count = shapes.length;
    main.dataset.count = count;
    main.style.setProperty("--count", count);
    $("#level").textContent = "Màn " + (level + 1);
    $("#stars").innerHTML = star.repeat(count);
    $("#stars").setAttribute("aria-label", `0 trên ${count} sao`);
    $("#message").textContent = `Màn ${level + 1}. ${$("#instruction").textContent}`;
    boxes.replaceChildren();
    pieces.replaceChildren();
    const targets = round === 1 ? shapes : shuffle(shapes);
    const choices = round === 1 ? [shapes[1], shapes[2], shapes[0]] : shuffle(shapes);
    // Each outline has four distinct orientations. Start every rotation puzzle
    // one, two or three quarter turns away from its matching cutout.
    const angles = new Map(targets.map((name) => [name, round === 1 ? 0 : Math.floor(Math.random() * 4)]));
    const offsets = shuffle([1, 2, 3]);
    if (choices.every((name, i) => name === targets[i])) choices.push(choices.shift());
    targets.forEach((name) => {
      const box = document.createElement("button");
      box.className = "box";
      box.dataset.name = name;
      box.setAttribute("aria-label", "Hộp hình " + Toys.label(name));
      box.dataset.turns = angles.get(name);
      box.innerHTML = Toys.box(name, angles.get(name));
      boxes.append(box);
    });
    choices.forEach((name, i) => {
      const piece = document.createElement("button");
      piece.className = "piece";
      piece.dataset.name = name;
      piece.dataset.color = (i + level) % 6;
      piece.dataset.turns = (angles.get(name) + (requiresRotation() ? offsets[i % 3] : 0)) % 4;
      piece.setAttribute(
        "aria-label",
        "Khối hình " + Toys.label(name) + (requiresRotation() ? ". Chạm để xoay 90 độ" : ""),
      );
      piece.setAttribute("aria-pressed", "false");
      piece.innerHTML = Toys.block(name, piece.dataset.color, piece.dataset.turns);
      if (requiresRotation())
        piece.insertAdjacentHTML(
          "beforeend",
          '<span class="turn-mark" aria-hidden="true"><svg viewBox="0 0 36 36"><use href="#turn"/></svg></span>',
        );
      pieces.append(piece);
    });
  }

  function tap(piece) {
    instruct();
    if (!requiresRotation()) {
      select(piece === selected ? null : piece);
      return;
    }
    // Keep the angle increasing so the fourth tap also animates clockwise.
    const turns = Number(piece.dataset.turns) + 1;
    piece.dataset.turns = turns;
    piece.querySelector(".toy").style.setProperty("--angle", turns * 90 + "deg");
    select(piece);
    $("#message").textContent = "Đã xoay " + Toys.label(piece.dataset.name) + " thêm 90 độ.";
    play([740, 988], 0.06);
  }

  function select(piece) {
    clearHint();
    selected?.classList.remove("chosen");
    selected?.setAttribute("aria-pressed", "false");
    selected = piece;
    if (piece) {
      piece.classList.add("chosen");
      piece.setAttribute("aria-pressed", "true");
      $("#message").textContent = "Đã chọn hình " + Toys.label(piece.dataset.name) + ". Chọn hộp phù hợp nhé!";
    }
  }

  function clearHint() {
    clearTimeout(hintTimer);
    document.querySelectorAll(".guided").forEach((el) => el.classList.remove("guided"));
  }

  function hint(piece, box) {
    clearHint();
    piece.classList.add("guided");
    box.classList.add("guided");
    hintTimer = setTimeout(() => {
      clearHint();
      instruct();
    }, 3600);
    play([659, 880]);
  }

  function center(el) {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  // Count a drop anywhere on the box. In a gap, use the nearest box within reach.
  function target(x, y) {
    let best = null,
      distance = 0.67;
    for (const box of boxes.children) {
      if (box.disabled) continue;
      const r = box.getBoundingClientRect();
      const dx = Math.abs((x - r.left) / r.width - 0.5);
      const dy = Math.abs((y - r.top) / r.height - 0.5);
      const d = Math.hypot(dx, dy);
      if (d < distance) {
        distance = d;
        best = box;
      }
    }
    return best;
  }

  function position(toy, x, y) {
    toy.style.left = x + "px";
    toy.style.top = y + "px";
    toy.style.transform = "translate(-50%,-50%)";
  }

  function lift(piece) {
    const r = piece.getBoundingClientRect();
    const toy = piece.firstElementChild.cloneNode(true);
    toy.setAttribute("class", "floating");
    toy.style.width = r.width + "px";
    toy.style.height = r.height + "px";
    effects.append(toy);
    piece.classList.add("moving");
    position(toy, r.left + r.width / 2, r.top + r.height / 2);
    return toy;
  }

  function cancelDrag() {
    if (!drag) return;
    drag.toy?.remove();
    drag.piece.classList.remove("moving");
    drag.over?.classList.remove("over");
    drag = null;
  }

  pieces.addEventListener("pointerdown", (e) => {
    const piece = e.target.closest(".piece");
    if (!piece || piece.disabled || e.button !== 0 || drag || busy) return;
    piece.setPointerCapture(e.pointerId);
    clearHint();
    instruct();
    drag = { piece, id: e.pointerId, x: e.clientX, y: e.clientY, touch: e.pointerType === "touch" };
    play([523]);
  });
  pieces.addEventListener("pointermove", (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const { clientX: x, clientY: y } = e;
    if (!drag.toy) {
      if (Math.hypot(x - drag.x, y - drag.y) < 6) return;
      select(null);
      drag.toy = lift(drag.piece);
      drag.offset = drag.touch ? Math.min(55, drag.piece.offsetHeight * 0.43) : 0;
    }
    position(drag.toy, x, y - drag.offset);
    const over = target(x, y) || target(x, y - drag.offset);
    if (over !== drag.over) {
      drag.over?.classList.remove("over");
      over?.classList.add("over");
      drag.over = over;
    }
  });
  pieces.addEventListener("pointerup", (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const { toy, piece, over, offset } = drag;
    drag = null;
    over?.classList.remove("over");
    if (toy) drop(piece, target(e.clientX, e.clientY) || target(e.clientX, e.clientY - offset), toy);
    else tap(piece);
  });
  pieces.addEventListener("lostpointercapture", (e) => {
    if (drag?.id === e.pointerId) cancelDrag();
  });
  window.addEventListener("resize", cancelDrag);
  window.addEventListener("blur", cancelDrag);
  pieces.addEventListener("click", (e) => {
    const piece = e.target.closest(".piece");
    if (e.detail === 0 && piece && !piece.disabled && !busy && !drag) {
      tap(piece);
      play([523]);
    }
  });
  boxes.addEventListener("click", (e) => {
    const box = e.target.closest(".box");
    if (!box || box.disabled || busy || drag) return;
    if (selected) drop(selected, box, lift(selected));
    else instruct(requiresRotation() ? "Chạm vào khối để xoay trước nhé!" : "Chọn một khối trước nhé!");
  });

  function burst(x, y, large = false) {
    if (reduced.matches) return;
    const colors = ["#ff528f", "#fff42a", "#03d9e4", "#8f5dff", "#fff", "#ff8d20"];
    for (let i = 0; i < (large ? 90 : 22); i++) {
      const dot = document.createElement("i");
      const size = 5 + Math.random() * 9;
      dot.className = "confetti";
      const angle = Math.random() * 2 * Math.PI;
      const radius = (0.38 + Math.random()) * (large ? innerWidth * 0.55 : Math.min(134, innerWidth * 0.13));
      const dx = Math.sin(angle) * radius,
        dy = Math.cos(angle) * radius;
      Object.assign(dot.style, {
        left: x + "px",
        top: y + "px",
        width: size + "px",
        height: size * (i % 2 ? 1.5 : 1) + "px",
        background: colors[i % colors.length],
      });
      effects.append(dot);
      const frames = [
        { transform: "scale(.3)" },
        { transform: `translate(${dx * 0.75}px,${dy * 0.78 - 40}px) rotate(180deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx}px,${dy + (large ? innerHeight * 0.7 : 66)}px) rotate(390deg)`, opacity: 0 },
      ];
      dot.animate(frames, { duration: (large ? 1100 : 540) + Math.random() * 370, easing: "ease-out" }).onfinish =
        () => dot.remove();
    }
  }

  async function drop(piece, box, toy) {
    busy = true;
    select(null);
    const token = round;
    const name = piece.dataset.name;
    const rightShape = box?.dataset.name === name;
    const match = rightShape && Number(piece.dataset.turns) % 4 === Number(box.dataset.turns);
    instruct();
    const from = center(toy),
      to = center(match ? box : piece);
    if (match) to.y -= box.offsetHeight * 0.085;
    if (box && !match) {
      if (!reduced.matches)
        box.animate(
          [0, -6, 6, -4, 4, 0].map((x) => ({ translate: x + "% 0" })),
          310,
        );
      play([330, 247], 0.12);
      const feedback = rightShape ? "Đúng hình rồi! Xoay thêm nhé!" : "Thử chiếc hộp khác nhé!";
      instruct(feedback);
      $("#message").textContent = feedback;
    }
    const move = toy.animate(
      [{ translate: "0px 0px" }, { translate: to.x - from.x + "px " + (to.y - from.y) + "px" }],
      { duration: reduced.matches ? 0 : match ? 190 : 285, easing: "ease-in-out", fill: "forwards" },
    );
    await move.finished;
    toy.remove();
    if (token !== round) return;
    piece.classList.remove("moving");
    busy = false;
    if (!match) {
      if (rightShape) {
        select(piece);
        $("#message").textContent = $("#instruction").textContent;
      }
      return;
    }
    piece.disabled = box.disabled = true;
    piece.classList.add("done");
    box.insertAdjacentHTML("beforeend", Toys.block(name, piece.dataset.color, box.dataset.turns, true));
    box.classList.add("filled");
    box.setAttribute("aria-label", "Đã ghép hình " + Toys.label(name));
    $("#stars").children[score++].classList.add("earned");
    $("#stars").setAttribute("aria-label", `${score} trên ${pieces.children.length} sao`);
    $("#message").textContent = "Đúng rồi! Bé được " + score + " sao.";
    burst(to.x, to.y);
    play([659, 831, 988 + score * 50]);
    if (score === pieces.children.length) {
      completed.add(level);
      busy = true;
      finishTimer = setTimeout(() => {
        burst(innerWidth / 2, innerHeight * 0.3, true);
        play([523, 659, 784, 1047, 988, 1175, 1568], 0.105);
        finishTimer = setTimeout(showVictory, 850);
      }, 400);
    }
  }

  function showVictory() {
    $("#prize").innerHTML = star.repeat(score);
    $("#prize").style.setProperty("--total", score);
    document.querySelectorAll("#prize .star").forEach((s) => s.classList.add("earned"));
    $("#praise").textContent = ["Giỏi quá!", "Tuyệt vời!", "Xuất sắc!"][level % 3];
    $("#summary").textContent =
      level + 1 === rotationStart
        ? "Màn tới, bé chạm để xoay khối rồi kéo vào hộp nhé!"
        : `Bé ghép đúng cả ${score} khối rồi!`;
    $("#next").textContent = level === levels.length - 1 ? "Chơi từ đầu" : "Màn tiếp theo";
    victory.showModal();
    $("#next").focus();
  }
  function choose() {
    if (busy && !victory.open) return;
    cancelDrag();
    clearHint();
    instruct();
    $("#levels").innerHTML = levels
      .map((shapes, i) => {
        const heading = i === 0 ? "<h3>Ghép hình</h3>" : i === rotationStart ? "<h3>Xoay khối</h3>" : "";
        return `${heading}<button data-index="${i}" class="${completed.has(i) ? "won" : ""}" ${level === i ? 'aria-current="true"' : ""}>${i + 1}<small>${shapes.length} khối</small></button>`;
      })
      .join("");
    menu.showModal();
  }
  $("#levels").onclick = (e) => {
    const btn = e.target.closest("button");
    if (btn) start(Number(btn.dataset.index));
  };
  $("#choose").onclick = $("#selectLevel").onclick = choose;
  $(".close").onclick = () => menu.close();
  victory.oncancel = (e) => e.preventDefault();
  $("#next").onclick = () => start((level + 1) % levels.length);
  $("#reset").onclick = $("#replay").onclick = () => start(level);
  $("#sound").onclick = (e) => {
    sound = !sound;
    e.currentTarget.setAttribute("aria-pressed", sound);
    if (!sound) context?.suspend();
    else play([587, 784]);
  };
  $("#hint").onclick = () => {
    if (busy || drag) return;
    const piece = selected || pieces.querySelector(".piece:not(:disabled)");
    const box = boxes.querySelector('[data-name="' + piece.dataset.name + '"]');
    const turns = (Number(box.dataset.turns) - (Number(piece.dataset.turns) % 4) + 4) % 4;
    hint(piece, box);
    instruct(turns ? `Chạm ${turns} lần để xoay khối sáng nhé!` : "Kéo khối sáng vào hộp sáng nhé!");
  };
  Toys.define();
  start(0);
})();
