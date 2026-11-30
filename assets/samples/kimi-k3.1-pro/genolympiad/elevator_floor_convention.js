async function render(stage) {
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#222";
  stage.style.boxShadow = "0 18px 50px rgba(0,0,0,.45)";

  let seed = 7319;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  let brushing = "";
  for (let i = 0; i < 310; i++) {
    const y = 27 + random() * 458;
    const x = 33 + random() * 320;
    const length = 35 + random() * 160;
    const light = random() > 0.48;
    brushing += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}h${length.toFixed(1)}" stroke="${light ? "#ffffff" : "#20272b"}" stroke-width="${(0.25 + random() * 0.55).toFixed(2)}" opacity="${(0.025 + random() * 0.075).toFixed(3)}"/>`;
  }

  const rows = [
    [14, 15, 16],
    [10, 11, 12],
    [7, 8, 9],
    [4, 5, 6],
    [1, 2, 3]
  ];
  const xs = [156, 256, 356];
  const ys = [139, 204, 269, 334, 399];

  let buttons = "";
  rows.forEach((row, r) => {
    row.forEach((number, c) => {
      const x = xs[c];
      const y = ys[r];
      buttons += `
        <g transform="translate(${x} ${y})" aria-label="Floor ${number}">
          <ellipse cx="1" cy="5" rx="34" ry="33" fill="#050708" opacity=".38" filter="url(#softBlur)"/>
          <g filter="url(#buttonShadow)">
            <circle r="32.5" fill="url(#outerRim)" stroke="#171b1d" stroke-width="1.2"/>
            <circle r="29.4" fill="url(#chromeRim)" stroke="#eef4f4" stroke-opacity=".55" stroke-width=".7"/>
            <circle r="25.8" fill="#171b1d"/>
            <circle r="24.2" fill="url(#buttonFace)" stroke="#ffffff" stroke-opacity=".8" stroke-width=".8"/>
            <ellipse cx="-4" cy="-9" rx="17" ry="11" fill="url(#buttonGlint)" opacity=".62"/>
            <path d="M-20 12 A24 24 0 0 0 18 14" fill="none" stroke="#70777a" stroke-opacity=".25" stroke-width="1"/>
            <text x="0" y="7.7" text-anchor="middle"
                  font-family="Arial, Helvetica, sans-serif"
                  font-size="${number > 9 ? 22 : 24}" font-weight="700"
                  letter-spacing="-.7" fill="#20262a"
                  stroke="#20262a" stroke-width=".15">${number}</text>
          </g>
        </g>`;
    });
  });

  const screw = (x, y, angle) => `
    <g transform="translate(${x} ${y}) rotate(${angle})">
      <circle r="7.3" fill="#252a2d" opacity=".7"/>
      <circle cy="-.7" r="6.1" fill="url(#screwMetal)" stroke="#e3e7e7" stroke-opacity=".4" stroke-width=".6"/>
      <path d="M-3.8 0H3.8" stroke="#282d30" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M-3.5 -1H3.5" stroke="#ffffff" stroke-opacity=".3" stroke-width=".55"/>
    </g>`;

  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"
         role="img" aria-label="Close-up of a brushed stainless steel elevator panel in the United States, with fifteen numbered floor buttons and floor 13 omitted."
         style="display:block;width:100%;height:100%;font-family:Arial,Helvetica,sans-serif">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#151a1d"/>
          <stop offset=".42" stop-color="#485055"/>
          <stop offset="1" stop-color="#101416"/>
        </linearGradient>

        <linearGradient id="panelEdge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f3f6f5"/>
          <stop offset=".12" stop-color="#828a8e"/>
          <stop offset=".46" stop-color="#30363a"/>
          <stop offset=".72" stop-color="#afb6b8"/>
          <stop offset="1" stop-color="#24292c"/>
        </linearGradient>

        <linearGradient id="steel" x1="0" y1="0" x2="1" y2=".18">
          <stop offset="0" stop-color="#777e81"/>
          <stop offset=".07" stop-color="#c4c9c9"/>
          <stop offset=".19" stop-color="#a2a9aa"/>
          <stop offset=".36" stop-color="#d5d9d8"/>
          <stop offset=".52" stop-color="#b3b9ba"/>
          <stop offset=".72" stop-color="#d9dcdb"/>
          <stop offset=".9" stop-color="#989fa1"/>
          <stop offset="1" stop-color="#62696d"/>
        </linearGradient>

        <linearGradient id="steelShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff" stop-opacity=".3"/>
          <stop offset=".2" stop-color="#ffffff" stop-opacity="0"/>
          <stop offset=".72" stop-color="#1b2226" stop-opacity=".04"/>
          <stop offset="1" stop-color="#11171a" stop-opacity=".28"/>
        </linearGradient>

        <linearGradient id="reflection" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#fff" stop-opacity="0"/>
          <stop offset=".42" stop-color="#fff" stop-opacity="0"/>
          <stop offset=".51" stop-color="#fff" stop-opacity=".14"/>
          <stop offset=".6" stop-color="#fff" stop-opacity=".025"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </linearGradient>

        <linearGradient id="outerRim" x1=".18" y1="0" x2=".8" y2="1">
          <stop offset="0" stop-color="#f7ffff"/>
          <stop offset=".16" stop-color="#929a9d"/>
          <stop offset=".4" stop-color="#353b3e"/>
          <stop offset=".62" stop-color="#d9dede"/>
          <stop offset=".82" stop-color="#646c70"/>
          <stop offset="1" stop-color="#171c1f"/>
        </linearGradient>

        <linearGradient id="chromeRim" x1="0" y1="0" x2=".85" y2="1">
          <stop offset="0" stop-color="#ffffff"/>
          <stop offset=".2" stop-color="#a4abad"/>
          <stop offset=".37" stop-color="#eef2f1"/>
          <stop offset=".55" stop-color="#50585b"/>
          <stop offset=".75" stop-color="#c8cecf"/>
          <stop offset="1" stop-color="#747c7f"/>
        </linearGradient>

        <radialGradient id="buttonFace" cx="35%" cy="24%" r="82%">
          <stop offset="0" stop-color="#ffffff"/>
          <stop offset=".38" stop-color="#f2f1e9"/>
          <stop offset=".75" stop-color="#d7d7cf"/>
          <stop offset="1" stop-color="#aaaead"/>
        </radialGradient>

        <radialGradient id="buttonGlint" cx="50%" cy="0%" r="100%">
          <stop offset="0" stop-color="#ffffff" stop-opacity=".95"/>
          <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="labelPlate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#343b3e"/>
          <stop offset=".45" stop-color="#151a1d"/>
          <stop offset="1" stop-color="#070a0c"/>
        </linearGradient>

        <radialGradient id="screwMetal" cx="30%" cy="22%" r="80%">
          <stop offset="0" stop-color="#f4f7f6"/>
          <stop offset=".45" stop-color="#a3aaac"/>
          <stop offset=".8" stop-color="#596064"/>
          <stop offset="1" stop-color="#22282b"/>
        </radialGradient>

        <radialGradient id="vignette" cx="46%" cy="39%" r="72%">
          <stop offset=".45" stop-color="#000" stop-opacity="0"/>
          <stop offset=".8" stop-color="#000" stop-opacity=".16"/>
          <stop offset="1" stop-color="#000" stop-opacity=".55"/>
        </radialGradient>

        <filter id="panelShadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000" flood-opacity=".72"/>
        </filter>

        <filter id="buttonShadow" x="-45%" y="-45%" width="190%" height="200%">
          <feDropShadow dx="0" dy="2.8" stdDeviation="2.1" flood-color="#000" flood-opacity=".68"/>
        </filter>

        <filter id="softBlur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5"/>
        </filter>

        <filter id="metalNoise" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".008 .72" numOctaves="2" seed="17"/>
          <feColorMatrix type="saturate" values="0"/>
        </filter>

        <filter id="labelShadow" x="-20%" y="-30%" width="140%" height="170%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity=".65"/>
        </filter>

        <clipPath id="faceClip">
          <rect x="31" y="25" width="450" height="462" rx="17"/>
        </clipPath>
      </defs>

      <rect width="512" height="512" fill="url(#wall)"/>
      <path d="M0 38H512M0 479H512" stroke="#d8dddd" stroke-opacity=".08"/>
      <rect x="18" y="13" width="476" height="486" rx="25" fill="#090c0e" filter="url(#panelShadow)"/>
      <rect x="20" y="14" width="472" height="484" rx="24" fill="url(#panelEdge)" stroke="#e8eceb" stroke-opacity=".35"/>
      <rect x="27" y="21" width="458" height="470" rx="20" fill="#343a3d" stroke="#0d1113" stroke-width="1.5"/>
      <rect x="31" y="25" width="450" height="462" rx="17" fill="url(#steel)"/>

      <g clip-path="url(#faceClip)">
        <rect x="31" y="25" width="450" height="462" filter="url(#metalNoise)" opacity=".12" style="mix-blend-mode:soft-light"/>
        <g>${brushing}</g>
        <rect x="31" y="25" width="450" height="462" fill="url(#steelShade)"/>
        <path d="M87 25H285L405 487H205Z" fill="url(#reflection)" opacity=".7"/>
        <path d="M34 28H478" stroke="#fff" stroke-opacity=".55" stroke-width="1"/>
        <path d="M33 484H479" stroke="#161c1f" stroke-opacity=".48" stroke-width="2"/>
      </g>

      <rect x="31.7" y="25.7" width="448.6" height="460.6" rx="16.3" fill="none" stroke="#f5f7f6" stroke-opacity=".38"/>

      ${screw(51, 46, -18)}
      ${screw(461, 46, 27)}
      ${screw(51, 466, 12)}
      ${screw(461, 466, -31)}

      <g filter="url(#labelShadow)">
        <rect x="166" y="43" width="180" height="58" rx="5" fill="#555d60" stroke="#e9edec" stroke-opacity=".45" stroke-width=".8"/>
        <rect x="169" y="46" width="174" height="52" rx="3" fill="url(#labelPlate)" stroke="#050708" stroke-width="1"/>
        <path d="M172 48H340" stroke="#aab4b7" stroke-opacity=".25"/>
        <text x="256" y="72" text-anchor="middle" fill="#f2f4f2"
              font-size="18" font-weight="600" letter-spacing=".3">United States</text>
        <text x="256" y="88" text-anchor="middle" fill="#aeb8ba"
              font-size="7.8" font-weight="600" letter-spacing="2.2">FLOOR SELECTOR</text>
      </g>

      <path d="M72 115H440" stroke="#646c6f" stroke-opacity=".45" stroke-width=".7"/>
      <path d="M72 116H440" stroke="#fff" stroke-opacity=".34" stroke-width=".7"/>

      ${buttons}

      <path d="M103 438H409" stroke="#626a6d" stroke-opacity=".5" stroke-width=".65"/>
      <path d="M103 439H409" stroke="#fff" stroke-opacity=".32" stroke-width=".65"/>
      <text x="256" y="458" text-anchor="middle" fill="#4d5558"
            font-size="8.5" font-weight="700" letter-spacing="2.1">15 SERVED FLOORS</text>
      <text x="256" y="459" text-anchor="middle" fill="#f4f6f5" fill-opacity=".25"
            font-size="8.5" font-weight="700" letter-spacing="2.1">15 SERVED FLOORS</text>

      <rect width="512" height="512" fill="url(#vignette)" pointer-events="none"/>
      <path d="M29 74V38Q29 23 45 23H89" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>
    </svg>`;
}