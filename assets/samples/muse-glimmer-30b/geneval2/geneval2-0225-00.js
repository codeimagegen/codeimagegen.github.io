async function render(stage){
  stage.innerHTML = '';
  const w = 512, h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // sky
  const sky = ctx.createLinearGradient(0,0,0,h*0.6);
  sky.addColorStop(0,'#aee9ff');
  sky.addColorStop(1,'#7fd3f5');
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,w,h);

  // sun
  ctx.beginPath();
  ctx.arc(w-80,80,45,0,Math.PI*2);
  ctx.fillStyle = 'rgba(255,240,180,0.9)';
  ctx.fill();

  // ground
  const ground = ctx.createLinearGradient(0,h*0.55,0,h);
  ground.addColorStop(0,'#7ed957');
  ground.addColorStop(1,'#4caf50');
  ctx.fillStyle = ground;
  ctx.fillRect(0,h*0.55,w,h*0.45);

  // grass blades
  ctx.strokeStyle = 'rgba(0,100,0,0.15)';
  ctx.lineWidth = 2;
  for(let i=0;i<200;i++){
    const x = Math.random()*w;
    const y = h*0.55 + Math.random()*h*0.45;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x+Math.random()*6-3, y+10+Math.random()*10);
    ctx.stroke();
  }

  // cookie behind pig
  const cookieX = w/2, cookieY = h*0.68;
  ctx.save();
  ctx.translate(cookieX, cookieY);
  // shadow
  ctx.beginPath();
  ctx.ellipse(0,55,110,35,0,0,Math.PI*2);
  ctx.fillStyle='rgba(0,0,0,0.15)';
  ctx.fill();
  // cookie base
  const cookieGrad = ctx.createRadialGradient(-30,-20,20,0,0,110);
  cookieGrad.addColorStop(0,'#d2a679');
  cookieGrad.addColorStop(1,'#8b5a2b');
  ctx.fillStyle = cookieGrad;
  ctx.beginPath();
  ctx.arc(0,0,110,0,Math.PI*2);
  ctx.fill();
  // chips
  ctx.fillStyle = '#4a2c15';
  for(let i=0;i<28;i++){
    const a = Math.random()*Math.PI*2;
    const r = Math.random()*90;
    const sx = Math.cos(a)*r;
    const sy = Math.sin(a)*r;
    ctx.beginPath();
    ctx.ellipse(sx,sy,6+Math.random()*5,4+Math.random()*4,Math.random(),0,Math.PI*2);
    ctx.fill();
  }
  // highlight
  ctx.beginPath();
  ctx.arc(-35,-35,70,0,Math.PI*2);
  ctx.strokeStyle='rgba(255,255,255,0.25)';
  ctx.lineWidth=20;
  ctx.stroke();
  ctx.restore();

  // dogs
  function drawDog(x, y, scale, color){
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(scale,scale);
    // shadow
    ctx.beginPath();
    ctx.ellipse(0,70,60,18,0,0,Math.PI*2);
    ctx.fillStyle='rgba(0,0,0,0.18)';
    ctx.fill();
    // body
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0,20,70,45,0,0,Math.PI*2);
    ctx.fill();
    // head
    ctx.beginPath();
    ctx.ellipse(-55,0,45,38,0,0,Math.PI*2);
    ctx.fill();
    // ear
    ctx.fillStyle = '#5a3a1f';
    ctx.beginPath();
    ctx.ellipse(-85,-15,22,28, -0.4,0,Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-25,-15,22,28, -0.4,0,Math.PI*2);
    ctx.fill();
    // snout
    ctx.fillStyle = '#3b2315';
    ctx.beginPath();
    ctx.ellipse(-85,15,18,12,0,0,Math.PI*2);
    ctx.fill();
    // eye
    ctx.fillStyle='white';
    ctx.beginPath();ctx.arc(-70,-10,8,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='black';
    ctx.beginPath();ctx.arc(-68,-10,3,0,Math.PI*2);ctx.fill();
    // tail
    ctx.strokeStyle=color;
    ctx.lineWidth=14;
    ctx.lineCap='round';
    ctx.beginPath();
    ctx.moveTo(65,10);
    ctx.quadraticCurveTo(95, -20, 80, -45);
    ctx.stroke();
    // legs
    ctx.fillStyle='#c9a27a';
    for(let i=-25;i<=25;i+=25){
      ctx.beginPath();
      ctx.ellipse(i,65,12,28,0,0,Math.PI*2);
      ctx.fill();
    }
    ctx.restore();
  }
  drawDog(w*0.28, h*0.62, 1.0, '#d2a679');
  drawDog(w*0.72, h*0.60, 0.95, '#c48c5e');

  // pig in front
  ctx.save();
  ctx.translate(w/2, h*0.72);
  // shadow
  ctx.beginPath();
  ctx.ellipse(0,60,70,22,0,0,Math.PI*2);
  ctx.fillStyle='rgba(0,0,0,0.2)';
  ctx.fill();
  // body
  const bodyGrad = ctx.createRadialGradient(-30,-20,20,0,0,90);
  bodyGrad.addColorStop(0,'#ffb6c1');
  bodyGrad.addColorStop(1,'#ff7f9e');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(0,15,90,65,0,0,Math.PI*2);
  ctx.fill();
  // head
  ctx.fillStyle = '#ff8fa3';
  ctx.beginPath();
  ctx.ellipse(-55,-10,55,50,0,0,Math.PI*2);
  ctx.fill();
  // snout
  ctx.fillStyle = '#ffb3c1';
  ctx.beginPath();
  ctx.ellipse(-95,0,35,28,0,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#f5c2ce';
  ctx.beginPath();
  ctx.ellipse(-95,5,18,12,0,0,Math.PI*2);
  ctx.fill();
  // nostrils
  ctx.fillStyle = '#e06a7a';
  ctx.beginPath();ctx.arc(-102,-5,4,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(-88,-5,4,0,Math.PI*2);ctx.fill();
  // ears
  ctx.fillStyle = '#ff7f9e';
  ctx.beginPath();ctx.ellipse(-70,-55,28,35,0.2,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(-40,-55,28,35,-0.2,0,Math.PI*2);ctx.fill();
  // eyes
  ctx.fillStyle='white';
  ctx.beginPath();ctx.arc(-75,-25,9,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='black';
  ctx.beginPath();ctx.arc(-73,-25,3,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='white';
  ctx.beginPath();ctx.arc(-45,-25,9,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='black';
  ctx.beginPath();ctx.arc(-43,-25,3,0,Math.PI*2);ctx.fill();
  // legs
  ctx.fillStyle = '#ff8fa3';
  ctx.beginPath();ctx.ellipse(-35,75,18,28,0,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(35,75,18,28,0,0,Math.PI*2);ctx.fill();
  // tail
  ctx.strokeStyle='#ff7f9e';
  ctx.lineWidth=10;
  ctx.lineCap='round';
  ctx.beginPath();
  ctx.moveTo(70,10);
  ctx.quadraticCurveTo(100, -10, 95, -35);
  ctx.stroke();
  // outline soft
  ctx.strokeStyle='rgba(0,0,0,0.08)';
  ctx.lineWidth=6;
  ctx.beginPath();
  ctx.ellipse(0,15,90,65,0,0,Math.PI*2);
  ctx.stroke();
  ctx.restore();
}