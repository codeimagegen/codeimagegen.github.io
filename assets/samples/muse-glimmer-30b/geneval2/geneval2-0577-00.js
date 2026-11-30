async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(256,200,50,256,256,350);
  grad.addColorStop(0,'#2a0a4a');
  grad.addColorStop(1,'#0f031c');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,512,512);

  // purple koala
  ctx.save();
  ctx.translate(256,380);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0,40,140,110,0,0,Math.PI*2);
  ctx.fill();
  // body
  ctx.fillStyle = '#9b4dff';
  ctx.beginPath();
  ctx.ellipse(0,0,130,120,0,0,Math.PI*2);
  ctx.fill();
  // head
  ctx.fillStyle = '#a85cff';
  ctx.beginPath();
  ctx.ellipse(0,-110,110,100,0,0,Math.PI*2);
  ctx.fill();
  // ears
  ctx.fillStyle = '#7a2bff';
  ctx.beginPath();
  ctx.ellipse(-70,-170,45,60, -0.2,0,Math.PI*2);
  ctx.ellipse(70,-170,45,60, 0.2,0,Math.PI*2);
  ctx.fill();
  // inner ears
  ctx.fillStyle = '#c29bff';
  ctx.beginPath();
  ctx.ellipse(-70,-170,25,35, -0.2,0,Math.PI*2);
  ctx.ellipse(70,-170,25,35, 0.2,0,Math.PI*2);
  ctx.fill();
  // nose
  ctx.fillStyle = '#5a1db3';
  ctx.beginPath();
  ctx.ellipse(0,-120,18,12,0,0,Math.PI*2);
  ctx.fill();
  // eyes
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.ellipse(-35,-140,22,28,0,0,Math.PI*2);
  ctx.ellipse(35,-140,22,28,0,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(-35,-140,9,12,0,0,Math.PI*2);
  ctx.ellipse(35,-140,9,12,0,0,Math.PI*2);
  ctx.fill();
  // arms
  ctx.fillStyle = '#9b4dff';
  ctx.beginPath();
  ctx.ellipse(-95,-20,35,55, -0.3,0,Math.PI*2);
  ctx.ellipse(95,-20,35,55, 0.3,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  // stone candle on top
  ctx.save();
  ctx.translate(256,150);
  // candle base
  const candleW = 80, candleH = 140;
  const stone = ctx.createLinearGradient(-candleW/2,-candleH/2,candleW/2,candleH/2);
  stone.addColorStop(0,'#d8cfc3');
  stone.addColorStop(1,'#8a7f72');
  ctx.fillStyle = stone;
  ctx.fillRect(-candleW/2,-candleH/2,candleW,candleH);
  // stone texture
  ctx.globalAlpha = 0.25;
  for(let i=0;i<200;i++){
    ctx.fillStyle = '#000';
    ctx.fillRect((Math.random()-0.5)*candleW,(Math.random()-0.5)*candleH,1,1);
  }
  ctx.globalAlpha = 1;
  // highlight
  ctx.strokeStyle = '#e9e1d5';
  ctx.lineWidth = 4;
  ctx.strokeRect(-candleW/2+4,-candleH/2+4,candleW-8,candleH-8);
  // wick
  ctx.fillStyle = '#111';
  ctx.fillRect(-3,-candleH/2-20,6,20);
  // small flame glow
  const flameGrad = ctx.createRadialGradient(0,-candleH/2-28,0,0,-candleH/2-28,18);
  flameGrad.addColorStop(0,'rgba(255,220,150,0.9)');
  flameGrad.addColorStop(1,'rgba(255,220,150,0)');
  ctx.fillStyle = flameGrad;
  ctx.beginPath();
  ctx.arc(0,-candleH/2-28,18,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  // five clocks behind candle
  ctx.save();
  ctx.globalAlpha = 0.65;
  const clockR = 38;
  const positions = [
    [-150, -40],
    [-70, -80],
    [20, -100],
    [110, -70],
    [180, -30]
  ];
  positions.forEach(([x,y],i)=>{
    ctx.save();
    ctx.translate(256+x, 180+y);
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath();
    ctx.arc(4,4,clockR,0,Math.PI*2);
    ctx.fill();
    // face
    const faceGrad = ctx.createRadialGradient(0,0,5,0,0,clockR);
    faceGrad.addColorStop(0,'#f2e9dc');
    faceGrad.addColorStop(1,'#c9bcae');
    ctx.fillStyle = faceGrad;
    ctx.beginPath();
    ctx.arc(0,0,clockR,0,Math.PI*2);
    ctx.fill();
    ctx.strokeStyle = '#5a4a3a';
    ctx.lineWidth = 6;
    ctx.stroke();
    // ticks
    ctx.strokeStyle = '#5a4a3a';
    ctx.lineWidth = 2;
    for(let k=0;k<12;k++){
      const a = k*Math.PI/6 - Math.PI/2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a)*(clockR-8), Math.sin(a)*(clockR-8));
      ctx.lineTo(Math.cos(a)*(clockR-2), Math.sin(a)*(clockR-2));
      ctx.stroke();
    }
    // hands
    const h = (i*2 + 3)%12;
    const m = (i*7)%60;
    const s = (i*13)%60;
    const hourA = (h + m/60 - 6)*Math.PI/6;
    const minA = (m -15)*Math.PI/30;
    const secA = (s -15)*Math.PI/30;
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#2b1d12';
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(Math.cos(hourA)*(clockR*0.5), Math.sin(hourA)*(clockR*0.5));
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(Math.cos(minA)*(clockR*0.75), Math.sin(minA)*(clockR*0.75));
    ctx.stroke();
    ctx.strokeStyle = '#b00020';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(Math.cos(secA)*(clockR*0.8), Math.sin(secA)*(clockR*0.8));
    ctx.stroke();
    ctx.restore();
  });
  ctx.restore();

  // subtle vignette
  const v = ctx.createRadialGradient(256,256,150,256,256,300);
  v.addColorStop(0,'rgba(0,0,0,0)');
  v.addColorStop(1,'rgba(0,0,0,0.6)');
  ctx.fillStyle = v;
  ctx.fillRect(0,0,512,512);
}