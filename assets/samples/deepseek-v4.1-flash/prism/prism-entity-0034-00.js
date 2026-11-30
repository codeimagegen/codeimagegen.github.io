async function render(stage) {
  const W = 512, H = 512;
  const cvs = document.createElement('canvas');
  cvs.width = W;
  cvs.height = H;
  cvs.style.cssText = 'width:100%;height:100%;display:block;background:#000';
  stage.appendChild(cvs);
  const ctx = cvs.getContext('2d');
  const TAU = Math.PI * 2;

  let seed = 20240607;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) & 0x7fffffff; return seed / 0x7fffffff; };

  function setBlur(v) { try { ctx.filter = 'blur(' + v + 'px)'; } catch (e) {} }
  function clearFilter() { try { ctx.filter = 'none'; } catch (e) {} }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function beam(x1, y1, x2, y2, sT, sB, rgb, a0, a1) {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L;
    const lg = ctx.createLinearGradient(x1, y1, x2, y2);
    lg.addColorStop(0, 'rgba(' + rgb + ',' + a0 + ')');
    lg.addColorStop(1, 'rgba(' + rgb + ',' + a1 + ')');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(x1 + nx * sT, y1 + ny * sT);
    ctx.lineTo(x2 + nx * sB, y2 + ny * sB);
    ctx.lineTo(x2 - nx * sB, y2 - ny * sB);
    ctx.lineTo(x1 - nx * sT, y1 - ny * sT);
    ctx.closePath();
    ctx.fill();
  }

  /* ================= BACKGROUND ================= */
  let g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#05060e');
  g.addColorStop(0.30, '#080b17');
  g.addColorStop(0.62, '#0b0f1c');
  g.addColorStop(1, '#04050a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  ctx.globalCompositeOperation = 'lighter';

  g = ctx.createRadialGradient(250, 235, 10, 250, 235, 270);
  g.addColorStop(0, 'rgba(64,104,210,0.30)');
  g.addColorStop(0.40, 'rgba(38,60,140,0.14)');
  g.addColorStop(1, 'rgba(10,15,40,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  g = ctx.createRadialGradient(442, 88, 8, 442, 88, 240);
  g.addColorStop(0, 'rgba(255,132,62,0.26)');
  g.addColorStop(1, 'rgba(255,80,20,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  g = ctx.createRadialGradient(88, 128, 8, 88, 128, 220);
  g.addColorStop(0, 'rgba(92,162,255,0.20)');
  g.addColorStop(1, 'rgba(40,90,200,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  beam(52, -50, 152, 468, 6, 72, '120,170,255', 0.30, 0);
  beam(142, -50, 206, 468, 5, 56, '186,124,255', 0.17, 0);
  beam(430, -50, 330, 468, 6, 82, '255,152,82', 0.24, 0);
  beam(300, -50, 278, 468, 8, 92, '200,215,255', 0.10, 0);

  ctx.globalCompositeOperation = 'source-over';

  /* ================= FLOOR ================= */
  g = ctx.createLinearGradient(0, 396, 0, H);
  g.addColorStop(0, '#0d1220');
  g.addColorStop(0.4, '#080a12');
  g.addColorStop(1, '#030407');
  ctx.fillStyle = g;
  ctx.fillRect(0, 396, W, H - 396);

  ctx.globalCompositeOperation = 'lighter';
  g = ctx.createRadialGradient(250, 410, 4, 250, 410, 210);
  g.addColorStop(0, 'rgba(90,140,255,0.22)');
  g.addColorStop(1, 'rgba(30,50,120,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(250, 410, 210, 40, 0, 0, TAU);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  /* ================= DRUMMER (background) ================= */
  ctx.save();
  setBlur(1.2);
  ctx.globalAlpha = 0.95;

  ctx.fillStyle = '#141926';
  ctx.beginPath();
  ctx.moveTo(352, 372);
  ctx.bezierCurveTo(348, 320, 354, 258, 388, 258);
  ctx.bezierCurveTo(422, 258, 428, 320, 424, 372);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#4b3529';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(360, 278); ctx.lineTo(336, 250); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(416, 278); ctx.lineTo(444, 252); ctx.stroke();

  ctx.strokeStyle = 'rgba(205,185,150,0.55)';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(336, 250); ctx.lineTo(318, 226); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(444, 252); ctx.lineTo(462, 228); ctx.stroke();

  ctx.fillStyle = '#5a4033';
  ctx.beginPath(); ctx.ellipse(388, 236, 15, 18, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#241a16';
  ctx.beginPath();
  ctx.moveTo(372, 234);
  ctx.bezierCurveTo(372, 212, 404, 212, 404, 234);
  ctx.bezierCurveTo(399, 224, 377, 224, 372, 234);
  ctx.closePath();
  ctx.fill();

  let bd = ctx.createRadialGradient(372, 354, 6, 388, 372, 66);
  bd.addColorStop(0, '#3c2430');
  bd.addColorStop(0.6, '#1d1219');
  bd.addColorStop(1, '#0a070a');
  ctx.fillStyle = bd;
  ctx.beginPath(); ctx.ellipse(388, 372, 64, 50, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(180,170,190,0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(388, 372, 64, 50, 0, 0, TAU); ctx.stroke();

  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = 'rgba(120,160,255,0.12)';
  ctx.beginPath(); ctx.ellipse(388, 372, 26, 20, 0, 0, TAU); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  function tom(x, y, rx, ry) {
    const t = ctx.createLinearGradient(x, y - ry, x, y + ry);
    t.addColorStop(0, '#3a2a30');
    t.addColorStop(1, '#150e13');
    ctx.fillStyle = t;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(190,185,200,0.20)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.stroke();
    ctx.fillStyle = 'rgba(10,8,12,0.9)';
    ctx.beginPath(); ctx.ellipse(x, y - 3, rx * 0.86, ry * 0.66, 0, 0, TAU); ctx.fill();
  }
  tom(352, 330, 26, 13);
  tom(420, 326, 26, 13);

  function cymbal(x, y, rx, ry, rot, bright) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const c = ctx.createLinearGradient(-rx, 0, rx, 0);
    c.addColorStop(0, 'rgba(150,124,60,' + bright + ')');
    c.addColorStop(0.45, 'rgba(230,198,120,' + bright + ')');
    c.addColorStop(1, 'rgba(120,98,44,' + bright + ')');
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,236,180,' + bright * 0.8 + ')';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); ctx.stroke();
    ctx.restore();
  }
  cymbal(310, 300, 40, 10, -0.14, 0.55);
  cymbal(466, 292, 44, 11, 0.12, 0.5);

  ctx.strokeStyle = 'rgba(150,150,170,0.18)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(310, 302); ctx.lineTo(306, 400); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(466, 294); ctx.lineTo(470, 400); ctx.stroke();

  clearFilter();
  ctx.restore();

  /* ================= PERFORMER: LEGS ================= */
  const legG = ctx.createLinearGradient(190, 310, 300, 448);
  legG.addColorStop(0, '#202b40');
  legG.addColorStop(0.5, '#141c2b');
  legG.addColorStop(1, '#080c14');
  ctx.fillStyle = legG;
  ctx.beginPath();
  ctx.moveTo(202, 300);
  ctx.lineTo(278, 300);
  ctx.lineTo(290, 450);
  ctx.lineTo(258, 450);
  ctx.lineTo(246, 332);
  ctx.lineTo(238, 332);
  ctx.lineTo(228, 450);
  ctx.lineTo(196, 450);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(242, 330); ctx.lineTo(243, 372); ctx.stroke();

  /* ================= PERFORMER: TORSO ================= */
  const torsoG = ctx.createLinearGradient(190, 210, 300, 320);
  torsoG.addColorStop(0, '#33485e');
  torsoG.addColorStop(0.35, '#22313f');
  torsoG.addColorStop(0.75, '#131c26');
  torsoG.addColorStop(1, '#0a1017');
  ctx.fillStyle = torsoG;
  ctx.beginPath();
  ctx.moveTo(204, 214);
  ctx.bezierCurveTo(196, 240, 197, 278, 202, 306);
  ctx.lineTo(280, 306);
  ctx.bezierCurveTo(285, 278, 286, 240, 278, 214);
  ctx.bezierCurveTo(262, 204, 220, 204, 204, 214);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(228, 226);
  ctx.quadraticCurveTo(240, 258, 232, 300);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(258, 222);
  ctx.quadraticCurveTo(268, 258, 262, 302);
  ctx.stroke();

  // strap
  ctx.strokeStyle = '#15161c';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(210, 212); ctx.lineTo(240, 258); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,140,190,0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(208, 212); ctx.lineTo(238, 258); ctx.stroke();

  /* ================= PERFORMER: NECK + HEAD ================= */
  ctx.fillStyle = '#8e5f42';
  ctx.beginPath();
  ctx.moveTo(228, 188);
  ctx.lineTo(252, 188);
  ctx.lineTo(250, 216);
  ctx.lineTo(230, 216);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(40,20,12,0.45)';
  ctx.beginPath();
  ctx.ellipse(240, 194, 13, 7, 0, 0, TAU);
  ctx.fill();

  const headG = ctx.createRadialGradient(230, 156, 4, 244, 172, 42);
  headG.addColorStop(0, '#d49d74');
  headG.addColorStop(0.45, '#b27c56');
  headG.addColorStop(0.8, '#7d5138');
  headG.addColorStop(1, '#482c1e');
  ctx.fillStyle = headG;
  ctx.beginPath();
  ctx.moveTo(221, 162);
  ctx.bezierCurveTo(221, 142, 230, 136, 240, 136);
  ctx.bezierCurveTo(250, 136, 259, 142, 259, 162);
  ctx.bezierCurveTo(259, 178, 252, 192, 240, 192);
  ctx.bezierCurveTo(228, 192, 221, 178, 221, 162);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#a06b48';
  ctx.beginPath(); ctx.ellipse(221, 167, 3, 5, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(259, 167, 3, 5, 0, 0, TAU); ctx.fill();

  // hair
  ctx.fillStyle = '#33231c';
  ctx.beginPath();
  ctx.moveTo(218, 160);
  ctx.bezierCurveTo(216, 138, 228, 126, 240, 126);
  ctx.bezierCurveTo(252, 126, 264, 138, 262, 160);
  ctx.bezierCurveTo(258, 146, 252, 148, 240, 148);
  ctx.bezierCurveTo(228, 148, 222, 146, 218, 160);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3b281f';
  for (let a = -2.75; a <= -0.4; a += 0.2) {
    const cx = 240 + Math.cos(a) * 22;
    const cy = 156 + Math.sin(a) * 22;
    ctx.beginPath(); ctx.arc(cx, cy, 7.5, 0, TAU); ctx.fill();
  }
  ctx.fillStyle = 'rgba(150,110,80,0.25)';
  for (let a = -2.5; a <= -0.8; a += 0.35) {
    const cx = 240 + Math.cos(a) * 20;
    const cy = 154 + Math.sin(a) * 20;
    ctx.beginPath(); ctx.arc(cx, cy, 3.4, 0, TAU); ctx.fill();
  }

  // face
  ctx.strokeStyle = 'rgba(50,26,16,0.75)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(227, 160); ctx.quadraticCurveTo(232, 157, 236, 160); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(244, 160); ctx.quadraticCurveTo(248, 157, 253, 160); ctx.stroke();

  ctx.fillStyle = '#241610';
  ctx.beginPath(); ctx.ellipse(232, 167, 3.4, 2.3, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(248, 167, 3.4, 2.3, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(240,235,225,0.5)';
  ctx.beginPath(); ctx.arc(233, 166, 1, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(249, 166, 1, 0, TAU); ctx.fill();

  ctx.strokeStyle = 'rgba(70,38,24,0.55)';
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(240, 168); ctx.lineTo(237, 178); ctx.stroke();
  ctx.fillStyle = 'rgba(255,220,190,0.22)';
  ctx.beginPath(); ctx.ellipse(241, 173, 1.6, 3, 0, 0, TAU); ctx.fill();

  // open singing mouth
  ctx.fillStyle = '#2b1113';
  ctx.beginPath(); ctx.ellipse(240, 184, 6.4, 5.6, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#7a3b3f';
  ctx.beginPath(); ctx.ellipse(240, 187, 4.2, 2.2, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(240,235,225,0.85)';
  ctx.beginPath(); ctx.ellipse(240, 180.6, 4.6, 1.2, 0, 0, TAU); ctx.fill();

  // jaw shadow
  ctx.fillStyle = 'rgba(60,30,18,0.18)';
  ctx.beginPath(); ctx.ellipse(240, 192, 14, 5, 0, 0, TAU); ctx.fill();

  /* ================= LEFT ARM (fretting) ================= */
  const armG = ctx.createLinearGradient(150, 205, 215, 275);
  armG.addColorStop(0, '#c98d66');
  armG.addColorStop(0.5, '#9d6743');
  armG.addColorStop(1, '#5d3a26');
  ctx.strokeStyle = armG;
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(208, 222);
  ctx.lineTo(194, 262);
  ctx.lineTo(153, 236);
  ctx.stroke();

  /* ================= GUITAR ================= */
  ctx.save();
  ctx.translate(262, 300);
  ctx.rotate(-1.05);

  ctx.fillStyle = '#3d2717';
  ctx.beginPath();
  ctx.moveTo(-9,