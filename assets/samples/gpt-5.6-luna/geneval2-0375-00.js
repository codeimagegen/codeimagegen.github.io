async function render(stage) {
  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="Five yellow zebras and two yellow dogs in a meadow">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8ed9f2"/>
          <stop offset="0.72" stop-color="#d9f3d0"/>
          <stop offset="1" stop-color="#8bc85a"/>
        </linearGradient>
        <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#79bd48"/>
          <stop offset="1" stop-color="#397c35"/>
        </linearGradient>
        <linearGradient id="zebraBody" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#ffe96a"/>
          <stop offset="1" stop-color="#d7a829"/>
        </linearGradient>
        <linearGradient id="dogFur" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#ffd85e"/>
          <stop offset="1" stop-color="#c98124"/>
        </linearGradient>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
          <feOffset dy="3"/>
          <feComponentTransfer><feFuncA type="linear" slope=".3"/></feComponentTransfer>
          <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="soft"><feGaussianBlur stdDeviation="7"/></filter>
        <clipPath id="zebraClip">
          <ellipse cx="55" cy="53" rx="43" ry="25"/>
        </clipPath>

        <g id="zebra" filter="url(#shadow)">
          <ellipse cx="54" cy="108" rx="47" ry="7" fill="#285b2e" opacity=".4"/>
          <path d="M17 48 Q10 73 17 96 L23 96 L25 69 L31 99 L37 99 L38 65" fill="url(#zebraBody)" stroke="#65481e" stroke-width="1.5"/>
          <path d="M73 61 L75 98 L82 98 L84 67 L91 97 L98 96 L94 58" fill="url(#zebraBody)" stroke="#65481e" stroke-width="1.5"/>
          <ellipse cx="55" cy="53" rx="43" ry="25" fill="url(#zebraBody)" stroke="#65481e" stroke-width="2"/>
          <g clip-path="url(#zebraClip)" fill="none" stroke="#222019" stroke-width="5" opacity=".95">
            <path d="M20 20 L37 85"/><path d="M31 18 L46 88"/><path d="M43 17 L55 91"/>
            <path d="M56 16 L65 91"/><path d="M69 18 L76 87"/><path d="M81 23 L88 80"/>
          </g>
          <path d="M17 48 Q10 38 14 20 L25 8 Q33 3 43 11 L49 28 L41 53 Z" fill="url(#zebraBody)" stroke="#65481e" stroke-width="2"/>
          <path d="M15 22 Q11 7 18 2 Q25 5 27 14" fill="#3d2b16" stroke="#65481e" stroke-width="1.5"/>
          <path d="M28 10 Q34 -2 41 3 Q45 9 39 18" fill="#3d2b16" stroke="#65481e" stroke-width="1.5"/>
          <path d="M18 29 Q27 25 38 30" fill="none" stroke="#2a2218" stroke-width="4"/>
          <ellipse cx="14" cy="35" rx="9" ry="7" fill="#e2ad3c" stroke="#65481e" stroke-width="1.5"/>
          <circle cx="28" cy="19" r="2.5" fill="#191612"/>
          <path d="M44 25 Q52 14 58 18 L67 36 L66 62 L50 61 Z" fill="url(#zebraBody)" stroke="#65481e" stroke-width="2"/>
          <path d="M48 24 L61 54 M53 19 L67 43" stroke="#29231a" stroke-width="4"/>
          <path d="M51 14 Q55 6 62 5" fill="none" stroke="#2d2419" stroke-width="3"/>
          <path d="M51 19 Q58 7 65 9" fill="none" stroke="#2d2419" stroke-width="3"/>
          <path d="M16 97 L24 97 M30 99 L38 99 M75 98 L83 98 M90 97 L98 96" stroke="#1e1a15" stroke-width="2"/>
        </g>

        <g id="dog" filter="url(#shadow)">
          <ellipse cx="54" cy="119" rx="48" ry="8" fill="#285b2e" opacity=".4"/>
          <path d="M82 72 Q110 54 106 35 Q103 22 94 30 Q93 53 74 55" fill="none" stroke="#a96620" stroke-width="9" stroke-linecap="round"/>
          <ellipse cx="52" cy="77" rx="39" ry="29" fill="url(#dogFur)" stroke="#714719" stroke-width="2"/>
          <path d="M28 91 L27 116 L38 116 L42 90 M65 91 L67 116 L78 116 L77 87" fill="url(#dogFur)" stroke="#714719" stroke-width="2"/>
          <path d="M19 62 Q12 50 18 37 L29 28 Q42 22 54 31 L58 62 Z" fill="url(#dogFur)" stroke="#714719" stroke-width="2"/>
          <path d="M25 37 Q7 18 12 8 Q27 10 36 29" fill="#a66b22" stroke="#714719" stroke-width="2"/>
          <path d="M48 31 Q62 12 72 15 Q75 29 59 43" fill="#a66b22" stroke="#714719" stroke-width="2"/>
          <ellipse cx="21" cy="54" rx="13" ry="10" fill="#f3bc45" stroke="#714719" stroke-width="1.5"/>
          <circle cx="37" cy="39" r="3" fill="#201810"/>
          <circle cx="55" cy="42" r="3" fill="#201810"/>
          <ellipse cx="17" cy="54" rx="4" ry="3" fill="#201711"/>
          <path d="M28 63 Q39 70 49 61" fill="none" stroke="#56351b" stroke-width="2"/>
          <path d="M21 70 Q31 76 40 71" fill="none" stroke="#fff0b0" stroke-width="4" opacity=".7"/>
          <path d="M28 115 L39 115 M67 115 L78 115" stroke="#3b2919" stroke-width="3"/>
          <path d="M33 76 Q43 91 59 89" fill="none" stroke="#f5bf43" stroke-width="5" opacity=".7"/>
        </g>
      </defs>

      <rect width="512" height="512" fill="url(#sky)"/>
      <path d="M0 245 Q80 205 160 239 T320 230 T512 215 V512 H0Z" fill="#72b653"/>
      <path d="M0 300 Q98 267 196 300 T390 283 T512 294 V512 H0Z" fill="url(#grass)"/>
      <g fill="#fff" opacity=".65" filter="url(#soft)">
        <ellipse cx="93" cy="78" rx="46" ry="13"/><ellipse cx="126" cy="71" rx="35" ry="15"/>
        <ellipse cx="373" cy="105" rx="51" ry="14"/><ellipse cx="405" cy="97" rx="29" ry="12"/>
      </g>
      <g fill="#4e943d" opacity=".9">
        <path d="M22 307 l7-37 4 38 11-28-5 30 13-16-7 19z"/>
        <path d="M461 288 l6-42 5 41 14-27-8 32 15-13-8 18z"/>
        <path d="M257 292 l7-36 4 34 12-22-6 28z"/>
      </g>

      <g transform="translate(8 151) scale(.78)"><use href="#zebra"/></g>
      <g transform="translate(112 138) scale(.88)"><use href="#zebra"/></g>
      <g transform="translate(225 145) scale(.82)"><use href="#zebra"/></g>
      <g transform="translate(326 138) scale(.88)"><use href="#zebra"/></g>
      <g transform="translate(411 157) scale(.74)"><use href="#zebra"/></g>

      <path d="M0 405 Q105 376 208 408 T410 398 T512 411 V512 H0Z" fill="#4c963c"/>
      <g transform="translate(105 326) scale(1.05)"><use href="#dog"/></g>
      <g transform="translate(310 340) scale(.98)"><use href="#dog"/></g>

      <g stroke="#b2d873" stroke-width="2" stroke-linecap="round" opacity=".8">
        <path d="M15 468l3-18M26 470l-2-22M55 449l4-18M83 490l3-24M190 462l-2-22M231 492l4-25M278 454l-2-20M402 475l3-25M447 449l-2-20M493 483l4-26"/>
      </g>
      <rect x="0" y="0" width="512" height="512" fill="none" stroke="#315d35" stroke-width="6" opacity=".35"/>
    </svg>
  `;
}