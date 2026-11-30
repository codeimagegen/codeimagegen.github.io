async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#17131a;";

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

  svg.innerHTML = `
  <defs>
    <radialGradient id="velvet" cx="48%" cy="42%" r="75%">
      <stop offset="0" stop-color="#423044"/>
      <stop offset=".42" stop-color="#281d2d"/>
      <stop offset="1" stop-color="#100d15"/>
    </radialGradient>

    <linearGradient id="silver" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#5d6268"/>
      <stop offset=".12" stop-color="#eef1ed"/>
      <stop offset=".28" stop-color="#969da1"/>
      <stop offset=".45" stop-color="#fbfcf8"/>
      <stop offset=".58" stop-color="#9ca2a5"/>
      <stop offset=".78" stop-color="#e3e5df"/>
      <stop offset="1" stop-color="#565b61"/>
    </linearGradient>

    <linearGradient id="bowl" x1=".1" y1="0" x2=".9" y2="1">
      <stop offset="0" stop-color="#71777d"/>
      <stop offset=".16" stop-color="#f8faf5"/>
      <stop offset=".37" stop-color="#aeb4b7"/>
      <stop offset=".58" stop-color="#fafbf7"/>
      <stop offset=".83" stop-color="#858b90"/>
      <stop offset="1" stop-color="#454a51"/>
    </linearGradient>

    <linearGradient id="engrave" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#292d32"/>
      <stop offset=".45" stop-color="#747b7f"/>
      <stop offset=".65" stop-color="#25292f"/>
      <stop offset="1" stop-color="#aeb4b6"/>
    </linearGradient>

    <filter id="clothNoise">
      <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="8"/>
      <feColorMatrix values=".18 0 0 0 0.07 .18 0 0 0 0.04 .18 0 0 0 0.07 0 0 0 .22 0"/>
    </filter>

    <filter id="blur">
      <feGaussianBlur stdDeviation="5"/>
    </filter>

    <filter id="softShadow" x="-30%" y="-30%" width="160%" height="180%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="4"/>
      <feOffset dx="2" dy="5" result="off"/>
      <feFlood flood-color="#000" flood-opacity=".8"/>
      <feComposite in2="off" operator="in"/>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>

    <filter id="metalGlow">
      <feGaussianBlur stdDeviation=".45" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>

    <pattern id="velvetWeave" width="7" height="7" patternUnits="userSpaceOnUse">
      <path d="M0 1.5L7 0M0 5L7 3.5" stroke="#8a6989" stroke-opacity=".08"/>
      <path d="M1 0L0 7M5 0L4 7" stroke="#09070d" stroke-opacity=".14"/>
    </pattern>

    <g id="floral">
      <path d="M0 0 C-7-7-11-4-8 1 C-13 0-12 7-5 6 C-7 12 0 13 2 6 C7 11 12 5 6 2 C11-2 5-8 0 0Z"
            fill="none" stroke="url(#engrave)" stroke-width="1.35"/>
      <circle cx="0" cy="2" r="1.8" fill="#4b5055"/>
      <path d="M-2 7Q0 14 4 17M3 12Q8 11 11 7M1 14Q-4 17-7 22"
            fill="none" stroke="#656b70" stroke-width="1"/>
    </g>

    <g id="spoon">
      <ellipse cx="229" cy="16" rx="206" ry="18" fill="#000" opacity=".72" filter="url(#blur)"/>
      <path d="M77 4 C46-3 21 5 17 25 C13 47 34 63 65 62 C89 61 105 47 103 28 C101 14 92 7 77 4Z"
            fill="url(#bowl)" stroke="#30353a" stroke-width="1.1"/>
      <path d="M30 19 C37 9 65 6 82 14 C94 20 94 38 84 48 C72 59 43 57 30 46 C21 38 21 28 30 19Z"
            fill="none" stroke="#ffffff" stroke-opacity=".48" stroke-width="1.2"/>
      <path d="M38 16 C50 11 72 12 82 19 C88 24 88 34 84 40"
            fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>
      <path d="M91 22 C105 24 111 24 124 24 C143 24 161 22 174 22"
            fill="none" stroke="url(#silver)" stroke-width="16" stroke-linecap="round"/>
      <path d="M91 22 C116 28 145 27 174 22" fill="none" stroke="#555b60" stroke-width="1.1"/>
      <path d="M94 16 C124 19 150 18 177 15" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>
      <path d="M169 22 C194 19 226 14 257 17 C288 20 322 28 357 23 C383 20 404 14 423 17
               C433 19 438 24 432 29 C424 36 404 34 388 32 C363 29 344 31 319 34
               C282 39 248 32 218 30 C198 29 184 31 171 30Z"
            fill="url(#silver)" stroke="#454a4f" stroke-width="1.2"/>
      <path d="M175 23 C214 20 247 25 281 27 C314 29 346 23 378 25 C397 26 417 30 430 24"
            fill="none" stroke="#fff" stroke-opacity=".78" stroke-width="1.3"/>
      <path d="M178 30 C215 27 247 33 284 34 C322 35 350 29 384 30 C404 31 418 34 428 30"
            fill="none" stroke="#454a50" stroke-opacity=".8" stroke-width="1"/>
      <path d="M420 17 C431 13 443 13 448 18 C452 23 450 29 444 33 C437 38 427 35 423 31
               C432 29 437 26 436 22 C435 19 428 18 420 17Z" fill="url(#silver)" stroke="#4b5055"/>
      <path d="M441 17 C449 10 457 13 458 19 C459 24 454 28 448 29" fill="none" stroke="#e9ece8" stroke-width="1.4"/>
      <use href="#floral" x="194" y="21"/>
      <use href="#floral" x="254" y="28" transform="rotate(16 254 28) scale(.72)"/>
      <use href="#floral" x="317" y="28" transform="rotate(-12 317 28) scale(.72)"/>
      <use href="#floral" x="376" y="25" transform="rotate(12 376 25) scale(.64)"/>
      <path d="M110 15Q119 8 128 15Q137 22 146 15M110 32Q119 39 128 32Q137 25 146 32"
            fill="none" stroke="#454b50" stroke-width="1"/>
      <circle cx="112" cy="23.5" r="2.2" fill="#d9dcda" stroke="#656b70"/>
      <circle cx="151" cy="23.5" r="2.2" fill="#d9dcda" stroke="#656b70"/>
    </g>
  </defs>

  <rect width="512" height="512" fill="url(#velvet)"/>
  <rect width="512" height="512" filter="url(#clothNoise)" opacity=".55"/>
  <rect width="512" height="512" fill="url(#velvetWeave)" opacity=".55"/>
  <path d="M-20 95Q130 52 282 110T550 89M-30 278Q130 231 276 286T550 260M-30 445Q148 393 308 457T550 426"
        fill="none" stroke="#8f698c" stroke-opacity=".08" stroke-width="20" filter="url(#blur)"/>
  <path d="M0 0H512V512H0Z" fill="none" stroke="#07060b" stroke-width="18" opacity=".5"/>
  <g filter="url(#softShadow)">
    <use href="#spoon" transform="translate(20 49) rotate(-1.4 230 22)"/>
    <use href="#spoon" transform="translate(19 122) rotate(.7 230 22)"/>
    <use href="#spoon" transform="translate(20 195) rotate(-.5 230 22)"/>
    <use href="#spoon" transform="translate(18 268) rotate(.8 230 22)"/>
    <use href="#spoon" transform="translate(20 341) rotate(-.8 230 22)"/>
    <use href="#spoon" transform="translate(19 414) rotate(.45 230 22)"/>
  </g>
  <rect width="512" height="512" fill="url(#velvet)" opacity=".08"/>
  `;

  svg.querySelectorAll("use").forEach(u => {
    if (!u.getAttribute("href")) u.setAttributeNS("http://www.w3.org/1999/xlink", "href", u.getAttribute("href"));
  });

  stage.appendChild(svg);
}