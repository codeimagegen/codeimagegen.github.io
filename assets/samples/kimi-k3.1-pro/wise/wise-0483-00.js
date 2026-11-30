async function render(stage) {
  const W = 512, H = 512, DPR = 2;
  stage.innerHTML = "";
  const canvas = document.createElement("canvas");
  canvas.width = W * DPR;
  canvas.height = H * DPR;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "A quiet wheat field in late autumn beneath a cloudy sky");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(DPR, DPR);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 918273645;
  function rnd() {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  const rr = (a, b) => a + (b - a) * rnd();
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = t => t * t * (3 - 2 * t);

  function hash(x, y) {
    const n = Math.sin(x * 127.1 + y * 311.7 + 19.19) * 43758.5453123;
    return n - Math.floor(n);
  }
  function noise(x, y) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = smooth(x - ix), fy = smooth(y - iy);
    const a = hash(ix, iy), b = hash(ix + 1, iy);
    const c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
    return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
  }
  function fbm(x, y) {
    let value = 0, amplitude = 0.54, total = 0;
    for (let i = 0; i < 5; i++) {
      value += noise(x, y) * amplitude;
      total += amplitude;
      x = x * 2.03 + 7.1;
      y = y * 2.01 - 3.8;
      amplitude *= 0.5;
    }
    return value / total;
  }

  const sky = document.createElement("canvas");
  sky.width = 512;
  sky.height = 274;
  const sc = sky.getContext("2d");
  const image = sc.createImageData(512, 274);
  const pixels = image.data;

  for (let y = 0; y < 274; y++) {
    const t = y / 273;
    const mix = clamp(t * 1.12, 0, 1);
    const top = [102, 118, 129];
    const bottom = [216, 202, 174];
    for (let x = 0; x < 512; x++) {
      const broad = fbm(x * 0.007, y * 0.010);
      const detail = fbm(x * 0.025 + 18, y * 0.028 - 6);
      const n = broad * 0.79 + detail * 0.21;
      let shade = (n - 0.5) * 94;
      shade -= Math.max(0, 0.49 - n) * 48;
      shade *= 1 - Math.pow(t, 4) * 0.7;

      const dx = x - 378, dy = y - 151;
      const glow = Math.exp(-(dx * dx / 12500 + dy * dy / 6500));
      const horizon = Math.pow(t, 5);
      const i = (y * 512 + x) * 4;

      pixels[i] = clamp(top[0] * (1 - mix) + bottom[0] * mix + shade + glow * 32 + horizon * 5, 0, 255);
      pixels[i + 1] = clamp(top[1] * (1 - mix) + bottom[1] * mix + shade + glow * 23 + horizon * 2, 0, 255);
      pixels[i + 2] = clamp(top[2] * (1 - mix) + bottom[2] * mix + shade * 0.88 + glow * 8, 0, 255);
      pixels[i + 3] = 255;
    }
  }
  sc.putImageData(image, 0, 0);
  ctx.drawImage(sky, 0, 0, 512, 274);

  let glow = ctx.createRadialGradient(378, 151, 2, 378, 151, 126);
  glow.addColorStop(0, "rgba(255,229,178,0.22)");
  glow.addColorStop(0.3, "rgba(248,218,172,0.10)");
  glow.addColorStop(1, "rgba(245,214,170,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(235, 25, 277, 249);

  ctx.fillStyle = "rgba(102,113,108,0.57)";
  ctx.beginPath();
  ctx.moveTo(-10, 250);
  ctx.bezierCurveTo(38, 235, 83, 241, 126, 232);
  ctx.bezierCurveTo(174, 222, 213, 241, 260, 232);
  ctx.bezierCurveTo(310, 222, 353, 231, 395, 225);
  ctx.bezierCurveTo(444, 218, 480, 231, 522, 224);
  ctx.lineTo(522, 274);
  ctx.lineTo(-10, 274);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(84,94,76,0.67)";
  ctx.beginPath();
  ctx.moveTo(-10, 254);
  ctx.bezierCurveTo(47, 246, 87, 249, 139, 242);
  ctx.bezierCurveTo(205, 235, 245, 251, 299, 242);
  ctx.bezierCurveTo(359, 231, 411, 246, 522, 235);
  ctx.lineTo(522, 276);
  ctx.lineTo(-10, 276);
  ctx.closePath();
  ctx.fill();

  const ground = ctx.createLinearGradient(0, 241, 0, 512);
  ground.addColorStop(0, "#b2a67d");
  ground.addColorStop(0.16, "#a39264");
  ground.addColorStop(0.48, "#8a7348");
  ground.addColorStop(0.78, "#715c3d");
  ground.addColorStop(1, "#514734");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 242, 512, 270);

  ctx.fillStyle = "rgba(70,75,58,0.18)";
  ctx.beginPath();
  ctx.moveTo(0, 277);
  ctx.bezierCurveTo(104, 256, 177, 284, 267, 263);
  ctx.bezierCurveTo(354, 243, 430, 269, 512, 250);
  ctx.lineTo(512, 279);
  ctx.bezierCurveTo(407, 294, 302, 274, 214, 294);
  ctx.bezierCurveTo(122, 312, 60, 278, 0, 301);
  ctx.closePath();
  ctx.fill();

  const treeColors = ["#515a49", "#5e614a", "#69664a", "#706348", "#765d40", "#596052"];
  for (let i = 0; i < 104; i++) {
    const x = rr(-12, 524);
    const y = rr(242, 251);
    const h = rr(6, 23);
    const color = treeColors[Math.floor(rnd() * treeColors.length)];
    ctx.globalAlpha = rr(0.38, 0.7);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = rr(0.5, 1.2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rr(-1, 1), y - h * 0.75);
    ctx.stroke();
    const blobs = 4 + Math.floor(rnd() * 5);
    for (let j = 0; j < blobs; j++) {
      ctx.beginPath();
      ctx.ellipse(
        x + rr(-h * 0.27, h * 0.27),
        y - h * rr(0.43, 0.94),
        h * rr(0.13, 0.29),
        h * rr(0.12, 0.25),
        rr(-0.4, 0.4),
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  let haze = ctx.createLinearGradient(0, 221, 0, 275);
  haze.addColorStop(0, "rgba(220,211,187,0)");
  haze.addColorStop(0.55, "rgba(220,211,187,0.24)");
  haze.addColorStop(1, "rgba(220,211,187,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 218, 512, 62);

  function bareTree(x, y, h, color, leafColor, leafiness) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = leafColor;
    ctx.globalAlpha = 0.78;

    function branch(bx, by, length, angle, width, depth) {
      const ex = bx + Math.cos(angle) * length;
      const ey = by + Math.sin(angle) * length;
      const bend = rr(-0.12, 0.12) * length;
      ctx.lineWidth = Math.max(0.25, width);
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(
        (bx + ex) * 0.5 + Math.cos(angle + Math.PI / 2) * bend,
        (by + ey) * 0.5 + Math.sin(angle + Math.PI / 2) * bend,
        ex,
        ey
      );
      ctx.stroke();

      if (depth <= 0) {
        if (rnd() < leafiness) {
          ctx.globalAlpha = rr(0.35, 0.72);
          ctx.beginPath();
          ctx.ellipse(ex + rr(-2, 2), ey + rr(-1, 2), rr(0.8, 2), rr(0.6, 1.6), rnd() * 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 0.78;
        }
        return;
      }

      const children = depth > 3 && rnd() < 0.28 ? 3 : 2;
      for (let i = 0; i < children; i++) {
        const spread = children === 3 ? (i - 1) * 0.48 : (i ? 1 : -1) * rr(0.3, 0.58);
        branch(
          ex,
          ey,
          length * rr(0.61, 0.75),
          angle + spread + rr(-0.13, 0.13),
          width * 0.65,
          depth - 1
        );
      }
    }

    branch(x, y, h * 0.29, -Math.PI / 2 + rr(-0.035, 0.035), h * 0.026, 5);
    ctx.restore();
  }

  bareTree(83, 253, 67, "#4d4c3e", "#8c6540", 0.32);
  bareTree(448, 248, 43, "#565144", "#95683c", 0.68);
  bareTree(475, 249, 30, "#5b5748", "#7d6540", 0.24);

  const vanishingX = 276, horizonY = 246;
  function furrowX(bottomX, y, curve) {
    const t = clamp((y - horizonY) / (512 - horizonY), 0, 1);
    return vanishingX + (bottomX - vanishingX) * Math.pow(t, 1.18) +
      Math.sin(t * Math.PI) * curve;
  }

  for (let i = -2; i < 17; i++) {
    const bx = i * 38 + rr(-8, 8);
    const curve = rr(-20, 20);
    for (let y = 249; y < 512; y += 5) {
      const t = (y - horizonY) / (512 - horizonY);
      ctx.strokeStyle = "rgba(54,46,31," + (0.025 + t * 0.085) + ")";
      ctx.lineWidth = 0.25 + t * 3.8;
      ctx.beginPath();
      ctx.moveTo(furrowX(bx, y, curve), y);
      ctx.lineTo(furrowX(bx, y + 6, curve), y + 6);
      ctx.stroke();

      ctx.strokeStyle = "rgba(211,185,123," + (0.018 + t * 0.04) + ")";
      ctx.lineWidth = 0.2 + t * 1.3;
      ctx.beginPath();
      ctx.moveTo(furrowX(bx + 4, y, curve), y);
      ctx.lineTo(furrowX(bx + 4, y + 6, curve), y + 6);
      ctx.stroke();
    }
  }

  for (const bx of [337, 373]) {
    for (let y = 253; y < 512; y += 4) {
      const t = (y - horizonY) / (512 - horizonY);
      ctx.strokeStyle = "rgba(48,43,31," + (0.025 + 0.1 * t) + ")";
      ctx.lineWidth = 0.35 + t * 5.5;
      ctx.beginPath();
      ctx.moveTo(furrowX(bx, y, -13), y);
      ctx.lineTo(furrowX(bx, y + 5, -13), y + 5);
      ctx.stroke();
    }
  }

  for (let i = 0; i < 2300; i++) {
    const y = rr(248, 512);
    const t = (y - 248) / 264;
    const x = rr(-10, 522);
    const len = rr(0.5, 1.5 + t * 5);
    ctx.globalAlpha = rr(0.05, 0.17);
    ctx.strokeStyle = rnd() < 0.52 ? "#ddc58c" : "#493f2d";
    ctx.lineWidth = rr(0.2, 0.65 + t * 0.4);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + rr(-0.5, 0.5));
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const stalks = [];
  for (let i = 0; i < 3550; i++) {
    const t = Math.pow(rnd(), 1.5);
    const y = 247 + t * 281;
    const h = (2.6 + 119 * Math.pow(t, 1.28)) * rr(0.58, 1.24);
    stalks.push({
      x: rr(-45, 557),
      y,
      h,
      t,
      lean: h * rr(-0.13, 0.22),
      a: rr(0.43, 0.91),
      c: Math.floor(rnd() * 6),
      broken: rnd() < 0.105,
      headScale: rr(0.78, 1.18)
    });
  }
  for (let i = 0; i < 230; i++) {
    const t = rr(0.57, 1.08);
    const h = (15 + 120 * Math.pow(t, 1.25)) * rr(0.72, 1.24);
    stalks.push({
      x: rr(-45, 557),
      y: 247 + t * 266,
      h,
      t,
      lean: h * rr(-0.16, 0.24),
      a: rr(0.62, 0.96),
      c: Math.floor(rnd() * 6),
      broken: rnd() < 0.08,
      headScale: rr(0.82, 1.2)
    });
  }
  stalks.sort((a, b) => a.y - b.y);

  const stems = ["#5e5137", "#705e3a", "#827044", "#968052", "#aa935e", "#bdA671"];
  const heads = [
    ["#8d784d", "#b09965"],
    ["#9a8352", "#c0a671"],
    ["#aa915a", "#c9b27b"],
    ["#b29b65", "#d0ba84"],
    ["#bda773", "#d8c18d"],
    ["#c8b27e", "#dec998"]
  ];

  function drawWheat(s) {
    const headLength = clamp(s.h * 0.235 * s.headScale, 1.1, 29);
    const hx = s.x + s.lean;
    const hy = s.y - s.h;
    const width = clamp(s.h * 0.0105, 0.22, 1.15);
    const atmospheric = clamp((s.y - 247) / 75, 0, 1);

    ctx.save();
    ctx.globalAlpha = s.a * (0.54 + atmospheric * 0.46);
    ctx.strokeStyle = stems[s.c];
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.quadraticCurveTo(
      s.x + s.lean * 0.2 - s.h * 0.018,
      s.y - s.h * 0.55,
      hx,
      hy
    );
    ctx.stroke();

    if (s.broken) {
      if (s.h > 35) {
        ctx.lineWidth = width * 0.65;
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(hx + s.lean * 0.16 + 2, hy + 3);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    if (s.h < 11) {
      ctx.strokeStyle = heads[s.c][0];
      ctx.lineWidth = Math.max(0.45, width * 1.8);
      ctx.beginPath();
      ctx.moveTo(hx, hy + 1);
      ctx.lineTo(hx + s.lean * 0.025, hy - headLength);
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (s.h > 47) {
      ctx.globalAlpha *= 0.48;
      ctx.strokeStyle = "#e0ca91";
      ctx.lineWidth = Math.max(0.22, width * 0.3);
      ctx.beginPath();
      ctx.moveTo(s.x + width * 0.4, s.y);
      ctx.quadraticCurveTo(
        s.x + s.lean * 0.2,
        s.y - s.h * 0.55,
        hx + width * 0.25,
        hy
      );
      ctx.stroke();
      ctx.globalAlpha /= 0.48;
    }

    ctx.translate(hx, hy);
    ctx.rotate(Math.atan2(s.lean, s.h) * 0.72);

    const nodes = clamp(Math.floor(headLength / 2.55), 3, 9);
    const headWidth = clamp(headLength * 0.18, 0.55, 4.8);

    if (headLength > 5) {
      ctx.strokeStyle = "rgba(222,204,153,0.61)";
      ctx.lineWidth = clamp(headLength * 0.014, 0.22, 0.42);
      ctx.beginPath();
      for (let j = 0; j < nodes; j++) {
        const yy = -headLength * (j + 0.25) / nodes;
        for (const side of [-1, 1]) {
          if (rnd() < 0.09) continue;
          const awn = headLength * rr(0.3, 0.63);
          ctx.moveTo(side * headWidth * 0.32, yy);
          ctx.lineTo(
            side * (headWidth * rr(0.9, 1.55) + awn * 0.18),
            yy - awn
          );
        }
      }
      ctx.moveTo(0, -headLength * 0.85);
      ctx.lineTo(rr(-1, 1), -headLength * 1.48);
      ctx.stroke();
    }

    ctx.strokeStyle = heads[s.c][0];
    ctx.lineWidth = Math.max(0.35, width * 0.7);
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(0, -headLength);
    ctx.stroke();

    for (let j = 0; j < nodes; j++) {
      const yy = -headLength * (j + 0.18) / nodes;
      const taper = 1 - Math.pow(j / nodes, 2) * 0.47;
      for (const side of [-1, 1]) {
        if (rnd() < 0.055) continue;
        ctx.fillStyle = heads[s.c][(j + (side > 0 ? 1 : 0)) % 2];
        ctx.beginPath();
        ctx.ellipse(
          side * headWidth * 0.37 * taper,
          yy,
          Math.max(0.25, headWidth * 0.46 * taper),
          Math.max(0.45, headLength / nodes * 0.57),
          side * 0.48,
          0,
          Math.PI * 2
        );
        ctx.fill();

        if (s.h > 72 && side > 0) {
          ctx.fillStyle = "rgba(239,220,166,0.34)";
          ctx.beginPath();
          ctx.ellipse(
            side * headWidth * 0.5 * taper,
            yy - 0.35,
            Math.max(0.12, headWidth * 0.16),
            Math.max(0.25, headLength / nodes * 0.31),
            side * 0.48,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  for (const stalk of stalks) drawWheat(stalk);

  haze = ctx.createLinearGradient(0, 243, 0, 283);
  haze.addColorStop(0, "rgba(218,204,169,0.17)");
  haze.addColorStop(0.45, "rgba(218,204,169,0.07)");
  haze.addColorStop(1, "rgba(218,204,169,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 242, 512, 45);

  ctx.save();
  for (let i = 0; i < 22; i++) {
    const x = rr(-20, 532);
    const y = rr(493, 535);
    const h = rr(45, 130);
    const bend = rr(-32, 31);
    ctx.globalAlpha = rr(0.28, 0.58);
    ctx.strokeStyle = rnd() < 0.5 ? "#413b2e" : "#756142";
    ctx.lineWidth = rr(0.55, 1.2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - bend * 0.1, y - h * 0.4, x + bend * 0.45, y - h * 0.8, x + bend, y - h);
    ctx.stroke();
    if (rnd() < 0.55) {
      ctx.fillStyle = "#685239";
      for (let j = 0; j < 4; j++) {
        ctx.beginPath();
        ctx.ellipse(x + bend + rr(-2, 2), y - h + j * 3, rr(0.8, 1.6), rr(1.5, 2.8), rr(-0.5, 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = "rgba(55,61,59,0.58)";
  ctx.lineWidth = 0.8;
  const birds = [[142, 119, 2.2], [153, 114, 1.7], [165, 122, 1.4], [132, 126, 1.2]];
  for (const [x, y, s] of birds) {
    ctx.beginPath();
    ctx.moveTo(x - 2.4 * s, y);
    ctx.quadraticCurveTo(x - 1.1 * s, y - 1.3 * s, x, y);
    ctx.quadraticCurveTo(x + 1.1 * s, y - 1.1 * s, x + 2.4 * s, y + 0.2 * s);
    ctx.stroke();
  }
  ctx.restore();

  const warmLight = ctx.createRadialGradient(430, 245, 20, 410, 300, 340);
  warmLight.addColorStop(0, "rgba(245,209,142,0.065)");
  warmLight.addColorStop(1, "rgba(245,209,142,0)");
  ctx.fillStyle = warmLight;
  ctx.fillRect(0, 180, 512, 332);

  const grain = document.createElement("canvas");
  grain.width = 512;
  grain.height = 512;
  const gc = grain.getContext("2d");
  const gi = gc.createImageData(512, 512);
  for (let i = 0; i < gi.data.length; i += 4) {
    const v = Math.floor(rr(70, 186));
    gi.data[i] = v;
    gi.data[i + 1] = v;
    gi.data[i + 2] = v;
    gi.data[i + 3] = 255;
  }
  gc.putImageData(gi, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  ctx.globalAlpha = 0.075;
  ctx.drawImage(grain, 0, 0, 512, 512);
  ctx.restore();

  const vignette = ctx.createRadialGradient(265, 238, 145, 256, 256, 385);
  vignette.addColorStop(0, "rgba(24,27,25,0)");
  vignette.addColorStop(0.7, "rgba(24,27,25,0.035)");
  vignette.addColorStop(1, "rgba(20,24,23,0.25)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}