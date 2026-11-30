async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Utility noise / random helpers
  let seed = 42;
  function random() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }
  function noise2D(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    function hash(i, j) {
      let n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
      return n - Math.floor(n);
    }
    const tl = hash(xi, yi), tr = hash(xi + 1, yi);
    const bl = hash(xi, yi + 1), br = hash(xi + 1, yi + 1);
    const fx = xf * xf * (3 - 2 * xf);
    const fy = yf * yf * (3 - 2 * yf);
    return tl * (1 - fx) * (1 - fy) + tr * fx * (1 - fy) + bl * (1 - fx) * fy + br * fx * fy;
  }

  // --- 1. Background: Forest Canopy, Sky & Atmosphere ---
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 512);
  bgGrad.addColorStop(0, '#1c341e');
  bgGrad.addColorStop(0.4, '#1b3b22');
  bgGrad.addColorStop(0.8, '#142a17');
  bgGrad.addColorStop(1, '#0e1d10');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Distant Trees & Foliage bokeh
  for (let i = 0; i < 40; i++) {
    const tx = random() * 512;
    const ty = random() * 320;
    const r = 20 + random() * 45;
    const lum = 15 + random() * 30;
    const leafGrad = ctx.createRadialGradient(tx, ty, r * 0.1, tx, ty, r);
    leafGrad.addColorStop(0, `hsla(${100 + random() * 35}, 45%, ${lum + 12}%, 0.7)`);
    leafGrad.addColorStop(1, `hsla(${110 + random() * 30}, 55%, ${lum - 8}%, 0)`);
    ctx.fillStyle = leafGrad;
    ctx.beginPath();
    ctx.arc(tx, ty, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Distant Tree Trunks
  ctx.fillStyle = '#181b13';
  const trunkXs = [45, 95, 160, 390, 440, 485];
  trunkXs.forEach(x => {
    ctx.beginPath();
    const w = 14 + random() * 12;
    ctx.moveTo(x - w, 0);
    ctx.lineTo(x + w, 0);
    ctx.lineTo(x + w * 1.5, 512);
    ctx.lineTo(x - w * 1.5, 512);
    ctx.fill();
  });

  // --- 2. Giant Towering Dinosaur Sculpture (Sauropod / Brachiosaurus style) ---
  // Midground towering shape, deep textured green, bronze/sculptural quality
  const dinoCanvas = document.createElement('canvas');
  dinoCanvas.width = 512;
  dinoCanvas.height = 512;
  const dctx = dinoCanvas.getContext('2d');

  // Silhouette of dinosaur: massive arching neck, sculpted head, heavy torso & legs
  dctx.save();
  dctx.beginPath();
  // Start at base of rear/belly
  dctx.moveTo(180, 512);
  dctx.bezierCurveTo(180, 430, 200, 380, 240, 350); // belly
  dctx.bezierCurveTo(270, 320, 290, 280, 300, 210); // base of massive neck
  dctx.bezierCurveTo(310, 130, 330, 60, 370, 38);   // throat / underside of neck
  // Head
  dctx.bezierCurveTo(385, 30, 415, 28, 435, 45);   // crown of head / crest
  dctx.bezierCurveTo(445, 52, 450, 68, 440, 78);   // snout
  dctx.bezierCurveTo(430, 88, 410, 85, 395, 76);   // lower jaw
  // Back of neck
  dctx.bezierCurveTo(370, 95, 360, 160, 365, 230);  // back curve of neck
  dctx.bezierCurveTo(375, 280, 410, 320, 430, 370); // shoulder / back
  dctx.bezierCurveTo(450, 420, 445, 480, 440, 512); // hind leg / flank
  dctx.closePath();

  // Base dinosaur color gradient
  const dGrad = dctx.createLinearGradient(250, 40, 420, 450);
  dGrad.addColorStop(0, '#2e4a2c');
  dGrad.addColorStop(0.35, '#1e381f');
  dGrad.addColorStop(0.7, '#152917');
  dGrad.addColorStop(1, '#0e1c10');
  dctx.fillStyle = dGrad;
  dctx.fill();

  // Clip to dinosaur to paint high-resolution textured scales, muscle forms, and seams
  dctx.clip();

  // Muscle volume / shading
  const shadeGrad = dctx.createRadialGradient(340, 160, 30, 340, 160, 280);
  shadeGrad.addColorStop(0, 'rgba(85, 128, 70, 0.6)');
  shadeGrad.addColorStop(0.5, 'rgba(25, 45, 22, 0.4)');
  shadeGrad.addColorStop(1, 'rgba(5, 12, 6, 0.85)');
  dctx.fillStyle = shadeGrad;
  dctx.fillRect(0, 0, 512, 512);

  // Reptilian / Sculpted Pebble Scales
  dctx.lineWidth = 1;
  for (let y = 30; y < 512; y += 4) {
    for (let x = 200; x < 460; x += 5) {
      const n = noise2D(x * 0.12, y * 0.12);
      if (n > 0.3) {
        const radius = 1.2 + n * 2.2;
        const colVal = Math.floor(30 + n * 65);
        dctx.fillStyle = `rgba(${colVal - 10}, ${colVal + 20}, ${colVal - 5}, 0.7)`;
        dctx.beginPath();
        dctx.arc(x + (y % 8 === 0 ? 2.5 : 0), y, radius, 0, Math.PI * 2);
        dctx.fill();

        // scale highlight
        dctx.fillStyle = `rgba(180, 220, 160, ${0.15 * n})`;
        dctx.beginPath();
        dctx.arc(x - 0.5, y - 0.5, radius * 0.6, 0, Math.PI * 2);
        dctx.fill();
      }
    }
  }

  // Neck muscle folds / rings
  for (let ny = 60; ny < 320; ny += 18) {
    dctx.beginPath();
    dctx.strokeStyle = 'rgba(10, 20, 10, 0.6)';
    dctx.lineWidth = 3.5;
    dctx.moveTo(290, ny + 15);
    dctx.quadraticCurveTo(345, ny, 385, ny - 10);
    dctx.stroke();

    dctx.beginPath();
    dctx.strokeStyle = 'rgba(95, 145, 80, 0.35)';
    dctx.lineWidth = 2;
    dctx.moveTo(290, ny + 13);
    dctx.quadraticCurveTo(345, ny - 2, 385, ny - 12);
    dctx.stroke();
  }

  // Dinosaur Eye & Head Sculpture Details
  dctx.fillStyle = '#080d07';
  dctx.beginPath();
  dctx.ellipse(405, 52, 4, 3, 0.2, 0, Math.PI * 2);
  dctx.fill();
  dctx.fillStyle = '#ffcf55';
  dctx.beginPath();
  dctx.arc(405, 52, 1.8, 0, Math.PI * 2);
  dctx.fill();
  dctx.fillStyle = '#000';
  dctx.beginPath();
  dctx.arc(405, 52, 1, 0, Math.PI * 2);
  dctx.fill();

  // Nostril & Jaw line
  dctx.strokeStyle = '#101a0e';
  dctx.lineWidth = 1.8;
  dctx.beginPath();
  dctx.moveTo(438, 62);
  dctx.quadraticCurveTo(420, 66, 395, 72);
  dctx.stroke();

  // Sculpture weathered bronze/lichen patches
  for (let k = 0; k < 18; k++) {
    const lx = 260 + random() * 150;
    const ly = 70 + random() * 400;
    const lr = 6 + random() * 14;
    const mossGrad = dctx.createRadialGradient(lx, ly, 1, lx, ly, lr);
    mossGrad.addColorStop(0, 'rgba(120, 160, 75, 0.5)');
    mossGrad.addColorStop(1, 'rgba(60, 95, 45, 0)');
    dctx.fillStyle = mossGrad;
    dctx.beginPath();
    dctx.arc(lx, ly, lr, 0, Math.PI * 2);
    dctx.fill();
  }
  dctx.restore();

  // Draw Dinosaur onto main canvas
  ctx.drawImage(dinoCanvas, 0, 0);

  // --- 3. Midground Overhanging Branches & Grove Foliage ---
  // Foliage weaving before and behind dinosaur
  function drawBranch(startX, startY, len, angle, depth) {
    if (depth === 0) return;
    const endX = startX + Math.cos(angle) * len;
    const endY = startY + Math.sin(angle) * len;
    ctx.lineWidth = depth * 1.5;
    ctx.strokeStyle = 'rgba(28, 20, 14, 0.9)';
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    // Leaf clusters
    if (depth <= 3) {
      for (let j = 0; j < 5; j++) {
        const lx = endX + (random() - 0.5) * 35;
        const ly = endY + (random() - 0.5) * 25;
        const lr = 8 + random() * 16;
        const col = 80 + Math.floor(random() * 45);
        ctx.fillStyle = `hsla(${col}, 55%, ${20 + random() * 25}%, 0.75)`;
        ctx.beginPath();
        ctx.ellipse(lx, ly, lr, lr * 0.6, random() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    drawBranch(endX, endY, len * 0.75, angle - 0.45 + random() * 0.2, depth - 1);
    drawBranch(endX, endY, len * 0.75, angle + 0.4 - random() * 0.2, depth - 1);
  }

  drawBranch(0, 80, 85, 0.3, 5);
  drawBranch(512, 120, 95, Math.PI - 0.4, 5);
  drawBranch(50, 0, 70, 0.8, 4);
  drawBranch(460, 0, 80, 2.2, 4);

  // Forest Ground & Ferns
  const groundGrad = ctx.createLinearGradient(0, 390, 0, 512);
  groundGrad.addColorStop(0, '#1a2e16');
  groundGrad.addColorStop(0.5, '#142211');
  groundGrad.addColorStop(1, '#0c160a');
  ctx.fillStyle = groundGrad;
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.bezierCurveTo(150, 400, 320, 430, 512, 410);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.fill();

  // Fern blades & moss on ground
  for (let f = 0; f < 140; f++) {
    const fx = random() * 512;
    const fy = 410 + random() * 102;
    ctx.strokeStyle = `hsl(${85 + random() * 35}, 48%, ${15 + random() * 25}%)`;
    ctx.lineWidth = 1 + random() * 1.5;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    const bend = (random() - 0.5) * 35;
    ctx.quadraticCurveTo(fx + bend * 0.5, fy - 15, fx + bend, fy - 28);
    ctx.stroke();
  }

  // --- 4. The Pristine White Bird (Great Egret) in Foreground ---
  // Coordinates tuned for elegant poise on left-center foreground
  const bx = 165, by = 385; // body center

  // Shadow cast by bird on ground
  const birdShadow = ctx.createRadialGradient(bx + 10, by + 105, 5, bx + 15, by + 105, 65);
  birdShadow.addColorStop(0, 'rgba(4, 9, 4, 0.85)');
  birdShadow.addColorStop(0.6, 'rgba(6, 14, 6, 0.5)');
  birdShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = birdShadow;
  ctx.beginPath();
  ctx.ellipse(bx + 15, by + 105, 60, 18, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Legs & Feet (long, slender, charcoal-black with golden joints)
  ctx.strokeStyle = '#181b18';
  ctx.lineCap = 'round';

  // Back leg
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(bx + 5, by + 40);
  ctx.lineTo(bx + 12, by + 78);
  ctx.lineTo(bx + 14, by + 108);
  ctx.stroke();

  // Fore leg
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.moveTo(bx - 12, by + 40);
  ctx.lineTo(bx - 8, by + 75);
  ctx.lineTo(bx - 10, by + 110);
  ctx.stroke();
  // Toes
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(bx - 10, by + 110);
  ctx.lineTo(bx - 26, by + 114);
  ctx.moveTo(bx - 10, by + 110);
  ctx.lineTo(bx - 8, by + 117);
  ctx.moveTo(bx - 10, by + 110);
  ctx.lineTo(bx + 10, by + 115);
  ctx.stroke();

  // Bird Body & Plumage
  ctx.save();
  // Soft ambient feather bounce & form
  const bodyGrad = ctx.createRadialGradient(bx - 10, by - 15, 10, bx, by, 75);
  bodyGrad.addColorStop(0, '#ffffff');
  bodyGrad.addColorStop(0.6, '#f3f7f5');
  bodyGrad.addColorStop(0.85, '#d6e2dd');
  bodyGrad.addColorStop(1, '#a6b7b0'); // shaded rim

  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  // S-silhouette of egret body
  ctx.moveTo(bx - 32, by - 25);
  ctx.bezierCurveTo(bx - 45, by + 10, bx - 30, by + 50, bx + 10, by + 52);
  ctx.bezierCurveTo(bx + 45, by + 52, bx + 65, by + 30, bx + 70, by - 5);
  ctx.bezierCurveTo(bx + 65, by - 40, bx + 20, by - 50, bx - 10, by - 40);
  ctx.closePath();
  ctx.fill();

  // Intricate cascading wispy nuptial plumes (aigrettes)
  for (let p = 0; p < 80; p++) {
    ctx.strokeStyle = `rgba(255, 255, 255, ${0.4 + random() * 0.55})`;
    ctx.lineWidth = 0.7 + random() * 1.2;
    ctx.beginPath();
    const px = bx + 10 + random() * 45;
    const py = by - 25 + random() * 45;
    ctx.moveTo(px, py);
    const plumeLen = 40 + random() * 65;
    ctx.bezierCurveTo(
      px + 20 + random() * 20, py + plumeLen * 0.5,
      px + 35 + random() * 25, py + plumeLen * 0.8,
      px + 40 + random() * 35, py + plumeLen
    );
    ctx.stroke();
  }

  // Smooth wing feather overlaps
  for (let w = 0; w < 35; w++) {
    const wx = bx - 25 + (w % 6) * 14;
    const wy = by - 30 + Math.floor(w / 6) * 13;
    const wg = ctx.createLinearGradient(wx, wy, wx + 20, wy + 25);
    wg.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    wg.addColorStop(0.7, 'rgba(240, 246, 244, 0.85)');
    wg.addColorStop(1, 'rgba(195, 210, 205, 0.5)');
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.ellipse(wx, wy, 16 + random() * 8, 8 + random() * 4, 0.6 + random() * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Graceful S-Curved Neck
  const neckPath = new Path2D();
  neckPath.moveTo(bx - 22, by - 35);
  // upward S-curve to head
  neckPath.bezierCurveTo(bx - 45, by - 80, bx - 55, by - 120, bx - 35, by - 155);
  neckPath.bezierCurveTo(bx - 20, by - 180, bx - 5, by - 195, bx + 12, by - 215); // throat up to head
  // top of head
  neckPath.bezierCurveTo(bx + 18, by - 228, bx + 32, by - 232, bx + 42, by - 226);
  neckPath.bezierCurveTo(bx + 48, by - 220, bx + 45, by - 212, bx + 36, by - 208);
  // back of neck
  neckPath.bezierCurveTo(bx + 15, by - 190, bx - 5, by - 170, bx - 15, by - 145);
  neckPath.bezierCurveTo(bx - 32, by - 110, bx - 20, by - 70, bx - 5, by - 35);
  neckPath.closePath();

  const neckGrad = ctx.createLinearGradient(bx - 40, by - 220, bx + 40, by - 50);
  neckGrad.addColorStop(0, '#ffffff');
  neckGrad.addColorStop(0.45, '#fafcfb');
  neckGrad.addColorStop(0.75, '#e4ece8');
  neckGrad.addColorStop(1, '#cedad4');
  ctx.fillStyle = neckGrad;
  ctx.fill(neckPath);

  // Fine neck feather texture / silkiness
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1;
  for (let n = 0; n < 40; n++) {
    const t = n / 40;
    const nx = (1 - t) * (bx - 25) + t * (bx + 20) + (random() - 0.5) * 6;
    const ny = (1 - t) * (by - 50) + t * (by - 215);
    ctx.beginPath();
    ctx.moveTo(nx, ny);
    ctx.lineTo(nx + 4 + random() * 4, ny + 3 + random() * 4);
    ctx.stroke();
  }

  // Dagger-like Beak (striking golden-yellow with sharp horn tip)
  const beakGrad = ctx.createLinearGradient(bx + 35, by - 222, bx + 78, by - 216);
  beakGrad.addColorStop(0, '#f9b81b');
  beakGrad.addColorStop(0.7, '#ff8c00');
  beakGrad.addColorStop(1, '#8b4b00');
  ctx.fillStyle = beakGrad;
  ctx.beginPath();
  ctx.moveTo(bx + 34, by - 224);
  ctx.lineTo(bx + 84, by - 216); // beak tip
  ctx.lineTo(bx + 32, by - 214);
  ctx.closePath();
  ctx.fill();

  // Mouth slit
  ctx.strokeStyle = '#4e2802';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(bx + 33, by - 219);
  ctx.lineTo(bx + 80, by - 216);
  ctx.stroke();

  // Lores (bare skin before eye - lime/chartreuse in breeding egret)
  ctx.fillStyle = '#65c441';
  ctx.beginPath();
  ctx.ellipse(bx + 31, by - 221, 3.5, 2.5, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Eye (bright yellow iris with pinpoint jet black pupil)
  ctx.fillStyle = '#ffde17';
  ctx.beginPath();
  ctx.arc(bx + 26, by - 222, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0a0d0a';
  ctx.beginPath();
  ctx.arc(bx + 26, by - 222, 1.4, 0, Math.PI * 2);
  ctx.fill();
  // Eye catchlight
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(bx + 25.3, by - 223, 0.7, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // --- 5. Dappled Sunlight & Atmospheric Shadows Overlay ---
  // Create realistic light patches falling through foliage onto dinosaur and egret
  const dappleCanvas = document.createElement('canvas');
  dappleCanvas.width = 512;
  dappleCanvas.height = 512;
  const daptx = dappleCanvas.getContext('2d');

  // Sunbeams / Volumetric God Rays
  daptx.save();
  daptx.rotate(-0.35);
  for (let r = -100; r < 600; r += 48) {
    const rayWidth = 25 + noise2D(r, 10) * 45;
    const rayGrad = daptx.createLinearGradient(r, -50, r, 700);
    rayGrad.addColorStop(0, 'rgba(255, 250, 210, 0.28)');
    rayGrad.addColorStop(0.5, 'rgba(255, 245, 190, 0.14)');
    rayGrad.addColorStop(1, 'rgba(255, 240, 180, 0)');
    daptx.fillStyle = rayGrad;
    daptx.fillRect(r, -100, rayWidth, 800);
  }
  daptx.restore();

  // Dappled spots (sunlight disks filtered through shaking leaves)
  const spotPositions = [
    // On the bird (high-key rim & back highlight)
    {x: bx + 5, y: by - 165, r: 18, i: 0.55},
    {x: bx - 15, y: by - 110, r: 24, i: 0.65},
    {x: bx + 15, y: by - 10, r: 35, i: 0.7},
    {x: bx - 20, y: by + 10, r: 28, i: 0.6},
    {x: bx + 45, y: by + 25, r: 22, i: 0.5},
    // On the green dinosaur sculpture
    {x: 345, y: 120, r: 32, i: 0.6},
    {x: 380, y: 70, r: 20, i: 0.7},
    {x: 320, y: 190, r: 40, i: 0.55},
    {x: 375, y: 240, r: 48, i: 0.65},
    {x: 395, y: 310, r: 38, i: 0.6},
    {x: 275, y: 330, r: 28, i: 0.45},
    // On the forest floor & surrounding trees
    {x: 80, y: 440, r: 45, i: 0.5},
    {x: 220, y: 470, r: 35, i: 0.45},
    {x: 380, y: 460, r: 50, i: 0.55},
    {x: 120, y: 280, r: 30, i: 0.4},
    {x: 450, y: 200, r: 26, i: 0.4}
  ];

  spotPositions.forEach(spot => {
    const sGrad = daptx.createRadialGradient(spot.x, spot.y, 2, spot.x, spot.y, spot.r);
    sGrad.addColorStop(0, `rgba(255, 252, 215, ${spot.i})`);
    sGrad.addColorStop(0.5, `rgba(255, 240, 180, ${spot.i * 0.5})`);
    sGrad.addColorStop(1, 'rgba(255, 240, 180, 0)');
    daptx.fillStyle = sGrad;
    daptx.beginPath();
    daptx.arc(spot.x, spot.y, spot.r, 0, Math.PI * 2);
    daptx.fill();
  });

  // Blend Dappled Light over composite with 'screen' / 'soft-light'
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(dappleCanvas, 0, 0);

  // Additional soft-light pass for deep contrast
  ctx.globalCompositeOperation = 'overlay';
  ctx.drawImage(dappleCanvas, 0, 0);
  ctx.restore();

  // --- 6. Foreground Framing Leaves & Floating Dust / Pollen Motes ---
  // A few crisp foreground leaf silhouettes casting shadows
  ctx.fillStyle = 'rgba(12, 24, 10, 0.88)';
  ctx.beginPath();
  ctx.ellipse(30, 25, 60, 22, 0.4, 0, Math.PI * 2);
  ctx.ellipse(85, 12, 45, 18, 0.2, 0, Math.PI * 2);
  ctx.ellipse(490, 480, 75, 30, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // Glowing micro-particles / forest pollen in sunbeams
  for (let m = 0; m < 55; m++) {
    const mx = random() * 512;
    const my = random() * 480;
    const mr = 0.6 + random() * 1.5;
    const lum = 0.3 + random() * 0.6;
    ctx.fillStyle = `rgba(255, 250, 205, ${lum})`;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Final subtle vignette for cinematic contrast
  const vig = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(3, 8, 3, 0.48)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
}