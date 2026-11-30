async function render(stage) {
  stage.innerHTML = '';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';

  const NS = 'http://www.w3.org/2000/svg';
  const SIZE = 512;
  const CX = 256, CY = 256;
  const TURNS = 3;
  const PER_TURN = 7;
  const TOTAL = TURNS * PER_TURN; // 21

  const R0 = 18;          // radius at centre
  const R_MAX = 220;      // radius at outer end
  const TOTAL_ANGLE = TURNS * 2 * Math.PI;
  // Archimedean spiral: r = R0 + k * theta
  const K = (R_MAX - R0) / TOTAL_ANGLE;

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', SIZE);
  svg.setAttribute('height', SIZE);
  svg.setAttribute('viewBox', `0 0 ${SIZE} ${SIZE}`);
  svg.style.position = 'absolute';
  svg.style.left = '0';
  svg.style.top = '0';

  const defs = document.createElementNS(NS, 'defs');
  defs.innerHTML = `
    <radialGradient id="corkBase" cx="50%" cy="45%" r="75%">
      <stop offset="0%" stop-color="#c79a62"/>
      <stop offset="55%" stop-color="#b07f4c"/>
      <stop offset="100%" stop-color="#8a5d34"/>
    </radialGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" result="n"/>
      <feColorMatrix in="n" type="matrix"
        values="0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0 0.05  0 0 0 -1.4 0.9" result="speck"/>
      <feComposite in="speck" in2="SourceGraphic" operator="in"/>
    </filter>
    <filter id="pinShadow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2.2"/>
    </filter>
    <filter id="thread" x="-10%" y="-10%" width="120%" height="120%">
      <feGaussianBlur stdDeviation="0.4"/>
    </filter>
    <radialGradient id="pinHead" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#8fd3ff"/>
      <stop offset="35%" stop-color="#1f7fe0"/>
      <stop offset="75%" stop-color="#0b4fa8"/>
      <stop offset="100%" stop-color="#06306b"/>
    </radialGradient>
  `;
  svg.appendChild(defs);

  // Board background
  const bg = document.createElementNS(NS, 'rect');
  bg.setAttribute('width', SIZE);
  bg.setAttribute('height', SIZE);
  bg.setAttribute('fill', 'url(#corkBase)');
  svg.appendChild(bg);

  const speckle = document.createElementNS(NS, 'rect');
  speckle.setAttribute('width', SIZE);
  speckle.setAttribute('height', SIZE);
  speckle.setAttribute('filter', 'url(#grain)');
  speckle.setAttribute('opacity', '0.45');
  svg.appendChild(speckle);

  const pt = (theta) => {
    const r = R0 + K * theta;
    return [CX + r * Math.cos(theta - Math.PI / 2), CY + r * Math.sin(theta - Math.PI / 2)];
  };

  // Guide line (spiral thread)
  let d = '';
  const steps = 600;
  for (let i = 0; i <= steps; i++) {
    const th = (i / steps) * TOTAL_ANGLE;
    const [x, y] = pt(th);
    d += (i === 0 ? 'M' : 'L') + x.toFixed(2) + ' ' + y.toFixed(2) + ' ';
  }
  const guideShadow = document.createElementNS(NS, 'path');
  guideShadow.setAttribute('d', d);
  guideShadow.setAttribute('fill', 'none');
  guideShadow.setAttribute('stroke', 'rgba(40,20,5,0.35)');
  guideShadow.setAttribute('stroke-width', '3');
  guideShadow.setAttribute('filter', 'url(#thread)');
  guideShadow.setAttribute('transform', 'translate(1.5,2)');
  svg.appendChild(guideShadow);

  const guide = document.createElementNS(NS, 'path');
  guide.setAttribute('d', d);
  guide.setAttribute('fill', 'none');
  guide.setAttribute('stroke', '#e8e2d4');
  guide.setAttribute('stroke-width', '1.6');
  guide.setAttribute('stroke-linecap', 'round');
  svg.appendChild(guide);

  // Pins: exactly TOTAL objects, evenly spaced in angle along the spiral
  const pinsGroup = document.createElementNS(NS, 'g');
  pinsGroup.setAttribute('data-count', String(TOTAL));
  const angleStep = TOTAL_ANGLE / TOTAL; // 7 per turn
  for (let k = 0; k < TOTAL; k++) {
    const th = k * angleStep;
    const [x, y] = pt(th);

    const g = document.createElementNS(NS, 'g');

    const sh = document.createElementNS(NS, 'circle');
    sh.setAttribute('cx', (x + 3).toFixed(2));
    sh.setAttribute('cy', (y + 4).toFixed(2));
    sh.setAttribute('r', '6.5');
    sh.setAttribute('fill', 'rgba(20,10,0,0.55)');
    sh.setAttribute('filter', 'url(#pinShadow)');
    g.appendChild(sh);

    const head = document.createElementNS(NS, 'circle');
    head.setAttribute('cx', x.toFixed(2));
    head.setAttribute('cy', y.toFixed(2));
    head.setAttribute('r', '6');
    head.setAttribute('fill', 'url(#pinHead)');
    g.appendChild(head);

    const hl = document.createElementNS(NS, 'circle');
    hl.setAttribute('cx', (x - 2).toFixed(2));
    hl.setAttribute('cy', (y - 2.2).toFixed(2));
    hl.setAttribute('r', '1.8');
    hl.setAttribute('fill', 'rgba(255,255,255,0.85)');
    g.appendChild(hl);

    pinsGroup.appendChild(g);
  }
  svg.appendChild(pinsGroup);

  stage.appendChild(svg);
  return stage;
}