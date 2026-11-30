async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 512 512');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');

  const defs = document.createElementNS(NS, 'defs');
  const mk = (tag, attrs = {}, parent) => {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(el);
    return el;
  };

  // gradients
  const sky = mk('linearGradient', { id: 'sky', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  mk('stop', { offset: '0', 'stop-color': '#7db3d9' }, sky);
  mk('stop', { offset: '0.35', 'stop-color': '#a9cfe2' }, sky);
  mk('stop', { offset: '0.7', 'stop-color': '#d7e7f0' }, sky);
  mk('stop', { offset: '1', 'stop-color': '#eef3f4' }, sky);

  const sun = mk('radialGradient', { id: 'sun', cx: '0.5', cy: '0.5', r: '0.5' }, defs);
  mk('stop', { offset: '0', 'stop-color': '#fff8e0' }, sun);
  mk('stop', { offset: '0.4', 'stop-color': '#ffe9b0' }, sun);
  mk('stop', { offset: '1', 'stop-color': '#ffe9b0', 'stop-opacity': '0' }, sun);

  const lake = mk('linearGradient', { id: 'lake', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  mk('stop', { offset: '0', 'stop-color': '#a9d1dc' }, lake);
  mk('stop', { offset: '0.5', 'stop-color': '#79b0c4' }, lake);
  mk('stop', { offset: '1', 'stop-color': '#5b93ad' }, lake);

  const forest = mk('linearGradient', { id: 'forest', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  mk('stop', { offset: '0', 'stop-color': '#3f5a40' }, forest);
  mk('stop', { offset: '1', 'stop-color': '#253a28' }, forest);

  const mtn = mk('linearGradient', { id: 'mtn', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  mk('stop', { offset: '0', 'stop-color': '#8a97a3' }, mtn);
  mk('stop', { offset: '1', 'stop-color': '#5f6f80' }, mtn);

  const deck = mk('linearGradient', { id: 'deck', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  mk('stop', { offset: '0', 'stop-color': '#a9773f' }, deck);
  mk('stop', { offset: '1', 'stop-color': '#7d5228' }, deck);

  const shell = mk('linearGradient', { id: 'shell', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  mk('stop', { offset: '0', 'stop-color': '#f6f1e7' }, shell);
  mk('stop', { offset: '1', 'stop-color': '#d8cdb9' }, shell);

  const water = mk('linearGradient', { id: 'water', x1: '0', y1: '0', x2: '0', y2: '1' }, defs);
  mk('stop', { offset: '0', 'stop-color': '#78d3e0' }, water);
  mk('stop', { offset: '1', 'stop-color': '#2fa6c9' }, water);

  // Sky
  mk('rect', { x: 0, y: 0, width: 512, height: 320, fill: 'url(#sky)' });

  // Sun
  mk('circle', { cx: 150, cy: 90, r: 70, fill: 'url(#sun)', opacity: '0.9' });
  mk('circle', { cx: 150, cy: 90, r: 26, fill: '#fff6da' });

  // Clouds
  const cloud = (x, y, s, op) => {
    const g = mk('g', { opacity: op });
    const puffs = [[0,0,26],[24,6,32],[54,0,28],[80,8,24],[110,2,26],[40,16,34],[70,18,30]];
    puffs.forEach(([px,py,r]) => mk('ellipse', { cx: x+px*s, cy: y+py*s, rx: r*s, ry: r*0.62*s, fill: '#ffffff' }, g));
  };
  cloud(250, 60, 1.0, 0.9);
  cloud(90, 150, 0.8, 0.8);
  cloud(330, 110, 0.9, 0.85);
  cloud(420, 40, 0.7, 0.8);
  cloud(20, 40, 0.6, 0.7);

  // Distant mountains
  mk('path', { d: 'M0,210 L60,150 L110,190 L170,120 L230,185 L300,110 L370,175 L440,135 L512,190 L512,220 L0,220 Z', fill: 'url(#mtn)', opacity: '0.7' });
  mk('path', { d: 'M0,230 L80,180 L150,215 L230,150 L320,205 L400,165 L512,215 L512,240 L0,240 Z', fill: '#7c8b99', opacity: '0.85' });
  // snow caps
  mk('path', { d: 'M160,132 L170,120 L182,135 L174,142 L166,138 Z', fill: '#eef3f5', opacity: '0.9' });
  mk('path', { d: 'M290,122 L300,110 L312,124 L302,130 Z', fill: '#eef3f5', opacity: '0.9' });
  mk('path', { d: 'M430,147 L440,135 L452,148 L442,154 Z', fill: '#eef3f5', opacity: '0.85' });

  // Foreground distant mountains (darker, closer)
  mk('path', { d: 'M0,250 L90,205 L160,235 L250,185 L340,230 L430,200 L512,235 L512,265 L0,265 Z', fill: '#5d6f7d', opacity: '0.95' });
  mk('path', { d: 'M240,197 L250,185 L262,199 L252,206 Z', fill: '#dde7ec', opacity: '0.8' });

  // Lake
  mk('rect', { x: 0, y: 250, width: 512, height: 90, fill: 'url(#lake)' });
  // lake reflection
  mk('path', { d: 'M0,250 L90,205 L160,235 L250,185 L340,230 L430,200 L512,235 L512,250 L0,250 Z', fill: '#5d6f7d', opacity: '0.25' });
  // ripple lines
  for (let i = 0; i < 7; i++) {
    mk('line', { x1: 20 + i * 60, y1: 262 + i * 8, x2: 90 + i * 60, y2: 262 + i * 8, stroke: '#cfe8ef', 'stroke-width': 1.2, opacity: 0.5, 'stroke-linecap': 'round' });
  }

  // Forest band on far side of lake
  const treeRow = (yBase, h, color, op) => {
    for (let x = -10; x < 520; x += 22) {
      const jitter = (Math.sin(x * 1.3) + 1) * 4;
      const th = h + jitter;
      mk('path', { d: `M${x},${yBase} L${x + 11},${yBase - th} L${x + 22},${yBase} Z`, fill: color, opacity: op });
    }
  };
  treeRow(340, 26, '#2f4a33', 0.85);
  treeRow(350, 34, '#24402c', 0.95);

  // Foreground forest (closer, darker, larger)
  treeRow(380, 44, '#1c3524', 1);

  // Valley floor transition to deck
  mk('rect', { x: 0, y: 380, width: 512, height: 132, fill: 'url(#deck)' });

  // Deck plank lines
  for (let y = 388; y < 512; y += 20) {
    mk('line', { x1: 0, y1: y, x2: 512, y2: y, stroke: '#5e3d1d', 'stroke-width': 1.4, opacity: 0.45 });
    // staggered seams
    const seam = (y % 40 < 20) ? 130 : 320;
    mk('line', { x1: seam, y1: y, x2: seam, y2: y + 20, stroke: '#5e3d1d', 'stroke-width': 1.2, opacity: 0.4 });
  }
  // deck highlight
  mk('rect', { x: 0, y: 380, width: 512, height: 4, fill: '#c9955b', opacity: 0.5 });

  // Deck railing at valley edge
  for (let x = 8; x < 512; x += 28) {
    mk('rect', { x: x, y: 360, width: 5, height: 24, fill: '#8a5d2e' });
  }
  mk('rect', { x: 0, y: 358, width: 512, height: 5, fill: '#a06a35' });

  // Hot Tub
  const tubX = 150, tubY = 400, tubW = 212, tubH = 110;

  // shadow
  mk('ellipse', { cx: tubX + tubW / 2, cy: tubY + tubH - 4, rx: tubW / 2 + 10, ry: 14, fill: '#000', opacity: 0.25 });

  // outer shell
  mk('ellipse', { cx: tubX + tubW / 2, cy: tubY + tubH - 12, rx: tubW / 2, ry: tubH * 0.42, fill: 'url(#shell)' });
  mk('path', { d: `M${tubX},${tubY + 8} Q${tubX + tubW / 2},${tubY + tubH + 20} ${tubX + tubW},${tubY + 8} L${tubX + tubW},${tubY + tubH - 12} Q${tubX + tubW / 2},${tubY + tubH + 30} ${tubX},${tubY + tubH - 12} Z`, fill: 'url(#shell)' });
  // shell side shading
  mk('path', { d: `M${tubX + tubW * 0.72},${tubY + 8} Q${tubX + tubW / 2 + 40},${tubY + tubH + 18} ${tubX + tubW},${tubY + 8} L${tubX + tubW},${tubY + tubH - 12} Q${tubX + tubW / 2 + 40},${tubY + tubH + 28} ${tubX + tubW * 0.72},${tubY + tubH - 12} Z`, fill: '#bcae92', opacity: '0.5' });

  // rim
  mk('ellipse', { cx: tubX + tubW / 2, cy: tubY + 8, rx: tubW / 2, ry: tubH * 0.30, fill: '#efe7d6' });
  mk('ellipse', { cx: tubX + tubW / 2, cy: tubY + 8, rx: tubW / 2 - 12, ry: tubH * 0.30 - 8, fill: '#cdbfa4' });

  // water
  mk('ellipse', { cx: tubX + tubW / 2, cy: tubY + 10, rx: tubW / 2 - 20, ry: tubH * 0.30 - 12, fill: 'url(#water)' });
  // water shimmer
  for (let i = 0; i < 5; i++) {
    mk('ellipse', { cx: tubX + 40 + i * 30, cy: tubY + 4 + (i % 2) * 8, rx: 16, ry: 4, fill: '#a9ecf4', opacity: 0.6 });
  }
  // bubbles
  for (let i = 0; i < 16; i++) {
    const bx = tubX + 40 + Math.random() * (tubW - 80);
    const by = tubY + 2 + Math.random() * 14;
    mk('circle', { cx: bx, cy: by, r: 1.2 + Math.random() * 1.6, fill: '#eafcff', opacity: 0.7 });
  }

  // seat backs around rim
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const sx = tubX + tubW / 2 + Math.cos(a) * (tubW / 2 - 16);
    const sy = tubY + 8 + Math.sin(a) * (tubH * 0.30 - 10);
    mk('ellipse', { cx: sx, cy: sy - 4, rx: 9, ry: 5, fill: '#b5a481', opacity: 0.7 });
  }

  // control panel on near side
  mk('rect', { x: tubX + tubW / 2 - 12, y: tubY + tubH - 30, width: 24, height: 18, rx: 3, fill: '#3a3a3a' });
  mk('circle', { cx: tubX + tubW / 2 - 4, cy: tubY + tubH - 21, r: 2.5, fill: '#7fe0a0' });
  mk('circle', { cx: tubX + tubW / 2 + 4, cy: tubY + tubH - 21, r: 2.5, fill: '#e0b34a' });

  stage.appendChild(svg);
}