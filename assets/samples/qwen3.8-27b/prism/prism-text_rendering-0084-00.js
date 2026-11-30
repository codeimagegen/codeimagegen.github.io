async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.background = '#bfe3f5';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.setAttribute('viewBox', '0 0 512 512');
  stage.appendChild(svg);

  function el(tag, attrs, parent) {
    const e = document.createElementNS(svgNS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(e);
    return e;
  }

  const defs = el('defs', {});
  // Sky
  const sky = el('linearGradient', { id: 'sky', x1: '0', y1: '0', x2: '0', y2: '1' });
  el('stop', { offset: '0', 'stop-color': '#aee0f7' }, sky);
  el('stop', { offset: '1', 'stop-color': '#e6f6ff' }, sky);
  el('rect', { x: 0, y: 0, width: 512, height: 512, fill: 'url(#sky)' });

  // Sun
  el('circle', { cx: 90, cy: 80, r: 40, fill: '#fff2a8', opacity: '0.9' });
  el('circle', { cx: 90, cy: 80, r: 28, fill: '#ffe066' });

  // Clouds
  function cloud(x, y, s) {
    const g = el('g', { transform: `translate(${x},${y}) scale(${s})` });
    el('ellipse', { cx: 0, cy: 0, rx: 26, ry: 16, fill: '#fff' }, g);
    el('ellipse', { cx: 22, cy: 6, rx: 22, ry: 14, fill: '#fff' }, g);
    el('ellipse', { cx: -22, cy: 6, rx: 20, ry: 13, fill: '#fff' }, g);
    el('ellipse', { cx: 8, cy: -8, rx: 18, ry: 12, fill: '#fff' }, g);
  }
  cloud(380, 70, 1.1);
  cloud(250, 110, 0.7);

  // Grass
  const grass = el('linearGradient', { id: 'grass', x1: '0', y1: '0', x2: '0', y2: '1' });
  el('stop', { offset: '0', 'stop-color': '#9bd35a' }, grass);
  el('stop', { offset: '1', 'stop-color': '#6fae3a' }, grass);
  el('rect', { x: 0, y: 340, width: 512, height: 172, fill: 'url(#grass)' });

  // Path
  el('path', { d: 'M232 512 L250 360 L300 360 L312 512 Z', fill: '#d9c8a3' });
  el('path', { d: 'M236 500 L252 362 M260 508 L264 362 M284 508 L286 362 M306 500 L298 362', stroke: '#c3ad84', 'stroke-width': '2', fill: 'none' });

  // House body
  const hx = 150, hy = 180, hw = 230, hh = 180;
  el('rect', { x: hx, y: hy, width: hw, height: hh, fill: '#f5c94b', stroke: '#d9a521', 'stroke-width': '3' });
  // siding lines
  for (let i = 1; i < 9; i++) {
    el('line', { x1: hx, y1: hy + i * (hh / 9), x2: hx + hw, y2: hy + i * (hh / 9), stroke: '#e0b030', 'stroke-width': '1.5' });
  }

  // Roof
  el('polygon', { points: `${hx - 20},${hy} ${hx + hw / 2},${hy - 90} ${hx + hw + 20},${hy}`, fill: '#b5543a', stroke: '#8f3f2a', 'stroke-width': '3' });
  // roof shingle lines
  for (let i = 1; i < 5; i++) {
    const t = i / 5;
    el('line', {
      x1: hx - 20 + (hx + hw / 2 - (hx - 20)) * t,
      y1: hy - 90 * (1 - t),
      x2: hx + hw + 20 - (hx + hw / 2 - (hx - 20)) * t,
      y2: hy - 90 * (1 - t),
      stroke: '#8f3f2a', 'stroke-width': '1.5'
    });
  }

  // Door
  el('rect', { x: 245, y: 270, width: 42, height: 90, fill: '#7a4a2b', stroke: '#5c3620', 'stroke-width': '2' });
  el('circle', { cx: 278, cy: 316, r: 3, fill: '#f3d26a' });
  // door frame
  el('rect', { x: 241, y: 266, width: 50, height: 96, fill: 'none', stroke: '#5c3620', 'stroke-width': '3' });

  // Windows
  function windowAt(x, y) {
    el('rect', { x: x - 2, y: y - 2, width: 54, height: 50, fill: '#fffbe6', stroke: '#5c3620', 'stroke-width': '3' });
    el('rect', { x, y, width: 50, height: 46, fill: '#bfe3f5' });
    el('line', { x1: x + 25, y1: y, x2: x + 25, y2: y + 46, stroke: '#5c3620', 'stroke-width': '2' });
    el('line', { x1: x, y1: y + 23, x2: x + 50, y2: y + 23, stroke: '#5c3620', 'stroke-width': '2' });
    // curtain
    el('path', { d: `M${x} ${y} q10 8 5 20 l0 26 l-5 0 z`, fill: '#e07a5f', opacity: '0.85' });
    el('path', { d: `M${x + 50} ${y} q-10 8 -5 20 l0 26 l5 0 z`, fill: '#e07a5f', opacity: '0.85' });
  }
  windowAt(170, 220);
  windowAt(300, 220);

  // Porch step
  el('rect', { x: 235, y: 360, width: 62, height: 10, fill: '#cfc4a6', stroke: '#a99e80', 'stroke-width': '1' });

  // Bushes
  function bush(x, y, s) {
    const g = el('g', { transform: `translate(${x},${y}) scale(${s})` });
    el('ellipse', { cx: 0, cy: 0, rx: 30, ry: 22, fill: '#4f8f2e' }, g);
    el('ellipse', { cx: 18, cy: 6, rx: 22, ry: 18, fill: '#5ba136' }, g);
    el('ellipse', { cx: -18, cy: 6, rx: 22, ry: 18, fill: '#5ba136' }, g);
  }
  bush(130, 355, 1);
  bush(380, 355, 1);

  // Flowers
  function flower(x, y) {
    el('line', { x1: x, y1: y, x2: x, y2: y + 22, stroke: '#3f7d26', 'stroke-width': '2' });
    for (let a = 0; a < 5; a++) {
      const ang = (a / 5) * Math.PI * 2;
      el('circle', { cx: x + Math.cos(ang) * 6, cy: y + Math.sin(ang) * 6, r: 4, fill: '#ff8fb1' });
    }
    el('circle', { cx: x, cy: y, r: 3.5, fill: '#ffd23f' });
  }
  flower(150, 400);
  flower(185, 415);
  flower(340, 410);
  flower(375, 398);

  // ---- Woman ----
  const wx = 266, wy = 360; // base (feet) center
  const g = el('g', { transform: `translate(${wx},${wy})` });

  // Legs / dress
  el('path', { d: 'M-26 0 L-22 -95 L22 -95 L26 0 Q0 8 -26 0 Z', fill: '#e07a5f', stroke: '#c45f45', 'stroke-width': '1.5' });
  // dress hem ruffle
  el('path', { d: 'M-26 0 Q-13 8 0 0 Q13 8 26 0', fill: '#e07a5f', stroke: '#c45f45', 'stroke-width': '1.5' });

  // Shoes
  el('ellipse', { cx: -14, cy: 2, rx: 12, ry: 5, fill: '#6b3f2a' });
  el('ellipse', { cx: 14, cy: 2, rx: 12, ry: 5, fill: '#6b3f2a' });

  // Torso
  el('ellipse', { cx: 0, cy: -115, rx: 24, ry: 30, fill: '#e07a5f', stroke: '#c45f45', 'stroke-width': '1.5' });

  // Arms holding signs
  // Left arm to left sign
  el('path', { d: 'M-20 -130 Q-55 -120 -70 -140', stroke: '#f2c299', 'stroke-width': '11', fill: 'none', 'stroke-linecap': 'round' });
  // Right arm to right sign
  el('path', { d: 'M20 -130 Q55 -120 70 -140', stroke: '#f2c299', 'stroke-width': '11', fill: 'none', 'stroke-linecap': 'round' });

  // Neck
  el('rect', { x: -6, y: -150, width: 12, height: 16, fill: '#f2c299' });

  // Head
  el('circle', { cx: 0, cy: -170, r: 26, fill: '#f7cfa8', stroke: '#e0b588', 'stroke-width': '1.5' });

  // Hair
  el('path', { d: 'M-26 -172 Q-28 -200 0 -198 Q28 -200 26 -172 Q26 -188 12 -192 Q0 -184 -12 -192 Q-26 -188 -26 -172 Z', fill: '#6b3f2a' });
  el('path', { d: 'M-26 -172 Q-30 -150 -22 -140 L-20 -165 Z', fill: '#6b3f2a' });
  el('path', { d: 'M26 -172 Q30 -150 22 -140 L20 -165 Z', fill: '#6b3f2a' });

  // Eyes
  el('circle', { cx: -9, cy: -172, r: 2.5, fill: '#3a2a1a' });
  el('circle', { cx: 9, cy: -172, r: 2.5, fill: '#3a2a1a' });
  // Eyebrows
  el('path', { d: 'M-13 -180 Q-9 -183 -5 -180', stroke: '#5a3a22', 'stroke-width': '1.5', fill: 'none' });
  el('path', { d: 'M5 -180 Q9 -183 13 -180', stroke: '#5a3a22', 'stroke-width': '1.5', fill: 'none' });
  // Smile
  el('path', { d: 'M-8 -162 Q0 -154 8 -162', stroke: '#c45f45', 'stroke-width': '2', fill: 'none', 'stroke-linecap': 'round' });
  // Cheeks
  el('ellipse', { cx: -13, cy: -165, rx: 4, ry: 2.5, fill: '#f3a6a0', opacity: '0.6' });
  el('ellipse', { cx: 13, cy: -165, rx: 4, ry: 2.5, fill: '#f3a6a0', opacity: '0.6' });

  // Hands
  el('circle', { cx: -70, cy: -140, r: 7, fill: '#f7cfa8' });
  el('circle', { cx: 70, cy: -140, r: 7, fill: '#f7cfa8' });

  // Sign sticks
  el('line', { x1: -70, y1: -140, x2: -70, y2: -175, stroke: '#a9744a', 'stroke-width': '4', 'stroke-linecap': 'round' });
  el('line', { x1: 70, y1: -140, x2: 70, y2: -175, stroke: '#a9744a', 'stroke-width': '4', 'stroke-linecap': 'round' });

  // Sign: BUY
  function sign(x, text, bg, fg) {
    el('rect', { x: x - 34, y: -235, width: 68, height: 58, rx: 6, fill: bg, stroke: '#7a5a3a', 'stroke-width': '2.5' });
    el('line', { x1: x, y1: -177, x2: x, y2: -175, stroke: '#a9744a', 'stroke-width': '4' });
    const t = el('text', {
      x: x, y: -192, 'text-anchor': 'middle',
      'font-family': 'Arial, Helvetica, sans-serif',
      'font-size': '22', 'font-weight': 'bold', fill: fg
    });
    t.textContent = text;
  }
  sign(-70, 'BUY', '#5fa1d1', '#ffffff');
  sign(70, 'RENT', '#e7c24a', '#5a3a1a');
}