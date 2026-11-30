async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Background: warm savanna gradient
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#f7d9a0');
  bg.addColorStop(0.6, '#e8b06e');
  bg.addColorStop(1, '#c98a4b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Sun
  const sun = ctx.createRadialGradient(400, 90, 5, 400, 90, 90);
  sun.addColorStop(0, 'rgba(255,250,220,1)');
  sun.addColorStop(0.4, 'rgba(255,220,150,0.8)');
  sun.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(300, 0, 212, 212);
  ctx.fillStyle = '#fff4d0';
  ctx.beginPath();
  ctx.arc(400, 90, 34, 0, Math.PI * 2);
  ctx.fill();

  // Ground
  ctx.fillStyle = '#a97843';
  ctx.fillRect(0, 380, 512, 132);
  ctx.fillStyle = '#8f6538';
  ctx.fillRect(0, 380, 512, 8);
  // ground speckles
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = `rgba(120,80,45,${0.1 + Math.random() * 0.25})`;
    ctx.fillRect(Math.random() * 512, 388 + Math.random() * 120, 3, 2);
  }

  function drawChair(x, y, scale, hue) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.lineJoin = 'round';

    // Back legs
    ctx.fillStyle = '#6b4a2f';
    ctx.fillRect(-34, -60, 6, 100);
    ctx.fillRect(28, -60, 6, 100);

    // Seat
    const seatGrad = ctx.createLinearGradient(-46, 0, 46, 0);
    seatGrad.addColorStop(0, hue);
    seatGrad.addColorStop(1, shade(hue, -30));
    ctx.fillStyle = seatGrad;
    roundRect(-46, -18, 92, 14, 3, true);
    // seat stripes
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    for (let i = 0; i < 5; i++) roundRect(-40 + i * 18, -18, 7, 14, 2, true);

    // Backrest (striped)
    ctx.save();
    roundRect(-46, -92, 92, 62, 6, false);
    ctx.clip();
    ctx.fillStyle = shade(hue, -15);
    ctx.fillRect(-46, -92, 92, 62);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.65)' : shade(hue, 10);
      ctx.fillRect(-46 + i * 16, -92, 16, 62);
    }
    ctx.restore();
    ctx.strokeStyle = shade(hue, -60);
    ctx.lineWidth = 2.5;
    roundRect(-46, -92, 92, 62, 6, false, true);

    // Front legs
    ctx.fillStyle = '#7d5836';
    ctx.fillRect(-40, -8, 8, 60);
    ctx.fillRect(32, -8, 8, 60);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(-40, 48, 8, 4);
    ctx.fillRect(32, 48, 8, 4);

    ctx.restore();
  }

  function roundRect(x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.min(255, Math.max(0, (n >> 16) + amt));
    const g = Math.min(255, Math.max(0, ((n >> 8) & 255) + amt));
    const b = Math.min(255, Math.max(0, (n & 255) + amt));
    return `rgb(${r},${g},${b})`;
  }

  // Lion
  function drawLion(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    // Shadow
    ctx.fillStyle = 'rgba(60,35,15,0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 130, 110, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tail
    ctx.strokeStyle = '#c98a3a';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(70, 80);
    ctx.quadraticCurveTo(140, 60, 130, 10);
    ctx.stroke();
    // tail tuft
    ctx.fillStyle = '#7a4a1a';
    ctx.beginPath();
    ctx.arc(130, 8, 14, 0, Math.PI * 2);
    ctx.fill();

    // Hind leg
    ctx.fillStyle = '#d99a44';
    ctx.beginPath();
    ctx.ellipse(58, 105, 34, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(42, 100, 18, 32);
    // front legs
    ctx.fillStyle = '#e2a44e';
    ctx.fillRect(-52, 78, 18, 56);
    ctx.fillRect(-18, 78, 18, 56);
    ctx.fillStyle = '#c07f33';
    roundRect(-56, 124, 26, 10, 5, true);
    roundRect(-22, 124, 26, 10, 5, true);

    // Body
    const bodyGrad = ctx.createLinearGradient(0, 30, 0, 120);
    bodyGrad.addColorStop(0, '#e8ad55');
    bodyGrad.addColorStop(1, '#cd8b3a');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.ellipse(10, 70, 72, 48, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mane
    ctx.fillStyle = '#8a4f1c';
    ctx.beginPath();
    ctx.arc(-30, 10, 68, 0, Math.PI * 2);
    ctx.fill();
    // mane texture
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      ctx.strokeStyle = i % 2 ? '#9c5c22' : '#754118';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-30 + Math.cos(a) * 40, 10 + Math.sin(a) * 40);
      ctx.lineTo(-30 + Math.cos(a) * 66, 10 + Math.sin(a) * 66);
      ctx.stroke();
    }

    // Head
    const headGrad = ctx.createRadialGradient(-40, -5, 5, -30, 10, 45);
    headGrad.addColorStop(0, '#efb963');
    headGrad.addColorStop(1, '#d99a44');
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.ellipse(-30, 8, 42, 36, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ears
    ctx.fillStyle = '#d08f3c';
    ctx.beginPath(); ctx.ellipse(-60, -20, 12, 12, 0, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -20, 12, 12, 0, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#a06425';
    ctx.beginPath(); ctx.ellipse(-60, -20, 6, 6, 0, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -20, 6, 6, 0, 0, Math.PI*2); ctx.fill();

    // Muzzle
    ctx.fillStyle = '#f3cf95';
    ctx.beginPath();
    ctx.ellipse(-30, 20, 26, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    // Nose
    ctx.fillStyle = '#5c3a1e';
    ctx.beginPath();
    ctx.moveTo(-30, 10);
    ctx.lineTo(-38, 18);
    ctx.lineTo(-22, 18);
    ctx.closePath();
    ctx.fill();
    // mouth
    ctx.strokeStyle = '#5c3a1e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-30, 18);
    ctx.lineTo(-30, 25);
    ctx.moveTo(-30, 25);
    ctx.quadraticCurveTo(-38, 30, -44, 25);
    ctx.moveTo(-30, 25);
    ctx.quadraticCurveTo(-22, 30, -16, 25);
    ctx.stroke();

    // Eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(-46, -2, 7, 8, 0, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-14, -2, 7, 8, 0, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#3a2410';
    ctx.beginPath(); ctx.arc(-45, 0, 4, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(-13, 0, 4, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-46.5, -2, 1.5, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(-14.5, -2, 1.5, 0, Math.PI*2); ctx.fill();

    // Whisker dots
    ctx.fillStyle = 'rgba(90,60,30,0.5)';
    for (let i = 0; i < 6; i++) {
      const dx = i < 3 ? -52 + i * 8 : -18 + (i - 3) * 8;
      ctx.beginPath(); ctx.arc(dx, 22 + (i % 2) * 5, 1.5, 0, Math.PI*2); ctx.fill();
    }

    ctx.restore();
  }

  // Draw order: back chairs, lion, front chair
  drawChair(430, 330, 0.75, '#3f7fae');
  drawChair(120, 470, 0.95, '#c14b3f');
  drawLion(270, 330, 1.0);
  drawChair(350, 490, 1.1, '#3f8f5a');
}