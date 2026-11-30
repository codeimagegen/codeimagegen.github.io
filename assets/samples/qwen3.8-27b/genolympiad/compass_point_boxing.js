async function render(stage) {
  const size = 512;
  stage.style.width = size + 'px';
  stage.style.height = size + 'px';
  stage.style.background = '#f7f5f0';
  stage.style.overflow = 'hidden';
  stage.style.position = 'relative';

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', size);
  svg.setAttribute('height', size);
  svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
  stage.appendChild(svg);

  const cx = 256;
  const cy = 256;
  const R = 205;          // outer ring radius
  const ringW = 2;

  // compass point names in clockwise order starting at North
  const NAMES = [
    'N','NbE','NNE','NEbN','NE','NEbE','ENE','EbN',
    'E','EbS','ESE','SEbE','SE','SEbS','SSE','SbE',
    'S','SbW','SSW','SWbS','SW','SWbW','WSW','WbS',
    'W','WbN','WNW','NWbW','NW','NWbN','NNW','NbW'
  ];
  // standard bearings (degrees, clockwise from North)
  const bearings = NAMES.map((_, i) => i * 11.25);

  function point(angleDeg, radius) {
    const a = (angleDeg - 90) * Math.PI / 180; // 0deg = North = up
    return { x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) };
  }

  // ---- title ----
  const title = document.createElementNS('http://www.w3.org/2000/svg','text');
  title.setAttribute('x', 256);
  title.setAttribute('y', 28);
  title.setAttribute('text-anchor','middle');
  title.setAttribute('font-family','Georgia, "Times New Roman", serif');
  title.setAttribute('font-size','22');
  title.setAttribute('font-weight','bold');
  title.setAttribute('fill','#1a1a1a');
  title.setAttribute('letter-spacing','2');
  title.textContent = "MARINER'S ROSE  -  name-to-point";
  svg.appendChild(title);

  // ---- outer double ring ----
  const ringOuter = document.createElementNS('http://www.w3.org/2000/svg','circle');
  ringOuter.setAttribute('cx',cx);
  ringOuter.setAttribute('cy',cy);
  ringOuter.setAttribute('r',R+6);
  ringOuter.setAttribute('fill','none');
  ringOuter.setAttribute('stroke','#333');
  ringOuter.setAttribute('stroke-width','2');
  svg.appendChild(ringOuter);

  const ringInner = document.createElementNS('http://www.w3.org/2000/svg','circle');
  ringInner.setAttribute('cx',cx);
  ringInner.setAttribute('cy',cy);
  ringInner.setAttribute('r',R);
  ringInner.setAttribute('fill','none');
  ringInner.setAttribute('stroke','#333');
  ringInner.setAttribute('stroke-width', ringW);
  svg.appendChild(ringInner);

  // ---- centre dot ----
  const centre = document.createElementNS('http://www.w3.org/2000/svg','circle');
  centre.setAttribute('cx',cx);
  centre.setAttribute('cy',cy);
  centre.setAttribute('r',3);
  centre.setAttribute('fill','#333');
  svg.appendChild(centre);

  // ---- tick marks at all 32 points ----
  for (let i = 0; i < 32; i++) {
    const ang = i * 11.25;
    const p1 = point(ang, R);
    const p2 = point(ang, R - 12);
    const line = document.createElementNS('http://www.w3.org/2000/svg','line');
    line.setAttribute('x1',p1.x);
    line.setAttribute('y1',p1.y);
    line.setAttribute('x2',p2.x);
    line.setAttribute('y2',p2.y);
    line.setAttribute('stroke','#333');
    line.setAttribute('stroke-width','1.5');
    svg.appendChild(line);
  }

  // ---- principal cardinal labels around the rim ----
  const labelRadius = R + 22;
  const labelAngleOffset = 12; // nudge labels out a touch
  const cardinals = [
    {name:'N', ang:0}, {name:'E', ang:90},
    {name:'S', ang:180}, {name:'W', ang:270}
  ];
  // add intercardinals too for clarity (smaller)
  const intercardinals = [
    {name:'NE', ang:45}, {name:'SE', ang:135},
    {name:'SW', ang:225}, {name:'NW', ang:315}
  ];

  function drawLabel(name, ang, fs, bold) {
    const p = point(ang, labelRadius);
    const t = document.createElementNS('http://www.w3.org/2000/svg','text');
    t.setAttribute('x',p.x);
    t.setAttribute('y',p.y + fs*0.35);
    t.setAttribute('text-anchor','middle');
    t.setAttribute('font-family','Georgia, "Times New Roman", serif');
    t.setAttribute('font-size',fs);
    t.setAttribute('font-weight', bold?'bold':'normal');
    t.setAttribute('fill','#111');
    t.textContent = name;
    svg.appendChild(t);
  }
  cardinals.forEach(c => drawLabel(c.name, c.ang, 22, true));
  intercardinals.forEach(c => drawLabel(c.name, c.ang, 15, false));

  // ---- three coloured wedges (narrow filled triangles pointing outward) ----
  const wedges = [
    {name:'SEbE', colour:'#d42a2a'},  // red
    {name:'SWbW', colour:'#1f4fd0'},  // blue
    {name:'NbE',  colour:'#1f9d3a'}   // green
  ];
  const wedgeHalf = 1.8;   // half-width angle of the wedge tip
  const wedgeBase = R - 28; // where the wedge starts from inside

  wedges.forEach(w => {
    const idx = NAMES.indexOf(w.name);
    const ang = bearings[idx];
    // outer tip (apex) at the ring
    const tip = point(ang, R - 4);
    // base two points near the inner radius
    const b1 = point(ang - wedgeHalf, wedgeBase);
    const b2 = point(ang + wedgeHalf, wedgeBase);
    const poly = document.createElementNS('http://www.w3.org/2000/svg','polygon');
    poly.setAttribute('points',
      `${tip.x},${tip.y} ${b1.x},${b1.y} ${b2.x},${b2.y}`);
    poly.setAttribute('fill', w.colour);
    poly.setAttribute('stroke', '#000');
    poly.setAttribute('stroke-width','1');
    svg.appendChild(poly);
  });
}