/*
 * Dữ liệu màn chơi.
 *  - Màn nối nét: khai báo `segments` [x1,y1,x2,y2] (trục y hướng lên). Đáp án được tự tính.
 *  - Màn nhận biết (`pieces`): các hình rời, bé tìm đúng loại hình `target`.
 */
(function (root) {
  'use strict';

  /** Lưới ô: cells là danh sách [cột, hàng], w/h là kích thước một ô. */
  function cells(list, w = 1, h = 1) {
    return list.flatMap(([c, r]) => {
      const x = c * w, y = r * h, X = x + w, Y = y + h;
      return [[x, y, X, y], [X, y, X, Y], [X, Y, x, Y], [x, Y, x, y]];
    });
  }
  const grid = (cols, rows, w, h) =>
    cells(Array.from({ length: cols * rows }, (_, i) => [i % cols, Math.floor(i / cols)]), w, h);

  const circle = (x, y, r) => ({ type: 'circle', x, y, r });
  const square = (x, y, s) => ({ type: 'square', x, y, w: s, h: s });
  const rectangle = (x, y, w, h) => ({ type: 'rectangle', x, y, w, h });
  const triangle = (x, y, w, h) => ({ type: 'triangle', x, y, w, h });

  const SHAPES = {
    circle: { name: 'hình tròn', icon: '<circle cx="20" cy="20" r="15"/>' },
    triangle: { name: 'hình tam giác', icon: '<path d="M20 5 36 34H4Z"/>' },
    square: { name: 'hình vuông', icon: '<rect x="6" y="6" width="28" height="28"/>' },
    rectangle: { name: 'hình chữ nhật', icon: '<rect x="3" y="10" width="34" height="20"/>' },
  };

  const WORLDS = [
    {
      id: 'circle',
      title: 'Hình tròn',
      color: '#ff7aa8',
      levels: [
        { pieces: [circle(0, 0, 1), square(2.6, 0, 1.8), circle(5, 0.3, 0.7), triangle(1.3, -2.5, 2, 1.8), circle(4, -2.2, 1)] },
        // Chú robot
        { pieces: [
          square(0, 3, 2), circle(-0.45, 3.3, 0.3), circle(0.45, 3.3, 0.3), rectangle(0, 2.55, 0.9, 0.25),
          rectangle(0, 0.6, 2.8, 2.4), circle(0, 1.1, 0.45), triangle(0, -0.1, 1.2, 0.9),
          rectangle(-2, 0.9, 0.8, 1.6), rectangle(2, 0.9, 0.8, 1.6), circle(-2, -0.4, 0.4), circle(2, -0.4, 0.4),
          square(-0.8, -1.3, 1), square(0.8, -1.3, 1), triangle(0, 4.55, 1, 0.9),
        ] },
      ],
    },
    {
      id: 'triangle',
      title: 'Tam giác',
      color: '#ff9f43',
      levels: [
        { segments: [[0, 0, 6, 0], [6, 0, 3, 4.5], [3, 4.5, 0, 0], [3, 4.5, 3, 0]] },
        { segments: [[0, 0, 6, 0], [6, 0, 3, 4.5], [3, 4.5, 0, 0], [3, 4.5, 2, 0], [3, 4.5, 4, 0]] },
        // Hình trong đề bài mẫu
        { segments: [
          [0, 0, 6.33, 0], [0, 0, 1.95, 3], [1.95, 3, 4.95, 3], [4.95, 3, 6.33, 0],
          [1.95, 3, 1.95, 0], [1.95, 3, 3.95, 0], [4.95, 3, 3.95, 0],
        ] },
        { segments: [[0, 0, 6, 0], [6, 0, 3, 5], [3, 5, 0, 0], [3, 5, 3, 0], [1.5, 2.5, 4.5, 2.5]] },
        { segments: [...cells([[0, 0]], 4, 4), [0, 0, 4, 4], [0, 4, 4, 0]] },
      ],
    },
    {
      id: 'square',
      title: 'Hình vuông',
      color: '#2ec4b6',
      levels: [
        { segments: cells([[0, 0], [1, 0], [1, 1]]) },
        { segments: grid(2, 2) },
        { segments: cells([[0, 0], [1, 0], [0, 1], [1, 1], [2, 0]]) },
        { segments: grid(3, 2) },
        { segments: grid(3, 3) },
      ],
    },
    {
      id: 'rectangle',
      title: 'Chữ nhật',
      color: '#6c7bff',
      // Ô cố ý không vuông để bé không phải phân vân "vuông có là chữ nhật không".
      levels: [
        { segments: grid(2, 1, 1.6, 1) },
        { segments: grid(3, 1, 1.6, 1) },
        { segments: cells([[0, 0], [1, 0], [0, 1]], 1.6, 1) },
        { segments: grid(2, 2, 1.6, 1) },
      ],
    },
  ];

  WORLDS.forEach((w) => w.levels.forEach((l) => { l.target = w.id; }));

  const api = { WORLDS, SHAPES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Levels = api;
})(typeof window !== 'undefined' ? window : globalThis);
