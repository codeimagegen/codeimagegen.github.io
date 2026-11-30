async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    position: "relative",
    overflow: "hidden",
    background: "#eee7df"
  });

  let seed = 41827;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const rightLung = "M235 164 C229 133 208 103 181 93 C151 82 120 91 98 113 C69 142 56 194 54 254 C51 319 57 382 75 410 C91 435 130 440 176 434 L208 427 C226 423 234 409 235 385 C238 338 232 299 235 260 C238 223 243 190 235 164 Z";
  const leftLung = "M277 161 C283 129 305 103 334 93 C364 83 396 96 417 120 C443 150 455 202 458 260 C461 323 455 382 437 410 C421 435 383 441 338 434 L305 427 C286 422 277 409 276 385 C274 357 278 334 286 313 C296 287 307 268 303 245 C300 224 280 215 276 194 C273 181 273 171 277 161 Z";

  function tissue(clip, count) {
    let s = `<g clip-path="url(#${clip})">`;
    for (let i = 0; i < count; i++) {
      const x = 48 + rnd() * 416;
      const y = 86 + rnd() * 352;
      const r = 0.35 + rnd() * 1.55;
      const light = rnd() > 0.48;
      s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${light ? "#ffd2c2" : "#633c52"}" opacity="${(0.035 + rnd() * 0.11).toFixed(3)}"/>`;
      if (i % 9 === 0) {
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r + 1.4).toFixed(2)}" fill="none" stroke="#f5b3aa" stroke-width=".45" opacity=".13"/>`;
      }
    }
    for (let i = 0; i < 115; i++) {
      const x = 52 + rnd() * 406;
      const y = 95 + rnd() * 330;
      const dx = (rnd() - 0.5) * 13;
      const dy = 3 + rnd() * 10;
      s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} q${dx.toFixed(1)} ${(-dy * .45).toFixed(1)} ${(dx * .7).toFixed(1)} ${(-dy).toFixed(1)}" fill="none" stroke="${rnd() > .5 ? "#6f4055" : "#f2ada6"}" stroke-width=".55" opacity=".13"/>`;
    }
    return s + "</g>";
  }

  function vesselTree(x, y, angle, length, width, depth, clip, color, opacity, out) {
    const x2 = x + Math.cos(angle) * length;
    const y2 = y + Math.sin(angle) * length;
    const bend = (rnd() - .5) * length * .4;
    const cx = (x + x2) / 2 - Math.sin(angle) * bend;
    const cy = (y + y2) / 2 + Math.cos(angle) * bend;
    out.push(`<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${width.toFixed(2)}" stroke-linecap="round" opacity="${opacity}"/>`);
    if (depth > 0 && width > .42) {
      vesselTree(x2, y2, angle - .28 - rnd() * .28, length * (.67 + rnd() * .1), width * .67, depth - 1, clip, color, opacity, out);
      vesselTree(x2, y2, angle + .28 + rnd() * .28, length * (.67 + rnd() * .1), width * .67, depth - 1, clip, color, opacity, out);
    }
  }

  function vessels(clip, side) {
    const out = [`<g clip-path="url(#${clip})">`];
    const left = side === "left";
    const x = left ? 292 : 220;
    const specs = left
      ? [[-1.12, 48], [.05, 55], [1.02, 67]]
      : [[-2.02, 48], [3.08, 55], [2.12, 67]];
    for (const [a, l] of specs) {
      vesselTree(x, 194, a, l, 3.2, 4, clip, "#74384f", ".34", out);
      vesselTree(x + (left ? 5 : -5), 199, a + .06, l * .94, 2.5, 4, clip, "#4e6179", ".28", out);
    }
    out.push("</g>");
    return out.join("");
  }

  function airwayTwig(x, y, angle, length, width, depth, clip, out) {
    const x2 = x + Math.cos(angle) * length;
    const y2 = y + Math.sin(angle) * length;
    const bend = (rnd() - .5) * length * .32;
    const cx = (x + x2) / 2 - Math.sin(angle) * bend;
    const cy = (y + y2) / 2 + Math.cos(angle) * bend;
    const d = `M${x.toFixed(1)} ${y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    out.push(`<path d="${d}" fill="none" stroke="#79545a" stroke-width="${(width + .9).toFixed(2)}" stroke-linecap="round" opacity=".34"/>`);
    out.push(`<path d="${d}" fill="none" stroke="#d5b39f" stroke-width="${width.toFixed(2)}" stroke-linecap="round" opacity=".7"/>`);
    if (width > 1.15) {
      out.push(`<path d="${d}" fill="none" stroke="#fff0d5" stroke-width="${Math.max(.35, width * .25).toFixed(2)}" stroke-linecap="round" opacity=".34"/>`);
    }
    if (depth > 0 && width > .65) {
      airwayTwig(x2, y2, angle - .3 - rnd() * .27, length * (.66 + rnd() * .11), width * .66, depth - 1, clip, out);
      airwayTwig(x2, y2, angle + .3 + rnd() * .27, length * (.66 + rnd() * .11), width * .66, depth - 1, clip, out);
    }
  }

  function smallAirways(clip, side) {
    const out = [`<g clip-path="url(#${clip})">`];
    const specs = side === "right"
      ? [
          [187,134,-2.03,28,4.2,3], [140,225,3.05,27,3.8,3],
          [202,240,-2.78,28,3.5,3], [187,288,2.83,31,3.8,3],
          [163,350,2.06,30,3.7,3], [128,402,2.45,19,2.6,2]
        ]
      : [
          [350,132,-1.08,28,4.2,3], [376,220,.12,29,3.7,3],
          [320,245,-.25,28,3.4,3], [340,294,.35,31,3.7,3],
          [357,350,1.04,29,3.6,3], [395,402,.62,19,2.5,2]
        ];
    for (const p of specs) airwayTwig(...p, clip, out);
    out.push("</g>");
    return out.join("");
  }

  const majorAirways = [
    ["M253 150 C243 163 229 175 214 190", 16],
    ["M260 150 C273 162 289 175 304 190", 14],
    ["M224 180 C213 163 200 146 187 134", 8.5],
    ["M215 190 C193 206 167 220 140 225", 7.4],
    ["M214 190 C205 237 186 295 163 350 C153 374 143 390 128 402", 9.2],
    ["M202 240 C192 232 181 222 169 211", 4.6],
    ["M187 288 C172 282 157 275 143 264", 4.4],
    ["M291 177 C310 160 331 144 350 132", 8.1],
    ["M303 189 C326 201 351 214 376 220", 7],
    ["M304 189 C315 237 337 296 357 350 C367 376 380 391 395 402", 8.8],
    ["M320 245 C336 237 351 229 366 215", 4.3],
    ["M340 294 C357 285 374 275 389 262", 4.3]
  ];

  let airwaySVG = "";
  for (const [d, w] of majorAirways) {
    airwaySVG += `<path d="${d}" fill="none" stroke="#79545a" stroke-width="${w + 2}" stroke-linecap="round" opacity=".44"/>`;
    airwaySVG += `<path d="${d}" fill="none" stroke="#d3ae9b" stroke-width="${w}" stroke-linecap="round" opacity=".86"/>`;
    airwaySVG += `<path d="${d}" fill="none" stroke="#ffe4c8" stroke-width="${Math.max(1, w * .28)}" stroke-linecap="round" opacity=".48"/>`;
  }

  let rings = "";
  for (let y = 46; y <= 137; y += 9.5) {
    rings += `<path d="M245 ${y} Q257 ${y + 5.2} 270 ${y}" fill="none" stroke="#8f6263" stroke-width="3" opacity=".72"/>`;
    rings += `<path d="M246 ${y - 1.1} Q257 ${y + 2.5} 269 ${y - 1.1}" fill="none" stroke="#f1c9b4" stroke-width="1.15" opacity=".76"/>`;
  }

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Anatomical illustration of human lungs, trachea and branching bronchi");
  svg.style.display = "block";

  svg.innerHTML = `
    <title>Human lungs — the organs of gas exchange</title>
    <defs>
      <radialGradient id="bg" cx="48%" cy="40%" r="72%">
        <stop offset="0" stop-color="#fffdf9"/>
        <stop offset=".58" stop-color="#f1ebe4"/>
        <stop offset="1" stop-color="#d8cec5"/>
      </radialGradient>
      <radialGradient id="halo">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".82"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="rightGrad" cx="31%" cy="23%" r="82%">
        <stop offset="0" stop-color="#e8a39b"/>
        <stop offset=".3" stop-color="#d38786"/>
        <stop offset=".67" stop-color="#b76672"/>
        <stop offset="1" stop-color="#794557"/>
      </radialGradient>
      <radialGradient id="leftGrad" cx="35%" cy="22%" r="84%">
        <stop offset="0" stop-color="#e5a099"/>
        <stop offset=".31" stop-color="#ce8082"/>
        <stop offset=".69" stop-color="#ac5d6c"/>
        <stop offset="1" stop-color="#754355"/>
      </radialGradient>
      <linearGradient id="baseShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset=".45" stop-color="#542f47" stop-opacity="0"/>
        <stop offset="1" stop-color="#542f47" stop-opacity=".44"/>
      </linearGradient>
      <linearGradient id="rightMedial" x1="0" y1="0" x2="1" y2="0">
        <stop offset=".55" stop-color="#502e44" stop-opacity="0"/>
        <stop offset="1" stop-color="#502e44" stop-opacity=".38"/>
      </linearGradient>
      <linearGradient id="leftMedial" x1="1" y1="0" x2="0" y2="0">
        <stop offset=".55" stop-color="#502e44" stop-opacity="0"/>
        <stop offset="1" stop-color="#502e44" stop-opacity=".4"/>
      </linearGradient>
      <linearGradient id="tracheaGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#93676a"/>
        <stop offset=".19" stop-color="#c89686"/>
        <stop offset=".48" stop-color="#ebc3aa"/>
        <stop offset=".72" stop-color="#c49182"/>
        <stop offset="1" stop-color="#80575e"/>
      </linearGradient>
      <radialGradient id="hilum">
        <stop offset="0" stop-color="#553649" stop-opacity=".55"/>
        <stop offset="1" stop-color="#553649" stop-opacity="0"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#593a45" flood-opacity=".28"/>
      </filter>
      <filter id="blur"><feGaussianBlur stdDeviation="9"/></filter>
      <filter id="soft"><feGaussianBlur stdDeviation="2.2"/></filter>
      <filter id="noise" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".68" numOctaves="3" seed="17"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <clipPath id="clipR"><path d="${rightLung}"/></clipPath>
      <clipPath id="clipL"><path d="${leftLung}"/></clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="256" cy="238" rx="235" ry="225" fill="url(#halo)"/>
    <path d="M57 439 Q256 470 455 439" fill="none" stroke="#9d8d84" stroke-width="1" opacity=".12"/>
    <ellipse cx="256" cy="444" rx="183" ry="14" fill="#694b52" opacity=".2" filter="url(#blur)"/>

    <path d="M252 115 C244 180 242 269 254 387 C258 413 275 420 286 394 C303 350 304 278 286 223 C274 184 272 144 270 115Z" fill="#795463" opacity=".08" filter="url(#soft)"/>

    <g filter="url(#shadow)">
      <path d="${rightLung}" fill="url(#rightGrad)" stroke="#774554" stroke-width="1.2"/>
      <path d="${leftLung}" fill="url(#leftGrad)" stroke="#724252" stroke-width="1.2"/>
    </g>

    <g clip-path="url(#clipR)">
      <rect x="45" y="80" width="205" height="365" fill="url(#baseShade)"/>
      <rect x="45" y="80" width="205" height="365" fill="url(#rightMedial)"/>
      <path d="M54 248 C111 227 175 225 238 241 L238 282 C175 264 111 270 53 291Z" fill="#eaa099" opacity=".09"/>
      <path d="M67 364 C125 330 179 285 235 247 L239 431 L64 440Z" fill="#66384e" opacity=".09"/>
    </g>
    <g clip-path="url(#clipL)">
      <rect x="267" y="80" width="202" height="365" fill="url(#baseShade)"/>
      <rect x="267" y="80" width="202" height="365" fill="url(#leftMedial)"/>
      <path d="M279 242 C337 278 397 324 457 348 L462 438 L278 438Z" fill="#60364b" opacity=".1"/>
    </g>

    ${tissue("clipR", 520)}
    ${tissue("clipL", 500)}
    ${vessels("clipR", "right")}
    ${vessels("clipL", "left")}

    <ellipse cx="220" cy="190" rx="38" ry="43" fill="url(#hilum)"/>
    <ellipse cx="297" cy="190" rx="38" ry="43" fill="url(#hilum)"/>

    ${smallAirways("clipR", "right")}
    ${smallAirways("clipL", "left")}
    ${airwaySVG}

    <g fill="none" stroke-linecap="round">
      <path d="M57 244 C110 228 174 226 234 240" stroke="#62394b" stroke-width="3.2" opacity=".48"/>
      <path d="M58 242 C112 227 174 226 233 239" stroke="#f3b0a5" stroke-width=".9" opacity=".48"/>
      <path d="M65 361 C123 330 179 284 234 243" stroke="#61374a" stroke-width="3.4" opacity=".52"/>
      <path d="M66 359 C124 328 179 283 233 242" stroke="#efaaa2" stroke-width=".9" opacity=".42"/>
      <path d="M281 242 C337 278 396 324 453 349" stroke="#5e3649" stroke-width="3.4" opacity=".5"/>
      <path d="M282 240 C338 277 397 322 453 347" stroke="#efa9a1" stroke-width=".9" opacity=".43"/>
    </g>

    <g clip-path="url(#clipR)" opacity=".12" style="mix-blend-mode:multiply">
      <rect x="48" y="82" width="198" height="360" filter="url(#noise)"/>
    </g>
    <g clip-path="url(#clipL)" opacity=".12" style="mix-blend-mode:multiply">
      <rect x="268" y="82" width="198" height="360" filter="url(#noise)"/>
    </g>

    <g fill="none" stroke-linecap="round">
      <path d="M104 121 C78 157 66 204 65 255" stroke="#ffd5c4" stroke-width="5" opacity=".22" filter="url(#soft)"/>
      <path d="M137 102 C159 92 181 95 197 105" stroke="#ffe0ce" stroke-width="4" opacity=".3" filter="url(#soft)"/>
      <path d="M399 121 C428 156 442 206 445 253" stroke="#ffd2c1" stroke-width="4.5" opacity=".2" filter="url(#soft)"/>
      <path d="M320 107 C340 94 363 94 382 102" stroke="#ffe0ce" stroke-width="4" opacity=".28" filter="url(#soft)"/>
      <path d="M82 411 C117 430 165 428 207 417" stroke="#f1a59e" stroke-width="2" opacity=".3"/>
      <path d="M306 417 C350 430 397 429 428 410" stroke="#efa29b" stroke-width="2" opacity=".28"/>
      <path d="M57 268 C55 319 61 373 75 399" stroke="#f4b1a7" stroke-width="1.4" opacity=".28"/>
      <path d="M456 268 C457 319 451 371 438 398" stroke="#efaaa3" stroke-width="1.3" opacity=".25"/>
    </g>

    <path d="M247 36 C246 73 245 111 246 140 C246 150 251 156 257 158 C264 156 269 150 269 140 C270 106 270 70 269 36Z" fill="#62434e" opacity=".25" transform="translate(2 3)" filter="url(#soft)"/>
    <path d="M244 36 C244 75 244 111 245 140 C245 150 250 156 257 159 C264 156 270 150 270 140 C270 105 270 70 270 36Z" fill="url(#tracheaGrad)" stroke="#80575e" stroke-width="1"/>
    <path d="M243 35 L241 25 Q256 15 273 25 L270 36 Q257 42 243 35Z" fill="url(#tracheaGrad)" stroke="#8a6063" stroke-width="1"/>
    <ellipse cx="257" cy="25" rx="15.5" ry="5.2" fill="#b7857b" stroke="#825960" stroke-width="1"/>
    <ellipse cx="257" cy="24.5" rx="11.2" ry="3.1" fill="#4e3d46"/>
    <path d="M248 39 C248 74 248 110 249 137" fill="none" stroke="#ffe0c4" stroke-width="2.1" opacity=".43"/>
    ${rings}
    <path d="M248 145 Q256 153 266 145" fill="none" stroke="#f0c5aa" stroke-width="2" opacity=".55"/>

    <path d="M244 35 C244 76 244 112 245 140 C245 150 250 156 257 159 C264 156 270 150 270 140" fill="none" stroke="#f4c6ae" stroke-width=".7" opacity=".38"/>
  `;

  stage.appendChild(svg);
}