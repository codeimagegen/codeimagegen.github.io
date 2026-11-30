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

  // sky
  const grad = ctx.createLinearGradient(0,0,0,512);
  grad.addColorStop(0,'#aee9ff');
  grad.addColorStop(1,'#e6f7ff');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,512,512);

  // sun
  ctx.beginPath();
  ctx.arc(440,80,40,0,Math.PI*2);
  ctx.fillStyle = 'rgba(255,240,180,0.9)';
  ctx.fill();

  // ground
  ctx.fillStyle = '#7ed957';
  ctx.fillRect(0,340,512,172);
  ctx.fillStyle = '#6bc84a';
  ctx.fillRect(0,340,512,20);

  // grass blades
  ctx.strokeStyle = '#5aa33a';
  for(let i=0;i<200;i++){
    const x = Math.random()*512;
    const y = 340+Math.random()*172;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x+Math.random()*6-3,y-8-Math.random()*12);
    ctx.stroke();
  }

  function drawBear(x,y,scale=1){
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(scale,scale);
    // shadow
    ctx.fillStyle='rgba(0,0,0,0.15)';
    ctx.beginPath();
    ctx.ellipse(0,65,45,14,0,0,Math.PI*2);
    ctx.fill();
    // body
    ctx.fillStyle='#8b5a2b';
    ctx.beginPath();
    ctx.ellipse(0,40,55,65,0,0,Math.PI*2);
    ctx.fill();
    // head
    ctx.beginPath();
    ctx.arc(0,-20,42,0,Math.PI*2);
    ctx.fill();
    // ears
    ctx.fillStyle='#a06a3a';
    ctx.beginPath();
    ctx.arc(-34,-50,18,0,Math.PI*2);
    ctx.arc(34,-50,18,0,Math.PI*2);
    ctx.fill();
    // muzzle
    ctx.fillStyle='#f5d7b6';
    ctx.beginPath();
    ctx.arc(0,-5,22,0,Math.PI*2);
    ctx.fill();
    // eyes
    ctx.fillStyle='black';
    ctx.beginPath();
    ctx.arc(-14,-15,4,0,Math.PI*2);
    ctx.arc(14,-15,4,0,Math.PI*2);
    ctx.fill();
    // nose
    ctx.fillStyle='#3a1f0f';
    ctx.beginPath();
    ctx.arc(0,5,5,0,Math.PI*2);
    ctx.fill();
    // arms
    ctx.fillStyle='#8b5a2b';
    ctx.beginPath();
    ctx.ellipse(-50,20,18,30,0.3,0,Math.PI*2);
    ctx.ellipse(50,20,18,30,-0.3,0,Math.PI*2);
    ctx.fill();
    // legs
    ctx.beginPath();
    ctx.ellipse(-22,85,22,35,0,0,Math.PI*2);
    ctx.ellipse(22,85,22,35,0,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }

  const bearPos = [
    [70,310],[130,330],[190,295],[70,380],[150,365],[220,340],[110,410]
  ];
  bearPos.forEach((p,i)=>{
    drawBear(p[0],p[1],0.85+Math.random()*0.3);
  });

  function drawPinkCar(x,y){
    ctx.save();
    ctx.translate(x,y);
    // shadow
    ctx.fillStyle='rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.ellipse(0,70,65,18,0,0,Math.PI*2);
    ctx.fill();
    // body
    ctx.fillStyle='#ff6fb5';
    ctx.beginPath();
    ctx.roundRect(-70,-35,140,60,18);
    ctx.fill();
    // roof
    ctx.fillStyle='#ff8fc9';
    ctx.beginPath();
    ctx.roundRect(-50,-55,100,35,12);
    ctx.fill();
    // windshield
    ctx.fillStyle='#cceeff';
    ctx.globalAlpha=0.7;
    ctx.beginPath();
    ctx.roundRect(10,-50,60,28,6);
    ctx.fill();
    ctx.globalAlpha=1;
    // headlights
    ctx.fillStyle='#fff4a6';
    ctx.beginPath();
    ctx.arc(70,-20,8,0,Math.PI*2);
    ctx.arc(70,20,8,0,Math.PI*2);
    ctx.fill();
    // wheels
    ctx.fillStyle='#222';
    ctx.beginPath();
    ctx.arc(-45,45,18,0,Math.PI*2);
    ctx.arc(45,45,18,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle='#777';
    ctx.beginPath();
    ctx.arc(-45,45,8,0,Math.PI*2);
    ctx.arc(45,45,8,0,Math.PI*2);
    ctx.fill();
    // door line
    ctx.strokeStyle='rgba(0,0,0,0.15)';
    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.moveTo(-10,-35);
    ctx.lineTo(-10,25);
    ctx.stroke();
    ctx.restore();
  }

  const carPos = [
    [300,260],[380,300],[460,240],[320,380]
  ];
  carPos.forEach(p=>drawPinkCar(p[0],p[1]));

  // simple clouds
  ctx.fillStyle='rgba(255,255,255,0.8)';
  function cloud(x,y){
    ctx.beginPath();
    ctx.arc(x,y,30,0,Math.PI*2);
    ctx.arc(x+35,y+10,25,0,Math.PI*2);
    ctx.arc(x-30,y+10,22,0,Math.PI*2);
    ctx.fill();
  }
  cloud(120,90);
  cloud(320,110);
  cloud(430,150);
}