async function render(stage){
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // background
  const gradSky = ctx.createLinearGradient(0,0,0,200);
  gradSky.addColorStop(0,'#f2f4f7');
  gradSky.addColorStop(1,'#e6e9ef');
  ctx.fillStyle = gradSky;
  ctx.fillRect(0,0,512,512);

  // ceiling
  ctx.fillStyle = '#fafbfc';
  ctx.fillRect(0,0,512,180);
  ctx.strokeStyle = '#e0e3e9';
  ctx.lineWidth = 1;
  for(let y=40;y<180;y+=30){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(512,y); ctx.stroke(); }

  // wall
  ctx.fillStyle = '#f0f2f6';
  ctx.fillRect(0,180,512,140);
  ctx.fillStyle = '#e8ebf0';
  ctx.fillRect(0,320,512,192);

  // hardwood floor
  ctx.fillStyle = '#a67c52';
  ctx.fillRect(0,320,512,192);
  ctx.strokeStyle = '#7a5a3a';
  ctx.lineWidth = 2;
  for(let x=0;x<512;x+=48){
    ctx.beginPath();
    ctx.moveTo(x,320);
    ctx.lineTo(x,512);
    ctx.stroke();
  }
  // plank grain
  ctx.strokeStyle = 'rgba(0,0,0,0.06)';
  ctx.lineWidth = 1;
  for(let i=0;i<80;i++){
    ctx.beginPath();
    ctx.moveTo(Math.random()*512,320+Math.random()*192);
    ctx.lineTo(Math.random()*512,320+Math.random()*192);
    ctx.stroke();
  }

  // soft shadow
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.beginPath();
  ctx.ellipse(256,340,140,18,0,0,Math.PI*2);
  ctx.fill();

  // person
  const cx = 256, floorY = 340;
  // torso
  ctx.fillStyle = '#d8b896';
  ctx.beginPath();
  ctx.ellipse(cx, floorY-30, 55, 38, 0,0,Math.PI*2);
  ctx.fill();

  // head
  ctx.fillStyle = '#e0c0a0';
  ctx.beginPath();
  ctx.arc(cx, floorY-110, 34,0,Math.PI*2);
  ctx.fill();
  // hair
  ctx.fillStyle = '#2a1f17';
  ctx.beginPath();
  ctx.ellipse(cx, floorY-120, 36, 22,0,0,Math.PI*2);
  ctx.fill();

  // face details
  ctx.fillStyle = '#5a3e2b';
  ctx.beginPath();
  ctx.arc(cx-14, floorY-112, 3,0,Math.PI*2);
  ctx.arc(cx+14, floorY-112, 3,0,Math.PI*2);
  ctx.fill();
  // pupils up
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(cx-14, floorY-115,1.5,0,Math.PI*2);
  ctx.arc(cx+14, floorY-115,1.5,0,Math.PI*2);
  ctx.fill();
  // mouth concentration
  ctx.strokeStyle = '#7a5a3a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, floorY-95, 8, 0.2, Math.PI-0.2);
  ctx.stroke();

  // arms behind supporting floor
  ctx.strokeStyle = '#e0c0a0';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx-45, floorY-20);
  ctx.quadraticCurveTo(cx-90, floorY+40, cx-60, floorY+70);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx+45, floorY-20);
  ctx.quadraticCurveTo(cx+90, floorY+40, cx+60, floorY+70);
  ctx.stroke();
  // palms
  ctx.fillStyle = '#e0c0a0';
  ctx.beginPath();
  ctx.ellipse(cx-60, floorY+75, 18,12,0,0,Math.PI*2);
  ctx.ellipse(cx+60, floorY+75, 18,12,0,0,Math.PI*2);
  ctx.fill();
  ctx.strokeStyle = '#c9a880';
  ctx.lineWidth =2;
  for(let i=0;i<5;i++){
    ctx.beginPath();
    ctx.moveTo(cx-60, floorY+75);
    ctx.lineTo(cx-60-10+ i*4, floorY+85);
    ctx.stroke();
  }
  for(let i=0;i<5;i++){
    ctx.beginPath();
    ctx.moveTo(cx+60, floorY+75);
    ctx.lineTo(cx+60+10- i*4, floorY+85);
    ctx.stroke();
  }

  // legs
  ctx.fillStyle = '#e0c0a0';
  // right leg
  ctx.beginPath();
  ctx.ellipse(cx-30, floorY+70, 22, 38, -0.2,0,Math.PI*2);
  ctx.fill();
  // left leg more acute
  ctx.save();
  ctx.translate(cx+30, floorY+70);
  ctx.rotate(-0.6);
  ctx.beginPath();
  ctx.ellipse(0,0,22,38,0,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  // feet
  ctx.fillStyle = '#d9b991';
  ctx.beginPath();
  ctx.ellipse(cx-45, floorY+105, 24,12,0,0,Math.PI*2);
  ctx.ellipse(cx+15, floorY+110, 24,12,0,0,Math.PI*2);
  ctx.fill();

  // subtle vignette
  const vg = ctx.createRadialGradient(256,256,150,256,256,300);
  vg.addColorStop(0,'rgba(0,0,0,0)');
  vg.addColorStop(1,'rgba(0,0,0,0.18)');
  ctx.fillStyle = vg;
  ctx.fillRect(0,0,512,512);
}