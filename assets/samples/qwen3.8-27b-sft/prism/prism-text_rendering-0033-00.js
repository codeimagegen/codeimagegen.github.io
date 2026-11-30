async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = `
    width:512px;height:512px;position:relative;overflow:hidden;
    background:linear-gradient(145deg,#e8e5df 0%,#d6d2ca 52%,#f2f0ea 100%);
    font-family:Arial,Helvetica,sans-serif;
  `;

  stage.innerHTML = `
  <svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f4f1eb"/>
        <stop offset=".55" stop-color="#d9d5ce"/>
        <stop offset="1" stop-color="#eeeae4"/>
      </linearGradient>
      <linearGradient id="boxFront" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#fffdf9"/>
        <stop offset=".55" stop-color="#eeeae3"/>
        <stop offset="1" stop-color="#d3cec6"/>
      </linearGradient>
      <linearGradient id="boxSide" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#bcb8b1"/>
        <stop offset=".5" stop-color="#d5d0c8"/>
        <stop offset="1" stop-color="#aaa69f"/>
      </linearGradient>
      <linearGradient id="blackPlastic" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#45464a"/>
        <stop offset=".2" stop-color="#111216"/>
        <stop offset=".7" stop-color="#050507"/>
        <stop offset="1" stop-color="#28292c"/>
      </linearGradient>
      <radialGradient id="headGloss" cx=".3" cy=".18" r=".9">
        <stop stop-color="#77787c" stop-opacity=".8"/>
        <stop offset=".22" stop-color="#282a2e" stop-opacity=".5"/>
        <stop offset=".7" stop-color="#07080a" stop-opacity="0"/>
      </radialGradient>
      <filter id="shadow" x="-40%" y="-40%" width="180%" height="200%">
        <feGaussianBlur stdDeviation="10"/>
      </filter>
      <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2"/>
      </filter>
      <filter id="grain">
        <feTurbulence baseFrequency=".8" numOctaves="2" seed="4" type="fractalNoise"/>
        <feColorMatrix values="1 0 0 0 0
                               0 1 0 0 0
                               0 0 1 0 0
                               0 0 0 .045 0"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="260" cy="455" rx="218" ry="25" fill="#6e6b67" opacity=".28" filter="url(#shadow)"/>
    <ellipse cx="285" cy="446" rx="173" ry="13" fill="#454545" opacity=".18" filter="url(#soft)"/>

    <!-- packaging -->
    <g>
      <path d="M245 78 L421 104 L421 423 L245 400 Z" fill="#aaa7a1" opacity=".35" filter="url(#soft)"/>
      <path d="M220 67 L402 88 L402 416 L220 395 Z" fill="url(#boxSide)" stroke="#918d87" stroke-width="1.4"/>
      <path d="M213 59 L395 78 L395 404 L213 383 Z" fill="url(#boxFront)" stroke="#aaa69f" stroke-width="1.5"/>
      <path d="M213 59 L220 67 L402 88 L395 78 Z" fill="#fffefa" stroke="#bbb7b0" stroke-width="1"/>
      <path d="M220 67 L220 395 L213 383 L213 59 Z" fill="#d8d4cd" opacity=".8"/>
      <path d="M220 67 L402 88" stroke="#ffffff" stroke-width="2" opacity=".7"/>
      <path d="M219 382 L395 403" stroke="#8e8a84" opacity=".6"/>
      <path d="M220 395 L402 416 L395 404 L213 383 Z" fill="#b4b0aa" opacity=".7"/>

      <text x="236" y="96" font-size="10" font-weight="700" letter-spacing="1.6" fill="#19191b">BE@RBRICK™</text>
      <text x="237" y="115" font-size="7.5" letter-spacing="1.15" fill="#4a4a4a">15th Anniversary</text>
      <path d="M236 124 H372" stroke="#b2aea7"/>
      <text x="237" y="137" font-size="6.1" fill="#63615e">THE 15TH ANNIVERSARY BE@RBRICK</text>
      <text x="237" y="146" font-size="5.8" fill="#77736e">COLLECTIBLE FIGURE / DESIGN ARTIFACT</text>

      <!-- bear outline on box -->
      <g fill="none" stroke="#28282b" stroke-width="1.5" opacity=".83">
        <path d="M286 170 C282 154 289 139 304 132 C313 127 326 127 336 132 C350 139 357 154 353 170 L352 224 C351 245 365 258 367 282 L369 344 C369 359 359 368 345 368 H279 C265 368 255 359 255 344 L257 282 C259 258 273 245 272 224 Z"/>
        <circle cx="301" cy="151" r="15"/>
        <circle cx="337" cy="151" r="15"/>
        <circle cx="309" cy="182" r="2.2" fill="#28282b"/>
        <circle cx="335" cy="182" r="2.2" fill="#28282b"/>
        <path d="M314 190 Q322 197 330 190"/>
        <path d="M322 190 L322 201"/>
        <path d="M283 239 Q268 253 269 277"/>
        <path d="M350 239 Q365 253 364 277"/>
        <path d="M283 311 Q302 321 322 311 Q342 321 360 311"/>
        <path d="M282 345 L282 367 M361 345 L361 367"/>
      </g>

      <text x="238" y="376" font-size="5.5" letter-spacing=".45" fill="#55534f">Puckele Odes Buicking • Mealibs</text>
      <text x="238" y="385" font-size="5.5" letter-spacing=".35" fill="#55534f">Cimenes de Baimares • Choff Morissy</text>
      <text x="238" y="393" font-size="4.8" fill="#807d77">© 15 YEARS OF DESIGN / 15th ANNIVERSARY EDITION</text>
      <path d="M222 359 H390" stroke="#a5a19a" stroke-width=".7"/>
      <rect x="222" y="363" width="168" height="23" fill="#fff" opacity=".12" filter="url(#grain)"/>
    </g>

    <!-- figurine shadow -->
    <ellipse cx="130" cy="432" rx="87" ry="15" fill="#222" opacity=".42" filter="url(#soft)"/>

    <!-- bear figurine -->
    <g stroke="#090a0b" stroke-linejoin="round">
      <!-- ears -->
      <circle cx="83" cy="128" r="27" fill="url(#blackPlastic)" stroke-width="2"/>
      <circle cx="164" cy="128" r="27" fill="url(#blackPlastic)" stroke-width="2"/>
      <circle cx="83" cy="128" r="17" fill="#111216"/>
      <circle cx="164" cy="128" r="17" fill="#111216"/>
      <path d="M72 119 Q81 108 91 113" stroke="#77787d" stroke-width="3" opacity=".32" fill="none"/>
      <path d="M153 119 Q162 108 172 113" stroke="#77787d" stroke-width="3" opacity=".25" fill="none"/>

      <!-- head -->
      <rect x="57" y="119" width="133" height="119" rx="27" fill="url(#blackPlastic)" stroke-width="2.3"/>
      <rect x="59" y="121" width="129" height="112" rx="24" fill="url(#headGloss)" stroke="none"/>
      <ellipse cx="89" cy="161" rx="8" ry="10" fill="#050608" stroke="#77787c" stroke-width="1.2"/>
      <ellipse cx="158" cy="161" rx="8" ry="10" fill="#050608" stroke="#77787c" stroke-width="1.2"/>
      <circle cx="87" cy="158" r="2.4" fill="#e5e5e2"/>
      <circle cx="156" cy="158" r="2.4" fill="#e5e5e2"/>
      <path d="M108 179 Q124 190 140 179" fill="none" stroke="#77787c" stroke-width="2.2" opacity=".75"/>
      <ellipse cx="124" cy="177" rx="7" ry="4.5" fill="#020304" stroke="#74757a" stroke-width="1.2"/>
      <path d="M124 181 L124 188 Q118 193 112 189 M124 188 Q130 193 136 189" fill="none" stroke="#6b6c71" stroke-width="1.5"/>
      <path d="M69 217 Q124 234 179 216" fill="none" stroke="#8a8b8e" opacity=".18" stroke-width="2"/>

      <!-- body -->
      <rect x="48" y="220" width="151" height="146" rx="29" fill="url(#blackPlastic)" stroke-width="2.4"/>
      <path d="M61 240 Q74 225 94 229" fill="none" stroke="#a3a4a7" stroke-width="3" opacity=".25"/>
      <path d="M77 224 L77 353" stroke="#77787b" opacity=".12" stroke-width="2"/>
      <path d="M174 228 L180 350" stroke="#000" opacity=".5" stroke-width="4"/>

      <!-- arms -->
      <rect x="31" y="236" width="49" height="111" rx="24" fill="url(#blackPlastic)" stroke-width="2.2"/>
      <rect x="169" y="236" width="49" height="111" rx="24" fill="url(#blackPlastic)" stroke-width="2.2"/>
      <ellipse cx="55" cy="274" rx="10" ry="22" fill="#898a8d" opacity=".15"/>
      <ellipse cx="193" cy="274" rx="10" ry="22" fill="#898a8d" opacity=".12"/>
      <path d="M44 316 Q55 326 67 315" fill="none" stroke="#7d7e81" opacity=".35" stroke-width="2"/>
      <path d="M182 315 Q193 326 205 315" fill="none" stroke="#7d7e81" opacity=".3" stroke-width="2"/>

      <!-- belly -->
      <ellipse cx="124" cy="294" rx="43" ry="46" fill="#0a0b0d" stroke="#56575a" stroke-width="1.4"/>
      <ellipse cx="112" cy="273" rx="18" ry="26" fill="#a4a4a7" opacity=".12" stroke="none"/>
      <path d="M94 325 Q124 341 154 325" fill="none" stroke="#68696c" opacity=".32" stroke-width="2"/>

      <!-- legs -->
      <rect x="61" y="346" width="58" height="86" rx="25" fill="url(#blackPlastic)" stroke-width="2.3"/>
      <rect x="129" y="346" width="58" height="86" rx="25" fill="url(#blackPlastic)" stroke-width="2.3"/>
      <ellipse cx="90" cy="389" rx="19" ry="25" fill="#08090b" stroke="#707174" stroke-width="1.2"/>
      <ellipse cx="158" cy="389" rx="19" ry="25" fill="#08090b" stroke="#707174" stroke-width="1.2"/>
      <path d="M77 404 Q90 414 104 404 M145 404 Q158 414 171 404" fill="none" stroke="#8c8d90" opacity=".35" stroke-width="2"/>
      <path d="M72 354 Q87 344 105 351" fill="none" stroke="#b1b1b4" opacity=".2" stroke-width="3"/>
      <path d="M140 351 Q158 344 174 354" fill="none" stroke="#b1b1b4" opacity=".18" stroke-width="3"/>
    </g>

    <!-- plastic highlights -->
    <path d="M67 145 Q72 132 84 128" fill="none" stroke="#e0e0df" stroke-width="4" opacity=".18" stroke-linecap="round"/>
    <path d="M66 248 Q61 273 66 295" fill="none" stroke="#fff" stroke-width="3" opacity=".13" stroke-linecap="round"/>
    <path d="M77 365 Q80 379 89 385" fill="none" stroke="#fff" stroke-width="3" opacity=".12" stroke-linecap="round"/>
  </svg>`;
}