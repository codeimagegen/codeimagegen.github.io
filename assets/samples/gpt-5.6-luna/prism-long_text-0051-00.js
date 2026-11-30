async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#b9e5fb;";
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
  let seed = 92831;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const clamp = n => Math.max(0, Math.min(1, n));

  function poly(points, fill, stroke, sw = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw; ctx.stroke(); }
  }

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function tree(x, y, s, dark = false) {
    const trunk = dark ? "#425c3a" : "#536844";
    ctx.strokeStyle = trunk;
    ctx.lineWidth = Math.max(1, s * .09);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + s * .02, y - s * .7);
    ctx.stroke();
    const colors = dark ? ["#173f32", "#205542", "#2e6748"] : ["#22583c", "#31734a", "#4e8b51"];
    for (let i = 0; i < 8; i++) {
      const a = i * .8 + rnd() * .5;
      const px = x + Math.cos(a) * s * (.18 + rnd() * .3);
      const py = y - s * (.42 + rnd() * .38);
      ellipse(px, py, s * (.18 + rnd() * .13), s * (.14 + rnd() * .13), colors[i % colors.length], .88);
    }
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 390);
  sky.addColorStop(0, "#69c3ed");
  sky.addColorStop(.52, "#bde8f7");
  sky.addColorStop(1, "#f0f4df");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 390);

  // Sun haze
  const haze = ctx.createRadialGradient(375, 75, 2, 375, 75, 145);
  haze.addColorStop(0, "rgba(255,255,226,.9)");
  haze.addColorStop(.35, "rgba(255,250,214,.35)");
  haze.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(220, 0, 292, 230);

  // Wispy clouds
  ctx.strokeStyle = "rgba(255,255,255,.33)";
  ctx.lineWidth = 2;
  [[60,78,85],[275,95,100],[425,155,70]].forEach(c => {
    ctx.beginPath();
    ctx.moveTo(c[0] - c[2] / 2, c[1]);
    ctx.bezierCurveTo(c[0] - 18, c[1] - 8, c[0] + 8, c[1] - 12, c[0] + c[2] / 2, c[1] - 2);
    ctx.stroke();
  });

  // Distant skyline
  const skyline = ["#718f99", "#65828c", "#587680"];
  ctx.fillStyle = "#587781";
  ctx.fillRect(0, 306, 512, 91);
  let x = 0;
  while (x < 512) {
    const w = 10 + rnd() * 24, top = 255 + rnd() * 52;
    ctx.fillStyle = skyline[Math.floor(rnd() * skyline.length)];
    ctx.fillRect(x, top, w, 397 - top);
    if (rnd() > .35) {
      ctx.fillStyle = "rgba(190,225,220,.32)";
      for (let wy = top + 8; wy < 390; wy += 10)
        for (let wx = x + 4; wx < x + w - 2; wx += 8)
          if (rnd() > .35) ctx.fillRect(wx, wy, 3, 4);
    }
    x += w + 3;
  }

  // Horizon atmospheric wash
  const ground = ctx.createLinearGradient(0, 350, 0, 512);
  ground.addColorStop(0, "#718e72");
  ground.addColorStop(.32, "#345b42");
  ground.addColorStop(1, "#163c35");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 350, 512, 162);

  // Winding paths
  ctx.fillStyle = "#aebd94";
  ctx.beginPath();
  ctx.moveTo(250, 512);
  ctx.bezierCurveTo(270, 476, 203, 447, 245, 413);
  ctx.bezierCurveTo(268, 395, 290, 382, 276, 363);
  ctx.lineTo(294, 363);
  ctx.bezierCurveTo(320, 391, 278, 411, 270, 430);
  ctx.bezierCurveTo(250, 468, 321, 486, 313, 512);
  ctx.fill();
  ctx.fillStyle = "rgba(226,221,164,.5)";
  ctx.beginPath();
  ctx.moveTo(390, 512);
  ctx.bezierCurveTo(370, 473, 411, 453, 377, 420);
  ctx.bezierCurveTo(354, 398, 347, 385, 361, 366);
  ctx.lineWidth = 11;
  ctx.strokeStyle = "rgba(211,210,157,.48)";
  ctx.stroke();

  // Background trees
  for (let i = 0; i < 75; i++) {
    const tx = rnd() * 530 - 10, ty = 375 + rnd() * 105, s = 14 + rnd() * 28;
    tree(tx, ty, s, true);
  }

  function building(x, y, w, h, lean, accent) {
    const top = x + lean;
    const left = [[x, 400], [x, y], [top, y - 8], [top + w, y + 1], [x + w, 400]];
    ctx.save();
    ctx.beginPath();
    left.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p));
    ctx.closePath();
    ctx.clip();

    const glass = ctx.createLinearGradient(x, y, x + w, 0);
    glass.addColorStop(0, "#163f58");
    glass.addColorStop(.18, "#4c9caf");
    glass.addColorStop(.42, "#b8e4e5");
    glass.addColorStop(.59, "#4a91a6");
    glass.addColorStop(1, "#123b54");
    ctx.fillStyle = glass;
    ctx.fillRect(x - 4, y - 15, w + 10, 420);

    // reflected sky bands
    for (let i = -1; i < 9; i++) {
      ctx.save();
      ctx.globalAlpha = .12 + rnd() * .1;
      ctx.fillStyle = i % 2 ? "#ffffff" : "#116080";
      ctx.beginPath();
      ctx.moveTo(x - 20, y + i * 58);
      ctx.lineTo(x + w + 20, y + i * 39);
      ctx.lineTo(x + w + 20, y + i * 57);
      ctx.lineTo(x - 20, y + i * 78);
      ctx.fill();
      ctx.restore();
    }

    // window grid
    ctx.lineWidth = 1;
    for (let xx = x + 8; xx < x + w; xx += 17) {
      ctx.strokeStyle = "rgba(12,51,70,.45)";
      ctx.beginPath(); ctx.moveTo(xx, y - 10); ctx.lineTo(xx + lean * .55, 405); ctx.stroke();
      ctx.strokeStyle = "rgba(224,250,246,.28)";
      ctx.beginPath(); ctx.moveTo(xx + 2, y - 10); ctx.lineTo(xx + lean * .55 + 2, 405); ctx.stroke();
    }
    for (let yy = y + 18; yy < 405; yy += 22) {
      ctx.strokeStyle = "rgba(12,51,70,.42)";
      ctx.beginPath(); ctx.moveTo(x - 5, yy); ctx.lineTo(x + w + 8, yy + 2); ctx.stroke();
    }

    // Green terraces
    for (let yy = y + 30; yy < 387; yy += 32 + rnd() * 8) {
      const off = (yy - y) / h * lean;
      ctx.fillStyle = "rgba(13,45,42,.86)";
      ctx.fillRect(x - 4 + off, yy, w + 10, 5);
      for (let k = 0; k < Math.floor(w / 11); k++) {
        const px = x + k * 11 + rnd() * 7 + off;
        const py = yy - 2 - rnd() * 7;
        ellipse(px, py, 7 + rnd() * 4, 5 + rnd() * 4,
          ["#245e3c", "#397c45", "#5b944d", "#1b5139"][Math.floor(rnd() * 4)], .95);
      }
      // hanging vines
      for (let k = 0; k < 4; k++) {
        const vx = x + 8 + rnd() * (w - 10) + off;
        const len = 7 + rnd() * 16;
        ctx.strokeStyle = "#3d8248";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(vx, yy + 4);
        ctx.quadraticCurveTo(vx - 3, yy + len / 2, vx + (rnd() - .5) * 7, yy + len);
        ctx.stroke();
        ellipse(vx + (rnd() - .5) * 5, yy + len, 2.7, 4, "#4b934d");
      }
    }
    ctx.restore();
    poly(left, null, "rgba(17,55,66,.8)", 1.2);
    // rooftop
    poly([[x, y], [top, y - 8], [top + w, y + 1], [x + w, y + 8]], "rgba(180,225,225,.5)", "rgba(33,78,88,.7)", 1);
    // edge highlight
    ctx.strokeStyle = "rgba(225,255,250,.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x + 3, y); ctx.lineTo(x + 3, 399); ctx.stroke();
  }

  // Buildings behind / main cluster
  building(58, 158, 88, 260, 10);
  building(331, 132, 91, 284, -9);
  building(181, 57, 128, 365, -3);

  // Large foreground foliage and urban canopy
  for (let i = 0; i < 48; i++) {
    const tx = rnd() * 540 - 15, ty = 390 + rnd() * 122, s = 20 + rnd() * 32;
    tree(tx, ty, s, false);
  }

  // A few crisp foreground leaves
  for (let i = 0; i < 32; i++) {
    const x = rnd() * 512, y = 455 + rnd() * 60;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rnd() * 6.28);
    ctx.fillStyle = ["#174a38", "#2a6842", "#4d8b4d"][Math.floor(rnd() * 3)];
    ctx.beginPath();
    ctx.ellipse(0, 0, 3 + rnd() * 4, 9 + rnd() * 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // atmospheric foreground vignette
  const vignette = ctx.createRadialGradient(256, 240, 170, 256, 255, 380);
  vignette.addColorStop(.72, "rgba(0,30,38,0)");
  vignette.addColorStop(1, "rgba(0,27,35,.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}