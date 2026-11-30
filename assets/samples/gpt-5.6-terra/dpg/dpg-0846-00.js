async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 74291;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  function pathSpoon() {
    const p = new Path2D();
    p.moveTo(0, 45);
    p.bezierCurveTo(-24, 47, -31, 67, -28, 101);
    p.bezierCurveTo(-26, 132, -15, 156, -7, 176);
    p.bezierCurveTo(-5, 182, -5, 187, -7, 193);
    p.bezierCurveTo(-10, 203, -11, 215, -10, 225);
    p.bezierCurveTo(-9, 242, -14, 261, -16, 280);
    p.bezierCurveTo(-18, 300, -13, 319, -18, 338);
    p.bezierCurveTo(-21, 353, -25, 371, -22, 391);
    p.bezierCurveTo(-20, 409, -13, 420, 0, 426);
    p.bezierCurveTo(13, 420, 20, 409, 22, 391);
    p.bezierCurveTo(25, 371, 21, 353, 18, 338);
    p.bezierCurveTo(13, 319, 18, 300, 16, 280);
    p.bezierCurveTo(14, 261, 9, 242, 10, 225);
    p.bezierCurveTo(11, 215, 10, 203, 7, 193);
    p.bezierCurveTo(5, 187, 5, 182, 7, 176);
    p.bezierCurveTo(15, 156, 26, 132, 28, 101);
    p.bezierCurveTo(31, 67, 24, 47, 0, 45);
    p.closePath();
    return p;
  }

  function bowlPath() {
    const p = new Path2D();
    p.moveTo(0, 43);
    p.bezierCurveTo(-24, 45, -31, 67, -28, 102);
    p.bezierCurveTo(-26, 132, -15, 156, -7, 177);
    p.bezierCurveTo(-4, 185, 4, 185, 7, 177);
    p.bezierCurveTo(15, 156, 26, 132, 28, 102);
    p.bezierCurveTo(31, 67, 24, 45, 0, 43);
    p.closePath();
    return p;
  }

  function handlePath() {
    const p = new Path2D();
    p.moveTo(-7, 176);
    p.bezierCurveTo(-5, 183, -5, 188, -7, 194);
    p.bezierCurveTo(-11, 207, -11, 215, -10, 226);
    p.bezierCurveTo(-8, 242, -14, 260, -16, 280);
    p.bezierCurveTo(-18, 301, -13, 319, -18, 339);
    p.bezierCurveTo(-22, 356, -25, 376, -21, 394);
    p.bezierCurveTo(-18, 412, -10, 422, 0, 427);
    p.bezierCurveTo(10, 422, 18, 412, 21, 394);
    p.bezierCurveTo(25, 376, 22, 356, 18, 339);
    p.bezierCurveTo(13, 319, 18, 301, 16, 280);
    p.bezierCurveTo(14, 260, 8, 242, 10, 226);
    p.bezierCurveTo(11, 215, 11, 207, 7, 194);
    p.bezierCurveTo(5, 188, 5, 183, 7, 176);
    p.closePath();
    return p;
  }

  // Velvet background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#08090d");
  bg.addColorStop(.35, "#1c111b");
  bg.addColorStop(.62, "#08090d");
  bg.addColorStop(1, "#160d16");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 4600; i++) {
    const x = rand() * W, y = rand() * H;
    const ribbon = Math.sin((x * .075 + y * .018) + Math.sin(y * .045) * 2);
    const a = .015 + rand() * .045;
    ctx.fillStyle = ribbon > 0 ? `rgba(126,68,93,${a})` : `rgba(0,0,0,${a})`;
    ctx.fillRect(x, y, 1 + rand() * 2, 1 + rand() * 3);
  }
  for (let i = 0; i < 42; i++) {
    const y = i * 14 + rand() * 8;
    const g = ctx.createLinearGradient(0, y, W, y + 18);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(.32, "rgba(101,49,74,.07)");
    g.addColorStop(.58, "rgba(0,0,0,.10)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, y, W, 18);
  }

  function drawEngraving() {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const dark = "rgba(32,39,46,.72)";
    const bright = "rgba(245,249,248,.54)";

    // central engraved stem
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.moveTo(0, 403);
    ctx.bezierCurveTo(-3, 379, 4, 356, 0, 331);
    ctx.bezierCurveTo(-4, 307, 5, 282, 0, 247);
    ctx.bezierCurveTo(-3, 226, 1, 207, 0, 188);
    ctx.stroke();

    ctx.strokeStyle = bright;
    ctx.lineWidth = .55;
    ctx.beginPath();
    ctx.moveTo(1.2, 400);
    ctx.bezierCurveTo(-1, 367, 5, 344, 1.2, 316);
    ctx.bezierCurveTo(-2, 288, 3, 252, 1.2, 211);
    ctx.stroke();

    function leaf(x, y, s, side) {
      ctx.strokeStyle = dark;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + side * s, y - s * .15, x + side * s, y - s * 1.2, x, y - s * 1.45);
      ctx.bezierCurveTo(x + side * s * .17, y - s * .78, x + side * s * .12, y - s * .38, x, y);
      ctx.stroke();
      ctx.strokeStyle = bright;
      ctx.lineWidth = .38;
      ctx.beginPath();
      ctx.moveTo(x + side * .5, y - 1);
      ctx.quadraticCurveTo(x + side * s * .72, y - s * .7, x + side * 1.1, y - s * 1.16);
      ctx.stroke();
    }

    leaf(-1, 367, 11, -1); leaf(1, 357, 10, 1);
    leaf(-1, 333, 12, 1);  leaf(1, 318, 10, -1);
    leaf(-1, 294, 9, -1);  leaf(1, 278, 11, 1);
    leaf(-1, 253, 8, 1);   leaf(1, 237, 9, -1);

    // floral medallion
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * 4.3, 387 + Math.sin(a) * 4.3, 2.7, 5.1, a, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(25,30,37,.65)";
    ctx.beginPath();
    ctx.arc(0, 387, 2.4, 0, Math.PI * 2);
    ctx.fill();

    // neck scrollwork
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.2;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 1, 214);
      ctx.bezierCurveTo(side * 12, 211, side * 11, 200, side * 4, 199);
      ctx.bezierCurveTo(side * 1, 199, side * 2, 205, side * 6, 205);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(side * 2, 229);
      ctx.bezierCurveTo(side * 13, 229, side * 12, 220, side * 6, 218);
      ctx.stroke();
    }

    // Decorative crown at transition
    ctx.strokeStyle = "rgba(32,39,46,.72)";
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(-7, 183);
    ctx.quadraticCurveTo(-13, 190, -7, 196);
    ctx.quadraticCurveTo(0, 188, 7, 196);
    ctx.quadraticCurveTo(13, 190, 7, 183);
    ctx.stroke();

    ctx.restore();
  }

  function drawSpoon(cx, rotation, shade) {
    ctx.save();
    ctx.translate(cx, 8);
    ctx.rotate(rotation);

    const outline = pathSpoon();
    const bowl = bowlPath();
    const handle = handlePath();

    // cast shadow
    ctx.save();
    ctx.translate(4, 6);
    ctx.filter = "blur(6px)";
    ctx.fillStyle = "rgba(0,0,0,.72)";
    ctx.fill(outline);
    ctx.restore();

    // overall metal
    ctx.save();
    ctx.clip(outline);
    const metal = ctx.createLinearGradient(-30, 0, 31, 0);
    metal.addColorStop(0, "#4e565d");
    metal.addColorStop(.12, "#bfc5c5");
    metal.addColorStop(.28, "#f4f2e9");
    metal.addColorStop(.43, "#7c858a");
    metal.addColorStop(.57, "#e7e7df");
    metal.addColorStop(.73, "#aeb5b5");
    metal.addColorStop(.88, "#f7f6ef");
    metal.addColorStop(1, "#525a60");
    ctx.fillStyle = metal;
    ctx.fillRect(-34, 38, 68, 394);

    const vertical = ctx.createLinearGradient(0, 42, 0, 430);
    vertical.addColorStop(0, "rgba(255,255,250,.30)");
    vertical.addColorStop(.26, "rgba(35,42,49,.16)");
    vertical.addColorStop(.58, "rgba(255,255,245,.11)");
    vertical.addColorStop(1, "rgba(28,35,42,.25)");
    ctx.fillStyle = vertical;
    ctx.fillRect(-34, 38, 68, 394);

    for (let i = 0; i < 150; i++) {
      ctx.strokeStyle = `rgba(255,255,255,${.012 + rand() * .025})`;
      ctx.lineWidth = .3 + rand() * .45;
      const x = -28 + rand() * 56, y = 42 + rand() * 385;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rand() - .5) * 7, y + 8 + rand() * 30);
      ctx.stroke();
    }
    ctx.restore();

    // Bowl concavity
    ctx.save();
    ctx.clip(bowl);
    const bowlGlow = ctx.createRadialGradient(-6, 88, 2, 0, 108, 46);
    bowlGlow.addColorStop(0, "rgba(255,255,252,.62)");
    bowlGlow.addColorStop(.3, "rgba(197,206,207,.35)");
    bowlGlow.addColorStop(.72, "rgba(76,86,92,.13)");
    bowlGlow.addColorStop(1, "rgba(20,27,34,.32)");
    ctx.fillStyle = bowlGlow;
    ctx.fillRect(-32, 40, 64, 145);

    ctx.strokeStyle = "rgba(48,57,64,.56)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-20, 69);
    ctx.bezierCurveTo(-25, 104, -17, 143, -4, 171);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,249,.42)";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(18, 65);
    ctx.bezierCurveTo(24, 99, 16, 143, 5, 169);
    ctx.stroke();
    ctx.restore();

    // handle inner plate
    ctx.save();
    ctx.clip(handle);
    const hg = ctx.createLinearGradient(-17, 0, 18, 0);
    hg.addColorStop(0, "rgba(39,46,53,.25)");
    hg.addColorStop(.24, "rgba(255,255,250,.24)");
    hg.addColorStop(.54, "rgba(47,55,62,.17)");
    hg.addColorStop(.82, "rgba(255,255,250,.34)");
    hg.addColorStop(1, "rgba(35,43,49,.2)");
    ctx.fillStyle = hg;
    ctx.fillRect(-25, 175, 50, 255);
    ctx.restore();

    drawEngraving();

    // fine edge
    ctx.strokeStyle = "rgba(34,43,50,.85)";
    ctx.lineWidth = 1.3;
    ctx.stroke(outline);
    ctx.strokeStyle = "rgba(255,255,248,.55)";
    ctx.lineWidth = .55;
    ctx.stroke(outline);

    // bowl rim
    ctx.strokeStyle = "rgba(238,242,237,.58)";
    ctx.lineWidth = .65;
    ctx.stroke(bowl);

    // tiny hallmark-like glint
    ctx.fillStyle = "rgba(255,255,248,.56)";
    ctx.font = "4px serif";
    ctx.textAlign = "center";
    ctx.fillText("1847", 0, 405);

    ctx.restore();
  }

  const positions = [47, 130, 213, 296, 379, 462];
  const rotations = [-.065, -.038, -.013, .014, .04, .066];
  for (let i = 0; i < positions.length; i++) drawSpoon(positions[i], rotations[i], i);

  // subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 190, 256, 250, 410);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.34)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}