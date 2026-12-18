// All tops and cutouts share the same paths, viewed at the same angle.
const Toys = (() => {
  function polygon(points, radius = 9) {
    const near = ([x, y], [a, b]) => {
      const fraction = Math.min(0.46, radius / Math.hypot(a - x, b - y));
      return [x + (a - x) * fraction, y + (b - y) * fraction].map((n) => n.toFixed(2)).join(" ");
    };
    return (
      points
        .map((p, i) => {
          const incoming = near(p, points[(i + points.length - 1) % points.length]);
          const outgoing = near(p, points[(i + 1) % points.length]);
          return (i ? "L" : "M") + incoming + "Q" + p.join(" ") + " " + outgoing;
        })
        .join("") + "Z"
    );
  }
  // Trace each outline on a 4 × 4 grid. The notch and its mirror are different
  // puzzles because turning a solid block never flips it over.
  const shapes = {};
  function pair(name, label, points) {
    const outline = points.map(([x, y]) => [(x - 2) * 40, (y - 2) * 40]);
    shapes[name] = [label + " A", polygon(outline, 6)];
    shapes[name + "Flip"] = [
      label + " B",
      polygon(
        outline.map(([x, y]) => [-x, y]),
        6,
      ),
    ];
  }

  pair("hook", "móc kép", [
    [0, 0],
    [3, 0],
    [3, 1],
    [2, 1],
    [2, 2],
    [4, 2],
    [4, 4],
    [3, 4],
    [3, 3],
    [1, 3],
    [1, 1],
    [0, 1],
  ]);
  pair("step", "bậc thang", [
    [0, 0],
    [2, 0],
    [2, 1],
    [3, 1],
    [3, 2],
    [4, 2],
    [4, 4],
    [3, 4],
    [3, 3],
    [1, 3],
    [1, 2],
    [0, 2],
  ]);
  pair("fork", "chạc lệch", [
    [0, 0],
    [1, 0],
    [1, 1],
    [3, 1],
    [3, 0],
    [4, 0],
    [4, 3],
    [3, 3],
    [3, 2],
    [2, 2],
    [2, 4],
    [1, 4],
    [1, 3],
    [0, 3],
  ]);
  pair("wave", "sóng nhọn", [
    [-0.45, 1.2],
    [0.65, 0.22],
    [2.05, 1.75],
    [3.35, 0.22],
    [4.48, 1.25],
    [3.9, 3.48],
    [3.05, 2.42],
    [2.1, 3.83],
    [0.63, 1.96],
    [0.13, 2.5],
  ]);
  pair("key", "chìa khóa", [
    [0, 0],
    [3, 0],
    [3, 1],
    [4, 1],
    [4, 2],
    [2, 2],
    [2, 3],
    [3, 3],
    [3, 4],
    [1, 4],
    [1, 1],
    [0, 1],
  ]);
  pair("tower", "tháp đôi", [
    [0, 0],
    [1, 0],
    [1, 1],
    [2, 1],
    [2, 0],
    [4, 0],
    [4, 3],
    [3, 3],
    [3, 4],
    [2, 4],
    [2, 2],
    [1, 2],
    [1, 3],
    [0, 3],
  ]);
  pair("lightning", "tia sét", [
    [-0.32, 1.1],
    [1.06, -0.21],
    [2.18, 1.51],
    [3.4, 0.4],
    [4.44, 1.58],
    [3.66, 2.42],
    [3.33, 2.05],
    [1.87, 4.12],
    [0.86, 2.04],
    [0.38, 2.5],
  ]);
  pair("crank", "tay quay", [
    [0, 0],
    [2, 0],
    [2, 1],
    [1, 1],
    [1, 2],
    [3, 2],
    [3, 0],
    [4, 0],
    [4, 3],
    [2, 3],
    [2, 4],
    [0, 4],
  ]);
  pair("bridge", "cầu gấp khúc", [
    [0, 1],
    [1, 1],
    [1, 0],
    [4, 0],
    [4, 2],
    [3, 2],
    [3, 1],
    [2, 1],
    [2, 3],
    [4, 3],
    [4, 4],
    [1, 4],
    [1, 2],
    [0, 2],
  ]);
  pair("crown", "vương miện", [
    [0, 0],
    [1, 0],
    [1, 1],
    [2, 1],
    [2, 0],
    [4, 0],
    [4, 3],
    [3, 3],
    [3, 2],
    [2, 2],
    [2, 4],
    [1, 4],
    [1, 3],
    [0, 3],
  ]);
  pair("rail", "đường ray", [
    [0, 0],
    [1, 0],
    [1, 2],
    [2, 2],
    [2, 0],
    [4, 0],
    [4, 1],
    [3, 1],
    [3, 3],
    [2, 3],
    [2, 4],
    [0, 4],
  ]);
  pair("fin", "vây cá", [
    [0, 1],
    [1, 0],
    [2, 1],
    [3, 0],
    [4, 1],
    [3, 2],
    [4, 3],
    [3, 4],
    [2, 3],
    [1, 4],
    [1, 2],
  ]);

  // Top highlight, face, bright edge, shaded edge and rim.
  const colors = [
    ["#fff782", "#ffbe0d", "#ffad06", "#f57103", "#db6509"],
    ["#83e7ff", "#339cff", "#168ff7", "#1251cb", "#1752b1"],
    ["#e3a7ff", "#af62ff", "#9c55fc", "#6626c5", "#6124b8"],
    ["#ffb191", "#ff6058", "#ff6244", "#dc2b43", "#c42742"],
    ["#baff67", "#69e33c", "#57d52d", "#139844", "#12883c"],
    ["#ffa9df", "#ff58ac", "#fd4a95", "#d42173", "#c91964"],
  ];

  function gradient(id, values, vertical = false) {
    return `<linearGradient id="${id}" x2="${vertical ? ".2" : "1"}" y2="${vertical ? 1 : 0}">${values.map((color, i) => `<stop offset="${i / (values.length - 1)}" stop-color="${color}"/>`).join("")}</linearGradient>`;
  }
  function define() {
    const defs = document.querySelector(".defs defs");
    defs.insertAdjacentHTML(
      "beforeend",
      Object.entries(shapes)
        .map(([name, [, path]]) => `<path id="shape-${name}" d="${path}"/>`)
        .join("") +
        colors
          .map(
            ([light, face, edge, shade], i) =>
              gradient("top" + i, [light, face], true) +
              gradient("side" + i, [shade, edge, edge, shade, edge, shade, shade]),
          )
          .join("") +
        gradient("inside", ["#311742", "#642459"], true) +
        gradient("wall", ["#9d336c", "#76205d", "#b84578", "#8f2259"]) +
        gradient("blush", ["#ffabb1", "#ff8399"], true),
    );
  }

  function use(name, offset, fill, stroke = fill, width = 1) {
    return `<g transform="translate(160 ${104 + offset}) scale(1 .69)"><use href="#shape-${name}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/></g>`;
  }

  function block(name, color, turns, fitted = false) {
    const rim = colors[color][4],
      height = fitted ? 6 : 36;
    const side = "url(#side" + color + ")";
    // Overlapping slices keep concave edges continuous, even when the block turns.
    let edge = "";
    for (let y = height; y > 0; y -= 2) edge += use(name, y, side, side, 3.3);
    return `<svg viewBox="0 ${fitted ? 0 : 18} 320 ${fitted ? 320 : 220}" class="toy" style="--angle:${turns * 90}deg" aria-hidden="true">
      <g transform="translate(0 ${fitted ? -height : 0})">
        ${use(name, height + 1, rim, rim, 5)}${edge}
        ${use(name, 0, colors[color][0], rim, 3)}
        <g opacity=".78">${use(name, 1, "none", "white", 2)}</g>
        ${use(name, 4, "url(#top" + color + ")", "none")}
      </g>
    </svg>`;
  }

  function box(name, turns) {
    return `<img src="art/box.svg" draggable="false" alt="">
      <svg viewBox="0 0 320 320" class="hole" aria-hidden="true" style="--angle:${turns * 90}deg">
        <clipPath id="cut-${name}"><use href="#shape-${name}" transform="translate(160 104) scale(1 .69) rotate(${turns * 90})"/></clipPath>
        ${use(name, 3, "#ffd0ed", "#ffd0ed", 8)}
        ${use(name, 0, "url(#wall)", "#b62969", 6)}
        <g clip-path="url(#cut-${name})">${use(name, 15, "url(#inside)", "#672052", 2)}</g>
      </svg>
      <svg class="face" viewBox="0 0 320 320" aria-hidden="true">
        <g fill="url(#blush)"><ellipse cx="98" cy="254" rx="15" ry="8"/><ellipse cx="222" cy="254" rx="15" ry="8"/></g>
        <g class="eyes">
          ${[121, 199]
            .map(
              (x) => `<g transform="translate(${x} 242)">
            <ellipse rx="10.8" ry="13.5" fill="#3f2344"/><circle cx="-3" cy="-5" r="4.2" fill="white"/><circle cx="4" cy="5" r="2" fill="#ba91c3"/>
          </g>`,
            )
            .join("")}
        </g>
        <g fill="none" stroke="#422444" stroke-width="5" stroke-linecap="round">
          <path class="happy" d="M110 245q11-19 22 0m56 0q11-19 22 0"/>
          <path class="smile" d="M148 253q12 16 24 0"/>
          <g class="happy"><path d="M144 253q16 3 32 0c-1 27-31 27-32 0" fill="#5e2242" stroke-width="3"/><path d="M150 265q10-9 20 0-10 11-20 0" stroke="none" fill="#ff7386"/></g>
          <ellipse class="surprise" cx="160" cy="257" rx="7" ry="9" fill="#673054"/>
        </g>
      </svg>`;
  }
  return { define, block, box, label: (name) => shapes[name][0] };
})();
