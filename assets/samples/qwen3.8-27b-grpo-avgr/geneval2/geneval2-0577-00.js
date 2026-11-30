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

  // softly textured violet studio background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#312044');
  bg.addColorStop(.52, '#50305d');
  bg.addColorStop(1, '#22152d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 180; i++) {
    const x = rand(0, W), y = rand(0, H);
    ctx.fillStyle = `rgba(255,210,255,${rand(.008, .035)})`;
    ctx.fillRect(x, y, rand(1, 3), rand(1, 3));
  }

  // ground shadow
  const shadow = ctx.createRadialGradient(256, 462, 20, 256, 462, 235);
  shadow.addColorStop(0, 'rgba(8,3,13,.72)');
  shadow.addColorStop(1, 'rgba(8,3,13,0)');
  ctx.fillStyle = shadow;
  ctx.fillRect(0, 390, W, 122);

  function drawClock(cx, cy, r, angle, tint) {
    ctx.save();

    // cast shadow
    ctx.shadowColor = 'rgba(0,0,0,.5)';
    ctx.shadowBlur = 13;
    ctx.shadowOffsetY = 8;
    ellipse(cx + 2, cy + 7, r + 8, r + 8, '#211526');
    ctx.shadowColor = 'transparent';

    // dark outer casing
    const rim = ctx.createRadialGradient(cx - r * .32, cy - r * .42, 3, cx, cy, r + 11);
    rim.addColorStop(0, '#c197d1');
    rim.addColorStop(.3, '#76517f');
    rim.addColorStop(.72, '#35213e');
    rim.addColorStop(1, '#120d1b');
    ellipse(cx, cy, r + 9, r + 9, rim, '#bd87cf', 1.2);

    // aged metal edge
    ellipse(cx, cy, r + 4, r + 4, '#4a2e55', '#d2a2dc', 1.3);

    // face
    const face = ctx.createRadialGradient(cx - r * .25, cy - r * .32, 2, cx, cy, r);
    face.addColorStop(0, '#fff0de');
    face.addColorStop(.55, tint || '#e8d9c2');
    face.addColorStop(1, '#a58f92');
    ellipse(cx, cy, r - 1, r - 1, face, '#4b334d', 1.5);

    // glass sheen
    ctx.beginPath();
    ctx.arc(cx, cy, r - 4, Math.PI * 1.08, Math.PI * 1.72);
    ctx.strokeStyle = 'rgba(255,255,255,.42)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // hour marks
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      const x1 = cx + Math.sin(a) * (r - 9);
      const y1 = cy - Math.cos(a) * (r - 9);
      const x2 = cx + Math.sin(a) * (r - (i % 3 === 0 ? 15 : 12));
      const y2 = cy - Math.cos(a) * (r - (i % 3 === 0 ? 15 : 12));
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = i % 3 === 0 ? '#4d304d' : '#806178';
      ctx.lineWidth = i % 3 === 0 ? 2.2 : 1;
      ctx.stroke();
    }

    // hands
    const hour = angle * Math.PI / 6;
    const minute = (angle * 1.32 + 5.2) * Math.PI / 6;
    ctx.strokeStyle = '#3a2440';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.sin(hour) * r * .42, cy - Math.cos(hour) * r * .42);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.sin(minute) * r * .63, cy - Math.cos(minute) * r * .63);
    ctx.stroke();
    ellipse(cx, cy, 3.7, 3.7, '#c17faa', '#4b294a', 1);

    ctx.restore();
  }

  // five clocks layered behind koala
  drawClock(91, 153, 56, 10.1, '#e8d8c4');
  drawClock(181, 111, 64, 1.55, '#f2dfd0');
  drawClock(279, 102, 66, 8.15, '#ead4bf');
  drawClock(383, 128, 61, 4.45, '#f4e2cd');
  drawClock(440, 188, 54, 11.2, '#ddc8b9');

  // koala body, purple plush-like
  const body = ctx.createRadialGradient(239, 355, 22, 260, 404, 165);
  body.addColorStop(0, '#b778ca');
  body.addColorStop(.52, '#81428f');
  body.addColorStop(1, '#42204f');
  ellipse(256, 406, 123, 117, body, '#2d1637', 3);

  // feet
  ellipse(159, 462, 57, 31, '#71407f', '#2d1637', 2);
  ellipse(354, 462, 57, 31, '#71407f', '#2d1637', 2);

  // ears
  ellipse(153, 277, 65, 72, '#61316f', '#2c1535', 3);
  ellipse(359, 277, 65, 72, '#61316f', '#2c1535', 3);
  ellipse(153, 278, 43, 49, '#b777bd', '#492250', 2);
  ellipse(359, 278, 43, 49, '#b777bd', '#492250', 2);

  // head
  const head = ctx.createRadialGradient(220, 264, 16, 257, 320, 123);
  head.addColorStop(0, '#d396d6');
  head.addColorStop(.48, '#9a58a7');
  head.addColorStop(1, '#52245e');
  ellipse(256, 319, 108, 112, head, '#2c1535', 3);

  // cheek patches
  ellipse(202, 351, 44, 37, '#b96fc0', 'rgba(46,17,52,.45)', 1);
  ellipse(310, 351, 44, 37, '#b96fc0', 'rgba(46,17,52,.45)', 1);

  // eyes
  ellipse(217, 305, 17, 19, '#241329');
  ellipse(295, 305, 17, 19, '#241329');
  ellipse(212, 299, 5, 6, '#f9e9ff');
  ellipse(290, 299, 5, 6, '#f9e9ff');

  // nose
  const nose = ctx.createLinearGradient(240, 325, 272, 353);
  nose.addColorStop(0, '#54304f');
  nose.addColorStop(1, '#160f1c');
  ellipse(256, 340, 25, 20, nose, '#180d1d', 2);
  ellipse(249, 334, 7, 4, 'rgba(255,255,255,.22)');

  // mouth
  ctx.beginPath();
  ctx.moveTo(256, 359);
  ctx.quadraticCurveTo(250, 371, 238, 370);
  ctx.moveTo(256, 359);
  ctx.quadraticCurveTo(262, 371, 274, 370);
  ctx.strokeStyle = '#3a183d';
  ctx.lineWidth = 2;
  ctx.stroke();

  // little arms supporting the candle
  ctx.save();
  ctx.strokeStyle = '#6f3a7d';
  ctx.lineWidth = 23;
  ctx.beginPath();
  ctx.moveTo(183, 383);
  ctx.quadraticCurveTo(193, 349, 223, 333);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(329, 383);
  ctx.quadraticCurveTo(319, 349, 289, 333);
  ctx.stroke();
  ctx.restore();

  // stone candle behind face but on top of koala
  ctx.save();
  ctx.shadowColor = 'rgba(15,5,20,.65)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 8;

  const candleBody = ctx.createLinearGradient(207, 151, 304, 333);
  candleBody.addColorStop(0, '#c7c0b9');
  candleBody.addColorStop(.22, '#908b88');
  candleBody.addColorStop(.52, '#625f63');
  candleBody.addColorStop(.78, '#aaa3a0');
  candleBody.addColorStop(1, '#49474d');
  path([[214, 183], [298, 183], [294, 321], [218, 321]], candleBody, '#37343a', 2.4);

  // chipped stone candle top
  const topStone = ctx.createRadialGradient(244, 174, 6, 256, 187, 51);
  topStone.addColorStop(0, '#d8d0c5');
  topStone.addColorStop(.55, '#9d9894');
  topStone.addColorStop(1, '#555157');
  ellipse(256, 184, 42, 17, topStone, '#3b383d', 2);

  // candle wax / wick
  ellipse(256, 178, 8, 4, '#4a4140');
  ctx.strokeStyle = '#241d20';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(256, 177);
  ctx.quadraticCurveTo(258, 166, 253, 161);
  ctx.stroke();

  // stone veins and speckles
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(42,39,44,.5)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(227, 196);
  ctx.quadraticCurveTo(247, 218, 226, 245);
  ctx.quadraticCurveTo(242, 262, 231, 289);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(280, 193);
  ctx.quadraticCurveTo(264, 224, 285, 251);
  ctx.quadraticCurveTo(272, 276, 287, 304);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(238, 307);
  ctx.quadraticCurveTo(255, 283, 273, 310);
  ctx.stroke();

  for (let i = 0; i < 34; i++) {
    const x = rand(220, 292), y = rand(195, 313);
    ellipse(x, y, rand(.5, 1.7), rand(.5, 1.7), `rgba(30,29,33,${rand(.18,.46)})`);
  }
  ctx.restore();

  // foreground rim light
  ctx.strokeStyle = 'rgba(239,185,245,.28)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(256, 319, 106, .5, 2.25);
  ctx.stroke();
}