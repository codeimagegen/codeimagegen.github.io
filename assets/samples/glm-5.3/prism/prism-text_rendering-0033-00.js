async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Background - soft studio gradient
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#e9e9e9');
  bg.addColorStop(0.7, '#d8d8d8');
  bg.addColorStop(1, '#c6c6c6');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Soft floor shadow
  const shadow = ctx.createRadialGradient(256, 430, 10, 256, 430, 220);
  shadow.addColorStop(0, 'rgba(60,60,60,0.35)');
  shadow.addColorStop(1, 'rgba(60,60,60,0)');
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.ellipse(256, 435, 220, 42, 0, 0, Math.PI * 2);
  ctx.fill();

  // ---------- Packaging Box (left) ----------
  const boxX = 60, boxY = 130, boxW = 200, boxH = 300;
  const boxTilt = -0.04;

  ctx.save();
  ctx.translate(boxX + boxW / 2, boxY + boxH / 2);
  ctx.rotate(boxTilt);
  ctx.translate(-boxW / 2, -boxH / 2);

  // Box face
  ctx.fillStyle = '#f5f5f2';
  ctx.fillRect(0, 0, boxW, boxH);
  ctx.strokeStyle = '#ccc';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, boxW, boxH);

  // Subtle side shading for depth
  const sideShade = ctx.createLinearGradient(0, 0, boxW, 0);
  sideShade.addColorStop(0, 'rgba(0,0,0,0.06)');
  sideShade.addColorStop(0.15, 'rgba(0,0,0,0)');
  sideShade.addColorStop(0.85, 'rgba(0,0,0,0)');
  sideShade.addColorStop(1, 'rgba(0,0,0,0.08)');
  ctx.fillStyle = sideShade;
  ctx.fillRect(0, 0, boxW, boxH);

  ctx.textAlign = 'center';
  // Title
  ctx.fillStyle = '#111';
  ctx.font = 'bold 26px Arial, sans-serif';
  ctx.fillText('BE@RBRICK™', boxW / 2, 46);
  ctx.font = '16px Arial, sans-serif';
  ctx.fillText('15th Anniversary', boxW / 2, 70);

  // Simple outline bear on box
  const bearCX = boxW / 2, bearCY = 185, s = 0.85;
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 3;
  ctx.save();
  ctx.translate(bearCX, bearCY);
  ctx.scale(s, s);
  // ears
  ctx.beginPath();
  ctx.arc(-32, -42, 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(32, -42, 14, 0, Math.PI * 2);
  ctx.stroke();
  // head
  ctx.beginPath();
  ctx.roundRect(-38, -48, 76, 62, 8);
  ctx.stroke();
  // torso
  ctx.beginPath();
  ctx.roundRect(-38, 14, 76, 96, 8);
  ctx.stroke();
  // arms
  ctx.beginPath();
  ctx.roundRect(-56, 14, 16, 80, 6);
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(40, 14, 16, 80, 6);
  ctx.stroke();
  // legs
  ctx.beginPath();
  ctx.roundRect(-38, 112, 32, 40, 6);
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(6, 112, 32, 40, 6);
  ctx.stroke();
  // face marks
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(-16, -26, 4, 0, Math.PI * 2);
  ctx.arc(16, -26, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -14, 5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Credits text on box
  ctx.fillStyle = '#333';
  ctx.font = '11px Arial, sans-serif';
  ctx.fillText('Puckele Odes Buicking • Mealibs', boxW / 2, 268);
  ctx.fillText('Cimenes de Baimares • Choff Morissy', boxW / 2, 286);
  ctx.font = '9px Arial, sans-serif';
  ctx.fillStyle = '#777';
  ctx.fillText('© 2016 MEDICOM TOY', boxW / 2, boxH - 16);

  ctx.restore();

  // ---------- Be@rbrick Figurine (right, black) ----------
  const fx = 355, fyTop = 120, fyBottom = 445;
  const fH = fyBottom - fyTop;
  const bodyW = 130;
  const u = fH / 325; // unit scale

  const black = '#151515';
  const gloss = 'rgba(255,255,255,0.18)';
  const edge = '#000';

  function block(x, y, w, h, r) {
    ctx.save();
    // slight 3D: side face
    ctx.fillStyle = '#0a0a0a';
    ctx.beginPath();
    ctx.roundRect(x + 7, y + 6, w, h, r);
    ctx.fill();
    // front face
    ctx.fillStyle = black;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
    ctx.strokeStyle = edge;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // glossy highlight
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, gloss);
    g.addColorStop(0.4, 'rgba(255,255,255,0.03)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(fx, 0);
  // subtle toy tilt
  ctx.translate(0, fyTop + fH / 2);
  ctx.rotate(0.02);
  ctx.translate(0, -(fyTop + fH / 2));

  const cx = 0; // center x of figure
  // Ears
  block(cx - 52 * u * 1.4, fyTop, 30 * u * 1.4, 30 * u * 1.4, 6 * u);
  block(cx + 22 * u * 1.4, fyTop, 30 * u * 1.4, 30 * u * 1.4, 6 * u);
  // Head
  const headY = fyTop + 10 * u;
  const headH = 95 * u;
  const headW = 82 * u * 1.35;
  block(cx - headW / 2, headY, headW, headH, 7 * u);
  // Eyes (white dot style like be@rbrick)
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.arc(cx - 20 * u, headY + 34 * u, 7 * u, 0, Math.PI * 2);
  ctx.arc(cx + 20 * u, headY + 34 * u, 7 * u, 0, Math.PI * 2);
  ctx.fill();
  // Snout
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.ellipse(cx, headY + 62 * u, 16 * u, 11 * u, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.ellipse(cx, headY + 58 * u, 4.5 * u, 3.5 * u, 0, 0, Math.PI * 2);
  ctx.fill();

  // Torso
  const torsoY = headY + headH + 4 * u;
  const torsoH = 120 * u;
  const torsoW = 95 * u * 1.35;
  block(cx - torsoW / 2, torsoY, torsoW, torsoH, 7 * u);

  // Chest print
  ctx.fillStyle = '#f0f0f0';
  ctx.textAlign = 'center';
  ctx.font = `bold ${Math.round(13 * u * 1.3)}px Arial, sans-serif`;
  ctx.fillText('BE@RBRICK', cx, torsoY + 30 * u);
  ctx.font = `${Math.round(9 * u * 1.3)}px Arial, sans-serif`;
  ctx.fillText('15th', cx, torsoY + 46 * u);
  ctx.fillText('Anniversary', cx, torsoY + 58 * u);

  // Arms
  const armW = 26 * u * 1.35;
  block(cx - torsoW / 2 - armW - 3 * u, torsoY + 2 * u, armW, 92 * u, 7 * u);
  block(cx + torsoW / 2 + 3 * u, torsoY + 2 * u, armW, 92 * u, 7 * u);

  // Legs
  const legY = torsoY + torsoH + 4 * u;
  const legH = 80 * u;
  const legW = 42 * u * 1.35;
  block(cx - torsoW / 2, legY, legW, legH, 7 * u);
  block(cx + torsoW / 2 - legW, legY, legW, legH, 7 * u);

  ctx.restore();

  // Ambient vignette
  const vig = ctx.createRadialGradient(256, 250, 150, 256, 256, 380);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.14)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
}