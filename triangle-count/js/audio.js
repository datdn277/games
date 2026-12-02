/* Âm thanh tổng hợp bằng WebAudio và giọng đọc tiếng Việt (nếu máy có). */
(function () {
  'use strict';

  let ctx = null;
  let enabled = true;

  function tone(freq, start, dur, type = 'sine', vol = 0.18) {
    if (!enabled) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = ctx || new AC();
    if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur);
  }

  const viVoice = () =>
    window.speechSynthesis &&
    window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('vi'));

  window.Sound = {
    tap: () => tone(520, 0, 0.12, 'triangle'),
    success: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.25, 'triangle')),
    oops: () => [300, 240].forEach((f, i) => tone(f, i * 0.12, 0.18)),
    win: () => [523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.35, 'triangle')),
    say(text) {
      if (!enabled) return;
      // Không có giọng Việt thì im lặng, tránh đọc sai bằng giọng nước ngoài.
      const voice = viVoice();
      if (!voice) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = 0.9;
      u.pitch = 1.15;
      window.speechSynthesis.speak(u);
    },
    toggle() {
      enabled = !enabled;
      if (!enabled && window.speechSynthesis) window.speechSynthesis.cancel();
      return enabled;
    },
  };
  if (window.speechSynthesis) window.speechSynthesis.getVoices();
})();
