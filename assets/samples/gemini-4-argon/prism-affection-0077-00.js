async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Simple deterministic PRNG for rich procedural details
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // --- 1. NIGHT SKY ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 340);
  skyGrad.addColorStop(0, '#02040a');
  skyGrad.addColorStop(0.5, '#06101e');
  skyGrad.addColorStop(0.85, '#0d2232');
  skyGrad.addColorStop(1, '#153243');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 340);

  // --- 2. STARS & MILKY WAY ---
  ctx.save();
  for (let i = 0; i < 600; i++) {
    const x = rand() * 512;
    const y = rand() * 300;
    const r = rand() * 1.1;
    const alpha = Math.pow(rand(), 2) * 0.9 * (1 - y / 320);
    
    // Milky way diagonal band concentration
    const bandDist = Math.abs((x - y * 1.2) - 100);
    if (bandDist < 120 && rand() > 0.4) {
      ctx.fillStyle = `rgba(200, 220, 255, ${alpha * 0.5})`;
      ctx.beginPath();
      ctx.arc(x + (rand() - 0.5) * 30, y + (rand() - 0.5) * 30, r * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = rand() > 0.85 ? `rgba(255, 225, 200, ${alpha})` : `rgba(220, 240, 255, ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Bright star glow
    if (r > 1.0 && alpha > 0.6) {
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.3})`;
      ctx.beginPath();
      ctx.arc(x, y, r * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // --- 3. AURORA BOREALIS ---
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Ambient aurora glow in sky
  const ambientAurora = ctx.createRadialGradient(256, 120, 20, 256, 150, 300);
  ambientAurora.addColorStop(0, 'rgba(20, 230, 140, 0.22)');
  ambientAurora.addColorStop(0.5, 'rgba(10, 150, 130, 0.1)');
  ambientAurora.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = ambientAurora;
  ctx.fillRect(0, 0, 512, 340);

  function drawAuroraCurtain(points, height, baseAlpha, hueShift = 0) {
    // Interpolate spline
    const spline = [];
    const steps = 450;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * (points.length - 1);
      const idx = Math.floor(t);
      const f = t - idx;
      const p0 = points[Math.max(0, idx - 1)];
      const p1 = points[idx];
      const p2 = points[Math.min(points.length - 1, idx + 1)];
      const p3 = points[Math.min(points.length - 1, idx + 2)];

      // Catmull-Rom spline
      const x = 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * f + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * f * f + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * f * f * f);
      const y = 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * f + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * f * f + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * f * f * f);
      spline.push({ x, y });
    }

    for (let i = 0; i < spline.length; i++) {
      const pt = spline[i];
      const prog = i / spline.length;
      const edgeFade = Math.sin(prog * Math.PI);
      
      // High frequency ray streaks + low frequency folds
      const rayNoise = (Math.sin(i * 0.35) * 0.3 + Math.sin(i * 1.1) * 0.2 + Math.cos(i * 2.3) * 0.15 + 0.5);
      const alpha = baseAlpha * edgeFade * (0.3 + 0.7 * rayNoise);
      const localH = height * (0.6 + 0.5 * Math.sin(prog * Math.PI * 3 + hueShift) + 0.25 * rayNoise);

      const grad = ctx.createLinearGradient(pt.x, pt.y, pt.x + ( pt.x - 256 ) * 0.08, pt.y - localH);
      grad.addColorStop(0, `rgba(120, 255, 190, 0)`);
      grad.addColorStop(0.06, `rgba(140, 255, 200, ${alpha * 1.6})`); // Bright lower edge
      grad.addColorStop(0.20, `rgba(20, 235, 130, ${alpha * 1.1})`);
      grad.addColorStop(0.55, `rgba(15, 150, 145, ${alpha * 0.5})`);
      grad.addColorStop(0.85, `rgba(130, 40, 160, ${alpha * 0.25})`); // High altitude violet/magenta
      grad.addColorStop(1, `rgba(90, 10, 120, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      const tilt = (pt.x - 256) * 0.08;
      ctx.moveTo(pt.x - 1.5, pt.y);
      ctx.lineTo(pt.x + 1.5, pt.y);
      ctx.lineTo(pt.x + tilt + 2.5, pt.y - localH);
      ctx.lineTo(pt.x + tilt - 2.5, pt.y - localH);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Curtain 1 (Background faint sweeping arc)
  drawAuroraCurtain([
    { x: -30, y: 200 },
    { x: 100, y: 150 },
    { x: 240, y: 175 },
    { x: 380, y: 120 },
    { x: 540, y: 160 }
  ], 130, 0.055, 1.2);

  // Curtain 2 (Midground dramatic fold)
  drawAuroraCurtain([
    { x: 40, y: 240 },
    { x: 150, y: 190 },
    { x: 110, y: 145 },
    { x: 260, y: 115 },
    { x: 410, y: 155 },
    { x: 360, y: 195 },
    { x: 530, y: 215 }
  ], 150, 0.075, 2.5);

  // Curtain 3 (Hero bright swirling ribbon)
  drawAuroraCurtain([
    { x: -20, y: 130 },
    { x: 90, y: 105 },
    { x: 210, y: 145 },
    { x: 175, y: 185 },
    { x: 310, y: 210 },
    { x: 450, y: 165 },
    { x: 540, y: 180 }
  ], 165, 0.09, 0.0);

  ctx.restore();

  // --- 4. DISTANT ARCTIC MOUNTAINS ---
  function drawMountainRange(baseY, maxPeak, seedOffset, darkColor, litColor, hasSnowHighlights) {
    ctx.save();
    const pts = [];
    const segs = 64;
    for (let i = 0; i <= segs; i++) {
      const x = (i / segs) * 512;
      const n1 = Math.sin(i * 0.25 + seedOffset) * 0.5 + 0.5;
      const n2 = Math.cos(i * 0.6 - seedOffset * 2) * 0.25;
      const n3 = Math.sin(i * 1.7 + seedOffset) * 0.1;
      // Flatten slightly near the middle-left for composition balance
      const env = 0.4 + 0.6 * Math.pow(Math.sin((i / segs) * Math.PI), 0.7);
      const y = baseY - (n1 + n2 + n3) * maxPeak * env;
      pts.push({ x, y });
    }

    ctx.beginPath();
    ctx.moveTo(0, 350);
    pts.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(512, 350);
    ctx.closePath();

    const mGrad = ctx.createLinearGradient(0, baseY - maxPeak, 0, baseY + 20);
    mGrad.addColorStop(0, litColor);
    mGrad.addColorStop(1, darkColor);
    ctx.fillStyle = mGrad;
    ctx.fill();

    // Ridges & Aurora Rim Light
    if (hasSnowHighlights) {
      for (let i = 1; i < pts.length - 1; i++) {
        if (pts[i].y < pts[i - 1].y && pts[i].y < pts[i + 1].y) {
          // Peak found: draw ridge down
          const p = pts[i];
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          let rx = p.x, ry = p.y;
          for (let s = 0; s < 6; s++) {
            rx += (rand() - 0.35) * 10;
            ry += 6 + rand() * 6;
            ctx.lineTo(rx, ry);
          }
          ctx.lineTo(p.x + 25, p.y + 40);
          ctx.closePath();
          const ridgeGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + 45);
          ridgeGrad.addColorStop(0, 'rgba(60, 170, 165, 0.28)');
          ridgeGrad.addColorStop(1, 'rgba(15, 45, 65, 0)');
          ctx.fillStyle = ridgeGrad;
          ctx.fill();
        }
      }
      // Subtle top edge rim glow
      ctx.strokeStyle = 'rgba(90, 220, 185, 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
      ctx.stroke();
    }
    ctx.restore();
  }

  drawMountainRange(305, 55, 1.1, '#071320', '#123244', false);
  drawMountainRange(312, 42, 3.7, '#091826', '#1a4354', true);

  // Horizon atmospheric mist
  const mistGrad = ctx.createLinearGradient(0, 275, 0, 325);
  mistGrad.addColorStop(0, 'rgba(20, 70, 80, 0)');
  mistGrad.addColorStop(0.5, 'rgba(30, 105, 105, 0.25)');
  mistGrad.addColorStop(1, 'rgba(10, 35, 50, 0)');
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, 275, 512, 50);

  // --- 5. SNOWFIELD & TERRAIN ---
  const snowBaseGrad = ctx.createLinearGradient(0, 300, 0, 512);
  snowBaseGrad.addColorStop(0, '#0d2636');
  snowBaseGrad.addColorStop(0.3, '#0a2030');
  snowBaseGrad.addColorStop(0.7, '#071726');
  snowBaseGrad.addColorStop(1, '#040d18');
  ctx.fillStyle = snowBaseGrad;
  ctx.fillRect(0, 300, 512, 212);

  // Overlapping snow drifts
  const drifts = [
    { y0: 308, y1: 315, cy: 295, colTop: '#194756', colBot: '#0b2132' },
    { y0: 335, y1: 325, cy: 345, colTop: '#1e5260', colBot: '#091d2e' },
    { y0: 380, y1: 365, cy: 350, colTop: '#184452', colBot: '#081826' },
    { y0: 430, y1: 445, cy: 415, colTop: '#153b4a', colBot: '#05101c' },
  ];

  drifts.forEach((d) => {
    ctx.beginPath();
    ctx.moveTo(0, d.y0);
    ctx.quadraticCurveTo(256, d.cy, 512, d.y1);
    ctx.lineTo(512, 512);
    ctx.lineTo(0, 512);
    ctx.closePath();
    const g = ctx.createLinearGradient(0, Math.min(d.y0, d.y1, d.cy), 0, 512);
    g.addColorStop(0, d.colTop);
    g.addColorStop(0.4, d.colBot);
    g.addColorStop(1, '#040b14');
    ctx.fillStyle = g;
    ctx.fill();
  });

  // Frozen ice pond / glazed snow patch in foreground (reflects aurora & igloo)
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(240, 445, 160, 28, -0.04, 0, Math.PI * 2);
  ctx.clip();

  const iceReflect = ctx.createLinearGradient(100, 415, 380, 475);
  iceReflect.addColorStop(0, 'rgba(20, 150, 120, 0.15)');
  iceReflect.addColorStop(0.5, 'rgba(40, 210, 150, 0.28)');
  iceReflect.addColorStop(0.8, 'rgba(255, 160, 70, 0.25)');
  iceReflect.addColorStop(1, 'rgba(15, 80, 100, 0.1)');
  ctx.fillStyle = iceReflect;
  ctx.fillRect(70, 410, 350, 75);

  // Horizontal ice striations
  ctx.strokeStyle = 'rgba(160, 240, 220, 0.12)';
  ctx.lineWidth = 0.7;
  for (let i = 0; i < 40; i++) {
    const iy = 418 + rand() * 54;
    const ix = 100 + rand() * 260;
    const len = 15 + rand() * 50;
    ctx.beginPath();
    ctx.moveTo(ix, iy);
    ctx.lineTo(ix + len, iy);
    ctx.stroke();
  }
  ctx.restore();

  // Warm Ground Spill from Igloo Entrance & Dome
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  
  // Wide ambient dome glow on snow
  const domeGroundGlow = ctx.createRadialGradient(345, 365, 10, 345, 375, 150);
  domeGroundGlow.addColorStop(0, 'rgba(255, 150, 50, 0.45)');
  domeGroundGlow.addColorStop(0.5, 'rgba(240, 110, 30, 0.18)');
  domeGroundGlow.addColorStop(1, 'rgba(200, 70, 10, 0)');
  ctx.fillStyle = domeGroundGlow;
  ctx.beginPath();
  ctx.ellipse(345, 375, 150, 48, 0, 0, Math.PI * 2);
  ctx.fill();

  // Intense beam spilling out of the tunnel entrance (facing left/front-left)
  ctx.translate(258, 376);
  ctx.rotate(0.12);
  const tunnelLight = ctx.createRadialGradient(0, 0, 2, -65, 10, 145);
  tunnelLight.addColorStop(0, 'rgba(255, 240, 180, 0.95)');
  tunnelLight.addColorStop(0.2, 'rgba(255, 180, 70, 0.75)');
  tunnelLight.addColorStop(0.55, 'rgba(240, 110, 30, 0.3)');
  tunnelLight.addColorStop(1, 'rgba(200, 60, 10, 0)');
  ctx.fillStyle = tunnelLight;
  ctx.beginPath();
  ctx.ellipse(-55, 6, 135, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // --- 6. ILLUMINATED ICE IGLOO ---
  const igX = 350;
  const igY = 362;
  const igRx = 78;
  const igRy = 68;

  // 6a. Outer atmospheric warm aura around igloo
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const igAura = ctx.createRadialGradient(igX - 10, igY - 20, 20, igX - 10, igY - 20, 115);
  igAura.addColorStop(0, 'rgba(255, 160, 60, 0.35)');
  igAura.addColorStop(0.6, 'rgba(255, 100, 30, 0.1)');
  igAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = igAura;
  ctx.beginPath();
  ctx.arc(igX - 10, igY - 20, 115, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 6b. Main Dome Base (Subsurface Scattering Gradient)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(igX - igRx, igY);
  ctx.ellipse(igX, igY, igRx, igRy, 0, Math.PI, 0, false);
  ctx.quadraticCurveTo(igX, igY + 14, igX - igRx, igY);
  ctx.closePath();
  ctx.clip();

  // Internal lantern core glow + icy blue-teal outer shell
  const domeGrad = ctx.createRadialGradient(igX - 14, igY - 12, 6, igX - 5, igY - 22, igRx * 1.08);
  domeGrad.addColorStop(0, '#fff7d6');
  domeGrad.addColorStop(0.22, '#ffbe55');
  domeGrad.addColorStop(0.50, '#e87524');
  domeGrad.addColorStop(0.76, '#6e4c4b');
  domeGrad.addColorStop(0.92, '#22556e');
  domeGrad.addColorStop(1, '#368899');
  ctx.fillStyle = domeGrad;
  ctx.fillRect(igX - igRx, igY - igRy, igRx * 2, igRy + 20);

  // 6c. Individual Ice Blocks Texture & Shading
  const numRows = 7;
  for (let r = 0; r < numRows; r++) {
    const t0 = r / numRows;
    const t1 = (r + 1) / numRows;
    const a0 = t0 * (Math.PI * 0.47);
    const a1 = t1 * (Math.PI * 0.47);

    const y0 = igY - Math.sin(a0) * igRy;
    const y1 = igY - Math.sin(a1) * igRy;
    const w0 = Math.cos(a0) * igRx;
    const w1 = Math.cos(a1) * igRx;
    const sag0 = Math.cos(a0) * 10;
    const sag1 = Math.cos(a1) * 10;

    const cols = Math.max(3, Math.round(9 * Math.cos(a0)));
    const offset = (r % 2) * (0.5 / cols);

    for (let c = -1; c <= cols; c++) {
      const u0 = Math.max(0, Math.min(1, c / cols + offset));
      const u1 = Math.max(0, Math.min(1, (c + 1) / cols + offset));
      if (u1 <= u0) continue;

      const x00 = igX - w0 + u0 * 2 * w0;
      const x01 = igX - w0 + u1 * 2 * w0;
      const x10 = igX - w1 + u0 * 2 * w1;
      const x11 = igX - w1 + u1 * 2 * w1;

      const by00 = y0 + Math.sin(u0 * Math.PI) * sag0;
      const by01 = y0 + Math.sin(u1 * Math.PI) * sag0;
      const by10 = y1 + Math.sin(u0 * Math.PI) * sag1;
      const by11 = y1 + Math.sin(u1 * Math.PI) * sag1;

      ctx.beginPath();
      ctx.moveTo(x00, by00);
      ctx.lineTo(x01, by01);
      ctx.lineTo(x11, by11);
      ctx.lineTo(x10, by10);
      ctx.closePath();

      // Distance from internal light core
      const bx = (x00 + x01 + x10 + x11) * 0.25;
      const by = (by00 + by01 + by10 + by11) * 0.25;
      const dist = Math.hypot(bx - (igX - 15), by - (igY - 12));
      const normDist = Math.min(1, dist / igRx);

      // Slight block-to-block opacity/density variation
      const blockVar = (rand() - 0.5) * 0.16;
      if (blockVar > 0) {
        ctx.fillStyle = `rgba(12, 38, 56, ${blockVar + normDist * 0.15})`;
      } else {
        ctx.fillStyle = `rgba(255, 210, 120, ${-blockVar * (1 - normDist * 0.6)})`;
      }
      ctx.fill();

      // Glowing mortar seams (brighter near center, icy cyan at rim)
      if (normDist < 0.72) {
        ctx.strokeStyle = `rgba(255, 235, 165, ${(1 - normDist) * 0.75})`;
        ctx.lineWidth = 1.3;
      } else {
        ctx.strokeStyle = `rgba(110, 225, 220, 0.35)`;
        ctx.lineWidth = 1.0;
      }
      ctx.stroke();
    }
  }

  // Aurora green/cyan rim lighting on top-right of dome
  const domeRim = ctx.createRadialGradient(igX - 15, igY - 10, igRx * 0.75, igX, igY - 10, igRx * 1.02);
  domeRim.addColorStop(0, 'rgba(0, 0, 0, 0)');
  domeRim.addColorStop(0.8, 'rgba(40, 220, 175, 0)');
  domeRim.addColorStop(1, 'rgba(90, 250, 200, 0.55)');
  ctx.fillStyle = domeRim;
  ctx.fillRect(igX - igRx, igY - igRy, igRx * 2, igRy + 20);
  ctx.restore();

  // 6d. Igloo Entrance Tunnel (protruding left-forward)
  const tunX = 282;
  const tunY = 368;
  ctx.save();
  // Tunnel exterior body
  ctx.beginPath();
  ctx.moveTo(tunX - 24, tunY + 6);
  ctx.quadraticCurveTo(tunX - 24, tunY - 34, tunX - 2, tunY - 34);
  ctx.lineTo(tunX + 32, tunY - 30);
  ctx.quadraticCurveTo(tunX + 45, tunY - 10, tunX + 26, tunY + 9);
  ctx.closePath();

  const tunExtGrad = ctx.createLinearGradient(tunX - 10, tunY - 34, tunX + 20, tunY + 10);
  tunExtGrad.addColorStop(0, '#2e7c8a');
  tunExtGrad.addColorStop(0.4, '#5c6b64');
  tunExtGrad.addColorStop(0.8, '#d97a2b');
  tunExtGrad.addColorStop(1, '#ffba52');
  ctx.fillStyle = tunExtGrad;
  ctx.fill();

  // Tunnel block lines
  ctx.strokeStyle = 'rgba(255, 215, 140, 0.45)';
  ctx.lineWidth = 1.1;
  for (let i = 1; i <= 3; i++) {
    const tx = tunX - 18 + i * 11;
    ctx.beginPath();
    ctx.moveTo(tx, tunY + 7);
    ctx.quadraticCurveTo(tx, tunY - 30, tx + 10, tunY - 32);
    ctx.stroke();
  }

  // Glowing Tunnel Archway Opening
  ctx.beginPath();
  ctx.moveTo(tunX - 23, tunY + 6);
  ctx.quadraticCurveTo(tunX - 23, tunY - 28, tunX - 4, tunY - 28);
  ctx.quadraticCurveTo(tunX + 12, tunY - 28, tunX + 10, tunY + 8);
  ctx.closePath();

  const archGrad = ctx.createRadialGradient(tunX - 3, tunY - 4, 2, tunX - 5, tunY - 8, 28);
  archGrad.addColorStop(0, '#ffffff');
  archGrad.addColorStop(0.35, '#fff0b8');
  archGrad.addColorStop(0.7, '#ffae38');
  archGrad.addColorStop(1, '#c45112');
  ctx.fillStyle = archGrad;
  ctx.fill();

  // Ice arch rim thickness
  ctx.strokeStyle = '#ffdf9a';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.restore();

  // 6e. Snow Banked Around Igloo Base
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(235, 375);
  ctx.quadraticCurveTo(265, 368, 295, 376);
  ctx.quadraticCurveTo(350, 364, 435, 363);
  ctx.lineTo(445, 382);
  ctx.lineTo(235, 382);
  ctx.closePath();
  const bankGrad = ctx.createLinearGradient(250, 365, 435, 380);
  bankGrad.addColorStop(0, 'rgba(255, 180, 90, 0.6)');
  bankGrad.addColorStop(0.4, 'rgba(180, 100, 60, 0.45)');
  bankGrad.addColorStop(1, 'rgba(15, 50, 68, 0.85)');
  ctx.fillStyle = bankGrad;
  ctx.fill();
  ctx.restore();

  // --- 7. SOLITARY FIGURE (Looking up in wonder) ---
  const figX = 165;
  const figY = 418; // Feet position

  // 7a. Dual Cast Shadows on Snow
  ctx.save();
  // Long shadow cast to the left by the warm igloo light
  const shadowIgloo = ctx.createLinearGradient(figX, figY, figX - 115, figY + 28);
  shadowIgloo.addColorStop(0, 'rgba(3, 10, 18, 0.85)');
  shadowIgloo.addColorStop(0.5, 'rgba(5, 16, 28, 0.55)');
  shadowIgloo.addColorStop(1, 'rgba(5, 16, 28, 0)');
  ctx.fillStyle = shadowIgloo;
  ctx.beginPath();
  ctx.moveTo(figX - 8, figY - 2);
  ctx.lineTo(figX + 9, figY + 1);
  ctx.lineTo(figX - 105, figY + 32);
  ctx.lineTo(figX - 120, figY + 18);
  ctx.closePath();
  ctx.fill();

  // Soft ambient shadow right beneath boots
  const contactShadow = ctx.createRadialGradient(figX, figY, 2, figX, figY, 18);
  contactShadow.addColorStop(0, 'rgba(2, 6, 12, 0.9)');
  contactShadow.addColorStop(1, 'rgba(2, 6, 12, 0)');
  ctx.fillStyle = contactShadow;
  ctx.beginPath();
  ctx.ellipse(figX, figY + 1, 18, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 7b. Figure Body & Winter Parka
  ctx.save();

  // Define Path for Legs & Boots
  function traceLegs(c) {
    c.beginPath();
    // Left leg
    c.moveTo(figX - 9, figY - 38);
    c.lineTo(figX - 11, figY - 3);
    c.lineTo(figX - 4, figY - 3);
    c.lineTo(figX - 2, figY - 38);
    // Right leg (slightly forward/planted)
    c.moveTo(figX + 2, figY - 38);
    c.lineTo(figX + 3, figY);
    c.lineTo(figX + 11, figY);
    c.lineTo(figX + 10, figY - 38);
    c.closePath();
  }
  traceLegs(ctx);
  ctx.fillStyle = '#09131c';
  ctx.fill();

  // Warm rim light on right leg
  ctx.save();
  traceLegs(ctx);
  ctx.clip();
  ctx.strokeStyle = 'rgba(255, 165, 70, 0.7)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(figX + 10, figY - 38);
  ctx.lineTo(figX + 11, figY);
  ctx.stroke();
  ctx.restore();

  // Define Path for Parka Torso & Arms (slightly open stance, head tilted back)
  function traceParka(c) {
    c.beginPath();
    // Bottom hem of parka
    c.moveTo(figX - 14, figY - 35);
    // Left side & slightly relaxed arm
    c.quadraticCurveTo(figX - 18, figY - 54, figX - 16, figY - 72);
    // Left shoulder
    c.quadraticCurveTo(figX - 14, figY - 82, figX - 7, figY - 84);
    // Right shoulder
    c.lineTo(figX + 8, figY - 83);
    // Right arm & side (facing igloo)
    c.quadraticCurveTo(figX + 15, figY - 80, figX + 17, figY - 62);
    c.quadraticCurveTo(figX + 16, figY - 48, figX + 14, figY - 34);
    // Hem curve
    c.quadraticCurveTo(figX, figY - 31, figX - 14, figY - 35);
    c.closePath();
  }

  traceParka(ctx);
  const parkaGrad = ctx.createLinearGradient(figX - 16, figY - 80, figX + 16, figY - 40);
  parkaGrad.addColorStop(0, '#122936'); // Cool aurora-lit left side
  parkaGrad.addColorStop(0.45, '#0c1824'); // Deep dark core
  parkaGrad.addColorStop(0.85, '#2b2422');
  parkaGrad.addColorStop(1, '#7a4424'); // Warm igloo-lit right side
  ctx.fillStyle = parkaGrad;
  ctx.fill();

  // Parka details, folds, and dual rim lighting
  ctx.save();
  traceParka(ctx);
  ctx.clip();

  // Warm orange rim highlight on right side (from igloo)
  const warmRim = ctx.createLinearGradient(figX + 6, 0, figX + 17, 0);
  warmRim.addColorStop(0, 'rgba(255, 150, 50, 0)');
  warmRim.addColorStop(0.6, 'rgba(255, 160, 60, 0.5)');
  warmRim.addColorStop(1, 'rgba(255, 215, 130, 0.95)');
  ctx.fillStyle = warmRim;
  ctx.fillRect(figX + 5, figY - 86, 14, 55);

  // Cool emerald-cyan rim highlight on left side & shoulder (from aurora)
  const coolRim = ctx.createLinearGradient(figX - 18, figY - 85, figX - 6, figY - 60);
  coolRim.addColorStop(0, 'rgba(90, 245, 190, 0.8)');
  coolRim.addColorStop(0.5, 'rgba(40, 180, 160, 0.3)');
  coolRim.addColorStop(1, 'rgba(20, 100, 120, 0)');
  ctx.fillStyle = coolRim;
  ctx.fillRect(figX - 19, figY - 86, 15, 55);

  // Subtle horizontal down-jacket baffles/folds
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.lineWidth = 1;
  for (let py = figY - 72; py < figY - 36; py += 9) {
    ctx.beginPath();
    ctx.moveTo(figX - 15, py);
    ctx.quadraticCurveTo(figX, py + 2, figX + 15, py - 1);
    ctx.stroke();
  }
  ctx.restore();

  // 7c. Head & Faux-Fur Hood (tilted up gazing at the aurora)
  ctx.save();
  // Upturned head / cap
  ctx.beginPath();
  ctx.arc(figX, figY - 93, 7.5, 0, Math.PI * 2);
  ctx.fillStyle = '#0e1b26';
  ctx.fill();

  // Cyan aurora reflection on upturned forehead/visor
  ctx.strokeStyle = 'rgba(130, 255, 210, 0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(figX, figY - 93, 7.2, -Math.PI * 0.85, -Math.PI * 0.25);
  ctx.stroke();

  // Fur-trimmed hood resting around neck/shoulders
  ctx.beginPath();
  ctx.ellipse(figX, figY - 85, 11.5, 5.5, 0.08, 0, Math.PI * 2);
  const furGrad = ctx.createLinearGradient(figX - 12, figY - 88, figX + 12, figY - 82);
  furGrad.addColorStop(0, '#3a6e75');
  furGrad.addColorStop(0.4, '#1c2b36');
  furGrad.addColorStop(0.8, '#8a5a36');
  furGrad.addColorStop(1, '#ffbe6b');
  ctx.fillStyle = furGrad;
  ctx.fill();

  // Textured fur edge
  ctx.strokeStyle = 'rgba(255, 210, 150, 0.6)';
  ctx.lineWidth = 0.8;
  for (let a = -0.5; a < 1.5; a += 0.25) {
    const fx = figX + Math.cos(a) * 11;
    const fy = (figY - 85) + Math.sin(a) * 5;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.lineTo(fx + Math.cos(a) * 2.5, fy + Math.sin(a) * 2);
    ctx.stroke();
  }
  ctx.restore();

  // 7d. Faint Warm Breath Plume Rising in the Freezing Air
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const breathGrad = ctx.createRadialGradient(figX - 3, figY - 102, 1, figX - 6, figY - 108, 16);
  breathGrad.addColorStop(0, 'rgba(190, 245, 240, 0.28)');
  breathGrad.addColorStop(0.5, 'rgba(150, 220, 225, 0.12)');
  breathGrad.addColorStop(1, 'rgba(150, 220, 225, 0)');
  ctx.fillStyle = breathGrad;
  ctx.beginPath();
  ctx.ellipse(figX - 5, figY - 106, 12, 16, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore(); // End Figure

  // --- 8. FOOTPRINTS & FOREGROUND SNOW SPARKLES ---
  ctx.save();
  // Subtle trail of footprints leading to the figure
  const prints = [
    { x: 192, y: 424, r: 4.5 },
    { x: 180, y: 421, r: 4.2 },
    { x: 208, y: 427, r: 4.8 },
    { x: 225, y: 431, r: 5.0 },
  ];
  prints.forEach(p => {
    ctx.fillStyle = 'rgba(4, 12, 22, 0.55)';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.r, p.r * 0.42, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 175, 90, 0.28)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(p.x + 0.5, p.y + 0.5, p.r, p.r * 0.42, -0.15, -0.4, Math.PI * 0.6);
    ctx.stroke();
  });

  // Crystalline snow sparkles catching aurora & igloo light
  for (let i = 0; i < 280; i++) {
    const sx = rand() * 512;
    const sy = 315 + rand() * 197;
    const distToLight = Math.hypot(sx - 265, sy - 385);
    const size = (0.4 + rand() * 1.1) * (sy / 420);

    if (distToLight < 140 && rand() > 0.35) {
      // Warm gold-amber sparkle
      ctx.fillStyle = `rgba(255, 220, 150, ${0.3 + rand() * 0.6})`;
    } else if (rand() > 0.5) {
      // Cool aurora mint-cyan sparkle
      ctx.fillStyle = `rgba(140, 255, 220, ${0.15 + rand() * 0.45})`;
    } else {
      // Soft dark snow grain for micro-texture
      ctx.fillStyle = `rgba(3, 10, 18, ${0.2 + rand() * 0.3})`;
    }
    ctx.beginPath();
    ctx.arc(sx, sy, size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // --- 9. ATMOSPHERIC VIGNETTE & FINISHING POLISH ---
  const vignette = ctx.createRadialGradient(256, 240, 160, 256, 256, 370);
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(0.7, 'rgba(2, 6, 14, 0.15)');
  vignette.addColorStop(1, 'rgba(1, 3, 8, 0.55)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}