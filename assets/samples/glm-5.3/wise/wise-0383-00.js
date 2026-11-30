async function render(stage) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  canvas.style.cssText = 'width:512px;height:512px;';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Background: soft dark gradient
  const bg = ctx.createRadialGradient(256, 256, 50, 256, 256, 380);
  bg.addColorStop(0, '#2a3440');
  bg.addColorStop(1, '#11161c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  const cx = 256;

  // --- Trachea ---
  function drawTrachea() {
    ctx.save();
    // body of trachea
    const grad = ctx.createLinearGradient(cx - 18, 0, cx + 18, 0);
    grad.addColorStop(0, '#a9b4bd');
    grad.addColorStop(0.4, '#e3e9ee');
    grad.addColorStop(1, '#8d99a3');
    ctx.fillStyle = grad;
    ctx.fillRect(cx - 16, 40, 32, 190);
    // rounded top (larynx hint)
    ctx.beginPath();
    ctx.ellipse(cx, 44, 16, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    // cartilage rings
    ctx.strokeStyle = 'rgba(120,135,148,0.85)';
    ctx.lineWidth = 3;
    for (let y = 58; y < 225; y += 17) {
      ctx.beginPath();
      ctx.moveTo(cx - 16, y);
      ctx.quadraticCurveTo(cx, y + 5, cx + 16, y);
      ctx.stroke();
    }
    // highlight
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(cx - 11, 46, 5, 180);
    ctx.restore();
  }

  // --- Lung shape path (side: -1 left / +1 right) ---
  function lungPath(side) {
    const p = new Path2D();
    const ox = cx + side * 40;
    // right lung (side=+1) has 3 lobes; left (side=-1) 2 lobes, slightly smaller
    const s = side === 1 ? 1 : 0.92;
    p.moveTo(ox, 200);
    // outer curve down
    p.bezierCurveTo(ox + side * 120 * s, 205, ox + side * 130 * s, 330, ox + side * 100 * s, 415);
    // bottom
    p.bezierCurveTo(ox + side * 60, 455, ox + side * 10, 452, ox - side * 5, 440);
    // inner edge back up (cardiac notch on left)
    p.bezierCurveTo(ox - side * 30, 420, ox - side * 45, 380, ox - side * 38, 300);
    p.bezierCurveTo(ox - side * 42, 250, ox - side * 40, 215, ox, 200);
    p.closePath();
    return p;
  }

  function drawLung(side) {
    const path = lungPath(side);
    // shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 25;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = '#b34a4a';
    ctx.fill(path);
    ctx.restore();

    // clip and paint realistic gradient + texture
    ctx.save();
    ctx.clip(path);

    const bb = { x: cx + side * 40 - (side === 1 ? 140 : 130), y: 195, w: 280, h: 265 };
    const g = ctx.createLinearGradient(bb.x, bb.y, bb.x + bb.w, bb.y + bb.h);
    if (side === 1) {
      g.addColorStop(0, '#e08a8a');
      g.addColorStop(0.5, '#c96060');
      g.addColorStop(1, '#9e3f42');
    } else {
      g.addColorStop(0, '#d97e7e');
      g.addColorStop(0.5, '#c05555');
      g.addColorStop(1, '#93383c');
    }
    ctx.fillStyle = g;
    ctx.fillRect(bb.x - 20, bb.y - 20, bb.w + 40, bb.h + 40);

    // lobe fissures
    ctx.strokeStyle = 'rgba(110,40,44,0.7)';
    ctx.lineWidth = 4;
    const ox = cx + side * 40;
    // horizontal fissure
    ctx.beginPath();
    ctx.moveTo(ox + side * 95, 295);
    ctx.quadraticCurveTo(ox + side * 40, 315, ox - side * 20, 300);
    ctx.stroke();
    // oblique fissure
    ctx.beginPath();
    ctx.moveTo(ox + side * 40, 330);
    ctx.quadraticCurveTo(ox + side * 30, 385, ox - side * 10, 435);
    ctx.stroke();

    // organ texture: alveoli-like mottling
    for (let i = 0; i < 900; i++) {
      const x = bb.x - 10 + Math.random() * (bb.w + 20);
      const y = bb.y + Math.random() * (bb.h + 20);
      const r = 1 + Math.random() * 3.5;
      const a = 0.04 + Math.random() * 0.10;
      ctx.fillStyle = Math.random() < 0.5
        ? `rgba(255,190,190,${a})`
        : `rgba(90,30,35,${a})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // blood vessels (branching lines)
    ctx.lineCap = 'round';
    function vessel(x, y, ang, len, w, depth) {
      if (depth === 0 || len < 5) return;
      const x2 = x + Math.cos(ang) * len;
      const y2 = y + Math.sin(ang) * len;
      ctx.strokeStyle = `rgba(140,45,55,${0.25 + depth * 0.1})`;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      vessel(x2, y2, ang + side * (0.3 + Math.random() * 0.5), len * 0.65, w * 0.6, depth - 1);
      vessel(x2, y2, ang - side * (0.2 + Math.random() * 0.5), len * 0.7, w * 0.6, depth - 1);
    }
    vessel(ox + side * 30, 215, side * 1.2, 55, 7, 5);
    vessel(ox + side * 20, 260, side * 0.9, 60, 6, 5);
    vessel(ox + side * 15, 320, side * 1.3, 45, 5, 4);

    // glossy highlight
    const hl = ctx.createRadialGradient(ox + side * 40, 250, 10, ox + side * 40, 250, 160);
    hl.addColorStop(0, 'rgba(255,230,230,0.25)');
    hl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = hl;
    ctx.fillRect(bb.x - 20, bb.y - 20, bb.w + 40, bb.h + 40);

    ctx.restore();

    // outline
    ctx.save();
    ctx.strokeStyle = 'rgba(80,25,30,0.6)';
    ctx.lineWidth = 2.5;
    ctx.stroke(path);
    ctx.restore();
  }

  drawLung(-1);
  drawLung(1);
  drawTrachea();

  // --- Bronchi inside trachea bifurcation ---
  ctx.save();
  ctx.lineCap = 'round';
  function bronchus(x, y, ang, len, w, depth) {
    if (depth === 0 || len < 4) return;
    const x2 = x + Math.cos(ang) * len;
    const y2 = y + Math.sin(ang) * len;
    const g = ctx.createLinearGradient(x - w, y, x + w, y);
    g.addColorStop(0, '#9aa6b0');
    g.addColorStop(0.5, '#e8edf2');
    g.addColorStop(1, '#8b97a1');
    ctx.strokeStyle = g;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    bronchus(x2, y2, ang + 0.45 + Math.random() * 0.3, len * 0.62, w * 0.6, depth - 1);
    bronchus(x2, y2, ang - 0.35 - Math.random() * 0.3, len * 0.66, w * 0.6, depth - 1);
  }
  bronchus(cx, 228, -0.6, 40, 13, 5);
  bronchus(cx, 228, 0.6, 42, 13, 5);
  ctx.restore();

  // --- Heart shadow (between lungs, subtle) ---
  ctx.save();
  ctx.globalAlpha = 0.28;
  const hg = ctx.createRadialGradient(cx + 12, 330, 5, cx + 12, 330, 75);
  hg.addColorStop(0, '#7a2e33');
  hg.addColorStop(1, 'rgba(122,46,51,0)');
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.ellipse(cx + 12, 330, 62, 78, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // subtle vignette
  const vg = ctx.createRadialGradient(256, 256, 200, 256, 256, 360);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 512, 512);
}