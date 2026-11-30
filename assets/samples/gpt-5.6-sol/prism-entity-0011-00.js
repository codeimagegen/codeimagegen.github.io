async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#f8f4f1"
  });

  stage.innerHTML = `
    <svg width="512" height="512" viewBox="0 0 512 512"
         xmlns="http://www.w3.org/2000/svg" role="img"
         aria-label="A soft blush pink plush bunny">
      <defs>
        <radialGradient id="bg" cx="50%" cy="39%" r="72%">
          <stop offset="0" stop-color="#fffdfb"/>
          <stop offset=".64" stop-color="#f9f5f2"/>
          <stop offset="1" stop-color="#eee8e4"/>
        </radialGradient>

        <radialGradient id="head" cx="42%" cy="28%" r="76%">
          <stop offset="0" stop-color="#f5d5d5"/>
          <stop offset=".42" stop-color="#ecc1c3"/>
          <stop offset=".78" stop-color="#dda9ad"/>
          <stop offset="1" stop-color="#cb9399"/>
        </radialGradient>

        <radialGradient id="body" cx="42%" cy="23%" r="82%">
          <stop offset="0" stop-color="#f2cdce"/>
          <stop offset=".52" stop-color="#e5b5b8"/>
          <stop offset=".84" stop-color="#d29da2"/>
          <stop offset="1" stop-color="#bf888f"/>
        </radialGradient>

        <linearGradient id="earLeft" x1="0" y1="0" x2=".9" y2="1">
          <stop offset="0" stop-color="#edc3c5"/>
          <stop offset=".4" stop-color="#dfaeb2"/>
          <stop offset=".78" stop-color="#ca9198"/>
          <stop offset="1" stop-color="#b97c85"/>
        </linearGradient>

        <linearGradient id="earRight" x1="1" y1="0" x2=".1" y2="1">
          <stop offset="0" stop-color="#edc5c6"/>
          <stop offset=".42" stop-color="#dfaeb2"/>
          <stop offset=".8" stop-color="#c98f96"/>
          <stop offset="1" stop-color="#b97c84"/>
        </linearGradient>

        <linearGradient id="innerEar" x1=".2" y1="0" x2=".7" y2="1">
          <stop offset="0" stop-color="#e7aeb5" stop-opacity=".88"/>
          <stop offset=".58" stop-color="#ce8d98" stop-opacity=".75"/>
          <stop offset="1" stop-color="#b87582" stop-opacity=".55"/>
        </linearGradient>

        <radialGradient id="muzzle" cx="50%" cy="23%" r="75%">
          <stop offset="0" stop-color="#f3d1d0"/>
          <stop offset=".65" stop-color="#e6babc"/>
          <stop offset="1" stop-color="#d59fa4"/>
        </radialGradient>

        <radialGradient id="foot" cx="44%" cy="28%" r="76%">
          <stop offset="0" stop-color="#f1cccd"/>
          <stop offset=".62" stop-color="#ddaeb1"/>
          <stop offset="1" stop-color="#c78e95"/>
        </radialGradient>

        <radialGradient id="eye" cx="35%" cy="25%" r="65%">
          <stop offset="0" stop-color="#5c4646"/>
          <stop offset=".28" stop-color="#2d2223"/>
          <stop offset="1" stop-color="#100d0e"/>
        </radialGradient>

        <filter id="shadow" x="-40%" y="-80%" width="180%" height="260%">
          <feGaussianBlur stdDeviation="13"/>
        </filter>

        <filter id="fur" x="-14%" y="-14%" width="128%" height="128%">
          <feTurbulence type="fractalNoise" baseFrequency=".032 .12"
                        numOctaves="3" seed="21" result="warp"/>
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="1.7"
                             xChannelSelector="R" yChannelSelector="G"
                             result="displaced"/>
          <feTurbulence type="fractalNoise" baseFrequency=".68"
                        numOctaves="2" seed="7" result="grain"/>
          <feColorMatrix in="grain" type="matrix"
             values="1 0 0 0 .12
                     0 1 0 0 .05
                     0 0 1 0 .06
                     0 0 0 .15 0" result="faintGrain"/>
          <feComposite in="faintGrain" in2="displaced" operator="in"
                       result="texture"/>
          <feBlend in="displaced" in2="texture" mode="soft-light"/>
        </filter>

        <filter id="softFur" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency=".045 .16"
                        numOctaves="2" seed="12" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.2"/>
          <feGaussianBlur stdDeviation=".18"/>
        </filter>

        <filter id="blur2">
          <feGaussianBlur stdDeviation="2.1"/>
        </filter>

        <filter id="faceSoft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceAlpha" stdDeviation=".35" result="a"/>
          <feMerge>
            <feMergeNode in="a"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        <clipPath id="headClip">
          <ellipse cx="256" cy="200" rx="104" ry="90"/>
        </clipPath>
      </defs>

      <rect width="512" height="512" fill="url(#bg)"/>
      <ellipse cx="256" cy="460" rx="157" ry="22"
               fill="#a98582" opacity=".19" filter="url(#shadow)"/>
      <ellipse cx="256" cy="452" rx="125" ry="12"
               fill="#9d7775" opacity=".1" filter="url(#blur2)"/>

      <!-- floppy ears behind the head -->
      <g filter="url(#fur)">
        <path d="M213 129
                 C199 82 177 45 150 43
                 C124 41 117 64 127 94
                 C138 126 148 147 146 181
                 C144 219 125 253 132 282
                 C137 304 158 313 175 296
                 C195 276 196 236 202 205
                 C208 172 225 153 213 129Z"
              fill="url(#earLeft)"/>
        <path d="M299 127
                 C313 79 336 45 363 44
                 C388 43 396 66 385 97
                 C374 129 364 149 366 183
                 C368 220 387 255 380 284
                 C375 306 354 314 337 297
                 C317 277 316 237 310 205
                 C304 172 287 151 299 127Z"
              fill="url(#earRight)"/>
      </g>

      <g opacity=".66" filter="url(#softFur)">
        <path d="M187 126 C175 87 159 62 148 64
                 C135 67 145 99 153 124
                 C162 154 160 183 154 216
                 C150 239 146 261 153 274
                 C160 284 169 273 172 254
                 C177 223 173 195 181 163
                 C184 148 191 137 187 126Z"
              fill="url(#innerEar)"/>
        <path d="M325 125 C337 86 353 63 364 65
                 C377 68 367 101 359 126
                 C350 155 352 185 358 217
                 C362 241 366 263 359 276
                 C352 286 343 274 340 255
                 C335 224 339 196 331 164
                 C328 149 321 136 325 125Z"
              fill="url(#innerEar)"/>
      </g>

      <!-- rear body -->
      <ellipse cx="256" cy="347" rx="92" ry="112"
               fill="url(#body)" filter="url(#fur)"/>

      <!-- rear haunches -->
      <g filter="url(#fur)">
        <ellipse cx="184" cy="397" rx="56" ry="62"
                 transform="rotate(-17 184 397)" fill="#d7a2a7"/>
        <ellipse cx="328" cy="397" rx="56" ry="62"
                 transform="rotate(17 328 397)" fill="#d19ba1"/>
      </g>

      <!-- feet -->
      <g filter="url(#fur)">
        <path d="M205 400
                 C185 393 151 399 134 419
                 C115 442 125 463 153 469
                 C178 475 218 468 228 450
                 C237 433 226 408 205 400Z"
              fill="url(#foot)"/>
        <path d="M307 400
                 C327 393 361 399 378 419
                 C397 442 387 463 359 469
                 C334 475 294 468 284 450
                 C275 433 286 408 307 400Z"
              fill="url(#foot)"/>
      </g>

      <!-- soft foot highlights -->
      <g fill="#f5d7d6" opacity=".31" filter="url(#blur2)">
        <ellipse cx="174" cy="429" rx="31" ry="17"
                 transform="rotate(-8 174 429)"/>
        <ellipse cx="338" cy="429" rx="31" ry="17"
                 transform="rotate(8 338 429)"/>
      </g>

      <!-- head -->
      <ellipse cx="256" cy="198" rx="105" ry="91"
               fill="url(#head)" filter="url(#fur)"/>

      <!-- subtle head modeling -->
      <g clip-path="url(#headClip)">
        <ellipse cx="221" cy="155" rx="67" ry="54"
                 fill="#fff" opacity=".105" filter="url(#blur2)"/>
        <ellipse cx="299" cy="228" rx="74" ry="65"
                 fill="#9f6872" opacity=".07" filter="url(#blur2)"/>
        <path d="M160 216 C191 230 211 236 256 236
                 C301 236 327 228 353 211 L359 286 L151 286Z"
              fill="#a56f76" opacity=".045"/>
      </g>

      <!-- arms -->
      <g filter="url(#fur)">
        <path d="M195 285
                 C173 296 165 326 169 356
                 C172 381 186 408 201 414
                 C212 418 222 406 218 391
                 C212 370 208 350 217 324
                 C224 305 216 286 195 285Z"
              fill="#dfaeb2"/>
        <path d="M317 285
                 C339 296 347 326 343 356
                 C340 381 326 408 311 414
                 C300 418 290 406 294 391
                 C300 370 304 350 295 324
                 C288 305 296 286 317 285Z"
              fill="#d7a3a8"/>
      </g>

      <!-- arm highlights -->
      <path d="M190 302 C179 326 181 365 198 393"
            fill="none" stroke="#f2cccd" stroke-width="8"
            stroke-linecap="round" opacity=".3" filter="url(#blur2)"/>
      <path d="M322 302 C333 326 331 365 314 393"
            fill="none" stroke="#edc4c6" stroke-width="8"
            stroke-linecap="round" opacity=".22" filter="url(#blur2)"/>

      <!-- muzzle cheeks -->
      <g filter="url(#softFur)">
        <ellipse cx="235" cy="225" rx="35" ry="28"
                 transform="rotate(8 235 225)" fill="url(#muzzle)"/>
        <ellipse cx="277" cy="225" rx="35" ry="28"
                 transform="rotate(-8 277 225)" fill="url(#muzzle)"/>
      </g>

      <!-- eyes and gentle expression -->
      <g filter="url(#faceSoft)">
        <ellipse cx="218" cy="190" rx="6.5" ry="7.8" fill="url(#eye)"/>
        <ellipse cx="294" cy="190" rx="6.5" ry="7.8" fill="url(#eye)"/>
        <circle cx="216.4" cy="187.7" r="1.65" fill="#fff" opacity=".72"/>
        <circle cx="292.4" cy="187.7" r="1.65" fill="#fff" opacity=".72"/>
      </g>

      <g opacity=".14" filter="url(#blur2)" fill="#b65d6d">
        <ellipse cx="198" cy="215" rx="18" ry="8"/>
        <ellipse cx="314" cy="215" rx="18" ry="8"/>
      </g>

      <!-- plush nose -->
      <path d="M247 216
               C249 211 263 211 265 216
               C265 221 260 225 256 227
               C252 225 247 221 247 216Z"
            fill="#a96370"/>
      <path d="M249.5 215.7 C253 213.2 259 213.3 262.4 215.7"
            fill="none" stroke="#d7969f" stroke-width="1.3"
            stroke-linecap="round" opacity=".75"/>

      <!-- mouth embroidery -->
      <g fill="none" stroke="#8d5b63" stroke-width="1.8"
         stroke-linecap="round" opacity=".9">
        <path d="M256 226 C256 232 251 235 247 236"/>
        <path d="M256 226 C256 232 261 235 265 236"/>
      </g>

      <!-- chest fluff -->
      <path d="M222 286
               C229 275 240 278 246 285
               C251 275 263 275 268 285
               C276 277 286 282 289 293
               C292 308 282 320 256 323
               C231 319 219 306 222 286Z"
            fill="#efc9ca" opacity=".32" filter="url(#softFur)"/>

      <!-- fine edge fluff accents -->
      <g fill="none" stroke="#f6dddd" stroke-linecap="round" opacity=".25">
        <path d="M176 149 Q166 154 160 166" stroke-width="2"/>
        <path d="M336 149 Q346 154 352 166" stroke-width="2"/>
        <path d="M173 338 Q163 347 165 359" stroke-width="2"/>
        <path d="M339 338 Q349 347 347 359" stroke-width="2"/>
        <path d="M219 119 Q224 111 233 109" stroke-width="2.2"/>
        <path d="M293 119 Q288 111 279 109" stroke-width="2.2"/>
      </g>

      <!-- tiny loose plush fibers -->
      <g stroke="#d79fa4" stroke-width=".8" stroke-linecap="round" opacity=".35">
        <path d="M148 252 l-6 4"/><path d="M140 228 l-7 1"/>
        <path d="M367 250 l7 4"/><path d="M374 228 l7 1"/>
        <path d="M160 183 l-8 -2"/><path d="M352 183 l8 -2"/>
        <path d="M181 277 l-3 8"/><path d="M331 277 l3 8"/>
        <path d="M156 415 l-8 -2"/><path d="M356 415 l8 -2"/>
        <path d="M203 455 l-4 6"/><path d="M309 455 l4 6"/>
      </g>
    </svg>
  `;
}