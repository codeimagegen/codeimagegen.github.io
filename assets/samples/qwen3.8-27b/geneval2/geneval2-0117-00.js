async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.background = 'linear-gradient(180deg,#0b1e3d 0%,#1c3f6e 45%,#4d7bb0 70%,#c98a52 100%)';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.position = 'absolute';
  canvas.style.left = '0';
  canvas.style.top = '0';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---------- Helpers ----------
  const rand = (a, b) => a + Math.random() * (b - a);

  // ground
  const g = ctx.createLinearGradient(0, 380, 0, 512);
  g.addColorStop(0, '#8a6d3b');
  g.addColorStop(1, '#4a3a20');
  ctx.fillStyle = g;
  ctx.fillRect(0, 400, 512, 112);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  for (let i = 0; i < 40; i++) {
    const x = rand(0, 512), y = rand(400, 512);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rand(-6, 6), y + rand(2, 6));
    ctx.stroke();
  }

  // moon
  const mg = ctx.createRadialGradient(400, 90, 5, 400, 90, 60);
  mg.addColorStop(0, 'rgba(255,250,220,1)');
  mg.addColorStop(0.4, 'rgba(255,240,200,0.8)');
  mg.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.arc(400, 90, 55, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff8dd';
  ctx.beginPath();
  ctx.arc(400, 90, 28, 0, Math.PI * 2);
  ctx.fill();

  // stars
  for (let i = 0; i < 80; i++) {
    const x = rand(0, 512), y = rand(0, 300);
    ctx.fillStyle = `rgba(255,255,255,${rand(0.3, 1)})`;
    ctx.fillRect(x, y, rand(1, 2.5), rand(1, 2.5));
  }

  // ---------- Dog ----------
  function drawDog(cx, cy, s) {
    // s ~ scale
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);

    // aura
    const aura = ctx.createRadialGradient(0, 10, 5, 0, 10, 110);
    aura.addColorStop(0, 'rgba(255,255,200,0.55)');
    aura.addColorStop(0.5, 'rgba(180,255,255,0.25)');
    aura.addColorStop(1, 'rgba(180,255,255,0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 10, 105, 0, Math.PI * 2);
    ctx.fill();

    const body = '#f2e3b3', dark = '#c9a86a', nose = '#5b3a1f';

    // tail
    ctx.strokeStyle = body; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(45, 18);
    ctx.quadraticCurveTo(70, 0, 64, -22);
    ctx.stroke();
    ctx.strokeStyle = dark; ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(45, 18);
    ctx.quadraticCurveTo(70, 0, 64, -22);
    ctx.stroke();

    // hind leg (back)
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.ellipse(35, 55, 9, 22, -0.2, 0, 7); ctx.fill();
    // front leg
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.ellipse(-38, 55, 9, 22, 0.1, 0, 7); ctx.fill();

    // body
    const bodyGrad = ctx.createLinearGradient(0, -25, 0, 35);
    bodyGrad.addColorStop(0, body);
    bodyGrad.addColorStop(1, dark);
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.ellipse(0, 10, 48, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // chest highlight
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.ellipse(-10, 5, 26, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    // head
    const headGrad = ctx.createRadialGradient(-45, -25, 5, -45, -15, 35);
    headGrad.addColorStop(0, '#fff5cf');
    headGrad.addColorStop(1, body);
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.arc(-45, -15, 27, 0, Math.PI * 2);
    ctx.fill();

    // ears (floppy)
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.ellipse(-60, -33, 11, 16, 0.6, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-30, -36, 11, 16, -0.5, 0, 7); ctx.fill();

    // muzzle
    ctx.fillStyle = '#fff7d6';
    ctx.beginPath();
    ctx.ellipse(-52, -8, 14, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    // nose
    ctx.fillStyle = nose;
    ctx.beginPath(); ctx.ellipse(-57, -10, 5, 4, 0, 0, 7); ctx.fill();
    // mouth
    ctx.strokeStyle = nose; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-57, -6);
    ctx.quadraticCurveTo(-52, 0, -46, -4);
    ctx.stroke();

    // eyes
    ctx.fillStyle = '#3a2410';
    ctx.beginPath(); ctx.arc(-40, -20, 3.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-39, -21, 1.2, 0, 7); ctx.fill();

    // sparkle stars
    function spark(x, y, r, col) {
      ctx.fillStyle = col;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const rr = i % 2 === 0 ? r : r * 0.4;
        const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    }
    spark(20, -35, 6, 'rgba(255,255,220,0.9)');
    spark(55, 25, 5, 'rgba(200,255,255,0.9)');
    spark(-20, 45, 4, 'rgba(255,255,180,0.9)');
    spark(-70, 5, 5, 'rgba(255,240,200,0.9)');
    ctx.restore();
  }

  drawDog(150, 340, 1.1);

  // ---------- Lion ----------
  function drawLion(cx, cy, s, ang) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.scale(s, s);

    const coat = '#b06a2a', coatD = '#7a4418', mane = '#6b3a12', maneL = '#a85f1e',
          belly = '#d9a86a', claw = '#3a2410';

    function leg(x, y, len, w, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = coat;
      ctx.beginPath();
      ctx.roundRect(-w / 2, 0, w, len, w / 2);
      ctx.fill();
      ctx.fillStyle = coatD;
      ctx.beginPath();
      ctx.ellipse(0, len, w * 0.55, w * 0.4, 0, 0, 7);
      ctx.fill();
      ctx.fillStyle = '#efe3c9';
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath(); ctx.ellipse(i * (w * 0.3), len + w * 0.3, 1.5, 3, 0, 0, 7); ctx.fill();
      }
      ctx.restore();
    }

    // far legs (darker)
    ctx.globalAlpha = 0.85;
    leg(-55, 15, 55, 18, 0.5);   // far back
    leg(55, 5, 60, 18, -0.7);    // far front
    ctx.globalAlpha = 1;

    // body
    const bg = ctx.createLinearGradient(0, -30, 0, 40);
    bg.addColorStop(0, coat);
    bg.addColorStop(1, coatD);
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.ellipse(0, 0, 75, 32, 0, 0, Math.PI * 2);
    ctx.fill();

    // belly
    ctx.fillStyle = belly;
    ctx.beginPath();
    ctx.ellipse(0, 12, 55, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // tail
    ctx.strokeStyle = coat; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-70, -5);
    ctx.quadraticCurveTo(-110, -10, -115, -45);
    ctx.stroke();
    ctx.fillStyle = mane;
    ctx.beginPath();
    ctx.arc(-115, -48, 12, 0, Math.PI * 2);
    ctx.fill();

    // near legs
    leg(-55, 18, 60, 20, 0.75);  // near back (extended)
    leg(60, 10, 65, 20, -0.9);   // near front (extended)

    // ---- mane ----
    function maneBlob() {
      const cxh = 95, cyh = -10;
      ctx.save();
      for (let i = 0; i < 40; i++) {
        const a = (i / 40) * Math.PI * 2;
        const r = 38 + Math.sin(i * 2.1) * 6;
        const px = cxh + Math.cos(a) * r, py = cyh + Math.sin(a) * r;
        ctx.fillStyle = i % 2 ? mane : maneL;
        ctx.beginPath();
        ctx.arc(px, py, 9 + (i % 3) * 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    maneBlob();

    // head
    const hg = ctx.createRadialGradient(95, -18, 4, 95, -10, 30);
    hg.addColorStop(0, '#d89a4f');
    hg.addColorStop(1, coat);
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(95, -10, 26, 0, Math.PI * 2);
    ctx.fill();

    // ears
    ctx.fillStyle = coat;
    ctx.beginPath(); ctx.arc(82, -30, 8, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(108, -30, 8, 0, 7); ctx.fill();
    ctx.fillStyle = coatD;
    ctx.beginPath(); ctx.arc(82, -29, 4, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(108, -29, 4, 0, 7); ctx.fill();

    // muzzle
    ctx.fillStyle = '#e9c98f';
    ctx.beginPath(); ctx.ellipse(103, -2, 13, 10, 0, 0, 7); ctx.fill();
    // nose
    ctx.fillStyle = claw;
    ctx.beginPath();
    ctx.moveTo(108, -5); ctx.lineTo(114, -3); ctx.lineTo(110, 2);
    ctx.closePath(); ctx.fill();
    // mouth
    ctx.strokeStyle = claw; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(110, 2); ctx.quadraticCurveTo(106, 7, 100, 5);
    ctx.stroke();

    // eyes
    ctx.fillStyle = '#2a1608';
    ctx.beginPath(); ctx.ellipse(96, -14, 3.2, 3.8, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#f0c040';
    ctx.beginPath(); ctx.arc(96, -14, 1.4, 0, 7); ctx.fill();

    ctx.restore();
  }

  drawLion(280, 200, 1.0, -0.25);

  // motion dust
  ctx.fillStyle = 'rgba(160,130,80,0.4)';
  for (let i = 0; i < 25; i++) {
    const x = rand(320, 460), y = rand(380, 410);
    ctx.beginPath(); ctx.arc(x, y, rand(3, 10), 0, 7); ctx.fill();
  }
}