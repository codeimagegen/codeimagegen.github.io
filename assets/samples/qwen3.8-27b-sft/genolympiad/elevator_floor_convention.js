async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#24282b;";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.style.display = "block";

  svg.innerHTML = `
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#4f5453"/>
        <stop offset=".08" stop-color="#747774"/>
        <stop offset=".16" stop-color="#565b59"/>
        <stop offset=".84" stop-color="#5c625f"/>
        <stop offset=".93" stop-color="#393e3d"/>
        <stop offset="1" stop-color="#222627"/>
      </linearGradient>
      <linearGradient id="metal" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#303437"/>
        <stop offset=".06" stop-color="#898c89"/>
        <stop offset=".17" stop-color="#555b59"/>
        <stop offset=".49" stop-color="#2e3335"/>
        <stop offset=".75" stop-color="#515655"/>
        <stop offset=".94" stop-color="#181c1e"/>
        <stop offset="1" stop-color="#080a0b"/>
      </linearGradient>
      <linearGradient id="bezel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#a8aaa4"/>
        <stop offset=".12" stop-color="#505554"/>
        <stop offset=".5" stop-color="#252a2c"/>
        <stop offset=".86" stop-color="#747874"/>
        <stop offset="1" stop-color="#171b1d"/>
      </linearGradient>
      <radialGradient id="button" cx="38%" cy="30%" r="75%">
        <stop offset="0" stop-color="#faf9ec"/>
        <stop offset=".35" stop-color="#d7d4c5"/>
        <stop offset=".72" stop-color="#a5a295"/>
        <stop offset="1" stop-color="#565852"/>
      </radialGradient>
      <radialGradient id="buttonLit" cx="38%" cy="30%" r="75%">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".35" stop-color="#eee9c4"/>
        <stop offset=".7" stop-color="#b5ae72"/>
        <stop offset="1" stop-color="#5a5941"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-20%" width="160%" height="150%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="5"/>
        <feOffset dx="2" dy="6" result="off"/>
        <feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="smallShadow">
        <feGaussianBlur in="SourceAlpha" stdDeviation="1.8"/>
        <feOffset dx="1" dy="2" result="off"/>
        <feComponentTransfer><feFuncA type="linear" slope=".7"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="grain">
        <feTurbulence baseFrequency=".9" numOctaves="2" seed="8" type="fractalNoise" result="n"/>
        <feColorMatrix in="n" type="saturate" values="0"/>
        <feComponentTransfer><feFuncA type="table" tableValues="0 .09"/></feComponentTransfer>
        <feBlend in="SourceGraphic" mode="multiply"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#wall)"/>
    <path d="M0 17H72V512H0ZM447 0H512V512H447Z" fill="#171b1c" opacity=".55"/>
    <path d="M72 0H84V512H72ZM429 0H440V512H429Z" fill="#15191a" opacity=".75"/>
    <path d="M7 28H68M7 73H68M7 119H68M443 46H503M443 92H503M443 138H503" stroke="#858984" opacity=".14" stroke-width="1"/>
    <path d="M0 120H512M0 389H512" stroke="#252a2a" stroke-width="2" opacity=".65"/>

    <g filter="url(#shadow)">
      <rect x="82" y="25" width="348" height="465" rx="9" fill="#0a0d0e"/>
      <rect x="87" y="29" width="338" height="457" rx="7" fill="url(#metal)" stroke="#a3a49d" stroke-opacity=".38"/>
      <rect x="96" y="39" width="320" height="437" rx="5" fill="#292e30" stroke="#07090a" stroke-width="4"/>
      <rect x="104" y="47" width="304" height="420" rx="3" fill="#333839" stroke="#73766f" stroke-opacity=".22"/>
      <path d="M111 51H399" stroke="#d0cec0" stroke-opacity=".18"/>
      <path d="M108 462H404" stroke="#050707" stroke-width="4" opacity=".8"/>
    </g>

    <g text-anchor="middle" fill="#d2d0c5">
      <text x="256" y="72" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="bold" letter-spacing="3">UNITED STATES</text>
      <text x="256" y="89" font-family="Arial,Helvetica,sans-serif" font-size="8" letter-spacing="2.1" fill="#aaa99f">PASSENGER LIFT</text>
      <rect x="173" y="99" width="166" height="1" fill="#88897f" opacity=".55"/>
    </g>

    <g id="buttons"></g>

    <g opacity=".8">
      <rect x="111" y="469" width="60" height="3" rx="1.5" fill="#15191a"/>
      <rect x="341" y="469" width="60" height="3" rx="1.5" fill="#15191a"/>
      <circle cx="120" cy="470.5" r="1.3" fill="#c3b980"/>
      <circle cx="392" cy="470.5" r="1.3" fill="#c3b980"/>
    </g>
    <rect x="0" y="0" width="512" height="512" fill="none" filter="url(#grain)" pointer-events="none"/>
  `;

  stage.appendChild(svg);

  const buttons = svg.querySelector("#buttons");
  const floors = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
  const top = 111;
  const step = 25.6;
  const cx = 256;
  const r = 10.15;

  floors.forEach((floor, i) => {
    const y = top + i * step;
    const g = document.createElementNS(svgNS, "g");

    g.innerHTML = `
      <ellipse cx="${cx + 1}" cy="${y + 3.2}" rx="${r + 2.1}" ry="${r + 2.3}" fill="#060809" opacity=".82"/>
      <circle cx="${cx}" cy="${y}" r="${r + 2.1}" fill="url(#bezel)" filter="url(#smallShadow)"/>
      <circle cx="${cx}" cy="${y - .2}" r="${r}" fill="${i === 1 || i === 8 ? "url(#buttonLit)" : "url(#button)"}" stroke="#161a1a" stroke-width=".6"/>
      <ellipse cx="${cx - 3.2}" cy="${y - 3.3}" rx="4.5" ry="2.5" fill="#fff" opacity=".32"/>
      <text x="${cx}" y="${y + 4.15}" text-anchor="middle"
        font-family="Arial, Helvetica, sans-serif" font-size="10.2" font-weight="700"
        fill="#202425" stroke="#202425" stroke-width=".18">${floor}</text>
    `;
    buttons.appendChild(g);
  });
}