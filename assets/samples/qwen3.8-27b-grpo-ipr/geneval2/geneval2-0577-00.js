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
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  let seed = 918273;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const ellipse = (x, y, rx, ry, fill, stroke, lw = 1) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = lw, ctx.stroke();
  };

  const path = (points, fill, stroke, lw = 1) => {
    ctx.beginPath();
    points.forEach((p, i) => {
      if (p.length === 2) i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
      else if (p.length === 6) ctx.bezierCurveTo(...p);
    });
    ctx.closePath();
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = lw, ctx.stroke();
  };

  // Background
  const bg = ctx.createRadialGradient(256, 210, 30, 256, 256, 390);
  bg.addColorStop(0, '#4b3d55');
  bg.addColorStop(0.55, '#292433');
  bg.addColorStop(1, '#15141c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Soft atmospheric glow
  const glow = ctx.createRadialGradient(256, 270, 10, 256, 270, 230);
  glow.addColorStop(0, 'rgba(196,137,218,.18)');
  glow.addColorStop(1, 'rgba(196,137,218,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 512);

  // Clock shadows
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.65)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;
  ellipse(256, 205, 178, 145, 'rgba(0,0,0,.25)');
  ctx.restore();

  function clock(x, y, r, angle) {
    // outer brass rim
    const rim = ctx.createRadialGradient(x - r * .3, y - r * .4, 2, x, y, r);
    rim.addColorStop(0, '#f0d49a');
    rim.addColorStop(.35, '#a6783e');
    rim.addColorStop(.72, '#5c3d25');
    rim.addColorStop(1, '#241b18');
    ellipse(x, y, r + 5, r + 5, rim, '#1a1414', 2);

    // face
    const face = ctx.createRadialGradient(x - r * .25, y - r * .3, 1, x, y, r);
    face.addColorStop(0, '#fff8df');
    face.addColorStop(.7, '#d8c9a8');
    face.addColorStop(1, '#96856b');
    ellipse(x, y, r - 4, r - 4, face, '#c3a46a', 1.5);

    // face patina
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r - 6, 0, Math.PI * 2);
    ctx.clip();
    for (let i = 0; i < 35; i++) {
      ctx.fillStyle = `rgba(90,65,40,${rand() * .08})`;
      ellipse(x + (rand() - .5) * r * 1.7, y + (rand() - .5) * r * 1.7, rand() * 3, rand() * 1.5, ctx.fillStyle);
    }
    ctx.restore();

    // tick marks
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    for (let i = 0; i < 60; i++) {
      const a = i * Math.PI / 30;
      const major = i % 5 === 0;
      ctx.save();
      ctx.rotate(a);
      ctx.strokeStyle = major ? '#3b2c25' : 'rgba(59,44,37,.55)';
      ctx.lineWidth = major ? 2 : .7;
      ctx.beginPath();
      ctx.moveTo(0, -r + 9);
      ctx.lineTo(0, -r + (major ? 16 : 12));
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // numerals
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = '#3b2c25';
    ctx.font = `bold ${Math.max(8, r * .22)}px Georgia`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let n = 1; n <= 12; n++) {
      const a = n * Math.PI / 6 - Math.PI / 2;
      ctx.fillText(n, Math.cos(a) * (r - 20), Math.sin(a) * (r - 20) + 1);
    }
    ctx.restore();

    // hands
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.strokeStyle = '#2b201c';
    ctx.lineWidth = Math.max(2, r * .07);
    ctx.beginPath();
    ctx.moveTo(0, 3);
    ctx.lineTo(0, -r * .48);
    ctx.stroke();
    ctx.rotate(2.1);
    ctx.lineWidth = Math.max(1.5, r * .05);
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(0, -r * .68);
    ctx.stroke();
    ctx.restore();

    ellipse(x, y, 4, 4, '#8c6335', '#2b201c', 1);
    ellipse(x - r * .25, y - r * .35, r * .18, r * .08, 'rgba(255,255,255,.25)');
  }

  // Five clocks, arranged behind the candle
  clock(112, 157, 57, -.18);
  clock(202, 105, 62, .12);
  clock(307, 105, 62, -.08);
  clock(400, 157, 57, .18);
  clock(256, 190, 68, 0);

  // Koala body silhouette
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.55)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 10;
  ellipse(256, 438, 145, 92, '#3a2148');
  ctx.restore();

  // ears behind head
  const earGrad = ctx.createRadialGradient(0, 0, 5, 0, 0, 65);
  earGrad.addColorStop(0, '#9d5ba8');
  earGrad.addColorStop(.65, '#63316e');
  earGrad.addColorStop(1, '#321d3d');

  ellipse(145, 347, 62, 68, earGrad, '#24152c', 4);
  ellipse(367, 347, 62, 68, earGrad, '#24152c', 4);
  ellipse(145, 347, 38, 43, '#c17bc4', 'rgba(45,20,53,.5)', 2);
  ellipse(367, 347, 38, 43, '#c17bc4', 'rgba(45,20,53,.5)', 2);

  // ear fuzz
  for (let i = 0; i < 90; i++) {
    const side = i < 45 ? -1 : 1;
    const cx = side < 0 ? 145 : 367;
    const a = rand() * Math.PI * 2;
    const rr = Math.sqrt(rand()) * 58;
    const x = cx + Math.cos(a) * rr;
    const y = 347 + Math.sin(a) * rr * 1.05;
    ctx.strokeStyle = `rgba(210,145,218,${.15 + rand() * .3})`;
    ctx.lineWidth = .7 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * (3 + rand() * 5), y + Math.sin(a) * (3 + rand() * 5));
    ctx.stroke();
  }

  // head
  const head = ctx.createRadialGradient(225, 330, 15, 256, 375, 145);
  head.addColorStop(0, '#b86fc0');
  head.addColorStop(.45, '#7d418c');
  head.addColorStop(.82, '#542d62');
  head.addColorStop(1, '#321d3d');
  ellipse(256, 375, 112, 105, head, '#24152c', 4);

  // cheek fluff
  for (let i = 0; i < 180; i++) {
    const a = rand() * Math.PI * 2;
    const rr = Math.sqrt(rand());
    const x = 256 + Math.cos(a) * rr * 108;
    const y = 375 + Math.sin(a) * rr * 100;
    if (y < 310 || y > 455) continue;
    ctx.strokeStyle = `rgba(225,157,226,${.08 + rand() * .22})`;
    ctx.lineWidth = .5 + rand() * 1.3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * (2 + rand() * 5), y + Math.sin(a) * (2 + rand() * 5));
    ctx.stroke();
  }

  // eyes
  ellipse(211, 365, 17, 20, '#2a172e');
  ellipse(301, 365, 17, 20, '#2a172e');
  ellipse(207, 360, 5, 7, 'rgba(255,255,255,.75)');
  ellipse(297, 360, 5, 7, 'rgba(255,255,255,.75)');
  ellipse(214, 370, 3, 4, '#a875b5');
  ellipse(304, 370, 3, 4, '#a875b5');

  // nose and mouth
  const nose = ctx.createRadialGradient(248, 393, 2, 256, 400, 25);
  nose.addColorStop(0, '#6e4a70');
  nose.addColorStop(.5, '#352039');
  nose.addColorStop(1, '#1c1421');
  ellipse(256, 400, 22, 16, nose, '#1c1421', 2);
  ctx.strokeStyle = '#3b203c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(256, 414);
  ctx.quadraticCurveTo(256, 425, 244, 428);
  ctx.moveTo(256, 425);
  ctx.quadraticCurveTo(256, 434, 268, 428);
  ctx.stroke();

  // body shoulders
  const body = ctx.createRadialGradient(256, 430, 20, 256, 470, 160);
  body.addColorStop(0, '#8d4a99');
  body.addColorStop(.7, '#542d62');
  body.addColorStop(1, '#321d3d');
  path([
    [116, 512], [125, 455],
    [145, 425, 185, 418, 210, 430],
    [235, 440, 277, 440, 302, 430],
    [335, 418, 380, 430, 397, 460],
    [407, 480, 410, 500, 412, 512]
  ], body);

  // Stone candle shadow on koala
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.65)';
  ctx.shadowBlur = 15;
  ctx.shadowOffsetY = 8;
  ellipse(256, 326, 42, 12, 'rgba(20,12,22,.55)');
  ctx.restore();

  // candle body
  const stone = ctx.createLinearGradient(220, 0, 292, 0);
  stone.addColorStop(0, '#514d52');
  stone.addColorStop(.18, '#9b9691');
  stone.addColorStop(.42, '#d1ccc2');
  stone.addColorStop(.62, '#8e8985');
  stone.addColorStop(.85, '#c3bdb4');
  stone.addColorStop(1, '#4a464c');
  path([
    [224, 322], [226, 218],
    [232, 207], [280, 207],
    [287, 218], [289, 322],
    [280, 331], [235, 331]
  ], stone, '#39363b', 2);

  // candle top
  ellipse(256, 211, 31, 10, '#b8b2a9', '#403c40', 2);
  ellipse(256, 211, 22, 6, '#6e6867');
  ellipse(256, 210, 10, 3, '#383438');

  // stone cracks and texture
  ctx.save();
  ctx.beginPath();
  ctx.rect(224, 210, 66, 120);
  ctx.clip();
  for (let i = 0; i < 70; i++) {
    const x = 226 + rand() * 62;
    const y = 215 + rand() * 112;
    ctx.fillStyle = `rgba(${rand() > .5 ? '255,255,255' : '30,28,32'},${.04 + rand() * .12})`;
    ellipse(x, y, rand() * 2.5, rand() * 1.2, ctx.fillStyle);
  }
  ctx.strokeStyle = 'rgba(45,42,45,.45)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(244, 225); ctx.lineTo(239, 244); ctx.lineTo(246, 258); ctx.lineTo(241, 276);
  ctx.moveTo(270, 270); ctx.lineTo(264, 286); ctx.lineTo(271, 302);
  ctx.stroke();
  ctx.restore();

  // wick
  ctx.strokeStyle = '#292326';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(256, 210);
  ctx.quadraticCurveTo(254, 201, 258, 195);
  ctx.stroke();

  // flame glow
  const flameGlow = ctx.createRadialGradient(256, 184, 2, 256, 184, 45);
  flameGlow.addColorStop(0, 'rgba(255,220,110,.45)');
  flameGlow.addColorStop(1, 'rgba(255,170,50,0)');
  ctx.fillStyle = flameGlow;
  ctx.fillRect(210, 140, 92, 90);

  // flame
  const flame = ctx.createRadialGradient(256, 188, 2, 256, 184, 22);
  flame.addColorStop(0, '#fffde0');
  flame.addColorStop(.3, '#ffd34a');
  flame.addColorStop(.7, '#f07822');
  flame.addColorStop(1, 'rgba(220,50,20,0)');
  path([
    [256, 204], [244, 194],
    [247, 181, 256, 174, 258, 163],
    [267, 181, 270, 190, 256, 204]
  ], flame);
  ellipse(256, 193, 5, 9, '#fffde0');

  // foreground vignette
  const vignette = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,.45)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}