async function render(stage) {
  const canvas = document.createElement('canvas');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  let seed = 9137;
  const random = () => {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const range = (a, b) => a + (b - a) * random();

  // Clear blue water with soft, reflected daylight.
  let g = ctx.createLinearGradient(0, 0, 40, 512);
  g.addColorStop(0, '#69d2ed');
  g.addColorStop(0.28, '#28b7dd');
  g.addColorStop(0.63, '#079bc9');
  g.addColorStop(1, '#087fae');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  g = ctx.createRadialGradient(105, 42, 5, 125, 75, 440);
  g.addColorStop(0, 'rgba(225,253,255,.72)');
  g.addColorStop(0.35, 'rgba(137,231,246,.25)');
  g.addColorStop(1, 'rgba(31,157,201,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Broad, blurred clouds reflected in the pond.
  ctx.save();
  ctx.filter = 'blur(17px)';
  const clouds = [
    [-25, 35, 175, 43, .23],
    [93, 18, 140, 30, .18],
    [283, 53, 190, 42, .16],
    [398, 8, 118, 31, .17],
    [32, 120, 113, 24, .08],
    [219, 90, 125, 22, .09]
  ];
  for (const [x, y, rx, ry, a] of clouds) {
    const cg = ctx.createRadialGradient(x + rx * .5, y, 0, x + rx * .5, y, rx);
    cg.addColorStop(0, `rgba(245,253,255,${a})`);
    cg.addColorStop(1, 'rgba(245,253,255,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.ellipse(x + rx * .45, y, rx, ry, -.12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Subtle color variation beneath the surface.
  const texture = document.createElement('canvas');
  texture.width = texture.height = 128;
  const tc = texture.getContext('2d');
  const image = tc.createImageData(128, 128);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = Math.floor(range(85, 190));
    image.data[i] = v;
    image.data[i + 1] = Math.min(255, v + 35);
    image.data[i + 2] = Math.min(255, v + 55);
    image.data[i + 3] = Math.floor(range(10, 28));
  }
  tc.putImageData(image, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  ctx.globalAlpha = .3;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(texture, 0, 0, 512, 512);
  ctx.restore();

  // Faint submerged blue-green shapes give the water depth.
  ctx.save();
  ctx.filter = 'blur(22px)';
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = `rgba(0,91,128,${range(.018, .045)})`;
    ctx.beginPath();
    ctx.ellipse(range(-30, 540), range(80, 550), range(35, 105), range(9, 27), range(-.5, .5), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Fine caustics and almost-horizontal surface movement.
  for (let i = 0; i < 115; i++) {
    const x = range(-35, 500);
    const y = range(15, 515);
    const len = range(15, 95);
    const rise = range(-5, 5);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(
      x + len * .28, y + rise,
      x + len * .63, y - rise * .7,
      x + len, y + range(-2, 2)
    );
    ctx.strokeStyle = random() > .25
      ? `rgba(195,247,255,${range(.025, .105)})`
      : `rgba(0,92,137,${range(.02, .055)})`;
    ctx.lineWidth = range(.45, 1.25);
    ctx.stroke();
  }

  function ripples(x, y, radius, strength) {
    ctx.save();
    for (let i = 0; i < 5; i++) {
      const rx = radius + i * radius * .235;
      const ry = rx * (.29 + i * .008);
      const alpha = strength * (1 - i * .135);

      ctx.beginPath();
      ctx.ellipse(x, y + i * .65, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0,91,137,${alpha * .34})`;
      ctx.lineWidth = 1.15;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(x, y - .75 + i * .65, rx, ry, 0, Math.PI * .05, Math.PI * 1.83);
      ctx.strokeStyle = `rgba(211,252,255,${alpha})`;
      ctx.lineWidth = i === 0 ? 1.15 : .8;
      ctx.stroke();
    }

    for (let i = 0; i < 7; i++) {
      const rx = radius * range(1.12, 2.05);
      const start = range(0, Math.PI * 2);
      ctx.beginPath();
      ctx.ellipse(x, y, rx, rx * .31, 0, start, start + range(.22, .68));
      ctx.strokeStyle = `rgba(225,253,255,${range(.08, .2) * strength})`;
      ctx.lineWidth = range(.7, 1.35);
      ctx.stroke();
    }
    ctx.restore();
  }

  ripples(365, 153, 48, .27);
  ripples(164, 249, 71, .3);
  ripples(348, 378, 61, .28);

  function lilyPad(x, y, rx, ry, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);

    ctx.save();
    ctx.scale(1, ry / rx);
    const pg = ctx.createRadialGradient(-rx * .25, -rx * .2, 2, 0, 0, rx);
    pg.addColorStop(0, '#35a792');
    pg.addColorStop(.55, '#118578');
    pg.addColorStop(1, '#07646b');
    ctx.fillStyle = pg;
    ctx.shadowColor = 'rgba(0,57,78,.25)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.beginPath();
    ctx.moveTo(1, 1);
    ctx.lineTo(Math.cos(.2) * rx, Math.sin(.2) * rx);
    ctx.arc(0, 0, rx, .2, Math.PI * 2 - .2);
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(134,222,187,.27)';
    ctx.lineWidth = .8;
    ctx.stroke();

    for (let i = 0; i < 13; i++) {
      const a = .38 + i * (Math.PI * 2 - .76) / 12;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(
        Math.cos(a + .06) * rx * .46,
        Math.sin(a + .06) * rx * .46,
        Math.cos(a) * rx * .91,
        Math.sin(a) * rx * .91
      );
      ctx.strokeStyle = 'rgba(137,215,174,.12)';
      ctx.lineWidth = .55;
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  lilyPad(154, 249, 58, 25, -.1);
  lilyPad(369, 154, 39, 17, .27);
  lilyPad(356, 379, 51, 22, -.2);

  function blossomShadow(x, y, s) {
    ctx.save();
    ctx.translate(x, y + 14 * s);
    ctx.scale(1, .36);
    let sg = ctx.createRadialGradient(0, 0, 4, 0, 0, 69 * s);
    sg.addColorStop(0, 'rgba(0,54,79,.31)');
    sg.addColorStop(.48, 'rgba(0,67,91,.17)');
    sg.addColorStop(1, 'rgba(0,69,92,0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(0, 0, 70 * s, 0, Math.PI * 2);
    ctx.fill();

    sg = ctx.createRadialGradient(-8 * s, 8 * s, 0, 0, 0, 61 * s);
    sg.addColorStop(0, 'rgba(255,255,239,.16)');
    sg.addColorStop(.55, 'rgba(229,251,250,.07)');
    sg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(0, 0, 62 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  blossomShadow(365, 145, .79);
  blossomShadow(164, 231, 1.1);
  blossomShadow(348, 360, .96);

  function drawPetal(p, layer) {
    const { angle, length, width, base } = p;
    ctx.save();
    ctx.rotate(angle);

    const path = new Path2D();
    path.moveTo(base, 0);
    path.bezierCurveTo(
      length * .19, -width * .54,
      length * .55, -width * .61,
      length * .84, -width * .2
    );
    path.quadraticCurveTo(length * .96, -width * .055, length, 0);
    path.quadraticCurveTo(length * .96, width * .055, length * .84, width * .2);
    path.bezierCurveTo(
      length * .55, width * .61,
      length * .19, width * .54,
      base, 0
    );
    path.closePath();

    const light = (Math.cos(angle + .72) + 1) * .5;
    const pg = ctx.createLinearGradient(base, 0, length, 0);
    pg.addColorStop(0, layer === 2 ? '#f2d675' : '#e9dba8');
    pg.addColorStop(.13, '#fff6dd');
    pg.addColorStop(.36, light > .42 ? '#fffefd' : '#f2f7f6');
    pg.addColorStop(.72, light > .42 ? '#ffffff' : '#eaf2f3');
    pg.addColorStop(1, light > .55 ? '#f8ffff' : '#d5e5eb');

    ctx.fillStyle = pg;
    ctx.shadowColor = 'rgba(0,55,80,.22)';
    ctx.shadowBlur = layer === 0 ? 3 : 2;
    ctx.shadowOffsetY = 1.5;
    ctx.fill(path);

    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(132,170,185,.24)';
    ctx.lineWidth = .42;
    ctx.stroke(path);

    ctx.save();
    ctx.clip(path);
    const side = ctx.createLinearGradient(0, -width, 0, width);
    side.addColorStop(0, 'rgba(255,255,255,.38)');
    side.addColorStop(.43, 'rgba(255,255,255,0)');
    side.addColorStop(1, 'rgba(67,119,145,.15)');
    ctx.fillStyle = side;
    ctx.fillRect(base - 2, -width, length + 4, width * 2);
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(base + 3, 0);
    ctx.bezierCurveTo(length * .35, -.7, length * .67, .8, length * .9, 0);
    ctx.strokeStyle = 'rgba(128,163,176,.18)';
    ctx.lineWidth = .55;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(base + 5, -1);
    ctx.bezierCurveTo(length * .37, -1.5, length * .66, -.25, length * .86, -.7);
    ctx.strokeStyle = 'rgba(255,255,255,.55)';
    ctx.lineWidth = .55;
    ctx.stroke();
    ctx.restore();
  }

  function waterlily(x, y, scale, rotation, localSeed) {
    let s = localSeed;
    const rnd = () => {
      s = Math.imul(1664525, s) + 1013904223 | 0;
      return (s >>> 0) / 4294967296;
    };

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(scale, scale * .79);

    const rings = [
      { count: 18, length: 72, width: 29, base: 10, layer: 0, offset: .02 },
      { count: 14, length: 56, width: 26, base: 7, layer: 1, offset: .19 },
      { count: 10, length: 39, width: 21, base: 4, layer: 2, offset: .04 }
    ];

    for (const ring of rings) {
      const petals = [];
      for (let i = 0; i < ring.count; i++) {
        const angle = i / ring.count * Math.PI * 2 + ring.offset + (rnd() - .5) * .105;
        petals.push({
          angle,
          length: ring.length * (.91 + rnd() * .16),
          width: ring.width * (.9 + rnd() * .17),
          base: ring.base
        });
      }
      petals.sort((a, b) => Math.sin(a.angle) - Math.sin(b.angle));
      for (const p of petals) drawPetal(p, ring.layer);
    }

    // Golden heart and densely packed stamens.
    let cg = ctx.createRadialGradient(-3, -4, 1, 0, 0, 18);
    cg.addColorStop(0, '#fffbd0');
    cg.addColorStop(.28, '#ffed72');
    cg.addColorStop(.68, '#f5c324');
    cg.addColorStop(1, '#c88c0b');
    ctx.fillStyle = cg;
    ctx.shadowColor = 'rgba(130,88,0,.28)';
    ctx.shadowBlur = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 16.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    for (let i = 0; i < 40; i++) {
      const a = i / 40 * Math.PI * 2 + (rnd() - .5) * .12;
      const inner = 3.5 + rnd() * 3;
      const outer = 10 + rnd() * 7;
      const x1 = Math.cos(a) * inner;
      const y1 = Math.sin(a) * inner;
      const x2 = Math.cos(a) * outer;
      const y2 = Math.sin(a) * outer;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(
        Math.cos(a + .08) * outer * .7,
        Math.sin(a + .08) * outer * .7,
        x2, y2
      );
      ctx.strokeStyle = i % 3 ? '#f5bd18' : '#fff08a';
      ctx.lineWidth = .8 + rnd() * .55;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x2, y2, .85 + rnd() * .65, 0, Math.PI * 2);
      ctx.fillStyle = i % 4 ? '#ffdf42' : '#fff3a0';
      ctx.fill();
    }

    cg = ctx.createRadialGradient(-2, -2, 0, 0, 0, 7);
    cg.addColorStop(0, '#fffbd0');
    cg.addColorStop(.48, '#ffe25a');
    cg.addColorStop(1, '#e8a910');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 12; i++) {
      const a = rnd() * Math.PI * 2;
      const r = 1 + rnd() * 4.5;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r, Math.sin(a) * r, .55, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(202,137,5,.62)';
      ctx.fill();
    }

    ctx.restore();
  }

  waterlily(365, 143, .79, .18, 81);
  waterlily(164, 229, 1.09, -.1, 233);
  waterlily(348, 359, .95, .07, 517);

  // Small highlights on the otherwise calm surface.
  for (let i = 0; i < 42; i++) {
    const x = range(12, 500);
    const y = range(18, 505);
    const len = range(2, 13);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * .5, y - range(0, 1.4), x + len, y);
    ctx.strokeStyle = `rgba(225,253,255,${range(.07, .24)})`;
    ctx.lineWidth = range(.45, 1);
    ctx.stroke();
  }

  // Gentle edge shading keeps the eye on the blossoms.
  g = ctx.createRadialGradient(255, 232, 150, 256, 256, 390);
  g.addColorStop(0, 'rgba(0,44,75,0)');
  g.addColorStop(.72, 'rgba(0,51,81,.025)');
  g.addColorStop(1, 'rgba(0,43,75,.19)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  return canvas;
}