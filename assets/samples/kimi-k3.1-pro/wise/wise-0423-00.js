async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.cssText = "display:block;width:100%;height:100%;";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#cbdcc0";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 734921;
  function rand() {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  const range = (a, b) => a + (b - a) * rand();

  function layer() {
    const c = document.createElement("canvas");
    c.width = W * dpr;
    c.height = H * dpr;
    const x = c.getContext("2d");
    x.scale(dpr, dpr);
    return { canvas: c, ctx: x };
  }

  const background = layer();
  const b = background.ctx;

  let g = b.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#dbe9cf");
  g.addColorStop(.28, "#b7cf9f");
  g.addColorStop(.62, "#668a50");
  g.addColorStop(1, "#233d29");
  b.fillStyle = g;
  b.fillRect(0, 0, W, H);

  let sun = b.createRadialGradient(74, 30, 2, 74, 30, 330);
  sun.addColorStop(0, "rgba(255,252,214,.96)");
  sun.addColorStop(.18, "rgba(255,245,192,.48)");
  sun.addColorStop(.55, "rgba(246,238,186,.13)");
  sun.addColorStop(1, "rgba(255,255,220,0)");
  b.fillStyle = sun;
  b.fillRect(0, 0, W, H);

  b.save();
  b.filter = "blur(15px)";
  for (let i = 0; i < 105; i++) {
    const x = range(-35, 550), y = range(115, 435);
    const r = range(25, 83);
    const hue = range(78, 119), light = range(20, 48);
    b.fillStyle = `hsla(${hue},${range(20, 45)}%,${light}%,${range(.18, .52)})`;
    b.beginPath();
    b.ellipse(x, y, r, r * range(.45, .9), range(-1, 1), 0, Math.PI * 2);
    b.fill();
  }
  b.restore();

  b.save();
  b.globalCompositeOperation = "screen";
  for (let i = 0; i < 40; i++) {
    const x = range(-20, 540), y = range(30, 365), r = range(2, 14);
    const bokeh = b.createRadialGradient(x - r * .2, y - r * .2, 0, x, y, r);
    bokeh.addColorStop(0, `rgba(255,250,207,${range(.12, .35)})`);
    bokeh.addColorStop(.55, "rgba(237,241,191,.08)");
    bokeh.addColorStop(1, "rgba(255,255,230,0)");
    b.fillStyle = bokeh;
    b.beginPath();
    b.arc(x, y, r, 0, Math.PI * 2);
    b.fill();
  }
  b.restore();

  b.save();
  b.filter = "blur(3px)";
  for (let i = 0; i < 75; i++) {
    const x = range(-10, 522), y = range(185, 405), r = range(2, 7);
    const colors = ["#f6e8c9", "#eeb2ca", "#d5b1d5", "#f3c566", "#e9edf0"];
    b.globalAlpha = range(.2, .58);
    b.fillStyle = colors[Math.floor(rand() * colors.length)];
    for (let p = 0; p < 6; p++) {
      const a = p * Math.PI / 3;
      b.beginPath();
      b.ellipse(x + Math.cos(a) * r, y + Math.sin(a) * r, r, r * .48, a, 0, Math.PI * 2);
      b.fill();
    }
  }
  b.restore();

  b.save();
  b.globalCompositeOperation = "screen";
  b.fillStyle = "rgba(255,247,202,.045)";
  b.beginPath();
  b.moveTo(20, 0);
  b.lineTo(105, 0);
  b.lineTo(330, 512);
  b.lineTo(205, 512);
  b.closePath();
  b.fill();
  b.fillStyle = "rgba(255,250,218,.035)";
  b.beginPath();
  b.moveTo(105, 0);
  b.lineTo(145, 0);
  b.lineTo(435, 512);
  b.lineTo(365, 512);
  b.closePath();
  b.fill();
  b.restore();

  function leaf(c, x, y, length, angle, width, light) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    const lg = c.createLinearGradient(0, -width, length, width);
    lg.addColorStop(0, light ? "#75944b" : "#355d36");
    lg.addColorStop(.45, light ? "#4f7b3d" : "#244d31");
    lg.addColorStop(1, "#173a29");
    c.fillStyle = lg;
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(length * .25, -width, length * .75, -width * .8, length, 0);
    c.bezierCurveTo(length * .72, width * .86, length * .22, width * .72, 0, 0);
    c.fill();
    c.strokeStyle = "rgba(198,216,137,.24)";
    c.lineWidth = .65;
    c.beginPath();
    c.moveTo(2, 0);
    c.quadraticCurveTo(length * .48, -1, length * .91, 0);
    c.stroke();
    c.restore();
  }

  function stem(c, p) {
    const sway = p.sway;
    c.beginPath();
    c.moveTo(p.x + sway * .2, p.base);
    c.bezierCurveTo(p.x - sway, p.base - 45, p.x + sway, p.y + 48, p.x, p.y + 3);
    c.strokeStyle = p.depth > .7 ? "#315d35" : "rgba(54,91,48,.75)";
    c.lineWidth = 1 + p.depth * 2.1;
    c.stroke();
    c.beginPath();
    c.moveTo(p.x + sway * .2 - .7, p.base);
    c.bezierCurveTo(p.x - sway - .7, p.base - 45, p.x + sway - .7, p.y + 48, p.x - .5, p.y + 4);
    c.strokeStyle = "rgba(176,197,112,.28)";
    c.lineWidth = .6;
    c.stroke();

    const count = p.depth > .65 ? 4 : 2;
    for (let j = 0; j < count; j++) {
      const t = .28 + j * .15;
      const yy = p.base + (p.y - p.base) * t;
      const xx = p.x + Math.sin(t * Math.PI) * sway * .35;
      const side = j % 2 ? 1 : -1;
      leaf(c, xx, yy, (15 + p.depth * 25) * range(.75, 1.2),
        side > 0 ? range(-.65, .05) : range(Math.PI - .05, Math.PI + .65),
        4 + p.depth * 6, rand() > .5);
    }
  }

  const flowerStyles = {
    daisy: { petals: 17, width: .19, colors: ["#fffdf0", "#d8dfd2"], center: "#e5ad31", disk: .23 },
    cosmos: { petals: 8, width: .43, colors: ["#ffc2d7", "#b73d78"], center: "#e9b638", disk: .2 },
    coneflower: { petals: 12, width: .25, colors: ["#f3a1bd", "#a94478"], center: "#9b592c", disk: .32 },
    orange: { petals: 11, width: .34, colors: ["#ffd876", "#e76920"], center: "#70401f", disk: .25 },
    cornflower: { petals: 13, width: .18, colors: ["#a9c9f0", "#5367ad"], center: "#493c68", disk: .2 }
  };

  function flower(c, x, y, r, type, rotation) {
    const s = flowerStyles[type];
    c.save();
    c.translate(x, y);
    c.rotate(rotation);
    const back = type === "daisy" ? 2 : 1;

    for (let layerIndex = 0; layerIndex < back; layerIndex++) {
      const count = s.petals - layerIndex * 4;
      for (let i = 0; i < count; i++) {
        const a = i * Math.PI * 2 / count + layerIndex * .16 + range(-.035, .035);
        const len = r * range(.88, 1.1) * (layerIndex ? .9 : 1);
        const w = len * s.width;
        c.save();
        c.rotate(a);
        if (type === "coneflower") c.transform(1, .13, 0, .92, 0, 0);
        const pg = c.createLinearGradient(r * .1, -w, len, w);
        pg.addColorStop(0, s.colors[1]);
        pg.addColorStop(.38, s.colors[0]);
        pg.addColorStop(.8, s.colors[0]);
        pg.addColorStop(1, s.colors[1]);
        c.fillStyle = pg;
        c.shadowColor = "rgba(34,44,25,.2)";
        c.shadowBlur = r * .12;
        c.shadowOffsetY = r * .06;
        c.beginPath();
        c.moveTo(r * .1, 0);
        c.bezierCurveTo(len * .34, -w * .72, len * .77, -w * .65, len * .98, -w * .16);
        c.quadraticCurveTo(len * 1.04, 0, len * .98, w * .16);
        c.bezierCurveTo(len * .77, w * .65, len * .34, w * .72, r * .1, 0);
        c.fill();
        c.shadowColor = "transparent";
        c.strokeStyle = "rgba(255,255,255,.22)";
        c.lineWidth = .45;
        c.beginPath();
        c.moveTo(r * .25, 0);
        c.quadraticCurveTo(len * .58, -w * .08, len * .9, 0);
        c.stroke();
        c.restore();
      }
    }

    const disk = r * s.disk;
    c.shadowColor = "rgba(25,30,15,.35)";
    c.shadowBlur = r * .16;
    c.shadowOffsetY = r * .09;
    const cg = c.createRadialGradient(-disk * .3, -disk * .4, 0, 0, 0, disk * 1.15);
    cg.addColorStop(0, type === "coneflower" ? "#d59443" : "#f7d66a");
    cg.addColorStop(.45, s.center);
    cg.addColorStop(1, type === "daisy" ? "#8f6425" : "#51351f");
    c.fillStyle = cg;
    c.beginPath();
    c.ellipse(0, type === "coneflower" ? -r * .05 : 0, disk, disk * (type === "coneflower" ? 1.15 : .9), 0, 0, Math.PI * 2);
    c.fill();
    c.shadowColor = "transparent";

    const dots = Math.floor(22 + r * 2.2);
    for (let i = 0; i < dots; i++) {
      const a = rand() * Math.PI * 2;
      const rr = Math.sqrt(rand()) * disk * .9;
      const dx = Math.cos(a) * rr, dy = Math.sin(a) * rr * .85;
      c.fillStyle = rand() > .45 ? "rgba(255,218,105,.65)" : "rgba(70,42,20,.55)";
      c.beginPath();
      c.arc(dx, dy, range(.35, Math.max(.6, r * .035)), 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  const plants = [];
  const types = ["daisy", "cosmos", "coneflower", "orange", "cornflower"];
  for (let i = 0; i < 40; i++) {
    const depth = range(.18, .96);
    const y = 188 + depth * 225 + range(-20, 20);
    plants.push({
      x: range(-25, 537), y, base: Math.min(545, y + range(75, 155)),
      r: 5 + depth * 15, depth, sway: range(-18, 18),
      type: types[Math.floor(rand() * types.length)], rotation: rand() * Math.PI
    });
  }
  plants.push(
    { x: 355, y: 291, base: 526, r: 28, depth: 1, sway: -17, type: "coneflower", rotation: .2 },
    { x: 126, y: 325, base: 530, r: 27, depth: 1, sway: 15, type: "cosmos", rotation: -.15 },
    { x: 268, y: 385, base: 545, r: 29, depth: 1, sway: -12, type: "daisy", rotation: .1 },
    { x: 431, y: 397, base: 544, r: 25, depth: 1, sway: 18, type: "orange", rotation: -.2 },
    { x: 52, y: 402, base: 540, r: 25, depth: 1, sway: -10, type: "cornflower", rotation: .4 }
  );
  plants.sort((a, z) => a.y - z.y);

  for (const p of plants) {
    b.save();
    if (p.depth < .42) b.filter = "blur(1.8px)";
    else if (p.depth < .65) b.filter = "blur(.6px)";
    b.globalAlpha = .55 + p.depth * .45;
    stem(b, p);
    flower(b, p.x, p.y, p.r, p.type, p.rotation);
    b.restore();
  }

  function lavender(x, base, height, lean) {
    b.save();
    b.strokeStyle = "#476a43";
    b.lineWidth = 1.2;
    b.beginPath();
    b.moveTo(x, base);
    b.quadraticCurveTo(x + lean * .3, base - height * .5, x + lean, base - height);
    b.stroke();
    for (let j = 0; j < 12; j++) {
      const t = j / 12;
      const yy = base - height + t * height * .37;
      const xx = x + lean * (1 - t * .45);
      const rr = 3.4 - t * 1.2;
      b.fillStyle = j % 2 ? "#9a83ba" : "#b5a1cf";
      b.beginPath();
      b.ellipse(xx - 2.5, yy, rr, rr * .65, -.5, 0, Math.PI * 2);
      b.ellipse(xx + 2.5, yy + 1, rr, rr * .65, .5, 0, Math.PI * 2);
      b.fill();
    }
    b.restore();
  }
  for (let i = 0; i < 13; i++) lavender(range(5, 95), range(480, 550), range(95, 190), range(-18, 18));
  for (let i = 0; i < 10; i++) lavender(range(447, 520), range(485, 550), range(85, 170), range(-18, 18));

  b.save();
  for (let i = 0; i < 185; i++) {
    const x = range(-15, 527), y = range(474, 550), h = range(18, 105);
    b.strokeStyle = `rgba(${Math.floor(range(30, 77))},${Math.floor(range(69, 112))},${Math.floor(range(35, 61))},${range(.35, .8)})`;
    b.lineWidth = range(.5, 2);
    b.beginPath();
    b.moveTo(x, y);
    b.quadraticCurveTo(x + range(-15, 15), y - h * .55, x + range(-22, 22), y - h);
    b.stroke();
  }
  b.restore();

  leaf(b, -12, 510, 145, -.96, 28, false);
  leaf(b, 14, 530, 120, -1.35, 24, true);
  leaf(b, 520, 520, 145, Math.PI + .92, 29, false);
  leaf(b, 510, 540, 118, Math.PI + 1.3, 22, true);

  b.save();
  b.globalCompositeOperation = "overlay";
  for (let i = 0; i < 1800; i++) {
    b.fillStyle = rand() > .5 ? "rgba(255,255,230,.025)" : "rgba(10,35,15,.025)";
    b.fillRect(rand() * W, rand() * H, 1, 1);
  }
  b.restore();

  const vignette = b.createRadialGradient(250, 230, 150, 256, 256, 390);
  vignette.addColorStop(0, "rgba(12,29,18,0)");
  vignette.addColorStop(.72, "rgba(12,29,18,.04)");
  vignette.addColorStop(1, "rgba(8,24,17,.28)");
  b.fillStyle = vignette;
  b.fillRect(0, 0, W, H);

  function upperWing(c) {
    c.beginPath();
    c.moveTo(3, -5);
    c.bezierCurveTo(9, -27, 25, -45, 41, -42);
    c.bezierCurveTo(51, -39, 46, -20, 37, -10);
    c.bezierCurveTo(29, -1, 17, 4, 5, 4);
    c.closePath();
  }
  function lowerWing(c) {
    c.beginPath();
    c.moveTo(5, 1);
    c.bezierCurveTo(20, -1, 36, 5, 35, 17);
    c.bezierCurveTo(34, 29, 24, 34, 16, 29);
    c.bezierCurveTo(7, 24, 3, 13, 5, 1);
    c.closePath();
  }

  function butterflyWing(c, type, side, flap) {
    c.save();
    c.scale(side * flap, 1);
    c.lineJoin = "round";

    const monarch = type === "monarch";
    const yellow = type === "yellow";
    const blue = type === "blue";
    const border = monarch ? "#211b17" : yellow ? "#29271d" : blue ? "#17283b" : "rgba(78,80,61,.55)";

    if (yellow) {
      c.fillStyle = border;
      c.beginPath();
      c.moveTo(24, 21);
      c.quadraticCurveTo(24, 35, 19, 42);
      c.quadraticCurveTo(18, 31, 15, 27);
      c.closePath();
      c.fill();
    }

    const wg = c.createLinearGradient(0, -40, 43, 27);
    if (monarch) {
      wg.addColorStop(0, "#ffd064");
      wg.addColorStop(.42, "#f39a28");
      wg.addColorStop(1, "#d95712");
    } else if (yellow) {
      wg.addColorStop(0, "#fff4a0");
      wg.addColorStop(.48, "#f5d84e");
      wg.addColorStop(1, "#d9a92c");
    } else if (blue) {
      wg.addColorStop(0, "#b9edf2");
      wg.addColorStop(.42, "#62b7d4");
      wg.addColorStop(.78, "#3975ad");
      wg.addColorStop(1, "#253d71");
    } else {
      wg.addColorStop(0, "#fffef1");
      wg.addColorStop(.6, "#f0efd9");
      wg.addColorStop(1, "#c8d0b8");
    }

    c.fillStyle = wg;
    c.strokeStyle = border;
    c.lineWidth = monarch ? 4.2 : yellow ? 3.8 : blue ? 3 : 1;
    c.shadowColor = "rgba(15,25,12,.28)";
    c.shadowBlur = 4;
    c.shadowOffsetY = 2;
    lowerWing(c);
    c.fill();
    c.stroke();
    upperWing(c);
    c.fill();
    c.stroke();
    c.shadowColor = "transparent";

    if (monarch) {
      c.fillStyle = "rgba(29,24,20,.94)";
      c.beginPath();
      c.moveTo(28, -40);
      c.bezierCurveTo(42, -47, 51, -38, 45, -25);
      c.lineTo(36, -13);
      c.bezierCurveTo(38, -26, 34, -34, 28, -40);
      c.fill();
    }

    c.strokeStyle = monarch || yellow ? "rgba(35,27,18,.82)" : blue ? "rgba(20,44,66,.65)" : "rgba(102,108,86,.48)";
    c.lineWidth = monarch ? 1.15 : .85;
    c.beginPath();
    c.moveTo(5, -2);
    c.lineTo(37, -36);
    c.moveTo(7, -1);
    c.lineTo(42, -22);
    c.moveTo(8, 0);
    c.lineTo(34, -8);
    c.moveTo(9, 1);
    c.lineTo(23, -2);
    c.moveTo(20, -17);
    c.lineTo(28, -40);
    c.moveTo(26, -11);
    c.lineTo(43, -30);
    c.moveTo(7, 3);
    c.lineTo(29, 12);
    c.moveTo(7, 4);
    c.lineTo(22, 27);
    c.moveTo(10, 4);
    c.lineTo(33, 21);
    c.stroke();

    if (yellow) {
      c.fillStyle = "rgba(38,35,22,.82)";
      for (const q of [[10, -11, 15, -16], [12, -4, 23, -9], [11, 5, 23, 7]]) {
        c.beginPath();
        c.moveTo(q[0], q[1]);
        c.lineTo(q[2], q[3]);
        c.lineWidth = 2.4;
        c.strokeStyle = "rgba(38,35,22,.75)";
        c.stroke();
      }
      c.fillStyle = "#5ea8c2";
      c.beginPath();
      c.arc(27, 19, 2.1, 0, Math.PI * 2);
      c.arc(21, 25, 1.6, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#d77d32";
      c.beginPath();
      c.arc(30, 14, 1.5, 0, Math.PI * 2);
      c.fill();
    }

    if (blue) {
      c.fillStyle = "rgba(226,244,238,.75)";
      for (const q of [[39, -35], [42, -28], [39, -19], [31, 24], [25, 28]]) {
        c.beginPath();
        c.arc(q[0], q[1], 1, 0, Math.PI * 2);
        c.fill();
      }
    }

    if (monarch || yellow) {
      c.fillStyle = monarch ? "#fff8da" : "#f8edbf";
      const dots = [[39, -39], [44, -34], [44, -28], [41, -21], [37, -16], [33, 23], [28, 28], [22, 29], [16, 26]];
      for (const q of dots) {
        c.beginPath();
        c.arc(q[0], q[1], monarch ? 1.15 : .8, 0, Math.PI * 2);
        c.fill();
      }
    }

    if (type === "white") {
      c.fillStyle = "rgba(70,72,56,.36)";
      c.beginPath();
      c.arc(25, -20, 2.2, 0, Math.PI * 2);
      c.arc(21, 13, 1.5, 0, Math.PI * 2);
      c.fill();
    }

    const sheen = c.createLinearGradient(4, -28, 32, 18);
    sheen.addColorStop(0, "rgba(255,255,255,.28)");
    sheen.addColorStop(.5, "rgba(255,255,255,.03)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = sheen;
    upperWing(c);
    c.fill();
    c.restore();
  }

  function drawButterfly(c, o, t) {
    const tt = t * o.speed + o.phase;
    const x = o.x + Math.sin(tt) * o.rx + Math.sin(tt * 2.13) * 5;
    const y = o.y + Math.cos(tt * .83) * o.ry + Math.sin(tt * 1.71) * 4;
    const flap = .2 + .8 * Math.abs(Math.sin(t * o.flap + o.phase));
    const rotation = o.rot + Math.sin(tt * .7) * .2 + Math.cos(tt * 1.4) * .05;

    c.save();
    c.translate(x, y);
    c.rotate(rotation);
    c.scale(o.size, o.size);
    c.globalAlpha = o.alpha || 1;
    if (o.blur) c.filter = `blur(${o.blur}px)`;

    butterflyWing(c, o.type, -1, flap);
    butterflyWing(c, o.type, 1, flap);

    c.filter = "none";
    c.strokeStyle = "rgba(35,28,20,.9)";
    c.lineWidth = .8;
    c.beginPath();
    c.moveTo(-1.5, -12);
    c.bezierCurveTo(-4, -20, -10, -22, -11, -28);
    c.moveTo(1.5, -12);
    c.bezierCurveTo(4, -20, 10, -22, 11, -28);
    c.stroke();
    c.fillStyle = "#241e18";
    c.beginPath();
    c.arc(-11, -28, .9, 0, Math.PI * 2);
    c.arc(11, -28, .9, 0, Math.PI * 2);
    c.fill();

    const body = c.createLinearGradient(-3, 0, 3, 0);
    body.addColorStop(0, "#171713");
    body.addColorStop(.48, "#65513a");
    body.addColorStop(1, "#171713");
    c.fillStyle = body;
    c.beginPath();
    c.ellipse(0, 7, 2.4, 15, 0, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.ellipse(0, -5, 3.7, 8, 0, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(0, -13, 3, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "rgba(207,187,137,.35)";
    c.lineWidth = .45;
    for (let i = 0; i < 5; i++) {
      c.beginPath();
      c.moveTo(-2.5, -8 + i * 2.2);
      c.lineTo(-4.5, -7 + i * 2.2);
      c.moveTo(2.5, -8 + i * 2.2);
      c.lineTo(4.5, -7 + i * 2.2);
      c.stroke();
    }
    c.restore();
  }

  const butterflies = [
    { x: 352, y: 202, rx: 38, ry: 24, size: 1.08, type: "monarch", phase: .4, speed: .72, flap: 7.4, rot: -.17 },
    { x: 128, y: 244, rx: 30, ry: 31, size: .84, type: "yellow", phase: 2.2, speed: .64, flap: 8.2, rot: .18 },
    { x: 267, y: 305, rx: 42, ry: 18, size: .58, type: "blue", phase: 4.1, speed: .82, flap: 9.1, rot: -.3 },
    { x: 423, y: 327, rx: 23, ry: 29, size: .57, type: "white", phase: 1.25, speed: .76, flap: 8.8, rot: .22 },
    { x: 76, y: 151, rx: 24, ry: 16, size: .39, type: "monarch", phase: 3.3, speed: .88, flap: 9.7, rot: -.15, blur: .45, alpha: .82 },
    { x: 219, y: 161, rx: 31, ry: 20, size: .34, type: "white", phase: 5.1, speed: .91, flap: 10.2, rot: .2, blur: .65, alpha: .68 }
  ];

  const motes = [];
  for (let i = 0; i < 34; i++) {
    motes.push({
      x: rand() * W, y: rand() * 440, r: range(.35, 1.35),
      phase: rand() * Math.PI * 2, speed: range(2, 8), alpha: range(.15, .55)
    });
  }

  function frame(ms) {
    if (!canvas.isConnected) return;
    const t = ms * .001;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(background.canvas, 0, 0, W, H);

    ctx.save();
    ctx.globalCompositeOperation = "screen";
    for (const p of motes) {
      const x = p.x + Math.sin(t * .35 + p.phase) * 12;
      const y = (p.y - t * p.speed + 520) % 470;
      const a = p.alpha * (.55 + .45 * Math.sin(t * 1.2 + p.phase));
      ctx.fillStyle = `rgba(255,244,185,${Math.max(0, a)})`;
      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    for (const o of butterflies) drawButterfly(ctx, o, t);
    requestAnimationFrame(frame);
  }

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    ctx.drawImage(background.canvas, 0, 0, W, H);
    for (const o of butterflies) drawButterfly(ctx, o, 1.4);
  } else {
    requestAnimationFrame(frame);
  }
}