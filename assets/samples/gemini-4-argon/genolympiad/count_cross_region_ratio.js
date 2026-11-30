async function render(stage) {
  // Set up container styling
  stage.style.margin = '0';
  stage.style.padding = '0';
  stage.style.overflow = 'hidden';
  stage.style.backgroundColor = '#f4f4f6';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Seeded PRNG (Mulberry32) for deterministic, repeatable placement and texture
  function createRNG(seed) {
    let a = seed;
    return function() {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rng = createRNG(90210);

  // --- 1. BACKGROUND: Plain White Wall ---
  const wallGrad = ctx.createLinearGradient(0, 0, 0, 315);
  wallGrad.addColorStop(0, '#f7f7f9');
  wallGrad.addColorStop(1, '#ececef');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, 512, 315);

  // --- 2. FOREGROUND: Pale Grey Laboratory Worktop (Seen Square-On / Orthographic) ---
  // Back splash / Rear Curb of the lab bench
  ctx.fillStyle = '#d8d9dd';
  ctx.fillRect(0, 305, 512, 8);
  ctx.fillStyle = '#e5e6ea';
  ctx.fillRect(0, 304, 512, 2); // top edge of backsplash
  ctx.fillStyle = '#bebfc4';
  ctx.fillRect(0, 312, 512, 1); // seam at base of backsplash

  // Main Bench Worktop Surface
  const benchGrad = ctx.createLinearGradient(0, 313, 0, 512);
  benchGrad.addColorStop(0, '#cfd1d6');
  benchGrad.addColorStop(0.15, '#d5d7dc');
  benchGrad.addColorStop(1, '#c9cbd0');
  ctx.fillStyle = benchGrad;
  ctx.fillRect(0, 313, 512, 199);

  // Subtle realistic matte lab laminate noise on wall and bench
  const imgData = ctx.getImageData(0, 0, 512, 512);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const pixelIndex = i / 4;
    const y = (pixelIndex / 512) | 0;
    const grain = (rng() - 0.5) * (y > 312 ? 4.5 : 2.5);
    data[i]     = Math.min(255, Math.max(0, data[i] + grain));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + grain));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + grain));
  }
  ctx.putImageData(imgData, 0, 0);

  // --- 3. WHITE MAGNETIC BOARD (Hanging on wall above bench, well away from tray) ---
  const board = { x: 34, y: 18, w: 444, h: 256 };

  // Board drop shadow on the wall
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.16)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = '#c5c7cc';
  ctx.beginPath();
  ctx.roundRect(board.x, board.y, board.w, board.h, 4);
  ctx.fill();
  ctx.restore();

  // Anodized aluminum outer frame
  const frameGrad = ctx.createLinearGradient(board.x, board.y, board.x, board.y + board.h);
  frameGrad.addColorStop(0, '#d8dadd');
  frameGrad.addColorStop(0.5, '#c6c8cc');
  frameGrad.addColorStop(1, '#b2b4b8');
  ctx.fillStyle = frameGrad;
  ctx.beginPath();
  ctx.roundRect(board.x, board.y, board.w, board.h, 4);
  ctx.fill();

  // Metallic corner miter lines & grey plastic corner caps
  ctx.fillStyle = '#9fa1a6';
  const capSize = 10;
  ctx.fillRect(board.x, board.y, capSize, capSize);
  ctx.fillRect(board.x + board.w - capSize, board.y, capSize, capSize);
  ctx.fillRect(board.x, board.y + board.h - capSize, capSize, capSize);
  ctx.fillRect(board.x + board.w - capSize, board.y + board.h - capSize, capSize, capSize);

  // Inner frame bevel shadow
  const frameThick = 7;
  const boardInner = {
    x: board.x + frameThick,
    y: board.y + frameThick,
    w: board.w - frameThick * 2,
    h: board.h - frameThick * 2
  };
  ctx.fillStyle = '#989a9e';
  ctx.fillRect(boardInner.x - 1, boardInner.y - 1, boardInner.w + 2, boardInner.h + 2);

  // Plain White Magnetic Board Surface (matte/satin coated steel)
  const surfaceGrad = ctx.createLinearGradient(boardInner.x, boardInner.y, boardInner.x, boardInner.y + boardInner.h);
  surfaceGrad.addColorStop(0, '#fbfbfc');
  surfaceGrad.addColorStop(1, '#f4f5f7');
  ctx.fillStyle = surfaceGrad;
  ctx.fillRect(boardInner.x, boardInner.y, boardInner.w, boardInner.h);

  // Subtle recessed shadow along top/left inner edge of board frame
  ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
  ctx.fillRect(boardInner.x, boardInner.y, boardInner.w, 2);
  ctx.fillRect(boardInner.x, boardInner.y, 2, boardInner.h);

  // --- 4. SHALLOW GREY TRAY (On the bench below, well away from the board) ---
  const tray = { x: 66, y: 334, w: 380, h: 156 };

  // Tray contact + drop shadow on benchtop
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.22)';
  ctx.shadowBlur = 9;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = '#aeb1b8';
  ctx.beginPath();
  ctx.roundRect(tray.x, tray.y, tray.w, tray.h, 10);
  ctx.fill();
  ctx.restore();

  // Tray outer rim (matte grey polypropylene laboratory tray)
  const rimGrad = ctx.createLinearGradient(tray.x, tray.y, tray.x, tray.y + tray.h);
  rimGrad.addColorStop(0, '#c2c5cc');
  rimGrad.addColorStop(1, '#b0b3ba');
  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.roundRect(tray.x, tray.y, tray.w, tray.h, 10);
  ctx.fill();

  // Tray rim highlight
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(tray.x + 1, tray.y + 1, tray.w - 2, tray.h - 2, 9);
  ctx.stroke();

  // Tray sloping inner wall
  const wallMargin = 9;
  const trayWell = {
    x: tray.x + wallMargin,
    y: tray.y + wallMargin,
    w: tray.w - wallMargin * 2,
    h: tray.h - wallMargin * 2
  };

  ctx.fillStyle = '#9ca0a7';
  ctx.beginPath();
  ctx.roundRect(trayWell.x - 2, trayWell.y - 2, trayWell.w + 4, trayWell.h + 4, 6);
  ctx.fill();

  // Tray flat floor
  const floorGrad = ctx.createLinearGradient(trayWell.x, trayWell.y, trayWell.x, trayWell.y + trayWell.h);
  floorGrad.addColorStop(0, '#b3b6bd');
  floorGrad.addColorStop(0.1, '#b8bbc2');
  floorGrad.addColorStop(1, '#b1b4bb');
  ctx.fillStyle = floorGrad;
  ctx.beginPath();
  ctx.roundRect(trayWell.x, trayWell.y, trayWell.w, trayWell.h, 5);
  ctx.fill();

  // Shallow inner wall shadow at top of tray floor
  const innerShadow = ctx.createLinearGradient(trayWell.x, trayWell.y, trayWell.x, trayWell.y + 7);
  innerShadow.addColorStop(0, 'rgba(0, 0, 0, 0.14)');
  innerShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = innerShadow;
  ctx.fillRect(trayWell.x, trayWell.y, trayWell.w, 7);

  // --- 5. IRREGULAR NON-GRID / NON-ROW / WELL-APART POINT GENERATOR ---
  // Uses Mitchell's Best-Candidate algorithm combined with strict anti-collinearity
  // and minimum distance checks so objects are scattered organically and well apart,
  // never in rows, never in a grid, never clustered.
  function generateIrregularPoints(count, bounds, radius, minGap) {
    const pad = radius + 8;
    const minX = bounds.x + pad;
    const maxX = bounds.x + bounds.w - pad;
    const minY = bounds.y + pad;
    const maxY = bounds.y + bounds.h - pad;
    const minDist = radius * 2 + minGap;

    const points = [];

    // Helper: check if candidate forms a near-horizontal, near-vertical, or collinear line with existing points
    function alignmentPenalty(cx, cy, pts) {
      let penalty = 0;
      // Avoid same horizontal or vertical line (grid-like alignment)
      for (let i = 0; i < pts.length; i++) {
        const dx = Math.abs(cx - pts[i].x);
        const dy = Math.abs(cy - pts[i].y);
        const dist = Math.hypot(cx - pts[i].x, cy - pts[i].y);
        if (dist < minDist * 2.4) {
          if (dy < 3.2) penalty += 15; // discourage horizontal rows
          if (dx < 3.2) penalty += 15; // discourage vertical columns
        }
      }
      // Avoid 3-point collinearity among nearby neighbors
      for (let i = 0; i < pts.length; i++) {
        const d1 = Math.hypot(cx - pts[i].x, cy - pts[i].y);
        if (d1 > minDist * 2.8) continue;
        for (let j = i + 1; j < pts.length; j++) {
          const d2 = Math.hypot(cx - pts[j].x, cy - pts[j].y);
          if (d2 > minDist * 2.8) continue;
          // Area of triangle / base length = perpendicular distance to line
          const dx = pts[j].x - pts[i].x;
          const dy = pts[j].y - pts[i].y;
          const len = Math.hypot(dx, dy);
          if (len > 1) {
            const perpDist = Math.abs(dy * cx - dx * cy + pts[j].x * pts[i].y - pts[j].y * pts[i].x) / len;
            if (perpDist < 3.5) {
              penalty += 12;
            }
          }
        }
      }
      return penalty;
    }

    for (let i = 0; i < count; i++) {
      let bestPt = null;
      let bestScore = -Infinity;
      const candidates = 220;

      for (let c = 0; c < candidates; c++) {
        const cx = minX + rng() * (maxX - minX);
        const cy = minY + rng() * (maxY - minY);

        let nearest = Infinity;
        for (let p = 0; p < points.length; p++) {
          const d = Math.hypot(cx - points[p].x, cy - points[p].y);
          if (d < nearest) nearest = d;
        }

        if (points.length === 0) {
          bestPt = { x: cx, y: cy };
          break;
        }

        if (nearest < minDist) continue; // Strictly enforce clear gap

        // Score favors large minimum distance (preventing little groups/clusters)
        // while adding slight organic randomness and penalizing collinear alignments
        const pen = alignmentPenalty(cx, cy, points);
        const score = nearest - pen + (rng() - 0.5) * 3.5;

        if (score > bestScore) {
          bestScore = score;
          bestPt = { x: cx, y: cy };
        }
      }

      // Fallback relaxation if needed (guaranteed still > radius*2 + clear gap)
      if (!bestPt) {
        for (let c = 0; c < 1000; c++) {
          const cx = minX + rng() * (maxX - minX);
          const cy = minY + rng() * (maxY - minY);
          let nearest = Infinity;
          for (let p = 0; p < points.length; p++) {
            const d = Math.hypot(cx - points[p].x, cy - points[p].y);
            if (d < nearest) nearest = d;
          }
          if (nearest >= radius * 2 + 6 && nearest > bestScore) {
            bestScore = nearest;
            bestPt = { x: cx, y: cy };
          }
        }
      }

      points.push(bestPt);
    }

    // Lloyd-like repulsion pass with organic jitter to guarantee well-spaced, non-clustered distribution
    for (let iter = 0; iter < 12; iter++) {
      for (let i = 0; i < points.length; i++) {
        let fx = 0, fy = 0;
        for (let j = 0; j < points.length; j++) {
          if (i === j) continue;
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dist = Math.hypot(dx, dy);
          const target = minDist * 1.25;
          if (dist < target && dist > 0.001) {
            const push = (target - dist) * 0.18;
            fx += (dx / dist) * push;
            fy += (dy / dist) * push;
          }
        }
        const nx = Math.min(maxX, Math.max(minX, points[i].x + fx));
        const ny = Math.min(maxY, Math.max(minY, points[i].y + fy));

        // Verify move keeps strict minimum separation
        let ok = true;
        for (let j = 0; j < points.length; j++) {
          if (i === j) continue;
          if (Math.hypot(nx - points[j].x, ny - points[j].y) < minDist) {
            ok = false;
            break;
          }
        }
        if (ok) {
          points[i].x = nx;
          points[i].y = ny;
        }
      }
    }

    return points;
  }

  // --- 6. COUNT CONFIGURATION ---
  // Choose 12 red discs (>= 12 requirement)
  // Exactly 4 times as many green magnets = 48 green magnets
  const NUM_RED_DISCS = 12;
  const NUM_GREEN_MAGNETS = NUM_RED_DISCS * 4; // 48

  const RED_RADIUS = 12;   // Every red disc is identical in size
  const GREEN_RADIUS = 9.5; // Every green magnet is identical in size

  const redPositions = generateIrregularPoints(NUM_RED_DISCS, trayWell, RED_RADIUS, 16);
  const greenPositions = generateIrregularPoints(NUM_GREEN_MAGNETS, boardInner, GREEN_RADIUS, 11);

  // --- 7. RENDER FLAT MATTE SINGLE-COLOUR OBJECTS ---
  // Helper to draw a flat matte disc/magnet seen dead-on:
  // - Tiny realistic contact shadow underneath so it sits physically on the surface
  // - Completely flat matte single-colour top face, evenly lit, no glossy highlight, no pattern
  function drawFlatMatteDisc(x, y, radius, mainColor, sideEdgeColor, shadowAlpha) {
    // Subtle ambient contact shadow underneath the flat plastic piece
    ctx.save();
    ctx.fillStyle = `rgba(0, 0, 0, ${shadowAlpha})`;
    ctx.beginPath();
    ctx.arc(x + 0.5, y + 1.4, radius + 0.6, 0, Math.PI * 2);
    ctx.fill();

    // Very thin physical thickness edge at bottom (0.8px) for realism without changing colour or adding gloss
    ctx.fillStyle = sideEdgeColor;
    ctx.beginPath();
    ctx.arc(x, y + 0.7, radius, 0, Math.PI * 2);
    ctx.fill();

    // Flat matte single-colour top face (no gradient gloss, no specular highlight, no pattern)
    ctx.fillStyle = mainColor;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Draw the 12 flat matte RED plastic discs inside the shallow grey tray
  const MATTE_RED = '#d42c28';
  const MATTE_RED_EDGE = '#a8201d';
  for (let i = 0; i < redPositions.length; i++) {
    const pt = redPositions[i];
    drawFlatMatteDisc(pt.x, pt.y, RED_RADIUS, MATTE_RED, MATTE_RED_EDGE, 0.20);
  }

  // Draw the 48 flat matte GREEN magnets on the white magnetic board
  const MATTE_GREEN = '#269447';
  const MATTE_GREEN_EDGE = '#1c7135';
  for (let i = 0; i < greenPositions.length; i++) {
    const pt = greenPositions[i];
    drawFlatMatteDisc(pt.x, pt.y, GREEN_RADIUS, MATTE_GREEN, MATTE_GREEN_EDGE, 0.16);
  }
}