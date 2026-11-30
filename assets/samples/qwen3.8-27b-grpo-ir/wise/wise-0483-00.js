async function render(stage) {
  const W = 1024, H = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let seed = 918273;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  function gradient(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  }

  // Sky
  ctx.fillStyle = gradient(0, 0, 0, 590, [
    [0, "#8799a0"],
    [0.28, "#aeb6b4"],
    [0.58, "#d2c9b4"],
    [0.82, "#c9b990"],
    [1, "#a79a73"]
  ]);
  ctx.fillRect(0, 0, W, 610);

  // Soft autumn clouds
  ctx.save();
  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 28; i++) {
    const x = rnd() * W;
    const y = 55 + rnd() * 320;
    const rx = 90 + rnd() * 230;
    const ry = 13 + rnd() * 42;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
    g.addColorStop(0, "rgba(245,242,226,.85)");
    g.addColorStop(0.5, "rgba(225,224,211,.36)");
    g.addColorStop(1, "rgba(210,213,204,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rnd() * 0.12 - 0.06, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Pale distant light
  const glow = ctx.createRadialGradient(680, 420, 10, 680, 420, 330);
  glow.addColorStop(0, "rgba(255,242,198,.38)");
  glow.addColorStop(0.5, "rgba(244,222,170,.13)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 620);

  // Distant tree line
  ctx.fillStyle = "#706f57";
  ctx.beginPath();
  ctx.moveTo(0, 548);
  for (let x = 0; x <= W; x += 9) {
    const h = 8 + rnd() * 27 + (x > 170 && x < 380 ? 15 : 0);
    ctx.lineTo(x, 550 - h);
  }
  ctx.lineTo(W, 610);
  ctx.lineTo(0, 610);
  ctx.closePath();
  ctx.fill();

  // Field base
  ctx.fillStyle = gradient(0, 540, 0, H, [
    [0, "#9e9265"],
    [0.18, "#b3a069"],
    [0.52, "#8f7b49"],
    [1, "#695433"]
  ]);
  ctx.fillRect(0, 540, W, H - 540);

  // Furrows / field perspective
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 54; i++) {
    const horizonX = 500 + (rnd() - 0.5) * 260;
    const bottomX = horizonX + (rnd() - 0.5) * 920;
    ctx.beginPath();
    ctx.moveTo(horizonX, 545 + rnd() * 15);
    ctx.quadraticCurveTo(
      lerp(horizonX, bottomX, 0.42) + (rnd() - 0.5) * 45,
      750,
      bottomX, H
    );
    ctx.strokeStyle = i % 3 === 0
      ? "rgba(71,55,28,.20)"
      : "rgba(220,195,118,.10)";
    ctx.lineWidth = 1 + rnd() * 5;
    ctx.stroke();
  }
  ctx.restore();

  // Horizontal texture bands
  for (let y = 565; y < H; y += 7 + rnd() * 8) {
    const t = (y - 550) / 474;
    ctx.strokeStyle = `rgba(65,48,25,${0.035 + t * 0.08})`;
    ctx.lineWidth = 1 + t * 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= W; x += 30) {
      ctx.lineTo(x, y + Math.sin(x * 0.018 + y) * (1 + t * 3));
    }
    ctx.stroke();
  }

  function stalk(x, baseY, topY, bend, color, width, grain) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.bezierCurveTo(
      x + bend * 0.12, baseY - (baseY - topY) * 0.28,
      x + bend * 0.62, topY + (baseY - topY) * 0.25,
      x + bend, topY
    );
    ctx.stroke();

    const hx = x + bend;
    const hy = topY;
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(bend * 0.004);
    const h = 18 + grain * 18;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(0.7, width * 0.52);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -h);
    ctx.stroke();
    for (let j = 0; j < 5; j++) {
      const yy = -h + 4 + j * 3;
      ctx.beginPath();
      ctx.moveTo(0, yy);
      ctx.lineTo(-4 - grain * 2, yy - 4);
      ctx.moveTo(0, yy + 1);
      ctx.lineTo(4 + grain * 2, yy - 4);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Distant wheat sea
  ctx.save();
  for (let i = 0; i < 1500; i++) {
    const y = 550 + Math.pow(rnd(), 1.7) * 145;
    const depth = (y - 545) / 150;
    const x = rnd() * W;
    const h = 5 + depth * 32 + rnd() * 10;
    const col = rnd() < 0.48
      ? `rgba(91,76,39,${0.35 + depth * .35})`
      : `rgba(186,158,83,${0.25 + depth * .35})`;
    stalk(x, y, y - h, (rnd() - .5) * (4 + depth * 12), col, 0.7 + depth * 1.2, rnd());
  }
  ctx.restore();

  // Midground wheat heads and stems
  ctx.save();
  for (let i = 0; i < 700; i++) {
    const y = 650 + rnd() * 265;
    const depth = (y - 640) / 270;
    const x = rnd() * W;
    const h = 18 + depth * 105 + rnd() * 35;
    const gold = rnd();
    const color = gold < 0.27
      ? `rgba(81,61,28,${0.48 + depth * .35})`
      : gold < 0.66
        ? `rgba(154,119,49,${0.5 + depth * .35})`
        : `rgba(210,174,84,${0.45 + depth * .35})`;
    stalk(x, y, y - h, (rnd() - .5) * (8 + depth * 48), color, 0.8 + depth * 2.1, 0.55 + depth);
  }
  ctx.restore();

  // Foreground prominent stalks
  ctx.save();
  for (let i = 0; i < 260; i++) {
    const y = 780 + rnd() * 270;
    const x = rnd() * W;
    const h = 70 + rnd() * 180;
    const color = rnd() < 0.43 ? "rgba(82,59,27,.82)" : (rnd() < .6 ? "rgba(170,126,49,.88)" : "rgba(215,174,79,.9)");
    stalk(x, y, y - h, (rnd() - .5) * 55, color, 1.6 + rnd() * 2.3, 1);
  }
  ctx.restore();

  // Foreground blades
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 420; i++) {
    const x = rnd() * W;
    const y = 830 + rnd() * 210;
    const h = 30 + rnd() * 145;
    ctx.strokeStyle = rnd() < .55 ? "rgba(80,61,28,.62)" : "rgba(184,143,59,.62)";
    ctx.lineWidth = 1 + rnd() * 2.3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rnd() - .5) * 20, y - h * .55, x + (rnd() - .5) * 42, y - h);
    ctx.stroke();
  }
  ctx.restore();

  // Warm low haze at horizon
  ctx.fillStyle = gradient(0, 490, 0, 625, [
    [0, "rgba(244,216,153,0)"],
    [.5, "rgba(238,211,154,.13)"],
    [1, "rgba(238,211,154,0)"]
  ]);
  ctx.fillRect(0, 480, W, 160);

  // Subtle vignette
  const vignette = ctx.createRadialGradient(W / 2, H / 2, 370, W / 2, H / 2, 760);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(30,24,16,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // Fine film grain
  const image = ctx.getImageData(0, 0, W, H);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - 0.5) * 7;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(image, 0, 0);
}