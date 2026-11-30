async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#eeeae3"/>
        <stop offset="1" stop-color="#dcd8d0"/>
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#b87945"/>
        <stop offset=".55" stop-color="#9d5d34"/>
        <stop offset="1" stop-color="#784326"/>
      </linearGradient>
      <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f2c4a1"/>
        <stop offset=".55" stop-color="#d99572"/>
        <stop offset="1" stop-color="#ad684e"/>
      </linearGradient>
      <linearGradient id="skinLight" x1="0" y1="0" x2=".8" y2="1">
        <stop offset="0" stop-color="#ffd2ae"/>
        <stop offset=".65" stop-color="#e5a07d"/>
        <stop offset="1" stop-color="#b86f55"/>
      </linearGradient>
      <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#427e84"/>
        <stop offset=".5" stop-color="#275a62"/>
        <stop offset="1" stop-color="#173d48"/>
      </linearGradient>
      <linearGradient id="shorts" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#374653"/>
        <stop offset="1" stop-color="#1c2833"/>
      </linearGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="9"/></filter>
      <filter id="soft"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>

    <rect width="512" height="512" fill="url(#wall)"/>
    <path d="M0 216H512V512H0Z" fill="url(#floor)"/>
    <path d="M0 216H512" stroke="#b9b2a8" stroke-width="3"/>
    <path d="M0 269H512M0 331H512M0 403H512M0 481H512" stroke="#633b29" stroke-opacity=".35" stroke-width="2"/>
    <path d="M73 216L115 512M165 216L188 512M257 216L258 512M350 216L327 512M443 216L395 512" stroke="#633b29" stroke-opacity=".28" stroke-width="2"/>
    <path d="M-20 297C100 287 186 300 298 290S430 285 535 301M-15 445C105 430 201 456 320 438S440 429 528 447" fill="none" stroke="#d18b51" stroke-opacity=".3" stroke-width="4"/>
    <ellipse cx="267" cy="424" rx="177" ry="43" fill="#39231c" opacity=".3" filter="url(#blur)"/>

    <!-- rear supporting arms -->
    <path d="M244 278 C228 302 218 334 211 366 C207 382 202 393 195 399"
      fill="none" stroke="#633b31" stroke-width="24" stroke-linecap="round"/>
    <path d="M244 278 C228 302 218 334 211 366 C207 382 202 393 195 399"
      fill="none" stroke="url(#skin)" stroke-width="18" stroke-linecap="round"/>
    <path d="M293 281 C315 309 328 343 337 376 C340 388 345 397 351 402"
      fill="none" stroke="#633b31" stroke-width="24" stroke-linecap="round"/>
    <path d="M293 281 C315 309 328 343 337 376 C340 388 345 397 351 402"
      fill="none" stroke="url(#skin)" stroke-width="18" stroke-linecap="round"/>

    <!-- hands and spread fingers -->
    <g fill="none" stroke="url(#skinLight)" stroke-width="6" stroke-linecap="round">
      <path d="M196 398l-19 8M197 400l-22 1M198 403l-18 9M201 405l-13 13"/>
      <path d="M350 402l20 5M350 404l23 0M349 407l19 9M347 409l13 14"/>
    </g>
    <g stroke="#874f40" stroke-width="1.5" opacity=".55">
      <path d="M187 400l-7 2M187 407l-7 3M357 405l9 1M357 411l8 4"/>
    </g>

    <!-- torso -->
    <path d="M238 242 C249 232 274 232 291 246 C303 258 305 292 299 321
             C294 345 283 360 263 358 C242 356 226 340 224 313
             C221 287 225 255 238 242Z"
      fill="#382d2c" opacity=".3" transform="translate(4 5)"/>
    <path d="M238 240 C250 229 276 231 291 245 C302 257 303 288 298 315
             C294 338 283 352 264 351 C243 349 228 335 225 309
             C222 282 226 253 238 240Z" fill="url(#shirt)" stroke="#20353c" stroke-width="3"/>
    <path d="M244 240C249 254 252 275 249 293M287 244C282 263 281 282 286 302" fill="none" stroke="#76a3a2" stroke-opacity=".3" stroke-width="4"/>
    <path d="M239 329 C253 337 277 340 294 329 L305 354 C286 372 247 371 228 351Z"
      fill="url(#shorts)" stroke="#202631" stroke-width="3"/>

    <!-- neck -->
    <path d="M251 235L252 251C259 258 271 258 279 248L277 232Z" fill="url(#skin)" stroke="#714537" stroke-width="2"/>

    <!-- head tilted upward -->
    <path d="M234 190 C231 174 239 157 254 151 C270 145 286 153 291 167
             C295 179 290 195 281 207 C273 218 257 221 246 212
             C239 207 235 199 234 190Z"
      fill="url(#skinLight)" stroke="#704335" stroke-width="3"/>
    <!-- hair -->
    <path d="M234 185 C228 170 237 151 252 145 C271 137 290 148 295 165
             C284 160 276 160 268 164 C256 169 247 177 240 190Z"
      fill="#46342f" stroke="#332825" stroke-width="3"/>
    <path d="M239 166 C246 150 269 145 284 156" fill="none" stroke="#76584b" stroke-width="4" opacity=".7"/>
    <!-- face upward -->
    <path d="M250 177Q256 173 262 177M273 174Q279 171 284 175" fill="none" stroke="#653c35" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="258" cy="177" rx="2.4" ry="3" fill="#302621"/>
    <ellipse cx="280" cy="175" rx="2.4" ry="3" fill="#302621"/>
    <path d="M267 181Q264 190 269 192" fill="none" stroke="#a96755" stroke-width="2"/>
    <path d="M260 200Q270 204 279 198" fill="none" stroke="#743d3d" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M248 186Q242 190 244 197" fill="none" stroke="#d1816e" stroke-width="2"/>

    <!-- left thigh and sharply folded lower leg -->
    <path d="M245 338 C224 342 203 355 188 372 C177 384 174 395 182 403
             C190 411 203 407 214 397 L256 365Z"
      fill="#6a4b42" opacity=".35" transform="translate(3 5)"/>
    <path d="M245 334 C223 338 202 351 187 368 C177 379 174 390 182 398
             C190 406 201 402 212 393 L258 361Z"
      fill="url(#skin)" stroke="#704335" stroke-width="3"/>
    <path d="M184 393 C171 404 155 416 137 426 C125 433 112 435 105 428
             C99 422 104 414 115 407 L174 372Z"
      fill="url(#skinLight)" stroke="#704335" stroke-width="3"/>
    <path d="M104 427Q91 430 82 435Q78 438 84 441L112 438Q122 436 128 430Z"
      fill="url(#skin)" stroke="#704335" stroke-width="3"/>

    <!-- right thigh and extended lower leg -->
    <path d="M276 337 C294 340 317 349 333 365 C344 376 347 388 340 397
             C333 406 320 403 309 396 L267 365Z"
      fill="url(#skinLight)" stroke="#704335" stroke-width="3"/>
    <path d="M336 389 C354 399 374 410 395 422 C412 432 427 438 435 432
             C443 426 437 417 426 410 L348 369Z"
      fill="url(#skin)" stroke="#704335" stroke-width="3"/>
    <path d="M435 430Q448 433 459 440Q464 444 457 447L430 442Q421 440 416 434Z"
      fill="url(#skinLight)" stroke="#704335" stroke-width="3"/>

    <!-- knees and highlights -->
    <ellipse cx="184" cy="386" rx="13" ry="10" fill="#efb08c" opacity=".6"/>
    <ellipse cx="335" cy="387" rx="13" ry="10" fill="#efb08c" opacity=".55"/>
    <path d="M118 415Q145 400 169 386M383 415Q401 425 421 433" fill="none" stroke="#f6c0a0" stroke-opacity=".45" stroke-width="5" stroke-linecap="round"/>

    <!-- subtle floor contact shadows -->
    <ellipse cx="103" cy="435" rx="29" ry="7" fill="#45271d" opacity=".35" filter="url(#soft)"/>
    <ellipse cx="451" cy="443" rx="28" ry="7" fill="#45271d" opacity=".35" filter="url(#soft)"/>
    <ellipse cx="195" cy="405" rx="19" ry="5" fill="#45271d" opacity=".3"/>
    <ellipse cx="350" cy="408" rx="18" ry="5" fill="#45271d" opacity=".3"/>
  </svg>`;
}