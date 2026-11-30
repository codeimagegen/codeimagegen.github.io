async function render(stage) {
  stage.replaceChildren();
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;";
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "A pumpkin patch during autumn");
  stage.appendChild(svg);

  const pumpkin = (x, y, scale, rotation = 0, hue = 0) => `
    <g transform="translate(${x} ${y}) rotate(${rotation}) scale(${scale})" style="filter:drop-shadow(0px 5px 4px #39251666)">
      <path d="M0-47 C-11-58-22-55-29-46 C-49-51-63-31-62-5 C-62 26-37 48 0 51 C37 48 62 26 62-5 C63-31 49-51 29-46 C22-55 11-58 0-47Z" fill="url(#pumpkin${hue})"/>
      <path d="M0-47 C-12-39-17-18-16 5 C-15 26-8 44 0 51 C-24 48-40 29-42 3 C-44-23-30-44-18-47Z" fill="#79350f" opacity=".38"/>
      <path d="M0-47 C12-39 17-18 16 5 C15 26 8 44 0 51 C24 48 40 29 42 3 C44-23 30-44 18-47Z" fill="#ffb342" opacity=".36"/>
      <path d="M0-47 C-7-35-9-10-8 12 C-8 32-4 45 0 51 M0-47 C7-35 9-10 8 12 C8 32 4 45 0 51 M-28-46 C-37-27-37 17-22 40 M28-46 C37-27 37 17 22 40" fill="none" stroke="#77350f" stroke-width="3.3" opacity=".48"/>
      <path d="M-42-22 C-35-38-25-43-18-43" fill="none" stroke="#ffd174" stroke-width="3" stroke-linecap="round" opacity=".63"/>
      <path d="M-3-48 C-6-59-3-69 2-76 C6-81 13-78 12-72 C10-63 12-55 17-49 C10-45 4-45-3-48Z" fill="#52602b" stroke="#39451f" stroke-width="2"/>
      <path d="M1-73 C3-64 5-56 9-49" fill="none" stroke="#86904a" stroke-width="2" opacity=".8"/>
    </g>`;

  const leaf = (x, y, rotation, scale, color) => `
    <g transform="translate(${x} ${y}) rotate(${rotation}) scale(${scale})">
      <path d="M0 0 C-13-5-22-18-17-29 C-9-25-4-31 0-39 C6-29 15-30 19-22 C26-9 14-1 0 0Z" fill="${color}" stroke="#59401e" stroke-width="1.3"/>
      <path d="M0 0 C1-12 0-24 0-37 M0-13 L-10-22 M1-19 L11-25" fill="none" stroke="#70502a" stroke-width="1" opacity=".75"/>
    </g>`;

  const defs = `
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="#78a9ba"/><stop offset=".65" stop-color="#d9c39a"/><stop offset="1" stop-color="#f4d18e"/>
      </linearGradient>
      <linearGradient id="distantHill" x2="0" y2="1">
        <stop stop-color="#9c9a5f"/><stop offset="1" stop-color="#6e7541"/>
      </linearGradient>
      <linearGradient id="field" x2="0" y2="1">
        <stop stop-color="#b88b42"/><stop offset=".55" stop-color="#9a6932"/><stop offset="1" stop-color="#594326"/>
      </linearGradient>
      <linearGradient id="wood" x2="0" y2="1">
        <stop stop-color="#88603a"/><stop offset=".5" stop-color="#694426"/><stop offset="1" stop-color="#412c1c"/>
      </linearGradient>
      <radialGradient id="pumpkin0" cx=".32" cy=".3" r=".8">
        <stop stop-color="#ffc45b"/><stop offset=".48" stop-color="#ec851e"/><stop offset="1" stop-color="#a74412"/>
      </radialGradient>
      <radialGradient id="pumpkin1" cx=".3" cy=".28" r=".83">
        <stop stop-color="#ffd273"/><stop offset=".5" stop-color="#f19b2a"/><stop offset="1" stop-color="#b95718"/>
      </radialGradient>
      <radialGradient id="pumpkin2" cx=".32" cy=".3" r=".85">
        <stop stop-color="#f6ae45"/><stop offset=".5" stop-color="#d96a16"/><stop offset="1" stop-color="#8e3611"/>
      </radialGradient>
      <linearGradient id="cloud" x2="0" y2="1">
        <stop stop-color="#fff4dd" stop-opacity=".9"/><stop offset="1" stop-color="#e8d6bd" stop-opacity=".45"/>
      </linearGradient>
      <filter id="soft"><feGaussianBlur stdDeviation="10"/></filter>
      <pattern id="furrows" width="46" height="24" patternUnits="userSpaceOnUse" patternTransform="skewX(-24)">
        <path d="M0 2H46" stroke="#e0ad58" stroke-width="2" opacity=".18"/>
        <path d="M0 6H46" stroke="#4f3924" stroke-width="2" opacity=".16"/>
      </pattern>
    </defs>`;

  const clouds = `
    <g fill="url(#cloud)">
      <path d="M44 103c-2-12 9-21 21-18 5-15 25-18 34-5 15-5 29 5 28 18 11 1 16 8 14 15H52c-10 0-13-4-8-10Z"/>
      <path d="M318 79c1-10 11-15 20-12 5-13 22-14 29-3 14-3 24 5 22 15 10 1 14 6 12 12h-75c-9 0-12-6-8-12Z" opacity=".7"/>
    </g>
    <ellipse cx="405" cy="152" rx="78" ry="24" fill="#f3c66f" opacity=".2" filter="url(#soft)"/>`;

  const fence = `
    <g opacity=".9">
      <path d="M0 263 Q120 251 248 265 T512 257" fill="none" stroke="#4d3825" stroke-width="8"/>
      <path d="M0 279 Q120 267 248 281 T512 273" fill="none" stroke="#90643b" stroke-width="7"/>
      ${[16,78,146,218,291,364,438,500].map((x, i) => `
        <g transform="translate(${x} ${249 + (i % 3) * 2})">
          <path d="M-5 1L-4-39Q0-48 5-39L6 0Z" fill="url(#wood)"/>
          <path d="M-3-29L4-30M-3-10L4-11" stroke="#bb8a50" stroke-width="1" opacity=".6"/>
        </g>`).join("")}
    </g>`;

  const patchPlants = [];
  for (let i = 0; i < 42; i++) {
    const x = (i * 83 + 29) % 512;
    const y = 290 + ((i * 47) % 125);
    const s = 0.42 + ((i * 19) % 42) / 100;
    const colors = ["#66703a", "#7e7837", "#9a6430", "#b47c35", "#59643a"];
    patchPlants.push(leaf(x, y, (i * 37) % 90 - 45, s, colors[i % colors.length]));
  }

  const art = `
    ${defs}
    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="406" cy="151" r="42" fill="#f8d58a" opacity=".76"/>
    ${clouds}
    <path d="M0 224 Q52 193 104 211 Q155 175 205 207 Q269 180 324 207 Q390 170 438 203 Q476 185 512 202 L512 303 L0 303Z" fill="url(#distantHill)"/>
    <path d="M0 250 Q82 220 158 242 Q233 213 309 243 Q409 214 512 238 L512 322 L0 322Z" fill="#78804a"/>
    <g opacity=".72">
      <path d="M25 220v-45m0 10-18-20m18 31 20-26m-18 45-17-18m17 17 21-20" stroke="#465235" stroke-width="7" stroke-linecap="round"/>
      <path d="M475 220v-57m0 15-22-23m22 38 24-28m-23 46-22-18" stroke="#465235" stroke-width="8" stroke-linecap="round"/>
      <circle cx="18" cy="176" r="27" fill="#77804a"/><circle cx="47" cy="179" r="26" fill="#8e7940"/>
      <circle cx="469" cy="161" r="30" fill="#9a7038"/><circle cx="498" cy="177" r="25" fill="#717845"/>
    </g>
    <path d="M0 267 Q120 249 244 267 Q370 284 512 256 L512 512H0Z" fill="url(#field)"/>
    <path d="M0 267 Q120 249 244 267 Q370 284 512 256 L512 512H0Z" fill="url(#furrows)" opacity=".85"/>
    ${fence}
    <path d="M0 309Q115 279 227 304T512 286" fill="none" stroke="#e2b55f" stroke-width="2" opacity=".38"/>
    ${patchPlants.join("")}
    ${pumpkin(64, 338, .48, -8, 2)}
    ${pumpkin(144, 323, .57, 6, 0)}
    ${pumpkin(236, 344, .53, -4, 1)}
    ${pumpkin(335, 320, .61, 8, 2)}
    ${pumpkin(443, 342, .52, -9, 0)}
    ${pumpkin(90, 418, .83, 5, 1)}
    ${pumpkin(205, 402, .72, -7, 2)}
    ${pumpkin(322, 423, .94, 5, 0)}
    ${pumpkin(437, 405, .74, -4, 1)}
    ${leaf(38, 445, -32, 1.2, "#a65b28")}
    ${leaf(154, 457, 28, 1.1, "#6b7138")}
    ${leaf(269, 474, -18, 1.3, "#b3762e")}
    ${leaf(385, 466, 38, 1.15, "#758044")}
    ${leaf(477, 472, -30, 1.2, "#a65325")}
    <path d="M0 488Q110 470 225 491T512 478V512H0Z" fill="#453522" opacity=".55"/>
    <g fill="#e6bd70" opacity=".65">
      <circle cx="25" cy="487" r="2"/><circle cx="57" cy="473" r="1.5"/><circle cx="183" cy="487" r="2"/>
      <circle cx="251" cy="500" r="1.5"/><circle cx="365" cy="482" r="2"/><circle cx="490" cy="494" r="1.7"/>
    </g>
    <rect x="1" y="1" width="510" height="510" fill="none" stroke="#f4d7a2" stroke-opacity=".45" stroke-width="2"/>`;

  svg.innerHTML = art;
}