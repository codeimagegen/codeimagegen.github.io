async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';

  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const g = canvas.getContext('2d');

  // Place n points in a rectangle with minimum pairwise distance.
  function scatter(n, area, minD, existing) {
    const pts = existing ? existing.slice() : [];
    const added = [];
    let attempts = 0;
    while (added.length < n && attempts < 200000) {
      attempts++;
      const x = area.x0 + Math.random() * (area.x1 - area.x0);
      const y = area.y0 + Math.random() * (area.y1 - area.y0);
      let ok = true;
      for (const p of pts) {
        const dx = p.x - x, dy = p.y - y;
        if (dx * dx + dy * dy < minD * minD) { ok = false; break; }
      }
      if (ok) {
        const pt = { x, y };
        pts.push(pt);
        added.push(pt);
      }
    }
    return added;
  }

  // Background wall
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, W, H);

  // Bench (pale grey worktop)
  g.fillStyle = '#c8cbce';
  g.fillRect(0, 300, W, H - 300);

  // Magnetic board (plain white)
  g.fillStyle = '#ffffff';
  g.fillRect(30, 20, 452, 250);
  g.strokeStyle = '#d4d4d4';
  g.lineWidth = 2;
  g.strokeRect(30, 20, 452, 250);

  // Shallow tray
  const tray = { x: 120, y: 340, w: 272, h: 120, r: 10 };
  function roundRect(x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.lineTo(x + w - r, y);
    g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r);
    g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.lineTo(x + r, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.lineTo(x, y + r);
    g.quadraticCurveTo(x, y, x + r, y);
    g.closePath();
  }
  g.fillStyle = '#8e949a';
  roundRect(tray.x, tray.y, tray.w, tray.h, tray.r);
  g.fill();
  g.fillStyle = '#a9afb4';
  roundRect(tray.x + 8, tray.y + 8, tray.w - 16, tray.h - 16, 6);
  g.fill();

  // Red discs: choose 12 (must be >= 12); green magnets = 4 x 12 = 48
  const redCount = 12;
  const greenCount = redCount * 4;

  const discR = 14;
  const discArea = { x0: tray.x + 8 + discR + 6, x1: tray.x + tray.w - 8 - discR - 6,
                     y0: tray.y + 8 + discR + 6, y1: tray.y + tray.h - 8 - discR - 6 };
  const discs = scatter(redCount, discArea, 42, null);

  // Green magnets on the board, well apart
  const magR = 9;
  const boardArea = { x0: 30 + magR + 14, x1: 482 - magR - 14,
                      y0: 20 + magR + 14, y1: 270 - magR - 14 };
  let magnets = scatter(greenCount, boardArea, 36, null);
  if (magnets.length < greenCount) {
    // Fallback: relax spacing slightly to guarantee exact count
    magnets = scatter(greenCount, boardArea, 30, null);
  }

  // Draw discs (flat red, matte)
  g.fillStyle = '#d7261e';
  for (const p of discs) {
    g.beginPath();
    g.arc(p.x, p.y, discR, 0, Math.PI * 2);
    g.fill();
  }

  // Draw magnets (flat green, matte)
  g.fillStyle = '#1f9a3c';
  for (const p of magnets) {
    g.beginPath();
    g.arc(p.x, p.y, magR, 0, Math.PI * 2);
    g.fill();
  }
}