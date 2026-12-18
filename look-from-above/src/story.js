import lines from './lines.json';
import times from './story-times.json';
import { icon } from './icons.js';

// Use the same board, projection and camera as the exercises. During the lift
// only the red mesh moves. Its logical position changes when it lands.
const blue = { id: 'blue', x: 0, y: 0, z: 0, topColor: 'BLUE', sideColor: 'BLUE' };
const red = { ...blue, id: 'red', x: -1, topColor: 'CORAL', sideColor: 'CORAL' };
const bounds = { minX: -1, maxX: 1, minZ: -1, maxZ: 1 };
const smooth = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);

export function storyPose(t, still) {
  const ramp = (start, duration) => still ? Number(t >= start + duration / 2) : smooth((t - start) / duration);
  const lift = times[2] + .65;
  const landed = t >= lift + 2;
  const height = ramp(lift, .7) * 1.32 - .32 * ramp(lift + 1.5, .5);
  return {
    landed,
    x: still ? -1 : -1 + ramp(lift + .6, .85),
    y: still ? 0 : height,
    elevation: ramp(times[1] - .15, 1.08) - ramp(times[2] - .6, 1.15)
      + ramp(times[3] - .1, 1.1) - ramp(times[4] - .2, 1.1),
  };
}

export function playStory(nodes, world, audio, still, done) {
  let frame, last, stacked, cue = -1, t = 0, paused = false;
  world.setXRay(false);
  world.setHighlights({});
  world.setView('ISOMETRIC', { immediate: true });
  audio.speak('story');

  function draw() {
    const pose = storyPose(t, still);
    if (pose.landed !== stacked) {
      stacked = pose.landed;
      world.setBoard([blue, stacked ? { ...red, x: 0, y: 1 } : red], { bounds, minHeight: 2 });
    }
    if (!stacked) world.placeDemoBlock('red', pose.x, pose.y);
    world.setElevation(pose.elevation);
    const index = times.findLastIndex((start) => t >= start);
    if (index !== cue) {
      cue = index;
      nodes.caption.textContent = lines.story[cue];
      nodes.story.dataset.step = cue;
      world.setHighlights({ visibleTops: cue === 1 || cue === 3 });
      world.setXRay(cue === 4);
    }
    nodes.elapsed.style.transform = `scaleX(${t / times.at(-1)})`;
  }

  function tick(now) {
    if (!paused && !document.hidden) {
      const delta = last ? Math.min(.1, (now - last) / 1000) : 0;
      const head = audio.playbackTime;
      // An unavailable or stalled audio track must never trap the child here.
      if (head !== null && t - head > 1.5) audio.stopSpeech();
      t = head !== null && head > t ? head : t + delta;
      if (t >= times.at(-1)) return done();
      draw();
    }
    last = now;
    frame = requestAnimationFrame(tick);
  }

  function updatePause() {
    nodes.transport.innerHTML = icon(paused ? 'play' : 'pause');
    nodes.transport.setAttribute('aria-label', paused ? 'Tiếp tục' : 'Tạm dừng');
    nodes.story.classList.toggle('paused', paused);
  }
  updatePause();
  tick(performance.now());
  return {
    get paused() { return paused; },
    unmute() {
      audio.narrateFrom(t);
    },
    toggle() {
      paused = !paused;
      updatePause();
    },
    stop() {
      cancelAnimationFrame(frame);
      audio.stopSpeech();
    },
  };
}
