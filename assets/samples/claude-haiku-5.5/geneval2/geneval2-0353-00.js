async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const bearSVG = (x, y, s, flip = 1, tone = "#6b4226", snoutTone = "#b98b5e") => `
    <g transform="translate(${x},${y}) scale(${s * flip},${s})">
      <ellipse cx="0" cy="48" rx="34" ry="7" fill="rgba(0,0,0,0.25)"/>
      <rect x="-26" y="22" width="15" height="24" rx="7" fill="${tone}"/>
      <rect x="11" y="22" width="15" height="24" rx="7" fill="${tone}"/>
      <ellipse cx="0" cy="2" rx="31" ry="37" fill="${tone}"/>
      <ellipse cx="-27" cy="-4" rx="9" ry="18" fill="${tone}"/>
      <ellipse cx="27" cy="-4" rx="9" ry="18" fill="${tone}"/>
      <circle cx="-16" cy="-60" r="9" fill="${tone}"/>
      <circle cx="16" cy="-60" r="9" fill="${tone}"/>
      <circle cx="-16" cy="-60" r="4.5" fill="#4a2c18"/>
      <circle cx="16" cy="-60" r="4.5" fill="#4a2c18"/>
      <circle cx="0" cy="-46" r="23" fill="${tone}"/>
      <ellipse cx="0" cy="-36" rx="12" ry="9" fill="${snoutTone}"/>
      <ellipse cx="0" cy="-41" rx="4.5" ry="3.5" fill="#1a1010"/>
      <path d="M0,-38 Q0,-33 -3,-31 M0,-38 Q0,-33 3,-31" stroke="#2a1a0e" stroke-width="1.5" fill="none"/>
      <circle cx="-8" cy="-53" r="3" fill="#120a05"/>
      <circle cx="8" cy="-53" r="3" fill="#120a05"/>
      <circle cx="-7" cy="-54" r="1" fill="#fff"/>
      <circle cx="9" cy="-54" r="1" fill="#fff"/>
    </g>`;

  const carSVG = (x, y, s, flip = 1) => `
    <g transform="translate(${x},${y}) scale(${s * flip},${s})">
      <ellipse cx="70" cy="54" rx="72" ry="6" fill="rgba(0,0,0,0.3)"/>
      <defs>
        <linearGradient id="pinkBody${x}_${y}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffb6d9"/>
          <stop offset="45%" stop-color="#ff69b4"/>
          <stop offset="100%" stop-color="#c2185b"/>
        </linearGradient>
      </defs>
      <path d="M0,40 L0,28 Q2,22 12,20 L35,16 L50,0 L95,0 L110,16 L132,20 Q140,24 140,34 L140,44 Q140,50 134,50 L6,50 Q0,50 0,44 Z"
            fill="url(#pinkBody${x}_${y})" stroke="#8e1450" stroke-width="1"/>
      <path d="M40,17 L50,4 L74,4 L74,17 Z" fill="#bfe6ff" stroke="#5d7d99" stroke-width="0.8"/>
      <path d="M79,17 L79,4 L93,4 L106,17 Z" fill="#bfe6ff" stroke="#5d7d99" stroke-width="0.8"/>
      <path d="M44,18 L52,8 L58,8 L50,18 Z" fill="rgba(255,255,255,0.5)"/>
      <rect x="62" y="30" width="6" height="2" fill="#a0124f"/>
      <circle cx="136" cy="30" r="3.5" fill="#fff7a1"/>
      <circle cx="4" cy="30" r="3" fill="#d32f2f"/>
      <circle cx="30" cy="50" r="12" fill="#1c1c1c"/>
      <circle cx="30" cy="50" r="5.5" fill="#b0b0b0"/>
      <circle cx="110" cy="50" r="12" fill="#1c1c1c"/>
      <circle cx="110" cy="50" r="5.5" fill="#b0b0b0"/>
      <path d="M12,44 L30,44 M92,44 L110,44" stroke="#e7a0c4" stroke-width="1"/>
    </g>`;

  const bears = [
    { x: 45, y: 300, s: 0.62, f: 1, t: "#6b4226" },
    { x: 105, y: 285, s: 0.6, f: -1, t: "#5a3620" },
    { x: 165, y: 305, s: 0.64, f: 1, t: "#7a4d2c" },
    { x: 60, y: 385, s: 0.7, f: 1, t: "#4f2e18" },
    { x: 125, y: 395, s: 0.72, f: -1, t: "#6b4226" },
    { x: 190, y: 380, s: 0.7, f: 1, t: "#8a5a34" },
    { x: 235, y: 445, s: 0.78, f: 1, t: "#5a3620" }
  ];

  const cars = [
    { x: 292, y: 150, s: 0.95 },
    { x: 310, y: 240, s: 1.0 },
    { x: 296, y: 330, s: 1.05 },
    { x: 320, y: 420, s: 1.1 }
  ];

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8fd3ff"/>
        <stop offset="100%" stop-color="#d9f1ff"/>
      </linearGradient>
      <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#7cc458"/>
        <stop offset="100%" stop-color="#4d8f30"/>
      </linearGradient>
      <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#6b6e72"/>
        <stop offset="100%" stop-color="#4a4d51"/>
      </linearGradient>
      <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stop-color="#fff9c4"/>
        <stop offset="100%" stop-color="rgba(255,249,196,0)"/>
      </radialGradient>
    </defs>
    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="450" cy="60" r="60" fill="url(#sun)"/>
    <ellipse cx="90" cy="90" rx="50" ry="18" fill="#ffffff" opacity="0.9"/>
    <ellipse cx="120" cy="80" rx="30" ry="16" fill="#ffffff" opacity="0.9"/>
    <ellipse cx="380" cy="110" rx="45" ry="15" fill="#ffffff" opacity="0.85"/>
    <rect x="0" y="180" width="512" height="332" fill="url(#grass)"/>
    <path d="M0,300 Q256,280 512,300 L512,340 Q256,320 0,340 Z" fill="#5f9e3c" opacity="0.6"/>
    <rect x="0" y="470" width="512" height="42" fill="url(#road)"/>
    <rect x="0" y="490" width="512" height="3" fill="#e8e8e8" opacity="0.5"/>
    ${bears
      .slice()
      .sort((a, b) => a.y - b.y)
      .map(b => bearSVG(b.x, b.y, b.s, b.f, b.t))
      .join("")}
    ${cars
      .slice()
      .sort((a, b) => a.y - b.y)
      .map(c => carSVG(c.x, c.y, c.s))
      .join("")}
  </svg>`;

  stage.innerHTML = svg;
}