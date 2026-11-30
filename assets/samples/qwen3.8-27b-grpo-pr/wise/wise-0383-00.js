async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.background = "#f7f4ef";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");

  svg.innerHTML = `
    <defs>
      <radialGradient id="bg" cx="50%" cy="42%" r="70%">
        <stop offset="0%" stop-color="#fffdf9"/>
        <stop offset="72%" stop-color="#f5f0e8"/>
        <stop offset="100%" stop-color="#e9e1d6"/>
      </radialGradient>

      <linearGradient id="lungL" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffb0a3"/>
        <stop offset="28%" stop-color="#e9877d"/>
        <stop offset="68%" stop-color="#c95f61"/>
        <stop offset="100%" stop-color="#9e414b"/>
      </linearGradient>

      <linearGradient id="lungR" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffb5a8"/>
        <stop offset="30%" stop-color="#e98b80"/>
        <stop offset="70%" stop-color="#c96062"/>
        <stop offset="100%" stop-color="#98414b"/>
      </linearGradient>

      <linearGradient id="trachea" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#b85a55"/>
        <stop offset="35%" stop-color="#ef9a8d"/>
        <stop offset="65%" stop-color="#f6b1a4"/>
        <stop offset="100%" stop-color="#a94f52"/>
      </linearGradient>

      <linearGradient id="bronchus" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f4aaa0"/>
        <stop offset="50%" stop-color="#d87570"/>
        <stop offset="100%" stop-color="#a84b51"/>
      </linearGradient>

      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="7"/>
        <feOffset dx="0" dy="7" result="off"/>
        <feColorMatrix in="off" type="matrix" values="0 0 0 0 0.25 0 0 0 0 0.12 0 0 0 0 0.12 0 0 0 .28 0"/>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>

      <filter id="soft">
        <feGaussianBlur stdDeviation="2.2"/>
      </filter>

      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="8" result="noise"/>
        <feColorMatrix in="noise" type="saturate" values="0"/>
        <feComponentTransfer><feFuncA type="table" tableValues="0 .055"/></feComponentTransfer>
        <feBlend in="SourceGraphic" mode="multiply"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>

    <ellipse cx="256" cy="425" rx="151" ry="22" fill="#8b5d55" opacity=".16" filter="url(#soft)"/>

    <!-- rear atmospheric glow -->
    <ellipse cx="256" cy="220" rx="154" ry="177" fill="#fff" opacity=".34" filter="url(#soft)"/>

    <!-- lungs -->
    <g filter="url(#shadow)">
      <!-- left lung -->
      <path d="M232 151
               C211 137, 181 139, 158 157
               C128 180, 112 225, 108 278
               C104 331, 111 378, 132 397
               C148 412, 177 407, 199 391
               C219 376, 231 348, 237 315
               L242 190
               C241 173, 239 160, 232 151 Z"
            fill="url(#lungL)" stroke="#9d4650" stroke-width="2"/>

      <!-- right lung -->
      <path d="M280 151
               C301 137, 331 139, 354 157
               C384 180, 400 225, 404 278
               C408 331, 401 378, 380 397
               C364 412, 335 407, 313 391
               C293 376, 281 348, 275 315
               L270 190
               C271 173, 273 160, 280 151 Z"
            fill="url(#lungR)" stroke="#9d4650" stroke-width="2"/>

      <!-- lung highlights -->
      <path d="M211 166 C177 157 145 188 133 237 C123 278 126 322 139 350"
            fill="none" stroke="#ffd0c3" stroke-width="10" opacity=".3" stroke-linecap="round" filter="url(#soft)"/>
      <path d="M301 166 C335 157 367 188 379 237 C389 278 386 322 373 350"
            fill="none" stroke="#ffd0c3" stroke-width="10" opacity=".28" stroke-linecap="round" filter="url(#soft)"/>

      <!-- left lung fissure -->
      <path d="M225 205 C207 244 202 292 210 354 C213 370 207 383 198 391"
            fill="none" stroke="#8f3d47" stroke-width="3" opacity=".55"/>
      <path d="M222 207 C207 248 205 291 212 344"
            fill="none" stroke="#f4a39a" stroke-width="1.4" opacity=".55"/>

      <!-- right lung fissure -->
      <path d="M287 205 C305 244 310 292 302 354 C299 370 305 383 314 391"
            fill="none" stroke="#8f3d47" stroke-width="3" opacity=".55"/>
      <path d="M290 207 C305 248 307 291 300 344"
            fill="none" stroke="#f4a39a" stroke-width="1.4" opacity=".55"/>
    </g>

    <!-- trachea behind airways -->
    <g filter="url(#shadow)">
      <path d="M239 76 L273 76 L273 184
               C273 199 264 211 256 215
               C248 211 239 199 239 184 Z"
            fill="url(#trachea)" stroke="#98474e" stroke-width="2"/>

      <g fill="none" stroke="#9e4850" stroke-width="3" opacity=".8">
        <path d="M240 91 Q256 98 272 91"/>
        <path d="M240 105 Q256 112 272 105"/>
        <path d="M240 119 Q256 126 272 119"/>
        <path d="M240 133 Q256 140 272 133"/>
        <path d="M240 147 Q256 154 272 147"/>
        <path d="M240 161 Q256 168 272 161"/>
        <path d="M240 175 Q256 182 272 175"/>
      </g>

      <!-- bronchi -->
      <path d="M247 194 C231 211 211 218 190 237 C177 248 169 260 161 275"
            fill="none" stroke="url(#bronchus)" stroke-width="17" stroke-linecap="round"/>
      <path d="M265 194 C281 211 301 218 322 237 C335 248 343 260 351 275"
            fill="none" stroke="url(#bronchus)" stroke-width="17" stroke-linecap="round"/>

      <!-- major bronchial branches -->
      <g fill="none" stroke="#c96668" stroke-linecap="round">
        <path d="M190 237 C174 250 158 264 145 286" stroke-width="9"/>
        <path d="M188 242 C185 267 178 288 171 307" stroke-width="8"/>
        <path d="M170 274 C153 280 140 291 132 307" stroke-width="7"/>
        <path d="M174 307 C158 319 150 337 147 355" stroke-width="7"/>
        <path d="M207 254 C202 280 204 304 198 329" stroke-width="7"/>

        <path d="M322 237 C338 250 354 264 367 286" stroke-width="9"/>
        <path d="M324 242 C327 267 334 288 341 307" stroke-width="8"/>
        <path d="M342 274 C359 280 372 291 380 307" stroke-width="7"/>
        <path d="M338 307 C354 319 362 337 365 355" stroke-width="7"/>
        <path d="M305 254 C310 280 308 304 314 329" stroke-width="7"/>
      </g>

      <!-- fine airway tree -->
      <g fill="none" stroke="#efaaa0" stroke-width="3.2" stroke-linecap="round" opacity=".88">
        <path d="M145 286 C132 294 126 308 124 322"/>
        <path d="M145 286 C139 278 128 275 119 278"/>
        <path d="M132 307 C121 316 118 329 119 340"/>
        <path d="M147 355 C137 363 134 374 135 382"/>
        <path d="M171 307 C160 315 157 327 158 339"/>
        <path d="M198 329 C190 342 191 356 196 366"/>
        <path d="M367 286 C380 294 386 308 388 322"/>
        <path d="M367 286 C373 278 384 275 393 278"/>
        <path d="M380 307 C391 316 394 329 393 340"/>
        <path d="M365 355 C375 363 378 374 377 382"/>
        <path d="M341 307 C352 315 355 327 354 339"/>
        <path d="M314 329 C322 342 321 356 316 366"/>
      </g>

      <!-- alveolar clusters -->
      <g fill="#f3b1a6" stroke="#b9585b" stroke-width="1" opacity=".88">
        <circle cx="121" cy="326" r="7"/><circle cx="132" cy="332" r="6"/><circle cx="117" cy="340" r="5"/>
        <circle cx="145" cy="374" r="7"/><circle cx="156" cy="380" r="6"/><circle cx="138" cy="386" r="5"/>
        <circle cx="193" cy="369" r="7"/><circle cx="204" cy="363" r="6"/><circle cx="199" cy="378" r="5"/>
        <circle cx="391" cy="326" r="7"/><circle cx="380" cy="332" r="6"/><circle cx="395" cy="340" r="5"/>
        <circle cx="367" cy="374" r="7"/><circle cx="356" cy="380" r="6"/><circle cx="374" cy="386" r="5"/>
        <circle cx="319" cy="369" r="7"/><circle cx="308" cy="363" r="6"/><circle cx="313" cy="378" r="5"/>
      </g>
    </g>

    <!-- subtle texture -->
    <path d="M112 270 C116 210 143 163 190 151 M400 270 C396 210 369 163 322 151"
          fill="none" stroke="#fff" stroke-width="2" opacity=".28"/>
    <rect x="90" y="70" width="332" height="340" fill="transparent" filter="url(#grain)"/>

    <!-- oxygen / carbon dioxide exchange accents -->
    <g>
      <circle cx="104" cy="205" r="13" fill="#72b8c2" opacity=".18"/>
      <circle cx="104" cy="205" r="7" fill="#55a7b5" opacity=".75"/>
      <text x="104" y="209" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="bold" fill="#fff">O₂</text>

      <circle cx="408" cy="205" r="13" fill="#e58b67" opacity=".18"/>
      <circle cx="408" cy="205" r="7" fill="#d87555" opacity=".75"/>
      <text x="408" y="209" text-anchor="middle" font-family="Arial, sans-serif" font-size="7" font-weight="bold" fill="#fff">CO₂</text>

      <path d="M117 205 C137 207 143 219 153 230" fill="none" stroke="#55a7b5" stroke-width="2" stroke-dasharray="3 4" opacity=".7"/>
      <path d="M395 205 C375 207 369 219 359 230" fill="none" stroke="#d87555" stroke-width="2" stroke-dasharray="3 4" opacity=".7"/>
    </g>

    <text x="256" y="466" text-anchor="middle" font-family="Georgia, serif" font-size="20" fill="#6d4a48" letter-spacing="2">LUNGS</text>
    <text x="256" y="486" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#9a7770" letter-spacing="1.4">GAS EXCHANGE • O₂ IN • CO₂ OUT</text>
  `;

  stage.appendChild(svg);
}