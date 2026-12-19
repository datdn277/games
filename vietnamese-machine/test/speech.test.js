import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { WORDS } from "../src/data.js";
import { getRequiredParts } from "../src/game-logic.js";
import { buildVietnameseSyllable } from "../src/vietnamese.js";
import { cues } from "../src/cues.js";
import { partSound, spellingSteps } from "../src/pronunciation.js";
import { createSpeechController } from "../src/speech.js";
import { picture } from "../src/pictures.js";

test("âm đầu của tất cả các ô, kể cả ô nhiễu", () => {
  const expected = {
    b: "bờ", c: "cờ", k: "cờ", ch: "chờ", đ: "đờ", d: "dờ", g: "gờ",
    h: "hờ", kh: "khờ", l: "lờ", m: "mờ", n: "nờ", nh: "nhờ", ph: "phờ",
    s: "sờ", t: "tờ", th: "thờ", v: "vờ"
  };
  for (const value of new Set(WORDS.flatMap(word => word.initialOptions))) {
    assert.equal(partSound("initial", value), expected[value]);
  }
  assert.throws(() => partSound("initial", "?"));
});

test("nhịp đánh vần, chữ k ghi âm cờ, vần ngắn và tiếng vắng âm đầu", () => {
  const samples = {
    đèn: "đờ en đen huyền đèn",
    chó: "chờ o cho sắc chó",
    kẹo: "cờ eo keo nặng kẹo",
    áo: "ao sắc áo",
    cặp: "cờ ắp nặng cặp",
    bút: "bờ út sắc bút",
    vịt: "vờ ít nặng vịt",
    sữa: "sờ ưa sưa ngã sữa"
  };
  for (const [word, sounds] of Object.entries(samples)) {
    const item = WORDS.find(i => i.word === word);
    assert.deepEqual(spellingSteps(item).map(step => step.sound), sounds.split(" "));
  }
  assert.deepEqual(getRequiredParts(WORDS.find(i => i.word === "áo")), ["rhyme", "tone"]);
});

test("tất cả tiếng, âm, vần và dấu có hình hoặc đoạn âm tương ứng", async () => {
  const wav = await readFile(new URL("../src/voice.wav", import.meta.url));
  assert.equal(wav.toString("ascii", 0, 4), "RIFF");
  assert.equal(wav.readUInt32LE(24), 22050);
  let end = 0;
  for (const [sound, [offset, length]] of Object.entries(cues)) {
    assert.ok(offset >= end && length > 4000, sound);
    end = offset + length;
    assert.ok(end * 2 + 44 <= wav.length, sound);
    assert.ok(wav.subarray(44 + offset * 2, 44 + end * 2).some(byte => byte), sound);
  }
  for (const word of WORDS) {
    assert.equal(buildVietnameseSyllable(word.initial, word.rhyme, word.tone), word.word);
    assert.doesNotMatch(picture(word.word), /undefined/);
    const steps = spellingSteps(word);
    assert.equal(steps.at(-1).sound, word.word);
    for (const { sound } of steps) assert.ok(cues[sound], sound);
    for (const type of getRequiredParts(word)) {
      for (const value of word[type + "Options"]) {
        if (value !== "ngang") assert.ok(cues[partSound(type, value)], value);
      }
    }
  }
});

test("chạm liên tiếp khi đang tải hoặc đang phát chỉ giữ âm cuối", async t => {
  const started = [], stopped = [], shown = [];
  t.mock.method(globalThis, "fetch", async () => new Response("wav"));
  const original = globalThis.AudioContext;
  globalThis.AudioContext = class {
    resume() {}
    decodeAudioData() { return {}; }
    createBufferSource() {
      return {
        connect() {},
        start(_, time) { started.push(Math.round(time * 22050)); },
        stop() { stopped.push(true); this.onended(); }
      };
    }
  };
  t.after(() => { globalThis.AudioContext = original; });
  const speech = createSpeechController({
    onStep(step) { if (step) shown.push(step.sound); },
    onError() { assert.fail(); }
  });
  await Promise.all([speech.play([{ sound: "chờ" }]), speech.play([{ sound: "đờ" }, {sound: "en"}])]);
  await speech.play([{ sound: "chờ" }]);
  assert.deepEqual(started, [cues.đờ[0], cues.chờ[0]]);
  assert.deepEqual(shown, ["đờ", "chờ"]);
  assert.equal(stopped.length, 1);
});

test("tải lỗi thì báo cho người chơi và cho thử lại", async t => {
  let errors = 0;
  const original = globalThis.AudioContext;
  globalThis.AudioContext = class { resume() {} };
  t.after(() => { globalThis.AudioContext = original; });
  t.mock.method(globalThis, "fetch", async () => new Response(null, {status: 404}));
  const speech = createSpeechController({onStep() {}, onError() { errors++; }});
  await speech.play([{sound: "đờ"}]);
  await speech.play([{sound: "chờ"}]);
  assert.equal(errors, 2);
  assert.equal(fetch.mock.calls.length, 2);
});
