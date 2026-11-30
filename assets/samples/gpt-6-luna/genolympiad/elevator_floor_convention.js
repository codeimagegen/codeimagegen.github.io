async function render(stage) {
  stage.replaceChildren();
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#ddd;";
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Elevator button panel for floors 1 through 16, omitting floor 13, in the United States.");
  svg.innerHTML = `
    <defs>
      <linearGradient id="wall" x2="1" y2="1">
        <stop stop-color="#d7d2c9"/><stop offset=".48" stop-color="#bdb8af"/><stop offset="1" stop-color="#e3dfd7"/>
      </linearGradient>
      <linearGradient id="steel" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#71777a"/><stop offset=".08" stop-color="#d5d8d7"/><stop offset=".23" stop-color="#aeb3b3"/>
        <stop offset=".5" stop-color="#e5e7e5"/><stop offset=".78" stop-color="#a8adae"/><stop offset=".94" stop-color="#d5d8d7"/><stop offset="1" stop-color="#646a6d"/>
      </linearGradient>
      <linearGradient id="button" x1="0" y1="0" x2=".2" y2="1">
        <stop stop-color="#ffffff"/><stop offset=".45" stop-color="#e8e9e7"/><stop offset="1" stop-color="#b7bcbd"/>
      </linearGradient>
      <linearGradient id="buttonRim" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#f7f8f7"/><stop offset=".5" stop-color="#7e8587"/><stop offset="1" stop-color="#e7e9e8"/>
      </linearGradient>
      <filter id="panelShadow" x="-30%" y="-10%" width="160%" height="125%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="8"/>
        <feOffset dy="5"/>
        <feComponentTransfer><feFuncA type="linear" slope=".38"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="2" seed="8"/>
        <feColorMatrix values="0 0 0 0 .55 0 0 0 0 .55 0 0 0 0 .55 0 0 0 .09 0"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#wall)"/>
    <path d="M0 0h512v20H0z" fill="#eeeae3" opacity=".38"/>
    <path d="M22 0v512M487 0v512" stroke="#918c83" stroke-opacity=".15" stroke-width="2"/>
    <rect x="28" y="0" width="456" height="512" fill="#fff" opacity=".035"/>
    <rect x="0" y="0" width="512" height="512" filter="url(#grain)" opacity=".28"/>

    <g filter="url(#panelShadow)">
      <rect x="153" y="12" width="206" height="488" rx="8" fill="#555b5e"/>
      <rect x="157" y="14" width="198" height="482" rx="6" fill="url(#steel)" stroke="#f1f2ef" stroke-opacity=".75"/>
      <rect x="163" y="20" width="186" height="470" rx="4" fill="#9da2a2" opacity=".19"/>
      <path d="M162 22v465" stroke="#fff" stroke-opacity=".48"/>
      <path d="M349 22v465" stroke="#565c5e" stroke-opacity=".42"/>

      <circle cx="170" cy="29" r="3.3" fill="#747a7b"/><path d="M168 29h4" stroke="#d9dcda" stroke-width=".8"/>
      <circle cx="342" cy="29" r="3.3" fill="#747a7b"/><path d="M340 29h4" stroke="#d9dcda" stroke-width=".8"/>
      <circle cx="170" cy="481" r="3.3" fill="#747a7b"/><path d="M168 481h4" stroke="#d9dcda" stroke-width=".8"/>
      <circle cx="342" cy="481" r="3.3" fill="#747a7b"/><path d="M340 481h4" stroke="#d9dcda" stroke-width=".8"/>

      <text x="256" y="48" text-anchor="middle" font-family="Arial, Helvetica, sans-serif"
        font-size="11" font-weight="700" letter-spacing="2.2" fill="#42484a">UNITED STATES</text>
      <path d="M205 57h102" stroke="#727879" stroke-opacity=".7"/>
      <path d="M210 58h92" stroke="#f6f7f5" stroke-opacity=".65"/>

      ${Array.from({ length: 15 }, (_, i) => {
        const floor = i < 12 ? i + 1 : i + 2;
        const cy = 445 - i * 25.4;
        return `
          <g>
            <ellipse cx="256" cy="${cy + 1.2}" rx="13.2" ry="12.8" fill="#62696b" opacity=".48"/>
            <circle cx="256" cy="${cy}" r="12.2" fill="url(#buttonRim)" stroke="#62696b" stroke-width=".65"/>
            <circle cx="256" cy="${cy}" r="9.7" fill="url(#button)" stroke="#f9faf8" stroke-width=".6"/>
            <path d="M249 ${cy - 5.5}a9 9 0 0 1 13 0" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.1"/>
            <text x="256" y="${cy + 3.8}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif"
              font-size="11.2" font-weight="700" fill="#303638">${floor}</text>
          </g>`;
      }).join("")}
    </g>
  `;
  stage.appendChild(svg);
}