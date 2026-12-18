import { expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { Game, COLORS, compareGrids } from '../src/game.js';
import { guideFor } from '../src/guide.js';
import { storyPose } from '../src/story.js';
import lines from '../src/lines.json';
import times from '../src/story-times.json';

function enter(id) {
  const game = new Game();
  game.startLevel(id);
  game.begin();
  return game;
}

function fly(game) {
  expect(game.finishFlight(game.startFlight())).toBe(true);
}

it('ships an audio clip with every Vietnamese cue', () => {
  for (const key of Object.keys(lines)) {
    const bytes = readFileSync(new URL('../public/voice/' + key + '.m4a', import.meta.url));
    expect(bytes.toString('ascii', 4, 8)).toBe('ftyp');
    expect(bytes.length).toBeGreaterThan(5000);
  }
});

it.each([true, false])('shows two squares, stacks, looks down, then reveals the hidden block (reduced motion %s)', (still) => {
  expect(lines.story.length + 1).toBe(times.length);
  expect(storyPose(times[1] + 1.5, still)).toMatchObject({ landed: false, elevation: 1 });
  expect(storyPose(times[3] + 1.5, still)).toMatchObject({ landed: true, elevation: 1 });
  expect(storyPose(times[4] + 1.5, still)).toMatchObject({ landed: true, elevation: 0 });
});

it('moves the finger from the top to the side, then invites both guesses equally', () => {
  const game = enter(1);
  const state = { hasWorld: true };
  expect(guideFor(game, state)).toMatchObject({ cube: game.cubes[0], side: false });
  game.inspect(game.cubes[0].id, 'top');
  expect(guideFor(game, state)).toMatchObject({ side: true });
  game.inspect(game.cubes[0].id, 'front');
  expect(guideFor(game, state)).toEqual({ group: '.quiz .answer', clips: ['pickColor'] });
  game.predictFace(0);
  fly(game);
  game.verify();
  expect(guideFor(game, state).clips).toEqual(['topResult', 'again']);
});

it('links one visible face and one grid cell, then cues the check mark', () => {
  const game = enter(2);
  fly(game);
  game.beginDrawing();
  const initial = guideFor(game, { color: COLORS.WHITE });
  expect(initial.target).toContain('data-color="DARK"');
  expect(initial.pair).toMatchObject({ x: -1, z: -1 });
  const purple = guideFor(game, { color: COLORS.DARK, colorPicked: true });
  expect(purple.target).toBe(initial.destination);
  game.projection.forEach((row, r) => row.forEach((value, c) => game.paint(r, c, value)));
  expect(guideFor(game, {}).clips).toEqual(['check']);
  game.paint(2, 2, COLORS.WHITE);
  expect(guideFor(game, { color: COLORS.WHITE }, true).clips).toEqual(['erase']);
});

it('keeps predictions open even with help and explains the number of hidden layers before checking', () => {
  for (const id of [3, 4, 5]) {
    const game = enter(id);
    expect(guideFor(game, {}, true).group).toBe('.choice');
    expect(guideFor(game, {}, true).target).toBeUndefined();
    if (id !== 4) continue;
    game.choose(game.question.options.findIndex((grid) => compareGrids(grid, game.projection).correct));
    fly(game);
    expect(guideFor(game, {}).clips).toEqual(['eyes']);
    game.toggleXRay();
    expect(guideFor(game, {}).clips).toEqual(['findStack']);
    game.inspect(game.cubes[1].id, 'top');
    expect(guideFor(game, {}).clips).toEqual(['two', 'check']);
  }
});
