async function render(stage){
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  // sky
  const sky = ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,'#7ec8e3');
  sky.addColorStop(1,'#cfe9f5');
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,W,H);

  // sun
  ctx.fillStyle = 'rgba(255,244,180,0.8)';
  ctx.beginPath();
  ctx.arc(420,80,28,0,Math.PI*2);
  ctx.fill();

  // distant buildings
  ctx.fillStyle = '#a9c3d0';
  ctx.fillRect(0,H*0.55,W, H*0.12);

  // rooftop
  ctx.fillStyle = '#5b5b5b';
  ctx.fillRect(0,H*0.62,W, H*0.38);
  ctx.fillStyle = '#4a4a4a';
  ctx.fillRect(80,H*0.58,360,40);
  // parapet
  ctx.fillStyle = '#3f3f3f';
  ctx.fillRect(70,H*0.52,380,18);

  // chimney
  ctx.fillStyle = '#444';
  ctx.fillRect(380,H*0.48,28,70);

  // satellite dish pole
  const dishX = 260, dishY = 340;
  ctx.strokeStyle = '#222';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(dishX,dishY);
  ctx.lineTo(dishX,dishY+70);
  ctx.stroke();

  // dish mount
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.arc(dishX, dishY+70, 12,0,Math.PI*2);
  ctx.fill();

  // dish aimed SOUTH (down)
  ctx.save();
  ctx.translate(dishX, dishY+70);
  ctx.rotate(Math.PI*0.15); // slight elevation toward horizon
  // back
  ctx.fillStyle = '#777';
  ctx.beginPath();
  ctx.arc(0,0,48,0,Math.PI*2);
  ctx.fill();
  // rim
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0,0,48,0,Math.PI*2);
  ctx.stroke();
  // reflector
  ctx.fillStyle = '#cfe9f5';
  ctx.beginPath();
  ctx.arc(0,-8,38,0,Math.PI*2);
  ctx.fill();
  // feed arm
  ctx.strokeStyle = '#555';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0,-10);
  ctx.lineTo(0,28);
  ctx.stroke();
  ctx.fillStyle = '#888';
  ctx.beginPath();
  ctx.arc(0,28,7,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  // aim arrow
  ctx.strokeStyle = '#d33';
  ctx.fillStyle = '#d33';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(dishX, dishY+110);
  ctx.lineTo(dishX, dishY+170);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(dishX, dishY+170);
  ctx.lineTo(dishX-7, dishY+155);
  ctx.lineTo(dishX+7, dishY+155);
  ctx.closePath();
  ctx.fill();

  // compass rose
  const cx = 140, cy = 260, r = 70;
  ctx.strokeStyle = '#222';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx,cy,r,0,Math.PI*2);
  ctx.stroke();
  const dirs = ['N','NE','E','SE','S','SW','W','NW'];
  for(let i=0;i<8;i++){
    const ang = -Math.PI/2 + i*Math.PI/4;
    const x1 = cx + Math.cos(ang)*(r-8);
    const y1 = cy + Math.sin(ang)*(r-8);
    const x2 = cx + Math.cos(ang)*(r+18);
    const y2 = cy + Math.sin(ang)*(r+18);
    ctx.beginPath();
    ctx.moveTo(x1,y1);
    ctx.lineTo(x2,y2);
    ctx.stroke();
  }
  ctx.fillStyle = '#111';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  dirs.forEach((d,i)=>{
    const ang = -Math.PI/2 + i*Math.PI/4;
    const tx = cx + Math.cos(ang)*(r+34);
    const ty = cy + Math.sin(ang)*(r+34);
    ctx.fillText(d, tx, ty);
  });
  // inner ring tick
  ctx.beginPath();
  ctx.arc(cx,cy,r-12,0,Math.PI*2);
  ctx.stroke();

  // small label for dish
  ctx.fillStyle = '#111';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SATELLITE DISH', dishX, dishY+210);
}