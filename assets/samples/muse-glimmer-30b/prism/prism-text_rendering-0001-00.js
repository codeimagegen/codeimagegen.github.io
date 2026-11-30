async function render(stage){
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.style.position = 'relative';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // background
  const bg = ctx.createLinearGradient(0,0,0,512);
  bg.addColorStop(0,'#3a2418');
  bg.addColorStop(1,'#1a0f0a');
  ctx.fillStyle = bg;
  ctx.fillRect(0,0,512,512);

  // table top
  const table = ctx.createRadialGradient(256,420,50,256,420,300);
  table.addColorStop(0,'#4b2e1f');
  table.addColorStop(1,'#24120c');
  ctx.fillStyle = table;
  ctx.fillRect(0,280,512,512);

  // wood grain
  ctx.strokeStyle = 'rgba(0,0,0,0.15)';
  ctx.lineWidth = 1;
  for(let i=0;i<20;i++){
    ctx.beginPath();
    ctx.moveTo(0,300+i*12);
    ctx.bezierCurveTo(150,295+i*12,350,305+i*12,512,298+i*12);
    ctx.stroke();
  }

  // shadows
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(230,380,80,22,0,0,Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(360,390,55,18,0,0,Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(440,395,55,18,0,0,Math.PI*2);
  ctx.fill();

  // bottle
  ctx.save();
  ctx.translate(200,340);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.moveTo(-45,0);
  ctx.lineTo(-55,110);
  ctx.lineTo(55,110);
  ctx.lineTo(45,0);
  ctx.closePath();
  ctx.fill();
  // body gradient
  const bGrad = ctx.createLinearGradient(-45,-10,45,-10);
  bGrad.addColorStop(0,'#d4c7b0');
  bGrad.addColorStop(0.5,'#f2e9dc');
  bGrad.addColorStop(1,'#cbbda8');
  ctx.fillStyle = bGrad;
  ctx.beginPath();
  ctx.moveTo(-40,-10);
  ctx.lineTo(-55,110);
  ctx.lineTo(55,110);
  ctx.lineTo(40,-10);
  ctx.closePath();
  ctx.fill();
  // neck
  ctx.fillStyle = '#e8dfd2';
  ctx.fillRect(-18,-10,36,40);
  // cap
  ctx.fillStyle = '#2b1a12';
  ctx.fillRect(-22,-55,44,45);
  ctx.fillStyle = '#3a2317';
  ctx.fillRect(-20,-50,40,38);
  // label
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-38,20,76,70);
  ctx.strokeStyle = '#c9b89e';
  ctx.lineWidth = 2;
  ctx.strokeRect(-38,20,76,70);
  ctx.fillStyle = '#1a0f0a';
  ctx.font = 'bold 14px serif';
  ctx.textAlign = 'center';
  ctx.fillText('WHISTLEPIG',0,45);
  ctx.font = '10px serif';
  ctx.fillText('SMOKED BARREL-AGED',0,62);
  ctx.font = '9px serif';
  ctx.fillText('RYE',0,78);
  // highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-30,-10);
  ctx.lineTo(-30,110);
  ctx.stroke();
  ctx.restore();

  // glasses
  function drawGlass(x,y,scale=1){
    ctx.save();
    ctx.translate(x,y);
    // glass body
    const grad = ctx.createLinearGradient(0,-120,0,120);
    grad.addColorStop(0,'rgba(255,255,255,0.9)');
    grad.addColorStop(0.5,'rgba(255,255,255,0.15)');
    grad.addColorStop(1,'rgba(255,255,255,0.85)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0,-100*scale);
    ctx.bezierCurveTo(40*scale, -100*scale, 45*scale, -20*scale, 0, 0);
    ctx.bezierCurveTo(-45*scale, -20*scale, -40*scale, -100*scale, 0, -100*scale);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // stem
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 6*scale;
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(0,60*scale);
    ctx.stroke();
    // base
    ctx.beginPath();
    ctx.ellipse(0,75*scale,30*scale,8*scale,0,0,Math.PI*2);
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fill();
    // whiskey
    const liqGrad = ctx.createLinearGradient(0,-80,0,0);
    liqGrad.addColorStop(0,'rgba(139,90,43,0.6)');
    liqGrad.addColorStop(1,'rgba(101,67,33,0.8)');
    ctx.fillStyle = liqGrad;
    ctx.beginPath();
    ctx.moveTo(-28*scale,-60*scale);
    ctx.bezierCurveTo(20*scale,-55*scale,22*scale,-25*scale,0,0);
    ctx.bezierCurveTo(-22*scale,-25*scale,-20*scale,-55*scale,-28*scale,-60*scale);
    ctx.fill();
    ctx.restore();
  }
  drawGlass(350,350,1);
  drawGlass(440,360,0.95);

  // soft light
  const light = ctx.createRadialGradient(256,200,0,256,200,350);
  light.addColorStop(0,'rgba(255,230,200,0.08)');
  light.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle = light;
  ctx.fillRect(0,0,512,512);
}