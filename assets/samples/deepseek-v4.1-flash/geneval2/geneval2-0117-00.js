async function render(stage) {
  const W = 512, H = 512;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  /* ---------- deterministic rng ---------- */
  let _s = 20240607;
  const rnd = () => ((_s = (_s * 1664525 + 1013904223) >>> 0) / 4294967296);

  /* ---------- geometry helpers ---------- */
  function cubicPt(p0, p1, p2, p3, t) {
    const mt = 1 - t;
    const a = mt * mt * mt, b = 3 * mt * mt * t, c = 3 * mt * t * t, d = t * t * t;
    return [
      a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
      a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]
    ];
  }

  function tube(c, p0, p1, p2, p3, r0, r1, fill, bulge) {
    c.fillStyle = fill;
    const N = 60;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const pt = cubicPt(p0, p1, p2, p3, t);
      let r = r0 + (r1 - r0) * Math.pow(t, 0.85);
      if (bulge) r *= 1 + bulge * Math.sin(t * Math.PI);
      c.beginPath();
      c.arc(pt[0], pt[1], r, 0, Math.PI * 2);
      c.fill();
    }
  }

  function furryBlob(c, cx, cy, r, seed, pts, amp, squash) {
    squash = squash || 1;
    c.beginPath();
    for (let i = 0; i <= pts; i++) {
      const a = i / pts * Math.PI * 2;
      const n = Math.sin(a * 7 + seed) * 0.5 +
                Math.sin(a * 13 + seed * 2.3) * 0.3 +
                Math.sin(a * 23 + seed * 0.7) * 0.2;
      const rr = r * (1 + amp * n);
      const x = cx + Math.cos(a) * rr;
      const y = cy + Math.sin(a) * rr * squash;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath();
  }

  function softShadow(c, cx, cy, rx, ry, alpha) {
    c.save();
    c.translate(cx, cy);
    c.scale(rx / 100, ry / 100);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 100);
    g.addColorStop(0, 'rgba(28,13,5,' + alpha + ')');
    g.addColorStop(0.55, 'rgba(28,13,5,' + (alpha * 0.6) + ')');
    g.addColorStop(1, 'rgba(28,13,5,0)');
    c.fillStyle = g;
    c.beginPath();
    c.arc(0, 0, 100, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  /* ---------- background ---------- */
  function drawBackground(c) {
    const sky = c.createLinearGradient(0, 0, 0, 356);
    sky.addColorStop(0.00, '#0f1830');
    sky.addColorStop(0.20, '#2b2a4c');
    sky.addColorStop(0.40, '#6a3f57');
    sky.addColorStop(0.58, '#a85340');
    sky.addColorStop(0.74, '#d97a3f');
    sky.addColorStop(0.89, '#f2ab5c');
    sky.addColorStop(1.00, '#fbd9a0');
    c.fillStyle = sky;
    c.fillRect(0, 0, W, 354);

    for (let i = 0; i < 80; i++) {
      const x = rnd() * W;
      const y = rnd() * 150;
      const a = (1 - y / 150) * 0.8 * rnd();
      c.fillStyle = 'rgba(255,255,255,' + (a * 0.7) + ')';
      c.fillRect(x, y, 1.3, 1.3);
    }

    const sx = 168, sy = 322;
    let g = c.createRadialGradient(sx, sy, 0, sx, sy, 250);
    g.addColorStop(0, 'rgba(255,244,205,0.95)');
    g.addColorStop(0.14, 'rgba(255,222,150,0.62)');
    g.addColorStop(0.44, 'rgba(255,160,80,0.22)');
    g.addColorStop(1, 'rgba(255,140,60,0)');
    c.fillStyle = g;
    c.beginPath(); c.arc(sx, sy, 250, 0, Math.PI * 2); c.fill();

    g = c.createRadialGradient(sx, sy - 4, 0, sx, sy - 4, 40);
    g.addColorStop(0, '#fffdf0');
    g.addColorStop(0.6, '#ffe6ab');
    g.addColorStop(1, 'rgba(255,214,140,0)');
    c.fillStyle = g;
    c.beginPath(); c.arc(sx, sy - 4, 40, 0, Math.PI * 2); c.fill();

    for (let i = 0; i < 16; i++) {
      const y = 190 + rnd() * 130;
      const x = rnd() * W;
      const w = 60 + rnd() * 150;
      const h = 3 + rnd() * 7;
      c.save();
      c.globalAlpha = 0.05 + rnd() * 0.13;
      c.fillStyle = y < 265 ? '#ffd0a8' : '#ffb877';
      c.beginPath(); c.ellipse(x, y, w, h, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    c.fillStyle = '#663a30';
    c.beginPath();
    c.moveTo(0, 356);
    c.bezierCurveTo(50, 326, 110, 342, 168, 330);
    c.bezierCurveTo(230, 316, 280, 346, 340, 334);
    c.bezierCurveTo(400, 322, 460, 342, 512, 330);
    c.lineTo(512, 358);
    c.lineTo(0, 358);
    c.closePath();
    c.fill();

    c.fillStyle = '#4a2823';
    c.beginPath();
    c.moveTo(0, 360);
    c.bezierCurveTo(70, 346, 140, 354, 210, 348);
    c.bezierCurveTo(300, 340, 380, 354, 512, 346);
    c.lineTo(512, 364);
    c.lineTo(0, 364);
    c.closePath();
    c.fill();

    const gr = c.createLinearGradient(0, 352, 0, 512);
    gr.addColorStop(0, '#c08a52');
    gr.addColorStop(0.25, '#a3703f');
    gr.addColorStop(0.65, '#6f4a28');
    gr.addColorStop(1, '#38220f');
    c.fillStyle = gr;
    c.fillRect(0, 352, W, 160);

    const hz = c.createLinearGradient(0, 328, 0, 424);
    hz.addColorStop(0, 'rgba(255,190,120,0.6)');
    hz.addColorStop(1, 'rgba(255,190,120,0)');
    c.fillStyle = hz;
    c.fillRect(0, 328, W, 96);

    for (let i = 0; i < 950; i++) {
      const x = rnd() * W;
      const y = 356 + Math.pow(rnd(), 0.6) * 156;
      const d = (y - 356) / 156;
      const l = 3 + d * 11;
      c.strokeStyle = 'rgba(' + (30 + rnd() * 60) + ',' + (20 + rnd() * 40) + ',' + (10 + rnd() * 25) + ',' + (0.08 + d * 0.35) + ')';
      c.lineWidth = 0.8 + d * 1.5;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + (rnd() - 0.5) * 7, y - l);
      c.stroke();
    }
  }

  /* ---------- lion ---------- */
  function bodyPath(c) {
    c.beginPath();
    c.moveTo(64, -18);
    c.bezierCurveTo(38, -42, -14, -44, -54, -30);
    c.bezierCurveTo(-76, -22, -84, -2, -74, 14);
    c.bezierCurveTo(-56, 28, 6, 30, 42, 22);
    c.bezierCurveTo(61, 17, 70, -2, 64, -18);
    c.closePath();
  }

  function drawLion(c) {
    /* far hind leg */
    tube(c, [-50, 8], [-80, 18], [-100, 32], [-116, 32], 16, 6, '#7c5228');
    c.beginPath(); c.ellipse(-119, 33, 9, 6, -0.3, 0, Math.PI * 2);
    c.fillStyle = '#8a5c2e'; c.fill();

    /* far front leg */
    tube(c, [40, 4], [62, 22], [78, 42], [90, 62], 12, 5, '#7c5228');
    c.beginPath(); c.ellipse(93, 63, 9, 6, 0.5, 0, Math.PI * 2);
    c.fillStyle = '#8a5c2e'; c.fill();

    /* tail */
    tube(c, [-68, -8], [-100, -16], [-124, -34], [-134, -62], 7, 3.4, '#c08a4a');
    c.save();
    c.translate(-134, -62);
    furryBlob(c, 0, 0, 13, 3.1, 44, 0.28, 0.9);
    c.fillStyle = '#6d431f';
    c.fill();
    c.restore();

    /* torso */
    bodyPath(c);
    const bg = c.createLinearGradient(0, -46, 0, 34);
    bg.addColorStop(0.00, '#f2ca90');
    bg.addColorStop(0.35, '#d8a05c');
    bg.addColorStop(0.72, '#b47a3e');
    bg.addColorStop(1.00, '#8a5a28');
    c.fillStyle = bg;
    c.fill();

    c.save();
    bodyPath(c);
    c.clip();
    const gl = c.createRadialGradient(10, -52, 4, 10, -52, 135);
    gl.addColorStop(0, 'rgba(255,228,175,0.55)');
    gl.addColorStop(1, 'rgba(255,228,175,0)');
    c.fillStyle = gl;
    c.fillRect(-130, -90, 280, 180);

    const bs = c.createLinearGradient(0, 4, 0, 34);
    bs.addColorStop(0, 'rgba(70,40,12,0)');
    bs.addColorStop(1, 'rgba(70,40,12,0.55)');
    c.fillStyle = bs;
    c.fillRect(-130, 0, 280, 60);

    for (let i = 0; i < 560; i++) {
      const x = -86 + rnd() * 156;
      const y = -46 + rnd() * 84;
      const a = 0.14 + (rnd() - 0.5) * 0.8;
      const l = 2.5 + rnd() * 7;
      c.strokeStyle = rnd() < 0.5
        ? 'rgba(255,228,180,' + (0.04 + rnd() * 0.13) + ')'
        : 'rgba(90,55,20,' + (0.04 + rnd() * 0.15) + ')';
      c.lineWidth = 0.8 + rnd() * 1.3;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      c.stroke();
    }
    c.restore();

    c.save();
    bodyPath(c);
    c.clip();
    c.strokeStyle = 'rgba(255,234,185,0.85)';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(64, -18);
    c.bezierCurveTo(38, -42, -14, -44, -54, -30);
    c.stroke();
    c.restore();

    /* near hind leg */
    const hlg = c.createLinearGradient(0, -6, 0, 34);
    hlg.addColorStop(0, '#e0ac6c');
    hlg.addColorStop(1, '#9a6531');
    tube(c, [-56, 0], [-86, 10], [-110, 26], [-128, 22], 19, 7, hlg, 0.12);
    c.beginPath(); c.ellipse(-132, 23, 12, 7.5, -0.25, 0, Math.PI * 2);
    c.fillStyle = '#d3a366'; c.fill();

    /* near front leg */
    const flg = c.createLinearGradient(0, -6, 0, 58);
    flg.addColorStop(0, '#efc187');
    flg.addColorStop(1, '#a86f38');
    tube(c, [50, -6], [76, 14], [94, 36], [106, 56], 16, 6, flg, 0.14);
    c.beginPath(); c.ellipse(110, 58, 12, 7.5, 0.45, 0, Math.PI * 2);
    c.fillStyle = '#d9ab6e'; c.fill();
    c.strokeStyle = 'rgba(60,35,15,0.45)';
    c.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(114 + i * 2.5, 55 + i * 1.5);
      c.lineTo(121 + i * 2.5, 58 + i * 1.5);
      c.stroke();
    }

    /* mane */
    furryBlob(c, 84, -16, 50, 1.7, 110, 0.1, 1.02);
    const mg = c.createRadialGradient(72, -30, 4, 84, -16, 56);
    mg.addColorStop(0.00, '#b8793a');
    mg.addColorStop(0.50, '#8f5a26');
    mg.addColorStop(0.82, '#6b3f18');
    mg.addColorStop(1.00, '#482610');
    c.fillStyle = mg;
    c.fill();

    c.save();
    furryBlob(c, 84, -16, 50, 1.7, 110, 0.1, 1.02);
    c.clip();
    for (let i = 0; i < 480; i++) {
      const a = rnd() * Math.PI * 2;
      const rr = 16 + rnd() * 38;
      const x = 84 + Math.cos(a) * rr;
      const y = -16 + Math.sin(a) * rr * 1.02;
      const l = 4 + rnd() * 10;
      c.strokeStyle = rnd() < 0.48
        ? 'rgba(255,208,140,' + (0.05 + rnd() * 0.16) + ')'
        : 'rgba(45,22,6,' + (0.07 + rnd() * 0.2) + ')';
      c.lineWidth = 1 + rnd() * 1.6;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      c.stroke();
    }
    const rg = c.createRadialGradient(52, -54, 2, 52, -54, 80);
    rg.addColorStop(0, 'rgba(255,220,160,0.75)');
    rg.addColorStop(1, 'rgba(255,220,160,0)');
    c.fillStyle = rg;
    c.fillRect(0, -140, 190, 190);
    c.restore();

    /* head */
    c.save();
    c.translate(92, -22);
    c.rotate(-0.12);

    c.beginPath();
    c.ellipse(-6, -20, 8, 10, -0.4, 0, Math.PI * 2);
    c.fillStyle = '#a9773e';
    c.fill();

    c.beginPath();
    c.ellipse(0, 0, 24, 21, 0, 0, Math.PI * 2);
    const hg = c.createLinearGradient(0, -22, 0, 22);
    hg.addColorStop(0, '#f2c88f');
    hg.addColorStop(0.55, '#d9a45f');
    hg.addColorStop(1, '#ad7638');
    c.fillStyle = hg;
    c.fill();

    c.beginPath();
    c.ellipse(20, 8, 16, 12, 0.12, 0, Math.PI * 2);
    const mzg = c.createLinearGradient(6, -4, 34, 20);
    mzg.addColorStop(0, '#fdefd2');
    mzg.addColorStop(1, '#e3c493');
    c.fillStyle = mzg;
    c.fill();

    c.beginPath();
    c.moveTo(28, 2);
    c.quadraticCurveTo(36, 3, 34, 9);
    c.quadraticCurveTo(31, 13, 28, 10);
    c.quadraticCurveTo(25, 6, 28, 2);
    c.fillStyle = '#3a2216';
    c.fill();

    c.strokeStyle = 'rgba(90,55,30,0.7)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(33, 11);
    c.quadraticCurveTo(28, 16, 19, 14);
    c.stroke();

    c.beginPath();
    c.ellipse(9, -8, 5.5, 4.2, -0.15, 0, Math.PI * 2);
    c.fillStyle = '#2a1a0e';
    c.fill();
    c.beginPath();
    c.arc(7.2, -9.6, 1.7, 0, Math.PI * 2);
    c.fillStyle = 'rgba(255,255,240,0.95)';
    c.fill();

    c.strokeStyle = 'rgba(120,80,40,0.55)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(1, -15);
    c.quadraticCurveTo(9, -18, 16, -14);
    c.stroke();

    c.strokeStyle = 'rgba(255,250,235,0.45)';
    c.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(30, 8 + i * 2);
      c.quadraticCurveTo(44, 4 + i * 3, 53, 2 + i * 4);
      c.stroke();
    }

    c.beginPath();
    c.moveTo(-8, -14);
    c.quadraticCurveTo(-17, -31, -4, -28);
    c.quadraticCurveTo(6, -28, 6, -16);
    c.closePath();
    c.fillStyle = '#c08a4a';
    c.fill();
    c.beginPath();
    c.moveTo(-6, -16);
    c.quadraticCurveTo(-12, -27, -3, -25);
    c.quadraticCurveTo(2, -25, 2, -17);
    c.closePath();
    c.fillStyle = '#7d4f24';
    c.fill();

    c.restore();
  }

  /* ---------- dog ---------- */
  function drawDog(c) {
    /* tail */
    tube(c, [202, 444], [186, 428], [178, 408], [184, 392], 8, 5, '#b98a52');
    furryBlob(c, 184, 392, 12, 2.2, 44, 0.3, 1);
    c.fillStyle = '#d8ab72';
    c.fill();

    /* far legs */
    tube(c, [222, 462], [220, 478], [218, 490], [216, 494], 9, 6, '#8a6134');
    tube(c, [276, 462], [276, 478], [276, 490], [276, 494], 8.5, 5.5, '#8a6134');

    /* body */
    c.beginPath();
    c.ellipse(244, 452, 47, 26, -0.05, 0, Math.PI * 2);
    const bg = c.createLinearGradient(0, 424, 0, 482);
    bg.addColorStop(0, '#f2d6a7');
    bg.addColorStop(0.4, '#d8a86b');
    bg.addColorStop(1, '#a3743f');
    c.fillStyle = bg;
    c.fill();

    c.save();
    c.beginPath();
    c.ellipse(244, 452, 47, 26, -0.05, 0, Math.PI * 2);
    c.clip();
    const cg = c.createRadialGradient(286, 450, 2, 286, 450, 36);
    cg.addColorStop(0, 'rgba(255,242,218,0.95)');
    cg.addColorStop(1, 'rgba(255,242,218,0)');
    c.fillStyle = cg;
    c.fillRect(236, 412, 104, 84);
    for (let i = 0; i < 280; i++) {
      const x = 200 + rnd() * 95;
      const y = 428 + rnd() * 52;
      const l = 3 + rnd() * 6;
      c.strokeStyle = rnd() < 0.5
        ? 'rgba(255,235,200,' + (0.05 + rnd() * 0.12) + ')'
        : 'rgba(120,80,40,' + (0.05 + rnd() * 0.12) + ')';
      c.lineWidth = 1 + rnd();
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + (rnd() - 0.5) * 4, y + l);
      c.stroke();
    }
    c.restore();

    /* neck */
    tube(c, [272, 444], [282, 436], [292, 428], [298, 422], 19, 15, '#d0a066');

    /* head */
    c.save();
    c.translate(302, 414);
    c.rotate(-0.12);

    c.beginPath();
    c.moveTo(6, -15);
    c.quadraticCurveTo(20, -24, 26, -6);
    c.quadraticCurveTo(24, 6, 10, 2);
    c.closePath();
    c.fillStyle = '#a9793f';
    c.fill();

    c.beginPath();
    c.ellipse(0, 0, 21, 19, 0, 0, Math.PI * 2);
    const hg = c.createLinearGradient(0, -20, 0, 20);
    hg.addColorStop(0, '#f7dfb6');
    hg.addColorStop(0.5, '#dcaa6d');
    hg.addColorStop(1, '#b07c42');
    c.fillStyle = hg;
    c.fill();

    c.beginPath();
    c.ellipse(16, 7, 13, 10, 0.1, 0, Math.PI * 2);
    c.fillStyle = '#fdf0d8';
    c.fill();

    c.beginPath();
    c.ellipse(26, 3, 5, 4, 0.2, 0, Math.PI * 2);
    c.fillStyle = '#2e1c12';
    c.fill();

    c.strokeStyle = 'rgba(80,50,28,0.75)';
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(28, 8);
    c.quadraticCurveTo(22, 13, 14, 11);
    c.stroke();

    c.beginPath();
    c.ellipse(7, -5, 4.6, 4.2, 0, 0, Math.PI * 2);
    c.fillStyle = '#20130b';
    c.fill();
    c.beginPath();
    c.arc(5.6, -6.4, 1.4, 0, Math.PI * 2);
    c.fillStyle = 'rgba(255,255,255,0.95)';
    c.fill();

    c.strokeStyle = 'rgba(255,225,180,0.6)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(1, -12);
    c.quadraticCurveTo(8, -15, 14, -11);
    c.stroke();

    c.beginPath();
    c.moveTo(-10, -14);
    c.quadraticCurveTo(-24, -26, -26, -6);
    c.quadraticCurveTo(-26, 10, -12, 4);
    c.closePath();
    const eg = c.createLinearGradient(-26, -20, 0, -2);
    eg.addColorStop(0, '#c1925a');
    eg.addColorStop(1, '#8c6136');
    c.fillStyle = eg;
    c.fill();

    c.restore();

    /* near legs */
    tube(c, [206, 458], [202, 474], [200, 488], [200, 494], 12, 8, '#d3a267');
    c.beginPath(); c.ellipse(199, 495, 10, 6, 0, 0, Math.PI * 2);
    c.fillStyle = '#e6c08a'; c.fill();

    tube(c, [280, 456], [282, 474], [284, 488], [284, 494], 11, 7.5, '#d9aa6e');
    c.beginPath(); c.ellipse(285, 495, 10, 6, 0, 0, Math.PI * 2);
    c.fillStyle = '#e6c08a'; c.fill();

    /* rim light */
    c.save();
    c.strokeStyle = 'rgba(255,212,152,0.6)';
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(200, 448);
    c.quadraticCurveTo(240, 424, 282, 442);
    c.stroke();
    c.beginPath();
    c.moveTo(286, 400);
    c.quadraticCurveTo(302, 392, 316, 402);
    c.stroke();
    c.restore();
  }

  /* ---------- sparkle ---------- */
  function drawSparkle(c, x, y, r, alpha, rot, hue) {
    const col = hue < 0.55 ? '255,251,232' : (hue < 0.82 ? '255,214,140' : '205,238,255');
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.globalCompositeOperation = 'lighter';

    const g = c.createRadialGradient(0, 0, 0, 0, 0, r * 3.6);
    g.addColorStop(0, 'rgba(' + col + ',' + (0.55 * alpha) + ')');
    g.addColorStop(0.4, 'rgba(' + col + ',' + (0.14 * alpha) + ')');
    g.addColorStop(1, 'rgba(' + col + ',0)');
    c.fillStyle = g;
    c.beginPath();
    c.arc(0, 0, r * 3.6, 0, Math.PI * 2);
    c.fill();

    const R = r * 2.7, w = r * 0.34;
    c.beginPath();
    c.moveTo(0, -R);
    c.quadraticCurveTo(w, -w, R, 0);
    c.quadraticCurveTo(w, w, 0, R);
    c.quadraticCurveTo(-w, w, -R, 0);
    c.quadraticCurveTo(-w, -w, 0, -R);
    c.closePath();
    c.fillStyle = 'rgba(' + col + ',' + alpha + ')';
    c.fill();

    c.beginPath();
    c.arc(0, 0, r * 0.5, 0, Math.PI * 2);
    c.fillStyle = 'rgba(255,255,255,' + alpha + ')';
    c.fill();

    c.restore();
  }

  /* ---------- build static scene ---------- */
  const scene = document.createElement('canvas');
  scene.width = W;
  scene.height = H;
  const s = scene.getContext('2d');

  drawBackground(s);

  softShadow(s, 256, 474, 140, 24, 0.35);
  softShadow(s, 246, 499, 84, 17, 0.6);

  drawDog(s);

  s.save();
  s.translate(252, 245);
  s.rotate(-0.09);
  s.scale(1.12, 1.12);
  drawLion(s);
  s.restore();

  /* foreground grass */
  for (let i = 0; i < 240; i++) {
    const x = rnd() * W;
    const y = 468 + rnd() * 46;
    const l = 8 + rnd() * 28;
    const bend = (rnd() - 0.5) * 20;
    s.strokeStyle = 'rgba(' + (22 + rnd() * 40) + ',' + (16 + rnd() * 28) + ',' + (8 + rnd() * 14) + ',' + (0.35 + rnd() * 0.45) + ')';
    s.lineWidth = 1 + rnd() * 2;
    s.beginPath();
    s.moveTo(x, y);
    s.quadraticCurveTo(x + bend * 0.5, y - l * 0.6, x + bend, y - l);
    s.stroke();
  }

  /* vignette */
  const vg = s.createRadialGradient(256, 250, 140, 256, 250, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(12,5,0,0.6)');
  s.fillStyle = vg;
  s.fillRect(0, 0, W, H);

  /* ---------- sparkle set ---------- */
  const sparkles = [];
  for (let i = 0; i < 46; i++) {
    const ang = rnd() * Math.PI * 2;
    const rad = 45 + Math.pow(rnd(), 0.65) * 165;
    const x = 250 + Math.cos(ang) * rad * 1.05;
    const y = 442 + Math.sin(ang) * rad * 0.62;
    sparkles.push({
      x: Math.max(6, Math.min(506, x)),
      y: Math.max(6, Math.min(506, y)),
      r: 1.6 + Math.pow(rnd(), 1.7) * 5.2,
      ph: rnd() * Math.PI * 2,
      sp: 0.6 + rnd() * 1.9,
      rot: rnd() * Math.PI,
      hue: rnd()
    });
  }

  /* ---------- animate ---------- */
  const t0 = performance.now();
  function frame(now) {
    const t = (now - t0) / 1000;

    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(scene, 0, 0);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const pulse = 0.55 + 0.45 * Math.sin(t * 1.5);
    const ag = ctx.createRadialGradient(250, 445, 8, 250, 445, 165);
    ag.addColorStop(0, 'rgba(255,238,190,' + (0.20 * pulse) + ')');
    ag.addColorStop(0.5, 'rgba(255,205,130,' + (0.09 * pulse) + ')');
    ag.addColorStop(1, 'rgba(255,190,110,0)');
    ctx.fillStyle = ag;
    ctx.fillRect(80, 275, 340, 240);
    ctx.restore();

    for (let i = 0; i < sparkles.length; i++) {
      const sp = sparkles[i];
      const k = 0.5 + 0.5 * Math.sin(t * sp.sp * 2.2 + sp.ph);
      const al = 0.15 + 0.85 * k * k;
      const rr = sp.r * (0.55 + 0.75 * k);
      drawSparkle(
        ctx,
        sp.x,
        sp.y + Math.sin(t * 0.9 + sp.ph) * 3,
        rr,
        al,
        sp.rot + t * 0.3,
        sp.hue
      );
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}