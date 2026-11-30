async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    position: "relative",
    background: "#b8c8b2"
  });

  const dpr = 2;
  const canvas = document.createElement("canvas");
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.setAttribute("aria-label", "A rustic pumpkin patch during autumn");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 47291;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (hex, amount) => {
    const n = parseInt(hex.slice(1), 16);
    return `rgb(${Math.round((n >> 16) + amount)},${Math.round(((n >> 8) & 255) + amount)},${Math.round((n & 255) + amount)})`;
  };

  // Soft autumn sky.
  const sky = ctx.createLinearGradient(0, 0, 0, 265);
  sky.addColorStop(0, "#8baab0");
  sky.addColorStop(0.36, "#b9c4bb");
  sky.addColorStop(0.72, "#d1c5a7");
  sky.addColorStop(1, "#c4b082");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  const glow = ctx.createRadialGradient(380, 92, 4, 380, 92, 180);
  glow.addColorStop(0, "rgba(255,244,202,.65)");
  glow.addColorStop(0.35, "rgba(255,231,171,.23)");
  glow.addColorStop(1, "rgba(255,220,160,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(180, 0, 332, 270);

  // Fine atmospheric clouds.
  ctx.save();
  ctx.globalAlpha = 0.16;
  for (let i = 0; i < 45; i++) {
    const x = rnd() * 560 - 24;
    const y = 22 + rnd() * 120;
    const rx = 18 + rnd() * 75;
    ctx.fillStyle = rnd() > 0.45 ? "#f1ece0" : "#718488";
    ctx.beginPath();
    ctx.ellipse(x, y, rx, 3 + rnd() * 8, rnd() * 0.2 - 0.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Distant tree line.
  function distantTree(x, y, h, color, alpha) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    for (let i = 0; i < 10; i++) {
      const w = h * (0.38 + rnd() * 0.42);
      const bw = h * (0.12 + rnd() * 0.13);
      ctx.beginPath();
      ctx.ellipse(x + (rnd() - 0.5) * w, y - rnd() * h * 0.45, bw, h * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = "#717d65";
  ctx.beginPath();
  ctx.moveTo(0, 235);
  for (let x = 0; x <= 512; x += 16) {
    distantTree(x + 8, 218 + rnd() * 22, 55 + rnd() * 62, rnd() > 0.4 ? "#596c58" : "#687661", 0.62);
  }
  ctx.lineTo(512, 286);
  ctx.lineTo(0, 286);
  ctx.fill();

  // Far grass and field.
  const field = ctx.createLinearGradient(0, 230, 0, 512);
  field.addColorStop(0, "#9a9b59");
  field.addColorStop(0.3, "#887f3e");
  field.addColorStop(0.68, "#705b2e");
  field.addColorStop(1, "#4b3c25");
  ctx.fillStyle = field;
  ctx.fillRect(0, 252, 512, 260);

  // Long sunlit patches.
  for (let i = 0; i < 90; i++) {
    const y = 245 + rnd() * 250;
    const x = rnd() * 540 - 20;
    const len = 14 + rnd() * 70;
    ctx.strokeStyle = `rgba(${115 + rnd() * 65},${104 + rnd() * 55},${48 + rnd() * 38},${0.08 + rnd() * 0.18})`;
    ctx.lineWidth = 0.5 + rnd() * 1.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (rnd() - 0.5) * 7);
    ctx.stroke();
  }

  function grassBlade(x, y, height, color, bend) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 0.45 + rnd() * 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + bend * 0.25, y - height * 0.55, x + bend, y - height);
    ctx.stroke();
  }

  // Distant grass.
  for (let i = 0; i < 620; i++) {
    const y = 250 + rnd() * 185;
    const x = rnd() * 512;
    const scale = (y - 245) / 265;
    grassBlade(x, y, 3 + scale * 8, rnd() > 0.5 ? "#596334" : "#9a8f4d", (rnd() - 0.5) * 5);
  }

  function drawPumpkin(x, y, w, h, angle, tone = 0, detail = true) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Ground contact shadow.
    ctx.shadowColor = "rgba(24,19,12,.48)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = "rgba(36,28,18,.66)";
    ctx.beginPath();
    ctx.ellipse(0, 2, w * 0.62, h * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = "transparent";

    // Irregular lobed body.
    const lobes = Math.round(w / (h * 0.42 + 3));
    const lobesWidth = w / lobes;
    const lobeColors = [
      "#9b431b", "#a94f20", "#ad5423", "#914018", "#7c3418"
    ];
    ctx.fillStyle = "#713018";
    ctx.beginPath();
    ctx.moveTo(-w * 0.53, 2);
    ctx.bezierCurveTo(-w * 0.5, -h * 0.48, -w * 0.27, -h * 0.58, 0, -h * 0.55);
    ctx.bezierCurveTo(w * 0.29, -h * 0.59, w * 0.53, -h * 0.42, w * 0.55, 0);
    ctx.bezierCurveTo(w * 0.53, h * 0.45, w * 0.26, h * 0.56, 0, h * 0.56);
    ctx.bezierCurveTo(-w * 0.28, h * 0.54, -w * 0.5, h * 0.39, -w * 0.53, 2);
    ctx.closePath();
    ctx.fill();

    for (let i = 0; i < lobes; i++) {
      const lx = (i + 0.5) / lobes * w;
      const lx0 = lx - lobeWidth / 2;
      const cx = lx;
      const lx1 = lx + lobeWidth / 2;
      const g = ctx.createLinearGradient(lx0, -h * 0.45, lx1, h * 0.48);
      g.addColorStop(0, lobeColors[Math.max(0, Math.min(lobes - 1, i + tone))] || "#9b481e");
      g.addColorStop(0.35, mix("#c26b31", -7));
      g.addColorStop(0.66, mix("#8a391a", 2));
      g.addColorStop(1, mix("#733016", 8));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(lx0, 0);
      ctx.bezierCurveTo(lx0 + lobeWidth * 0.05, -h * 0.36, lx0 + lobeWidth * 0.29, -h * 0.46, cx, -h * 0.46);
      ctx.bezierCurveTo(cx + lobeWidth * 0.23, -h * 0.42, lx1, -h * 0.24, lx1, 0);
      ctx.bezierCurveTo(lx1, h * 0.26, cx + lobeWidth * 0.2, h * 0.43, cx, h * 0.47);
      ctx.bezierCurveTo(cx - lobeWidth * 0.27, h * 0.37, lx0 + lobeWidth * 0.08, h * 0.25, lx0, 0);
      ctx.closePath();
      ctx.fill();

      // Fine lobular ridges.
      ctx.strokeStyle = "rgba(74,28,13,.25)";
      ctx.lineWidth = 0.7;
      for (let j = 1; j < 5; j++) {
        const yy = -h * 0.38 + j * (h * 0.18);
        ctx.beginPath();
        ctx.moveTo(lx0 + 2, yy);
        ctx.quadraticCurveTo(cx, yy - 1.1, lx1 - 1, yy);
        ctx.stroke();
      }
    }

    // Warm highlights.
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = "#e99748";
    ctx.beginPath();
    ctx.ellipse(-w * 0.19, -h * 0.23, w * 0.14, h * 0.12, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    if (detail) {
      // Stem and calyx.
      const stemX = -w * 0.02;
      ctx.strokeStyle = "#3b321e";
      ctx.lineCap = "round";
      ctx.lineWidth = Math.max(2.2, w * 0.09);
      ctx.beginPath();
      ctx.moveTo(stemX, -h * 0.43);
      ctx.quadraticCurveTo(stemX - w * 0.03, -h * 0.65, stemX + w * 0.02, -h * 0.75);
      ctx.stroke();

      ctx.fillStyle = "#49371f";
      ctx.beginPath();
      ctx.moveTo(stemX, -h * 0.45);
      ctx.lineTo(stemX - w * 0.13, -h * 0.65);
      ctx.lineTo(stemX - w * 0.05, -h * 0.53);
      ctx.lineTo(stemX + w * 0.12, -h * 0.67);
      ctx.lineTo(stemX + w * 0.08, -h * 0.44);
      ctx.closePath();
      ctx.fill();

      // Small stem scars.
      ctx.fillStyle = "#4d2a17";
      ctx.beginPath();
      ctx.ellipse(stemX + 1, -h * 0.47, w * 0.11, h * 0.045, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function pumpkinGroundShadow(x, y, r, opacity) {
    ctx.save();
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = `rgba(39,29,18,${opacity})`;
    ctx.filter = "blur(5px)";
    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.85, r * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Rear row.
  const rear = [
    [51, 318, 30, 23, -0.06, 0], [126, 308, 27, 22, 0.1, 1], [201, 321, 32, 25, -0.1, 0],
    [281, 310, 28, 22, 0.05, 1], [359, 320, 34, 26, -0.08, 0], [442, 310, 29, 23, 0.08, 1],
    [490, 329, 34, 27, -0.05, 0]
  ];
  rear.forEach(p => pumpkinGroundShadow(p[0] + 5, p[1] + 4, p[2], 0.27));
  rear.forEach(p => drawPumpkin(...p));

  // Middle row.
  const middle = [
    [11, 377, 42, 34, -0.08, 1], [78, 357, 37, 30, 0.06, 0], [148, 377, 43, 35, -0.03, 1],
    [221, 359, 40, 32, 0.09, 0], [291, 376, 46, 37, -0.08, 1], [374, 357, 40, 32, 0.04, 0],
    [444, 376, 47, 38, -0.05, 1]
  ];
  middle.forEach(p => pumpkinGroundShadow(p[0] + 7, p[1] + 7, p[2], 0.36));
  middle.forEach(p => drawPumpkin(...p));

  // Ground-level weeds.
  for (let i = 0; i < 750; i++) {
    const x = rnd() * 512;
    const y = 360 + rnd() * 151;
    const scale = 1 + (y - 360) / 150;
    const col = rnd() > 0.38 ? `rgba(43,62,27,${0.35 + rnd() * 0.4})` : `rgba(106,88,37,${0.28 + rnd() * 0.4})`;
    grassBlade(x, y, 5 + scale * 14, col, (rnd() - 0.5) * (4 + scale * 10));
  }

  // Foreground pumpkins.
  pumpkinGroundShadow(45, 460, 49, 0.48);
  drawPumpkin(43, 443, 61, 50, -0.04, 1, true);

  pumpkinGroundShadow(126, 449, 57, 0.46);
  drawPumpkin(126, 431, 68, 55, 0.07, 0, true);

  pumpkinGroundShadow(218, 476, 55, 0.5);
  drawPumpkin(217, 454, 67, 55, -0.06, 1, true);

  pumpkinGroundShadow(308, 453, 62, 0.5);
  drawPumpkin(308, 431, 72, 59, 0.04, 0, true);

  pumpkinGroundShadow(397, 477, 58, 0.5);
  drawPumpkin(397, 457, 70, 57, -0.08, 1, true);

  pumpkinGroundShadow(478, 447, 52, 0.48);
  drawPumpkin(478, 427, 64, 53, 0.08, 0, true);

  // Foreground grass blades around the pumpkins.
  for (let i = 0; i < 1250; i++) {
    const x = rnd() * 512;
    const y = 425 + rnd() * 88;
    const s = 4 + (y - 425) / 87;
    const light = rnd() > 0.7;
    grassBlade(
      x, y,
      5 + rnd() * s * 2.2,
      light ? `rgba(91,78,32,${0.35 + rnd() * 0.4})` : `rgba(42,46,25,${0.35 + rnd() * 0.5})`,
      (rnd() - 0.5) * s * 5
    );
  }

  // Scattered pumpkin leaves.
  function leaf(x, y, r, angle, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-r, 0);
    ctx.quadraticCurveTo(0, -r * 0.55, r, 0);
    ctx.quadraticCurveTo(0, r * 0.55, -r, 0);
    ctx.fill();
    ctx.strokeStyle = "rgba(48,51,24,.55)";
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(-r, 0);
    ctx.lineTo(r, 0);
    ctx.stroke();
    ctx.restore();
  }

  [[78,413,7,1.6],[176,463,8,-0.5],[342,397,7,2.2],[431,468,8,-1.1],[277,419,6,1.5],[88,483,7,-2.3]]
    .forEach((v, i) => leaf(v[0], v[1], v[2], v[3], i % 2 ? "#614624" : "#705229"));

  // Subtle vignette.
  const vignette = ctx.createRadialGradient(256, 246, 180, 256, 256, 370);
  vignette.addColorStop(0, "rgba(28,22,14,0)");
  vignette.addColorStop(0.72, "rgba(28,22,14,.025)");
  vignette.addColorStop(1, "rgba(22,19,13,.32)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  // Fine film grain.
  const grain = document.createElement("canvas");
  grain.width = 256;
  grain.height = 256;
  const gc = grain.getContext("2d");
  const image = gc.createImageData(256, 256);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = Math.floor(rnd() * 255);
    image.data[i] = v;
    image.data[i + 1] = v;
    image.data[i + 2] = v;
    image.data[i + 3] = Math.floor(rnd() * 18);
  }
  gc.putImageData(image, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  ctx.globalAlpha = 0.34;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(grain, 0, 0, 512, 512);
  ctx.restore();

  await new Promise(resolve => requestAnimationFrame(resolve));
}