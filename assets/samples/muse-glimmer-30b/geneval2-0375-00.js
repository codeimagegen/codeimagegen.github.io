async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0,0,0,512);
  grad.addColorStop(0,'#87CEEB');
  grad.addColorStop(1,'#E0F6FF');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,512,512);

  ctx.fillStyle = '#7CFC00';
  ctx.fillRect(0,340,512,172);
  ctx.fillStyle = '#8BDB00';
  for(let i=0;i<512;i+=40){
    ctx.fillRect(i,340,20,172);
  }

  function drawDog(x,y,scale=1,flip=false){
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(flip?-scale:scale,scale);
    ctx.fillStyle = '#FFD166';
    // body
    ctx.beginPath();
    ctx.ellipse(0,20,45,28,0,0,Math.PI*2);
    ctx.fill();
    // head
    ctx.beginPath();
    ctx.ellipse(-40,0,28,24,0,0,Math.PI*2);
    ctx.fill();
    // ear
    ctx.fillStyle = '#FFB703';
    ctx.beginPath();
    ctx.ellipse(-55,-12,10,14, -0.4,0,Math.PI*2);
    ctx.fill();
    // snout
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.ellipse(-70,2,14,10,0,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(-62,0,2,0,Math.PI*2);
    ctx.fill();
    // tail
    ctx.strokeStyle = '#FFB703';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(40,10);
    ctx.quadraticCurveTo(65, -10, 60, 30);
    ctx.stroke();
    // legs
    ctx.fillStyle = '#FFC857';
    for(let i=-20;i<=20;i+=20){
      ctx.fillRect(i-5,35,10,18);
    }
    ctx.restore();
  }

  function drawZebra(x,y,scale=1,angle=0){
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.scale(scale,scale);
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.1)';
    ctx.beginPath();
    ctx.ellipse(0,55,50,15,0,0,Math.PI*2);
    ctx.fill();
    // body
    ctx.fillStyle = '#FFEA7A';
    ctx.beginPath();
    ctx.ellipse(0,20,55,32,0,0,Math.PI*2);
    ctx.fill();
    // head
    ctx.fillStyle = '#FFEA7A';
    ctx.beginPath();
    ctx.ellipse(-55, -5, 32, 28,0,0,Math.PI*2);
    ctx.fill();
    // stripes
    ctx.strokeStyle = '#3D2C1E';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    for(let i=-35;i<=35;i+=18){
      ctx.beginPath();
      ctx.moveTo(i-10, -15);
      ctx.quadraticCurveTo(i, 10, i-8, 45);
      ctx.stroke();
    }
    for(let i=-45;i<55;i+=16){
      ctx.beginPath();
      ctx.moveTo(i, -5);
      ctx.lineTo(i-6, 35);
      ctx.stroke();
    }
    // legs
    ctx.fillStyle = '#F5D76E';
    ctx.fillRect(-30,40,10,30);
    ctx.fillRect(-10,40,10,30);
    ctx.fillRect(10,40,10,30);
    ctx.fillRect(30,40,10,30);
    // ear
    ctx.fillStyle = '#FFEA7A';
    ctx.beginPath();
    ctx.ellipse(-70,-25,8,12,0,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#3D2C1E';
    ctx.beginPath();
    ctx.arc(-70,-27,2,0,Math.PI*2);
    ctx.fill();
    // eye
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(-65, -10, 3,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }

  // zebras
  drawZebra(120,260,0.9, -0.1);
  drawZebra(260,240,1.0, 0.05);
  drawZebra(380,270,0.85, -0.15);
  drawZebra(180,320,0.8, 0.2);
  drawZebra(340,310,0.9, -0.05);
  // dogs
  drawDog(140,380,0.9,false);
  drawDog(380,390,1.0,true);

  // sun
  ctx.fillStyle = '#FFEE99';
  ctx.beginPath();
  ctx.arc(440,80,35,0,Math.PI*2);
  ctx.fill();
}