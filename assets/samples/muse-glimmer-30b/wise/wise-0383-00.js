async function render(stage){
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const gradBg = ctx.createLinearGradient(0,0,0,512);
  gradBg.addColorStop(0,'#f7f9fc');
  gradBg.addColorStop(1,'#e6ecf5');
  ctx.fillStyle = gradBg;
  ctx.fillRect(0,0,512,512);

  ctx.save();
  ctx.translate(256,260);

  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  ctx.beginPath();
  ctx.ellipse(0,40,140,180,0,0,Math.PI*2);
  ctx.fill();

  // trachea
  const traGrad = ctx.createLinearGradient(0,-180,0, -40);
  traGrad.addColorStop(0,'#f9e8d6');
  traGrad.addColorStop(1,'#e8c9a0');
  ctx.fillStyle = traGrad;
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(-18,-180,36,140,18) : (ctx.rect(-18,-180,36,140));
  ctx.fill();
  ctx.strokeStyle = '#d8b07a';
  ctx.lineWidth = 2;
  ctx.stroke();

  // bronchus split
  ctx.strokeStyle = '#c99a6a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0,-40);
  ctx.lineTo(-60,-20);
  ctx.moveTo(0,-40);
  ctx.lineTo(60,-20);
  ctx.stroke();

  function drawLung(offsetX, isRight){
    ctx.save();
    ctx.translate(offsetX,0);
    // base shape
    ctx.beginPath();
    ctx.moveTo(-10,-30);
    ctx.bezierCurveTo(-80,-20,-120,40,-90,120);
    ctx.bezierCurveTo(-40,180,40,180,80,100);
    ctx.bezierCurveTo(100,40,60,-40,-10,-30);
    ctx.closePath();
    // fill gradient
    const lg = ctx.createRadialGradient(-20,60,20,-30,80,200);
    lg.addColorStop(0,'#ffcfd6');
    lg.addColorStop(0.5,'#ff9aa8');
    lg.addColorStop(1,'#e86a7a');
    ctx.fillStyle = lg;
    ctx.fill();
    // outline
    ctx.strokeStyle = 'rgba(120,30,50,0.25)';
    ctx.lineWidth = 2;
    ctx.stroke();
    // lobes
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 1.5;
    for(let i=0;i<5;i++){
      const y = -10 + i*35;
      ctx.beginPath();
      ctx.moveTo(-60,y);
      ctx.quadraticCurveTo(-20,y+20,60,y-10);
      ctx.stroke();
    }
    // highlight
    const hl = ctx.createLinearGradient(-90,0,90,200);
    hl.addColorStop(0,'rgba(255,255,255,0.35)');
    hl.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle = hl;
    ctx.fill();
    ctx.restore();
  }

  drawLung(-70,true);
  drawLung(70,false);

  // label
  ctx.restore();
  ctx.fillStyle = 'rgba(40,40,40,0.85)';
  ctx.font = '600 28px system-ui, Segoe UI, Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Lungs',256,480);
  ctx.font = '16px system-ui, Segoe UI, Roboto, sans-serif';
  ctx.fillStyle = 'rgba(60,60,60,0.7)';
  ctx.fillText('primary organ for gas exchange',256,505);
}