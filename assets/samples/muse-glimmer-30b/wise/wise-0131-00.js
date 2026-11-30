async function render(stage) {
  stage.innerHTML = '';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.background = '#000';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // sky
  const sky = ctx.createLinearGradient(0,0,0,260);
  sky.addColorStop(0,'#7fb3d5');
  sky.addColorStop(1,'#eef6fb');
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,512,512);

  // distant hills
  ctx.fillStyle = '#d9e4e9';
  ctx.beginPath();
  ctx.moveTo(0,260);
  ctx.quadraticCurveTo(150,220,256,250);
  ctx.quadraticCurveTo(360,270,512,240);
  ctx.lineTo(512,512);
  ctx.lineTo(0,512);
  ctx.closePath();
  ctx.fill();

  // ground
  const ground = ctx.createLinearGradient(0,260,0,512);
  ground.addColorStop(0,'#c2b09a');
  ground.addColorStop(1,'#8b7355');
  ctx.fillStyle = ground;
  ctx.fillRect(0,260,512,512);

  // sun glow
  const grad = ctx.createRadialGradient(420,120,0,420,120,120);
  grad.addColorStop(0,'rgba(255,240,200,0.35)');
  grad.addColorStop(1,'rgba(255,240,200,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(420,120,120,0,Math.PI*2);
  ctx.fill();

  // olive tree
  ctx.save();
  ctx.translate(256, 460);

  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath();
  ctx.ellipse(0, 28, 120, 28, 0, 0, Math.PI*2);
  ctx.fill();

  // trunk base
  const trunkW = 52;
  const trunkH = 180;
  ctx.fillStyle = '#5a4636';
  ctx.beginPath();
  ctx.moveTo(-trunkW/2,0);
  ctx.lineTo(trunkW/2,0);
  ctx.lineTo(trunkW/2.2, -trunkH);
  ctx.lineTo(-trunkW/2.2, -trunkH);
  ctx.closePath();
  ctx.fill();

  // bark texture
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 1;
  for(let i=0;i<60;i++){
    const y = -trunkH + Math.random()*trunkH;
    const xOff = (Math.random()-0.5)*trunkW*0.6;
    ctx.beginPath();
    ctx.moveTo(-trunkW/2 + xOff, y);
    ctx.quadraticCurveTo(0, y+10+Math.random()*20, trunkW/2 - xOff, y+5);
    ctx.stroke();
  }

  // branches
  ctx.strokeStyle = '#6b513e';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  function branch(x,y,angle,len,depth){
    if(depth===0) return;
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(0,-len);
    ctx.stroke();
    const nx = 0, ny = -len;
    branch(nx,ny,-0.6+Math.random()*1.2,len*0.7,depth-1);
    branch(nx,ny,0.6+Math.random()*1.2,len*0.7,depth-1);
    ctx.restore();
  }
  branch(0,-trunkH, -0.1, 70, 4);

  // foliage clusters
  ctx.globalCompositeOperation = 'source-over';
  for(let i=0;i<120;i++){
    const a = Math.random()*Math.PI*2;
    const r = 60 + Math.random()*80;
    const x = Math.cos(a)*r*(0.6+Math.random()*0.4);
    const y = -80 - Math.random()*140 - Math.abs(Math.cos(a))*20;
    const size = 18 + Math.random()*22;
    // leaf cluster
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(a);
    // silver-green
    const leafGrad = ctx.createRadialGradient(0,0,0,0,0,size);
    leafGrad.addColorStop(0,'#cfe0c8');
    leafGrad.addColorStop(1,'#8faa8a');
    ctx.fillStyle = leafGrad;
    ctx.beginPath();
    ctx.ellipse(0,0,size*0.8,size*0.5,0,0,Math.PI*2);
    ctx.fill();
    // olives
    if(Math.random()<0.4){
      ctx.fillStyle = '#3a2a1a';
      ctx.beginPath();
      ctx.arc((Math.random()-0.5)*size*0.5, (Math.random()-0.5)*size*0.3, 3+Math.random()*2,0,Math.PI*2);
      ctx.fill();
      ctx.fillStyle = '#2a1f12';
      ctx.beginPath();
      ctx.arc((Math.random()-0.5)*size*0.5, (Math.random()-0.5)*size*0.3, 2+Math.random()*1.5,0,Math.PI*2);
      ctx.fill();
    }
    ctx.restore();
  }

  // trunk highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-trunkW/3, -trunkH+10);
  ctx.lineTo(-trunkW/4, -20);
  ctx.stroke();

  ctx.restore();
}