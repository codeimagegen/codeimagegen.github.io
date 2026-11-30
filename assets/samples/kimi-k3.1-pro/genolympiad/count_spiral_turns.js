async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#202426";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.display = "block";
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 847215;
  function random() {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }

  function roundedPath(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  function circle(c, x, y, r) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
  }

  const backdrop = ctx.createLinearGradient(0, 0, 512, 512);
  backdrop.addColorStop(0, "#44494a");
  backdrop.addColorStop(0.5, "#2c3132");
  backdrop.addColorStop(1, "#181c1d");
  ctx.fillStyle = backdrop;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 85; i++) {
    const y = random() * 512;
    ctx.strokeStyle = `rgba(210,220,215,${0.008 + random() * 0.012})`;
    ctx.lineWidth = 0.4 + random() * 0.8;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(150, y + random() * 5, 360, y - random() * 5, 512, y + random() * 3);
    ctx.stroke();
  }

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.65)";
  ctx.shadowBlur = 15;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 7;
  roundedPath(ctx, 10, 10, 492, 492, 9);
  ctx.fillStyle = "#624324";
  ctx.fill();
  ctx.restore();

  const wood = ctx.createLinearGradient(10, 10, 502, 502);
  wood.addColorStop(0, "#b88a50");
  wood.addColorStop(0.22, "#9a6b37");
  wood.addColorStop(0.55, "#80552c");
  wood.addColorStop(0.82, "#9b6d39");
  wood.addColorStop(1, "#61401f");
  roundedPath(ctx, 10, 10, 492, 492, 9);
  ctx.fillStyle = wood;
  ctx.fill();

  ctx.save();
  roundedPath(ctx, 10, 10, 492, 492, 9);
  ctx.clip();

  for (let i = 0; i < 145; i++) {
    const y = 10 + random() * 492;
    const wave = 2 + random() * 8;
    ctx.beginPath();
    ctx.moveTo(5, y);
    ctx.bezierCurveTo(130, y - wave, 330, y + wave, 507, y + (random() - 0.5) * 5);
    ctx.strokeStyle = random() > 0.45
      ? `rgba(56,31,13,${0.025 + random() * 0.085})`
      : `rgba(244,205,145,${0.018 + random() * 0.05})`;
    ctx.lineWidth = 0.35 + random() * 1.1;
    ctx.stroke();
  }

  for (let i = 0; i < 32; i++) {
    const x = random() * 512;
    const g = ctx.createRadialGradient(x, 20, 0, x, 20, 22 + random() * 38);
    g.addColorStop(0, "rgba(61,35,15,0.07)");
    g.addColorStop(1, "rgba(61,35,15,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
  }
  ctx.restore();

  roundedPath(ctx, 11, 11, 490, 490, 8);
  ctx.strokeStyle = "rgba(255,226,177,0.42)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  roundedPath(ctx, 29, 29, 454, 454, 4);
  ctx.strokeStyle = "rgba(49,29,13,0.58)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.save();
  ctx.strokeStyle = "rgba(66,39,18,0.32)";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(12, 12); ctx.lineTo(31, 31);
  ctx.moveTo(500, 12); ctx.lineTo(481, 31);
  ctx.moveTo(12, 500); ctx.lineTo(31, 481);
  ctx.moveTo(500, 500); ctx.lineTo(481, 481);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  roundedPath(ctx, 32, 32, 448, 448, 2);
  ctx.clip();

  const cork = ctx.createLinearGradient(45, 35, 475, 485);
  cork.addColorStop(0, "#c9a270");
  cork.addColorStop(0.35, "#bd9360");
  cork.addColorStop(0.72, "#ad7f4c");
  cork.addColorStop(1, "#956638");
  ctx.fillStyle = cork;
  ctx.fillRect(32, 32, 448, 448);

  for (let i = 0; i < 52; i++) {
    const x = 32 + random() * 448;
    const y = 32 + random() * 448;
    const r = 15 + random() * 65;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const light = random() > 0.52;
    g.addColorStop(0, light ? "rgba(245,213,158,0.075)" : "rgba(91,54,25,0.065)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  const noiseCanvas = document.createElement("canvas");
  noiseCanvas.width = 448;
  noiseCanvas.height = 448;
  const nctx = noiseCanvas.getContext("2d");
  const image = nctx.createImageData(448, 448);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = 85 + Math.floor(random() * 85);
    image.data[i] = v;
    image.data[i + 1] = v * 0.82;
    image.data[i + 2] = v * 0.6;
    image.data[i + 3] = 24 + Math.floor(random() * 24);
  }
  nctx.putImageData(image, 0, 0);
  ctx.globalCompositeOperation = "soft-light";
  ctx.globalAlpha = 0.55;
  ctx.drawImage(noiseCanvas, 32, 32);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;

  for (let i = 0; i < 1900; i++) {
    const x = 33 + random() * 446;
    const y = 33 + random() * 446;
    const length = 0.5 + random() * 3.4;
    const angle = random() * Math.PI;
    const dark = random() > 0.38;
    ctx.strokeStyle = dark
      ? `rgba(74,43,20,${0.08 + random() * 0.2})`
      : `rgba(249,220,170,${0.08 + random() * 0.18})`;
    ctx.lineWidth = 0.25 + random() * 0.75;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
    ctx.stroke();
  }

  for (let i = 0; i < 540; i++) {
    const x = 33 + random() * 446;
    const y = 33 + random() * 446;
    ctx.fillStyle = `rgba(67,38,17,${0.07 + random() * 0.17})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 0.35 + random() * 0.85, 0.25 + random() * 0.55, random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  const innerShade = ctx.createRadialGradient(238, 225, 125, 256, 256, 355);
  innerShade.addColorStop(0, "rgba(255,236,199,0.035)");
  innerShade.addColorStop(0.72, "rgba(72,40,18,0.025)");
  innerShade.addColorStop(1, "rgba(44,24,11,0.28)");
  ctx.fillStyle = innerShade;
  ctx.fillRect(32, 32, 448, 448);
  ctx.restore();

  ctx.save();
  roundedPath(ctx, 32, 32, 448, 448, 2);
  ctx.strokeStyle = "rgba(239,197,137,0.24)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();

  const cx = 256;
  const cy = 256;
  const startRadius = 23;
  const endRadius = 190;
  const startAngle = -Math.PI / 2;
  const totalAngle = Math.PI * 6;

  function spiralPoint(angle) {
    const progress = angle / totalAngle;
    const radius = startRadius + (endRadius - startRadius) * progress;
    const a = startAngle + angle;
    return {
      x: cx + Math.cos(a) * radius,
      y: cy + Math.sin(a) * radius
    };
  }

  function traceSpiral(dx, dy) {
    ctx.beginPath();
    for (let j = 0; j <= 1100; j++) {
      const p = spiralPoint(totalAngle * j / 1100);
      if (j === 0) ctx.moveTo(p.x + dx, p.y + dy);
      else ctx.lineTo(p.x + dx, p.y + dy);
    }
  }

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  traceSpiral(1.1, 1.5);
  ctx.strokeStyle = "rgba(50,35,23,0.42)";
  ctx.lineWidth = 2.3;
  ctx.stroke();

  traceSpiral(0, 0);
  ctx.strokeStyle = "#586568";
  ctx.lineWidth = 1.35;
  ctx.stroke();

  traceSpiral(-0.32, -0.4);
  ctx.strokeStyle = "rgba(225,231,217,0.58)";
  ctx.lineWidth = 0.42;
  ctx.stroke();
  ctx.restore();

  function drawPin(x, y, scale, variation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.save();
    ctx.translate(3.8, 5.1);
    ctx.scale(1, 0.82);
    ctx.filter = "blur(2.1px)";
    const cast = ctx.createRadialGradient(0, 0, 1, 0, 0, 10.5);
    cast.addColorStop(0, "rgba(20,20,18,0.52)");
    cast.addColorStop(0.45, "rgba(25,22,18,0.3)");
    cast.addColorStop(1, "rgba(25,22,18,0)");
    ctx.fillStyle = cast;
    circle(ctx, 0, 0, 10.5);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "rgba(19,27,31,0.34)";
    ctx.beginPath();
    ctx.ellipse(1.1, 2.1, 7.7, 6.7, 0, 0, Math.PI * 2);
    ctx.fill();

    const rim = ctx.createRadialGradient(-3.2, -4.2, 0.4, 0, 0, 9.3);
    rim.addColorStop(0, variation > 0.5 ? "#70b8fa" : "#63adf1");
    rim.addColorStop(0.28, "#2785da");
    rim.addColorStop(0.68, "#1257a5");
    rim.addColorStop(0.9, "#0a3c7c");
    rim.addColorStop(1, "#072c5e");
    ctx.fillStyle = rim;
    circle(ctx, 0, 0, 8.35);
    ctx.fill();

    ctx.strokeStyle = "rgba(4,29,65,0.72)";
    ctx.lineWidth = 0.65;
    circle(ctx, 0, 0, 8.15);
    ctx.stroke();

    const dome = ctx.createRadialGradient(-2.7, -3.5, 0.25, -0.2, -0.1, 7.2);
    dome.addColorStop(0, "#a2d7ff");
    dome.addColorStop(0.12, "#65b7f7");
    dome.addColorStop(0.42, "#2b8cdd");
    dome.addColorStop(0.76, "#1765b4");
    dome.addColorStop(1, "#0c478d");
    ctx.fillStyle = dome;
    circle(ctx, -0.15, -0.35, 6.45);
    ctx.fill();

    ctx.strokeStyle = "rgba(118,190,245,0.42)";
    ctx.lineWidth = 0.55;
    ctx.beginPath();
    ctx.arc(-0.2, -0.3, 6.1, Math.PI * 1.02, Math.PI * 1.83);
    ctx.stroke();

    ctx.strokeStyle = "rgba(3,35,79,0.48)";
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.arc(0, 0, 7.65, 0.05, Math.PI * 0.83);
    ctx.stroke();

    ctx.save();
    ctx.translate(-2.8, -3.65);
    ctx.rotate(-0.58);
    const shine = ctx.createRadialGradient(0, 0, 0, 0, 0, 3.4);
    shine.addColorStop(0, "rgba(255,255,255,0.9)");
    shine.addColorStop(0.35, "rgba(224,244,255,0.58)");
    shine.addColorStop(1, "rgba(210,239,255,0)");
    ctx.fillStyle = shine;
    ctx.beginPath();
    ctx.ellipse(0, 0, 3.4, 1.65, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.beginPath();
    ctx.ellipse(-3.65, -4.25, 0.85, 0.52, -0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(101,178,235,0.34)";
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.arc(0.25, 0.15, 7.25, 0.28, 1.25);
    ctx.stroke();

    ctx.restore();
  }

  const pinStep = Math.PI * 2 / 7;
  for (let i = 0; i < 21; i++) {
    const angle = (i + 0.5) * pinStep;
    const p = spiralPoint(angle);
    const scale = 0.96 + random() * 0.075;
    drawPin(p.x, p.y, scale, random());
  }

  const photographicLight = ctx.createLinearGradient(0, 0, 512, 512);
  photographicLight.addColorStop(0, "rgba(255,247,224,0.055)");
  photographicLight.addColorStop(0.5, "rgba(255,255,255,0)");
  photographicLight.addColorStop(1, "rgba(12,20,29,0.055)");
  ctx.fillStyle = photographicLight;
  ctx.fillRect(0, 0, 512, 512);

  const vignette = ctx.createRadialGradient(256, 242, 170, 256, 256, 380);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(0.78, "rgba(0,0,0,0.025)");
  vignette.addColorStop(1, "rgba(0,0,0,0.2)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}