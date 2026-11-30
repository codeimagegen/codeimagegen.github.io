async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#9e5b36";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  function ellipse(x, y, rx, ry, fill, rot = 0, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function path(points, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function strokeCurve(points, color, width = 1, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.stroke();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#7eabc0");
  sky.addColorStop(0.45, "#aec7c5");
  sky.addColorStop(1, "#e5c59d");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 360);

  // Soft autumn clouds
  for (let i = 0; i < 8; i++) {
    const x = rand() * 590 - 40;
    const y = 60 + rand() * 125;
    const w = 50 + rand() * 95;
    const g = ctx.createRadialGradient(x, y, 3, x, y, w);
    g.addColorStop(0, "rgba(255,246,220,.34)");
    g.addColorStop(1, "rgba(255,246,220,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, w, 17 + rand() * 15, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Distant hills
  ctx.fillStyle = "#687d65";
  ctx.beginPath();
  ctx.moveTo(0, 272);
  for (let x = 0; x <= 512; x += 12) {
    ctx.lineTo(x, 252 + Math.sin(x * 0.021) * 13 + Math.sin(x * 0.071) * 7);
  }
  ctx.lineTo(512, 340);
  ctx.lineTo(0, 340);
  ctx.closePath();
  ctx.fill();

  // Tree line
  for (let i = 0; i < 30; i++) {
    const x = i * 19 + rand() * 15 - 10;
    const base = 303 + rand() * 13;
    const h = 38 + rand() * 48;
    ctx.fillStyle = "#51493e";
    ctx.fillRect(x - 2, base - h * 0.35, 4 + rand() * 3, h * 0.7);
    const colors = ["#a64f2f", "#bd662f", "#d68a3d", "#7c633a", "#9b3e2f"];
    for (let j = 0; j < 8; j++) {
      ellipse(
        x + (rand() - 0.5) * 31,
        base - h * 0.65 + (rand() - 0.5) * 32,
        13 + rand() * 14,
        12 + rand() * 13,
        colors[(i + j) % colors.length],
        rand() * 0.5 - 0.25,
        0.88
      );
    }
  }

  // Ground
  const ground = ctx.createLinearGradient(0, 295, 0, 512);
  ground.addColorStop(0, "#6f5a38");
  ground.addColorStop(0.32, "#805d35");
  ground.addColorStop(1, "#3e3525");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 295, 512, 217);

  // Furrows
  for (let r = 0; r < 15; r++) {
    const y = 322 + r * 14;
    const bend = (r - 6) * 4;
    strokeCurve(
      [[-20, y], [90, y - bend], [230, y + bend * 0.4], [380, y - bend], [540, y + bend * 0.7]],
      r % 2 ? "#5c472d" : "#986d3a",
      2 + rand() * 2,
      0.42
    );
  }

  // Dirt specks and straw
  for (let i = 0; i < 500; i++) {
    const x = rand() * 512;
    const y = 300 + rand() * 212;
    const s = rand() < 0.82 ? 0.35 + rand() * 0.9 : 1 + rand() * 2;
    ctx.fillStyle = rand() < 0.5 ? "rgba(50,35,22,.32)" : "rgba(185,137,72,.28)";
    ctx.fillRect(x, y, s, s * (0.5 + rand()));
  }

  // Vines behind pumpkins
  for (let i = 0; i < 22; i++) {
    const x = rand() * 500;
    const y = 330 + rand() * 135;
    const len = 20 + rand() * 52;
    strokeCurve(
      [[x, y], [x + len * .25, y - 5], [x + len * .55, y + 6], [x + len, y - 2]],
      "#445b28",
      1.3,
      0.8
    );
    for (let j = 0; j < 3; j++) {
      const lx = x + len * (j + 1) / 4;
      const ly = y + Math.sin(j) * 5;
      ellipse(lx, ly, 5 + rand() * 3, 2 + rand() * 2, "#63782b", rand() - .5, .75);
    }
  }

  function pumpkin(x, y, w, h, rot, hue = 25) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    // Ground shadow
    ctx.restore();
    ellipse(x + 2, y + h * .44, w * .62, h * .15, "rgba(30,22,12,.42)", rot, 1);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    const body = ctx.createRadialGradient(-w * .2, -h * .27, 2, 0, 0, w);
    body.addColorStop(0, `hsl(${hue + 12},88%,67%)`);
    body.addColorStop(.43, `hsl(${hue},83%,52%)`);
    body.addColorStop(1, `hsl(${hue - 5},72%,30%)`);

    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.ellipse(0, 0, w * .62, h * .52, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lobes
    const lobes = 5 + Math.floor(rand() * 2);
    for (let i = 0; i < lobes; i++) {
      const lx = -w * .48 + i * (w * .96 / (lobes - 1));
      const shade = i === Math.floor(lobes / 2) ? 1.08 : .92;
      const lg = ctx.createRadialGradient(lx - 4, -h * .2, 2, lx, 0, w * .38);
      lg.addColorStop(0, `hsla(${hue + 10},90%,${68 * shade}%,.8)`);
      lg.addColorStop(1, `hsla(${hue - 4},75%,${31 * shade}%,.72)`);
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.ellipse(lx, 0, w * .23, h * .47, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Creases
    ctx.strokeStyle = "rgba(83,42,17,.42)";
    ctx.lineWidth = Math.max(0.8, w / 35);
    for (let i = 1; i < lobes; i++) {
      const xx = -w * .48 + i * (w * .96 / lobes);
      ctx.beginPath();
      ctx.moveTo(xx, -h * .31);
      ctx.quadraticCurveTo(xx - 3, 0, xx + 1, h * .39);
      ctx.stroke();
    }

    // Highlight
    ctx.fillStyle = "rgba(255,220,133,.38)";
    ctx.beginPath();
    ctx.ellipse(-w * .25, -h * .22, w * .12, h * .13, -.4, 0, Math.PI * 2);
    ctx.fill();

    // Stem and cap
    ctx.fillStyle = "#4d3b20";
    ctx.beginPath();
    ctx.moveTo(-w * .08, -h * .43);
    ctx.quadraticCurveTo(-w * .05, -h * .65, w * .04, -h * .63);
    ctx.lineTo(w * .1, -h * .42);
    ctx.quadraticCurveTo(0, -h * .34, -w * .08, -h * .43);
    ctx.fill();
    ctx.strokeStyle = "#8a6833";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-w * .03, -h * .58);
    ctx.lineTo(w * .03, -h * .43);
    ctx.stroke();

    ctx.restore();
  }

  // Back row, smaller
  for (let i = 0; i < 19; i++) {
    const x = 8 + i * 28 + (rand() - .5) * 14;
    const y = 338 + rand() * 29;
    pumpkin(x, y, 17 + rand() * 9, 14 + rand() * 8, (rand() - .5) * .18, 22 + rand() * 8);
  }

  // Main pumpkins sorted by depth
  const pumpkins = [];
  for (let i = 0; i < 34; i++) {
    const y = 365 + rand() * 130;
    pumpkins.push({
      x: rand() * 530 - 10,
      y,
      w: 20 + (y - 350) * .16 + rand() * 15,
      h: 17 + (y - 350) * .13 + rand() * 13,
      rot: (rand() - .5) * .22
    });
  }
  pumpkins.sort((a, b) => a.y - b.y);
  pumpkins.forEach(p => pumpkin(p.x, p.y, p.w, p.h, p.rot, 20 + rand() * 12));

  // Foreground grasses
  for (let i = 0; i < 145; i++) {
    const x = rand() * 512;
    const y = 430 + rand() * 83;
    const ht = 4 + rand() * 19;
    strokeCurve([[x, y], [x + (rand() - .5) * 4, y - ht]], rand() < .55 ? "#5d642e" : "#94723a", .7 + rand(), .65);
  }

  // A few leaves clearly visible in front
  for (let i = 0; i < 13; i++) {
    const x = rand() * 510;
    const y = 420 + rand() * 75;
    ellipse(x, y, 8 + rand() * 5, 3 + rand() * 2, "#58682c", rand() * 1.2 - .6, .82);
    strokeCurve([[x - 5, y], [x + 5, y]], "#384820", .65, .8);
  }

  // Warm atmospheric haze near horizon
  const haze = ctx.createLinearGradient(0, 270, 0, 355);
  haze.addColorStop(0, "rgba(255,219,159,0)");
  haze.addColorStop(1, "rgba(248,189,107,.18)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 260, 512, 100);

  // Fine vignette
  const vignette = ctx.createRadialGradient(256, 245, 180, 256, 256, 380);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(35,22,12,.25)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  await Promise.resolve();
}