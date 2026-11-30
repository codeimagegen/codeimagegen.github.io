async function render(stage) {
  const svgNS = "http://www.w3.org/2000/svg";
  stage.replaceChildren();
  stage.style.cssText += ";display:block;position:relative;overflow:hidden;width:512px;height:512px;";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Two purple lions with two acoustic guitars");
  stage.appendChild(svg);

  const curls = (seed) => {
    const points = [];
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2 + seed;
      const r = 72 + 5 * Math.sin(i * 2.2 + seed);
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r * 1.13;
      const radius = 12 + 3 * (0.5 + 0.5 * Math.sin(i * 1.7 + seed));
      points.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius.toFixed(1)}" fill="url(#mane)" stroke="#54236f" stroke-width="2.2"/>
        <path d="M ${(x - radius * .56).toFixed(1)} ${(y - radius * .34).toFixed(1)} q ${(-radius * .12).toFixed(1)} ${(-radius * .48).toFixed(1)} ${(radius * .42).toFixed(1)} ${(-radius * .36).toFixed(1)}" fill="none" stroke="#d18bdf" stroke-opacity=".48" stroke-width="2" stroke-linecap="round"/>`);
    }
    return points.join("");
  };

  const lion = (x, y, seed, scale) => `
    <g transform="translate(${x} ${y}) scale(${scale})" filter="url(#shadow)">
      <path d="M-64 62 Q-106 93-99 161 Q-85 191-20 192 L73 192 Q111 165 91 101 Q77 73 58 60Z" fill="url(#body)" stroke="#54236f" stroke-width="3"/>
      <path d="M-65 109 Q0 87 67 108 L79 183 Q15 200-78 181Z" fill="#813f98" opacity=".62"/>
      <ellipse cx="0" cy="2" rx="83" ry="102" fill="url(#mane)" stroke="#54236f" stroke-width="3"/>
      ${curls(seed)}
      <path d="M-53-46 Q-41-78-22-70 Q-7-65-13-42 M53-46Q41-78 22-70Q7-65 13-42" fill="#9c5eaf" stroke="#54236f" stroke-width="4"/>
      <path d="M-43-46 Q-40-19-36 1 Q-32 39-8 57 Q0 64 8 57 Q32 39 36 1 Q40-19 43-46 Q22-66 0-63 Q-22-66-43-46Z" fill="url(#face)" stroke="#6b3a56" stroke-width="2.5"/>
      <path d="M-39-21 Q-19-38-3-22 Q-1-11-5-2 Q-23-5-39-13Z" fill="#8d5c4d" opacity=".75"/>
      <path d="M39-21 Q19-38 3-22 Q1-11 5-2 Q23-5 39-13Z" fill="#8d5c4d" opacity=".75"/>
      <path d="M-34-21 Q-19-30-7-21 M34-21 Q19-30 7-21" fill="none" stroke="#4b3038" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="-20" cy="-17" rx="9" ry="5.5" fill="#f2d9a6"/>
      <ellipse cx="20" cy="-17" rx="9" ry="5.5" fill="#f2d9a6"/>
      <ellipse cx="-20" cy="-17" rx="2.7" ry="5" fill="#29202a"/>
      <ellipse cx="20" cy="-17" rx="2.7" ry="5" fill="#29202a"/>
      <circle cx="-21" cy="-19" r="1.5" fill="#fff2d4"/>
      <circle cx="19" cy="-19" r="1.5" fill="#fff2d4"/>
      <path d="M-5-1 Q0-5 5-1 L9 7 Q0 14-9 7Z" fill="#49303b"/>
      <path d="M0 12 Q-1 23-13 25 M0 12 Q1 23 13 25" fill="none" stroke="#55333d" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M-13 25 Q0 34 13 25 Q10 44 0 44 Q-10 44-13 25Z" fill="#f1d4a0" stroke="#815267" stroke-width="1.5"/>
      <path d="M-29 4 Q-51 9-53 27 Q-42 42-15 35 M29 4 Q51 9 53 27 Q42 42 15 35" fill="#d8b18a" stroke="#76505a" stroke-width="2"/>
      <g fill="#65434a" opacity=".8">
        <circle cx="-36" cy="19" r="1.3"/><circle cx="-29" cy="24" r="1.3"/><circle cx="-40" cy="29" r="1.3"/>
        <circle cx="36" cy="19" r="1.3"/><circle cx="29" cy="24" r="1.3"/><circle cx="40" cy="29" r="1.3"/>
      </g>
      <path d="M-10 53 Q-24 67-32 81 M10 53 Q24 67 32 81 M-4 58Q-10 74-11 89 M4 58Q10 74 11 89" fill="none" stroke="#e0a5e9" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>
      <path d="M-48 104 Q-17 122 0 116 Q17 122 48 104" fill="none" stroke="#d79ae0" stroke-opacity=".45" stroke-width="3"/>
    </g>`;

  const guitar = (x, y, angle, shade) => `
    <g transform="translate(${x} ${y}) rotate(${angle})" filter="url(#shadow)">
      <path d="M-10-39 L-10-180 Q-10-185-5-185 L5-185 Q10-185 10-180 L10-39
        Q18-34 24-26 Q31-15 30 0 Q29 15 39 27 Q49 42 41 62 Q34 82 15 85
        Q0 89-15 85 Q-34 82-41 62 Q-49 42-39 27 Q-29 15-30 0 Q-31-15-24-26 Q-18-34-10-39Z"
        fill="${shade}" stroke="#422b30" stroke-width="3"/>
      <path d="M-5-179 L5-179 L5 47 L-5 47Z" fill="#dbb47b" stroke="#76513d" stroke-width="1"/>
      <path d="M-10-177 L10-177 L10-161 Q10-157 14-154 L17-148 L14-139 L10-136 L-10-136 L-14-139 L-17-148 L-14-154 Q-10-157-10-161Z"
        fill="${shade}" stroke="#422b30" stroke-width="2"/>
      <path d="M-8-176 L8-176 L8-140 L-8-140Z" fill="#d7ad71"/>
      <path d="M-13-150 L13-150 M-11-143 L11-143" stroke="#392a2c" stroke-width="2"/>
      <path d="M-8-126 L8-126 M-8-115 L8-115 M-8-104 L8-104 M-8-93 L8-93 M-8-82 L8-82 M-8-71 L8-71 M-8-60 L8-60 M-8-49 L8-49"
        stroke="#6e4c3a" stroke-width="1"/>
      <ellipse cx="0" cy="12" rx="14" ry="17" fill="#38252a" stroke="#e0be85" stroke-width="3"/>
      <ellipse cx="0" cy="12" rx="9" ry="11" fill="#1e171b"/>
      <path d="M-22 48 Q0 53 22 48 L22 53 Q0 58-22 53Z" fill="#5a352d" stroke="#e4c083" stroke-width="1.5"/>
      <g stroke="#f4e2bc" stroke-width=".8" opacity=".9">
        <path d="M-7-177L-7 52"/><path d="M-2-177L-2 52"/><path d="M3-177L3 52"/><path d="M8-177L8 52"/>
      </g>
      <path d="M-31 30 Q-43 49-30 68 Q-20 79-8 80" fill="none" stroke="#f1c78d" stroke-opacity=".55" stroke-width="2"/>
      <circle cx="-12" cy="-148" r="1.7" fill="#e9d2a5"/><circle cx="12" cy="-148" r="1.7" fill="#e9d2a5"/>
    </g>`;

  svg.innerHTML = `
    <defs>
      <linearGradient id="bg" x2="0" y2="1"><stop stop-color="#f5e8d6"/><stop offset=".72" stop-color="#dfc5a5"/><stop offset="1" stop-color="#ad886b"/></linearGradient>
      <radialGradient id="glow"><stop stop-color="#fff7e7" stop-opacity=".95"/><stop offset="1" stop-color="#e7cda9" stop-opacity="0"/></radialGradient>
      <linearGradient id="mane" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#c17ad0"/><stop offset=".38" stop-color="#8b49a6"/><stop offset=".72" stop-color="#642c84"/><stop offset="1" stop-color="#401c62"/></linearGradient>
      <linearGradient id="body" x2="0" y2="1"><stop stop-color="#814193"/><stop offset="1" stop-color="#492265"/></linearGradient>
      <linearGradient id="face" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f0c59a"/><stop offset=".56" stop-color="#d99c7b"/><stop offset="1" stop-color="#aa6b70"/></linearGradient>
      <linearGradient id="guitar1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d99d51"/><stop offset=".45" stop-color="#9d4c2d"/><stop offset="1" stop-color="#552b28"/></linearGradient>
      <linearGradient id="guitar2" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e0bd78"/><stop offset=".5" stop-color="#a66c3e"/><stop offset="1" stop-color="#633b2e"/></linearGradient>
      <filter id="shadow" x="-30%" y="-25%" width="160%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur"/><feOffset dy="4" result="off"/><feComponentTransfer><feFuncA type="linear" slope=".28"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="256" cy="166" rx="245" ry="190" fill="url(#glow)"/>
    <path d="M0 348 Q72 318 142 347 T278 341 T412 344 T512 329 L512 512 L0 512Z" fill="#92745f" opacity=".18"/>
    <path d="M0 461 Q134 444 256 458 T512 446 L512 512 L0 512Z" fill="#5e493f" opacity=".16"/>
    <ellipse cx="155" cy="354" rx="104" ry="18" fill="#583d3c" opacity=".17"/>
    <ellipse cx="357" cy="354" rx="104" ry="18" fill="#583d3c" opacity=".17"/>
    ${lion(153, 174, .1, 1)}
    ${lion(359, 174, .42, .98)}
    ${guitar(139, 421, -12, "url(#guitar1)")}
    ${guitar(373, 421, 12, "url(#guitar2)")}
    <path d="M0 490 Q130 478 256 489 T512 482" fill="none" stroke="#ead6b8" stroke-opacity=".35" stroke-width="2"/>
  `;
}