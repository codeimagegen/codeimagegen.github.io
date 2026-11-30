async function render(stage) {
  stage.innerHTML = "";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Seven bears to the left of four pink cars");
  svg.style.display = "block";
  svg.style.width = "100%";
  svg.style.height = "100%";

  const bears = [
    [38, 63, "#9a6240"], [101, 63, "#805137"], [164, 63, "#aa734e"],
    [12, 247, "#805137"], [68, 247, "#a56d47"], [124, 247, "#8e593b"], [180, 247, "#ad7651"]
  ];

  function bear(x, y, color, index) {
    const belly = index % 2 ? "#c99b72" : "#d0a17a";
    return `
      <g transform="translate(${x} ${y}) scale(.82)">
        <ellipse cx="32" cy="130" rx="27" ry="5" fill="#59483b" opacity=".15"/>
        <g stroke="#63412e" stroke-width="1.3" stroke-linejoin="round">
          <path d="M17 95 Q12 108 15 122 Q16 130 25 130 Q32 129 30 121 L29 99Z" fill="${color}"/>
          <path d="M36 98 L35 121 Q34 130 43 130 Q51 130 50 122 L48 94Z" fill="${color}"/>
          <ellipse cx="21" cy="127" rx="9" ry="4.7" fill="${belly}"/>
          <ellipse cx="43" cy="127" rx="9" ry="4.7" fill="${belly}"/>
          <path d="M17 52 Q10 55 9 68 L7 84 Q7 91 13 92 Q18 92 20 85 L25 70Z" fill="${color}"/>
          <path d="M47 52 Q54 55 56 68 L58 83 Q59 91 53 92 Q48 92 46 85 L40 70Z" fill="${color}"/>
          <ellipse cx="13" cy="89" rx="6" ry="7" fill="${color}"/>
          <ellipse cx="53" cy="89" rx="6" ry="7" fill="${color}"/>
          <path d="M17 47 Q11 53 13 71 Q14 91 18 99 Q23 108 32 108 Q43 108 48 99 Q53 89 51 69 Q51 53 46 47Z" fill="url(#fur${index})"/>
          <ellipse cx="32" cy="76" rx="12" ry="19" fill="${belly}" stroke="none" opacity=".8"/>
          <circle cx="19" cy="20" r="9" fill="${color}"/>
          <circle cx="45" cy="20" r="9" fill="${color}"/>
          <circle cx="19" cy="20" r="4.3" fill="#d39b7a" stroke="none"/>
          <circle cx="45" cy="20" r="4.3" fill="#d39b7a" stroke="none"/>
          <path d="M14 30 Q15 12 32 11 Q49 12 50 30 Q51 47 42 54 Q37 58 32 58 Q26 58 21 54 Q13 47 14 30Z" fill="url(#fur${index})"/>
          <ellipse cx="32" cy="39" rx="12" ry="9" fill="${belly}"/>
          <ellipse cx="32" cy="35" rx="4.5" ry="3.1" fill="#34231d" stroke="none"/>
          <path d="M29 41 Q32 44 35 41" fill="none" stroke="#56382b" stroke-width="1.4"/>
          <circle cx="24" cy="30" r="1.5" fill="#241a16" stroke="none"/>
          <circle cx="40" cy="30" r="1.5" fill="#241a16" stroke="none"/>
          <path d="M22 28 Q24 26 27 28 M37 28 Q40 26 42 28" fill="none" stroke="#503528" stroke-width="1"/>
          <path d="M10 90 l2 2 M14 92 l2 1 M51 92 l2-2 M48 93 l2-1" fill="none" stroke="#ead2bc" stroke-width="1"/>
        </g>
        <path d="M23 59 Q31 64 41 59" fill="none" stroke="#f2d8c1" stroke-width="1" opacity=".55"/>
      </g>`;
  }

  function car(x, y, index) {
    const shades = [
      ["#f58cab", "#d94f78"],
      ["#f7a0b7", "#dc5f83"],
      ["#ee7f9f", "#cf426e"],
      ["#f6a9bd", "#d95b80"]
    ][index];
    return `
      <g transform="translate(${x} ${y})">
        <ellipse cx="48" cy="59" rx="45" ry="5" fill="#51443e" opacity=".16"/>
        <path d="M14 35 L21 21 Q24 15 32 14 L62 14 Q69 15 74 22 L83 35 Q91 37 92 44 L91 51 Q90 55 85 55 L9 55 Q4 54 4 49 L4 43 Q5 37 14 35Z"
          fill="url(#carPaint${index})" stroke="#a83f61" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M25 22 Q27 18 33 18 L44 18 L44 33 L17 33Z" fill="#b9dce7" stroke="#b64b6a" stroke-width="1.2"/>
        <path d="M48 18 L61 18 Q66 19 69 24 L76 33 L48 33Z" fill="#b9dce7" stroke="#b64b6a" stroke-width="1.2"/>
        <path d="M47 18 L47 34" stroke="#a83f61" stroke-width="1.4"/>
        <path d="M8 41 Q13 39 17 41 L17 46 L7 46Z" fill="#fff0ba" stroke="#bd526c" stroke-width="1"/>
        <path d="M80 41 L89 41 L89 46 L80 46Z" fill="#fff0ba" stroke="#bd526c" stroke-width="1"/>
        <path d="M20 37 Q47 40 77 37" fill="none" stroke="#ffc0d0" stroke-width="2" opacity=".8"/>
        <circle cx="23" cy="51" r="8" fill="#382d2a"/>
        <circle cx="23" cy="51" r="4" fill="#bfc1c3"/>
        <circle cx="74" cy="51" r="8" fill="#382d2a"/>
        <circle cx="74" cy="51" r="4" fill="#bfc1c3"/>
        <path d="M10 47 L16 47 M82 47 L88 47" stroke="#fff4df" stroke-width="1.5"/>
      </g>`;
  }

  svg.innerHTML = `
    <defs>
      <linearGradient id="backdrop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e9f3f5"/>
        <stop offset=".72" stop-color="#f8f5ed"/>
        <stop offset="1" stop-color="#e6e3d5"/>
      </linearGradient>
      <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#d8dfcd"/>
        <stop offset="1" stop-color="#c7d0b9"/>
      </linearGradient>
      ${bears.map((_, i) => `
        <linearGradient id="fur${i}" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="${bears[i][2]}"/>
          <stop offset=".52" stop-color="${bears[i][2]}"/>
          <stop offset="1" stop-color="#68452f"/>
        </linearGradient>`).join("")}
      ${[0, 1, 2, 3].map(i => `
        <linearGradient id="carPaint${i}" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="${[["#f58cab","#d94f78"],["#f7a0b7","#dc5f83"],["#ee7f9f","#cf426e"],["#f6a9bd","#d95b80"]][i][0]}"/>
          <stop offset=".55" stop-color="${[["#f58cab","#d94f78"],["#f7a0b7","#dc5f83"],["#ee7f9f","#cf426e"],["#f6a9bd","#d95b80"]][i][0]}"/>
          <stop offset="1" stop-color="${[["#f58cab","#d94f78"],["#f7a0b7","#dc5f83"],["#ee7f9f","#cf426e"],["#f6a9bd","#d95b80"]][i][1]}"/>
        </linearGradient>`).join("")}
    </defs>
    <rect width="512" height="512" fill="url(#backdrop)"/>
    <circle cx="445" cy="65" r="29" fill="#fffdf5" opacity=".7"/>
    <path d="M0 390 Q120 379 240 390 T512 387 L512 512 L0 512Z" fill="url(#ground)"/>
    <path d="M0 391 Q120 380 240 391 T512 388" fill="none" stroke="#bdc9b2" stroke-width="2"/>
    <g opacity=".18" fill="#8c9d82">
      <path d="M25 414h5v-12h-5zm-5-12 7-9 7 9z"/>
      <path d="M478 419h4v-11h-4zm-4-11 6-8 6 8z"/>
    </g>
    ${bears.map(([x, y, color], i) => bear(x, y, color, i)).join("")}
    ${car(291, 104, 0)}
    ${car(405, 104, 1)}
    ${car(291, 277, 2)}
    ${car(405, 277, 3)}
  `;

  stage.appendChild(svg);
}