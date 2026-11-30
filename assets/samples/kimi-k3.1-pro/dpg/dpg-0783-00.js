async function render(stage) {
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#6f4b38;";
  let seed = 71329;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const cx = 182, cy = 229;

  const brickColors = [
    ["#a87452", "#815139"], ["#996246", "#754532"],
    ["#b27a55", "#8d593e"], ["#8c5b45", "#674334"],
    ["#a56c4d", "#7d4c37"], ["#ba8059", "#925c40"],
    ["#93634d", "#704938"], ["#aa7050", "#824e38"]
  ];
  const brickDefs = brickColors.map((c, i) =>
    `<linearGradient id="brick${i}" x1="0" y1="0" x2="0.25" y2="1">
      <stop stop-color="${c[0]}"/><stop offset=".48" stop-color="${c[0]}"/>
      <stop offset="1" stop-color="${c[1]}"/>
    </linearGradient>`).join("");

  let bricks = "";
  for (let row = -1, y = -12; y < 530; row++, y += 29) {
    let x = row % 2 ? -43 : -5;
    while (x < 520) {
      const w = 67 + rnd() * 18;
      const g = Math.floor(rnd() * brickColors.length);
      const inset = 1.4 + rnd();
      bricks += `<rect x="${(x + inset).toFixed(1)}" y="${(y + 2).toFixed(1)}" width="${(w - 4).toFixed(1)}" height="25" rx="1.6"
        fill="url(#brick${g})" stroke="#5b3b2d" stroke-opacity=".42" stroke-width=".7"/>
        <path d="M${(x + 4).toFixed(1)} ${(y + 3.5).toFixed(1)}H${(x + w - 5).toFixed(1)}"
          stroke="#e0b18a" stroke-opacity="${(.12 + rnd() * .13).toFixed(2)}" stroke-width="1"/>
        <path d="M${(x + 3).toFixed(1)} ${(y + 26).toFixed(1)}H${(x + w - 4).toFixed(1)}"
          stroke="#3c291f" stroke-opacity=".3" stroke-width="1.2"/>`;
      for (let s = 0; s < 4; s++) {
        const sx = x + 5 + rnd() * (w - 11), sy = y + 6 + rnd() * 17;
        bricks += rnd() > .45
          ? `<path d="M${sx.toFixed(1)} ${sy.toFixed(1)}l${(2 + rnd() * 7).toFixed(1)} ${(-.5 + rnd()).toFixed(1)}"
              stroke="#3c291f" stroke-opacity="${(.1 + rnd() * .15).toFixed(2)}" stroke-width="${(.5 + rnd()).toFixed(1)}"/>`
          : `<ellipse cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" rx="${(1 + rnd() * 2).toFixed(1)}" ry=".7"
              fill="#e2b38c" opacity="${(.08 + rnd() * .12).toFixed(2)}"/>`;
      }
      if (rnd() > .78) {
        const sx = x + w * (.25 + rnd() * .5);
        bricks += `<path d="M${sx.toFixed(1)} ${y + 3}l-2 5 3 3-4 6 1 7" fill="none"
          stroke="#4d3429" stroke-width=".65" opacity=".48"/>`;
      }
      x += w;
    }
  }

  let wallPits = "";
  for (let i = 0; i < 150; i++) {
    wallPits += `<circle cx="${(rnd() * 512).toFixed(1)}" cy="${(rnd() * 512).toFixed(1)}"
      r="${(.25 + rnd() * .8).toFixed(2)}" fill="${rnd() > .5 ? "#e1b18a" : "#34251e"}"
      opacity="${(.08 + rnd() * .16).toFixed(2)}"/>`;
  }

  let lattice = "";
  for (let i = -250; i < 690; i += 27) {
    lattice += `<path d="M${i} 132L${i + 292} 424M${i} 424L${i + 292} 132"/>`;
  }

  let archJoints = "";
  for (let a = 180; a <= 360; a += 22.5) {
    const r = a * Math.PI / 180;
    archJoints += `<line x1="${(414 + 61 * Math.cos(r)).toFixed(2)}" y1="${(216 + 61 * Math.sin(r)).toFixed(2)}"
      x2="${(414 + 76 * Math.cos(r)).toFixed(2)}" y2="${(216 + 76 * Math.sin(r)).toFixed(2)}"/>`;
  }

  let ticks = "";
  for (let i = 0; i < 60; i++) {
    const major = i % 5 === 0;
    ticks += `<line x1="0" y1="-120" x2="0" y2="${major ? -111 : -116}"
      transform="rotate(${i * 6})" stroke="${major ? "#dbc07a" : "#bda769"}"
      stroke-width="${major ? 1.7 : .65}" opacity="${major ? .9 : .63}"/>`;
  }

  let rimMarks = "";
  for (let i = 0; i < 120; i++) {
    rimMarks += `<line x1="0" y1="-149" x2="0" y2="-145" transform="rotate(${i * 3})"
      stroke="${i % 2 ? "#171d17" : "#b79a57"}" stroke-width=".65" opacity=".45"/>`;
  }

  const romans = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  let numerals = "";
  romans.forEach((n, i) => {
    const a = i * Math.PI / 6;
    const x = cx + Math.sin(a) * 94;
    const y = cy - Math.cos(a) * 94;
    const size = n.length >= 4 ? 19.5 : n.length === 3 ? 21 : 22.5;
    numerals += `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" text-anchor="middle" dominant-baseline="central"
      font-family="Georgia, 'Times New Roman', serif" font-size="${size}" letter-spacing=".45"
      fill="url(#numeralGold)" stroke="#463a20" stroke-width=".85" paint-order="stroke"
      filter="url(#letterShadow)">${n}</text>
      <text x="${x.toFixed(2)}" y="${(y - .65).toFixed(2)}" text-anchor="middle" dominant-baseline="central"
      font-family="Georgia, 'Times New Roman', serif" font-size="${size}" letter-spacing=".45"
      fill="none" stroke="#fff0b0" stroke-opacity=".22" stroke-width=".3">${n}</text>`;
  });

  let ornaments = "";
  for (let i = 0; i < 12; i++) {
    ornaments += `<g transform="rotate(${i * 30})">
      <path d="M0-124l-2.1 3.4L0-117l2.1-3.6Z" fill="url(#numeralGold)" stroke="#4c4226" stroke-width=".45"/>
      <circle cx="-4.7" cy="-120.5" r=".65" fill="#d7bd78" opacity=".75"/>
      <circle cx="4.7" cy="-120.5" r=".65" fill="#d7bd78" opacity=".75"/>
    </g>`;
  }

  let patina = "";
  for (let i = 0; i < 125; i++) {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 124;
    patina += `<circle cx="${(cx + Math.cos(a) * r).toFixed(1)}" cy="${(cy + Math.sin(a) * r).toFixed(1)}"
      r="${(.35 + rnd() * 1.6).toFixed(2)}" fill="${rnd() > .58 ? "#b39855" : "#92ae76"}"
      opacity="${(.025 + rnd() * .09).toFixed(3)}"/>`;
  }

  let screws = "";
  [45, 135, 225, 315].forEach(a => {
    const r = a * Math.PI / 180;
    const x = cx + Math.sin(r) * 140, y = cy - Math.cos(r) * 140;
    screws += `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${a})">
      <circle r="3.4" fill="#282a20" stroke="#b3975b" stroke-width=".8"/>
      <circle cy="-.7" r="2.2" fill="url(#bezel)"/>
      <path d="M-1.6 0H1.6" stroke="#171b16" stroke-width=".8"/>
    </g>`;
  });

  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"
    role="img" aria-label="A green Roman numeral clock on a warm brick wall beside an arched lattice window">
    <defs>
      ${brickDefs}
      <linearGradient id="mortar" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#8f7862"/><stop offset=".5" stop-color="#776451"/><stop offset="1" stop-color="#625342"/>
      </linearGradient>
      <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#c4b298"/><stop offset=".23" stop-color="#a79881"/>
        <stop offset=".58" stop-color="#8b806e"/><stop offset="1" stop-color="#625e53"/>
      </linearGradient>
      <linearGradient id="stoneEdge" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#d1c1a7"/><stop offset=".45" stop-color="#8d8372"/><stop offset="1" stop-color="#514e45"/>
      </linearGradient>
      <radialGradient id="interior" cx="72%" cy="61%" r="75%">
        <stop stop-color="#695132"/><stop offset=".26" stop-color="#342e24"/>
        <stop offset=".62" stop-color="#172020"/><stop offset="1" stop-color="#080f12"/>
      </radialGradient>
      <radialGradient id="lampGlow">
        <stop stop-color="#ffd68a" stop-opacity=".75"/><stop offset=".32" stop-color="#eaa04c" stop-opacity=".25"/>
        <stop offset="1" stop-color="#e69a43" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#b8d3c8" stop-opacity=".18"/><stop offset=".35" stop-color="#34514d" stop-opacity=".06"/>
        <stop offset=".7" stop-color="#071719" stop-opacity=".27"/><stop offset="1" stop-color="#90aaa0" stop-opacity=".12"/>
      </linearGradient>
      <radialGradient id="greenFace" cx="34%" cy="27%" r="79%">
        <stop stop-color="#577c59"/><stop offset=".25" stop-color="#3e684c"/>
        <stop offset=".58" stop-color="#28513e"/><stop offset=".84" stop-color="#193d32"/>
        <stop offset="1" stop-color="#102c27"/>
      </radialGradient>
      <linearGradient id="bezel" x1=".12" y1=".05" x2=".86" y2=".94">
        <stop stop-color="#d0b576"/><stop offset=".12" stop-color="#817346"/>
        <stop offset=".28" stop-color="#c0a566"/><stop offset=".48" stop-color="#615c3d"/>
        <stop offset=".7" stop-color="#373d2e"/><stop offset=".87" stop-color="#8d7b4c"/>
        <stop offset="1" stop-color="#252d24"/>
      </linearGradient>
      <linearGradient id="numeralGold" x1="0" y1="0" x2=".75" y2="1">
        <stop stop-color="#fff0ae"/><stop offset=".25" stop-color="#d8bc72"/>
        <stop offset=".55" stop-color="#aa8744"/><stop offset=".78" stop-color="#e1c780"/>
        <stop offset="1" stop-color="#816733"/>
      </linearGradient>
      <linearGradient id="handMetal" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#080f0e"/><stop offset=".48" stop-color="#27332a"/>
        <stop offset=".62" stop-color="#101b17"/><stop offset="1" stop-color="#050a09"/>
      </linearGradient>
      <radialGradient id="vignette" cx="43%" cy="40%" r="72%">
        <stop offset=".5" stop-color="#160d08" stop-opacity="0"/>
        <stop offset=".82" stop-color="#160d08" stop-opacity=".12"/>
        <stop offset="1" stop-color="#100a07" stop-opacity=".38"/>
      </radialGradient>
      <filter id="clockShadow" x="-35%" y="-35%" width="180%" height="185%">
        <feDropShadow dx="10" dy="13" stdDeviation="8" flood-color="#160e09" flood-opacity=".72"/>
      </filter>
      <filter id="softShadow" x="-30%" y="-30%" width="170%" height="180%">
        <feDropShadow dx="5" dy="7" stdDeviation="5" flood-color="#1d140e" flood-opacity=".7"/>
      </filter>
      <filter id="letterShadow" x="-30%" y="-40%" width="170%" height="190%">
        <feDropShadow dx=".8" dy="1.2" stdDeviation=".65" flood-color="#07150f" flood-opacity=".85"/>
      </filter>
      <filter id="handShadow" x="-50%" y="-30%" width="200%" height="180%">
        <feDropShadow dx="1.8" dy="2.4" stdDeviation="1.2" flood-color="#06100c" flood-opacity=".85"/>
      </filter>
      <filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
      <filter id="blur3"><feGaussianBlur stdDeviation="3"/></filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" seed="19" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <filter id="coarseGrain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="4" seed="8" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <clipPath id="windowClip">
        <path d="M353 407V216A61 61 0 0 1 475 216V407Z"/>
      </clipPath>
      <clipPath id="faceClip"><circle cx="${cx}" cy="${cy}" r="127"/></clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#mortar)"/>
    ${bricks}
    ${wallPits}
    <rect width="512" height="512" filter="url(#coarseGrain)" opacity=".12" style="mix-blend-mode:soft-light"/>
    <path d="M0 0H512V45C362 28 157 55 0 28Z" fill="#f4c89b" opacity=".055"/>
    <path d="M332 420c18 24 23 50 20 92h38c-7-45-3-68-14-92Zm103 0c-4 37 8 60 5 92h27c-12-42-3-67-8-92Z"
      fill="#302a21" opacity=".18" filter="url(#blur3)"/>

    <!-- Arched window and its recessed interior -->
    <path d="M338 422V216A76 76 0 0 1 490 216V422Z" fill="#241d17" opacity=".7"
      transform="translate(5 7)" filter="url(#blur3)"/>
    <g clip-path="url(#windowClip)">
      <rect x="348" y="146" width="133" height="267" fill="url(#interior)"/>
      <ellipse cx="445" cy="307" rx="75" ry="86" fill="url(#lampGlow)" filter="url(#blur8)"/>
      <path d="M355 165C376 184 372 244 368 292S376 365 361 407H350V151Z" fill="#2c211e" opacity=".85"/>
      <path d="M361 170C374 219 358 260 367 316" fill="none" stroke="#725143" stroke-width="4" opacity=".25"/>
      <path d="M472 163C452 213 462 270 457 321S462 380 475 407V151Z" fill="#151918" opacity=".8"/>
      <rect x="370" y="346" width="102" height="5" fill="#131511"/>
      <rect x="378" y="351" width="5" height="57" fill="#11130f"/>
      <path d="M391 345v-31h23v31m-19-31v-9h15v9" fill="#161a15" stroke="#6d5736" stroke-width="1" opacity=".72"/>
      <ellipse cx="442" cy="338" rx="24" ry="5" fill="#0c100d"/>
      <path d="M439 331v-36h6v36" fill="#827052"/>
      <path d="M428 296h29l-5-22h-18Z" fill="#b58a50" stroke="#3a3325" stroke-width="1.4"/>
      <path d="M434 277h18" stroke="#f4cf83" opacity=".6"/>
      <ellipse cx="442" cy="296" rx="14" ry="3" fill="#f2bd66" opacity=".55"/>
      <path d="M355 216A59 59 0 0 1 473 216V407H355Z" fill="url(#glass)"/>
      <path d="M359 180L421 153 375 310 353 335Z" fill="#d9eee5" opacity=".055"/>
      <path d="M405 157L468 203 468 229 392 171Z" fill="#f0fff8" opacity=".07"/>
      <g fill="none" stroke="#172321" stroke-width="3.1" stroke-linejoin="round">${lattice}</g>
      <g fill="none" stroke="#859087" stroke-width=".55" opacity=".56" transform="translate(-.7 -.7)">${lattice}</g>
      <path d="M414 154V407M353 304H475" stroke="#111b1a" stroke-width="6"/>
      <path d="M412.5 155V407M353 302.5H475" stroke="#718079" stroke-width=".8" opacity=".65"/>
      <path d="M357 216A57 57 0 0 1 471 216" fill="none" stroke="#111a18" stroke-width="5"/>
      <path d="M359 215A55 55 0 0 1 469 215" fill="none" stroke="#8b9486" stroke-width=".75" opacity=".55"/>
    </g>

    <path d="M338 422V216A76 76 0 0 1 490 216V422Z
             M353 407V216A61 61 0 0 1 475 216V407Z"
      fill="url(#stone)" fill-rule="evenodd" stroke="#5d594e" stroke-width="1.2" filter="url(#softShadow)"/>
    <path d="M342 417V216A72 72 0 0 1 486 216" fill="none" stroke="#e0d0b5" stroke-width="1.4" opacity=".55"/>
    <path d="M352 407V216A62 62 0 0 1 476 216V407" fill="none" stroke="#3e443c" stroke-width="3"/>
    <g stroke="#5d5b50" stroke-width="1.15" opacity=".8">${archJoints}</g>
    <g stroke="#5f5a4e" stroke-width="1.1" opacity=".8">
      <path d="M338 264H353M338 313H353M338 361H353M475 264H490M475 313H490M475 361H490"/>
    </g>
    <path d="M405 142l9-3 9 3 3 17-12 5-12-5Z" fill="#b4a58d" stroke="#746d5d" stroke-width=".8"/>
    <path d="M407 143l7-2 7 2" fill="none" stroke="#e0d0b5" opacity=".55"/>
    <path d="M332 415H496L492 429H336Z" fill="url(#stoneEdge)" stroke="#5a5549" stroke-width="1"/>
    <path d="M332 415H496" stroke="#e0ceb0" stroke-width="2" opacity=".62"/>
    <path d="M339 429H490" stroke="#393a33" stroke-width="3" opacity=".55"/>
    <path d="M338 422V216A76 76 0 0 1 490 216V422Z
             M353 407V216A61 61 0 0 1 475 216V407Z"
      fill="#fff" fill-rule="evenodd" filter="url(#grain)" opacity=".075" style="mix-blend-mode:multiply"/>

    <!-- Clock mounting and aged bronze bezel -->
    <g filter="url(#clockShadow)">
      <circle cx="${cx}" cy="${cy}" r="154" fill="#172019" stroke="#302a1d" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="151" fill="url(#bezel)" stroke="#161c17" stroke-width="2"/>
      <g transform="translate(${cx} ${cy})">${rimMarks}</g>
      <circle cx="${cx}" cy="${cy}" r="143.5" fill="none" stroke="#d0b477" stroke-opacity=".48" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="137" fill="#222e24" stroke="#0d1713" stroke-width="3"/>
      <circle cx="${cx}" cy="${cy}" r="133.5" fill="url(#bezel)" stroke="#9a8957" stroke-width=".8"/>
      <circle cx="${cx}" cy="${cy}" r="128.5" fill="url(#greenFace)" stroke="#0c251d" stroke-width="2"/>
      ${screws}
    </g>

    <g clip-path="url(#faceClip)">
      <circle cx="${cx}" cy="${cy}" r="127" filter="url(#coarseGrain)" opacity=".13" style="mix-blend-mode:soft-light"/>
      ${patina}
      <path d="M75 188C105 110 210 77 282 132C211 107 132 145 91 222Z" fill="#c5ddae" opacity=".035"/>
      <path d="M90 304C135 349 230 368 284 300" fill="none" stroke="#071d18" stroke-width="18" opacity=".08"/>
    </g>

    <circle cx="${cx}" cy="${cy}" r="122" fill="none" stroke="#b6a065" stroke-width=".7" opacity=".55"/>
    <circle cx="${cx}" cy="${cy}" r="107.5" fill="none" stroke="#bca768" stroke-width=".45" opacity=".26"/>
    <g transform="translate(${cx} ${cy})">${ticks}${ornaments}</g>
    ${numerals}

    <!-- Ornamental hands, showing approximately 10:10 -->
    <g transform="translate(${cx} ${cy}) rotate(305)" filter="url(#handShadow)">
      <path d="M-5 18L-4.3-40C-11-47-10-57 0-70C10-57 11-47 4.3-40L5 18Z"
        fill="url(#handMetal)" stroke="#b39655" stroke-width=".9" stroke-linejoin="round"/>
      <path d="M0-63V11" stroke="#d1b46d" stroke-width=".65" opacity=".68"/>
      <ellipse cy="-49" rx="3.1" ry="5.2" fill="#294a38" stroke="#a68b50" stroke-width=".65"/>
      <circle cy="20" r="5.5" fill="#111c17" stroke="#9a814a" stroke-width=".8"/>
    </g>
    <g transform="translate(${cx} ${cy}) rotate(60)" filter="url(#handShadow)">
      <path d="M-3.2 19L-2.2-68L-4-75L0-101L4-75L2.2-68L3.2 19Z"
        fill="url(#handMetal)" stroke="#c0a15d" stroke-width=".8" stroke-linejoin="round"/>
      <path d="M0-94V14" stroke="#d8ba70" stroke-width=".65" opacity=".72"/>
      <path d="M-2.4 20L0 31L2.4 20Z" fill="#15221b" stroke="#9b8048" stroke-width=".75"/>
    </g>
    <circle cx="${cx}" cy="${cy}" r="10" fill="#15241b" stroke="#c3a565" stroke-width="1.4"/>
    <circle cx="${cx}" cy="${cy}" r="6.7" fill="url(#bezel)" stroke="#423c27" stroke-width=".8"/>
    <circle cx="${cx - 1.3}" cy="${cy - 1.7}" r="2.4" fill="#d9c17d" opacity=".72"/>

    <!-- Subtle convex glass reflections -->
    <g clip-path="url(#faceClip)" pointer-events="none">
      <path d="M62 181C90 104 191 70 267 111C194 102 120 137 78 211Z" fill="#f4fff1" opacity=".055"/>
      <path d="M83 157C126 102 208 91 254 112" fill="none" stroke="#f5ffe9" stroke-width="2.1" opacity=".12"/>
      <path d="M277 269C260 315 222 343 184 352" fill="none" stroke="#c8e0ce" stroke-width="1" opacity=".045"/>
    </g>
    <path d="M65 160A145 145 0 0 1 245 96" fill="none" stroke="#f1d89a" stroke-width="2" opacity=".3"/>
    <path d="M293 321A145 145 0 0 1 214 368" fill="none" stroke="#090f0c" stroke-width="3" opacity=".42"/>

    <rect width="512" height="512" filter="url(#grain)" opacity=".035" style="mix-blend-mode:multiply" pointer-events="none"/>
    <rect width="512" height="512" fill="url(#vignette)" pointer-events="none"/>
  </svg>`;
}