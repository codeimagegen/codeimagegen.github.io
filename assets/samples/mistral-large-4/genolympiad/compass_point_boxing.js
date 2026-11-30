async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.background = '#ffffff';
  stage.style.position = 'relative';
  stage.innerHTML = '';

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', '512');
  svg.setAttribute('height', '512');
  svg.setAttribute('viewBox', '0 0 512 512');
  stage.appendChild(svg);

  const cx = 256, cy = 278, R = 150;
  const POINTS = [
    'N','NbE','NNE','NEbN','NE','NEbE','ENE','EbN',
    'E','EbS','ESE','SEbE','SE','SEbS','SSE','SbE',
    'S','SbW','SSW','SWbS','SW','SWbW','WSW','WbS',
    'W','WbN','WNW','NWbW','NW','NWbN','NNW','NbW'
  ];

  const rad = d => d * Math.PI / 180;
  const pt = (deg, r) => [cx + r * Math.sin(rad(deg)), cy - r * Math.cos(rad(deg))];

  function el(name, attrs) {
    const n = document.createElementNS(NS, name);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    svg.appendChild(n);
    return n;
  }

  function line(a, b, stroke, width) {
    el('line', {
      x1: a[0].toFixed(2), y1: a[1].toFixed(2),
      x2: b[0].toFixed(2), y2: b[1].toFixed(2),
      stroke, 'stroke-width': width, 'stroke-linecap': 'round'
    });
  }

  function label(x, y, str, size, weight, spacing) {
    const t = el('text', {
      x: x.toFixed(2), y: y.toFixed(2),
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
      'font-family': 'Helvetica, Arial, sans-serif',
      'font-size': size,
      'font-weight': weight,
      fill: '#111111'
    });
    if (spacing) t.setAttribute('letter-spacing', spacing);
    t.textContent = str;
  }

  label(cx, 38, "MARINER'S ROSE  -  name-to-point", 17, 600, '2');

  el('circle', { cx, cy, r: R, fill: 'none', stroke: '#111111', 'stroke-width': 2 });

  for (let i = 0; i < 32; i++) {
    const deg = i * 11.25;
    line(pt(deg, R + 1), pt(deg, R + 13), '#111111', i % 8 === 0 ? 2 : 1.3);
  }

  const cardinals = [[0, 'N'], [8, 'E'], [16, 'S'], [24, 'W']];
  for (const [i, ch] of cardinals) {
    const [x, y] = pt(i * 11.25, R + 34);
    label(x, y, ch, 18, 700, '1');
  }

  const wedges = [
    ['SEbE', '#d62828'],
    ['SWbW', '#1d4ed8'],
    ['NbE', '#15803d']
  ];
  const baseR = 70, half = 4.5;
  for (const [name, color] of wedges) {
    const deg = POINTS.indexOf(name) * 11.25;
    const apex = pt(deg, R);
    const left = pt(deg - half, baseR);
    const right = pt(deg + half, baseR);
    el('polygon', {
      points: [apex, left, right].map(p => p.map(n => n.toFixed(2)).join(',')).join(' '),
      fill: color,
      stroke: color,
      'stroke-width': 1,
      'stroke-linejoin': 'round'
    });
  }

  el('circle', { cx, cy, r: 3, fill: '#111111' });
}