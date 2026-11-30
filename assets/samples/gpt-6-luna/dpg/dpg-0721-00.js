async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "display:block;width:100%;height:100%;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 74129;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const water = ctx.createLinearGradient(0, 0, 460, 512);
  water.addColorStop(0, "#86d8eb");
  water.addColorStop(0.28, "#43b9d8");
  water.addColorStop(0.62, "#168fb7");
  water.addColorStop(1, "#08769e");
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, 512, 512);

  // Soft reflections of the open sky.
  for (let i = 0; i < 34; i++) {
    const x = rand() * 560 - 24;
    const y = rand() * 520;
    const w = 25 + rand() * 110;
    const h = 2 + rand() * 8;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, (rand() - 0.5) * 0.12, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${i % 3 === 0 ? "225,249,250" : "183,237,245"},${0.025 + rand() * 0.055})`;
    ctx.fill();
  }

  // Fine, gently wandering lines give the water a glassy, rippled texture.
  for (let i = 0; i < 190; i++) {
    const y = rand() * 512;
    const x = rand() * 550 - 35;
    const len = 8 + rand() * 78;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.48, y + (rand() - 0.5) * 3, x + len, y + (rand() - 0.5) * 2);
    ctx.strokeStyle = `rgba(${rand() > 0.5 ? "222,250,250" : "4,91,128"},${0.035 + rand() * 0.075})`;
    ctx.lineWidth = 0.5 + rand() * 1.1;
    ctx.stroke();
  }

  function ripple(x, y, rx, ry, alpha = 0.22) {
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.ellipse(x, y, rx + i * 9, ry + i * 2.8, -0.08, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(225,250,250,${alpha / (1 + i * 0.8)})`;
      ctx.lineWidth = i === 0 ? 1.4 : 0.85;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(x + 3, y + 8, rx * 0.9, ry * 0.72, -0.08, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(3,91,123,0.11)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function lilyPad(x, y, rx, ry, rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    const g = ctx.createLinearGradient(-rx, -ry, rx, ry);
    g.addColorStop(0, "#3aa98d");
    g.addColorStop(0.55, "#218b79");
    g.addColorStop(1, "#12695f");
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "rgba(171,225,193,0.38)";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Small notch and fine veins.
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(rx * 0.42, -ry * 0.15);
    ctx.lineTo(rx * 0.30, ry * 0.13);
    ctx.closePath();
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";

    ctx.strokeStyle = "rgba(190,232,197,0.28)";
    ctx.lineWidth = 0.65;
    for (let a = -2.6; a <= 2.65; a += 0.42) {
      const ex = Math.cos(a) * rx * 0.88;
      const ey = Math.sin(a) * ry * 0.88;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(ex * 0.5, ey * 0.38, ex, ey);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Lilypads sit beneath the blooms, mostly submerged in the blue water.
  lilyPad(142, 191, 45, 19, -0.22);
  lilyPad(355, 228, 41, 18, 0.18);
  lilyPad(246, 374, 49, 21, -0.12);

  function petalPath(length, width) {
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.bezierCurveTo(-width * 0.65, length * 0.23, -width * 0.58, length * 0.78, 0, length);
    ctx.bezierCurveTo(width * 0.58, length * 0.78, width * 0.65, length * 0.23, 0, 5);
    ctx.closePath();
  }

  function drawPetal(cx, cy, angle, length, width, shade = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    petalPath(length, width);

    const grad = ctx.createLinearGradient(-width * 0.7, 0, width * 0.5, length);
    grad.addColorStop(0, shade ? "#e5edf0" : "#fffefa");
    grad.addColorStop(0.28, shade ? "#f5f8f8" : "#ffffff");
    grad.addColorStop(0.77, "#fffdf7");
    grad.addColorStop(1, "#e8edef");
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = "rgba(176,194,198,0.52)";
    ctx.lineWidth = 0.55;
    ctx.stroke();

    // A delicate central vein catches the light.
    ctx.beginPath();
    ctx.moveTo(0, 9);
    ctx.quadraticCurveTo((rand() - 0.5) * 2, length * 0.52, 0, length * 0.91);
    ctx.strokeStyle = "rgba(197,207,205,0.38)";
    ctx.lineWidth = 0.65;
    ctx.stroke();
    ctx.restore();
  }

  function flower(cx, cy, radius, phase) {
    ripple(cx, cy + radius * 0.76, radius * 1.02, radius * 0.25, 0.24);

    // A soft shadow beneath the petals anchors each blossom to the surface.
    const shadow = ctx.createRadialGradient(cx, cy + 5, 2, cx, cy + 5, radius * 1.35);
    shadow.addColorStop(0, "rgba(1,68,94,0.24)");
    shadow.addColorStop(1, "rgba(1,68,94,0)");
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 8, radius * 1.3, radius * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();

    const count = 17;
    for (let i = 0; i < count; i++) {
      const a = phase + (i / count) * Math.PI * 2;
      const variation = 0.91 + rand() * 0.16;
      drawPetal(cx, cy, a, radius * variation, radius * (0.22 + rand() * 0.055), i % 4 === 0);
    }

    // Shorter inner petals create the layered, cupped center.
    for (let i = 0; i < 11; i++) {
      const a = phase + 0.18 + (i / 11) * Math.PI * 2;
      drawPetal(cx, cy - 1, a, radius * (0.63 + rand() * 0.12), radius * (0.19 + rand() * 0.035), i % 3 === 0);
    }

    const center = ctx.createRadialGradient(cx - 3, cy - 4, 1, cx, cy, radius * 0.25);
    center.addColorStop(0, "#ffe89a");
    center.addColorStop(0.55, "#f4c84f");
    center.addColorStop(1, "#d89a25");
    ctx.beginPath();
    ctx.ellipse(cx, cy, radius * 0.22, radius * 0.18, 0, 0, Math.PI * 2);
    ctx.fillStyle = center;
    ctx.fill();

    for (let i = 0; i < 23; i++) {
      const a = rand() * Math.PI * 2;
      const r = radius * (0.04 + rand() * 0.14);
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.78, 0.75 + rand() * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? "#fff0b4" : "#b9781f";
      ctx.fill();
    }
  }

  flower(140, 175, 36, -0.15);
  flower(356, 216, 32, 0.24);
  flower(247, 359, 39, -0.3);

  // A final veil of tiny highlights softens the water around the flowers.
  for (let i = 0; i < 75; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 0.35 + rand() * 0.8;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 2.2, r * 0.55, (rand() - 0.5) * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(235,253,251,${0.08 + rand() * 0.17})`;
    ctx.fill();
  }
}