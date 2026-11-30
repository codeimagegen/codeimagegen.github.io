async function render(stage){
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  // sky
  const sky = ctx.createLinearGradient(0,0,0,H*0.55);
  sky.addColorStop(0,'#eaf6ff');
  sky.addColorStop(1,'#f2fbff');
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,W,H);

  // distant hills
  ctx.fillStyle = '#f7fcff';
  ctx.beginPath();
  ctx.moveTo(0,H*0.52);
  ctx.bezierCurveTo(W*0.25,H*0.48,W*0.4,H*0.58,W*0.5,H*0.5);
  ctx.bezierCurveTo(W*0.6,H*0.45,W*0.8,H*0.55,W,H*0.5);
  ctx.lineTo(W,H);
  ctx.lineTo(0,H);
  ctx.closePath();
  ctx.fill();

  // snow ground
  const groundGrad = ctx.createLinearGradient(0,H*0.55,0,H);
  groundGrad.addColorStop(0,'#ffffff');
  groundGrad.addColorStop(1,'#eef6ff');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0,H*0.55,W,H*0.45);

  // snow texture
  ctx.globalAlpha = 0.08;
  for(let i=0;i<800;i++){
    ctx.fillStyle = '#fff';
    ctx.fillRect(Math.random()*W, H*0.55+Math.random()*H*0.45,1,1);
  }
  ctx.globalAlpha = 1;

  // subtle snow drifts
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.beginPath();
  ctx.ellipse(W*0.2,H*0.78,W*0.18,H*0.08,0,0,Math.PI*2);
  ctx.ellipse(W*0.65,H*0.82,W*0.25,H*0.09,0,0,Math.PI*2);
  ctx.fill();

  // falling snow
  for(let i=0;i<120;i++){
    ctx.fillStyle = `rgba(255,255,255,${0.4+Math.random()*0.6})`;
    const x = Math.random()*W;
    const y = Math.random()*H*0.55;
    const s = Math.random()*2+0.5;
    ctx.beginPath();
    ctx.arc(x,y,s,0,Math.PI*2);
    ctx.fill();
  }

  // fox body base
  ctx.save();
  ctx.translate(W*0.5, H*0.72);

  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  ctx.beginPath();
  ctx.ellipse(0, 38, 90, 22, 0, 0, Math.PI*2);
  ctx.fill();

  // tail
  const tailGrad = ctx.createRadialGradient(-110, -10, 10, -110, -10, 80);
  tailGrad.addColorStop(0,'#fffdf8');
  tailGrad.addColorStop(1,'#e8e8e8');
  ctx.fillStyle = tailGrad;
  ctx.beginPath();
  ctx.ellipse(-110,-10,70,45,0.4,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#f0f0f0';
  ctx.beginPath();
  ctx.ellipse(-135,-5,30,22,0.3,0,Math.PI*2);
  ctx.fill();

  // hindquarters
  ctx.fillStyle = '#fafafa';
  ctx.beginPath();
  ctx.ellipse(-20,20,70,45,0,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#f5f5f5';
  ctx.beginPath();
  ctx.ellipse(-10,30,55,30,0,0,Math.PI*2);
  ctx.fill();

  // front legs
  ctx.fillStyle = '#f8f8f8';
  ctx.beginPath();
  ctx.ellipse(-25,55,18,28, -0.1,0,Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(10,55,18,28, 0.1,0,Math.PI*2);
  ctx.fill();

  // body
  const bodyGrad = ctx.createRadialGradient(0,-10,10,0,0,80);
  bodyGrad.addColorStop(0,'#ffffff');
  bodyGrad.addColorStop(1,'#e6e6e6');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(0,0,80,55,0,0,Math.PI*2);
  ctx.fill();

  // chest
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(0,-10,45,35,0,0,Math.PI*2);
  ctx.fill();

  // head
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(0,-70,48,44,0,0,Math.PI*2);
  ctx.fill();
  // muzzle
  ctx.fillStyle = '#f2f2f2';
  ctx.beginPath();
  ctx.ellipse(12,-55,28,22,0,0,Math.PI*2);
  ctx.fill();

  // ears
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.ellipse(-28,-100,14,20, -0.2,0,Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(28,-100,14,20, 0.2,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#f0d0c0';
  ctx.beginPath();
  ctx.ellipse(-28,-108,7,10, -0.2,0,Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(28,-108,7,10, 0.2,0,Math.PI*2);
  ctx.fill();

  // eyes
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.ellipse(-12,-78,6,8,0,0,Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(12,-78,6,8,0,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#ffde9a';
  ctx.beginPath();
  ctx.ellipse(-12,-78,3,4,0,0,Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(12,-78,3,4,0,0,Math.PI*2);
  ctx.fill();

  // nose
  ctx.fillStyle = '#2a2a2a';
  ctx.beginPath();
  ctx.ellipse(12,-60,5,4,0,0,Math.PI*2);
  ctx.fill();

  // mouth
  ctx.strokeStyle = '#d0d0d0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(16,-56);
  ctx.quadraticCurveTo(24,-52, 22,-48);
  ctx.stroke();

  // fur details
  ctx.globalAlpha = 0.15;
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 1;
  for(let i=0;i<40;i++){
    ctx.beginPath();
    ctx.moveTo((Math.random()-0.5)*140,(Math.random()-0.5)*100);
    ctx.lineTo((Math.random()-0.5)*140+10,(Math.random()-0.5)*100+10);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  ctx.restore();

  // crisp edge
  ctx.shadowColor = 'rgba(0,0,0,0.12)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 8;
}