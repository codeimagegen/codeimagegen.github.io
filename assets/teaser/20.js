async function render(stage) {
  const W = 1024, H = 1024;
  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const range = (a, b) => a + (b - a) * rand();

  function polygon(points, fill, stroke, width = 1) {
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

  function ridge(yBase, amplitude, segments, color, haze, snowLine, sunSide) {
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const x = i * W / segments;
      const n =
        Math.sin(i * 0.47) * 0.28 +
        Math.sin(i * 0.19 + 1.7) * 0.38 +
        Math.sin(i * 0.73 + 0.4) * 0.18 +
        range(-1, 1) * 0.35;
      pts.push([x, yBase - amplitude * (0.55 + 0.45 * n)]);
    }
    pts.push([W, H]);
    pts.push([0, H]);
    polygon(pts, color);

    // Snow caps on sharp summits
    if (snowLine) {
      for (let i = 2; i < segments - 1; i++) {
        const p = pts[i];
        const left = pts[i - 1], right = pts[i + 1];
        const isPeak = p[1] < Math.min(left[1], right[1]);
        if (isPeak && p[1] < snowLine) {
          const spread = 18 + range(5, 25);
          const snow = [
            [p[0] - spread, p[1] + range(7, 14)],
            [p[0] - spread * 0.45, p[1] + range(2, 7)],
            p,
            [p[0] + spread * 0.55, p[1] + range(3, 10)],
            [p[0] + spread, p[1] + range(8, 16)]
          ];
          polygon(snow, "rgba(246,242,226," + (0.65 + haze * 0.3) + ")");
        }
      }
    }

    // Sunlit faces and long shadowed faces
    for (let i = 1; i < segments - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const rising = b[1] < a[1];
      if (rising === sunSide) {
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.lineTo(b[0] + 28, b[1] + range(18, 42));
        ctx.lineTo(a[0] + 8, a[1] + range(16, 35));
        ctx.closePath();
        ctx.fillStyle = "rgba(224,164,91," + range(0.08, 0.22) + ")";
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.lineTo(b[0] - 18, b[1] + range(12, 30));
        ctx.lineTo(a[0] - 8, a[1] + range(10, 25));
        ctx.closePath();
        ctx.fillStyle = "rgba(22,42,52," + range(0.08, 0.22) + ")";
        ctx.fill();
      }
    }

    // Distant atmospheric veiling
    if (haze > 0.15) {
      ctx.fillStyle = "rgba(224,190,151," + haze * 0.18 + ")";
      ctx.fillRect(0, 0, W, H);
    }
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 620);
  sky.addColorStop(0, "#557b9c");
  sky.addColorStop(0.32, "#8caabd");
  sky.addColorStop(0.62, "#d8b18a");
  sky.addColorStop(0.82, "#f0c27b");
  sky.addColorStop(1, "#e5a85f");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Sun glow
  const sunGlow = ctx.createRadialGradient(790, 278, 4, 790, 278, 230);
  sunGlow.addColorStop(0, "rgba(255,246,194,0.95)");
  sunGlow.addColorStop(0.12, "rgba(255,224,145,0.62)");
  sunGlow.addColorStop(0.45, "rgba(255,190,105,0.2)");
  sunGlow.addColorStop(1, "rgba(255,180,90,0)");
  ctx.fillStyle = sunGlow;
  ctx.fillRect(540, 30, 500, 490);

  // Fine high clouds
  ctx.globalAlpha = 0.22;
  for (let i = 0; i < 22; i++) {
    const x = range(-80, 950), y = range(70, 285);
    ctx.beginPath();
    ctx.ellipse(x, y, range(35, 120), range(2, 8), range(-0.15, 0.15), 0, Math.PI * 2);
    ctx.fillStyle = i % 2 ? "#f5d7b2" : "#dce2df";
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Farthest mountain range
  ridge(445, 125, 42, "rgba(111,132,145,0.72)", 0.65, 365, false);
  ridge(478, 105, 38, "rgba(88,116,130,0.82)", 0.48, 405, true);

  // Cloud bands between peaks
  function cloudBand(y, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    for (let i = 0; i < 18; i++) {
      const x = i * 68 + range(-25, 20);
      const yy = y + Math.sin(i * 0.8) * 14 + range(-8, 8);
      ctx.beginPath();
      ctx.ellipse(x, yy, range(55, 105), range(10, 24), range(-0.08, 0.08), 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? "#f0d3ac" : "#d9d2c2";
      ctx.fill();
    }
    ctx.restore();
  }
  cloudBand(438, 0.55);
  cloudBand(505, 0.42);

  // Middle mountain masses
  ridge(555, 170, 34, "#536d72", 0.22, 468, true);
  ridge(590, 145, 30, "#405e5d", 0.15, 510, false);

  // Secondary cloud wisps
  ctx.globalAlpha = 0.3;
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.ellipse(range(-30, 1000), range(520, 585), range(50, 140), range(5, 14), 0, 0, Math.PI * 2);
    ctx.fillStyle = "#ead8bd";
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Valley floor
  const valley = ctx.createLinearGradient(0, 570, 0, H);
  valley.addColorStop(0, "#334f4d");
  valley.addColorStop(0.42, "#263f3b");
  valley.addColorStop(1, "#182e2c");
  polygon([[0, 570], [210, 548], [390, 580], [555, 555], [760, 535], [1024, 570], [1024, 1024], [0, 1024]], valley);

  // Foreground mountain slopes
  ridge(690, 190, 28, "#294b48", 0.04, 625, true);
  ridge(755, 160, 24, "#203e3d", 0.02, 690, false);

  // Pine forest layers
  function drawPine(x, y, s, color, lit) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - s * 1.55);
    ctx.lineTo(x - s * 0.42, y - s * 0.72);
    ctx.lineTo(x - s * 0.18, y - s * 0.72);
    ctx.lineTo(x - s * 0.62, y - s * 0.18);
    ctx.lineTo(x - s * 0.24, y - s * 0.2);
    ctx.lineTo(x - s * 0.72, y + s * 0.42);
    ctx.lineTo(x + s * 0.72, y + s * 0.42);
    ctx.lineTo(x + s * 0.24, y - s * 0.2);
    ctx.lineTo(x + s * 0.62, y - s * 0.18);
    ctx.lineTo(x + s * 0.18, y - s * 0.72);
    ctx.lineTo(x + s * 0.42, y - s * 0.72);
    ctx.closePath();
    ctx.fill();
    if (lit) {
      ctx.fillStyle = "rgba(218,157,76,0.28)";
      ctx.beginPath();
      ctx.moveTo(x, y - s * 1.5);
      ctx.lineTo(x + s * 0.35, y - s * 0.55);
      ctx.lineTo(x + s * 0.55, y + s * 0.25);
      ctx.lineTo(x, y - s * 0.08);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Thousands of tiny trees across slopes
  for (let i = 0; i < 1800; i++) {
    const y = range(535, 920);
    const perspective = (y - 500) / 420;
    const x = range(-20, W + 20);
    const s = range(1.2, 2.2) + perspective * range(2, 7);
    const dark = rand() < 0.62;
    const color = dark
      ? `rgba(${Math.floor(range(17, 38))},${Math.floor(range(48, 75))},${Math.floor(range(53, 68))},${range(0.55, 0.95)})`
      : `rgba(${Math.floor(range(54, 83))},${Math.floor(range(78, 104))},${Math.floor(range(72, 82))},${range(0.45, 0.85)})`;
    drawPine(x, y, s, color, rand() < 0.22 && x > 520);
  }

  // River valley winding toward horizon
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(520, 555);
  ctx.bezierCurveTo(505, 610, 655, 635, 600, 690);
  ctx.bezierCurveTo(555, 738, 430, 765, 468, 820);
  ctx.bezierCurveTo(505, 875, 665, 910, 645, 1024);
  ctx.lineTo(850, 1024);
  ctx.bezierCurveTo(810, 925, 665, 875, 620, 820);
  ctx.bezierCurveTo(575, 765, 700, 728, 720, 685);
  ctx.bezierCurveTo(745, 633, 590, 610, 560, 555);
  ctx.closePath();
  const river = ctx.createLinearGradient(0, 550, 0, 1024);
  river.addColorStop(0, "rgba(190,177,143,0.65)");
  river.addColorStop(0.35, "rgba(112,145,139,0.82)");
  river.addColorStop(0.7, "rgba(61,112,119,0.92)");
  river.addColorStop(1, "rgba(34,83,96,0.98)");
  ctx.fillStyle = river;
  ctx.fill();
  ctx.clip();

  // River reflections
  for (let i = 0; i < 170; i++) {
    const y = range(575, 1020);
    const t = (y - 560) / 464;
    const center = 535 + Math.sin(y * 0.018) * 70 + t * 80;
    const width = 8 + t * range(25, 110);
    ctx.beginPath();
    ctx.moveTo(center - width, y);
    ctx.lineTo(center + width, y + range(-1, 2));
    ctx.strokeStyle = rand() < 0.35
      ? `rgba(255,194,105,${range(0.08, 0.35)})`
      : `rgba(185,218,207,${range(0.06, 0.28)})`;
    ctx.lineWidth = range(0.5, 2.5);
    ctx.stroke();
  }
  ctx.restore();

  // River banks
  ctx.beginPath();
  ctx.moveTo(520, 555);
  ctx.bezierCurveTo(505, 610, 655, 635, 600, 690);
  ctx.bezierCurveTo(555, 738, 430, 765, 468, 820);
  ctx.bezierCurveTo(505, 875, 665, 910, 645, 1024);
  ctx.strokeStyle = "rgba(202,153,83,0.45)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(560, 555);
  ctx.bezierCurveTo(590, 610, 745, 633, 720, 685);
  ctx.bezierCurveTo(700, 728, 575, 765, 620, 820);
  ctx.bezierCurveTo(665, 875, 810, 925, 850, 1024);
  ctx.strokeStyle = "rgba(11,38,39,0.65)";
  ctx.lineWidth = 4;
  ctx.stroke();

  // Foreground tree silhouettes
  for (let i = 0; i < 90; i++) {
    const side = rand() < 0.5;
    const x = side ? range(-10, 330) : range(770, 1034);
    const y = range(760, 1030);
    const s = range(7, 22) * ((y - 700) / 330 + 0.5);
    drawPine(x, y, s, rand() < 0.75 ? "#102a2b" : "#1b3937", false);
  }

  // Golden-hour atmospheric wash
  const warm = ctx.createLinearGradient(0, 0, W, H);
  warm.addColorStop(0, "rgba(255,174,79,0.08)");
  warm.addColorStop(0.55, "rgba(255,181,88,0.025)");
  warm.addColorStop(1, "rgba(20,38,42,0.1)");
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, W, H);

  // Subtle film grain
  ctx.globalAlpha = 0.055;
  for (let i = 0; i < 9000; i++) {
    const x = rand() * W, y = rand() * H;
    ctx.fillStyle = rand() > 0.5 ? "#fff1c7" : "#102b31";
    ctx.fillRect(x, y, 1, 1);
  }
  ctx.globalAlpha = 1;
}