async function render(stage) {
  const W = 512, H = 512;
  stage.innerHTML = "";
  stage.style.position = stage.style.position || "relative";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");

  // Candle position and flame
  const CX = 256;
  const BODY_TOP = 272;
  const BODY_BOT = 470;
  const BODY_HALF = 22;
  const FLAME = { x: CX, y: 222 };

  // ---------- Background ----------
  function drawBackground() {
    const bg = ctx.createRadialGradient(CX, 230, 20, CX, 260, 380);
    bg.addColorStop(0, "#2a1d12");
    bg.addColorStop(0.45, "#110c08");
    bg.addColorStop(1, "#030203");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Table surface
    const table = ctx.createLinearGradient(0, 466, 0, H);
    table.addColorStop(0, "#1c130b");
    table.addColorStop(1, "#050302");
    ctx.fillStyle = table;
    ctx.fillRect(0, 466, W, H - 466);

    // Subtle warm light pool on table
    const pool = ctx.createRadialGradient(CX, 470, 5, CX, 470, 200);
    pool.addColorStop(0, "rgba(255,160,70,0.18)");
    pool.addColorStop(1, "rgba(255,160,70,0)");
    ctx.fillStyle = pool;
    ctx.fillRect(0, 440, W, 72);
  }

  // ---------- Glass helpers ----------
  function smoothPath(pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last[0], last[1]);
  }

  function glassTube(pts, w) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Shadow / thickness
    smoothPath(pts);
    ctx.strokeStyle = "rgba(0,0,0,0.5)";
    ctx.lineWidth = w + 8;
    ctx.stroke();

    // Glass body tint
    smoothPath(pts);
    ctx.strokeStyle = "rgba(150,205,215,0.16)";
    ctx.lineWidth = w;
    ctx.stroke();

    // Bright refractive edges
    smoothPath(pts);
    ctx.strokeStyle = "rgba(200,235,240,0.38)";
    ctx.lineWidth = w;
    ctx.stroke();

    // Darker inner core, leaving bright rims
    smoothPath(pts);
    ctx.strokeStyle = "rgba(140,195,205,0.14)";
    ctx.lineWidth = Math.max(2, w - 5);
    ctx.stroke();

    // Specular highlight (upper-left)
    ctx.save();
    ctx.translate(-w * 0.28, -w * 0.28);
    smoothPath(pts);
    ctx.strokeStyle = "rgba(255,255,255,0.7)";
    ctx.lineWidth = 2.2;
    ctx.stroke();
    ctx.restore();

    // Thin secondary highlight
    ctx.save();
    ctx.translate(-w * 0.1, -w * 0.4);
    smoothPath(pts);
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    // Caustic light focused from candle (warm, additive)
    ctx.globalCompositeOperation = "lighter";
    ctx.save();
    ctx.translate(w * 0.22, w * 0.3);
    smoothPath(pts);
    ctx.strokeStyle = "rgba(255,185,100,0.28)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
    ctx.globalCompositeOperation = "source-over";

    ctx.restore();
  }

  // ---------- Trumpet (behind candle) ----------
  const tubePts = [
    [18, 292], [110, 286], [170, 292], [200, 328],
    [232, 368], [292, 370], [330, 332], [346, 290],
    [362, 242], [396, 206], [428, 190]
  ];

  function drawBell() {
    const E = { x: 428, y: 190 };
    const dl = Math.hypot(0.91, -0.41);
    const d = { x: 0.91 / dl, y: -0.41 / dl };
    const n = { x: -d.y, y: d.x };
    const L = 58;
    const R = 32;
    const M = { x: E.x + d.x * L, y: E.y + d.y * L };

    const p = (base, a, b) => ({ x: base.x + a * d.x + b * n.x, y: base.y + a * d.y + b * n.y });

    // Bell outline
    const left0 = p(E, 0, 6);
    const left1 = p(M, 0, R);
    const right0 = p(E, 0, -6);
    const right1 = p(M, 0, -R);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(left0.x, left0.y);
    const c1 = p(E, 26, 10), c2 = p(M, -16, R * 0.9);
    ctx.bezierCurveTo(c1.x, c1.y, c2.x, c2.y, left1.x, left1.y);
    ctx.lineTo(right1.x, right1.y);
    const c3 = p(M, -16, -R * 0.9), c4 = p(E, 26, -10);
    ctx.bezierCurveTo(c3.x, c3.y, c4.x, c4.y, right0.x, right0.y);
    ctx.closePath();

    ctx.fillStyle = "rgba(160,210,220,0.14)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(0,0,0,0.5)";
    ctx.stroke();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = "rgba(210,240,246,0.55)";
    ctx.stroke();

    // Mouth rim (ellipse, long axis along normal)
    const angle = Math.atan2(d.y, d.x);
    ctx.beginPath();
    ctx.ellipse(M.x, M.y, 8, R, angle, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(170,220,228,0.12)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(230,250,255,0.6)";
    ctx.stroke();

    // Inner far rim visible through mouth
    ctx.beginPath();
    ctx.ellipse(M.x - d.x * 2, M.y - d.y * 2, 6, R - 4, angle, Math.PI * 0.1, Math.PI * 1.1);
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Specular streak on bell flank
    const hs = p(E, 20, 8), he = p(M, -14, R * 0.7);
    ctx.beginPath();
    ctx.moveTo(hs.x - 2, hs.y - 2);
    ctx.lineTo(he.x - 2, he.y - 2);
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Warm caustic at bell rim
    ctx.globalCompositeOperation = "lighter";
    ctx.beginPath();
    ctx.ellipse(M.x, M.y, 8, R, angle, Math.PI * 0.9, Math.PI * 1.9);
    ctx.strokeStyle = "rgba(255,170,90,0.35)";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";

    ctx.restore();
  }

  function drawMouthpiece() {
    // Mouthpiece cup at the left end
    ctx.save();
    const mx = 18, my = 292;
    ctx.beginPath();
    ctx.ellipse(mx, my, 6, 13, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(170,215,225,0.25)";
    ctx.fill();
    ctx.strokeStyle = "rgba(220,245,250,0.6)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  function drawTrumpet() {
    glassTube(tubePts, 13);
    drawBell();
    drawMouthpiece();
  }

  // ---------- Candle ----------
  function drawCandle() {
    // Soft contact shadow on table
    ctx.save();
    ctx.filter = "blur(6px)";
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.beginPath();
    ctx.ellipse(CX + 14, BODY_BOT + 4, 46, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Body
    const body = ctx.createLinearGradient(CX - BODY_HALF, 0, CX + BODY_HALF, 0);
    body.addColorStop(0, "#6e5d43");
    body.addColorStop(0.3, "#f3e7c8");
    body.addColorStop(0.45, "#fff7e0");
    body.addColorStop(0.7, "#cbb88f");
    body.addColorStop(1, "#5c4b35");
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(CX - BODY_HALF, BODY_TOP);
    ctx.lineTo(CX - BODY_HALF, BODY_BOT);
    ctx.ellipse(CX, BODY_BOT, BODY_HALF, 5, 0, Math.PI, 0, true);
    ctx.lineTo(CX + BODY_HALF, BODY_TOP);
    ctx.closePath();
    ctx.fill();

    // Wax drips
    ctx.fillStyle = "#e9dcb8";
    const drip = (x, y, len) => {
      ctx.beginPath();
      ctx.moveTo(x - 3, y);
      ctx.quadraticCurveTo(x - 3, y + len + 4, x, y + len + 4);
      ctx.quadraticCurveTo(x + 3, y + len + 4, x + 3, y);
      ctx.closePath();
      ctx.fill();
    };
    drip(CX - 17, BODY_TOP + 2, 18);
    drip(CX + 9, BODY_TOP + 2, 10);

    // Melt pool top
    const pool = ctx.createRadialGradient(CX, BODY_TOP, 2, CX, BODY_TOP, BODY_HALF);
    pool.addColorStop(0, "#ffd58a");
    pool.addColorStop(0.6, "#e8c48a");
    pool.addColorStop(1, "#c9ac78");
    ctx.fillStyle = pool;
    ctx.beginPath();
    ctx.ellipse(CX, BODY_TOP, BODY_HALF, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Wick
    ctx.strokeStyle = "#1a1208";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(CX, BODY_TOP);
    ctx.quadraticCurveTo(CX + 2, BODY_TOP - 6, CX + 1, FLAME.y + 14);
    ctx.stroke();
  }

  // ---------- Flame ----------
  function drawFlame(t) {
    const flick = Math.sin(t * 0.004) * 2;

    // Large ambient glow
    ctx.globalCompositeOperation = "lighter";
    const glow = ctx.createRadialGradient(FLAME.x, FLAME.y, 4, FLAME.x, FLAME.y, 220);
    glow.addColorStop(0, "rgba(255,170,70,0.45)");
    glow.addColorStop(0.3, "rgba(255,120,40,0.16)");
    glow.addColorStop(1, "rgba(255,90,20,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";

    // Flame layers
    const layer = (scaleX, scaleY, top, color, blur) => {
      ctx.save();
      ctx.shadowColor = color;
      ctx.shadowBlur = blur;
      ctx.fillStyle = color;
      ctx.beginPath();
      const bx = FLAME.x, by = FLAME.y + 14;
      const tipY = top + flick;
      ctx.moveTo(bx, by);
      ctx.bezierCurveTo(bx - 10 * scaleX, by - 8, bx - 9 * scaleX, tipY + 14, bx + flick * 0.5, tipY);
      ctx.bezierCurveTo(bx + 9 * scaleX, tipY + 14, bx + 10 * scaleX, by - 8, bx, by);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    ctx.globalCompositeOperation = "lighter";
    layer(1.0, 1, FLAME.y - 22, "rgba(255,120,30,0.9)", 26);
    layer(0.75, 1, FLAME.y - 14, "rgba(255,190,70,0.95)", 14);
    layer(0.42, 1, FLAME.y - 4, "rgba(255,240,190,1)", 6);
    ctx.globalCompositeOperation = "source-over";

    // Blue base
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const base = ctx.createRadialGradient(FLAME.x, FLAME.y + 12, 1, FLAME.x, FLAME.y + 12, 8);
    base.addColorStop(0, "rgba(120,160,255,0.8)");
    base.addColorStop(1, "rgba(120,160,255,0)");
    ctx.fillStyle = base;
    ctx.beginPath();
    ctx.arc(FLAME.x, FLAME.y + 12, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Warm light falling onto the glass in front of the flame's path
  function drawGlassLighting() {
    ctx.globalCompositeOperation = "lighter";
    const hot = ctx.createRadialGradient(FLAME.x, FLAME.y + 20, 10, FLAME.x, FLAME.y + 20, 170);
    hot.addColorStop(0, "rgba(255,170,90,0.22)");
    hot.addColorStop(1, "rgba(255,120,40,0)");
    ctx.fillStyle = hot;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";
  }

  // Shadow of candle on the glass background (candle is in front)
  function drawCandleShadowOnBackdrop() {
    ctx.save();
    ctx.filter = "blur(10px)";
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(CX + 22, 240, 20, 180, 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---------- Compose ----------
  function frame(t) {
    ctx.clearRect(0, 0, W, H);
    drawBackground();
    drawCandleShadowOnBackdrop();
    drawTrumpet();
    drawGlassLighting();
    drawCandle();
    drawFlame(t);
  }

  frame(0);

  // Gentle flicker animation
  let running = true;
  const loop = (t) => {
    if (!running || !canvas.isConnected) return;
    frame(t);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}