async function render(stage) {
  stage.innerHTML = '';

  const { createDiv, createImg, createStyle, createScript } = stage => ({
    createDiv: () => stage.appendChild(document.createElement('div')),
    createImg: () => stage.appendChild(document.createElement('img')),
    createStyle: (content) => stage.appendChild(document.createElement('style')).appendChild(document.createTextNode(content)),
    createScript: (content) => stage.appendChild(document.createElement('script')).appendChild(document.createTextNode(content)),
  });

  // Helper for creating DOM elements
  const d = (t, c) => stage.appendChild(document.createElement(t));
  const i = (h, s = '') => {
    const img = d('img', s);
    img.src = h;
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'cover';
    stage.appendChild(img);
    return img;
  };

  // Helper for gradients
  const g = (c1, c2, angle = 45) => 
    d('svg', '').appendChild(d('defs').appendChild(d('linearGradient', `url(#g${c1}-${c2})`)).appendChild(
      d('stop', `offset=0% stop-color=${c1}`)
    ).appendChild(d('stop', `offset=100% stop-color=${c2}`))
  ).style.position = 'absolute';

  // SVG Styles
  const svgStyle = d('style').textContent = `
    .container {
      width: 512px;
      height: 512px;
      background: #eef2f5;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }
    .beaker {
      position: relative;
      width: 300px;
      height: 400px;
      background: rgba(255, 255, 255, 0.4);
      backdrop-filter: blur(10px);
      border-left: 2px solid rgba(255, 255, 255, 0.8);
      border-right: 2px solid rgba(255, 255, 255, 0.8);
      border-radius: 0 0 150px 150px;
      box-shadow: 
        inset -10px -5px 0 rgba(255, 255, 255, 0.1),
        inset 10px -5px 0 rgba(0, 0, 0, 0.05),
        inset 0 0 0 2px rgba(255, 255, 255, 0.4),
        0 0 20px rgba(0, 0, 0, 0.1);
      transform: rotate(-5deg);
      overflow: hidden;
      transition: transform 0.3s ease;
    }
    .liquid {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 85%;
      background: radial-gradient(circle at 50% 100%, rgba(255,240,200,0.9), rgba(255,230,180,0.8) 60%, rgba(255,200,150,0.7) 100%);
      opacity: 0.95;
      box-shadow: inset 0 10px 20px rgba(255,255,255,0.4), inset 0 -10px 20px rgba(0,0,0,0.1);
      border-bottom-left-radius: 150px;
      border-bottom-right-radius: 150px;
      border-top-left-radius: 20px;
      border-top-right-radius: 20px;
    }
    .crystals {
      position: absolute;
      top: 20%;
      left: 5%;
      width: 100%;
      height: 80%;
      background-image: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0 L40 10 L40 30 L20 40 L0 30 L0 10 Z' fill='%23e6d3b7' fill-opacity='0.6'/%3E%3C/svg%3E");
      opacity: 0.3;
      pointer-events: none;
      animation: drift 60s linear infinite;
    }
    .crystals::after {
      content: '';
      position: absolute;
      top: 20%;
      left: 5%;
      width: 100%;
      height: 80%;
      background-image: url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='2' y='2' width='12' height='12' fill='none' stroke='%23ffcc99' stroke-width='1' fill-opacity='0.3'/%3E%3C/svg%3E");
      opacity: 0.2;
      pointer-events: none;
    }
    .reflection {
      position: absolute;
      top: 5%;
      right: 10%;
      width: 30%;
      height: 15%;
      background: linear-gradient(45deg, rgba(255,255,255,0.8), rgba(255,255,255,0));
      border-radius: 50%;
      filter: blur(5px);
    }
    .shadow {
      position: absolute;
      bottom: -20px;
      left: 50%;
      transform: translateX(-50%);
      width: 200px;
      height: 40px;
      background: radial-gradient(ellipse, rgba(0,0,0,0.3), transparent 70%);
    }
    @keyframes drift {
      0% { background-position: 0 0; }
      100% { background-position: 100px 100px; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-5px); }
    }
  `;

  const container = d('div', 'class=container');
  container.id = 'render-stage';
  stage.appendChild(container);

  const beaker = d('div', 'class=beaker');
  
  // Reflection on the side of the glass
  const reflection = d('div', 'class=reflection');
  beaker.appendChild(reflection);

  // The liquid
  const liquid = d('div', 'class=liquid');
  beaker.appendChild(liquid);

  // Crystallization effect
  const crystals = d('div', 'class=crystals');
  beaker.appendChild(crystals);

  // Shadow
  const shadow = d('div', 'class=shadow');
  container.appendChild(shadow);

  // Add subtle animation to the beaker
  beaker.style.animation = 'float 4s ease-in-out infinite';
  
  // Generate dynamic crystals
  for (let i = 0; i < 50; i++) {
    const crystal = d('div');
    crystal.style.position = 'absolute';
    crystal.style.left = `${Math.random() * 90}%`;
    crystal.style.top = `${Math.random() * 70}%`;
    crystal.style.width = `${Math.random() * 3 + 1}px`;
    crystal.style.height = `${Math.random() * 3 + 1}px`;
    crystal.style.background = `rgba(255, 200, 100, ${Math.random() * 0.5 + 0.1})`;
    crystal.style.borderRadius = '1px';
    crystal.style.transform = `rotate(${Math.random() * 360}deg)`;
    crystal.style.pointerEvents = 'none';
    crystals.appendChild(crystal);
  }

  // Add text overlay
  const text = d('div', 'position: absolute; top: 20px; width: 100%; text-align: center; font-family: serif; color: #555; font-style: italic; opacity: 0.7; pointer-events: none;');
  text.textContent = 'Supersaturated Sodium Chloride';
  container.appendChild(text);

  return container;
}