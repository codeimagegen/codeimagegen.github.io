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

  const flowers = [];
  for (let i = 0; i < 18; i++) {
    flowers.push({
      x: 40 + Math.random() * (w - 80),
      y: h * 0.65 + Math.random() * 80,
      stemH: 60 + Math.random() * 50,
      color: `hsl(${30 + Math.random() * 80}, 80%, 55%)`,
      petal: 6 + Math.random() * 8,
      sway: Math.random() * Math.PI * 2
    });
  }

  const butterflies = [];
  const colors = ['#ff6b6b','#ffd93d','#6bcB77','#4d96ff','#a56bff'];
  for (let i = 0; i < 9; i++) {
    butterflies.push({
      x: Math.random() * w,
      y: 80 + Math.random() * 180,
      vx: (Math.random() - 0.5) * 1.2,
      vy: (Math.random() - 0.5) * 0.8,
      size: 8 + Math.random() * 6,
      color: colors[i % colors.length],
      wingPhase: Math.random() * Math.PI * 2,
      target: Math.floor(Math.random() * flowers.length)
    });
  }

  let t = 0;
  function drawSky() {
    const g = ctx.createLinearGradient(0,0,0,h*0.6);
    g.addColorStop(0,'#87CEEB');
    g.addColorStop(1,'#eaf6ff');
    ctx.fillStyle = g;
    ctx.fillRect(0,0,w,h*0.6);
    // sun
    ctx.beginPath();
    ctx.arc(w-80,80,35,0,Math.PI*2);
    ctx.fillStyle = 'rgba(255,240,180,0.9)';
    ctx.fill();
  }

  function drawGround() {
    ctx.fillStyle = '#3a7d32';
    ctx.fillRect(0,h*0.62,w,h*0.38);
    // grass blades
    ctx.strokeStyle = 'rgba(0,80,0,0.15)';
    ctx.lineWidth = 1;
    for(let i=0;i<400;i++){
      const x = (i*137)%w;
      const y = h*0.62 + Math.random()*h*0.38;
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.lineTo(x + Math.sin(t*0.001 + i)*3, y- Math.random()*12);
      ctx.stroke();
    }
  }

  function drawFlower(f){
    const sway = Math.sin(t*0.002 + f.sway) * 4;
    ctx.save();
    ctx.translate(f.x + sway, f.y);
    // stem
    ctx.strokeStyle = '#2e7d32';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.quadraticCurveTo(sway*0.3,-f.stemH*0.3,0,-f.stemH);
    ctx.stroke();
    // leaves
    ctx.fillStyle = '#4caf50';
    ctx.beginPath();
    ctx.ellipse(-6,-f.stemH*0.6,10,5, -0.5,0,Math.PI*2);
    ctx.fill();
    // center
    ctx.fillStyle = '#ffeb3b';
    ctx.beginPath();
    ctx.arc(0,-f.stemH, f.petal*0.35,0,Math.PI*2);
    ctx.fill();
    // petals
    ctx.fillStyle = f.color;
    for(let i=0;i<8;i++){
      const ang = i*Math.PI/4 + Math.sin(t*0.003 + i)*0.1;
      ctx.save();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(0,-f.stemH - f.petal, f.petal*0.6, f.petal,0,0,Math.PI*2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawButterfly(b){
    const wingFlap = Math.sin(t*0.02 + b.wingPhase)*0.6 + 0.4;
    ctx.save();
    ctx.translate(b.x,b.y);
    // body
    ctx.fillStyle = '#333';
    ctx.fillRect(-1,-b.size*1.2,2,b.size*2.4);
    // head
    ctx.beginPath();
    ctx.arc(0,-b.size*1.4,3,0,Math.PI*2);
    ctx.fillStyle = '#111';
    ctx.fill();
    // wings
    const wingW = b.size*2.2;
    const wingH = b.size*1.4*wingFlap;
    const grad = ctx.createRadialGradient(0,0,0,0,0,wingW);
    grad.addColorStop(0,b.color);
    grad.addColorStop(1,'#ffffff88');
    ctx.fillStyle = grad;
    // top left
    ctx.save();
    ctx.scale(-1,1);
    drawWing(wingW,wingH);
    ctx.restore();
    // top right
    drawWing(wingW,wingH);
    // bottom
    ctx.save();
    ctx.translate(0,b.size*0.8);
    ctx.scale(-1,1);
    drawWing(wingW,wingH*0.9);
    ctx.restore();
    ctx.translate(0,b.size*0.8);
    drawWing(wingW,wingH*0.9);
    ctx.restore();

    function drawWing(w,h){
      ctx.beginPath();
      ctx.ellipse(0,0,w,h,0,0,Math.PI*2);
      ctx.fill();
      ctx.strokeStyle='rgba(0,0,0,0.15)';
      ctx.lineWidth=1;
      ctx.beginPath();
      ctx.ellipse(0,0,w*0.7,h*0.6,0,0,Math.PI*2);
      ctx.stroke();
    }
  }

  function update(){
    t++;
    for(const b of butterflies){
      const f = flowers[b.target];
      const dx = f.x - b.x;
      const dy = (f.y - f.stemH - 10) - b.y;
      const dist = Math.hypot(dx,dy);
      if(dist < 25 || Math.random()<0.01){
        b.target = Math.floor(Math.random()*flowers.length);
      }
      b.vx += dx*0.0003;
      b.vy += dy*0.0003;
      b.vx *= 0.98;
      b.vy *= 0.98;
      b.x += b.vx;
      b.y += b.vy;
      if(b.x<10||b.x>w-10) b.vx*=-1;
      if(b.y<30||b.y>h*0.55) b.vy*=-1;
    }
  }

  function frame(){
    ctx.clearRect(0,0,w,h);
    drawSky();
    drawGround();
    for(const f of flowers) drawFlower(f);
    update();
    for(const b of butterflies) drawButterfly(b);
    requestAnimationFrame(frame);
  }
  frame();
}