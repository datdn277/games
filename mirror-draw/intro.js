// This scene has its own paper and playback clock. Replaying it never touches the board.
(() => {
  const intro = $("intro");
  const voiceTrack = $("storyVoice");
  const watch = $("watch");
  const sheet = intro.querySelector(".sheet");
  const flap = intro.querySelector(".turningPage");
  const left = intro.querySelector(".fixedPage");
  for (const leaf of [left, flap]) leaf.append($("illustration").content.cloneNode(true));
  const stickers = intro.querySelectorAll(".sticker");
  const rulers = intro.querySelectorAll(".ruler");
  const playIcon = $("transport").getAttribute("d");
  // Phrase boundaries in voice/intro.wav, in seconds.
  const cues = [
    [0, "Con nhìn hai ngôi sao trên trái tim nhé!"],
    [3.02, "Nếu gấp đôi tờ giấy, hai ngôi sao sẽ đi đâu nhỉ?"],
    [7.6, "Mình gấp theo đường màu hồng nào!"],
    [10.16, "Ồ! Hai ngôi sao trùng nhau rồi!"],
    [12.95, "Cả hai nửa trái tim cũng chồng khít lên nhau."],
    [16.22, "Mở giấy ra nhé!"],
    [17.99, "Nếp gấp chính là trục đối xứng của trái tim."],
    [21.37, "Hai ngôi sao cùng hàng và cách nếp gấp bằng nhau."],
    [24.88, "Giờ đến lượt con vẽ nửa còn lại nhé!"],
  ];
  const length = 27.92;
  const ramp = (time, from, to) => Math.min(1, Math.max(0, (time - from) / (to - from)));
  const ease = (t) => t * t * (3 - 2 * t);
  let frame,
    elapsed = 0,
    playing = false,
    silentStart = 0,
    cue = -1;

  function draw(t) {
    let next = 0;
    while (next + 1 < cues.length && t >= cues[next + 1][0]) next++;
    if (next !== cue) {
      cue = next;
      $("subtitle").textContent = cues[cue][1];
    }
    $("elapsed").style.transform = "scaleX(" + Math.min(1, t / length) + ")";
    const closing = ease(ramp(t, 8.15, 10.12));
    const opening = ease(ramp(t, 16.37, 17.93));
    const fold = reduced ? Number(t >= 10 && t < 17.65) : closing - opening;
    const lift = Math.sin(Math.PI * fold);
    // Move the paper's centre with the hinge so the folded stack stays in view.
    sheet.style.transform = `translateX(${25 * fold}%)`;
    flap.style.transform = `rotateY(${-180 * fold}deg)`;
    flap.style.setProperty("--shade", lift * 0.32);
    left.style.setProperty("--shade", lift * 0.24);
    // Let the ink show through the back like tracing paper once the two faces meet.
    flap.classList.toggle("back", fold > 0.5);
    flap.style.opacity = 1 - 0.27 * ramp(fold, 0.76, 1);
    $("foldArrow").style.opacity = 1 - ramp(t, 7.5, 8.1);
    const sway = reduced ? 0 : Math.sin(t * 3);
    $("foldArrow").style.transform = `translate(${sway * 6}px,${-sway * 5}px)`;
    const burst = ramp(t, 10.1, 10.5) - ramp(t, 12.8, 13.4);
    $("burst").style.opacity = burst;
    $("burst").style.transform = `scale(${reduced ? 1 : 0.72 + 0.31 * burst + 0.04 * sway})`;
    const explain = ramp(t, 18.3, 18.75) - ramp(t, 24.87, 25.3);
    $("axisName").style.opacity = explain;
    $("crease").style.width = 1.2 + explain * 0.55 + "%";
    const distance = ramp(t, 21.6, 22.45) - ramp(t, 24.9, 25.35);
    for (const ruler of rulers) {
      ruler.style.opacity = distance;
      ruler.style.transformOrigin = "320px 206px";
      ruler.style.transform = `scaleX(${reduced ? 1 : distance})`;
    }
    const showStars = t < 3 || (t >= 10.1 && t < 12.95) || (t > 21.37 && t < 24.88);
    for (const star of stickers) {
      star.style.transform = `scale(${showStars && !reduced ? 1 + 0.14 * Math.sin(t * 4) ** 2 : 1})`;
    }
    $("traceEdge").style.opacity = ramp(t, 13, 13.25) - ramp(t, 15.9, 16.25);
    $("traceEdge").style.strokeDashoffset = reduced ? 0 : 1 - ease(ramp(t, 13, 15.3));
  }

  function buttons() {
    intro.classList.toggle("started", playing || elapsed > 0);
    $("transport").setAttribute("d", playing ? "M7 5H15V31H7ZM21 5H29V31H21Z" : playIcon);
    watch.querySelector("span").textContent = playing ? "Tạm dừng" : elapsed ? "Tiếp tục" : "Xem hoạt hình";
    $("skip").firstChild.textContent = playing || elapsed ? "Bỏ qua " : "Vào chơi ";
  }
  function tick() {
    if (!playing) return;
    elapsed = silentStart ? (performance.now() - silentStart) / 1000 : voiceTrack.currentTime;
    if (elapsed >= length || (!silentStart && voiceTrack.ended)) return finish();
    draw(elapsed);
    frame = requestAnimationFrame(tick);
  }
  function withoutAudio() {
    if (!playing || silentStart) return;
    silentStart = performance.now() - elapsed * 1000;
    voiceTrack.pause();
  }
  function start() {
    playing = true;
    voiceTrack.muted = !sound;
    buttons();
    if (voiceTrack.error || silentStart) silentStart = performance.now() - elapsed * 1000;
    else
      voiceTrack.play().catch((error) => {
        if (error.name !== "AbortError") withoutAudio();
      });
    tick();
  }
  function pause() {
    playing = false;
    cancelAnimationFrame(frame);
    voiceTrack.pause();
    buttons();
  }
  function finish() {
    pause();
    document.body.classList.remove("watching");
    board.focus({ preventScroll: true });
  }
  $("sound").addEventListener("click", () => {
    voiceTrack.muted = !sound;
  });
  watch.onclick = () => (playing ? pause() : start());
  $("skip").onclick = finish;
  voiceTrack.onerror = withoutAudio;
  document.addEventListener("visibilitychange", () => {
    if (playing && document.hidden) pause();
  });
  $("rewatch").onclick = () => {
    modal.close();
    voice();
    document.body.classList.add("watching");
    elapsed = silentStart = 0;
    cue = -1;
    voiceTrack.currentTime = 0;
    watch.focus({ preventScroll: true });
    start();
  };
})();
