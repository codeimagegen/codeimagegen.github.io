async function render(stage) {
  const size = 512;
  stage.innerHTML = '';
  stage.style.width = size + 'px';
  stage.style.height = size + 'px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.background = '#2b2b2b';

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  canvas.style.position = 'absolute';
  canvas.style.inset = '0';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  // ---------- Cork board background ----------
  function drawCorkBoard() {
    const base = ctx.createLinearGradient(0, 0, size, size);
    base.addColorStop(0, '#c9a06a');
    base.addColorStop(0.45, '#bd925a');
    base.addColorStop(1, '#a87c48');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);

    // speckle
    for (let i = 0; i < 12000; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = Math.random() * 1.8 + 0.3;
      const dark = Math.random() > 0.5;
      ctx.fillStyle = dark
        ? `rgba(70,45,22,${Math.random() * 0.25 + 0.05})`
        : `rgba(240,220,180,${Math.random() * 0.2 + 0.04})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // fibrous streaks
    for (let i = 0; i < 40; i++) {
      const y = Math.random() * size;
      const x = Math.random() * size;
      const len = Math.random() * 60 + 20;
      ctx.strokeStyle = `rgba(90,60,30,${Math.random() * 0.12 + 0.03})`;
      ctx.lineWidth = Math.random() * 1.4 + 0.3;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + len * 0.5, y + (Math.random() - 0.5) * 10, x + len, y + (Math.random() - 0.5) * 20);
      ctx.stroke();
    }

    // vignette for photographic depth
    const vg = ctx.createRadialGradient(cx, cy, size * 0.2, cx, cy, size * 0.75);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, size, size);
  }
  drawCorkBoard();

  // ---------- Spiral definition (Archimedean) ----------
  const turns = 3;
  const perTurn = 7;
  const total = turns * perTurn; // 21
  const maxR = 232;
  const minR = 18;

  function spiralPoint(theta) {
    const t = theta / (turns * Math.PI * 2);
    const r = minR + (maxR - minR) * t;
    return {
      x: cx + r * Math.cos(theta),
      y: cy + r * Math.sin(theta),
      r: r
    };
  }

  // draw spiral guide line
  (function drawSpiralLine() {
    ctx.beginPath();
    const steps = 600;
    for (let i = 0; i <= steps; i++) {
      const theta = (i / steps) * turns * Math.PI * 2;
      const p = spiralPoint(theta);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = 'rgba(60,60,60,0.85)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  })();

  // ---------- Objects: blue pins ----------
  function drawPin(x, y) {
    // shadow on board
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 5;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 5;

    const radius = 13;
    // base disc (metal rim)
    const rim = ctx.createRadialGradient(x - 4, y - 4, 1, x, y, radius);
    rim.addColorStop(0, '#8fb8e6');
    rim.addColorStop(0.5, '#2f6bb0');
    rim.addColorStop(1, '#0e3a73');
    ctx.fillStyle = rim;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // inner blue cap
    const cap = ctx.createRadialGradient(x - 4, y - 5, 1, x, y, radius * 0.62);
    cap.addColorStop(0, '#7ec0ff');
    cap.addColorStop(0.45, '#2a73d1');
    cap.addColorStop(1, '#0d3f8a');
    ctx.fillStyle = cap;
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.62, 0, Math.PI * 2);
    ctx.fill();

    // glossy highlight
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const hl = ctx.createRadialGradient(x - 4, y - 5, 0, x - 4, y - 5, radius * 0.55);
    hl.addColorStop(0, 'rgba(255,255,255,0.9)');
    hl.addColorStop(0.4, 'rgba(255,255,255,0.25)');
    hl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = hl;
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.62, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // small specular dot
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.arc(x - 4.5, y - 5, 1.6, 0, Math.PI * 2);
    ctx.fill();

    // thin rim stroke
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Place 21 pins evenly along the spiral
  const startTheta = 0;
  const endTheta = turns * Math.PI * 2;
  const gap = endTheta / (total - 1);
  for (let i = 0; i < total; i++) {
    const theta = startTheta + i * gap;
    const p = spiralPoint(theta);
    drawPin(p.x, p.y);
  }

  // subtle overall lighting overlay
  const light = ctx.createRadialGradient(size * 0.32, size * 0.28, 20, size * 0.5, size * 0.5, size * 0.85);
  light.addColorStop(0, 'rgba(255,255,240,0.12)');
  light.addColorStop(1, 'rgba(0,0,0,0.08)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, size, size);
}