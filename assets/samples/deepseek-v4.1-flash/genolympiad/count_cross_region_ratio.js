async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cv = document.createElement('canvas');
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  cv.style.width = W + 'px';
  cv.style.height = H + 'px';
  cv.style.display = 'block';
  const ctx = cv.getContext('2d');
  ctx.scale(dpr, dpr);
  stage.appendChild(cv);

  // ---------------- deterministic RNG ----------------
  let seed = 20240917;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

  // ---------------- helpers ----------------
  function rrect(c, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.arcTo(x + w, y, x + w, y + r, r);
    c.lineTo(x + w, y + h - r);
    c.arcTo(x + w, y + h, x + w - r, y + h, r);
    c.lineTo(x + r, y + h);
    c.arcTo(x, y + h, x, y + h - r, r);
    c.lineTo(x, y + r);
    c.arcTo(x, y, x + r, y, r);
    c.closePath();
  }

  // irregular scatter with clear gaps, no rows, no grid, no clumps
  function scatter(x0, y0, x1, y1, minD, n) {
    let d = minD, pts = [];
    for (let guard = 0; guard < 250; guard++) {
      pts = [];
      let tries = 0;
      while (pts.length < n && tries < 40000) {
        tries++;
        const x = x0 + rnd() * (x1 - x0);
        const y = y0 + rnd() * (y1 - y0);
        let ok = true;
        for (let i = 0; i < pts.length; i++) {
          const dx = pts[i].x - x, dy = pts[i].y - y;
          if (dx * dx + dy * dy < d * d) { ok = false; break; }
        }
        if (!ok) continue;
        // reject anything that would begin to line up
        let hc = 0, vc = 0;
        for (let i = 0; i < pts.length; i++) {
          if (Math.abs(pts[i].y - y) < 4) hc++;
          if (Math.abs(pts[i].x - x) < 4) vc++;
        }
        if (hc >= 2 || vc >= 2) continue;
        pts.push({ x, y });
      }
      if (pts.length >= n) break;
      d *= 0.93;
    }
    return pts.slice(0, n);
  }

  // ---------------- geometry ----------------
  const BENCH_Y = 300;

  const board = { x: 58, y: 30, w: 396, h: 214, r: 7 };
  const tray  = { x: 78, y: 330, w: 288, h: 140, r: 14 };
  const RIM   = 9;

  const MAG_SIDE = 16;
  const DISC_R   = 14;

  const N_DISC = 12;
  const N_MAG  = N_DISC * 4;   // exactly four times as many

  // magnet field on the board (well inside the board edges)
  const magPts = scatter(
    board.x + 20, board.y + 20,
    board.x + board.w - 20, board.y + board.h - 20,
    32, N_MAG
  );

  // disc field inside the tray floor
  const ix = tray.x + RIM, iy = tray.y + RIM;
  const iw = tray.w - 2 * RIM, ih = tray.h - 2 * RIM;
  const discPts = scatter(
    ix + 20, iy + 20,
    ix + iw - 20, iy + ih - 20,
    34, N_DISC
  );

  // ---------------- wall ----------------
  const wallG = ctx.createLinearGradient(0, 0, 0, BENCH_Y);
  wallG.addColorStop(0, '#f7f7f5');
  wallG.addColorStop(0.55, '#f4f4f2');
  wallG.addColorStop(1, '#f0f0ee');
  ctx.fillStyle = wallG;
  ctx.fillRect(0, 0, W, BENCH_Y + 4);

  // ---------------- bench ----------------
  const benchG = ctx.createLinearGradient(0, BENCH_Y, 0, H);
  benchG.addColorStop(0, '#dededa');
  benchG.addColorStop(0.35, '#d8d8d4');
  benchG.addColorStop(1, '#cdcdc9');
  ctx.fillStyle = benchG;
  ctx.fillRect(0, BENCH_Y, W, H - BENCH_Y);

  // low contact shadow where the bench meets the wall
  const contact = ctx.createLinearGradient(0, BENCH_Y - 2, 0, BENCH_Y + 20);
  contact.addColorStop(0, 'rgba(0,0,0,0.17)');
  contact.addColorStop(0.30, 'rgba(0,0,0,0.06)');
  contact.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = contact;
  ctx.fillRect(0, BENCH_Y - 2, W, 24);

  // faint bench-top sheen (very low contrast, keeps it matte)
  const sheen = ctx.createRadialGradient(W * 0.45, H * 0.95, 40, W * 0.45, H * 0.95, 420);
  sheen.addColorStop(0, 'rgba(255,255,255,0.10)');
  sheen.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, BENCH_Y, W, H - BENCH_Y);

  // ---------------- magnetic board ----------------
  ctx.save();
  rrect(ctx, board.x, board.y, board.w, board.h, board.r);
  ctx.shadowColor = 'rgba(0,0,0,0.22)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 7;
  ctx.fillStyle = '#fefefe';
  ctx.fill();
  ctx.restore();

  ctx.save();
  rrect(ctx, board.x, board.y, board.w, board.h, board.r);
  ctx.clip();
  const bgG = ctx.createLinearGradient(board.x, board.y, board.x, board.y + board.h);
  bgG.addColorStop(0, '#ffffff');
  bgG.addColorStop(0.6, '#fbfbfa');
  bgG.addColorStop(1, '#f2f2f0');
  ctx.fillStyle = bgG;
  ctx.fillRect(board.x, board.y, board.w, board.h);
  // subtle top-edge shading so it reads as a real board
  const bshadow = ctx.createLinearGradient(0, board.y, 0, board.y + 10);
  bshadow.addColorStop(0, 'rgba(0,0,0,0.045)');
  bshadow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = bshadow;
  ctx.fillRect(board.x, board.y, board.w, 10);
  ctx.restore();

  ctx.save();
  rrect(ctx, board.x + 0.5, board.y + 0.5, board.w - 1, board.h - 1, board.r);
  ctx.strokeStyle = 'rgba(0,0,0,0.07)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();

  // ---------------- tray ----------------
  ctx.save();
  rrect(ctx, tray.x, tray.y, tray.w, tray.h, tray.r);
  ctx.shadowColor = 'rgba(0,0,0,0.25)';
  ctx.shadowBlur = 13;
  ctx.shadowOffsetY = 6;
  const tg = ctx.createLinearGradient(0, tray.y, 0, tray.y + tray.h);
  tg.addColorStop(0, '#d0d0cd');
  tg.addColorStop(0.5, '#c8c8c5');
  tg.addColorStop(1, '#bdbdba');
  ctx.fillStyle = tg;
  ctx.fill();
  ctx.restore();

  // tray inner floor
  ctx.save();
  rrect(ctx, ix, iy, iw, ih, tray.r - RIM + 3);
  ctx.clip();
  const fg = ctx.createLinearGradient(0, iy, 0, iy + ih);
  fg.addColorStop(0, '#b3b3b0');
  fg.addColorStop(0.55, '#bebeba');
  fg.addColorStop(1, '#c6c6c2');
  ctx.fillStyle = fg;
  ctx.fillRect(ix, iy, iw, ih);

  // inner shadow cast by the rim (top and left)
  const topIn = ctx.createLinearGradient(0, iy, 0, iy + 16);
  topIn.addColorStop(0, 'rgba(0,0,0,0.18)');
  topIn.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = topIn;
  ctx.fillRect(ix, iy, iw, 16);

  const leftIn = ctx.createLinearGradient(ix, 0, ix + 12, 0);
  leftIn.addColorStop(0, 'rgba(0,0,0,0.11)');
  leftIn.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = leftIn;
  ctx.fillRect(ix, iy, 12, ih);

  const rightIn = ctx.createLinearGradient(ix + iw, 0, ix + iw - 10, 0);
  rightIn.addColorStop(0, 'rgba(0,0,0,0.07)');
  rightIn.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rightIn;
  ctx.fillRect(ix + iw - 10, iy, 10, ih);

  const botIn = ctx.createLinearGradient(0, iy + ih, 0, iy + ih - 12);
  botIn.addColorStop(0, 'rgba(0,0,0,0.08)');
  botIn.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = botIn;
  ctx.fillRect(ix, iy + ih - 12, iw, 12);
  ctx.restore();

  // soft lip highlight on the rim
  ctx.save();
  rrect(ctx, ix + 1, iy + 1, iw - 2, ih - 2, tray.r - RIM + 3);
  ctx.strokeStyle = 'rgba(255,255,255,0.40)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();

  // outer rim edge definition
  ctx.save();
  rrect(ctx, tray.x + 0.5, tray.y + 0.5, tray.w - 1, tray.h - 1, tray.r);
  ctx.strokeStyle = 'rgba(0,0,0,0.10)';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();

  // ---------------- red discs ----------------
  discPts.forEach(p => {
    // soft contact shadow
    ctx.save();
    ctx.beginPath();
    ctx.arc(p.x, p.y, DISC_R, 0, Math.PI * 2);
    ctx.shadowColor = 'rgba(0,0,0,0.30)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 2.5;
    const g = ctx.createRadialGradient(
      p.x - DISC_R * 0.25, p.y - DISC_R * 0.3, DISC_R * 0.1,
      p.x, p.y, DISC_R * 1.02
    );
    g.addColorStop(0, '#cf3d2c');
    g.addColorStop(0.72, '#c2301f');
    g.addColorStop(1, '#a9271a');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();

    // matte edge, no specular
    ctx.beginPath();
    ctx.arc(p.x, p.y, DISC_R - 0.5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(90,20,12,0.28)';
    ctx.lineWidth = 1;
    ctx.stroke();
  });

  // ---------------- green magnets ----------------
  magPts.forEach(p => {
    const a = (rnd() - 0.5) * 0.20;
    const s = MAG_SIDE;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(a);
    rrect(ctx, -s / 2, -s / 2, s, s, 2.6);
    ctx.shadowColor = 'rgba(0,0,0,0.26)';
    ctx.shadowBlur = 4.5;
    ctx.shadowOffsetX = 0.8;
    ctx.shadowOffsetY = 2.2;
    const g = ctx.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2);
    g.addColorStop(0, '#3aa858');
    g.addColorStop(0.55, '#2f9a4b');
    g.addColorStop(1, '#268040');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();

    // matte edge
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(a);
    rrect(ctx, -s / 2 + 0.5, -s / 2 + 0.5, s - 1, s - 1, 2.4);
    ctx.strokeStyle = 'rgba(10,60,25,0.30)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  });

  // ---------------- fine sensor grain ----------------
  const nc = document.createElement('canvas');
  nc.width = nc.height = 128;
  const nctx = nc.getContext('2d');
  const idata = nctx.createImageData(128, 128);
  for (let i = 0; i < 128 * 128; i++) {
    const v = 128 + (rnd() - 0.5) * 96;
    idata.data[i * 4] = v;
    idata.data[i * 4 + 1] = v;
    idata.data[i * 4 + 2] = v;
    idata.data[i * 4 + 3] = 255;
  }
  nctx.putImageData(idata, 0, 0);

  ctx.save();
  ctx.globalAlpha = 0.045;
  ctx.globalCompositeOperation = 'overlay';
  ctx.fillStyle = ctx.createPattern(nc, 'repeat');
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

const stage = document.getElementById('stage');
render(stage);