async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "linear-gradient(180deg, #cfe3f5 0%, #f3e9dc 60%, #d9c7a7 100%)";

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  stage.appendChild(svg);

  const defs = document.createElementNS(NS, "defs");
  defs.innerHTML = `
    <radialGradient id="purpleFur" cx="45%" cy="35%" r="70%">
      <stop offset="0%" stop-color="#c084fc"/>
      <stop offset="55%" stop-color="#7e22ce"/>
      <stop offset="100%" stop-color="#3b0764"/>
    </radialGradient>
    <radialGradient id="maneFur" cx="50%" cy="40%" r="65%">
      <stop offset="0%" stop-color="#a855f7"/>
      <stop offset="60%" stop-color="#6b21a8"/>
      <stop offset="100%" stop-color="#2e1065"/>
    </radialGradient>
    <linearGradient id="woodBody" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#b45309"/>
      <stop offset="50%" stop-color="#92400e"/>
      <stop offset="100%" stop-color="#5c2a0a"/>
    </linearGradient>
    <linearGradient id="woodNeck" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#78350f"/>
      <stop offset="50%" stop-color="#a16207"/>
      <stop offset="100%" stop-color="#78350f"/>
    </linearGradient>
    <linearGradient id="sunburst" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fde68a"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.5"/>
    </filter>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="3" dy="5" stdDeviation="4" flood-color="#000" flood-opacity="0.35"/>
    </filter>
  `;
  svg.appendChild(defs);

  // Ground shadow
  const ground = document.createElementNS(NS, "ellipse");
  ground.setAttribute("cx", "256");
  ground.setAttribute("cy", "470");
  ground.setAttribute("rx", "230");
  ground.setAttribute("ry", "22");
  ground.setAttribute("fill", "#8b6f47");
  ground.setAttribute("opacity", "0.35");
  svg.appendChild(ground);

  // Lion builder
  function lion(x, y, scale, flip) {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("transform", `translate(${x},${y}) scale(${flip ? -scale : scale},${scale})`);
    g.setAttribute("filter", "url(#shadow)");
    g.innerHTML = `
      <!-- tail -->
      <path d="M -95 -10 Q -140 -30 -125 -75 Q -118 -90 -108 -80" fill="none" stroke="#5b21b6" stroke-width="12" stroke-linecap="round"/>
      <path d="M -108 -80 q -10 -14 -2 -26 q 8 -10 16 2 q 4 10 -6 22 z" fill="#4c1d95"/>
      <!-- back legs -->
      <path d="M -70 20 L -80 90 L -60 92 L -42 30 Z" fill="#6b21a8"/>
      <ellipse cx="-72" cy="92" rx="22" ry="9" fill="#4c1d95"/>
      <!-- body -->
      <ellipse cx="-20" cy="10" rx="92" ry="48" fill="url(#purpleFur)"/>
      <!-- front legs -->
      <path d="M 20 25 L 22 92 L 42 92 L 50 30 Z" fill="#7e22ce"/>
      <ellipse cx="32" cy="92" rx="22" ry="9" fill="#4c1d95"/>
      <path d="M 50 30 L 58 92 L 76 90 L 70 25 Z" fill="#6b21a8"/>
      <ellipse cx="66" cy="91" rx="20" ry="9" fill="#4c1d95"/>
      <!-- mane -->
      <g fill="url(#maneFur)">
        <path d="M 60 -60 Q 110 -90 130 -30 Q 150 10 120 50 Q 100 85 60 70 Q 40 40 50 0 Z"/>
        <path d="M 40 -70 Q 80 -110 100 -70 Q 120 -40 100 -10 L 60 -20 Z"/>
      </g>
      <!-- head -->
      <ellipse cx="85" cy="-5" rx="46" ry="42" fill="url(#purpleFur)"/>
      <ellipse cx="60" cy="-10" rx="10" ry="8" fill="#581c87"/>
      <ellipse cx="108" cy="0" rx="10" ry="8" fill="#581c87"/>
      <circle cx="62" cy="-12" r="4" fill="#fde68a"/>
      <circle cx="110" cy="-2" r="4" fill="#fde68a"/>
      <circle cx="62" cy="-12" r="1.8" fill="#000"/>
      <circle cx="110" cy="-2" r="1.8" fill="#000"/>
      <ellipse cx="128" cy="12" rx="9" ry="7" fill="#3b0764"/>
      <path d="M 90 22 Q 100 30 112 22" fill="none" stroke="#3b0764" stroke-width="3" stroke-linecap="round"/>
      <path d="M 116 36 Q 100 48 84 36 L 92 26 Z" fill="#fff" opacity="0.85"/>
      <path d="M 92 28 l 0 8 M 100 28 l 0 9 M 108 28 l 0 7" stroke="#fff" stroke-width="2"/>
      <path d="M 70 30 q 6 4 10 0" fill="none" stroke="#3b0764" stroke-width="2"/>
      <!-- ears -->
      <circle cx="58" cy="-42" r="9" fill="#7e22ce"/>
      <circle cx="58" cy="-42" r="4" fill="#4c1d95"/>
    `;
    return g;
  }

  // Guitar builder (acoustic, rotated)
  function guitar(x, y, rot, scale) {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("transform", `translate(${x},${y}) rotate(${rot}) scale(${scale})`);
    g.setAttribute("filter", "url(#shadow)");
    g.innerHTML = `
      <!-- neck -->
      <rect x="-9" y="-190" width="18" height="150" rx="3" fill="url(#woodNeck)"/>
      <rect x="-10" y="-200" width="20" height="22" rx="3" fill="#3f1d05"/>
      <g stroke="#e7e5e4" stroke-width="1.5">
        <line x1="-6" y1="-195" x2="-6" y2="-50"/>
        <line x1="0" y1="-195" x2="0" y2="-50"/>
        <line x1="6" y1="-195" x2="6" y2="-50"/>
      </g>
      <!-- headstock -->
      <path d="M -12 -200 L 12 -200 L 14 -235 L -14 -235 Z" fill="#451a03"/>
      <circle cx="-10" cy="-215" r="3" fill="#d4d4d8"/>
      <circle cx="10" cy="-215" r="3" fill="#d4d4d8"/>
      <circle cx="-10" cy="-228" r="3" fill="#d4d4d8"/>
      <circle cx="10" cy="-228" r="3" fill="#d4d4d8"/>
      <!-- body -->
      <path d="M 0 -50 C 35 -50 40 -30 30 -5 C 48 5 60 35 45 70 C 35 100 -35 100 -45 70 C -60 35 -48 5 -30 -5 C -40 -30 -35 -50 0 -50 Z"
            fill="url(#woodBody)" stroke="#3b1a05" stroke-width="2"/>
      <!-- binding -->
      <path d="M 0 -44 C 30 -44 34 -28 25 -5 C 42 6 53 33 39 66 C 30 92 -30 92 -39 66 C -53 33 -42 6 -25 -5 C -34 -28 -30 -44 0 -44 Z"
            fill="none" stroke="#fef3c7" stroke-width="1.5" opacity="0.7"/>
      <!-- sound hole -->
      <circle cx="0" cy="28" r="15" fill="#1c0a00"/>
      <circle cx="0" cy="28" r="18" fill="none" stroke="#fde68a" stroke-width="2"/>
      <!-- bridge -->
      <rect x="-16" y="60" width="32" height="6" rx="2" fill="#2a1204"/>
      <!-- strings -->
      <g stroke="#e5e7eb" stroke-width="0.6" opacity="0.8">
        <line x1="-6" y1="-200" x2="-6" y2="62"/>
        <line x1="-2" y1="-200" x2="-2" y2="62"/>
        <line x1="2" y1="-200" x2="2" y2="62"/>
        <line x1="6" y1="-200" x2="6" y2="62"/>
      </g>
      <!-- pickguard -->
      <path d="M 20 30 Q 30 50 22 70 Q 10 60 14 40 Z" fill="#fef3c7" opacity="0.6"/>
    `;
    return g;
  }

  // Place items
  stage.querySelector("svg").appendChild(guitar(140, 300, -28, 1.05));
  stage.querySelector("svg").appendChild(guitar(372, 300, 28, 1.05));
  stage.querySelector("svg").appendChild(lion(150, 330, 0.9, false));
  stage.querySelector("svg").appendChild(lion(365, 330, 0.9, true));
}