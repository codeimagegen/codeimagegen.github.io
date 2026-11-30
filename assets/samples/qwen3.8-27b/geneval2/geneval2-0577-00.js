async function render(stage) {
  const size = 512;
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = size + 'px';
  stage.style.height = size + 'px';
  stage.style.overflow = 'hidden';
  stage.style.background = 'linear-gradient(#dfe7ee,#b9c4cf)';

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const now = Date.now();

  function drawClock(x, y, r, hourOff, hue) {
    // face
    ctx.save();
    const face = ctx.createRadialGradient(x - r*0.25, y - r*0.25, r*0.2, x, y, r);
    face.addColorStop(0, '#ffffff');
    face.addColorStop(0.7, '#f1f1ef');
    face.addColorStop(1, '#dcdad6');
    ctx.fillStyle = face;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI*2); ctx.fill();
    // rim
    ctx.lineWidth = r*0.08;
    ctx.strokeStyle = `hsl(${hue},18%,38%)`;
    ctx.stroke();
    // ticks
    ctx.strokeStyle = '#3a3a3a';
    for (let i=0;i<12;i++){
      const a = i/12*Math.PI*2;
      const inner = r*0.82, outer = r*0.92;
      ctx.lineWidth = r*0.045;
      ctx.beginPath();
      ctx.moveTo(x+Math.cos(a)*inner, y+Math.sin(a)*inner);
      ctx.lineTo(x+Math.cos(a)*outer, y+Math.sin(a)*outer);
      ctx.stroke();
    }
    // hands
    const base = now/1000 + hourOff;
    const s = (base % 60) / 60 * Math.PI*2;
    const m = (base/60 % 60) / 60 * Math.PI*2;
    const h = (base/3600 % 12) / 12 * Math.PI*2 - Math.PI/2;
    function hand(ang, len, w, col){
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap='round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x+Math.cos(ang-Math.PI/2)*len, y+Math.sin(ang-Math.PI/2)*len);
      ctx.stroke();
    }
    hand(h, r*0.5, r*0.06, '#222');
    hand(m, r*0.72, r*0.045, '#222');
    hand(s, r*0.82, r*0.02, '#c0392b');
    // center
    ctx.fillStyle='#222'; ctx.beginPath(); ctx.arc(x,y,r*0.06,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#c0392b'; ctx.beginPath(); ctx.arc(x,y,r*0.03,0,Math.PI*2); ctx.fill();
    ctx.restore();
  }

  // five clocks, staggered, some behind
  const clocks = [
    {x:110,y:250,r:80,h:0,hue:210},
    {x:392,y:238,r:92,h:3,hue:20},
    {x:195,y:168,r:66,h:7,hue:260},
    {x:318,y:162,r:70,h:11,hue:150},
    {x:255,y:108,r:52,h:5,hue:0},
  ];
  // soft shadow behind cluster
  ctx.fillStyle='rgba(40,45,55,0.08)';
  ctx.beginPath(); ctx.ellipse(255,300,180,160,0,0,Math.PI*2); ctx.fill();

  clocks.forEach(c=>drawClock(c.x,c.y,c.r,c.h,c.hue));

  // ground shadow
  ctx.fillStyle='rgba(0,0,0,0.18)';
  ctx.beginPath(); ctx.ellipse(256,478,150,26,0,0,Math.PI*2); ctx.fill();

  // KOALA
  ctx.save();
  ctx.translate(256,372);
  // body
  const bodyGrad = ctx.createLinearGradient(0,-40,0,120);
  bodyGrad.addColorStop(0,'#a58cff');
  bodyGrad.addColorStop(1,'#7a5fd0');
  ctx.fillStyle = bodyGrad;
  // body ellipse
  ctx.beginPath(); ctx.ellipse(0,40,105,120,0,0,Math.PI*2); ctx.fill();
  // belly
  ctx.fillStyle='rgba(230,222,255,0.55)';
  ctx.beginPath(); ctx.ellipse(0,70,66,74,0,0,Math.PI*2); ctx.fill();
  // arms
  ctx.fillStyle = '#8a6ee0';
  ctx.beginPath(); ctx.ellipse(-88,30,30,55,0.4,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(88,30,30,55,-0.4,0,Math.PI*2); ctx.fill();
  // ears
  ctx.fillStyle='#7a5fd0';
  ctx.beginPath(); ctx.ellipse(-72,-52,34,34,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(72,-52,34,34,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#caa9ff';
  ctx.beginPath(); ctx.ellipse(-72,-52,20,20,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(72,-52,20,20,0,0,Math.PI*2); ctx.fill();
  // head
  const headGrad = ctx.createRadialGradient(-10,-70,10,0,-58,80);
  headGrad.addColorStop(0,'#b69dff');
  headGrad.addColorStop(1,'#8368d8');
  ctx.fillStyle = headGrad;
  ctx.beginPath(); ctx.ellipse(0,-58,66,58,0,0,Math.PI*2); ctx.fill();
  // muzzle
  ctx.fillStyle='#d9c8ff';
  ctx.beginPath(); ctx.ellipse(0,-42,34,26,0,0,Math.PI*2); ctx.fill();
  // nose
  ctx.fillStyle='#2c2438';
  ctx.beginPath(); ctx.ellipse(0,-52,16,12,0,0,Math.PI*2); ctx.fill();
  // eyes
  ctx.fillStyle='#241f2e';
  ctx.beginPath(); ctx.arc(-26,-62,7,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(26,-62,7,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#fff';
  ctx.beginPath(); ctx.arc(-24,-64,2.4,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(28,-64,2.4,0,Math.PI*2); ctx.fill();
  // mouth
  ctx.strokeStyle='#2c2438'; ctx.lineWidth=2; ctx.lineCap='round';
  ctx.beginPath(); ctx.arc(0,-38,8,0.2,Math.PI-0.2); ctx.stroke();
  ctx.restore();

  // STONE CANDLE on top of koala
  ctx.save();
  ctx.translate(256,300);
  // shadow on koala
  ctx.fillStyle='rgba(0,0,0,0.18)';
  ctx.beginPath(); ctx.ellipse(0,8,42,12,0,0,Math.PI*2); ctx.fill();
  // candle body
  const stone = ctx.createLinearGradient(-34,0,34,0);
  stone.addColorStop(0,'#6f6a66');
  stone.addColorStop(0.5,'#a29c94');
  stone.addColorStop(1,'#6a655f');
  ctx.fillStyle=stone;
  ctx.beginPath();
  ctx.moveTo(-32,8);
  ctx.lineTo(-28,-96);
  ctx.lineTo(28,-96);
  ctx.lineTo(32,8);
  ctx.closePath();
  ctx.fill();
  // texture speckles
  ctx.fillStyle='rgba(40,36,32,0.35)';
  for(let i=0;i<60;i++){
    const sx=(Math.random()*56)-28;
    const sy=Math.random()*100-90;
    ctx.fillRect(sx,sy,1.6,1.6);
  }
  ctx.fillStyle='rgba(255,255,255,0.12)';
  for(let i=0;i<40;i++){
    const sx=(Math.random()*56)-28;
    const sy=Math.random()*100-90;
    ctx.fillRect(sx,sy,1.4,1.4);
  }
  // wavy top
  ctx.fillStyle='#7d7771';
  ctx.beginPath();
  ctx.moveTo(-32,8);
  ctx.quadraticCurveTo(0,-2,32,8);
  ctx.lineTo(32,-2);
  ctx.quadraticCurveTo(0,10,-32,-2);
  ctx.closePath();
  ctx.fill();
  // top rim
  ctx.fillStyle='#b7b0a7';
  ctx.beginPath(); ctx.ellipse(0,-96,30,10,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#8c867f';
  ctx.beginPath(); ctx.ellipse(0,-96,22,7,0,0,Math.PI*2); ctx.fill();
  // wick
  ctx.strokeStyle='#3a342c'; ctx.lineWidth=3; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(0,-96); ctx.quadraticCurveTo(3,-108,0,-118); ctx.stroke();

  // flame
  const flick = Math.sin(now/80)*1.5;
  // glow
  const glow = ctx.createRadialGradient(0,-128,4,0,-128,60);
  glow.addColorStop(0,'rgba(255,190,90,0.6)');
  glow.addColorStop(1,'rgba(255,140,40,0)');
  ctx.fillStyle=glow;
  ctx.beginPath(); ctx.arc(0,-128,60,0,Math.PI*2); ctx.fill();
  // flame shape
  ctx.beginPath();
  ctx.moveTo(0,-168+flick);
  ctx.bezierCurveTo(14,-146, 12,-130, 0,-122);
  ctx.bezierCurveTo(-12,-130, -14,-146, 0,-168+flick);
  ctx.closePath();
  const fg=ctx.createLinearGradient(0,-168,0,-122);
  fg.addColorStop(0,'#ffd86b');
  fg.addColorStop(0.5,'#ff9a2e');
  fg.addColorStop(1,'#ff5e1a');
  ctx.fillStyle=fg; ctx.fill();
  // inner flame
  ctx.beginPath();
  ctx.moveTo(0,-152+flick*0.6);
  ctx.bezierCurveTo(7,-140, 6,-130, 0,-126);
  ctx.bezierCurveTo(-6,-130, -7,-140, 0,-152+flick*0.6);
  ctx.closePath();
  ctx.fillStyle='rgba(255,240,180,0.9)'; ctx.fill();
  ctx.restore();

  // subtle top light
  const light = ctx.createRadialGradient(256,-50,40,256,-50,420);
  light.addColorStop(0,'rgba(255,255,255,0.18)');
  light.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=light;
  ctx.fillRect(0,0,size,size);

  function tick(){
    ctx.clearRect(0,0,size,size);
    ctx.fillStyle='#dfe7ee'; ctx.fillRect(0,0,size,size);
    // redo everything in same order
    // (simplify: rebuild by calling draw again)
    rebuild();
    requestAnimationFrame(tick);
  }

  // Rebuild whole scene each frame (lightweight enough)
  let first = true;
  function rebuild(){
    const g = ctx;
    g.clearRect(0,0,size,size);
    g.fillStyle='#dfe7ee'; g.fillRect(0,0,size,size);
    // shadow behind cluster
    g.fillStyle='rgba(40,45,55,0.08)';
    g.beginPath(); g.ellipse(255,300,180,160,0,0,Math.PI*2); g.fill();
    clocks.forEach(c=>drawClock(c.x,c.y,c.r,c.h,c.hue));
    g.fillStyle='rgba(0,0,0,0.18)';
    g.beginPath(); g.ellipse(256,478,150,26,0,0,Math.PI*2); g.fill();

    // koala
    g.save(); g.translate(256,372);
    const bodyGrad = g.createLinearGradient(0,-40,0,120);
    bodyGrad.addColorStop(0,'#a58cff'); bodyGrad.addColorStop(1,'#7a5fd0');
    g.fillStyle=bodyGrad;
    g.beginPath(); g.ellipse(0,40,105,120,0,0,Math.PI*2); g.fill();
    g.fillStyle='rgba(230,222,255,0.55)';
    g.beginPath(); g.ellipse(0,70,66,74,0,0,Math.PI*2); g.fill();
    g.fillStyle='#8a6ee0';
    g.beginPath(); g.ellipse(-88,30,30,55,0.4,0,Math.PI*2); g.fill();
    g.beginPath(); g.ellipse(88,30,30,55,-0.4,0,Math.PI*2); g.fill();
    g.fillStyle='#7a5fd0';
    g.beginPath(); g.ellipse(-72,-52,34,34,0,0,Math.PI*2); g.fill();
    g.beginPath(); g.ellipse(72,-52,34,34,0,0,Math.PI*2); g.fill();
    g.fillStyle='#caa9ff';
    g.beginPath(); g.ellipse(-72,-52,20,20,0,0,Math.PI*2); g.fill();
    g.beginPath(); g.ellipse(72,-52,20,20,0,0,Math.PI*2); g.fill();
    const headGrad = g.createRadialGradient(-10,-70,10,0,-58,80);
    headGrad.addColorStop(0,'#b69dff'); headGrad.addColorStop(1,'#8368d8');
    g.fillStyle=headGrad;
    g.beginPath(); g.ellipse(0,-58,66,58,0,0,Math.PI*2); g.fill();
    g.fillStyle='#d9c8ff';
    g.beginPath(); g.ellipse(0,-42,34,26,0,0,Math.PI*2); g.fill();
    g.fillStyle='#2c2438';
    g.beginPath(); g.ellipse(0,-52,16,12,0,0,Math.PI*2); g.fill();
    g.fillStyle='#241f2e';
    g.beginPath(); g.arc(-26,-62,7,0,Math.PI*2); g.fill();
    g.beginPath(); g.arc(26,-62,7,0,Math.PI*2); g.fill();
    g.fillStyle='#fff';
    g.beginPath(); g.arc(-24,-64,2.4,0,Math.PI*2); g.fill();
    g.beginPath(); g.arc(28,-64,2.4,0,Math.PI*2); g.fill();
    g.strokeStyle='#2c2438'; g.lineWidth=2; g.lineCap='round';
    g.beginPath(); g.arc(0,-38,8,0.2,Math.PI-0.2); g.stroke();
    g.restore();

    // candle
    g.save(); g.translate(256,300);
    g.fillStyle='rgba(0,0,0,0.18)';
    g.beginPath(); g.ellipse(0,8,42,12,0,0,Math.PI*2); g.fill();
    const stone = g.createLinearGradient(-34,0,34,0);
    stone.addColorStop(0,'#6f6a66'); stone.addColorStop(0.5,'#a29c94'); stone.addColorStop(1,'#6a655f');
    g.fillStyle=stone;
    g.beginPath();
    g.moveTo(-32,8); g.lineTo(-28,-96); g.lineTo(28,-96); g.lineTo(32,8);
    g.closePath(); g.fill();
    // texture (use a stable pseudo-random via sin)
    for(let i=0;i<60;i++){
      const sx=Math.sin(i*12.9898)*43758.5453; const px=sx-Math.floor(sx);
      const sy=Math.sin(i*78.233)*12543.21; const py=sy-Math.floor(sy);
      g.fillStyle='rgba(40,36,32,0.35)';
      g.fillRect((px*56)-28, (py*100)-90,1.6,1.6);
    }
    for(let i=0;i<40;i++){
      const sx=Math.sin(i*3.7)*43758.5453; const px=sx-Math.floor(sx);
      const sy=Math.sin(i*9.1)*12543.21; const py=sy-Math.floor(sy);
      g.fillStyle='rgba(255,255,255,0.12)';
      g.fillRect((px*56)-28, (py*100)-90,1.4,1.4);
    }
    g.fillStyle='#7d7771';
    g.beginPath(); g.moveTo(-32,8); g.quadraticCurveTo(0,-2,32,8);
    g.lineTo(32,-2); g.quadraticCurveTo(0,10,-32,-2); g.closePath(); g.fill();
    g.fillStyle='#b7b0a7';
    g.beginPath(); g.ellipse(0,-96,30,10,0,0,Math.PI*2); g.fill();
    g.fillStyle='#8c867f';
    g.beginPath(); g.ellipse(0,-96,22,7,0,0,Math.PI*2); g.fill();
    g.strokeStyle='#3a342c'; g.lineWidth=3; g.lineCap='round';
    g.beginPath(); g.moveTo(0,-96); g.quadraticCurveTo(3,-108,0,-118); g.stroke();

    const flick = Math.sin(now/80)*1.5;
    const glow = g.createRadialGradient(0,-128,4,0,-128,60);
    glow.addColorStop(0,'rgba(255,190,90,0.6)');
    glow.addColorStop(1,'rgba(255,140,40,0)');
    g.fillStyle=glow;
    g.beginPath(); g.arc(0,-128,60,0,Math.PI*2); g.fill();
    g.beginPath();
    g.moveTo(0,-168+flick);
    g.bezierCurveTo(14,-146,12,-130,0,-122);
    g.bezierCurveTo(-12,-130,-14,-146,0,-168+flick);
    g.closePath();
    const fg=g.createLinearGradient(0,-168,0,-122);
    fg.addColorStop(0,'#ffd86b'); fg.addColorStop(0.5,'#ff9a2e'); fg.addColorStop(1,'#ff5e1a');
    g.fillStyle=fg; g.fill();
    g.beginPath();
    g.moveTo(0,-152+flick*0.6);
    g.bezierCurveTo(7,-140,6,-130,0,-126);
    g.bezierCurveTo(-6,-130,-7,-140,0,-152+flick*0.6);
    g.closePath();
    g.fillStyle='rgba(255,240,180,0.9)'; g.fill();
    g.restore();

    const light = g.createRadialGradient(256,-50,40,256,-50,420);
    light.addColorStop(0,'rgba(255,255,255,0.18)');
    light.addColorStop(1,'rgba(255,255,255,0)');
    g.fillStyle=light; g.fillRect(0,0,size,size);
  }

  // draw initial then animate
  requestAnimationFrame(function loop(){
    now = Date.now();
    rebuild();
    requestAnimationFrame(loop);
  });
}