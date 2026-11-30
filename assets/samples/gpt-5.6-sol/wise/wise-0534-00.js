async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    background: "#c9782c"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.max(2, Math.min(3, window.devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  Object.assign(canvas.style, {
    width: "512px",
    height: "512px",
    display: "block"
  });
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 284731;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const rand = (a, b) => a + (b - a) * random();

  function ellipse(x, y, rx, ry, fill, rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  // Autumn sky
  let sky = ctx.createLinearGradient(0, 0, 0, 278);
  sky.addColorStop(0, "#7796a2");
  sky.addColorStop(0.38, "#b8b0a0");
  sky.addColorStop(0.72, "#e6b37c");
  sky.addColorStop(1, "#f1a654");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 278);

  // Warm low sun and atmospheric glow
  let glow = ctx.createRadialGradient(383, 147, 2, 383, 147, 155);
  glow.addColorStop(0, "rgba(255,240,186,.9)");
  glow.addColorStop(0.18, "rgba(255,209,130,.42)");
  glow.addColorStop(1, "rgba(255,183,92,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(210, 15, 302, 300);
  ellipse(383, 149, 19, 19, "rgba(255,237,180,.76)");

  // Thin layered clouds
  ctx.save();
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 30; i++) {
    const x = rand(-60, 520);
    const y = rand(25, 190);
    const w = rand(38, 135);
    const h = rand(4, 13);
    const g = ctx.createLinearGradient(x, y - h, x, y + h);
    g.addColorStop(0, "rgba(237,232,218,0)");
    g.addColorStop(0.45, i % 3 ? "rgba(236,228,211,.7)" : "rgba(101,118,127,.45)");
    g.addColorStop(1, "rgba(255,205,152,0)");
    ellipse(x, y, w, h, g, rand(-0.05, 0.05));
  }
  ctx.restore();

  // Distant hills
  ctx.beginPath();
  ctx.moveTo(0, 212);
  for (let x = 0; x <= 512; x += 12) {
    const y = 213 - Math.sin(x * 0.027) * 9 - Math.sin(x * 0.061) * 4;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(512, 285);
  ctx.lineTo(0, 285);
  ctx.closePath();
  let hill = ctx.createLinearGradient(0, 200, 0, 280);
  hill.addColorStop(0, "#6d7054");
  hill.addColorStop(1, "#464b32");
  ctx.fillStyle = hill;
  ctx.fill();

  // Distant autumn treeline
  function distantTree(x, y, r, color) {
    ctx.fillStyle = "rgba(55,49,30,.75)";
    ctx.fillRect(x - 1, y, 2, r * 1.25);
    ctx.fillStyle = color;
    for (let i = 0; i < 12; i++) {
      ellipse(
        x + rand(-r * .7, r * .7),
        y + rand(-r * .55, r * .35),
        rand(r * .3, r * .68),
        rand(r * .25, r * .55),
        color
      );
    }
  }

  const treeColors = ["#7b4924", "#96522a", "#a35d27", "#72502b", "#b36d2c", "#6b5630"];
  for (let x = -10; x < 525; x += rand(10, 19)) {
    const r = rand(10, 24);
    distantTree(x, 223 - r * .45 + rand(-4, 4), r, treeColors[(random() * treeColors.length) | 0]);
  }

  // Small barn nestled on the horizon
  ctx.fillStyle = "#5e3023";
  ctx.fillRect(70, 211, 52, 35);
  ctx.beginPath();
  ctx.moveTo(64, 213);
  ctx.lineTo(96, 190);
  ctx.lineTo(129, 213);
  ctx.closePath();
  ctx.fillStyle = "#432b25";
  ctx.fill();
  ctx.fillStyle = "#7e3d2d";
  ctx.fillRect(78, 217, 14, 29);
  ctx.fillRect(101, 220, 13, 12);
  ctx.fillStyle = "rgba(238,188,110,.5)";
  ctx.fillRect(104, 222, 7, 7);

  // Field base
  let field = ctx.createLinearGradient(0, 232, 0, 512);
  field.addColorStop(0, "#756c3d");
  field.addColorStop(0.35, "#6f6131");
  field.addColorStop(0.72, "#5a4924");
  field.addColorStop(1, "#382d1b");
  ctx.fillStyle = field;
  ctx.fillRect(0, 232, 512, 280);

  // Perspective rows and soil furrows
  const vanX = 290, vanY = 232;
  const rowEnds = [-160, -55, 52, 160, 276, 398, 525, 660];
  for (let i = 0; i < rowEnds.length; i++) {
    const end = rowEnds[i];
    ctx.beginPath();
    ctx.moveTo(vanX + (i - 3.5) * 8, vanY);
    ctx.lineTo(end - 38, 512);
    ctx.lineTo(end + 45, 512);
    ctx.closePath();
    let rg = ctx.createLinearGradient(0, 235, 0, 512);
    rg.addColorStop(0, i % 2 ? "rgba(51,42,22,.06)" : "rgba(146,118,55,.11)");
    rg.addColorStop(1, i % 2 ? "rgba(31,24,15,.46)" : "rgba(126,91,40,.2)");
    ctx.fillStyle = rg;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(vanX + (i - 3.5) * 8, vanY + 2);
    ctx.lineTo(end, 512);
    ctx.strokeStyle = "rgba(33,27,17,.28)";
    ctx.lineWidth = 1 + i % 3;
    ctx.stroke();
  }

  // Dense dry grass texture
  ctx.lineCap = "round";
  for (let i = 0; i < 1500; i++) {
    const y = rand(238, 512);
    const perspective = (y - 225) / 287;
    const x = rand(-10, 522);
    const len = rand(1, 6) * (.35 + perspective);
    const colors = [
      "rgba(185,153,71,.32)",
      "rgba(104,91,44,.36)",
      "rgba(57,50,27,.34)",
      "rgba(219,174,83,.18)",
      "rgba(128,106,48,.30)"
    ];
    ctx.strokeStyle = colors[(random() * colors.length) | 0];
    ctx.lineWidth = rand(.25, 1.1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rand(-3, 3) * perspective, y - len);
    ctx.stroke();
  }

  // Meandering vine
  function vine(points, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = "#36451d";
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length - 1; i++) {
      const mx = (points[i][0] + points[i + 1][0]) / 2;
      const my = (points[i][1] + points[i + 1][1]) / 2;
      ctx.quadraticCurveTo(points[i][0], points[i][1], mx, my);
    }
    ctx.lineTo(points[points.length - 1][0], points[points.length - 1][1]);
    ctx.stroke();
    ctx.restore();
  }

  vine([[6, 446], [74, 419], [128, 439], [186, 416], [246, 447], [313, 414], [388, 435], [506, 398]], 3.2, .75);
  vine([[31, 495], [96, 466], [168, 482], [226, 455], [289, 480], [372, 466], [441, 487]], 2.2, .55);

  // Pumpkin leaf
  function leaf(x, y, size, rotation, color = "#405126", alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-size * .15, -size * .35, -size * .62, -size * .42, -size * .50, -size * .12);
    ctx.bezierCurveTo(-size * .82, -size * .02, -size * .55, size * .28, -size * .28, size * .18);
    ctx.bezierCurveTo(-size * .2, size * .52, size * .13, size * .39, size * .14, size * .13);
    ctx.bezierCurveTo(size * .54, size * .34, size * .72, 0, size * .42, -size * .14);
    ctx.bezierCurveTo(size * .55, -size * .44, size * .15, -size * .43, 0, 0);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "rgba(29,46,19,.65)";
    ctx.lineWidth = Math.max(.45, size * .035);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-size * .58, size * .32);
    ctx.lineTo(0, 0);
    ctx.lineTo(size * .33, -size * .25);
    ctx.moveTo(0, 0);
    ctx.lineTo(-size * .36, -size * .23);
    ctx.strokeStyle = "rgba(161,161,76,.35)";
    ctx.stroke();
    ctx.restore();
  }

  // Background leaves
  for (let i = 0; i < 95; i++) {
    const y = rand(265, 500);
    const p = (y - 230) / 282;
    leaf(rand(-10, 522), y, rand(4, 12) * (.45 + p), rand(0, Math.PI * 2),
      random() > .32 ? "#445126" : "#6a642c", rand(.45, .85));
  }

  function pumpkin(x, y, w, h, rotation = 0, hue = 0, detail = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);

    // Soft contact shadow
    ctx.save();
    ctx.filter = `blur(${Math.max(1, w * .025)}px)`;
    ellipse(3, h * .29, w * .56, h * .20, "rgba(22,18,10,.55)");
    ctx.restore();

    const lobeData = [
      { o: -.31, k: .34, d: .88, z: 0 },
      { o: .31, k: .34, d: .88, z: 0 },
      { o: -.18, k: .38, d: .98, z: 1 },
      { o: .18, k: .38, d: .98, z: 1 },
      { o: 0, k: .36, d: 1.03, z: 2 }
    ];

    for (const l of lobeData) {
      const cx = w * l.o;
      const lw = w * l.k;
      const lh = h * l.d;
      const top = -lh * .48;
      const bottom = lh * .49;
      const grad = ctx.createLinearGradient(cx - lw / 2, 0, cx + lw / 2, 0);
      const dark = hue ? "#743314" : "#873611";
      const mid = hue ? "#bd5b1a" : "#d96718";
      const light = hue ? "#dc7b2b" : "#ef8a26";
      grad.addColorStop(0, dark);
      grad.addColorStop(.34, mid);
      grad.addColorStop(.57, light);
      grad.addColorStop(1, "#84320f");

      ctx.beginPath();
      ctx.moveTo(cx, top);
      ctx.bezierCurveTo(cx - lw * .62, top + lh * .06, cx - lw * .67, bottom - lh * .10, cx, bottom);
      ctx.bezierCurveTo(cx + lw * .67, bottom - lh * .10, cx + lw * .62, top + lh * .06, cx, top);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = "rgba(91,38,11,.32)";
      ctx.lineWidth = Math.max(.35, w * .009);
      ctx.stroke();

      if (detail && w > 20) {
        ctx.beginPath();
        ctx.moveTo(cx - lw * .12, top + lh * .14);
        ctx.bezierCurveTo(cx - lw * .27, 0, cx - lw * .22, lh * .25, cx - lw * .03, bottom - lh * .08);
        ctx.strokeStyle = "rgba(255,171,60,.20)";
        ctx.lineWidth = Math.max(.5, w * .012);
        ctx.stroke();
      }
    }

    // Top cavity
    ellipse(0, -h * .42, w * .15, h * .045, "rgba(82,36,13,.52)");

    // Stem
    ctx.beginPath();
    ctx.moveTo(-w * .06, -h * .40);
    ctx.lineTo(-w * .035, -h * .68);
    ctx.lineTo(w * .075, -h * .73);
    ctx.lineTo(w * .09, -h * .40);
    ctx.closePath();
    const sg = ctx.createLinearGradient(-w * .05, 0, w * .09, 0);
    sg.addColorStop(0, "#3c3b20");
    sg.addColorStop(.5, "#76633a");
    sg.addColorStop(1, "#332e18");
    ctx.fillStyle = sg;
    ctx.fill();
    ctx.strokeStyle = "rgba(35,29,14,.8)";
    ctx.lineWidth = Math.max(.4, w * .008);
    ctx.stroke();

    // Speckles and natural blemishes
    if (detail && w > 32) {
      for (let i = 0; i < Math.floor(w * .16); i++) {
        const px = rand(-w * .42, w * .42);
        const py = rand(-h * .31, h * .35);
        if ((px / (w * .52)) ** 2 + (py / (h * .48)) ** 2 < 1) {
          ellipse(px, py, rand(.25, .8), rand(.2, .55), random() > .5
            ? "rgba(92,38,11,.24)" : "rgba(255,180,70,.19)");
        }
      }
    }

    // Rim light from upper right
    ctx.beginPath();
    ctx.ellipse(w * .16, -h * .05, w * .34, h * .44, 0, -1.18, -.17);
    ctx.strokeStyle = "rgba(255,190,85,.28)";
    ctx.lineWidth = Math.max(.6, w * .014);
    ctx.stroke();
    ctx.restore();
  }

  // Many small pumpkins, sorted by depth
  const distant = [];
  for (let i = 0; i < 68; i++) {
    const y = rand(252, 403);
    const p = (y - 225) / 287;
    distant.push({
      x: rand(-5, 517),
      y,
      w: rand(9, 18) * (.5 + p * 1.15),
      rot: rand(-.13, .13),
      hue: random() > .73
    });
  }
  distant.sort((a, b) => a.y - b.y);
  for (const p of distant) {
    pumpkin(p.x, p.y, p.w, p.w * rand(.62, .8), p.rot, p.hue, 0);
  }

  // Middle-ground vines and pumpkins
  vine([[4, 361], [57, 347], [111, 370], [170, 353], [230, 377], [294, 352], [359, 374], [430, 351], [515, 366]], 2, .65);
  pumpkin(75, 375, 50, 37, -.08, 1);
  pumpkin(166, 355, 39, 29, .06, 0);
  pumpkin(345, 370, 48, 35, -.03, 0);
  pumpkin(451, 348, 35, 26, .1, 1);

  // Foreground leaves behind the hero pumpkins
  leaf(52, 450, 31, -1.2, "#435022", .95);
  leaf(119, 432, 25, .35, "#59602a", .9);
  leaf(233, 455, 34, 2.3, "#39491f", .94);
  leaf(327, 420, 25, -.2, "#58602b", .87);
  leaf(438, 450, 38, 1.15, "#38471e", .95);
  leaf(492, 408, 29, 2.6, "#59602b", .9);

  // Hero pumpkins
  pumpkin(91, 452, 112, 79, -.055, 0, 1);
  pumpkin(258, 436, 145, 105, .025, 0, 1);
  pumpkin(419, 462, 119, 84, -.04, 1, 1);

  // Foreground crossing tendrils
  vine([[-15, 496], [43, 475], [106, 492], [161, 474], [219, 497], [280, 478]], 3.1, .8);
  vine([[318, 500], [366, 481], [423, 499], [473, 473], [531, 489]], 2.8, .82);

  function tendril(x, y, s, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = "rgba(53,65,27,.9)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let t = 0; t <= Math.PI * 4.5; t += .14) {
      const r = s * (1 - t / (Math.PI * 5)) * .44;
      ctx.lineTo(t * s * .08, Math.sin(t) * r);
    }
    ctx.stroke();
    ctx.restore();
  }
  tendril(142, 484, 10, -.25);
  tendril(331, 479, 9, .35);
  tendril(466, 420, 7, -1.4);

  // A few sharp foreground stems and straw
  for (let i = 0; i < 90; i++) {
    const x = rand(-5, 517);
    const y = rand(430, 518);
    const len = rand(5, 25);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + rand(-4, 4), y - len * .55, x + rand(-7, 7), y - len);
    ctx.strokeStyle = random() > .45 ? "rgba(169,132,56,.48)" : "rgba(57,61,27,.58)";
    ctx.lineWidth = rand(.45, 1.35);
    ctx.stroke();
  }

  // Subtle cinematic vignette
  const vignette = ctx.createRadialGradient(275, 265, 155, 256, 260, 380);
  vignette.addColorStop(0, "rgba(20,12,4,0)");
  vignette.addColorStop(.68, "rgba(20,12,4,.03)");
  vignette.addColorStop(1, "rgba(19,12,6,.35)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  // Fine film/organic texture
  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = image.data;
  for (let y = 0; y < canvas.height; y += 2) {
    for (let x = 0; x < canvas.width; x += 2) {
      const i = (y * canvas.width + x) * 4;
      const n = (random() - .5) * 5;
      data[i] = Math.max(0, Math.min(255, data[i] + n));
      data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n));
      data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n));
    }
  }
  ctx.putImageData(image, 0, 0);
}