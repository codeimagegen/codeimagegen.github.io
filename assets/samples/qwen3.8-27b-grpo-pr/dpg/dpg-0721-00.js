async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const rand = (a, b) => a + Math.random() * (b - a);

  const water = ctx.createLinearGradient(0, 0, 0, H);
  water.addColorStop(0, "#168fc4");
  water.addColorStop(0.28, "#12a9d0");
  water.addColorStop(0.62, "#087ebd");
  water.addColorStop(1, "#07568e");
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(250, 80, 10, 250, 160, 420);
  glow.addColorStop(0, "rgba(177,242,255,.58)");
  glow.addColorStop(.35, "rgba(106,220,244,.22)");
  glow.addColorStop(1, "rgba(0,65,125,.2)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.filter = "blur(12px)";
  for (let i = 0; i < 18; i++) {
    ctx.fillStyle = `rgba(160,239,255,${rand(.025, .075)})`;
    ctx.beginPath();
    ctx.ellipse(rand(-40, 520), rand(25, 500), rand(80, 210), rand(8, 28), rand(-.2, .2), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  function ripple(x, y, rx, ry, alpha = .4) {
    ctx.save();
    ctx.strokeStyle = `rgba(195,248,255,${alpha})`;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  for (let i = 0; i < 90; i++) {
    const x = rand(0, W), y = rand(0, H);
    const rx = rand(8, 48);
    ctx.save();
    ctx.globalAlpha = rand(.06, .2);
    ctx.strokeStyle = i % 3 ? "#9deef8" : "#064d8a";
    ctx.lineWidth = rand(.3, 1.4);
    ctx.beginPath();
    ctx.ellipse(x, y, rx, rand(1.5, 6), rand(-.08, .08), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawLeaf(x, y, r, rot, opacity = .8) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const g = ctx.createRadialGradient(-r * .25, -r * .35, r * .1, 0, 0, r);
    g.addColorStop(0, "rgba(208,255,166,.95)");
    g.addColorStop(.45, "rgba(79,173,107,.9)");
    g.addColorStop(1, "rgba(8,91,87,.9)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-r, 0);
    ctx.bezierCurveTo(-r * .82, -r * .86, r * .76, -r * .83, r, 0);
    ctx.bezierCurveTo(r * .42, r * .16, r * .18, r * .35, r * .04, r * .74);
    ctx.lineTo(0, r * .08);
    ctx.lineTo(-r * .8, 0);
    ctx.fill();
    ctx.strokeStyle = "rgba(176,244,158,.5)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.globalAlpha = opacity;
    ctx.restore();
  }

  drawLeaf(96, 401, 60, -.45, .8);
  drawLeaf(437, 355, 51, .55, .75);
  drawLeaf(340, 457, 48, -.1, .65);
  drawLeaf(143, 160, 33, .6, .55);

  function drawFlower(x, y, scale, rotation = 0) {
    const ripples = [
      [46 * scale, 12 * scale, .28],
      [66 * scale, 20 * scale, .2],
      [91 * scale, 29 * scale, .13],
      [121 * scale, 39 * scale, .08]
    ];
    ripples.forEach(([rx, ry, a]) => ripple(x, y, rx, ry, a));

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);

    for (let i = 0; i < 9; i++) {
      const a = i * Math.PI * 2 / 9 + .1;
      const len = 62 * scale;
      const wid = 22 * scale;
      ctx.save();
      ctx.rotate(a);
      const pg = ctx.createLinearGradient(0, 0, 0, len);
      pg.addColorStop(0, "#fffef7");
      pg.addColorStop(.42, "#ffffff");
      pg.addColorStop(.82, "#edf8f5");
      pg.addColorStop(1, "rgba(197,229,226,.85)");
      ctx.fillStyle = pg;
      ctx.shadowColor = "rgba(0,35,70,.28)";
      ctx.shadowBlur = 7 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 4 * scale);
      ctx.bezierCurveTo(-wid * .55, 16 * scale, -wid * .72, len * .58, 0, len);
      ctx.bezierCurveTo(wid * .72, len * .58, wid * .55, 16 * scale, 0, 4 * scale);
      ctx.fill();
      ctx.restore();
    }

    for (let i = 0; i < 9; i++) {
      const a = i * Math.PI * 2 / 9 + .65;
      const len = 42 * scale;
      const wid = 16 * scale;
      ctx.save();
      ctx.rotate(a);
      const pg = ctx.createLinearGradient(0, 0, 0, len);
      pg.addColorStop(0, "#fffef8");
      pg.addColorStop(1, "#dcece8");
      ctx.fillStyle = pg;
      ctx.shadowColor = "rgba(0,40,60,.18)";
      ctx.shadowBlur = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 2 * scale);
      ctx.bezierCurveTo(-wid, 14 * scale, -wid * .82, len * .7, 0, len);
      ctx.bezierCurveTo(wid * .82, len * .7, wid, 14 * scale, 0, 2 * scale);
      ctx.fill();
      ctx.restore();
    }

    const center = ctx.createRadialGradient(-4 * scale, -5 * scale, 1, 0, 0, 15 * scale);
    center.addColorStop(0, "#fffbd2");
    center.addColorStop(.32, "#ffe977");
    center.addColorStop(.75, "#edbb27");
    center.addColorStop(1, "#b97712");
    ctx.fillStyle = center;
    ctx.beginPath();
    ctx.arc(0, 0, 13 * scale, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 28; i++) {
      const a = Math.random() * Math.PI * 2;
      const rr = Math.sqrt(Math.random()) * 10 * scale;
      ctx.fillStyle = i % 4 ? "#c98b16" : "#fff1a0";
      ctx.beginPath();
      ctx.arc(Math.cos(a) * rr, Math.sin(a) * rr, rand(.7, 1.65) * scale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawFlower(145, 203, 1.02, -.15);
  drawFlower(357, 275, 1.22, .18);
  drawFlower(224, 412, .72, -.25);

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = .16;
  ctx.filter = "blur(2px)";
  for (let i = 0; i < 12; i++) {
    const y = rand(15, 500);
    ctx.strokeStyle = "#d4fbff";
    ctx.lineWidth = rand(1, 3);
    ctx.beginPath();
    ctx.moveTo(rand(0, 150), y);
    ctx.bezierCurveTo(rand(120, 270), y - 8, rand(250, 400), y + 9, rand(360, 560), y - 2);
    ctx.stroke();
  }
  ctx.restore();
}