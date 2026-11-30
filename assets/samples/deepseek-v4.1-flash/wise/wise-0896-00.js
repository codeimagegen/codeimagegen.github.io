async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  let seed = 20240517;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  /* ---------------- background ---------------- */
  let g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#eef2f5');
  g.addColorStop(0.55, '#dbe2e7');
  g.addColorStop(1, '#b9c3c9');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  g = ctx.createRadialGradient(140, 60, 20, 140, 60, 560);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.28)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  g = ctx.createRadialGradient(270, 250, 150, 270, 250, 400);
  g.addColorStop(0, 'rgba(40,60,75,0)');
  g.addColorStop(1, 'rgba(40,60,75,0.30)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  /* ---------------- table ---------------- */
  const tableY = 436;
  g = ctx.createLinearGradient(0, tableY, 0, H);
  g.addColorStop(0, '#a9b4bb');
  g.addColorStop(0.4, '#96a2aa');
  g.addColorStop(1, '#77838b');
  ctx.fillStyle = g;
  ctx.fillRect(0, tableY, W, H - tableY);

  g = ctx.createLinearGradient(0, tableY - 8, 0, tableY + 14);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, tableY - 8, W, 22);

  /* ---------------- shadow + caustic ---------------- */
  ctx.save();
  ctx.translate(266, 449);
  ctx.scale(1, 0.20);
  g = ctx.createRadialGradient(0, 0, 20, 0, 0, 190);
  g.addColorStop(0, 'rgba(30,44,54,0.50)');
  g.addColorStop(0.55, 'rgba(30,44,54,0.24)');
  g.addColorStop(1, 'rgba(30,44,54,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, 190, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(250, 448);
  ctx.scale(1, 0.16);
  g = ctx.createRadialGradient(0, 0, 0, 0, 0, 140);
  g.addColorStop(0, 'rgba(255,255,255,0.45)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.15)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, 140, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  /* ---------------- geometry ---------------- */
  const cx = 256;
  const rx = 118, ryTop = 26, ryBot = 21;
  const topY = 104, botY = 424;
  const L = cx - rx, R = cx + rx;

  const beakerPath = () => {
    ctx.beginPath();
    ctx.moveTo(L, topY);
    ctx.lineTo(L, botY);
    ctx.ellipse(cx, botY, rx, ryBot, 0, Math.PI, 0, true);
    ctx.lineTo(R, topY);
    ctx.ellipse(cx, topY, rx, ryTop, 0, 0, Math.PI, true);
    ctx.closePath();
  };

  /* ---------------- glass body ---------------- */
  ctx.save();
  beakerPath();
  ctx.clip();

  g = ctx.createLinearGradient(L, 0, R, 0);
  g.addColorStop(0, 'rgba(255,255,255,0.55)');
  g.addColorStop(0.15, 'rgba(226,238,244,0.16)');
  g.addColorStop(0.5, 'rgba(200,220,230,0.07)');
  g.addColorStop(0.85, 'rgba(226,238,244,0.16)');
  g.addColorStop(1, 'rgba(255,255,255,0.55)');
  ctx.fillStyle = g;
  ctx.fillRect(L - 20, topY - 40, rx * 2 + 40, botY - topY + 100);

  g = ctx.createLinearGradient(0, topY - ryTop, 0, topY + 70);
  g.addColorStop(0, 'rgba(150,175,190,0.20)');
  g.addColorStop(1, 'rgba(150,175,190,0)');
  ctx.fillStyle = g;
  ctx.fillRect(L, topY - ryTop, rx * 2, 90);

  /* ---------------- liquid ---------------- */
  const liqY = 188;
  const liqRx = rx - 6;
  const liqBot = botY - 6;

  const liquidPath = () => {
    ctx.beginPath();
    ctx.moveTo(cx - liqRx, liqY);
    ctx.lineTo(cx - liqRx, liqBot);
    ctx.ellipse(cx, liqBot, liqRx, ryBot - 3, 0, Math.PI, 0, true);
    ctx.lineTo(cx + liqRx, liqY);
    ctx.closePath();
  };

  liquidPath();
  g = ctx.createLinearGradient(0, liqY, 0, botY + ryBot);
  g.addColorStop(0, 'rgba(205,236,244,0.20)');
  g.addColorStop(0.55, 'rgba(176,218,231,0.30)');
  g.addColorStop(1, 'rgba(148,198,214,0.46)');
  ctx.fillStyle = g;
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, liqBot, liqRx, ryBot - 3, 0, 0, Math.PI * 2);
  g = ctx.createRadialGradient(cx, liqBot, 4, cx, liqBot, liqRx);
  g.addColorStop(0, 'rgba(110,168,186,0.35)');
  g.addColorStop(1, 'rgba(110,168,186,0)');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(cx, liqY, liqRx, ryTop - 2, 0, 0, Math.PI * 2);
  g = ctx.createLinearGradient(0, liqY - (ryTop - 2), 0, liqY + (ryTop - 2));
  g.addColorStop(0, 'rgba(240,252,255,0.55)');
  g.addColorStop(0.5, 'rgba(214,240,248,0.30)');
  g.addColorStop(1, 'rgba(190,228,240,0.48)');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(cx, liqY, liqRx, ryTop - 2, 0, 0, Math.PI);
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(cx - 26, liqY - 4, 52, 9, -0.06, 0, Math.PI * 2);
  g = ctx.createRadialGradient(cx - 26, liqY - 4, 1, cx - 26, liqY - 4, 54);
  g.addColorStop(0, 'rgba(255,255,255,0.55)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fill();

  /* ---------------- dissolution haze ---------------- */
  ctx.save();
  ctx.translate(cx, botY - 4);
  ctx.scale(1, 0.26);
  g = ctx.createRadialGradient(0, 0, 10, 0, 0, 130);
  g.addColorStop(0, 'rgba(255,255,255,0.35)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, 0, 130, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  /* ---------------- salt crystals ---------------- */
  const drawCrystal = (x, y, s, rot, alpha) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    const d = s * 0.32;

    ctx.beginPath();
    ctx.moveTo(s / 2, -s / 2);
    ctx.lineTo(s / 2 + d, -s / 2 - d);
    ctx.lineTo(s / 2 + d, s / 2 - d);
    ctx.lineTo(s / 2, s / 2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(196,216,228,0.96)';
    ctx.fill();

    ctx.fillStyle = 'rgba(233,243,249,0.97)';
    ctx.fillRect(-s / 2, -s / 2, s, s);

    ctx.beginPath();
    ctx.moveTo(-s / 2, -s / 2);
    ctx.lineTo(-s / 2 + d, -s / 2 - d);
    ctx.lineTo(s / 2 + d, -s / 2 - d);
    ctx.lineTo(s / 2, -s / 2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.98)';
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = Math.max(0.4, s * 0.04);
    ctx.beginPath();
    ctx.moveTo(-s / 2, -s / 2);
    ctx.lineTo(-s / 2 + d, -s / 2 - d);
    ctx.lineTo(s / 2 + d, -s / 2 - d);
    ctx.stroke();

    if (s > 11 && rnd() > 0.55) {
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.beginPath();
      ctx.arc(-s * 0.18, -s * 0.16, Math.max(0.6, s * 0.06), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const rows = [
    { y: 398, half: 38, s: 8,  n: 7 },
    { y: 408, half: 54, s: 10, n: 8 },
    { y: 418, half: 68, s: 12, n: 9 },
    { y: 428, half: 80, s: 14, n: 10 },
    { y: 438, half: 90, s: 17, n: 10 }
  ];

  rows.forEach((row) => {
    for (let i = 0; i < row.n; i++) {
      const t = row.n === 1 ? 0.5 : i / (row.n - 1);
      const x = cx - row.half + t * row.half * 2 + (rnd() - 0.5) * row.s * 0.8;
      const y = row.y + (rnd() - 0.5) * 3;
      const s = row.s * (0.75 + rnd() * 0.5);
      const rot = (rnd() - 0.5) * 0.5;
      drawCrystal(x, y, s, rot, 0.92 + rnd() * 0.08);
    }
  });

  for (let i = 0; i < 7; i++) {
    const x = cx + (rnd() - 0.5) * 160;
    const y = botY - 34 - rnd() * 60;
    const s = 2.5 + rnd() * 2.5;
    drawCrystal(x, y, s, rnd() * Math.PI, 0.55 + rnd() * 0.3);
  }

  /* re-tint crystals as if submerged */
  liquidPath();
  ctx.fillStyle = 'rgba(180,222,236,0.14)';
  ctx.fill();

  /* ---------------- glass highlights (clipped) ---------------- */
  g = ctx.createLinearGradient(L, 0, L + 34, 0);
  g.addColorStop(0, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.2, 'rgba(255,255,255,0.40)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(L, topY - 30, 36, botY - topY + 80);

  g = ctx.createLinearGradient(R, 0, R - 30, 0);
  g.addColorStop(0, 'rgba(255,255,255,0.80)');
  g.addColorStop(0.25, 'rgba(255,255,255,0.32)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(R - 32, topY - 30, 32, botY - topY + 80);

  g = ctx.createLinearGradient(176, 0, 204, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.18)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(176, topY + 10, 28, botY - topY - 20);

  g = ctx.createLinearGradient(L, 0, L + 12, 0);
  g.addColorStop(0, 'rgba(105,138,158,0.30)');
  g.addColorStop(1, 'rgba(105,138,158,0)');
  ctx.fillStyle = g;
  ctx.fillRect(L, topY, 12, botY - topY + 40);

  g = ctx.createLinearGradient(R, 0, R - 12, 0);
  g.addColorStop(0, 'rgba(105,138,158,0.28)');
  g.addColorStop(1, 'rgba(105,138,158,0)');
  ctx.fillStyle = g;
  ctx.fillRect(R - 12, topY, 12, botY - topY + 40);

  ctx.restore();

  /* ---------------- outer edges ---------------- */
  beakerPath();
  ctx.strokeStyle = 'rgba(120,150,168,0.35)';
  ctx.lineWidth = 1.3;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(L + 0.5, topY);
  ctx.lineTo(L + 0.5, botY);
  ctx.moveTo(R - 0.5, topY);
  ctx.lineTo(R - 0.5, botY);
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  /* ---------------- rim ---------------- */
  ctx.beginPath();
  ctx.ellipse(cx, topY, rx, ryTop, 0, 0, Math.PI * 2);
  ctx.ellipse(cx, topY, rx - 6, ryTop - 1.8, 0, 0, Math.PI * 2);
  g = ctx.createLinearGradient(0, topY - ryTop, 0, topY + ryTop);
  g.addColorStop(0, 'rgba(255,255,255,0.75)');
  g.addColorStop(0.5, 'rgba(226,240,246,0.45)');
  g.addColorStop(1, 'rgba(255,255,255,0.85)');
  ctx.fillStyle = g;
  ctx.fill('evenodd');

  ctx.beginPath();
  ctx.ellipse(cx, topY, rx, ryTop, 0, 0, Math.PI);
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(cx, topY, rx, ryTop, 0, Math.PI, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  /* ---------------- glass base ---------------- */
  ctx.beginPath();
  ctx.ellipse(cx, botY, rx, ryBot, 0, 0, Math.PI);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(cx, botY, rx - 6, ryBot - 2, 0, 0, Math.PI);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  /* ---------------- final vignette ---------------- */
  g = ctx.createRadialGradient(256, 230, 200, 256, 230, 380);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(25,35,45,0.26)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}