async function render(stage) {
  const width = 512;
  const height = 512;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Pseudo-random generator with fixed seed for determinism & repeatability
  let seed = 428951;
  function random() {
    seed = (seed * 16807 + 11) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // --- 1. Background: Wall and Benchtop ---
  // Bench surface is in lower section, wall in upper section.
  const benchY = 320;

  // Wall: Off-white eggshell matte laboratory wall
  const wallGrad = ctx.createLinearGradient(0, 0, 0, benchY);
  wallGrad.addColorStop(0, '#f2f3f4');
  wallGrad.addColorStop(1, '#e8eaec');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, width, benchY);

  // Benchtop: Pale neutral grey laminate/epoxy
  const benchGrad = ctx.createLinearGradient(0, benchY, 0, height);
  benchGrad.addColorStop(0, '#dadde0');
  benchGrad.addColorStop(0.1, '#d4d7db');
  benchGrad.addColorStop(1, '#cbced2');
  ctx.fillStyle = benchGrad;
  ctx.fillRect(0, benchY, width, height - benchY);

  // Bench junction / seam line (bench meeting back wall)
  ctx.fillStyle = '#b1b6ba';
  ctx.fillRect(0, benchY - 1, width, 2);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
  ctx.fillRect(0, benchY + 1, width, 4);

  // --- 2. Magnetic Whiteboard hanging on the wall ---
  const board = { x: 36, y: 28, w: 440, h: 250, r: 4 };

  // Board cast shadow on wall
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.12)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#b0b5ba';
  ctx.beginPath();
  ctx.roundRect(board.x, board.y, board.w, board.h, board.r);
  ctx.fill();
  ctx.restore();

  // Board aluminium frame
  const frameGrad = ctx.createLinearGradient(board.x, board.y, board.x + board.w, board.y + board.h);
  frameGrad.addColorStop(0, '#e2e5e8');
  frameGrad.addColorStop(0.5, '#cbd0d4');
  frameGrad.addColorStop(1, '#b8bec3');
  ctx.fillStyle = frameGrad;
  ctx.beginPath();
  ctx.roundRect(board.x, board.y, board.w, board.h, board.r);
  ctx.fill();

  // Whiteboard inner face (matte clean bright white surface)
  const borderWidth = 8;
  const innerBoard = {
    x: board.x + borderWidth,
    y: board.y + borderWidth,
    w: board.w - borderWidth * 2,
    h: board.h - borderWidth * 2
  };

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(innerBoard.x, innerBoard.y, innerBoard.w, innerBoard.h);

  // Subtle inner bezel shadow
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.06)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(innerBoard.x, innerBoard.y, innerBoard.w, innerBoard.h);

  // --- 3. Shallow Grey Tray on the bench ---
  const tray = { x: 56, y: 342, w: 400, h: 146, r: 8 };

  // Tray shadow on benchtop
  ctx.save();
  ctx.shadowColor = 'rgba(20, 24, 30, 0.22)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = '#a0a5aa';
  ctx.beginPath();
  ctx.roundRect(tray.x, tray.y, tray.w, tray.h, tray.r);
  ctx.fill();
  ctx.restore();

  // Tray rim (matte pale grey plastic)
  const trayGrad = ctx.createLinearGradient(tray.x, tray.y, tray.x, tray.y + tray.h);
  trayGrad.addColorStop(0, '#c7caced');
  trayGrad.addColorStop(1, '#b4b8bd');
  ctx.fillStyle = trayGrad;
  ctx.beginPath();
  ctx.roundRect(tray.x, tray.y, tray.w, tray.h, tray.r);
  ctx.fill();

  // Tray interior floor (slightly darker/shadowed interior basin)
  const trayRim = 10;
  const innerTray = {
    x: tray.x + trayRim,
    y: tray.y + trayRim,
    w: tray.w - trayRim * 2,
    h: tray.h - trayRim * 2,
    r: 4
  };

  const basinGrad = ctx.createLinearGradient(innerTray.x, innerTray.y, innerTray.x, innerTray.y + innerTray.h);
  basinGrad.addColorStop(0, '#9ea3a8');
  basinGrad.addColorStop(0.12, '#aab0b5');
  basinGrad.addColorStop(1, '#b1b6bb');
  ctx.fillStyle = basinGrad;
  ctx.beginPath();
  ctx.roundRect(innerTray.x, innerTray.y, innerTray.w, innerTray.h, innerTray.r);
  ctx.fill();

  // Inner rim drop shadow inside tray
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(innerTray.x, innerTray.y, innerTray.w, innerTray.h, innerTray.r);
  ctx.stroke();

  // --- 4. Point Generation Helper (Poisson-disc like relaxed random distribution) ---
  function generateScatteredPoints(count, bounds, radius, minDistance) {
    const points = [];
    let attempts = 0;
    const maxAttempts = 150000;

    while (points.length < count && attempts < maxAttempts) {
      attempts++;
      const candidate = {
        x: bounds.x + radius + random() * (bounds.w - radius * 2),
        y: bounds.y + radius + random() * (bounds.h - radius * 2)
      };

      let valid = true;
      for (const p of points) {
        const dx = candidate.x - p.x;
        const dy = candidate.y - p.y;
        if (Math.hypot(dx, dy) < minDistance) {
          valid = false;
          break;
        }
      }

      if (valid) {
        points.push(candidate);
      }
    }

    // Relaxation passes to ensure even, irregular distribution without lines, grids, or tight clumps
    for (let pass = 0; pass < 20; pass++) {
      for (let i = 0; i < points.length; i++) {
        let fx = 0;
        let fy = 0;
        for (let j = 0; j < points.length; j++) {
          if (i === j) continue;
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < minDistance * 1.8) {
            const force = (minDistance * 1.8 - dist) / dist;
            fx += dx * force * 0.1;
            fy += dy * force * 0.1;
          }
        }
        points[i].x += fx;
        points[i].y += fy;

        // Clamp to boundaries
        points[i].x = Math.max(bounds.x + radius + 4, Math.min(bounds.x + bounds.w - radius - 4, points[i].x));
        points[i].y = Math.max(bounds.y + radius + 4, Math.min(bounds.y + bounds.h - radius - 4, points[i].y));
      }
    }

    return points;
  }

  // --- 5. Counts definition ---
  // Exactly 13 Red Discs (satisfies >= 12)
  // Exactly 13 * 4 = 52 Green Magnets
  const RED_COUNT = 13;
  const GREEN_COUNT = RED_COUNT * 4; // 52

  const redRadius = 11.5;
  const greenRadius = 7.5;

  const redPoints = generateScatteredPoints(
    RED_COUNT,
    {
      x: innerTray.x + 8,
      y: innerTray.y + 8,
      w: innerTray.w - 16,
      h: innerTray.h - 16
    },
    redRadius,
    38
  );

  const greenPoints = generateScatteredPoints(
    GREEN_COUNT,
    {
      x: innerBoard.x + 10,
      y: innerBoard.y + 10,
      w: innerBoard.w - 20,
      h: innerBoard.h - 20
    },
    greenRadius,
    23
  );

  // --- 6. Render Flat Green Magnets on Magnetic Board ---
  // Flat matte single colour green, evenly lit, subtle contact shadow for realism
  for (const pt of greenPoints) {
    // Soft contact shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.18)';
    ctx.shadowBlur = 2.5;
    ctx.shadowOffsetY = 1.2;
    ctx.shadowOffsetX = 0.4;
    ctx.fillStyle = '#1e823b';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, greenRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Matte green disc body
    ctx.fillStyle = '#218838';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, greenRadius, 0, Math.PI * 2);
    ctx.fill();

    // Subtle edge definition
    ctx.strokeStyle = '#1b6f2f';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  // --- 7. Render Flat Red Plastic Discs in Tray ---
  // Flat matte single colour red, evenly lit, subtle contact shadow inside tray
  for (const pt of redPoints) {
    // Soft contact shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 1.8;
    ctx.shadowOffsetX = 0.5;
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, redRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Matte red disc body
    ctx.fillStyle = '#d32f2f';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, redRadius, 0, Math.PI * 2);
    ctx.fill();

    // Subtle crisp edge definition
    ctx.strokeStyle = '#aa2020';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // --- 8. Fine Photorealistic Surface Film & Sensor Noise ---
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    // Very subtle monochrome grain to evoke uncompressed lab photograph
    const grain = (random() - 0.5) * 4.5;
    data[i] = Math.min(255, Math.max(0, data[i] + grain));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + grain));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + grain));
  }
  ctx.putImageData(imgData, 0, 0);
}