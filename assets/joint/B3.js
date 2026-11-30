async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#d9edf3;";
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="#a9dce8"/><stop offset="1" stop-color="#e7f0d0"/>
      </linearGradient>
      <linearGradient id="grass" x2="0" y2="1">
        <stop stop-color="#8fbd55"/><stop offset="1" stop-color="#477333"/>
      </linearGradient>
      <linearGradient id="cowWhite" x2="0" y2="1">
        <stop stop-color="#fffdf4"/><stop offset="1" stop-color="#d7d2c4"/>
      </linearGradient>
      <linearGradient id="brown" x2="0" y2="1">
        <stop stop-color="#a86d39"/><stop offset="1" stop-color="#654021"/>
      </linearGradient>
      <linearGradient id="croissant" x2="0" y2="1">
        <stop stop-color="#f6c866"/><stop offset=".55" stop-color="#c97928"/><stop offset="1" stop-color="#8d461e"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
        <feOffset dy="4"/>
        <feComponentTransfer><feFuncA type="linear" slope=".3"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft"><feGaussianBlur stdDeviation="7"/></filter>

      <g id="cow" filter="url(#shadow)">
        <ellipse cx="63" cy="82" rx="47" ry="29" fill="url(#cowWhite)" stroke="#514b43" stroke-width="2"/>
        <path d="M27 70c13-11 22-4 25 7-7 10-16 15-27 11z" fill="#5c5149"/>
        <path d="M66 58c15-8 27 1 27 13-8 7-19 5-29-2z" fill="#493d38"/>
        <path d="M48 92c9 5 18 4 26-3 7 8 3 20-10 21-14 1-21-8-16-18z" fill="#554941"/>
        <path d="M31 103v29M53 108v27M83 105v28M101 99v31" stroke="#403b36" stroke-width="8" stroke-linecap="round"/>
        <path d="M27 132h11M49 135h10M79 133h11M97 130h10" stroke="#252525" stroke-width="3" stroke-linecap="round"/>
        <path d="M103 69c9-26 36-27 46-8 7 14 2 31-13 37-18 7-35-4-33-29z" fill="url(#cowWhite)" stroke="#514b43" stroke-width="2"/>
        <path d="M112 60c8-8 18-9 25-2 4 6 3 15-5 18-10 4-19-2-20-16z" fill="#493d38"/>
        <ellipse cx="139" cy="91" rx="14" ry="10" fill="#d59c91"/>
        <ellipse cx="135" cy="90" rx="3" ry="4" fill="#573d3a"/>
        <ellipse cx="144" cy="90" rx="3" ry="4" fill="#573d3a"/>
        <circle cx="119" cy="74" r="3.5" fill="#191715"/>
        <path d="M109 62l-10-10 16 5M143 59l10-9-3 16" fill="#f0e5c8" stroke="#514b43" stroke-width="2"/>
        <path d="M101 57c5-9 10-12 15-14" stroke="#4e382a" stroke-width="4" fill="none"/>
        <path d="M21 79c-10-6-14-13-15-21" stroke="#403b36" stroke-width="3" fill="none"/>
        <path d="M6 57c4-6 10-7 14-2" fill="none" stroke="#403b36" stroke-width="3"/>
      </g>

      <g id="monkey" filter="url(#shadow)">
        <path d="M42 83C17 104 4 89 12 74c7-13 20-13 27-4" fill="none" stroke="#69452d" stroke-width="9" stroke-linecap="round"/>
        <ellipse cx="55" cy="59" rx="27" ry="31" fill="url(#brown)"/>
        <circle cx="57" cy="28" r="25" fill="url(#brown)"/>
        <ellipse cx="45" cy="29" rx="11" ry="13" fill="#bc8051"/>
        <ellipse cx="68" cy="29" rx="11" ry="13" fill="#bc8051"/>
        <circle cx="47" cy="25" r="3" fill="#191614"/>
        <circle cx="67" cy="25" r="3" fill="#191614"/>
        <ellipse cx="57" cy="38" rx="14" ry="10" fill="#d59a68"/>
        <path d="M51 39q6 5 12 0" fill="none" stroke="#543123" stroke-width="2"/>
        <path d="M39 63L25 82M72 63l16 18" stroke="#69452d" stroke-width="10" stroke-linecap="round"/>
        <path d="M43 82L36 111M66 83l8 28" stroke="#69452d" stroke-width="11" stroke-linecap="round"/>
        <circle cx="24" cy="84" r="5" fill="#d59a68"/>
        <circle cx="88" cy="84" r="5" fill="#d59a68"/>
        <ellipse cx="36" cy="113" rx="8" ry="4" fill="#3b2a20"/>
        <ellipse cx="74" cy="113" rx="8" ry="4" fill="#3b2a20"/>
      </g>

      <g id="croissant" filter="url(#shadow)">
        <path d="M12 45C22 19 48 11 70 19c15 5 26 16 34 28-14 12-31 12-44 2C42 40 30 47 12 45z" fill="url(#croissant)" stroke="#82431e" stroke-width="2"/>
        <path d="M22 35c14-11 31-12 48-4M31 44c11-8 23-10 35-7M53 19c13 4 24 11 31 23" fill="none" stroke="#f4d27d" stroke-width="4" opacity=".7"/>
        <path d="M17 42c12 6 20 4 29-2" fill="none" stroke="#a95d25" stroke-width="2"/>
      </g>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="417" cy="71" r="35" fill="#fff5bd" opacity=".7"/>
    <g fill="#fff" opacity=".55">
      <ellipse cx="94" cy="66" rx="43" ry="14"/><ellipse cx="128" cy="64" rx="29" ry="18"/>
      <ellipse cx="326" cy="91" rx="54" ry="15"/><ellipse cx="359" cy="86" rx="30" ry="20"/>
    </g>
    <path d="M0 251Q90 187 176 240T345 225T512 239V512H0z" fill="#739d52"/>
    <path d="M0 310Q100 262 207 310T384 293T512 304V512H0z" fill="url(#grass)"/>
    <g opacity=".45" stroke="#315d32" stroke-width="2">
      <path d="M18 372l5-16m4 16l-1-13M156 342l6-18m4 19l3-14M282 398l4-18m6 17l-2-13M458 352l5-18m5 18l-1-14M337 470l5-16m5 16l-2-13"/>
    </g>

    <g transform="translate(10 182) scale(.82)"><use href="#cow"/></g>
    <g transform="translate(135 165) scale(.88)"><use href="#cow"/></g>
    <g transform="translate(266 188) scale(.82)"><use href="#cow"/></g>
    <g transform="translate(390 164) scale(.78)"><use href="#cow"/></g>

    <g transform="translate(15 294) scale(.8)"><use href="#monkey"/></g>
    <g transform="translate(111 309) scale(.72)"><use href="#monkey"/></g>
    <g transform="translate(207 287) scale(.82)"><use href="#monkey"/></g>
    <g transform="translate(305 314) scale(.75)"><use href="#monkey"/></g>
    <g transform="translate(405 289) scale(.82)"><use href="#monkey"/></g>

    <path d="M0 462Q115 432 222 460T512 454V512H0z" fill="#355d2d"/>
    <g transform="translate(35 414) scale(1.05)"><use href="#croissant"/></g>
    <g transform="translate(201 428) scale(1.08)"><use href="#croissant"/></g>
    <g transform="translate(372 407) scale(1.04)"><use href="#croissant"/></g>
    <g fill="#f8e4a0" opacity=".7">
      <circle cx="184" cy="445" r="3"/><circle cx="231" cy="473" r="2"/>
      <circle cx="352" cy="440" r="3"/><circle cx="448" cy="467" r="2"/>
    </g>
  </svg>`;
  stage.innerHTML = svg;
}