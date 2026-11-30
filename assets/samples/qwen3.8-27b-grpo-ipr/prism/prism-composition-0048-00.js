async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#557246;";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const rand = (() => {
    let s = 918273;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  })();

  function ellipse(x, y, rx, ry, fill, rotation = 0, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p[0], p[1]);
      else if (p.length === 2) ctx.lineTo(p[0], p[1]);
      else ctx.bezierCurveTo(...p);
    });
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  // Soft green foliage backdrop
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#314d32");
  bg.addColorStop(0.35, "#6d8b4d");
  bg.addColorStop(0.68, "#42643b");
  bg.addColorStop(1, "#243d2d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.filter = "blur(14px)";
  for (let i = 0; i < 90; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = 12 + rand() * 42;
    const colors = ["#789653", "#9aad62", "#3e633c", "#b2bd6e", "#294b35", "#d0c86c"];
    ellipse(x, y, r * (0.6 + rand()), r * (0.35 + rand() * 0.5), colors[i % colors.length], rand() * Math.PI, 0.45 + rand() * 0.4);
  }
  ctx.restore();

  // Out-of-focus flowers
  ctx.save();
  ctx.filter = "blur(8px)";
  const blooms = [
    [72, 105, 22, "#e8d84b"], [145, 55, 15, "#f4e98a"],
    [420, 92, 25, "#e9d84a"], [465, 190, 18, "#f3e36b"],
    [55, 330, 20, "#d9c94a"], [405, 335, 28, "#e5d34d"],
    [455, 420, 17, "#f5e879"], [115, 445, 22, "#d8c84a"]
  ];
  blooms.forEach(([x, y, r, c]) => {
    for (let j = 0; j < 7; j++) {
      const a = j * Math.PI * 2 / 7;
      ellipse(x + Math.cos(a) * r * .65, y + Math.sin(a) * r * .65, r * .55, r * .28, c, a, .8);
    }
    ellipse(x, y, r * .3, r * .3, "#8b6b25");
  });
  ctx.restore();

  // Foreground leaves
  ctx.save();
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 18; i++) {
    const x = rand() * W, y = 350 + rand() * 170;
    ellipse(x, y, 25 + rand() * 35, 7 + rand() * 12, "#2e5a35", rand() * Math.PI);
  }
  ctx.restore();

  // Flower stem
  ctx.save();
  ctx.strokeStyle = "#3e6b2e";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(278, 512);
  ctx.bezierCurveTo(275, 465, 285, 420, 274, 370);
  ctx.stroke();
  ctx.strokeStyle = "#719643";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(279, 512);
  ctx.bezierCurveTo(278, 460, 287, 420, 276, 370);
  ctx.stroke();
  ctx.restore();

  // Leaf on stem
  path([[278, 442], [245, 420], [207, 425], [237, 447], [278, 452]], "#4e7d38", "#315c2d", 1.5);
  ctx.strokeStyle = "#8aaa52";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(275, 447);
  ctx.lineTo(216, 427);
  ctx.stroke();

  // Yellow flower petals behind butterfly
  const fx = 274, fy = 365;
  for (let i = 0; i < 14; i++) {
    const a = i * Math.PI * 2 / 14 + 0.08;
    const px = fx + Math.cos(a) * 34;
    const py = fy + Math.sin(a) * 25;
    const petalGrad = ctx.createRadialGradient(px, py, 2, px, py, 32);
    petalGrad.addColorStop(0, "#fff36a");
    petalGrad.addColorStop(0.55, "#f5d928");
    petalGrad.addColorStop(1, "#d9a914");
    ellipse(px, py, 31, 13, petalGrad, a, 0.96);
  }
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI * 2 / 10;
    ellipse(fx + Math.cos(a) * 17, fy + Math.sin(a) * 13, 17, 8, "#f7df35", a);
  }
  ellipse(fx, fy, 17, 14, "#9a6c18");
  ellipse(fx - 3, fy - 3, 9, 7, "#c58b20");
  for (let i = 0; i < 25; i++) {
    ellipse(fx + (rand() - .5) * 24, fy + (rand() - .5) * 18, 1.5, 1.5, "#6e4a16");
  }

  // Butterfly shadow
  ctx.save();
  ctx.filter = "blur(6px)";
  ellipse(267, 357, 72, 13, "rgba(20,30,15,.35)", -0.08);
  ctx.restore();

  // Butterfly wings, upper left
  const upperLeft = ctx.createLinearGradient(150, 100, 270, 310);
  upperLeft.addColorStop(0, "#11151a");
  upperLeft.addColorStop(0.55, "#202a30");
  upperLeft.addColorStop(1, "#080b0d");
  path([
    [267, 278],
    [244, 247, 218, 207, 194, 174],
    [174, 145, 143, 108, 111, 91],
    [91, 80, 72, 88, 78, 111],
    [86, 143, 112, 181, 132, 211],
    [151, 239, 181, 273, 218, 294],
    [239, 306, 257, 297, 267, 278]
  ], upperLeft, "#080a0c", 2);

  // Upper right wing
  const upperRight = ctx.createLinearGradient(275, 280, 410, 90);
  upperRight.addColorStop(0, "#0a0d0f");
  upperRight.addColorStop(0.5, "#222d33");
  upperRight.addColorStop(1, "#101419");
  path([
    [270, 278],
    [286, 244, 306, 204, 326, 170],
    [347, 134, 374, 96, 405, 78],
    [426, 66, 442, 78, 435, 101],
    [426, 132, 402, 169, 383, 201],
    [361, 238, 332, 276, 299, 298],
    [282, 307, 271, 295, 270, 278]
  ], upperRight, "#080a0c", 2);

  // Lower left wing
  path([
    [263, 286],
    [232, 294, 201, 310, 174, 337],
    [151, 361, 143, 391, 158, 402],
    [177, 415, 207, 393, 228, 374],
    [247, 357, 263, 337, 276, 310],
    [278, 296, 272, 288, 263, 286]
  ], "#11171b", "#080a0c", 2);

  // Lower right wing
  path([
    [276, 286],
    [302, 294, 337, 307, 365, 331],
    [391, 353, 405, 380, 391, 394],
    [375, 410, 344, 390, 322, 373],
    [299, 355, 282, 333, 268, 309],
    [265, 295, 269, 288, 276, 286]
  ], "#10161a", "#080a0c", 2);

  // White wing patches
  path([
    [247, 244], [224, 211], [199, 177], [177, 148],
    [194, 153], [218, 177], [244, 211], [260, 239]
  ], "#e8e5d5");
  path([
    [286, 241], [307, 207], [332, 170], [355, 139],
    [348, 177], [326, 215], [299, 253]
  ], "#e9e6d7");
  path([[188, 326], [169, 354], [163, 378], [181, 370], [207, 344]], "#dedccf");
  path([[321, 337], [350, 355], [378, 383], [357, 375], [326, 355]], "#dedccf");

  // Blue iridescent spots
  const blueSpots = [
    [218, 190, 8, 5], [232, 211, 7, 4], [244, 230, 6, 4],
    [310, 211, 7, 4], [326, 190, 8, 5], [340, 169, 7, 4],
    [190, 344, 6, 4], [204, 331, 5, 3], [342, 348, 6, 4], [357, 361, 5, 3]
  ];
  blueSpots.forEach(([x, y, rx, ry]) => {
    const g = ctx.createRadialGradient(x - 1, y - 1, 0, x, y, rx);
    g.addColorStop(0, "#b8e8f0");
    g.addColorStop(.35, "#3d9db5");
    g.addColorStop(1, "#123d58");
    ellipse(x, y, rx, ry, g, -0.3);
  });

  // Wing veins
  ctx.save();
  ctx.strokeStyle = "rgba(180,195,190,.45)";
  ctx.lineWidth = 1;
  const veins = [
    [[263,278],[218,218],[157,120]], [[263,278],[235,244],[190,177]],
    [[263,278],[225,285],[166,370]], [[274,278],[315,218],[397,105]],
    [[274,278],[310,250],[365,151]], [[274,285],[322,320],[385,382]]
  ];
  veins.forEach(v => {
    ctx.beginPath();
    ctx.moveTo(...v[0]);
    v.slice(1).forEach(p => ctx.lineTo(...p));
    ctx.stroke();
  });
  ctx.restore();

  // Wing edge spots
  [[108,108],[126,130],[145,157],[390,112],[411,96],[373,145],[171,389],[382,386]].forEach(([x,y]) => {
    ellipse(x, y, 3.5, 3, "#d8d5c4");
    ellipse(x, y, 1.5, 1.5, "#287b91");
  });

  // Butterfly body
  ctx.save();
  ctx.translate(270, 282);
  ctx.rotate(0.08);
  const bodyGrad = ctx.createLinearGradient(-5, -45, 7, 55);
  bodyGrad.addColorStop(0, "#3b4240");
  bodyGrad.addColorStop(.4, "#111516");
  bodyGrad.addColorStop(1, "#050607");
  ellipse(0, 8, 8, 43, bodyGrad);
  ellipse(0, -34, 7, 9, "#171c1d");
  // body segments
  ctx.strokeStyle = "rgba(170,180,170,.35)";
  ctx.lineWidth = 1;
  for (let y = -12; y < 42; y += 8) {
    ctx.beginPath();
    ctx.moveTo(-6, y);
    ctx.quadraticCurveTo(0, y + 3, 6, y);
    ctx.stroke();
  }
  // antennae
  ctx.strokeStyle = "#171b1a";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-3, -39);
  ctx.bezierCurveTo(-18, -62, -34, -68, -47, -62);
  ctx.moveTo(3, -39);
  ctx.bezierCurveTo(17, -63, 34, -70, 47, -64);
  ctx.stroke();
  ellipse(-48, -62, 2.5, 2, "#171b1a");
  ellipse(48, -64, 2.5, 2, "#171b1a");
  ctx.restore();

  // Fine foreground bokeh
  ctx.save();
  ctx.filter = "blur(3px)";
  for (let i = 0; i < 12; i++) {
    ellipse(rand() * W, rand() * H, 3 + rand() * 7, 3 + rand() * 7, "#d9db82", 0, .18);
  }
  ctx.restore();

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 256, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(8,18,12,.42)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}