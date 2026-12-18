// Only the footprint matters. Children choose their own colors and heights.
export const patterns = [
  { name: 'trái tim', rows: ['.#.#.', '#####', '#####', '.###.', '..#..'] },
  { name: 'máy bay', rows: ['..#..', '..#..', '#####', '..#..', '.###.'] },
  { name: 'bông hoa', rows: ['..#..', '.###.', '..#..', '#.#.#', '.###.'] },
];

export function matchesPattern(projection, pattern) {
  return pattern.rows.every((row, r) => [...row].every((mark, c) =>
    (mark === '#') === Boolean(projection[r][c])));
}
