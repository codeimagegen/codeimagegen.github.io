async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.replaceChildren(canvas);

  const c = canvas.getContext('2d');
  c.scale(2, 2);
  c.lineCap = 'round';
  c.lineJoin = 'round';

  let seed = 18273645;
  const rnd = () => {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };

  function line(x1, y1, x2, y2, w = 0.75, a = 0.78, j = 0.16) {
    const len = Math.hypot(x2 - x1, y2 - y1);
    const n = Math.max(1, Math.ceil(len / 42));
    const passes = w >= 1.45 ? 2 : 1;
    c.save();
    c.strokeStyle = '#222321';
    for (let p = 0; p < passes; p++) {
      c.globalAlpha = a * (p ? 0.22 : 1);
      c.lineWidth = p ? w * 0.55 : w;
      c.beginPath();
      c.moveTo(x1 + (rnd() - 0.5) * j, y1 + (rnd() - 0.5) * j);
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        const jj = i === n ? j * 0.35 : j;
        c.lineTo(
          x1 + (x2 - x1) * t + (rnd() - 0.5) * jj,
          y1 + (y2 - y1) * t + (rnd() - 0.5) * jj
        );
      }
      c.stroke();
    }
    c.restore();
  }

  function curve(x1, y1, qx, qy, x2, y2, w = 0.65, a = 0.65) {
    c.save();
    c.globalAlpha = a;
    c.strokeStyle = '#242522';
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(x1, y1);
    c.quadraticCurveTo(qx, qy, x2, y2);
    c.stroke();
    c.restore();
  }

  function poly(points, fill = null, w = 0.8, a = 0.82, j = 0.15, close = true) {
    if (fill) {
      c.save();
      c.fillStyle = fill;
      c.beginPath();
      c.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
      if (close) c.closePath();
      c.fill();
      c.restore();
    }
    const count = close ? points.length : points.length - 1;
    for (let i = 0; i < count; i++) {
      const p = points[i];
      const q = points[(i + 1) % points.length];
      line(p[0], p[1], q[0], q[1], w, a, j);
    }
  }

  function rect(x, y, w, h, fill = null, lw = 0.75, a = 0.82, j = 0.13) {
    poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, lw, a, j);
  }

  function ellipse(cx, cy, rx, ry, fill = null, w = 0.75, a = 0.75, rough = 0.12) {
    const pts = [];
    const n = 56;
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2;
      pts.push([
        cx + Math.cos(t) * (rx + (rnd() - 0.5) * rough),
        cy + Math.sin(t) * (ry + (rnd() - 0.5) * rough)
      ]);
    }
    c.save();
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < n; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    c.globalAlpha = a;
    c.strokeStyle = '#242522';
    c.lineWidth = w;
    c.stroke();
    c.restore();
  }

  function clipPoly(points, fn) {
    c.save();
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
    c.closePath();
    c.clip();
    fn();
    c.restore();
  }

  function hatch(x, y, w, h, gap = 5, a = 0.22, reverse = false, lw = 0.45) {
    for (let k = -h; k < w + h; k += gap) {
      if (reverse) line(x + k, y, x + k + h, y + h, lw, a, 0.08);
      else line(x + k, y + h, x + k + h, y, lw, a, 0.08);
    }
  }

  function blob(cx, cy, rx, ry, fill, w, a, roughness = 0.045) {
    const pts = [];
    const n = 80;
    for (let i = 0; i < n; i++) {
      const t = i / n * Math.PI * 2;
      const r = 1 + Math.sin(t * 9 + 0.7) * roughness * 0.45 +
        Math.sin(t * 17) * roughness * 0.25 + (rnd() - 0.5) * roughness;
      pts.push([cx + Math.cos(t) * rx * r, cy + Math.sin(t) * ry * r]);
    }
    c.save();
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < n; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    c.globalAlpha = a;
    c.strokeStyle = '#292a27';
    c.lineWidth = w;
    c.stroke();
    c.restore();
  }

  function tree(cx, base, rx, ry) {
    const cy = base - 190;
    poly([
      [cx - 7, base], [cx - 4, cy + 48], [cx - 2, cy + 5],
      [cx + 3, cy + 3], [cx + 5, cy + 52], [cx + 9, base]
    ], '#f4f3ee', 0.8, 0.58);

    blob(cx, cy, rx, ry, '#f8f7f2', 0.85, 0.54, 0.065);

    line(cx, base - 4, cx - 1, cy + 34, 0.65, 0.48);
    line(cx + 4, base - 18, cx + 1, cy + 48, 0.4, 0.33);
    curve(cx, cy + 67, cx - 15, cy + 34, cx - 25, cy + 10, 0.7, 0.48);
    curve(cx + 1, cy + 52, cx + 20, cy + 25, cx + 28, cy - 7, 0.65, 0.46);
    curve(cx - 1, cy + 34, cx - 8, cy + 4, cx - 5, cy - 28, 0.6, 0.42);
    curve(cx - 15, cy + 36, cx - 27, cy + 26, cx - 35, cy + 15, 0.4, 0.35);
    curve(cx + 17, cy + 27, cx + 31, cy + 18, cx + 37, cy + 2, 0.4, 0.35);

    for (let i = 0; i < 115; i++) {
      const ang = rnd() * Math.PI * 2;
      const rr = Math.sqrt(rnd()) * 0.91;
      const x = cx + Math.cos(ang) * rx * rr;
      const y = cy + Math.sin(ang) * ry * rr;
      const s = 1.4 + rnd() * 3.2;
      if (rnd() > 0.27) {
        curve(x - s, y + s * 0.3, x, y - s, x + s, y + s * 0.15, 0.35, 0.19 + rnd() * 0.16);
      } else {
        c.save();
        c.globalAlpha = 0.22;
        c.fillStyle = '#30312d';
        c.beginPath();
        c.arc(x, y, 0.45 + rnd() * 0.4, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }
  }

  function shrub(cx, cy, rx, ry) {
    blob(cx, cy, rx, ry, '#f5f4ef', 0.9, 0.8, 0.07);
    for (let i = 0; i < 54; i++) {
      const ang = rnd() * Math.PI * 2;
      const rr = Math.sqrt(rnd()) * 0.88;
      const x = cx + Math.cos(ang) * rx * rr;
      const y = cy + Math.sin(ang) * ry * rr;
      const s = 1.2 + rnd() * 2.6;
      curve(x - s, y + 0.4, x, y - s, x + s, y + 0.5, 0.38, 0.31 + rnd() * 0.25);
      if (i % 4 === 0) line(x, y + 1, x + (rnd() - 0.5) * 3, y + 4, 0.35, 0.28);
    }
    c.save();
    c.beginPath();
    c.ellipse(cx, cy, rx * 0.96, ry * 0.96, 0, 0, Math.PI * 2);
    c.clip();
    hatch(cx - rx, cy + ry * 0.2, rx * 2, ry, 4, 0.16, false, 0.35);
    c.restore();
    for (let i = 0; i < 18; i++) {
      const x = cx + (rnd() * 2 - 1) * rx * 0.82;
      const y = cy + (rnd() * 2 - 1) * ry * 0.65;
      c.save();
      c.globalAlpha = 0.34;
      c.fillStyle = '#242522';
      c.beginPath();
      c.arc(x, y, 0.45, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
  }

  function grass(x, y, s = 1, a = 0.55) {
    line(x, y, x - 2.4 * s, y - 5 * s, 0.45, a, 0.08);
    line(x, y, x + 0.5 * s, y - 7 * s, 0.45, a, 0.08);
    line(x, y, x + 3.1 * s, y - 4.5 * s, 0.4, a, 0.08);
  }

  function flower(x, y, s = 1) {
    line(x, y, x - 0.5, y - 9 * s, 0.45, 0.68);
    curve(x, y - 4 * s, x - 4 * s, y - 7 * s, x - 4.5 * s, y - 3 * s, 0.4, 0.55);
    curve(x, y - 5 * s, x + 4 * s, y - 8 * s, x + 4 * s, y - 4 * s, 0.4, 0.55);
    for (let i = 0; i < 5; i++) {
      const t = i / 5 * Math.PI * 2;
      ellipse(x + Math.cos(t) * 1.8 * s, y - 10 * s + Math.sin(t) * 1.8 * s,
        1.25 * s, 1.05 * s, '#f8f7f2', 0.35, 0.63, 0.03);
    }
    c.save();
    c.fillStyle = '#292a27';
    c.globalAlpha = 0.7;
    c.beginPath();
    c.arc(x, y - 10 * s, 0.8 * s, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function windowUnit(x, y, w, h, shutters = true) {
    if (shutters) {
      const sw = 11;
      rect(x - 18, y - 1, sw, h + 2, '#efefeb', 0.7, 0.75);
      rect(x + w + 7, y - 1, sw, h + 2, '#efefeb', 0.7, 0.75);
      for (let yy = y + 4; yy < y + h - 1; yy += 4) {
        line(x - 16.5, yy, x - 8.5, yy - 1, 0.45, 0.54, 0.06);
        line(x + w + 8.5, yy - 1, x + w + 16.5, yy, 0.45, 0.54, 0.06);
      }
      line(x - 18, y + 4, x - 7, y + 4, 0.65, 0.62);
      line(x - 18, y + h - 4, x - 7, y + h - 4, 0.65, 0.62);
      line(x + w + 7, y + 4, x + w + 18, y + 4, 0.65, 0.62);
      line(x + w + 7, y + h - 4, x + w + 18, y + h - 4, 0.65, 0.62);
    }

    rect(x - 5, y - 6, w + 10, h + 11, '#f8f7f2', 0.9, 0.88);
    rect(x - 2, y - 3, w + 4, h + 5, null, 0.55, 0.62);
    rect(x, y, w, h, '#eeeeea', 0.9, 0.9);

    c.save();
    c.fillStyle = 'rgba(255,255,252,0.58)';
    c.fillRect(x + 2, y + 2, w / 2 - 3, h - 4);
    c.restore();

    c.save();
    c.beginPath();
    c.rect(x + 1, y + 1, w - 2, h - 2);
    c.clip();
    hatch(x - 3, y - 2, w + 7, h + 4, 9, 0.11, true, 0.38);
    line(x + 3, y + h - 5, x + w * 0.42, y + 4, 0.55, 0.25);
    line(x + w * 0.58, y + h - 4, x + w - 3, y + 8, 0.5, 0.2);
    c.restore();

    line(x + w / 2, y, x + w / 2, y + h, 1.15, 0.9);
    line(x, y + h / 3, x + w, y + h / 3, 0.75, 0.82);
    line(x, y + h * 2 / 3, x + w, y + h * 2 / 3, 0.75, 0.82);
    line(x, y + h / 2, x + w, y + h / 2, 1.45, 0.88);
    line(x + 1, y + h + 1, x + w + 5, y + h + 5, 0.55, 0.34);

    poly([
      [x - 8, y + h + 5], [x + w + 8, y + h + 5],
      [x + w + 6, y + h + 9], [x - 7, y + h + 9]
    ], '#f3f2ed', 0.8, 0.86);
    line(x - 4, y + h + 10, x - 4, y + h + 14, 0.65, 0.62);
    line(x + w + 4, y + h + 10, x + w + 4, y + h + 14, 0.65, 0.62);
    line(x - 5, y + h + 14, x + w + 5, y + h + 14, 0.65, 0.65);
  }

  c.fillStyle = '#faf9f5';
  c.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 1850; i++) {
    const v = 120 + Math.floor(rnd() * 80);
    c.fillStyle = `rgba(${v},${v},${v},${0.018 + rnd() * 0.018})`;
    c.fillRect(rnd() * 512, rnd() * 512, 0.35 + rnd() * 0.55, 0.35 + rnd() * 0.55);
  }

  tree(43, 421, 52, 78);
  tree(469, 421, 52, 78);

  line(19, 422, 92, 421, 0.55, 0.35);
  line(420, 421, 493, 422, 0.55, 0.35);
  for (let i = 0; i < 18; i++) {
    const x = i < 9 ? 10 + rnd() * 85 : 418 + rnd() * 82;
    grass(x, 423 + rnd() * 4, 0.55 + rnd() * 0.35, 0.3);
  }

  rect(329, 72, 35, 70, '#f1f0eb', 1.05, 0.82);
  rect(325, 67, 43, 7, '#f5f4ef', 1.1, 0.88);
  line(326, 75, 367, 75, 0.55, 0.53);
  for (let y = 82; y < 137; y += 9) {
    line(330, y, 363, y, 0.45, 0.5);
    const offset = ((y - 82) / 9) % 2 ? 8 : 17;
    line(330 + offset, y - 9, 330 + offset, y, 0.4, 0.45);
    if (offset === 8) line(355, y - 9, 355, y, 0.4, 0.45);
  }

  rect(98, 193, 316, 214, '#f6f5f0', 1.05, 0.85);

  c.save();
  c.beginPath();
  c.rect(99, 194, 314, 208);
  c.clip();
  for (let y = 204; y < 402; y += 9) {
    line(98, y, 414, y, 0.48, 0.44, 0.11);
    line(99, y + 1.25, 413, y + 1.25, 0.3, 0.13, 0.06);
  }
  c.restore();

  const outerRoof = [[256, 77], [74, 200], [438, 200]];
  poly(outerRoof, '#e9e9e5', 1.75, 0.94, 0.22);
  clipPoly(outerRoof, () => {
    hatch(69, 73, 375, 132, 7, 0.21, false, 0.45);
    for (let y = 92; y < 199; y += 11) line(74, y, 438, y, 0.35, 0.15);
  });

  const gable = [[256, 96], [98, 194], [414, 194]];
  poly(gable, '#f6f5f0', 0.85, 0.82, 0.16);
  clipPoly(gable, () => {
    for (let y = 108; y < 194; y += 9) {
      line(94, y, 418, y, 0.48, 0.46, 0.1);
      line(95, y + 1.2, 417, y + 1.2, 0.3, 0.13, 0.05);
    }
  });

  line(256, 78, 75, 199, 2.15, 0.93, 0.18);
  line(256, 78, 437, 199, 2.15, 0.93, 0.18);
  line(256, 87, 83, 200, 0.65, 0.63, 0.12);
  line(256, 87, 429, 200, 0.65, 0.63, 0.12);
  line(253, 81, 259, 81, 1.25, 0.88);

  rect(76, 194, 360, 8, '#f3f2ed', 1.15, 0.91);
  line(80, 203, 432, 203, 0.65, 0.62);
  for (let x = 86; x < 430; x += 6) line(x, 202, x + 5, 207, 0.38, 0.24);

  ellipse(256, 150, 21, 21, '#f8f7f2', 1.0, 0.88);
  ellipse(256, 150, 16.5, 16.5, '#e9e9e5', 0.75, 0.82);
  c.save();
  c.beginPath();
  c.arc(256, 150, 15.5, 0, Math.PI * 2);
  c.clip();
  hatch(238, 132, 36, 36, 6, 0.17, true, 0.4);
  c.restore();
  line(256, 134, 256, 166, 1.05, 0.88);
  line(240, 150, 272, 150, 1.05, 0.88);
  ellipse(256, 150, 19, 19, null, 0.45, 0.35);

  rect(98, 198, 9, 205, '#f6f5f0', 0.7, 0.75);
  rect(405, 198, 9, 205, '#f6f5f0', 0.7, 0.75);
  line(102, 202, 102, 400, 0.35, 0.28);
  line(410, 202, 410, 400, 0.35, 0.28);

  rect(96, 289, 320, 9, '#f3f2ed', 0.95, 0.88);
  line(98, 299, 414, 299, 0.5, 0.45);
  for (let x = 101; x < 411; x += 6) line(x, 298, x + 4, 302, 0.35, 0.2);

  rect(98, 400, 316, 19, '#eeede8', 0.9, 0.85);
  line(98, 410, 414, 410, 0.5, 0.54);
  for (let x = 111; x < 414; x += 24) line(x, 401, x, 410, 0.45, 0.48);
  for (let x = 99; x < 414; x += 24) line(x, 410, x, 419, 0.45, 0.48);
  line(97, 399, 415, 399, 1.15, 0.85);

  windowUnit(129, 220, 44, 54, true);
  windowUnit(234, 220, 44, 54, true);
  windowUnit(339, 220, 44, 54, true);
  windowUnit(132, 317, 50, 50, true);
  windowUnit(330, 317, 50, 50, true);

  poly([[214, 298], [256, 282], [298, 298]], '#f4f3ee', 1.05, 0.9);
  poly([[221, 296], [256, 286], [291, 296]], null, 0.45, 0.4);
  rect(214, 297, 84, 8, '#f5f4ef', 0.95, 0.9);
  line(218, 306, 294, 306, 0.6, 0.6);
  for (let x = 220; x < 292; x += 5) line(x, 305, x + 4, 309, 0.35, 0.22);

  rect(220, 305, 10, 97, '#f5f4ef', 0.8, 0.84);
  rect(282, 305, 10, 97, '#f5f4ef', 0.8, 0.84);
  line(223, 309, 223, 398, 0.35, 0.32);
  line(289, 309, 289, 398, 0.35, 0.32);
  rect(228, 307, 56, 94, '#f2f1ec', 1.0, 0.9);
  rect(233, 312, 46, 16, '#e8e8e4', 0.75, 0.85);
  line(248, 312, 248, 328, 0.7, 0.76);
  line(264, 312, 264, 328, 0.7, 0.76);
  line(234, 326, 278, 326, 0.45, 0.45);

  rect(234, 332, 44, 65, '#f5f4ef', 0.75, 0.84);
  const panels = [
    [238, 336, 15, 18], [259, 336, 15, 18],
    [238, 359, 15, 15], [259, 359, 15, 15],
    [238, 379, 15, 13], [259, 379, 15, 13]
  ];
  for (const p of panels) {
    rect(p[0], p[1], p[2], p[3], '#efefea', 0.55, 0.67);
    line(p[0] + 2, p[1] + 2, p[0] + p[2] - 2, p[1] + 2, 0.35, 0.32);
    line(p[0] + 2, p[1] + 2, p[0] + 2, p[1] + p[3] - 2, 0.35, 0.3);
  }
  ellipse(273, 365, 1.45, 1.45, '#30312e', 0.4, 0.8, 0.02);
  line(230, 399, 282, 399, 1.05, 0.9);

  poly([[224, 401], [288, 401], [294, 409], [218, 409]], '#efeee9', 0.95, 0.88);
  poly([[218, 409], [294, 409], [301, 418], [211, 418]], '#f3f2ed', 0.9, 0.86);
  line(218, 413, 294, 413, 0.4, 0.34);
  poly([[211, 418], [301, 418], [307, 425], [205, 425]], '#f5f4ef', 0.85, 0.82);
  for (let x = 215; x < 299; x += 6) line(x, 419, x + 5, 423, 0.35, 0.18);

  poly([[205, 425], [307, 425], [337, 512], [174, 512]], '#f6f5f0', 0.75, 0.52);
  line(230, 426, 209, 512, 0.35, 0.15);
  line(282, 426, 301, 512, 0.35, 0.15);
  line(198, 453, 314, 453, 0.5, 0.3);
  line(188, 483, 325, 483, 0.5, 0.3);
  line(256, 426, 255, 453, 0.4, 0.23);
  line(238, 453, 236, 483, 0.4, 0.22);
  line(276, 483, 278, 512, 0.4, 0.22);

  shrub(121, 399, 39, 24);
  shrub(391, 399, 39, 24);
  shrub(174, 409, 27, 16);
  shrub(338, 409, 27, 16);
  shrub(79, 413, 19, 12);
  shrub(433, 413, 19, 12);

  for (let x = 86; x <= 194; x += 13) {
    ellipse(x, 426 + Math.sin(x) * 1.1, 7, 2.4, '#f3f2ed', 0.42, 0.48, 0.08);
  }
  for (let x = 318; x <= 426; x += 13) {
    ellipse(x, 426 + Math.sin(x) * 1.1, 7, 2.4, '#f3f2ed', 0.42, 0.48, 0.08);
  }

  const flowers = [
    [189, 432, 0.85], [199, 437, 0.75], [181, 438, 0.65],
    [323, 432, 0.85], [313, 437, 0.75], [331, 438, 0.65],
    [154, 432, 0.65], [358, 432, 0.65]
  ];
  for (const f of flowers) flower(f[0], f[1], f[2]);

  for (let i = 0; i < 48; i++) {
    let x = 25 + rnd() * 462;
    const y = 430 + rnd() * 62;
    const leftEdge = 205 - (y - 425) * 0.36;
    const rightEdge = 307 + (y - 425) * 0.35;
    if (x > leftEdge - 5 && x < rightEdge + 5) continue;
    if (rnd() > 0.43) grass(x, y, 0.35 + rnd() * 0.45, 0.2 + rnd() * 0.25);
    else line(x, y, x + 3 + rnd() * 7, y + (rnd() - 0.5), 0.35, 0.18);
  }

  for (let i = 0; i < 24; i++) {
    const x = 28 + rnd() * 456;
    const y = 420 + rnd() * 6;
    if (x > 198 && x < 314) continue;
    line(x, y, x + 4 + rnd() * 8, y - 0.5, 0.35, 0.2);
  }

  line(28, 497, 135, 497, 0.4, 0.25);
  c.save();
  c.fillStyle = '#353632';
  c.globalAlpha = 0.48;
  c.font = '7px Georgia, serif';
  c.textAlign = 'left';
  c.fillText('F R O N T   E L E V A T I O N', 29, 492);
  c.restore();
}