async function render(stage) {
  const W = 512, H = 512;
  stage.innerHTML = "";
  stage.style.width = W + "px";
  stage.style.height = H + "px";
  stage.style.overflow = "hidden";
  stage.style.background = "#b8d8e2";

  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 918273;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#a7cfda");
  bg.addColorStop(0.42, "#d8e5d7");
  bg.addColorStop(0.72, "#e6dfc4");
  bg.addColorStop(1, "#b8aa83");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const sun = ctx.createRadialGradient(88, 91, 2, 88, 91, 150);
  sun.addColorStop(0, "rgba(255,245,204,.85)");
  sun.addColorStop(1, "rgba(255,240,188,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, 280, 260);

  for (let i = 0; i < 95; i++) {
    const x = rnd() * W, y = rnd() * 185;
    ctx.fillStyle = `rgba(255,255,255,${0.025 + rnd() * 0.05})`;
    ctx.beginPath();
    ctx.arc(x, y, 1 + rnd() * 4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#738c66";
  ctx.beginPath();
  ctx.moveTo(0, 302);
  for (let x = 0; x <= 512; x += 18) {
    ctx.lineTo(x, 285 + Math.sin(x * .032) * 9 + rnd() * 12);
  }
  ctx.lineTo(512, 378);
  ctx.lineTo(0, 378);
  ctx.fill();

  ctx.fillStyle = "#9ca27b";
  ctx.beginPath();
  ctx.moveTo(0, 340);
  for (let x = 0; x <= 512; x += 16) {
    ctx.lineTo(x, 321 + Math.sin(x * .025 + 2) * 7 + rnd() * 9);
  }
  ctx.lineTo(512, 395);
  ctx.lineTo(0, 395);
  ctx.fill();

  const ground = ctx.createLinearGradient(0, 350, 0, 512);
  ground.addColorStop(0, "#a99b70");
  ground.addColorStop(1, "#585543");
  ctx.fillStyle = ground;
  ctx.beginPath();
  ctx.moveTo(0, 355);
  ctx.lineTo(512, 355);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.fill();

  for (let i = 0; i < 2300; i++) {
    const x = rnd() * W, y = 355 + rnd() * 157;
    const alpha = 0.08 + rnd() * 0.2;
    ctx.strokeStyle = rnd() > .5 ? `rgba(232,208,142,${alpha})` : `rgba(45,50,35,${alpha})`;
    ctx.lineWidth = .35 + rnd() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - .5) * 5, y - 1 - rnd() * 3);
    ctx.stroke();
  }

  ctx.save();
  ctx.filter = "blur(7px)";
  ctx.fillStyle = "rgba(26,32,22,.36)";
  ctx.beginPath();
  ctx.ellipse(258, 455, 104, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  function branch(x1, y1, x2, y2, width, depth, flip = 0) {
    const mx = (x1 + x2) / 2 + (rnd() - .5) * 12;
    const my = (y1 + y2) / 2 + (rnd() - .5) * 6;
    ctx.strokeStyle = "#493825";
    ctx.lineWidth = width + 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(mx, my, x2, y2);
    ctx.stroke();
    ctx.strokeStyle = "#725333";
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(mx, my, x2, y2);
    ctx.stroke();
    if (depth > 0) {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const len = Math.hypot(x2 - x1, y2 - y1);
      const branches = flip ? 3 : 2 + (rnd() > .65 ? 1 : 0);
      for (let i = 0; i < branches; i++) {
        const a = angle + (i - 1) * 1.25 + (rnd() - .5) * .8;
        const l = len * (.46 + rnd() * .27);
        const ex = x2 + Math.cos(a) * l;
        const ey = y2 + Math.sin(a) * l;
        branch(x2, y2, ex, ey, width * (.58 + rnd() * .09), depth - 1, flip);
      }
    }
  }

  // distant olive grove
  for (let i = 0; i < 30; i++) {
    const x = 12 + i * 17 + rnd() * 13;
    const h = 25 + rnd() * 28;
    const y = 310 + rnd() * 12;
    ctx.fillStyle = "rgba(55,75,43,.62)";
    ctx.beginPath();
    ctx.moveTo(x - 17, y);
    ctx.lineTo(x, y - h);
    ctx.lineTo(x + 17, y);
    ctx.fill();
  }

  // main tree
  const trunk = [
    [255, 454], [251, 423], [258, 397], [249, 371],
    [255, 342], [244, 317], [251, 290], [243, 262],
    [250, 234], [246, 207], [258, 184], [252, 164],
    [264, 142], [266, 121]
  ];
  branch(265, 450, 258, 165, 20, 5);

  // large limbs
  branch(253, 284, 118, 168, 15, 5, 1);
  branch(251, 275, 173, 102, 14, 5, 0);
  branch(260, 220, 328, 102, 15, 5);
  branch(261, 201, 387, 174, 13, 5, 1);
  branch(263, 178, 342, 69, 12, 5);
  branch(250, 214, 208, 74, 12, 5, 0);
  branch(255, 250, 297, 81, 11, 5);

  // trunk highlights and roots
  ctx.strokeStyle = "rgba(160,116,66,.65)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(263, 447); ctx.lineTo(258, 290); ctx.lineTo(250, 201);
  ctx.stroke();

  ctx.strokeStyle = "#4c3a26";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(257, 433); ctx.bezierCurveTo(238, 460, 205, 470, 174, 468);
  ctx.moveTo(258, 431); ctx.bezierCurveTo(278, 455, 316, 466, 350, 459);
  ctx.moveTo(256, 426); ctx.bezierCurveTo(247, 453, 250, 473, 239, 486);
  ctx.stroke();
  ctx.strokeStyle = "rgba(130,91,52,.6)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(256, 433); ctx.bezierCurveTo(239, 460, 210, 467, 178, 466);
  ctx.moveTo(260, 433); ctx.bezierCurveTo(284, 453, 319, 463, 347, 458);
  ctx.stroke();

  const leafColors = [
    "#315b32", "#3e703b", "#537e3d", "#6c9148",
    "#789d50", "#476d37", "#2f572f"
  ];

  function leaf(x, y, rx, ry, angle, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const g = ctx.createLinearGradient(-rx, -ry, rx, ry);
    g.addColorStop(0, "#91a85e");
    g.addColorStop(.35, color);
    g.addColorStop(1, "#244d2b");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(rx * .9, -ry * .9, rx * 1.15, ry * .1, rx * .12, ry);
    ctx.bezierCurveTo(-rx * .35, ry * .85, -rx * 1.1, ry * .04, 0, 0);
    ctx.fill();
    ctx.strokeStyle = "rgba(35,70,34,.5)";
    ctx.lineWidth = .65;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(rx * .65, ry * .22);
    ctx.stroke();
    ctx.restore();
  }

  const canopies = [
    [102, 145, 54, 50, -.4], [139, 94, 51, 52, -.2], [182, 72, 56, 48, .1],
    [228, 68, 54, 52, -.1], [274, 77, 61, 50, .25], [326, 68, 57, 49, .2],
    [371, 94, 55, 50, .4], [414, 132, 50, 45, .5], [421, 183, 43, 47, .6],
    [379, 197, 56, 49, .8], [329, 184, 56, 53, 1], [274, 185, 59, 48, .1],
    [219, 177, 59, 56, -.2], [163, 178, 57, 55, -.4], [111, 204, 43, 38, -.6],
    [218, 112, 48, 43, -.25], [301, 113, 55, 45, .25], [347, 145, 53, 48, .35]
  ];

  for (const [cx, cy, rx, ry, a] of canopies) {
    const n = Math.floor((rx * ry) / 75);
    for (let i = 0; i < n; i++) {
      const a0 = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd());
      const x = cx + Math.cos(a0) * rx * r;
      const y = cy + Math.sin(a0) * ry * r;
      leaf(x, y, 9 + rnd() * 10, 6 + rnd() * 7, a0 + rnd() * .8, leafColors[(rnd() * leafColors.length) | 0]);
    }
  }

  for (let i = 0; i < 180; i++) {
    const x = 70 + rnd() * 370;
    const y = 53 + rnd() * 162;
    if (x > 75 && y > 65 && x < 440) {
      ctx.fillStyle = "rgba(177,188,91,.35)";
      ctx.beginPath();
      ctx.ellipse(x, y, 1 + rnd() * 2.5, .7 + rnd() * 1.5, rnd(), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // foreground olives and small plants
  for (let i = 0; i < 90; i++) {
    const x = 80 + rnd() * 360, y = 390 + rnd() * 103;
    const r = 1 + rnd() * 2;
    ctx.fillStyle = rnd() > .35 ? "#66552b" : "#87713b";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "rgba(35,65,35,.55)";
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 13; i++) {
    const x = 20 + rnd() * 472, y = 455 + rnd() * 42;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rnd() - .5) * 8, y - 8, x + (rnd() - .5) * 13, y - 13);
    ctx.stroke();
  }

  // soft vignette
  const vignette = ctx.createRadialGradient(256, 245, 170, 256, 245, 370);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(27,38,30,.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}