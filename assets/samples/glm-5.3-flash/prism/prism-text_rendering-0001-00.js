<script>
async function render(stage) {
  stage.innerHTML = '';
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  c.style.cssText = 'width:100%;height:100%;display:block';
  stage.appendChild(c);
  const x = c.getContext('2d');
  try { x.letterSpacing = '0px'; } catch (e) {}

  const lg = (x0, y0, x1, y1, s) => { const g = x.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, col]) => g.addColorStop(o, col)); return g; };
  const rg = (cx, cy, r, s) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); s.forEach(([o, col]) => g.addColorStop(o, col)); return g; };
  const rr = (a, b, w, h, r) => { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };

  // ---------- background wall ----------
  x.fillStyle = lg(0, 0, 0, 512, [[0, '#1a1210'], [1, '#33261b']]);
  x.fillRect(0, 0, 512, 512);
  x.fillStyle = rg(256, 170, 340, [[0, 'rgba(255,214,160,0.12)'], [1, 'rgba(0,0,0,0)']]);
  x.fillRect(0, 0, 512, 512);

  // ---------- table ----------
  x.fillStyle = lg(0, 340, 0, 512, [[0, '#4c3320'], [1, '#26170d']]);
  x.fillRect(0, 340, 512, 172);
  for (let i = 0; i < 30; i++) {
    x.strokeStyle = `rgba(0,0,0,${0.05 + Math.random() * 0.09})`;
    x.lineWidth = 0.5 + Math.random();
    x.beginPath();
    const wy = 345 + Math.random() * 163;
    x.moveTo(0, wy);
    for (let px = 0; px <= 512; px += 40) x.lineTo(px, wy + Math.sin(px * 0.02 + i) * 1.5);
    x.stroke();
  }
  x.fillStyle = lg(0, 340, 0, 382, [[0, 'rgba(255,200,140,0.10)'], [1, 'rgba(0,0,0,0)']]);
  x.fillRect(0, 340, 512, 42);

  // ---------- shadows ----------
  const BC = 190, BTop = 92, BBot = 400, BW = 116, BX = BC - BW / 2;
  x.fillStyle = 'rgba(0,0,0,0.45)';
  x.beginPath(); x.ellipse(BC, BBot + 8, 96, 14, 0, 0, Math.PI * 2); x.fill();

  // ---------- bottle ----------
  const bodyTop = 200;
  // neck
  x.fillStyle = lg(BC - 16, 0, BC + 16, 0, [[0, '#05070a'], [0.25, '#1a222c'], [0.5, '#111820'], [0.8, '#151c25'], [1, '#04060a']]);
  x.fillRect(BC - 16, bodyTop - 90, 32, 32);
  // shoulders
  x.fillStyle = lg(BX, 0, BX + BW, 0, [
    [0, '#05070a'], [0.1, '#131a22'], [0.25, '#242e3a'], [0.4, '#1a222c'],
    [0.6, '#10161e'], [0.85, '#151c25'], [1, '#05070a']
  ]);
  x.beginPath();
  x.moveTo(BX, bodyTop);
  x.bezierCurveTo(BX + 8, bodyTop - 42, BX + 18, bodyTop - 58, BC - 14, bodyTop - 72);
  x.lineTo(BC - 14, bodyTop - 90);
  x.lineTo(BC + 14, bodyTop - 90);
  x.lineTo(BC + 14, bodyTop - 72);
  x.bezierCurveTo(BX + BW - 18, bodyTop - 58, BX + BW - 8, bodyTop - 42, BX + BW, bodyTop);
  x.closePath(); x.fill();
  // body
  x.fillStyle = lg(BX, 0, BX + BW, 0, [
    [0, '#050709'], [0.08, '#12181f'], [0.2, '#232c38'], [0.35, '#1a222c'],
    [0.5, '#141b24'], [0.7, '#0c1219'], [0.88, '#161d26'], [0.96, '#0a0d12'], [1, '#050709']
  ]);
  x.fillRect(BX, bodyTop, BW, BBot - bodyTop);
  x.fillStyle = 'rgba(0,0,0,0.5)';
  x.fillRect(BX, BBot - 3, BW, 3);

  // glass highlights on bottle
  x.fillStyle = lg(0, bodyTop, 0, BBot, [[0, 'rgba(180,210,255,0.20)'], [0.6, 'rgba(180,210,255,0.05)'], [1, 'rgba(180,210,255,0.12)']]);
  rr(BX + 16, bodyTop + 18, 13, BBot - bodyTop - 52, 6); x.fill();
  x.fillStyle = lg(0, bodyTop, 0, BBot, [[0, 'rgba(150,180,220,0.13)'], [1, 'rgba(150,180,220,0.02)']]);
  rr(BX + 40, bodyTop + 30, 5, BBot - bodyTop - 82, 3); x.fill();
  x.fillStyle = lg(0, bodyTop, 0, BBot, [[0, 'rgba(255,200,140,0.16)'], [1, 'rgba(255,200,140,0.04)']]);
  rr(BX + BW - 20, bodyTop + 22, 6, BBot - bodyTop - 60, 3); x.fill();

  // ---------- cap / capsule ----------
  x.fillStyle = lg(BC - 22, 0, BC + 22, 0, [[0, '#4a2f0e'], [0.3, '#a06c22'], [0.5, '#c08a35'], [0.7, '#8a5a1c'], [1, '#3a250c']]);
  rr(BC - 22, 78, 44, 36, 6); x.fill();
  x.fillStyle = lg(0, 78, 0, 90, [[0, 'rgba(255,230,180,0.35)'], [1, 'rgba(0,0,0,0)']]);
  rr(BC - 22, 78, 44, 14, 6); x.fill();
  // cap band
  x.fillStyle = lg(BC - 23, 0, BC + 23, 0, [[0, '#2e1d08'], [0.5, '#d8a850'], [1, '#2e1d08']]);
  x.fillRect(BC - 23, 106, 46, 7);
  x.fillStyle = 'rgba(255,235,190,0.4)';
  x.fillRect(BC - 23, 108, 46, 1.5);

  // ---------- label ----------
  const lblX = BX + 9, lblW = BW - 18, lblY = 254, lblH = 118;
  x.fillStyle = lg(lblX, lblY, lblX + lblW, lblY + lblH, [[0, '#f4ead6'], [0.5, '#e8dcc2'], [1, '#d9cbab']]);
  rr(lblX, lblY, lblW, lblH, 3); x.fill();
  x.fillStyle = lg(lblX, 0, lblX + lblW, 0, [[0, 'rgba(0,0,0,0.35)'], [0.12, 'rgba(0,0,0,0)'], [0.8, 'rgba(0,0,0,0)'], [0.94, 'rgba(0,0,0,0.28)'], [1, 'rgba(0,0,0,0.5)']]);
  rr(lblX, lblY, lblW, lblH, 3); x.fill();
  x.fillStyle = lg(0, lblY, 0, lblY + lblH, [[0, 'rgba(0,0,0,0.10)'], [0.15, 'rgba(0,0,0,0)'], [0.85, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.12)']]);
  rr(lblX, lblY, lblW, lblH, 3); x.fill();

  x.textAlign = 'center';
  x.fillStyle = '#6a4e28';
  x.font = '9px Georgia, serif';
  x.fillText('· EST. VERMONT ·', BC, lblY + 18);
  x.fillStyle = '#1d1409';
  x.font = 'bold 23px Georgia, serif';
  x.fillText('WHISTLEPIG', BC, lblY + 48);
  x.strokeStyle = '#8a6a3a'; x.lineWidth = 1;
  x.beginPath(); x.moveTo(lblX + 26, lblY + 60); x.lineTo(lblX + lblW - 26, lblY + 60); x.stroke();
  x.save(); x.translate(BC, lblY + 60); x.rotate(Math.PI / 4); x.fillStyle = '#8a6a3a'; x.fillRect(-3, -3, 6, 6); x.restore();
  try { x.letterSpacing = '1px'; } catch (e) {}
  x.fillStyle = '#3a2a16';
  x.font = 'bold 12px Georgia, serif';
  x.fillText('SMOKED BARREL-AGED', BC, lblY + 84);
  x.fillStyle = '#1d1409';
  x.font = 'bold 15px Georgia, serif';
  x.fillText('R Y E', BC, lblY + 105);
  try { x.letterSpacing = '0px'; } catch (e) {}
  x.fillStyle = '#6a4e28';
  x.font = '8px Georgia, serif';
  x.fillText('STRAIGHT WHISKEY · 750 ML', BC, lblY + lblH - 8);

  // bottle reflection on table
  x.fillStyle = lg(0, BBot, 0, BBot + 30, [[0, 'rgba(25,35,48,0.28)'], [1, 'rgba(25,35,48,0)']]);
  x.fillRect(BX + 4, BBot, BW - 8, 30);

  // ---------- glasses ----------
  function glass(cx, bottom, w, h, level) {
    const lx = cx - w / 2, top = bottom - h;
    // contact shadow
    x.fillStyle = 'rgba(0,0,0,0.40)';
    x.beginPath(); x.ellipse(cx, bottom + 5, w / 2 + 6, 8, 0, 0, Math.PI * 2); x.fill();
    // whiskey body
    const whTop = bottom - h * level;
    x.fillStyle = lg(lx, 0, lx + w, 0, [[0, '#6f3a05'], [0.22, '#a86210'], [0.5, '#c67d1c'], [0.78, '#a86210'], [1, '#6f3a05']]);
    x.fillRect(lx + 3, whTop, w - 6, bottom - 10 - whTop);
    x.fillStyle = lg(0, whTop, 0, bottom - 10, [[0, 'rgba(255,190,90,0.25)'], [0.35, 'rgba(0,0,0,0)'], [1, 'rgba(60,30,0,0.45)']]);
    x.fillRect(lx + 3, whTop, w - 6, bottom - 10 - whTop);
    // surface ellipse
    x.fillStyle = 'rgba(240,180,90,0.55)';
    x.beginPath(); x.ellipse(cx, whTop, w / 2 - 4, 4, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = 'rgba(255,220,150,0.5)';
    x.beginPath(); x.ellipse(cx, whTop - 0.5, w / 2 - 6, 2, 0, 0, Math.PI * 2); x.fill();
    // thick glass base
    x.fillStyle = lg(lx, 0, lx + w, 0, [[0, '#7a4a10'], [0.5, '#b87822'], [1, '#7a4a10']]);
    x.fillRect(lx + 3, bottom - 12, w - 6, 10);
    x.fillStyle = rg(cx, bottom - 6, 22, [[0, 'rgba(255,220,150,0.7)'], [1, 'rgba(255,220,150,0)']]);
    x.beginPath(); x.ellipse(cx, bottom - 6, w / 2 - 5, 6, 0, 0, Math.PI * 2); x.fill();
    // warm caustic on table
    x.fillStyle = rg(cx, bottom + 14, 40, [[0, 'rgba(255,160,60,0.18)'], [1, 'rgba(255,160,60,0)']]);
    x.beginPath(); x.ellipse(cx, bottom + 14, w / 2 + 12, 10, 0, 0, Math.PI * 2); x.fill();
    // glass walls
    x.strokeStyle = 'rgba(255,255,255,0.14)'; x.lineWidth = 1;
    x.beginPath();
    x.moveTo(lx + 2, top + 4);
    x.lineTo(lx + 2, bottom - 3);
    x.moveTo(lx + w - 2, top + 4);
    x.lineTo(lx + w - 2, bottom - 3);
    x.stroke();
    // rim
    x.strokeStyle = 'rgba(255,255,255,0.28)'; x.lineWidth = 1.5;
    x.beginPath(); x.ellipse(cx, top, w / 2, 5, 0, 0, Math.PI * 2); x.stroke();
    x.fillStyle = 'rgba(255,255,255,0.05)';
    x.beginPath(); x.ellipse(cx, top, w / 2 - 1, 4, 0, 0, Math.PI * 2); x.fill();
    // vertical highlights
    x.fillStyle = lg(0, top, 0, bottom, [[0, 'rgba(255,255,255,0.28)'], [0.7, 'rgba(255,255,255,0.10)'], [1, 'rgba(255,255,255,0.20)']]);
    rr(lx + 6, top + 6, 4, h - 14, 2); x.fill();
    x.fillStyle = lg(0, top, 0, bottom, [[0, 'rgba(255,255,255,0.20)'], [1, 'rgba(255,255,255,0.06)']]);
    rr(lx + w - 12, top + 8, 3, h - 18, 2); x.fill();
    x.fillStyle = lg(0, top, 0, bottom, [[0, 'rgba(255,255,255,0.10)'], [1, 'rgba(255,255,255,0.02)']]);
    rr(lx + w / 2 + 8, top + 8, 2, h - 20, 1); x.fill();
    // glass reflection below
    x.fillStyle = lg(0, bottom, 0, bottom + 20, [[0, 'rgba(255,255,255,0.10)'], [1, 'rgba(255,255,255,0)']]);
    x.fillRect(lx + 4, bottom, w - 8, 20);
  }
  glass(348, 404, 72, 94, 0.46);
  glass(428, 400, 64, 84, 0.34);

  // ---------- smoke wisp ----------
  x.strokeStyle = 'rgba(255,255,255,0.10)'; x.lineWidth = 2.5; x.lineCap = 'round';
  x.beginPath();
  x.moveTo(352, 300);
  x.bezierCurveTo(344, 270, 362, 250, 352, 224);
  x.bezierCurveTo(346, 206, 360, 194, 354, 178);
  x.stroke();
  x.strokeStyle = 'rgba(255,255,255,0.06)'; x.lineWidth = 5;
  x.beginPath();
  x.moveTo(356, 302);
  x.bezierCurveTo(366, 268, 346, 244, 360, 214);
  x.stroke();

  // ---------- final vignette ----------
  x.fillStyle = lg(0, 0, 0, 512, [[0, 'rgba(0,0,0,0.35)'], [0.25, 'rgba(0,0,0,0)'], [0.75, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.3)']]);
  x.fillRect(0, 0, 512, 512);
  x.fillStyle = lg(0, 0, 512, 0, [[0, 'rgba(0,0,0,0.22)'], [0.2, 'rgba(0,0,0,0)'], [0.8, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0.22)']]);
  x.fillRect(0, 0, 512, 512);
}
</script>