async function render(stage) {
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#b8c9c9;";
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="The copper-clad Statue of Liberty overlooking New York Harbor at dawn">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="#293d58"/><stop offset=".48" stop-color="#829ba0"/><stop offset=".78" stop-color="#e1b98b"/><stop offset="1" stop-color="#9eaaa3"/>
      </linearGradient>
      <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
        <stop stop-color="#fff0c8" stop-opacity=".8"/><stop offset="1" stop-color="#f5bd79" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="sea" x2="0" y2="1">
        <stop stop-color="#687e80"/><stop offset=".35" stop-color="#405c65"/><stop offset="1" stop-color="#213b4b"/>
      </linearGradient>
      <linearGradient id="stone" x2="1" y2=".25">
        <stop stop-color="#736e65"/><stop offset=".22" stop-color="#aaa18d"/><stop offset=".48" stop-color="#d0c2a6"/><stop offset=".72" stop-color="#aaa08d"/><stop offset="1" stop-color="#625f58"/>
      </linearGradient>
      <linearGradient id="copper" x1="0" y1="0" x2="1" y2=".4">
        <stop stop-color="#355d57"/><stop offset=".22" stop-color="#78a091"/><stop offset=".43" stop-color="#4d786d"/><stop offset=".68" stop-color="#91ac9b"/><stop offset="1" stop-color="#3d655d"/>
      </linearGradient>
      <linearGradient id="copperLight" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#325b54"/><stop offset=".45" stop-color="#88a898"/><stop offset=".75" stop-color="#527c70"/><stop offset="1" stop-color="#294f4a"/>
      </linearGradient>
      <linearGradient id="torchGold" x2="1" y2="0">
        <stop stop-color="#815a2d"/><stop offset=".4" stop-color="#e2bd72"/><stop offset=".7" stop-color="#a87a3e"/><stop offset="1" stop-color="#604522"/>
      </linearGradient>
      <linearGradient id="flame" x2="0" y2="1">
        <stop stop-color="#fff8d3"/><stop offset=".35" stop-color="#ffe597"/><stop offset=".72" stop-color="#f5a64a"/><stop offset="1" stop-color="#c96732"/>
      </linearGradient>
      <filter id="soft"><feGaussianBlur stdDeviation="13"/></filter>
      <filter id="shadow" x="-30%" y="-20%" width="160%" height="150%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="3"/><feOffset dy="3"/><feComponentTransfer><feFuncA type="linear" slope=".42"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <pattern id="stoneGrain" width="31" height="27" patternUnits="userSpaceOnUse">
        <path d="M3 7h7m9 9h5M13 23h4" stroke="#514f49" stroke-opacity=".18" stroke-width=".7"/>
        <circle cx="25" cy="4" r=".8" fill="#e8dcc5" opacity=".45"/>
        <circle cx="7" cy="20" r=".7" fill="#514f49" opacity=".25"/>
      </pattern>
      <pattern id="waterLines" width="66" height="18" patternUnits="userSpaceOnUse">
        <path d="M2 5h21m12 7h18M48 3h12M8 16h13" stroke="#d6d2bd" stroke-opacity=".23" stroke-width="1"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <ellipse cx="276" cy="278" rx="180" ry="116" fill="url(#sunGlow)" filter="url(#soft)"/>
    <circle cx="311" cy="270" r="24" fill="#f7d8a2" opacity=".54"/>
    <g fill="#eef0e8" opacity=".2">
      <path d="M0 104q24-18 53-5 19-25 48-8 24-16 46 1 31-8 44 16H0z"/>
      <path d="M302 119q25-20 49-5 23-27 52-7 26-17 48 4 35-4 61 20H302z"/>
      <path d="M21 188q19-14 40-2 17-20 38-4 23-13 38 6H21z"/>
    </g>

    <path d="M0 366q43-10 86 0t87 0q42-12 84-1t91 0q44-12 82-2t82 0v149H0z" fill="#657d7e" opacity=".52"/>
    <g fill="#344d58" opacity=".55">
      <path d="M0 360h32v-20h8v20h16v-33h17v33h15v-17h11v17h22v-26h9v26h24v-38h16v38h20v-21h12v21h18v-31h13v31h25v-18h10v18h24v-34h15v34h18v-23h11v23h23v-34h13v34h20v-18h14v18h18v-27h12v27h20v-25h13v25h14v-41h16v41h18v-25h14v25h20v-19h12v19h18v-32h12v32h18v-24h12v24h20v-36h13v36h20v-20h14v20h10v10H0z"/>
      <path d="M33 332v-20h4v20m117 1v-16h4v16m83 0v-28h4v28m140-1v-22h4v22m88 0v-17h4v17" fill="none" stroke="#344d58" stroke-width="2"/>
    </g>
    <rect y="373" width="512" height="139" fill="url(#sea)"/>
    <rect y="373" width="512" height="139" fill="url(#waterLines)" opacity=".8"/>
    <path d="M0 390q67-6 130 1t124 0q80-8 139 0t119-1M0 432q81-6 151 0t134-1q99-5 227 2M0 477q60-4 125 0t122-1q88-6 153 0t112-1" fill="none" stroke="#d2c9ac" stroke-opacity=".2" stroke-width="1"/>
    <path d="M230 389h70l35 123H196z" fill="#f3cc91" opacity=".12"/>

    <g filter="url(#shadow)">
      <!-- Island and pedestal -->
      <path d="M82 448q44-12 91-8 87 6 153-1 53-6 104 9l24 18H58z" fill="#554f47"/>
      <path d="M102 408h312v45H102z" fill="url(#stone)" stroke="#524f49" stroke-width="2"/>
      <path d="M91 401h334v12H91z" fill="#c3b79f" stroke="#57534c" stroke-width="2"/>
      <path d="M111 415h293v29H111z" fill="url(#stoneGrain)" opacity=".75"/>
      <path d="M124 419v25m24-25v25m24-25v25m24-25v25m24-25v25m24-25v25m24-25v25m24-25v25m24-25v25m24-25v25m24-25v25m24-25v25" stroke="#655f55" stroke-opacity=".65" stroke-width="2"/>
      <path d="M104 453h309v12H104z" fill="#837a69" stroke="#514e47" stroke-width="2"/>
      <path d="M77 465h363v14H77z" fill="url(#stone)" stroke="#514d46" stroke-width="2"/>
      <path d="M71 479h376v10H71z" fill="#756f62" stroke="#4b4943" stroke-width="2"/>
      <path d="M97 431h35v20h-35zm270 0h35v20h-35z" fill="#655e52"/>
      <path d="M104 434h21v14h-21zm270 0h21v14h-21z" fill="#343b3a"/>
      <path d="M110 436h11v12h-11zm270 0h11v12h-11z" fill="#1c292b"/>
    </g>

    <!-- Statue silhouette and flowing robe -->
    <g filter="url(#shadow)">
      <path d="M226 181q-16 1-27 15-13 16-10 40 3 24-9 56-10 26 4 54 12 23 33 40 10 8 20 14h91q16-12 27-29 12-18 8-38-7-28-3-53 4-27-7-47-12-22-35-31l-20-18z" fill="url(#copper)" stroke="#294c47" stroke-width="2.5"/>
      <path d="M230 188q-20 11-23 34-3 22 7 38-13 39-7 67 3 24 22 49" fill="none" stroke="#a1b5a2" stroke-opacity=".65" stroke-width="3"/>
      <path d="M277 183q-7 42-2 69 3 17-8 34-12 19-9 46 2 29-11 61" fill="none" stroke="#b0beaa" stroke-opacity=".62" stroke-width="3"/>
      <path d="M301 183q16 28 12 52-3 20 8 39 10 22 5 50-3 24 12 39" fill="none" stroke="#315951" stroke-opacity=".8" stroke-width="3"/>
      <path d="M213 247q29 20 50 16 32-5 57-21M204 286q22 16 45 14m-39 16q23 18 45 12m37-61q18 4 33-7m-30 32q16 5 31-4m-28 29q17 8 31 3" fill="none" stroke="#315a52" stroke-opacity=".78" stroke-width="2"/>
      <path d="M212 350q35 12 66 3 27-8 53-2m-93 16q37 9 71-1" fill="none" stroke="#b1bba5" stroke-opacity=".45" stroke-width="2"/>
      <path d="M218 183q18 14 34 20m45-20q-14 17-20 32" fill="none" stroke="#294e49" stroke-width="2"/>
      
      <!-- Raised arm -->
      <path d="M222 190q-13-12-26-24-13-15-22-33l-13-25q-5-11 3-16 8-5 14 6l22 31q11 14 24 22l20 17z" fill="url(#copperLight)" stroke="#294c47" stroke-width="2.5"/>
      <path d="M201 173q-10-13-16-24l-17-30m36 45q-8-19-18-31" fill="none" stroke="#b0bba2" stroke-opacity=".7" stroke-width="2"/>
      <path d="M157 102q-8-6-7-14 2-8 10-6l9 9 7 13-8 9z" fill="#759487" stroke="#294c47" stroke-width="2"/>
      <path d="M155 91l-7-11q-4-7 2-10 6-2 9 5l7 12m-4-1-7-14q-3-7 3-9 6-1 9 6l8 16m-4 0-6-12" fill="none" stroke="#9fb29e" stroke-width="3" stroke-linecap="round"/>

      <!-- Tablet-bearing arm -->
      <path d="M315 183q18 1 30 15l21 27q9 10 8 20l-10 10q-10-6-16-17l-24-19-19-13z" fill="url(#copperLight)" stroke="#294c47" stroke-width="2.5"/>
      <path d="M330 194q17 12 25 27m-32-20 22 24" fill="none" stroke="#b4c0a7" stroke-opacity=".55" stroke-width="2"/>
      <path d="M355 241q6-8 13-5l10 9-5 10q-8 4-17-3z" fill="#729083" stroke="#294c47" stroke-width="2"/>
      <path d="M369 250l7 3" stroke="#b7c1a7" stroke-width="2"/>

      <!-- Head, neck, and profile facing right -->
      <path d="M254 160q-8-8-7-20l-1-17q2-17 17-24 18-9 31 5 7 7 8 18l8 9q4 4-2 7l-4 3q5 4 2 8-4 5-13 5-2 12-11 18-11 8-22-1z" fill="url(#copperLight)" stroke="#294c47" stroke-width="2.5"/>
      <path d="M259 119q9-8 19-4m-8 11q5-3 9 0m7 6 8 3m-16 13q7 3 14-1" fill="none" stroke="#31574f" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M272 152q7 5 14 0m-27-28q-5 14 2 24" fill="none" stroke="#b5c2aa" stroke-opacity=".62" stroke-width="2"/>
      <path d="M256 155l1 12 17 13 18-16-2-12" fill="#52796d" stroke="#294c47" stroke-width="2"/>
      
      <!-- Crown band and seven rays -->
      <path d="M252 112L229 81l31 19-6-41 22 39 11-44 8 44 28-31-13 39 32-13-25 29q-24-12-56-2z" fill="url(#copper)" stroke="#294c47" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M253 111q26-10 57 1l-3 11q-27-10-52 1z" fill="#527b6e" stroke="#294c47" stroke-width="2"/>
      <path d="M250 109l-17-22m31 12-6-30m22 29 7-31m8 33 20-22m-5 24 24-10" fill="none" stroke="#a4b9a4" stroke-opacity=".75" stroke-width="2"/>
      <path d="M255 114q24-7 53 1" fill="none" stroke="#c1c6a8" stroke-opacity=".7" stroke-width="1.5"/>

      <!-- Tablet held beside the figure -->
      <path d="M370 249l45-4 3 91-46 3z" fill="url(#copper)" stroke="#294c47" stroke-width="2.5"/>
      <path d="M376 256l33-3 2 76-33 3z" fill="#54796d" stroke="#9db19e" stroke-opacity=".8" stroke-width="1.5"/>
      <path d="M381 266l22-2m-21 8 21-2m-20 8 21-2m-20 8 21-2m-20 8 21-2" stroke="#c4c6a5" stroke-opacity=".55" stroke-width="1.5"/>
      <path d="M373 252l3 83m37-85 2 84" fill="none" stroke="#294b46" stroke-width="1.5"/>
    </g>

    <!-- Torch and flame -->
    <g filter="url(#shadow)">
      <path d="M144 80l-9-44 9-3 12 44z" fill="url(#torchGold)" stroke="#624a2c" stroke-width="2"/>
      <path d="M138 59l12-3m-10 10 12-3m-10 10 12-3" stroke="#f1d08a" stroke-opacity=".75" stroke-width="1.5"/>
      <path d="M126 39q1-8 7-11l-1-9 7 7 4-14 5 15 8-9-2 11q7 5 6 13l-17 8z" fill="url(#torchGold)" stroke="#71532d" stroke-width="2"/>
      <path d="M132 35q-2-11 5-20 0 8 5 10 2-11 8-16-2 12 4 18 4 5 2 11h-21z" fill="url(#flame)" stroke="#e8a34e" stroke-width="1.5"/>
      <path d="M140 34q-1-6 4-12 0 7 4 10 2 4 0 7h-8z" fill="#fff6d1"/>
    </g>

    <!-- Copper patina flecks and engravings -->
    <g fill="none" stroke-linecap="round" opacity=".48">
      <path d="M218 213l7 3m-3 11 6 2m-20 55 5 2m9 49 7 2m43-15 6 2m29-84 6 3m-2 24 7 2m-9 50 7 2m-34 54 9 1m-49-5 7 2" stroke="#d1d0b4" stroke-width="1.3"/>
      <path d="M235 235l4-2m-20 51 5-2m20 57 4-2m57-88 4-2m-13 72 5-2m-35-36 4-2" stroke="#244a43" stroke-width="2"/>
    </g>
    
    <!-- Foreground harbor glints -->
    <g stroke="#e8d2a8" stroke-opacity=".5" stroke-width="1">
      <path d="M27 402h42m67 18h31m207-19h54M54 459h53m254-24h39M153 491h67m67-28h28"/>
    </g>
  </svg>`;
}