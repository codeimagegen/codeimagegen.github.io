async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 93271;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const W = 512, H = 512;

  const water = ctx.createLinearGradient(0, 0, 0, H);
  water.addColorStop(0, "#4dbde8");
  water.addColorStop(0.28, "#27a9d7");
  water.addColorStop(0.62, "#168fc4");
  water.addColorStop(1, "#08709f");
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, W, H);

  const skyGlow = ctx.createRadialGradient(255, -20, 20, 255, 180, 430);
  skyGlow.addColorStop(0, "rgba(190,241,255,.40)");
  skyGlow.addColorStop(0.45, "rgba(93,205,239,.13)");
  skyGlow.addColorStop(1, "rgba(0,90,150,0)");
  ctx.fillStyle = skyGlow;
  ctx.fillRect(0, 0, W, H);

  // Soft underwater currents and sky-like reflected bands.
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 70; i++) {
    const y = rand() * H;
    const x = rand() * W;
    const len = 35 + rand() * 155;
    const a = 0.018 + rand() * 0.045;
    const g = ctx.createLinearGradient(x, y, x + len, y + (rand() - .5) * 5);
    g.addColorStop(0, "rgba(180,239,255,0)");
    g.addColorStop(.48, `rgba(194,245,255,${a})`);
    g.addColorStop(1, "rgba(190,241,255,0)");
    ctx.strokeStyle = g;
    ctx.lineWidth = 1 + rand() * 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + len * .25, y - 2,
      x + len * .62, y + 2,
      x + len, y
    );
    ctx.stroke();
  }
  ctx.restore();

  // Fine surface shimmer.
  for (let i = 0; i < 150; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const len = 3 + rand() * 20;
    ctx.strokeStyle = `rgba(206,249,255,${.025 + rand() * .07})`;
    ctx.lineWidth = .5 + rand() * .8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (rand() - .5) * 1.8);
    ctx.stroke();
  }

  function ripple(cx, cy, rx, ry, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    for (let j = 0; j < 4; j++) {
      const r = rx + j * 18;
      ctx.beginPath();
      ctx.arc(0, 0, r, .15, Math.PI * 1.85);
      ctx.strokeStyle = `rgba(200,247,255,${alpha * (1 - j * .22)})`;
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
    ctx.restore();
  }

  const lilies = [
    { x: 137, y: 157, s: 1.02, rot: -.16, petals: 11 },
    { x: 359, y: 208, s: 1.16, rot: .24, petals: 12 },
    { x: 239, y: 371, s: 1.28, rot: -.3, petals: 12 }
  ];

  lilies.forEach((l, index) => {
    ripple(l.x, l.y + 8, 36 * l.s, 13 * l.s, .16);
    ripple(l.x, l.y + 10, 28 * l.s, 10 * l.s, .12);
    ctx.save();
    ctx.translate(l.x, l.y);
    ctx.rotate(l.rot);
    ctx.scale(l.s, l.s);

    // Floating shadow.
    ctx.save();
    ctx.filter = "blur(8px)";
    ctx.fillStyle = "rgba(0,53,83,.25)";
    ctx.beginPath();
    ctx.ellipse(4, 8, 55, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Petals, arranged in several radial layers.
    const layers = [
      { count: 7, length: 62, width: 25, start: 0.0 },
      { count: l.petals, length: 48, width: 20, start: .2 },
      { count: 9, length: 32, width: 16, start: .55 }
    ];

    layers.forEach((layer, li) => {
      for (let i = 0; i < layer.count; i++) {
        const angle = layer.start + (i / layer.count) * Math.PI * 2 + (rand() - .5) * .06;
        const tilt = angle;
        ctx.save();
        ctx.rotate(tilt);

        const grad = ctx.createLinearGradient(0, -5, 0, -layer.length);
        grad.addColorStop(0, "#fffdf1");
        grad.addColorStop(.48, "#ffffff");
        grad.addColorStop(.82, "#f5f4e8");
        grad.addColorStop(1, "#dce6dc");

        ctx.fillStyle = grad;
        ctx.shadowColor = "rgba(55,91,105,.16)";
        ctx.shadowBlur = 2.5;
        ctx.shadowOffsetY = 1.5;

        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.bezierCurveTo(
          -layer.width * .95, -layer.length * .28,
          -layer.width * 1.08, -layer.length * .72,
          0, -layer.length
        );
        ctx.bezierCurveTo(
          layer.width * 1.08, -layer.length * .72,
          layer.width * .95, -layer.length * .28,
          0, -4
        );
        ctx.fill();

        ctx.shadowColor = "transparent";
        ctx.strokeStyle = "rgba(210,218,205,.45)";
        ctx.lineWidth = .7;
        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.quadraticCurveTo(0, -layer.length * .56, 0, -layer.length * .92);
        ctx.stroke();

        ctx.restore();
      }
    });

    // Center disk and stamens.
    ctx.fillStyle = "rgba(224,174,42,.22)";
    ctx.beginPath();
    ctx.ellipse(0, 0, 19, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 25; i++) {
      const a = rand() * Math.PI * 2;
      const r = 3 + rand() * 15;
      ctx.fillStyle = `rgba(205,139,20,${.45 + rand() * .35})`;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 1.3 + rand() * 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    const center = ctx.createRadialGradient(-2, -3, 1, 0, 0, 10);
    center.addColorStop(0, "#fff28b");
    center.addColorStop(.55, "#e9b52e");
    center.addColorStop(1, "#b77914");
    ctx.fillStyle = center;
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  });

  // A few subtle foreground ripples.
  ctx.strokeStyle = "rgba(183,239,250,.12)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 9; i++) {
    const x = 40 + rand() * 430;
    const y = 430 + rand() * 72;
    ctx.beginPath();
    ctx.ellipse(x, y, 25 + rand() * 35, 2 + rand() * 3, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}