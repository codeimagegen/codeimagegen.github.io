async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    position: "relative",
    background: "#101015"
  });

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("aria-label", "Six ornate vintage silver tablespoons on dark velvet");

  svg.innerHTML = `
    <defs>
      <radialGradient id="velvet" cx="48%" cy="43%" r="76%">
        <stop offset="0" stop-color="#302a30"/>
        <stop offset=".48" stop-color="#211d23"/>
        <stop offset="1" stop-color="#0c0c12"/>
      </radialGradient>
      <linearGradient id="clothFold" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#b6a8b2" stop-opacity="0"/>
        <stop offset=".47" stop-color="#c4b6bd" stop-opacity=".045"/>
        <stop offset=".52" stop-color="#030309" stop-opacity=".12"/>
        <stop offset="1" stop-color="#b6a8b2" stop-opacity="0"/>
      </linearGradient>
      <filter id="clothNoise" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" seed="8"/>
        <feColorMatrix values="0.22 0 0 0 0.36  0 0.18 0 0 0.32  0 0 0.2 0 0.36  0 0 0 .17 0"/>
      </filter>
      <linearGradient id="silver" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#555b62"/>
        <stop offset=".12" stop-color="#f4f6f4"/>
        <stop offset=".27" stop-color="#aeb5b8"/>
        <stop offset=".42" stop-color="#fff"/>
        <stop offset=".57" stop-color="#858d92"/>
        <stop offset=".73" stop-color="#e9ece9"/>
        <stop offset=".88" stop-color="#aab0b3"/>
        <stop offset="1" stop-color="#555b61"/>
      </linearGradient>
      <radialGradient id="bowlSilver" cx="36%" cy="28%" r="84%">
        <stop offset="0" stop-color="#fff"/>
        <stop offset=".17" stop-color="#dce1e2"/>
        <stop offset=".36" stop-color="#8f989d"/>
        <stop offset=".52" stop-color="#f2f4f1"/>
        <stop offset=".68" stop-color="#a3aaae"/>
        <stop offset=".84" stop-color="#e5e8e5"/>
        <stop offset="1" stop-color="#626970"/>
      </radialGradient>
      <linearGradient id="engrave" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#555d62"/>
        <stop offset=".28" stop-color="#fff"/>
        <stop offset=".52" stop-color="#687178"/>
        <stop offset=".76" stop-color="#fff"/>
        <stop offset="1" stop-color="#545b61"/>
      </linearGradient>
      <filter id="spoonShadow" x="-60%" y="-20%" width="220%" height="150%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="blur"/>
        <feOffset dy="4" dx="2" result="offset"/>
        <feComponentTransfer><feFuncA type="linear" slope=".52"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="softHighlight" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="1.2"/>
      </filter>
    </defs>
    <rect width="512" height="512" fill="url(#velvet)"/>
    <path d="M-20 80 Q115 145 270 78 T545 92 M-35 350 Q120 285 270 363 T550 330"
      fill="none" stroke="url(#clothFold)" stroke-width="68" opacity=".8"/>
    <rect width="512" height="512" filter="url(#clothNoise)" opacity=".32"/>
    <path d="M0 0H512V512H0Z" fill="none" stroke="#050509" stroke-width="18" opacity=".34"/>
  `;

  const spoonXs = [47, 131, 215, 299, 383, 467];
  const tilts = [-2.2, 1.4, -1, 1.8, -1.5, 1.2];

  spoonXs.forEach((x, i) => {
    const g = document.createElementNS(NS, "g");
    g.setAttribute("transform", `translate(${x} 20) rotate(${tilts[i]} 0 235)`);
    g.setAttribute("filter", "url(#spoonShadow)");

    g.innerHTML = `
      <!-- long chased handle -->
      <path d="M-5.7 132
        C-7.1 151 -6.2 165 -4.4 180
        C-8.1 194 -8.6 207 -5.1 220
        C-8.5 234 -8.7 247 -5.2 261
        C-9.1 276 -8.2 290 -4.7 304
        C-8.2 320 -7.8 334 -4.2 348
        C-7.2 365 -7.4 379 -4.1 393
        C-7.1 408 -8.7 421 -8.4 435
        C-8 446 -3.7 455 0 462
        C3.7 455 8 446 8.4 435
        C8.7 421 7.1 408 4.1 393
        C7.4 379 7.2 365 4.2 348
        C7.8 334 8.2 320 4.7 304
        C8.2 290 9.1 276 5.2 261
        C8.7 247 8.5 234 5.1 220
        C8.6 207 8.1 194 4.4 180
        C6.2 165 7.1 151 5.7 132Z"
        fill="url(#silver)" stroke="#747a7d" stroke-width="1.1"/>
      <!-- bowl -->
      <path d="M0 147
        C-4.5 141 -13.7 129 -19.6 114
        C-27.3 94 -27.2 64 -23.4 41
        C-19.7 18 -10.9 4 0 1
        C10.9 4 19.7 18 23.4 41
        C27.2 64 27.3 94 19.6 114
        C13.7 129 4.5 141 0 147Z"
        fill="url(#bowlSilver)" stroke="#6d7478" stroke-width="1.5"/>
      <!-- bowl rim and reflective basin -->
      <path d="M0 139 C-9 130 -18 113 -21 92 C-25 60 -20 22 -5 8"
        fill="none" stroke="#fff" stroke-width="1.3" opacity=".65"/>
      <path d="M0 139 C9 130 18 113 21 92 C25 60 20 22 5 8"
        fill="none" stroke="#566067" stroke-width="1.1" opacity=".8"/>
      <path d="M-15 31 C-19 58 -18 89 -12 109 C-8 121 -4 128 0 132
        C5 124 12 109 15 91 C19 64 15 37 8 21
        C4 13 -3 12 -8 20Z"
        fill="none" stroke="#fff" stroke-width="1" opacity=".46"/>
      <path d="M-12 55 C-7 48 -4 46 0 48 C4 46 8 49 12 56
        M-14 73 C-7 67 -4 65 0 67 C4 65 8 67 14 73"
        fill="none" stroke="#687178" stroke-width=".8" opacity=".6"/>
      <path d="M-8 94 C-4 88 -2 86 0 86 C2 86 5 89 8 94
        M-5 112 Q0 108 5 112"
        fill="none" stroke="#f9fbfa" stroke-width=".8" opacity=".7"/>

      <!-- ornamental shoulder and raised central stem -->
      <path d="M-5 145 Q0 151 5 145 M-5 155 Q0 161 5 155
        M-4.5 169 Q0 174 4.5 169 M-4 184 Q0 188 4 184"
        fill="none" stroke="url(#engrave)" stroke-width="1.2"/>
      <path d="M0 163 C-3 174 3 181 0 193
        C-4 202 4 211 0 221
        C-4 231 4 241 0 251
        C-4 261 4 271 0 281
        C-4 291 4 301 0 311
        C-4 321 4 331 0 341
        C-4 351 4 361 0 371
        C-4 381 4 391 0 401
        C-3 412 2 419 0 430"
        fill="none" stroke="#f7f8f5" stroke-width="1" opacity=".78"/>
      <path d="M-2.2 178 C-1 188 -1 196 -2.6 203
        M2.2 218 C1 228 1 237 2.6 245
        M-2.2 258 C-1 268 -1 277 -2.6 285
        M2.2 298 C1 308 1 317 2.6 325
        M-2.2 338 C-1 348 -1 357 -2.6 365
        M2.2 378 C1 388 1 397 2.6 405"
        fill="none" stroke="#5f676d" stroke-width=".85" opacity=".84"/>

      <!-- repeated engraved acanthus leaves -->
      <g fill="none" stroke="url(#engrave)" stroke-width="1">
        <path d="M-4 196 Q-10 190 -7 184 Q-3 187 -2 193 Q-1 187 2 185 Q4 190 1 196"/>
        <path d="M4 207 Q10 201 7 195 Q3 198 2 204 Q1 198 -2 196 Q-4 201 -1 207"/>
        <path d="M-4 236 Q-10 230 -7 224 Q-3 227 -2 233 Q-1 227 2 225 Q4 230 1 236"/>
        <path d="M4 247 Q10 241 7 235 Q3 238 2 244 Q1 238 -2 236 Q-4 241 -1 247"/>
        <path d="M-4 276 Q-10 270 -7 264 Q-3 267 -2 273 Q-1 267 2 265 Q4 270 1 276"/>
        <path d="M4 287 Q10 281 7 275 Q3 278 2 284 Q1 278 -2 276 Q-4 281 -1 287"/>
        <path d="M-4 316 Q-10 310 -7 304 Q-3 307 -2 313 Q-1 307 2 305 Q4 310 1 316"/>
        <path d="M4 327 Q10 321 7 315 Q3 318 2 324 Q1 318 -2 316 Q-4 321 -1 327"/>
        <path d="M-4 356 Q-10 350 -7 344 Q-3 347 -2 353 Q-1 347 2 345 Q4 350 1 356"/>
        <path d="M4 367 Q10 361 7 355 Q3 358 2 364 Q1 358 -2 356 Q-4 361 -1 367"/>
        <path d="M-4 396 Q-10 390 -7 384 Q-3 387 -2 393 Q-1 387 2 385 Q4 390 1 396"/>
        <path d="M4 407 Q10 401 7 395 Q3 398 2 404 Q1 398 -2 396 Q-4 401 -1 407"/>
      </g>

      <!-- small beaded borders and floral finial -->
      <path d="M-5 180 Q0 176 5 180 M-5 220 Q0 216 5 220
        M-5 260 Q0 256 5 260 M-5 300 Q0 296 5 300
        M-5 340 Q0 336 5 340 M-5 380 Q0 376 5 380
        M-6 418 Q0 413 6 418"
        fill="none" stroke="#fff" stroke-width=".85" opacity=".9"/>
      <path d="M0 426
        C-5 420 -10 422 -10 428 C-9 432 -4 433 0 429
        C4 433 9 432 10 428 C10 422 5 420 0 426Z
        M0 430 C-6 435 -6 442 0 448 C6 442 6 435 0 430Z
        M-2 437 Q-8 436 -7 442 M2 437 Q8 436 7 442"
        fill="url(#silver)" stroke="#737a7e" stroke-width=".9"/>
      <circle cx="0" cy="427" r="2.2" fill="#f8faf8" stroke="#687076" stroke-width=".7"/>
      <path d="M0 450 Q-4 454 0 462 Q4 454 0 450Z"
        fill="url(#silver)" stroke="#687076" stroke-width=".8"/>
    `;
    svg.appendChild(g);
  });

  stage.appendChild(svg);
}