async function render(stage) {
  stage.replaceChildren();
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.margin = '0';
  stage.style.overflow = 'hidden';
  stage.style.background = '#e8e8e6';

  function mulberry(seed) {
    return function () {
      seed |= 0;
      seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const rand = mulberry(987654321);

  function far(a, b, minD, metric) {
    if (metric === 'cheb') return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)) >= minD;
    return Math.hypot(a.x - b.x, a.y - b.y) >= minD;
  }

  function lineOK(pts, tol) {
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const L = dx * dx + dy * dy;
        if (L < 0.01) continue;
        let n = 0;
        for (const p of pts) {
          const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / L;
          if (t < -0.08 || t > 1.08) continue;
          const px = a.x + t * dx, py = a.y + t * dy;
          const ex = p.x - px, ey = p.y - py;
          if (ex * ex + ey * ey <= tol * tol) n++;
        }
        if (n >= 3) return false;
      }
    }
    return true;
  }

  function place(count, area, minD, metric, tol) {
    for (let att = 0; att < 6000; att++) {
      const pts = [];
      let ok = true;
      for (let i = 0; i < count; i++) {
        let p = null;
        for (let t = 0; t < 1200; t++) {
          const c = { x: area.x + rand() * area.w, y: area.y + rand() * area.h };
          if (pts.every(q => far(c, q, minD, metric))) { p = c; break; }
        }
        if (!p) { ok = false; break; }
        pts.push(p);
      }
      if (ok && lineOK(pts, tol)) return pts;
    }
    for (let att = 0; att < 6000; att++) {
      const pts = [];
      let ok = true;
      for (let i = 0; i < count; i++) {
        let p = null;
        for (let t = 0; t < 2000; t++) {
          const c = { x: area.x + rand() * area.w, y: area.y + rand() * area.h };
          if (pts.every(q => far(c, q, minD, metric))) { p = c; break; }
        }
        if (!p) { ok = false; break; }
        pts.push(p);
      }
      if (ok) return pts;
    }
    return [];
  }

  const RED = 12;
  const GREEN = RED * 4;
  const discs = place(12, { x: 69, y: 383, w: 374, h: 66 }, 34, 'euclid', 2.5);
  const magnets = place(GREEN, { x: 81, y: 79, w: 350, h: 162 }, 26, 'cheb', 3);

  const p = [];
  p.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">');
  p.push('<defs><filter id="b1" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1"/></filter><filter id="b4" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4"/></filter></defs>');
  p.push('<rect x="0" y="0" width="512" height="336" fill="#f8f8f6"/>');
  p.push('<rect x="0" y="336" width="512" height="176" fill="#d7d7d5"/>');
  p.push('<rect x="0" y="335" width="512" height="2" fill="#c9c9c7"/>');

  p.push('<rect x="52" y="52" width="420" height="232" rx="8" fill="#000" opacity="0.10" filter="url(#b4)"/>');
  p.push('<rect x="46" y="44" width="420" height="232" rx="8" fill="#ffffff" stroke="#d8d8d6" stroke-width="2"/>');
  p.push('<rect x="64" y="62" width="384" height="196" fill="#fefefe" stroke="#ececea" stroke-width="1"/>');

  for (const m of magnets) {
    const x = m.x - 9, y = m.y - 9;
    p.push('<rect x="' + (x + 1).toFixed(2) + '" y="' + (y + 2).toFixed(2) + '" width="18" height="18" rx="3" fill="#000" opacity="0.09" filter="url(#b1)"/>');
    p.push('<rect x="' + x.toFixed(2) + '" y="' + y.toFixed(2) + '" width="18" height="18" rx="3" fill="#1fa05a"/>');
  }

  p.push('<rect x="36" y="354" width="452" height="140" rx="5" fill="#000" opacity="0.12" filter="url(#b4)"/>');
  p.push('<rect x="30" y="346" width="452" height="140" rx="5" fill="#b6b6b4" stroke="#9c9c9a" stroke-width="2"/>');
  p.push('<rect x="48" y="362" width="416" height="108" fill="#c8c8c6" stroke="#a8a8a6" stroke-width="1.5"/>');
  p.push('<rect x="48" y="362" width="416" height="10" fill="#d2d2d0" opacity="0.65"/>');

  for (const d of discs) {
    p.push('<ellipse cx="' + d.x.toFixed(2) + '" cy="' + (d.y + 1.5).toFixed(2) + '" rx="13" ry="13" fill="#000" opacity="0.09" filter="url(#b1)"/>');
    p.push('<circle cx="' + d.x.toFixed(2) + '" cy="' + d.y.toFixed(2) + '" r="13" fill="#d62828"/>');
  }

  p.push('</svg>');
  stage.innerHTML = p.join('');
}