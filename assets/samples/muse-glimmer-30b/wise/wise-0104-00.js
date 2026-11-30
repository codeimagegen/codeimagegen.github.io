async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.style.position = 'relative';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // sky
  const sky = ctx.createLinearGradient(0,0,0,320);
  sky.addColorStop(0,'#6fb3ff');
  sky.addColorStop(1,'#bde0ff');
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,512,512);

  // sun glow
  const sun = ctx.createRadialGradient(400,80,0,400,80,120);
  sun.addColorStop(0,'rgba(255,240,180,0.9)');
  sun.addColorStop(1,'rgba(255,240,180,0)');
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.arc(400,80,120,0,Math.PI*2);
  ctx.fill();

  // clouds
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  function cloud(x,y,s){
    ctx.beginPath();
    ctx.arc(x,y,s,0,Math.PI*2);
    ctx.arc(x+30,y+10,s*0.8,0,Math.PI*2);
    ctx.arc(x-30,y+10,s*0.7,0,Math.PI*2);
    ctx.fill();
  }
  cloud(120,120,40);
  cloud(320,140,50);
  cloud(80,200,35);

  // water
  const water = ctx.createLinearGradient(0,340,0,512);
  water.addColorStop(0,'#2a6db0');
  water.addColorStop(1,'#0f3a6b');
  ctx.fillStyle = water;
  ctx.fillRect(0,340,512,172);

  // water ripple
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 2;
  for(let i=0;i<6;i++){
    ctx.beginPath();
    ctx.moveTo(0,360+i*20);
    ctx.bezierCurveTo(150,360+i*20+5,350,360+i*20-5,512,360+i*20);
    ctx.stroke();
  }

  // island base
  ctx.fillStyle = '#1e3a2f';
  ctx.beginPath();
  ctx.moveTo(180,340);
  ctx.lineTo(330,340);
  ctx.lineTo(350,380);
  ctx.lineTo(160,380);
  ctx.closePath();
  ctx.fill();

  // statue shadow
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(260,380,70,30,0,0,Math.PI*2);
  ctx.fill();

  // statue body silhouette
  ctx.save();
  ctx.translate(256,340);
  // copper gradient
  const copper = ctx.createLinearGradient(-90, -220, 90, 220);
  copper.addColorStop(0,'#d9a066');
  copper.addColorStop(0.3,'#b86a2e');
  copper.addColorStop(0.7,'#7a4a1f');
  copper.addColorStop(1,'#3e2a14');

  // patina overlay
  const patina = ctx.createRadialGradient(0,-80,20,0,-80,150);
  patina.addColorStop(0,'rgba(74,124,89,0)');
  patina.addColorStop(1,'rgba(74,124,89,0.35)');

  // outline path approximating Liberty
  ctx.beginPath();
  ctx.moveTo(-10, -200);
  ctx.lineTo(10, -200);
  ctx.lineTo(18, -170);
  ctx.lineTo(28, -140);
  ctx.lineTo(34, -100);
  ctx.lineTo(38, -60);
  ctx.lineTo(36, -20);
  ctx.lineTo(30, 20);
  ctx.lineTo(20, 60);
  ctx.lineTo(10, 90);
  ctx.lineTo(0, 120);
  ctx.lineTo(-10, 90);
  ctx.lineTo(-20, 60);
  ctx.lineTo(-30, 20);
  ctx.lineTo(-36, -20);
  ctx.lineTo(-38, -60);
  ctx.lineTo(-34, -100);
  ctx.lineTo(-28, -140);
  ctx.lineTo(-18, -170);
  ctx.closePath();
  ctx.fillStyle = copper;
  ctx.fill();

  // crown spikes
  ctx.fillStyle = '#b86a2e';
  for(let i=0;i<7;i++){
    const a = -Math.PI/2 + i*Math.PI/6;
    const x = Math.cos(a)*22;
    const y = -200 + Math.sin(a)*0;
    ctx.save();
    ctx.translate(x, -200);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(6,-35);
    ctx.lineTo(-6,-35);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // tablet
  ctx.fillStyle = '#7a4a1f';
  ctx.fillRect(-22, -80, 44, 28);
  ctx.strokeStyle = '#d9a066';
  ctx.lineWidth = 2;
  ctx.strokeRect(-22, -80, 44, 28);

  // torch
  ctx.fillStyle = '#d9a066';
  ctx.beginPath();
  ctx.moveTo(40, -160);
  ctx.lineTo(55, -130);
  ctx.lineTo(50, -100);
  ctx.lineTo(35, -110);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffdd88';
  ctx.beginPath();
  ctx.ellipse(48, -125, 8, 14, 0, 0, Math.PI*2);
  ctx.fill();

  // patina overlay
  ctx.fillStyle = patina;
  ctx.beginPath();
  ctx.ellipse(0, -70, 90, 130, 0, 0, Math.PI*2);
  ctx.fill();

  // highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-30, -140);
  ctx.lineTo(-20, -100);
  ctx.lineTo(-10, -60);
  ctx.stroke();

  ctx.restore();

  // subtle vignette
  const vignette = ctx.createRadialGradient(256,256,200,256,256,300);
  vignette.addColorStop(0,'rgba(0,0,0,0)');
  vignette.addColorStop(1,'rgba(0,0,0,0.35)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0,0,512,512);
}