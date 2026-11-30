async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const c = canvas.getContext('2d');
  c.scale(2, 2);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  let seed = 718293;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  function paint(path, fill, stroke, width = 1) {
    if (fill) {
      c.fillStyle = fill;
      c.fill(path);
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke(path);
    }
  }

  // Sky and warm savanna light.
  let g = c.createLinearGradient(0, 0, 0, 250);
  g.addColorStop(0, '#78b9d3');
  g.addColorStop(0.55, '#b9d9d7');
  g.addColorStop(1, '#f5d99b');
  c.fillStyle = g;
  c.fillRect(0, 0, 512, 280);

  const sun = c.createRadialGradient(407, 76, 3, 407, 76, 74);
  sun.addColorStop(0, 'rgba(255,250,211,.95)');
  sun.addColorStop(.2, 'rgba(255,238,177,.52)');
  sun.addColorStop(1, 'rgba(255,226,157,0)');
  c.fillStyle = sun;
  c.fillRect(325, 0, 164, 160);
  c.fillStyle = 'rgba(255,249,215,.76)';
  c.beginPath();
  c.arc(407, 76, 22, 0, Math.PI * 2);
  c.fill();

  function cloud(x, y, s, alpha) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    const cg = c.createRadialGradient(0, 0, 4, 0, 0, 65);
    cg.addColorStop(0, `rgba(255,255,246,${alpha})`);
    cg.addColorStop(1, 'rgba(255,255,246,0)');
    c.fillStyle = cg;
    c.beginPath();
    c.ellipse(0, 0, 70, 20, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
  cloud(116, 72, 1.2, .32);
  cloud(259, 115, .8, .22);
  cloud(451, 135, .65, .18);

  // Layered distant hills.
  c.fillStyle = '#a6af83';
  c.beginPath();
  c.moveTo(0, 191);
  c.bezierCurveTo(62, 150, 107, 177, 158, 166);
  c.bezierCurveTo(229, 141, 267, 187, 327, 165);
  c.bezierCurveTo(392, 137, 446, 165, 512, 145);
  c.lineTo(512, 257);
  c.lineTo(0, 257);
  c.fill();

  c.fillStyle = '#a4a56c';
  c.beginPath();
  c.moveTo(0, 213);
  c.bezierCurveTo(74, 177, 133, 217, 200, 189);
  c.bezierCurveTo(264, 167, 321, 217, 388, 183);
  c.bezierCurveTo(436, 160, 477, 189, 512, 181);
  c.lineTo(512, 274);
  c.lineTo(0, 274);
  c.fill();

  // Small distant acacia.
  c.save();
  c.globalAlpha = .48;
  c.strokeStyle = '#666644';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(457, 208);
  c.quadraticCurveTo(454, 181, 459, 158);
  c.moveTo(457, 180);
  c.lineTo(442, 164);
  c.moveTo(457, 173);
  c.lineTo(474, 158);
  c.stroke();
  c.fillStyle = '#68764b';
  c.beginPath();
  c.ellipse(456, 154, 38, 10, -.04, 0, Math.PI * 2);
  c.ellipse(435, 159, 21, 8, 0, 0, Math.PI * 2);
  c.ellipse(479, 157, 24, 8, 0, 0, Math.PI * 2);
  c.fill();
  c.restore();

  g = c.createLinearGradient(0, 196, 0, 512);
  g.addColorStop(0, '#bdb668');
  g.addColorStop(.42, '#a5a452');
  g.addColorStop(1, '#68783b');
  c.fillStyle = g;
  c.fillRect(0, 201, 512, 311);

  // Soft patches and texture in the grassland.
  for (let i = 0; i < 85; i++) {
    const x = rnd() * 512;
    const y = 210 + rnd() * 280;
    const r = 8 + rnd() * 30;
    c.fillStyle = rnd() > .5 ? 'rgba(234,211,118,.055)' : 'rgba(48,77,39,.045)';
    c.beginPath();
    c.ellipse(x, y, r, r * .22, 0, 0, Math.PI * 2);
    c.fill();
  }

  for (let i = 0; i < 540; i++) {
    const x = rnd() * 512;
    const y = 208 + rnd() * 298;
    const h = 2 + rnd() * (y > 370 ? 12 : 6);
    c.strokeStyle = rnd() > .48 ? 'rgba(70,86,40,.28)' : 'rgba(229,207,112,.31)';
    c.lineWidth = .45 + rnd() * .7;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + (rnd() - .5) * 4, y - h * .55, x + (rnd() - .5) * 7, y - h);
    c.stroke();
  }

  function groundShadow(width, alpha = .23) {
    c.save();
    c.scale(1, .22);
    const sg = c.createRadialGradient(0, 0, 2, 0, 0, width);
    sg.addColorStop(0, `rgba(38,42,23,${alpha})`);
    sg.addColorStop(1, 'rgba(38,42,23,0)');
    c.fillStyle = sg;
    c.beginPath();
    c.arc(0, 0, width, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawZebra(x, y, s, flip) {
    c.save();
    c.translate(x, y);
    c.scale(s * flip, s);

    c.save();
    c.translate(0, 5);
    groundShadow(82, .28);
    c.restore();

    const yellow = c.createLinearGradient(0, -170, 0, 0);
    yellow.addColorStop(0, '#ffe77b');
    yellow.addColorStop(.42, '#f3c748');
    yellow.addColorStop(1, '#bd8724');
    const farYellow = c.createLinearGradient(0, -80, 0, 0);
    farYellow.addColorStop(0, '#d9aa38');
    farYellow.addColorStop(1, '#a97925');
    const stripe = '#40371f';
    const outline = 'rgba(91,65,24,.68)';

    // Tail behind the body.
    c.strokeStyle = '#d6a638';
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(-57, -84);
    c.bezierCurveTo(-79, -81, -79, -52, -72, -37);
    c.stroke();
    c.strokeStyle = stripe;
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(-72, -42);
    c.quadraticCurveTo(-75, -29, -67, -24);
    c.stroke();

    function leg(lx, foot, far) {
      const p = new Path2D();
      p.moveTo(lx - 9, -65);
      p.bezierCurveTo(lx - 10, -48, foot - 7, -30, foot - 5, -9);
      p.lineTo(foot - 5, -2);
      p.quadraticCurveTo(foot, 1, foot + 6, -2);
      p.lineTo(foot + 5, -11);
      p.bezierCurveTo(foot + 5, -29, lx + 10, -46, lx + 8, -65);
      p.closePath();
      paint(p, far ? farYellow : yellow, outline, .8);
      c.save();
      c.clip(p);
      c.strokeStyle = stripe;
      c.lineWidth = 5;
      [-46, -32, -18].forEach((yy, i) => {
        c.beginPath();
        c.moveTo(lx - 13, yy - 3);
        c.quadraticCurveTo(foot, yy + 4, foot + 13, yy + (i - 1));
        c.stroke();
      });
      c.restore();
      c.fillStyle = '#393323';
      c.beginPath();
      c.moveTo(foot - 6, -8);
      c.lineTo(foot + 6, -8);
      c.lineTo(foot + 7, -1);
      c.quadraticCurveTo(foot, 2, foot - 6, -1);
      c.closePath();
      c.fill();
    }

    leg(-43, -49, true);
    leg(31, 37, true);

    // Short dark mane along the neck.
    const mane = new Path2D();
    mane.moveTo(31, -95);
    mane.lineTo(32, -112);
    mane.lineTo(38, -111);
    mane.lineTo(36, -125);
    mane.lineTo(43, -124);
    mane.lineTo(41, -139);
    mane.lineTo(48, -137);
    mane.lineTo(48, -153);
    mane.lineTo(54, -158);
    mane.lineTo(57, -151);
    mane.lineTo(48, -119);
    mane.lineTo(43, -92);
    mane.closePath();
    paint(mane, stripe);

    // Neck.
    const neck = new Path2D();
    neck.moveTo(27, -101);
    neck.bezierCurveTo(34, -122, 39, -146, 51, -159);
    neck.bezierCurveTo(58, -167, 70, -164, 75, -154);
    neck.bezierCurveTo(70, -133, 63, -113, 60, -94);
    neck.bezierCurveTo(57, -77, 57, -67, 47, -58);
    neck.lineTo(29, -64);
    neck.closePath();
    paint(neck, yellow, outline, 1);
    c.save();
    c.clip(neck);
    c.strokeStyle = stripe;
    c.lineWidth = 6;
    for (let i = 0; i < 6; i++) {
      const yy = -151 + i * 15;
      c.beginPath();
      c.moveTo(34, yy - 8);
      c.bezierCurveTo(45, yy - 4, 57, yy + 4, 70, yy + 1);
      c.stroke();
    }
    c.restore();

    leg(-30, -22, false);
    leg(43, 50, false);

    // Body.
    const body = new Path2D();
    body.moveTo(-57, -96);
    body.bezierCurveTo(-72, -87, -71, -65, -56, -52);
    body.bezierCurveTo(-40, -39, -10, -37, 17, -40);
    body.bezierCurveTo(42, -41, 59, -52, 62, -70);
    body.bezierCurveTo(66, -89, 50, -103, 28, -107);
    body.bezierCurveTo(2, -112, -39, -108, -57, -96);
    body.closePath();
    paint(body, yellow, outline, 1.1);

    c.save();
    c.clip(body);
    const sheen = c.createRadialGradient(-13, -94, 3, -13, -91, 75);
    sheen.addColorStop(0, 'rgba(255,249,174,.42)');
    sheen.addColorStop(1, 'rgba(255,249,174,0)');
    c.fillStyle = sheen;
    c.fillRect(-78, -116, 150, 85);
    c.strokeStyle = stripe;
    for (let i = 0; i < 9; i++) {
      const sx = -58 + i * 14;
      c.lineWidth = 5 + (i % 3);
      c.beginPath();
      c.moveTo(sx, -116);
      c.bezierCurveTo(sx - 10, -98, sx + 10, -84, sx + 1, -69);
      c.bezierCurveTo(sx - 4, -57, sx - 10, -48, sx - 17, -39);
      c.stroke();
    }
    c.strokeStyle = 'rgba(69,55,26,.65)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-64, -60);
    c.quadraticCurveTo(-7, -47, 52, -60);
    c.stroke();
    c.restore();
    c.strokeStyle = outline;
    c.lineWidth = 1;
    c.stroke(body);

    // Ears, long and alert.
    const ear1 = new Path2D();
    ear1.moveTo(53, -158);
    ear1.bezierCurveTo(45, -172, 48, -187, 55, -189);
    ear1.bezierCurveTo(64, -179, 64, -166, 61, -158);
    ear1.closePath();
    paint(ear1, '#e7b743', outline, 1);
    const ear2 = new Path2D();
    ear2.moveTo(68, -160);
    ear2.bezierCurveTo(65, -177, 72, -189, 79, -185);
    ear2.bezierCurveTo(85, -174, 79, -163, 75, -157);
    ear2.closePath();
    paint(ear2, yellow, outline, 1);
    c.strokeStyle = '#80602d';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(54, -181);
    c.lineTo(57, -163);
    c.moveTo(77, -179);
    c.lineTo(73, -162);
    c.stroke();

    // Head and muzzle.
    const head = new Path2D();
    head.moveTo(49, -157);
    head.bezierCurveTo(55, -171, 73, -174, 82, -163);
    head.lineTo(103, -151);
    head.bezierCurveTo(113, -145, 107, -134, 97, -133);
    head.lineTo(72, -137);
    head.bezierCurveTo(60, -139, 52, -147, 49, -157);
    head.closePath();
    paint(head, yellow, outline, 1);

    c.save();
    c.clip(head);
    c.strokeStyle = stripe;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(57, -170);
    c.quadraticCurveTo(60, -153, 72, -139);
    c.moveTo(69, -173);
    c.quadraticCurveTo(72, -157, 83, -138);
    c.moveTo(82, -164);
    c.quadraticCurveTo(84, -150, 94, -136);
    c.stroke();
    c.restore();

    const muzzle = new Path2D();
    muzzle.moveTo(91, -151);
    muzzle.quadraticCurveTo(109, -153, 108, -142);
    muzzle.quadraticCurveTo(106, -133, 94, -134);
    muzzle.quadraticCurveTo(89, -141, 91, -151);
    paint(muzzle, '#8d7139', '#5c4b29', .7);
    c.fillStyle = '#27271e';
    c.beginPath();
    c.ellipse(102, -144, 2.3, 1.5, -.2, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#211f18';
    c.beginPath();
    c.ellipse(79, -156, 3, 3.5, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#fff8cf';
    c.beginPath();
    c.arc(80, -157, .9, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#6c5228';
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(76, -136);
    c.quadraticCurveTo(88, -132, 98, -134);
    c.stroke();

    c.restore();
  }

  function drawDog(x, y, s, flip, sitting = false) {
    c.save();
    c.translate(x, y);
    c.scale(s * flip, s);

    c.save();
    c.translate(0, 4);
    groundShadow(63, .25);
    c.restore();

    const coat = c.createLinearGradient(0, -112, 0, 4);
    coat.addColorStop(0, '#ffe37a');
    coat.addColorStop(.45, '#eebc42');
    coat.addColorStop(1, '#b87b24');
    const lightCoat = '#f8d265';
    const earCoat = '#c78b2e';
    const dogOutline = 'rgba(103,67,25,.65)';

    // Curved, unmistakably canine tail.
    c.strokeStyle = '#c99332';
    c.lineWidth = 11;
    c.beginPath();
    if (sitting) {
      c.moveTo(-31, -26);
      c.bezierCurveTo(-65, -20, -74, -2, -52, 0);
      c.bezierCurveTo(-38, 1, -35, -7, -42, -11);
    } else {
      c.moveTo(-46, -57);
      c.bezierCurveTo(-75, -65, -78, -91, -61, -94);
      c.bezierCurveTo(-51, -95, -49, -85, -55, -80);
    }
    c.stroke();
    c.strokeStyle = '#f5cd5c';
    c.lineWidth = 4;
    c.beginPath();
    if (sitting) {
      c.moveTo(-34, -29);
      c.bezierCurveTo(-60, -21, -67, -7, -53, -5);
    } else {
      c.moveTo(-48, -60);
      c.bezierCurveTo(-70, -69, -72, -88, -61, -90);
    }
    c.stroke();

    if (sitting) {
      // Rounded haunch and upright chest.
      const haunch = new Path2D();
      haunch.moveTo(-34, -61);
      haunch.bezierCurveTo(-58, -53, -61, -22, -45, -7);
      haunch.bezierCurveTo(-31, 5, -7, 1, 2, -12);
      haunch.lineTo(10, -58);
      haunch.closePath();
      paint(haunch, coat, dogOutline, 1);

      const rearPaw = new Path2D();
      rearPaw.moveTo(-43, -10);
      rearPaw.quadraticCurveTo(-48, -1, -36, 1);
      rearPaw.lineTo(-10, 1);
      rearPaw.quadraticCurveTo(-4, -3, -12, -8);
      rearPaw.closePath();
      paint(rearPaw, '#d9a03a', dogOutline, .8);

      const chest = new Path2D();
      chest.moveTo(-13, -74);
      chest.bezierCurveTo(5, -82, 30, -70, 34, -49);
      chest.lineTo(32, -12);
      chest.lineTo(4, -12);
      chest.bezierCurveTo(-6, -30, -19, -52, -13, -74);
      chest.closePath();
      paint(chest, coat, dogOutline, 1);

      [-1, 23].forEach((lx, i) => {
        const p = new Path2D();
        p.moveTo(lx, -48);
        p.lineTo(lx + 12, -48);
        p.lineTo(lx + 11, -5);
        p.quadraticCurveTo(lx + 18, 0, lx + 10, 2);
        p.lineTo(lx - 2, 2);
        p.quadraticCurveTo(lx - 6, -1, lx, -6);
        p.closePath();
        paint(p, i ? coat : '#dca43c', dogOutline, .8);
      });
    } else {
      // Four legs with soft paws.
      const legs = [
        [-39, -31, '#d39a35'],
        [24, 30, '#d39a35'],
        [-25, -17, null],
        [34, 42, null]
      ];
      for (const [lx, foot, col] of legs) {
        const p = new Path2D();
        p.moveTo(lx - 7, -54);
        p.lineTo(lx + 8, -54);
        p.bezierCurveTo(lx + 7, -36, foot + 5, -22, foot + 5, -6);
        p.quadraticCurveTo(foot + 12, -1, foot + 5, 2);
        p.lineTo(foot - 6, 2);
        p.quadraticCurveTo(foot - 10, -1, foot - 5, -7);
        p.bezierCurveTo(foot - 5, -27, lx - 8, -39, lx - 7, -54);
        p.closePath();
        paint(p, col || coat, dogOutline, .8);
        c.strokeStyle = 'rgba(125,81,27,.45)';
        c.lineWidth = .8;
        c.beginPath();
        c.moveTo(foot, -1);
        c.lineTo(foot, 2);
        c.stroke();
      }

      const body = new Path2D();
      body.moveTo(-49, -65);
      body.bezierCurveTo(-62, -55, -57, -37, -39, -31);
      body.bezierCurveTo(-16, -23, 23, -28, 40, -42);
      body.bezierCurveTo(53, -54, 40, -72, 18, -77);
      body.bezierCurveTo(-7, -82, -36, -77, -49, -65);
      body.closePath();
      paint(body, coat, dogOutline, 1);

      c.save();
      c.clip(body);
      const furLight = c.createRadialGradient(-8, -68, 2, -8, -62, 60);
      furLight.addColorStop(0, 'rgba(255,244,166,.5)');
      furLight.addColorStop(1, 'rgba(255,244,166,0)');
      c.fillStyle = furLight;
      c.fillRect(-65, -85, 120, 65);
      c.strokeStyle = 'rgba(133,88,29,.18)';
      c.lineWidth = .7;
      for (let i = 0; i < 25; i++) {
        const fx = -45 + rnd() * 80;
        const fy = -69 + rnd() * 31;
        c.beginPath();
        c.moveTo(fx, fy);
        c.lineTo(fx + 4, fy + 1);
        c.stroke();
      }
      c.restore();
    }

    // Neck ruff.
    const ruff = new Path2D();
    ruff.moveTo(18, -77);
    ruff.quadraticCurveTo(18, -93, 36, -96);
    ruff.quadraticCurveTo(54, -89, 51, -65);
    ruff.lineTo(38, -46);
    ruff.lineTo(32, -55);
    ruff.lineTo(26, -49);
    ruff.lineTo(23, -61);
    ruff.closePath();
    paint(ruff, coat, dogOutline, .8);

    // Head.
    const head = new Path2D();
    head.moveTo(23, -88);
    head.bezierCurveTo(22, -105, 39, -116, 55, -108);
    head.bezierCurveTo(67, -104, 72, -93, 70, -84);
    head.lineTo(87, -77);
    head.bezierCurveTo(99, -72, 94, -59, 81, -58);
    head.lineTo(58, -61);
    head.bezierCurveTo(41, -57, 25, -68, 23, -88);
    head.closePath();
    paint(head, coat, dogOutline, 1);

    // Floppy ears.
    const farEar = new Path2D();
    farEar.moveTo(31, -105);
    farEar.bezierCurveTo(17, -106, 13, -91, 17, -74);
    farEar.bezierCurveTo(19, -62, 31, -61, 36, -73);
    farEar.lineTo(42, -101);
    farEar.closePath();
    paint(farEar, '#b77c2b', dogOutline, .8);

    const nearEar = new Path2D();
    nearEar.moveTo(48, -108);
    nearEar.bezierCurveTo(36, -103, 34, -86, 38, -70);
    nearEar.bezierCurveTo(42, -58, 53, -64, 56, -75);
    nearEar.bezierCurveTo(61, -91, 59, -103, 48, -108);
    nearEar.closePath();
    paint(nearEar, earCoat, dogOutline, .9);
    c.strokeStyle = 'rgba(255,211,105,.35)';
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(47, -101);
    c.quadraticCurveTo(41, -82, 46, -70);
    c.stroke();

    // Pale muzzle, nose and expressive eye.
    const muzzle = new Path2D();
    muzzle.moveTo(61, -83);
    muzzle.quadraticCurveTo(77, -84, 90, -75);
    muzzle.quadraticCurveTo(98, -67, 87, -61);
    muzzle.quadraticCurveTo(73, -56, 59, -64);
    muzzle.quadraticCurveTo(55, -74, 61, -83);
    paint(muzzle, lightCoat, 'rgba(118,78,28,.35)', .7);

    c.fillStyle = '#30291e';
    c.beginPath();
    c.ellipse(91, -71, 5.5, 4.2, .1, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255,255,225,.55)';
    c.beginPath();
    c.ellipse(89.5, -72.5, 1.3, .8, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#27251c';
    c.beginPath();
    c.ellipse(60, -91, 3.3, 4, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#fff8d7';
    c.beginPath();
    c.arc(61, -92.2, 1, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = '#654323';
    c.lineWidth = 1.1;
    c.beginPath();
    c.moveTo(88, -64);
    c.quadraticCurveTo(79, -57, 69, -62);
    c.stroke();

    if (sitting) {
      c.fillStyle = '#c97968';
      c.beginPath();
      c.moveTo(77, -60);
      c.quadraticCurveTo(82, -49, 87, -59);
      c.closePath();
      c.fill();
    }

    c.restore();
  }

  // Five zebras, arranged by depth.
  drawZebra(293, 253, .48, 1);
  drawZebra(90, 291, .56, -1);
  drawZebra(126, 376, .90, 1);
  drawZebra(405, 369, .86, -1);
  drawZebra(260, 408, .72, 1);

  // Two yellow dogs in the foreground.
  drawDog(100, 464, .78, 1, false);
  drawDog(410, 466, .82, -1, true);

  // A few foreground blades anchor the animals without hiding them.
  for (let i = 0; i < 105; i++) {
    const x = rnd() * 512;
    const y = 454 + rnd() * 58;
    const h = 4 + rnd() * 14;
    c.strokeStyle = rnd() > .4 ? 'rgba(43,70,34,.48)' : 'rgba(194,177,82,.5)';
    c.lineWidth = .7 + rnd() * .8;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + (rnd() - .5) * 5, y - h * .55, x + (rnd() - .5) * 9, y - h);
    c.stroke();
  }

  // Very subtle natural grain.
  c.save();
  c.globalAlpha = .055;
  for (let i = 0; i < 1300; i++) {
    const v = rnd() > .5 ? 255 : 30;
    c.fillStyle = `rgb(${v},${v},${v})`;
    c.fillRect(rnd() * 512, rnd() * 512, .55, .55);
  }
  c.restore();
}