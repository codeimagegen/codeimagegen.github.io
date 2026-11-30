async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#80aeb6";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  const rand = (() => {
    let s = 938247;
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

  function ellipse(x, y, rx, ry, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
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

  function line(x1, y1, x2, y2, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 270);
  sky.addColorStop(0, "#79b6d1");
  sky.addColorStop(0.5, "#9bd0e0");
  sky.addColorStop(1, "#d4e8df");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 270);

  // Soft distant clouds
  ctx.globalAlpha = 0.22;
  ellipse(92, 77, 68, 13, "#f5f7f1");
  ellipse(150, 83, 48, 9, "#f5f7f1");
  ellipse(360, 56, 78, 12, "#f5f7f1");
  ellipse(430, 67, 54, 9, "#f5f7f1");
  ctx.globalAlpha = 1;

  // Distant shoreline and hills
  poly([[0, 211], [45, 194], [92, 198], [137, 176], [181, 191], [223, 182], [264, 194], [305, 175], [349, 187], [395, 164], [446, 181], [512, 166], [512, 270], [0, 270]], "#477a68");
  poly([[0, 229], [53, 215], [107, 220], [160, 200], [216, 214], [270, 195], [327, 211], [380, 194], [438, 210], [512, 192], [512, 286], [0, 286]], "#315f4b");

  // Lake base
  const water = ctx.createLinearGradient(0, 230, 0, 512);
  water.addColorStop(0, "#60aac0");
  water.addColorStop(0.28, "#3e94ad");
  water.addColorStop(0.7, "#237d9e");
  water.addColorStop(1, "#17627f");
  ctx.fillStyle = water;
  ctx.fillRect(0, 230, W, 282);

  // Reflections of sky and trees
  ctx.globalAlpha = 0.23;
  poly([[0, 230], [512, 230], [512, 287], [0, 287]], "#b8d9d5");
  for (let i = 0; i < 180; i++) {
    const y = 237 + rand() * 275;
    const x = rand() * 512;
    const len = 4 + rand() * 24;
    line(x, y, x + len, y + (rand() - 0.5) * 1.2,
      rand() > 0.45 ? "#a9d9d2" : "#176d8c", 0.45 + rand() * 1.2);
  }
  ctx.globalAlpha = 1;

  // Banks and vegetation
  poly([[0, 246], [0, 222], [32, 209], [70, 215], [102, 227], [132, 232], [157, 245], [180, 258], [0, 278]], "#285c42");
  poly([[512, 239], [512, 211], [484, 205], [452, 214], [424, 225], [397, 231], [375, 242], [351, 257], [512, 276]], "#265a3f");

  function tree(x, y, scale, hue = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "#473d2a";
    ctx.fillRect(-3, 0, 6, 50);
    const colors = hue ? ["#2e713e", "#3d8548", "#60984b"] : ["#387b42", "#4d944a", "#71a855"];
    for (let i = 0; i < 13; i++) {
      const a = rand() * Math.PI * 2;
      const r = 14 + rand() * 20;
      ellipse(Math.cos(a) * r, -20 + Math.sin(a) * r * .55, 15 + rand() * 11, 13 + rand() * 10, colors[i % colors.length]);
    }
    ctx.restore();
  }
  tree(18, 199, 1.25, 1);
  tree(52, 214, .9, 0);
  tree(96, 220, .72, 1);
  tree(470, 211, 1.1, 1);
  tree(433, 221, .85, 0);
  tree(395, 227, .65, 1);

  function boat(x, y, s, angle = 0, reflected = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(s, s);

    if (reflected) {
      ctx.globalAlpha = .16;
      ctx.filter = "blur(1.5px)";
    }

    // long reflected / shadowed hull
    poly([[-70, -5], [-55, 9], [-20, 14], [48, 10], [72, -2], [52, 7], [5, 11], [-54, 9]],
      reflected ? "#255c6b" : "#172f31", "#14282b", 1.5);

    // inner hull opening
    poly([[-59, -6], [-36, -13], [37, -13], [62, -4], [48, 3], [-47, 4], [-62, -1]],
      "#091b20", "#47686a", 1);

    // gunwale
    ctx.strokeStyle = reflected ? "#86a3a0" : "#6c827b";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-67, -8);
    ctx.quadraticCurveTo(-15, -17, 52, -7);
    ctx.stroke();

    // wood planks
    ctx.strokeStyle = reflected ? "#72918d" : "#273f3b";
    ctx.lineWidth = 1;
    for (let i = -42; i <= 35; i += 15) {
      line(i, -11, i - 2, 5, reflected ? "#839994" : "#314b46", 1);
    }

    // oars leaning inside
    ctx.lineCap = "round";
    line(-27, -7, -45, 17, "#704a2d", 3);
    line(-27, -7, -45, 17, "#b17b48", 1);
    ellipse(-47, 18, 5, 2.5, "#895a37");
    line(17, -7, 30, 16, "#704a2d", 3);
    line(17, -7, 30, 16, "#b17b48", 1);
    ellipse(32, 17, 5, 2.5, "#895a37");

    // bright edge
    ctx.strokeStyle = reflected ? "#c0c6ae" : "#8fa29b";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-59, -7);
    ctx.quadraticCurveTo(0, -13, 56, -5);
    ctx.stroke();

    ctx.restore();
  }

  // distant boats first
  boat(146, 259, .52, -0.03, true);
  boat(362, 272, .58, 0.04, true);

  // prominent foreground boats
  boat(119, 335, 1.12, -0.075, false);
  boat(316, 359, 1.38, 0.035, false);

  // foreground water ripples
  ctx.globalAlpha = .32;
  for (let i = 0; i < 34; i++) {
    const y = 385 + rand() * 124;
    const x = rand() * 500;
    line(x, y, x + 10 + rand() * 30, y + (rand() - .5) * 1.5,
      rand() > .5 ? "#8ec1c0" : "#105d7b", .7 + rand() * 1.2);
  }
  ctx.globalAlpha = 1;

  // foreground grasses
  ctx.strokeStyle = "#315e3a";
  ctx.lineWidth = 1.3;
  for (let i = 0; i < 24; i++) {
    const x = rand() * 512;
    const y = 505 - rand() * 30;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rand() - .5) * 9, y - 18 - rand() * 15, x + (rand() - .5) * 13, y - 27 - rand() * 14);
    ctx.stroke();
  }

  // subtle atmospheric vignette
  const vignette = ctx.createRadialGradient(256, 260, 180, 256, 260, 370);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(7,35,39,.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}