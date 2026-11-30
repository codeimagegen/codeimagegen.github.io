async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function random(seed) {
    return function () {
      seed |= 0;
      seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const rnd = random(184731);

  function ellipse(x, y, rx, ry, color, alpha = 1) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // Autumn sky and low afternoon light.
  let g = ctx.createLinearGradient(0, 0, 0, 245);
  g.addColorStop(0, '#688da4');
  g.addColorStop(.48, '#a9b5b1');
  g.addColorStop(.78, '#dec5a0');
  g.addColorStop(1, '#f0c78d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 260);

  g = ctx.createRadialGradient(104, 113, 2, 104, 113, 118);
  g.addColorStop(0, 'rgba(255,244,195,.9)');
  g.addColorStop(.12, 'rgba(255,224,158,.38)');
  g.addColorStop(.5, 'rgba(255,207,142,.12)');
  g.addColorStop(1, 'rgba(255,205,140,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 260, 260);
  ellipse(103, 112, 22, 22, '#fff1c5', .35);

  // Thin, wind-stretched clouds.
  for (let i = 0; i < 28; i++) {
    const x = 25 + rnd() * 460;
    const y = 38 + rnd() * 112;
    const w = 20 + rnd() * 70;
    ellipse(x, y, w, 1.2 + rnd() * 3.2, '#f5e5ce', .025 + rnd() * .055);
  }
  ctx.strokeStyle = 'rgba(66,72,67,.55)';
  ctx.lineWidth = 1;
  for (const [x, y, s] of [[287, 96, 4], [302, 90, 3], [316, 101, 2.7]]) {
    ctx.beginPath();
    ctx.quadraticCurveTo(x - s * .5, y - s, x - s * 1.8, y - s * .3);
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + s * .6, y - s, x + s * 1.7, y - s * .45);
    ctx.stroke();
  }

  // Layered distant hills.
  ctx.fillStyle = '#7f8b79';
  ctx.beginPath();
  ctx.moveTo(0, 202);
  ctx.bezierCurveTo(62, 163, 118, 180, 177, 192);
  ctx.bezierCurveTo(244, 151, 304, 177, 349, 188);
  ctx.bezierCurveTo(413, 160, 470, 173, 512, 185);
  ctx.lineTo(512, 244);
  ctx.lineTo(0, 244);
  ctx.fill();
  ctx.fillStyle = 'rgba(230,202,158,.25)';
  ctx.fillRect(0, 183, 512, 45);

  ctx.fillStyle = '#68745b';
  ctx.beginPath();
  ctx.moveTo(0, 218);
  ctx.bezierCurveTo(82, 190, 134, 217, 211, 205);
  ctx.bezierCurveTo(296, 188, 340, 222, 411, 201);
  ctx.bezierCurveTo(454, 190, 488, 204, 512, 204);
  ctx.lineTo(512, 249);
  ctx.lineTo(0, 249);
  ctx.fill();

  // Soil and pasture.
  g = ctx.createLinearGradient(0, 211, 0, 512);
  g.addColorStop(0, '#9a9664');
  g.addColorStop(.23, '#82754a');
  g.addColorStop(.62, '#665033');
  g.addColorStop(1, '#3e3022');
  ctx.fillStyle = g;
  ctx.fillRect(0, 214, 512, 298);

  ctx.fillStyle = 'rgba(210,174,105,.18)';
  ctx.beginPath();
  ctx.moveTo(0, 235);
  ctx.bezierCurveTo(130, 211, 263, 245, 512, 217);
  ctx.lineTo(512, 232);
  ctx.bezierCurveTo(296, 255, 132, 226, 0, 250);
  ctx.fill();

  function tree(x, base, height, spread, seed, muted = false) {
    const r = random(seed);
    ctx.save();
    ctx.globalAlpha = muted ? .65 : 1;
    ctx.strokeStyle = muted ? '#555644' : '#4b3a29';
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(1, height * .035);
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.quadraticCurveTo(x - height * .03, base - height * .38, x + height * .015, base - height * .72);
    ctx.stroke();
    for (let j = 0; j < 8; j++) {
      const side = j % 2 ? 1 : -1;
      const yy = base - height * (.34 + r() * .36);
      ctx.lineWidth = Math.max(.6, height * (.008 + r() * .012));
      ctx.beginPath();
      ctx.moveTo(x, yy + height * .12);
      ctx.quadraticCurveTo(x + side * spread * .22, yy, x + side * spread * (.35 + r() * .4), yy - height * (.08 + r() * .16));
      ctx.stroke();
    }
    const palette = muted
      ? ['#727351', '#7d774c', '#8a7a4d', '#646b50']
      : ['#703d25', '#924526', '#ad5728', '#c8782e', '#d89a3c', '#e1ad4b', '#8b542b', '#b6672c'];
    for (let j = 0; j < 28; j++) {
      const a = r() * Math.PI * 2;
      const rr = Math.sqrt(r());
      const xx = x + Math.cos(a) * spread * rr;
      const yy = base - height * .72 + Math.sin(a) * height * .32 * rr;
      ellipse(xx, yy, spread * (.13 + r() * .12), height * (.07 + r() * .07), palette[(r() * palette.length) | 0], .28);
    }
    for (let j = 0; j < (muted ? 55 : 190); j++) {
      const a = r() * Math.PI * 2;
      const rr = Math.sqrt(r());
      const xx = x + Math.cos(a) * spread * rr;
      const yy = base - height * .72 + Math.sin(a) * height * .32 * rr;
      const sz = (muted ? 1.2 : 1.5) + r() * (muted ? 2.5 : 4.5);
      ellipse(xx, yy, sz * (1 + r()), sz, palette[(r() * palette.length) | 0], .5 + r() * .45);
    }
    ctx.restore();
  }

  // Distant hedgerow.
  for (let i = 0; i < 34; i++) {
    const x = -8 + i * 16 + rnd() * 8;
    const h = 15 + rnd() * 26;
    tree(x, 225 + rnd() * 6, h, 11 + rnd() * 10, 700 + i, true);
  }
  tree(28, 229, 139, 62, 81);
  tree(486, 228, 151, 72, 97);
  tree(102, 224, 69, 32, 111);
  tree(425, 225, 72, 35, 141);

  // A weathered fence receding toward the field.
  ctx.save();
  ctx.strokeStyle = 'rgba(62,46,31,.72)';
  ctx.lineCap = 'round';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 265);
  ctx.lineTo(177, 235);
  ctx.moveTo(0, 278);
  ctx.lineTo(178, 242);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(179,143,91,.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 263);
  ctx.lineTo(177, 233);
  ctx.stroke();
  for (const [x, y, h] of [[13, 284, 47], [69, 266, 36], [119, 253, 28], [164, 244, 21]]) {
    ctx.fillStyle = '#59432d';
    ctx.beginPath();
    ctx.moveTo(x - 3, y);
    ctx.lineTo(x - 2, y - h);
    ctx.lineTo(x + 3, y - h - 3);
    ctx.lineTo(x + 4, y);
    ctx.fill();
    ctx.strokeStyle = 'rgba(210,175,116,.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y - h + 3);
    ctx.lineTo(x + 1, y - 3);
    ctx.stroke();
  }
  ctx.restore();

  // Perspective furrows.
  ctx.save();
  for (let i = -5; i <= 5; i++) {
    const end = 256 + i * 79;
    ctx.strokeStyle = i % 2 ? 'rgba(43,36,24,.25)' : 'rgba(192,157,91,.16)';
    ctx.lineWidth = 3 + Math.abs(i) * .7;
    ctx.beginPath();
    ctx.moveTo(256 + i * 8, 220);
    ctx.bezierCurveTo(250 + i * 19, 298, end - i * 15, 394, end, 530);
    ctx.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const y = 235 + i * i * 3.3;
    ctx.strokeStyle = 'rgba(41,35,23,.12)';
    ctx.lineWidth = 1 + i * .35;
    ctx.beginPath();
    ctx.moveTo(0, y + 7);
    ctx.quadraticCurveTo(256, y - 8, 512, y + 3);
    ctx.stroke();
  }
  ctx.restore();

  // Dry grass, soil flecks, and straw.
  for (let i = 0; i < 1150; i++) {
    const y = 224 + Math.sqrt(rnd()) * 288;
    const x = rnd() * 512;
    const depth = (y - 210) / 302;
    const len = .5 + rnd() * (2 + depth * 9);
    ctx.strokeStyle = rnd() < .46
      ? `rgba(210,177,105,${.08 + rnd() * .2})`
      : `rgba(43,37,25,${.06 + rnd() * .2})`;
    ctx.lineWidth = .35 + depth * .65;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - .5) * len * 1.8, y - len * (.2 + rnd() * .6));
    ctx.stroke();
  }

  function pumpkin(x, y, w, h, seed, rotation = 0) {
    const r = random(seed);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);

    // Soft contact shadow.
    ctx.save();
    ctx.rotate(-rotation);
    const sh = ctx.createRadialGradient(0, h * .43, 1, 0, h * .43, w * .62);
    sh.addColorStop(0, 'rgba(25,20,13,.48)');
    sh.addColorStop(.55, 'rgba(27,22,14,.25)');
    sh.addColorStop(1, 'rgba(25,20,12,0)');
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.ellipse(0, h * .43, w * .65, h * .18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Crooked woody stem behind the fruit.
    const stemG = ctx.createLinearGradient(-w * .05, 0, w * .07, 0);
    stemG.addColorStop(0, '#3d3820');
    stemG.addColorStop(.42, '#777044');
    stemG.addColorStop(.7, '#514a29');
    stemG.addColorStop(1, '#2e2d1c');
    ctx.fillStyle = stemG;
    ctx.beginPath();
    ctx.moveTo(-w * .065, -h * .35);
    ctx.bezierCurveTo(-w * .055, -h * .48, -w * .015, -h * .57, w * .005, -h * .64);
    ctx.lineTo(w * .07, -h * .625);
    ctx.bezierCurveTo(w * .045, -h * .51, w * .065, -h * .43, w * .06, -h * .35);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(210,190,116,.35)';
    ctx.lineWidth = Math.max(.45, w * .006);
    ctx.beginPath();
    ctx.moveTo(-w * .025, -h * .4);
    ctx.quadraticCurveTo(-w * .005, -h * .53, w * .025, -h * .61);
    ctx.stroke();

    function silhouette() {
      ctx.beginPath();
      ctx.moveTo(-w * .07, -h * .405);
      ctx.bezierCurveTo(-w * .25, -h * .51, -w * .47, -h * .34, -w * .5, -h * .06);
      ctx.bezierCurveTo(-w * .55, h * .2, -w * .35, h * .45, -w * .08, h * .47);
      ctx.bezierCurveTo(w * .18, h * .51, w * .45, h * .39, w * .5, h * .09);
      ctx.bezierCurveTo(w * .56, -h * .19, w * .35, -h * .47, w * .09, -h * .415);
      ctx.bezierCurveTo(w * .035, -h * .45, -w * .025, -h * .45, -w * .07, -h * .405);
      ctx.closePath();
    }

    silhouette();
    const base = ctx.createRadialGradient(-w * .2, -h * .22, w * .015, 0, 0, w * .67);
    base.addColorStop(0, '#f3a12d');
    base.addColorStop(.36, '#d97417');
    base.addColorStop(.76, '#ad4b0e');
    base.addColorStop(1, '#71310e');
    ctx.fillStyle = base;
    ctx.fill();

    ctx.save();
    silhouette();
    ctx.clip();

    const ribs = w < 28 ? 7 : 13;
    function top(u) { return [u * w * .105, -h * (.425 + .018 * (1 - Math.abs(u)))]; }
    function bottom(u) { return [u * w * .09, h * (.455 + .012 * (1 - Math.abs(u)))]; }
    function boundary(u, reverse = false) {
      const t = top(u), b = bottom(u);
      if (!reverse) {
        ctx.moveTo(t[0], t[1]);
        ctx.bezierCurveTo(u * w * .38, -h * .49, u * w * .56, -h * .19, u * w * .505, 0);
        ctx.bezierCurveTo(u * w * .51, h * .23, u * w * .3, h * .43, b[0], b[1]);
      } else {
        ctx.moveTo(b[0], b[1]);
        ctx.bezierCurveTo(u * w * .3, h * .43, u * w * .51, h * .23, u * w * .505, 0);
        ctx.bezierCurveTo(u * w * .56, -h * .19, u * w * .38, -h * .49, t[0], t[1]);
      }
    }

    for (let i = 0; i < ribs; i++) {
      const u0 = -1 + i * 2 / ribs;
      const u1 = -1 + (i + 1) * 2 / ribs;
      const u = (u0 + u1) / 2;
      const t0 = top(u0), b0 = bottom(u0);
      ctx.beginPath();
      boundary(u0);
      ctx.lineTo(bottom(u1)[0], bottom(u1)[1]);
      ctx.bezierCurveTo(u1 * w * .3, h * .43, u1 * w * .51, h * .23, u1 * w * .505, 0);
      ctx.bezierCurveTo(u1 * w * .56, -h * .19, u1 * w * .38, -h * .49, top(u1)[0], top(u1)[1]);
      ctx.closePath();
      const light = 38 + 10 * Math.max(0, 1 - Math.abs(u + .28)) - Math.abs(u) * 5 + (r() - .5) * 2;
      const rg = ctx.createLinearGradient(0, -h * .48, 0, h * .5);
      rg.addColorStop(0, `hsla(25,78%,${light - 9}%,.72)`);
      rg.addColorStop(.3, `hsla(27,86%,${light + 5}%,.62)`);
      rg.addColorStop(.62, `hsla(25,84%,${light}%,.38)`);
      rg.addColorStop(1, `hsla(20,75%,${light - 15}%,.68)`);
      ctx.fillStyle = rg;
      ctx.fill();
    }

    // Rib grooves and their narrow sunlit edges.
    for (let i = 1; i < ribs; i++) {
      const u = -1 + i * 2 / ribs;
      ctx.beginPath();
      boundary(u);
      ctx.strokeStyle = `rgba(87,32,7,${.14 + Math.abs(u) * .09})`;
      ctx.lineWidth = Math.max(.45, w * .009);
      ctx.stroke();
      ctx.save();
      ctx.translate(-w * .006, 0);
      ctx.beginPath();
      boundary(u);
      ctx.strokeStyle = 'rgba(255,190,74,.12)';
      ctx.lineWidth = Math.max(.35, w * .004);
      ctx.stroke();
      ctx.restore();
    }

    // Mottled skin and fine natural blemishes.
    if (w > 34) {
      for (let i = 0; i < Math.floor(w * .75); i++) {
        const xx = (r() - .5) * w;
        const yy = (r() - .5) * h * .9;
        const rr = .25 + r() * w * .006;
        ellipse(xx, yy, rr * (1 + r() * 1.8), rr, r() < .7 ? '#71350f' : '#ffd071', .05 + r() * .12);
      }
      for (let i = 0; i < 12; i++) {
        const xx = (r() - .5) * w * .8;
        const yy = (r() - .5) * h * .65;
        ctx.strokeStyle = 'rgba(255,199,99,.13)';
        ctx.lineWidth = .45;
        ctx.beginPath();
        ctx.moveTo(xx, yy);
        ctx.quadraticCurveTo(xx + w * .02, yy + h * .025, xx + w * .035, yy + h * .07);
        ctx.stroke();
      }
    }

    const shine = ctx.createRadialGradient(-w * .22, -h * .22, 0, -w * .18, -h * .16, w * .42);
    shine.addColorStop(0, 'rgba(255,221,133,.25)');
    shine.addColorStop(.5, 'rgba(255,190,77,.07)');
    shine.addColorStop(1, 'rgba(255,180,60,0)');
    ctx.fillStyle = shine;
    ctx.fillRect(-w * .55, -h * .55, w * 1.1, h * 1.1);
    ctx.restore();

    silhouette();
    ctx.strokeStyle = 'rgba(75,35,12,.24)';
    ctx.lineWidth = Math.max(.5, w * .006);
    ctx.stroke();

    // Dark indented crown.
    const crown = ctx.createRadialGradient(0, -h * .405, 0, 0, -h * .405, w * .13);
    crown.addColorStop(0, 'rgba(55,38,16,.65)');
    crown.addColorStop(.45, 'rgba(111,54,13,.35)');
    crown.addColorStop(1, 'rgba(153,70,12,0)');
    ctx.fillStyle = crown;
    ctx.beginPath();
    ctx.ellipse(0, -h * .405, w * .14, h * .045, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Pumpkins diminishing into the patch.
  const distant = [];
  for (let row = 0; row < 6; row++) {
    const y = 237 + row * 16 + row * row * 1.25;
    const count = 8 + row * 2;
    for (let j = 0; j < count; j++) {
      if (rnd() < .16) continue;
      const x = (j + .25 + rnd() * .55) * 512 / count;
      const yy = y + (rnd() - .5) * 9;
      const w = 7 + (yy - 224) * .14 + rnd() * 4;
      distant.push({ x, y: yy, w, h: w * (.64 + rnd() * .1), seed: 2000 + row * 30 + j });
    }
  }
  distant.sort((a, b) => a.y - b.y);
  for (const p of distant) pumpkin(p.x, p.y, p.w, p.h, p.seed, (rnd() - .5) * .22);

  function vine(points, width = 1.4, color = '#46502a') {
    ctx.strokeStyle = 'rgba(30,28,16,.25)';
    ctx.lineWidth = width + 1.5;
    ctx.beginPath();
    ctx.moveTo(points[0], points[1] + 1.5);
    ctx.bezierCurveTo(...points.slice(2));
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    ctx.bezierCurveTo(...points.slice(2));
    ctx.stroke();
    ctx.strokeStyle = 'rgba(153,155,77,.35)';
    ctx.lineWidth = Math.max(.4, width * .3);
    ctx.stroke();
  }

  function leaf(x, y, s, angle, color, seed = 1) {
    const r = random(seed);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = 'rgba(25,23,14,.25)';
    ctx.beginPath();
    ctx.ellipse(2, s * .25, s * .48, s * .17, 0, 0, Math.PI * 2);
    ctx.fill();
    const lg = ctx.createLinearGradient(-s * .4, -s * .5, s * .35, s * .5);
    lg.addColorStop(0, color);
    lg.addColorStop(.55, color);
    lg.addColorStop(1, '#414425');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(0, s * .62);
    ctx.bezierCurveTo(-s * .1, s * .29, -s * .43, s * .37, -s * .5, s * .09);
    ctx.lineTo(-s * .29, s * .015);
    ctx.lineTo(-s * .53, -s * .18);
    ctx.lineTo(-s * .27, -s * .2);
    ctx.lineTo(-s * .34, -s * .48);
    ctx.lineTo(-s * .09, -s * .34);
    ctx.lineTo(0, -s * .64);
    ctx.lineTo(s * .1, -s * .34);
    ctx.lineTo(s * .37, -s * .48);
    ctx.lineTo(s * .29, -s * .18);
    ctx.lineTo(s * .53, -s * .14);
    ctx.lineTo(s * .34, s * .05);
    ctx.lineTo(s * .47, s * .22);
    ctx.bezierCurveTo(s * .22, s * .2, s * .12, s * .42, 0, s * .62);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(32,42,19,.45)';
    ctx.lineWidth = Math.max(.45, s * .018);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(190,181,93,.43)';
    ctx.lineWidth = Math.max(.4, s * .014);
    ctx.beginPath();
    ctx.moveTo(0, s * .58);
    ctx.lineTo(0, -s * .49);
    for (const side of [-1, 1]) {
      ctx.moveTo(0, s * .15);
      ctx.lineTo(side * s * .36, -s * .11);
      ctx.moveTo(0, -s * .06);
      ctx.lineTo(side * s * .25, -s * .36);
    }
    ctx.stroke();
    for (let i = 0; i < 10; i++) {
      ellipse((r() - .5) * s * .55, (r() - .5) * s * .55, s * .018, s * .012, '#d2b765', .16);
    }
    ctx.restore();
  }

  // Vines behind the hero pumpkins.
  vine([42, 391, 79, 353, 131, 359, 165, 382], 2.1);
  vine([206, 366, 244, 331, 306, 350, 336, 382], 1.8);
  vine([313, 437, 369, 357, 449, 358, 492, 404], 2.2);
  leaf(76, 365, 28, -.75, '#69713a', 12);
  leaf(225, 349, 23, .45, '#7b7939', 13);
  leaf(439, 368, 31, .9, '#64652e', 14);
  leaf(333, 372, 20, -.9, '#89803a', 15);

  pumpkin(270, 334, 91, 67, 440, -.05);
  pumpkin(89, 342, 59, 45, 442, .12);
  pumpkin(410, 327, 54, 40, 443, -.09);

  pumpkin(151, 395, 174, 128, 501, -.065);
  pumpkin(356, 414, 196, 142, 502, .045);
  pumpkin(52, 458, 82, 60, 503, -.14);

  // Foreground curling tendrils and foliage.
  vine([3, 478, 62, 442, 114, 470, 145, 496], 2.5, '#3e4927');
  vine([184, 472, 220, 450, 252, 473, 284, 492], 2.1, '#4c5027');
  vine([388, 486, 428, 451, 486, 460, 521, 483], 2.3, '#454826');
  leaf(112, 467, 39, -.55, '#596132', 31);
  leaf(205, 462, 29, .85, '#7d7133', 32);
  leaf(288, 482, 35, -.2, '#615d2c', 33);
  leaf(444, 468, 42, .6, '#756631', 34);
  leaf(14, 430, 29, -.8, '#77743a', 35);
  leaf(482, 423, 26, .8, '#8a7734', 36);

  // A few curled tendrils catching the light.
  ctx.strokeStyle = '#727044';
  ctx.lineWidth = 1.2;
  for (const [x, y, s, flip] of [[188, 445, 20, 1], [409, 374, 17, -1], [91, 424, 15, 1]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + s * flip, y - s, x + s * 1.3 * flip, y + s * .25, x + s * .65 * flip, y + s * .12);
    ctx.bezierCurveTo(x + s * .25 * flip, y, x + s * .4 * flip, y - s * .35, x + s * .65 * flip, y - s * .18);
    ctx.stroke();
  }

  // Fallen autumn leaves.
  for (let i = 0; i < 20; i++) {
    const x = rnd() * 512;
    const y = 350 + rnd() * 160;
    const s = 2.5 + rnd() * 5;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rnd() * Math.PI);
    ctx.fillStyle = ['#b06a2e', '#c6933c', '#7d4729', '#d1a146'][i % 4];
    ctx.globalAlpha = .65;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.lineTo(s * .35, -s * .25);
    ctx.lineTo(s, 0);
    ctx.lineTo(s * .3, s * .25);
    ctx.lineTo(0, s);
    ctx.lineTo(-s * .25, s * .25);
    ctx.lineTo(-s, 0);
    ctx.lineTo(-s * .3, -s * .25);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  // Fine photographic grain.
  const image = ctx.getImageData(0, 0, 512, 512);
  const data = image.data;
  const nr = random(98765);
  for (let i = 0; i < data.length; i += 4) {
    const n = (nr() - .5) * 8;
    data[i] = Math.max(0, Math.min(255, data[i] + n));
    data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n));
    data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n));
  }
  ctx.putImageData(image, 0, 0);

  // Subtle warm grade and vignette.
  g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, 'rgba(255,211,137,.055)');
  g.addColorStop(.55, 'rgba(255,170,85,0)');
  g.addColorStop(1, 'rgba(32,24,31,.08)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  g = ctx.createRadialGradient(256, 245, 155, 256, 256, 390);
  g.addColorStop(0, 'rgba(24,19,16,0)');
  g.addColorStop(.72, 'rgba(24,19,16,.04)');
  g.addColorStop(1, 'rgba(20,17,17,.28)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
}