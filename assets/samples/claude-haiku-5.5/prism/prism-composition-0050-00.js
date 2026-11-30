async function render(stage) {
  stage.innerHTML = "";
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = "block";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  // Deterministic random so the scene is stable across renders
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ---------- Sky ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, "#7fa6d2");
  sky.addColorStop(0.6, "#bfd6e9");
  sky.addColorStop(1, "#f3f6f8");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // ---------- Clouds ----------
  function cloud(cx, cy, scale) {
    for (let i = 0; i < 9; i++) {
      const ox = (rnd() - 0.5) * 90 * scale;
      const oy = (rnd() - 0.5) * 14 * scale;
      const rx = (18 + rnd() * 22) * scale;
      const ry = (7 + rnd() * 7) * scale;
      ctx.fillStyle = "rgba(170,182,196,0.35)";
      ctx.beginPath();
      ctx.ellipse(cx + ox, cy + oy + 4 * scale, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.beginPath();
      ctx.ellipse(cx + ox, cy + oy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  cloud(90, 60, 1.0);
  cloud(300, 40, 1.2);
  cloud(420, 110, 0.8);
  cloud(190, 120, 0.7);
  cloud(40, 150, 0.6);

  // ---------- Distant snowy hills ----------
  function hill(color, baseY, amp, phase) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 300);
    for (let x = 0; x <= 512; x += 16) {
      const y = baseY - Math.sin(x * 0.02 + phase) * amp - Math.sin(x * 0.05 + phase * 2) * amp * 0.4;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(512, 300);
    ctx.closePath();
    ctx.fill();
  }
  hill("#b9c7d4", 252, 14, 0.5);
  hill("#d6e0e9", 262, 9, 2.1);

  // ---------- Ground snow ----------
  const ground = ctx.createLinearGradient(0, 275, 0, 512);
  ground.addColorStop(0, "#f1f5f8");
  ground.addColorStop(1, "#dce6ee");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 270, 512, 242);

  // ---------- Leafless trees ----------
  function branch(x, y, len, angle, depth, width) {
    const x2 = x + Math.cos(angle) * len;
    const y2 = y + Math.sin(angle) * len;
    ctx.strokeStyle = depth > 3 ? "#4a3a30" : "#3a2c24";
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    if (depth <= 0 || len < 4) return;
    const n = depth > 2 ? 2 + Math.floor(rnd() * 2) : 2;
    for (let i = 0; i < n; i++) {
      const a = angle + (rnd() - 0.5) * 1.1;
      branch(x2, y2, len * (0.62 + rnd() * 0.18), a, depth - 1, Math.max(0.6, width * 0.66));
    }
  }
  function tree(x, baseY, height, depth) {
    branch(x, baseY, height * 0.3, -Math.PI / 2 + (rnd() - 0.5) * 0.1, depth, 6);
    // Light snow on the lower branches of the trunk
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.beginPath();
    ctx.ellipse(x, baseY + 2, 6, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  tree(30, 300, 170, 6);
  tree(68, 300, 120, 5);
  tree(470, 300, 180, 6);
  tree(502, 300, 130, 5);
  tree(110, 292, 90, 4);
  tree(405, 292, 100, 4);

  // ---------- Farmhouse ----------
  // Chimneys (drawn before roof so roof overlaps their bases)
  function chimney(x, top, bottom, w) {
    brickWall(x, top, w, bottom - top, 7, 4);
    ctx.fillStyle = "#3a3a42";
    ctx.fillRect(x - 2, top - 3, w + 4, 4);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(x - 4, top - 3);
    ctx.lineTo(x + w + 4, top - 3);
    ctx.lineTo(x + w + 4, top - 7);
    ctx.lineTo(x - 4, top - 7);
    ctx.closePath();
    ctx.fill();
  }

  function brickWall(x, y, w, h, bw, bh) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.fillStyle = "#9a9187"; // mortar
    ctx.fillRect(x, y, w, h);
    const rows = Math.ceil(h / bh) + 1;
    for (let r = 0; r < rows; r++) {
      const ry = y + r * bh;
      const off = (r % 2) * (bw / 2);
      for (let cx = x - bw + off; cx < x + w + bw; cx += bw) {
        const hue = 10 + rnd() * 8;
        const sat = 40 + rnd() * 18;
        const light = 28 + rnd() * 12;
        ctx.fillStyle = `hsl(${hue}, ${sat}%, ${light}%)`;
        ctx.fillRect(cx + 1, ry + 1, bw - 2, bh - 2);
        // subtle highlight on top edge
        ctx.fillStyle = "rgba(255,220,200,0.08)";
        ctx.fillRect(cx + 1, ry + 1, bw - 2, 1);
      }
    }
    ctx.restore();
  }

  // Chimneys
  chimney(178, 118, 166, 22);
  chimney(282, 108, 156, 22);

  // House body (brick)
  brickWall(136, 205, 200, 97, 12, 6);

  // Shadow beneath eaves
  ctx.fillStyle = "rgba(40,40,60,0.25)";
  ctx.fillRect(136, 205, 200, 4);

  // Roof
  const L = { x: 120, y: 206 };
  const A = { x: 236, y: 128 };
  const R = { x: 352, y: 206 };
  ctx.fillStyle = "#3b3c46";
  ctx.beginPath();
  ctx.moveTo(L.x, L.y);
  ctx.lineTo(A.x, A.y);
  ctx.lineTo(R.x, R.y);
  ctx.closePath();
  ctx.fill();

  // Roof shingle lines
  ctx.strokeStyle = "rgba(0,0,0,0.25)";
  ctx.lineWidth = 1;
  for (let i = 1; i < 9; i++) {
    const t = i / 9;
    const y = L.y + (A.y - L.y) * t * 0 ; // placeholder for clarity
    const yy = L.y - (L.y - A.y) * t;
    ctx.beginPath();
    ctx.moveTo(L.x + (A.x - L.x) * t, yy + 2);
    ctx.lineTo(R.x - (R.x - A.x) * t, R.y - (R.y - yy) * 0 - (R.y - A.y) * t + 0);
    ctx.stroke();
  }

  // Snow on roof: thick white bands along the slopes and ridge
  ctx.strokeStyle = "#ffffff";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(L.x + 4, L.y - 4);
  ctx.lineTo(A.x, A.y + 2);
  ctx.lineTo(R.x - 4, R.y - 4);
  ctx.stroke();
  ctx.fillStyle = "#f7fbff";
  ctx.beginPath();
  ctx.moveTo(L.x - 6, L.y - 1);
  ctx.lineTo(A.x, A.y - 6);
  ctx.lineTo(R.x + 6, R.y - 1);
  ctx.lineTo(R.x + 6, R.y + 4);
  ctx.lineTo(L.x - 6, L.y + 4);
  ctx.closePath();
  ctx.fill();

  // Snow drips at the eave
  ctx.fillStyle = "#ffffff";
  for (let x = 128; x < 350; x += 9) {
    const d = 3 + rnd() * 4;
    ctx.beginPath();
    ctx.ellipse(x, 207, 4, d, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Windows with warm glow
  function window_(x, y, w, h) {
    ctx.fillStyle = "#2c2a2a";
    ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, "#ffe7a6");
    g.addColorStop(1, "#e8a953");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#f2f2f2";
    ctx.fillRect(x + w / 2 - 1, y, 2, h);
    ctx.fillRect(x, y + h / 2 - 1, w, 2);
    // sill and snow
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x - 6, y + h + 3, w + 12, 4);
    ctx.fillStyle = "rgba(0,0,0,0.15)";
    ctx.fillRect(x - 6, y + h + 7, w + 12, 2);
  }
  window_(158, 226, 30, 38);
  window_(276, 226, 30, 38);

  // Door
  ctx.fillStyle = "#2e4636";
  ctx.fillRect(214, 232, 34, 70);
  ctx.fillStyle = "#1d2e22";
  ctx.fillRect(214, 232, 34, 3);
  ctx.fillStyle = "#d9c27a";
  ctx.beginPath();
  ctx.arc(242, 269, 1.8, 0, Math.PI * 2);
  ctx.fill();
  // Snow over door
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(231, 230, 20, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // ---------- Wooden fence ----------
  const fenceTop = 302;
  const fenceBottom = 342;
  // Rails
  ctx.fillStyle = "#6b4a36";
  ctx.fillRect(0, fenceTop + 10, 512, 4);
  ctx.fillRect(0, fenceTop + 24, 512, 4);
  // Snow on rails
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, fenceTop + 8, 512, 2);
  ctx.fillRect(0, fenceTop + 22, 512, 2);
  // Posts
  for (let x = -4; x < 520; x += 30) {
    const shade = 80 + Math.floor(rnd() * 20);
    ctx.fillStyle = `rgb(${shade + 20}, ${shade - 10}, ${shade - 30})`;
    ctx.fillRect(x, fenceTop, 6, fenceBottom - fenceTop);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(x + 3, fenceTop + 1, 4, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // plank grain
    ctx.strokeStyle = "rgba(0,0,0,0.15)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(x + 2, fenceTop + 4);
    ctx.lineTo(x + 2, fenceBottom - 2);
    ctx.stroke();
  }
  // Snow shadow along the base of fence
  ctx.fillStyle = "rgba(120,140,160,0.25)";
  ctx.fillRect(0, fenceBottom, 512, 3);

  // ---------- Frozen waterway ----------
  const riverTopLeft = 372;
  const riverTopRight = 392;
  const ice = ctx.createLinearGradient(0, 360, 0, 512);
  ice.addColorStop(0, "#c6d8e5");
  ice.addColorStop(0.5, "#a9c2d4");
  ice.addColorStop(1, "#7f9bb3");
  ctx.fillStyle = ice;
  ctx.beginPath();
  ctx.moveTo(0, riverTopLeft);
  ctx.bezierCurveTo(140, 360, 300, 404, 512, riverTopRight);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Reflections of trees and house (faint, mirrored)
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = "#2e2a2a";
  ctx.fillRect(160, 380, 150, 22);
  ctx.fillRect(40, 384, 6, 40);
  ctx.fillRect(470, 388, 6, 36);
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = "#ffd98a";
  ctx.fillRect(168, 386, 12, 8);
  ctx.fillRect(284, 386, 12, 8);
  ctx.restore();

  // Ice streaks and sheen
  for (let i = 0; i < 70; i++) {
    const y = 380 + rnd() * 130;
    const x = rnd() * 512;
    const len = 20 + rnd() * 80;
    ctx.strokeStyle = `rgba(255,255,255,${0.1 + rnd() * 0.25})`;
    ctx.lineWidth = 0.6 + rnd() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (rnd() - 0.5) * 2);
    ctx.stroke();
  }

  // Cracks in the ice
  ctx.strokeStyle = "rgba(60,80,100,0.35)";
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 9; i++) {
    let x = rnd() * 512;
    let y = 400 + rnd() * 100;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 6; s++) {
      x += (rnd() - 0.4) * 22;
      y += (rnd() - 0.5) * 8;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Snow along the riverbank edge
  ctx.fillStyle = "#ffffff";
  for (let x = 0; x <= 512; x += 6) {
    const t = x / 512;
    const edgeY =
      (1 - t) * (1 - t) * (1 - t) * riverTopLeft +
      3 * (1 - t) * (1 - t) * t * 360 +
      3 * (1 - t) * t * t * 404 +
      t * t * t * riverTopRight;
    if (rnd() < 0.7) {
      ctx.beginPath();
      ctx.ellipse(x, edgeY - 1, 4 + rnd() * 4, 2 + rnd() * 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Scattered snow on the foreground ice
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(255,255,255,${0.4 + rnd() * 0.5})`;
    ctx.beginPath();
    ctx.ellipse(rnd() * 512, 430 + rnd() * 82, 1 + rnd() * 3, 0.8 + rnd(), 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------- Gentle falling snow ----------
  for (let i = 0; i < 120; i++) {
    ctx.fillStyle = `rgba(255,255,255,${0.3 + rnd() * 0.5})`;
    ctx.beginPath();
    ctx.arc(rnd() * 512, rnd() * 380, 0.6 + rnd() * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  return canvas;
}