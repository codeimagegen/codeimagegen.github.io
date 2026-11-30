async function render(stage) {
  const w = 512, h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  stage.style.position = 'relative';
  stage.style.width = w + 'px';
  stage.style.height = h + 'px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // sky
  const sky = ctx.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,'#a9d6ff');
  sky.addColorStop(1,'#e6f2ff');
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,w,h);

  // ground
  const ground = ctx.createLinearGradient(0,h*0.65,0,h);
  ground.addColorStop(0,'#d9e8f7');
  ground.addColorStop(1,'#b9d4ea');
  ctx.fillStyle = ground;
  ctx.fillRect(0,h*0.65,w,h*0.35);
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  ctx.fillRect(0,h*0.65,w,h*0.35);

  // subtle rain streaks
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 1;
  for(let i=0;i<120;i++){
    ctx.beginPath();
    const x = Math.random()*w;
    const y = Math.random()*h*0.6;
    ctx.moveTo(x,y);
    ctx.lineTo(x+Math.random()*12, y+18);
    ctx.stroke();
  }

  const blues = ['#2a7fff','#1e6fff','#3a8bff','#256eff','#2f7cff','#1a66e8','#3d8fff'];
  const positions = [78,150,220,290,360,430,495];
  const baseY = 380;

  function drawUmbrella(cx, color, offset) {
    const handleLen = 110;
    const canopyR = 42 + Math.random()*6;
    const canopyY = baseY - handleLen + offset;
    const tilt = (Math.random()-0.5)*0.18;

    ctx.save();
    ctx.translate(cx, baseY);
    ctx.rotate(tilt);

    // shadow
    ctx.beginPath();
    ctx.ellipse(0, 6, canopyR*0.9, 14, 0, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.fill();

    // handle
    ctx.strokeStyle = '#2b2b2b';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -handleLen);
    ctx.lineTo(0, 0);
    ctx.stroke();
    // grip
    ctx.fillStyle = '#3a3a3a';
    ctx.beginPath();
    ctx.ellipse(0, 8, 5, 9, 0, 0, Math.PI*2);
    ctx.fill();

    // canopy pole joint
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(0, -handleLen, 5, 0, Math.PI*2);
    ctx.fill();

    // canopy
    ctx.save();
    ctx.translate(0, -handleLen);
    // rib shadow
    ctx.strokeStyle = 'rgba(0,0,0,0.15)';
    ctx.lineWidth = 2;
    for(let a=0;a<Math.PI*2;a+=Math.PI/6){
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.lineTo(Math.cos(a)*canopyR, -Math.sin(a)*canopyR*0.6);
      ctx.stroke();
    }
    // fill
    const grad = ctx.createRadialGradient(0,-canopyR*0.3,5,0,-canopyR*0.2,canopyR);
    grad.addColorStop(0, shade(color,40));
    grad.addColorStop(1, shade(color,-20));
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, -canopyR*0.35, canopyR, canopyR*0.55, 0, Math.PI, 2*Math.PI);
    ctx.fill();
    // rim
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, -canopyR*0.35, canopyR, canopyR*0.55, 0, Math.PI, 2*Math.PI);
    ctx.stroke();
    // highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(-canopyR*0.3, -canopyR*0.5, canopyR*0.8, canopyR*0.35, -0.2, Math.PI, 2*Math.PI);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  function shade(hex, amt){
    let c = hex.replace('#','');
    if(c.length===3) c=c.split('').map(x=>x+x).join('');
    let num=parseInt(c,16);
    let r=(num>>16)+amt;
    let g=((num>>8)&255)+amt;
    let b=(num&255)+amt;
    r=Math.max(0,Math.min(255,r));
    g=Math.max(0,Math.min(255,g));
    b=Math.max(0,Math.min(255,b));
    return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
  }

  for(let i=0;i<7;i++){
    const x = positions[i];
    const jitter = (Math.random()-0.5)*8;
    ctx.save();
    ctx.translate(jitter,0);
    drawUmbrella(x, blues[i%blues.length], Math.random()*10);
    ctx.restore();
  }
}