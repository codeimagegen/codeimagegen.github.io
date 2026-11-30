async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const cube = (x, y, s, opacity = 1) => {
    const d = s * 0.35;
    return `
      <g opacity="${opacity}">
        <polygon points="${x},${y} ${x + d},${y - d} ${x + s + d},${y - d} ${x + s},${y}" fill="#ffffff" stroke="#9aa6b2" stroke-width="0.6"/>
        <polygon points="${x + s},${y} ${x + s + d},${y - d} ${x + s + d},${y + s - d} ${x + s},${y + s}" fill="#d5dde6" stroke="#9aa6b2" stroke-width="0.6"/>
        <rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#f7f9fb" stroke="#9aa6b2" stroke-width="0.6"/>
      </g>`;
  };

  // Settled undissolved salt on the bottom
  const settled = [
    [196, 398, 14], [214, 404, 12], [232, 396, 16], [254, 402, 13],
    [274, 397, 15], [296, 404, 12], [314, 398, 14], [226, 384, 10],
    [262, 382, 11], [290, 380, 9], [240, 368, 8]
  ].map(([x, y, s]) => cube(x, y, s)).join("");

  // Suspended seed crystals in the solution
  const suspended = [
    [210, 300, 8, 0.85], [262, 262, 6, 0.7], [300, 330, 7, 0.8],
    [235, 345, 5, 0.75], [282, 292, 5, 0.6], [330, 280, 6, 0.65],
    [180, 360, 6, 0.6], [250, 225, 4, 0.5]
  ].map(([x, y, s, o]) => cube(x, y, s, o)).join("");

  // Graduation marks
  let ticks = "";
  for (let i = 0; i < 9; i++) {
    const y = 170 + i * 28;
    const w = i % 2 === 0 ? 22 : 12;
    ticks += `<line x1="${362 - w}" y1="${y}" x2="362" y2="${y}" stroke="#7d8a96" stroke-width="1.5"/>`;
    if (i % 2 === 0) {
      ticks += `<text x="${344 - 14}" y="${y + 4}" font-size="10" fill="#6b7785" font-family="Arial">${(8 - i) * 50}</text>`;
    }
  }

  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#eef2f5"/>
        <stop offset="1" stop-color="#cfd7de"/>
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.05"/>
        <stop offset="0.12" stop-color="#ffffff" stop-opacity="0.55"/>
        <stop offset="0.2" stop-color="#ffffff" stop-opacity="0.1"/>
        <stop offset="0.8" stop-color="#ffffff" stop-opacity="0.08"/>
        <stop offset="0.93" stop-color="#ffffff" stop-opacity="0.45"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0.05"/>
      </linearGradient>
      <linearGradient id="liquid" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#bfe3f2" stop-opacity="0.35"/>
        <stop offset="0.5" stop-color="#e8f7fc" stop-opacity="0.25"/>
        <stop offset="1" stop-color="#9fd2e6" stop-opacity="0.4"/>
      </linearGradient>
      <linearGradient id="table" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#b9c2cb"/>
        <stop offset="1" stop-color="#8f9aa5"/>
      </linearGradient>
      <clipPath id="inside">
        <path d="M152,128 L152,400 Q152,428 180,428 L332,428 Q360,428 360,400 L360,128 Z"/>
      </clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <rect x="0" y="428" width="512" height="84" fill="url(#table)"/>
    <ellipse cx="256" cy="436" rx="150" ry="12" fill="#2b3440" opacity="0.25"/>

    <!-- Liquid -->
    <g clip-path="url(#inside)">
      <rect x="150" y="200" width="212" height="230" fill="url(#liquid)"/>
      <rect x="150" y="200" width="212" height="3" fill="#ffffff" opacity="0.5"/>
      ${suspended}
      ${settled}
      <rect x="150" y="420" width="212" height="10" fill="#ffffff" opacity="0.15"/>
    </g>

    <!-- Meniscus -->
    <ellipse cx="256" cy="200" rx="104" ry="4" fill="none" stroke="#7fb8cc" stroke-width="1.2" opacity="0.8"/>

    <!-- Graduations -->
    ${ticks}

    <!-- Glass body -->
    <path d="M150,128 L150,400 Q150,430 180,430 L332,430 Q362,430 362,400 L362,128"
          fill="none" stroke="#6f7d8a" stroke-width="3"/>
    <path d="M152,128 L152,400 Q152,428 180,428 L332,428 Q360,428 360,400 L360,128 Z"
          fill="url(#glass)"/>
    <!-- Rim and spout -->
    <path d="M150,128 L138,116 Q136,112 142,110 L150,118" fill="none" stroke="#6f7d8a" stroke-width="3"/>
    <line x1="150" y1="128" x2="362" y2="128" stroke="#6f7d8a" stroke-width="3"/>
    <ellipse cx="256" cy="128" rx="106" ry="4" fill="#e9f1f5" stroke="#6f7d8a" stroke-width="1.5" opacity="0.9"/>

    <!-- Glass reflections -->
    <path d="M166,150 L166,380" stroke="#ffffff" stroke-width="5" opacity="0.5" stroke-linecap="round"/>
    <path d="M176,410 Q180,420 196,420" stroke="#ffffff" stroke-width="3" fill="none" opacity="0.5"/>
  </svg>`;
}