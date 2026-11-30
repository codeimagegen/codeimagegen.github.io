async function render(stage) {
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;

  // sky
  const sky = ctx.createLinearGradient(0,0,0,h*0.55);
  sky.addColorStop(0,'#ff9a6c');
  sky.addColorStop(0.5,'#ffcf9e');
  sky.addColorStop(1,'#c2e0ff');
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,w,h*0.55);

  // sun
  const gradSun = ctx.createRadialGradient(w*0.78,h*0.22,0,w*0.78,h*0.22,80);
  gradSun.addColorStop(0,'#fff3b0');
  gradSun.addColorStop(1,'rgba(255,243,176,0)');
  ctx.fillStyle = gradSun;
  ctx.beginPath();
  ctx.arc(w*0.78,h*0.22,80,0,Math.PI*2);
  ctx.fill();

  // clouds
  ctx.globalAlpha = 0.85;
  function cloud(x,y,s){
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(x,y,s*1.4,s*0.8,0,0,Math.PI*2);
    ctx.ellipse(x+s*0.6,y+5,s,s*0.6,0,0,Math.PI*2);
    ctx.ellipse(x-s*0.5,y+3,s*0.8,s*0.5,0,0,Math.PI*2);
    ctx.fill();
  }
  cloud(120,90,40); cloud(260,70,55); cloud(380,110,45);
  ctx.globalAlpha = 1;

  // distant hills
  ctx.fillStyle = '#a47c5a';
  ctx.beginPath();
  ctx.moveTo(0,h*0.55);
  ctx.bezierCurveTo(w*0.2,h*0.45,w*0.4,h*0.65,w*0.5,h*0.52);
  ctx.bezierCurveTo(w*0.65,h*0.48,w*0.8,h*0.62,w,h*0.55);
  ctx.lineTo(w,h); ctx.lineTo(0,h); ctx.closePath(); ctx.fill();

  // trees
  function tree(x,baseY,scale){
    ctx.fillStyle = '#5b3a1a';
    ctx.fillRect(x-6,baseY-80*scale,x+6,80*scale);
    const leafGrad = ctx.createRadialGradient(x,baseY-100*scale,0,x,baseY-100*scale,70*scale);
    leafGrad.addColorStop(0,'#ffb347');
    leafGrad.addColorStop(1,'#c25a1a');
    ctx.fillStyle = leafGrad;
    ctx.beginPath();
    ctx.arc(x,baseY-100*scale,70*scale,0,Math.PI*2);
    ctx.fill();
  }
  tree(70,h*0.55,0.9);
  tree(440,h*0.55,0.8);
  tree(460,h*0.58,0.6);

  // ground
  const ground = ctx.createLinearGradient(0,h*0.55,0,h);
  ground.addColorStop(0,'#d9a65b');
  ground.addColorStop(1,'#8b5a2b');
  ctx.fillStyle = ground;
  ctx.fillRect(0,h*0.55,w,h*0.45);

  // fallen leaves
  ctx.globalAlpha = 0.6;
  for(let i=0;i<120;i++){
    const lx = Math.random()*w;
    const ly = h*0.55 + Math.random()*h*0.4;
    ctx.fillStyle = `hsl(${20+Math.random()*40},70%,${50+Math.random()*20}%)`;
    ctx.beginPath();
    ctx.ellipse(lx,ly,3+Math.random()*4,2+Math.random()*3,Math.random()*Math.PI,0,Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // pumpkins
  function pumpkin(cx,cy,r,rot){
    ctx.save();
    ctx.translate(cx,cy);
    ctx.rotate(rot);
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.beginPath();
    ctx.ellipse(8,6,r*1.1,r*0.5,0,0,Math.PI*2);
    ctx.fill();
    // body
    const bodyGrad = ctx.createRadialGradient(-r*0.3,-r*0.3,5,r,0,r);
    bodyGrad.addColorStop(0,'#ff9f1c');
    bodyGrad.addColorStop(1,'#c86a00');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.ellipse(0,0,r,r*0.8,0,0,Math.PI*2);
    ctx.fill();
    // ribs
    ctx.strokeStyle = 'rgba(0,0,0,0.15)';
    ctx.lineWidth = 2;
    for(let i=-2;i<=2;i++){
      ctx.beginPath();
      ctx.moveTo(i*r*0.6,-r*0.8);
      ctx.quadraticCurveTo(i*r*0.2,0,i*r*0.6,r*0.8);
      ctx.stroke();
    }
    // stem
    ctx.fillStyle = '#3b2a12';
    ctx.fillRect(-4,-r*0.8-18,8,18);
    ctx.beginPath();
    ctx.arc(0,-r*0.8-18,7,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }
  const pumpkins = [
    [120,380,38, -0.2],
    [210,420,28, 0.15],
    [300,390,45, -0.1],
    [380,430,32, 0.25],
    [150,460,22, 0.05],
    [250,470,26, -0.15],
    [420,460,20, 0.1]
  ];
  pumpkins.forEach(p=>pumpkin(...p));

  // fence
  ctx.strokeStyle = '#7a4a1f';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0,h*0.55+20);
  ctx.lineTo(w,h*0.55+20);
  ctx.stroke();
  ctx.lineWidth = 3;
  for(let x=40;x<w;x+=60){
    ctx.beginPath();
    ctx.moveTo(x,h*0.55+20);
    ctx.lineTo(x,h*0.55-30);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x,h*0.55-30);
    ctx.lineTo(x+20,h*0.55-10);
    ctx.stroke();
  }
}