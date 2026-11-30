async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#f5f1e8";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const range = (a, b) => a + (b - a) * rand();
  const TAU = Math.PI * 2;

  function pathStroke(points, color, width = 1, alpha = 0.7) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
      const p = points[i];
      if (p.length === 6) ctx.bezierCurveTo(...p);
      else ctx.lineTo(p[0], p[1]);
    }
    ctx.stroke();
    ctx.restore();
  }

  function stroke(x1, y1, x2, y2, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function washEllipse(x, y, rx, ry, color, alpha = 0.12, count = 14) {
    for (let i = 0; i < count; i++) {
      const a = range(0, TAU);
      const rr = range(0.72, 1.18);
      const px = x + range(-3, 3);
      const py = y + range(-3, 3);
      ctx.save();
      ctx.globalAlpha = alpha * range(0.35, 0.9);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(px, py, rx * rr, ry * rr, a, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  }

  function leaf(cx, cy, size, angle, tone = "#668b68") {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    ctx.globalAlpha = 0.13;
    ctx.fillStyle = tone;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(
        size * 0.15, -size * range(0.55, 0.82),
        size * range(0.85, 1.12), -size * range(0.42, 0.72),
        size * range(1.05, 1.25), 0
      );
      ctx.bezierCurveTo(
        size * range(0.9, 1.1), size * range(0.35, 0.62),
        size * 0.18, size * range(0.42, 0.7),
        0, 0
      );
      ctx.fill();
    }

    ctx.globalAlpha = 0.52;
    ctx.strokeStyle = tone;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(-size * 0.08, 0);
    ctx.quadraticCurveTo(size * 0.45, -size * 0.04, size * 1.08, 0);
    ctx.stroke();

    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 0.55;
    for (let i = 0; i < 5; i++) {
      const t = 0.18 + i * 0.16;
      stroke(size * t, 0, size * (t + 0.23), size * range(-0.34, -0.18), tone, 0.55, 0.3);
      stroke(size * t, 0, size * (t + 0.23), size * range(0.18, 0.38), tone, 0.55, 0.3);
    }
    ctx.restore();
  }

  // Paper
  ctx.fillStyle = "#f5f1e8";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 11000; i++) {
    const x = rand() * 512, y = rand() * 512;
    const g = Math.floor(range(218, 245));
    ctx.fillStyle = `rgba(${g},${g - 2},${g - 8},${range(0.015, 0.055)})`;
    ctx.fillRect(x, y, rand() * 1.4, rand() * 1.4);
  }

  // Broad pale washes
  washEllipse(166, 272, 113, 157, "#e8908b", 0.027, 10);
  washEllipse(343, 143, 104, 125, "#d77973", 0.025, 9);
  washEllipse(340, 360, 135, 108, "#e5a2a0", 0.028, 10);
  washEllipse(96, 115, 76, 50, "#d6d9bd", 0.05, 8);

  // Stems
  const stems = [
    [[260, 469], [254, 414], [218, 326], [216, 235], [217, 132]],
    [[285, 481], [300, 410], [322, 330], [348, 246], [365, 143]],
    [[267, 478], [275, 418], [286, 367], [319, 310], [347, 263]]
  ];
  stems.forEach((s, i) => {
    pathStroke(s, i === 1 ? "#497155" : "#557e5d", 2.2, 0.58);
    pathStroke(s.map((p, j) => p.map((v, k) => v + range(-1.2, 1.2))), "#78926a", 0.8, 0.35);
  });

  // Loose foliage
  leaf(226, 356, 38, -2.75);
  leaf(239, 404, 31, 0.38);
  leaf(283, 428, 39, 2.78);
  leaf(316, 366, 42, 0.25);
  leaf(322, 319, 34, -2.55);
  leaf(369, 286, 37, 0.45);
  leaf(307, 273, 35, -2.25);
  leaf(188, 332, 35, -2.1);
  leaf(201, 286, 32, -2.95);
  leaf(383, 151, 33, -2.35);
  leaf(330, 171, 34, -2.9);
  leaf(196, 177, 29, 0.28);

  function petal(cx, cy, rx, ry, angle, color, alpha, rotationNoise = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle + rotationNoise);

    for (let i = 0; i < 4; i++) {
      const jx = range(-1.7, 1.7), jy = range(-1.7, 1.7);
      ctx.globalAlpha = alpha * range(0.35, 0.8);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.75, jy);
      ctx.bezierCurveTo(
        -rx * 0.52, -ry * 0.83 + jx,
        rx * 0.22, -ry * range(0.72, 1.05),
        rx * 0.78, 0
      );
      ctx.bezierCurveTo(
        rx * 0.2, ry * range(0.7, 1.02),
        -rx * 0.54, ry * 0.7,
        -rx * 0.75, jy
      );
      ctx.fill();
    }

    ctx.globalAlpha = alpha * 0.34;
    ctx.strokeStyle = color;
    ctx.lineWidth = 0.55;
    ctx.beginPath();
    ctx.moveTo(-rx * 0.55, 0);
    ctx.quadraticCurveTo(0, -ry * 0.34, rx * 0.64, 0);
    ctx.stroke();
    ctx.restore();
  }

  function flower(cx, cy, r, palette, count) {
    // soft watercolor halo
    for (let i = 0; i < 15; i++) {
      ctx.save();
      ctx.globalAlpha = 0.055;
      ctx.fillStyle = palette[1];
      ctx.beginPath();
      ctx.ellipse(cx + range(-4, 4), cy + range(-4, 4), r * range(0.96, 1.1), r * range(0.92, 1.08), range(0, TAU), 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    const layers = [
      { n: Math.round(count * 0.75), ring: 0.75, rx: r * 0.31, ry: r * 0.53, a: 0.55, col: palette[1] },
      { n: Math.round(count * 0.68), ring: 0.58, rx: r * 0.34, ry: r * 0.56, a: 0.62, col: palette[0] },
      { n: Math.round(count * 0.57), ring: 0.43, rx: r * 0.30, ry: r * 0.52, a: 0.72, col: palette[2] },
      { n: Math.round(count * 0.45), ring: 0.27, rx: r * 0.29, ry: r * 0.49, a: 0.78, col: palette[0] }
    ];

    layers.forEach((layer, li) => {
      for (let i = 0; i < layer.n; i++) {
        const a = (i / layer.n) * TAU + range(-0.28, 0.28) + li * 0.28;
        const rad = r * layer.ring * range(0.72, 1.08);
        const px = cx + Math.cos(a) * rad;
        const py = cy + Math.sin(a) * rad * range(0.9, 1.1);
        const ang = a + range(-0.55, 0.55);
        petal(
          px, py,
          layer.rx * range(0.82, 1.12),
          layer.ry * range(0.82, 1.1),
          ang,
          layer.col,
          layer.a * range(0.52, 0.95),
          range(-0.2, 0.2)
        );
      }
    });

    // loose central petals
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * TAU + range(-0.35, 0.35);
      const rad = r * range(0.06, 0.31);
      petal(
        cx + Math.cos(a) * rad,
        cy + Math.sin(a) * rad,
        r * range(0.14, 0.23),
        r * range(0.27, 0.42),
        a + range(-0.35, 0.35),
        i % 3 === 0 ? "#f3b0a2" : palette[3],
        0.72
      );
    }

    // stamens and fine central detail
    for (let i = 0; i < 30; i++) {
      const a = range(0, TAU);
      const d = range(4, r * 0.2);
      stroke(
        cx + Math.cos(a) * 3,
        cy + Math.sin(a) * 3,
        cx + Math.cos(a) * d,
        cy + Math.sin(a) * d,
        "#8b674c", 0.6, 0.35
      );
      ctx.fillStyle = "rgba(151,99,55,.48)";
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, range(0.45, 1.15), 0, TAU);
      ctx.fill();
    }

    // a few dry-brush edges
    for (let i = 0; i < 18; i++) {
      const a = range(0, TAU);
      const d = r * range(0.82, 1.08);
      stroke(
        cx + Math.cos(a) * d,
        cy + Math.sin(a) * d,
        cx + Math.cos(a + range(-0.12, 0.12)) * (d + range(4, 13)),
        cy + Math.sin(a + range(-0.12, 0.12)) * (d + range(4, 13)),
        palette[0], range(0.35, 0.9), 0.28
      );
    }
  }

  flower(218, 143, 65, ["#c85f63", "#e58d8b", "#f2a9a1", "#f7c3b2"], 25);
  flower(366, 139, 57, ["#bb5960", "#e87f7e", "#f4a4a0", "#f7c1b0"], 23);
  flower(343, 270, 83, ["#c95e65", "#e47b7c", "#f09b96", "#f8c0aa"], 34);

  // small foreground buds
  function bud(x, y, s, color) {
    washEllipse(x, y, s * 0.56, s * 0.82, color, 0.18, 7);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU;
      petal(
        x + Math.cos(a) * s * 0.1,
        y + Math.sin(a) * s * 0.18,
        s * 0.25, s * 0.47, a + Math.PI / 2, color, 0.6
      );
    }
    stroke(x, y + s * 0.35, x - 2, y + s * 1.45, "#547857", 1.1, 0.6);
  }
  bud(393, 223, 16, "#d76d70");
  bud(166, 314, 18, "#e08782");

  // final translucent washes over everything
  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  for (let i = 0; i < 95; i++) {
    const x = range(115, 438), y = range(65, 430);
    const r = range(2, 9);
    ctx.globalAlpha = range(0.008, 0.028);
    ctx.fillStyle = rand() > 0.5 ? "#f1b09f" : "#d5d8b7";
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.8, r, rand() * TAU, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}