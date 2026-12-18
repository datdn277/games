// Coordinates are on the same horizontal plane for every sheet. One unit of
// depth separates adjacent sheets. The camera never changes the x coordinate.
const Layers = (() => {
  const palette = {
    Y: ["vàng", "#fff076", "#ffda24", "#ffb714", "#e48409", "#803617"],
    G: ["xanh lá", "#86ffd7", "#21e7a4", "#06c58f", "#04976f", "#075953"],
    P: ["hồng", "#ff94c9", "#ff519a", "#ff3483", "#ce1e70", "#821657"],
    B: ["xanh dương", "#86f2ff", "#29caff", "#148fee", "#1661c6", "#213184"],
  };
  const slot = (x, y, shape = "tròn", radius = 26) => {
    const r = radius;
    let d;
    if (shape === "tròn") d = `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
    if (shape === "thoi") d = `M${x} ${y - r}l${r} ${r} -${r} ${r} -${r} -${r}Z`;
    if (shape === "vuông") d = `M${x - r} ${y - r}h${2 * r}v${2 * r}h-${2 * r}Z`;
    if (shape === "tam giác") {
      const sign = Math.sign(x);
      d = `M${x + sign * 43} ${y}l${-sign * 68} -48v96Z`;
    }
    return { x, y, d, shape };
  };
  const triangles = [slot(-72, 0, "tam giác"), slot(0, 0, "thoi", 32), slot(72, 0, "tam giác")];
  const three = [slot(-75, 0), slot(0, 0), slot(75, 0)];
  const four = [slot(0, -62), slot(-64, 0), slot(64, 0), slot(0, 62)];
  const five = [slot(0, -82, "thoi", 30), slot(-82, 0), slot(0, 0, "vuông", 23), slot(82, 0), slot(0, 82, "thoi", 30)];
  const six = [
    [-20, -59],
    [42, -42],
    [-81, 0],
    [81, 0],
    [-42, 42],
    [20, 59],
  ].map(([x, y]) => slot(x, y, "tròn", 22));
  const grid = [
    [0, -93],
    [-47, -47],
    [47, -47],
    [-93, 0],
    [0, 0],
    [93, 0],
    [-47, 47],
    [47, 47],
    [0, 93],
  ].map(([x, y]) => slot(x, y, "tròn", 22));

  // Each string lists the slots cut out of one intermediate sheet.
  // The top has every hole, the bottom is solid.
  const levels = [
    [triangles, "YGP", "02"],
    [three, "YBP", "1"],
    [triangles, "YPG", "12"],
    [four, "YGB", "03"],
    [four, "YBP", "013"],
    [five, "YGP", "024"],
    [six, "YBP", "0245"],
    [six, "YPG", "134"],
    [three, "YGBP", "02", "12"],
    [four, "YBPG", "123", "03"],
    [six, "YGBP", "0135", "1354"],
    [grid, "YBGP", "023568", "01278"],
  ].map(([slots, colors, ...cuts]) => {
    const sheets = [...colors].map((color, i) => ({
      color,
      holes: slots.map((_, j) => !i || (cuts[i - 1] || "").includes(j)),
    }));
    const depths = slots.map((_, i) => sheets.findIndex((sheet) => !sheet.holes[i]));
    return { slots, sheets, depths };
  });

  function options({ depths, sheets }, number) {
    const last = sheets.length - 1;
    const wrong = (indices) => depths.map((d, i) => (indices.includes(i) ? (d % last) + 1 : d));
    const a = number === 0 ? wrong([1]) : wrong([number % depths.length]);
    const b = number < 3 ? wrong(depths.map((_, i) => i)) : wrong([0, depths.length - 1]);
    const choices = [a, b];
    choices.splice(Math.floor(Math.random() * 3), 0, depths);
    return choices;
  }

  const outline = "M-9 -156Q0 -165 9 -156L156 -9Q165 0 156 9L9 156Q0 165 -9 156L-156 9Q-165 0 -156 -9Z";
  const gradients = Object.entries(palette)
    .map(
      ([id, [, light, main, dark, side]]) => `
    <linearGradient id="face${id}" x1=".29" y1="0" x2=".67" y2="1">
      <stop stop-color="${light}"/><stop offset=".52" stop-color="${main}"/><stop offset="1" stop-color="${dark}"/>
    </linearGradient>
    <linearGradient id="rim${id}">
      <stop stop-color="${side}"/><stop offset=".04" stop-color="${dark}"/><stop offset=".46" stop-color="${side}"/>
      <stop offset=".5" stop-color="${main}"/><stop offset=".55" stop-color="${side}"/><stop offset="1" stop-color="${side}"/>
    </linearGradient>`,
    )
    .join("");

  // Repeating the perforated outline below the face gives the holes real
  // inner walls, so the lower sheet shows through as the camera rises.
  function plate(slots, { color, holes }, result) {
    const path = outline + slots.map(({ d }, i) => (holes[i] ? d : "")).join("");
    const edge = palette[color][5];
    return `<g fill-rule="evenodd" stroke-linejoin="round">
      <path d="${path}" class="lower" fill="url(#rim${color})" stroke="${edge}" stroke-width="5"/>
      <path d="${path}" class="middle" fill="url(#rim${color})" stroke="url(#rim${color})" stroke-width="3"/>
      <path d="${path}" fill="url(#face${color})" stroke="${edge}" stroke-width="4.2"/>
      <path d="M-151 -4 -6 -149Q0 -155 6 -149L151 -4" fill="none" stroke="#fff" stroke-opacity=".52" stroke-width="5" stroke-linecap="round"/>
      ${result ? slots.map(({ d }, i) => `<path d="${d}" fill="url(#face${result[i]})" stroke="${palette[result[i]][5]}" stroke-width="4.5"/>`).join("") : ""}
    </g>`;
  }
  function answer({ slots, sheets }, depths) {
    const solid = { color: sheets[0].color, holes: [] };
    const result = depths.map((d) => sheets[d].color);
    return `<svg viewBox="-176 -176 352 352" aria-hidden="true">${plate(slots, solid, result)}</svg>`;
  }
  return { palette, gradients, levels, options, plate, answer };
})();
