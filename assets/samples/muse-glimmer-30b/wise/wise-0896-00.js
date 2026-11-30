async function render(stage){
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const W = 512, H = 512;
  // background
  const bg = ctx.createLinearGradient(0,0,0,H);
  bg.addColorStop(0,'#e8eef5');
  bg.addColorStop(1,'#c9d4df');
  ctx.fillStyle = bg;
  ctx.fillRect(0,0,W,H);

  // table
  ctx.fillStyle = '#d8dfe8';
  ctx.fillRect(0,340,W,H);
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  ctx.fillRect(0,340,W,6);

  // light
  const grad = ctx.createRadialGradient(200,180,20,256,256,300);
  grad.addColorStop(0,'rgba(255,255,255,0.9)');
  grad.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,W,H);

  // beaker geometry
  const cx = 256, cy = 300, baseY = 380;
  const bottomW = 140, topW = 180, height = 160, neck = 30;
  const leftBottom = cx - bottomW/2;
  const rightBottom = cx + bottomW/2;

  // shadow
  ctx.save();
  ctx.globalAlpha = 0.15;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(cx, baseY+18, 100, 22,0,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  // glass body
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  // outer
  ctx.beginPath();
  ctx.moveTo(-bottomW/2, height);
  ctx.lineTo(-topW/2, 0);
  ctx.lineTo(-topW/2 - neck/2, -neck);
  ctx.lineTo(topW/2 + neck/2, -neck);
  ctx.lineTo(topW/2, 0);
  ctx.lineTo(bottomW/2, height);
  ctx.lineTo(bottomW/2, height+40);
  ctx.lineTo(-bottomW/2, height+40);
  ctx.closePath();
  ctx.stroke();
  // inner highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-topW/2+6, 2);
  ctx.lineTo(-bottomW/2+8, height);
  ctx.stroke();
  // water surface meniscus
  const waterTop = 60;
  const waterFillGrad = ctx.createLinearGradient(0, waterTop, 0, height);
  waterFillGrad.addColorStop(0,'rgba(210,230,255,0.95)');
  waterFillGrad.addColorStop(1,'rgba(180,210,245,0.85)');
  ctx.fillStyle = waterFillGrad;
  ctx.beginPath();
  ctx.moveTo(-topW/2+8, waterTop);
  ctx.bezierCurveTo(-topW/2+4, waterTop+6, -bottomW/2+6, height-8, -bottomW/2+8, height);
  ctx.lineTo(bottomW/2-8, height);
  ctx.bezierCurveTo(bottomW/2-6, height-8, topW/2-4, waterTop+6, topW/2-8, waterTop);
  ctx.closePath();
  ctx.fill();
  // water refraction edge
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-topW/2+8, waterTop);
  ctx.bezierCurveTo(-topW/2+4, waterTop+6, -bottomW/2+6, height-8, -bottomW/2+8, height);
  ctx.stroke();
  // subtle crystal nuclei
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for(let i=0;i<30;i++){
    const x = (Math.random()-0.5)*(bottomW-20)*0.9;
    const y = height - Math.random()*20;
    ctx.fillRect(x, y, Math.random()*1.5+0.5, Math.random()*1.5+0.5);
  }
  // salt at bottom
  ctx.fillStyle = 'rgba(240,240,240,0.9)';
  ctx.beginPath();
  ctx.ellipse(0, height-2, bottomW*0.35, 6,0,0,Math.PI*2);
  ctx.fill();
  // glass rim highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-topW/2, 0);
  ctx.lineTo(topW/2, 0);
  ctx.stroke();
  ctx.restore();

  // label
  ctx.fillStyle = 'rgba(0,0,0,0.65)';
  ctx.font = '16px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Supersaturated NaCl', cx, 440);
}