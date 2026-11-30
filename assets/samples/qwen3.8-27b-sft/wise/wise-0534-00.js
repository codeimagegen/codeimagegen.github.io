async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#d9a35a"
  });

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 148273;
  const rnd = (a = 0, b = 1) => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return a + (seed / 4294967296) * (b - a);
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function path(points, close = true) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (close) ctx.closePath();
  }

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Sky
  let g = ctx.createLinearGradient(0, 0, 0, 300);
  g.addColorStop(0, "#91c9e4");
  g.addColorStop(0.52, "#c9deca");
  g.addColorStop(1, "#efd09a");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 310);

  // Soft cloud banks
  ctx.save();
  ctx.globalAlpha = 0.23;
  ctx.filter = "blur(10px)";
  for (let i = 0; i < 16; i++) {
    ellipse(rnd(-30, 540), rnd(35, 145), rnd(35, 90), rnd(8, 22), "#fff6df");
  }
  ctx.restore();

  // Distant wooded ridge
  path([
    [-20, 247], [18, 225], [42, 232], [69, 209], [93, 226], [120, 205],
    [148, 224], [181, 214], [211, 228], [242, 207], [273, 223],
    [304, 203], [337, 222], [372, 207], [405, 225], [435, 208],
    [470, 224], [532, 198], [532, 310], [-20, 310]
  ]);
  let ridge = ctx.createLinearGradient(0, 195, 0, 310);
  ridge.addColorStop(0, "#687343");
  ridge.addColorStop(1, "#77703b");
  ctx.fillStyle = ridge;
  ctx.fill();

  // Distant trees
  function distantTree(x, y, s, colors) {
    ctx.fillStyle = "#493d2e";
    ctx.fillRect(x - s * 0.045, y, s * 0.09, s * 0.33);
    const blobs = [
      [-.28, -.08, .28], [0, -.24, .31], [.26, -.05, .27],
      [-.12, .10, .34], [.13, .09, .32], [0, -.02, .35]
    ];
    blobs.forEach((b, i) =>
      ellipse(x + b[0] * s, y + b[1] * s, b[2] * s * .5, b[2] * s * .36, colors[i % colors.length])
    );
  }

  for (let i = 0; i < 30; i++) {
    const x = rnd(-10, 522), s = rnd(28, 65);
    const palettes = [
      ["#6d6b35", "#827639", "#525b36"],
      ["#a86e32", "#c07a32", "#82672e"],
      ["#8d4d2d", "#a96830", "#6e572c"]
    ];
    distantTree(x, rnd(224, 266), s, palettes[Math.floor(rnd(0, 3))]);
  }

  // Ground
  g = ctx.createLinearGradient(0, 264, 0, 512);
  g.addColorStop(0, "#a87836");
  g.addColorStop(0.35, "#9b622d");
  g.addColorStop(1, "#69401f");
  ctx.fillStyle = g;
  ctx.fillRect(0, 264, 512, 248);

  // Warm sunlight wash
  const sun = ctx.createRadialGradient(85, 155, 5, 85, 155, 340);
  sun.addColorStop(0, "rgba(255,232,158,.45)");
  sun.addColorStop(0.45, "rgba(255,206,112,.14)");
  sun.addColorStop(1, "rgba(255,190,80,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, 512, 512);

  // Raised field rows
  const rows = [
    { y: 293, depth: .28 },
    { y: 327, depth: .46 },
    { y: 370, depth: .67 },
    { y: 427, depth: .9 },
    { y: 504, depth: 1.22 }
  ];

  rows.forEach((r, ri) => {
    ctx.beginPath();
    ctx.moveTo(-30, r.y);
    ctx.bezierCurveTo(115, r.y - 16, 360, r.y + 11, 550, r.y - 18);
    ctx.lineTo(550, r.y + 31 * r.depth);
    ctx.bezierCurveTo(330, r.y + 14 * r.depth, 130, r.y + 42 * r.depth, -30, r.y + 13 * r.depth);
    ctx.closePath();
    const furrow = ctx.createLinearGradient(0, r.y, 0, r.y + 40);
    furrow.addColorStop(0, ri % 2 ? "#b98240" : "#c18a45");
    furrow.addColorStop(.55, "#865326");
    furrow.addColorStop(1, "#5e381f");
    ctx.fillStyle = furrow;
    ctx.fill();

    ctx.strokeStyle = "rgba(240,188,105,.18)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-20, r.y + 3);
    ctx.bezierCurveTo(125, r.y - 11, 345, r.y + 15, 540, r.y - 12);
    ctx.stroke();
  });

  // Scattered vines
  function vine(y, x, len, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = rnd() > .5 ? "#405527" : "#59632e";
    ctx.lineWidth = Math.max(.7, y / 120);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + len * .2, y - 10, x + len * .65, y + 8, x + len, y - 3);
    ctx.stroke();

    for (let t = .2; t < .95; t += .22) {
      const px = x + len * t;
      const py = y - 4 * Math.sin(t * 9);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(rnd(-1.3, 1.3));
      ctx.fillStyle = rnd() > .45 ? "#46632b" : "#71803b";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(5, -4);
      ctx.lineTo(10, -1);
      ctx.lineTo(5, 3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  for (let i = 0; i < 45; i++) {
    const y = rnd(285, 505);
    vine(y, rnd(-25, 490), rnd(20, 65), rnd(.45, .9));
  }

  // Pumpkins
  const palette = [
    ["#ff9c19", "#e9780d", "#a7430b", "#ffd063"],
    ["#e87a13", "#c95b0a", "#8b3509", "#f6a326"],
    ["#e98918", "#bc530c", "#7f320b", "#f2ad37"],
    ["#f59c20", "#d76c10", "#933d0b", "#ffd25d"],
    ["#cc6510", "#a8490c", "#71300c", "#e78624"]
  ];

  function pumpkin(cx, cy, rx, ry, colors, rotation = 0, detail = 1) {
    const [base, dark, shadow, light] = colors;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);

    // Ground shadow
    ctx.save();
    ctx.rotate(-rotation);
    const sh = ctx.createRadialGradient(3, ry * .55, 1, 3, ry * .55, rx * 1.15);
    sh.addColorStop(0, "rgba(40,22,8,.48)");
    sh.addColorStop(1, "rgba(40,22,8,0)");
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.ellipse(2, ry * .62, rx * 1.12, ry * .32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Lobes
    const lobes = [
      [-.52, .05, .49, .94],
      [-.28, -.02, .57, 1.00],
      [.02, -.025, .60, 1.015],
      [.31, 0, .53, .985],
      [.53, .06, .42, .91]
    ];
    lobes.forEach((l, i) => {
      const lx = l[0] * rx, ly = l[1] * ry;
      const lr = l[2] * rx, ly2 = l[3] * ry;
      const lg = ctx.createRadialGradient(
        lx - lr * .32, ly - ly2 * .42, 1,
        lx, ly, Math.max(lr, ly2) * 1.25
      );
      lg.addColorStop(0, i === 2 || i === 3 ? light : base);
      lg.addColorStop(.56, base);
      lg.addColorStop(1, i % 2 ? dark : shadow);
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.ellipse(lx, ly, lr, ly2, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Central seams
    ctx.lineCap = "round";
    for (let i = -2; i <= 2; i++) {
      ctx.strokeStyle = i === 0 ? "rgba(91,38,8,.28)" : "rgba(100,37,7,.22)";
      ctx.lineWidth = Math.max(.6, rx / 23);
      ctx.beginPath();
      ctx.moveTo(i * rx * .19, -ry * .75);
      ctx.bezierCurveTo(
        i * rx * (.28 + Math.abs(i) * .04), -ry * .25,
        i * rx * (.28 + Math.abs(i) * .03), ry * .25,
        i * rx * .17, ry * .76
      );
      ctx.stroke();
    }

    // Highlight and freckles
    ctx.fillStyle = "rgba(255,226,142,.20)";
    ctx.beginPath();
    ctx.ellipse(-rx * .34, -ry * .32, rx * .19, ry * .34, -.35, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(82,35,11,.24)";
    for (let i = 0; i < Math.floor(8 * detail); i++) {
      ellipse(rnd(-.65, .65) * rx, rnd(-.55, .65) * ry, rnd(.35, 1.2), rnd(.25, .8), "#68300b");
    }

    // Stem
    ctx.strokeStyle = "#4d4520";
    ctx.lineWidth = Math.max(2.2, rx * .09);
    ctx.beginPath();
    ctx.moveTo(-rx * .03, -ry * .84);
    ctx.bezierCurveTo(-rx * .05, -ry * 1.08, rx * .11, -ry * 1.2, rx * .12, -ry * 1.42);
    ctx.stroke();
    ctx.strokeStyle = "rgba(163,139,62,.55)";
    ctx.lineWidth = Math.max(.6, rx * .025);
    ctx.beginPath();
    ctx.moveTo(rx * .02, -ry * .88);
    ctx.lineTo(rx * .09, -ry * 1.37);
    ctx.stroke();

    // Curling tendril
    ctx.strokeStyle = "#59622b";
    ctx.lineWidth = Math.max(.6, rx * .025);
    ctx.beginPath();
    ctx.moveTo(rx * .1, -ry * 1.23);
    ctx.bezierCurveTo(rx * .35, -ry * 1.43, rx * .43, -ry * 1.05, rx * .23, -ry * 1.1);
    ctx.stroke();

    ctx.restore();
  }

  // Pumpkins in rear rows, back-to-front
  const pumpkins = [];
  [
    [288, .33, 9],
    [322, .52, 13],
    [365, .75, 18],
    [421, 1.0, 24],
    [501, 1.34, 32]
  ].forEach(([y, d, count]) => {
    for (let i = 0; i < count; i++) {
      const x = rnd(-20, 532);
      pumpkins.push({
        x,
        y: y + rnd(-7, 8),
        rx: rnd(8, 15) * d,
        ry: rnd(7, 12) * d,
        col: palette[Math.floor(rnd(0, palette.length))],
        rot: rnd(-.13, .13),
        z: y
      });
    }
  });

  // Handplaced foreground subjects
  [
    [53, 443, 31, 24, palette[1], -.04],
    [151, 472, 37, 28, palette[3], .06],
    [263, 451, 34, 27, palette[0], -.05],
    [378, 480, 43, 32, palette[2], .05],
    [470, 441, 32, 25, palette[3], -.08],
    [94, 377, 21, 17, palette[0], .03],
    [211, 390, 25, 20, palette[1], -.04],
    [334, 382, 22, 18, palette[4], .05],
    [450, 389, 25, 19, palette[0], -.03]
  ].forEach(p =>
    pumpkins.push({ x: p[0], y: p[1], rx: p[2], ry: p[3], col: p[4], rot: p[5], z: p[1] })
  );

  pumpkins.sort((a, b) => a.z - b.z).forEach(p => {
    const detail = clamp((p.z - 270) / 230, .35, 1.3);
    pumpkin(p.x, p.y, p.rx, p.ry, p.col, p.rot, detail);
  });

  // Foreground loose leaves
  const leafColors = ["#b74c1f", "#d56c20", "#e0a135", "#79401e", "#9b2f19", "#c78325"];
  for (let i = 0; i < 70; i++) {
    const x = rnd(-5, 517);
    const y = rnd(395, 520);
    const s = rnd(1.5, 5.2);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rnd(-Math.PI, Math.PI));
    ctx.fillStyle = leafColors[Math.floor(rnd(0, leafColors.length))];
    ctx.globalAlpha = rnd(.55, .95);
    ctx.beginPath();
    ctx.moveTo(-s, 0);
    ctx.quadraticCurveTo(0, -s * .8, s, 0);
    ctx.quadraticCurveTo(0, s * .8, -s, 0);
    ctx.fill();
    ctx.restore();
  }

  // Atmospheric grain and vignette
  const noise = ctx.getImageData(0, 0, 512, 512);
  const n = noise.data;
  for (let i = 0; i < n.length; i += 4) {
    const q = (rnd(-1, 1) * 2.5);
    n[i] = clamp(n[i] + q, 0, 255);
    n[i + 1] = clamp(n[i + 1] + q, 0, 255);
    n[i + 2] = clamp(n[i + 2] + q, 0, 255);
  }
  ctx.putImageData(noise, 0, 0);

  const vignette = ctx.createRadialGradient(256, 245, 150, 256, 256, 375);
  vignette.addColorStop(0, "rgba(46,23,8,0)");
  vignette.addColorStop(.72, "rgba(46,23,8,.03)");
  vignette.addColorStop(1, "rgba(39,20,10,.25)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}