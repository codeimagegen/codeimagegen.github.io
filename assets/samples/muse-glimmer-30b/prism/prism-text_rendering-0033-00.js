async function render(stage) {
  stage.innerHTML = '';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.background = '#f5f3ef';
  stage.style.overflow = 'hidden';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // soft shadow
  const grad = ctx.createRadialGradient(256,256,50,256,256,300);
  grad.addColorStop(0,'#ffffff');
  grad.addColorStop(1,'#e8e4db');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,512,512);

  // packaging box
  const boxX = 290, boxY = 130, boxW = 190, boxH = 270;
  ctx.save();
  ctx.translate(boxX, boxY);
  // box shadow
  ctx.shadowColor = 'rgba(0,0,0,0.15)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 3;
  ctx.fillRect(0,0,boxW,boxH);
  ctx.strokeRect(0,0,boxW,boxH);
  ctx.shadowColor = 'transparent';

  // inner border
  ctx.strokeStyle = '#ddd';
  ctx.lineWidth = 1;
  ctx.strokeRect(12,12,boxW-24,boxH-24);

  // simple bear outline
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(boxW/2, 90, 55, 60, 0, 0, Math.PI*2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(boxW/2-40, 55, 18, 22, 0, 0, Math.PI*2);
  ctx.ellipse(boxW/2+40, 55, 18, 22, 0, 0, Math.PI*2);
  ctx.stroke();
  ctx.beginPath();
  ctx.rect(boxW/2-55, 130, 110, 90);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(boxW/2-45, 230, 22, 28, 0, 0, Math.PI*2);
  ctx.ellipse(boxW/2+45, 230, 22, 28, 0, 0, Math.PI*2);
  ctx.stroke();

  // texts on box
  ctx.fillStyle = '#111';
  ctx.textAlign = 'center';
  ctx.font = 'bold 16px Helvetica, Arial, sans-serif';
  ctx.fillText('BE@RBRICK™', boxW/2, 30);
  ctx.font = '14px Helvetica, Arial, sans-serif';
  ctx.fillText('15th Anniversary', boxW/2, 50);
  ctx.font = '10px Helvetica, Arial, sans-serif';
  ctx.fillStyle = '#444';
  ctx.fillText('Puckele Odes Buicking • Mealibs', boxW/2, boxH-60);
  ctx.fillText('Cimenes de Baimares • Choff Morissy', boxW/2, boxH-42);
  ctx.restore();

  // figurine
  ctx.save();
  ctx.translate(130, 160);
  ctx.shadowColor = 'rgba(0,0,0,0.25)';
  ctx.shadowBlur = 25;
  ctx.shadowOffsetY = 15;

  // body
  ctx.fillStyle = '#0a0a0a';
  roundRect(ctx, 0, 120, 110, 140, 18);
  ctx.fill();

  // head
  ctx.fillStyle = '#0a0a0a';
  roundRect(ctx, 15, 60, 80, 80, 20);
  ctx.fill();

  // ears
  ctx.beginPath();
  ctx.ellipse(35, 45, 22, 26, 0, 0, Math.PI*2);
  ctx.ellipse(95, 45, 22, 26, 0, 0, Math.PI*2);
  ctx.fill();

  // face highlight subtle
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.ellipse(55, 95, 18, 22, 0, 0, Math.PI*2);
  ctx.ellipse(85, 95, 18, 22, 0, 0, Math.PI*2);
  ctx.fill();

  ctx.shadowColor = 'transparent';

  // BE@RBRICK text on figurine
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.font = 'bold 12px Helvetica, Arial, sans-serif';
  ctx.fillText('BE@RBRICK™', 55, 205);
  ctx.font = '10px Helvetica, Arial, sans-serif';
  ctx.fillStyle = '#bbb';
  ctx.fillText('15th Anniversary', 55, 225);
  ctx.restore();

  // floor reflection
  const refl = ctx.createLinearGradient(0,420,0,512);
  refl.addColorStop(0,'rgba(0,0,0,0.08)');
  refl.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle = refl;
  ctx.fillRect(60,410,400,102);

  function roundRect(c,x,y,w,h,r){
    c.beginPath();
    c.moveTo(x+r,y);
    c.arcTo(x+w,y,x+w,y+h,r);
    c.arcTo(x+w,y+h,x,y+h,r);
    c.arcTo(x,y+h,x,y,r);
    c.arcTo(x,y,x+w,y,r);
    c.closePath();
  }
}