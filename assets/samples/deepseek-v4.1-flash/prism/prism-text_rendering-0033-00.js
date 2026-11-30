async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.cssText = 'width:512px;height:512px;display:block;';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  /* ---------------- helpers ---------------- */
  const rr = (c, x, y, w, h, r) => {
    r = Math.min(r, w / 2, h / 2);
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.arcTo(x + w, y, x + w, y + r, r);
    c.lineTo(x + w, y + h - r);
    c.arcTo(x + w, y + h, x + w - r, y + h, r);
    c.lineTo(x + r, y + h);
    c.arcTo(x, y + h, x, y + h - r, r);
    c.lineTo(x, y + r);
    c.arcTo(x, y, x + r, y, r);
    c.closePath();
  };

  const glow = (x, y, rx, ry, a, rgb = '255,255,255', rot = 0) => {
    ctx.save();
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(${rgb},${a})`);
    g.addColorStop(0.45, `rgba(${rgb},${a * 0.5})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const shadow = (cx, cy, rx, ry, a) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(28,28,38,${a})`);
    g.addColorStop(0.55, `rgba(28,28,38,${a * 0.55})`);
    g.addColorStop(1, 'rgba(28,28,38,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  /* ---------------- backdrop ---------------- */
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#f3f3f5');
  bg.addColorStop(0.5, '#e7e7eb');
  bg.addColorStop(0.78, '#dadade');
  bg.addColorStop(1, '#c9c9cf');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const vg = ctx.createRadialGradient(250, 220, 90, 256, 256, 380);
  vg.addColorStop(0, 'rgba(255,255,255,0.55)');
  vg.addColorStop(1, 'rgba(140,140,152,0.14)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  /* ---------------- contact shadows ---------------- */
  shadow(384, 460, 132, 18, 0.28);
  shadow(152, 462, 110, 17, 0.34);
  shadow(152, 460, 68, 10, 0.42);

  /* ---------------- packaging box ---------------- */
  // top face
  ctx.beginPath();
  ctx.moveTo(296, 116);
  ctx.lineTo(484, 116);
  ctx.lineTo(468, 102);
  ctx.lineTo(280, 102);
  ctx.closePath();
  ctx.fillStyle = '#faf9f5';
  ctx.fill();

  // left side face
  ctx.beginPath();
  ctx.moveTo(280, 102);
  ctx.lineTo(296, 116);
  ctx.lineTo(296, 458);
  ctx.lineTo(280, 444);
  ctx.closePath();
  const sg = ctx.createLinearGradient(280, 0, 296, 0);
  sg.addColorStop(0, '#cbc7be');
  sg.addColorStop(0.7, '#e0dcd3');
  sg.addColorStop(1, '#e9e6de');
  ctx.fillStyle = sg;
  ctx.fill();

  // front face
  ctx.beginPath();
  ctx.rect(296, 116, 188, 342);
  const fg = ctx.createLinearGradient(296, 116, 484, 458);
  fg.addColorStop(0, '#fcfbf8');
  fg.addColorStop(0.45, '#f5f3ed');
  fg.addColorStop(1, '#e7e4db');
  ctx.fillStyle = fg;
  ctx.fill();

  // soft inner shading
  let es = ctx.createLinearGradient(296, 0, 334, 0);
  es.addColorStop(0, 'rgba(0,0,0,0.10)');
  es.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = es;
  ctx.fillRect(296, 116, 38, 342);

  let eb = ctx.createLinearGradient(0, 418, 0, 458);
  eb.addColorStop(0, 'rgba(0,0,0,0)');
  eb.addColorStop(1, 'rgba(0,0,0,0.10)');
  ctx.fillStyle = eb;
  ctx.fillRect(296, 418, 188, 40);

  // crisp edge line
  ctx.strokeStyle = 'rgba(0,0,0,0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(296.5, 116);
  ctx.lineTo(296.5, 458);
  ctx.lineTo(484, 458);
  ctx.stroke();

  /* ---------------- print: bear outline ---------------- */
  ctx.save();
  ctx.strokeStyle = '#242424';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  ctx.save();
  ctx.translate(390, 216);
  ctx.scale(1.447, 1.447);
  ctx.translate(-390, -140.5);
  ctx.lineWidth = 0.75;

  // head
  ctx.beginPath(); rr(ctx, 362, 150, 56, 52, 17); ctx.stroke();
  // ears
  ctx.beginPath(); ctx.arc(371, 152, 11.5, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(409, 152, 11.5, 0, Math.PI * 2); ctx.stroke();
  // body
  ctx.beginPath(); rr(ctx, 366, 198, 48, 46, 13); ctx.stroke();
  // arms
  ctx.beginPath(); rr(ctx, 352, 202, 13, 44, 6.5); ctx.stroke();
  ctx.beginPath(); rr(ctx, 415, 202, 13, 44, 6.5); ctx.stroke();
  // legs
  ctx.beginPath(); rr(ctx, 370, 240, 15, 14, 5); ctx.stroke();
  ctx.beginPath(); rr(ctx, 395, 240, 15, 14, 5); ctx.stroke();
  ctx.restore();
  ctx.restore();

  /* ---------------- print: typography ---------------- */
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  ctx.font = '700 24px "Helvetica Neue", Helvetica, Arial, sans-serif';
  const t1 = 'BE@RBRICK';
  const w1 = ctx.measureText(t1).width;
  ctx.font = '700 11px "Helvetica Neue", Helvetica, Arial, sans-serif';
  const w2 = ctx.measureText('\u2122').width;
  const sx = 390 - (w1 + w2) / 2;

  ctx.fillStyle = '#141414';
  ctx.font = '700 24px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText(t1, sx, 166);
  ctx.font = '700 11px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText('\u2122', sx + w1, 156);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#2b2b2b';
  ctx.font = '400 11px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText('15th Anniversary', 390, 187);

  // divider
  ctx.strokeStyle = '#d3d0c7';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(322, 396);
  ctx.lineTo(458, 396);
  ctx.stroke();

  ctx.fillStyle = '#5f5f5f';
  ctx.font = '400 7.5px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText('Puckele Odes Buicking \u2022 Mealibs', 390, 414);
  ctx.fillText('Cimenes de Baimares \u2022 Choff Morissy', 390, 426);

  ctx.fillStyle = '#8a8a8a';
  ctx.font = '400 6.5px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText('\u00a9 BE@RBRICK 15th ANNIVERSARY  \u00b7  ALL RIGHTS RESERVED', 390, 440);

  /* ---------------- figurine silhouette ---------------- */
  ctx.save();
  ctx.beginPath();
  rr(ctx, 77, 128, 150, 148, 40);   // head
  rr(ctx, 89, 268, 126, 140, 26);   // body
  rr(ctx, 100, 396, 46, 64, 16);    // left leg
  rr(ctx, 158, 396, 46, 64, 16);    // right leg
  rr(ctx, 55, 282, 38, 118, 19);    // left arm
  rr(ctx, 211, 282, 38, 118, 19);   // right arm
  ctx.moveTo(138, 136); ctx.arc(108, 136, 30, 0, Math.PI * 2); ctx.closePath();
  ctx.moveTo(226, 136); ctx.arc(196, 136, 30, 0, Math.PI * 2); ctx.closePath();

  const gBase = ctx.createLinearGradient(50, 0, 255, 0);
  gBase.addColorStop(0.00, '#3c3c45');
  gBase.addColorStop(0.09, '#1d1d23');
  gBase.addColorStop(0.28, '#0b0b0e');
  gBase.addColorStop(0.52, '#070709');
  gBase.addColorStop(0.76, '#0d0d11');
  gBase.addColorStop(0.91, '#232330');
  gBase.addColorStop(1.00, '#38383f');
  ctx.fillStyle = gBase;
  ctx.fill();

  ctx.clip();

  // grounding darkening toward the base
  const gGround = ctx.createLinearGradient(0, 330, 0, 462);
  gGround.addColorStop(0, 'rgba(0,0,0,0)');
  gGround.addColorStop(1, 'rgba(0,0,0,0.62)');
  ctx.fillStyle = gGround;
  ctx.fillRect(30, 330, 250, 140);

  // specular sweeps
  glow(106, 172, 30, 54, 0.30);           // head left sheen
  glow(122, 146, 48, 22, 0.16);           // head crown sheen
  glow(210, 182, 20, 46, 0.13);           // head right rim
  glow(99, 158, 9, 20, 0.42);             // sharp head specular
  glow(102, 330, 20, 56, 0.22);           // body left sheen
  glow(203, 330, 14, 52, 0.10);           // body right rim
  glow(66, 320, 9, 46, 0.24);             // left arm sheen
  glow(233, 320, 7, 40, 0.10);            // right arm rim
  glow(108, 122, 16, 13, 0.26);           // ear highlight
  glow(112, 420, 16, 28, 0.12);           // left leg sheen
  glow(170, 420, 14, 24, 0.07);           // right leg

  // a faint top-to-bottom sheen band on the head
  glow(152, 200, 62, 26, 0.05, '255,255,255', -0.15);

  ctx.restore();

  /* subtle rim light along the left contour */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  glow(62, 300, 8, 130, 0.10);
  ctx.restore();
}