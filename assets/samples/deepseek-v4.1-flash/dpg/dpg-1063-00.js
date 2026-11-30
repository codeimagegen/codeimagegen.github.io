async function render(stage) {
  const cv = document.createElement('canvas');
  cv.width = 1024;
  cv.height = 1024;
  cv.style.width = '512px';
  cv.style.height = '512px';
  cv.style.display = 'block';
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');

  const lg = (a, b, c, d, s) => {
    const g = ctx.createLinearGradient(a, b, c, d);
    for (const t of s) g.addColorStop(t[0], t[1]);
    return g;
  };
  const rg = (x, y, r0, r1, s) => {
    const g = ctx.createRadialGradient(x, y, r0, x, y, r1);
    for (const t of s) g.addColorStop(t[0], t[1]);
    return g;
  };
  const rr = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  /* ============ WALL ============ */
  ctx.fillStyle = lg(0, 0, 1024, 740, [
    [0, '#fefcf9'], [0.3, '#f7f4ee'], [0.65, '#ece8e1'], [1, '#ded9d1']
  ]);
  ctx.fillRect(0, 0, 1024, 740);

  /* ============ WINDOW ============ */
  const WX = 120, WY = 132, WW = 310, WH = 372;
  ctx.save();
  ctx.shadowColor = 'rgba(120,112,100,0.22)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(WX - 14, WY - 14, WW + 28, WH + 28);
  ctx.restore();

  ctx.fillStyle = lg(WX, WY, WX + WW, WY + WH, [
    [0, '#ffffff'], [0.3, '#f8fcff'], [0.65, '#e9f2fa'], [1, '#d8e5f2']
  ]);
  ctx.fillRect(WX, WY, WW, WH);

  ctx.save();
  ctx.beginPath();
  ctx.rect(WX, WY, WW, WH);
  ctx.clip();
  ctx.fillStyle = 'rgba(196,218,235,0.45)';
  ctx.beginPath();
  ctx.ellipse(WX + 90, WY + 310, 160, 62, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(214,231,242,0.55)';
  ctx.beginPath();
  ctx.ellipse(WX + 270, WY + 340, 150, 55, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(WX + WW / 2 - 4, WY, 8, WH);
  ctx.fillRect(WX, WY + WH * 0.45 - 3, WW, 6);

  ctx.fillStyle = lg(0, WY, 0, WY + 60, [
    [0, 'rgba(172,181,190,0.30)'], [1, 'rgba(172,181,190,0)']
  ]);
  ctx.fillRect(WX, WY, WW, 60);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(WX - 16, WY + WH + 12, WW + 32, 7);
  ctx.fillStyle = 'rgba(150,146,138,0.20)';
  ctx.fillRect(WX - 16, WY + WH + 19, WW + 32, 4);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = rg(WX + WW / 2, WY + WH / 2, 40, 640, [
    [0, 'rgba(255,252,238,0.30)'],
    [0.45, 'rgba(255,250,235,0.10)'],
    [1, 'rgba(255,250,235,0)']
  ]);
  ctx.fillRect(0, 0, 1024, 1024);
  ctx.restore();

  /* ============ MIRROR ============ */
  const MX = 610, MY = 140, MW = 280, MH = 400;
  ctx.save();
  ctx.shadowColor = 'rgba(120,114,102,0.28)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#f2f0ec';
  rr(MX - 9, MY - 9, MW + 18, MH + 18, 4);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = '#e9e6e0';
  ctx.fillRect(MX - 3, MY - 3, MW + 6, MH + 6);

  ctx.save();
  ctx.beginPath();
  ctx.rect(MX, MY, MW, MH);
  ctx.clip();
  ctx.fillStyle = lg(MX, MY, MX + MW, MY + MH, [
    [0, '#e2eaef'], [0.3, '#eff4f7'], [0.6, '#d3dce2'], [1, '#bcc5cb']
  ]);
  ctx.fillRect(MX, MY, MW, MH);

  ctx.fillStyle = rg(MX + 80, MY + 140, 0, 240, [
    [0, 'rgba(255,255,255,0.80)'],
    [0.5, 'rgba(255,255,255,0.26)'],
    [1, 'rgba(255,255,255,0)']
  ]);
  ctx.fillRect(MX, MY, MW, MH);

  ctx.globalAlpha = 0.22;
  ctx.fillStyle = lg(MX, MY + MH, MX + MW, MY, [
    [0, 'rgba(255,255,255,0)'],
    [0.42, 'rgba(255,255,255,0.9)'],
    [0.58, 'rgba(255,255,255,0.25)'],
    [1, 'rgba(255,255,255,0)']
  ]);
  ctx.fillRect(MX, MY, MW, MH);
  ctx.globalAlpha = 1;

  ctx.fillStyle = lg(0, MY + MH - 90, 0, MY + MH, [
    [0, 'rgba(150,160,168,0)'], [1, 'rgba(150,160,168,0.35)']
  ]);
  ctx.fillRect(MX, MY + MH - 90, MW, 90);
  ctx.restore();

  /* ============ BASEBOARD ============ */
  ctx.fillStyle = '#fbfaf7';
  ctx.fillRect(0, 684, 1024, 18);
  ctx.fillStyle = 'rgba(150,146,138,0.28)';
  ctx.fillRect(0, 684, 1024, 2);
  ctx.fillStyle = 'rgba(120,116,108,0.16)';
  ctx.fillRect(0, 698, 1024, 4);

  /* ============ FLOOR ============ */
  ctx.fillStyle = '#e4e3e0';
  ctx.fillRect(0, 700, 1024, 324);

  const f = 613, hz = 470, hcam = 1.5, dz = 0.4;
  const px = (X, z) => 512 + f * X / z;
  const py = (z) => hz + f * hcam / z;

  const rows = [];
  for (let z = 4.0; z > 0.9; z -= dz) rows.push(z);

  for (let r = 0; r < rows.length - 1; r++) {
    const zA = rows[r], zB = rows[r + 1];
    const yA = py(zA), yB = py(zB);
    if (yB < 690) continue;
    for (let i = 0; i < 18; i++) {
      const xa = -3.6 + i * dz;
      const xb = xa + dz;
      const n = Math.sin((i + 1) * 12.9898 + (r + 1) * 78.233) * 43758.5453;
      const v = n - Math.floor(n);
      const t = 0.965 + v * 0.06;
      ctx.beginPath();
      ctx.moveTo(px(xa, zA), yA);
      ctx.lineTo(px(xb, zA), yA);
      ctx.lineTo(px(xb, zB), yB);
      ctx.lineTo(px(xa, zB), yB);
      ctx.closePath();
      ctx.fillStyle = 'rgb(' + Math.round(228 * t) + ',' + Math.round(227 * t) + ',' + Math.round(223 * t) + ')';
      ctx.fill();
      ctx.strokeStyle = 'rgba(166,164,158,0.32)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  // floor lighting: brighter near window, softer shading toward the right
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = lg(0, 700, 1024, 1024, [
    [0, 'rgba(255,255,255,1)'],
    [0.55, 'rgba(244,243,240,1)'],
    [1, 'rgba(212,211,208,1)']
  ]);
  ctx.fillRect(0, 700, 1024, 324);
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = rg(230, 760, 20, 500, [
    [0, 'rgba(255,253,245,0.35)'],
    [1, 'rgba(255,253,245,0)']
  ]);
  ctx.fillRect(0, 700, 1024, 324);
  ctx.restore();

  // wall / floor ambient occlusion
  ctx.fillStyle = lg(0, 690, 0, 745, [
    [0, 'rgba(110,106,98,0.24)'], [1, 'rgba(110,106,98,0)']
  ]);
  ctx.fillRect(0, 690, 1024, 55);

  /* ============ SHADOWS ON FLOOR ============ */
  ctx.save();
  ctx.translate(352, 930);
  ctx.scale(1, 0.23);
  ctx.fillStyle = rg(0, 0, 0, 290, [
    [0, 'rgba(104,102,98,0.42)'],
    [0.55, 'rgba(104,102,98,0.20)'],
    [1, 'rgba(104,102,98,0)']
  ]);
  ctx.beginPath();
  ctx.arc(0, 0, 290, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(748, 928);
  ctx.scale(1, 0.20);
  ctx.fillStyle = rg(0, 0, 0, 250, [
    [0, 'rgba(104,102,98,0.46)'],
    [0.6, 'rgba(104,102,98,0.18)'],
    [1, 'rgba(104,102,98,0)']
  ]);
  ctx.beginPath();
  ctx.arc(0, 0, 250, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  /* ============ FREESTANDING TUB ============ */
  const tubBody = () => {
    ctx.beginPath();
    ctx.moveTo(80, 790);
    ctx.bezierCurveTo(76, 882, 152, 944, 300, 944);
    ctx.bezierCurveTo(448, 944, 524, 882, 520, 790);
    ctx.bezierCurveTo(524, 742, 420, 726, 300, 726);
    ctx.bezierCurveTo(180, 726, 76, 742, 80, 790);
    ctx.closePath();
  };

  tubBody();
  ctx.fillStyle = lg(70, 730, 540, 950, [
    [0, '#ffffff'], [0.28, '#fcfcfa'], [0.6, '#f0f0ed'], [0.85, '#dedeD9'], [1, '#cfcfca']
  ]);
  ctx.fill();

  ctx.save();
  tubBody();
  ctx.clip();
  ctx.fillStyle = rg(180, 820, 10, 250, [
    [0, 'rgba(255,255,255,0.95)'], [1, 'rgba(255,255,255,0)']
  ]);
  ctx.fillRect(60, 700, 500, 280);
  ctx.fillStyle = lg(0, 870, 0, 950, [
    [0, 'rgba(150,148,142,0)'], [1, 'rgba(150,148,142,0.35)']
  ]);
  ctx.fillRect(60, 860, 500, 100);
  ctx.restore();

  // rim
  ctx.beginPath();
  ctx.ellipse(300, 790, 220, 62, 0, 0, Math.PI * 2);
  ctx.fillStyle = lg(90, 726, 520, 852, [
    [0, '#ffffff'], [0.42, '#fcfcfa'], [0.75, '#f0f0ec'], [1, '#dfdfda']
  ]);
  ctx.fill();

  // inner bowl
  ctx.beginPath();
  ctx.ellipse(300, 794, 192, 49, 0, 0, Math.PI * 2);
  ctx.fillStyle = lg(300, 745, 300, 843, [
    [0, '#d7d7d2'], [0.28, '#eaeae5'], [0.7, '#fbfbf8'], [1, '#e6e6e1']
  ]);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(300, 794, 192, 49, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = lg(110, 794, 490, 794, [
    [0, 'rgba(255,255,255,0.55)'], [0.5, 'rgba(255,255,255,0)'], [1, 'rgba(140,138,132,0.20)']
  ]);
  ctx.fillRect(100, 740, 400, 110);
  ctx.fillStyle = lg(0, 744, 0, 780, [
    [0, 'rgba(140,138,132,0.45)'], [1, 'rgba(140,138,132,0)']
  ]);
  ctx.fillRect(100, 740, 400, 45);
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(300, 794, 192, 49, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(176,175,168,0.55)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // rim specular
  ctx.save();
  ctx.shadowColor = 'rgba(255,255,255,0.9)';
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.ellipse(300, 790, 216, 59, 0, Math.PI * 1.05, Math.PI * 1.62);
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(300, 790, 216, 59, 0, Math.PI * 1.75, Math.PI * 2.15);
  ctx.strokeStyle = 'rgba(196,194,188,0.45)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // base contact
  ctx.beginPath();
  ctx.ellipse(300, 940, 150, 16, 0, 0, Math.PI);
  ctx.strokeStyle = 'rgba(130,128,122,0.35)';
  ctx.lineWidth = 5;
  ctx.stroke();

  /* ============ TUB FILLER (chrome) ============ */
  const chromeH = (x0, x1) => lg(x0, 0, x1, 0, [
    [0, '#f4f8fa'], [0