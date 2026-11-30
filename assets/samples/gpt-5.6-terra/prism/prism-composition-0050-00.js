async function render(stage) {
  const canvas = document.createElement("canvas");
  const W = 1024, H = 1024;
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const rand = (() => {
    let s = 874321;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  })();

  function lerp(a, b, t) { return a + (b - a) * t; }
  function line(x1, y1, x2, y2, color, width, alpha = 1) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }
  function poly(points, fill, stroke, lw = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }

  // Sky
  let sky = ctx.createLinearGradient(0, 0, 0, 620);
  sky.addColorStop(0, "#9cb5c8");
  sky.addColorStop(.42, "#cbd9df");
  sky.addColorStop(1, "#eef1ef");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft winter clouds
  function cloud(x, y, sx, sy, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    const g = ctx.createRadialGradient(x, y, 5, x, y, sx);
    g.addColorStop(0, "rgba(255,255,255,.95)");
    g.addColorStop(.62, "rgba(247,249,249,.56)");
    g.addColorStop(1, "rgba(238,243,244,0)");
    ctx.fillStyle = g;
    for (let i = 0; i < 12; i++) {
      const px = x + (rand() - .5) * sx * 1.6;
      const py = y + (rand() - .5) * sy * .55;
      ctx.beginPath();
      ctx.ellipse(px, py, sx * (.3 + rand() * .35), sy * (.18 + rand() * .18), 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  cloud(185, 105, 170, 58, .7);
  cloud(480, 176, 225, 70, .68);
  cloud(810, 92, 180, 55, .6);
  cloud(755, 305, 250, 65, .55);
  cloud(80, 355, 160, 48, .4);

  // Far tree horizon
  ctx.fillStyle = "#87958f";
  for (let i = 0; i < 120; i++) {
    const x = i * 10 + rand() * 9;
    const base = 560 + rand() * 18;
    const h = 18 + rand() * 65;
    ctx.globalAlpha = .45 + rand() * .25;
    ctx.beginPath();
    ctx.moveTo(x - 9, base);
    ctx.lineTo(x, base - h);
    ctx.lineTo(x + 10, base);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Snow fields
  const field = ctx.createLinearGradient(0, 505, 0, 790);
  field.addColorStop(0, "#e7ecea");
  field.addColorStop(1, "#cad8dc");
  ctx.fillStyle = field;
  ctx.beginPath();
  ctx.moveTo(0, 540);
  ctx.quadraticCurveTo(155, 506, 322, 544);
  ctx.quadraticCurveTo(543, 507, 720, 537);
  ctx.quadraticCurveTo(880, 500, 1024, 534);
  ctx.lineTo(1024, 770);
  ctx.lineTo(0, 770);
  ctx.fill();

  // Distant snowy banks
  ctx.fillStyle = "#f5f6f3";
  ctx.beginPath();
  ctx.moveTo(0, 594);
  ctx.bezierCurveTo(150, 556, 280, 581, 410, 590);
  ctx.bezierCurveTo(615, 603, 792, 550, 1024, 582);
  ctx.lineTo(1024, 684);
  ctx.bezierCurveTo(785, 645, 592, 675, 390, 655);
  ctx.bezierCurveTo(180, 641, 89, 668, 0, 650);
  ctx.fill();

  // Farmhouse shadow
  ctx.fillStyle = "rgba(75,91,96,.22)";
  ctx.beginPath();
  ctx.ellipse(492, 653, 250, 38, -.03, 0, Math.PI * 2);
  ctx.fill();

  // Main farmhouse walls
  poly([[277, 452], [580, 452], [580, 645], [276, 649]], "#a95e45", "#71453a", 3);
  poly([[576, 494], [749, 493], [749, 642], [576, 645]], "#ae6247", "#71453a", 3);

  // Brick texture
  ctx.save();
  ctx.beginPath();
  ctx.rect(278, 452, 300, 195);
  ctx.rect(577, 494, 171, 150);
  ctx.clip();
  for (let y = 465; y < 650; y += 16) {
    const offset = ((Math.floor(y / 16) % 2) * 18);
    for (let x = 255 + offset; x < 765; x += 39) {
      ctx.fillStyle = `rgba(${85 + rand() * 35},${42 + rand() * 25},${31 + rand() * 20},${.18 + rand() * .16})`;
      ctx.fillRect(x + 2, y + 2, 35, 11);
      ctx.strokeStyle = "rgba(239,196,167,.14)";
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 2, y + 2, 35, 11);
    }
  }
  ctx.restore();

  // Roof body / roof
  poly([[244, 454], [417, 331], [609, 451], [586, 476], [416, 370], [271, 478]], "#4d5150", "#3e4545", 4);
  poly([[546, 494], [662, 411], [781, 495], [756, 514], [662, 445], [573, 515]], "#505354", "#3d4544", 4);

  // Roof snow caps
  poly([[235, 448], [413, 318], [618, 443], [608, 455], [416, 342], [250, 460]], "#edf1ef", "#d1dad8", 2);
  poly([[540, 490], [660, 399], [790, 487], [780, 500], [662, 425], [552, 503]], "#f1f4f1", "#d1dad8", 2);
  ctx.fillStyle = "rgba(174,190,191,.48)";
  ctx.beginPath();
  ctx.moveTo(251, 460); ctx.lineTo(416, 347); ctx.lineTo(598, 456); ctx.lineTo(587, 470); ctx.lineTo(417, 370); ctx.lineTo(270, 476); ctx.fill();

  // Chimneys
  function chimney(x, y, w, h) {
    ctx.fillStyle = "#974e3b";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#714338";
    ctx.fillRect(x - 4, y, w + 8, 11);
    ctx.fillStyle = "#e9eeee";
    ctx.fillRect(x - 5, y - 7, w + 10, 9);
    for (let yy = y + 16; yy < y + h; yy += 14) {
      for (let xx = x + 3 + ((yy / 14 | 0) % 2) * 8; xx < x + w - 3; xx += 18) {
        ctx.fillStyle = "rgba(75,36,28,.32)";
        ctx.fillRect(xx, yy, 14, 8);
      }
    }
  }
  chimney(360, 292, 37, 105);
  chimney(658, 372, 31, 88);

  // Windows and door
  function window(x, y, w, h) {
    ctx.fillStyle = "#3d5260";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#91adba";
    ctx.fillRect(x + 4, y + 4, w - 8, h - 8);
    ctx.strokeStyle = "#eee4d3";
    ctx.lineWidth = 5;
    ctx.strokeRect(x, y, w, h);
    line(x + w / 2, y + 3, x + w / 2, y + h - 3, "#eee4d3", 3);
    line(x + 3, y + h / 2, x + w - 3, y + h / 2, "#eee4d3", 3);
    ctx.fillStyle = "rgba(255,246,213,.23)";
    ctx.fillRect(x + 5, y + 5, w / 2 - 6, h / 2 - 6);
  }
  window(319, 493, 52, 61);
  window(461, 491, 52, 61);
  window(607, 530, 47, 56);
  window(688, 530, 42, 56);

  ctx.fillStyle = "#5c4035";
  ctx.fillRect(400, 543, 57, 105);
  ctx.fillStyle = "#302f2f";
  ctx.fillRect(406, 551, 45, 97);
  ctx.fillStyle = "#b88955";
  ctx.beginPath(); ctx.arc(443, 601, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f0f3f0";
  ctx.fillRect(392, 644, 74, 12);

  // Snow along house base
  ctx.fillStyle = "#f4f5f2";
  ctx.beginPath();
  ctx.moveTo(251, 642);
  ctx.quadraticCurveTo(319, 631, 385, 648);
  ctx.quadraticCurveTo(458, 635, 525, 647);
  ctx.quadraticCurveTo(627, 630, 770, 647);
  ctx.lineTo(767, 664);
  ctx.lineTo(250, 663);
  ctx.fill();

  // Leafless trees
  function tree(x, base, h, spread, depth) {
    const trunk = Math.max(4, h / 45);
    ctx.save();
    ctx.strokeStyle = depth ? "#4d4a40" : "#393a34";
    ctx.lineCap = "round";
    ctx.lineWidth = trunk;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.bezierCurveTo(x - 5, base - h * .31, x + 14, base - h * .7, x, base - h);
    ctx.stroke();

    function branch(px, py, angle, len, width, level) {
      if (level > 6 || len < 9) return;
      const ex = px + Math.cos(angle) * len;
      const ey = py + Math.sin(angle) * len;
      ctx.lineWidth = Math.max(.9, width);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.quadraticCurveTo((px + ex) / 2 + (rand() - .5) * 8, (py + ey) / 2, ex, ey);
      ctx.stroke();
      const n = level < 3 ? 2 + (rand() > .55 ? 1 : 0) : 1 + (rand() > .25 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        branch(ex, ey, angle + (rand() - .5) * 1.38 + (i === 0 ? -.28 : .28), len * (.56 + rand() * .14), width * .62, level + 1);
      }
    }
    for (let i = 0; i < 6; i++) {
      const py = base - h * (.27 + i * .105);
      branch(x + (rand() - .5) * 7, py, -Math.PI / 2 + (rand() - .5) * 1.8, h * (.22 + rand() * .15), trunk * .7, 0);
    }
    ctx.restore();
  }

  tree(113, 650, 410, 178, 0);
  tree(837, 655, 356, 170, 0);
  tree(920, 632, 280, 128, 0);
  tree(188, 633, 230, 115, 1);
  tree(774, 625, 183, 85, 1);

  // Fine snow on branches
  for (let i = 0; i < 130; i++) {
    let x = (i < 65 ? 35 + rand() * 210 : 760 + rand() * 210);
    let y = 255 + rand() * 300;
    ctx.fillStyle = "rgba(245,248,246,.5)";
    ctx.fillRect(x, y, 5 + rand() * 13, 2 + rand() * 2);
  }

  // Foreground frozen water
  const ice = ctx.createLinearGradient(0, 701, 0, 1024);
  ice.addColorStop(0, "#b9ced6");
  ice.addColorStop(.28, "#d7e2e4");
  ice.addColorStop(1, "#9ebbc8");
  ctx.fillStyle = ice;
  ctx.beginPath();
  ctx.moveTo(0, 734);
  ctx.bezierCurveTo(180, 689, 321, 719, 473, 711);
  ctx.bezierCurveTo(672, 700, 790, 680, 1024, 732);
  ctx.lineTo(1024, 1024);
  ctx.lineTo(0, 1024);
  ctx.fill();

  // Snowy banks over water
  ctx.fillStyle = "#f6f7f4";
  ctx.beginPath();
  ctx.moveTo(0, 684);
  ctx.bezierCurveTo(151, 658, 254, 686, 394, 677);
  ctx.bezierCurveTo(607, 661, 763, 656, 1024, 696);
  ctx.lineTo(1024, 742);
  ctx.bezierCurveTo(800, 704, 632, 727, 435, 730);
  ctx.bezierCurveTo(264, 732, 126, 711, 0, 748);
  ctx.fill();

  // Ice reflections and cracks
  for (let i = 0; i < 44; i++) {
    const y = 750 + rand() * 265;
    const x = rand() * W;
    const len = 35 + rand() * 185;
    line(x, y, Math.min(W, x + len), y + (rand() - .5) * 10, "rgba(255,255,255,.38)", 1 + rand() * 3);
  }
  for (let i = 0; i < 15; i++) {
    let x = rand() * W, y = 785 + rand() * 220;
    ctx.strokeStyle = "rgba(84,124,143,.36)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let j = 0; j < 5; j++) {
      x += (rand() - .5) * 65;
      y += 8 + rand() * 18;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Fence
  function fencePost(x, y, h) {
    ctx.fillStyle = "#705c47";
    ctx.fillRect(x - 6, y - h, 12, h);
    ctx.fillStyle = "#a18a6e";
    ctx.fillRect(x - 4, y - h + 4, 3, h - 6);
    poly([[x - 8, y - h], [x, y - h - 12], [x + 8, y - h], [x + 5, y - h + 4], [x - 5, y - h + 4]], "#7c6952");
    ctx.fillStyle = "#eef2f0";
    ctx.fillRect(x - 8, y - h - 2, 16, 4);
  }
  const posts = [
    [34, 789, 103], [161, 771, 94], [284, 760, 88], [402, 758, 84],
    [516, 762, 79], [630, 767, 74]
  ];
  for (let i = 0; i < posts.length - 1; i++) {
    const a = posts[i], b = posts[i + 1];
    line(a[0], a[1] - a[2] + 30, b[0], b[1] - b[2] + 28, "#6f5a45", 10);
    line(a[0], a[1] - a[2] + 57, b[0], b[1] - b[2] + 52, "#755f49", 9);
    line(a[0], a[1] - a[2] + 28, b[0], b[1] - b[2] + 27, "rgba(239,243,240,.58)", 2);
  }
  posts.forEach(p => fencePost(p[0], p[1], p[2]));

  // foreground snow drift
  ctx.fillStyle = "rgba(248,250,248,.55)";
  ctx.beginPath();
  ctx.moveTo(0, 941);
  ctx.bezierCurveTo(171, 905, 318, 957, 495, 934);
  ctx.bezierCurveTo(694, 907, 854, 932, 1024, 909);
  ctx.lineTo(1024, 1024);
  ctx.lineTo(0, 1024);
  ctx.fill();

  // Falling snow specks
  for (let i = 0; i < 210; i++) {
    const x = rand() * W, y = rand() * H;
    const r = rand() < .84 ? .6 + rand() * 1.3 : 2 + rand() * 2;
    ctx.fillStyle = `rgba(255,255,255,${.25 + rand() * .52})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // subtle vignette
  const vig = ctx.createRadialGradient(512, 490, 370, 512, 512, 780);
  vig.addColorStop(.68, "rgba(20,42,52,0)");
  vig.addColorStop(1, "rgba(35,53,61,.22)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}