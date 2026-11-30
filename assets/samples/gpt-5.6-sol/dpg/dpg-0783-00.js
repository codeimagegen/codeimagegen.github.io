async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    position: "relative",
    background: "#8b5840"
  });

  let seed = 17391;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

  const brickColors = [
    "#9a5b3d", "#a96545", "#87503b", "#b16b48",
    "#94543b", "#7f4937", "#a45f40", "#b07350"
  ];

  let bricks = "";
  const rowH = 28;
  for (let row = -1; row < 20; row++) {
    const y = row * rowH;
    let x = row % 2 ? -42 : -8;
    while (x < 520) {
      const w = 57 + Math.floor(rnd() * 22);
      const h = 24 + Math.floor(rnd() * 3);
      const color = brickColors[Math.floor(rnd() * brickColors.length)];
      const light = 0.05 + rnd() * 0.12;
      bricks += `
        <g>
          <rect x="${x}" y="${y + 2}" width="${w}" height="${h}" rx="1.2"
                fill="${color}" stroke="#6d4537" stroke-width="1.2"/>
          <path d="M${x + 2} ${y + 4} H${x + w - 2}"
                stroke="#e0a078" stroke-opacity="${light}" stroke-width="1.2"/>
          <path d="M${x + 2} ${y + h + 1} H${x + w - 2}"
                stroke="#4c3029" stroke-opacity=".24" stroke-width="1"/>
          ${rnd() > 0.67 ? `<path d="M${x + 9} ${y + 8} q${10 + rnd() * 14} ${-3 + rnd() * 7} ${23 + rnd() * 18} ${rnd() * 3}"
                fill="none" stroke="#633d32" stroke-opacity=".28" stroke-width=".8"/>` : ""}
        </g>`;
      x += w + 3;
    }
  }

  let ticks = "";
  for (let i = 0; i < 60; i++) {
    const a = i * 6 * Math.PI / 180;
    const major = i % 5 === 0;
    const r1 = major ? 116 : 121;
    const r2 = 127;
    const x1 = 177 + Math.sin(a) * r1;
    const y1 = 260 - Math.cos(a) * r1;
    const x2 = 177 + Math.sin(a) * r2;
    const y2 = 260 - Math.cos(a) * r2;
    ticks += `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}"
                     x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}"
                     stroke="${major ? "#d4b160" : "#bba467"}"
                     stroke-width="${major ? 2.2 : .8}"
                     opacity="${major ? .9 : .57}"/>`;
  }

  const romans = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  let numerals = "";
  romans.forEach((roman, i) => {
    const a = i * 30 * Math.PI / 180;
    const radius = 96;
    const x = 177 + Math.sin(a) * radius;
    const y = 260 - Math.cos(a) * radius;
    const fs = roman.length >= 4 ? 19 : roman.length === 3 ? 21 : 24;
    const ax = 177 + Math.sin(a) * 78;
    const ay = 260 - Math.cos(a) * 78;
    numerals += `
      <g>
        <circle cx="${ax.toFixed(2)}" cy="${ay.toFixed(2)}" r="2.2"
                fill="url(#gold)" opacity=".92"/>
        <text x="${x.toFixed(2)}" y="${(y + fs * .34).toFixed(2)}"
              text-anchor="middle" font-family="Georgia, 'Times New Roman', serif"
              font-size="${fs}" font-weight="bold"
              fill="#eee2b8" stroke="#9d772d" stroke-width="1.15"
              paint-order="stroke fill" letter-spacing="-.7">${roman}</text>
      </g>`;
  });

  let lattice = "";
  for (let x = 286; x < 548; x += 24) {
    lattice += `<line x1="${x}" y1="116" x2="${x + 166}" y2="454"/>`;
    lattice += `<line x1="${x}" y1="454" x2="${x + 166}" y2="116"/>`;
  }

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"
       viewBox="0 0 512 512" role="img"
       aria-label="A green Roman numeral clock and arched lattice window on a brick building">
    <defs>
      <linearGradient id="wallLight" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffd09d" stop-opacity=".17"/>
        <stop offset=".45" stop-color="#6a3328" stop-opacity=".02"/>
        <stop offset="1" stop-color="#321d1a" stop-opacity=".28"/>
      </linearGradient>
      <radialGradient id="clockFace" cx="37%" cy="30%" r="78%">
        <stop offset="0" stop-color="#497e55"/>
        <stop offset=".45" stop-color="#285e3c"/>
        <stop offset=".82" stop-color="#17432f"/>
        <stop offset="1" stop-color="#0c2f24"/>
      </radialGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff2a6"/>
        <stop offset=".17" stop-color="#d9b95d"/>
        <stop offset=".48" stop-color="#85601f"/>
        <stop offset=".7" stop-color="#e4c969"/>
        <stop offset="1" stop-color="#674819"/>
      </linearGradient>
      <linearGradient id="rim" x1="0" y1="0" x2=".85" y2="1">
        <stop offset="0" stop-color="#e2c477"/>
        <stop offset=".16" stop-color="#785324"/>
        <stop offset=".34" stop-color="#d6b767"/>
        <stop offset=".62" stop-color="#50361b"/>
        <stop offset=".82" stop-color="#bd9a4e"/>
        <stop offset="1" stop-color="#382516"/>
      </linearGradient>
      <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#d1b18d"/>
        <stop offset=".43" stop-color="#9c785d"/>
        <stop offset="1" stop-color="#684c3f"/>
      </linearGradient>
      <radialGradient id="glass" cx="42%" cy="25%" r="90%">
        <stop offset="0" stop-color="#7f7852"/>
        <stop offset=".2" stop-color="#374d45"/>
        <stop offset=".64" stop-color="#192a29"/>
        <stop offset="1" stop-color="#090e10"/>
      </radialGradient>
      <filter id="brickRough" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="7" result="noise"/>
        <feBlend in="SourceGraphic" in2="noise" mode="soft-light"/>
      </filter>
      <filter id="clockShadow" x="-35%" y="-35%" width="180%" height="190%">
        <feDropShadow dx="8" dy="12" stdDeviation="9" flood-color="#160c09" flood-opacity=".72"/>
      </filter>
      <filter id="windowShadow" x="-25%" y="-20%" width="160%" height="155%">
        <feDropShadow dx="5" dy="8" stdDeviation="6" flood-color="#24120e" flood-opacity=".65"/>
      </filter>
      <filter id="softGlow">
        <feGaussianBlur stdDeviation="3"/>
      </filter>
      <filter id="faceTexture" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency=".35" numOctaves="3" seed="12" result="n"/>
        <feComposite in="n" in2="SourceGraphic" operator="in" result="t"/>
        <feBlend in="SourceGraphic" in2="t" mode="soft-light"/>
      </filter>
      <clipPath id="windowClip">
        <path d="M357 424V226C357 176 380 148 411 148S465 176 465 226V424Z"/>
      </clipPath>
      <radialGradient id="vignette" cx="45%" cy="43%" r="76%">
        <stop offset=".55" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#1a0d0a" stop-opacity=".38"/>
      </radialGradient>
    </defs>

    <rect width="512" height="512" fill="#79503e"/>
    <g filter="url(#brickRough)">${bricks}</g>
    <rect width="512" height="512" fill="url(#wallLight)"/>

    <!-- faint weather stains -->
    <path d="M16 0C30 79 13 145 35 224S48 393 34 512"
          fill="none" stroke="#30251f" stroke-width="21" opacity=".055"/>
    <path d="M482 0C468 91 489 172 470 267s8 170-7 245"
          fill="none" stroke="#e3b37e" stroke-width="13" opacity=".045"/>

    <!-- arched window -->
    <g filter="url(#windowShadow)">
      <path d="M339 439V224C339 157 370 122 411 122S483 157 483 224V439Z"
            fill="#563b31" stroke="#493027" stroke-width="3"/>
      <path d="M347 432V225C347 164 374 134 411 134S475 164 475 225V432Z"
            fill="none" stroke="url(#stone)" stroke-width="15"/>
      <path d="M357 424V226C357 176 380 148 411 148S465 176 465 226V424Z"
            fill="url(#glass)" stroke="#2d2521" stroke-width="3"/>
      <g clip-path="url(#windowClip)">
        <rect x="354" y="145" width="114" height="281" fill="url(#glass)"/>
        <ellipse cx="388" cy="187" rx="37" ry="74" fill="#e7b66d" opacity=".09"
                 transform="rotate(18 388 187)" filter="url(#softGlow)"/>
        <path d="M370 151V426M411 146V426M452 160V426"
              stroke="#6e5a45" stroke-width="5"/>
        <path d="M371 151V426M412 146V426M453 160V426"
              stroke="#b39a6d" stroke-opacity=".35" stroke-width="1"/>
        <g stroke="#211d1a" stroke-width="3.7" opacity=".96">${lattice}</g>
        <g stroke="#a88850" stroke-width=".75" opacity=".38">${lattice}</g>
        <path d="M357 318H465" stroke="#251f1b" stroke-width="7"/>
        <path d="M357 317H465" stroke="#a08054" stroke-width="1" opacity=".55"/>
        <rect x="357" y="397" width="108" height="29" fill="#0b1010" opacity=".55"/>
      </g>
      <path d="M344 438H479" stroke="#d0ad83" stroke-width="9"/>
      <path d="M340 445H484" stroke="#5b4034" stroke-width="7"/>
    </g>

    <!-- clock mounting shadow and body -->
    <g filter="url(#clockShadow)">
      <circle cx="177" cy="260" r="155" fill="#251b17" opacity=".7"/>
      <circle cx="177" cy="260" r="151" fill="url(#rim)" stroke="#302016" stroke-width="3"/>
      <circle cx="177" cy="260" r="143" fill="#3e2d1b" stroke="#ead084" stroke-opacity=".56" stroke-width="2"/>
      <circle cx="177" cy="260" r="137" fill="url(#clockFace)" stroke="#0b241c" stroke-width="4"/>
      <circle cx="177" cy="260" r="132" fill="none" stroke="#d6b95f" stroke-width="2.4" opacity=".9"/>
      <circle cx="177" cy="260" r="128" fill="none" stroke="#071c16" stroke-width="1.5"/>
    </g>

    <circle cx="177" cy="260" r="126" fill="url(#clockFace)" filter="url(#faceTexture)" opacity=".98"/>
    <ellipse cx="140" cy="210" rx="94" ry="109" fill="#bbd49e" opacity=".045"/>
    <path d="M86 201C114 147 172 124 226 151"
          fill="none" stroke="#f4e8ae" stroke-width="3" opacity=".09"/>

    ${ticks}
    ${numerals}

    <!-- central ornament and hands: approximately 10:08 -->
    <g stroke-linecap="round">
      <path d="M177 260L126 209" stroke="#1a1713" stroke-width="9" opacity=".45"
            transform="translate(2 3)"/>
      <path d="M177 260L126 209" stroke="url(#gold)" stroke-width="6"/>
      <path d="M177 260L230 247" stroke="#151310" stroke-width="7" opacity=".45"
            transform="translate(2 3)"/>
      <path d="M177 260L230 247" stroke="url(#gold)" stroke-width="4.3"/>
      <path d="M177 260L184 294" stroke="#d7bd68" stroke-width="2" opacity=".7"/>
    </g>
    <circle cx="177" cy="260" r="10" fill="#17130e" stroke="url(#gold)" stroke-width="3"/>
    <circle cx="177" cy="260" r="4" fill="#dfc66d"/>
    <circle cx="174.5" cy="257.5" r="1.5" fill="#fff3b4" opacity=".8"/>

    <!-- maker's subtle lettering -->
    <text x="177" y="302" text-anchor="middle"
          font-family="Georgia, serif" font-size="7.5" letter-spacing="2"
          fill="#cfbd81" opacity=".66">TEMPUS</text>
    <path d="M151 308Q177 316 203 308"
          fill="none" stroke="#c9a954" stroke-width=".8" opacity=".55"/>

    <!-- rim bolts -->
    <g fill="url(#gold)" stroke="#3d2915" stroke-width="1.3">
      <circle cx="177" cy="113" r="4.5"/>
      <circle cx="177" cy="407" r="4.5"/>
      <circle cx="30" cy="260" r="4.5"/>
      <circle cx="324" cy="260" r="4.5"/>
    </g>
    <g fill="#fff0a8" opacity=".6">
      <circle cx="175.5" cy="111.5" r="1"/>
      <circle cx="175.5" cy="405.5" r="1"/>
      <circle cx="28.5" cy="258.5" r="1"/>
      <circle cx="322.5" cy="258.5" r="1"/>
    </g>

    <rect width="512" height="512" fill="url(#vignette)" pointer-events="none"/>
  </svg>`;

  stage.innerHTML = svg;
}