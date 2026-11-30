async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    width: "512px",
    height: "512px",
    overflow: "hidden",
    background: "#0d0306"
  });

  const svg = `
<svg xmlns="${NS}" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="velvet" cx="50%" cy="45%" r="75%">
      <stop offset="0%" stop-color="#4a1220"/>
      <stop offset="45%" stop-color="#2a0910"/>
      <stop offset="100%" stop-color="#0c0205"/>
    </radialGradient>

    <filter id="nap" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" result="n"/>
      <feColorMatrix in="n" type="matrix"
        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.2 0.9"/>
      <feComposite in2="SourceGraphic" operator="in"/>
    </filter>

    <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="5"/>
    </filter>

    <filter id="sheen" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="0.6"/>
    </filter>

    <linearGradient id="silver" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#5f6167"/>
      <stop offset="18%" stop-color="#d4d6da"/>
      <stop offset="32%" stop-color="#fbfbfd"/>
      <stop offset="50%" stop-color="#9ca0a7"/>
      <stop offset="70%" stop-color="#e2e4e8"/>
      <stop offset="86%" stop-color="#84878e"/>
      <stop offset="100%" stop-color="#55575c"/>
    </linearGradient>

    <linearGradient id="bowlShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.55"/>
      <stop offset="45%" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="100%" stop-color="#2b2d33" stop-opacity="0.35"/>
    </linearGradient>

    <!-- Spoon drawn pointing up in local coordinates, length ~340 -->
    <g id="spoon">
      <!-- bowl -->
      <path d="M0,-170 C 26,-170 34,-140 34,-112 C 34,-84 18,-60 0,-60
               C -18,-60 -34,-84 -34,-112 C -34,-140 -26,-170 0,-170 Z"
            fill="url(#silver)"/>
      <path d="M0,-164 C 20,-164 27,-140 27,-114 C 27,-90 15,-68 0,-68
               C -15,-68 -27,-90 -27,-114 C -27,-140 -20,-164 0,-164 Z"
            fill="url(#bowlShade)" opacity="0.8"/>
      <!-- neck -->
      <path d="M-14,-62 C -12,-50 -8,-42 -7,-30 L 7,-30 C 8,-42 12,-50 14,-62 Z"
            fill="url(#silver)"/>
      <!-- handle -->
      <path d="M-7,-32 C -9,0 -6,60 -7,112 C -8,140 -14,150 -17,166
               C -20,178 -8,184 0,180 C 8,184 20,178 17,166
               C 14,150 8,140 7,112 C 6,60 9,0 7,-32 Z"
            fill="url(#silver)"/>
      <!-- engraved vine and florals -->
      <g fill="none" stroke="#4a4c52" stroke-width="0.9" opacity="0.75">
        <path d="M0,-150 C 8,-120 -8,-100 0,-72"/>
        <path d="M0,-28 C 5,10 -5,40 0,70 C 4,95 -4,110 0,130"/>
        <path d="M0,40 C 10,30 14,44 6,54"/>
        <path d="M0,40 C -10,30 -14,44 -6,54"/>
        <path d="M0,96 C 9,86 12,100 4,108"/>
        <path d="M0,96 C -9,86 -12,100 -4,108"/>
        <path d="M-16,170 C -10,162 10,162 16,170"/>
      </g>
      <g fill="#3f4147" opacity="0.55">
        <ellipse cx="0" cy="-94" rx="3" ry="1.6"/>
        <ellipse cx="-5" cy="60" rx="2.2" ry="1.2" transform="rotate(-30 -5 60)"/>
        <ellipse cx="5" cy="60" rx="2.2" ry="1.2" transform="rotate(30 5 60)"/>
        <circle cx="0" cy="78" r="1.8"/>
        <ellipse cx="0" cy="118" rx="2" ry="3.4"/>
      </g>
      <!-- specular highlight along handle -->
      <path d="M-3,-22 C -4,20 -2,70 -3,110" stroke="#ffffff" stroke-width="1.6"
            fill="none" opacity="0.7" filter="url(#sheen)"/>
    </g>
  </defs>

  <!-- velvet cloth -->
  <rect width="512" height="512" fill="url(#velvet)"/>
  <rect width="512" height="512" fill="#000" filter="url(#nap)" opacity="0.35"/>

  <!-- shadows -->
  <g filter="url(#softShadow)" fill="#000" opacity="0.6">
    ${spoonRows(true)}
  </g>

  <!-- spoons -->
  <g>
    ${spoonRows(false)}
  </g>
</svg>`;

  function spoonRows(isShadow) {
    // six parallel spoons, lying horizontally, slight natural variation
    const specs = [
      { y: 92,  x: 254, r: 89, s: 0.80 },
      { y: 156, x: 258, r: 91, s: 0.80 },
      { y: 220, x: 255, r: 88, s: 0.80 },
      { y: 284, x: 257, r: 90, s: 0.80 },
      { y: 348, x: 253, r: 92, s: 0.80 },
      { y: 412, x: 256, r: 89, s: 0.80 }
    ];
    return specs.map((p, i) => {
      const dx = isShadow ? 6 : 0;
      const dy = isShadow ? 8 : 0;
      const tx = p.x + dx;
      const ty = p.y + dy;
      if (isShadow) {
        return `<use href="#spoon" transform="translate(${tx},${ty}) rotate(${p.r}) scale(${p.s})" fill="#000"/>`;
      }
      return `<use href="#spoon" transform="translate(${tx},${ty}) rotate(${p.r}) scale(${p.s})"/>`;
    }).join("\n");
  }

  stage.innerHTML = svg;
  const el = stage.querySelector("svg");
  if (el) el.setAttribute("xmlns", NS);
  return stage;
}