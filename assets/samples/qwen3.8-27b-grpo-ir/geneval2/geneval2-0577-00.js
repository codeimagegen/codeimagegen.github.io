async function render(stage) {
  const canvas = document.createElement('canvas');
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const W = 512, H = 512;
  const rand = (a, b) => a + Math.random() * (b - a);

  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = lw, ctx.stroke();
  }

  function path(points, fill, stroke, lw = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = lw, ctx.stroke();
  }

  // Soft studio background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#332340');
  bg.addColorStop(0.48, '#574066');
  bg.addColorStop(1, '#221a31');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const halo = ctx.createRadialGradient(256, 192, 25, 256, 205, 280);
  halo.addColorStop(0, 'rgba(236,205,232,.27)');
  halo.addColorStop(.55, 'rgba(142,99,166,.10)');
  halo.addColorStop(1, 'rgba(10,6,20,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, W, H);

  // Ground shadow
  ctx.save();
  ctx.filter = 'blur(14px)';
  ellipse(257, 462, 181, 31, 'rgba(8,3,16,.62)');
  ctx.restore();

  // Five clocks behind the scene
  const clocks = [
    [82, 188, 61, '#a98c71', 10, 12],
    [169, 112, 66, '#c5ad75', 11, 2],
    [262, 168, 68, '#b18b65', 12, 7],
    [349, 104, 64, '#d0b27b', 10, 5],
    [435, 184, 60, '#9d8069', 11, 9]
  ];

  function clock(x, y, r, face, hour, minute) {
    ctx.save();
    ctx.shadowColor = 'rgba(11,7,17,.65)';
    ctx.shadowBlur = 13;
    ctx.shadowOffsetY = 7;
    ellipse(x, y, r + 8, r + 8, '#241a25');
    ctx.restore();

    const brass = ctx.createRadialGradient(x - r * .3, y - r * .4, 3, x, y, r + 9);
    brass.addColorStop(0, '#f0d997');
    brass.addColorStop(.42, '#b99252');
    brass.addColorStop(.78, '#67482e');
    brass.addColorStop(1, '#241b21');
    ellipse(x, y, r + 8, r + 8, brass, '#e1bd75', 1.2);

    const faceGrad = ctx.createRadialGradient(x - r * .25, y - r * .3, 2, x, y, r);
    faceGrad.addColorStop(0, '#fff5d9');
    faceGrad.addColorStop(.65, face);
    faceGrad.addColorStop(1, '#80624a');
    ellipse(x, y, r, r, faceGrad, '#4c372e', 2);

    ellipse(x, y, r - 6, r - 6, 'rgba(255,245,214,.12)', '#ead6a5', 1);

    // tick marks
    ctx.save();
    ctx.translate(x, y);
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      ctx.save();
      ctx.rotate(a);
      ctx.strokeStyle = i % 3 === 0 ? '#503c37' : '#806457';
      ctx.lineWidth = i % 3 === 0 ? 2.5 : 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -r + 10);
      ctx.lineTo(0, -r + (i % 3 === 0 ? 19 : 15));
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    function hand(a, len, width, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(-4, 1);
      ctx.lineTo(0, -len);
      ctx.stroke();
      ctx.restore();
    }

    hand(hour * Math.PI / 6 + minute * Math.PI / 360, r * .43, 4, '#403139');
    hand(minute * Math.PI / 30, r * .62, 2.4, '#342832');
    ellipse(x, y, 5, 5, '#b99250', '#4b332c', 1);
    ellipse(x - 1, y - 1, 1.5, 1.5, '#f4d98c');

    // glass gleam
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r - 3, Math.PI * 1.1, Math.PI * 1.75);
    ctx.strokeStyle = 'rgba(255,255,255,.42)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }

  clocks.forEach(c => clock(...c));

  // Koala ears behind head
  ctx.save();
  ctx.shadowColor = 'rgba(13,5,20,.55)';
  ctx.shadowBlur = 10;
  ellipse(139, 333, 65, 69, '#6c426f', '#35233d', 3);
  ellipse(373, 333, 65, 69, '#6c426f', '#35233d', 3);
  ctx.restore();

  ellipse(139, 335, 43, 47, '#b67ca7', '#4d2c54', 2);
  ellipse(373, 335, 43, 47, '#b67ca7', '#4d2c54', 2);
  ellipse(132, 325, 23, 27, 'rgba(235,174,208,.28)');
  ellipse(366, 325, 23, 27, 'rgba(235,174,208,.28)');

  // Koala body
  const body = ctx.createRadialGradient(235, 382, 25, 256, 420, 170);
  body.addColorStop(0, '#a8699d');
  body.addColorStop(.55, '#754173');
  body.addColorStop(1, '#3e2549');
  ellipse(256, 423, 146, 103, body, '#2c1b36', 4);

  // arms
  ctx.save();
  ctx.rotate(-.18);
  ellipse(145, 428, 57, 35, '#71416f', '#31203d', 3);
  ctx.restore();
  ctx.save();
  ctx.rotate(.18);
  ellipse(367, 428, 57, 35, '#71416f', '#31203d', 3);
  ctx.restore();

  // Koala head
  const head = ctx.createRadialGradient(218, 315, 20, 256, 350, 130);
  head.addColorStop(0, '#bd7fab');
  head.addColorStop(.47, '#956092');
  head.addColorStop(1, '#513051');
  ellipse(256, 360, 106, 101, head, '#301d36', 4);

  // forehead highlight
  ctx.save();
  ctx.globalAlpha = .24;
  ellipse(226, 315, 42, 28, '#f2c8df');
  ctx.restore();

  // eyes
  ellipse(215, 356, 18, 22, '#2b1c31', '#201426', 2);
  ellipse(297, 356, 18, 22, '#2b1c31', '#201426', 2);
  ellipse(210, 349, 5, 6, 'rgba(255,244,255,.8)');
  ellipse(292, 349, 5, 6, 'rgba(255,244,255,.8)');
  ellipse(219, 365, 7, 5, 'rgba(177,107,164,.4)');
  ellipse(301, 365, 7, 5, 'rgba(177,107,164,.4)');

  // muzzle
  ellipse(256, 393, 57, 42, '#c794b7', '#563253', 2);
  ellipse(256, 382, 24, 18, '#292033', '#17101e', 2);
  ellipse(250, 376, 7, 4, 'rgba(255,255,255,.25)');
  ctx.strokeStyle = '#4c2a47';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(256, 399);
  ctx.quadraticCurveTo(255, 410, 241, 411);
  ctx.moveTo(256, 400);
  ctx.quadraticCurveTo(257, 410, 271, 411);
  ctx.stroke();

  // Fur texture
  ctx.save();
  ctx.globalAlpha = .22;
  for (let i = 0; i < 100; i++) {
    const x = rand(160, 352), y = rand(280, 450);
    if (((x - 256) / 105) ** 2 + ((y - 360) / 102) ** 2 < 1) {
      ctx.strokeStyle = i % 2 ? '#e4a6ca' : '#3b2342';
      ctx.lineWidth = rand(.5, 1.3);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + rand(-3, 3), y + rand(2, 6));
      ctx.stroke();
    }
  }
  ctx.restore();

  // Stone candle shadow on koala
  ctx.save();
  ctx.filter = 'blur(7px)';
  ellipse(256, 294, 74, 18, 'rgba(22,10,25,.55)');
  ctx.restore();

  // Stone candle body
  ctx.save();
  ctx.shadowColor = 'rgba(10,7,13,.65)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 8;
  const stone = ctx.createLinearGradient(190, 205, 322, 304);
  stone.addColorStop(0, '#d5d0c9');
  stone.addColorStop(.25, '#8e8e91');
  stone.addColorStop(.52, '#c6c0b8');
  stone.addColorStop(.78, '#716f75');
  stone.addColorStop(1, '#4d4b53');
  path([[205, 210], [307, 210], [318, 286], [301, 298], [211, 298], [194, 284]], stone, '#48464d', 3);
  ctx.restore();

  // Stone top cap
  const top = ctx.createRadialGradient(242, 203, 4, 256, 212, 61);
  top.addColorStop(0, '#e8e1d7');
  top.addColorStop(.48, '#aaa7a5');
  top.addColorStop(1, '#57565d');
  ellipse(256, 210, 53, 18, top, '#45434a', 3);

  // Chipped wax-like stone rim
  ctx.fillStyle = '#77747a';
  path([[204,212],[213,207],[222,210],[232,204],[242,209],[253,203],[266,209],[278,204],[289,209],[304,205],[308,213],[293,217],[276,214],[260,219],[242,214],[225,218]], '#817e80');
  ellipse(256, 211, 38, 9, 'rgba(236,228,213,.17)', '#e1d9cd', 1);

  // Candle flame socket
  ellipse(256, 211, 9, 4, '#4c4748');
  ctx.fillStyle = '#443c3b';
  ctx.fillRect(253, 197, 6, 15);

  // Flame glow
  ctx.save();
  ctx.filter = 'blur(10px)';
  ellipse(256, 178, 27, 34, 'rgba(255,176,55,.34)');
  ctx.restore();

  // Flame
  const flame = ctx.createRadialGradient(253, 185, 2, 256, 183, 25);
  flame.addColorStop(0, '#fff9ba');
  flame.addColorStop(.38, '#ffd357');
  flame.addColorStop(.76, '#f07824');
  flame.addColorStop(1, 'rgba(197,50,24,0)');
  path([[256,157],[270,180],[266,194],[257,200],[247,193],[245,180]], flame, '#f07824', 1);
  path([[256,170],[263,185],[259,193],[254,189],[252,181]], '#fff5b0');

  // Stone cracks and mottling
  ctx.strokeStyle = 'rgba(53,51,58,.58)';
  ctx.lineWidth = 1.4;
  const cracks = [
    [[223,230],[231,241],[226,250],[235,260],[231,275]],
    [[280,224],[274,237],[282,246],[277,259]],
    [[250,278],[258,268],[269,271],[273,287]],
    [[211,267],[220,269],[224,278]]
  ];
  cracks.forEach(line => {
    ctx.beginPath();
    line.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p));
    ctx.stroke();
  });

  ctx.save();
  ctx.globalAlpha = .2;
  for (let i = 0; i < 55; i++) {
    const x = rand(204, 305), y = rand(220, 290);
    ellipse(x, y, rand(.7, 2.2), rand(.7, 2.2), i % 2 ? '#414047' : '#f1ede4');
  }
  ctx.restore();

  // Candle highlight edge
  ctx.strokeStyle = 'rgba(255,255,255,.36)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(211, 220);
  ctx.lineTo(220, 281);
  ctx.stroke();

  // Foreground vignette
  const vignette = ctx.createRadialGradient(256, 256, 190, 256, 256, 370);
  vignette.addColorStop(.62, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(10,4,15,.46)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}