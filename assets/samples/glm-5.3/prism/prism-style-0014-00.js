async function render(stage) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  stage.appendChild(c);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f7f5f0';
  ctx.fillRect(0, 0, 512, 512);

  const rand = (seed => () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  })(42);

  ctx.strokeStyle = '#1a1a1a';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  function jitterLine(x1, y1, x2, y2, w = 1.4, j = 1.2, segs = 8) {
    ctx.lineWidth = w;
    ctx.beginPath();
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const x = x1 + (x2 - x1) * t + (i === 0 || i === segs ? 0 : (rand() - .5) * j);
      const y = y1 + (y2 - y1) * t + (i === 0 || i === segs ? 0 : (rand() - .5) * j);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function rect(x, y, w, h, lw = 1.4) {
    jitterLine(x, y, x + w, y, lw);
    jitterLine(x + w, y, x + w, y + h, lw);
    jitterLine(x + w, y + h, x, y + h, lw);
    jitterLine(x, y + h, x, y, lw);
  }

  function hatch(x, y, w, h, gap, ang, alpha = .18) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    const len = Math.hypot(w, h);
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(ang);
    for (let d = -len; d < len; d += gap) {
      const o = (rand() - .5) * gap * .3;
      ctx.beginPath();
      ctx.moveTo(-len / 2, d + o);
      ctx.lineTo(len / 2, d + o);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ground line
  jitterLine(20, 420, 492, 420, 1.6, 2, 14);

  // main facade
  const hx = 130, hw = 252, hyTop = 150, hyBot = 420;
  rect(hx, hyTop, hw, hyBot - hyTop, 2);

  // first floor line (band between floors)
  jitterLine(hx, 292, hx + hw, 292, 1.2);
  jitterLine(hx, 296, hx + hw, 296, 0.8, 1, 10);

  // roof (gable side hint + main horizontal roof)
  const rY = 150;
  jitterLine(hx - 14, rY, hx + hw + 14, rY, 2.2, 1.5, 10);
  // gable over center entrance
  const gc = hx + hw / 2;
  jitterLine(gc - 55, rY, gc, rY - 52, 2.2);
  jitterLine(gc + 55, rY, gc, rY - 52, 2.2);
  hatch(gc - 55, rY - 52, 110, 52, 6, -Math.PI / 4, .12);
  // roof shingle hatching
  for (let x = hx - 12; x < hx + hw + 12; x += 9) {
    ctx.globalAlpha = .3; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + (rand() - .5) * 2, rY - 2);
    ctx.lineTo(x + 6 + (rand() - .5) * 2, rY - 9 + (rand() - .5) * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // chimney
  rect(gc + 62, rY - 62, 18, 30, 1.4);
  jitterLine(gc + 60, rY - 62, gc + 82, rY - 62, 1.4);
  hatch(gc + 62, rY - 62, 18, 30, 5, Math.PI / 2.3, .15);

  // windows: row1 (upper) and row2 (lower), flanking center
  const winW = 42, winH = 52;
  const uY = 190, lY = 322;
  const colX = [hx + 22, hx + 82, hx + hw - 84, hx + hw - 44];

  function window(x, y) {
    rect(x, y, winW, winH, 1.6);
    jitterLine(x + winW / 2, y, x + winW / 2, y + winH, 1.1);
    jitterLine(x, y + winH / 2, x + winW, y + winH / 2, 1.1);
    jitterLine(x, y + winH / 4, x + winW, y + winH / 4, .7, .8, 6);
    // glass sheen
    ctx.globalAlpha = .12;
    for (let i = 0; i < 5; i++) {
      ctx.lineWidth = .8;
      ctx.beginPath();
      ctx.moveTo(x + 3, y + 6 + i * 4);
      ctx.lineTo(x + 3 + 12, y + 2 + i * 4);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // sill
    jitterLine(x - 4, y + winH + 3, x + winW + 4, y + winH + 3, 1.6);
    jitterLine(x - 4, y + winH + 7, x + winW + 4, y + winH + 7, .9);
    // lintel
    jitterLine(x - 3, y - 4, x + winW + 3, y - 4, 1.4);
    for (let i = 0; i < 4; i++)
      jitterLine(x - 3 + i * (winW + 6) / 4, y - 4, x - 3 + i * (winW + 6) / 4, y, .9);
  }
  colX.forEach(x => { window(x, uY); window(x, lY); });

  // central door
  const dW = 48, dH = 78, dX = gc - dW / 2, dY = hyBot - dH;
  rect(dX, dY, dW, dH, 1.8);
  jitterLine(dX, dY + dH * .45, dX + dW, dY + dH * .45, 1.1);
  jitterLine(dX, dY + dH * .72, dX + dW, dY + dH * .72, 1.1);
  // panels
  rect(dX + 6, dY + 7, dW - 12, dH * .3, .9);
  rect(dX + 6, dY + dH * .5, dW - 12, dH * .17, .9);
  hatch(dX, dY, dW, dH, 5, Math.PI / 3, .07);
  // knob
  ctx.beginPath(); ctx.arc(dX + dW - 8, dY + dH * .58, 2.2, 0, 7); ctx.stroke();
  // door frame
  jitterLine(dX - 5, dY, dX - 5, hyBot, 1.6);
  jitterLine(dX + dW + 5, dY, dX + dW + 5, hyBot, 1.6);
  // steps
  jitterLine(dX - 14, hyBot + 8, dX + dW + 14, hyBot + 8, 1.5);
  jitterLine(dX - 20, hyBot + 16, dX + dW + 20, hyBot + 16, 1.3);
  hatch(dX - 14, hyBot, dW + 28, 8, 7, Math.PI / 6, .12);

  // door transom window above door
  rect(gc - 24, 300, 48, 0.1, .1);
  jitterLine(gc - 24, 296, gc + 24, 296, 1.3);
  jitterLine(gc - 24, 296, gc - 24, dY - 6, 1.3);
  jitterLine(gc + 24, 296, gc + 24, dY - 6, 1.3);
  jitterLine(gc, 296, gc, dY - 6, .8);
  hatch(gc - 24, 296, 48, dY - 302, 6, Math.PI / 4, .15);

  // facade shading (right side)
  hatch(hx + hw - 16, hyTop + 4, 14, hyBot - hyTop - 8, 6, Math.PI / 2.2, .1);
  // siding lines
  ctx.globalAlpha = .25;
  for (let y = 160; y < hyBot; y += 14) {
    if (y > 288 && y < 300) continue;
    ctx.lineWidth = .7;
    ctx.beginPath();
    const off = (rand() - .5) * 2;
    ctx.moveTo(hx + 4, y + off);
    ctx.lineTo(hx + hw - 4, y + off);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // trees left
  function tree(x, y, s) {
    jitterLine(x, y, x + (rand() - .5) * 3, y - 40 * s, 3, 1.5, 5);
    for (let i = 0; i < 26; i++) {
      const a = rand() * Math.PI * 2;
      const r = rand() * 34 * s;
      const cx = x + Math.cos(a) * r * .8;
      const cy = y - 40 * s + Math.sin(a) * r * .6 - 10 * s;
      ctx.globalAlpha = .35 + rand() * .4;
      ctx.lineWidth = .9;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + (rand() - .5) * 10, cy + (rand() - .5) * 10);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    hatch(x - 18 * s, y - 60 * s, 36 * s, 50 * s, 5, -Math.PI / 3, .06);
  }
  tree(72, 428, 1.15);
  tree(46, 440, .85);

  // shrubs flanking door
  function shrub(x, y, s) {
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      const rx = x + Math.cos(a) * 22 * s + (rand() - .5) * 3;
      const ry = y - Math.sin(a) * 14 * s - rand() * 5;
      ctx.quadraticCurveTo(x + Math.cos(a) * 12 * s, y - 16 * s, rx, ry);
      ctx.stroke();
    }
    for (let i = 0; i < 16; i++) {
      ctx.globalAlpha = .3; ctx.lineWidth = .8;
      ctx.beginPath();
      const px = x + (rand() - .5) * 34 * s;
      ctx.moveTo(px, y - rand() * 14 * s);
      ctx.lineTo(px + (rand() - .5) * 6, y - rand() * 16 * s);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  shrub(dX - 40, hyBot + 2, 1);
  shrub(dX + dW + 40, hyBot + 2, 1);
  shrub(hx - 26, hyBot + 4, .8);
  shrub(hx + hw + 26, hyBot + 4, .8);

  // fence right
  for (let x = 400; x < 495; x += 11) {
    jitterLine(x, 408, x + (rand() - .5) * 2, 436, 1.6);
    jitterLine(x, 408, x, 400, 1.2, .8, 3);
    ctx.lineWidth = .8;
    ctx.beginPath(); ctx.arc(x, 398, 2, 0, 7); ctx.stroke();
  }
  jitterLine(398, 414, 497, 414, 1.2);
  jitterLine(398, 428, 497, 428, 1.2);

  // grass tufts
  for (let i = 0; i < 60; i++) {
    const gx = 20 + rand() * 472;
    const gy = 424 + rand() * 70;
    ctx.globalAlpha = .5; ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + (rand() - .5) * 6, gy - 6, gx + (rand() - .5) * 8, gy - 10 - rand() * 6);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // walkway to door
  jitterLine(dX + 4, hyBot + 16, dX + 4, 470, 1.4);
  jitterLine(dX + dW - 4, hyBot + 16, dX + dW - 4, 470, 1.4);
  jitterLine(dX - 8, 470, dX + dW + 8, 470, 1.3);
  for (let y = hyBot + 22; y < 468; y += 13)
    jitterLine(dX + 4, y, dX + dW - 4, y, .8, .8, 5);
}