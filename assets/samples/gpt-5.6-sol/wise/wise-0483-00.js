async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    background: "#9b8d6e"
  });

  const canvas = document.createElement("canvas");
  const size = 512;
  const dpr = 2;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  Object.assign(canvas.style, {
    width: "100%",
    height: "100%",
    display: "block"
  });
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 746291;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const rand = (a, b) => a + (b - a) * random();

  const horizon = 224;

  // Cool, overcast late-autumn sky.
  const sky = ctx.createLinearGradient(0, 0, 0, horizon + 20);
  sky.addColorStop(0, "#7c8990");
  sky.addColorStop(0.38, "#98a0a0");
  sky.addColorStop(0.72, "#b7b4aa");
  sky.addColorStop(1, "#d0c3a9");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, size, horizon + 28);

  const cloudLayer = document.createElement("canvas");
  cloudLayer.width = size * dpr;
  cloudLayer.height = (horizon + 40) * dpr;
  const cc = cloudLayer.getContext("2d");
  cc.scale(dpr, dpr);
  cc.filter = "blur(13px)";

  function cloud(x, y, w, h, color, alpha) {
    cc.save();
    cc.globalAlpha = alpha;
    cc.fillStyle = color;
    for (let i = 0; i < 12; i++) {
      const ox = rand(-w * 0.42, w * 0.42);
      const oy = rand(-h * 0.28, h * 0.28);
      cc.beginPath();
      cc.ellipse(
        x + ox,
        y + oy,
        rand(w * 0.22, w * 0.55),
        rand(h * 0.3, h * 0.75),
        rand(-0.25, 0.25),
        0,
        Math.PI * 2
      );
      cc.fill();
    }
    cc.restore();
  }

  cloud(98, 42, 170, 45, "#56646c", 0.45);
  cloud(362, 63, 210, 52, "#647177", 0.42);
  cloud(230, 126, 250, 55, "#d0d0c9", 0.3);
  cloud(480, 153, 135, 38, "#d9d1c1", 0.35);
  cloud(42, 171, 145, 35, "#c5c2b8", 0.28);
  ctx.drawImage(cloudLayer, 0, 0, size, horizon + 40);

  // Thin breaks in the cloud cover.
  ctx.save();
  ctx.globalAlpha = 0.15;
  for (let i = 0; i < 34; i++) {
    const y = rand(20, 190);
    const g = ctx.createLinearGradient(0, y, 0, y + 4);
    g.addColorStop(0, "rgba(240,239,225,0)");
    g.addColorStop(0.5, "rgba(240,239,225,.9)");
    g.addColorStop(1, "rgba(240,239,225,0)");
    ctx.fillStyle = g;
    ctx.fillRect(rand(-40, 470), y, rand(35, 150), rand(0.5, 2.2));
  }
  ctx.restore();

  // Distant haze along the horizon.
  const haze = ctx.createLinearGradient(0, 184, 0, 245);
  haze.addColorStop(0, "rgba(218,207,187,0)");
  haze.addColorStop(0.65, "rgba(210,195,169,.45)");
  haze.addColorStop(1, "rgba(177,157,124,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 180, size, 68);

  // Far-off hedges and bare deciduous trees.
  ctx.save();
  ctx.fillStyle = "#4e4c3e";
  ctx.globalAlpha = 0.8;
  ctx.beginPath();
  ctx.moveTo(0, horizon + 6);
  for (let x = 0; x <= size; x += 4) {
    const y = horizon - rand(1, 8) - Math.sin(x * 0.067) * 2;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(size, horizon + 14);
  ctx.lineTo(0, horizon + 14);
  ctx.closePath();
  ctx.fill();

  function distantTree(x, base, height, spread) {
    ctx.strokeStyle = "rgba(55,55,47,.75)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.quadraticCurveTo(x + rand(-2, 2), base - height * 0.55, x + rand(-2, 2), base - height);
    ctx.stroke();

    for (let i = 0; i < 8; i++) {
      const sy = base - rand(height * 0.35, height * 0.78);
      const side = random() < 0.5 ? -1 : 1;
      const ex = x + side * rand(spread * 0.35, spread);
      const ey = sy - rand(4, height * 0.35);
      ctx.lineWidth = rand(0.35, 0.75);
      ctx.beginPath();
      ctx.moveTo(x + rand(-1, 1), sy);
      ctx.quadraticCurveTo((x + ex) / 2, sy - rand(1, 5), ex, ey);
      ctx.stroke();
    }
  }

  for (let x = 12; x < size; x += rand(14, 29)) {
    distantTree(x, horizon + 3, rand(14, 31), rand(7, 17));
  }
  ctx.restore();

  // Field base.
  const field = ctx.createLinearGradient(0, horizon, 0, size);
  field.addColorStop(0, "#98865f");
  field.addColorStop(0.2, "#a78d5b");
  field.addColorStop(0.55, "#957344");
  field.addColorStop(1, "#76532e");
  ctx.fillStyle = field;
  ctx.fillRect(0, horizon, size, size - horizon);

  // Perspective bands and flattened areas.
  ctx.save();
  for (let i = 0; i < 45; i++) {
    const y = horizon + Math.pow(random(), 1.75) * (size - horizon);
    const alpha = rand(0.025, 0.12);
    ctx.strokeStyle = random() < 0.5
      ? `rgba(230,198,128,${alpha})`
      : `rgba(62,48,30,${alpha})`;
    ctx.lineWidth = rand(0.4, 3.5) * (0.25 + (y - horizon) / (size - horizon));
    ctx.beginPath();
    ctx.moveTo(rand(-50, 40), y);
    ctx.bezierCurveTo(150, y + rand(-4, 4), 350, y + rand(-5, 5), rand(480, 570), y + rand(-2, 3));
    ctx.stroke();
  }

  const vanishingX = 292;
  for (let i = 0; i < 18; i++) {
    const x = rand(-180, 700);
    ctx.strokeStyle = `rgba(74,52,28,${rand(0.025, 0.09)})`;
    ctx.lineWidth = rand(1, 5);
    ctx.beginPath();
    ctx.moveTo(vanishingX + rand(-40, 40), horizon + 3);
    ctx.lineTo(x, 525);
    ctx.stroke();
  }
  ctx.restore();

  // Fine distant stubble.
  ctx.save();
  for (let i = 0; i < 1350; i++) {
    const y = horizon + Math.pow(random(), 1.55) * 150;
    const depth = (y - horizon) / 288;
    const x = rand(0, size);
    const h = rand(2, 10) * (0.3 + depth);
    const bend = rand(-1.5, 2.5);
    ctx.strokeStyle = random() < 0.7
      ? `rgba(206,174,105,${rand(0.2, 0.62)})`
      : `rgba(78,60,35,${rand(0.12, 0.35)})`;
    ctx.lineWidth = rand(0.25, 0.65);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + bend * 0.3, y - h * 0.55, x + bend, y - h);
    ctx.stroke();
  }
  ctx.restore();

  function kernel(x, y, angle, length, width, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -length * 0.55);
    ctx.quadraticCurveTo(width, -length * 0.1, 0, length * 0.55);
    ctx.quadraticCurveTo(-width, -length * 0.1, 0, -length * 0.55);
    ctx.fill();
    ctx.restore();
  }

  function wheatStalk(x, baseY, height, detail) {
    const depth = (baseY - horizon) / (size - horizon);
    const lean = rand(2, 11) * (random() < 0.16 ? -0.25 : 1);
    const topX = x + lean;
    const topY = baseY - height;
    const stemColor = random() < 0.65 ? "#b99a58" : "#8d703e";
    const headLen = height * rand(0.15, 0.24);
    const headBottomY = topY + headLen;
    const headBottomX = topX - lean * 0.1;

    ctx.strokeStyle = stemColor;
    ctx.globalAlpha = rand(0.62, 0.95);
    ctx.lineWidth = 0.45 + depth * 0.8;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.bezierCurveTo(
      x + lean * 0.08,
      baseY - height * 0.4,
      topX - lean * 0.3,
      topY + headLen * 0.8,
      headBottomX,
      headBottomY
    );
    ctx.stroke();

    const angle = Math.atan2(topY - headBottomY, topX - headBottomX);
    ctx.strokeStyle = random() < 0.5 ? "#c5a45e" : "#9f7d42";
    ctx.lineWidth = 0.5 + depth * 0.45;
    ctx.beginPath();
    ctx.moveTo(headBottomX, headBottomY);
    ctx.lineTo(topX, topY);
    ctx.stroke();

    if (detail) {
      const grains = Math.max(4, Math.round(headLen / rand(3.1, 4.3)));
      for (let j = 0; j < grains; j++) {
        const t = (j + 0.2) / grains;
        const cx = headBottomX + (topX - headBottomX) * t;
        const cy = headBottomY + (topY - headBottomY) * t;
        const side = j % 2 ? 1 : -1;
        const taper = Math.sin(Math.PI * Math.min(0.95, t * 1.08));
        const klen = (2.8 + depth * 3.8) * (0.55 + taper * 0.5);
        const kw = 0.8 + depth * 1.2;
        const ka = angle + side * rand(0.58, 0.94);
        kernel(
          cx,
          cy,
          ka,
          klen,
          kw,
          random() < 0.5 ? "#c5a15a" : "#aa8647",
          rand(0.72, 1)
        );

        ctx.strokeStyle = "rgba(184,149,76,.65)";
        ctx.lineWidth = 0.3 + depth * 0.25;
        const awn = rand(3, 8) * (0.5 + depth);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(
          cx + Math.cos(ka) * awn,
          cy + Math.sin(ka) * awn
        );
        ctx.stroke();
      }
    } else {
      ctx.strokeStyle = "rgba(183,146,76,.65)";
      ctx.lineWidth = 1 + depth;
      ctx.beginPath();
      ctx.moveTo(headBottomX, headBottomY);
      ctx.lineTo(topX, topY);
      ctx.stroke();
    }

    // One or two dry leaves.
    if (depth > 0.35 && random() < 0.6) {
      const ly = baseY - height * rand(0.25, 0.53);
      const lx = x + lean * ((baseY - ly) / height) * 0.6;
      const side = random() < 0.5 ? -1 : 1;
      ctx.strokeStyle = "rgba(133,101,52,.62)";
      ctx.lineWidth = 0.45 + depth * 0.4;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.quadraticCurveTo(lx + side * rand(4, 10), ly + rand(0, 4), lx + side * rand(8, 16), ly + rand(3, 11));
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // Midground wheat.
  const stalks = [];
  for (let i = 0; i < 560; i++) {
    const y = horizon + 35 + Math.pow(random(), 0.76) * (size - horizon - 28);
    const depth = (y - horizon) / (size - horizon);
    stalks.push({
      x: rand(-8, 520),
      y,
      h: rand(16, 36) + depth * rand(26, 74)
    });
  }
  stalks.sort((a, b) => a.y - b.y);
  for (const s of stalks) {
    const depth = (s.y - horizon) / (size - horizon);
    wheatStalk(s.x, s.y, s.h, depth > 0.34 || random() < 0.3);
  }

  // Strong foreground stems crossing the lower frame.
  for (let i = 0; i < 58; i++) {
    const x = rand(-15, 527);
    const base = rand(472, 548);
    const h = rand(76, 155);
    wheatStalk(x, base, h, true);
  }

  // Flecks, broken straw and field texture.
  ctx.save();
  for (let i = 0; i < 1000; i++) {
    const y = rand(horizon + 10, size);
    const depth = (y - horizon) / (size - horizon);
    const x = rand(0, size);
    ctx.strokeStyle = random() < 0.5
      ? `rgba(234,201,126,${rand(0.04, 0.18)})`
      : `rgba(44,33,20,${rand(0.025, 0.11)})`;
    ctx.lineWidth = rand(0.25, 0.8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rand(-5, 8) * depth, y + rand(-1, 3) * depth);
    ctx.stroke();
  }
  ctx.restore();

  // Subtle photographic grain.
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  for (let i = 0; i < 12000; i++) {
    const v = random() < 0.5 ? 255 : 20;
    ctx.fillStyle = `rgba(${v},${v},${v},${rand(0.008, 0.028)})`;
    const p = rand(0.3, 1.1);
    ctx.fillRect(rand(0, size), rand(0, size), p, p);
  }
  ctx.restore();

  // Soft vignette and restrained autumn color grading.
  const vignette = ctx.createRadialGradient(256, 230, 130, 256, 255, 385);
  vignette.addColorStop(0, "rgba(25,20,12,0)");
  vignette.addColorStop(0.7, "rgba(25,20,12,.025)");
  vignette.addColorStop(1, "rgba(20,17,12,.25)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = "rgba(112,82,39,.045)";
  ctx.fillRect(0, 0, size, size);

  await new Promise(resolve => requestAnimationFrame(resolve));
}