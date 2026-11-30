async function render(stage) {
  stage.innerHTML = '';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.background = '#000';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // sky gradient
  const sky = ctx.createLinearGradient(0,0,0,512);
  sky.addColorStop(0,'#aee9ff');
  sky.addColorStop(0.55,'#7fd6f7');
  sky.addColorStop(1,'#3aa9e3');
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,512,512);

  // water surface
  const waterGrad = ctx.createLinearGradient(0,200,0,512);
  waterGrad.addColorStop(0,'rgba(58,169,227,0.6)');
  waterGrad.addColorStop(0.4,'rgba(25,120,180,0.75)');
  waterGrad.addColorStop(1,'rgba(12,70,110,0.95)');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0,200,512,512);

  // soft reflection blur
  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.filter = 'blur(12px)';
  const reflGrad = ctx.createLinearGradient(0,200,0,512);
  reflGrad.addColorStop(0,'#ffffff');
  reflGrad.addColorStop(1,'#7fd6f7');
  ctx.fillStyle = reflGrad;
  ctx.fillRect(0,220,512,512);
  ctx.restore();
  ctx.filter = 'none';

  // subtle water texture
  const imgData = ctx.getImageData(0,200,512,312);
  const d = imgData.data;
  for(let i=0;i<d.length;i+=4){
    const n = (Math.random()-0.5)*8;
    d[i]   += n;
    d[i+1] += n*0.8;
    d[i+2] += n*0.5;
  }
  ctx.putImageData(imgData,0,200);

  // helper: draw lily
  function drawLily(cx, cy, scale=1, rot=0){
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);

    // pad shadow
    ctx.beginPath();
    ctx.ellipse(0, 8*scale, 70*scale, 45*scale, 0, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(0,30,50,0.25)';
    ctx.fill();

    // pad
    const padGrad = ctx.createRadialGradient(0,0,10*scale,0,0,80*scale);
    padGrad.addColorStop(0,'#6fb8d9');
    padGrad.addColorStop(1,'#2e7fb8');
    ctx.beginPath();
    ctx.ellipse(0,0,70*scale,45*scale,0,0,Math.PI*2);
    ctx.fillStyle = padGrad;
    ctx.fill();
    ctx.lineWidth = 2*scale;
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.stroke();

    // veins
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1*scale;
    for(let i=-1;i<=1;i++){
      ctx.beginPath();
      ctx.moveTo(-60*scale*i,0);
      ctx.quadraticCurveTo(0,-15*scale,60*scale*i,0);
      ctx.stroke();
    }

    // petals
    ctx.save();
    ctx.translate(0,-8*scale);
    const petalCount = 12;
    for(let i=0;i<petalCount;i++){
      const a = (i/petalCount)*Math.PI*2;
      ctx.save();
      ctx.rotate(a);
      const petalGrad = ctx.createRadialGradient(0,-20*scale,0,0,-20*scale,40*scale);
      petalGrad.addColorStop(0,'#ffffff');
      petalGrad.addColorStop(0.7,'#f7fbff');
      petalGrad.addColorStop(1,'#e8f4ff');
      ctx.beginPath();
      ctx.ellipse(0,-25*scale,18*scale,32*scale,0,0,Math.PI*2);
      ctx.fillStyle = petalGrad;
      ctx.fill();
      ctx.restore();
    }
    // inner petals
    for(let i=0;i<8;i++){
      const a = (i/8)*Math.PI*2 + Math.PI/8;
      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0,-18*scale,12*scale,22*scale,0,0,Math.PI*2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.restore();
    }
    // yellow center
    const centerGrad = ctx.createRadialGradient(0,-10*scale,0,0,-10*scale,14*scale);
    centerGrad.addColorStop(0,'#fff2a6');
    centerGrad.addColorStop(0.6,'#ffd43b');
    centerGrad.addColorStop(1,'#e6b800');
    ctx.beginPath();
    ctx.arc(0,-10*scale,14*scale,0,Math.PI*2);
    ctx.fillStyle = centerGrad;
    ctx.fill();
    ctx.restore();

    // ripples
    ctx.globalAlpha = 0.12;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    for(let r=1;r<=3;r++){
      ctx.beginPath();
      ctx.arc(0,0, 30*r*scale,0,Math.PI*2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  drawLily(160, 340, 1.0, -0.2);
  drawLily(380, 300, 0.85, 0.15);
  drawLily(260, 420, 0.95, 0.05);

  // gentle surface highlight
  const hl = ctx.createLinearGradient(0,200,0,350);
  hl.addColorStop(0,'rgba(255,255,255,0.18)');
  hl.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle = hl;
  ctx.fillRect(0,200,512,150);
}