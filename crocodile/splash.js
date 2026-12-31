// The spray uses the same clock as the jaw animation. All distances are
// in local water coordinates, so resizing never detaches it from the bite.
function waterSplash(canvas) {
  const ctx = canvas.getContext('2d');
  const drops = Array.from({ length: 80 }, (_, i) => {
    const a = i * 2.39996;
    const speed = 107 + ((i * 31) % 168);
    return {
      x: Math.sin(a) * speed,
      z: Math.cos(a) * speed,
      height: 112 + ((i * 71) % 261),
      radius: 0.62 + ((i * 137) % 47) / 20,
      delay: (i % 8) * 0.009,
    };
  });
  function ellipse(x, y, rx, ry, angle = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, 2 * Math.PI);
  }
  function bead(x, y, r, angle, stretch) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(1, stretch);
    const gel = ctx.createRadialGradient(-r * 0.4, -r * 0.38, 0.05 * r, 0, 0, r);
    gel.addColorStop(0, '#ffffff');
    gel.addColorStop(0.32, '#dbffff');
    gel.addColorStop(0.69, '#47dafa');
    gel.addColorStop(1, '#0787bd');
    ctx.fillStyle = gel;
    ellipse(0, 0, r, r);
    ctx.fill();
    ctx.strokeStyle = '#edffff';
    ctx.lineWidth = 0.47;
    ctx.stroke();
    ctx.restore();
  }
  function render(ms) {
    canvas.hidden = ms <= 0 || ms >= 850;
    if (canvas.hidden) return;
    const t = ms / 1000;
    ctx.setTransform(2, 0, 0, 2, 240, 294);
    ctx.clearRect(-120, -147, 240, 240);
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const age = t - 0.063 * i;
      if (age <= 0) continue;
      const r = 14 + 94 * Math.sqrt(age);
      ctx.globalAlpha = Math.max(0, 1 - age / 0.68);
      ellipse(0, 0, r, r * 0.235);
      ctx.strokeStyle = '#138ebc';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = '#eeffff';
      ctx.lineWidth = 1.7;
      ctx.stroke();
    }
    // A thin fan at the base breaks into droplets above the surface.
    const fan = Math.max(0, Math.sin(Math.PI * Math.min(1, t / 0.435)));
    if (fan > 0) {
      const gradient = ctx.createLinearGradient(0, -46 * fan, 0, 9);
      gradient.addColorStop(0, '#ffffff');
      gradient.addColorStop(0.39, '#91faff');
      gradient.addColorStop(1, '#079ad2aa');
      ctx.globalAlpha = 0.82 * fan;
      ctx.fillStyle = gradient;
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 1.4;
      for (const s of [-1, 1]) {
        ctx.save();
        ctx.scale(s, s === 1 ? 0.7 : 0.86);
        ctx.beginPath();
        ctx.moveTo(-3, 2);
        ctx.bezierCurveTo(13, -2, 12, -34 * fan, 8, -43 * fan);
        ctx.bezierCurveTo(19, -44 * fan, 18, -9 * fan, 28, -30 * fan);
        ctx.bezierCurveTo(32, -44 * fan, 42, -57 * fan, 49, -54 * fan);
        ctx.bezierCurveTo(41, -50 * fan, 30, -15 * fan, 41, -21 * fan);
        ctx.bezierCurveTo(51, -25 * fan, 57, -33 * fan, 66, -29 * fan);
        ctx.quadraticCurveTo(47, -20 * fan, 43, 0);
        ctx.quadraticCurveTo(23, 10, -3, 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }
    for (const d of drops) {
      const age = t - d.delay;
      if (age <= 0 || age > d.height / 510) continue;
      const h = d.height * age - 510 * age * age;
      const vy = d.height - 1020 * age;
      ctx.globalAlpha = Math.min(1, h / 4);
      bead(
        d.x * age * (1 - 0.5 * age),
        d.z * age * 0.24 - h,
        d.radius,
        Math.atan2(d.x, vy),
        1 + Math.abs(vy) / 230,
      );
    }
    ctx.globalAlpha = 1;
  }
  return {
    render,
    place(x, y, size) {
      Object.assign(canvas.style, { left: x + 'px', top: y + 'px', width: size + 'px' });
    },
  };
}
