async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  const water = ctx.createLinearGradient(0, 0, 0, H);
  water.addColorStop(0, "#8ddcf3");
  water.addColorStop(0.22, "#38b9dc");
  water.addColorStop(0.55, "#138fbd");
  water.addColorStop(1, "#076e9e");
  ctx.fillStyle = water;
  ctx.fillRect(0, 0, W, H);

  function hash(x, y) {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  }

  // Diffuse reflected sky and soft underwater color variation
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let y = 0; y < H; y += 9) {
    const alpha = 0.025 + (1 - y / H) * 0.035;
    ctx.strokeStyle = `rgba(205,246,255,${alpha})`;
    ctx.lineWidth = 1;
    for (let x = -20; x < W + 30; x += 34 + hash(x, y) * 18) {
      const len = 15 + hash(y, x) * 40;
      ctx.beginPath();
      ctx.moveTo(x, y + Math.sin(x * 0.035 + y * 0.06) * 2);
      ctx.quadraticCurveTo(
        x + len * 0.45,
        y - 2 + hash(x + 3, y) * 5,
        x + len,
        y + Math.sin(x * 0.025) * 2
      );
      ctx.stroke();
    }
  }
  ctx.restore();

  // Cloudlike sky reflections
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 22; i++) {
    const x = (i * 83 + 18) % 560 - 25;
    const y = 20 + ((i * 47) % 185);
    const g = ctx.createRadialGradient(x, y, 3, x, y, 58 + (i % 4) * 18);
    g.addColorStop(0, "rgba(224,250,255,.13)");
    g.addColorStop(1, "rgba(224,250,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, 80 + i % 3 * 22, 17 + i % 4 * 6, 0.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Fine horizontal water texture
  ctx.save();
  for (let y = 8; y < H; y += 6) {
    const alpha = 0.045 + (y / H) * 0.018;
    ctx.strokeStyle = `rgba(3,63,101,${alpha})`;
    ctx.lineWidth = 0.7;
    for (let x = -10; x < W; x += 28 + hash(y, x) * 35) {
      const len = 12 + hash(x, y) * 27;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + len * .25, y - 1.5, x + len * .7, y + 1.5, x + len, y);
      ctx.stroke();
    }
  }
  ctx.restore();

  function ripple(x, y, rx, ry, alpha = 0.28) {
    ctx.save();
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      const a = alpha * (1 - i / 6);
      ctx.strokeStyle = `rgba(198,246,252,${a})`;
      ctx.beginPath();
      ctx.ellipse(x, y + i * 2, rx + i * 10, ry + i * 3.3, -0.035, Math.PI * .08, Math.PI * .92);
      ctx.stroke();
      ctx.strokeStyle = `rgba(4,104,151,${a * .55})`;
      ctx.beginPath();
      ctx.ellipse(x, y + i * 2.5, rx + i * 10 + 2, ry + i * 3.1, -0.035, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }
    ctx.restore();
  }

  ripple(151, 192, 48, 7, .35);
  ripple(355, 236, 57, 8, .3);
  ripple(255, 369, 68, 9, .3);

  function drawLily(cx, cy, scale, rotation) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    ctx.scale(scale, scale);

    // Soft submerged shadow
    ctx.save();
    ctx.filter = "blur(7px)";
    ctx.fillStyle = "rgba(0,46,82,.3)";
    ctx.beginPath();
    ctx.ellipse(0, 7, 48, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Dark underside halo
    ctx.fillStyle = "rgba(7,92,125,.38)";
    ctx.beginPath();
    ctx.ellipse(0, 3, 38, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    const count = 13;
    for (let i = 0; i < count; i++) {
      const ang = i * Math.PI * 2 / count;
      ctx.save();
      ctx.rotate(ang);

      const petal = ctx.createLinearGradient(0, 0, 0, -43);
      petal.addColorStop(0, "#fffef8");
      petal.addColorStop(.42, "#ffffff");
      petal.addColorStop(.82, "#edf5f4");
      petal.addColorStop(1, "#c9e0e1");

      ctx.shadowColor = "rgba(0,58,78,.18)";
      ctx.shadowBlur = 2;
      ctx.shadowOffsetY = 2;
      ctx.fillStyle = petal;
      ctx.beginPath();
      ctx.moveTo(0, 1);
      ctx.bezierCurveTo(-13, -8, -17, -25, -7, -42);
      ctx.quadraticCurveTo(0, -51, 7, -42);
      ctx.bezierCurveTo(17, -25, 13, -8, 0, 1);
      ctx.fill();

      ctx.shadowColor = "transparent";
      ctx.strokeStyle = "rgba(177,208,210,.48)";
      ctx.lineWidth = .65;
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.quadraticCurveTo(1, -21, 0, -42);
      ctx.stroke();
      ctx.restore();
    }

    // Inner petals
    for (let i = 0; i < 9; i++) {
      const ang = i * Math.PI * 2 / 9 + .18;
      ctx.save();
      ctx.rotate(ang);
      const g = ctx.createLinearGradient(0, 0, 0, -30);
      g.addColorStop(0, "#fffdf4");
      g.addColorStop(.7, "#fff");
      g.addColorStop(1, "#e1eeee");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.bezierCurveTo(-10, -5, -11, -18, -4, -29);
      ctx.quadraticCurveTo(0, -36, 4, -29);
      ctx.bezierCurveTo(11, -18, 10, -5, 0, 3);
      ctx.fill();
      ctx.restore();
    }

    // Golden center
    const center = ctx.createRadialGradient(-2, -2, 1, 0, 0, 14);
    center.addColorStop(0, "#fff4a0");
    center.addColorStop(.45, "#ffd74b");
    center.addColorStop(1, "#d89316");
    ctx.fillStyle = center;
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 18; i++) {
      const a = i * 2.399;
      const r = 4 + (i % 4) * 1.7;
      ctx.strokeStyle = i % 2 ? "#e1a52d" : "#fff09a";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 3, Math.sin(a) * 3);
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.stroke();
    }

    ctx.restore();
  }

  drawLily(151, 188, .86, -.16);
  drawLily(355, 231, .72, .22);
  drawLily(255, 363, 1.02, -.08);

  // Foreground glints
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 34; i++) {
    const x = (i * 73 + 11) % 512;
    const y = 265 + ((i * 37) % 230);
    const l = 5 + (i % 5) * 3;
    ctx.strokeStyle = `rgba(194,247,255,${.08 + (i % 4) * .025})`;
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + l / 2, y - 1, x + l, y);
    ctx.stroke();
  }
  ctx.restore();

  return stage;
}