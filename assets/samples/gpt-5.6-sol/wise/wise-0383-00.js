async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    position: "relative",
    overflow: "hidden",
    background: "#eef3f1"
  });

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Anatomical illustration of human lungs and airways");

  svg.innerHTML = `
    <defs>
      <radialGradient id="bg" cx="50%" cy="42%" r="70%">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".72" stop-color="#edf3f1"/>
        <stop offset="1" stop-color="#dce5e2"/>
      </radialGradient>

      <linearGradient id="trachea" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#a75655"/>
        <stop offset=".22" stop-color="#d78c87"/>
        <stop offset=".53" stop-color="#f0bbb0"/>
        <stop offset=".8" stop-color="#ca7773"/>
        <stop offset="1" stop-color="#873d43"/>
      </linearGradient>

      <radialGradient id="rightLung" cx="56%" cy="37%" r="72%">
        <stop offset="0" stop-color="#f2aaa4"/>
        <stop offset=".42" stop-color="#de7c78"/>
        <stop offset=".79" stop-color="#bd5659"/>
        <stop offset="1" stop-color="#873943"/>
      </radialGradient>

      <radialGradient id="leftLung" cx="40%" cy="36%" r="75%">
        <stop offset="0" stop-color="#f4ada7"/>
        <stop offset=".43" stop-color="#df7d79"/>
        <stop offset=".8" stop-color="#b84e54"/>
        <stop offset="1" stop-color="#7e343f"/>
      </radialGradient>

      <linearGradient id="bronchus" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e6a49b"/>
        <stop offset=".5" stop-color="#b95f5c"/>
        <stop offset="1" stop-color="#74353e"/>
      </linearGradient>

      <linearGradient id="pleura" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#ffd0c8" stop-opacity=".75"/>
        <stop offset=".55" stop-color="#8f3542" stop-opacity=".2"/>
        <stop offset="1" stop-color="#5b2330" stop-opacity=".72"/>
      </linearGradient>

      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="9"/>
        <feOffset dy="10"/>
        <feColorMatrix values="0 0 0 0 0.13  0 0 0 0 0.17  0 0 0 0 0.16  0 0 0 .3 0"/>
        <feBlend in="SourceGraphic"/>
      </filter>

      <filter id="soft">
        <feGaussianBlur stdDeviation="2.8"/>
      </filter>

      <filter id="tissue">
        <feTurbulence type="fractalNoise" baseFrequency=".025 .08" numOctaves="3" seed="18" result="noise"/>
        <feColorMatrix in="noise" values="1 0 0 0 0
                                                0 .4 0 0 0
                                                0 0 .4 0 0
                                                0 0 0 .24 0" result="colored"/>
        <feBlend in="SourceGraphic" in2="colored" mode="multiply"/>
      </filter>

      <clipPath id="clipR">
        <path d="M237 156 C211 133 177 129 151 148 C117 172 99 221 95 277 C91 342 108 408 142 440 C163 459 199 449 216 421 C231 396 236 359 239 317 C242 274 248 207 237 156Z"/>
      </clipPath>

      <clipPath id="clipL">
        <path d="M276 155 C302 132 337 129 363 146 C399 169 418 218 420 276 C423 344 405 410 370 440 C347 459 313 449 296 421 C282 397 278 366 275 334 C296 325 306 305 303 282 C300 260 288 245 274 238 C272 205 269 174 276 155Z"/>
      </clipPath>

      <pattern id="alveoli" width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="5" cy="6" r="2.3" fill="none" stroke="#742e3b" stroke-opacity=".16" stroke-width=".8"/>
        <circle cx="12" cy="12" r="3" fill="none" stroke="#fff0eb" stroke-opacity=".17" stroke-width=".8"/>
        <circle cx="17" cy="3" r="2" fill="none" stroke="#6d2936" stroke-opacity=".13" stroke-width=".7"/>
      </pattern>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="256" cy="451" rx="166" ry="22" fill="#4b5a56" opacity=".12" filter="url(#soft)"/>

    <!-- faint thoracic silhouette -->
    <path d="M151 91 C179 63 215 54 256 54 C298 54 335 64 362 92
             C389 122 410 161 426 205 C443 253 449 329 430 397
             C410 451 374 478 333 486 L179 486 C137 478 101 450 82 397
             C63 329 69 253 86 205 C102 160 123 121 151 91Z"
          fill="#d9e5e1" opacity=".28"/>

    <!-- lung shadows -->
    <g filter="url(#shadow)">
      <path d="M237 156 C211 133 177 129 151 148 C117 172 99 221 95 277 C91 342 108 408 142 440 C163 459 199 449 216 421 C231 396 236 359 239 317 C242 274 248 207 237 156Z"
            fill="url(#rightLung)"/>
      <path d="M276 155 C302 132 337 129 363 146 C399 169 418 218 420 276 C423 344 405 410 370 440 C347 459 313 449 296 421 C282 397 278 366 275 334 C296 325 306 305 303 282 C300 260 288 245 274 238 C272 205 269 174 276 155Z"
            fill="url(#leftLung)"/>
    </g>

    <!-- tissue depth -->
    <g opacity=".68" filter="url(#tissue)">
      <path d="M237 156 C211 133 177 129 151 148 C117 172 99 221 95 277 C91 342 108 408 142 440 C163 459 199 449 216 421 C231 396 236 359 239 317 C242 274 248 207 237 156Z"
            fill="url(#rightLung)"/>
      <path d="M276 155 C302 132 337 129 363 146 C399 169 418 218 420 276 C423 344 405 410 370 440 C347 459 313 449 296 421 C282 397 278 366 275 334 C296 325 306 305 303 282 C300 260 288 245 274 238 C272 205 269 174 276 155Z"
            fill="url(#leftLung)"/>
    </g>

    <g clip-path="url(#clipR)">
      <rect x="85" y="125" width="170" height="340" fill="url(#alveoli)" opacity=".72"/>
      <ellipse cx="183" cy="213" rx="70" ry="92" fill="#ffccc2" opacity=".12"/>
      <ellipse cx="130" cy="363" rx="34" ry="95" fill="#6c2836" opacity=".12"/>
      <path d="M102 291 C136 277 179 275 233 283" fill="none" stroke="#74303d" stroke-width="3" opacity=".55"/>
      <path d="M105 352 C146 340 182 342 226 354" fill="none" stroke="#762f3d" stroke-width="3.5" opacity=".6"/>
      <path d="M110 295 C144 289 185 291 230 301" fill="none" stroke="#ffd0c7" stroke-width="1.2" opacity=".36"/>
      <path d="M111 356 C147 349 184 351 224 363" fill="none" stroke="#ffd2c9" stroke-width="1.2" opacity=".34"/>
    </g>

    <g clip-path="url(#clipL)">
      <rect x="266" y="125" width="165" height="340" fill="url(#alveoli)" opacity=".72"/>
      <ellipse cx="334" cy="207" rx="68" ry="91" fill="#ffd1c7" opacity=".12"/>
      <ellipse cx="398" cy="360" rx="35" ry="95" fill="#682634" opacity=".13"/>
      <path d="M279 303 C319 291 368 290 416 300" fill="none" stroke="#742f3c" stroke-width="3.2" opacity=".58"/>
      <path d="M280 309 C321 299 367 299 414 308" fill="none" stroke="#ffd2c9" stroke-width="1.2" opacity=".32"/>
    </g>

    <!-- pulmonary vessels -->
    <g fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".72">
      <g clip-path="url(#clipR)" stroke="#87394a">
        <path d="M249 240 C218 242 191 260 169 285 C148 310 131 342 119 381" stroke-width="7"/>
        <path d="M192 261 C173 240 156 217 147 187" stroke-width="4"/>
        <path d="M169 284 C153 274 137 259 123 237" stroke-width="4"/>
        <path d="M154 304 C146 326 143 355 143 396" stroke-width="4"/>
        <path d="M169 285 C188 302 201 327 208 359" stroke-width="4"/>
        <path d="M143 343 C126 354 114 370 105 392" stroke-width="2.6"/>
        <path d="M188 307 C205 296 220 281 232 263" stroke-width="2.8"/>
      </g>
      <g clip-path="url(#clipL)" stroke="#87394a">
        <path d="M265 239 C298 244 327 261 348 286 C370 312 388 345 400 382" stroke-width="7"/>
        <path d="M321 260 C341 238 356 214 365 185" stroke-width="4"/>
        <path d="M348 286 C365 273 381 256 393 235" stroke-width="4"/>
        <path d="M361 304 C369 330 374 360 374 400" stroke-width="4"/>
        <path d="M347 286 C327 304 315 329 309 358" stroke-width="4"/>
        <path d="M375 343 C392 353 404 369 413 391" stroke-width="2.6"/>
        <path d="M328 307 C310 296 294 280 281 260" stroke-width="2.8"/>
      </g>
    </g>

    <!-- trachea -->
    <path d="M236 47 C235 84 236 124 237 170 C237 193 243 214 254 233
             C260 236 267 232 271 224 C278 207 278 188 277 167
             C278 123 278 83 277 47Z"
          fill="url(#trachea)" stroke="#773741" stroke-width="2.3"/>

    <!-- tracheal cartilage rings -->
    <g fill="none" stroke="#783742" stroke-width="3" opacity=".72">
      <path d="M237 61 Q256 69 277 61"/>
      <path d="M237 77 Q256 85 277 77"/>
      <path d="M237 94 Q256 102 277 94"/>
      <path d="M237 111 Q256 119 277 111"/>
      <path d="M237 128 Q256 136 277 128"/>
      <path d="M237 145 Q256 153 277 145"/>
      <path d="M238 162 Q256 170 277 162"/>
      <path d="M239 179 Q257 187 276 179"/>
    </g>
    <path d="M247 50 C246 101 247 165 251 205" fill="none" stroke="#ffd4ca" stroke-width="5" opacity=".36"/>

    <!-- main bronchi -->
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M256 213 C244 229 225 238 204 249 C184 260 166 276 150 296"
            stroke="#72343d" stroke-width="22"/>
      <path d="M256 213 C270 228 290 238 311 249 C332 260 351 276 366 296"
            stroke="#72343d" stroke-width="22"/>
      <path d="M256 213 C244 229 225 238 204 249 C184 260 166 276 150 296"
            stroke="url(#bronchus)" stroke-width="16"/>
      <path d="M256 213 C270 228 290 238 311 249 C332 260 351 276 366 296"
            stroke="url(#bronchus)" stroke-width="16"/>
      <path d="M250 218 C231 237 213 243 195 255" stroke="#ffd0c5" stroke-width="3" opacity=".45"/>
      <path d="M263 219 C282 237 300 244 319 256" stroke="#ffd0c5" stroke-width="3" opacity=".45"/>
    </g>

    <!-- branching airways -->
    <g fill="none" stroke="#9c4a4e" stroke-linecap="round" stroke-linejoin="round">
      <g clip-path="url(#clipR)">
        <path d="M205 249 C189 231 178 209 173 181" stroke-width="10"/>
        <path d="M185 263 C163 259 141 248 122 229" stroke-width="8"/>
        <path d="M169 277 C150 294 134 315 124 340" stroke-width="7"/>
        <path d="M151 296 C161 318 169 344 171 375" stroke-width="7"/>
        <path d="M171 375 C160 392 154 412 153 435" stroke-width="4"/>
        <path d="M171 375 C184 389 194 407 199 428" stroke-width="4"/>
        <path d="M124 340 C113 350 105 363 99 378" stroke-width="3.5"/>
        <path d="M124 340 C132 354 136 371 136 390" stroke-width="3.5"/>
        <path d="M173 181 C160 173 149 163 141 151" stroke-width="4"/>
        <path d="M173 181 C182 168 188 153 190 139" stroke-width="4"/>
        <path d="M122 229 C112 218 104 205 99 192" stroke-width="3.5"/>
      </g>
      <g clip-path="url(#clipL)">
        <path d="M311 249 C329 230 340 208 345 180" stroke-width="10"/>
        <path d="M329 263 C352 257 374 246 393 227" stroke-width="8"/>
        <path d="M348 277 C368 294 383 315 393 341" stroke-width="7"/>
        <path d="M366 296 C356 319 348 345 347 375" stroke-width="7"/>
        <path d="M347 375 C358 393 364 413 365 435" stroke-width="4"/>
        <path d="M347 375 C334 390 324 408 320 428" stroke-width="4"/>
        <path d="M393 341 C405 351 413 364 419 379" stroke-width="3.5"/>
        <path d="M393 341 C385 355 381 372 381 391" stroke-width="3.5"/>
        <path d="M345 180 C357 171 368 161 376 149" stroke-width="4"/>
        <path d="M345 180 C336 167 330 152 328 138" stroke-width="4"/>
        <path d="M393 227 C404 216 412 203 417 190" stroke-width="3.5"/>
      </g>
    </g>

    <!-- pleural edge highlights -->
    <path d="M237 156 C211 133 177 129 151 148 C117 172 99 221 95 277 C91 342 108 408 142 440 C163 459 199 449 216 421 C231 396 236 359 239 317 C242 274 248 207 237 156Z"
          fill="none" stroke="url(#pleura)" stroke-width="5"/>
    <path d="M276 155 C302 132 337 129 363 146 C399 169 418 218 420 276 C423 344 405 410 370 440 C347 459 313 449 296 421 C282 397 278 366 275 334 C296 325 306 305 303 282 C300 260 288 245 274 238 C272 205 269 174 276 155Z"
          fill="none" stroke="url(#pleura)" stroke-width="5"/>

    <!-- hilum depth -->
    <ellipse cx="242" cy="257" rx="15" ry="48" fill="#642d39" opacity=".38" filter="url(#soft)"/>
    <ellipse cx="274" cy="257" rx="14" ry="46" fill="#642d39" opacity=".35" filter="url(#soft)"/>

    <!-- central bifurcation foreground -->
    <path d="M250 197 C250 215 246 224 238 232" fill="none" stroke="#f1b1a7" stroke-width="6" opacity=".44"/>
    <path d="M265 198 C265 215 269 223 277 232" fill="none" stroke="#6e303b" stroke-width="3" opacity=".52"/>
  `;

  stage.appendChild(svg);
}