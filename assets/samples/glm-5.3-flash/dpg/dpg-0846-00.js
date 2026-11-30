async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Dark velvet background
  const bg = ctx.createRadialGradient(256, 256, 60, 256, 256, 380);
  bg.addColorStop(0, '#2a1533');
  bg.addColorStop(0.7, '#1a0d20');
  bg.addColorStop(1, '#0d0610');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // velvet texture noise
  for (let i = 0; i < 9000; i++) {
    ctx.fillStyle = `rgba(${60+Math.random()*40|0},${20+Math.random()*30|0},${60+Math.random()*50|0},${Math.random()*0.09})`;
    ctx.fillRect(Math.random()*512, Math.random()*512, 1.3, 1.3);
  }

  function drawSpoon(cx, cy, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    // shadow
    ctx.save();
    ctx.translate(6, 10);
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath();
    ctx.ellipse(0, 165, 34, 62, 0, 0, 7);
    ctx.fill();
    ctx.roundRect ? (ctx.beginPath(), ctx.roundRect(-11, -170, 22, 300, 11), ctx.fill()) : ctx.fillRect(-11, -170, 22, 300);
    ctx.restore();

    // Bowl
    const bowlGrad = ctx.createLinearGradient(-40, 0, 40, 0);
    bowlGrad.addColorStop(0, '#5a5a60');
    bowlGrad.addColorStop(0.2, '#e8e9ee');
    bowlGrad.addColorStop(0.42, '#ffffff');
    bowlGrad.addColorStop(0.6, '#b8bac2');
    bowlGrad.addColorStop(0.8, '#f0f1f5');
    bowlGrad.addColorStop(1, '#4a4a52');
    ctx.fillStyle = bowlGrad;
    ctx.beginPath();
    ctx.ellipse(0, 165, 33, 62, 0, 0, Math.PI*2);
    ctx.fill();
    // bowl inner shading
    const inner = ctx.createRadialGradient(0, 150, 5, 0, 168, 55);
    inner.addColorStop(0, 'rgba(255,255,255,0.75)');
    inner.addColorStop(0.7, 'rgba(200,205,215,0.15)');
    inner.addColorStop(1, 'rgba(60,60,70,0.35)');
    ctx.fillStyle = inner;
    ctx.beginPath();
    ctx.ellipse(0, 165, 28, 55, 0, 0, Math.PI*2);
    ctx.fill();
    // rim highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 165, 33, 62, 0, -2.6, -0.6);
    ctx.stroke();

    // Handle
    const hg = ctx.createLinearGradient(-12, 0, 12, 0);
    hg.addColorStop(0, '#55555c');
    hg.addColorStop(0.18, '#d8d9e0');
    hg.addColorStop(0.4, '#ffffff');
    hg.addColorStop(0.65, '#a8abb5');
    hg.addColorStop(0.85, '#e2e3e9');
    hg.addColorStop(1, '#4c4c54');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.moveTo(-11, 110);
    ctx.quadraticCurveTo(-13, 20, -9, -60);
    ctx.quadraticCurveTo(-8, -110, -14, -150);
    ctx.quadraticCurveTo(-16, -172, -6, -180);
    ctx.quadraticCurveTo(0, -186, 6, -180);
    ctx.quadraticCurveTo(16, -172, 14, -150);
    ctx.quadraticCurveTo(8, -110, 9, -60);
    ctx.quadraticCurveTo(13, 20, 11, 110);
    ctx.quadraticCurveTo(0, 122, -11, 110);
    ctx.fill();

    // engraving: floral motif on handle end
    ctx.save();
    ctx.strokeStyle = 'rgba(90,90,100,0.55)';
    ctx.lineWidth = 0.9;
    // flourish curves
    ctx.beginPath();
    ctx.moveTo(0, -172);
    ctx.quadraticCurveTo(-10, -160, 0, -148);
    ctx.quadraticCurveTo(10, -136, 0, -124);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -148);
    ctx.quadraticCurveTo(8, -142, 0, -136);
    ctx.stroke();
    // small flower dots
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    for (const [dx, dy] of [[-4,-128],[4,-128],[0,-132],[0,-124]]) {
      ctx.beginPath(); ctx.arc(dx, dy, 1.2, 0, 7); ctx.fill();
    }
    // mid-handle engraved lines
    ctx.strokeStyle = 'rgba(90,90,100,0.4)';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-8, -105 + i*9);
      ctx.quadraticCurveTo(0, -102 + i*9, 8, -105 + i*9);
      ctx.stroke();
    }
    // floral scroll mid
    ctx.beginPath();
    ctx.moveTo(-7, -55);
    ctx.quadraticCurveTo(7, -48, -7, -40);
    ctx.quadraticCurveTo(7, -32, -7, -25);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(7, -55);
    ctx.quadraticCurveTo(-7, -48, 7, -40);
    ctx.stroke();
    // small engraving dots
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    for (let y = 0; y < 60; y += 7) {
      ctx.beginPath(); ctx.arc(Math.sin(y*0.4)*6, y - 15, 0.9, 0, 7); ctx.fill();
    }
    ctx.restore();

    // top specular highlights
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-3, -178);
    ctx.quadraticCurveTo(-5, -140, -3.5, -60);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(5, -170);
    ctx.quadraticCurveTo(4, -130, 4.5, -70);
    ctx.stroke();
    ctx.restore();
  }

  const angles = [-0.06, 0.03, -0.02, 0.05, -0.04, 0.02];
  angles.forEach((a, i) => {
    const cx = 55 + i * 80 + (i % 2) * 6;
    const cy = 240 + (i % 2) * 8;
    drawSpoon(cx, cy, a);
  });

  // soft vignette
  const vig = ctx.createRadialGradient(256, 256, 200, 256, 256, 400);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
}