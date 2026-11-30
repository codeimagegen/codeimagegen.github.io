async function render(stage) {
  stage.innerHTML = '';
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  canvas.style.width = size + 'px';
  canvas.style.height = size + 'px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // background bokeh
  const bgGrad = ctx.createRadialGradient(size*0.5, size*0.5, 0, size*0.5, size*0.5, size*0.7);
  bgGrad.addColorStop(0, '#bfe5b0');
  bgGrad.addColorStop(1, '#6a9a6a');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0,0,size,size);

  for(let i=0;i<40;i++){
    const x = Math.random()*size;
    const y = Math.random()*size;
    const r = 10+Math.random()*35;
    const g = 120+Math.random()*80;
    const blur = ctx.createRadialGradient(x,y,0,x,y,r);
    blur.addColorStop(0, `rgba(${g},${180},${g},0.25)`);
    blur.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = blur;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
  }

  // foliage blur
  ctx.filter = 'blur(12px)';
  ctx.fillStyle = '#4a7c4a';
  ctx.beginPath();
  ctx.ellipse(120,380,90,60, -0.4,0,Math.PI*2);
  ctx.ellipse(420,360,110,70, 0.3,0,Math.PI*2);
  ctx.ellipse(280,450,80,50,0,0,Math.PI*2);
  ctx.fill();
  ctx.filter = 'none';

  // stem
  ctx.strokeStyle = '#2e5a2e';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(256,520);
  ctx.quadraticCurveTo(240,380, 256,280);
  ctx.stroke();

  // flower center
  const cx = 256, cy = 260, petalR = 48;
  ctx.fillStyle = '#6b3e1a';
  ctx.beginPath();
  ctx.arc(cx, cy, 18, 0, Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.arc(cx, cy, 22, 0, Math.PI*2);
  ctx.fill();

  for(let i=0;i<14;i++){
    const a = i/14*Math.PI*2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    const grad = ctx.createRadialGradient(0,0,0,0,0,petalR);
    grad.addColorStop(0,'#fff176');
    grad.addColorStop(1,'#f9a825');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(28,0,34,18,0,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }

  // additional blooms blurred
  ctx.filter = 'blur(8px)';
  ctx.fillStyle = '#ffeb3b';
  ctx.beginPath(); ctx.arc(150,180,22,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(380,150,18,0,Math.PI*2); ctx.fill();
  ctx.filter = 'none';

  // butterfly body
  ctx.save();
  ctx.translate(cx+12, cy+20);
  ctx.rotate(-0.2);

  // body
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.ellipse(0,0,4,22,0,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath();
  ctx.ellipse(0,-8,3,6,0,0,Math.PI*2);
  ctx.fill();

  function drawWing(offsetX, offsetY, flip){
    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(flip?-1:1,1);
    // wing base
    const wingGrad = ctx.createLinearGradient(-50,-40,50,40);
    wingGrad.addColorStop(0,'#0a0a0a');
    wingGrad.addColorStop(1,'#1a1a1a');
    ctx.fillStyle = wingGrad;
    ctx.beginPath();
    ctx.ellipse(0,0,58,44, -0.2,0,Math.PI*2);
    ctx.fill();
    // white band
    ctx.fillStyle = '#e8eef6';
    ctx.beginPath();
    ctx.ellipse(10,-5,22,10, -0.1,0,Math.PI*2);
    ctx.fill();
    // blue iridescence
    const blueGrad = ctx.createRadialGradient( -8,-18,0, -8,-18,18);
    blueGrad.addColorStop(0,'rgba(120,200,255,0.9)');
    blueGrad.addColorStop(1,'rgba(120,200,255,0)');
    ctx.fillStyle = blueGrad;
    ctx.beginPath();
    ctx.ellipse(-8,-18,18,12,0,0,Math.PI*2);
    ctx.fill();
    // tail
    ctx.strokeStyle = '#0a0a0a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-35,18);
    ctx.lineTo(-70,32);
    ctx.stroke();
    ctx.fillStyle = '#0a0a0a';
    ctx.beginPath();
    ctx.arc(-72,32,4,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }

  drawWing( -10, -12, 1);
  drawWing( 10, -12, -1);

  // lower wings
  ctx.save();
  ctx.translate(0,18);
  const lowGrad = ctx.createLinearGradient(0,-30,0,60);
  lowGrad.addColorStop(0,'#111');
  lowGrad.addColorStop(1,'#222');
  ctx.fillStyle = lowGrad;
  ctx.beginPath();
  ctx.ellipse(-18,10,46,36,0.1,0,Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(18,10,46,36,-0.1,0,Math.PI*2);
  ctx.fill();
  // white spots
  ctx.fillStyle = '#f5f7fa';
  for(let i=0;i<3;i++){
    ctx.beginPath();
    ctx.arc(-22+i*12, 2, 4,0,Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(22-i*12, 2, 4,0,Math.PI*2);
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();
}