async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const W = 1024, H = 1024;

  let seed = 824731;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const rr = (a, b) => a + (b - a) * rnd();
  const pick = a => a[(rnd() * a.length) | 0];

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function line(x1, y1, x2, y2, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  // Deep water gradient
  const water = ctx.createLinearGradient(0, 0, 0, H);
  water.addColorStop(0, "#7be8e4");
  water.addColorStop(0.18, "#35c9d0");
  water.addColorStop(0.52, "#118ba9");
  water.addColorStop(0.82, "#07577d");
  water.addColorStop(1, "#063a61");
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, W, H);

  // Underwater haze bands
  for (let i = 0; i < 18; i++) {
    const y = rr(80, 760);
    const g = ctx.createLinearGradient(0, y, W, y + rr(-30, 30));
    g.addColorStop(0, "rgba(180,255,245,0)");
    g.addColorStop(0.5, `rgba(170,245,238,${rr(.015,.045)})`);
    g.addColorStop(1, "rgba(180,255,245,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, y, W, rr(8, 28));
  }

  // Surface glint
  ctx.save();
  ctx.globalAlpha = .3;
  for (let i = 0; i < 35; i++) {
    const x = rr(-40, 1024), y = rr(4, 55);
    line(x, y, x + rr(18, 85), y + rr(-3, 3), "#d8ffff", rr(1, 3), .35);
  }
  ctx.restore();

  // Light rays
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const rays = [
    [125, 0, 310, 730, 95], [300, 0, 410, 700, 55],
    [510, 0, 480, 690, 110], [720, 0, 610, 700, 70],
    [910, 0, 760, 670, 90]
  ];
  rays.forEach(([x, y, ex, ey, w], i) => {
    const g = ctx.createLinearGradient(x, y, ex, ey);
    g.addColorStop(0, `rgba(220,255,244,${.12 + i * .012})`);
    g.addColorStop(.7, "rgba(150,245,235,.025)");
    g.addColorStop(1, "rgba(150,245,235,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y);
    ctx.lineTo(x + w / 2, y);
    ctx.lineTo(ex + w * .7, ey);
    ctx.lineTo(ex - w * .7, ey);
    ctx.closePath();
    ctx.fill();
  });
  ctx.restore();

  // Distant reef silhouettes
  ctx.save();
  ctx.globalAlpha = .22;
  ctx.fillStyle = "#075d72";
  ctx.beginPath();
  ctx.moveTo(0, 705);
  for (let x = 0; x <= W; x += 18) {
    ctx.lineTo(x, 650 + Math.sin(x * .035) * 22 + Math.sin(x * .09) * 10 + rr(-8, 8));
  }
  ctx.lineTo(W, 810); ctx.lineTo(0, 810); ctx.closePath(); ctx.fill();
  ctx.restore();

  // Sea floor
  const sand = ctx.createLinearGradient(0, 780, 0, 1024);
  sand.addColorStop(0, "#d8bd79");
  sand.addColorStop(.35, "#b8945d");
  sand.addColorStop(1, "#765b43");
  ctx.fillStyle = sand;
  ctx.beginPath();
  ctx.moveTo(0, 810);
  for (let x = 0; x <= W; x += 12) ctx.lineTo(x, 790 + Math.sin(x * .018) * 10 + rr(-5, 5));
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

  // Sand ripples
  for (let i = 0; i < 95; i++) {
    const x = rr(-30, 1000), y = rr(825, 1020);
    const len = rr(25, 125);
    ctx.save();
    ctx.globalAlpha = rr(.12, .32);
    ctx.strokeStyle = pick(["#e2c98d", "#8a6b4b", "#c49e62"]);
    ctx.lineWidth = rr(1, 3);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + len * .3, y - rr(2, 7), x + len * .7, y + rr(2, 7), x + len, y + rr(-2, 2));
    ctx.stroke();
    ctx.restore();
  }

  // Coral helpers
  function branchingCoral(x, y, scale, colors) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.lineCap = "round";
    function branch(x1, y1, angle, len, depth) {
      if (depth === 0 || len < 5) return;
      const x2 = x1 + Math.cos(angle) * len;
      const y2 = y1 + Math.sin(angle) * len;
      const c = colors[depth % colors.length];
      line(x1, y1, x2, y2, c, Math.max(2, depth * 1.7), .95);
      line(x1 - 1, y1 - 1, x2 - 1, y2 - 1, "#ffd9a2", Math.max(1, depth * .35), .35);
      branch(x2, y2, angle - rr(.25, .55), len * rr(.65, .82), depth - 1);
      branch(x2, y2, angle + rr(.25, .55), len * rr(.62, .8), depth - 1);
      if (depth > 2 && rnd() < .45) {
        branch(x2, y2, angle + rr(-.12, .12), len * .62, depth - 2);
      }
    }
    branch(0, 0, -Math.PI / 2, rr(42, 62), 6);
    branch(-8, 3, -Math.PI * .72, rr(28, 42), 5);
    branch(8, 3, -Math.PI * .28, rr(28, 45), 5);
    ctx.restore();
  }

  function brainCoral(x, y, rx, ry, base) {
    ctx.save();
    ctx.translate(x, y);
    ellipse(0, 4, rx + 3, ry + 4, "#704b39", .55);
    ellipse(0, 0, rx, ry, base);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, rx - 2, ry - 2, 0, 0, Math.PI * 2);
    ctx.clip();
    for (let j = -ry; j < ry; j += 5) {
      ctx.beginPath();
      ctx.strokeStyle = j % 10 < 5 ? "rgba(74,43,48,.55)" : "rgba(255,210,130,.45)";
      ctx.lineWidth = 2;
      for (let x = -rx; x <= rx; x += 4) {
        const yy = j + Math.sin(x * .18 + j * .4) * 3;
        if (x === -rx) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = "rgba(255,231,177,.5)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  function seaFan(x, y, scale, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 35);
    ctx.quadraticCurveTo(-20, -5, -10, -65);
    ctx.stroke();
    for (let i = 0; i < 14; i++) {
      const t = i / 13;
      const sx = -10 + t * 55;
      const sy = -52 + t * 18;
      ctx.beginPath();
      ctx.moveTo(0, 35);
      ctx.bezierCurveTo(sx * .4, 12, sx * .7, sy + 15, sx, sy);
      ctx.stroke();
      ctx.lineWidth = 1.2;
      for (let k = 0; k < 4; k++) {
        const px = sx * (.45 + k * .12), py = 18 + (sy - 18) * (.35 + k * .13);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + (sx > 0 ? 8 : -8), py - 5);
        ctx.stroke();
      }
      ctx.lineWidth = 1.2;
    }
    ctx.restore();
  }

  function anemone(x, y, s, color) {
    ctx.save();
    ctx.translate(x, y);
    ellipse(0, 5, s * .75, s * .28, "#654d4a", .8);
    for (let i = 0; i < 28; i++) {
      const a = rr(-Math.PI, 0);
      const len = rr(s * .6, s * 1.25);
      const ex = Math.cos(a) * len;
      const ey = Math.sin(a) * len;
      line(0, 3, ex, ey, color, rr(1.5, 3.5), .9);
      ellipse(ex, ey, 2.2, 2.2, "#ffe0a0", .8);
    }
    ctx.restore();
  }

  // Back reef formations
  branchingCoral(112, 807, 1.15, ["#d95c72", "#f08a75", "#bc3f67"]);
  branchingCoral(872, 795, 1.25, ["#e87887", "#f3a06c", "#b94770"]);
  seaFan(247, 790, 1.1, "#d85b91");
  seaFan(745, 795, 1.3, "#e56a72");
  brainCoral(390, 805, 62, 35, "#d99b58");
  brainCoral(635, 805, 70, 39, "#6da9a0");

  // Midground corals
  branchingCoral(55, 855, .9, ["#ed7d57", "#f2a65b", "#c84b56"]);
  branchingCoral(175, 851, 1.25, ["#f08b62", "#e75d86", "#ffb05f"]);
  branchingCoral(310, 850, 1.05, ["#75c9c0", "#4b9eae", "#a8e0b5"]);
  branchingCoral(475, 846, 1.3, ["#d95b9b", "#f28a78", "#9c5ab1"]);
  branchingCoral(590, 855, .95, ["#f2a04f", "#e56c68", "#ffb86b"]);
  branchingCoral(760, 853, 1.3, ["#63bfc3", "#4d8eb5", "#82d4ae"]);
  branchingCoral(925, 849, 1.0, ["#ef766b", "#d9549a", "#f5a05c"]);

  brainCoral(90, 878, 55, 30, "#d87955");
  brainCoral(270, 882, 72, 38, "#e0a35b");
  brainCoral(435, 882, 55, 32, "#75a9a0");
  brainCoral(675, 883, 82, 42, "#d8796e");
  brainCoral(860, 884, 65, 35, "#6da89f");
  seaFan(525, 860, 1.15, "#b95ab0");
  seaFan(965, 870, .9, "#5da9c4");
  anemone(135, 889, 28, "#f078a0");
  anemone(555, 892, 31, "#e9d05a");
  anemone(820, 890, 27, "#ef706f");

  // Foreground reef
  branchingCoral(40, 948, 1.0, ["#f08a65", "#d84e78", "#f4ae5e"]);
  branchingCoral(205, 953, 1.35, ["#e86b8e", "#f29a60", "#bc4e92"]);
  branchingCoral(355, 950, 1.1, ["#62c4b3", "#4d91b6", "#9bdca0"]);
  branchingCoral(515, 955, 1.4, ["#e96574", "#f2a35a", "#d34d91"]);
  branchingCoral(690, 951, 1.1, ["#61bfc0", "#e17878", "#8bd0a0"]);
  branchingCoral(880, 948, 1.35, ["#e46e83", "#f0a35b", "#a85ab0"]);
  brainCoral(145, 966, 72, 39, "#d98a53");
  brainCoral(430, 972, 68, 39, "#6eaaa0");
  brainCoral(775, 970, 80, 43, "#cf705e");
  anemone(285, 968, 35, "#f0c75e");
  anemone(610, 972, 34, "#e965a0");
  seaFan(970, 945, 1.2, "#5aa8c9");

  // Fish
  function fish(x, y, s, color, dir = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * s, s);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.quadraticCurveTo(-2, -7, 8, 0);
    ctx.quadraticCurveTo(-2, 7, -10, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-9, 0); ctx.lineTo(-17, -6); ctx.lineTo(-16, 6); ctx.closePath(); ctx.fill();
    ellipse(4, -1.5, 1.15, 1.15, "#12384a");
    ctx.restore();
  }

  const schools = [
    { cx: 205, cy: 315, rx: 95, ry: 38, n: 42, c: ["#ffd16a", "#ff8b55", "#f5e5a0"] },
    { cx: 740, cy: 250, rx: 115, ry: 45, n: 48, c: ["#72e4e0", "#e9e27a", "#f58b86"] },
    { cx: 510, cy: 480, rx: 130, ry: 42, n: 55, c: ["#ffcf62", "#f47d78", "#b8e8d0"] },
    { cx: 850, cy: 565, rx: 90, ry: 34, n: 34, c: ["#72d9e8", "#f4d36b", "#ef8c83"] }
  ];
  schools.forEach((sc, si) => {
    for (let i = 0; i < sc.n; i++) {
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd());
      const x = sc.cx + Math.cos(a) * sc.rx * r;
      const y = sc.cy + Math.sin(a) * sc.ry * r;
      fish(x, y, rr(.45, .8), pick(sc.c), rnd() < .5 ? 1 : -1);
    }
  });

  // Larger colorful fish
  [
    [335, 205, 1.6, "#e84e65", 1], [610, 355, 1.25, "#f2c84e", -1],
    [890, 410, 1.45, "#51c9d1", -1], [150, 545, 1.2, "#e8834e", 1],
    [700, 625, 1.1, "#d95fa3", 1], [410, 650, .95, "#71d5a8", -1]
  ].forEach(([x, y, s, c, d]) => {
    ctx.save();
    ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-3, -13, 14, 0); ctx.quadraticCurveTo(-3, 13, -18, 0); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(-28, -11); ctx.lineTo(-27, 11); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.45)";
    ctx.beginPath(); ctx.arc(5, -2, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#17394a"; ctx.beginPath(); ctx.arc(8, -2, 1.7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });

  // Bubbles
  for (let i = 0; i < 55; i++) {
    const x = rr(20, 1004), y = rr(100, 850);
    const r = rr(1.5, 7);
    ctx.save();
    ctx.globalAlpha = rr(.25, .65);
    ctx.strokeStyle = "#d9ffff";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    ellipse(x - r * .3, y - r * .35, r * .18, r * .28, "#ffffff", .6);
    ctx.restore();
  }

  // Tiny particles
  ctx.save();
  for (let i = 0; i < 260; i++) {
    const x = rr(0, W), y = rr(35, 900);
    ctx.fillStyle = `rgba(210,255,246,${rr(.08,.35)})`;
    ctx.fillRect(x, y, rr(.4, 1.8), rr(.4, 1.8));
  }
  ctx.restore();

  // Vignette
  const vig = ctx.createRadialGradient(512, 430, 250, 512, 500, 760);
  vig.addColorStop(.55, "rgba(0,20,45,0)");
  vig.addColorStop(1, "rgba(0,18,42,.32)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}