async function render(stage) {
  stage.innerHTML = '';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.background = '#000';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // sky
  const sky = ctx.createLinearGradient(0,0,0,300);
  sky.addColorStop(0,'#7fb3d5');
  sky.addColorStop(1,'#e8f4f8');
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,512,512);

  // sun
  const gradSun = ctx.createRadialGradient(420,80,0,420,80,80);
  gradSun.addColorStop(0,'#fff4c2');
  gradSun.addColorStop(1,'rgba(255,244,194,0)');
  ctx.fillStyle = gradSun;
  ctx.beginPath();
  ctx.arc(420,80,80,0,Math.PI*2);
  ctx.fill();

  // ground
  const groundGrad = ctx.createLinearGradient(0,350,0,512);
  groundGrad.addColorStop(0,'#c2b280');
  groundGrad.addColorStop(1,'#8a734e');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0,340,512,172);

  // grass tufts
  ctx.fillStyle = '#9bbf6a';
  for(let i=0;i<80;i++){
    const x = Math.random()*512;
    const y = 340+Math.random()*40;
    ctx.fillRect(x,y,2,4+Math.random()*6);
  }

  // stone mushroom
  function drawStoneMushroom(x,y,scale){
    const s = scale||1;
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.beginPath();
    ctx.ellipse(x+10,y+200,80*s,20*s,0,0,Math.PI*2);
    ctx.fill();

    // base rock
    ctx.save();
    ctx.translate(x,y);
    const baseGrad = ctx.createRadialGradient(0,0,20,0,0,100);
    baseGrad.addColorStop(0,'#b0a99a');
    baseGrad.addColorStop(1,'#6b6256');
    ctx.fillStyle = baseGrad;
    ctx.beginPath();
    ctx.ellipse(0,180*s,70*s,45*s,0,0,Math.PI*2);
    ctx.fill();
    // cracks
    ctx.strokeStyle = 'rgba(0,0,0,0.2)';
    ctx.lineWidth = 2;
    for(let i=0;i<6;i++){
      ctx.beginPath();
      ctx.moveTo(-60*s+Math.random()*120*s,150*s);
      ctx.lineTo(-40*s+Math.random()*80*s,210*s);
      ctx.stroke();
    }
    // stem
    ctx.fillStyle = '#8a8170';
    ctx.beginPath();
    ctx.ellipse(0,80*s,45*s,90*s,0,0,Math.PI*2);
    ctx.fill();
    // stem detail
    ctx.fillStyle = '#6e655a';
    ctx.beginPath();
    ctx.ellipse(-10*s,70*s,35*s,70*s,0,0,Math.PI*2);
    ctx.fill();

    // cap
    const capGrad = ctx.createRadialGradient(-20*s,-30*s,10,0,0,120*s);
    capGrad.addColorStop(0,'#a9a08f');
    capGrad.addColorStop(1,'#5a534a');
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.ellipse(0,-20*s,110*s,55*s,0,0,Math.PI*2);
    ctx.fill();
    // cap top
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.ellipse(-30*s,-50*s,80*s,25*s,0,0,Math.PI*2);
    ctx.fill();
    // edge
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 3*s;
    ctx.beginPath();
    ctx.ellipse(0,-20*s,110*s,55*s,0,0,Math.PI*2);
    ctx.stroke();
    ctx.restore();
  }
  drawStoneMushroom(180,200,1.1);

  // giraffe
  function drawGiraffe(x,y){
    ctx.save();
    ctx.translate(x,y);
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.beginPath();
    ctx.ellipse(30,220,90,25,0,0,Math.PI*2);
    ctx.fill();

    // body
    const bodyGrad = ctx.createLinearGradient(0,0,0,180);
    bodyGrad.addColorStop(0,'#e8c9a0');
    bodyGrad.addColorStop(1,'#d2b08a');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.ellipse(0,150,80,60,0,0,Math.PI*2);
    ctx.fill();

    // neck
    ctx.fillStyle = '#e8c9a0';
    ctx.beginPath();
    ctx.ellipse(0,60,45,110,0,0,Math.PI*2);
    ctx.fill();

    // head
    ctx.fillStyle = '#e8c9a0';
    ctx.beginPath();
    ctx.arc(0,-60,35,0,Math.PI*2);
    ctx.fill();

    // spots
    ctx.fillStyle = '#b08a5a';
    const spots = [
      [-45,130],[-20,120],[20,135],[50,140],
      [-30,70],[-10,40],[25,50],[40,30],
      [-20,-40],[15,-35]
    ];
    spots.forEach(([sx,sy])=>{
      ctx.beginPath();
      ctx.ellipse(sx,sy,18+Math.random()*10,14+Math.random()*8,Math.random()*Math.PI,0,Math.PI*2);
      ctx.fill();
    });

    // legs
    ctx.fillStyle = '#c9a080';
    const legW=18,legH=110;
    [[-55,150],[-20,150],[45,150],[75,150]].forEach(([lx,ly])=>{
      ctx.fillRect(lx-legW/2,ly,legW,legH);
    });
    // hooves
    ctx.fillStyle = '#4a3a2a';
    [[-55,260],[-20,260],[45,260],[75,260]].forEach(([lx,ly])=>{
      ctx.fillRect(lx-12,ly,24,14);
    });

    // ears
    ctx.fillStyle = '#e8c9a0';
    ctx.beginPath();
    ctx.ellipse(-28,-85,12,22, -0.3,0,Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(28,-85,12,22,0.3,0,Math.PI*2);
    ctx.fill();

    // eyes
    ctx.fillStyle = '#2b1a0e';
    ctx.beginPath();
    ctx.arc(12,-70,6,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(15,-72,2,0,Math.PI*2);
    ctx.fill();

    // horns
    ctx.fillStyle = '#c9a080';
    ctx.beginPath();
    ctx.moveTo(-18,-105);
    ctx.lineTo(-10,-125);
    ctx.lineTo(-6,-110);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(18,-105);
    ctx.lineTo(10,-125);
    ctx.lineTo(6,-110);
    ctx.fill();

    // tail
    ctx.strokeStyle = '#c9a080';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(70,180);
    ctx.quadraticCurveTo(110,210,130,250);
    ctx.stroke();

    ctx.restore();
  }
  drawGiraffe(320,200);

  // distant hills
  ctx.fillStyle = 'rgba(170,190,150,0.6)';
  ctx.beginPath();
  ctx.ellipse(120,340,150,70,0,0,Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(380,360,180,80,0,0,Math.PI*2);
  ctx.fill();
}