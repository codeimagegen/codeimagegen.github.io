async function render(stage) {
  const NS = 'http://www.w3.org/2000/svg';
  const W = 512, H = 512;
  const cx = 256, cy = 282, R = 168;
  const FONT = "system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";
  const INK = '#16233c';

  stage.innerHTML = '';

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('xmlns', NS);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width', W);
  svg.setAttribute('height', H);
  svg.style.display = 'block';
  stage.appendChild(svg);

  const el = (tag, attrs) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };

  // bearing (deg, clockwise from North) + radius -> [x, y]
  const polar = (bearing, r) => {
    const a = (bearing - 90) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };

  // ---- background ----
  svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: H, fill: '#ffffff' }));

  // ---- title ----
  const title = el('text', {
    x: W / 2, y: 44, 'text-anchor': 'middle',
    'font-family': FONT, 'font-size': 16, 'font-weight': 600,
    'letter-spacing': 1.7, fill: INK
  });
  title.textContent = "MARINER'S ROSE  \u2013  name-to-point";
  svg.appendChild(title);

  svg.appendChild(el('line', {
    x1: W / 2 - 88, y1: 58, x2: W / 2 + 88, y2: 58,
    stroke: '#dbe3ee', 'stroke-width': 1
  }));

  // ---- faint inner circle ----
  svg.appendChild(el('circle', {
    cx, cy, r: 112, fill: 'none', stroke: '#e5ebf3', 'stroke-width': 1
  }));

  // ---- outer ring ----
  svg.appendChild(el('circle', {
    cx, cy, r: R, fill: 'none', stroke: INK, 'stroke-width': 2.4
  }));

  // ---- 32 tick marks ----
  const NAMES = ['N','NbE','NNE','NEbN','NE','NEbE','ENE','EbN',
                 'E','EbS','ESE','SEbE','SE','SEbS','SSE','SbE',
                 'S','SbW','SSW','SWbS','SW','SWbW','WSW','WbS',
                 'W','WbN','WNW','NWbW','NW','NWbN','NNW','NbW'];

  for (let i = 0; i < 32; i++) {
    const b = i * 11.25;
    let len, w, col;
    if (i % 8 === 0)        { len = 26; w = 2.4; col = INK; }        // cardinals
    else if (i % 8 === 4)   { len = 22; w = 2.0; col = INK; }        // intercardinals
    else if (i % 2 === 0)   { len = 17; w = 1.5; col = '#2b3d5c'; }  // half-winds
    else                    { len = 12; w = 1.1; col = '#64748f'; }  // by-points

    const [x1, y1] = polar(b, R);
    const [x2, y2] = polar(b, R - len);
    svg.appendChild(el('line', {
      x1, y1, x2, y2, stroke: col, 'stroke-width': w, 'stroke-linecap': 'butt'
    }));
  }

  // ---- rim labels (principal cardinal points) ----
  const labelOpts = {
    'text-anchor': 'middle', 'dominant-baseline': 'central',
    'font-family': FONT
  };

  [['N', 0], ['E', 90], ['S', 180], ['W', 270]].forEach(([t, b]) => {
    const [x, y] = polar(b, R + 23);
    const n = el('text', Object.assign({}, labelOpts, {
      x, y, 'font-size': 19, 'font-weight': 700, fill: INK, 'letter-spacing': 0.5
    }));
    n.textContent = t;
    svg.appendChild(n);
  });

  [['NE', 45], ['SE', 135], ['SW', 225], ['NW', 315]].forEach(([t, b]) => {
    const [x, y] = polar(b, R + 22);
    const n = el('text', Object.assign({}, labelOpts, {
      x, y, 'font-size': 11.5, 'font-weight': 600, fill: '#5a6b87', 'letter-spacing': 1.2
    }));
    n.textContent = t;
    svg.appendChild(n);
  });

  // ---- three wedges at their exact boxing-the-compass bearings ----
  // NbE  = point 1  -> 11.25deg
  // SEbE = point 11 -> 123.75deg
  // SWbW = point 21 -> 236.25deg
  const wedges = [
    { idx: 1,  color: '#1f9d55' }, // green  - NbE
    { idx: 11, color: '#d7263d' }, // red    - SEbE
    { idx: 21, color: '#1c5fbf' }  // blue   - SWbW
  ];

  const HALF = 3.6;      // half-angle of the wedge, degrees
  const R_IN = 10;       // apex radius near centre
  const R_OUT = R - 1;   // base radius at the ring

  wedges.forEach(({ idx, color }) => {
    const b = idx * 11.25;
    const [ax, ay] = polar(b, R_IN);
    const [bx, by] = polar(b - HALF, R_OUT);
    const [dx, dy] = polar(b + HALF, R_OUT);
    const poly = el('polygon', {
      points: `${ax.toFixed(2)},${ay.toFixed(2)} ${bx.toFixed(2)},${by.toFixed(2)} ${dx.toFixed(2)},${dy.toFixed(2)}`,
      fill: color,
      stroke: 'none'
    });
    svg.appendChild(poly);
  });

  // ---- centre dot ----
  svg.appendChild(el('circle', { cx, cy, r: 3.4, fill: INK }));
}

const stage = document.getElementById('stage');
render(stage);