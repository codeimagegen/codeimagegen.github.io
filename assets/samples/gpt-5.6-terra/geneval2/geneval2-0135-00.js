async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#c7a778;";

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rnd = (a, b) => a + Math.random() * (b - a);

  function path(points, fill, stroke, lw = 1) {
    ctx.beginPath();
    points.forEach((p, i) => {
      if (p.length === 2) i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
      else if (p.length === 6) ctx.bezierCurveTo(...p);
    });
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = lw, ctx.stroke();
  }

  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = lw, ctx.stroke();
  }

  // warm room background
  const wall = ctx.createLinearGradient(0, 0, 0, 350);
  wall.addColorStop(0, "#d9c292");
  wall.addColorStop(.55, "#c6a875");
  wall.addColorStop(1, "#a77a4d");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 350);

  // subtle wallpaper
  ctx.globalAlpha = .16;
  for (let x = -20; x < 540; x += 34) {
    ctx.fillStyle = "#76523d";
    ctx.fillRect(x, 0, 2, 336);
    ctx.beginPath();
    ctx.arc(x + 17, 74, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 17, 205, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // picture molding
  ctx.fillStyle = "#7a4e32";
  ctx.fillRect(0, 24, 512, 7);
  ctx.fillStyle = "#e5c98e";
  ctx.fillRect(0, 31, 512, 4);
  ctx.fillStyle = "#825235";
  ctx.fillRect(0, 326, 512, 13);
  ctx.fillStyle = "#e0bd7e";
  ctx.fillRect(0, 326, 512, 4);

  // framed painting
  ctx.fillStyle = "#5b3827";
  ctx.fillRect(39, 52, 112, 130);
  ctx.fillStyle = "#d6a95d";
  ctx.fillRect(45, 58, 100, 118);
  ctx.fillStyle = "#52758a";
  ctx.fillRect(51, 64, 88, 106);
  ctx.fillStyle = "#718e5a";
  ctx.beginPath();
  ctx.moveTo(51, 148); ctx.lineTo(76, 112); ctx.lineTo(95, 140); ctx.lineTo(119, 94); ctx.lineTo(139, 148);
  ctx.fill();
  ctx.fillStyle = "#e6d374";
  ctx.beginPath();
  ctx.arc(112, 86, 13, 0, Math.PI * 2);
  ctx.fill();

  // floor
  const floor = ctx.createLinearGradient(0, 336, 0, 512);
  floor.addColorStop(0, "#805137");
  floor.addColorStop(1, "#3d271e");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 339, W, 173);
  ctx.strokeStyle = "rgba(225,177,105,.22)";
  ctx.lineWidth = 2;
  for (let y = 365; y < 510; y += 30) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y + 16); ctx.stroke();
  }

  // shadows
  const shadow = ctx.createRadialGradient(256, 425, 15, 256, 425, 220);
  shadow.addColorStop(0, "rgba(20,12,8,.58)");
  shadow.addColorStop(1, "rgba(20,12,8,0)");
  ctx.fillStyle = shadow;
  ctx.fillRect(20, 345, 470, 150);

  // lion tail behind
  ctx.strokeStyle = "#af762b";
  ctx.lineWidth = 19;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(316, 353);
  ctx.bezierCurveTo(383, 334, 404, 290, 380, 254);
  ctx.stroke();
  ellipse(378, 250, 15, 21, "#50301c");
  ellipse(376, 248, 9, 15, "#815020");

  // Lion body behind chairs
  const body = ctx.createRadialGradient(255, 290, 20, 255, 320, 125);
  body.addColorStop(0, "#e1ae4d");
  body.addColorStop(.6, "#bd7926");
  body.addColorStop(1, "#77401d");
  ellipse(256, 317, 103, 103, body, "#65341b", 2);

  // haunches
  ellipse(191, 358, 57, 73, "#b66f26", "#713c1e", 2);
  ellipse(320, 358, 57, 73, "#b66f26", "#713c1e", 2);

  // mane
  const mane = ctx.createRadialGradient(255, 179, 20, 255, 194, 105);
  mane.addColorStop(0, "#a85a1d");
  mane.addColorStop(.55, "#774019");
  mane.addColorStop(1, "#402319");
  ellipse(256, 194, 101, 113, mane, "#4d2918", 3);

  // mane tuft silhouette
  ctx.fillStyle = "#573019";
  for (let i = 0; i < 42; i++) {
    const a = (i / 42) * Math.PI * 2;
    const r = rnd(82, 112);
    ellipse(256 + Math.cos(a) * r * .78, 195 + Math.sin(a) * r, rnd(6, 12), rnd(10, 18), "#573019");
  }

  // mane strands
  ctx.strokeStyle = "rgba(201,120,41,.55)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 65; i++) {
    const a = rnd(0, Math.PI * 2), r1 = rnd(42, 62), r2 = rnd(78, 103);
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(a) * r1, 194 + Math.sin(a) * r1);
    ctx.quadraticCurveTo(256 + Math.cos(a + .13) * ((r1 + r2) / 2), 194 + Math.sin(a + .13) * ((r1 + r2) / 2),
                        256 + Math.cos(a) * r2, 194 + Math.sin(a) * r2);
    ctx.stroke();
  }

  // ears
  ellipse(187, 151, 27, 31, "#9d5921", "#4f2819", 3);
  ellipse(325, 151, 27, 31, "#9d5921", "#4f2819", 3);
  ellipse(187, 152, 15, 18, "#49281e");
  ellipse(325, 152, 15, 18, "#49281e");

  // lion face
  const face = ctx.createRadialGradient(255, 174, 15, 255, 200, 65);
  face.addColorStop(0, "#f2ce71");
  face.addColorStop(.7, "#d89a37");
  face.addColorStop(1, "#9b571e");
  ellipse(256, 194, 62, 71, face, "#6c371b", 2);

  // forehead
  ctx.fillStyle = "rgba(104,51,19,.45)";
  path([[232,157],[242,185],[252,170],[256,204],[261,170],[271,185],[282,157],[274,211],[239,211]], ctx.fillStyle);
  ctx.fillStyle = "#f0c968";
  ellipse(231, 198, 26, 24);
  ellipse(281, 198, 26, 24);

  // eyes
  ctx.fillStyle = "#3a2418";
  path([[220,181],[231,174],[243,181],[232,187]], "#3b2517");
  path([[269,181],[281,174],[292,181],[280,187]], "#3b2517");
  ellipse(232, 181, 5, 5, "#d7b34b");
  ellipse(280, 181, 5, 5, "#d7b34b");
  ellipse(232, 181, 2.5, 3.5, "#15100c");
  ellipse(280, 181, 2.5, 3.5, "#15100c");

  // muzzle
  ellipse(242, 214, 27, 23, "#e6bd63");
  ellipse(271, 214, 27, 23, "#e6bd63");
  ellipse(256, 205, 13, 9, "#40261c");
  ctx.strokeStyle = "#4b2819";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(256, 212); ctx.lineTo(256, 222); ctx.quadraticCurveTo(247, 229, 238, 223); ctx.moveTo(256,222); ctx.quadraticCurveTo(265,229,274,223); ctx.stroke();
  ctx.strokeStyle = "rgba(70,38,20,.55)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 13; i++) {
    let x = 237 + (i % 7) * 5, y = 211 + Math.floor(i / 7) * 7;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + rnd(-3, 5)); ctx.stroke();
    x = 274 - (i % 7) * 5;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 8, y + rnd(-3, 5)); ctx.stroke();
  }

  // paws visible between chair tops
  ellipse(211, 365, 33, 23, "#d39435", "#70401d", 2);
  ellipse(300, 365, 33, 23, "#d39435", "#70401d", 2);
  ctx.strokeStyle = "#75421e";
  for (const x of [199, 210, 221, 288, 300, 311]) {
    ctx.beginPath(); ctx.moveTo(x, 361); ctx.lineTo(x + 1, 374); ctx.stroke();
  }

  function chair(x, y, w, h, stripeOffset) {
    // wooden legs behind cushion
    ctx.fillStyle = "#44251c";
    path([[x+13,y+h-8],[x+27,y+h-8],[x+18,y+h+50],[x+8,y+h+50]], "#43261d");
    path([[x+w-27,y+h-8],[x+w-13,y+h-8],[x+w-8,y+h+50],[x+w-19,y+h+50]], "#43261d");

    // outer carved frame
    ctx.shadowColor = "rgba(20,8,4,.45)";
    ctx.shadowBlur = 7;
    ctx.fillStyle = "#5d321e";
    ctx.fillRect(x-8, y-10, w+16, h+21);
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#9c5c2d";
    ctx.fillRect(x-4, y-6, w+8, h+13);

    // upholstery
    const fabric = ctx.createLinearGradient(x, y, x+w, y+h);
    fabric.addColorStop(0, "#e5d1a5");
    fabric.addColorStop(.45, "#c7ab79");
    fabric.addColorStop(1, "#8a5a37");
    ctx.fillStyle = fabric;
    ctx.fillRect(x+3, y, w-6, h);

    // vertical stripes
    ctx.save();
    ctx.beginPath();
    ctx.rect(x+3, y, w-6, h);
    ctx.clip();
    for (let sx = x - 20 + stripeOffset; sx < x + w + 20; sx += 29) {
      ctx.fillStyle = "#923829";
      ctx.fillRect(sx, y, 13, h);
      ctx.fillStyle = "rgba(255,218,142,.34)";
      ctx.fillRect(sx + 2, y, 2, h);
      ctx.fillStyle = "rgba(59,22,21,.23)";
      ctx.fillRect(sx + 11, y, 2, h);
    }
    // fabric texture
    ctx.globalAlpha = .14;
    for (let yy = y + 5; yy < y + h; yy += 5) {
      ctx.strokeStyle = "#fff0c1";
      ctx.lineWidth = .5;
      ctx.beginPath(); ctx.moveTo(x+3, yy); ctx.lineTo(x+w-3, yy); ctx.stroke();
    }
    ctx.restore();

    // seat
    ctx.fillStyle = "#64351f";
    ctx.fillRect(x-12, y+h-3, w+24, 17);
    ctx.fillStyle = "#b66c35";
    ctx.fillRect(x-8, y+h, w+16, 10);
    ctx.fillStyle = "#d6b37a";
    ctx.fillRect(x-4, y+h+2, w+8, 6);
    for (let sx = x - 4 + stripeOffset; sx < x + w + 4; sx += 29) {
      ctx.fillStyle = "#8c3427";
      ctx.fillRect(sx, y+h+2, 13, 6);
    }

    // nailheads
    for (let yy = y + 12; yy < y + h - 7; yy += 17) {
      ellipse(x-1, yy, 2, 2, "#e2b95e", "#57331c", .5);
      ellipse(x+w+1, yy, 2, 2, "#e2b95e", "#57331c", .5);
    }
    ctx.strokeStyle = "#4b291d";
    ctx.lineWidth = 3;
    ctx.strokeRect(x-7, y-9, w+14, h+20);
  }

  // Three foreground striped chairs
  chair(28, 315, 126, 126, 3);
  chair(181, 301, 150, 146, 17);
  chair(359, 315, 126, 126, 8);

  // front floor highlights
  ctx.globalAlpha = .17;
  ctx.fillStyle = "#efbc6c";
  ctx.fillRect(0, 486, 512, 3);
  ctx.globalAlpha = 1;

  // soft vignette
  const vignette = ctx.createRadialGradient(256, 245, 190, 256, 256, 390);
  vignette.addColorStop(.68, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(26,12,7,.35)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}