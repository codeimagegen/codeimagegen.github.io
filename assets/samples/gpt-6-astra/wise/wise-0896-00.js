async function render(stage) {
  const canvas = document.createElement('canvas');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = 'width:100%;height:100%;display:block';
  stage.replaceChildren(canvas);
  stage.style.background = '#e7e9e8';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  let seed = 72984;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const ellipse = (x, y, rx, ry, fill, stroke, width = 1) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  };
  const line = (points, color, width = 1) => {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    points.slice(1).forEach(p => ctx.lineTo(...p));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };
  function vessel() {
    ctx.beginPath();
    ctx.moveTo(135, 119);
    ctx.bezierCurveTo(136, 205, 140, 345, 145, 402);
    ctx.bezierCurveTo(147, 432, 361, 434, 368, 402);
    ctx.bezierCurveTo(374, 323, 378, 202, 378, 119);
    ctx.bezierCurveTo(325, 141, 192, 142, 135, 119);
    ctx.closePath();
  }
  function water() {
    ctx.beginPath();
    ctx.moveTo(139, 216);
    ctx.bezierCurveTo(199, 233, 316, 235, 374, 216);
    ctx.lineTo(367, 397);
    ctx.bezierCurveTo(363, 425, 151, 426, 146, 397);
    ctx.closePath();
  }

  let g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#dce1e1');
  g.addColorStop(.54, '#eef0ee');
  g.addColorStop(1, '#dce0dd');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  g = ctx.createRadialGradient(210, 188, 20, 250, 224, 350);
  g.addColorStop(0, 'rgba(255,255,255,.85)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.filter = 'blur(17px)';
  ellipse(271, 433, 137, 24, 'rgba(55,68,67,.19)');
  ctx.filter = 'blur(5px)';
  ellipse(258, 427, 109, 12, 'rgba(54,69,68,.20)');
  ctx.restore();

  // The rear wall and the open mouth of the glass.
  vessel();
  g = ctx.createLinearGradient(134, 0, 379, 0);
  g.addColorStop(0, 'rgba(137,161,164,.24)');
  g.addColorStop(.035, 'rgba(255,255,255,.52)');
  g.addColorStop(.14, 'rgba(232,245,245,.07)');
  g.addColorStop(.63, 'rgba(255,255,255,.09)');
  g.addColorStop(.94, 'rgba(135,160,164,.11)');
  g.addColorStop(1, 'rgba(100,127,131,.35)');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = 'rgba(105,131,134,.34)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ellipse(256, 118, 121, 25, 'rgba(227,237,237,.17)', 'rgba(115,139,141,.30)', 1.3);
  ctx.beginPath();
  ctx.ellipse(256, 118, 117, 21.5, 0, Math.PI, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,.94)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Colorless concentrated brine: very subtle refraction and a curved meniscus.
  water();
  g = ctx.createLinearGradient(140, 210, 370, 410);
  g.addColorStop(0, 'rgba(194,215,218,.24)');
  g.addColorStop(.38, 'rgba(237,246,245,.36)');
  g.addColorStop(.7, 'rgba(211,227,227,.33)');
  g.addColorStop(1, 'rgba(164,192,194,.38)');
  ctx.fillStyle = g;
  ctx.fill();

  ctx.save();
  water();
  ctx.clip();
  g = ctx.createLinearGradient(140, 0, 374, 0);
  g.addColorStop(0, 'rgba(95,133,138,.25)');
  g.addColorStop(.035, 'rgba(255,255,255,.56)');
  g.addColorStop(.11, 'rgba(255,255,255,.08)');
  g.addColorStop(.72, 'rgba(255,255,255,.06)');
  g.addColorStop(.94, 'rgba(94,133,139,.12)');
  g.addColorStop(1, 'rgba(229,246,245,.61)');
  ctx.fillStyle = g;
  ctx.fillRect(135, 210, 245, 220);

  ctx.save();
  ctx.filter = 'blur(4px)';
  ellipse(253, 397, 101, 17, 'rgba(114,143,145,.23)');
  ellipse(261, 407, 90, 9, 'rgba(255,255,255,.62)');
  ctx.restore();

  // A granular bed of excess salt, with characteristic cubic crystals.
  ctx.beginPath();
  ctx.moveTo(150, 395);
  ctx.bezierCurveTo(178, 383, 189, 388, 214, 379);
  ctx.bezierCurveTo(245, 368, 266, 384, 291, 378);
  ctx.bezierCurveTo(323, 380, 346, 388, 364, 397);
  ctx.bezierCurveTo(353, 419, 167, 423, 150, 395);
  g = ctx.createLinearGradient(0, 376, 0, 420);
  g.addColorStop(0, '#eef2ee');
  g.addColorStop(.45, '#f9faf4');
  g.addColorStop(1, '#c2d0cd');
  ctx.fillStyle = g;
  ctx.fill();

  function crystal(x, y, s, rotation, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = opacity;
    const h = s * (.65 + rand() * .27);
    const dx = s * .33, dy = -s * .33;
    ctx.beginPath();
    ctx.moveTo(-s / 2, -h / 2);
    ctx.lineTo(s / 2, -h / 2);
    ctx.lineTo(s / 2, h / 2);
    ctx.lineTo(-s / 2, h / 2);
    ctx.closePath();
    const f = ctx.createLinearGradient(-s / 2, -h / 2, s / 2, h / 2);
    f.addColorStop(0, '#ffffff');
    f.addColorStop(1, '#d9e0d9');
    ctx.fillStyle = f;
    ctx.fill();
    ctx.strokeStyle = 'rgba(148,169,164,.35)';
    ctx.lineWidth = .45;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-s / 2, -h / 2);
    ctx.lineTo(-s / 2 + dx, -h / 2 + dy);
    ctx.lineTo(s / 2 + dx, -h / 2 + dy);
    ctx.lineTo(s / 2, -h / 2);
    ctx.closePath();
    ctx.fillStyle = '#fffffa';
    ctx.fill();
    ctx.strokeStyle = 'rgba(210,222,216,.65)';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(s / 2, -h / 2);
    ctx.lineTo(s / 2 + dx, -h / 2 + dy);
    ctx.lineTo(s / 2 + dx, h / 2 + dy);
    ctx.lineTo(s / 2, h / 2);
    ctx.closePath();
    ctx.fillStyle = '#bacbc8';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245,255,250,.7)';
    ctx.stroke();
    if (s > 6) {
      line([[-s * .35, h * .32], [-s * .35, -h * .34], [s * .3, -h * .34]], 'rgba(255,255,255,.85)', .6);
    }
    ctx.restore();
  }

  const grains = [];
  for (let i = 0; i < 750; i++) {
    const x = 155 + rand() * 201;
    const spread = Math.sqrt(Math.max(0, 1 - Math.pow((x - 255) / 106, 2)));
    const y = 397 + (rand() * 2 - 1) * 15 * spread - 7 * Math.exp(-Math.pow((x - 236) / 56, 2));
    grains.push({x, y, s: 1.2 + Math.pow(rand(), 2) * 5.5, r: (rand() - .5) * 1.2});
  }
  grains.sort((a, b) => a.y - b.y);
  grains.forEach(p => crystal(p.x, p.y, p.s, p.r, .65 + rand() * .35));
  [
    [204, 384, 11, -.17], [229, 376, 13, .12],
    [248, 381, 9, -.25], [282, 384, 10, .15],
    [304, 390, 8, -.14], [184, 394, 7, .3],
    [261, 397, 8, -.1], [226, 399, 6, .2]
  ].forEach(p => crystal(...p, .94));
  ctx.restore();

  ellipse(256.5, 216, 117.6, 20, 'rgba(235,245,244,.19)', 'rgba(123,156,159,.45)', 1);
  ctx.beginPath();
  ctx.ellipse(256.5, 215.4, 115.7, 18, 0, 0, Math.PI);
  ctx.strokeStyle = 'rgba(255,255,255,.86)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(256.5, 216.8, 117, 19.5, 0, Math.PI, Math.PI * 2);
  ctx.strokeStyle = 'rgba(132,161,163,.27)';
  ctx.lineWidth = .7;
  ctx.stroke();

  // Reflections on the front glass.
  ctx.save();
  vessel();
  ctx.clip();
  g = ctx.createLinearGradient(145, 0, 182, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(.32, 'rgba(255,255,255,.67)');
  g.addColorStop(.53, 'rgba(255,255,255,.37)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(145, 141);
  ctx.lineTo(179, 145);
  ctx.lineTo(182, 387);
  ctx.quadraticCurveTo(171, 407, 155, 395);
  ctx.closePath();
  ctx.fill();

  g = ctx.createLinearGradient(342, 0, 370, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(.5, 'rgba(255,255,255,.31)');
  g.addColorStop(.8, 'rgba(255,255,255,.70)');
  g.addColorStop(1, 'rgba(255,255,255,.04)');
  ctx.fillStyle = g;
  ctx.fillRect(340, 137, 32, 271);
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(138, 145);
  ctx.bezierCurveTo(140, 230, 143, 354, 148, 400);
  ctx.strokeStyle = 'rgba(255,255,255,.92)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(376, 137);
  ctx.bezierCurveTo(374, 237, 371, 351, 366, 402);
  ctx.strokeStyle = 'rgba(93,125,129,.36)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Restrained fired-on volume markings.
  ctx.save();
  ctx.font = '11px Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(104,127,129,.67)';
  ctx.strokeStyle = 'rgba(109,132,134,.62)';
  ctx.lineWidth = 1.1;
  for (let i = 0; i < 8; i++) {
    const y = 178 + i * 26;
    const major = i % 2 === 0;
    ctx.beginPath();
    ctx.moveTo(285, y);
    ctx.lineTo(major ? 311 : 299, y - .8);
    ctx.stroke();
    if (major) ctx.fillText(String(200 - i * 25), 278, y + 3);
  }
  ctx.font = '10px Arial, sans-serif';
  ctx.fillText('250 mL', 312, 157);
  ctx.restore();

  // Thick curved base and its reflected light.
  ctx.beginPath();
  ctx.moveTo(146, 399);
  ctx.bezierCurveTo(152, 425, 358, 428, 367, 399);
  ctx.strokeStyle = 'rgba(121,148,151,.39)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(149, 407);
  ctx.bezierCurveTo(186, 430, 335, 430, 363, 407);
  ctx.strokeStyle = 'rgba(255,255,255,.89)';
  ctx.lineWidth = 3.3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(159, 416);
  ctx.bezierCurveTo(209, 433, 322, 430, 354, 417);
  ctx.strokeStyle = 'rgba(82,113,117,.3)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Rolled lip with a small pouring spout on the left.
  ctx.beginPath();
  ctx.moveTo(143, 108);
  ctx.bezierCurveTo(173, 88, 306, 86, 359, 104);
  ctx.bezierCurveTo(384, 112, 386, 122, 365, 131);
  ctx.bezierCurveTo(314, 153, 192, 149, 145, 130);
  ctx.bezierCurveTo(133, 125, 126, 116, 118, 108);
  ctx.bezierCurveTo(125, 107, 135, 109, 143, 108);
  ctx.strokeStyle = 'rgba(111,138,142,.53)';
  ctx.lineWidth = 2.3;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(143, 106);
  ctx.bezierCurveTo(188, 87, 306, 89, 358, 106);
  ctx.bezierCurveTo(379, 113, 381, 121, 363, 129);
  ctx.bezierCurveTo(314, 148, 197, 147, 148, 128);
  ctx.bezierCurveTo(135, 123, 130, 114, 121, 109);
  ctx.strokeStyle = 'rgba(255,255,255,.96)';
  ctx.lineWidth = 1.7;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(151, 127);
  ctx.bezierCurveTo(205, 145, 312, 144, 357, 128);
  ctx.strokeStyle = 'rgba(131,155,158,.43)';
  ctx.lineWidth = .8;
  ctx.stroke();

  // Barely visible photographic grain.
  const noise = document.createElement('canvas');
  noise.width = noise.height = 512;
  const nc = noise.getContext('2d');
  const pixels = nc.createImageData(512, 512);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const v = rand() > .5 ? 255 : 30;
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = v;
    pixels.data[i + 3] = Math.floor(rand() * 5);
  }
  nc.putImageData(pixels, 0, 0);
  ctx.drawImage(noise, 0, 0);
}