async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.width = "512px";
  stage.style.height = "512px";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  const S = 2;

  function rand(seed) {
    let x = Math.sin(seed * 999.91) * 43758.5453;
    return x - Math.floor(x);
  }

  // Sky-like calm background
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#9fd5ed");
  sky.addColorStop(0.42, "#bde0ed");
  sky.addColorStop(0.55, "#89c6d6");
  sky.addColorStop(1, "#4e9fb1");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft reflected sky bands
  ctx.globalAlpha = 0.17;
  for (let i = 0; i < 16; i++) {
    const y = 115 + i * 35 + Math.sin(i * 2.3) * 8;
    const g = ctx.createLinearGradient(0, y, W, y);
    g.addColorStop(0, "rgba(255,255,255,0)");
    g.addColorStop(0.25, "rgba(255,255,255,.95)");
    g.addColorStop(0.5, "rgba(255,255,255,.16)");
    g.addColorStop(0.75, "rgba(255,255,255,.9)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, y, W, 3 + rand(i) * 5);
  }
  ctx.globalAlpha = 1;

  // Gentle horizontal water streaks
  ctx.lineCap = "round";
  for (let i = 0; i < 185; i++) {
    const y = rand(i) * H;
    const x = rand(i + 20) * W;
    const len = 15 + rand(i + 40) * 95;
    const a = 0.025 + rand(i + 60) * 0.08;
    ctx.strokeStyle = rand(i + 90) > 0.5
      ? `rgba(235,255,255,${a})`
      : `rgba(16,110,137,${a})`;
    ctx.lineWidth = 1 + rand(i + 110) * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * .45, y + Math.sin(i) * 2, x + len, y);
    ctx.stroke();
  }

  function ellipseReflection(x, y, rx, ry, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.filter = `blur(${Math.max(4, rx * .05)}px)`;
    const g = ctx.createRadialGradient(x, y + 30, 3, x, y + 30, rx);
    g.addColorStop(0, "rgba(255,255,255,.55)");
    g.addColorStop(.45, "rgba(245,255,255,.2)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y + 30, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Deep submerged shadows
  [[257, 356, 126, 39], [510, 356, 125, 40], [760, 356, 125, 40]].forEach((p, i) => {
    ellipseReflection(p[0], p[1], p[2], p[3], .28 - i * .035);
  });

  function petal(cx, cy, angle, length, width, alpha = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    const grad = ctx.createLinearGradient(0, 0, length, 0);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(.7, "#fffef7");
    grad.addColorStop(1, "#e8f0ee");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(-8, 5);
    ctx.bezierCurveTo(length * .16, -width * .65, length * .68, -width * .62, length, 0);
    ctx.bezierCurveTo(length * .68, width * .62, length * .16, width * .58, -8, 5);
    ctx.fill();

    ctx.strokeStyle = "rgba(190,211,211,.4)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, 1);
    ctx.quadraticCurveTo(length * .48, 3, length * .9, 0);
    ctx.stroke();
    ctx.restore();
  }

  function flower(cx, cy, scale, seed) {
    const outer = [
      [-Math.PI * .965, 1.0],
      [-Math.PI * .845, .9],
      [-Math.PI * .725, 1.08],
      [-Math.PI * .585, .93],
      [-Math.PI * .43, 1.04],
      [-Math.PI * .29, .94],
      [-Math.PI * .13, 1.1],
      [0, .98],
      [Math.PI * .13, 1.06],
      [Math.PI * .29, .91],
      [Math.PI * .44, 1.08],
      [Math.PI * .6, .94],
      [Math.PI * .765, 1.06],
      [Math.PI * .9, .9]
    ];

    ctx.save();
    ctx.shadowColor = "rgba(24,82,91,.35)";
    ctx.shadowBlur = 18 * scale;
    ctx.shadowOffsetY = 7 * scale;
    outer.forEach(p => petal(cx, cy, p[0], length = (70 + (seed % 3) * 18) * scale, (18 + (seed % 2) * 8) * scale, .96));
    ctx.restore();

    // subtle underside
    const underside = ctx.createRadialGradient(cx, cy - 5, 2, cx, cy, 48 * scale);
    underside.addColorStop(0, "#b7d8d5");
    underside.addColorStop(.45, "#e7f5f0");
    underside.addColorStop(.8, "#ffffff");
    underside.addColorStop(1, "rgba(185,220,216,.5)");
    ctx.fillStyle = underside;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 30 * scale, 23 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Yellow center
    ctx.save();
    ctx.shadowColor = "rgba(96,69,12,.38)";
    ctx.shadowBlur = 5 * scale;
    ctx.shadowOffsetY = 2 * scale;
    const center = ctx.createRadialGradient(cx - 5 * scale, cy - 5 * scale, 1, cx, cy, 18 * scale);
    center.addColorStop(0, "#fff08a");
    center.addColorStop(.28, "#f7c946");
    center.addColorStop(.72, "#dfa928");
    center.addColorStop(1, "#b77b18");
    ctx.fillStyle = center;
    ctx.beginPath();
    ctx.arc(cx, cy, 15 * scale, 0, Math.PI * 2);
    ctx.fill();

    // pollen dots
    for (let i = 0; i < 22; i++) {
      const a = rand(seed + i * 4) * Math.PI * 2;
      const r = rand(seed + i * 7) * 10 * scale;
      ctx.fillStyle = `rgba(125,79,10,${.3 + rand(seed + i) * .45})`;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, (1 + rand(seed + i * 3)) * scale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  flower(255, 357, 1.13, 3);
  flower(511, 355, 1.14, 11);
  flower(762, 357, 1.12, 19);

  // Ripples
  function ripple(cx, cy, seed, count) {
    for (let i = 0; i < count; i++) {
      const t = (i + 1) / count;
      const rx = 43 + t * 112;
      const ry = 12 + t * 22;
      const y = cy + Math.sin(seed + i) * 4;
      ctx.save();
      ctx.globalAlpha = .32 - t * .15;
      ctx.strokeStyle = i % 3 === 0 ? "#ffffff" : "#7dbec8";
      ctx.lineWidth = i % 4 === 0 ? 2.2 : 1;
      ctx.beginPath();
      ctx.ellipse(cx, y, rx, ry, Math.sin(seed + i) * .07, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }
  ripple(255, 356, 4, 8);
  ripple(511, 354, 15, 8);
  ripple(762, 356, 26, 8);

  // Foreground ripples and glints
  for (let i = 0; i < 44; i++) {
    const x = rand(i + 200) * W;
    const y = 280 + rand(i + 210) * 340;
    ctx.strokeStyle = `rgba(255,255,255,${.08 + rand(i) * .13})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 25 + rand(i) * 45, y - 2, x + 65 + rand(i) * 70, y);
    ctx.stroke();
  }

  // A few translucent reeds / water plants at the sides
  ctx.save();
  ctx.strokeStyle = "rgba(31,102,87,.36)";
  ctx.lineWidth = 3;
  for (const x of [45, 935]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(x, 512);
      ctx.quadraticCurveTo(x - 18 + i * 8, 420, x + (i - 1) * 25, 330 - i * 20);
      ctx.stroke();
    }
  }
  ctx.restore();
}