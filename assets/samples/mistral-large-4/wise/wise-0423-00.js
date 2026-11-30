async function render(stage) {
  stage.innerHTML = '';
  const W = 512, H = 512;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  stage.style.cssText = 'width:512px;height:512px;position:relative;overflow:hidden;border-radius:10px;box-shadow:0 12px 32px rgba(20,40,10,0.35);';
  const canvas = document.createElement('canvas');
  canvas.width = W * dpr; canvas.height = H * dpr;
  canvas.style.cssText = 'display:block;width:512px;height:512px;';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const rnd = mulberry32(987654321);

  function shade(hex, amt){
    const n = parseInt(hex.slice(1), 16);
    const r = Math.max(0, Math.min(255, (n >> 16) + amt));
    const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    const b = Math.max(0, Math.min(255, (n & 255) + amt));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  const canFilter = typeof ctx.filter !== 'undefined';

  function stem(g, x0, y0, x1, y1, w, lean){
    const grad = g.createLinearGradient(x0, y0, x1, y1);
    grad.addColorStop(0, '#3c7a2e'); grad.addColorStop(1, '#6cae4c');
    g.strokeStyle = grad; g.lineWidth = w; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x0, y0);
    g.quadraticCurveTo((x0 + x1) / 2 + lean, (y0 + y1) / 2, x1, y1);
    g.stroke();
  }

  function leaf(g, x, y, angle, len, w){
    g.save(); g.translate(x, y); g.rotate(angle);
    const grad = g.createLinearGradient(0, 0, len, 0);
    grad.addColorStop(0, '#35702a'); grad.addColorStop(1, '#6fb356');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(len * 0.3, -w, len * 0.72, -w * 0.9, len, 0);
    g.bezierCurveTo(len * 0.72, w * 0.7, len * 0.3, w * 0.6, 0, 0);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(25,60,20,0.45)'; g.lineWidth = 0.7;
    g.beginPath(); g.moveTo(3, 0); g.quadraticCurveTo(len * 0.5, 0.5, len - 3, 0); g.stroke();
    g.restore();
  }

  function cloud(g, x, y, s){
    g.save();
    if (canFilter) g.filter = 'blur(3px)';
    g.fillStyle = 'rgba(255,255,255,0.9)';
    const p = [[0,0,24],[20,-9,18],[-22,-7,16],[6,-15,15],[38,3,13],[-38,5,12],[14,6,15]];
    for (const q of p){
      g.beginPath(); g.ellipse(x + q[0]*s, y + q[1]*s, q[2]*s, q[2]*s*0.6, 0, 0, Math.PI*2); g.fill();
    }
    g.restore();
  }

  function tree(g, x, baseY, s){
    g.save(); g.translate(x, baseY); g.scale(s, s);
    g.fillStyle = '#7a5a38';
    g.fillRect(-4, -46, 8, 48);
    g.save();
    if (canFilter) g.filter = 'blur(1.5px)';
    const cols = ['#4e8a4f','#5f9e5b','#437c44','#6fae62'];
    for (let i = 0; i < 7; i++){
      const a = i / 7 * Math.PI * 2;
      const r = 15 + ((i * 7) % 13);
      g.fillStyle = cols[i % 4];
      g.beginPath(); g.arc(Math.cos(a) * 18 - 2, -58 + Math.sin(a) * 12, r, 0, Math.PI * 2); g.fill();
    }
    g.restore();
    g.fillStyle = '#5f9e5b';
    g.beginPath(); g.arc(-4, -62, 20, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  function sunflower(g, bx, by, hx, hy, r){
    stem(g, bx, by, hx, hy, 5.5, -16);
    leaf(g, bx - 3, by - 64, 3.6, 36, 9);
    leaf(g, bx + 4, by - 118, -0.65, 40, 10);
    leaf(g, bx, by - 176, 3.8, 30, 8);
    for (let layer = 0; layer < 2; layer++){
      const n = 19;
      for (let i = 0; i < n; i++){
        const a = i / n * Math.PI * 2 + layer * 0.165;
        g.save(); g.translate(hx, hy); g.rotate(a);
        const grad = g.createLinearGradient(0, -r * 0.3, 0, -r * 1.2);
        grad.addColorStop(0, '#f39c12'); grad.addColorStop(1, '#ffd94d');
        g.fillStyle = grad;
        g.strokeStyle = 'rgba(180,100,10,0.45)'; g.lineWidth = 0.7;
        g.beginPath();
        g.moveTo(0, -r * 0.3);
        g.bezierCurveTo(r * 0.15, -r * 0.6, r * 0.13, -r * 0.98, 0, -r * 1.18);
        g.bezierCurveTo(-r * 0.13, -r * 0.98, -r * 0.15, -r * 0.6, 0, -r * 0.3);
        g.closePath(); g.fill(); g.stroke();
        g.restore();
      }
    }
    const cg = g.createRadialGradient(hx - r * 0.12, hy - r * 0.12, 2, hx, hy, r * 0.48);
    cg.addColorStop(0, '#8a5a26'); cg.addColorStop(0.65, '#5d3a17'); cg.addColorStop(1, '#3a2410');
    g.fillStyle = cg;
    g.beginPath(); g.arc(hx, hy, r * 0.48, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 70; i++){
      const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * r * 0.4;
      g.fillStyle = rnd() < 0.5 ? 'rgba(25,15,6,0.6)' : 'rgba(255,214,140,0.4)';
      g.beginPath(); g.arc(hx + Math.cos(a) * rr, hy + Math.sin(a) * rr, 1.15, 0, Math.PI * 2); g.fill();
    }
  }

  function daisy(g, bx, by, hx, hy, r){
    stem(g, bx, by, hx, hy, 2.2, 7);
    leaf(g, bx, by - 26, 3.6, 16, 4.5);
    leaf(g, bx + 1, by - 42, -0.7, 15, 4);
    const n = 14;
    for (let i = 0; i < n; i++){
      const a = i / n * Math.PI * 2;
      g.save(); g.translate(hx, hy); g.rotate(a);
      const pg = g.createLinearGradient(0, -r * 0.2, 0, -r * 1.05);
      pg.addColorStop(0, '#ffffff'); pg.addColorStop(1, '#eef0e4');
      g.fillStyle = pg;
      g.beginPath(); g.ellipse(0, -r * 0.6, r * 0.16, r * 0.48, 0, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    const cg = g.createRadialGradient(hx - 1, hy - 1, 0.5, hx, hy, r * 0.36);
    cg.addColorStop(0, '#ffec8a'); cg.addColorStop(1, '#eda91f');
    g.fillStyle = cg;
    g.beginPath(); g.arc(hx, hy, r * 0.36, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(190,130,20,0.7)';
    for (let i = 0; i < 9; i++){
      const a = i / 9 * Math.PI * 2;
      g.beginPath(); g.arc(hx + Math.cos(a) * r * 0.2, hy + Math.sin(a) * r * 0.2, 0.7, 0, Math.PI * 2); g.fill();
    }
  }

  function tulipPetal(g, w, h, rot, cTop, cBot, dark){
    g.save(); g.rotate(rot);
    const grad = g.createLinearGradient(0, 0, 0, -h);
    grad.addColorStop(0, dark ? shade(cBot, -22) : cBot);
    grad.addColorStop(1, cTop);
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(-w * 0.58, -h * 0.32, -w * 0.5, -h * 0.82, 0, -h);
    g.bezierCurveTo(w * 0.5, -h * 0.82, w * 0.58, -h * 0.32, 0, 0);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(60,20,20,0.18)'; g.lineWidth = 0.8; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 1.1;
    g.beginPath(); g.moveTo(-w * 0.16, -h * 0.18); g.quadraticCurveTo(-w * 0.3, -h * 0.55, -w * 0.04, -h * 0.86); g.stroke();
    g.restore();
  }

  function tulip(g, bx, by, hx, hy, h, cTop, cBot){
    stem(g, bx, by, hx, hy, 3.2, 9);
    leaf(g, bx - 1, by - 46, 3.45, 42, 7);
    leaf(g, bx + 2, by - 96, -0.55, 48, 8);
    leaf(g, bx, by - 150, 3.25, 34, 6);
    const w = h * 0.62;
    g.save(); g.translate(hx, hy);
    tulipPetal(g, w, h, -0.32, cTop, cBot, true);
    tulipPetal(g, w, h, 0.32, cTop, cBot, true);
    tulipPetal(g, w, h, 0.0, shade(cTop, 16), cTop, false);
    g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(-w * 0.42, -h * 0.86); g.quadraticCurveTo(0, -h * 1.04, w * 0.42, -h * 0.86); g.stroke();
    g.restore();
  }

  function poppy(g, bx, by, hx, hy, r){
    stem(g, bx, by, hx, hy, 1.8, 12);
    g.strokeStyle = 'rgba(230,240,220,0.5)'; g.lineWidth = 0.5;
    for (let i = 0; i < 8; i++){
      const t = rnd();
      const x = bx + (hx - bx) * t, y = by + (hy - by) * t;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3 + rnd() * 3, y - 2); g.stroke();
    }
    leaf(g, bx, by - 36, 3.55, 20, 5);
    for (let i = 0; i < 4; i++){
      const a = 0.5 + i * Math.PI / 2;
      g.save(); g.translate(hx, hy); g.rotate(a);
      const grad = g.createRadialGradient(0, 0, 2, 0, 0, r * 1.1);
      grad.addColorStop(0, '#b32636'); grad.addColorStop(0.55, '#e5484d'); grad.addColorStop(1, '#f4808a');
      g.fillStyle = grad;
      g.beginPath(); g.ellipse(r * 0.5, 0, r * 0.72, r * 0.5, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(120,20,30,0.3)'; g.lineWidth = 0.8; g.stroke();
      g.restore();
    }
    g.fillStyle = '#33202a';
    g.beginPath(); g.arc(hx, hy, r * 0.24, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 12; i++){
      const a = i / 12 * Math.PI * 2;
      g.strokeStyle = 'rgba(40,25,32,0.9)'; g.lineWidth = 0.7;
      g.beginPath();
      g.moveTo(hx + Math.cos(a) * r * 0.2, hy + Math.sin(a) * r * 0.2);
      g.lineTo(hx + Math.cos(a) * r * 0.34, hy + Math.sin(a) * r * 0.34);
      g.stroke();
      g.fillStyle = '#f5d76e';
      g.beginPath(); g.arc(hx + Math.cos(a) * r * 0.36, hy + Math.sin(a) * r * 0.36, 1.1, 0, Math.PI * 2); g.fill();
    }
  }

  function lavenderClump(g, bx, by, topY){
    for (let i = 0; i < 5; i++){
      const hx = bx + (i - 2) * 10 + (rnd() - 0.5) * 6;
      const hy = topY + rnd() * 30;
      stem(g, bx, by, hx, hy, 1.5, 5);
      const len = 52 + rnd() * 26;
      const n = 12;
      for (let j = 0; j < n; j++){
        const t = j / n;
        const y = hy + 4 + t * len;
        const off = (j % 2 === 0 ? 1 : -1) * (2.4 + (1 - t) * 2.6);
        const s = 1.3 + (1 - t) * 1.7;
        g.fillStyle = ['#8f6fd8', '#7b5cc9', '#a58ae6', '#9a7fe0'][(rnd() * 4) | 0];
        g.beginPath();
        g.ellipse(hx + off, y, s * 0.8, s * 1.5, off > 0 ? 0.3 : -0.3, 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = '#c0a8f2';
      g.beginPath(); g.ellipse(hx, hy + 1, 2.2, 4.5, 0, 0, Math.PI * 2); g.fill();
      leaf(g, hx - 2, by - (by - hy) * 0.5, 3.7, 22, 4);
    }
  }

  function peony(g, x, y, r){
    const rings = [
      { n: 10, rad: 1.0, col: '#f6a8c8' },
      { n: 8, rad: 0.72, col: '#f48fb5' },
      { n: 6, rad: 0.45, col: '#f06fa4' }
    ];
    for (const ring of rings){
      for (let i = 0; i < ring.n; i++){
        const a = i / ring.n * Math.PI * 2 + rnd() * 0.3;
        g.save(); g.translate(x, y); g.rotate(a);
        g.fillStyle = ring.col;
        g.strokeStyle = 'rgba(200,80,130,0.35)'; g.lineWidth = 0.8;
        g.beginPath();
        g.ellipse(ring.rad * r * 0.55, 0, ring.rad * r * 0.5, ring.rad * r * 0.34, 0, 0, Math.PI * 2);
        g.fill(); g.stroke();
        g.restore();
      }
    }
    for (let i = 0; i < 14; i++){
      const a = rnd() * Math.PI * 2, rr = rnd() * r * 0.2;
      g.fillStyle = '#ffd76e';
      g.beginPath(); g.arc(x + Math.cos(a) * rr, y + Math.sin(a) * rr, 1.6, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#f8a5c8';
    g.beginPath(); g.arc(x, y, r * 0.16, 0, Math.PI * 2); g.fill();
  }

  function tuft(g, x, y, n, dark){
    for (let i = 0; i < n; i++){
      const a = -Math.PI / 2 + (i / (n - 1) - 0.5) * 1.7;
      const len = 26 + rnd() * 32;
      g.strokeStyle = dark ? '#2f5d26' : (rnd() < 0.5 ? '#3f7a30' : '#4c8f3f');
      g.lineWidth = 2.2; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x, y);
      g.quadraticCurveTo(x + Math.cos(a) * len * 0.5, y + Math.sin(a) * len * 0.7, x + Math.cos(a) * len, y + Math.sin(a) * len);
      g.stroke();
    }
  }

  function buildStatic(){
    const c = document.createElement('canvas');
    c.width = W * dpr; c.height = H * dpr;
    const g = c.getContext('2d');
    g.scale(dpr, dpr);

    let sky = g.createLinearGradient(0, 0, 0, 330);
    sky.addColorStop(0, '#5fb6ef');
    sky.addColorStop(0.5, '#9fd4f6');
    sky.addColorStop(0.82, '#dff0e6');
    sky.addColorStop(1, '#fdf0c4');
    g.fillStyle = sky; g.fillRect(0, 0, W, 340);

    let glow = g.createRadialGradient(408, 72, 4, 408, 72, 150);
    glow.addColorStop(0, 'rgba(255,250,220,0.95)');
    glow.addColorStop(0.25, 'rgba(255,240,180,0.55)');
    glow.addColorStop(1, 'rgba(255,240,180,0)');
    g.fillStyle = glow; g.fillRect(250, 0, 262, 240);

    let core = g.createRadialGradient(404, 68, 2, 408, 72, 32);
    core.addColorStop(0, '#fffef8'); core.addColorStop(0.7, '#fff3c0'); core.addColorStop(1, '#ffe49a');
    g.fillStyle = core;
    g.beginPath(); g.arc(408, 72, 32, 0, Math.PI * 2); g.fill();

    cloud(g, 95, 64, 1.05);
    cloud(g, 235, 108, 0.8);
    cloud(g, 350, 42, 0.62);
    cloud(g, 40, 132, 0.55);

    g.fillStyle = '#c2e2b0';
    g.beginPath();
    g.moveTo(0, 322);
    g.bezierCurveTo(90, 272, 180, 266, 265, 296);
    g.bezierCurveTo(350