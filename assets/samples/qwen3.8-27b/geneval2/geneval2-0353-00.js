async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.background = 'linear-gradient(#8ec5e8 0%, #b8dcee 60%, #e8e0c8 60%, #d4c8a8 100%)';

  // Sky
  const sky = document.createElement('div');
  sky.style.cssText = 'position:absolute;top:0;left:0;width:512px;height:310px;background:linear-gradient(#6faed6,#b8dcee);';
  stage.appendChild(sky);

  // Sun
  const sun = document.createElement('div');
  sun.style.cssText = 'position:absolute;top:30px;left:40px;width:60px;height:60px;border-radius:50%;background:radial-gradient(circle,#fff8c0,#ffd700);box-shadow:0 0 40px #ffd700;';
  stage.appendChild(sun);

  // Clouds
  const clouds = [
    {x: 150, y: 40, s: 1},
    {x: 320, y: 70, s: 0.8},
    {x: 80, y: 100, s: 0.7}
  ];
  clouds.forEach(c => {
    const cloud = document.createElement('div');
    cloud.style.cssText = `position:absolute;top:${c.y}px;left:${c.x}px;`;
    for (let i = 0; i < 4; i++) {
      const puff = document.createElement('div');
      const size = 30 * c.s * (0.6 + Math.random() * 0.6);
      puff.style.cssText = `position:absolute;width:${size}px;height:${size*0.7}px;border-radius:50%;background:rgba(255,255,255,0.9);left:${i*20*c.s}px;top:${Math.sin(i)*5}px;`;
      cloud.appendChild(puff);
    }
    stage.appendChild(cloud);
  });

  // Ground
  const ground = document.createElement('div');
  ground.style.cssText = 'position:absolute;top:310px;left:0;width:512px;height:202px;background:linear-gradient(#8fb06a,#6b8e4e);';
  stage.appendChild(ground);

  // Road
  const road = document.createElement('div');
  road.style.cssText = 'position:absolute;top:360px;left:0;width:512px;height:80px;background:#4a4a4a;box-shadow:inset 0 0 20px rgba(0,0,0,0.5);';
  stage.appendChild(road);

  // Road lines
  for (let i = 0; i < 10; i++) {
    const line = document.createElement('div');
    line.style.cssText = `position:absolute;top:398px;left:${i*55}px;width:30px;height:4px;background:#f0d860;border-radius:2px;`;
    stage.appendChild(line);
  }

  // Helper: draw a bear (SVG)
  function makeBear(color, x, y, scale) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 120 120');
    svg.setAttribute('width', 120 * scale);
    svg.setAttribute('height', 120 * scale);
    svg.style.cssText = `position:absolute;top:${y}px;left:${x}px;`;
    const bodyColor = color;
    const lightColor = '#c89b6d';
    const darkColor = '#5a3e2a';
    const svgContent = `
      <!-- Legs -->
      <rect x="30" y="75" width="18" height="35" rx="9" fill="${bodyColor}"/>
      <rect x="72" y="75" width="18" height="35" rx="9" fill="${bodyColor}"/>
      <!-- Body -->
      <ellipse cx="60" cy="75" rx="32" ry="35" fill="${bodyColor}"/>
      <!-- Belly -->
      <ellipse cx="60" cy="85" rx="18" ry="22" fill="${lightColor}"/>
      <!-- Arms -->
      <ellipse cx="28" cy="65" rx="12" ry="22" fill="${bodyColor}" transform="rotate(-15 28 65)"/>
      <ellipse cx="92" cy="65" rx="12" ry="22" fill="${bodyColor}" transform="rotate(15 92 65)"/>
      <!-- Ears -->
      <circle cx="38" cy="25" r="12" fill="${bodyColor}"/>
      <circle cx="82" cy="25" r="12" fill="${bodyColor}"/>
      <circle cx="38" cy="25" r="6" fill="${lightColor}"/>
      <circle cx="82" cy="25" r="6" fill="${lightColor}"/>
      <!-- Head -->
      <circle cx="60" cy="35" r="25" fill="${bodyColor}"/>
      <!-- Muzzle -->
      <ellipse cx="60" cy="42" rx="13" ry="10" fill="${lightColor}"/>
      <!-- Nose -->
      <ellipse cx="60" cy="38" rx="5" ry="4" fill="${darkColor}"/>
      <!-- Eyes -->
      <circle cx="48" cy="32" r="4" fill="${darkColor}"/>
      <circle cx="72" cy="32" r="4" fill="${darkColor}"/>
      <circle cx="49" cy="31" r="1.5" fill="#fff"/>
      <circle cx="73" cy="31" r="1.5" fill="#fff"/>
      <!-- Mouth -->
      <path d="M55 46 Q60 50 65 46" stroke="${darkColor}" stroke-width="2" fill="none"/>
    `;
    svg.innerHTML = svgContent;
    stage.appendChild(svg);
  }

  // Helper: draw a pink car (SVG)
  function makeCar(x, y, scale) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 160 80');
    svg.setAttribute('width', 160 * scale);
    svg.setAttribute('height', 80 * scale);
    svg.style.cssText = `position:absolute;top:${y}px;left:${x}px;`;
    const pink = '#f08bb0';
    const pinkDark = '#d06090';
    const pinkLight = '#ffb0d0';
    const svgContent = `
      <!-- Shadow -->
      <ellipse cx="80" cy="75" rx="65" ry="6" fill="rgba(0,0,0,0.25)"/>
      <!-- Body -->
      <rect x="10" y="35" width="140" height="30" rx="10" fill="${pink}"/>
      <!-- Cabin -->
      <path d="M35 35 L50 15 L110 15 L125 35 Z" fill="${pinkDark}"/>
      <!-- Windows -->
      <path d="M45 33 L55 18 L80 18 L80 33 Z" fill="#a8d8f0"/>
      <path d="M85 33 L85 18 L105 18 L115 33 Z" fill="#a8d8f0"/>
      <!-- Window divider -->
      <rect x="80" y="18" width="5" height="15" fill="${pinkDark}"/>
      <!-- Bumper -->
      <rect x="5" y="50" width="150" height="8" rx="4" fill="${pinkLight}"/>
      <!-- Wheels -->
      <circle cx="40" cy="65" r="14" fill="#2a2a2a"/>
      <circle cx="40" cy="65" r="8" fill="#555"/>
      <circle cx="40" cy="65" r="3" fill="#888"/>
      <circle cx="120" cy="65" r="14" fill="#2a2a2a"/>
      <circle cx="120" cy="65" r="8" fill="#555"/>
      <circle cx="120" cy="65" r="3" fill="#888"/>
      <!-- Headlight -->
      <rect x="145" y="40" width="8" height="10" rx="2" fill="#fff8c0"/>
      <!-- Taillight -->
      <rect x="7" y="40" width="5" height="10" rx="2" fill="#ff4040"/>
      <!-- Door line -->
      <line x1="80" y1="35" x2="80" y2="60" stroke="${pinkDark}" stroke-width="2"/>
      <!-- Door handle -->
      <rect x="70" y="45" width="10" height="3" rx="1.5" fill="${pinkDark}"/>
    `;
    svg.innerHTML = svgContent;
    stage.appendChild(svg);
  }

  // 7 bears on the left side, standing on grass near the road
  const bearPositions = [
    {x: 10, y: 240, s: 0.85},
    {x: 80, y: 260, s: 0.9},
    {x: 150, y: 235, s: 0.8},
    {x: 220, y: 255, s: 0.95},
    {x: 290, y: 240, s: 0.85},
    {x: 360, y: 265, s: 0.9},
    {x: 430, y: 245, s: 0.8}
  ];
  const bearColors = ['#8b6f47', '#7a5e3e', '#9b7b52', '#6e5538', '#8a6b42', '#7e6040', '#93754f'];
  bearPositions.forEach((pos, i) => {
    makeBear(bearColors[i % bearColors.length], pos.x, pos.y, pos.s);
  });

  // 4 pink cars on the right side, on the road
  const carPositions = [
    {x: 280, y: 375, s: 0.7},
    {x: 330, y: 385, s: 0.7},
    {x: 380, y: 378, s: 0.7},
    {x: 430, y: 388, s: 0.7}
  ];
  carPositions.forEach(pos => {
    makeCar(pos.x, pos.y, pos.s);
  });

  // Some trees in the background
  function makeTree(x, y, scale) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 60 90');
    svg.setAttribute('width', 60 * scale);
    svg.setAttribute('height', 90 * scale);
    svg.style.cssText = `position:absolute;top:${y}px;left:${x}px;`;
    svg.innerHTML = `
      <rect x="25" y="50" width="10" height="40" fill="#6b4226"/>
      <circle cx="30" cy="35" r="25" fill="#4a7a3a"/>
      <circle cx="18" cy="45" r="18" fill="#5a8a4a"/>
      <circle cx="42" cy="45" r="18" fill="#3a6a2a"/>
    `;
    stage.appendChild(svg);
  }
  makeTree(5, 160, 1);
  makeTree(200, 150, 1.2);
  makeTree(380, 165, 0.9);

  // Some grass tufts
  for (let i = 0; i < 20; i++) {
    const grass = document.createElement('div');
    const gx = Math.random() * 500;
    const gy = 315 + Math.random() * 40;
    grass.style.cssText = `position:absolute;top:${gy}px;left:${gx}px;width:4px;height:12px;background:#5a8040;border-radius:2px;transform:rotate(${(Math.random()-0.5)*30}deg);opacity:0.7;`;
    stage.appendChild(grass);
  }
}