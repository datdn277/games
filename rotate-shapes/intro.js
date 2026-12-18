// The tutorial has its own dial so replaying it never changes a puzzle or its answers.
(() => {
  const main = $("main");
  const audio = $("#narration");
  const play = $("#play");
  const skip = $("#skip");
  const fish = $("#swimmer");
  const nose = $("#nose");
  const bar = $(".timeline div");
  const quarterColors = ["#ffde50", "#86e6ac", "#b8a4ff", "#ffaccc"];
  const sectors = [];
  const counts = [];
  const length = 32.2;
  // Times are the beginnings of phrases in voice/intro.wav, in seconds.
  const captions = [
    [0, "Nhìn đầu cá nhé!", "Đầu cá đang hướng lên trên."],
    [3.31, "Xoay sang phải", "Cùng chiều kim đồng hồ."],
    [8.21, "Quay lại nào!", "Đầu cá lại hướng lên trên."],
    [11.22, "Xoay sang trái", "Ngược chiều kim đồng hồ."],
    [16.27, "Một vòng tròn", "Chia thành 4 phần bằng nhau."],
    [19.3, "¼ vòng", "Từ một chấm đến chấm kế bên."],
    [23.53, "4 lần ¼ vòng", "Cá về đúng chỗ ban đầu!"],
    [27.32, "Đến lượt con!", "Nhìn mũi tên rồi chọn hình sau khi xoay nhé!"],
  ];

  function svg(parent, tag, attrs, text = "") {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    node.textContent = text;
    (typeof parent === "string" ? $(parent) : parent).append(node);
    return node;
  }
  for (let i = 0; i < 4; i++) {
    const transform = `rotate(${90 * i} 180 180)`;
    sectors.push(
      svg("#slices", "path", {
        d: "M180 180V30A150 150 0 0 1 330 180Z",
        fill: quarterColors[i],
        stroke: "white",
        "stroke-width": 4,
        transform,
      }),
    );
    svg("#markers", "circle", {
      cx: 180,
      cy: 30,
      r: 10,
      fill: "#159fc8",
      stroke: "white",
      "stroke-width": 3,
      transform,
    });
    svg("#hours", "text", { x: [180, 300, 180, 60][i], y: [69, 189, 309, 189][i] }, [12, 3, 6, 9][i]);
    counts.push(svg("#count", "text", { x: [265, 265, 95, 95][i], y: [104, 274, 274, 104][i] }, i + 1));
  }

  // One arc per quarter. Each arrow begins at the same top mark as the fish.
  function arrow(index, color) {
    const group = svg("#sweep", "g", { transform: `rotate(${index * 90} 180 180)` });
    const path = "M180 1A179 179 0 0 1 357 153";
    for (const [stroke, width] of [
      ["white", 21],
      [color, 13],
    ]) {
      svg(group, "path", { d: path, stroke, "stroke-width": width, fill: "none", "stroke-linecap": "round" });
    }
    svg(group, "path", {
      d: "M339 147L377 143L361 175Z",
      stroke: "white",
      "stroke-width": 5,
      "stroke-linejoin": "round",
      fill: color,
    });
    return group;
  }
  const arcs = quarterColors.map((_, i) => arrow(i, "#ff8417"));
  const left = arrow(0, "#8551e8");
  left.setAttribute("transform", "translate(360 0) scale(-1 1)");

  let phase,
    frame,
    paused,
    blocked,
    request = 0;
  let fallback = false,
    elapsed = 0,
    lastTime;
  function progress(t, from, to) {
    if (reduced.matches) return Number(t >= to);
    const u = Math.min(1, Math.max(0, (t - from) / (to - from)));
    return (1 - Math.cos(Math.PI * u)) / 2;
  }
  function render(t) {
    const next = captions.findLastIndex(([at]) => at <= t);
    if (next !== phase) {
      phase = next;
      $("#caption strong").textContent = captions[phase][1];
      $("#caption strong").style.color = phase === 3 ? "#7641cd" : "";
      $("#caption p").textContent = captions[phase][2];
      $("#skip span").textContent = phase === 7 ? "Chơi ngay" : "Bỏ qua";
    }
    const quarters = phase >= 4 && phase <= 6;
    const turns =
      progress(t, 20.1, 22.25) + progress(t, 23.55, 24.36) + progress(t, 24.58, 25.39) + progress(t, 25.61, 26.42);
    const heading =
      progress(t, 3.72, 6.1) -
      progress(t, 8.55, 10.17) -
      progress(t, 11.58, 13.97) +
      progress(t, 16.32, 17.24) +
      turns;
    fish.style.transform = `rotate(${90 * heading - 90}deg)`;
    nose.setAttribute("transform", `rotate(${90 * heading} 180 180)`);
    $("#hours").style.opacity = quarters ? 0 : 1;
    left.style.opacity = phase === 3 || phase === 0 ? 1 : 0;
    arcs.forEach((arc, i) => {
      const show = phase === 0 || phase === 1 || phase === 7;
      arc.style.opacity = Number((show && i === 0) || (quarters && turns > i));
      const highlight =
        phase === 4 ? progress(t, 16.48 + i * 0.47, 16.87 + i * 0.47) : Math.min(1, Math.max(0, turns - i));
      sectors[i].style.opacity = quarters ? 0.14 + 0.8 * highlight : 0;
      counts[i].style.opacity = quarters && highlight > 0.6 ? 1 : 0;
    });
    bar.style.transform = `scaleX(${t / length})`;
  }
  function finish() {
    request++;
    cancelAnimationFrame(frame);
    audio.pause();
    const focusGame = $("#tutorial").contains(document.activeElement);
    main.classList.remove("teaching");
    if (focusGame) $("#how").focus({ preventScroll: true });
  }
  function tick(now) {
    // Audio is the clock, even while muted. A missing clip still leaves a captioned demonstration.
    if (fallback) elapsed += (now - lastTime) / 1000;
    else elapsed = audio.currentTime;
    lastTime = now;
    if (elapsed >= length) return finish();
    render(elapsed);
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    const run = ++request;
    cancelAnimationFrame(frame);
    const running = !paused && !document.hidden;
    play.classList.toggle("playing", !paused);
    $("#play span").textContent = blocked ? "Nghe hướng dẫn" : paused ? "Xem tiếp" : "Tạm dừng";
    if (!running) {
      audio.pause();
      return;
    }
    audio.muted = !sound;
    if (!fallback)
      audio.play().catch((error) => {
        if (run !== request) return;
        if (error.name === "NotAllowedError") {
          // Keep the first sentence intact until a tap unlocks narration.
          paused = blocked = true;
          sync();
        } else {
          fallback = true;
          lastTime = performance.now();
        }
      });
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function restart() {
    stopVoice();
    main.classList.add("teaching");
    phase = -1;
    elapsed = 0;
    audio.currentTime = 0;
    paused = blocked = false;
    render(0);
    sync();
  }
  play.onclick = () => {
    paused = !paused;
    blocked = false;
    sync();
  };
  $("#rewind").onclick = restart;
  $("#how").onclick = () => {
    restart();
    play.focus({ preventScroll: true });
  };
  skip.onclick = finish;
  audio.onended = finish;
  $("#mute").addEventListener("click", () => {
    if (!main.classList.contains("teaching")) return;
    audio.muted = !sound;
    if (blocked) {
      paused = blocked = false;
      sync();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (main.classList.contains("teaching")) sync();
  });
  restart();
})();
