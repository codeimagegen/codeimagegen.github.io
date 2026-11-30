<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Black Swallowtail on Yellow Flower</title>
  <style>
    html, body {
      margin: 0;
      height: 100%;
      background: #0b1207;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    #stage {
      width: 512px;
      height: 512px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.7);
    }
  </style>
</head>
<body>
  <div id="stage"></div>
  <script>
    async function render(stage) {
      const W = 512, H = 512;
      const canvas = document.createElement('canvas');
      canvas.width = W; canvas.height = H;
      canvas.style.cssText = 'display:block;width:512px;height:512px;';
      stage.appendChild(canvas);
      const ctx = canvas.getContext('2d');

      // ---------------- utilities ----------------
      let _s = 20240613;
      const rnd = () => ((_s = (Math.imul(_s, 1664525) + 1013904223) >>> 0) / 4294967296);
      const hexA = (hex, a) => {
        const n = parseInt(hex.slice(1), 16);
        return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
      };
      const mk = (w, h) => {
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        return c;
      };

      // ---------------- blurred background ----------------
      const bg = mk(W, H), bx = bg.getContext('2d');
      const bgg = bx.createLinearGradient(0, 0, 0, H);
      bgg.addColorStop(0, '#142a0c');
      bgg.addColorStop(0.35, '#274d15');
      bgg.addColorStop(0.72, '#1b3a10');
      bgg.addColorStop(1, '#0d1c07');
      bx.fillStyle = bgg; bx.fillRect(0, 0, W, H);

      const greens = ['#1a3a10', '#2c5a17', '#3f7a1f', '#214a12', '#4d8c24', '#16300c', '#5a9b2a'];
      for (let i = 0; i < 110; i++) {
        const x = rnd() * W, y = rnd() * H, r = 26 + rnd() * 120;
        const c = greens[(rnd() * greens.length) | 0];
        const a = 0.05 + rnd() * 0.20;
        const grd = bx.createRadialGradient(x, y, 0, x, y, r);
        grd.addColorStop(0, hexA(c, a));
        grd.addColorStop(1, hexA(c, 0));
        bx.fillStyle = grd;
        bx.beginPath(); bx.arc(x, y, r, 0, 7); bx.fill();
      }

      // soft bokeh highlights
      for (let i = 0; i < 46; i++) {
        const x = rnd() * W, y = rnd() * H, r = 5 + rnd() * 34;
        const a = 0.04 + rnd() * 0.16;
        const grd = bx.createRadialGradient(x, y, 0, x, y, r);
        grd.addColorStop(0, `rgba(225,255,185,${a * 0.5})`);
        grd.addColorStop(0.78, `rgba(205,248,155,${a})`);
        grd.addColorStop(0.94, `rgba(215,252,175,${a * 0.75})`);
        grd.addColorStop(1, `rgba(205,248,155,0)`);
        bx.fillStyle = grd;
        bx.beginPath(); bx.arc(x, y, r, 0, 7); bx.fill();
      }

      // out of focus yellow blossoms
      const blooms = [
        [66, 118, 66, 0.55], [432, 92, 58, 0.50], [468, 322, 74, 0.42],
        [86, 372, 70, 0.45], [316, 46, 46, 0.38], [190, 486, 56, 0.30],
        [420, 452, 60, 0.30]
      ];
      for (const [x, y, r, a] of blooms) {
        const grd = bx.createRadialGradient(x, y, 0, x, y, r);
        grd.addColorStop(0, `rgba(255,235,120,${a})`);
        grd.addColorStop(0.45, `rgba(255,215,70,${a * 0.7})`);
        grd.addColorStop(0.8, `rgba(245,190,40,${a * 0.28})`);
        grd.addColorStop(1, `rgba(245,190,40,0)`);
        bx.fillStyle = grd;
        bx.beginPath(); bx.arc(x, y, r, 0, 7); bx.fill();
      }

      // downscale / upscale = guaranteed blur
      const small = mk(88, 88), sx2 = small.getContext('2d');
      sx2.imageSmoothingEnabled = true;
      sx2.imageSmoothingQuality = 'high';
      sx2.drawImage(bg, 0, 0, 88, 88);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(small, -10, -10, W + 20, H + 20);

      // ---------------- mid-ground leaves ----------------
      const mid = mk(128, 128), mx = mid.getContext('2d');
      mx.scale(0.25, 0.25);
      const leaf = (g, x, y, len, wid, ang, col) => {
        g.save();
        g.translate(x, y); g.rotate(ang);
        g.beginPath();
        g.moveTo(0, 0);
        g.bezierCurveTo(wid, len * 0.28, wid * 0.85, len * 0.72, 0, len);
        g.bezierCurveTo(-wid * 0.85, len * 0.72, -wid, len * 0.28, 0, 0);
        g.fillStyle = col; g.fill();
        g.restore();
      };
      leaf(mx, 30, 130, 260, 62, 0.55, '#1d3f10');
      leaf(mx, 505, 40, 300, 70, 2.55, '#20460f');
      leaf(mx, 55, 470, 230, 56, -0.95, '#173208');
      leaf(mx, 478, 430, 250, 62, 3.75, '#1a3a0c');
      leaf(mx, 250, -50, 210, 52, 3.02, '#244a12');
      ctx.save();
      ctx.globalAlpha = 0.92;
      ctx.drawImage(mid, 0, 0, W, H);
      ctx.restore();

      // ---------------- helpers for subject ----------------
      const spot = (g, x, y, rx, ry, rot, c1, c2) => {
        g.save();
        g.translate(x, y); g.rotate(rot);
        const grd = g.createRadialGradient(-rx * 0.25, -ry * 0.3, 0, 0, 0, Math.max(rx, ry) * 1.15);
        grd.addColorStop(0, c1);
        grd.addColorStop(0.7, c2);
        grd.addColorStop(1, c2);
        g.fillStyle = grd;
        g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.fill();
        g.restore();
      };

      const ellipseShadow = (cx, cy, rx, ry, alpha) => {
        ctx.save();
        ctx.translate(cx, cy); ctx.scale(rx, ry);
        const g2 = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
        g2.addColorStop(0, `rgba(24,14,0,${alpha})`);
        g2.addColorStop(0.6, `rgba(24,14,0,${alpha * 0.55})`);
        g2.addColorStop(1, 'rgba(24,14,0,0)');
        ctx.fillStyle = g2;
        ctx.beginPath(); ctx.arc(0, 0, 1, 0, 7); ctx.fill();
        ctx.restore();
      };

      // ---------------- the flower ----------------
      const FCX = 250, FCY = 392, DISC_R = 56, PETAL_OUT = 156;

      function petal(g, ang, len, halfW) {
        g.save();
        g.rotate(ang);
        const r0 = DISC_R - 6;
        const grd = g.createLinearGradient(r0, 0, len, 0);
        grd.addColorStop(0, '#b8770f');
        grd.addColorStop(0.16, '#e8a814');
        grd.addColorStop(0.45, '#f9c81c');
        grd.addColorStop(0.75, '#ffe14a');
        grd.addColorStop(1, '#fff3a6');
        g.beginPath();
        g.moveTo(r0, 0);
        g.bezierCurveTo(r0 + (len - r0) * 0.15, -halfW, len * 0.86, -halfW * 0.92, len, 0);
        g.bezierCurveTo(len * 0.86, halfW * 0.92, r0 + (len - r0) * 0.15, halfW, r0, 0);
        g.closePath();
        g.fillStyle = grd; g.fill();

        const sh = g.createLinearGradient(0, -halfW, 0, halfW);
        sh.addColorStop(0, 'rgba(255,255,220,0.20)');
        sh.addColorStop(0.5, 'rgba(255,255,255,0)');
        sh.addColorStop(1, 'rgba(120,70,0,0.22)');
        g.fillStyle = sh; g.fill();

        g.beginPath();
        g.moveTo(r0 + 6, 0);
        g.lineTo(len * 0.9, 0);
        g.strokeStyle = 'rgba(190,130,10,0.20)';
        g.lineWidth = 1.1;
        g.stroke();
        g.restore();
      }

      ctx.save();
      ctx.translate(FCX, FCY);
      ctx.scale(1, 0.92);

      const N = 21;
      for (let i = 0; i < N; i++) {
        const ang = (i / N) * Math.PI * 2 + 0.16;
        const len = PETAL_OUT * (0.84 + 0.16 * Math.abs(Math.sin(i * 1.7 + 0.4)));
        const hw = 12 + 4.5 * Math.abs(Math.sin(i * 2.3 + 1.1));
        petal(ctx, ang, len, hw);
      }

      // dark disc
      const dg = ctx.createRadialGradient(-14, -18, 4, 0, 0, DISC_R);
      dg.addColorStop(0, '#8a6524');
      dg.addColorStop(0.45, '#5c3f12');
      dg.addColorStop(0.8, '#382408');
      dg.addColorStop(1, '#1d1204');
      ctx.beginPath();
      ctx.arc(0, 0, DISC_R, 0, 7);
      ctx.fillStyle = dg; ctx.fill();

      // florets (golden angle spiral)
      const golden = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < 520; i++) {
        const t = i / 520;
        const r = Math.sqrt(t) * (DISC_R - 3);
        const a = i * golden;
        const x = Math.cos(a) * r, y = Math.sin(a) * r;
        const rad = 1.1 + (1 - t) * 1.7;
        const light = 20 + t * 24 + rnd() * 12;
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, 7);
        ctx.fillStyle = `hsla(${34 + rnd() * 14}, ${55 + rnd() * 25}%, ${light}%, 0.85)`;
        ctx.fill();
      }

      // disc sheen
      const shn = ctx.createRadialGradient(-18, -22, 2, -10, -12, DISC_R * 1.1);
      shn.addColorStop(0, 'rgba(255,235,180,0.16)');
      shn.addColorStop(1, 'rgba(255,235,180,0)');
      ctx.beginPath(); ctx.arc(0, 0, DISC_R, 0, 7);
      ctx.fillStyle = shn; ctx.fill();

      ctx.restore();

      // butterfly shadow on the flower
      ellipseShadow(256, 374, 112, 64, 0.50);
      ellipseShadow(256, 338, 142, 80, 0.26);

      // ---------------- butterfly ----------------
      function forewingPath(g) {
        g.beginPath();
        g.moveTo(247, 266);
        g.bezierCurveTo(220, 222, 180, 188, 146, 172);
        g.bezierCurveTo(135, 167, 128, 176, 133, 193);
        g.bezierCurveTo(149, 239, 181, 275, 237, 302);
        g.bezierCurveTo(244, 292, 247, 279, 247, 266);
        g.closePath();
      }

      function hindwingPath(g) {
        g.beginPath();
        g.moveTo(246, 292);
        g.bezierCurveTo(226, 300, 202, 314, 186, 334);
        g.bezierCurveTo(174, 350, 166, 368, 166, 382);
        g.bezierCurveTo(166, 392, 170, 398, 175, 400);
        g.bezierCurveTo(175, 414, 177, 426, 180, 436);
        g.bezierCurveTo(186, 418, 191, 402, 196, 392);
        g.bezierCurveTo(206, 374, 222, 358, 234, 344);
        g.bezierCurveTo(242, 332, 247, 314, 246, 292);
        g.closePath();
      }

      function drawForewing(g) {
        forewingPath(g);
        const wg = g.createLinearGradient(150, 175, 250, 300);
        wg.addColorStop(0, '#20202a');
        wg.addColorStop(0.4, '#0a0a0f');
        wg.addColorStop(0.8, '#111118');
        wg.addColorStop(1, '#23232d');
        g.fillStyle = wg; g.fill();

        g.save();
        forewingPath(g);
        g.clip();

        // veins
        g.strokeStyle = 'rgba(70,70,85,0.42)';
        g.lineWidth = 1.1;
        const tips = [[148, 180], [160, 196], [172, 214], [186, 232], [200, 250], [214, 268], [228, 288]];
        for (const [tx, ty] of tips) {
          g.beginPath();
          g.moveTo(246, 272);
          g.quadraticCurveTo((246 + tx) / 2 - 4, (272 + ty) / 2 - 8, tx, ty);
          g.stroke();
        }

        // marginal row of yellow spots
        const m = [
          [155, 192, 9.0, 5.5], [172, 210, 9.5, 5.8], [188, 229, 9.5, 6.0],
          [204, 248, 9.0, 5.6], [221, 266, 8.5, 5.2], [234, 281, 7.0, 4.4]
        ];
        for (const [x, y, rx, ry] of m) spot(g, x, y, rx, ry, 0.82, '#fff6b4', '#e3bc26');

        // submarginal row
        const s2 = [[180, 186, 5.0, 3.4], [199, 207, 5.2, 3.5], [217, 229, 5.0, 3.4], [234, 250, 4.4, 3.0]];
        for (const [x, y, rx, ry] of s2) spot(g, x, y, rx, ry, 0.82, '#fff8c8', '#dfc84a');

        // pale dust near the base
        const rad = g.createRadialGradient(250, 280, 0, 250, 280, 62);
        rad.addColorStop(0, 'rgba(240,225,140,0.26)');
        rad.addColorStop(1, 'rgba(240,225,140,0)');
        g.fillStyle = rad;
        g.fillRect(150, 170, 120, 140);

        // scale speckle
        g.fillStyle = 'rgba(220,220,240,0.05)';
        for (let i = 0; i < 90; i++) {
          g.beginPath();
          g.arc(160 + rnd() * 90, 180 + rnd() * 110, rnd() * 1.1, 0, 7);
          g.fill();
        }

        g.restore();

        g.save();
        forewingPath(g);
        g.strokeStyle = 'rgba(150,180,255,0.10)';
        g.lineWidth = 1.6;
        g.stroke();
        g.restore();
      }

      function drawHindwing(g) {
        hindwingPath(g);
        const wg = g.createLinearGradient(170, 380, 250, 300);
        wg.addColorStop(0, '#20202a');
        wg.addColorStop(0.4, '#0b0b11');
        wg.addColorStop(1, '#181820');
        g.fillStyle = wg; g.fill();

        g.save();
        hindwingPath(g);
        g.clip();

        // veins
        g.strokeStyle = 'rgba(72,72,88,0.40)';
        g.lineWidth = 1.1;
        const vt = [[178, 342], [172, 358], [168, 374], [170, 390], [186, 400]];
        for (const [tx, ty] of vt) {
          g.beginPath();
          g.moveTo(244, 300);
          g.quadraticCurveTo((244 + tx) / 2 + 8, (300 + ty) / 2, tx, ty);
          g.stroke();
        }

        // yellow marginal spots
        const ym = [
          [177, 342, 7.0, 4.6, -0.45], [171, 356, 7.0, 5.0, -0.20],
          [168, 370, 6.5, 5.0, 0.05], [170, 384, 6.0, 4.6, 0.30]
        ];
        for (const [x, y, rx, ry, ro] of ym) spot(g, x, y, rx, ry, ro, '#fff4b8', '#e6bc28');

        // blue lunules
        const bl = [
          [193, 350, 6.0, 4.0, -0.40], [187, 364, 6.0, 4.4, -0.15],
          [184, 378, 5.8, 4.4, 0.10], [187, 390, 5.4, 4.0, 0.35]
        ];
        for (const [x, y, rx, ry, ro] of bl) spot(g, x, y, rx, ry, ro, '#cfe8ff', '#2c6fd6');

        // orange eyespot with black pupil near the tail
        spot(g, 178, 397, 8.5, 7.0, 0.20, '#ffcf85', '#df5f18');
        g.beginPath();
        g.ellipse(178, 397, 3.8, 3.2, 0.2, 0, 7);
        g.fillStyle = '#0e0a10';
        g.fill();

        // faint pale scale dust
        g.fillStyle = 'rgba(240,225,150,0.10)';
        for (let i = 0; i < 120; i++) {
          g.beginPath();
          g.arc(190 + rnd() * 55, 300 + rnd() * 62, rnd() * 1.4, 0, 7);
          g.fill();
        }

        g.restore();

        g.save();
        hindwingPath(g);
        g.strokeStyle = 'rgba(140,175,255,0.10)';
        g.lineWidth = 1.5;
        g.stroke();
        g.restore();
      }

      function drawAntenna(g, x1, y1, cx, cy, x2, y2) {
        g.beginPath();
        g.moveTo(x1, y1);
        g.quadraticCurveTo(cx, cy, x2, y2);
        g.stroke();
        const ang = Math.atan2(y2 - cy, x2 - cx);
        g.save();
        g.translate(x2, y2);
        g.rotate(ang);
        g.beginPath();
        g.ellipse(0, 0, 4.8, 2.3, 0, 0, 7);
        g.fillStyle = '#08080c';
        g.fill();
        g.restore();
      }

      function drawBody(g) {
        // legs
        g.strokeStyle = '#08080b';
        g.lineWidth = 2.2;
        g.lineCap = 'round';
        const legs = [[246, 292, 228, 322], [250, 296, 244, 332], [262, 292, 282, 320]];
        for (const [x1, y1, x2, y2] of legs) {
          g.beginPath();
          g.moveTo(x1, y1);
          g.quadraticCurveTo(x1 - 6, (y1 + y2) / 2, x2, y2);
          g.stroke();
        }

        // abdomen
        g.beginPath();
        g.moveTo(247, 286);
        g.bezierCurveTo(243, 312, 245, 338, 250, 353);
        g.bezierCurveTo(252, 359, 260, 359, 262, 352);
        g.bezierCurveTo(267, 337, 269, 312, 265, 286);
        g.closePath();
        const ag = g.createLinearGradient(240, 290, 274, 350);
        ag.addColorStop(0, '#1a1a22');
        ag.addColorStop(0.4, '#0a0a0f');
        ag.addColorStop(0.75, '#26262f');
        ag.addColorStop(1, '#0c0c11');
        g.fillStyle = ag;
        g.fill();

        // yellow side marks
        for (let i = 0; i < 5; i++) {
          const t = i / 4;
          const y = 296 + t * 52;
          const dx = 6.2 - t * 2.6;
          const r = 1.9 - t * 0.7;
          g.fillStyle = `rgba(246,226,120,${0.9 - t * 0.35})`;
          g.beginPath(); g.arc(256 - dx, y, r, 0, 7); g.fill();
          g.beginPath(); g.arc(256 + dx, y, r, 0, 7); g.fill();
        }

        // thorax
        const tg = g.createRadialGradient(251, 271, 2, 256, 280, 17);
        tg.addColorStop(0, '#3a3a46');
        tg.addColorStop(0.55, '#16161c');
        tg.addColorStop(1, '#07070a');
        g.beginPath();
        g.ellipse(256, 279, 11.5, 14.5, 0, 0, 7);
        g.fillStyle = tg;
        g.fill();

        // fuzz
        g.strokeStyle = 'rgba(120,120,140,0.26)';
        g.lineWidth = 1;
        for (let i = 0; i < 26; i++) {
          const a = rnd() * Math.PI * 2;
          const r1 = 9 + rnd() * 3, r2 = r1 + 3 + rnd() * 4;
          g.beginPath();
          g.moveTo(256 + Math.cos(a) * r1, 279 + Math.sin(a) * r1 * 1.2);
          g.lineTo(256 + Math.cos(a) * r2, 279 + Math.sin(a) * r2 * 1.2);
          g.stroke();
        }

        // head
        const hg = g.createRadialGradient(252, 258, 1, 256, 262, 11);
        hg.addColorStop(0, '#2e2e38');
        hg.addColorStop(1, '#06060a');
        g.beginPath();
        g.ellipse(256, 262, 9.5, 8.5, 0, 0, 7);
        g.fillStyle = hg;
        g.fill();

        // eyes
        g.fillStyle = '#1b1410';
        g.beginPath(); g.ellipse(249, 261, 3.4, 3.8, -0.2, 0, 7); g.fill();
        g.beginPath(); g.ellipse(263, 261, 3.4, 3.8, 0.2, 0, 7); g.fill();
        g.fillStyle = 'rgba(255,255,255,0.25)';
        g.beginPath(); g.arc(250.2, 259.6, 1.1, 0, 7); g.fill();
        g.beginPath(); g.arc(264.2, 259.6, 1.1, 0, 7); g.fill();

        // antennae
        g.strokeStyle = '#08080c';
        g.lineWidth = 1.9;
        g.lineCap = 'round';
        drawAntenna(g, 250, 258, 228, 226, 204, 206);
        drawAntenna(g, 262, 258, 284, 226, 308, 206);
      }

      const drawSide = (g) => {
        drawHindwing(g);
        drawForewing(g);
      };

      // right side (mirrored), then left side
      ctx.save();
      ctx.translate(W, 0);
      ctx.scale(-1, 1);
      drawSide(ctx);
      ctx.restore();
      drawSide(ctx);

      drawBody(ctx);

      // ---------------- finishing ----------------
      // warm key light from upper left
      const lg = ctx.createRadialGradient(120, 60, 0, 120, 60, 430);
      lg.addColorStop(0, 'rgba(255,245,200,0.16)');
      lg.addColorStop(1, 'rgba(255,245,200,0)');
      ctx.fillStyle = lg;
      ctx.fillRect(0, 0, W, H);

      // vignette
      const vg = ctx.createRadialGradient(256, 250, 120, 256, 256, 370);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(0.7, 'rgba(0,0,0,0.12)');
      vg.addColorStop(1, 'rgba(0,0,0,0.45)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);

      // fine grain
      const nz = mk(128, 128), nzx = nz.getContext('2d');
      const id = nzx.createImageData(128, 128);
      for (let i = 0; i < id.data.length; i += 4) {
        const v = 128 + (rnd() * 80 - 40);
        id.data[i] = id.data[i + 1] = id.data[i + 2] = v;
        id.data[i + 3] = 255;
      }
      nzx.putImageData(id, 0, 0);
      ctx.save();
      ctx.globalAlpha = 0.05;
      ctx.globalCompositeOperation = 'overlay';
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(nz, 0, 0, W, H);
      ctx.restore();
    }

    render(document