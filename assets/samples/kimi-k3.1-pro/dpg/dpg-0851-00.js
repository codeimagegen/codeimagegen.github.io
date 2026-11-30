async function render(stage) {
  const canvas = document.createElement('canvas');
  const dpr = 2;
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  let seed = 814723;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const TAU = Math.PI * 2;

  function line(points, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.stroke();
    ctx.restore();
  }

  function smudge(x, y, rx, ry, alpha, color = '48,51,46') {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(${color},${alpha})`);
    g.addColorStop(0.45, `rgba(${color},${alpha * 0.55})`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // Weathered white plaster wall.
  const wall = ctx.createLinearGradient(0, 0, 512, 512);
  wall.addColorStop(0, '#f3f2eb');
  wall.addColorStop(0.48, '#e6e6df');
  wall.addColorStop(1, '#cdd0c9');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 512, 512);

  smudge(94, 118, 180, 155, 0.055, '255,255,250');
  smudge(451, 89, 130, 170, 0.06, '255,255,250');
  smudge(270, 438, 285, 74, 0.19, '61,65,57');
  smudge(29, 319, 42, 172, 0.13, '70,72,65');
  smudge(236, 261, 31, 213, 0.12, '63,67,60');
  smudge(489, 375, 47, 112, 0.10, '62,64,59');

  // Irregular accumulated dirt and rain streaks.
  ctx.save();
  ctx.filter = 'blur(1.1px)';
  for (let i = 0; i < 46; i++) {
    const x = rnd() * 512;
    const y = 20 + rnd() * 420;
    const len = 18 + rnd() * 105;
    const w = 1 + rnd() * 8;
    const g = ctx.createLinearGradient(x, y, x, y + len);
    g.addColorStop(0, `rgba(57,61,54,${0.025 + rnd() * 0.08})`);
    g.addColorStop(1, 'rgba(57,61,54,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x - w, y);
    ctx.bezierCurveTo(x - w * 0.3, y + len * 0.3, x - w * 1.1, y + len * 0.65, x, y + len);
    ctx.bezierCurveTo(x + w * 0.7, y + len * 0.65, x + w * 0.3, y + len * 0.25, x + w, y);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  for (let i = 0; i < 95; i++) {
    const x = rnd() * 512;
    const y = 385 + rnd() * 84;
    smudge(x, y, 3 + rnd() * 20, 2 + rnd() * 12, 0.025 + rnd() * 0.095);
  }

  smudge(222, 258, 27, 41, 0.17);
  smudge(27, 232, 20, 47, 0.11);
  smudge(340, 335, 61, 23, 0.10);
  smudge(421, 359, 57, 19, 0.13);
  smudge(278, 376, 49, 19, 0.12);

  // Scrapes and hairline cracks in the plaster.
  for (let i = 0; i < 85; i++) {
    const x = rnd() * 512;
    const y = 20 + rnd() * 430;
    const len = 2 + rnd() * 16;
    line([[x, y], [x + (rnd() - 0.5) * 3, y + len]], '#676b63', 0.35 + rnd() * 0.45, 0.08 + rnd() * 0.13);
  }
  line([[464, 85], [461, 106], [465, 119], [460, 139], [462, 151]], '#777a72', 0.65, 0.25);
  line([[17, 352], [26, 347], [31, 350], [39, 343]], '#6b6e66', 0.7, 0.21);

  // Door surround and recessed opening.
  ctx.save();
  ctx.shadowColor = 'rgba(25,32,27,0.35)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 4;
  const surround = ctx.createLinearGradient(40, 0, 233, 0);
  surround.addColorStop(0, '#c9cbc3');
  surround.addColorStop(0.18, '#f2f0e7');
  surround.addColorStop(0.78, '#dedfd7');
  surround.addColorStop(1, '#b7bbb3');
  ctx.fillStyle = surround;
  ctx.fillRect(41, 42, 190, 419);
  ctx.restore();

  ctx.fillStyle = '#f5f2e9';
  ctx.fillRect(43, 43, 186, 9);
  ctx.fillStyle = '#b5b9b1';
  ctx.fillRect(43, 52, 5, 406);
  ctx.fillStyle = '#939b91';
  ctx.fillRect(224, 51, 7, 410);

  const reveal = ctx.createLinearGradient(53, 0, 220, 0);
  reveal.addColorStop(0, '#34453b');
  reveal.addColorStop(0.15, '#182d23');
  reveal.addColorStop(0.85, '#183226');
  reveal.addColorStop(1, '#101d18');
  ctx.fillStyle = reveal;
  ctx.fillRect(52, 53, 172, 405);

  const door = ctx.createLinearGradient(59, 0, 214, 0);
  door.addColorStop(0, '#0c6339');
  door.addColorStop(0.18, '#168749');
  door.addColorStop(0.53, '#239b53');
  door.addColorStop(0.82, '#147c43');
  door.addColorStop(1, '#07542f');
  ctx.fillStyle = door;
  ctx.fillRect(60, 60, 153, 393);

  const doorVertical = ctx.createLinearGradient(0, 60, 0, 453);
  doorVertical.addColorStop(0, 'rgba(255,255,220,0.10)');
  doorVertical.addColorStop(0.5, 'rgba(255,255,255,0)');
  doorVertical.addColorStop(1, 'rgba(0,25,12,0.18)');
  ctx.fillStyle = doorVertical;
  ctx.fillRect(60, 60, 153, 393);

  function panel(x, y, w, h) {
    ctx.fillStyle = '#075c33';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(111,190,125,0.50)';
    ctx.fillRect(x + 2, y + 2, w - 4, 3);
    ctx.fillRect(x + 2, y + 2, 3, h - 4);
    ctx.fillStyle = 'rgba(0,39,20,0.62)';
    ctx.fillRect(x + 2, y + h - 5, w - 4, 3);
    ctx.fillRect(x + w - 5, y + 2, 3, h - 4);

    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#147a42');
    g.addColorStop(0.52, '#1b8b49');
    g.addColorStop(1, '#0b6839');
    ctx.fillStyle = g;
    ctx.fillRect(x + 8, y + 8, w - 16, h - 16);
    ctx.strokeStyle = 'rgba(1,47,24,0.48)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 8.5, y + 8.5, w - 17, h - 17);
  }

  panel(74, 80, 125, 108);
  panel(74, 207, 125, 102);
  panel(74, 328, 125, 98);

  // Fine vertical wear in the green paint.
  ctx.save();
  ctx.beginPath();
  ctx.rect(60, 60, 153, 393);
  ctx.clip();
  for (let i = 0; i < 330; i++) {
    const x = 61 + rnd() * 151;
    const y = 60 + rnd() * 390;
    const len = 2 + rnd() * 25;
    line([[x, y], [x + (rnd() - 0.5) * 0.6, y + len]], rnd() > 0.5 ? '#a2c39d' : '#003f25', 0.35, 0.035 + rnd() * 0.075);
  }
  for (let i = 0; i < 25; i++) {
    const x = 66 + rnd() * 140;
    const y = 405 + rnd() * 44;
    line([[x, y], [x + 2 + rnd() * 8, y - rnd() * 3]], '#b1b59b', 0.7, 0.18);
  }
  ctx.restore();

  // Dark metal lock and handle.
  smudge(194, 270, 14, 31, 0.18, '0,30,17');
  const plate = ctx.createLinearGradient(187, 0, 199, 0);
  plate.addColorStop(0, '#242a25');
  plate.addColorStop(0.45, '#6f7567');
  plate.addColorStop(1, '#161b18');
  ctx.fillStyle = plate;
  ctx.fillRect(187, 249, 11, 46);
  ctx.fillStyle = '#171c18';
  ctx.beginPath();
  ctx.arc(192.5, 263, 2.4, 0, TAU);
  ctx.fill();
  line([[192, 270], [181, 270], [179, 273]], '#151b17', 5);
  line([[191, 269], [181, 269]], '#73776b', 1, 0.65);
  ctx.fillStyle = '#111713';
  ctx.beginPath();
  ctx.arc(192.5, 282, 2.1, 0, TAU);
  ctx.fill();
  ctx.fillRect(191.8, 282, 1.4, 4);

  for (const y of [107, 392]) {
    ctx.fillStyle = '#0a4c2c';
    ctx.fillRect(60, y, 5, 25);
    ctx.fillStyle = 'rgba(108,139,107,0.45)';
    ctx.fillRect(60, y + 2, 1, 21);
  }

  // Stone threshold and pavement.
  const step = ctx.createLinearGradient(0, 451, 0, 469);
  step.addColorStop(0, '#a6aaa1');
  step.addColorStop(0.25, '#d0d0c6');
  step.addColorStop(1, '#777e76');
  ctx.fillStyle = step;
  ctx.beginPath();
  ctx.moveTo(46, 453);
  ctx.lineTo(224, 453);
  ctx.lineTo(237, 467);
  ctx.lineTo(35, 467);
  ctx.closePath();
  ctx.fill();

  const ground = ctx.createLinearGradient(0, 464, 0, 512);
  ground.addColorStop(0, '#a4a79f');
  ground.addColorStop(1, '#737972');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 466, 512, 46);
  line([[0, 466], [512, 466]], '#646b64', 1.3, 0.65);
  line([[0, 492], [512, 487]], '#5e655e', 0.8, 0.35);
  line([[139, 467], [119, 512]], '#5e655e', 0.8, 0.25);
  line([(383), 467, (399), 512], '#5e655e', 0.8, 0.25);

  for (let i = 0; i < 80; i++) {
    const x = rnd() * 512;
    const y = 468 + rnd() * 44;
    line([[x, y], [x + rnd() * 5, y + rnd() * 1.5]], rnd() > 0.5 ? '#d0d1c7' : '#3f4740', 0.5, 0.15);
  }

  // Bicycle's soft shadows on wall and pavement.
  ctx.save();
  ctx.filter = 'blur(7px)';
  ctx.fillStyle = 'rgba(20,25,22,0.25)';
  ctx.beginPath();
  ctx.ellipse(333, 480, 174, 12, -0.015, 0, TAU);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(7, 5);
  ctx.filter = 'blur(2.5px)';
  ctx.globalAlpha = 0.14;
  const shadowSegments = [
    [[260, 405], [298, 320], [326, 409], [260, 405]],
    [[298, 320], [376, 322], [384, 350], [326, 409]],
    [[384, 350], [421, 405]],
    [[298, 320], [293, 284]],
    [[376, 322], [371, 278], [387, 264], [404, 264]]
  ];
  for (const p of shadowSegments) line(p, '#172019', 8);
  ctx.restore();

  const rear = { x: 260, y: 405, r: 73 };
  const front = { x: 421, y: 405, r: 73 };

  function wheel(w) {
    const { x, y, r } = w;

    // Spokes and hub.
    ctx.save();
    ctx.strokeStyle = 'rgba(74,80,75,0.60)';
    ctx.lineWidth = 0.62;
    for (let i = 0; i < 32; i++) {
      const a = i * TAU / 32;
      const ha = a + (i % 2 ? 0.24 : -0.24);
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(ha) * 5, y + Math.sin(ha) * 5);
      ctx.lineTo(x + Math.cos(a) * (r - 9), y + Math.sin(a) * (r - 9));
      ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = '#252a27';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(x, y, r - 10, 0, TAU);
    ctx.stroke();

    ctx.strokeStyle = '#979b91';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.arc(x, y, r - 7.5, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(230,229,211,0.55)';
    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.arc(x - 0.5, y - 0.7, r - 8.5, Math.PI * 1.05, Math.PI * 1.82);
    ctx.stroke();

    ctx.strokeStyle = '#111513';
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = '#343936';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x, y, r - 2.4, 0, TAU);
    ctx.stroke();

    // Tire tread.
    for (let i = 0; i < 56; i++) {
      const a = i * TAU / 56;
      const x1 = x + Math.cos(a) * (r - 3.2);
      const y1 = y + Math.sin(a) * (r - 3.2);
      const x2 = x + Math.cos(a + 0.012) * (r + 3.1);
      const y2 = y + Math.sin(a + 0.012) * (r + 3.1);
      line([[x1, y1], [x2, y2]], '#4c504b', 0.65, 0.43);
    }

    const hub = ctx.createRadialGradient(x - 2, y - 2, 1, x, y, 8);
    hub.addColorStop(0, '#a2a499');
    hub.addColorStop(0.35, '#4c524d');
    hub.addColorStop(1, '#101512');
    ctx.fillStyle = hub;
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#171c19';
    ctx.beginPath();
    ctx.arc(x, y, 2.4, 0, TAU);
    ctx.fill();
  }

  wheel(rear);
  wheel(front);

  // Narrow black mudguards.
  ctx.strokeStyle = '#161b18';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(rear.x, rear.y, rear.r + 5, Math.PI * 1.06, Math.PI * 1.91);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(front.x, front.y, front.r + 5, Math.PI * 1.09, Math.PI * 1.91);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(108,113,104,0.55)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.arc(rear.x, rear.y, rear.r + 6.2, Math.PI * 1.12, Math.PI * 1.70);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(front.x, front.y, front.r + 6.2, Math.PI * 1.15, Math.PI * 1.72);
  ctx.stroke();

  line([[260, 405], [204, 369]], '#252a26', 1.3, 0.9);
  line([[421, 405], [467, 367]], '#252a26', 1.3, 0.9);

  // Frame geometry.
  const A = [260, 405], C = [326, 409], S = [298, 320];
  const H = [376, 322], B = [384, 350], F = [421, 405];

  function tube(p1, p2, width = 7) {
    line([p1, p2], '#080d0b', width + 2.2);
    line([p1, p2], '#171d1a', width);
    line([[p1[0] - 0.7, p1[1] - 1], [p2[0] - 0.7, p2[1] - 1]], '#4c554e', 1.05, 0.68);
  }

  tube(A, S, 5);
  tube(A, C, 5);
  tube(S, C, 7);
  tube(S, H, 8);
  tube(H, B, 8);
  tube(B, C, 8);
  tube([265, 405], [302, 324], 3.2);
  tube([260, 409], [326, 413], 3.2);

  // Front fork with two subtly separated blades.
  line([[378, 326], [386, 351], [416, 405]], '#0b100e', 7);
  line([[384, 348], [425, 405]], '#151b18', 5.5);
  line([[382, 349], [419, 403]], '#586058', 0.9, 0.65);

  // Seat post and clamp.
  tube(S, [293, 285], 5.5);
  line([[291, 317], [304, 317]], '#0a0f0d', 5);
  line([[291, 316], [302, 316]], '#70766c', 0.8, 0.7);

  // Chain and drivetrain.
  line([[260, 401], [325, 396]], '#171b17', 3.2);
  line([[260, 409], [326, 422]], '#171b17', 3.2);
  line([[261, 401], [324, 397]], '#898777', 0.75, 0.65);
  line([[261, 409], [324, 421]], '#77776b', 0.75, 0.55);

  ctx.fillStyle = '#151a17';
  ctx.beginPath();
  ctx.arc(C[0], C[1], 15, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#7d8075';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(C[0], C[1], 11.5, 0, TAU);
  ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const a = i * TAU / 5;
    line([[C[0], C[1]], [C[0] + Math.cos(a) * 10, C[1] + Math.sin(a) * 10]], '#555c54', 1.2);
  }
  ctx.fillStyle = '#0b100e';
  ctx.beginPath();
  ctx.arc(C[0], C[1], 4, 0, TAU);
  ctx.fill();

  line([[326, 409], [340, 422]], '#242a25', 4);
  line([[326, 409], [313, 395]], '#444a43', 3);
  line([[335, 423], [350, 423]], '#0c110f', 5);
  line([[304, 394], [316, 394]], '#111613', 4);
  line([[340, 422], [340, 463], [349, 469]], '#202621', 2.2);

  // Brake cables.
  ctx.strokeStyle = '#171c19';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(398, 267);
  ctx.bezierCurveTo(413, 288, 398, 311, 386, 335);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(381, 268);
  ctx.bezierCurveTo(352, 282, 358, 308, 375, 322);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(379, 275);
  ctx.bezierCurveTo(331, 278, 307, 296, 299, 319);
  ctx.stroke();

  // Stem and black swept handlebars.
  tube(H, [373, 285], 5.5);
  line([[373, 285], [371, 274], [384, 265]], '#111713', 6);
  line([[371, 273], [387, 263], [402, 264]], '#121714', 5);
  line([[384, 265], [378, 258], [365, 260]], '#151a17', 4);
  line([[396, 264], [407, 265]], '#080c0a', 8);
  line([[360, 261], [369, 259]], '#090d0b', 8);
  line([[396, 262.5], [405, 263.5]], '#454b45', 1.1, 0.65);
  line([[399, 268], [404, 274]], '#222824', 1.7);
  line([[364, 264], [359, 270]], '#222824', 1.7);

  // Well-worn brown leather saddle.
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 3;
  ctx.shadowOffsetY = 2;
  const saddle = ctx.createLinearGradient(0, 273, 0, 287);
  saddle.addColorStop(0, '#8a6242');
  saddle.addColorStop(0.35, '#66432d');
  saddle.addColorStop(1, '#2d211a');
  ctx.fillStyle = saddle;
  ctx.strokeStyle = '#191713';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(265, 278);
  ctx.bezierCurveTo(269, 273, 282, 272, 292, 276);
  ctx.bezierCurveTo(301, 275, 313, 275, 320, 279);
  ctx.bezierCurveTo(316, 283, 305, 285, 293, 283);
  ctx.bezierCurveTo(283, 287, 269, 286, 265, 282);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = 'rgba(210,163,112,0.52)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(269, 278);
  ctx.bezierCurveTo(278, 275, 284, 276, 291, 279);
  ctx.stroke();
  line([[275, 282], [284, 280]], '#c49a6c', 0.8, 0.43);
  line([[299, 279], [307, 279]], '#ba8c60', 0.75, 0.38);
  line([[271, 284], [278, 284]], '#171713', 0.8, 0.65);

  // Small worn highlights, bolts and rear reflector.
  ctx.fillStyle = '#888b7e';
  ctx.beginPath();
  ctx.arc(298, 320, 2.2, 0, TAU);
  ctx.arc(383, 349, 2.1, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#5f2119';
  ctx.fillRect(250, 324, 8, 4);
  ctx.fillStyle = 'rgba(198,88,53,0.65)';
  ctx.fillRect(251, 324, 5, 1);

  // Final photographic grain and soft vignette.
  const noise = document.createElement('canvas');
  noise.width = noise.height = 512;
  const nctx = noise.getContext('2d');
  const image = nctx.createImageData(512, 512);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = rnd() > 0.5 ? 255 : 0;
    image.data[i] = image.data[i + 1] = image.data[i + 2] = v;
    image.data[i + 3] = 5 + rnd() * 8;
  }
  nctx.putImageData(image, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  ctx.drawImage(noise, 0, 0, 512, 512);
  ctx.restore();

  const vignette = ctx.createRadialGradient(256, 236, 165, 256, 250, 390);
  vignette.addColorStop(0, 'rgba(18,25,20,0)');
  vignette.addColorStop(1, 'rgba(18,25,20,0.16)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}