async function render(stage) {
  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two dogs and a pig in front of a cookie">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#b9e4f2"/>
        <stop offset="1" stop-color="#e8f5df"/>
      </linearGradient>
      <radialGradient id="cookie" cx="42%" cy="35%" r="70%">
        <stop offset="0" stop-color="#f6c978"/>
        <stop offset="0.72" stop-color="#d99a43"/>
        <stop offset="1" stop-color="#a9652d"/>
      </radialGradient>
      <linearGradient id="pigSkin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffb5b5"/>
        <stop offset="0.55" stop-color="#ed858d"/>
        <stop offset="1" stop-color="#c95e6d"/>
      </linearGradient>
      <linearGradient id="goldenFur" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e8b866"/>
        <stop offset="0.55" stop-color="#b96f31"/>
        <stop offset="1" stop-color="#75401f"/>
      </linearGradient>
      <linearGradient id="brownFur" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#9b633d"/>
        <stop offset="0.55" stop-color="#60371f"/>
        <stop offset="1" stop-color="#321d16"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="5"/>
        <feOffset dy="5"/>
        <feComponentTransfer><feFuncA type="linear" slope=".28"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#sky)"/>
    <ellipse cx="256" cy="474" rx="235" ry="28" fill="#789b62" opacity=".35" filter="url(#soft)"/>

    <!-- giant cookie behind the animals -->
    <g filter="url(#shadow)">
      <circle cx="256" cy="205" r="174" fill="#8f5128"/>
      <circle cx="256" cy="198" r="169" fill="url(#cookie)" stroke="#8f5128" stroke-width="7"/>
      <circle cx="256" cy="198" r="151" fill="none" stroke="#f8d184" stroke-width="5" opacity=".55"/>
      <g fill="#6e371e">
        <ellipse cx="157" cy="105" rx="13" ry="9" transform="rotate(-25 157 105)"/>
        <ellipse cx="224" cy="72" rx="11" ry="8" transform="rotate(20 224 72)"/>
        <ellipse cx="310" cy="82" rx="14" ry="9" transform="rotate(-15 310 82)"/>
        <ellipse cx="374" cy="137" rx="12" ry="8" transform="rotate(30 374 137)"/>
        <ellipse cx="126" cy="181" rx="12" ry="9" transform="rotate(15 126 181)"/>
        <ellipse cx="201" cy="151" rx="14" ry="9" transform="rotate(-20 201 151)"/>
        <ellipse cx="282" cy="137" rx="11" ry="8" transform="rotate(25 282 137)"/>
        <ellipse cx="347" cy="207" rx="14" ry="9" transform="rotate(-18 347 207)"/>
        <ellipse cx="164" cy="252" rx="13" ry="9" transform="rotate(28 164 252)"/>
        <ellipse cx="250" cy="238" rx="12" ry="8" transform="rotate(-12 250 238)"/>
        <ellipse cx="294" cy="285" rx="13" ry="9" transform="rotate(20 294 285)"/>
      </g>
      <g fill="#f8d995" opacity=".45">
        <circle cx="181" cy="126" r="4"/><circle cx="267" cy="105" r="4"/>
        <circle cx="330" cy="164" r="4"/><circle cx="220" cy="202" r="4"/>
        <circle cx="145" cy="218" r="3"/><circle cx="315" cy="247" r="3"/>
      </g>
    </g>

    <!-- left golden dog -->
    <g filter="url(#shadow)">
      <ellipse cx="126" cy="407" rx="72" ry="76" fill="url(#goldenFur)"/>
      <ellipse cx="91" cy="452" rx="25" ry="48" fill="#8b4e27"/>
      <ellipse cx="157" cy="452" rx="25" ry="48" fill="#8b4e27"/>
      <ellipse cx="91" cy="489" rx="29" ry="10" fill="#5d321d"/>
      <ellipse cx="157" cy="489" rx="29" ry="10" fill="#5d321d"/>
      <path d="M70 365 Q48 315 72 294 Q94 282 108 330 Z" fill="#75401f"/>
      <path d="M157 330 Q174 280 198 296 Q213 318 184 370 Z" fill="#75401f"/>
      <ellipse cx="126" cy="365" rx="58" ry="61" fill="url(#goldenFur)"/>
      <ellipse cx="126" cy="389" rx="35" ry="27" fill="#f0c982"/>
      <ellipse cx="126" cy="378" rx="12" ry="9" fill="#302019"/>
      <ellipse cx="105" cy="357" rx="8" ry="10" fill="#241914"/>
      <ellipse cx="148" cy="357" rx="8" ry="10" fill="#241914"/>
      <circle cx="103" cy="354" r="2.5" fill="white"/>
      <circle cx="146" cy="354" r="2.5" fill="white"/>
      <path d="M126 387 Q123 402 111 405 M126 387 Q130 402 142 405" fill="none" stroke="#5a3020" stroke-width="3" stroke-linecap="round"/>
      <path d="M111 408 Q126 420 142 408" fill="none" stroke="#5a3020" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="126" cy="449" rx="18" ry="25" fill="#f5d08a" opacity=".55"/>
    </g>

    <!-- right brown dog -->
    <g filter="url(#shadow)">
      <ellipse cx="390" cy="408" rx="70" ry="75" fill="url(#brownFur)"/>
      <ellipse cx="359" cy="454" rx="24" ry="47" fill="#3e2419"/>
      <ellipse cx="423" cy="454" rx="24" ry="47" fill="#3e2419"/>
      <ellipse cx="359" cy="489" rx="28" ry="10" fill="#241713"/>
      <ellipse cx="423" cy="489" rx="28" ry="10" fill="#241713"/>
      <path d="M344 350 Q321 306 342 290 Q365 286 378 337 Z" fill="#321d16"/>
      <path d="M421 337 Q434 286 458 297 Q474 320 449 365 Z" fill="#321d16"/>
      <ellipse cx="390" cy="367" rx="57" ry="61" fill="url(#brownFur)"/>
      <ellipse cx="390" cy="391" rx="34" ry="27" fill="#c48a5a"/>
      <ellipse cx="390" cy="379" rx="12" ry="9" fill="#241713"/>
      <ellipse cx="369" cy="358" rx="8" ry="10" fill="#17100d"/>
      <ellipse cx="412" cy="358" rx="8" ry="10" fill="#17100d"/>
      <circle cx="367" cy="355" r="2.5" fill="white"/>
      <circle cx="410" cy="355" r="2.5" fill="white"/>
      <path d="M390 388 Q387 402 375 405 M390 388 Q394 402 406 405" fill="none" stroke="#3a2118" stroke-width="3" stroke-linecap="round"/>
      <path d="M375 408 Q390 420 406 408" fill="none" stroke="#3a2118" stroke-width="3" stroke-linecap="round"/>
      <path d="M365 430 Q390 447 415 430" fill="none" stroke="#d99b5e" stroke-width="5" opacity=".45"/>
    </g>

    <!-- pig in front -->
    <g filter="url(#shadow)">
      <ellipse cx="256" cy="421" rx="78" ry="62" fill="url(#pigSkin)"/>
      <ellipse cx="211" cy="466" rx="22" ry="35" fill="#d96e7b"/>
      <ellipse cx="301" cy="466" rx="22" ry="35" fill="#d96e7b"/>
      <ellipse cx="211" cy="493" rx="25" ry="8" fill="#a94759"/>
      <ellipse cx="301" cy="493" rx="25" ry="8" fill="#a94759"/>
      <path d="M207 375 Q185 337 211 333 Q232 340 237 370 Z" fill="#e87e89"/>
      <path d="M275 370 Q280 337 304 337 Q327 347 301 382 Z" fill="#e87e89"/>
      <ellipse cx="256" cy="393" rx="61" ry="55" fill="url(#pigSkin)"/>
      <ellipse cx="232" cy="386" rx="8" ry="10" fill="#4a2029"/>
      <ellipse cx="280" cy="386" rx="8" ry="10" fill="#4a2029"/>
      <circle cx="230" cy="383" r="2.5" fill="white"/>
      <circle cx="278" cy="383" r="2.5" fill="white"/>
      <ellipse cx="256" cy="416" rx="31" ry="22" fill="#f7a0a5"/>
      <ellipse cx="244" cy="415" rx="6" ry="8" fill="#a94759"/>
      <ellipse cx="268" cy="415" rx="6" ry="8" fill="#a94759"/>
      <path d="M247 433 Q256 440 265 433" fill="none" stroke="#a94759" stroke-width="3" stroke-linecap="round"/>
      <path d="M326 425 Q348 414 342 438 Q338 451 326 443" fill="none" stroke="#d96e7b" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="256" cy="454" rx="20" ry="13" fill="#f8b0b1" opacity=".45"/>
    </g>

    <g opacity=".5" fill="#ffffff">
      <circle cx="42" cy="72" r="3"/><circle cx="76" cy="48" r="2"/><circle cx="454" cy="70" r="3"/>
      <circle cx="475" cy="112" r="2"/><circle cx="28" cy="145" r="2"/>
    </g>
  </svg>`;
}