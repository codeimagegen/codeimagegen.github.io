async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.background = '#ffffff';

  const W = 512, H = 512;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  cv.style.position = 'absolute';
  cv.style.left = '0';
  cv.style.top = '0';
  stage.appendChild(cv);

  const ctx = cv.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  // --- base surfaces (pale grey worktop, white wall) ---
  // wall
  ctx.fillStyle = '#f8f8f9';
  ctx.fillRect(0, 0, W, 302);
  // worktop
  ctx.fillStyle = '#dcdcdc';
  ctx.fillRect(0, 302, W, H - 302);

  // subtle, very-low-contrast paper grain on wall & worktop
  const grain = document.createElement('canvas');
  grain.width = W; grain.height = H;
  const gctx = grain.getContext('2d');
  const gd = gctx.createImageData(W, H);
  for (let i = 0; i < gd.data.length; i += 4) {
    const v = (Math.random() * 14 - 7) | 0;
    gd.data[i] = v; gd.data[i + 1] = v; gd.data[i + 2] = v;
    gd.data[i + 3] = 14;
  }
  gctx.putImageData(gd, 0, 0);
  ctx.drawImage(grain, 0, 0);

  // soft contact line wall/worktop
  ctx.fillStyle = 'rgba(0,0,0,0.05)';
  ctx.fillRect(0, 302, W, 2);

  // --- WHITE MAGNETIC BOARD (white, framed grey, on the wall, well above the tray) ---
  const bx = 36, by = 22, bw = 440, bh = 192;
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(bx + 3, by + 5, bw, bh);
  ctx.fillStyle = '#c6c6c9';
  ctx.fillRect(bx, by, bw, bh);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(bx + 10, by + 10, bw - 20, bh - 20);

  // --- grey tray on the worktop ---
  const tx = 40, ty = 318, tw = 432, th = 166;
  ctx.fillStyle = 'rgba(0,0,0,0.13)';
  ctx.fillRect(tx + 5, ty + 6, tw, th);
  // outer rim
  ctx.fillStyle = '#c4c4c6';
  roundRect(ctx, tx, ty, tw, th, 8); ctx.fill();
  // top inner lip (rim thickness)
  ctx.fillStyle = '#a9a9ab';
  roundRect(ctx, tx + 10, ty + 10, tw - 20, th - 20, 5); ctx.fill();
  // interior
  ctx.fillStyle = '#bdbdbe';
  roundRect(ctx, tx + 18, ty + 18, tw - 36, th - 36, 4); ctx.fill();

  // --- flat objects (matte, single colour, evenly lit, subtle drop shadow) ---
  const discR = 21;
  const magR = 12;
  const N_DISC = 12;
  const N_MAG = 4 * N_DISC; // = 48

  function drawDisc(x, y, r) {
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.beginPath(); ctx.ellipse(x + 2, y + 3, r * 1.0, r * 0.92, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c41f27';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.beginPath(); ctx.arc(x, y, r * 0.72, 0, Math.PI * 2); ctx.fill();
  }
  function drawMag(x, y, r) {
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    ctx.beginPath(); ctx.ellipse(x + 1.5, y + 2.5, r, r, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#14703a';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.beginPath(); ctx.arc(x, y, r * 0.7, 0, Math.PI * 2); ctx.fill();
  }

  function scatter(count, x0, y0, x1, y1, r, draw) {
    const minD = (r * 2) + 9;      // guarantees no touch/overlap (clear gap)
    const maxT = 3000;
    const placed = [];
    for (let i = 0; i < count; i++) {
      let ok = false, t = 0;
      while (!ok && t < maxT) {
        const x = x0 + Math.random() * (x1 - x0);
        const y = y0 + Math.random() * (y1 - y0);
        ok = true;
        for (const p of placed) {
          const dx = p.x - x, dy = p.y - y;
          if (dx * dx + dy * dy < minD * minD) { ok = false; break; }
        }
        t++;
      }
      if (!ok) { // final fallback: push to an open spot
        for (let k = 0; k < 400 && !ok; k++) {
          const x = x0 + Math.random() * (x1 - x0);
          const y = y0 + Math.random() * (y1 - y0);
          ok = placed.every(p => (p.x - x) ** 2 + (p.y - y) ** 2 >= minD * minD);
        }
      }
      const pt = { x: x0 + Math.random() * (x1 - x0), y: y0 + Math.random() * (y1 - y0) };
      if (ok) { pt.x = (function () { return x; })(); pt.y = (function () { return y; })(); }
      placed.push(pt);
      draw(pt.x, pt.y, r);
    }
  }

  // discs inside the tray interior
  scatter(N_DISC, tx + 18 + discR + 2, ty + 18 + discR + 2,
          tx + tw - 18 - discR - 2, ty + th - 18 - discR - 2, discR, drawDisc);

  // green magnets on the white board
  scatter(N_MAG, bx + 10 + magR + 2, by + 10 + magR + 2,
          bx + bw - 10 - magR - 2, by + bh - 10 - magR - 2, magR, drawMag);

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
}