// One step is a clockwise quarter turn. At step zero the landmark points up.
const pieces = {
  fish: { name: "Cá hề", mark: "Đầu cá", upright: 1 },
  turtle: { name: "Rùa biển", mark: "Đầu rùa", upright: 0 },
  sub: { name: "Tàu ngầm", mark: "Mũi tàu", upright: 1 },
  squid: { name: "Mực con", mark: "Đỉnh đầu", upright: 0 },
};

const levels = [
  // Start with familiar poses and a single step.
  ["fish", 1, 1],
  ["turtle", 0, 1],
  ["sub", 1, -1],
  ["squid", 0, -1],
  // Opposite directions and the return to the starting pose.
  ["fish", 3, 2],
  ["turtle", 1, -2],
  ["squid", 2, 4],
  ["sub", 0, -4],
  // New starting poses and longer paths.
  ["turtle", 2, -1],
  ["fish", 0, 3],
  ["sub", 2, -3],
  ["squid", 3, 3],
];
const wrap = (n) => ((n % 4) + 4) % 4;
const directions = ["lên trên", "sang phải", "xuống dưới", "sang trái"];
const fractions = ["", "¼", "½", "¾", "1"];
