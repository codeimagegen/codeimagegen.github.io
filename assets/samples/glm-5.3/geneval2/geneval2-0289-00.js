async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Background: warm gradient with spotlight
  const bg = ctx.createRadialGradient(256, 240, 60, 256, 260, 400);
  bg.addColorStop(0, '#4a3b52');
  bg.addColorStop(1, '#1e1526');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Floor
  ctx.fillStyle = '#241a2e';
  ctx.fillRect(0, 400, 512, 112);
  ctx.strokeStyle = 'rgba(200,160,220,0.15)';
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 410 + i * 13);
    ctx.lineTo(512, 410 + i * 13);
    ctx.stroke();
  }

  function guitar(x, y, scale, rot, bodyColor, neckColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(scale, scale);

    // Neck
    ctx.fillStyle = neckColor;
    ctx.beginPath();
    ctx.roundRect(-8, -190, 16, 200, 4);
    ctx.fill();
    // Headstock
    ctx.fillStyle = '#2b1f33';
    ctx.beginPath();
    ctx.roundRect(-11, -225, 22, 40, 6);
    ctx.fill();
    // Frets
    ctx.strokeStyle = '#d8d0c0';
    ctx.lineWidth = 1.5;
    for (let i = 1; i < 12; i++) {
      const fy = -180 + i * 15;
      ctx.beginPath();
      ctx.moveTo(-8, fy);
      ctx.lineTo(8, fy);
      ctx.stroke();
    }
    // Strings
    ctx.strokeStyle = 'rgba(230,230,230,0.9)';
    ctx.lineWidth = 0.8;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 2.5, -220);
      ctx.lineTo(i * 1.5, 10);
      ctx.stroke();
    }
    // Body
    const g = ctx.createRadialGradient(-15, -10, 5, 0, 0, 60);
    g.addColorStop(0, bodyColor[0]);
    g.addColorStop(1, bodyColor[1]);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -55);
    ctx.bezierCurveTo(45, -55, 52, -20, 50, 5);
    ctx.bezierCurveTo(62, 10, 62, 55, 32, 68);
    ctx.bezierCurveTo(5, 80, -5, 80, -32, 68);
    ctx.bezierCurveTo(-62, 55, -62, 10, -50, 5);
    ctx.bezierCurveTo(-52, -20, -45, -55, 0, -55);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 2;
    ctx.stroke();
    // Sound hole
    ctx.fillStyle = '#120c18';
    ctx.beginPath();
    ctx.arc(0, -18, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#e8d8a0';
    ctx.lineWidth = 3;
    ctx.stroke();
    // Bridge
    ctx.fillStyle = '#2b1f33';
    ctx.beginPath();
    ctx.roundRect(-20, 26, 40, 8, 3);
    ctx.fill();
    ctx.restore();
  }

  function lion(x, y, scale, flip, maneShade, furShade, pose) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip * scale, scale);

    // Body
    const bodyG = ctx.createLinearGradient(0, 0, 0, 120);
    bodyG.addColorStop(0, furShade[0]);
    bodyG.addColorStop(1, furShade[1]);
    ctx.fillStyle = bodyG;
    ctx.beginPath();
    ctx.ellipse(0, 60, 55, 65, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.fillStyle = furShade[1];
    ctx.beginPath(); ctx.ellipse(-30, 115, 14, 30, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(30, 115, 14, 30, 0.2, 0, Math.PI * 2); ctx.fill();

    // Tail
    ctx.strokeStyle = furShade[0];
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-50, 40);
    ctx.quadraticCurveTo(-85, 20, -80, -15);
    ctx.stroke();
    // Tail tuft
    ctx.fillStyle = maneShade[1];
    ctx.beginPath();
    ctx.arc(-80, -20, 9, 0, Math.PI * 2);
    ctx.fill();

    // Head
    const headG = ctx.createRadialGradient(-8, -55, 5, 0, -45, 45);
    headG.addColorStop(0, furShade[0]);
    headG.addColorStop(1, furShade[1]);
    ctx.fillStyle = headG;
    ctx.beginPath();
    ctx.ellipse(0, -45, 38, 34, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mane
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      const mx = Math.cos(a) * 52;
      const my = -45 + Math.sin(a) * 50;
      ctx.fillStyle = i % 2 ? maneShade[0] : maneShade[1];
      ctx.beginPath();
      ctx.moveTo(Math.cos(a - 0.12) * 34, -45 + Math.sin(a - 0.12) * 32);
      ctx.lineTo(mx, my);
      ctx.lineTo(Math.cos(a + 0.12) * 34, -45 + Math.sin(a + 0.12) * 32);
      ctx.closePath();
      ctx.fill();
    }
    // Mane base circle
    ctx.fillStyle = maneShade[0];
    ctx.beginPath();
    ctx.arc(0, -45, 42, 0, Math.PI * 2);
    ctx.fill();
    // Face over mane
    ctx.fillStyle = furShade[0];
    ctx.beginPath();
    ctx.ellipse(0, -45, 30, 27, 0, 0, Math.PI * 2);
    ctx.fill();

    // Muzzle
    ctx.fillStyle = furShade[2];
    ctx.beginPath();
    ctx.ellipse(0, -32, 17, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    // Nose
    ctx.fillStyle = '#3a2450';
    ctx.beginPath();
    ctx.moveTo(-5, -38);
    ctx.lineTo(5, -38);
    ctx.lineTo(0, -32);
    ctx.closePath();
    ctx.fill();
    // Mouth
    ctx.strokeStyle = '#3a2450';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.lineTo(0, -28);
    ctx.arc(-4, -28, 4, 0, Math.PI);
    ctx.moveTo(0, -28);
    ctx.arc(4, -28, 4, 0, Math.PI);
    ctx.stroke();
    // Eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-11, -52, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(11, -52, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1a0f22';
    ctx.beginPath(); ctx.arc(-10, -52, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(12, -52, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-11, -54, 1.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(13, -54, 1.2, 0, Math.PI * 2); ctx.fill();
    // Ears
    ctx.fillStyle = furShade[1];
    ctx.beginPath(); ctx.arc(-24, -68, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(24, -68, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = maneShade[1];
    ctx.beginPath(); ctx.arc(-24, -68, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(24, -68, 4, 0, Math.PI * 2); ctx.fill();
    // Whisker dots
    ctx.fillStyle = 'rgba(60,40,80,0.5)';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.arc(-10 - i * 3, -34 + i * 2, 1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(10 + i * 3, -34 + i * 2, 1, 0, Math.PI * 2); ctx.fill();
    }

    // Arms holding guitar
    if (pose === 'hold') {
      ctx.strokeStyle = furShade[0];
      ctx.lineWidth = 13;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-35, 20);
      ctx.quadraticCurveTo(-55, 45, -30, 60);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(35, 20);
      ctx.quadraticCurveTo(60, 40, 45, 5);
      ctx.stroke();
    }

    ctx.restore();
  }

  // Shadows
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(150, 455, 90, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(370, 455, 90, 16, 0, 0, Math.PI * 2); ctx.fill();

  // Lion 1 (left) holding a guitar
  lion(140, 330, 1.0, 1, ['#8e44ad', '#6c3483'], ['#b983d6', '#8e5aa8', '#e8d5f0'], 'hold');
  guitar(190, 330, 1.0, -0.35, ['#c39a3b', '#8a6a20'], '#5c3a1e');

  // Lion 2 (right) with a guitar leaning nearby
  lion(372, 330, 1.0, -1, ['#7d3c98', '#5b2c6f'], ['#a86cc1', '#7d4a99', '#dcc2ea'], 'stand');
  guitar(300, 340, 0.95, 0.3, ['#a93226', '#6e1f16'], '#4a2e18');
}