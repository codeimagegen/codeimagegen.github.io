async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.style.position = 'relative';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;

  // sky / light
  const light = ctx.createLinearGradient(0,0,w, h);
  light.addColorStop(0, '#f7fafc');
  light.addColorStop(1, '#eef2f7');
  ctx.fillStyle = light;
  ctx.fillRect(0,0,w,h);

  // floor
  ctx.fillStyle = '#e8e8e8';
  ctx.fillRect(0, h*0.62, w, h*0.38);
  ctx.strokeStyle = '#d0d0d0';
  ctx.lineWidth = 1;
  const tile = 48;
  for(let y = Math.floor(h*0.62/tile)*tile; y < h; y+=tile){
    ctx.beginPath();
    ctx.moveTo(0,y);
    ctx.lineTo(w,y);
    ctx.stroke();
  }
  for(let x=0; x<w; x+=tile){
    ctx.beginPath();
    ctx.moveTo(x, h*0.62);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // wall base
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0,0,w,h*0.62);

  // window light beam
  const grad = ctx.createLinearGradient(0,0,220, h);
  grad.addColorStop(0,'rgba(255,255,240,0.55)');
  grad.addColorStop(1,'rgba(255,255,240,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,220,h*0.62);

  // window frame
  ctx.fillStyle = '#f0f0f0';
  ctx.fillRect(20,40,140,180);
  ctx.strokeStyle = '#c8c8c8';
  ctx.lineWidth = 6;
  ctx.strokeRect(20,40,140,180);
  ctx.fillStyle = 'rgba(200,225,255,0.35)';
  ctx.fillRect(28,48,128,168);

  // tub
  ctx.save();
  ctx.translate(320, h*0.55);
  ctx.fillStyle = '#fafafa';
  ctx.shadowColor = 'rgba(0,0,0,0.15)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 10;
  ctx.beginPath();
  ctx.ellipse(0,0,140,70,0,0,Math.PI*2);
  ctx.fill();
  ctx.strokeStyle = '#e5e5e5';
  ctx.lineWidth = 4;
  ctx.stroke();
  // tub interior
  ctx.fillStyle = '#f5f7fa';
  ctx.beginPath();
  ctx.ellipse(0,10,120,50,0,0,Math.PI*2);
  ctx.fill();
  // chrome faucet
  ctx.fillStyle = '#c9c9c9';
  ctx.fillRect(-130,-20,12,40);
  ctx.beginPath();
  ctx.arc(-124,-35,8,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  // sink vanity
  ctx.save();
  ctx.translate(120, h*0.55);
  ctx.fillStyle = '#fafafa';
  ctx.shadowColor = 'rgba(0,0,0,0.12)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;
  ctx.fillRect(-110,-30,220,60);
  ctx.strokeStyle = '#e5e5e5';
  ctx.lineWidth = 4;
  ctx.strokeRect(-110,-30,220,60);
  // basin
  ctx.fillStyle = '#f2f5f9';
  ctx.beginPath();
  ctx.ellipse(0,-10,70,35,0,0,Math.PI*2);
  ctx.fill();
  // faucet
  ctx.fillStyle = '#bdbdbd';
  ctx.fillRect(-10,-55,6,25);
  ctx.beginPath();
  ctx.arc(-7,-65,5,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  // minimalist decor
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#e0e0e0';
  ctx.lineWidth = 2;
  ctx.fillRect(340,60,80,80);
  ctx.strokeRect(340,60,80,80);
  ctx.fillStyle = '#e9e9e9';
  ctx.fillRect(350,70,60,60);
  // small plant
  ctx.fillStyle = '#a8cfa8';
  ctx.beginPath();
  ctx.arc(420,200,14,0,Math.PI*2);
  ctx.fill();

  // floor reflection highlights
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, h*0.62, w, 40);
  ctx.globalAlpha = 1;

  // clean lines
  ctx.strokeStyle = 'rgba(0,0,0,0.04)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0,h*0.62);
  ctx.lineTo(w,h*0.62);
  ctx.stroke();
}