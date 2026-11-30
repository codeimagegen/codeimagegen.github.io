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
          <stop offset=".48" stop-color="#4d3b26"/><stop offset=".75" stop-color="#c4a35b"/>
          <stop offset="1" stop-color="#554027"/>
        </linearGradient>
        <radialGradient id="clockFace" cx=".38" cy=".28">
          <stop stop-color="#78986c"/><stop offset=".42" stop-color="#426a4a"/><stop offset="1" stop-color="#173c31"/>
        </radialGradient>
        <radialGradient id="windowGlass" cx=".45" cy=".25">
          <stop stop-color="#82918a"/><stop offset=".45" stop-color="#344d50"/><stop offset="1" stop-color="#142d35"/>
        </radialGradient>
        <linearGradient id="gold" x2="1" y2="1">
          <stop stop-color="#73511d"/><stop offset=".25" stop-color="#f3d984"/>
          <stop offset=".5" stop-color="#8e6223"/><stop offset=".78" stop-color="#e6c66b"/>
          <stop offset="1" stop-color="#6d4818"/>
        </linearGradient>
        <filter id="shadow" x="-30%" y="-30%" width="170%" height="170%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="5"/><feOffset dx="4" dy="6"/>
          <feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="soft"><feGaussianBlur stdDeviation="1.1"/></filter>
        <pattern id="brick" width="92" height="48" patternUnits="userSpaceOnUse">
          <rect width="92" height="48" fill="url(#mortar)"/>
          <g stroke-linejoin="round">
            <rect x="2" y="3" width="40" height="18" rx="2" fill="#9c6046" stroke="#734232" stroke-width="2"/>
            <rect x="46" y="3" width="44" height="18" rx="2" fill="#a96b4d" stroke="#754230" stroke-width="2"/>
            <rect x="-41" y="27" width="40" height="18" rx="2" fill="#a96d4d" stroke="#754230" stroke-width="2"/>
            <rect x="3" y="27" width="40" height="18" rx="2" fill="#92543e" stroke="#704031" stroke-width="2"/>
            <rect x="47" y="27" width="44" height="18" rx="2" fill="#9c5d43" stroke="#704031" stroke-width="2"/>
          </g>
          <path d="M7 6h30M52 7h30M8 31h26M53 32h27" stroke="#c18765" opacity=".45" stroke-width="1"/>
        </pattern>
        <pattern id="fineNoise" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="4" r=".8" fill="#e5ae7d" opacity=".22"/>
          <circle cx="15" cy="9" r=".6" fill="#3d241d" opacity=".2"/>
          <circle cx="8" cy="18" r=".7" fill="#e8b181" opacity=".18"/>
          <circle cx="19" cy="2" r=".5" fill="#472a22" opacity=".22"/>
        </pattern>
      </defs>

      <rect width="512" height="512" fill="url(#brick)"/>
      <rect width="512" height="512" fill="url(#fineNoise)" opacity=".85"/>

      <!-- weathered building details -->
      <path d="M0 391 C110 386 180 398 273 390 S423 382 512 391 L512 512H0Z" fill="#734532" opacity=".16"/>
      <path d="M0 51h512M0 147h512M0 291h512" stroke="#633a2d" opacity=".25" stroke-width="3"/>
      <path d="M15 0v512M119 0v512M358 0v512M457 0v512" stroke="#6e4030" opacity=".15" stroke-width="2"/>

      <!-- window shadow -->
      <path d="M334 179 Q334 106 397 106 Q460 106 460 179 V386 Q460 403 443 403 H351 Q334 403 334 386Z" fill="#30271f" opacity=".55" filter="url(#shadow)"/>
      <!-- arched window stone surround -->
      <path d="M326 387 L326 177 Q326 92 397 92 Q468 92 468 177 L468 387 Q468 414 441 414 H353 Q326 414 326 387Z" fill="#b99d79" stroke="#6e5541" stroke-width="4"/>
      <path d="M337 385 L337 179 Q337 105 397 105 Q457 105 457 179 L457 385 Q457 402 440 402 H354 Q337 402 337 385Z" fill="url(#windowGlass)" stroke="#d0b27d" stroke-width="3"/>
      <!-- interior glimpse -->
      <path d="M347 372 Q353 259 397 226 Q442 255 447 372Z" fill="#26342f" opacity=".7"/>
      <path d="M350 347 Q374 300 397 291 Q423 303 445 347" fill="#d0a850" opacity=".26"/>
      <path d="M361 380v-61M433 380v-61" stroke="#d5a64e" stroke-width="2" opacity=".5"/>
      <!-- lattice -->
      <g stroke="#b9c0ae" stroke-width="3" opacity=".9">
        <path d="M345 161L449 385M449 161L345 385M357 119L437 399M437 119L357 399"/>
        <path d="M344 193L450 193M341 232L453 232M338 271L456 271M337 310L457 310M337 349L457 349"/>
      </g>
      <path d="M397 106v300" stroke="#d8c28d" stroke-width="4"/>
      <path d="M341 179 Q341 109 397 109 Q453 109 453 179" fill="none" stroke="#e1c486" stroke-width="4"/>
      <path d="M321 390 Q397 418 473 390" fill="none" stroke="#d7bd8d" stroke-width="8"/>
      <path d="M319 390 Q397 414 475 390" fill="none" stroke="#6b513c" stroke-width="2"/>

      <!-- clock cast shadow -->
      <circle cx="184" cy="254" r="137" fill="#2c211a" opacity=".48" filter="url(#shadow)"/>
      <!-- mounting plate -->
      <path d="M64 143 Q61 113 88 100 L113 130M232 103 Q261 106 269 136L238 151M258 357Q260 387 230 401L218 366M73 361Q72 392 101 404L111 369" fill="none" stroke="#332b20" stroke-width="10" opacity=".8"/>
      <!-- clock body -->
      <circle cx="167" cy="246" r="142" fill="url(#clockFrame)" stroke="#332719" stroke-width="5" filter="url(#shadow)"/>
      <circle cx="167" cy="246" r="130" fill="#26392d" stroke="#d0b56c" stroke-width="5"/>
      <circle cx="167" cy="246" r="121" fill="url(#clockFace)" stroke="#17291f" stroke-width="3"/>
      <circle cx="167" cy="246" r="114" fill="none" stroke="#76946a" stroke-width="1" opacity=".65"/>
      <ellipse cx="130" cy="178" rx="66" ry="34" fill="#d6e4bc" opacity=".12" transform="rotate(-28 130 178)"/>
      
      <!-- gold tick ornaments -->
      <g fill="url(#gold)" stroke="#6d4b1d" stroke-width=".7">
        <path d="M167 133l4 12h-8z"/><path d="M224 148l-6 10 6 6 6-6z"/>
        <path d="M271 188l-11 4v8l11-4z"/><path d="M280 246h-12v8h12z"/>
        <path d="M270 304l-11-4-1 8 10 4z"/><path d="M224 344l-6-10-6 6 6 6z"/>
        <path d="M167 359v-12h8v12z"/><path d="M110 344l6-10 6 6-6 6z"/>
        <path d="M64 304l11-4 1 8-10 4z"/><path d="M54 246h12v8H54z"/>
        <path d="M64 188l11 4-1-8-10-4z"/><path d="M110 148l6 10 6-6-6-6z"/>
      </g>

      <!-- numerals -->
      <g fill="#f3e6b8" stroke="#5b421d" stroke-width=".7" paint-order="stroke"
         font-family="Georgia, 'Times New Roman', serif" font-weight="bold" text-anchor="middle">
        <text x="167" y="169" font-size="25">XII</text>
        <text x="213" y="181" font-size="24">I</text>
        <text x="237" y="211" font-size="24">II</text>
        <text x="243" y="254" font-size="24">III</text>
        <text x="232" y="294" font-size="24">IV</text>
        <text x="207" y="322" font-size="24">V</text>
        <text x="167" y="333" font-size="25">VI</text>
        <text x="127" y="322" font-size="24">VII</text>
        <text x="100" y="294" font-size="24">VIII</text>
        <text x="91" y="254" font-size="24">IX</text>
        <text x="97" y="211" font-size="24">X</text>
        <text x="122" y="181" font-size="24">XI</text>
      </g>
      
      <!-- hands showing 10:10 -->
      <path d="M167 248 L124 205 Q120 200 125 196 Q130 194 134 199 L171 237Z" fill="url(#gold)" stroke="#47351b" stroke-width="2"/>
      <path d="M167 248 L215 198 Q220 193 224 198 Q226 202 221 206 L174 252Z" fill="url(#gold)" stroke="#47351b" stroke-width="2"/>
      <path d="M169 246 L183 292" stroke="#c9a85a" stroke-width="2.5"/>
      <circle cx="167" cy="247" r="10" fill="url(#gold)" stroke="#4a351b" stroke-width="2"/>
      <circle cx="167" cy="247" r="3.5" fill="#f8e7a1"/>
      
      <!-- rivets -->
      <g fill="#d7bb70" stroke="#4f3a22" stroke-width="1">
        <circle cx="167" cy="113" r="4"/><circle cx="229" cy="135" r="4"/><circle cx="293" cy="246" r="4"/>
        <circle cx="230" cy="358" r="4"/><circle cx="105" cy="358" r="4"/><circle cx="42" cy="246" r="4"/>
        <circle cx="105" cy="135" r="4"/>
      </g>
      <path d="M72 172 Q78 122 126 106" fill="none" stroke="#e7ce82" stroke-width="3" opacity=".55"/>
    </svg>
  </div>`;
}