import { cues } from "./cues.js";

const recording = new URL("./voice.wav", import.meta.url);

export function createSpeechController({ onStep, onError }) {
  let context;
  let buffer;
  let source;
  let timer;
  let generation = 0;

  function cancel() {
    generation++;
    clearTimeout(timer);
    source?.stop();
    source = null;
    onStep(null);
  }

  async function load() {
    const response = await fetch(recording);
    if (!response.ok) throw new Error("Không tải được giọng đọc");
    return context.decodeAudioData(await response.arrayBuffer());
  }

  async function play(steps) {
    cancel();
    const id = generation;
    try {
      context ??= new AudioContext();
      await context.resume();
      if (id !== generation) return;
      buffer ??= load();
      const audio = await buffer;
      if (id !== generation) return;
      const sequence = steps.map(step => {
        const [offset, length] = cues[step.sound];
        return { step, start: offset / 22050, duration: length / 22050 };
      });
      function next(index) {
        if (id !== generation) return;
        const { step, start, duration } = sequence[index];
        source = context.createBufferSource();
        source.buffer = audio;
        source.onended = () => {
          if (id !== generation) return;
          source = null;
          onStep(null);
          if (index + 1 < sequence.length) timer = setTimeout(() => next(index + 1), 220);
        };
        source.connect(context.destination);
        source.start(0, start, duration);
        onStep(step);
      }
      next(0);
    } catch {
      if (id !== generation) return;
      buffer = null;
      cancel();
      onError();
    }
  }

  return { play, cancel };
}
