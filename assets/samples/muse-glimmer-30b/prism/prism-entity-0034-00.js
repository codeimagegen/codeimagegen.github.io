async function render(stage) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  canvas.style.display = 'block';
  stage.innerHTML = '';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // background
  const bg = ctx.createLinearGradient(0,0,0,size);
  bg.addColorStop(0,'#0a0a12');
  bg.addColorStop(0.6,'#1a0f2a');
  bg.addColorStop(1,'#000');
  ctx.fillStyle = bg;
  ctx.fillRect(0,0,size,size);

  // light haze
  const glow = ctx.createRadialGradient(size*0.5,size*0.35,size*0.1,size*0.5,size*0.35,size*0.6);
  glow.addColorStop(0,'rgba(255,220,150,0.35)');
  glow.addColorStop(0.4,'rgba(255,120,80,0.18)');
  glow.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0,0,size,size);

  // spot beams
  ctx.save();
  ctx.globalAlpha = 0.15;
  for(let i=0;i<3;i++){
    const x = size*(0.25 + i*0.25);
    ctx.beginPath();
    ctx.moveTo(x,size*0.05);
    ctx.lineTo(x-60,size*0.9);
    ctx.lineTo(x+60,size*0.9);
    ctx.closePath();
    ctx.fillStyle = '#ffaa55';
    ctx.fill();
  }
  ctx.restore();

  // stage floor
  const gradStage = ctx.createLinearGradient(0,size*0.55,0,size);
  gradStage.addColorStop(0,'#3a2a1a');
  gradStage.addColorStop(1,'#1a120c');
  ctx.fillStyle = gradStage;
  ctx.fillRect(0,size*0.55,size,size*0.45);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0,size*0.55);
  ctx.lineTo(size,size*0.55);
  ctx.stroke();

  // stage edge lights
  ctx.fillStyle = 'rgba(255,200,100,0.8)';
  for(let x=40;x<size;x+=80){
    ctx.beginPath();
    ctx.arc(x,size*0.52,4,0,Math.PI*2);
    ctx.fill();
  }

  // drummer back
  ctx.save();
  ctx.translate(size*0.72,size*0.58);
  ctx.scale(0.9,0.9);
  ctx.fillStyle = '#222';
  // drum kit
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.ellipse(0,40,45,18,0,0,Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-35,55,14,0,Math.PI*2);
  ctx.arc(35,55,14,0,Math.PI*2);
  ctx.fill();
  // drummer silhouette
  ctx.fillStyle = '#1e1e1e';
  ctx.beginPath();
  ctx.ellipse(0,10,22,28,0,0,Math.PI*2);
  ctx.fill();
  ctx.fillRect(-12,30,24,40);
  ctx.restore();

  // Chris Martin
  ctx.save();
  ctx.translate(size*0.38,size*0.62);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(0,70,55,18,0,0,Math.PI*2);
  ctx.fill();

  // body
  ctx.fillStyle = '#f2efe8';
  ctx.beginPath();
  ctx.ellipse(0,0,28,46,0,0,Math.PI*2);
  ctx.fill();
  // head
  ctx.fillStyle = '#e8d5c4';
  ctx.beginPath();
  ctx.arc(0,-45,22,0,Math.PI*2);
  ctx.fill();
  // hair
  ctx.fillStyle = '#b55a2e';
  ctx.beginPath();
  ctx.ellipse(0,-55,26,22,0,0,Math.PI*2);
  ctx.fill();
  // face
  ctx.fillStyle = '#e8d5c4';
  ctx.beginPath();
  ctx.arc(0,-48,16,0,Math.PI*2);
  ctx.fill();
  // mouth open passionate
  ctx.fillStyle = '#6a3a2a';
  ctx.beginPath();
  ctx.ellipse(0,-42,6,4,0,0,Math.PI*2);
  ctx.fill();
  // arm up
  ctx.fillStyle = '#f2efe8';
  ctx.beginPath();
  ctx.ellipse(-32,-10,18,28, -0.3,0,Math.PI*2);
  ctx.fill();

  // acoustic guitar
  ctx.save();
  ctx.rotate(-0.25);
  ctx.translate(-20,-5);
  const guitarGrad = ctx.createLinearGradient(0,0,60,0);
  guitarGrad.addColorStop(0,'#6b3e26');
  guitarGrad.addColorStop(1,'#3a2317');
  ctx.fillStyle = guitarGrad;
  ctx.beginPath();
  ctx.ellipse(25,10,38,22,0,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#4a2f1e';
  ctx.beginPath();
  ctx.ellipse(10,10,16,12,0,0,Math.PI*2);
  ctx.fill();
  ctx.strokeStyle = '#d2b48c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0,10);
  ctx.lineTo(55,8);
  ctx.stroke();
  ctx.restore();

  // microphone stand hint
  ctx.strokeStyle = 'rgba(200,200,200,0.25)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-60,-80);
  ctx.lineTo(-60,-20);
  ctx.lineTo(-30,-20);
  ctx.stroke();

  ctx.restore();

  // crowd silhouettes
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  for(let i=0;i<60;i++){
    const x = Math.random()*size;
    const y = size*0.85 + Math.random()*60;
    const h = 8 + Math.random()*12;
    ctx.beginPath();
    ctx.ellipse(x,y,6,h,0,0,Math.PI*2);
    ctx.fill();
  }

  // vignette
  const vig = ctx.createRadialGradient(size/2,size/2,150,size/2,size/2,300);
  vig.addColorStop(0,'rgba(0,0,0,0)');
  vig.addColorStop(1,'rgba(0,0,0,0.7)');
  ctx.fillStyle = vig;
  ctx.fillRect(0,0,size,size);
}