async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#171427;";
  
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.innerHTML = `
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0.85" y2="1">
        <stop offset="0" stop-color="#38304e"/>
        <stop offset=".5" stop-color="#211d38"/>
        <stop offset="1" stop-color="#121223"/>
      </linearGradient>
      <radialGradient id="halo" cx="50%" cy="36%" r="58%">
        <stop offset="0" stop-color="#8d7396" stop-opacity=".36"/>
        <stop offset=".48" stop-color="#5b4c70" stop-opacity=".14"/>
        <stop offset="1" stop-color="#191528" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="fur" cx="40%" cy="25%" r="78%">
        <stop offset="0" stop-color="#b776cf"/>
        <stop offset=".4" stop-color="#85419d"/>
        <stop offset=".78" stop-color="#542664"/>
        <stop offset="1" stop-color="#32173f"/>
      </radialGradient>
      <radialGradient id="ear" cx="42%" cy="37%" r="67%">
        <stop offset="0" stop-color="#d39be1"/>
        <stop offset=".5" stop-color="#a555bd"/>
        <stop offset="1" stop-color="#552264"/>
      </radialGradient>
      <radialGradient id="muzzle" cx="45%" cy="22%" r="80%">
        <stop offset="0" stop-color="#d6a1d8"/>
        <stop offset=".52" stop-color="#ab6ab5"/>
        <stop offset="1" stop-color="#704070"/>
      </radialGradient>
      <linearGradient id="stone" x1="0" y1="0" x2=".8" y2="1">
        <stop offset="0" stop-color="#cbc5b8"/>
        <stop offset=".25" stop-color="#8e8a84"/>
        <stop offset=".56" stop-color="#625f5d"/>
        <stop offset="1" stop-color="#383839"/>
      </linearGradient>
      <linearGradient id="wax" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#efe8dc"/>
        <stop offset=".25" stop-color="#afa99f"/>
        <stop offset=".58" stop-color="#77736e"/>
        <stop offset="1" stop-color="#484747"/>
      </linearGradient>
      <radialGradient id="clockFace" cx="35%" cy="28%" r="70%">
        <stop offset="0" stop-color="#fff9dd"/>
        <stop offset=".72" stop-color="#d5caa8"/>
        <stop offset="1" stop-color="#988d77"/>
      </radialGradient>
      <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f3d98e"/>
        <stop offset=".23" stop-color="#9f7432"/>
        <stop offset=".53" stop-color="#5a391d"/>
        <stop offset=".75" stop-color="#c59b4b"/>
        <stop offset="1" stop-color="#57351c"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="7"/>
        <feOffset dy="8"/>
        <feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.1"/>
      </filter>
      <filter id="flicker" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="4"/>
      </filter>
      <pattern id="speckle" width="17" height="17" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="4" r=".7" fill="#fff" opacity=".1"/>
        <circle cx="12" cy="8" r=".45" fill="#25152b" opacity=".34"/>
        <circle cx="7" cy="14" r=".55" fill="#f1d5ed" opacity=".1"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <rect width="512" height="512" fill="url(#halo)"/>
    <path d="M0 426 C96 396 139 412 214 424 C301 437 400 396 512 420 L512 512 L0 512Z" fill="#0e1020"/>
    <ellipse cx="259" cy="472" rx="189" ry="35" fill="#080914" opacity=".72" filter="url(#soft)"/>

    <!-- clocks behind the candle -->
    <g filter="url(#shadow)">
      <!-- clock 1 -->
      <g transform="translate(77 127) rotate(-17)">
        <circle r="61" fill="#211b21" stroke="#9e7738" stroke-width="8"/>
        <circle r="54" fill="url(#brass)" stroke="#392516" stroke-width="3"/>
        <circle r="45" fill="url(#clockFace)" stroke="#725b35" stroke-width="3"/>
        <g stroke="#463c31" stroke-width="2.2">
          <path d="M0-38V-31 M19-33l-3.5 6 M33-19l-6 3.5 M38 0H31 M33 19l-6-3.5 M19 33l-3.5-6 M0 38v-7 M-19 33l3.5-6 M-33 19l6-3.5 M-38 0h7 M-33-19l6 3.5 M-19-33l3.5 6"/>
        </g>
        <text x="-5" y="-27" font-family="Georgia,serif" font-size="11" fill="#40372e">XII</text>
        <text x="28" y="4" font-family="Georgia,serif" font-size="11" fill="#40372e">III</text>
        <text x="-8" y="35" font-family="Georgia,serif" font-size="11" fill="#40372e">VI</text>
        <path d="M0 0 L-18-15" stroke="#29272b" stroke-width="4" stroke-linecap="round"/>
        <path d="M0 0 L22 10" stroke="#29272b" stroke-width="3" stroke-linecap="round"/>
        <circle r="4" fill="#b48a42" stroke="#4f351b" stroke-width="1.5"/>
      </g>

      <!-- clock 2 -->
      <g transform="translate(177 91) rotate(9)">
        <circle r="64" fill="#1f1b21" stroke="#7f5b2d" stroke-width="9"/>
        <circle r="57" fill="url(#brass)" stroke="#382619" stroke-width="3"/>
        <circle r="48" fill="url(#clockFace)" stroke="#716044" stroke-width="3"/>
        <g stroke="#443a30" stroke-width="2">
          <path d="M0-41v7 M20-36l-3 6 M36-20l-6 3 M41 0h-7 M36 20l-6-3 M20 36l-3-6 M0 41v-7 M-20 36l3-6 M-36 20l6-3 M-41 0h7 M-36-20l6 3 M-20-36l3 6"/>
        </g>
        <text x="-7" y="-30" font-family="Georgia" font-size="11">12</text>
        <text x="31" y="5" font-family="Georgia" font-size="11">3</text>
        <text x="-3" y="38" font-family="Georgia" font-size="11">6</text>
        <path d="M0 0 L1-29" stroke="#29282b" stroke-width="4" stroke-linecap="round"/>
        <path d="M0 0 L-25 14" stroke="#29282b" stroke-width="3" stroke-linecap="round"/>
        <circle r="4.5" fill="#ae843e"/>
      </g>

      <!-- clock 3 -->
      <g transform="translate(326 96) rotate(-8)">
        <circle r="66" fill="#201c21" stroke="#8f6932" stroke-width="9"/>
        <circle r="59" fill="url(#brass)" stroke="#402a18" stroke-width="3"/>
        <circle r="49" fill="url(#clockFace)" stroke="#706047" stroke-width="3"/>
        <g stroke="#483b30" stroke-width="2.1">
          <path d="M0-42v7 M21-37l-3 6 M37-21l-6 3 M42 0h-7 M37 21l-6-3 M21 37l-3-6 M0 42v-7 M-21 37l3-6 M-37 21l6-3 M-42 0h7 M-37-21l6 3 M-21-37l3 6"/>
        </g>
        <text x="-7" y="-31" font-family="Georgia" font-size="11">XII</text>
        <text x="32" y="4" font-family="Georgia" font-size="11">III</text>
        <text x="-7" y="39" font-family="Georgia" font-size="11">VI</text>
        <path d="M0 0 L27-16" stroke="#2b292a" stroke-width="4" stroke-linecap="round"/>
        <path d="M0 0 L-7-29" stroke="#2b292a" stroke-width="3" stroke-linecap="round"/>
        <circle r="4.4" fill="#b88b42"/>
      </g>

      <!-- clock 4 -->
      <g transform="translate(432 151) rotate(18)">
        <circle r="59" fill="#211c20" stroke="#9d7435" stroke-width="8"/>
        <circle r="52" fill="url(#brass)" stroke="#3b291a" stroke-width="3"/>
        <circle r="43" fill="url(#clockFace)" stroke="#756247" stroke-width="3"/>
        <g stroke="#45392e" stroke-width="2">
          <path d="M0-36v6 M18-31l-3 5 M31-18l-5 3 M36 0h-6 M31 18l-5-3 M18 31l-3-5 M0 36v-6 M-18 31l3-5 M-31 18l5-3 M-36 0h6 M-31-18l5 3 M-18-31l3 5"/>
        </g>
        <path d="M0 0 L-24-12" stroke="#29272a" stroke-width="4" stroke-linecap="round"/>
        <path d="M0 0 L8 25" stroke="#29272a" stroke-width="3" stroke-linecap="round"/>
        <circle r="4" fill="#b48a42"/>
      </g>

      <!-- clock 5 -->
      <g transform="translate(405 251) rotate(-10)">
        <circle r="58" fill="#201b21" stroke="#8f6936" stroke-width="8"/>
        <circle r="51" fill="url(#brass)" stroke="#3d2919" stroke-width="3"/>
        <circle r="42" fill="url(#clockFace)" stroke="#726047" stroke-width="3"/>
        <g stroke="#473a30" stroke-width="2">
          <path d="M0-35v6 M17-30l-3 5 M30-17l-5 3 M35 0h-6 M30 17l-5-3 M17 30l-3-5 M0 35v-6 M-17 30l3-5 M-30 17l5-3 M-35 0h6 M-30-17l5 3 M-17-30l3 5"/>
        </g>
        <path d="M0 0 L-4-28" stroke="#28272a" stroke-width="4" stroke-linecap="round"/>
        <path d="M0 0 L25 11" stroke="#28272a" stroke-width="3" stroke-linecap="round"/>
        <circle r="4" fill="#b48a42"/>
      </g>
    </g>

    <!-- koala ears -->
    <g filter="url(#shadow)">
      <ellipse cx="125" cy="302" rx="78" ry="91" transform="rotate(-22 125 302)" fill="url(#fur)" stroke="#2d163b" stroke-width="6"/>
      <ellipse cx="126" cy="300" rx="53" ry="64" transform="rotate(-22 126 300)" fill="url(#ear)" opacity=".9"/>
      <ellipse cx="386" cy="302" rx="78" ry="91" transform="rotate(22 386 302)" fill="url(#fur)" stroke="#2d163b" stroke-width="6"/>
      <ellipse cx="385" cy="300" rx="53" ry="64" transform="rotate(22 385 300)" fill="url(#ear)" opacity=".9"/>
      
      <!-- koala head -->
      <path d="M151 268 C155 209 205 179 255 182 C311 177 359 212 365 273
               C381 351 354 440 267 456 C174 451 130 385 145 305 C147 290 149 277 151 268Z"
            fill="url(#fur)" stroke="#31163f" stroke-width="6"/>
      <path d="M151 268 C155 209 205 179 255 182 C311 177 359 212 365 273
               C381 351 354 440 267 456 C174 451 130 385 145 305 C147 290 149 277 151 268Z"
            fill="url(#speckle)" opacity=".5"/>
      
      <!-- brow shadows -->
      <path d="M176 292 Q208 265 235 290" fill="none" stroke="#4b215d" stroke-width="15" stroke-linecap="round" opacity=".45"/>
      <path d="M279 290 Q311 265 340 293" fill="none" stroke="#4b215d" stroke-width="15" stroke-linecap="round" opacity=".45"/>
      <!-- eyes -->
      <ellipse cx="207" cy="309" rx="22" ry="27" fill="#211326"/>
      <ellipse cx="307" cy="309" rx="22" ry="27" fill="#211326"/>
      <ellipse cx="201" cy="300" rx="7" ry="9" fill="#f3d8ff" opacity=".84"/>
      <ellipse cx="301" cy="300" rx="7" ry="9" fill="#f3d8ff" opacity=".84"/>
      <circle cx="211" cy="315" r="5" fill="#08070c"/>
      <circle cx="311" cy="315" r="5" fill="#08070c"/>
      
      <!-- muzzle -->
      <ellipse cx="258" cy="371" rx="93" ry="69" fill="url(#muzzle)" stroke="#64306d" stroke-width="3"/>
      <ellipse cx="257" cy="365" rx="31" ry="27" fill="#322035" stroke="#201525" stroke-width="3"/>
      <ellipse cx="247" cy="356" rx="9" ry="6" fill="#67536a" opacity=".7"/>
      <path d="M257 390 Q242 408 220 401 M257 390 Q272 408 295 400" fill="none" stroke="#482548" stroke-width="4" stroke-linecap="round"/>
      <path d="M193 346 Q210 334 226 344 M289 344 Q307 333 324 346" fill="none" stroke="#e3aee3" stroke-width="3" opacity=".5"/>
      
      <!-- arms -->
      <path d="M156 401 C117 410 106 445 124 472 C144 491 182 477 194 446 L205 410Z" fill="url(#fur)" stroke="#32163f" stroke-width="5"/>
      <path d="M357 401 C396 409 409 444 391 473 C369 490 332 478 319 446 L308 410Z" fill="url(#fur)" stroke="#32163f" stroke-width="5"/>
    </g>

    <!-- stone candle pedestal planted on koala head -->
    <g filter="url(#shadow)">
      <ellipse cx="258" cy="218" rx="60" ry="13" fill="#292729" opacity=".7"/>
      <path d="M211 213 L221 168 L293 168 L305 213 Q289 226 258 226 Q227 226 211 213Z" fill="url(#stone)" stroke="#413f3e" stroke-width="3"/>
      <path d="M225 168 L232 121 Q257 111 283 121 L292 168Z" fill="url(#wax)" stroke="#464544" stroke-width="3"/>
      <ellipse cx="258" cy="122" rx="26" ry="8" fill="#d1ccc2" stroke="#565451" stroke-width="2"/>
      <path d="M247 121 Q257 112 269 121 Q260 128 247 121Z" fill="#4e4c48"/>
      <path d="M254 117 Q258 108 262 117" stroke="#282521" stroke-width="3" stroke-linecap="round"/>
      <path d="M235 132 C244 141 235 150 242 158 M277 130 C270 143 279 151 272 162" fill="none" stroke="#5e5b58" stroke-width="3" opacity=".6"/>
      <path d="M221 180 L293 180 M217 201 L299 201" stroke="#dfd9ca" opacity=".22" stroke-width="2"/>
      <path d="M232 126 L230 196 M275 130 L284 205" stroke="#323235" opacity=".26" stroke-width="2"/>
    </g>

    <!-- flame -->
    <g>
      <ellipse cx="258" cy="90" rx="26" ry="43" fill="#e57e42" opacity=".22" filter="url(#flicker)"/>
      <path d="M258 113 C236 98 250 79 258 60 C264 77 281 88 271 106 C267 113 262 117 258 113Z" fill="#f8b94e"/>
      <path d="M259 108 C251 96 260 87 262 78 C271 91 270 102 264 109 C262 111 260 111 259 108Z" fill="#fff3b6"/>
    </g>
    
    <rect x="1" y="1" width="510" height="510" fill="none" stroke="#9380ad" stroke-opacity=".16" stroke-width="2"/>
  `;
  stage.appendChild(svg);
}