async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" style="display:block;width:100%;height:100%">
    <defs>
      <linearGradient id="wallBase" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8b4931"/>
        <stop offset=".35" stop-color="#a95f3e"/>
        <stop offset=".72" stop-color="#79402d"/>
        <stop offset="1" stop-color="#603324"/>
      </linearGradient>
      <linearGradient id="clockRim" x1="0" y1="0" x2=".9" y2="1">
        <stop offset="0" stop-color="#76523a"/>
        <stop offset=".18" stop-color="#e9d093"/>
        <stop offset=".44" stop-color="#8c633e"/>
        <stop offset=".67" stop-color="#f3dc9c"/>
        <stop offset="1" stop-color="#69452e"/>
      </linearGradient>
      <radialGradient id="face" cx=".33" cy=".25" r=".8">
        <stop offset="0" stop-color="#719f73"/>
        <stop offset=".46" stop-color="#3d7754"/>
        <stop offset=".78" stop-color="#24543d"/>
        <stop offset="1" stop-color="#183a2d"/>
      </radialGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff0ac"/>
        <stop offset=".32" stop-color="#d6a94d"/>
        <stop offset=".7" stop-color="#875523"/>
        <stop offset="1" stop-color="#f0c86d"/>
      </linearGradient>
      <linearGradient id="windowFrame" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#d2b278"/>
        <stop offset=".35" stop-color="#765337"/>
        <stop offset=".7" stop-color="#c89c59"/>
        <stop offset="1" stop-color="#533924"/>
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2=".8" y2="1">
        <stop stop-color="#c2d4c8"/>
        <stop offset=".18" stop-color="#637f7a"/>
        <stop offset=".48" stop-color="#283f42"/>
        <stop offset="1" stop-color="#111f25"/>
      </linearGradient>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="4" seed="18" result="noise"/>
        <feColorMatrix in="noise" type="saturate" values="0"/>
        <feComponentTransfer><feFuncA type="table" tableValues="0 .18"/></feComponentTransfer>
        <feBlend in="SourceGraphic" mode="multiply"/>
      </filter>
      <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="7"/>
        <feOffset dx="5" dy="8" result="o"/>
        <feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft"><feGaussianBlur stdDeviation="1.15"/></filter>
      <clipPath id="windowClip"><path d="M378 385V254c0-49 30-81 68-81s68 32 68 81v131z"/></clipPath>
      <pattern id="mortar" width="96" height="48" patternUnits="userSpaceOnUse">
        <rect width="96" height="48" fill="none"/>
        <path d="M0 1H96M0 47H96M0 1V47M48 1V24M0 24H96M24 24V47M72 24V47" stroke="#513629" stroke-width="3" opacity=".7"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#wallBase)"/>
    <g opacity=".97">
      <rect x="0" y="0" width="512" height="512" fill="url(#mortar)"/>
      <g stroke="#5d382a" stroke-width="1" opacity=".52">
        <path d="M0 73h512M0 120h512M0 168h512M0 216h512M0 264h512M0 312h512M0 360h512M0 408h512M0 456h512"/>
      </g>
      <g fill="#c87850" opacity=".45">
        <path d="M5 5h40v17H5zM100 5h55v17h-55zM202 5h72v17h-72zM336 5h42v17h-42zM431 5h68v17h-68z"/>
        <path d="M51 53h64v15H51zM160 53h36v15h-36zM283 53h58v15h-58zM395 53h75v15h-75z"/>
        <path d="M11 125h61v17H11zM129 125h48v17h-48zM242 125h71v17h-71zM371 125h49v17h-49z"/>
        <path d="M280 223h76v15h-76zM424 223h67v15h-67zM274 318h75v17h-75zM426 318h55v17h-55zM19 416h55v15H19zM136 416h72v15h-72zM283 416h62v15h-62z"/>
      </g>
      <g fill="#693827" opacity=".42">
        <path d="M45 27h51v19H45zM161 27h84v19h-84zM308 27h66v19h-66zM433 27h44v19h-44z"/>
        <path d="M0 77h44v17H0zM116 77h70v17h-70zM264 77h49v17h-49zM374 77h72v17h-72z"/>
        <path d="M279 145h58v17h-58zM400 145h67v17h-67zM291 267h52v17h-52zM414 267h78v17h-78z"/>
      </g>
    </g>
    <rect width="512" height="512" fill="#45281d" filter="url(#grain)" opacity=".54"/>

    <g filter="url(#shadow)">
      <path d="M364 390V252c0-58 35-95 82-95s82 37 82 95v138z" fill="#4a2d20"/>
      <path d="M370 387V253c0-53 32-87 76-87s76 34 76 87v134z" fill="url(#windowFrame)" stroke="#392719" stroke-width="4"/>
      <path d="M381 381V255c0-45 26-75 65-75s65 30 65 75v126z" fill="url(#glass)" clip-path="url(#windowClip)"/>
      <g clip-path="url(#windowClip)" opacity=".4">
        <path d="M388 201l86 178M413 181l91 178M453 177l63 127" stroke="#d8e9dd" stroke-width="6"/>
        <path d="M383 285h126" stroke="#9cc0b4" stroke-width="18" opacity=".18"/>
      </g>
      <g clip-path="url(#windowClip)" fill="none" stroke="url(#windowFrame)" stroke-width="8">
        <path d="M446 177v205"/>
        <path d="M381 253h130M381 302h130M381 349h130"/>
        <path d="M391 212l110 170M421 181l89 139M501 212L391 382M472 181l-89 139"/>
      </g>
      <path d="M370 387h152" stroke="#3d271c" stroke-width="10"/>
      <path d="M374 387h145" stroke="#d2a866" stroke-width="4" opacity=".72"/>
    </g>

    <ellipse cx="202" cy="272" rx="161" ry="165" fill="#2b1b15" opacity=".53" filter="url(#soft)"/>
    <g filter="url(#shadow)">
      <circle cx="196" cy="253" r="166" fill="#39271c"/>
      <circle cx="196" cy="249" r="160" fill="url(#clockRim)" stroke="#4e3423" stroke-width="4"/>
      <circle cx="196" cy="249" r="145" fill="#2c4534" stroke="#f1d898" stroke-width="4"/>
      <circle cx="196" cy="249" r="139" fill="url(#face)" stroke="#60482b" stroke-width="3"/>
      <circle cx="165" cy="208" r="112" fill="#b8d7a0" opacity=".09"/>
      <path d="M90 172C117 120 158 111 197 111" fill="none" stroke="#d9eece" stroke-width="5" opacity=".15" stroke-linecap="round"/>
      
      <g stroke="url(#gold)" stroke-width="4" stroke-linecap="round">
        <path d="M196 116v13"/><path d="M262 134l-6 11"/><path d="M309 183l-12 6"/>
        <path d="M328 249h-13"/><path d="M309 315l-11-6"/><path d="M262 363l-6-11"/>
        <path d="M196 382v-13"/><path d="M130 363l6-11"/><path d="M83 315l12-6"/>
        <path d="M64 249h13"/><path d="M83 183l12 6"/><path d="M130 134l6 11"/>
      </g>
      <g fill="url(#gold)" stroke="#65451f" stroke-width=".7" font-family="Georgia, 'Times New Roman', serif" font-size="26" font-weight="bold" text-anchor="middle">
        <text x="196" y="151">XII</text>
        <text x="261" y="169">I</text>
        <text x="305" y="215">II</text>
        <text x="317" y="258">III</text>
        <text x="302" y="305">IV</text>
        <text x="260" y="344">V</text>
        <text x="196" y="360">VI</text>
        <text x="132" y="344">VII</text>
        <text x="90" y="305">VIII</text>
        <text x="77" y="258">IX</text>
        <text x="90" y="215">X</text>
        <text x="132" y="169">XI</text>
      </g>
      <g fill="#f5d777" opacity=".85">
        <circle cx="196" cy="128" r="2"/><circle cx="304" cy="190" r="2"/><circle cx="304" cy="309" r="2"/>
        <circle cx="196" cy="371" r="2"/><circle cx="88" cy="309" r="2"/><circle cx="88" cy="190" r="2"/>
      </g>
      <g stroke-linecap="round">
        <path d="M196 250L157 161" stroke="#422c1d" stroke-width="10"/>
        <path d="M196 250L157 161" stroke="#d5b35d" stroke-width="5"/>
        <path d="M196 250L273 286" stroke="#3d291c" stroke-width="11"/>
        <path d="M196 250L273 286" stroke="#d9b85c" stroke-width="5"/>
        <path d="M196 250L219 123" stroke="#302219" stroke-width="5"/>
        <path d="M196 250L219 123" stroke="#e1c46f" stroke-width="2"/>
      </g>
      <circle cx="196" cy="250" r="12" fill="#644422" stroke="#edcf73" stroke-width="4"/>
      <circle cx="193" cy="247" r="3.5" fill="#fff0a7"/>
      <path d="M93 343Q194 403 295 343" fill="none" stroke="#100f0c" stroke-width="4" opacity=".18"/>
    </g>
    <rect x="0" y="0" width="512" height="512" fill="none" stroke="#38231b" stroke-width="8" opacity=".35"/>
  </svg>`;
}