async function render(stage){
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.background = '#f7f2ee';
  stage.style.overflow = 'hidden';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const cx = 256, cy = 256;
  const gradBg = ctx.createRadialGradient(cx,cy,50,cx,cy,300);
  gradBg.addColorStop(0,'#fffaf7');
  gradBg.addColorStop(1,'#f7f2ee');
  ctx.fillStyle = gradBg;
  ctx.fillRect(0,0,512,512);

  // soft shadow
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.15)';
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 20;
  const bodyGrad = ctx.createRadialGradient(cx,340,20,cx,340,180);
  bodyGrad.addColorStop(0,'#ffd6e7');
  bodyGrad.addColorStop(1,'#ffb3d1');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(cx,340,140,110,0,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  // belly
  ctx.save();
  ctx.globalAlpha = 0.9;
  const bellyGrad = ctx.createRadialGradient(cx,360,10,cx,360,100);
  bellyGrad.addColorStop(0,'#fff0f7');
  bellyGrad.addColorStop(1,'#ffdcea');
  ctx.fillStyle = bellyGrad;
  ctx.beginPath();
  ctx.ellipse(cx,360,90,70,0,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  // head
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.08)';
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 10;
  const headGrad = ctx.createRadialGradient(cx,210,20,cx,210,130);
  headGrad.addColorStop(0,'#ffd6e7');
  headGrad.addColorStop(1,'#ffb8d6');
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.arc(cx,210,110,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  // ears
  function ear(x,y,rot){
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(rot);
    const earGrad = ctx.createRadialGradient(0,-30,10,0,-30,90);
    earGrad.addColorStop(0,'#ffd6e7');
    earGrad.addColorStop(1,'#ff9fc9');
    ctx.fillStyle = earGrad;
    ctx.beginPath();
    ctx.ellipse(0,-70,45,90,0,0,Math.PI*2);
    ctx.fill();
    // inner
    ctx.fillStyle = '#fff8fb';
    ctx.beginPath();
    ctx.ellipse(0,-60,28,65,0,0,Math.PI*2);
    ctx.fill();
    // inner shading
    ctx.fillStyle = 'rgba(255,182,210,0.3)';
    ctx.beginPath();
    ctx.ellipse(0,-45,22,50,0,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }
  ear(cx-75,80, -0.25);
  ear(cx+75,80, 0.25);

  // muzzle
  const muzzleGrad = ctx.createRadialGradient(cx,240,5,cx,240,40);
  muzzleGrad.addColorStop(0,'#fff0f7');
  muzzleGrad.addColorStop(1,'#ffdcea');
  ctx.fillStyle = muzzleGrad;
  ctx.beginPath();
  ctx.ellipse(cx,250,55,45,0,0,Math.PI*2);
  ctx.fill();

  // nose
  ctx.fillStyle = '#f7bcd4';
  ctx.beginPath();
  ctx.ellipse(cx,235,6,9,0,0,Math.PI*2);
  ctx.fill();

  // eyes closed
  ctx.strokeStyle = '#c97aa6';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx-45,200);
  ctx.quadraticCurveTo(cx-35,190,cx-25,200);
  ctx.moveTo(cx+25,200);
  ctx.quadraticCurveTo(cx+35,190,cx+45,200);
  ctx.stroke();

  // lashes
  ctx.strokeStyle = '#d9a0c0';
  ctx.lineWidth = 2;
  for(let i=-2;i<=2;i++){
    ctx.beginPath();
    ctx.moveTo(cx-45+i*4,195);
    ctx.lineTo(cx-45+i*4,185);
    ctx.moveTo(cx+45+i*4,195);
    ctx.lineTo(cx+45+i*4,185);
    ctx.stroke();
  }

  // blush
  const blush = ctx.createRadialGradient(cx-60,230,5,cx-60,230,35);
  blush.addColorStop(0,'rgba(255,150,180,0.6)');
  blush.addColorStop(1,'rgba(255,150,180,0)');
  ctx.fillStyle = blush;
  ctx.beginPath();
  ctx.arc(cx-60,230,35,0,Math.PI*2);
  ctx.fill();
  const blush2 = ctx.createRadialGradient(cx+60,230,5,cx+60,230,35);
  blush2.addColorStop(0,'rgba(255,150,180,0.6)');
  blush2.addColorStop(1,'rgba(255,150,180,0)');
  ctx.fillStyle = blush2;
  ctx.beginPath();
  ctx.arc(cx+60,230,35,0,Math.PI*2);
  ctx.fill();

  // texture fuzz
  ctx.globalAlpha = 0.06;
  for(let i=0;i<200;i++){
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(Math.random()*512,Math.random()*512,Math.random()*1.5,0,Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // stitching
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx,210,100,0,Math.PI*2);
  ctx.stroke();
}