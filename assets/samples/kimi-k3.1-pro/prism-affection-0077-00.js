async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  let seed = 734921;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function ellipseGlow(x, y, rx, ry, stops) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Polar night sky.
  let g = ctx.createLinearGradient(0, 0, 0, 340);
  g.addColorStop(0, '#020714');
  g.addColorStop(0.38, '#071528');
  g.addColorStop(0.72, '#102b3c');
  g.addColorStop(1, '#244754');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  ellipseGlow(355, 197, 280, 170, [
    [0, 'rgba(21,74,81,.18)'],
    [.55, 'rgba(11,44,62,.10)'],
    [1, 'rgba(0,0,0,0)']
  ]);
  ellipseGlow(83, 103, 175, 190, [
    [0, 'rgba(31,36,77,.13)'],
    [1, 'rgba(0,0,0,0)']
  ]);

  // Stars, softened by distance and atmospheric haze.
  for (let i = 0; i < 330; i++) {
    const x = rand() * 512;
    const y = Math.pow(rand(), 1.28) * 300;
    const r = rand() < 0.055 ? 0.8 + rand() * 0.8 : 0.18 + rand() * 0.52;
    const a = (0.22 + rand() * 0.64) * (1 - Math.max(0, y - 245) / 90);
    ctx.fillStyle = `rgba(${205 + rand() * 45},${218 + rand() * 32},255,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (r > 1.15) {
      ellipseGlow(x, y, 5, 5, [
        [0, `rgba(174,221,255,${a * .35})`],
        [1, 'rgba(120,190,255,0)']
      ]);
      ctx.strokeStyle = `rgba(205,236,255,${a * .4})`;
      ctx.lineWidth = .45;
      ctx.beginPath();
      ctx.moveTo(x - 3.2, y);
      ctx.lineTo(x + 3.2, y);
      ctx.moveTo(x, y - 3.2);
      ctx.lineTo(x, y + 3.2);
      ctx.stroke();
    }
  }

  // Procedural auroral curtains: a brilliant lower hem with vertical rays
  // dissolving into blue and violet above.
  function aurora(kind) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 300;
    const ac = c.getContext('2d');
    const image = ac.createImageData(512, 300);
    const data = image.data;

    for (let x = 0; x < 512; x++) {
      let center, strength, lowerColor, upperColor;
      if (kind === 0) {
        center = 125 + 55 * Math.sin(x * .008 - 1) + 14 * Math.sin(x * .023);
        strength = 1;
        lowerColor = [80, 255, 166];
        upperColor = [77, 83, 181];
      } else if (kind === 1) {
        center = 48 + 28 * Math.sin(x * .0105 + 1.4) + 9 * Math.sin(x * .031);
        strength = .46;
        lowerColor = [76, 202, 190];
        upperColor = [184, 69, 178];
      } else {
        center = 217 + 15 * Math.sin(x * .012 + 2.1);
        strength = .20;
        lowerColor = [63, 211, 157];
        upperColor = [44, 103, 148];
      }

      const edge = clamp(Math.min((x + 35) / 70, (547 - x) / 80), 0, 1);
      const rays = clamp(
        .68 +
        .19 * Math.sin(x * .39 + Math.sin(x * .027) * 2.4) +
        .13 * Math.sin(x * 1.13 + 1.7) +
        .08 * Math.sin(x * 2.37),
        .25, 1.12
      );

      for (let y = 0; y < 285; y++) {
        const d = y - center;
        const hem = Math.exp(-Math.pow((d - 7) / (kind === 2 ? 4 : 6.5), 2)) * 1.08;
        const curtain = d < 7 && d > -120 ? Math.exp((d - 7) / 49) * .43 : 0;
        const veil = Math.exp(-Math.pow((d + 3) / 37, 2)) * .10;
        let intensity = (hem + curtain + veil) * rays * edge * strength;
        if (kind === 1) intensity *= .72 + .28 * Math.sin(x * .006 + 2);
        if (intensity < .008) continue;

        const t = clamp(-d / 105, 0, 1);
        const purple = kind === 0 ? Math.max(0, t - .62) * .7 : 0;
        const r = lowerColor[0] * (1 - t) + upperColor[0] * t + purple * 45;
        const gg = lowerColor[1] * (1 - t) + upperColor[1] * t;
        const b = lowerColor[2] * (1 - t) + upperColor[2] * t + purple * 35;
        const p = (y * 512 + x) * 4;
        data[p] = clamp(r, 0, 255);
        data[p + 1] = clamp(gg, 0, 255);
        data[p + 2] = clamp(b, 0, 255);
        data[p + 3] = clamp(intensity * 188, 0, 215);
      }
    }
    ac.putImageData(image, 0, 0);
    return c;
  }

  const auroras = [aurora(1), aurora(2), aurora(0)];
  auroras.forEach((a, i) => {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = i === 2 ? .58 : .35;
    ctx.filter = i === 2 ? 'blur(9px)' : 'blur(13px)';
    ctx.drawImage(a, 0, 0);
    ctx.filter = 'none';
    ctx.globalAlpha = i === 2 ? .93 : .7;
    ctx.drawImage(a, 0, 0);
    ctx.restore();
  });

  // A few stars remain visible through the translucent light.
  for (let i = 0; i < 34; i++) {
    const x = rand() * 512;
    const y = rand() * 230;
    ctx.fillStyle = `rgba(213,241,240,${.12 + rand() * .28})`;
    ctx.fillRect(x, y, .55, .55);
  }

  // Distant glacial mountains.
  const farPeaks = [
    [-20, 310], [15, 294], [35, 299], [61, 276], [76, 287],
    [101, 250], [119, 278], [139, 266], [168, 302], [195, 279],
    [219, 297], [249, 272], [271, 293], [300, 282], [326, 302],
    [353, 276], [376, 289], [405, 257], [426, 280], [448, 266],
    [474, 294], [497, 277], [532, 305]
  ];
  g = ctx.createLinearGradient(0, 250, 0, 330);
  g.addColorStop(0, '#244455');
  g.addColorStop(1, '#3c5e6b');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-20, 325);
  farPeaks.forEach(p => ctx.lineTo(p[0], p[1]));
  ctx.lineTo(532, 330);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(119,153,159,.16)';
  [
    [[61,276],[76,287],[65,284]],
    [[101,250],[119,278],[105,267],[98,281],[88,274]],
    [[139,266],[168,302],[145,281]],
    [[195,279],[219,297],[201,288]],
    [[249,272],[271,293],[254,282]],
    [[405,257],[426,280],[411,271],[402,286],[394,277]],
    [[448,266],[474,294],[453,279]]
  ].forEach(poly => {
    ctx.beginPath();
    poly.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p));
    ctx.closePath();
    ctx.fill();
  });

  ctx.fillStyle = '#294b5c';
  ctx.beginPath();
  ctx.moveTo(0, 318);
  ctx.lineTo(42, 302);
  ctx.lineTo(76, 311);
  ctx.lineTo(119, 292);
  ctx.lineTo(155, 312);
  ctx.lineTo(202, 298);
  ctx.lineTo(248, 316);
  ctx.lineTo(292, 300);
  ctx.lineTo(335, 315);
  ctx.lineTo(381, 297);
  ctx.lineTo(421, 311);
  ctx.lineTo(463, 296);
  ctx.lineTo(512, 314);
  ctx.lineTo(512, 344);
  ctx.lineTo(0, 344);
  ctx.closePath();
  ctx.fill();

  // Snowfield and wind-shaped drifts.
  g = ctx.createLinearGradient(0, 300, 0, 512);
  g.addColorStop(0, '#5b7d89');
  g.addColorStop(.25, '#466b7e');
  g.addColorStop(.62, '#2c5068');
  g.addColorStop(1, '#19384f');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 313);
  ctx.bezierCurveTo(92, 299, 153, 322, 239, 309);
  ctx.bezierCurveTo(330, 294, 423, 312, 512, 297);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  ellipseGlow(300, 332, 226, 103, [
    [0, 'rgba(80,176,173,.16)'],
    [.55, 'rgba(52,130,139,.08)'],
    [1, 'rgba(0,0,0,0)']
  ]);

  g = ctx.createLinearGradient(0, 370, 0, 512);
  g.addColorStop(0, 'rgba(112,150,161,.16)');
  g.addColorStop(1, 'rgba(17,43,63,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 394);
  ctx.bezierCurveTo(87, 358, 159, 389, 238, 380);
  ctx.bezierCurveTo(337, 368, 403, 392, 512, 353);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(8,31,50,.18)';
  ctx.beginPath();
  ctx.moveTo(0, 463);
  ctx.bezierCurveTo(100, 429, 164, 465, 259, 452);
  ctx.bezierCurveTo(363, 438, 417, 464, 512, 429);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Fine sastrugi and sparkling snow grains.
  for (let i = 0; i < 190; i++) {
    const y = 316 + rand() * 196;
    const x = rand() * 512;
    const len = (3 + rand() * 30) * (.35 + (y - 300) / 180);
    ctx.strokeStyle = rand() > .42
      ? `rgba(171,205,210,${.025 + rand() * .09})`
      : `rgba(5,35,56,${.025 + rand() * .08})`;
    ctx.lineWidth = .35 + rand() * .65;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * .45, y - 1.4, x + len, y + rand() * 1.5);
    ctx.stroke();
  }

  // Light spilling from the igloo across the snow.
  ellipseGlow(326, 371, 151, 43, [
    [0, 'rgba(86,206,196,.26)'],
    [.5, 'rgba(66,155,158,.12)'],
    [1, 'rgba(0,0,0,0)']
  ]);
  ellipseGlow(219, 386, 128, 36, [
    [0, 'rgba(255,197,105,.34)'],
    [.3, 'rgba(211,166,99,.18)'],
    [.72, 'rgba(104,141,134,.07)'],
    [1, 'rgba(0,0,0,0)']
  ]);

  // Igloo contact shadow.
  ctx.save();
  ctx.filter = 'blur(6px)';
  ctx.fillStyle = 'rgba(2,20,35,.53)';
  ctx.beginPath();
  ctx.ellipse(326, 378, 119, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const domePath = () => {
    ctx.beginPath();
    ctx.moveTo(222, 374);
    ctx.bezierCurveTo(224, 313, 260, 265, 323, 263);
    ctx.bezierCurveTo(385, 260, 420, 309, 425, 372);
    ctx.quadraticCurveTo(377, 388, 321, 385);
    ctx.quadraticCurveTo(261, 387, 222, 374);
    ctx.closePath();
  };

  domePath();
  g = ctx.createRadialGradient(285, 282, 4, 334, 346, 143);
  g.addColorStop(0, '#b6e2df');
  g.addColorStop(.22, '#82bfc4');
  g.addColorStop(.55, '#4d899c');
  g.addColorStop(.82, '#2c5c75');
  g.addColorStop(1, '#183c55');
  ctx.fillStyle = g;
  ctx.fill();

  ctx.save();
  domePath();
  ctx.clip();

  // Cold translucency inside the ice blocks.
  ellipseGlow(272, 310, 78, 94, [
    [0, 'rgba(202,246,235,.15)'],
    [1, 'rgba(0,0,0,0)']
  ]);
  g = ctx.createLinearGradient(225, 0, 425, 0);
  g.addColorStop(0, 'rgba(7,34,52,.20)');
  g.addColorStop(.45, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(4,28,48,.32)');
  ctx.fillStyle = g;
  ctx.fillRect(215, 255, 220, 140);

  for (let i = 0; i < 240; i++) {
    const x = 218 + rand() * 212;
    const y = 260 + rand() * 126;
    const r = .4 + rand() * 2.2;
    ctx.fillStyle = rand() > .45
      ? `rgba(216,248,241,${.018 + rand() * .05})`
      : `rgba(8,54,73,${.018 + rand() * .04})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const cx = 324, cy = 378, rx = 103, ry = 115;
  const halfWidth = y => rx * Math.sqrt(Math.max(0, 1 - Math.pow((y - cy) / ry, 2)));
  const rows = [264, 279, 300, 323, 347, 369, 380];

  function blockStroke() {
    ctx.strokeStyle = 'rgba(7,43,61,.52)';
    ctx.lineWidth = 1.15;
    ctx.stroke();
    ctx.save();
    ctx.translate(0, -1);
    ctx.strokeStyle = 'rgba(211,246,239,.19)';
    ctx.lineWidth = .65;
    ctx.stroke();
    ctx.restore();
  }

  for (let r = 1; r < rows.length - 1; r++) {
    const y = rows[r];
    const hw = halfWidth(y);
    ctx.beginPath();
    ctx.moveTo(cx - hw - 3, y);
    ctx.quadraticCurveTo(cx, y + 7 * hw / rx, cx + hw + 3, y);
    blockStroke();
  }

  for (let r = 0; r < rows.length - 1; r++) {
    const y1 = rows[r] + 1;
    const y2 = rows[r + 1] - 1;
    const sets = [
      [0],
      [-.48, .48],
      [-.73, -.25, .25, .73],
      [-.53, 0, .53],
      [-.76, -.28, .28, .76],
      [-.52, 0, .52]
    ];
    sets[r].forEach(u => {
      const x1 = cx + u * halfWidth(y1);
      const x2 = cx + u * halfWidth(y2);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo((x1 + x2) / 2 + u * 2, (y1 + y2) / 2, x2, y2);
      blockStroke();
    });
  }

  // Hairline fractures and polished edges in the ice.
  for (let i = 0; i < 23; i++) {
    const x = 238 + rand() * 166;
    const y = 285 + rand() * 83;
    ctx.strokeStyle = `rgba(213,246,239,${.07 + rand() * .11})`;
    ctx.lineWidth = .45;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 3 + rand() * 7, y - 1 - rand() * 3);
    ctx.lineTo(x + 7 + rand() * 7, y + rand() * 2);
    ctx.stroke();
  }
  ctx.restore();

  domePath();
  ctx.strokeStyle = 'rgba(172,224,222,.27)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Entrance tunnel, built from translucent ice courses.
  const entrancePath = () => {
    ctx.beginPath();
    ctx.moveTo(181, 377);
    ctx.lineTo(182, 349);
    ctx.bezierCurveTo(182, 321, 200, 305, 225, 305);
    ctx.bezierCurveTo(251, 305, 270, 326, 271, 351);
    ctx.lineTo(271, 379);
    ctx.quadraticCurveTo(225, 387, 181, 377);
    ctx.closePath();
  };

  entrancePath();
  g = ctx.createLinearGradient(190, 306, 242, 384);
  g.addColorStop(0, '#8dbdbb');
  g.addColorStop(.42, '#568c98');
  g.addColorStop(1, '#28556c');
  ctx.fillStyle = g;
  ctx.fill();

  ctx.save();
  entrancePath();
  ctx.clip();
  ellipseGlow(222, 347, 54, 67, [
    [0, 'rgba(255,209,132,.23)'],
    [.6, 'rgba(106,181,171,.06)'],
    [1, 'rgba(0,0,0,0)']
  ]);

  [333, 356, 375].forEach((y, i) => {
    const hw = [33, 43, 45][i];
    ctx.beginPath();
    ctx.moveTo(225 - hw, y);
    ctx.quadraticCurveTo(225, y + 5, 225 + hw, y);
    blockStroke();
  });
  [[207,309,203,333],[242,311,247,334],[196,334,194,356],[253,334,257,356],[215,357,214,377],[244,357,245,379]].forEach(v => {
    ctx.beginPath();
    ctx.moveTo(v[0], v[1]);
    ctx.lineTo(v[2], v[3]);
    blockStroke();
  });
  ctx.restore();

  entrancePath();
  ctx.strokeStyle = 'rgba(196,232,218,.34)';
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // Deep arched doorway with warm light in its interior.
  ctx.beginPath();
  ctx.moveTo(200, 378);
  ctx.lineTo(200, 351);
  ctx.bezierCurveTo(200, 332, 210, 322, 225, 322);
  ctx.bezierCurveTo(241, 322, 251, 335, 251, 352);
  ctx.lineTo(251, 379);
  ctx.quadraticCurveTo(225, 383, 200, 378);
  ctx.closePath();
  g = ctx.createRadialGradient(226, 363, 2, 225, 353, 42);
  g.addColorStop(0, '#f5c477');
  g.addColorStop(.25, '#b78350');
  g.addColorStop(.55, '#52605b');
  g.addColorStop(.82, '#173440');
  g.addColorStop(1, '#071d2b');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,221,155,.43)';
  ctx.lineWidth = 1.25;
  ctx.stroke();

  ctx.fillStyle = 'rgba(255,221,150,.36)';
  ctx.beginPath();
  ctx.ellipse(226, 376, 20, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,236,187,.25)';
  ctx.lineWidth = .8;
  ctx.beginPath();
  ctx.moveTo(207, 373);
  ctx.quadraticCurveTo(225, 367, 244, 373);
  ctx.stroke();

  // Footsteps between the figure and the doorway.
  const steps = [
    [166, 409, -.22], [177, 402, .12], [181, 395, -.18],
    [193, 390, .15], [197, 384, -.12]
  ];
  steps.forEach((s, i) => {
    ctx.save();
    ctx.translate(s[0], s[1]);
    ctx.rotate(s[2]);
    ctx.fillStyle = `rgba(10,38,54,${.25 - i * .018})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, 3.1, 1.65, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(181,202,199,.17)';
    ctx.lineWidth = .6;
    ctx.beginPath();
    ctx.arc(-.3, -.4, 3.1, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  });

  // The solitary traveler's long, soft shadow.
  ctx.save();
  ctx.filter = 'blur(4px)';
  g = ctx.createLinearGradient(138, 413, 50, 486);
  g.addColorStop(0, 'rgba(3,18,31,.48)');
  g.addColorStop(1, 'rgba(3,18,31,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(130, 410);
  ctx.lineTo(151, 413);
  ctx.lineTo(69, 485);
  ctx.lineTo(34, 492);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = 'rgba(3,18,28,.45)';
  ctx.beginPath();
  ctx.ellipse(141, 418, 20, 4, -.05, 0, Math.PI * 2);
  ctx.fill();

  // Boots and legs.
  ctx.fillStyle = '#06121c';
  ctx.beginPath();
  ctx.moveTo(130, 385);
  ctx.lineTo(140, 386);
  ctx.lineTo(139, 411);
  ctx.lineTo(143, 415);
  ctx.quadraticCurveTo(137, 420, 126, 417);
  ctx.lineTo(129, 410);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(142, 386);
  ctx.lineTo(151, 385);
  ctx.lineTo(153, 409);
  ctx.lineTo(160, 414);
  ctx.quadraticCurveTo(155, 419, 145, 416);
  ctx.lineTo(143, 409);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(105,139,145,.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(133, 391);
  ctx.lineTo(132, 409);
  ctx.moveTo(147, 391);
  ctx.lineTo(150, 408);
  ctx.stroke();

  // Parka body.
  g = ctx.createLinearGradient(123, 354, 157, 383);
  g.addColorStop(0, '#101f29');
  g.addColorStop(.48, '#091720');
  g.addColorStop(1, '#030d15');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(132, 351);
  ctx.quadraticCurveTo(139, 347, 147, 352);
  ctx.quadraticCurveTo(153, 357, 153, 369);
  ctx.lineTo(151, 389);
  ctx.quadraticCurveTo(140, 395, 127, 389);
  ctx.lineTo(125, 370);
  ctx.quadraticCurveTo(125, 357, 132, 351);
  ctx.closePath();
  ctx.fill();

  // Arms, one hanging quietly and one drawn slightly inward.
  ctx.fillStyle = '#08151e';
  ctx.beginPath();
  ctx.moveTo(129, 354);
  ctx.quadraticCurveTo(122, 358, 120, 371);
  ctx.lineTo(122, 383);
  ctx.quadraticCurveTo(125, 386, 129, 382);
  ctx.lineTo(128, 372);
  ctx.lineTo(134, 359);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(148, 354);
  ctx.quadraticCurveTo(155, 357, 158, 369);
  ctx.lineTo(158, 381);
  ctx.quadraticCurveTo(155, 386, 151, 382);
  ctx.lineTo(151, 371);
  ctx.lineTo(145, 360);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#050e16';
  ctx.beginPath();
  ctx.ellipse(125, 383, 3.2, 4.2, -.15, 0, Math.PI * 2);
  ctx.ellipse(154, 383, 3, 4.2, .15, 0, Math.PI * 2);
  ctx.fill();

  // Hood, fur edging, and a small upward-turned profile.
  ctx.fillStyle = '#07131c';
  ctx.beginPath();
  ctx.ellipse(139, 341, 11.5, 12, -.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3d5157';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(139, 341, 9.4, .55, Math.PI * 1.85);
  ctx.stroke();

  ctx.fillStyle = '#776c5d';
  ctx.beginPath();
  ctx.moveTo(143, 334);
  ctx.quadraticCurveTo(148, 336, 147, 340);
  ctx.lineTo(150, 342);
  ctx.lineTo(146, 344);
  ctx.quadraticCurveTo(144, 348, 141, 346);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(202,177,134,.24)';
  ctx.beginPath();
  ctx.arc(145.5, 338.5, 1.2, 0, Math.PI * 2);
  ctx.fill();

  // Parka seams and subtle folds.
  ctx.strokeStyle = 'rgba(78,105,112,.27)';
  ctx.lineWidth = .7;
  ctx.beginPath();
  ctx.moveTo(139, 354);
  ctx.lineTo(139, 389);
  ctx.moveTo(128, 380);
  ctx.quadraticCurveTo(139, 383, 151, 379);
  ctx.moveTo(130, 360);
  ctx.quadraticCurveTo(137, 364, 135, 375);
  ctx.stroke();

  // Auroral rim on one side and warm igloo light on the other.
  ctx.strokeStyle = 'rgba(106,211,192,.46)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(138, 340, 11.3, 1.8, 3.85);
  ctx.moveTo(129, 353);
  ctx.quadraticCurveTo(123, 362, 122, 374);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(244,200,130,.53)';
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.arc(140, 341, 10.8, -.95, .65);
  ctx.moveTo(147, 352);
  ctx.quadraticCurveTo(155, 358, 157, 369);
  ctx.lineTo(157, 379);
  ctx.moveTo(151, 389);
  ctx.lineTo(153, 408);
  ctx.stroke();

  // Barely visible breath in the freezing air.
  ctx.save();
  ctx.filter = 'blur(3px)';
  ctx.fillStyle = 'rgba(205,231,222,.075)';
  ctx.beginPath();
  ctx.ellipse(158, 337, 10, 3.2, -.18, 0, Math.PI * 2);
  ctx.ellipse(169, 334, 13, 4, -.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Ice crystals close to the viewer.
  for (let i = 0; i < 48; i++) {
    const x = rand() * 512;
    const y = 290 + rand() * 220;
    const a = .08 + rand() * .25;
    ctx.fillStyle = `rgba(198,229,226,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, .3 + rand() * .65, 0, Math.PI * 2);
    ctx.fill();
  }

  // Gentle vignette and photographic grain.
  g = ctx.createRadialGradient(260, 250, 120, 256, 256, 370);
  g.addColorStop(0, 'rgba(0,3,12,0)');
  g.addColorStop(.68, 'rgba(0,3,12,.05)');
  g.addColorStop(1, 'rgba(0,3,12,.53)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = grainCanvas.height = 512;
  const gc = grainCanvas.getContext('2d');
  const grain = gc.createImageData(512, 512);
  for (let i = 0; i < grain.data.length; i += 4) {
    const v = rand() * 255;
    grain.data[i] = grain.data[i + 1] = grain.data[i + 2] = v;
    grain.data[i + 3] = 11;
  }
  gc.putImageData(grain, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  ctx.globalAlpha = .42;
  ctx.drawImage(grainCanvas, 0, 0);
  ctx.restore();
}