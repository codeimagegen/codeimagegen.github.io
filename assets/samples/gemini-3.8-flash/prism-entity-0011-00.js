async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.background = '#f5efe8';
  stage.style.borderRadius = '16px';
  stage.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Pseudo-random seeded generator for consistent fur placement
  let seed = 42;
  function random() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }

  // --- Background: Dreamy warm nursery glow ---
  const bgGrad = ctx.createRadialGradient(512, 460, 80, 512, 512, 600);
  bgGrad.addColorStop(0, '#fffcf7');
  bgGrad.addColorStop(0.4, '#f8f2eb');
  bgGrad.addColorStop(0.75, '#ede3d8');
  bgGrad.addColorStop(1, '#e3d6c7');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Soft bokeh orbs in background
  function drawBokeh(x, y, r, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  drawBokeh(220, 240, 180, 0.45);
  drawBokeh(820, 310, 210, 0.4);
  drawBokeh(340, 780, 140, 0.25);
  drawBokeh(740, 820, 160, 0.25);

  // Floor shadow underneath bunny
  ctx.save();
  ctx.translate(512, 850);
  ctx.scale(1, 0.22);
  const floorShadow = ctx.createRadialGradient(0, 0, 50, 0, 0, 420);
  floorShadow.addColorStop(0, 'rgba(100, 72, 75, 0.35)');
  floorShadow.addColorStop(0.4, 'rgba(140, 110, 115, 0.22)');
  floorShadow.addColorStop(0.7, 'rgba(180, 150, 155, 0.1)');
  floorShadow.addColorStop(1, 'rgba(210, 190, 195, 0)');
  ctx.fillStyle = floorShadow;
  ctx.beginPath();
  ctx.arc(0, 0, 420, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // --- Fur Brush Utility ---
  function drawFurStroke(x1, y1, angle, length, width, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    const curl = (random() - 0.5) * 8;
    const cpX = x1 + Math.cos(angle) * (length * 0.5) + curl;
    const cpY = y1 + Math.sin(angle) * (length * 0.5) + curl;
    const endX = x1 + Math.cos(angle + (random() - 0.5) * 0.15) * length;
    const endY = y1 + Math.sin(angle + (random() - 0.5) * 0.15) * length;
    ctx.quadraticCurveTo(cpX, cpY, endX, endY);
    ctx.stroke();
    ctx.restore();
  }

  function furEdge(polygon, furColorList, count, lengthBase, outwardAngleOffset = 0) {
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(random() * (polygon.length - 1));
      const p1 = polygon[idx];
      const p2 = polygon[idx + 1];
      const t = random();
      const x = p1[0] + (p2[0] - p1[0]) * t;
      const y = p1[1] + (p2[1] - p1[1]) * t;

      // normal vector
      const dx = p2[0] - p1[0];
      const dy = p2[1] - p1[1];
      let nx = -dy;
      let ny = dx;
      const mag = Math.hypot(nx, ny);
      if (mag === 0) continue;
      nx /= mag;
      ny /= mag;

      let baseAngle = Math.atan2(ny, nx) + outwardAngleOffset;
      const len = lengthBase * (0.65 + random() * 0.7);
      const color = furColorList[Math.floor(random() * furColorList.length)];
      drawFurStroke(x, y, baseAngle + (random() - 0.5) * 0.45, len, 1.2 + random() * 1.5, color);
    }
  }

  function fillFurTexture(shapeFn, bbox, furColors, count, flowAngle = Math.PI / 2, angleVariance = 0.5, length = 16) {
    ctx.save();
    ctx.beginPath();
    shapeFn(ctx);
    ctx.clip();

    for (let i = 0; i < count; i++) {
      const x = bbox[0] + random() * bbox[2];
      const y = bbox[1] + random() * bbox[3];
      const a = flowAngle + (random() - 0.5) * angleVariance;
      const l = length * (0.6 + random() * 0.8);
      const c = furColors[Math.floor(random() * furColors.length)];
      drawFurStroke(x, y, a, l, 1.2 + random() * 1.4, c);
    }
    ctx.restore();
  }

  // Blush bunny color palette
  const furDeep = 'rgba(182, 131, 140, 0.45)';
  const furShade = 'rgba(214, 161, 170, 0.55)';
  const furMid = 'rgba(235, 186, 194, 0.65)';
  const furLight = 'rgba(247, 212, 218, 0.7)';
  const furHighlight = 'rgba(255, 238, 241, 0.85)';
  const furWhiteGlaze = 'rgba(255, 250, 251, 0.9)';

  const bodyFurPalette = [furDeep, furShade, furMid, furLight, furHighlight];
  const highlightFurPalette = [furMid, furLight, furHighlight, furWhiteGlaze];

  // Helper bezier polygon builder
  function pointsFromCurves(fn) {
    const pts = [];
    const dummyCtx = {
      moveTo: (x, y) => pts.push([x, y]),
      bezierCurveTo: (cp1x, cp1y, cp2x, cp2y, x, y) => {
        const last = pts[pts.length - 1] || [0, 0];
        const steps = 18;
        for (let t = 1; t <= steps; t++) {
          const u = t / steps;
          const u1 = 1 - u;
          const px = u1 * u1 * u1 * last[0] + 3 * u1 * u1 * u * cp1x + 3 * u1 * u * u * cp2x + u * u * u * x;
          const py = u1 * u1 * u1 * last[1] + 3 * u1 * u1 * u * cp1y + 3 * u1 * u * u * cp2y + u * u * u * y;
          pts.push([px, py]);
        }
      },
      quadraticCurveTo: (cpx, cpy, x, y) => {
        const last = pts[pts.length - 1] || [0, 0];
        const steps = 14;
        for (let t = 1; t <= steps; t++) {
          const u = t / steps;
          const u1 = 1 - u;
          const px = u1 * u1 * last[0] + 2 * u1 * u * cpx + u * u * x;
          const py = u1 * u1 * last[1] + 2 * u1 * u * cpy + u * u * y;
          pts.push([px, py]);
        }
      },
      closePath: () => {
        if (pts.length) pts.push(pts[0]);
      }
    };
    fn(dummyCtx);
    return pts;
  }

  // ================= 1. TAIL (peeking on side) =================
  ctx.save();
  const tailGrad = ctx.createRadialGradient(280, 770, 20, 270, 770, 70);
  tailGrad.addColorStop(0, '#fde8ec');
  tailGrad.addColorStop(0.6, '#e8b8c2');
  tailGrad.addColorStop(1, '#caa0a8');
  ctx.fillStyle = tailGrad;
  ctx.beginPath();
  ctx.arc(280, 770, 58, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 450; i++) {
    const a = random() * Math.PI * 2;
    const r = random() * 56;
    drawFurStroke(280 + Math.cos(a) * r, 770 + Math.sin(a) * r, a, 14, 1.3, highlightFurPalette[Math.floor(random() * highlightFurPalette.length)]);
  }
  ctx.restore();

  // ================= 2. BODY / TUMMY =================
  function drawBodyPath(c) {
    c.beginPath();
    c.moveTo(350, 480);
    c.bezierCurveTo(270, 560, 240, 720, 310, 810);
    c.bezierCurveTo(370, 880, 650, 880, 710, 810);
    c.bezierCurveTo(780, 720, 750, 560, 674, 480);
    c.bezierCurveTo(610, 440, 410, 440, 350, 480);
    c.closePath();
  }

  // Base render body
  ctx.save();
  drawBodyPath(ctx);
  const bodyGrad = ctx.createRadialGradient(512, 640, 70, 512, 680, 280);
  bodyGrad.addColorStop(0, '#fae1e6');
  bodyGrad.addColorStop(0.5, '#eebec7');
  bodyGrad.addColorStop(0.85, '#dc9fa9');
  bodyGrad.addColorStop(1, '#be838d');
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  // Shadow under neck
  const neckShadow = ctx.createRadialGradient(512, 480, 10, 512, 490, 140);
  neckShadow.addColorStop(0, 'rgba(125, 75, 85, 0.4)');
  neckShadow.addColorStop(1, 'rgba(125, 75, 85, 0)');
  ctx.fillStyle = neckShadow;
  ctx.fill();
  ctx.restore();

  // Fluffy tummy fur
  fillFurTexture(drawBodyPath, [250, 460, 520, 420], bodyFurPalette, 3200, Math.PI / 2, 0.8, 18);
  const bodyPoly = pointsFromCurves(drawBodyPath);
  furEdge(bodyPoly, bodyFurPalette, 700, 18, 0);

  // Soft tummy center highlight
  function drawTummyCenter(c) {
    c.beginPath();
    c.ellipse(512, 680, 140, 130, 0, 0, Math.PI * 2);
  }
  fillFurTexture(drawTummyCenter, [372, 550, 280, 260], highlightFurPalette, 1800, Math.PI / 2, 0.6, 16);

  // Authentic Jellycat woven fabric hip tag
  ctx.save();
  ctx.translate(300, 790);
  ctx.rotate(-0.35);
  ctx.fillStyle = 'rgba(70, 50, 55, 0.25)';
  ctx.fillRect(-2, 4, 34, 48); // tag shadow
  ctx.fillStyle = '#1c2438'; // deep classic navy Jellycat tag
  ctx.beginPath();
  ctx.roundRect(0, 0, 32, 46, [3, 3, 4, 4]);
  ctx.fill();
  // Tag stitching line
  ctx.strokeStyle = '#2d3b59';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(3, 3, 26, 40);
  // JellyCat iconic playful cat logo silhouette hint in soft cream/blue
  ctx.fillStyle = '#f0e6d2';
  ctx.beginPath();
  ctx.arc(16, 20, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(11, 16);
  ctx.lineTo(13, 10);
  ctx.lineTo(16, 14);
  ctx.lineTo(19, 10);
  ctx.lineTo(21, 16);
  ctx.fill();
  ctx.restore();

  // ================= 3. FEET / LEGS =================
  function drawFoot(isLeft) {
    const mx = isLeft ? 360 : 664;
    const my = 800;
    const angle = isLeft ? -0.25 : 0.25;

    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(angle);

    function footPath(c) {
      c.beginPath();
      c.ellipse(0, 0, 85, 115, isLeft ? 0.2 : -0.2, 0, Math.PI * 2);
    }

    footPath(ctx);
    const footGrad = ctx.createRadialGradient(-10, -20, 20, 0, 0, 110);
    footGrad.addColorStop(0, '#fce4e8');
    footGrad.addColorStop(0.5, '#eab6bf');
    footGrad.addColorStop(0.9, '#cf97a1');
    footGrad.addColorStop(1, '#b47b85');
    ctx.fillStyle = footGrad;
    ctx.fill();

    // Soft paw pad indication
    const padGrad = ctx.createRadialGradient(0, 15, 10, 0, 15, 60);
    padGrad.addColorStop(0, 'rgba(255, 235, 238, 0.45)');
    padGrad.addColorStop(1, 'rgba(234, 182, 191, 0)');
    ctx.fillStyle = padGrad;
    ctx.beginPath();
    ctx.ellipse(0, 15, 45, 60, 0, 0, Math.PI * 2);
    ctx.fill();

    // Leg fur texture
    const footPoly = pointsFromCurves(footPath);
    fillFurTexture(footPath, [-85, -115, 170, 230], bodyFurPalette, 1200, Math.PI / 2, 0.7, 14);
    furEdge(footPoly, bodyFurPalette, 400, 14, 0);

    // Toe separation indentations (gentle soft plush folds)
    ctx.strokeStyle = 'rgba(148, 92, 102, 0.25)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-20, 60);
    ctx.quadraticCurveTo(-18, 80, -22, 100);
    ctx.moveTo(18, 60);
    ctx.quadraticCurveTo(20, 80, 22, 100);
    ctx.stroke();

    ctx.restore();
  }

  drawFoot(true);
  drawFoot(false);

  // ================= 4. ARMS =================
  function drawArm(isLeft) {
    const sign = isLeft ? -1 : 1;
    ctx.save();

    function armPath(c) {
      c.beginPath();
      c.moveTo(512 + sign * 140, 480);
      c.bezierCurveTo(512 + sign * 190, 520, 512 + sign * 180, 680, 512 + sign * 110, 710);
      c.bezierCurveTo(512 + sign * 60, 730, 512 + sign * 40, 680, 512 + sign * 70, 620);
      c.bezierCurveTo(512 + sign * 90, 570, 512 + sign * 80, 520, 512 + sign * 100, 480);
      c.closePath();
    }

    armPath(ctx);
    const armGrad = ctx.createLinearGradient(512 + sign * 160, 480, 512 + sign * 80, 710);
    armGrad.addColorStop(0, '#f1c2cb');
    armGrad.addColorStop(0.5, '#e2aab4');
    armGrad.addColorStop(1, '#c88a95');
    ctx.fillStyle = armGrad;
    ctx.fill();

    const armPoly = pointsFromCurves(armPath);
    fillFurTexture(armPath, [300, 470, 424, 260], bodyFurPalette, 1400, Math.PI / 2 + sign * 0.2, 0.6, 15);
    furEdge(armPoly, bodyFurPalette, 350, 15, 0);

    ctx.restore();
  }

  drawArm(true);
  drawArm(false);

  // ================= 5. HEAD & CHEEKS =================
  // Classic JellyCat bashful bunny has a slightly pear-shaped head with chubby baby cheeks
  function drawHeadPath(c) {
    c.beginPath();
    // Crown
    c.moveTo(512, 280);
    c.bezierCurveTo(580, 280, 640, 310, 660, 370);
    // Right plump cheek
    c.bezierCurveTo(685, 430, 665, 525, 590, 555);
    // Chin
    c.bezierCurveTo(550, 570, 474, 570, 434, 555);
    // Left plump cheek
    c.bezierCurveTo(359, 525, 339, 430, 364, 370);
    // Crown left
    c.bezierCurveTo(384, 310, 444, 280, 512, 280);
    c.closePath();
  }

  ctx.save();
  drawHeadPath(ctx);
  const headGrad = ctx.createRadialGradient(505, 410, 40, 512, 420, 190);
  headGrad.addColorStop(0, '#fce4e8');
  headGrad.addColorStop(0.45, '#f0bdc6');
  headGrad.addColorStop(0.8, '#dd9fa9');
  headGrad.addColorStop(1, '#bd7e89');
  ctx.fillStyle = headGrad;
  ctx.fill();
  ctx.restore();

  fillFurTexture(drawHeadPath, [340, 275, 344, 300], bodyFurPalette, 3600, Math.PI / 2, 0.9, 14);
  const headPoly = pointsFromCurves(drawHeadPath);
  furEdge(headPoly, bodyFurPalette, 650, 15, 0);

  // Fluffy chin & muzzle mound (raised plush area)
  function drawMuzzleMound(c) {
    c.beginPath();
    c.ellipse(512, 475, 82, 55, 0, 0, Math.PI * 2);
  }
  ctx.save();
  drawMuzzleMound(ctx);
  const muzzleGrad = ctx.createRadialGradient(512, 465, 10, 512, 475, 80);
  muzzleGrad.addColorStop(0, '#fff0f3');
  muzzleGrad.addColorStop(0.6, '#f3c7d0');
  muzzleGrad.addColorStop(1, 'rgba(235, 186, 194, 0)');
  ctx.fillStyle = muzzleGrad;
  ctx.fill();
  ctx.restore();

  fillFurTexture(drawMuzzleMound, [430, 420, 164, 110], highlightFurPalette, 1200, Math.PI / 2, 0.8, 12);

  // ================= 6. EARS (Signature Bashful Bunny Lop Ears) =================
  // Long, drooping down past the shoulders, wonderfully soft and floppy
  function drawBashfulEar(isLeft) {
    const sign = isLeft ? -1 : 1;
    ctx.save();

    function outerEarPath(c) {
      c.beginPath();
      // Attach to crown
      c.moveTo(512 + sign * 75, 300);
      // Outer drop curve
      c.bezierCurveTo(512 + sign * 160, 310, 512 + sign * 260, 440, 512 + sign * 270, 580);
      c.bezierCurveTo(512 + sign * 278, 680, 512 + sign * 225, 785, 512 + sign * 145, 795);
      // Rounded tip
      c.bezierCurveTo(512 + sign * 90, 800, 512 + sign * 75, 750, 512 + sign * 95, 680);
      // Inner edge curving back up over shoulder
      c.bezierCurveTo(512 + sign * 115, 600, 512 + sign * 135, 450, 512 + sign * 45, 340);
      c.bezierCurveTo(512 + sign * 35, 310, 512 + sign * 50, 298, 512 + sign * 75, 300);
      c.closePath();
    }

    // Outer ear shadow behind
    ctx.shadowColor = 'rgba(80, 45, 55, 0.28)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 12;
    outerEarPath(ctx);
    const earGrad = ctx.createLinearGradient(512 + sign * 100, 300, 512 + sign * 200, 780);
    earGrad.addColorStop(0, '#f3c4cd');
    earGrad.addColorStop(0.4, '#e5abb5');
    earGrad.addColorStop(0.8, '#d4949f');
    earGrad.addColorStop(1, '#b7737f');
    ctx.fillStyle = earGrad;
    ctx.fill();

    ctx.shadowColor = 'transparent';

    // Fur on outer ear
    const earBBox = isLeft ? [220, 290, 260, 520] : [530, 290, 260, 520];
    fillFurTexture(outerEarPath, earBBox, bodyFurPalette, 2500, Math.PI * 0.52 + sign * 0.1, 0.4, 16);
    const earPoly = pointsFromCurves(outerEarPath);
    furEdge(earPoly, bodyFurPalette, 600, 16, sign * 0.1);

    // Inner ear velvety fold/indentation
    function innerEarPath(c) {
      c.beginPath();
      c.moveTo(512 + sign * 80, 335);
      c.bezierCurveTo(512 + sign * 140, 360, 512 + sign * 215, 470, 512 + sign * 215, 590);
      c.bezierCurveTo(512 + sign * 215, 680, 512 + sign * 170, 740, 512 + sign * 135, 740);
      c.bezierCurveTo(512 + sign * 110, 740, 512 + sign * 105, 700, 512 + sign * 120, 640);
      c.bezierCurveTo(512 + sign * 140, 550, 512 + sign * 145, 430, 512 + sign * 68, 355);
      c.closePath();
    }

    ctx.save();
    innerEarPath(ctx);
    const innerGrad = ctx.createLinearGradient(512 + sign * 80, 340, 512 + sign * 180, 740);
    innerGrad.addColorStop(0, 'rgba(255, 230, 235, 0.85)');
    innerGrad.addColorStop(0.5, 'rgba(245, 202, 210, 0.7)');
    innerGrad.addColorStop(1, 'rgba(224, 166, 175, 0.6)');
    ctx.fillStyle = innerGrad;
    ctx.fill();

    // Velvety fine inner fur
    fillFurTexture(innerEarPath, earBBox, highlightFurPalette, 1400, Math.PI * 0.52 + sign * 0.05, 0.3, 11);
    ctx.restore();

    ctx.restore();
  }

  // Draw lop ears gracefully framing the bunny
  drawBashfulEar(true);
  drawBashfulEar(false);

  // ================= 7. FACE: EYES (Glossy Black Safety Bead Eyes) =================
  // Wide-set, nestled lovingly deep inside plush fur
  function drawBeadEye(x, y, isLeft) {
    ctx.save();

    // Eye socket fur recession shadow
    const socketGrad = ctx.createRadialGradient(x, y, 8, x, y, 26);
    socketGrad.addColorStop(0, 'rgba(110, 65, 75, 0.6)');
    socketGrad.addColorStop(0.6, 'rgba(140, 85, 95, 0.25)');
    socketGrad.addColorStop(1, 'rgba(180, 120, 130, 0)');
    ctx.fillStyle = socketGrad;
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();

    // Main dark glass bead
    const r = 12.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    const eyeGrad = ctx.createRadialGradient(x - 3, y - 4, 1, x, y, r);
    eyeGrad.addColorStop(0, '#2d2527');
    eyeGrad.addColorStop(0.6, '#151113');
    eyeGrad.addColorStop(1, '#080607');
    ctx.fillStyle = eyeGrad;
    ctx.fill();

    // Subtle dark rim bevel
    ctx.strokeStyle = '#020102';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Warm bounce reflection from ground on bottom of eye
    const bounceGrad = ctx.createRadialGradient(x + 2, y + 6, 1, x + 2, y + 6, 7);
    bounceGrad.addColorStop(0, 'rgba(220, 170, 178, 0.35)');
    bounceGrad.addColorStop(1, 'rgba(200, 150, 160, 0)');
    ctx.fillStyle = bounceGrad;
    ctx.beginPath();
    ctx.arc(x, y, r - 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Crisp high-gloss window catchlight reflection
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(x - 3.8, y - 4.2, 3.8, 2.8, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Tiny secondary sparkle
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.arc(x + 4.2, y + 3.8, 1.4, 0, Math.PI * 2);
    ctx.fill();

    // Fur wisps overlapping eye rim for that nestled plush toy look
    const overlapAngle = isLeft ? 0.3 : -0.3;
    for (let i = 0; i < 28; i++) {
      const a = (random() - 0.5) * Math.PI + (isLeft ? Math.PI : 0);
      const ex = x + Math.cos(a) * (r + 4);
      const ey = y + Math.sin(a) * (r + 4);
      drawFurStroke(ex, ey, a + Math.PI + overlapAngle, 7, 1.2, furHighlight);
    }

    ctx.restore();
  }

  const eyeY = 412;
  drawBeadEye(442, eyeY, true);
  drawBeadEye(582, eyeY, false);

  // ================= 8. NOSE & MOUTH (Soft Embroidered Pink Suede) =================
  ctx.save();
  const noseX = 512;
  const noseY = 462;

  // Nose shadow
  const noseShadow = ctx.createRadialGradient(noseX, noseY + 4, 4, noseX, noseY + 8, 22);
  noseShadow.addColorStop(0, 'rgba(120, 65, 75, 0.35)');
  noseShadow.addColorStop(1, 'rgba(120, 65, 75, 0)');
  ctx.fillStyle = noseShadow;
  ctx.beginPath();
  ctx.ellipse(noseX, noseY + 6, 20, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Signature Jellycat inverted soft triangular nose with rounded vertices
  function nosePath(c) {
    c.beginPath();
    c.moveTo(noseX - 18, noseY - 8);
    c.quadraticCurveTo(noseX, noseY - 12, noseX + 18, noseY - 8);
    c.quadraticCurveTo(noseX + 20, noseY + 2, noseX + 3, noseY + 12);
    c.quadraticCurveTo(noseX, noseY + 14, noseX - 3, noseY + 12);
    c.quadraticCurveTo(noseX - 20, noseY + 2, noseX - 18, noseY - 8);
    c.closePath();
  }

  nosePath(ctx);
  const noseGrad = ctx.createLinearGradient(noseX, noseY - 12, noseX, noseY + 14);
  noseGrad.addColorStop(0, '#f4aab6');
  noseGrad.addColorStop(0.5, '#e58c9b');
  noseGrad.addColorStop(1, '#c86f7e');
  ctx.fillStyle = noseGrad;
  ctx.fill();

  // Fine embroidered thread texture on nose
  ctx.strokeStyle = 'rgba(255, 230, 235, 0.45)';
  ctx.lineWidth = 1;
  for (let ny = noseY - 8; ny <= noseY + 10; ny += 2) {
    ctx.beginPath();
    ctx.moveTo(noseX - 15, ny);
    ctx.lineTo(noseX + 15, ny);
    ctx.stroke();
  }

  // Soft nose top highlight
  ctx.fillStyle = 'rgba(255, 240, 243, 0.6)';
  ctx.beginPath();
  ctx.ellipse(noseX, noseY - 6, 12, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Vertical cleft thread seam & bashful smile
  ctx.strokeStyle = '#9e4e5e';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';

  // Seam from nose to upper lip
  ctx.beginPath();
  ctx.moveTo(noseX, noseY + 12);
  ctx.lineTo(noseX, noseY + 26);
  ctx.stroke();

  // Gentle sweet bashful smile curves
  ctx.beginPath();
  ctx.moveTo(noseX - 22, noseY + 34);
  ctx.quadraticCurveTo(noseX - 12, noseY + 39, noseX, noseY + 26);
  ctx.quadraticCurveTo(noseX + 12, noseY + 39, noseX + 22, noseY + 34);
  ctx.stroke();

  // Soft rosy blush on chubby cheeks
  function drawCheekBlush(cx, cy) {
    const blush = ctx.createRadialGradient(cx, cy, 5, cx, cy, 52);
    blush.addColorStop(0, 'rgba(235, 125, 142, 0.28)');
    blush.addColorStop(0.6, 'rgba(235, 135, 150, 0.12)');
    blush.addColorStop(1, 'rgba(235, 140, 150, 0)');
    ctx.fillStyle = blush;
    ctx.beginPath();
    ctx.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx.fill();
  }
  drawCheekBlush(395, 470);
  drawCheekBlush(629, 470);

  ctx.restore();

  // ================= 9. FINAL POLISH: Delicate Stray Wisps & Dreamy Bloom =================
  ctx.save();
  // Stray fluff along ears, top of head, arms
  for (let i = 0; i < 180; i++) {
    const crownX = 400 + random() * 224;
    const crownY = 280 + random() * 40;
    drawFurStroke(crownX, crownY, -Math.PI / 2 + (random() - 0.5) * 0.8, 14, 1.0, furHighlight);
  }

  // Soft overall photographic vignette
  const vignette = ctx.createRadialGradient(512, 512, 360, 512, 512, 680);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(130, 95, 100, 0.14)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle warm color grading overlay
  ctx.globalCompositeOperation = 'soft-light';
  ctx.fillStyle = 'rgba(255, 220, 210, 0.2)';
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.restore();
}