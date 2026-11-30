async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    position: "relative",
    background: "#f7efe7",
    fontFamily: "sans-serif"
  });

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute("aria-label", "Seven teddy bears with four pink cars to their right");

  const bear = (x, y, scale, rotation, colors, accessory) => `
    <g transform="translate(${x} ${y}) rotate(${rotation} 38 48) scale(${scale})">
      <ellipse cx="39" cy="91" rx="31" ry="6" fill="#5e4635" opacity=".16"/>
      <g filter="url(#softShadow)">
        <ellipse cx="15" cy="29" rx="13" ry="15" fill="${colors.dark}"/>
        <ellipse cx="63" cy="29" rx="13" ry="15" fill="${colors.dark}"/>
        <ellipse cx="15" cy="29" rx="7.5" ry="8.5" fill="${colors.inner}"/>
        <ellipse cx="63" cy="29" rx="7.5" ry="8.5" fill="${colors.inner}"/>

        <ellipse cx="17" cy="69" rx="10" ry="23" transform="rotate(18 17 69)"
                 fill="url(#bearBody-${colors.id})"/>
        <ellipse cx="61" cy="69" rx="10" ry="23" transform="rotate(-18 61 69)"
                 fill="url(#bearBody-${colors.id})"/>

        <ellipse cx="39" cy="70" rx="25" ry="28" fill="url(#bearBody-${colors.id})"/>
        <ellipse cx="29" cy="89" rx="13" ry="10" transform="rotate(-8 29 89)"
                 fill="${colors.dark}"/>
        <ellipse cx="51" cy="89" rx="13" ry="10" transform="rotate(8 51 89)"
                 fill="${colors.dark}"/>
        <ellipse cx="29" cy="89" rx="8" ry="5.5" fill="${colors.paw}"/>
        <ellipse cx="51" cy="89" rx="8" ry="5.5" fill="${colors.paw}"/>

        <circle cx="39" cy="36" r="27" fill="url(#bearHead-${colors.id})"/>
        <path d="M17 37c2-16 12-25 25-27 11 1 19 7 23 17-9-8-18-10-29-8-9 1-15 7-19 18z"
              fill="#fff" opacity=".12"/>

        <ellipse cx="39" cy="47" rx="15.5" ry="12.5" fill="${colors.muzzle}"/>
        <circle cx="29.5" cy="34" r="3.2" fill="#241a17"/>
        <circle cx="49.5" cy="34" r="3.2" fill="#241a17"/>
        <circle cx="28.5" cy="33" r="1" fill="#fff" opacity=".9"/>
        <circle cx="48.5" cy="33" r="1" fill="#fff" opacity=".9"/>
        <path d="M34 43q5-5 10 0q-1 6-5 6t-5-6z" fill="#3b2722"/>
        <path d="M39 49v4m0 0q-5 5-9 1m9-1q5 5 9 1"
              fill="none" stroke="#5b3931" stroke-width="1.5" stroke-linecap="round"/>

        <ellipse cx="39" cy="70" rx="13" ry="16" fill="${colors.muzzle}" opacity=".54"/>
        ${accessory}
      </g>
    </g>`;

  const car = (x, y, scale, color, dark, roof, accent, number) => `
    <g transform="translate(${x} ${y}) scale(${scale})">
      <ellipse cx="62" cy="70" rx="57" ry="7" fill="#503d49" opacity=".18"/>
      <g filter="url(#carShadow)">
        <path d="M8 49
                 Q10 39 22 36
                 L31 33
                 Q38 16 54 13
                 L79 13
                 Q94 17 103 34
                 L112 37
                 Q119 39 120 48
                 L119 58
                 Q117 63 110 63
                 L10 63
                 Q4 60 5 53Z"
              fill="url(#carPaint-${number})" stroke="${dark}" stroke-width="1.5"/>

        <path d="M38 33q7-15 18-16h10v16z" fill="url(#windowBlue)" stroke="${dark}" stroke-width="1"/>
        <path d="M70 17h8q11 3 19 16H70z" fill="url(#windowBlue)" stroke="${dark}" stroke-width="1"/>
        <path d="M70 17v16" stroke="${dark}" stroke-width="1.2"/>
        <path d="M39 35h60" stroke="#fff" stroke-width="1.5" opacity=".35"/>

        <path d="M13 43q45-8 96-2" fill="none" stroke="#fff" stroke-width="3" opacity=".2"/>
        <path d="M8 52h112v8q-2 4-8 4H12q-7-1-7-7z" fill="${dark}" opacity=".2"/>
        <rect x="11" y="46" width="10" height="7" rx="2" fill="#ffe4a8"/>
        <path d="M110 44h8v9h-9q-3-5 1-9z" fill="#f14272"/>
        <rect x="76" y="39" width="11" height="2.5" rx="1.2" fill="${accent}"/>
        <rect x="86" y="54" width="23" height="3" rx="1.5" fill="#fff" opacity=".3"/>

        <circle cx="31" cy="62" r="12.5" fill="#302d35"/>
        <circle cx="31" cy="62" r="7" fill="#b8b6bd"/>
        <circle cx="31" cy="62" r="3" fill="#676570"/>
        <path d="M31 55v14M24 62h14" stroke="#e8e7eb" stroke-width="1.3"/>

        <circle cx="94" cy="62" r="12.5" fill="#302d35"/>
        <circle cx="94" cy="62" r="7" fill="#b8b6bd"/>
        <circle cx="94" cy="62" r="3" fill="#676570"/>
        <path d="M94 55v14M87 62h14" stroke="#e8e7eb" stroke-width="1.3"/>

        <path d="M48 14q16-5 31 0" stroke="${roof}" stroke-width="2" opacity=".7"/>
        <ellipse cx="27" cy="41" rx="15" ry="3" fill="#fff" opacity=".16"/>
      </g>
    </g>`;

  const bearColors = [
    { id: 1, dark: "#9b5f37", inner: "#d6a07d", paw: "#c78c67", muzzle: "#e7bd92", light: "#c98754" },
    { id: 2, dark: "#a46a43", inner: "#dcb18c", paw: "#cf9c74", muzzle: "#ebc8a1", light: "#d29260" },
    { id: 3, dark: "#74462f", inner: "#b97c5c", paw: "#aa7356", muzzle: "#d7a985", light: "#9b6040" },
    { id: 4, dark: "#b17a50", inner: "#e2b895", paw: "#d3a17d", muzzle: "#efd0ac", light: "#d69b6b" },
    { id: 5, dark: "#865134", inner: "#c68e68", paw: "#bc805f", muzzle: "#dfb28c", light: "#ad7048" },
    { id: 6, dark: "#a96941", inner: "#dfa985", paw: "#cf946e", muzzle: "#eec49f", light: "#cf895a" },
    { id: 7, dark: "#795039", inner: "#bc886a", paw: "#ac7659", muzzle: "#d9ad8d", light: "#9d694b" }
  ];

  const gradients = bearColors.map(c => `
    <linearGradient id="bearBody-${c.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c.light}"/>
      <stop offset=".48" stop-color="${c.dark}"/>
      <stop offset="1" stop-color="${c.dark}" stop-opacity=".88"/>
    </linearGradient>
    <radialGradient id="bearHead-${c.id}" cx=".36" cy=".25" r=".8">
      <stop offset="0" stop-color="${c.light}"/>
      <stop offset=".72" stop-color="${c.dark}"/>
      <stop offset="1" stop-color="${c.dark}" stop-opacity=".9"/>
    </radialGradient>`).join("");

  svg.innerHTML = `
    <defs>
      <linearGradient id="background" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fffaf5"/>
        <stop offset=".68" stop-color="#f8ece4"/>
        <stop offset="1" stop-color="#e8d5c8"/>
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e5d0c0"/>
        <stop offset="1" stop-color="#ceb6a5"/>
      </linearGradient>
      <linearGradient id="windowBlue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e8f7ff"/>
        <stop offset=".45" stop-color="#a8cedd"/>
        <stop offset="1" stop-color="#637f91"/>
      </linearGradient>
      ${gradients}
      <linearGradient id="carPaint-1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ff9dca"/><stop offset=".45" stop-color="#ef5a9a"/><stop offset="1" stop-color="#bd276a"/>
      </linearGradient>
      <linearGradient id="carPaint-2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffb2d4"/><stop offset=".45" stop-color="#f36fa8"/><stop offset="1" stop-color="#c93a79"/>
      </linearGradient>
      <linearGradient id="carPaint-3" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ff8dc2"/><stop offset=".45" stop-color="#e84791"/><stop offset="1" stop-color="#ad205f"/>
      </linearGradient>
      <linearGradient id="carPaint-4" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffc0dc"/><stop offset=".45" stop-color="#f477ae"/><stop offset="1" stop-color="#c63979"/>
      </linearGradient>
      <filter id="softShadow" x="-30%" y="-25%" width="160%" height="155%">
        <feDropShadow dx="1.5" dy="3" stdDeviation="2.4" flood-color="#51382c" flood-opacity=".25"/>
      </filter>
      <filter id="carShadow" x="-20%" y="-25%" width="145%" height="160%">
        <feDropShadow dx="2" dy="3" stdDeviation="2.5" flood-color="#56334a" flood-opacity=".3"/>
      </filter>
      <filter id="blur"><feGaussianBlur stdDeviation="13"/></filter>
    </defs>

    <rect width="512" height="512" fill="url(#background)"/>
    <circle cx="78" cy="61" r="75" fill="#ffd8e7" opacity=".2" filter="url(#blur)"/>
    <circle cx="433" cy="87" r="82" fill="#fff" opacity=".55" filter="url(#blur)"/>

    <path d="M0 410Q130 395 256 410T512 403V512H0Z" fill="url(#floor)"/>
    <path d="M0 411Q130 396 256 411T512 404" fill="none" stroke="#cbb19f" stroke-width="2" opacity=".5"/>
    <path d="M262 42v348" stroke="#d6c2b6" stroke-width="2" stroke-dasharray="3 9" opacity=".35"/>

    ${bear(15, 66, .82, -3, bearColors[0], `
      <path d="M22 57q17 10 34 0l-2 10q-15 7-30 0z" fill="#d84e61"/>
      <circle cx="39" cy="63" r="5" fill="#f1b741"/>`)}
    ${bear(91, 59, .84, 2, bearColors[1], `
      <path d="M27 57q12 8 24 0l2 8q-14 5-28 0z" fill="#618db6"/>
      <path d="M52 62l10 7-9 4z" fill="#527da6"/>`)}
    ${bear(170, 69, .80, -1, bearColors[2], `
      <path d="M23 57q16 9 32 0l-2 9q-14 6-28 0z" fill="#759d5b"/>
      <circle cx="39" cy="63" r="4" fill="#e9d79a"/>`)}

    ${bear(43, 181, .87, 2, bearColors[3], `
      <path d="M22 58q17 8 34 0l-2 9q-15 5-30 0z" fill="#b45da1"/>
      <path d="M53 62l11-5-3 12z" fill="#9b4c89"/>`)}
    ${bear(137, 178, .85, -3, bearColors[4], `
      <path d="M24 59q15 7 30 0l-1 8q-14 5-28 0z" fill="#e48b35"/>
      <circle cx="39" cy="63" r="4.5" fill="#fff0bf"/>`)}

    ${bear(20, 303, .89, -2, bearColors[5], `
      <path d="M25 58q14 8 29 0l-2 9q-13 5-26 0z" fill="#4d9b91"/>
      <path d="M52 63l11 8-11 2z" fill="#3d847b"/>`)}
    ${bear(119, 304, .87, 3, bearColors[6], `
      <path d="M23 58q16 9 33 0l-2 9q-15 6-30 0z" fill="#ce496e"/>
      <circle cx="39" cy="63" r="4.5" fill="#f5b6c8"/>`)}

    ${car(270, 105, .93, "#ef5a9a", "#9f245c", "#ffb1d3", "#fff0f7", 1)}
    ${car(393, 112, .92, "#f36fa8", "#a72b66", "#ffc1dc", "#fff4fa", 2)}
    ${car(270, 267, .94, "#e84791", "#951c56", "#ff9ac7", "#ffeaf4", 3)}
    ${car(393, 275, .92, "#f477ae", "#aa316b", "#ffd0e5", "#fff6fa", 4)}

    <g opacity=".18">
      <path d="M292 457h69" stroke="#9f7d68" stroke-width="3" stroke-linecap="round"/>
      <path d="M406 457h72" stroke="#9f7d68" stroke-width="3" stroke-linecap="round"/>
    </g>
  `;

  stage.appendChild(svg);
}