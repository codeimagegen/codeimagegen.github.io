async function render(stage) {
  const trees = [];
  let seed = 73;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  function pine(x, base, h, color, width = 1) {
    const w = h * 0.34 * width;
    const trunk = `<path d="M${x} ${base}v-${h * 0.72}" stroke="#493f31" stroke-width="${Math.max(1, h * 0.035)}" opacity=".75"/>`;
    let branches = "";
    for (let i = 0; i < 4; i++) {
      const y = base - h * (0.24 + i * 0.17);
      const half = w * (0.88 - i * 0.13);
      branches += `<path d="M${x} ${y - h * .18} L${x - half} ${y + h * .06} Q${x} ${y - h * .02} ${x + half} ${y + h * .06} Z" fill="${color}" />`;
    }
    return trunk + branches;
  }

  // Distant forest layers, varied in height and color for a natural valley.
  for (let layer = 0; layer < 3; layer++) {
    const base = [307, 324, 349][layer];
    const palette = [
      ["#52685c", "#637566", "#74836e"],
      ["#344f43", "#3d5b49", "#49664f"],
      ["#1e4238", "#294d3e", "#355744"]
    ][layer];
    let x = -8;
    while (x < 520) {
      const h = (35 + rand() * 48) * (layer === 0 ? 0.72 : layer === 1 ? 0.9 : 1);
      trees.push(pine(x, base + rand() * 9, h, palette[Math.floor(rand() * palette.length)], 0.75 + rand() * 0.6));
      x += 8 + rand() * 15;
    }
  }

  const clouds = [
    `<g opacity=".78" fill="#fff"><ellipse cx="95" cy="83" rx="42" ry="13"/><ellipse cx="120" cy="76" rx="27" ry="17"/><ellipse cx="145" cy="84" rx="33" ry="12"/></g>`,
    `<g opacity=".69" fill="#f8fbfa"><ellipse cx="344" cy="111" rx="36" ry="12"/><ellipse cx="366" cy="103" rx="24" ry="17"/><ellipse cx="389" cy="112" rx="31" ry="11"/></g>`,
    `<g opacity=".54" fill="#fff"><ellipse cx="230" cy="48" rx="25" ry="8"/><ellipse cx="247" cy="43" rx="17" ry="11"/><ellipse cx="263" cy="49" rx="22" ry="8"/></g>`
  ].join("");

  const deckBoards = [];
  for (let y = 356; y < 520; y += 13) {
    deckBoards.push(`<path d="M0 ${y} L512 ${y - 9}" stroke="#634a35" stroke-width="1" opacity=".62"/>`);
    deckBoards.push(`<path d="M0 ${y + 2} L512 ${y - 7}" stroke="#c39a68" stroke-width="1" opacity=".28"/>`);
  }
  for (let x = 22; x < 512; x += 94) {
    deckBoards.push(`<path d="M${x} 355 L${x - 14} 512" stroke="#59432f" stroke-width="2" opacity=".58"/>`);
  }

  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" role="img" aria-label="Arctic Spas hot tub on a wooden deck overlooking a forested mountain valley and lake">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#76a7c5"/><stop offset=".55" stop-color="#c3d7df"/><stop offset="1" stop-color="#e7e2ce"/></linearGradient>
      <linearGradient id="lake" x2="0" y2="1"><stop stop-color="#7fa9ae"/><stop offset=".45" stop-color="#537f83"/><stop offset="1" stop-color="#335d62"/></linearGradient>
      <linearGradient id="mountain" x2=".2" y2="1"><stop stop-color="#728892"/><stop offset=".55" stop-color="#61766f"/><stop offset="1" stop-color="#486455"/></linearGradient>
      <linearGradient id="tubShell" x2=".1" y2="1"><stop stop-color="#45545b"/><stop offset=".42" stop-color="#202d34"/><stop offset="1" stop-color="#111b21"/></linearGradient>
      <linearGradient id="rim" x2="0" y2="1"><stop stop-color="#f0ece0"/><stop offset=".55" stop-color="#b6b5a9"/><stop offset="1" stop-color="#777d79"/></linearGradient>
      <linearGradient id="water" x2=".2" y2="1"><stop stop-color="#244e54"/><stop offset=".55" stop-color="#173d42"/><stop offset="1" stop-color="#0e2e35"/></linearGradient>
      <linearGradient id="wood" x2="0" y2="1"><stop stop-color="#aa8054"/><stop offset=".45" stop-color="#8b6543"/><stop offset="1" stop-color="#684a32"/></linearGradient>
      <radialGradient id="sunGlow"><stop stop-color="#f8eed5" stop-opacity=".55"/><stop offset="1" stop-color="#f8eed5" stop-opacity="0"/></radialGradient>
      <filter id="soft"><feGaussianBlur stdDeviation="7"/></filter>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" seed="8"/>
        <feColorMatrix values=".26 0 0 0 .38 .26 0 0 0 .35 .26 0 0 0 .30 0 0 0 .13 0"/>
      </filter>
      <clipPath id="waterClip"><path d="M111 278 Q122 263 145 263 L370 264 Q397 265 407 282 L396 324 Q389 337 366 339 L145 337 Q121 335 111 319 Z"/></clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <ellipse cx="74" cy="99" rx="145" ry="115" fill="url(#sunGlow)"/>
    ${clouds}
    <path d="M0 210 L65 150 102 176 165 106 213 161 270 112 319 157 373 99 426 155 469 127 512 160 512 282 0 282Z" fill="#93a7a4" opacity=".55"/>
    <path d="M0 228 L69 166 101 194 164 122 208 174 268 132 318 178 371 116 420 171 464 145 512 175 512 294 0 294Z" fill="url(#mountain)"/>
    <path d="M142 146 L164 122 181 144 168 139 160 151 153 140Z M350 140 L371 116 391 143 378 134 370 148 363 137Z M248 148 L268 132 285 151 271 145 264 155Z" fill="#d9e0dc" opacity=".78"/>
    <path d="M0 230 Q78 209 143 224 T276 220 T405 217 T512 222 L512 343 L0 343Z" fill="url(#lake)"/>
    <path d="M0 239 Q80 225 148 237 T292 230 T512 235" fill="none" stroke="#d1ded5" stroke-width="2" opacity=".45"/>
    <path d="M20 258 Q105 249 176 257 M332 251 Q415 244 493 251 M48 279 Q112 273 160 279 M372 270 Q438 263 506 270" fill="none" stroke="#bdd1ca" stroke-width="1.5" opacity=".32"/>
    <path d="M0 294 Q77 277 130 293 Q185 310 243 288 Q304 267 367 291 Q433 315 512 286 L512 355 L0 355Z" fill="#536b52" opacity=".78"/>
    <g>${trees.join("")}</g>

    <path d="M0 350 L512 337 L512 512 L0 512Z" fill="url(#wood)"/>
    <g>${deckBoards.join("")}</g>
    <path d="M0 356 L512 343" stroke="#d1ad7b" stroke-width="3" opacity=".48"/>
    <ellipse cx="263" cy="444" rx="204" ry="36" fill="#111714" opacity=".53" filter="url(#soft)"/>

    <!-- Hot tub cabinet -->
    <path d="M90 291 Q93 278 112 276 L394 279 Q416 281 423 296 L415 438 Q412 457 391 462 L125 462 Q101 459 97 442Z" fill="url(#tubShell)" stroke="#121c20" stroke-width="3"/>
    <path d="M98 332 Q156 345 255 344 Q345 344 417 330 L413 438 Q409 456 390 459 L126 459 Q103 456 100 439Z" fill="#202a2e" opacity=".63"/>
    <path d="M103 363 Q154 375 252 375 Q346 375 414 360" fill="none" stroke="#536064" stroke-width="2" opacity=".75"/>
    <path d="M103 426 Q182 438 258 438 Q343 438 410 424" fill="none" stroke="#0b1419" stroke-width="3" opacity=".7"/>
    <path d="M121 351 L121 426 M394 350 L394 425" stroke="#627074" stroke-width="1.5" opacity=".5"/>
    <path d="M143 455 L143 462 M372 455 L372 462" stroke="#a49b83" stroke-width="4" opacity=".8"/>

    <!-- Sculpted rim and water -->
    <path d="M91 289 Q93 270 117 266 L385 268 Q412 270 423 289 L410 326 Q405 342 382 347 L130 345 Q105 343 97 324Z" fill="url(#rim)" stroke="#f4f0e5" stroke-width="2"/>
    <path d="M111 278 Q122 263 145 263 L370 264 Q397 265 407 282 L396 324 Q389 337 366 339 L145 337 Q121 335 111 319Z" fill="url(#water)"/>
    <g clip-path="url(#waterClip)">
      <path d="M103 286 Q155 278 205 285 T307 284 T420 282" fill="none" stroke="#91b1a9" stroke-width="2" opacity=".58"/>
      <path d="M114 302 Q166 296 220 302 T325 300 T405 299" fill="none" stroke="#8cb4ad" stroke-width="1.5" opacity=".45"/>
      <path d="M130 322 Q186 317 244 322 T362 320" fill="none" stroke="#80a49d" stroke-width="1.4" opacity=".36"/>
      <ellipse cx="257" cy="281" rx="105" ry="20" fill="#9fc4bb" opacity=".1"/>
      <g fill="#101f22" stroke="#81918c" stroke-width="1.4" opacity=".92">
        <ellipse cx="145" cy="293" rx="7" ry="4"/><ellipse cx="201" cy="285" rx="6" ry="3.5"/>
        <ellipse cx="266" cy="293" rx="7" ry="4"/><ellipse cx="330" cy="285" rx="6" ry="3.5"/>
        <ellipse cx="375" cy="301" rx="7" ry="4"/><ellipse cx="177" cy="321" rx="6" ry="3"/>
        <ellipse cx="291" cy="323" rx="7" ry="3.5"/><ellipse cx="350" cy="318" rx="5" ry="3"/>
      </g>
      <g fill="none" stroke="#d3e1d7" stroke-width="1" opacity=".35">
        <ellipse cx="145" cy="293" rx="11" ry="6"/><ellipse cx="266" cy="293" rx="11" ry="6"/>
        <ellipse cx="375" cy="301" rx="11" ry="6"/>
      </g>
    </g>
    <path d="M107 276 Q127 259 153 260 L369 261 Q395 263 408 278" fill="none" stroke="#fffdf1" stroke-width="3" opacity=".78"/>
    <path d="M100 322 Q114 343 143 344 L371 346 Q398 345 410 326" fill="none" stroke="#7c8580" stroke-width="3" opacity=".75"/>

    <!-- Controls and subtle brand mark -->
    <rect x="373" y="371" width="26" height="17" rx="3" fill="#111a1d" stroke="#697478" stroke-width="1"/>
    <circle cx="380" cy="379" r="2" fill="#8aa59d"/><circle cx="388" cy="379" r="2" fill="#8aa59d"/>
    <text x="255" y="411" text-anchor="middle" fill="#aeb5ae" font-family="Arial, sans-serif" font-size="10" letter-spacing="3" opacity=".72">ARCTIC SPAS</text>
    <path d="M188 416 Q256 420 324 416" stroke="#7c8986" stroke-width="1" opacity=".45"/>
    <rect width="512" height="512" filter="url(#grain)" opacity=".12"/>
  </svg>`;
}