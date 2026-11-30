async function render(stage) {
  stage.innerHTML = '';
  const size = 512;
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('width', size);
  svg.setAttribute('height', size);
  svg.setAttribute('viewBox', `0 0 ${size} ${size}`);

  const cx = size / 2;
  const cy = size / 2;
  const R = 200;
  const tickLen = 12;

  // background
  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('width', size);
  bg.setAttribute('height', size);
  bg.setAttribute('fill', '#ffffff');
  svg.appendChild(bg);

  // title
  const title = document.createElementNS(svgNS, 'text');
  title.setAttribute('x', cx);
  title.setAttribute('y', 36);
  title.setAttribute('text-anchor', 'middle');
  title.setAttribute('font-family', 'sans-serif');
  title.setAttribute('font-size', '20');
  title.setAttribute('font-weight', '600');
  title.textContent = "MARINER'S ROSE  -  name-to-point";
  svg.appendChild(title);

  // outer circle
  const circ = document.createElementNS(svgNS, 'circle');
  circ.setAttribute('cx', cx);
  circ.setAttribute('cy', cy);
  circ.setAttribute('r', R);
  circ.setAttribute('fill', 'none');
  circ.setAttribute('stroke', '#222');
  circ.setAttribute('stroke-width', '2');
  svg.appendChild(circ);

  const points = [
    'N','NbE','NNE','NEbN','NE','NEbE','ENE','EbN','E','EbS','ESE','SEbE','SE','SEbS','SSE','SbE',
    'S','SbW','SSW','SWbS','SW','SWbW','WSW','WbS','W','WbN','WNW','NWbW','NW','NWbN','NNW','NbW'
  ];

  // ticks
  for (let i = 0; i < 32; i++) {
    const deg = i * 11.25;
    const rad = deg * Math.PI / 180;
    const xOuter = cx + R * Math.sin(rad);
    const yOuter = cy - R * Math.cos(rad);
    const xInner = cx + (R - tickLen) * Math.sin(rad);
    const yInner = cy - (R - tickLen) * Math.cos(rad);
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', xInner);
    line.setAttribute('y1', yInner);
    line.setAttribute('x2', xOuter);
    line.setAttribute('y2', yOuter);
    line.setAttribute('stroke', '#222');
    line.setAttribute('stroke-width', '2');
    svg.appendChild(line);
  }

  // principal cardinal labels
  const cardinals = [
    {name:'N', deg:0},
    {name:'E', deg:90},
    {name:'S', deg:180},
    {name:'W', deg:270}
  ];
  for (const c of cardinals) {
    const rad = c.deg * Math.PI / 180;
    const x = cx + (R + 28) * Math.sin(rad);
    const y = cy - (R + 28) * Math.cos(rad);
    const t = document.createElementNS(svgNS, 'text');
    t.setAttribute('x', x);
    t.setAttribute('y', y + 4);
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('font-family', 'sans-serif');
    t.setAttribute('font-size', '18');
    t.setAttribute('font-weight', '700');
    t.textContent = c.name;
    svg.appendChild(t);
  }

  // wedges
  const wedgeDefs = [
    {name:'SEbE', color:'#e53935'},
    {name:'SWbW', color:'#1e88e5'},
    {name:'NbE',  color:'#43a047'}
  ];
  const delta = 8 * Math.PI / 180; // angular width
  for (const w of wedgeDefs) {
    const idx = points.indexOf(w.name);
    if (idx === -1) continue;
    const deg = idx * 11.25;
    const rad = deg * Math.PI / 180;
    const left = rad - delta/2;
    const right = rad + delta/2;
    const x0 = cx, y0 = cy;
    const xL = cx + R * Math.sin(left);
    const yL = cy - R * Math.cos(left);
    const xR = cx + R * Math.sin(right);
    const yR = cy - R * Math.cos(right);
    const poly = document.createElementNS(svgNS, 'polygon');
    poly.setAttribute('points', `${x0},${y0} ${xL},${yL} ${xR},${yR}`);
    poly.setAttribute('fill', w.color);
    poly.setAttribute('stroke', 'none');
    svg.appendChild(poly);
  }

  stage.appendChild(svg);
}