(() => {
  const $ = (selector) => document.querySelector(selector);
  const { levels, palette } = Layers;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const star = '<svg aria-hidden="true"><use href="#star"/></svg>';
  const letters = ["A", "B", "C"];
  const storage = "color-layers-v1";
  const feedback = $("#feedback");
  let lastLine = "question";
  let praise = 0;
  let completed = new Set();
  let sound = true,
    audio;
  try {
    const saved = JSON.parse(localStorage.getItem(storage));
    completed = new Set(saved?.completed?.filter((n) => levels[n]));
    sound = saved?.sound ?? true;
  } catch {}
  function save() {
    try {
      localStorage.setItem(storage, JSON.stringify({ completed: [...completed], sound }));
    } catch {}
  }

  // One player for all spoken feedback. A new action replaces the previous line.
  function speak(line) {
    lastLine = line;
    feedback.pause();
    if (!sound || document.hidden) return;
    feedback.src = `voice/${line}.wav`;
    feedback.play().catch((error) => {
      // Rapid taps can cancel a pending play. The robot can replay a blocked line.
      if (!["AbortError", "NotAllowedError"].includes(error.name)) console.warn(error);
    });
  }
  $("#robot").onclick = () => speak(lastLine);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) feedback.pause();
  });

  function play(notes, volume = 0.025) {
    if (!sound || !window.AudioContext) return;
    audio ??= new AudioContext();
    if (audio.state === "suspended") audio.resume();
    notes.forEach((pitch, i) => {
      const osc = audio.createOscillator(),
        gain = audio.createGain();
      const t = audio.currentTime + i * 0.115;
      osc.frequency.value = pitch;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(volume, t + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.47);
      osc.connect(gain).connect(audio.destination);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  }

  // The same projection is used for the sheets, hit areas and sight line.
  let index, puzzle, choices, plates, spacing, tilt, firstY;
  let amount = 0,
    target = 0,
    won,
    selected,
    animation,
    traceFrame;
  let drag;
  const known = new Set();
  function showKnown(skip) {
    $("#known").setAttribute("transform", `translate(0 ${firstY}) scale(1 ${tilt})`);
    $("#known").innerHTML = [...known]
      .filter((i) => i !== skip)
      .map((i) => {
        const color = puzzle.sheets[puzzle.depths[i]].color;
        return `<path d="${puzzle.slots[i].d}" fill="${palette[color][2]}" stroke="white" stroke-width="4" stroke-linejoin="round"/>`;
      })
      .join("");
  }
  function draw(t) {
    amount = t;
    const n = plates.length;
    // First bring the sheets together, then tilt up to a true overhead view.
    const raise = Math.max(0, (t - 0.6) / 0.4);
    const q = tilt + (1 - tilt) * raise;
    const gap = spacing * (1 - t);
    const y = firstY + (spacing * (n - 1) * t) / 2;
    const thickness = ((n === 4 ? 5 : 8) * (1 - t)) / q;
    plates.forEach((g, i) => {
      g.setAttribute("transform", `translate(0 ${y + gap * i}) scale(1 ${q})`);
      g.querySelector(".lower").setAttribute("transform", `translate(0 ${thickness})`);
      g.querySelector(".middle").setAttribute("transform", `translate(0 ${thickness * 0.51})`);
    });
    $("#guides").innerHTML = [-160, 160].map((x) => `<path d="M${x} ${y}v${gap * (n - 1)}"/>`).join("");
    $("#base").style.opacity = 1 - t * 0.5;
    $("#eye").setAttribute("transform", `translate(0 ${y - 160 * q - 80})`);
    $("#eye").style.opacity = 1 - t;
  }

  function clearRay() {
    cancelAnimationFrame(traceFrame);
    $("#ray").replaceChildren();
    $("#eye").setAttribute("transform", "translate(0 0)");
  }

  function move(to, done) {
    drag = null;
    cancelAnimationFrame(animation);
    clearRay();
    if (to) {
      known.clear();
      showKnown();
    }
    target = to;
    $("#combine span").textContent = to ? "Tách lớp" : "Xếp chồng";
    $("#combine").setAttribute("aria-pressed", Boolean(to));
    const from = amount;
    const duration = reduced.matches ? 0 : Math.abs(to - from) * (to ? 1550 : 850);
    const startTime = performance.now();
    function frame(time) {
      const u = duration ? Math.min(1, Math.max(0, (time - startTime) / duration)) : 1;
      draw(from + (to - from) * (0.5 - 0.5 * Math.cos(Math.PI * u)));
      if (u < 1) animation = requestAnimationFrame(frame);
      else done?.();
    }
    frame(startTime);
  }

  function tell(text) {
    $("#message").textContent = text;
  }
  function question() {
    tell("Nhìn từ trên xuống, bé sẽ thấy hình nào?");
    speak("question");
  }

  // Follow one vertical line until the first uncut sheet. Highlight that
  // contact before bringing its colour back up to the top opening.
  function inspect(i, guessedDepth) {
    selected = i;
    const depth = puzzle.depths[i];
    const { x, y, d } = puzzle.slots[i];
    const color = puzzle.sheets[depth].color;
    const name = palette[color][0];
    const top = firstY + tilt * y;
    const end = top + depth * spacing;
    const start = Math.max(44, top - 75);
    const delay = reduced.matches ? 0 : 530;
    const arrive = delay + (reduced.matches ? 0 : 600 * depth);
    const duration = arrive + (reduced.matches ? 0 : 1100);
    const count = ["", "một", "hai", "ba"][depth];
    let result = `Nhìn qua ${count} lỗ, bé thấy màu ${name}!`;
    if (guessedDepth !== undefined) {
      const guess = puzzle.sheets[guessedDepth].color;
      const guessedName = palette[guess][0];
      // A guessed sheet above the first solid surface must have a hole here.
      const open = guessedDepth < depth;
      tell(`Bé chọn màu ${guessedName} ở đây. Cùng soi thử nhé!`);
      result = open
        ? `Tấm ${guessedName} có lỗ ở đây, nên bé thấy màu ${name}. Thử lại nhé!`
        : `Tấm ${name} che kín các lớp bên dưới. Thử lại nhé!`;
      speak(`${open ? "open" : "blocked"}-${guess}-${color}`);
    } else {
      tell("Nhìn thẳng qua lỗ này nhé!");
      speak(`look-${depth}-${color}`);
    }
    move(0, () => {
      showKnown(i);
      $("#eye").setAttribute("transform", `translate(${x} ${Math.max(0, start - 57)}) scale(.72)`);
      $("#ray").innerHTML = `
        <line x1="${x}" y1="${start}" x2="${x}" y2="${start}" stroke="#202575" stroke-width="9" opacity=".52"/>
        <line x1="${x}" y1="${start}" x2="${x}" y2="${start}" stroke="#fff" stroke-width="5" stroke-dasharray="9 6"/>
        ${Array.from(
          { length: depth },
          (_, k) => `
          <path class="ring" d="${d}" transform="translate(0 ${firstY + k * spacing}) scale(1 ${tilt})"
            stroke="#fff" fill="none" stroke-width="6" stroke-linejoin="round" opacity="${k ? 0 : 1}"/>`,
        ).join("")}
        <path class="spot" d="${d}" fill="${palette[color][2]}" stroke="white" stroke-width="6" stroke-linejoin="round"/>
        <circle cx="${x}" cy="${start}" r="8" fill="white" stroke="#32e4ff" stroke-width="4"/>`;
      const lines = $("#ray").querySelectorAll("line");
      const rings = $("#ray").querySelectorAll(".ring");
      const dot = $("#ray circle"),
        spot = $("#ray .spot");
      const time = performance.now();
      let step = -1;
      function frame(now) {
        const elapsed = now - time;
        const v = arrive ? Math.min(1, elapsed / arrive) : 1;
        const yNow = start + (end - start) * v;
        const at = Math.floor((yNow - top + 0.01) / spacing);
        if (at !== step) {
          step = at;
          rings.forEach((ring, k) => {
            if (k <= at) ring.setAttribute("opacity", 1);
          });
          play([523 + at * 90]);
          if (at === depth) tell(result);
          else if (at > 0) tell("Vẫn là lỗ trống! Nhìn tiếp xuống dưới nào.");
        }
        lines.forEach((line) => line.setAttribute("y2", yNow));
        dot.setAttribute("cy", yNow);
        dot.style.opacity = v < 1 || elapsed > arrive + 430 || !duration ? 1 : 0;
        spot.style.opacity = v < 1 ? 0 : 0.94;
        const back = duration ? Math.min(1, Math.max(0, (elapsed - arrive - 430) / 670)) : 1;
        spot.setAttribute("transform", `translate(0 ${firstY + depth * spacing * (1 - back)}) scale(1 ${tilt})`);
        if (elapsed < duration) traceFrame = requestAnimationFrame(frame);
        else known.add(i);
      }
      frame(time);
    });
  }

  function progress() {
    $("#level").textContent = "Màn " + (index + 1);
    $("#progress").innerHTML = levels
      .map(
        (_, i) =>
          `<i class="${i === index ? "here" : ""} ${completed.has(i) ? "earned" : ""}">${completed.has(i) ? star : ""}</i>`,
      )
      .join("");
    $("#progress").setAttribute("aria-label", `Đã hoàn thành ${completed.size} trên ${levels.length} màn`);
  }

  function start(n, withIntro = false) {
    drag = null;
    known.clear();
    $("#known").replaceChildren();
    cancelAnimationFrame(animation);
    clearRay();
    $("#effects").replaceChildren();
    $("#menu").close();
    index = n;
    puzzle = levels[index];
    choices = Layers.options(puzzle, n);
    won = false;
    selected = -1;
    $("#again").hidden = $("#next").hidden = true;
    $("#hint").hidden = false;
    $("#combine span").textContent = "Xếp chồng";
    $("#combine").setAttribute("aria-pressed", "false");
    renderSheets(puzzle);
    target = 0;
    draw(0);
    $("#answers").innerHTML = choices
      .map((depths, i) => {
        const colors = depths.map((d) => palette[puzzle.sheets[d].color][0]).join(", ");
        return `<button class="card" aria-label="${letters[i]}. ${colors}">${Layers.answer(puzzle, depths)}<span>${letters[i]}</span></button>`;
      })
      .join("");
    progress();
    if (withIntro) tutorial();
    else question();
  }

  function renderSheets(level) {
    $("#plates").innerHTML = level.sheets
      .map(
        (sheet, i) =>
          `<g>${Layers.plate(level.slots, sheet)}
        ${i ? "" : level.slots.map(({ d, shape }, j) => `<path class="hole" data-slot="${j}" d="${d}" role="button" tabindex="0" aria-label="Soi lỗ hình ${shape} thứ ${j + 1}"/>`).join("")}
      </g>`,
      )
      .reverse()
      .join("");
    plates = [...$("#plates").children].reverse();
    const four = plates.length === 4;
    firstY = four ? 137 : 160;
    tilt = four ? 0.346 : 0.47;
    spacing = four ? 105 : 136;
  }

  function confetti() {
    if (reduced.matches) return;
    for (let i = 0; i < 56; i++) {
      const piece = document.createElement("i");
      const x = Math.random() * 110 - 55;
      piece.style.background = ["#ffda32", "#ff7fbe", "#79fafe", "#9aff94", "#fff"][i % 5];
      $("#effects").append(piece);
      piece.animate(
        [
          { transform: "translate(0,0)" },
          { transform: `translate(${x * 0.58}vw,-${15 + Math.random() * 40}vh) rotate(280deg)`, offset: 0.4 },
          { transform: `translate(${x}vw,70vh) rotate(810deg)` },
        ],
        { duration: 1300 + Math.random() * 900, easing: "ease-out" },
      ).onfinish = () => piece.remove();
    }
  }

  function answer(i) {
    const cards = [...$("#answers").children];
    if (won || cards[i].disabled) return;
    const different = choices[i].findIndex((depth, j) => depth !== puzzle.depths[j]);
    if (different >= 0) {
      play([392, 330]);
      cards[i].classList.add("retry");
      cards[i]
        .querySelector("svg")
        .insertAdjacentHTML(
          "beforeend",
          `<path d="${puzzle.slots[different].d}" fill="none" stroke="white" stroke-width="7" stroke-dasharray="12 6" stroke-linejoin="round"/>`,
        );
      cards[i].disabled = true;
      inspect(different, choices[i][different]);
      return;
    }
    won = true;
    const newStar = !completed.has(index);
    completed.add(index);
    save();
    progress();
    cards.forEach((card) => (card.disabled = true));
    cards[i].classList.add("correct");
    $("#hint").hidden = true;
    $("#again").hidden = $("#next").hidden = false;
    const finished = completed.size === levels.length;
    const retried = cards.some((card) => card.classList.contains("retry"));
    $("#next span").textContent = finished ? "Chọn màn" : "Màn tiếp";
    if (finished && newStar) {
      tell("Tuyệt vời! Bé đã gom đủ 12 ngôi sao!");
      speak("complete");
    } else if (retried) {
      tell("Đúng rồi! Bé đã kiên trì thử lại. Giỏi lắm!");
      speak("well-tried");
    } else {
      tell(`Đúng rồi! Nhìn từ trên xuống, bé thấy hình ${letters[i]}!`);
      speak(`right-${1 + (praise++ % 4)}`);
    }
    play([523, 659, 784, 1047]);
    move(1);
    confetti();
  }

  function stack(to) {
    speak(to ? "stack" : "separate");
    play(to ? [440, 554, 740] : [740, 554, 440]);
    tell(to ? "Mỗi lỗ hiện màu của tấm đầu tiên che lỗ đó." : "Chạm vào một lỗ để xem màu đến từ đâu nhé!");
    move(to);
  }

  // Drag vertically to scrub the same sequence as the stack button. Keep
  // a tap distinct from a drag even on small touch screens.
  const scene = $("#scene");
  function tappedHole(e) {
    const hole = e.target.closest(".hole");
    if (hole || e.pointerType === "mouse") return hole;
    // Pad small holes for fingers without expanding into a neighbouring slot.
    let closest = null,
      distance = 18;
    for (const path of scene.querySelectorAll(".hole")) {
      const rect = path.getBoundingClientRect();
      const d = Math.hypot(e.clientX - rect.left - rect.width / 2, e.clientY - rect.top - rect.height / 2);
      if (d < distance) {
        distance = d;
        closest = path;
      }
    }
    return closest;
  }
  scene.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    scene.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, y: e.clientY, hole: tappedHole(e), active: false };
  });
  scene.addEventListener("pointermove", (e) => {
    if (drag?.id !== e.pointerId) return;
    const dy = e.clientY - drag.y;
    if (!drag.active) {
      if (Math.abs(dy) < 6) return;
      drag.active = true;
      feedback.pause();
      drag.from = amount;
      cancelAnimationFrame(animation);
      clearRay();
      known.clear();
      showKnown();
    }
    const distance = scene.getBoundingClientRect().height * 0.32;
    draw(Math.min(1, Math.max(0, drag.from + dy / distance)));
  });
  scene.addEventListener("pointerup", (e) => {
    if (drag?.id !== e.pointerId) return;
    const { active, hole } = drag;
    drag = null;
    if (active) stack(amount >= 0.5 ? 1 : 0);
    else if (hole) inspect(+hole.dataset.slot);
  });
  scene.addEventListener("lostpointercapture", (e) => {
    if (drag?.id !== e.pointerId) return;
    drag = null;
    move(target);
  });
  $("#plates").addEventListener("keydown", (e) => {
    if (e.target.matches(".hole") && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      inspect(+e.target.dataset.slot);
    }
  });
  $("#answers").addEventListener("click", (e) => {
    const button = e.target.closest(".card");
    if (button) answer([...$("#answers").children].indexOf(button));
  });
  $("#combine").onclick = () => stack(1 - target);
  $("#hint").onclick = () => inspect((selected + 1) % puzzle.slots.length);
  $("#again").onclick = () => start(index);
  $("#next").onclick = () => {
    if (completed.size === levels.length) return openMenu();
    let next = (index + 1) % levels.length;
    while (completed.has(next)) next = (next + 1) % levels.length;
    start(next);
  };
  function openMenu() {
    feedback.pause();
    $("#levels").innerHTML = levels
      .map(
        (_, i) =>
          `<button aria-label="Màn ${i + 1}${completed.has(i) ? ", đã hoàn thành" : ""}" aria-current="${index === i}">${i + 1}${completed.has(i) ? star : ""}</button>`,
      )
      .join("");
    $("#score").textContent = `Bé đã gom được ${completed.size} / ${levels.length} ngôi sao`;
    $("#menu").showModal();
  }
  $("#levels").onclick = (e) => {
    const button = e.target.closest("button");
    if (button) start([...$("#levels").children].indexOf(button));
  };
  $("#choose").onclick = openMenu;
  $("#help").onclick = () => {
    feedback.pause();
    $("#lesson").showModal();
  };
  let setIntroSound;
  function tutorial() {
    $("#lesson").close();
    feedback.pause();
    $("#robot").disabled = true;
    drag = null;
    cancelAnimationFrame(animation);
    clearRay();
    $("#known").replaceChildren();
    const previous = $("#message").textContent;
    renderSheets(levels[0]);
    setIntroSound = playIntro({ draw, tell, play, firstY, tilt, spacing, reduced, sound }, () => {
      setIntroSound = null;
      clearRay();
      renderSheets(puzzle);
      draw(target);
      showKnown();
      $("#robot").disabled = !sound;
      if (won) tell(previous);
      else question();
    });
  }
  $("#demo").onclick = tutorial;
  document.querySelectorAll(".close").forEach((b) => (b.onclick = () => b.closest("dialog").close()));
  $("#sound").setAttribute("aria-pressed", sound);
  $("#sound").onclick = () => {
    sound = !sound;
    $("#sound").setAttribute("aria-pressed", sound);
    save();
    if (setIntroSound) setIntroSound(sound);
    else {
      $("#robot").disabled = !sound;
      if (sound) speak(lastLine);
      else feedback.pause();
    }
  };
  document.addEventListener("keydown", (e) => {
    if (!$("#tutorial").hidden || e.repeat || e.metaKey || e.ctrlKey || e.altKey || $("dialog[open]")) return;
    const i = letters.indexOf(e.key.toUpperCase());
    if (i >= 0) answer(i);
  });
  $(".defs defs").insertAdjacentHTML("beforeend", Layers.gradients);
  for (let i = 0; i < 112; i++) {
    const s = document.createElement("i");
    s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 92}%;--size:${i % 7 ? 2 + Math.random() * 3 : 9 + Math.random() * 13}px;animation-delay:-${Math.random() * 6}s`;
    $("#stars").append(s);
  }
  start(0, true);
})();
