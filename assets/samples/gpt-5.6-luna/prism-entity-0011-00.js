async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="A soft blush pink plush bunny">
    <defs>
      <radialGradient id="bg" cx="50%" cy="38%" r="75%">
        <stop offset="0" stop-color="#fffdfb"/>
        <stop offset="1" stop-color="#f5eee9"/>
      </radialGradient>
      <linearGradient id="fur" x1="15%" y1="5%" x2="85%" y2="100%">
        <stop offset="0" stop-color="#f7b8bd"/>
        <stop offset=".42" stop-color="#eea6ad"/>
        <stop offset="1" stop-color="#d98591"/>
      </linearGradient>
      <linearGradient id="furLight" x1="30%" y1="0%" x2="70%" y2="100%">
        <stop offset="0" stop-color="#ffd3d2"/>
        <stop offset=".55" stop-color="#f2afb5"/>
        <stop offset="1" stop-color="#dc8b96"/>
      </linearGradient>
      <linearGradient id="innerEar" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop stop-color="#f5b3b8"/>
        <stop offset="1" stop-color="#d87987"/>
      </linearGradient>
      <radialGradient id="muzzle" cx="50%" cy="32%" r="72%">
        <stop stop-color="#ffe2df"/>
        <stop offset=".8" stop-color="#f4b2b6"/>
        <stop offset="1" stop-color="#df8c97"/>
      </radialGradient>
      <radialGradient id="paw" cx="42%" cy="22%" r="90%">
        <stop stop-color="#ffd1d0"/>
        <stop offset=".7" stop-color="#eca1aa"/>
        <stop offset="1" stop-color="#d37d8a"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur stdDeviation="10"/>
      </filter>
      <filter id="softFur" x="-15%" y="-15%" width="130%" height="130%">
        <feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="2" seed="8" result="noise"/>
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <filter id="tinyBlur">
        <feGaussianBlur stdDeviation="1.2"/>
      </filter>
      <clipPath id="bodyClip">
        <path d="M164 319 C164 269 190 239 224 231 C244 226 271 227 291 235 C328 248 348 284 346 332 C344 385 328 430 256 433 C182 433 163 389 164 319Z"/>
      </clipPath>
      <clipPath id="headClip">
        <path d="M151 170 C151 119 190 87 255 87 C318 87 360 122 359 177 C358 230 322 274 257 274 C190 274 151 229 151 170Z"/>
      </clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="257" cy="447" rx="128" ry="20" fill="#b88c88" opacity=".22" filter="url(#shadow)"/>

    <!-- long floppy ears -->
    <path d="M189 171 C160 145 137 98 139 48 C140 20 157 10 176 26 C202 48 214 103 218 150 C220 176 210 188 189 171Z"
          fill="url(#fur)" stroke="#d48792" stroke-width="2" filter="url(#softFur)"/>
    <path d="M173 143 C157 113 153 72 159 43 C162 31 169 34 178 47 C195 72 201 112 201 146 C200 158 187 163 173 143Z"
          fill="url(#innerEar)" opacity=".78"/>
    <path d="M323 166 C351 139 371 91 368 47 C366 18 350 12 332 29 C309 51 298 104 296 150 C296 175 307 184 323 166Z"
          fill="url(#fur)" stroke="#d48792" stroke-width="2" filter="url(#softFur)"/>
    <path d="M334 143 C350 112 354 70 348 43 C345 31 338 35 329 48 C313 74 307 112 309 146 C310 159 321 162 334 143Z"
          fill="url(#innerEar)" opacity=".78"/>

    <!-- body -->
    <path d="M164 319 C164 269 190 239 224 231 C244 226 271 227 291 235 C328 248 348 284 346 332 C344 385 328 430 256 433 C182 433 163 389 164 319Z"
          fill="url(#furLight)" stroke="#d88893" stroke-width="2" filter="url(#softFur)"/>
    <g clip-path="url(#bodyClip)" opacity=".18" stroke="#fff0ee" stroke-width="2" stroke-linecap="round">
      <path d="M181 284l-17 55M193 268l-18 76M208 250l-19 113M224 244l-14 154M241 238l-10 179M259 239l5 183M277 241l16 176M296 249l22 151M315 265l22 112M329 288l13 60"/>
    </g>

    <!-- belly softness -->
    <ellipse cx="256" cy="346" rx="67" ry="83" fill="#f7b9bc" opacity=".31" filter="url(#tinyBlur)"/>

    <!-- arms -->
    <path d="M189 281 C171 287 157 313 160 349 C162 372 175 385 190 377 C202 371 202 353 197 332 C194 314 204 294 189 281Z"
          fill="url(#fur)" stroke="#d48792" stroke-width="2" filter="url(#softFur)"/>
    <path d="M322 281 C340 288 354 314 351 349 C349 372 336 385 321 377 C309 371 309 353 314 332 C317 314 307 294 322 281Z"
          fill="url(#fur)" stroke="#d48792" stroke-width="2" filter="url(#softFur)"/>

    <!-- feet -->
    <ellipse cx="205" cy="399" rx="48" ry="34" transform="rotate(-10 205 399)" fill="url(#paw)" stroke="#d48792" stroke-width="2"/>
    <ellipse cx="307" cy="399" rx="48" ry="34" transform="rotate(10 307 399)" fill="url(#paw)" stroke="#d48792" stroke-width="2"/>
    <g fill="none" stroke="#d7838e" stroke-width="2" opacity=".55" stroke-linecap="round">
      <path d="M186 394q5 8 12 12M202 389q4 9 10 13M218 388q2 8 8 12"/>
      <path d="M326 394q-5 8-12 12M310 389q-4 9-10 13M294 388q-2 8-8 12"/>
    </g>

    <!-- head -->
    <path d="M151 170 C151 119 190 87 255 87 C318 87 360 122 359 177 C358 230 322 274 257 274 C190 274 151 229 151 170Z"
          fill="url(#fur)" stroke="#d48792" stroke-width="2.2" filter="url(#softFur)"/>
    <g clip-path="url(#headClip)" opacity=".18" stroke="#fff2f0" stroke-linecap="round">
      <path d="M170 125l-18 66M184 108l-21 95M202 96l-19 126M220 88l-13 149M240 84l-7 165M261 84l5 169M282 87l15 157M302 96l22 135M322 111l23 99M339 132l17 59" stroke-width="2"/>
    </g>

    <!-- cheek and muzzle -->
    <ellipse cx="211" cy="205" rx="42" ry="30" fill="#f3aeb2" opacity=".45" filter="url(#tinyBlur)"/>
    <ellipse cx="301" cy="205" rx="42" ry="30" fill="#f3aeb2" opacity=".45" filter="url(#tinyBlur)"/>
    <ellipse cx="256" cy="208" rx="62" ry="49" fill="url(#muzzle)" opacity=".93"/>

    <!-- eyes -->
    <ellipse cx="211" cy="175" rx="8.5" ry="11" fill="#49363a"/>
    <ellipse cx="301" cy="175" rx="8.5" ry="11" fill="#49363a"/>
    <ellipse cx="208.5" cy="171.5" rx="2.8" ry="3.5" fill="#fff9f8"/>
    <ellipse cx="298.5" cy="171.5" rx="2.8" ry="3.5" fill="#fff9f8"/>
    <path d="M198 158 Q211 151 224 158" fill="none" stroke="#d88993" stroke-width="3" stroke-linecap="round" opacity=".65"/>
    <path d="M288 158 Q301 151 314 158" fill="none" stroke="#d88993" stroke-width="3" stroke-linecap="round" opacity=".65"/>

    <!-- nose and gentle smile -->
    <path d="M246 202 Q256 196 266 202 Q266 212 256 216 Q246 212 246 202Z" fill="#9f5968"/>
    <path d="M256 214 Q255 226 244 230 M256 214 Q257 226 268 230" fill="none" stroke="#9f5968" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M235 231 Q256 243 277 231" fill="none" stroke="#d7818c" stroke-width="2" stroke-linecap="round" opacity=".65"/>

    <!-- soft forehead highlight -->
    <ellipse cx="227" cy="119" rx="25" ry="12" fill="#ffe5e2" opacity=".24" transform="rotate(-18 227 119)"/>
    <path d="M176 220 Q185 229 194 231" fill="none" stroke="#ffd8d5" stroke-width="4" opacity=".35" stroke-linecap="round"/>
    <path d="M336 220 Q327 229 318 231" fill="none" stroke="#ffd8d5" stroke-width="4" opacity=".35" stroke-linecap="round"/>

    <!-- loose plush fibers -->
    <g fill="none" stroke="#fbd1d0" stroke-width="1.5" stroke-linecap="round" opacity=".5">
      <path d="M154 159q-7 3-9 10M157 187q-8 2-11 8M166 235q-7 5-12 4"/>
      <path d="M357 157q7 3 9 10M354 188q8 2 11 8M345 235q7 5 12 4"/>
      <path d="M177 348q-7 4-10 12M336 348q7 4 10 12M226 426q-2 7 2 11M286 426q2 7-2 11"/>
    </g>
  </svg>`;
}