async function render(stage) {
  const W = 1024, H = 1024;
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    position: "relative",
    background: "#8b815d"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 472913;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const range = (a, b) => a + (b - a) * rnd();

  function polygon(points, fill) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // Late-autumn sky
  let g = ctx.createLinearGradient(0, 0, 0, 430);
  g.addColorStop(0, "#607d86");
  g.addColorStop(0.38, "#91a6a5");
  g.addColorStop(0.72, "#c6b9a0");
  g.addColorStop(1, "#ddc58d");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 500);

  // Soft cloud bands
  ctx.save();
  ctx.filter = "blur(22px)";
  for (let i = 0; i < 14; i++) {
    const x = range(-150, 1100);
    const y = range(75, 345);
    const rw = range(150, 360), rh = range(18, 58);
    const cg = ctx.createRadialGradient(x, y, 2, x, y, rw);
    const light = rnd() > 0.45;
    cg.addColorStop(0, light ? "rgba(236,232,218,.29)" : "rgba(74,91,95,.16)");
    cg.addColorStop(0.55, light ? "rgba(245,239,224,.12)" : "rgba(92,103,101,.08)");
    cg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.ellipse(x, y, rw, rh, range(-0.18, 0.18), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Faint distant autumn tree line
  ctx.save();
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 95; i++) {
    const x = i * 11.5 + range(-9, 9);
    const base = range(383, 432);
    const h = range(34, 115) * (0.72 + x / 1024);
    const trunkW = range(2, 5);
    ctx.strokeStyle = rnd() > 0.55 ? "#3e3b2e" : "#574635";
    ctx.lineWidth = trunkW;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x + range(-8, 8), base - h * 0.72);
    ctx.stroke();

    for (let j = 0; j < 5; j++) {
      const yy = base - h * range(0.18, 0.78);
      const ww = range(22, 70), hh = range(10, 35);
      const cg = ctx.createRadialGradient(x, yy, 1, x, yy, ww);
      const colors = rnd() > 0.58 ? ["#8b754c", "#725d3f"] : ["#a17650", "#875e3f"];
      cg.addColorStop(0, colors[1]);
      cg.addColorStop(1, colors[0]);
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.ellipse(x + range(-20, 20), yy, ww, hh, range(-0.8, 0.8), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Distant field
  const field = ctx.createLinearGradient(0, 395, 0, H);
  field.addColorStop(0, "#9f9661");
  field.addColorStop(0.35, "#aa955b");
  field.addColorStop(0.72, "#baa36b");
  field.addColorStop(1, "#7f6d43");
  ctx.fillStyle = field;
  ctx.fillRect(0, 390, W, H - 390);

  // Broad field contours
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.lineCap = "round";
  for (let i = 0; i < 24; i++) {
    const top = range(385, 440);
    ctx.strokeStyle = rnd() > 0.45 ? "#5d623f" : "#dfd09a";
    ctx.lineWidth = range(1, 6);
    ctx.beginPath();
    ctx.moveTo(range(0, 220), top);
    const bend = range(220, 550);
    ctx.bezierCurveTo(
      bend * 0.35, top + range(-15, 18),
      bend * 0.72, top + range(-15, 18),
      bend, top + range(-8, 8)
    );
    ctx.stroke();
  }
  ctx.restore();

  // Dark tractor trail, clearly visible through late crop
  const trail = ctx.createLinearGradient(0, 435, 0, H);
  trail.addColorStop(0, "rgba(67,57,40,.05)");
  trail.addColorStop(0.5, "rgba(53,45,34,.38)");
  trail.addColorStop(1, "rgba(47,40,32,.63)");
  ctx.fillStyle = trail;
  ctx.beginPath();
  ctx.moveTo(206, 438);
  ctx.lineTo(314, 438);
  ctx.lineTo(782, 1024);
  ctx.lineTo(463, 1024);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.strokeStyle = "#806b4b";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(229, 443);
  ctx.bezierCurveTo(284, 585, 510, 756, 684, 1024);
  ctx.stroke();
  ctx.restore();

  // Field perspective rows
  ctx.save();
  ctx.globalAlpha = 0.23;
  ctx.lineWidth = 2;
  for (let i = -7; i <= 7; i++) {
    const ex = 512 + i * 173;
    ctx.strokeStyle = "#d5c384";
    ctx.beginPath();
    ctx.moveTo(510 + i * 1.2, 414);
    ctx.lineTo(ex, 1024);
    ctx.stroke();
  }
  ctx.restore();

  // Wind-driven crop shadows and highlights
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 310; i++) {
    const y = range(418, 1015);
    const perspective = (y - 395) / 629;
    const x = range(-40, 1064);
    const length = range(8, 34) + perspective * 25;
    const lean = range(-18, 18) + perspective * 14;
    ctx.strokeStyle = rnd() > 0.52 ? "rgba(71,58,30,.22)" : "rgba(228,208,139,.24)";
    ctx.lineWidth = range(0.6, 2.2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + lean, y + length);
    ctx.stroke();
  }
  ctx.restore();

  // Render stalks: far to near
  function drawStalk(x, base, height, width, phase, alpha = 1, dark = false) {
    const top = base - height;
    const lean = range(-20, 20) + phase;
    const shoulder = base - height * range(0.25, 0.48);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.lineCap = "round";

    // Fine stem outline
    ctx.strokeStyle = dark ? "rgba(58,50,28,.68)" : "rgba(179,145,67,.72)";
    ctx.lineWidth = width * 0.8;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.bezierCurveTo(
      x + lean * 0.18, shoulder + 2,
      x + lean * 0.54, base - height * 0.58,
      x + lean, top
    );
    ctx.stroke();

    // Bright stem edge
    ctx.strokeStyle = "rgba(218,184,96,.55)";
    ctx.lineWidth = width * 0.22;
    ctx.beginPath();
    ctx.moveTo(x + 1, base - 2);
    ctx.bezierCurveTo(
      x + lean * 0.18 + 1, shoulder,
      x + lean * 0.54 + 1, base - height * 0.58,
      x + lean + 1, top
    );
    ctx.stroke();

    // Broad autumn leaves near base
    for (let j = 0; j < 3; j++) {
      const ly = base - height * range(0.08, 0.29);
      const side = j % 2 ? 1 : -1;
      const lw = range(8, 23) + width * range(0, 5);
      const lh = range(4, 10);
      ctx.fillStyle = ["#745d35", "#866d3d", "#a07d43"][j % 3];
      ctx.beginPath();
      ctx.moveTo(x + side * 3, ly);
      ctx.quadraticCurveTo(x + side * lw, ly - lh * 0.5, x + side * lw, ly - lh * 0.45);
      ctx.quadraticCurveTo(x + side * lw * 0.55, ly + lh, x, ly + 2);
      ctx.fill();
    }

    // Seed head: layered, irregular spikes
    const spikeCount = Math.floor(range(8, 13) + width * 1.5);
    for (let j = 0; j < spikeCount; j++) {
      const s = j / (spikeCount - 1);
      const sx = x + lean * (0.18 + s * 0.82) + range(-2, 2);
      const sh = height * range(0.055, 0.095);
      const sy = top + sh * range(0.48, 0.94);
      const dir = range(-0.6, 0.6);
      const sw = width * range(0.24, 0.47);
      const sg = ctx.createLinearGradient(sx, sy, sx + dir, sy + sh);
      sg.addColorStop(0, "rgba(211,177,91,.83)");
      sg.addColorStop(1, dark ? "rgba(92,68,34,.75)" : "rgba(185,143,65,.84)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + dir * sw * 0.42, sy + sh * 0.55, sx + dir, sy + sh);
      ctx.quadraticCurveTo(sx - dir * sw * 0.3, sy + sh * 0.7, sx, sy);
      ctx.fill();
    }
    ctx.restore();
  }

  // Thousands of wheat stalks
  for (let i = 0; i < 5700; i++) {
    const y = range(414, 1020);
    const p = (y - 408) / 616;
    const x = range(-20, 1044);
    const height = range(25, 58) + p * range(38, 120);
    const width = range(0.45, 1.05) + p * range(0.45, 1.15);
    const lean = range(-18, 18) + p * range(-20, 20);
    drawStalk(x, y, height, width, lean, range(0.62, 1), p < 0.12 || rnd() > 0.78);
  }

  // Foreground wheat clumps for depth
  ctx.save();
  for (let i = 0; i < 260; i++) {
    const x = range(-30, 1050);
    const y = range(920, 1025);
    drawStalk(x, y, range(45, 100) + (x / 1000) * 55, range(1.2, 3.1), range(-24, 24), 0.95);
  }
  ctx.restore();

  // Loose golden husks and dried grass
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 650; i++) {
    const x = range(0, 1024);
    const y = range(690, 1024);
    const len = range(5, 22) * (0.4 + y / 1024);
    ctx.strokeStyle = rnd() > 0.5 ? "rgba(213,184,105,.48)" : "rgba(86,67,36,.38)";
    ctx.lineWidth = range(0.5, 1.8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + range(-7, 7), y - len * 0.45, x + range(-13, 13), y - len);
    ctx.stroke();
  }
  ctx.restore();

  // Warm late afternoon light overlay
  const glow = ctx.createRadialGradient(810, 425, 30, 810, 425, 730);
  glow.addColorStop(0, "rgba(255,239,183,.22)");
  glow.addColorStop(0.55, "rgba(255,218,143,.07)");
  glow.addColorStop(1, "rgba(30,38,36,.14)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Subtle atmospheric haze at horizon
  const haze = ctx.createLinearGradient(0, 370, 0, 480);
  haze.addColorStop(0, "rgba(236,224,189,0)");
  haze.addColorStop(0.55, "rgba(225,216,186,.20)");
  haze.addColorStop(1, "rgba(225,216,186,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 360, W, 130);

  // Fine grain and vignette
  const noiseCanvas = document.createElement("canvas");
  noiseCanvas.width = W;
  noiseCanvas.height = H;
  const nctx = noiseCanvas.getContext("2d");
  const image = nctx.createImageData(W, H);
  for (let i = 0; i < image.data.length; i += 4) {
    const n = (rnd() * 255) | 0;
    image.data[i] = n;
    image.data[i + 1] = n * 0.95;
    image.data[i + 2] = n * 0.72;
    image.data[i + 3] = 8;
  }
  nctx.putImageData(image, 0, 0);
  ctx.save();
  ctx.globalAlpha = 0.33;
  ctx.globalCompositeOperation = "soft-light";
  ctx.drawImage(noiseCanvas, 0, 0, W, H);
  ctx.restore();

  const vignette = ctx.createRadialGradient(512, 470, 280, 512, 510, 750);
  vignette.addColorStop(0, "rgba(20,16,12,0)");
  vignette.addColorStop(0.72, "rgba(25,19,13,.04)");
  vignette.addColorStop(1, "rgba(19,16,12,.32)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  await new Promise(resolve => requestAnimationFrame(resolve));
}