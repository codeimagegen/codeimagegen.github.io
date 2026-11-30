async function render(stage) {
  const W = 512, H = 512, S = 2;
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: W + "px",
    height: H + "px",
    overflow: "hidden",
    position: "relative",
    background: "#168fc2"
  });

  const canvas = document.createElement("canvas");
  canvas.width = W * S;
  canvas.height = H * S;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(S, S);

  let seed = 824719;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const background = ctx.createLinearGradient(0, 0, 0, H);
  background.addColorStop(0, "#25aad7");
  background.addColorStop(0.3, "#149dce");
  background.addColorStop(0.67, "#087eb4");
  background.addColorStop(1, "#096d9e");
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, W, H);

  // Soft reflected sky and cloud shapes.
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.filter = "blur(18px)";
  [
    [87, 54, 150, 44, "rgba(181,235,249,.16)"],
    [380, 94, 190, 52, "rgba(204,241,250,.18)"],
    [250, 305, 175, 50, "rgba(127,211,238,.09)"],
    [40, 425, 130, 55, "rgba(194,233,246,.07)"]
  ].forEach(([x, y, rx, ry, color]) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // Fine water color variation.
  const texture = document.createElement("canvas");
  texture.width = 256;
  texture.height = 256;
  const tctx = texture.getContext("2d");
  const img = tctx.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rnd() - .5) * 17;
    img.data[i] = 18 + n;
    img.data[i + 1] = 126 + n;
    img.data[i + 2] = 174 + n * .65;
    img.data[i + 3] = 19 + rnd() * 16;
  }
  tctx.putImageData(img, 0, 0);
  ctx.save();
  ctx.globalAlpha = .36;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(texture, 0, 0, W, H);
  ctx.restore();

  // Long, quiet horizontal reflections.
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 120; i++) {
    const y = rnd() * H;
    const x = -20 + rnd() * 500;
    const len = 15 + rnd() * 110;
    const pale = rnd() > .45;
    ctx.strokeStyle = pale
      ? `rgba(186,236,246,${.018 + rnd() * .045})`
      : `rgba(0,61,108,${.018 + rnd() * .04})`;
    ctx.lineWidth = .35 + rnd() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + len * .28, y - 1.8 + rnd() * 3.6,
      x + len * .7, y - 1.8 + rnd() * 3.6,
      x + len, y
    );
    ctx.stroke();
  }
  ctx.restore();

  function ellipseArc(x, y, rx, ry, start, end, color, width) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, start, end);
    ctx.stroke();
    ctx.restore();
  }

  function drawRipples(x, y, scale) {
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const rx = (33 + i * 17) * scale;
      const ry = rx * (.27 + i * .006);
      const a = .11 - i * .012;
      ellipseArc(
        x, y + 4 * scale, rx, ry,
        Math.PI * (1.03 + rnd() * .08),
        Math.PI * (1.76 + rnd() * .09),
        `rgba(213,247,251,${a})`,
        .75 + (5 - i) * .08
      );
      ellipseArc(
        x, y + 4 * scale, rx, ry,
        Math.PI * (.02 + rnd() * .08),
        Math.PI * (.79 + rnd() * .08),
        `rgba(215,248,251,${a * .8})`,
        .65
      );
      ellipseArc(
        x, y + 5 * scale, rx + 1, ry + 1,
        Math.PI * (.82 + rnd() * .04),
        Math.PI * (1.06 + rnd() * .05),
        `rgba(0,58,102,${a * .63})`,
        .7
      );
    }
    ctx.restore();
  }

  drawRipples(154, 166, .82);
  drawRipples(344, 243, 1.15);
  drawRipples(183, 369, 1.03);

  // Occasional tiny reflected glints.
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 45; i++) {
    const x = rnd() * W, y = rnd() * H;
    const l = 2 + rnd() * 10;
    ctx.strokeStyle = `rgba(213,250,255,${.08 + rnd() * .14})`;
    ctx.lineWidth = .35 + rnd() * .5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + l, y + (rnd() - .5) * .7);
    ctx.stroke();
  }
  ctx.restore();

  function petalPath(cx, cy, angle, length, width, squash, bend) {
    const ux = Math.sin(angle);
    const uy = -Math.cos(angle) * squash;
    const ul = Math.hypot(ux, uy);
    const dx = ux / ul, dy = uy / ul;
    const px = -dy, py = dx;
    const bx = cx + dx * 1.5;
    const by = cy + dy * 1.5;
    const tx = cx + dx * length + px * bend;
    const ty = cy + dy * length + py * bend;
    const path = new Path2D();
    path.moveTo(bx - px * width * .16, by - py * width * .16);
    path.bezierCurveTo(
      cx + dx * length * .22 - px * width * .72,
      cy + dy * length * .22 - py * width * .72,
      tx - dx * length * .29 - px * width * .34,
      ty - dy * length * .29 - py * width * .34,
      tx, ty
    );
    path.bezierCurveTo(
      tx - dx * length * .29 + px * width * .34,
      ty - dy * length * .29 + py * width * .34,
      cx + dx * length * .22 + px * width * .72,
      cy + dy * length * .22 + py * width * .72,
      bx + px * width * .16,
      by + py * width * .16
    );
    path.closePath();
    return { path, tx, ty, dx, dy };
  }

  function drawFlower(cx, cy, scale, rotation) {
    // Under-flower shadow and faint submerged green cast.
    ctx.save();
    ctx.filter = `blur(${4.5 * scale}px)`;
    const shadow = ctx.createRadialGradient(cx, cy + 5 * scale, 2, cx, cy + 5 * scale, 42 * scale);
    shadow.addColorStop(0, "rgba(0,31,57,.48)");
    shadow.addColorStop(.5, "rgba(2,59,73,.24)");
    shadow.addColorStop(1, "rgba(2,71,79,0)");
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 5 * scale, 43 * scale, 15 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const layers = [
      { count: 15, len: 41, width: 13.3, squash: .72, off: 0, tone: 0 },
      { count: 13, len: 33, width: 12.3, squash: .76, off: .20, tone: 1 },
      { count: 10, len: 24, width: 10.1, squash: .82, off: .41, tone: 2 }
    ];

    layers.forEach((layer, li) => {
      const petals = [];
      for (let i = 0; i < layer.count; i++) {
        const a = rotation + (i / layer.count) * Math.PI * 2 + layer.off;
        const variation = .93 + rnd() * .14;
        const p = petalPath(
          cx, cy, a,
          layer.len * scale * variation,
          layer.width * scale * (.94 + rnd() * .12),
          layer.squash,
          (rnd() - .5) * 2.5 * scale
        );
        petals.push({ ...p, a });
      }

      // Back petals first.
      petals.sort((a, b) => a.ty - b.ty);
      petals.forEach(p => {
        ctx.save();
        ctx.shadowColor = `rgba(2,43,67,${li === 0 ? .31 : .22})`;
        ctx.shadowBlur = 2.1 * scale;
        ctx.shadowOffsetY = 1.6 * scale;

        const grad = ctx.createLinearGradient(cx, cy, p.tx, p.ty);
        if (li === 0) {
          grad.addColorStop(0, "#d9e5e7");
          grad.addColorStop(.28, "#f5f8f7");
          grad.addColorStop(.72, "#ffffff");
          grad.addColorStop(1, "#eaf3f4");
        } else if (li === 1) {
          grad.addColorStop(0, "#e5ece8");
          grad.addColorStop(.3, "#fffefa");
          grad.addColorStop(.78, "#ffffff");
          grad.addColorStop(1, "#edf5f4");
        } else {
          grad.addColorStop(0, "#f1e9c7");
          grad.addColorStop(.28, "#fffdf1");
          grad.addColorStop(.8, "#ffffff");
          grad.addColorStop(1, "#eef5f3");
        }
        ctx.fillStyle = grad;
        ctx.fill(p.path);

        ctx.shadowColor = "transparent";
        ctx.strokeStyle = li === 0
          ? "rgba(177,205,209,.58)"
          : "rgba(205,219,209,.5)";
        ctx.lineWidth = .45 * scale;
        ctx.stroke(p.path);

        // Delicate central vein.
        ctx.strokeStyle = li === 2
          ? "rgba(217,189,91,.25)"
          : "rgba(160,196,198,.20)";
        ctx.lineWidth = .4 * scale;
        ctx.beginPath();
        ctx.moveTo(cx + p.dx * 4 * scale, cy + p.dy * 4 * scale);
        ctx.quadraticCurveTo(
          cx + p.dx * layer.len * scale * .53,
          cy + p.dy * layer.len * scale * .53,
          p.tx - p.dx * 4 * scale,
          p.ty - p.dy * 4 * scale
        );
        ctx.stroke();
        ctx.restore();
      });
    });

    // Warm inner glow.
    const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 12 * scale);
    coreGlow.addColorStop(0, "rgba(255,231,76,.95)");
    coreGlow.addColorStop(.45, "rgba(248,195,35,.68)");
    coreGlow.addColorStop(1, "rgba(250,211,70,0)");
    ctx.fillStyle = coreGlow;
    ctx.beginPath();
    ctx.arc(cx, cy, 12 * scale, 0, Math.PI * 2);
    ctx.fill();

    // Stamens.
    for (let i = 0; i < 34; i++) {
      const a = i * 2.399963 + rnd() * .24;
      const r = (2.2 + Math.sqrt(i / 34) * 7.4) * scale;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r * .68;
      ctx.strokeStyle = i % 3
        ? "rgba(184,126,12,.72)"
        : "rgba(255,222,69,.9)";
      ctx.lineWidth = .65 * scale;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r * .45, cy + Math.sin(a) * r * .31);
      ctx.lineTo(x, y - 1.6 * scale);
      ctx.stroke();

      const sg = ctx.createRadialGradient(x, y - 2 * scale, 0, x, y - 2 * scale, 1.7 * scale);
      sg.addColorStop(0, "#fff5a1");
      sg.addColorStop(.45, "#f6c72f");
      sg.addColorStop(1, "#b87806");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.ellipse(x, y - 2 * scale, 1.1 * scale, 1.7 * scale, a, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#efb41b";
    ctx.beginPath();
    ctx.arc(cx, cy, 3.1 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,246,132,.9)";
    ctx.beginPath();
    ctx.arc(cx - .8 * scale, cy - .9 * scale, 1.15 * scale, 0, Math.PI * 2);
    ctx.fill();
  }

  drawFlower(157, 164, .78, .17);
  drawFlower(345, 239, 1.17, -.08);
  drawFlower(183, 365, 1.02, .26);

  // Bright water accents immediately around the blossoms.
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  [
    [157, 164, 48],
    [345, 239, 68],
    [183, 365, 59]
  ].forEach(([x, y, r]) => {
    const g = ctx.createRadialGradient(x, y, r * .3, x, y, r);
    g.addColorStop(0, "rgba(180,240,248,0)");
    g.addColorStop(.72, "rgba(180,240,248,0)");
    g.addColorStop(.9, "rgba(204,248,252,.045)");
    g.addColorStop(1, "rgba(204,248,252,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y + 4, r, r * .34, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  await new Promise(resolve => requestAnimationFrame(resolve));
}