const test = require('node:test');
const assert = require('node:assert');
const { analyze } = require('../js/geometry.js');
const { WORLDS } = require('../js/levels.js');

// Đáp án đếm tay, dùng để đối chiếu với bộ máy hình học.
const EXPECTED = {
  triangle: [3, 6, 5, 6, 8],
  square: [3, 5, 6, 8, 14],
  rectangle: [3, 6, 5, 9],
};

for (const world of WORLDS) {
  if (world.id === 'circle') continue;
  world.levels.forEach((level, i) => {
    test(`${world.id} bài ${i + 1}`, () => {
      const { faces, shapes } = analyze(level.segments, level.target);
      assert.strictEqual(shapes.length, EXPECTED[world.id][i]);

      // Mỗi hình phải ghép đúng từ các mảnh: tổng diện tích mảnh = diện tích hình.
      const area = (p) => Math.abs(p.reduce((s, [x, y], k) => {
        const [X, Y] = p[(k + 1) % p.length];
        return s + x * Y - X * y;
      }, 0) / 2);
      for (const shape of shapes) {
        const sum = shape.faces.reduce((s, f) => s + area(faces[f]), 0);
        assert.ok(Math.abs(sum - area(shape.polygon)) < 1e-3);
      }
      // Hai hình khác nhau phải có tập mảnh khác nhau.
      assert.strictEqual(new Set(shapes.map((s) => s.faces.join())).size, shapes.length);
    });
  });
}

test('màn chữ nhật không chứa hình vuông', () => {
  for (const level of WORLDS.find((w) => w.id === 'rectangle').levels) {
    assert.strictEqual(analyze(level.segments, 'square').shapes.length, 0);
  }
});

test('màn nhận biết có cả hình đúng lẫn hình gây nhiễu', () => {
  for (const level of WORLDS.find((w) => w.id === 'circle').levels) {
    const hits = level.pieces.filter((p) => p.type === 'circle').length;
    assert.ok(hits > 0 && hits < level.pieces.length);
  }
});
