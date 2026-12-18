import lines from './lines.json';

const cues = {
  click: [[460, 505, 0, .1, .035]],
  select: [[580, 740, 0, .14, .055]],
  place: [[346, 240, 0, .18, .06]],
  flying: [[310, 610, 0, .33, .04], [490, 820, .18, .27, .038]],
  reveal: [[530, 580, 0, .13, .04], [784, 920, .12, .23, .045]],
  correct: [[622, 622, 0, .2, .075], [830, 830, .12, .26, .06], [1046, 1046, .26, .33, .05]],
  retry: [[420, 375, 0, .17, .045], [366, 346, .16, .2, .035]],
  level: [[523, 523, 0, .21, .065], [659, 659, .12, .26, .06], [784, 784, .25, .34, .055], [1047, 1047, .38, .42, .045]],
};

export function createAudio(initiallyEnabled, onSpeaking = () => {}) {
  const Audio = window.AudioContext ?? window.webkitAudioContext;
  const synth = window.speechSynthesis;
  const Utterance = window.SpeechSynthesisUtterance;
  let context;
  let master;
  const player = new window.Audio();
  let speech;
  let enabled = initiallyEnabled;
  let paused = false;
  let unlocked = false;
  let generation = 0;
  let running = false;
  let resumeTrack = false;
  let pendingTime = null;
  synth?.getVoices();

  function stopSpeech() {
    generation++;
    running = resumeTrack = false;
    pendingTime = null;
    player.onended = player.onerror = null;
    player.pause();
    if (speech) {
      speech = null;
      synth.cancel();
      if (synth.paused) synth.resume();
    }
    onSpeaking(false);
  }

  // A new action supersedes both the current clip and its remaining instructions.
  function speak(...keys) {
    stopSpeech();
    if (!enabled || !unlocked || paused) return;
    const token = generation;
    function advance() {
      if (token !== generation) return;
      const key = keys.shift();
      running = Boolean(key);
      onSpeaking(running);
      if (!key) return;
      let failed = false;
      function fallback() {
        if (failed || token !== generation) return;
        failed = true;
        player.onended = player.onerror = null;
        const voice = synth?.getVoices().find(({lang}) => /^vi(?:[-_]|$)/i.test(lang));
        // The timed example keeps its own silent clock if audio is unavailable.
        if (!voice || !Utterance || key === 'story') return advance();
        speech = new Utterance(lines[key]);
        speech.lang = voice.lang;
        speech.voice = voice;
        speech.rate = .9;
        speech.onend = speech.onerror = advance;
        try { synth.speak(speech); } catch { advance(); }
      }
      player.onended = advance;
      player.onerror = fallback;
      player.src = import.meta.env.BASE_URL + 'voice/' + key + '.m4a';
      player.play().catch(fallback);
    }
    advance();
  }

  function resumeAudio() {
    if (!unlocked || !enabled || paused || !Audio) return;
    try {
      if (!context) {
        context = new Audio();
        master = context.createGain();
        master.connect(context.destination);
      }
      master.gain.value = .82;
      if (context.state === 'suspended') context.resume().catch(() => {});
    } catch {
      context = null;
    }
  }

  return {
    unlock() { unlocked = true; resumeAudio(); },
    setEnabled(value) {
      enabled = value;
      if (enabled) resumeAudio();
      else {
        stopSpeech();
        if (master) master.gain.value = 0;
      }
    },
    play(cue) {
      if (!enabled || paused || !context) return;
      const start = context.currentTime + .008;
      for (const [from, to, offset, duration, volume] of cues[cue] ?? []) {
        const time = start + offset;
        const oscillator = context.createOscillator();
        const envelope = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(from, time);
        oscillator.frequency.exponentialRampToValueAtTime(to, time + duration);
        envelope.gain.setValueAtTime(.0001, time);
        envelope.gain.exponentialRampToValueAtTime(volume, time + .025);
        envelope.gain.exponentialRampToValueAtTime(.0001, time + duration);
        oscillator.connect(envelope);
        envelope.connect(master);
        oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
        oscillator.start(time);
        oscillator.stop(time + duration);
      }
    },
    speak,
    narrateFrom(time) {
      if (paused) {
        pendingTime = time;
        return;
      }
      speak('story');
      player.currentTime = time;
    },
    get speaking() { return running; },
    get playbackTime() { return running && !player.paused && player.readyState >= 2 ? player.currentTime : null; },
    stopSpeech,
    setPaused(value) {
      if (paused === value) return;
      paused = value;
      if (paused) {
        context?.suspend().catch(() => {});
        resumeTrack = running && !player.paused;
        player.pause();
        if (speech) synth.pause();
        onSpeaking(false);
      } else {
        resumeAudio();
        if (pendingTime !== null) this.narrateFrom(pendingTime);
        else if (resumeTrack && enabled) {
          const token = generation;
          player.play().catch(() => { if (token === generation) stopSpeech(); });
        }
        if (speech && enabled) synth.resume();
        onSpeaking(running);
      }
    },
    dispose() {
      stopSpeech();
      context?.close().catch(() => {});
    },
  };
}
