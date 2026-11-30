async function render(stage){
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.style.position = 'relative';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512, cx = W/2, cy = H/2;

  // photorealistic cork / paper base
  const grad = ctx.createRadialGradient(cx,cy,50,cx,cy,300);
  grad.addColorStop(0,'#e8dcc6');
  grad.addColorStop(1,'#d9c9a8');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,W,H);

  // paper grain
  ctx.globalAlpha = 0.08;
  for(let i=0;i<8000;i++){
    ctx.fillStyle = Math.random()>0.5?'#000':'#fff';
    ctx.fillRect(Math.random()*W,Math.random()*H,1,1);
  }
  ctx.globalAlpha = 1;

  // subtle vignette
  const vg = ctx.createRadialGradient(cx,cy,200,cx,cy,320);
  vg.addColorStop(0,'rgba(0,0,0,0)');
  vg.addColorStop(1,'rgba(0,0,0,0.25)');
  ctx.fillStyle = vg;
  ctx.fillRect(0,0,W,H);

  // spiral guide
  const r0 = 28;
  const rmax = 210;
  const turns = 3;
  const totalAngle = turns * Math.PI * 2;
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = 'rgba(80,80,80,0.35)';
  ctx.lineCap = 'round';
  ctx.beginPath();
  const steps = 800;
  for(let i=0;i<=steps;i++){
    const t = (i/steps)*totalAngle;
    const r = r0 + (rmax - r0)*(t/totalAngle);
    const x = cx + r*Math.cos(t);
    const y = cy + r*Math.sin(t);
    if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
  }
  ctx.stroke();

  // 21 blue pins, 7 per turn
  const pinCount = 21;
  for(let i=0;i<pinCount;i++){
    const theta = i * totalAngle/(pinCount-1);
    const r = r0 + (rmax - r0)*(theta/totalAngle);
    const x = cx + r*Math.cos(theta);
    const y = cy + r*Math.sin(theta);

    // shadow
    ctx.beginPath();
    ctx.ellipse(x+2.5, y+2.5, 9, 4.5, 0, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fill();

    // pin head
    const headR = 7;
    const grd = ctx.createRadialGradient(x-headR*0.3,y-headR*0.3,1,x,y,headR);
    grd.addColorStop(0,'#6bb6ff');
    grd.addColorStop(1,'#1a5fb4');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(x,y,headR,0,Math.PI*2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x,y,headR,0,Math.PI*2);
    ctx.stroke();

    // pin shaft
    ctx.fillStyle = '#2a6fb0';
    ctx.beginPath();
    ctx.moveTo(x, y+headR);
    ctx.lineTo(x-1.5, y+headR+12);
    ctx.lineTo(x+1.5, y+headR+12);
    ctx.closePath();
    ctx.fill();
  }
}