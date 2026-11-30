async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let s = 90317;
    return () => ((s = (s * 16807) % 2147483647) / 2147483647);
  })();

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fill();
  }

  // soft studio background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#f8eee9");
  bg.addColorStop(0.57, "#f3ddd7");
  bg.addColorStop(0.58, "#dcc5bc");
  bg.addColorStop(1, "#b99387");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(260, 105, 20, 260, 180, 430);
  glow.addColorStop(0, "rgba(255,255,255,.72)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // tabletop grain
  for (let i = 0; i < 280; i++) {
    const y = 300 + rand() * 212;
    const x = rand() * W;
    ctx.strokeStyle = `rgba(105,65,56,${0.018 + rand() * 0.025})`;
    ctx.lineWidth = 0.3 + rand() * 0.7;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 15 + rand() * 55, y + (rand() - .5) * 1.5);
    ctx.stroke();
  }

  // backdrop seam
  ctx.strokeStyle = "rgba(110,77,68,.13)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 299);
  ctx.lineTo(W, 299);
  ctx.stroke();

  function bear(x, y, scale, fur) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // shadow
    const sh = ctx.createRadialGradient(0, 34, 3, 0, 34, 34);
    sh.addColorStop(0, "rgba(57,29,22,.29)");
    sh.addColorStop(1, "rgba(57,29,22,0)");
    ctx.fillStyle = sh;
    ellipse(0, 35, 36, 8, true);

    // legs
    ctx.fillStyle = fur.dark;
    ellipse(-16, 23, 12, 15, true);
    ellipse(16, 23, 12, 15, true);
    ctx.fillStyle = fur.base;
    ellipse(-16, 21, 11, 13, true);
    ellipse(16, 21, 11, 13, true);

    // body
    let g = ctx.createRadialGradient(-8, -1, 2, 0, 8, 32);
    g.addColorStop(0, fur.light);
    g.addColorStop(.52, fur.base);
    g.addColorStop(1, fur.dark);
    ctx.fillStyle = g;
    ellipse(0, 7, 25, 30, true);

    // arms
    ctx.fillStyle = fur.dark;
    ellipse(-24, 7, 9, 15, true);
    ellipse(24, 7, 9, 15, true);
    ctx.fillStyle = fur.base;
    ellipse(-23, 5, 8, 13, true);
    ellipse(23, 5, 8, 13, true);

    // ears
    ctx.fillStyle = fur.dark;
    ellipse(-18, -25, 10, 10, true);
    ellipse(18, -25, 10, 10, true);
    ctx.fillStyle = fur.base;
    ellipse(-18, -26, 8, 8, true);
    ellipse(18, -26, 8, 8, true);
    ctx.fillStyle = "#c98672";
    ellipse(-18, -26, 4.1, 4.1, true);
    ellipse(18, -26, 4.1, 4.1, true);

    // head
    g = ctx.createRadialGradient(-8, -18, 2, 0, -13, 30);
    g.addColorStop(0, fur.light);
    g.addColorStop(.58, fur.base);
    g.addColorStop(1, fur.dark);
    ctx.fillStyle = g;
    ellipse(0, -13, 26, 25, true);

    // muzzle
    const mg = ctx.createRadialGradient(-3, -5, 2, 0, -3, 15);
    mg.addColorStop(0, "#f0c5a5");
    mg.addColorStop(1, "#c99272");
    ctx.fillStyle = mg;
    ellipse(0, -3, 13, 10, true);

    // eyes
    ctx.fillStyle = "#2b1a17";
    ellipse(-9, -15, 2.2, 2.8, true);
    ellipse(9, -15, 2.2, 2.8, true);
    ctx.fillStyle = "rgba(255,255,255,.8)";
    ellipse(-9.7, -16, .7, .9, true);
    ellipse(8.3, -16, .7, .9, true);

    // nose and mouth
    ctx.fillStyle = "#44241e";
    ctx.beginPath();
    ctx.moveTo(-3.5, -7);
    ctx.quadraticCurveTo(0, -10, 3.5, -7);
    ctx.quadraticCurveTo(2.5, -3.7, 0, -3.4);
    ctx.quadraticCurveTo(-2.5, -3.7, -3.5, -7);
    ctx.fill();
    ctx.strokeStyle = "#633228";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -3.5);
    ctx.lineTo(0, 0);
    ctx.quadraticCurveTo(-4, 3, -6, 0);
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(4, 3, 6, 0);
    ctx.stroke();

    // bow
    ctx.fillStyle = fur.ribbon;
    ctx.beginPath();
    ctx.moveTo(-4, 12);
    ctx.lineTo(-16, 8);
    ctx.quadraticCurveTo(-20, 14, -16, 19);
    ctx.lineTo(-4, 17);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(4, 12);
    ctx.lineTo(16, 8);
    ctx.quadraticCurveTo(20, 14, 16, 19);
    ctx.lineTo(4, 17);
    ctx.fill();
    ctx.fillStyle = "#f1c5ba";
    ellipse(0, 14.5, 4.5, 4.5, true);

    // fuzzy fibers
    ctx.strokeStyle = "rgba(255,236,215,.17)";
    ctx.lineWidth = .65;
    for (let i = 0; i < 22; i++) {
      const a = rand() * Math.PI * 2;
      const r = 17 + rand() * 8;
      const px = Math.cos(a) * r;
      const py = -13 + Math.sin(a) * r;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(a) * 2, py + Math.sin(a) * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  function car(x, y, scale, shade) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // shadow
    const shadow = ctx.createRadialGradient(0, 23, 3, 0, 23, 48);
    shadow.addColorStop(0, "rgba(53,25,31,.32)");
    shadow.addColorStop(1, "rgba(53,25,31,0)");
    ctx.fillStyle = shadow;
    ellipse(0, 25, 49, 10, true);

    // wheels
    for (const wx of [-29, 29]) {
      ctx.fillStyle = "#25242a";
      ellipse(wx, 16, 11, 11, true);
      ctx.fillStyle = "#4c4d57";
      ellipse(wx, 16, 6.5, 6.5, true);
      ctx.fillStyle = "#d9d7dc";
      ellipse(wx, 16, 3.2, 3.2, true);
      ctx.fillStyle = "#faf6f7";
      ellipse(wx - 1, 14.7, 1, 1, true);
    }

    // main body
    const body = ctx.createLinearGradient(0, -18, 0, 23);
    body.addColorStop(0, shade.hi);
    body.addColorStop(.37, shade.base);
    body.addColorStop(1, shade.dark);
    ctx.fillStyle = body;
    rr(-47, -5, 94, 25, 9);
    ctx.fill();

    // hood highlight
    ctx.fillStyle = "rgba(255,230,240,.35)";
    rr(-42, -2, 31, 7, 3);
    ctx.fill();

    // roof/cabin
    ctx.beginPath();
    ctx.moveTo(-25, -6);
    ctx.lineTo(-13, -25);
    ctx.quadraticCurveTo(-9, -30, 0, -30);
    ctx.lineTo(18, -29);
    ctx.quadraticCurveTo(24, -27, 28, -20);
    ctx.lineTo(35, -6);
    ctx.closePath();
    ctx.fillStyle = shade.base;
    ctx.fill();

    // windows
    const win = ctx.createLinearGradient(0, -29, 0, -8);
    win.addColorStop(0, "#d8f0f4");
    win.addColorStop(1, "#668897");
    ctx.fillStyle = win;
    ctx.beginPath();
    ctx.moveTo(-10, -24);
    ctx.quadraticCurveTo(-7, -27, -2, -27);
    ctx.lineTo(1, -27);
    ctx.lineTo(1, -10);
    ctx.lineTo(-19, -10);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(5, -27);
    ctx.lineTo(16, -26);
    ctx.quadraticCurveTo(20, -24, 25, -10);
    ctx.lineTo(5, -10);
    ctx.closePath();
    ctx.fill();

    // window glints
    ctx.strokeStyle = "rgba(255,255,255,.75)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-7, -25);
    ctx.lineTo(-15, -12);
    ctx.moveTo(8, -25);
    ctx.lineTo(20, -12);
    ctx.stroke();

    // bumpers, lights
    ctx.fillStyle = "#ffe5b5";
    rr(36, 2, 7, 7, 2);
    ctx.fill();
    ctx.fillStyle = "#f5f8f7";
    rr(-45, 4, 6, 6, 2);
    ctx.fill();
    ctx.fillStyle = "rgba(104,40,53,.62)";
    rr(-47, 14, 94, 4, 2);
    ctx.fill();

    // door and handle
    ctx.strokeStyle = "rgba(124,39,70,.46)";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(4, -8);
    ctx.lineTo(4, 16);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,235,241,.8)";
    rr(10, 1, 7, 1.8, .8);
    ctx.fill();

    // pink glossy reflection
    ctx.fillStyle = "rgba(255,255,255,.22)";
    ctx.beginPath();
    ctx.ellipse(-7, -2, 19, 3.2, -.11, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  const furs = [
    { base:"#b97852", light:"#e5ad7c", dark:"#77462f", ribbon:"#e17d8c" },
    { base:"#ad704d", light:"#e0a77d", dark:"#70402d", ribbon:"#70a0a2" },
    { base:"#c18861", light:"#edbd8c", dark:"#7c4e37", ribbon:"#dc91b7" },
    { base:"#9f6244", light:"#d99a70", dark:"#643928", ribbon:"#efae6d" },
    { base:"#bc805a", light:"#e9b385", dark:"#784933", ribbon:"#8db1d0" },
    { base:"#a86849", light:"#d99b70", dark:"#683c2c", ribbon:"#d87894" },
    { base:"#c28864", light:"#edbb90", dark:"#7f4c36", ribbon:"#91b58e" }
  ];

  // Seven clearly separated bears on the left
  bear(48, 176, .85, furs[0]);
  bear(126, 166, .90, furs[1]);
  bear(207, 181, .82, furs[2]);
  bear(44, 299, .92, furs[3]);
  bear(123, 291, .87, furs[4]);
  bear(203, 302, .88, furs[5]);
  bear(125, 411, .93, furs[6]);

  const pinks = [
    { hi:"#ffd9e5", base:"#f17eaa", dark:"#b94370" },
    { hi:"#ffe0eb", base:"#ef91b8", dark:"#bd4d7a" },
    { hi:"#ffd3e0", base:"#e96c9f", dark:"#af3f67" },
    { hi:"#ffe1ec", base:"#f38bb4", dark:"#bd517b" }
  ];

  // Four pink cars positioned to the right
  car(323, 177, .91, pinks[0]);
  car(433, 177, .91, pinks[1]);
  car(323, 322, .91, pinks[2]);
  car(433, 322, .91, pinks[3]);

  // subtle foreground light
  const vignette = ctx.createRadialGradient(256, 235, 180, 256, 250, 430);
  vignette.addColorStop(.68, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(70,34,34,.13)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}