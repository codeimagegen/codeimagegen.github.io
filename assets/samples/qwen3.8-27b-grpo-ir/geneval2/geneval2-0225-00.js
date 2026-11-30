async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="Two dogs and a pig in front of a cookie">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f8ead1"/>
        <stop offset="1" stop-color="#d9ad79"/>
      </linearGradient>
      <radialGradient id="cookie" cx="38%" cy="28%" r="72%">
        <stop offset="0" stop-color="#f6d58a"/>
        <stop offset=".65" stop-color="#d99b43"/>
        <stop offset="1" stop-color="#a86228"/>
      </radialGradient>
      <linearGradient id="goldfur" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#e7b46d"/>
        <stop offset=".55" stop-color="#b8753d"/>
        <stop offset="1" stop-color="#754528"/>
      </linearGradient>
      <linearGradient id="creamfur" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#fff5dc"/>
        <stop offset=".6" stop-color="#d7b27e"/>
        <stop offset="1" stop-color="#99704f"/>
      </linearGradient>
      <linearGradient id="pinkfur" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#ffd0c0"/>
        <stop offset=".55" stop-color="#e99391"/>
        <stop offset="1" stop-color="#ae5c65"/>
      </linearGradient>
      <linearGradient id="muzzle" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#f9d7b7"/>
        <stop offset="1" stop-color="#c88472"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="7"/>
        <feOffset dy="8"/>
        <feComponentTransfer><feFuncA type="linear" slope=".28"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft"><feGaussianBlur stdDeviation="2.5"/></filter>
      <pattern id="furLines" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
        <path d="M1 0v18M7 0v18M13 0v18" stroke="#fff" stroke-opacity=".12" stroke-width="2"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <path d="M0 391 Q120 358 245 391 T512 378V512H0Z" fill="#b98251" opacity=".42"/>
    <ellipse cx="256" cy="466" rx="224" ry="28" fill="#70452f" opacity=".28" filter="url(#soft)"/>

    <!-- giant cookie behind the animals -->
    <g filter="url(#shadow)">
      <circle cx="256" cy="194" r="180" fill="#8d5029" opacity=".25" transform="translate(0 8)"/>
      <circle cx="256" cy="190" r="177" fill="url(#cookie)" stroke="#985526" stroke-width="6"/>
      <circle cx="256" cy="190" r="163" fill="none" stroke="#f7d58b" stroke-opacity=".42" stroke-width="5"/>
      <g fill="#704026">
        <ellipse cx="157" cy="105" rx="13" ry="8" transform="rotate(-28 157 105)"/>
        <ellipse cx="224" cy="72" rx="12" ry="7" transform="rotate(20 224 72)"/>
        <ellipse cx="307" cy="78" rx="14" ry="8" transform="rotate(-18 307 78)"/>
        <ellipse cx="371" cy="132" rx="12" ry="7" transform="rotate(30 371 132)"/>
        <ellipse cx="126" cy="198" rx="13" ry="8" transform="rotate(15 126 198)"/>
        <ellipse cx="204" cy="163" rx="11" ry="7" transform="rotate(-35 204 163)"/>
        <ellipse cx="291" cy="146" rx="14" ry="8" transform="rotate(22 291 146)"/>
        <ellipse cx="359" cy="231" rx="13" ry="8" transform="rotate(-20 359 231)"/>
        <ellipse cx="256" cy="252" rx="12" ry="7" transform="rotate(35 256 252)"/>
        <ellipse cx="160" cy="278" rx="11" ry="7" transform="rotate(-15 160 278)"/>
      </g>
      <g fill="#fff0b1" opacity=".55">
        <ellipse cx="142" cy="84" rx="22" ry="9" transform="rotate(-30 142 84)"/>
        <ellipse cx="322" cy="53" rx="20" ry="8" transform="rotate(-20 322 53)"/>
      </g>
    </g>

    <!-- left dog body -->
    <g filter="url(#shadow)">
      <ellipse cx="103" cy="421" rx="67" ry="64" fill="url(#goldfur)"/>
      <ellipse cx="71" cy="434" rx="18" ry="34" fill="#8d542f"/>
      <ellipse cx="137" cy="434" rx="18" ry="34" fill="#8d542f"/>
      <path d="M45 438q24 18 58 0" fill="none" stroke="#5f3725" stroke-width="6" stroke-linecap="round"/>
      <!-- floppy ears -->
      <path d="M57 295q-40-46-43 15-1 41 45 43l21-39Z" fill="#704027"/>
      <path d="M153 295q40-46 43 15 1 41-45 43l-21-39Z" fill="#704027"/>
      <!-- head -->
      <ellipse cx="105" cy="335" rx="68" ry="72" fill="url(#goldfur)"/>
      <ellipse cx="105" cy="335" rx="68" ry="72" fill="url(#furLines)" opacity=".35"/>
      <path d="M72 307q15-28 31-4M108 302q17-25 31 2" fill="none" stroke="#744329" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="78" cy="326" rx="12" ry="16" fill="#271b18"/>
      <ellipse cx="132" cy="326" rx="12" ry="16" fill="#271b18"/>
      <circle cx="82" cy="320" r="4.5" fill="#fff"/>
      <circle cx="136" cy="320" r="4.5" fill="#fff"/>
      <path d="M63 351q42 38 84 0 0 53-42 54-42-1-42-54Z" fill="url(#muzzle)"/>
      <ellipse cx="105" cy="354" rx="18" ry="12" fill="#38231e"/>
      <path d="M105 365q-3 17-18 21M105 365q3 17 18 21" fill="none" stroke="#4b2924" stroke-width="4" stroke-linecap="round"/>
      <path d="M92 384q13 10 26 0" fill="none" stroke="#632e2b" stroke-width="4" stroke-linecap="round"/>
      <path d="M58 405q45 18 95 0" fill="none" stroke="#4e2a20" stroke-width="5" opacity=".45"/>
    </g>

    <!-- right dog body -->
    <g filter="url(#shadow)">
      <ellipse cx="407" cy="421" rx="67" ry="64" fill="url(#creamfur)"/>
      <ellipse cx="375" cy="434" rx="18" ry="34" fill="#9b7351"/>
      <ellipse cx="441" cy="434" rx="18" ry="34" fill="#9b7351"/>
      <path d="M349 303q-38-48-42 11-2 39 43 45l21-39Z" fill="#806047"/>
      <path d="M445 303q38-48 42 11 2 39-43 45l-21-39Z" fill="#806047"/>
      <ellipse cx="407" cy="337" rx="68" ry="72" fill="url(#creamfur)"/>
      <ellipse cx="407" cy="337" rx="68" ry="72" fill="url(#furLines)" opacity=".28"/>
      <path d="M375 307q15-28 31-4M411 302q17-25 31 2" fill="none" stroke="#806047" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="380" cy="328" rx="12" ry="16" fill="#25201d"/>
      <ellipse cx="434" cy="328" rx="12" ry="16" fill="#25201d"/>
      <circle cx="384" cy="322" r="4.5" fill="#fff"/>
      <circle cx="438" cy="322" r="4.5" fill="#fff"/>
      <path d="M365 354q42 38 84 0 0 53-42 54-42-1-42-54Z" fill="url(#muzzle)"/>
      <ellipse cx="407" cy="356" rx="18" ry="12" fill="#38231e"/>
      <path d="M407 367q-3 17-18 21M407 367q3 17 18 21" fill="none" stroke="#4b2924" stroke-width="4" stroke-linecap="round"/>
      <path d="M394 386q13 10 26 0" fill="none" stroke="#632e2b" stroke-width="4" stroke-linecap="round"/>
    </g>

    <!-- pig in front -->
    <g filter="url(#shadow)">
      <ellipse cx="256" cy="427" rx="83" ry="58" fill="url(#pinkfur)"/>
      <ellipse cx="207" cy="444" rx="19" ry="31" fill="#d17b7c"/>
      <ellipse cx="305" cy="444" rx="19" ry="31" fill="#d17b7c"/>
      <path d="M190 342l-8-49 37 25M322 318l37-25-8 49" fill="#d77b7d" stroke="#a85b61" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="256" cy="359" rx="67" ry="60" fill="url(#pinkfur)"/>
      <ellipse cx="231" cy="349" rx="11" ry="15" fill="#45252a"/>
      <ellipse cx="281" cy="349" rx="11" ry="15" fill="#45252a"/>
      <circle cx="235" cy="344" r="4" fill="#fff"/>
      <circle cx="285" cy="344" r="4" fill="#fff"/>
      <ellipse cx="256" cy="379" rx="39" ry="27" fill="#ee9c9a"/>
      <ellipse cx="240" cy="378" rx="8" ry="11" fill="#9d4e58"/>
      <ellipse cx="272" cy="378" rx="8" ry="11" fill="#9d4e58"/>
      <path d="M256 389v10m0 0q-11 12-22 1m22-1q11 12 22 1" fill="none" stroke="#873f4b" stroke-width="4" stroke-linecap="round"/>
      <path d="M217 411q39 20 78 0" fill="none" stroke="#b9676d" stroke-width="5" opacity=".5"/>
      <path d="M190 407q-18 10-27-4" fill="none" stroke="#c86e73" stroke-width="7" stroke-linecap="round"/>
      <path d="M322 407q18 10 27-4" fill="none" stroke="#c86e73" stroke-width="7" stroke-linecap="round"/>
    </g>

    <g fill="#fff" opacity=".45">
      <circle cx="44" cy="58" r="3"/><circle cx="468" cy="77" r="4"/><circle cx="38" cy="185" r="2"/>
    </g>
  </svg>`;
}