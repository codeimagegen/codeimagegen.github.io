async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0,0,0,512);
  grad.addColorStop(0,'#e9d5ff');
  grad.addColorStop(1,'#f5f3ff');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,512,512);

  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  ctx.beginPath();
  ctx.ellipse(256,420,240,70,0,0,Math.PI*2);
  ctx.fill();

  function drawGuitar(x,y,angle,color){
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.shadowColor = 'rgba(0,0,0,0.25)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0,0,68,42,0,0,Math.PI*2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.2)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0,0,68,42,0,0,Math.PI*2);
    ctx.stroke();
    ctx.fillStyle = '#111';
    ctx.fillRect(-6,-110,12,110);
    ctx.fillStyle = '#222';
    for(let i=0;i<6;i++){
      ctx.fillRect(-3,-110 - i*4,6,110);
    }
    ctx.restore();
  }

  drawGuitar(140,260,-0.3,'#6b3fa0');
  drawGuitar(370,290,0.25,'#a855f7');

  function drawLion(cx,cy,scale=1){
    ctx.save();
    ctx.translate(cx,cy);
    ctx.scale(scale,scale);
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 12;
    const bodyGrad = ctx.createRadialGradient(-20,-20,10,0,0,120);
    bodyGrad.addColorStop(0,'#b794f6');
    bodyGrad.addColorStop(1,'#7c3aed');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.ellipse(0,30,70,55,0,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#7c3aed';
    ctx.beginPath();
    ctx.ellipse(-55,10,45,50, -0.3,0,Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(55,10,45,50, 0.3,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#c4b5fd';
    ctx.beginPath();
    ctx.arc(-5,-10,38,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#7c3aed';
    ctx.beginPath();
    ctx.arc(-5,-10,28,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#ffd6a5';
    ctx.beginPath();
    ctx.arc(-18,-18,8,0,Math.PI*2);
    ctx.arc(10,-18,8,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#2a0a5a';
    ctx.beginPath();
    ctx.arc(-18,-16,3,0,Math.PI*2);
    ctx.arc(10,-16,3,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#7c3aed';
    ctx.beginPath();
    ctx.ellipse(-5,15,22,14,0,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.ellipse(-8,18,6,4,0,0,Math.PI*2);
    ctx.ellipse(6,18,6,4,0,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#9b4dff';
    ctx.beginPath();
    ctx.moveTo(-45,-30);
    ctx.bezierCurveTo(-80,-70,-100,-20,-60,-5);
    ctx.bezierCurveTo(-50,-20,-40,-35,-45,-30);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(45,-30);
    ctx.bezierCurveTo(80,-70,100,-20,60,-5);
    ctx.bezierCurveTo(50,-20,40,-35,45,-30);
    ctx.fill();
    ctx.restore();
  }

  drawLion(160,340,1);
  drawLion(360,330,0.95);

  ctx.shadowColor = 'transparent';
}