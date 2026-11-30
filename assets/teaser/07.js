async function render(stage) {
  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const W = 512, H = 512;

  function pathBalloon() {
    ctx.beginPath();
    ctx.moveTo(256, 72);
    ctx.bezierCurveTo(194, 72, 137, 119, 126, 190);
    ctx.bezierCurveTo(118, 238, 139, 278, 184, 313);
    ctx.bezierCurveTo(198, 325, 213, 340, 224, 354);
    ctx.lineTo(288, 354);
    ctx.bezierCurveTo(299, 340, 314, 325, 328, 313);
    ctx.bezierCurveTo(373, 278, 394, 238, 386, 190);
    ctx.bezierCurveTo(375, 119, 318, 72, 256, 72);
    ctx.closePath();
  }

  function cloud(x, y, scale, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.filter = "blur(7px)";
    const g = ctx.createRadialGradient(x, y, 4, x, y, 80 * scale);
    g.addColorStop(0, "rgba(255,244,229,.95)");
    g.addColorStop(.55, "rgba(255,226,205,.62)");
    g.addColorStop(1, "rgba(255,190,166,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, 88 * scale, 30 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 48 * scale, y + 5 * scale, 55 * scale, 25 * scale, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 52 * scale, y + 7 * scale, 65 * scale, 27 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Sunrise sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#466b9b");
  sky.addColorStop(.28, "#8ca9c1");
  sky.addColorStop(.56, "#e5a18a");
  sky.addColorStop(.76, "#f4c18b");
  sky.addColorStop(1, "#e88972");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft sunrise glow
  const glow = ctx.createRadialGradient(256, 330, 5, 256, 330, 230);
  glow.addColorStop(0, "rgba(255,239,181,.75)");
  glow.addColorStop(.35, "rgba(255,188,130,.32)");
  glow.addColorStop(1, "rgba(255,150,120,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // High wispy clouds
  for (let i = 0; i < 18; i++) {
    const x = rand() * 560 - 25;
    const y = 35 + rand() * 175;
    cloud(x, y, .25 + rand() * .45, .08 + rand() * .12);
  }

  // Sun
  ctx.save();
  ctx.shadowColor = "rgba(255,220,150,.8)";
  ctx.shadowBlur = 30;
  const sun = ctx.createRadialGradient(256, 347, 2, 256, 347, 42);
  sun.addColorStop(0, "#fff4c8");
  sun.addColorStop(.45, "#ffd99a");
  sun.addColorStop(1, "rgba(255,180,110,0)");
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.arc(256, 347, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Distant cloud bank
  for (let i = 0; i < 22; i++) {
    const x = i * 29 - 20 + rand() * 18;
    const y = 365 + rand() * 55;
    cloud(x, y, .55 + rand() * .45, .22 + rand() * .18);
  }

  // Balloon shadow behind envelope
  ctx.save();
  ctx.translate(4, 8);
  pathBalloon();
  ctx.fillStyle = "rgba(75,52,57,.28)";
  ctx.filter = "blur(9px)";
  ctx.fill();
  ctx.restore();

  // Main fabric base
  ctx.save();
  pathBalloon();
  ctx.clip();

  const base = ctx.createLinearGradient(110, 0, 400, 0);
  base.addColorStop(0, "#7a3035");
  base.addColorStop(.22, "#b84943");
  base.addColorStop(.48, "#d98a52");
  base.addColorStop(.72, "#a94243");
  base.addColorStop(1, "#542d43");
  ctx.fillStyle = base;
  ctx.fillRect(100, 60, 310, 310);

  // Vertical patchwork panels
  const panels = [
    { x: 118, w: 43, c1: "#7d2938", c2: "#c45345", top: "#e0a05c" },
    { x: 158, w: 43, c1: "#d18a48", c2: "#8e3440", top: "#e8c078" },
    { x: 199, w: 42, c1: "#a94042", c2: "#e0a15a", top: "#efbd70" },
    { x: 239, w: 44, c1: "#d4a05b", c2: "#a63d43", top: "#f0c47c" },
    { x: 281, w: 43, c1: "#8c3040", c2: "#c95b48", top: "#dfa064" },
    { x: 322, w: 45, c1: "#c07b48", c2: "#722d3e", top: "#dfa06a" },
    { x: 365, w: 48, c1: "#633044", c2: "#9a3d48", top: "#b85d53" }
  ];

  panels.forEach((p, pi) => {
    const grad = ctx.createLinearGradient(p.x, 75, p.x + p.w, 340);
    grad.addColorStop(0, p.top);
    grad.addColorStop(.18, p.c1);
    grad.addColorStop(.72, p.c2);
    grad.addColorStop(1, "#6e3440");
    ctx.fillStyle = grad;
    ctx.fillRect(p.x, 68, p.w, 295);

    // Horizontal fabric patches
    const rows = [78, 126, 177, 231, 282];
    rows.forEach((y, ri) => {
      const h = rows[ri + 1] - y + (rows.length - 1 === ri ? 65 : 0);
      ctx.fillStyle = ri % 2 === 0 ? "rgba(255,190,110,.10)" : "rgba(65,20,45,.12)";
      ctx.fillRect(p.x + 2, y, p.w - 4, h);
      ctx.strokeStyle = "rgba(72,35,43,.55)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(p.x, y);
      ctx.lineTo(p.x + p.w, y + Math.sin(ri + pi) * 2);
      ctx.stroke();
    });

    // Panel seams
    ctx.strokeStyle = "rgba(70,31,40,.72)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(p.x + 1, 72);
    ctx.bezierCurveTo(p.x - 3, 150, p.x + 2, 245, p.x + 13, 348);
    ctx.stroke();

    // Stitching along seams
    ctx.strokeStyle = "rgba(255,211,143,.48)";
    ctx.lineWidth = .7;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(p.x + 4, 78);
    ctx.bezierCurveTo(p.x + 1, 165, p.x + 6, 250, p.x + 16, 337);
    ctx.stroke();
    ctx.setLineDash([]);
  });

  // Decorative patchwork shapes
  ctx.globalAlpha = .55;
  for (let i = 0; i < 14; i++) {
    const x = 132 + (i % 6) * 47;
    const y = 112 + Math.floor(i / 6) * 68 + (i % 2) * 13;
    ctx.fillStyle = i % 3 === 0 ? "#e5b66d" : i % 3 === 1 ? "#7d3040" : "#d86b4d";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 17, y + 8);
    ctx.lineTo(x + 8, y + 25);
    ctx.lineTo(x - 9, y + 17);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(78,35,40,.45)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Fabric texture and subtle folds
  for (let i = 0; i < 900; i++) {
    const x = 115 + rand() * 285;
    const y = 72 + rand() * 290;
    const a = rand() * .075;
    ctx.fillStyle = rand() > .5 ? `rgba(255,230,180,${a})` : `rgba(45,20,35,${a})`;
    ctx.fillRect(x, y, rand() * 2 + .3, rand() * 5 + 1);
  }

  for (let i = 0; i < 12; i++) {
    const x = 145 + i * 19;
    ctx.strokeStyle = `rgba(255,218,164,${.05 + rand() * .08})`;
    ctx.lineWidth = 2 + rand() * 2;
    ctx.beginPath();
    ctx.moveTo(x, 88);
    ctx.bezierCurveTo(x - 12, 160, x + 10, 245, x + (x - 256) * .25, 337);
    ctx.stroke();
  }

  // Bright left-side illumination
  const light = ctx.createLinearGradient(115, 0, 290, 0);
  light.addColorStop(0, "rgba(255,218,157,.28)");
  light.addColorStop(.45, "rgba(255,218,157,.05)");
  light.addColorStop(1, "rgba(255,218,157,0)");
  ctx.fillStyle = light;
  ctx.fillRect(105, 65, 200, 300);

  ctx.restore();

  // Envelope outline
  pathBalloon();
  ctx.strokeStyle = "rgba(67,35,43,.8)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Lower throat and skirt
  ctx.beginPath();
  ctx.moveTo(224, 345);
  ctx.lineTo(288, 345);
  ctx.lineTo(281, 374);
  ctx.quadraticCurveTo(256, 384, 231, 374);
  ctx.closePath();
  const skirt = ctx.createLinearGradient(224, 345, 288, 375);
  skirt.addColorStop(0, "#6b3037");
  skirt.addColorStop(.45, "#b85b43");
  skirt.addColorStop(.7, "#71333c");
  skirt.addColorStop(1, "#4b2938");
  ctx.fillStyle = skirt;
  ctx.fill();
  ctx.strokeStyle = "#592c35";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = "rgba(244,174,102,.45)";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(229 + i * 10, 348);
    ctx.lineTo(234 + i * 8, 374);
    ctx.stroke();
  }

  // Burner flames
  ctx.save();
  ctx.shadowColor = "#ffb34b";
  ctx.shadowBlur = 12;
  const flame = ctx.createRadialGradient(256, 375, 1, 256, 375, 16);
  flame.addColorStop(0, "#fff6b0");
  flame.addColorStop(.3, "#ffcf55");
  flame.addColorStop(.7, "#f47b32");
  flame.addColorStop(1, "rgba(220,70,35,0)");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.moveTo(248, 380);
  ctx.quadraticCurveTo(249, 365, 256, 357);
  ctx.quadraticCurveTo(264, 369, 264, 380);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Suspension ropes
  ctx.strokeStyle = "rgba(55,38,37,.9)";
  ctx.lineWidth = 1;
  [[232,371,244,414],[244,374,250,414],[268,374,262,414],[280,371,270,414]].forEach(r => {
    ctx.beginPath();
    ctx.moveTo(r[0], r[1]);
    ctx.lineTo(r[2], r[3]);
    ctx.stroke();
  });

  // Burner frame
  ctx.strokeStyle = "#49302d";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(246, 383);
  ctx.lineTo(244, 405);
  ctx.lineTo(268, 405);
  ctx.lineTo(266, 383);
  ctx.stroke();
  ctx.fillStyle = "#5c3b31";
  ctx.fillRect(250, 378, 12, 7);

  // Basket
  ctx.save();
  ctx.translate(256, 421);
  ctx.beginPath();
  ctx.moveTo(-18, -12);
  ctx.lineTo(18, -12);
  ctx.lineTo(14, 18);
  ctx.quadraticCurveTo(0, 23, -14, 18);
  ctx.closePath();
  const basket = ctx.createLinearGradient(-18, 0, 18, 0);
  basket.addColorStop(0, "#6b3d27");
  basket.addColorStop(.35, "#b47743");
  basket.addColorStop(.7, "#8a522f");
  basket.addColorStop(1, "#4e2c24");
  ctx.fillStyle = basket;
  ctx.fill();
  ctx.strokeStyle = "#4a2b22";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Wicker weave
  ctx.strokeStyle = "rgba(224,163,91,.65)";
  ctx.lineWidth = 1;
  for (let y = -8; y <= 15; y += 5) {
    ctx.beginPath();
    ctx.moveTo(-15, y);
    ctx.quadraticCurveTo(0, y + 3, 15, y);
    ctx.stroke();
  }
  for (let x = -12; x <= 12; x += 6) {
    ctx.beginPath();
    ctx.moveTo(x, -11);
    ctx.lineTo(x + 2, 17);
    ctx.stroke();
  }
  ctx.strokeStyle = "#3f2924";
  ctx.lineWidth = 2;
  ctx.strokeRect(-18, -14, 36, 6);
  ctx.restore();

  // Foreground clouds
  for (let i = 0; i < 15; i++) {
    const x = i * 42 - 25 + rand() * 20;
    const y = 448 + rand() * 42;
    cloud(x, y, .7 + rand() * .5, .28 + rand() * .2);
  }

  // Atmospheric haze at bottom
  const haze = ctx.createLinearGradient(0, 430, 0, 512);
  haze.addColorStop(0, "rgba(255,205,177,0)");
  haze.addColorStop(1, "rgba(255,218,190,.42)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 420, W, 92);

  // Fine vignette
  const vignette = ctx.createRadialGradient(256, 245, 180, 256, 256, 370);
  vignette.addColorStop(.65, "rgba(30,35,60,0)");
  vignette.addColorStop(1, "rgba(28,31,57,.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}