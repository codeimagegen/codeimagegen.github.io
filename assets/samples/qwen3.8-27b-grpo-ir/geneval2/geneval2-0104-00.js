async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let s = 918273;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function path(points) {
    ctx.beginPath();
    points.forEach((p, i) => {
      if (p.length === 2) i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
      else if (p.length === 6) ctx.bezierCurveTo(...p);
    });
  }

  function glow(x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(255,180,70,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Moody charcoal background
  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, '#101b20');
  bg.addColorStop(.42, '#273136');
  bg.addColorStop(1, '#080e11');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Soft wall illumination
  const wallGlow = ctx.createRadialGradient(263, 230, 10, 263, 230, 290);
  wallGlow.addColorStop(0, 'rgba(100,130,130,.23)');
  wallGlow.addColorStop(.5, 'rgba(53,72,72,.1)');
  wallGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = wallGlow;
  ctx.fillRect(0, 0, W, H);

  // Surface / table
  const table = ctx.createLinearGradient(0, 370, 0, 512);
  table.addColorStop(0, '#263237');
  table.addColorStop(.18, '#1c2529');
  table.addColorStop(1, '#090e10');
  ctx.fillStyle = table;
  ctx.fillRect(0, 374, W, 138);

  ctx.strokeStyle = 'rgba(185,210,198,.13)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 375);
  ctx.lineTo(512, 375);
  ctx.stroke();

  // Table reflection
  const refl = ctx.createRadialGradient(258, 424, 4, 258, 424, 155);
  refl.addColorStop(0, 'rgba(255,177,75,.15)');
  refl.addColorStop(.35, 'rgba(180,125,70,.06)');
  refl.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = refl;
  ctx.fillRect(80, 370, 360, 140);

  // Trumpet shadow
  ctx.save();
  ctx.filter = 'blur(11px)';
  ctx.fillStyle = 'rgba(0,0,0,.42)';
  path([
    [118, 309], [143, 292], [337, 277],
    [337, 277], [348, 283], [351, 297],
    [351, 297], [340, 307], [322, 306],
    [139, 323], [118, 309]
  ]);
  ctx.fill();
  ctx.restore();

  // Trumpet lead pipe behind candle
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Main long tube, glass outer
  ctx.lineWidth = 24;
  ctx.strokeStyle = 'rgba(161,213,215,.12)';
  path([
    [107, 263],
    [107, 263], [170, 253], [258, 250],
    [258, 250], [299, 247], [329, 260]
  ]);
  ctx.stroke();

  ctx.lineWidth = 17;
  ctx.strokeStyle = 'rgba(211,250,245,.18)';
  path([
    [109, 259],
    [109, 259], [175, 251], [259, 248],
    [259, 248], [299, 246], [329, 258]
  ]);
  ctx.stroke();

  ctx.lineWidth = 9;
  ctx.strokeStyle = 'rgba(8,37,42,.54)';
  path([
    [110, 264],
    [110, 264], [174, 257], [258, 254],
    [258, 254], [302, 252], [330, 263]
  ]);
  ctx.stroke();

  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(239,255,248,.62)';
  path([
    [115, 255],
    [115, 255], [181, 248], [259, 245],
    [259, 245], [301, 244], [326, 254]
  ]);
  ctx.stroke();

  // Lower valve loop tubing
  ctx.lineWidth = 15;
  ctx.strokeStyle = 'rgba(177,226,225,.13)';
  path([
    [220, 256],
    [220, 256], [220, 312], [255, 321],
    [255, 321], [302, 330], [311, 285],
    [311, 285], [313, 272], [328, 264]
  ]);
  ctx.stroke();
  ctx.lineWidth = 8;
  ctx.strokeStyle = 'rgba(6,39,43,.5)';
  path([
    [221, 259],
    [221, 259], [224, 305], [257, 313],
    [257, 313], [299, 320], [306, 286],
    [306, 286], [308, 272], [329, 266]
  ]);
  ctx.stroke();

  // Valve casing stems
  for (const x of [229, 250, 271]) {
    const vg = ctx.createLinearGradient(x - 7, 0, x + 8, 0);
    vg.addColorStop(0, 'rgba(10,46,49,.75)');
    vg.addColorStop(.38, 'rgba(172,226,221,.32)');
    vg.addColorStop(.62, 'rgba(236,255,244,.45)');
    vg.addColorStop(1, 'rgba(10,42,45,.68)');
    ctx.fillStyle = vg;
    ctx.fillRect(x - 7, 216, 14, 58);
    ctx.strokeStyle = 'rgba(230,255,250,.48)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x - 7, 216, 14, 58);

    ctx.fillStyle = 'rgba(12,43,46,.72)';
    ctx.beginPath();
    ctx.ellipse(x, 214, 10, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(224,255,248,.55)';
    ctx.stroke();

    ctx.fillStyle = 'rgba(218,255,247,.22)';
    ctx.fillRect(x - 3, 219, 2, 45);
  }

  // Valve buttons and caps
  for (const x of [229, 250, 271]) {
    ctx.fillStyle = 'rgba(170,225,220,.2)';
    ctx.fillRect(x - 3, 190, 6, 25);
    ctx.beginPath();
    ctx.ellipse(x, 190, 10, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(239,255,250,.56)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.28)';
    ctx.beginPath();
    ctx.moveTo(x - 7, 194);
    ctx.lineTo(x + 7, 194);
    ctx.stroke();
  }

  // Mouthpiece at left
  ctx.fillStyle = 'rgba(205,245,241,.23)';
  path([
    [83, 249], [83, 249], [94, 251], [106, 255],
    [106, 255], [95, 259], [83, 261],
    [83, 261], [83, 249]
  ]);
  ctx.fill();
  ctx.strokeStyle = 'rgba(240,255,252,.55)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = 'rgba(222,255,249,.25)';
  ctx.beginPath();
  ctx.ellipse(82, 255, 6, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(241,255,252,.56)';
  ctx.stroke();

  // Bell flare
  const bell = ctx.createLinearGradient(319, 0, 401, 0);
  bell.addColorStop(0, 'rgba(148,207,207,.12)');
  bell.addColorStop(.48, 'rgba(226,255,249,.24)');
  bell.addColorStop(1, 'rgba(82,139,143,.14)');
  ctx.fillStyle = bell;
  path([
    [318, 258],
    [318, 258], [347, 249], [373, 211],
    [373, 211], [380, 199], [398, 196],
    [398, 196], [407, 198], [410, 218],
    [410, 218], [412, 239], [405, 270],
    [405, 270], [397, 293], [378, 296],
    [378, 296], [367, 288], [365, 278],
    [365, 278], [343, 271], [318, 270]
  ]);
  ctx.fill();
  ctx.strokeStyle = 'rgba(224,255,250,.52)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Bell inner opening
  const inner = ctx.createRadialGradient(385, 242, 3, 386, 242, 31);
  inner.addColorStop(0, 'rgba(3,18,20,.9)');
  inner.addColorStop(.55, 'rgba(22,66,68,.6)');
  inner.addColorStop(1, 'rgba(210,255,246,.38)');
  ctx.fillStyle = inner;
  ctx.beginPath();
  ctx.ellipse(389, 242, 16, 45, .08, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(236,255,250,.68)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Glass reflections
  ctx.strokeStyle = 'rgba(255,255,255,.48)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(342, 263);
  ctx.bezierCurveTo(353, 246, 361, 221, 381, 207);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(180,244,239,.4)';
  ctx.beginPath();
  ctx.moveTo(145, 253);
  ctx.bezierCurveTo(182, 250, 215, 248, 242, 248);
  ctx.stroke();

  // Fine glass imperfections
  for (let i = 0; i < 36; i++) {
    const x = 110 + rand() * 270;
    const y = 218 + rand() * 104;
    ctx.fillStyle = `rgba(230,255,250,${.04 + rand() * .1})`;
    ctx.fillRect(x, y, .7, .7);
  }
  ctx.restore();

  // Candle glow behind body
  glow(256, 170, 118, 'rgba(255,166,54,.22)');
  glow(256, 185, 64, 'rgba(255,194,76,.27)');

  // Candle shadow
  ctx.save();
  ctx.filter = 'blur(8px)';
  ctx.fillStyle = 'rgba(0,0,0,.58)';
  ctx.beginPath();
  ctx.ellipse(260, 451, 70, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Candle body
  const wax = ctx.createLinearGradient(205, 0, 311, 0);
  wax.addColorStop(0, '#806247');
  wax.addColorStop(.12, '#c5a77b');
  wax.addColorStop(.37, '#ead4a4');
  wax.addColorStop(.58, '#f1dcae');
  wax.addColorStop(.83, '#b99568');
  wax.addColorStop(1, '#664c39');
  ctx.fillStyle = wax;
  path([
    [211, 231],
    [211, 231], [215, 217], [233, 211],
    [233, 211], [269, 204], [291, 213],
    [291, 213], [305, 220], [305, 242],
    [305, 242], [302, 426], [300, 442],
    [300, 442], [285, 455], [258, 457],
    [258, 457], [228, 454], [213, 441],
    [213, 441], [210, 421], [211, 231]
  ]);
  ctx.fill();

  // Candle side warm light
  const sideGlow = ctx.createLinearGradient(210, 0, 306, 0);
  sideGlow.addColorStop(0, 'rgba(255,179,80,0)');
  sideGlow.addColorStop(.53, 'rgba(255,204,113,.19)');
  sideGlow.addColorStop(1, 'rgba(255,129,55,0)');
  ctx.fillStyle = sideGlow;
  ctx.fillRect(211, 230, 94, 220);

  // Candle vertical texture
  ctx.globalAlpha = .18;
  for (let i = 0; i < 15; i++) {
    const x = 220 + i * 5 + rand() * 2;
    ctx.strokeStyle = i % 2 ? '#fff0c5' : '#704f38';
    ctx.lineWidth = .55;
    ctx.beginPath();
    ctx.moveTo(x, 245 + rand() * 15);
    ctx.bezierCurveTo(x - 2, 310, x + 3, 378, x + rand() * 2, 438);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Melted wax drips
  ctx.fillStyle = '#efd7a5';
  path([
    [214, 239], [214, 239], [222, 238], [224, 242],
    [224, 242], [225, 267], [220, 274],
    [220, 274], [216, 272], [215, 264], [214, 239]
  ]);
  ctx.fill();
  path([
    [281, 220], [289, 219], [291, 223],
    [291, 223], [290, 252], [285, 258],
    [285, 258], [281, 253], [282, 242], [281, 220]
  ]);
  ctx.fill();

  // Candle top
  const top = ctx.createRadialGradient(254, 218, 3, 257, 221, 49);
  top.addColorStop(0, '#fff0bd');
  top.addColorStop(.42, '#dfbd80');
  top.addColorStop(1, '#806044');
  ctx.fillStyle = top;
  ctx.beginPath();
  ctx.ellipse(257, 222, 47, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,234,175,.5)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Wax pool around wick
  ctx.fillStyle = 'rgba(124,77,38,.55)';
  ctx.beginPath();
  ctx.ellipse(257, 222, 21, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,213,125,.34)';
  ctx.beginPath();
  ctx.ellipse(257, 220, 14, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wick
  ctx.strokeStyle = '#30221b';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(257, 221);
  ctx.quadraticCurveTo(255, 207, 259, 198);
  ctx.stroke();

  // Flame outer glow
  glow(258, 174, 55, 'rgba(255,143,25,.42)');
  glow(258, 179, 27, 'rgba(255,223,118,.62)');

  // Flame
  ctx.save();
  ctx.translate(258, 180);
  const flame = ctx.createRadialGradient(0, 11, 2, 0, 0, 31);
  flame.addColorStop(0, '#fffde0');
  flame.addColorStop(.3, '#ffe36c');
  flame.addColorStop(.68, '#ff9425');
  flame.addColorStop(1, 'rgba(239,77,12,0)');
  ctx.fillStyle = flame;
  path([
    [0, 13],
    [0, 13], [-15, 4], [-10, -9],
    [-10, -9], [-4, -21], [1, -35],
    [1, -35], [10, -18], [13, -7],
    [13, -7], [18, 5], [8, 12],
    [8, 12], [4, 16], [0, 13]
  ]);
  ctx.fill();

  ctx.fillStyle = 'rgba(84,145,255,.82)';
  path([
    [0, 14], [-5, 5], [0, -6],
    [0, -6], [5, 5], [0, 14]
  ]);
  ctx.fill();

  ctx.fillStyle = '#fffde9';
  ctx.beginPath();
  ctx.ellipse(0, 7, 4, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Base highlight
  ctx.strokeStyle = 'rgba(255,217,147,.36)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(218, 438);
  ctx.bezierCurveTo(232, 452, 280, 460, 297, 440);
  ctx.stroke();

  // Floating warm motes
  for (let i = 0; i < 18; i++) {
    const x = 145 + rand() * 225;
    const y = 90 + rand() * 280;
    const r = .3 + rand() * 1.1;
    ctx.fillStyle = `rgba(255,202,108,${.04 + rand() * .12})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}