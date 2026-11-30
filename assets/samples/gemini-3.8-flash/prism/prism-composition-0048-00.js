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

  // Pseudo-random generator with seed for reproducible details
  let seed = 42;
  function random() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }

  // --- 1. BACKGROUND: Soft bokeh & lush greenery ---
  function drawBackground() {
    // Base lush gradient
    const bgGrad = ctx.createRadialGradient(180, 160, 40, 256, 256, 380);
    bgGrad.addColorStop(0, '#5a8232');
    bgGrad.addColorStop(0.35, '#2f521c');
    bgGrad.addColorStop(0.7, '#183311');
    bgGrad.addColorStop(1, '#0c1a08');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Warm sunlit glow from top left
    const sunGrad = ctx.createRadialGradient(80, 60, 10, 120, 100, 320);
    sunGrad.addColorStop(0, 'rgba(255, 245, 180, 0.45)');
    sunGrad.addColorStop(0.5, 'rgba(180, 210, 90, 0.2)');
    sunGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, width, height);

    // Out-of-focus background blooms (golden/yellow patches)
    const blurBlooms = [
      { x: 90, y: 120, r: 65, c: 'rgba(230, 170, 30, 0.28)' },
      { x: 420, y: 90, r: 85, c: 'rgba(240, 180, 40, 0.22)' },
      { x: 440, y: 380, r: 110, c: 'rgba(210, 150, 25, 0.25)' },
      { x: 60, y: 430, r: 90, c: 'rgba(190, 140, 20, 0.2)' },
      { x: 330, y: 180, r: 50, c: 'rgba(255, 200, 50, 0.18)' },
    ];
    blurBlooms.forEach(b => {
      const g = ctx.createRadialGradient(b.x, b.y, 5, b.x, b.y, b.r);
      g.addColorStop(0, b.c);
      g.addColorStop(0.7, b.c.replace(/[\d\.]+\)$/, '0.08)'));
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Bokeh circles
    for (let i = 0; i < 45; i++) {
      const bx = random() * width;
      const by = random() * height;
      const br = 8 + random() * 42;
      const isWarm = random() > 0.65;
      const alpha = 0.04 + random() * 0.12;
      ctx.save();
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fillStyle = isWarm ? `rgba(255, 230, 140, ${alpha})` : `rgba(130, 210, 110, ${alpha})`;
      ctx.fill();
      ctx.lineWidth = 1 + random() * 1.5;
      ctx.strokeStyle = isWarm ? `rgba(255, 240, 180, ${alpha * 0.8})` : `rgba(170, 230, 140, ${alpha * 0.8})`;
      ctx.stroke();
      ctx.restore();
    }
  }

  // --- 2. THE PERCHED FLOWER (Vibrant yellow Coneflower / Black-Eyed Susan) ---
  const flower = {
    cx: 220,
    cy: 375,
    coreR: 44,
  };

  function drawStem() {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(flower.cx + 5, flower.cy + 15);
    ctx.bezierCurveTo(flower.cx + 20, flower.cy + 70, 260, 460, 280, 512);
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#223c14';
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(flower.cx + 3, flower.cy + 15);
    ctx.bezierCurveTo(flower.cx + 18, flower.cy + 70, 258, 460, 278, 512);
    ctx.lineWidth = 11;
    ctx.strokeStyle = '#3e6a21';
    ctx.stroke();

    // Stem highlight
    ctx.beginPath();
    ctx.moveTo(flower.cx - 1, flower.cy + 15);
    ctx.bezierCurveTo(flower.cx + 14, flower.cy + 70, 254, 460, 274, 512);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#6f9d3b';
    ctx.stroke();
    ctx.restore();
  }

  function drawPetals() {
    const numPetals = 22;
    // Define petal angles and lengths for natural asymmetry
    for (let i = 0; i < numPetals; i++) {
      const angle = (i / numPetals) * Math.PI * 2 + 0.15;
      const isBack = Math.sin(angle) < -0.15; // back petals drawn first
      const length = 85 + Math.sin(i * 3.7) * 16 + (Math.cos(angle) > 0 ? 12 : -5);
      const widthSpread = 0.14 + (i % 3) * 0.02;

      ctx.save();
      ctx.translate(flower.cx, flower.cy);
      ctx.rotate(angle);

      // Petal shape
      ctx.beginPath();
      ctx.moveTo(18, -6);
      ctx.bezierCurveTo(length * 0.35, -22, length * 0.75, -16, length, 0);
      ctx.bezierCurveTo(length * 0.75, 16, length * 0.35, 22, 18, 6);
      ctx.closePath();

      // Petal coloring
      const petalGrad = ctx.createLinearGradient(0, 0, length, 0);
      if (isBack) {
        petalGrad.addColorStop(0, '#d17200');
        petalGrad.addColorStop(0.3, '#f59e0b');
        petalGrad.addColorStop(0.85, '#facc15');
        petalGrad.addColorStop(1, '#fde047');
      } else {
        petalGrad.addColorStop(0, '#e26b00');
        petalGrad.addColorStop(0.2, '#f59e0b');
        petalGrad.addColorStop(0.65, '#fde047');
        petalGrad.addColorStop(1, '#fef08a');
      }
      ctx.fillStyle = petalGrad;
      ctx.shadowColor = 'rgba(0,0,0,0.25)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 3;
      ctx.fill();

      // Petal texture / veins
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(25, 0);
      ctx.lineTo(length * 0.9, 0);
      ctx.moveTo(35, -4);
      ctx.bezierCurveTo(length * 0.4, -6, length * 0.7, -4, length * 0.85, -2);
      ctx.moveTo(35, 4);
      ctx.bezierCurveTo(length * 0.4, 6, length * 0.7, 4, length * 0.85, 2);
      ctx.stroke();

      // Soft sunlit tip rim
      ctx.strokeStyle = 'rgba(255, 255, 220, 0.6)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(length * 0.7, -10);
      ctx.bezierCurveTo(length * 0.88, -8, length, -2, length, 0);
      ctx.stroke();

      ctx.restore();
    }
  }

  function drawFlowerCenter() {
    ctx.save();
    // Central cone/disc (rich 3D dome)
    const cx = flower.cx;
    const cy = flower.cy;
    const cr = flower.coreR;

    // Drop shadow under cone
    ctx.beginPath();
    ctx.ellipse(cx, cy + 4, cr * 1.05, cr * 0.95, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 8, 3, 0.45)';
    ctx.fill();

    // Cone base
    const coneGrad = ctx.createRadialGradient(cx - 12, cy - 14, 4, cx, cy, cr);
    coneGrad.addColorStop(0, '#5a2a12');
    coneGrad.addColorStop(0.4, '#381607');
    coneGrad.addColorStop(0.8, '#210d04');
    coneGrad.addColorStop(1, '#110602');
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fill();

    // Florets / papillae texture
    for (let r = 5; r < cr - 2; r += 4.5) {
      const count = Math.floor(r * 1.7);
      for (let j = 0; j < count; j++) {
        const theta = (j / count) * Math.PI * 2 + r;
        const fx = cx + Math.cos(theta) * r * (1 + (random() - 0.5) * 0.15);
        const fy = cy + Math.sin(theta) * r * (1 + (random() - 0.5) * 0.15);
        const distFromLight = Math.hypot(fx - (cx - 15), fy - (cy - 15));
        const floretR = 1.4 + random() * 1.3;

        ctx.beginPath();
        ctx.arc(fx, fy, floretR, 0, Math.PI * 2);
        if (distFromLight < 22) {
          ctx.fillStyle = random() > 0.4 ? '#c27828' : '#eab308';
        } else if (distFromLight < 42) {
          ctx.fillStyle = random() > 0.5 ? '#823812' : '#b45309';
        } else {
          ctx.fillStyle = random() > 0.6 ? '#451a08' : '#230b02';
        }
        ctx.fill();

        // Golden pollen speckles
        if (random() > 0.72) {
          ctx.beginPath();
          ctx.arc(fx + 0.6, fy - 0.6, 0.8, 0, Math.PI * 2);
          ctx.fillStyle = '#fef08a';
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  // --- 3. THE BLACK SWALLOWTAIL BUTTERFLY (Papilio polyxenes) ---
  // Positioned perched on the flower center, wings angled up-right in dramatic display
  const thoraxPos = { x: 235, y: 285 };

  function drawLegs() {
    ctx.save();
    ctx.strokeStyle = '#121212';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const legs = [
      // Left front leg
      [thoraxPos.x - 4, thoraxPos.y + 6, thoraxPos.x - 18, thoraxPos.y + 22, thoraxPos.x - 28, thoraxPos.y + 44],
      // Right front leg gripping cone
      [thoraxPos.x + 4, thoraxPos.y + 8, thoraxPos.x + 14, thoraxPos.y + 26, thoraxPos.x + 10, thoraxPos.y + 48],
      // Left middle leg
      [thoraxPos.x - 6, thoraxPos.y + 14, thoraxPos.x - 26, thoraxPos.y + 32, flower.cx - 24, flower.cy - 12],
      // Right middle leg
      [thoraxPos.x + 5, thoraxPos.y + 16, thoraxPos.x + 22, thoraxPos.y + 38, flower.cx + 8, flower.cy - 10],
      // Right hind leg
      [thoraxPos.x + 3, thoraxPos.y + 24, thoraxPos.x + 20, thoraxPos.y + 54, flower.cx + 25, flower.cy + 2],
    ];

    legs.forEach(pts => {
      ctx.beginPath();
      ctx.moveTo(pts[0], pts[1]);
      ctx.lineTo(pts[2], pts[3]);
      ctx.lineTo(pts[4], pts[5]);
      ctx.stroke();

      // Tiny claw/tarsus
      ctx.beginPath();
      ctx.moveTo(pts[4], pts[5]);
      ctx.lineTo(pts[4] + 2, pts[5] + 3);
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawBody() {
    ctx.save();
    // Proboscis curling down to florets
    ctx.strokeStyle = '#281a12';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(thoraxPos.x - 6, thoraxPos.y - 4);
    ctx.bezierCurveTo(thoraxPos.x - 22, thoraxPos.y + 10, thoraxPos.x - 14, thoraxPos.y + 34, flower.cx - 6, flower.cy - 6);
    ctx.stroke();

    // Abdomen
    ctx.save();
    ctx.translate(thoraxPos.x, thoraxPos.y);
    ctx.rotate(0.38);

    const abdGrad = ctx.createLinearGradient(-10, 0, 10, 65);
    abdGrad.addColorStop(0, '#262626');
    abdGrad.addColorStop(0.5, '#121212');
    abdGrad.addColorStop(1, '#050505');

    ctx.beginPath();
    ctx.ellipse(0, 36, 6.5, 24, 0, 0, Math.PI * 2);
    ctx.fillStyle = abdGrad;
    ctx.fill();

    // Abdomen segments and cream paired spots (distinctive swallowtail characteristic)
    for (let s = 18; s <= 52; s += 5.5) {
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, s, 6.2, -0.4, Math.PI + 0.4);
      ctx.stroke();

      // Lateral cream spots
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(-4.2, s, 1.2, 0, Math.PI * 2);
      ctx.arc(4.2, s, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Thorax
    const thxGrad = ctx.createRadialGradient(-2, 10, 2, 0, 12, 11);
    thxGrad.addColorStop(0, '#333333');
    thxGrad.addColorStop(0.7, '#141414');
    thxGrad.addColorStop(1, '#080808');
    ctx.fillStyle = thxGrad;
    ctx.beginPath();
    ctx.ellipse(0, 10, 8.5, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Thorax fuzzy dots (cream colored spots)
    ctx.fillStyle = '#fde68a';
    const thxDots = [
      [-3.5, 4], [3.5, 4],
      [-5, 9], [5, 9],
      [-4, 15], [4, 15],
      [0, 6]
    ];
    thxDots.forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(dx, dy, 1.1, 0, Math.PI * 2);
      ctx.fill();
    });

    // Head
    const headGrad = ctx.createRadialGradient(-1, -4, 1, 0, -3, 6);
    headGrad.addColorStop(0, '#2f2f2f');
    headGrad.addColorStop(1, '#0a0a0a');
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.arc(0, -3, 6, 0, Math.PI * 2);
    ctx.fill();

    // Compound Eye
    ctx.fillStyle = '#1c120c';
    ctx.beginPath();
    ctx.arc(-4, -4, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.arc(-4.8, -5.2, 1, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Antennae
    const drawAntenna = (cp1x, cp1y, ex, ey) => {
      ctx.beginPath();
      ctx.moveTo(thoraxPos.x - 2, thoraxPos.y - 6);
      ctx.bezierCurveTo(cp1x, cp1y, ex - 6, ey + 10, ex, ey);
      ctx.strokeStyle = '#0f0f0f';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Clubbed tip
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(-0.4);
      ctx.beginPath();
      ctx.ellipse(0, 0, 2, 4.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#111';
      ctx.fill();
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.arc(0, -2, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    drawAntenna(210, 240, 185, 218);
    drawAntenna(230, 230, 218, 198);

    ctx.restore();
  }

  // --- WINGS: Complex high-detail rendering of Black Swallowtail ---
  // The swallowtail is rendered in three-quarter dorsal/lateral perch, wings swept back and slightly fanned.
  
  // Left Hindwing (underneath forewings, partially visible)
  function drawLeftHindwing() {
    ctx.save();
    ctx.translate(thoraxPos.x, thoraxPos.y + 8);
    ctx.rotate(-0.15);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-45, 10, -95, 45, -115, 95);
    ctx.bezierCurveTo(-110, 125, -85, 148, -45, 155);
    // Tail extension
    ctx.bezierCurveTo(-48, 168, -54, 188, -58, 202);
    ctx.bezierCurveTo(-53, 203, -48, 196, -42, 172);
    ctx.bezierCurveTo(-25, 158, -8, 132, 0, 45);
    ctx.closePath();

    const hwGrad = ctx.createRadialGradient(-35, 75, 10, -45, 80, 130);
    hwGrad.addColorStop(0, '#1c1d22');
    hwGrad.addColorStop(0.7, '#0d0e12');
    hwGrad.addColorStop(1, '#050608');
    ctx.fillStyle = hwGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.stroke();

    // Iridescent blue dusting (diffuse cloud)
    const blueGrad = ctx.createRadialGradient(-58, 115, 5, -58, 115, 38);
    blueGrad.addColorStop(0, 'rgba(56, 189, 248, 0.7)');
    blueGrad.addColorStop(0.5, 'rgba(30, 64, 175, 0.4)');
    blueGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = blueGrad;
    ctx.beginPath();
    ctx.ellipse(-58, 115, 26, 18, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Subtle blue speckles
    for (let p = 0; p < 75; p++) {
      const bx = -78 + random() * 42;
      const by = 100 + random() * 32;
      ctx.fillStyle = random() > 0.4 ? 'rgba(125, 211, 252, 0.85)' : 'rgba(192, 132, 252, 0.7)';
      ctx.fillRect(bx, by, 1.2, 1.2);
    }

    // Yellow crescent spots near margin
    const crescents = [
      [-98, 110, 0.4],
      [-82, 132, 0.2],
      [-62, 146, 0.0],
      [-36, 150, -0.2],
    ];
    crescents.forEach(([cx, cy, rot]) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(0, 0, 4.2, 0.2, Math.PI - 0.2, false);
      ctx.quadraticCurveTo(0, 1.5, 3.8, Math.sin(0.2) * 4.2);
      ctx.fill();
      ctx.restore();
    });

    // Anal Orange Eye-spot with black pupil
    ctx.save();
    ctx.translate(-22, 142);
    ctx.beginPath();
    ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = '#ea580c';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-0.8, -0.5, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = '#0a0a0a';
    ctx.fill();
    // Blue cap on eyespot
    ctx.beginPath();
    ctx.arc(0, -4, 2.2, 0, Math.PI);
    ctx.fillStyle = '#38bdf8';
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  // Right Hindwing (closer to viewer, magnificent detail)
  function drawRightHindwing() {
    ctx.save();
    ctx.translate(thoraxPos.x + 4, thoraxPos.y + 12);
    ctx.rotate(0.22);

    ctx.beginPath();
    ctx.moveTo(2, -2);
    // Upper margin
    ctx.bezierCurveTo(28, 10, 72, 38, 92, 85);
    // Scalloped outer margin
    ctx.bezierCurveTo(94, 105, 84, 128, 68, 148);
    // Swallowtail extension at vein M3!
    ctx.bezierCurveTo(72, 168, 80, 195, 86, 218);
    ctx.bezierCurveTo(80, 220, 72, 210, 62, 180);
    // Inner scalloped margin
    ctx.bezierCurveTo(46, 166, 28, 146, 12, 118);
    ctx.bezierCurveTo(4, 90, 0, 40, 2, -2);
    ctx.closePath();

    // Deep velvety black gradient with subtle blue sheen
    const baseGrad = ctx.createRadialGradient(28, 60, 15, 45, 100, 120);
    baseGrad.addColorStop(0, '#22242a');
    baseGrad.addColorStop(0.5, '#121318');
    baseGrad.addColorStop(0.85, '#0a0a0d');
    baseGrad.addColorStop(1, '#040406');
    ctx.fillStyle = baseGrad;
    ctx.fill();

    // Wing edge stroke
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Hindwing Veins
    ctx.strokeStyle = 'rgba(10, 10, 12, 0.9)';
    ctx.lineWidth = 2.2;
    const veins = [
      [[8, 15], [38, 42], [82, 82]],
      [[12, 28], [44, 62], [76, 120]],
      [[12, 32], [46, 85], [68, 165], [82, 210]], // vein running into tail
      [[10, 42], [35, 100], [50, 152]],
      [[8, 55], [24, 112], [28, 138]],
    ];
    veins.forEach(pts => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let k = 1; k < pts.length; k++) {
        ctx.lineTo(pts[k][0], pts[k][1]);
      }
      ctx.stroke();
    });

    // Intense Iridescent Blue Cloud (characteristic of female/male black swallowtail)
    const blueWash = ctx.createRadialGradient(48, 112, 4, 48, 112, 36);
    blueWash.addColorStop(0, 'rgba(56, 189, 248, 0.85)');
    blueWash.addColorStop(0.3, 'rgba(37, 99, 235, 0.6)');
    blueWash.addColorStop(0.7, 'rgba(29, 78, 216, 0.25)');
    blueWash.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = blueWash;
    ctx.beginPath();
    ctx.ellipse(48, 112, 28, 18, 0.25, 0, Math.PI * 2);
    ctx.fill();

    // Individual microscopic iridescent scales (stippling)
    for (let s = 0; s < 240; s++) {
      const rx = 24 + random() * 46;
      const ry = 94 + random() * 34;
      const d = Math.hypot(rx - 48, ry - 112);
      if (d < 30) {
        const tone = random();
        ctx.fillStyle = tone > 0.6 ? '#7dd3fc' : (tone > 0.25 ? '#38bdf8' : '#a855f7');
        ctx.globalAlpha = 0.5 + random() * 0.45;
        ctx.fillRect(rx, ry, 1.2, 1.2);
      }
    }
    ctx.globalAlpha = 1.0;

    // Submarginal Row of Cream/Yellow Spots
    const subSpots = [
      { x: 84, y: 88, w: 4.8, h: 3.5, r: 0.8 },
      { x: 77, y: 108, w: 5.2, h: 3.8, r: 0.6 },
      { x: 67, y: 128, w: 5.5, h: 4.0, r: 0.3 },
      { x: 54, y: 144, w: 5.8, h: 4.0, r: 0.1 },
      { x: 38, y: 154, w: 5.2, h: 3.8, r: -0.1 },
    ];
    subSpots.forEach(s => {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.r);
      const spGrad = ctx.createRadialGradient(0, 0, 0.5, 0, 0, s.w);
      spGrad.addColorStop(0, '#fef9c3');
      spGrad.addColorStop(0.7, '#facc15');
      spGrad.addColorStop(1, '#ca8a04');
      ctx.fillStyle = spGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, s.w, s.h, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Median Row of Yellow Triangles / Crescents
    const medianSpots = [
      { x: 64, y: 72, s: 5.5 },
      { x: 52, y: 86, s: 6.2 },
      { x: 40, y: 98, s: 6.8 },
      { x: 28, y: 112, s: 6.2 },
      { x: 18, y: 124, s: 5.2 },
    ];
    medianSpots.forEach(m => {
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(-m.s * 0.7, m.s * 0.5);
      ctx.lineTo(m.s * 0.8, 0);
      ctx.lineTo(-m.s * 0.4, -m.s * 0.6);
      ctx.bezierCurveTo(-m.s * 0.2, 0, -m.s * 0.4, m.s * 0.3, -m.s * 0.7, m.s * 0.5);
      ctx.fill();
      ctx.restore();
    });

    // Vivid Anal Eye-Spot (Orange ring + velvet black pupil + iridescent blue cap)
    ctx.save();
    ctx.translate(22, 142);
    // Orange crescent/ring
    const eyeGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, 6.5);
    eyeGrad.addColorStop(0, '#f97316');
    eyeGrad.addColorStop(0.8, '#ea580c');
    eyeGrad.addColorStop(1, '#9a3412');
    ctx.fillStyle = eyeGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
    ctx.fill();

    // Black central pupil
    ctx.fillStyle = '#050505';
    ctx.beginPath();
    ctx.arc(-0.8, 0.4, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Blue iridescent cap
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(0, -3.8, 2.6, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.fill();
    ctx.restore();

    // Fringe scallops (cream dots along outer margin)
    ctx.fillStyle = '#fef08a';
    [
      [89, 97], [82, 118], [72, 137], [58, 150], [44, 159], [28, 162]
    ].forEach(([fx, fy]) => {
      ctx.beginPath();
      ctx.arc(fx, fy, 1.2, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  // Left Forewing (angled upwards in background)
  function drawLeftForewing() {
    ctx.save();
    ctx.translate(thoraxPos.x - 3, thoraxPos.y);
    ctx.rotate(-0.52);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    // Costal margin
    ctx.bezierCurveTo(-30, -50, -80, -110, -135, -145);
    // Apex
    ctx.bezierCurveTo(-145, -148, -152, -140, -148, -130);
    // Outer margin
    ctx.bezierCurveTo(-135, -85, -100, -25, -55, 12);
    // Inner margin
    ctx.bezierCurveTo(-30, 10, -10, 4, 0, 0);
    ctx.closePath();

    const fwGrad = ctx.createLinearGradient(-150, -140, 0, 10);
    fwGrad.addColorStop(0, '#0c0d11');
    fwGrad.addColorStop(0.5, '#181920');
    fwGrad.addColorStop(1, '#2c2d36');
    ctx.fillStyle = fwGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.stroke();

    // Submarginal yellow dots
    for (let i = 0; i < 7; i++) {
      const t = i / 6;
      const x = -140 + t * 85;
      const y = -128 + t * 132;
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.ellipse(x, y, 2.8, 1.8, -0.6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // Right Forewing (front and center, large and intricately detailed)
  function drawRightForewing() {
    ctx.save();
    ctx.translate(thoraxPos.x + 2, thoraxPos.y - 2);
    ctx.rotate(-0.16);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    // Costal Margin (strong arched leading edge)
    ctx.bezierCurveTo(45, -45, 115, -105, 178, -138);
    // Apex (gracefully rounded tip)
    ctx.bezierCurveTo(188, -140, 194, -132, 188, -120);
    // Outer margin (gently scalloped)
    ctx.bezierCurveTo(168, -70, 138, -15, 95, 28);
    // Inner margin (back to thorax)
    ctx.bezierCurveTo(60, 20, 25, 10, 0, 0);
    ctx.closePath();

    // Deep velvety black gradient with soft warm highlights where light passes through
    const grad = ctx.createRadialGradient(65, -35, 10, 95, -60, 160);
    grad.addColorStop(0, '#2e2d33');
    grad.addColorStop(0.3, '#1a1a20');
    grad.addColorStop(0.7, '#111115');
    grad.addColorStop(1, '#060608');
    ctx.fillStyle = grad;
    ctx.fill();

    // Subtle wing rim stroke
    ctx.strokeStyle = '#222228';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Major Forewing Veins (Subcosta, Radius, Medius, Cubitus)
    ctx.strokeStyle = 'rgba(8, 8, 10, 0.95)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';

    const veins = [
      // Costa support
      [[0, 0], [60, -42], [120, -88], [178, -135]],
      // Radial branches
      [[40, -28], [95, -68], [155, -112]],
      [[55, -34], [115, -65], [168, -92]],
      // Medial branches
      [[65, -26], [120, -45], [162, -62]],
      [[65, -22], [118, -25], [148, -32]],
      // Cubital branches
      [[50, -12], [102, -2], [130, -5]],
      [[35, -4], [78, 12], [105, 18]],
      // Discal cell cross vein closure
      [[60, -32], [70, -18]],
    ];

    veins.forEach(v => {
      ctx.beginPath();
      ctx.moveTo(v[0][0], v[0][1]);
      for (let k = 1; k < v.length; k++) {
        ctx.lineTo(v[k][0], v[k][1]);
      }
      ctx.stroke();
    });

    // Faint secondary transverse vein striations (giving realistic insect wing micro-texture)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.lineWidth = 1;
    for (let s = 15; s < 160; s += 7) {
      ctx.beginPath();
      ctx.moveTo(s * 0.7, -s * 0.55);
      ctx.lineTo(s * 0.95, -s * 0.35);
      ctx.stroke();
    }

    // Row 1: Submarginal row of cream/pale-yellow spots
    const submarginalSpots = [
      { x: 180, y: -122, r: 2.8, w: 1.4 },
      { x: 172, y: -102, r: 3.2, w: 1.8 },
      { x: 162, y: -82, r: 3.5, w: 2.0 },
      { x: 151, y: -62, r: 3.6, w: 2.1 },
      { x: 139, y: -42, r: 3.6, w: 2.2 },
      { x: 125, y: -23, r: 3.5, w: 2.2 },
      { x: 111, y: -5, r: 3.4, w: 2.0 },
      { x: 96, y: 12, r: 3.0, w: 1.8 },
    ];
    submarginalSpots.forEach(sp => {
      ctx.save();
      ctx.translate(sp.x, sp.y);
      ctx.rotate(-0.55);
      const spotGrad = ctx.createRadialGradient(0, 0, 0.2, 0, 0, sp.r);
      spotGrad.addColorStop(0, '#fffbeb');
      spotGrad.addColorStop(0.6, '#fef08a');
      spotGrad.addColorStop(1, '#eab308');
      ctx.fillStyle = spotGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, sp.r * sp.w, sp.r, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Row 2: Postmedian row of larger vibrant golden-yellow triangular spots
    const postmedianSpots = [
      { x: 154, y: -110, size: 4.8 },
      { x: 142, y: -88, size: 5.8 },
      { x: 130, y: -68, size: 6.5 },
      { x: 118, y: -48, size: 7.2 },
      { x: 104, y: -28, size: 7.6 },
      { x: 88, y: -8, size: 7.8 },
      { x: 74, y: 10, size: 7.2 },
    ];
    postmedianSpots.forEach((pm, idx) => {
      ctx.save();
      ctx.translate(pm.x, pm.y);
      ctx.rotate(-0.5);

      const pmGrad = ctx.createLinearGradient(-pm.size, -pm.size, pm.size, pm.size);
      pmGrad.addColorStop(0, '#fef9c3');
      pmGrad.addColorStop(0.4, '#fde047');
      pmGrad.addColorStop(0.85, '#eab308');
      pmGrad.addColorStop(1, '#ca8a04');
      ctx.fillStyle = pmGrad;

      // Triangular wedge pointing toward wing base
      ctx.beginPath();
      ctx.moveTo(-pm.size * 0.9, -pm.size * 0.4);
      ctx.lineTo(pm.size * 0.8, -pm.size * 0.2);
      ctx.lineTo(pm.size * 0.3, pm.size * 0.8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });

    // Chequered fringe dashes along the outer edge
    ctx.fillStyle = 'rgba(254, 240, 138, 0.9)';
    const fringePoints = [
      [184, -130], [178, -112], [168, -92], [158, -72],
      [146, -52], [134, -32], [120, -14], [105, 4], [90, 21]
    ];
    fringePoints.forEach(([fx, fy]) => {
      ctx.beginPath();
      ctx.arc(fx, fy, 1.1, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  // --- 4. FOREGROUND LIGHTING, POLLEN & ATMOSPHERE ---
  function drawAtmosphere() {
    ctx.save();

    // Golden floating pollen grains caught in sunlight
    for (let p = 0; p < 35; p++) {
      const px = 100 + random() * 320;
      const py = 120 + random() * 320;
      const pr = 0.8 + random() * 1.8;
      const pAlpha = 0.2 + random() * 0.6;

      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 245, 160, ${pAlpha})`;
      ctx.shadowColor = '#fef08a';
      ctx.shadowBlur = 4;
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    // Soft cinematic vignette
    const vig = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(0.7, 'rgba(0,0,0,0.15)');
    vig.addColorStop(1, 'rgba(0,0,0,0.5)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, width, height);

    // Warm sunbeam overlay across upper-left to center
    ctx.save();
    ctx.rotate(-0.35);
    const beamGrad = ctx.createLinearGradient(0, 0, width, 0);
    beamGrad.addColorStop(0, 'rgba(255, 245, 200, 0.08)');
    beamGrad.addColorStop(0.3, 'rgba(255, 235, 140, 0.12)');
    beamGrad.addColorStop(0.6, 'rgba(255, 220, 100, 0.04)');
    beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(-100, 0, 700, 300);
    ctx.restore();

    ctx.restore();
  }

  // Execute full composition pipeline
  drawBackground();
  drawStem();
  drawPetals();
  drawFlowerCenter();
  drawLegs();
  drawLeftHindwing();
  drawLeftForewing();
  drawRightHindwing();
  drawRightForewing();
  drawBody();
  drawAtmosphere();
}