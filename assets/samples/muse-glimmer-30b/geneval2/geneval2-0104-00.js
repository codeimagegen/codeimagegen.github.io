async function render(stage) {
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.style.position = 'relative';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  function drawScene(t) {
    ctx.clearRect(0,0,W,H);
    // background
    const bg = ctx.createRadialGradient(W*0.5,H*0.6,50,W*0.5,H*0.6,400);
    bg.addColorStop(0,'#1a1a22');
    bg.addColorStop(1,'#050508');
    ctx.fillStyle = bg;
    ctx.fillRect(0,0,W,H);

    // soft vignette
    const vg = ctx.createRadialGradient(W/2,H/2,200,W/2,H/2,300);
    vg.addColorStop(0,'rgba(0,0,0,0)');
    vg.addColorStop(1,'rgba(0,0,0,0.7)');
    ctx.fillStyle = vg;
    ctx.fillRect(0,0,W,H);

    // candle shadow
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(W*0.68, H*0.78, 90, 35, 0, 0, Math.PI*2);
    ctx.fill();
    ctx.restore();

    // glass trumpet behind
    ctx.save();
    ctx.translate(W*0.35, H*0.55);
    ctx.scale(1, 1.1);
    // body
    const gradBody = ctx.createLinearGradient(-180, -120, 180, 120);
    gradBody.addColorStop(0,'rgba(210,230,255,0.18)');
    gradBody.addColorStop(0.5,'rgba(180,210,255,0.08)');
    gradBody.addColorStop(1,'rgba(120,160,220,0.22)');
    ctx.fillStyle = gradBody;
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -90);
    ctx.bezierCurveTo(120, -90, 200, 20, 180, 110);
    ctx.bezierCurveTo(140, 170, 40, 180, -20, 150);
    ctx.bezierCurveTo(-80, 120, -140, 60, -160, -30);
    ctx.bezierCurveTo(-100, -80, -20, -90, 0, -90);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // highlight
    ctx.globalCompositeOperation = 'screen';
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-10, -80);
    ctx.quadraticCurveTo(60, -40, 120, 40);
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
    // bell rim reflection
    ctx.globalAlpha = 0.15;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(150, 80, 70, 22, -0.3, 0, Math.PI*2);
    ctx.fill();
    ctx.restore();

    // candle
    ctx.save();
    ctx.translate(W*0.68, H*0.65);
    // wax
    const waxGrad = ctx.createLinearGradient(0,-120,0,120);
    waxGrad.addColorStop(0,'#f9e8c8');
    waxGrad.addColorStop(1,'#f2d9a0');
    ctx.fillStyle = waxGrad;
    ctx.beginPath();
    ctx.roundRect(-38,-120,76,240,18);
    ctx.fill();
    // wax edge
    ctx.strokeStyle = 'rgba(0,0,0,0.15)';
    ctx.lineWidth = 2;
    ctx.stroke();
    // wick
    ctx.strokeStyle = '#2a1a0a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0,-120);
    ctx.lineTo(0,-145);
    ctx.stroke();
    // flame
    const flick = Math.sin(t*0.015)*0.03 + 1;
    ctx.save();
    ctx.translate(0,-155);
    const flameGrad = ctx.createRadialGradient(0, -10, 2, 0, -10, 35);
    flameGrad.addColorStop(0,'rgba(255,255,220,1)');
    flameGrad.addColorStop(0.3,'rgba(255,200,80,0.9)');
    flameGrad.addColorStop(0.7,'rgba(255,120,30,0.6)');
    flameGrad.addColorStop(1,'rgba(200,50,10,0)');
    ctx.fillStyle = flameGrad;
    ctx.beginPath();
    ctx.moveTo(0,20);
    ctx.bezierCurveTo(-18, -10*flick, -12, -45*flick, 0, -65*flick);
    ctx.bezierCurveTo(12, -45*flick, 18, -10*flick, 0, 20);
    ctx.fill();
    // inner core
    ctx.fillStyle = 'rgba(255,255,240,0.9)';
    ctx.beginPath();
    ctx.ellipse(0,-30*flick,6,14,0,0,Math.PI*2);
    ctx.fill();
    ctx.restore();

    // candle glow on trumpet
    const glow = ctx.createRadialGradient(W*0.68, H*0.45, 0, W*0.68, H*0.45, 200);
    glow.addColorStop(0,'rgba(255,180,90,0.12)');
    glow.addColorStop(1,'rgba(255,180,90,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0,0,W,H);
    ctx.restore();
  }

  let start = performance.now();
  function loop(now){
    drawScene(now-start);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}