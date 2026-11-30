async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // deterministic PRNG
  let seed = 1234567;
  function rnd() {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  }

  // ---------- placement helpers (min-distance rejection sampling) ----------
  function scatter(n, x0, y0, x1, y1, r, gap) {
    const pts = [];
    let tries = 0;
    while (pts.length < n && tries < n * 20000) {
      tries++;
      const x = x0 + r + rnd() * (x1 - x0 - 2 * r);
      const y = y0 + r + rnd() * (y1 - y0 - 2 * r);
      let ok = true;
      for (const p of pts) {
        const dx = p.x - x, dy = p.y - y;
        if (dx * dx + dy * dy < (2 * r + gap) * (2 * r + gap)) { ok = false; break; }
      }
      if (ok) pts.push({ x, y });
    }
    return pts;
  }

  const NUM_DISCS = 13;          // red discs in tray
  const NUM_MAGNETS = NUM_DISCS * 4; // 52 green magnets on board

  const discR = 11, discGap = 8;
  const magR = 6, magGap = 6;

  // tray interior region
  const trayX = 70, trayY = 330, trayW = 300, trayH = 130;
  const discs = scatter(NUM_DISCS, trayX + 10, trayY + 10,
                        trayX + trayW - 10, trayY + trayH - 10, discR, discGap);

  // magnetic board region (well above bench/tray)
  const bX = 96, bY = 40, bW = 320, bH = 210;
  const magnets = scatter(NUM_MAGNETS, bX + 12, bY + 12,
                          bX + bW - 12, bY + bH - 12, magR, magGap);

  // ---------- painting ----------
  // white wall
  ctx.fillStyle = '#f4f4f2';
  ctx.fillRect(0, 0, W, H);
  // bench (pale grey worktop) — lower third, slight tone shift + thin shadow line
  const benchY = 300;
  ctx.fillStyle = '#d7d7d4';
  ctx.fillRect(0, benchY, W, H - benchY);
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(0, benchY, W, 3); // edge shadow
  // soft shadow of tray on bench
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.beginPath();
  ctx.ellipse(trayX + trayW / 2 + 6, trayY + trayH + 8, trayW / 2 + 6, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // magnetic board
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.fillRect(bX + 4, bY + 6, bW, bH); // board shadow
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(bX, bY, bW, bH);
  ctx.strokeStyle = '#c9c9c6';
  ctx.lineWidth = 2;
  ctx.strokeRect(bX + 1, bY + 1, bW - 2, bH - 2);

  // tray: shallow grey tray with rim
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(trayX + 4, trayY + 4, trayW, trayH);
  ctx.fillStyle = '#9a9a97';
  ctx.fillRect(trayX, trayY, trayW, trayH);           // tray body
  ctx.fillStyle = '#b5b5b2';
  ctx.fillRect(trayX + 6, trayY + 6, trayW - 12, trayH - 12); // tray floor
  ctx.strokeStyle = '#8a8a87';
  ctx.lineWidth = 2;
  ctx.strokeRect(trayX + 1, trayY + 1, trayW - 2, trayH - 2);

  // red discs (flat matte, same size)
  for (const d of discs) {
    ctx.fillStyle = '#c1272d';
    ctx.beginPath();
    ctx.arc(d.x, d.y, discR, 0, Math.PI * 2);
    ctx.fill();
    // very subtle matte shading (no glossy highlight)
    ctx.fillStyle = 'rgba(0,0,0,0.06)';
    ctx.beginPath();
    ctx.arc(d.x, d.y, discR, 0, Math.PI * 2);
    ctx.fill();
  }

  // green magnets (flat matte, same size, exactly 4x discs)
  for (const m of magnets) {
    ctx.fillStyle = '#2e7d32';
    ctx.beginPath();
    ctx.arc(m.x, m.y, magR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    ctx.beginPath();
    ctx.arc(m.x, m.y, magR, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------- subtle photographic grain for realism ----------
  const img = ctx.getImageData(0, 0, W, H);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - 0.5) * 6;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);

  // gentle vignette
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, H * 0.75);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.06)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}