async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#f3eee6";
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Anatomical illustration of the human lungs, trachea, and branching bronchi");
  stage.appendChild(svg);

  const left = "M218 103 C203 84 185 94 166 111 C129 142 101 194 84 249 C70 292 63 347 69 390 C73 417 94 435 125 433 C158 431 196 417 218 400 C234 387 235 367 229 344 C223 319 221 295 226 273 C234 247 234 222 231 192 C229 153 230 120 218 103Z";
  const right = "M293 102 C309 87 326 99 342 114 C374 144 403 194 422 246 C438 290 447 342 444 386 C443 414 429 432 403 433 C374 435 340 423 312 409 C298 402 290 391 294 375 C300 355 314 343 314 321 C313 301 295 288 288 273 C279 255 279 232 280 208 C282 168 279 119 293 102Z";

  svg.innerHTML = `
  <defs>
    <radialGradient id="paper"><stop stop-color="#fffdf7"/><stop offset="1" stop-color="#e9e3d9"/></radialGradient>
    <linearGradient id="lungL" x1="0" y1="0" x2="1" y2=".25">
      <stop stop-color="#8f4349"/><stop offset=".18" stop-color="#cc7778"/>
      <stop offset=".42" stop-color="#edaaa0"/><stop offset=".7" stop-color="#d78b85"/>
      <stop offset="1" stop-color="#914851"/>
    </linearGradient>
    <linearGradient id="lungR" x1="0" y1="0" x2="1" y2=".1">
      <stop stop-color="#8f434c"/><stop offset=".28" stop-color="#d98c87"/>
      <stop offset=".57" stop-color="#edaaa0"/><stop offset=".83" stop-color="#cb7477"/>
      <stop offset="1" stop-color="#9d4f58"/>
    </linearGradient>
    <radialGradient id="glow" cx=".42" cy=".27" r=".76">
      <stop stop-color="#ffdcc0" stop-opacity=".36"/>
      <stop offset=".55" stop-color="#e49c91" stop-opacity="0"/>
      <stop offset="1" stop-color="#612633" stop-opacity=".36"/>
    </radialGradient>
    <linearGradient id="tube">
      <stop stop-color="#7d7072"/><stop offset=".16" stop-color="#b0a4a0"/>
      <stop offset=".38" stop-color="#f1e1cb"/><stop offset=".65" stop-color="#e8d9c3"/>
      <stop offset=".87" stop-color="#b9a99b"/><stop offset="1" stop-color="#7c7171"/>
    </linearGradient>
    <linearGradient id="cartilage" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#f5e9d3"/><stop offset=".48" stop-color="#d9cebb"/>
      <stop offset="1" stop-color="#9a8a80"/>
    </linearGradient>
    <filter id="shadow" x="-40%" y="-20%" width="180%" height="160%">
      <feGaussianBlur stdDeviation="9"/>
    </filter>
    <filter id="tissue" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".105" numOctaves="4" seed="14" result="noise"/>
      <feColorMatrix in="noise" type="saturate" values="0"/>
      <feComposite in2="SourceGraphic" operator="in"/>
      <feBlend in="SourceGraphic" mode="soft-light"/>
    </filter>
    <filter id="soft"><feGaussianBlur stdDeviation="1.5"/></filter>
    <clipPath id="lungs"><path d="${left}"/><path d="${right}"/></clipPath>
    <clipPath id="leftClip"><path d="${left}"/></clipPath>
    <clipPath id="rightClip"><path d="${right}"/></clipPath>
  </defs>
  <rect width="512" height="512" fill="url(#paper)"/>
  <ellipse cx="258" cy="448" rx="170" ry="12" fill="#645148" opacity=".09" filter="url(#shadow)"/>
  <g transform="translate(2 8)" fill="#563b3d" opacity=".22" filter="url(#shadow)">
    <path d="${left}"/><path d="${right}"/>
    <path d="M242 57H270V206L303 242L286 257L255 226L223 252L209 237L242 206Z"/>
  </g>
  <path d="${left}" fill="url(#lungL)" stroke="#97545a" stroke-width="1"/>
  <path d="${right}" fill="url(#lungR)" stroke="#97545a" stroke-width="1"/>
  <g clip-path="url(#lungs)" filter="url(#tissue)" opacity=".55">
    <rect x="60" y="88" width="390" height="352" fill="#d28d87"/>
  </g>
  <g fill="url(#glow)"><path d="${left}"/><path d="${right}"/></g>`;

  let seed = 3204;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  let texture = "";
  for (let i = 0; i < 1800; i++) {
    const x = 68 + random() * 378, y = 96 + random() * 335;
    const rx = .35 + random() * 1.4;
    texture += `<ellipse cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" rx="${rx.toFixed(2)}" ry="${(rx * .7).toFixed(2)}" fill="${random() > .45 ? "#763f50" : "#ffdac3"}" opacity="${(.035 + random() * .09).toFixed(3)}"/>`;
  }
  svg.insertAdjacentHTML("beforeend", `<g clip-path="url(#lungs)">${texture}</g>`);

  let capillaries = "";
  function vein(x, y, angle, length, width, depth, color) {
    const ex = x + Math.cos(angle) * length;
    const ey = y + Math.sin(angle) * length;
    capillaries += `<path d="M${x} ${y} Q${x + Math.cos(angle + .17) * length * .52} ${y + Math.sin(angle + .17) * length * .52} ${ex} ${ey}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
    if (depth > 0) {
      vein(ex, ey, angle - .28 - random() * .45, length * (.59 + random() * .17), width * .65, depth - 1, color);
      vein(ex, ey, angle + .28 + random() * .45, length * (.59 + random() * .17), width * .65, depth - 1, color);
    }
  }
  vein(218, 250, -2.35, 46, 2.7, 5, "#823b55");
  vein(216, 278, 2.18, 55, 2.6, 5, "#944b62");
  vein(296, 250, -.83, 53, 2.8, 5, "#854358");
  vein(315, 293, .98, 49, 2.2, 5, "#8c4560");
  svg.insertAdjacentHTML("beforeend", `<g clip-path="url(#lungs)" opacity=".19">${capillaries}</g>`);

  svg.insertAdjacentHTML("beforeend", `
  <g fill="none" clip-path="url(#lungs)">
    <path d="M83 268 C121 282 166 285 224 272" stroke="#743a46" stroke-width="4" opacity=".16" filter="url(#soft)"/>
    <path d="M82 267 C123 279 172 283 225 271" stroke="#955159" stroke-width="1.5" opacity=".65"/>
    <path d="M84 269 C126 282 175 286 222 274" stroke="#f7b9a9" stroke-width="1.1" opacity=".54"/>
    <path d="M219 229 C193 285 151 341 82 384" stroke="#813e49" stroke-width="5" opacity=".19" filter="url(#soft)"/>
    <path d="M220 229 C194 286 147 346 80 385" stroke="#99535a" stroke-width="1.7" opacity=".75"/>
    <path d="M219 234 C190 297 145 351 81 388" stroke="#edb0a0" stroke-width="1.25" opacity=".58"/>
    <path d="M289 235 C317 291 362 347 438 380" stroke="#763746" stroke-width="5" opacity=".2" filter="url(#soft)"/>
    <path d="M289 235 C317 291 362 347 438 380" stroke="#9a515a" stroke-width="1.8" opacity=".8"/>
    <path d="M290 241 C322 302 368 353 440 384" stroke="#f2b2a1" stroke-width="1.3" opacity=".56"/>
  </g>`);

  let branches = [];
  function bronchus(x, y, a, len, w, depth) {
    const ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len;
    const d = `M${x.toFixed(2)} ${y.toFixed(2)} Q${(x + Math.cos(a - .1) * len * .55).toFixed(2)} ${(y + Math.sin(a - .1) * len * .55).toFixed(2)} ${ex.toFixed(2)} ${ey.toFixed(2)}`;
    branches.push({d, w});
    if (depth > 0) {
      bronchus(ex, ey, a - .34 - random() * .26, len * (.63 + random() * .12), w * .61, depth - 1);
      bronchus(ex, ey, a + .36 + random() * .25, len * (.63 + random() * .12), w * .6, depth - 1);
    }
  }
  bronchus(223, 236, -2.18, 48, 10, 4);
  bronchus(217, 246, 2.8, 45, 9, 4);
  bronchus(219, 250, 1.96, 57, 12, 4);
  bronchus(289, 239, -.92, 48, 10, 4);
  bronchus(299, 252, .35, 47, 9, 4);
  bronchus(301, 258, 1.05, 57, 12, 4);
  let airway = "";
  for (const b of branches) airway += `<path d="${b.d}" stroke="#753e48" stroke-width="${b.w + 3}" opacity=".15"/>`;
  for (const b of branches) airway += `<path d="${b.d}" stroke="#b29e95" stroke-width="${b.w}"/><path d="${b.d}" stroke="#e4cfba" stroke-width="${b.w * .66}"/>`;
  svg.insertAdjacentHTML("beforeend", `<g clip-path="url(#lungs)" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".68">${airway}</g>`);

  svg.insertAdjacentHTML("beforeend", `
  <path d="M241 57 C242 103 240 160 241 199 C241 212 234 220 213 235 L220 251 C235 243 248 234 255 222 C264 237 277 250 296 260 L307 245 C287 232 271 215 270 201 L270 57Z"
    fill="url(#tube)" stroke="#887a75" stroke-width="1.3"/>
  <path d="M247 63 C248 112 245 163 247 197 C248 208 246 215 238 223" fill="none" stroke="#fff3d9" stroke-width="3" opacity=".4"/>
  <path d="M255 220 C257 213 257 204 257 196" fill="none" stroke="#786d6a" stroke-width="2" opacity=".45"/>
  `);

  let rings = "";
  for (let i = 0; i < 15; i++) {
    const y = 61 + i * 9.2;
    const x = 241 + Math.sin(i * .35) * .55;
    rings += `<path d="M${x} ${y} Q255 ${y + 5} 270 ${y} L270 ${y + 5.5} Q255 ${y + 10.7} ${x} ${y + 5.5}Z" fill="url(#cartilage)" stroke="#9a8a80" stroke-width=".55"/>
    <path d="M${x + 3} ${y + .9} Q255 ${y + 4.7} 267 ${y + 1}" fill="none" stroke="#fff1da" stroke-width="1" opacity=".75"/>`;
  }
  for (let i = 0; i < 5; i++) {
    const x = 239 - i * 4.5, y = 218 + i * 4.4;
    rings += `<path d="M${x - 5} ${y - 3} Q${x + 1} ${y + 1} ${x + 5} ${y + 8}" fill="none" stroke="#eee0c9" stroke-width="3.7"/>
    <path d="M${x - 5.5} ${y - 1} Q${x} ${y + 3} ${x + 3.5} ${y + 9}" fill="none" stroke="#96867c" stroke-width=".8"/>`;
    const xx = 273 + i * 5.9, yy = 223 + i * 5.8;
    rings += `<path d="M${xx + 5} ${yy - 5} Q${xx - 1} ${yy} ${xx - 5} ${yy + 7}" fill="none" stroke="#e9dcc5" stroke-width="4"/>
    <path d="M${xx + 6} ${yy - 3} Q${xx} ${yy + 2} ${xx - 3} ${yy + 9}" fill="none" stroke="#96867c" stroke-width=".8"/>`;
  }
  svg.insertAdjacentHTML("beforeend", rings);
  svg.insertAdjacentHTML("beforeend", `
    <ellipse cx="255.5" cy="57" rx="14.5" ry="4.2" fill="#b3a092" stroke="#e8d8c1" stroke-width="1.4"/>
    <ellipse cx="255.5" cy="57" rx="10.8" ry="2.1" fill="#6d5a55" opacity=".8"/>
    <path d="M205 101 C175 104 139 149 116 195" fill="none" stroke="#ffe0c4" stroke-width="2.1" opacity=".34"/>
    <path d="M309 102 C343 120 371 159 388 196" fill="none" stroke="#ffe0c4" stroke-width="2" opacity=".3"/>
    <path d="M76 399 C89 431 131 428 167 416" fill="none" stroke="#f4baa7" stroke-width="1.6" opacity=".35"/>
    <path d="M340 418 C390 439 430 431 439 405" fill="none" stroke="#e8a394" stroke-width="1.5" opacity=".35"/>
  `);
}