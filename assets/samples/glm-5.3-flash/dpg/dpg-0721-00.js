async function render(stage) {
  stage.innerHTML = '';
  stage.style.cssText = 'position:relative;width:512px;height:512px;overflow:hidden;border-radius:8px;';
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const W = 512, H = 512, T = performance.now();
  const lilies = [
    {x: 170, y: 190, r: 62, pet: 12, ang: 0.3},
    {x: 350, y: 130, r: 44, pet: 11, ang: 1.1},
    {x: 300, y: 330, r: 55, pet: 13, ang: 2.2}
  ];

  // water base gradient (sky reflection)
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#7db8e8');
  sky.addColorStop(0.35, '#4a90c2');
  sky.addColorStop(1, '#1a5f8f');
  ctx.fillStyle = sky Lamp = sky;
  function frame(now) {
    const t = (now - T) / 1000;
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // sky reflection streaks
    ctx.save();
    ctx.globalAlpha = 0.15;
    for (let i = 0; i < 14; i++) {
      const y = (i * 41 + t * 6) % H;
      ctx.fillStyle = '#dff0ff';
      ctx.fillRect(0, y, W, 3 + (i % 3));
    }
    ctx.restore();

    // caustic shimmer
    ctx.save();
    ctx.globalAlpha = 0.08;
    for (let i = 0; i < 30; i++) {
      const x = (i * 97) % W, y = (i * 173 + t * 12) % H;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(x, y, 22, 6, 0.4 * (i % 3) - 0.4, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // lily pads behind (subtle green pads)
    const pads = [{x:120,y:260,r:34},{x:420,y:250,r:40},{x:230,y:420,r:30},{x:60,y:420,r:26},{x:450,y:60,r:24}];
    for (const p of pads) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.scale(1, 0.9);
      ctx.fillStyle = 'rgba(50,120,60,0.85)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, p.r, 0.35, Math.PI * 2 - 0.25);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(90,170,90,0.6)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    // ripples
    for (const L of lilies) {
      for (let k = 0; k < 3; k++) {
        const rp = ((t * 18 + k * 25) % 75) / 75;
        const rr = L.r * 0.9 + rp * 70;
        ctx.save();
        ctx.globalAlpha = (1 - rp) * 0.5;
        ctx.strokeStyle = '#eaf6ff';
        ctx.lineWidth = 1.5 + rp * 2;
        ctx.beginPath();
        ctx.ellipse(L.x, L.y, rr, rr * 0.45, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // waterlilies
    for (const L of lilies) {
      ctx.save();
      ctx.translate(L.x, L.y);
      // shadow on water
      ctx.fillStyle = 'rgba(10,50,80,0.3)';
      ctx.beginPath();
      ctx.ellipse(6, 10, L.r * 1.05, L.r * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      const rot = L.ang + Math.sin(t * 0.8 + L.x) * 0.03;
      ctx.rotate(rot);
      ctx.scale(1, 0.92);
      // petals: two layers
      for (const layer of [{n: L.pet, sc: 1, col: '#ffffff', sh: '#e8f0f8'}, {n: L.pet, sc: 0.62, col: '#ffffff', sh: '#f4f8fc'}]) {
        for (let i = 0; i < layer.n; i++) {
          const a = (i / layer.n) * Math.PI * 2;
          ctx.save();
          ctx.rotate(a);
          const g = ctx.createLinearGradient(0, 0, 0, -L.r * layer.sc);
          g.addColorStop(0, layer.sh);
          g.addColorStop(0.6, layer.col);
          g.addColorStop(1, '#fdfdf8');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(-L.r * 0.28 * layer.sc, -L.r * 0.5 * layer.sc,
                            -L.r * 0.16 * layer.sc, -L.r * layer.sc, 0, -L.r * layer.sc);
          ctx.bezierCurveTo(L.r * 0.16 * layer.sc, -L.r * layer.sc,
                            L.r * 0.28 * layer.sc, -L.r * 0.5 * layer.sc, 0, 0);
          ctx.fill();
          ctx.strokeStyle = 'rgba(200,215,230,0.5)';
          ctx.lineWidth = 0.7;
          ctx.stroke();
          ctx.restore();
        }
      }
      // yellow center
      const cg = ctx.createRadialGradient(-2, -3, 1, 0, 0, L.r * 0.2);
      cg.addColorStop(0, '#ffe97a');
      cg.addColorStop(0.7, '#f5c518');
      cg.addColorStop(1, '#d9a410');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(0, 0, L.r * 0.19, 0, Math.PI * 2);
      ctx.fill();
      // stamens
      ctx.fillStyle = '#ffd94d';
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * L.r * 0.13, Math.sin(a) * L.r * 0.13, L.r * 0.035, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}