async function render(stage) {
  const W = 512, H = 512;
  stage.style.position = 'relative';
  stage.style.width = W + 'px';
  stage.style.height = H + 'px';

  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---------- Velvet background ----------
  const bg = ctx.createRadialGradient(W/2, H/2, 60, W/2, H/2, 380);
  bg.addColorStop(0, '#2b1a33');
  bg.addColorStop(0.55, '#1d1024');
  bg.addColorStop(1, '#0d0713');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // velvet noise texture
  const noiseC = document.createElement('canvas');
  noiseC.width = W; noiseC.height = H;
  const nctx = noiseC.getContext('2d');
  const img = nctx.createImageData(W, H);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 22;
    img.data[i] = v; img.data[i+1] = v * 0.7; img.data[i+2] = v; img.data[i+3] = 255;
  }
  nctx.putImageData(img, 0, 0);
  ctx.globalAlpha = 0.35;
  ctx.drawImage(noiseC, 0, 0);
  ctx.globalAlpha = 1;

  // subtle velvet folds
  for (let i = 0; i < 8; i++) {
    const x = (i / 8) * W + Math.sin(i * 2) * 30;
    const g = ctx.createLinearGradient(x - 40, 0, x + 40, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.5, 'rgba(60,30,70,0.10)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 40, 0, 80, H);
  }

  // ---------- Spoon drawing ----------
  function drawSpoon(cx, cy, len, angle, scale) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    const hw = 7;           // handle half-width
    const handleLen = 150;
    const bowlRx = 34, bowlRy = 22;
    const bowlCx = -handleLen - bowlRx + 6;

    // ---- shadow ----
    ctx.save();
    ctx.translate(4, 7);
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.filter = 'blur(6px)';
    ctx.beginPath();
    ctx.moveTo(0, -hw);
    ctx.lineTo(-handleLen, -hw - 1);
    ctx.ellipse(bowlCx, 0, bowlRx, bowlRy, 0, 0, Math.PI * 2);
    ctx.lineTo(0, hw);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.filter = 'none';

    // ---- bowl ----
    const bowlGrad = ctx.createLinearGradient(bowlCx, -bowlRy, bowlCx + bowlRx, bowlRy);
    bowlGrad.addColorStop(0, '#f2f4f6');
    bowlGrad.addColorStop(0.3, '#b9c1c9');
    bowlGrad.addColorStop(0.55, '#eef1f4');
    bowlGrad.addColorStop(0.8, '#8e979f');
    bowlGrad.addColorStop(1, '#d7dde2');
    ctx.fillStyle = bowlGrad;
    ctx.beginPath();
    ctx.ellipse(bowlCx, 0, bowlRx, bowlRy, 0, 0, Math.PI * 2);
    ctx.fill();
    // inner bowl shading (concavity)
    const inner = ctx.createRadialGradient(bowlCx - 6, -3, 4, bowlCx, 0, bowlRx);
    inner.addColorStop(0, 'rgba(120,128,140,0.55)');
    inner.addColorStop(0.7, 'rgba(180,188,198,0.25)');
    inner.addColorStop(1, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = inner;
    ctx.beginPath();
    ctx.ellipse(bowlCx, 0, bowlRx - 4, bowlRy - 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // rim highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(bowlCx, 0, bowlRx - 1, bowlRy - 1, 0, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();

    // ---- handle ----
    const hGrad = ctx.createLinearGradient(0, -hw, 0, hw);
    hGrad.addColorStop(0, '#7f8890');
    hGrad.addColorStop(0.28, '#e8ecef');
    hGrad.addColorStop(0.5, '#fbfcfd');
    hGrad.addColorStop(0.75, '#aab2ba');
    hGrad.addColorStop(1, '#6b737b');
    ctx.fillStyle = hGrad;
    ctx.beginPath();
    // handle widens slightly toward tip with flared end
    ctx.moveTo(0, -hw);
    ctx.lineTo(-handleLen, -hw - 3);
    ctx.quadraticCurveTo(-handleLen - 14, -hw - 10, -handleLen - 16, 0);
    ctx.quadraticCurveTo(-handleLen - 14, hw + 10, -handleLen, hw + 3);
    ctx.lineTo(0, hw);
    ctx.closePath();
    ctx.fill();

    // handle edge outline
    ctx.strokeStyle = 'rgba(70,78,88,0.5)';
    ctx.lineWidth = 0.7;
    ctx.stroke();

    // ---- engravings: floral motifs along handle ----
    function flower(x, y, s) {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = 'rgba(90,98,110,0.75)';
      ctx.lineWidth = 0.7;
      for (let p = 0; p < 5; p++) {
        ctx.save();
        ctx.rotate((p / 5) * Math.PI * 2);
        ctx.beginPath();
        ctx.ellipse(0, -s, s * 0.45, s, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    function flourish(x, y, s, dir) {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = 'rgba(90,98,110,0.65)';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(dir * s, -s * 0.9, dir * s * 1.4, s * 0.7, dir * s * 1.9, -s * 0.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(dir * s * 1.9, -s * 0.35, s * 0.18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // pattern along handle
    for (let i = 0; i < 6; i++) {
      const fx = -20 - i * 20;
      flower(fx, i % 2 === 0 ? -2.5 : 2.5, 3.4);
      if (i < 5) {
        flourish(fx - 10, 0, 4.5, -1);
        flourish(fx - 10, 0, 4.5, 1);
      }
    }
    // scroll work near neck
    ctx.strokeStyle = 'rgba(90,98,110,0.7)';
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(-6, -3); ctx.bezierCurveTo(-14, -8, -22, 6, -30, -2);
    ctx.stroke();

    // specular sheen along handle
    const sheen = ctx.createLinearGradient(-handleLen, 0, 0, 0);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.45, 'rgba(255,255,255,0.5)');
    sheen.addColorStop(0.55, 'rgba(255,255,255,0.5)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.beginPath();
    ctx.moveTo(0, -hw + 2);
    ctx.lineTo(-handleLen, -hw + 1);
    ctx.lineTo(-handleLen, hw - 1);
    ctx.lineTo(0, hw - 2);
    ctx.closePath();
    ctx.fill();

    // hallmark near neck
    ctx.fillStyle = 'rgba(70,78,88,0.8)';
    ctx.font = '4px serif';
    ctx.save();
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('1847 ROGERS', -34, 5.5);
    ctx.restore();

    ctx.restore();
  }

  // ---------- Six spoons, aligned on the velvet ----------
  const startX = 96, startY = 128, dRow = 58, dCol = 150;
  for (let i = 0; i < 6; i++) {
    const row = Math.floor(i / 3), col = i % 3;
    const cx = startX + col * dCol + 90;
    const cy = startY + row * dRow + row * 30;
    drawSpoon(cx, cy, 200, 0.22 - col * 0.04 + row * 0.02, 0.92);
  }

  // soft vignette
  const vg = ctx.createRadialGradient(W/2, H/2, 200, W/2, H/2, 360);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  return canvas;
}