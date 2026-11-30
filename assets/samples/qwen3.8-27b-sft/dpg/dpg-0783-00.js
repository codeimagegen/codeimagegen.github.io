async function render(stage) {
  stage.innerHTML = `
  <style>
    .clock-scene { width:512px; height:512px; position:relative; overflow:hidden; background:#9a5f42; }
    .clock-scene svg { width:100%; height:100%; display:block; }
  </style>
  <div class="clock-scene">
    <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" aria-label="Old clock on brick building">
      <defs>
        <linearGradient id="mortar" x2="0" y2="1">
          <stop stop-color="#aa7558"/><stop offset=".5" stop-color="#89513c"/><stop offset="1" stop-color="#a56b4e"/>
        </linearGradient>
        <linearGradient id="clockFrame" x2=".9" y2="1">
          <stop stop-color="#5a4a31"/><stop offset=".22" stop-color="#b39757"/>
          <stop offset=".48" stop-color="#4d3b24"/><stop offset=".75" stop-color="#c4a35b"/>
          <stop offset="1" stop-color="#3d3020"/>
        </linearGradient>
        <radialGradient id="clockFace" cx=".36" cy=".27" r=".8">
          <stop stop-color="#b7c788"/><stop offset=".32" stop-color="#839c62"/>
          <stop offset=".72" stop-color="#536d46"/><stop offset="1" stop-color="#30462e"/>
        </radialGradient>
        <radialGradient id="glassGlow" cx=".22" cy=".15" r=".85">
          <stop stop-color="#b6d7c0" stop-opacity=".42"/><stop offset=".35" stop-color="#65877a" stop-opacity=".12"/>
          <stop offset="1" stop-color="#081b1a" stop-opacity=".72"/>
        </radialGradient>
        <linearGradient id="windowStone" x2=".8" y2="1">
          <stop stop-color="#d2a176"/><stop offset=".4" stop-color="#a97051"/>
          <stop offset="1" stop-color="#70412f"/>
        </linearGradient>
        <filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="3" seed="11" result="noise"/><feColorMatrix in="noise" values="1 0 0 0 0  0 1 0 0 .02  0 0 1 0 0  0 0 0 .13 0"/><feBlend in="SourceGraphic" mode="multiply"/></filter>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="5"/><feOffset dx="5" dy="7" result="o"/>
          <feColorMatrix in="o" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .42 0"/>
          <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="soft"><feGaussianBlur stdDeviation="1.5"/></filter>
        <clipPath id="archClip"><path d="M344 139 Q344 92 388 92 Q432 92 432 139 L432 333 L344 333Z"/></clipPath>
      </defs>

      <rect width="512" height="512" fill="url(#mortar)"/>
      <g opacity=".35" filter="url(#rough)"><rect width="512" height="512" fill="#653b2d"/></g>

      <!-- masonry -->
      <g stroke="#643d31" stroke-opacity=".7" stroke-width="5">
        <path d="M0 47H512 M0 104H512 M0 162H512 M0 218H512 M0 276H512 M0 334H512 M0 392H512 M0 450H512"/>
        <g>
          <path d="M53 0V47 M142 0V47 M246 0V47 M353 0V47 M455 0V47"/>
          <path d="M8 47V104 M106 47V104 M201 47V104 M302 47V104 M406 47V104 M496 47V104"/>
          <path d="M58 104V162 M151 104V162 M254 104V162 M355 104V162 M456 104V162"/>
          <path d="M6 162V218 M102 162V218 M198 162V218 M298 162V218 M397 162V218 M488 162V218"/>
          <path d="M57 218V276 M154 218V276 M249 218V276 M353 218V276 M450 218V276"/>
          <path d="M8 276V334 M108 276V334 M203 276V334 M305 276V334 M408 276V334 M499 276V334"/>
          <path d="M53 334V392 M151 334V392 M253 334V392 M356 334V392 M457 334V392"/>
          <path d="M9 392V450 M106 392V450 M202 392V450 M300 392V450 M405 392V450 M495 392V450"/>
          <path d="M58 450V512 M155 450V512 M250 450V512 M353 450V512 M452 450V512"/>
        </g>
      </g>
      <g opacity=".44" fill="#d19568">
        <rect x="10" y="51" width="92" height="48" rx="1"/><rect x="115" y="51" width="81" height="48" rx="1"/>
        <rect x="211" y="108" width="87" height="49" rx="1"/><rect x="312" y="108" width="39" height="49"/>
        <rect x="21" y="222" width="82" height="50" rx="1"/><rect x="112" y="222" width="84" height="50"/>
        <rect x="208" y="280" width="92" height="49" rx="1"/><rect x="309" y="338" width="41" height="49"/>
        <rect x="10" y="396" width="92" height="49" rx="1"/><rect x="115" y="396" width="81" height="49"/>
        <rect x="211" y="454" width="87" height="49" rx="1"/><rect x="362" y="5" width="87" height="38"/>
      </g>

      <!-- window surround -->
      <g filter="url(#shadow)">
        <path d="M329 344 L329 141 Q329 76 388 76 Q447 76 447 141 L447 344 Z" fill="#5a3529"/>
        <path d="M334 342 L334 141 Q334 81 388 81 Q442 81 442 141 L442 342 Z" fill="url(#windowStone)" stroke="#653a2b" stroke-width="5"/>
        <path d="M343 335 L343 140 Q343 91 388 91 Q433 91 433 140 L433 335 Z" fill="#252725" stroke="#d1aa78" stroke-width="5"/>
        <path d="M348 329 L348 141 Q348 97 388 97 Q428 97 428 141 L428 329 Z" fill="#152927"/>
        <g clip-path="url(#archClip)">
          <rect x="343" y="91" width="95" height="245" fill="#172b2a"/>
          <path d="M340 204 L435 119 M340 252 L435 167 M340 305 L435 220 M340 165 L435 80 M365 335 L435 262 M340 229 L411 158" stroke="#c5b77c" stroke-opacity=".55" stroke-width="3"/>
          <path d="M388 94V335 M344 174H432 M344 230H432 M344 286H432" stroke="#bcb384" stroke-opacity=".45" stroke-width="3"/>
          <rect x="343" y="91" width="95" height="245" fill="url(#glassGlow)"/>
          <path d="M355 102L385 94L358 274L346 300Z" fill="#e3d6a3" opacity=".12"/>
          <g opacity=".42" fill="#1a1813">
            <path d="M354 236 L365 202 L375 236Z"/><path d="M396 222 L408 182 L421 222Z"/>
            <path d="M378 268 L390 224 L402 268Z"/><circle cx="391" cy="171" r="16"/>
          </g>
          <g fill="#d6a64d" opacity=".8">
            <circle cx="371" cy="216" r="2.3"/><circle cx="404" cy="192" r="2.1"/><circle cx="394" cy="249" r="2.5"/>
          </g>
        </g>
        <path d="M343 140 Q343 91 388 91 Q433 91 433 140" fill="none" stroke="#efd29b" stroke-opacity=".65" stroke-width="3"/>
        <path d="M328 342H448" stroke="#e0b27a" stroke-width="8"/><path d="M327 345H449" stroke="#5d3529" stroke-width="4"/>
      </g>

      <!-- clock shadow and body -->
      <g filter="url(#shadow)">
        <circle cx="201" cy="244" r="145" fill="#332b20" opacity=".72"/>
        <circle cx="197" cy="237" r="143" fill="url(#clockFrame)" stroke="#3a2e1d" stroke-width="4"/>
        <circle cx="197" cy="237" r="132" fill="#d6c17e" opacity=".45"/>
        <circle cx="197" cy="237" r="127" fill="url(#clockFace)" stroke="#253724" stroke-width="5"/>
        <circle cx="197" cy="237" r="118" fill="none" stroke="#d9c77c" stroke-opacity=".45" stroke-width="2"/>
        <circle cx="197" cy="237" r="111" fill="none" stroke="#30462d" stroke-width="2"/>
      </g>

      <!-- tick marks -->
      <g stroke="#d9c77f" stroke-linecap="round">
        ${Array.from({length:60},(_,i)=>{
          const a=(i*6-90)*Math.PI/180, r1=i%5===0?105:109, r2=114;
          return `<line x1="${197+r1*Math.cos(a)}" y1="${237+r1*Math.sin(a)}" x2="${197+r2*Math.cos(a)}" y2="${237+r2*Math.sin(a)}" stroke-width="${i%5===0?3:1}" stroke-opacity="${i%5===0?.9:.55}"/>`;
        }).join('')}
      </g>

      <!-- Roman numerals -->
      <g fill="#f3df9c" font-family="Georgia, 'Times New Roman', serif" font-weight="bold" text-anchor="middle" dominant-baseline="central" filter="url(#soft)">
        <text x="197" y="151" font-size="24">XII</text>
        <text x="240" y="158" font-size="21">I</text>
        <text x="274" y="184" font-size="20">II</text>
        <text x="289" y="237" font-size="20">III</text>
        <text x="273" y="291" font-size="20">IV</text>
        <text x="240" y="318" font-size="21">V</text>
        <text x="197" y="325" font-size="24">VI</text>
        <text x="154" y="318" font-size="21">VII</text>
        <text x="120" y="291" font-size="20">VIII</text>
        <text x="105" y="237" font-size="20">IX</text>
        <text x="120" y="184" font-size="20">X</text>
        <text x="154" y="158" font-size="21">XI</text>
      </g>
      <g fill="#fff1ad" opacity=".65" font-family="Georgia, serif" font-weight="bold" text-anchor="middle" dominant-baseline="central">
        <text x="197" y="149" font-size="23">XII</text><text x="240" y="156" font-size="20">I</text>
        <text x="274" y="182" font-size="19">II</text><text x="289" y="235" font-size="19">III</text>
        <text x="273" y="289" font-size="19">IV</text><text x="240" y="316" font-size="20">V</text>
        <text x="197" y="323" font-size="23">VI</text><text x="154" y="316" font-size="20">VII</text>
        <text x="120" y="289" font-size="19">VIII</text><text x="105" y="235" font-size="19">IX</text>
        <text x="120" y="182" font-size="19">X</text><text x="154" y="156" font-size="20">XI</text>
      </g>

      <!-- gold hands -->
      <g stroke-linecap="round">
        <path d="M197 237 L197 174" stroke="#332518" stroke-width="10" opacity=".55"/>
        <path d="M197 237 L197 173" stroke="#e8c76f" stroke-width="6"/>
        <path d="M197 237 L248 218" stroke="#332518" stroke-width="10" opacity=".55"/>
        <path d="M197 237 L247 218" stroke="#f0ce76" stroke-width="5"/>
        <circle cx="197" cy="237" r="13" fill="#44341f" stroke="#e1bd66" stroke-width="4"/>
        <circle cx="197" cy="237" r="5" fill="#f4d984"/>
      </g>
      <path d="M109 138 A132 132 0 0 1 163 105" fill="none" stroke="#fff0b0" stroke-width="4" stroke-linecap="round" opacity=".5"/>
      <circle cx="197" cy="237" r="128" fill="none" stroke="#0d1b12" stroke-opacity=".35" stroke-width="7"/>
    </svg>
  </div>`;
}