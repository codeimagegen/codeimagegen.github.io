async function render(stage) {
  const canvas = document.createElement("canvas");
  const W = 512, H = 512, S = 2;
  canvas.width = W * S;
  canvas.height = H * S;
  canvas.style.cssText = "width:100%;height:100%;display:block;object-fit:cover";
  stage.style.background = "#a49a7e";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(S, S);

  let seed = 17038;
  const rnd = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
    return (seed >>> 0) / 4294967296;
  };
  const range = (a, b) => a + rnd() * (b - a);
  const mix = (a, b, t) => a + (b - a) * t;
  const hash = (x, y) => {
    let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  };
  function noise(x, y) {
    const ix = Math.floor(x), iy = Math.floor(y);
    let a = x - ix, b = y - iy;
    a = a * a * (3 - 2 * a);
    b = b * b * (3 - 2 * b);
    return mix(mix(hash(ix, iy), hash(ix + 1, iy), a),
      mix(hash(ix, iy + 1), hash(ix + 1, iy + 1), a), b);
  }
  function fbm(x, y) {
    return noise(x, y) * .56 + noise(x * 2.04, y * 2.04) * .27 +
      noise(x * 4.2, y * 4.2) * .12 + noise(x * 8.3, y * 8.3) * .05;
  }

  const sky = document.createElement("canvas");
  sky.width = W; sky.height = 230;
  const sc = sky.getContext("2d"), img = sc.createImageData(W, 230);
  for (let y = 0; y < 230; y++) {
    for (let x = 0; x < W; x++) {
      const t = y / 230;
      const cloud = fbm(x / 117 + 5, y / 44 + 13);
      const fine = noise(x / 18, y / 13) - .5;
      const glow = Math.exp(-((x - 102) ** 2 / 24000 + (y - 100) ** 2 / 12000));
      const shade = (cloud - .5) * 52 + fine * 3;
      const i = (y * W + x) * 4;
      img.data[i] = 166 + t * 44 + glow * 21 + shade;
      img.data[i + 1] = 174 + t * 31 + glow * 15 + shade;
      img.data[i + 2] = 177 + t * 16 + glow * 5 + shade;
      img.data[i + 3] = 255;
    }
  }
  sc.putImageData(img, 0, 0);
  ctx.drawImage(sky, 0, 0);

  function horizon(x) {
    return 205 + 3.4 * Math.sin(x / 80) + 2 * Math.sin(x / 37 + 2);
  }

  ctx.fillStyle = "#969789";
  ctx.beginPath();
  ctx.moveTo(0, 210);
  for (let x = 0; x <= 512; x += 2)
    ctx.lineTo(x, 194 + Math.sin(x / 85) * 3 + Math.sin(x / 34) * 2);
  ctx.lineTo(512, 235); ctx.lineTo(0, 235); ctx.fill();

  for (let i = 0; i < 380; i++) {
    const x = range(-5, 517);
    const y = horizon(x) - range(1, 7);
    const height = range(3, 17) * (.5 + .5 * noise(x / 36, 6));
    ctx.fillStyle = `rgba(${Math.floor(range(86, 112))},${Math.floor(range(89, 107))},${Math.floor(range(74, 88))},${range(.22, .55)})`;
    ctx.beginPath();
    ctx.ellipse(x, y - height * .35, range(1.5, 5.5), height * .55, range(-.25, .25), 0, Math.PI * 2);
    ctx.fill();
  }

  const ground = ctx.createLinearGradient(0, 204, 0, 512);
  ground.addColorStop(0, "#a99a70");
  ground.addColorStop(.15, "#9d8958");
  ground.addColorStop(.5, "#816a3e");
  ground.addColorStop(1, "#51462e");
  ctx.fillStyle = ground;
  ctx.beginPath();
  ctx.moveTo(0, horizon(0));
  for (let x = 0; x <= 512; x += 4) ctx.lineTo(x, horizon(x));
  ctx.lineTo(512, 512); ctx.lineTo(0, 512); ctx.fill();

  for (let i = 0; i < 12000; i++) {
    const y = range(208, 512), x = range(0, 512);
    if (y < horizon(x)) continue;
    const d = (y - 200) / 312;
    const light = rnd();
    ctx.strokeStyle = light < .5 ? `rgba(208,181,121,${range(.12, .34)})` :
      `rgba(59,48,29,${range(.12, .3)})`;
    ctx.lineWidth = range(.3, .8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + range(-2, 3) * d, y - range(1, 9) * (.1 + d));
    ctx.stroke();
  }

  // Pale, compressed rows of standing wheat on the far slope.
  for (let i = 0; i < 2000; i++) {
    const x = range(0, 512), y = range(207, 248);
    if (y < horizon(x)) continue;
    ctx.strokeStyle = `rgba(211,190,139,${range(.18, .55)})`;
    ctx.lineWidth = .45;
    ctx.beginPath();
    ctx.moveTo(x, y + 4);
    ctx.lineTo(x + range(-1, 2), y - range(1, 5));
    ctx.stroke();
  }

  function wheat(x, root, height, lean, tone, detail) {
    const hx = x + lean, hy = root - height;
    const depth = Math.max(0, root - 205);
    const len = Math.max(1.6, depth * range(.058, .092));
    const width = Math.max(.32, len * range(.071, .105));
    const ang = Math.atan2(lean, height) + range(-.14, .16);
    const light = tone;
    const r = Math.floor(139 + light * 65);
    const g = Math.floor(111 + light * 60);
    const b = Math.floor(61 + light * 49);
    const sw = Math.max(.22, depth * .0019);

    ctx.strokeStyle = `rgb(${r - 18},${g - 11},${b - 6})`;
    ctx.lineWidth = sw;
    ctx.beginPath();
    ctx.moveTo(x, root);
    ctx.bezierCurveTo(x + lean * .15, root - height * .36,
      hx - lean * .17, hy + height * .24, hx, hy);
    ctx.stroke();

    if (detail && rnd() < .54) {
      const fy = root - height * range(.27, .61);
      const fx = x + lean * (root - fy) / height;
      const side = rnd() < .5 ? -1 : 1;
      const leaf = height * range(.12, .25);
      ctx.fillStyle = `rgba(${r - 31},${g - 24},${b - 12},.78)`;
      ctx.beginPath();
      ctx.moveTo(fx, fy + 6);
      ctx.quadraticCurveTo(fx + side * leaf * .18, fy - leaf * .53,
        fx + side * leaf * .46, fy - leaf);
      ctx.quadraticCurveTo(fx + side * leaf * .06, fy - leaf * .3, fx, fy + 6);
      ctx.fill();
    }

    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(ang);
    ctx.strokeStyle = `rgb(${r + 6},${g + 8},${b + 5})`;
    ctx.lineWidth = Math.max(.23, sw * .64);
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.lineTo(0, -len * 1.05);
    ctx.stroke();

    const count = detail ? Math.floor(range(7, 11)) : 5;
    for (let k = 0; k < count; k++) {
      const t = k / count;
      const yy = -len * t;
      const taper = Math.sin((.16 + t * .8) * Math.PI) * .69 + .24;
      const ww = width * taper;
      for (let side = -1; side <= 1; side += 2) {
        const offset = side === 1 ? len / count * .35 : 0;
        const tipX = side * ww * 1.55;
        const tipY = yy - len / count * 1.25 + offset;
        ctx.fillStyle = `rgb(${r + (side < 0 ? 13 : -13)},${g + (side < 0 ? 11 : -12)},${b + (side < 0 ? 8 : -8)})`;
        ctx.beginPath();
        ctx.moveTo(0, yy + len / count * .45 + offset);
        ctx.bezierCurveTo(side * ww * 1.5, yy + len / count * .4 + offset,
          side * ww * 1.8, yy - len / count * .5 + offset, tipX, tipY);
        ctx.quadraticCurveTo(side * ww * .12, yy - len / count * .93 + offset,
          0, yy + len / count * .45 + offset);
        ctx.fill();

        if (detail || k % 2 === 0) {
          ctx.strokeStyle = `rgba(${Math.min(234, r + 26)},${Math.min(215, g + 27)},${b + 27},${detail ? .65 : .4})`;
          ctx.lineWidth = detail ? Math.max(.23, sw * .36) : .23;
          const awn = len * range(.23, .53);
          ctx.beginPath();
          ctx.moveTo(tipX, tipY);
          ctx.quadraticCurveTo(tipX + side * awn * .19, tipY - awn * .6,
            tipX + side * awn * range(.2, .4), tipY - awn);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  const plants = [];
  for (let i = 0; i < 6600; i++) {
    const u = rnd();
    const root = 212 + Math.pow(u, 1.7) * 490;
    const d = root - 205;
    const height = d * range(.43, .75);
    const x = range(-65, 565);
    plants.push({
      x, root, height,
      lean: d * (range(-.09, .13) + .035 * Math.sin(x / 100)),
      tone: range(.12, .91),
      detail: d > 105
    });
  }
  plants.sort((a, b) => a.root - b.root);
  for (const p of plants)
    wheat(p.x, p.root, p.height, p.lean, p.tone, p.detail);

  // Stray, weather-beaten stalks interrupt the close-packed ears.
  for (let i = 0; i < 42; i++) {
    const x = range(-20, 532), y = range(540, 650), h = range(145, 280);
    if (rnd() < .68) {
      wheat(x, y, h, range(-45, 36), range(.38, .95), true);
    } else {
      ctx.strokeStyle = "rgba(191,162,104,.72)";
      ctx.lineWidth = range(.6, 1);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x - 20, y - h * .7, x + 12, y - h);
      ctx.stroke();
    }
  }

  const haze = ctx.createLinearGradient(0, 194, 0, 285);
  haze.addColorStop(0, "rgba(222,211,181,.20)");
  haze.addColorStop(.45, "rgba(220,203,163,.08)");
  haze.addColorStop(1, "rgba(220,203,163,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 194, 512, 100);

  const vignette = ctx.createRadialGradient(235, 234, 120, 256, 256, 365);
  vignette.addColorStop(0, "rgba(36,28,19,0)");
  vignette.addColorStop(1, "rgba(36,28,19,.19)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // Fine photographic grain, rather than a perfectly smooth digital surface.
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = pixels.data;
  for (let i = 0; i < data.length; i += 4) {
    const n = (rnd() + rnd() + rnd() - 1.5) * 5;
    data[i] += n;
    data[i + 1] += n;
    data[i + 2] += n;
  }
  ctx.putImageData(pixels, 0, 0);
}