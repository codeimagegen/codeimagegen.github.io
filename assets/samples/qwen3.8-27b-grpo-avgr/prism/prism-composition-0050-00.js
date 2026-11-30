async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#b8d4e7";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const rnd = (() => {
    let s = 918273;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  })();

  function poly(points, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function line(points, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#789fbc");
  sky.addColorStop(0.48, "#b6d0df");
  sky.addColorStop(1, "#e8edf0");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft atmospheric cloud masses
  function cloud(x, y, scale, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.filter = "blur(2px)";
    ctx.fillStyle = "#f5f8f8";
    ellipse(x, y + 7 * scale, 43 * scale, 12 * scale, "#f5f8f8");
    ellipse(x - 29 * scale, y + 8 * scale, 25 * scale, 10 * scale, "#f5f8f8");
    ellipse(x + 28 * scale, y + 9 * scale, 31 * scale, 11 * scale, "#f5f8f8");
    ellipse(x - 7 * scale, y, 24 * scale, 18 * scale, "#ffffff");
    ellipse(x + 18 * scale, y + 1 * scale, 25 * scale, 16 * scale, "#fbfdfd");
    ctx.restore();
  }
  cloud(74, 72, 0.8, 0.48);
  cloud(375, 62, 0.7, 0.38);
  cloud(276, 128, 0.62, 0.34);
  cloud(466, 157, 0.55, 0.3);

  // Distant hills
  poly([[0, 271], [54, 252], [108, 264], [160, 236], [222, 259], [278, 245],
        [342, 264], [400, 239], [462, 254], [512, 243], [512, 337], [0, 337]],
    "#a9bdc8");
  poly([[0, 286], [72, 270], [131, 282], [196, 265], [264, 286], [333, 263],
        [393, 282], [459, 266], [512, 279], [512, 350], [0, 350]],
    "#d5e0e3");

  // Ground snow field
  const ground = ctx.createLinearGradient(0, 290, 0, 445);
  ground.addColorStop(0, "#e9efef");
  ground.addColorStop(1, "#c7d6d9");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 286, W, 170);

  // subtle snow bands
  ctx.globalAlpha = 0.3;
  for (let i = 0; i < 13; i++) {
    const y = 307 + i * 10 + rnd() * 4;
    ctx.strokeStyle = i % 2 ? "#b4c8cd" : "#ffffff";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-20, y);
    ctx.bezierCurveTo(100, y - 5, 190, y + 7, 300, y - 2);
    ctx.bezierCurveTo(395, y - 7, 460, y + 4, 535, y - 3);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Frozen waterway foreground
  poly([[0, 394], [110, 382], [235, 391], [335, 378], [512, 388], [512, 512], [0, 512]],
    "#9cbecb");
  const ice = ctx.createLinearGradient(0, 390, 0, 512);
  ice.addColorStop(0, "#c4dce0");
  ice.addColorStop(0.5, "#a7cad3");
  ice.addColorStop(1, "#82aeba");
  poly([[0, 399], [122, 388], [238, 397], [338, 384], [512, 394], [512, 512], [0, 512]], ice);

  // Frozen ice seams and cracks
  ctx.globalAlpha = 0.48;
  for (let i = 0; i < 31; i++) {
    const x = rnd() * 550 - 20;
    const y = 405 + rnd() * 105;
    ctx.strokeStyle = rnd() > 0.5 ? "#eaf4f4" : "#6e9fae";
    ctx.lineWidth = 0.6 + rnd() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - 0.5) * 45, y - 4 - rnd() * 11);
    ctx.lineTo(x + (rnd() - 0.5) * 85, y - 3 - rnd() * 18);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Far shoreline
  poly([[0, 384], [74, 378], [150, 382], [238, 374], [328, 378], [416, 369], [512, 376],
        [512, 395], [420, 387], [337, 393], [235, 385], [145, 393], [70, 387], [0, 397]], "#edf2f1");

  // Tree function: bare branching tree
  function tree(x, base, height, spread, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#394b4d";
    ctx.lineWidth = Math.max(1.2, height / 52);
    const trunkTop = base - height * 0.72;
    line([[x, base], [x + spread * 0.04, trunkTop]], "#3d4b4b", Math.max(2, height / 42));
    const branches = [
      [-0.64, 0.17], [-0.42, 0.09], [0.12, 0.15], [0.56, 0.12],
      [-0.36, -0.03], [0.3, -0.08], [0.02, -0.19]
    ];
    branches.forEach((b, i) => {
      const sy = trunkTop + height * (0.12 + i * 0.018);
      const ex = x + spread * b[0];
      const ey = sy - height * b[1];
      line([[x + spread * 0.04, sy], [ex, ey]], "#415052", Math.max(1, height / 72));
      if (i < 5) {
        line([[ex, ey], [ex + spread * b[0] * 0.28, ey - height * 0.08]], "#536064", Math.max(0.8, height / 100));
      }
    });
    // snowy limbs
    ctx.strokeStyle = "rgba(244,248,247,.68)";
    ctx.lineWidth = Math.max(0.8, height / 100);
    line([[x - spread * .39, trunkTop + height * .12], [x - spread * .58, trunkTop + height * .08]],
      "rgba(238,246,246,.65)", 1.5);
    line([[x + spread * .12, trunkTop + height * .05], [x + spread * .42, trunkTop - height * .01]],
      "rgba(238,246,246,.55)", 1.5);
    ctx.restore();
  }

  // Distant trees
  tree(28, 330, 96, 57, .6);
  tree(66, 337, 76, 45, .55);
  tree(456, 330, 111, 67, .62);
  tree(493, 337, 83, 48, .52);
  tree(105, 326, 64, 38, .45);

  // Farmhouse shadow
  ctx.fillStyle = "rgba(67,91,96,.18)";
  ctx.beginPath();
  ctx.ellipse(254, 350, 118, 19, 0, 0, Math.PI * 2);
  ctx.fill();

  // House main body
  ctx.fillStyle = "#8c5b4c";
  ctx.fillRect(161, 239, 168, 103);

  // Brickwork
  ctx.save();
  ctx.globalAlpha = .72;
  for (let row = 0; row < 10; row++) {
    const y = 243 + row * 10;
    const offset = row % 2 ? -9 : 0;
    for (let x = 157 + offset; x < 330; x += 20) {
      ctx.strokeStyle = "#633f3c";
      ctx.lineWidth = .8;
      ctx.strokeRect(x, y, 19, 9);
      ctx.strokeStyle = "rgba(190,137,116,.38)";
      ctx.beginPath();
      ctx.moveTo(x + 1, y + 1);
      ctx.lineTo(x + 15, y + 1);
      ctx.stroke();
    }
  }
  ctx.restore();

  // House side light plane
  poly([[294, 239], [329, 251], [329, 342], [294, 342]], "#754a43");

  // Main roof
  poly([[148, 240], [201, 183], [286, 183], [345, 241], [328, 241], [280, 198],
        [207, 198], [166, 241]], "#394b53");
  poly([[147, 235], [201, 174], [287, 174], [348, 235], [340, 240], [285, 188],
        [202, 188], [157, 240]], "#f2f5f4");
  poly([[151, 238], [202, 180], [285, 180], [342, 237], [331, 239], [280, 190],
        [204, 190], [161, 240]], "#d8e2e3");

  // Chimneys behind roof
  ctx.fillStyle = "#76504a";
  ctx.fillRect(198, 151, 25, 47);
  ctx.fillRect(278, 157, 22, 39);
  ctx.fillStyle = "#4e4443";
  ctx.fillRect(194, 148, 33, 8);
  ctx.fillRect(274, 154, 30, 8);
  ctx.fillStyle = "#f0f4f3";
  ctx.fillRect(194, 145, 33, 6);
  ctx.fillRect(274, 151, 30, 6);
  ctx.strokeStyle = "#654542";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(205, 157); ctx.lineTo(205, 192);
  ctx.moveTo(287, 163); ctx.lineTo(287, 193);
  ctx.stroke();

  // Porch and foundation
  ctx.fillStyle = "#65443f";
  ctx.fillRect(155, 335, 183, 10);
  ctx.fillStyle = "#dce5e4";
  ctx.fillRect(151, 341, 191, 9);
  poly([[143, 350], [168, 342], [339, 342], [350, 350], [338, 359], [157, 359]], "#c2d1d2");

  // Windows
  function window(x, y, w, h) {
    ctx.fillStyle = "#2e4c59";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#ead9b4";
    ctx.lineWidth = 2;
    ctx.strokeRect(x - 2, y - 2, w + 4, h + 4);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(245,190,111,.32)";
    ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
  }
  window(181, 270, 31, 39);
  window(273, 270, 31, 39);
  window(306, 281, 17, 28);

  // Door
  ctx.fillStyle = "#583f3a";
  ctx.fillRect(227, 286, 34, 53);
  ctx.strokeStyle = "#d8b987";
  ctx.lineWidth = 2;
  ctx.strokeRect(227, 286, 34, 53);
  ctx.fillStyle = "#c3925d";
  ctx.beginPath(); ctx.arc(253, 315, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#f1f3ee";
  poly([[223, 285], [230, 278], [258, 278], [265, 285]], "#edf2ef");

  // Front snowy slope
  poly([[145, 350], [215, 348], [264, 352], [346, 347], [364, 365],
        [303, 369], [254, 364], [192, 369], [137, 363]], "#f5f7f5");
  line([[139, 364], [206, 367], [255, 363], [319, 370], [361, 365]], "#c4d3d4", 1);

  // Foreground trees framing scene
  tree(70, 426, 174, 103, .95);
  tree(429, 430, 176, 110, .93);
  tree(15, 451, 123, 73, .72);
  tree(493, 454, 118, 77, .7);

  // Fence posts and rails in foreground
  ctx.strokeStyle = "#594943";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  const posts = [45, 105, 164, 224, 283, 342, 401, 466];
  posts.forEach((x, i) => {
    const y = 370 + (i % 2) * 3;
    line([[x, y], [x + 1, y + 67]], "#584841", 5);
    ctx.fillStyle = "#edf2ef";
    ctx.fillRect(x - 2, y - 3, 7, 5);
  });
  line([[35, 393], [487, 389]], "#6a5047", 4);
  line([[35, 420], [488, 414]], "#6a5047", 4);
  ctx.globalAlpha = .75;
  line([[35, 388], [487, 384]], "#e8efed", 2);
  ctx.globalAlpha = 1;

  // Snow accumulations around fence base
  ctx.strokeStyle = "#edf3f2";
  ctx.lineWidth = 4;
  line([[33, 438], [102, 437], [164, 440], [224, 438], [285, 442], [344, 439], [405, 442], [477, 438]], "#edf3f2", 4);

  // Falling / settled snow specks
  ctx.globalAlpha = .7;
  for (let i = 0; i < 90; i++) {
    const x = rnd() * W, y = rnd() * 390;
    const r = .35 + rnd() * 1.25;
    ellipse(x, y, r, r, rnd() > .2 ? "#ffffff" : "#dce9ed");
  }
  ctx.globalAlpha = 1;

  // Slight vignette
  const vignette = ctx.createRadialGradient(256, 255, 190, 256, 260, 370);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(36,67,77,.16)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}