async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="Five sheep and four black monkeys">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8fc9e8"/>
        <stop offset=".62" stop-color="#d9edf0"/>
        <stop offset="1" stop-color="#f4e6bb"/>
      </linearGradient>
      <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#739b55"/>
        <stop offset="1" stop-color="#365b35"/>
      </linearGradient>
      <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#769d4d"/>
        <stop offset="1" stop-color="#274d2f"/>
      </linearGradient>
      <radialGradient id="wool" cx=".35" cy=".25">
        <stop stop-color="#fffdf2"/>
        <stop offset=".7" stop-color="#e7e5d5"/>
        <stop offset="1" stop-color="#bbbbae"/>
      </radialGradient>
      <linearGradient id="face" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#4b4039"/>
        <stop offset="1" stop-color="#17191a"/>
      </linearGradient>
      <radialGradient id="monkey" cx=".3" cy=".2">
        <stop stop-color="#41434a"/>
        <stop offset=".55" stop-color="#15171b"/>
        <stop offset="1" stop-color="#050609"/>
      </radialGradient>
      <filter id="soft" x="-30%" y="-30%" width="160%" height="170%">
        <feGaussianBlur stdDeviation="3"/>
      </filter>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
        <feOffset dy="4"/>
        <feComponentTransfer><feFuncA type="linear" slope=".35"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>

      <g id="sheep">
        <ellipse cx="0" cy="24" rx="55" ry="8" fill="#1d3524" opacity=".38" filter="url(#soft)"/>
        <path d="M-35 0v28M-12 1v31M20 0v31M40 2v28" stroke="#34312d" stroke-width="5" stroke-linecap="round"/>
        <path d="M-37 27q4 6 9 0M-14 31q4 6 9 0M18 31q4 6 9 0M38 29q4 6 9 0" fill="none" stroke="#201f1d" stroke-width="3" stroke-linecap="round"/>
        <path d="M-48-10
          C-51-25-37-38-22-34
          C-18-51 3-54 11-39
          C27-47 47-36 42-20
          C58-13 51 7 38 11
          C28 27 7 24-2 15
          C-18 27-39 17-37 5
          C-52 5-58-2-48-10Z" fill="url(#wool)" stroke="#aaa99c" stroke-width="1.5"/>
        <path d="M30-15q21-12 29 2 4 9-7 19-8 8-22 0l-8-8z" fill="url(#face)"/>
        <path d="M43-11q9-9 17-3l-8 11zM49 5q10 1 12 9l-13-1" fill="#282727"/>
        <circle cx="47" cy="-5" r="2.2" fill="#f4d86c"/>
        <circle cx="48" cy="-5" r="1" fill="#111"/>
        <path d="M58 8q5 2 7-1" fill="none" stroke="#0c0d0d" stroke-width="2" stroke-linecap="round"/>
        <path d="M-27-20q8-8 15 0M-7-34q8-7 15 1M15-31q9-6 16 2M20-12q8-6 15 1" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="4" stroke-linecap="round"/>
      </g>

      <g id="monkey">
        <ellipse cx="0" cy="31" rx="31" ry="7" fill="#10231b" opacity=".5" filter="url(#soft)"/>
        <path d="M-17 7q-28 7-24 27 3 15 16 7l11-16" fill="none" stroke="#111318" stroke-width="8" stroke-linecap="round"/>
        <path d="M17 5q27 6 25 24-2 12-14 10l-11-13" fill="none" stroke="#111318" stroke-width="8" stroke-linecap="round"/>
        <ellipse cx="0" cy="10" rx="21" ry="27" fill="url(#monkey)"/>
        <path d="M-15 27v18M15 27v18" stroke="#090b0e" stroke-width="8" stroke-linecap="round"/>
        <path d="M-20 46h9M11 46h9" stroke="#090b0e" stroke-width="4" stroke-linecap="round"/>
        <circle cx="0" cy="-14" r="19" fill="url(#monkey)"/>
        <circle cx="-19" cy="-15" r="8" fill="#191b20" stroke="#090a0d" stroke-width="2"/>
        <circle cx="19" cy="-15" r="8" fill="#191b20" stroke="#090a0d" stroke-width="2"/>
        <ellipse cx="0" cy="-10" rx="11" ry="12" fill="#777779"/>
        <circle cx="-7" cy="-15" r="3" fill="#d5d9c8"/>
        <circle cx="7" cy="-15" r="3" fill="#d5d9c8"/>
        <circle cx="-7" cy="-15" r="1.4" fill="#111"/>
        <circle cx="7" cy="-15" r="1.4" fill="#111"/>
        <ellipse cx="0" cy="-8" rx="5" ry="4" fill="#303137"/>
        <path d="M-5-1q5 4 10 0" fill="none" stroke="#17181c" stroke-width="2" stroke-linecap="round"/>
        <path d="M-8-29q8-8 16 0" fill="none" stroke="#4a4d54" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      </g>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <path d="M0 205q70-61 137-8t139-12q91-48 135 16t101-19v139H0z" fill="#789b73" opacity=".7"/>
    <path d="M0 246q96-55 170-8t133-16q91-46 209 19v123H0z" fill="url(#hill)"/>
    <path d="M0 327q106-42 213 3t299-20v202H0z" fill="url(#grass)"/>
    <path d="M0 382q92-28 174 1t169-7q87-31 169 2v134H0z" fill="#47703d"/>
    <g opacity=".35" stroke="#b7ce73" stroke-width="2">
      <path d="M24 421l5-18m2 18 9-14M78 452l2-21m3 18 10-15M182 420l5-20m1 19 9-13M334 453l4-22m2 20 9-15M461 407l3-19m2 17 9-13"/>
    </g>

    <g filter="url(#shadow)">
      <use href="#sheep" transform="translate(82 277) scale(.9)"/>
      <use href="#sheep" transform="translate(184 326) scale(.78)"/>
      <use href="#sheep" transform="translate(285 269) scale(.88)"/>
      <use href="#sheep" transform="translate(385 334) scale(.76)"/>
      <use href="#sheep" transform="translate(115 405) scale(.7)"/>
    </g>

    <g filter="url(#shadow)">
      <use href="#monkey" transform="translate(227 174) scale(.9)"/>
      <use href="#monkey" transform="translate(314 197) scale(.8)"/>
      <use href="#monkey" transform="translate(414 245) scale(.78)"/>
      <use href="#monkey" transform="translate(356 398) scale(.72)"/>
    </g>

    <g fill="#d5df9a" opacity=".7">
      <circle cx="47" cy="350" r="2"/><circle cx="158" cy="389" r="2"/>
      <circle cx="250" cy="365" r="2.5"/><circle cx="461" cy="350" r="2"/>
      <circle cx="288" cy="447" r="2"/>
    </g>
  </svg>`;
}