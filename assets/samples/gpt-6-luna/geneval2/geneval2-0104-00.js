async function render(stage) {
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="A glass trumpet behind a candle">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#101823"/>
          <stop offset=".55" stop-color="#26303a"/>
          <stop offset="1" stop-color="#11151a"/>
        </linearGradient>
        <radialGradient id="glow" cx=".49" cy=".54" r=".65">
          <stop stop-color="#bd8150" stop-opacity=".28"/>
          <stop offset="1" stop-color="#bd8150" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#e5f4f5" stop-opacity=".38"/>
          <stop offset=".28" stop-color="#b9d7df" stop-opacity=".12"/>
          <stop offset=".58" stop-color="#f5ffff" stop-opacity=".3"/>
          <stop offset="1" stop-color="#95b7c2" stop-opacity=".2"/>
        </linearGradient>
        <linearGradient id="glassTube" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#f4ffff" stop-opacity=".72"/>
          <stop offset=".35" stop-color="#b6d5df" stop-opacity=".2"/>
          <stop offset=".72" stop-color="#eafcff" stop-opacity=".42"/>
          <stop offset="1" stop-color="#8faeba" stop-opacity=".34"/>
        </linearGradient>
        <linearGradient id="wax" x1="0" y1="0" x2="1" y2=".15">
          <stop stop-color="#d3a45f"/>
          <stop offset=".17" stop-color="#ffe6ae"/>
          <stop offset=".42" stop-color="#f8d58e"/>
          <stop offset=".75" stop-color="#e6b96e"/>
          <stop offset="1" stop-color="#b9783e"/>
        </linearGradient>
        <linearGradient id="flame" x1="0" y1="1" x2=".6" y2="0">
          <stop stop-color="#ff681d"/>
          <stop offset=".48" stop-color="#ffc247"/>
          <stop offset="1" stop-color="#fff4bd"/>
        </linearGradient>
        <radialGradient id="flameGlow">
          <stop stop-color="#ffb34f" stop-opacity=".38"/>
          <stop offset="1" stop-color="#ff9d34" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="table" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#30271f"/>
          <stop offset=".22" stop-color="#1b1a19"/>
          <stop offset="1" stop-color="#101113"/>
        </linearGradient>
        <filter id="blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12"/>
        </filter>
        <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5"/>
        </filter>
      </defs>

      <rect width="512" height="512" fill="url(#bg)"/>
      <rect width="512" height="512" fill="url(#glow)"/>
      <ellipse cx="277" cy="416" rx="218" ry="38" fill="#080a0d" opacity=".65" filter="url(#blur)"/>
      <path d="M0 384 Q130 370 255 385 T512 378 V512 H0Z" fill="url(#table)"/>
      <path d="M0 386 Q130 373 255 388 T512 380" fill="none" stroke="#76543b" stroke-opacity=".25" stroke-width="2"/>

      <!-- Glass trumpet in the background -->
      <g opacity=".93">
        <ellipse cx="83" cy="165" rx="35" ry="52" fill="#d8f0f4" opacity=".08" filter="url(#blur)"/>
        <path d="M70 119
                 C105 127 145 142 180 158
                 C195 165 203 174 203 184
                 C203 193 194 201 180 205
                 C144 216 107 228 71 239
                 C58 243 48 237 48 227
                 C48 214 57 204 69 198
                 C82 191 87 185 87 179
                 C87 172 81 166 68 160
                 C54 153 47 143 49 132
                 C51 122 59 117 70 119Z"
              fill="url(#glass)" stroke="#dff8ff" stroke-opacity=".64" stroke-width="2"/>
        <ellipse cx="65" cy="179" rx="19" ry="56" transform="rotate(8 65 179)"
                 fill="#20333c" fill-opacity=".6" stroke="#e5fbff" stroke-opacity=".78" stroke-width="3"/>
        <ellipse cx="65" cy="179" rx="13" ry="48" transform="rotate(8 65 179)"
                 fill="#111d25" fill-opacity=".5" stroke="#a8d2dc" stroke-opacity=".52" stroke-width="1.5"/>
        <path d="M82 127 C113 138 151 153 179 166 C190 171 195 177 194 183"
              fill="none" stroke="#ffffff" stroke-opacity=".76" stroke-width="3" stroke-linecap="round"/>
        <path d="M79 231 C112 220 151 207 178 197 C190 192 195 187 195 181"
              fill="none" stroke="#bceaf2" stroke-opacity=".58" stroke-width="2" stroke-linecap="round"/>

        <!-- Main glass tubing and coiled bell-to-mouthpiece run -->
        <path d="M194 181
                 C240 176 284 176 318 181
                 C350 186 369 200 369 220
                 C369 241 350 253 320 253
                 L261 253
                 C231 253 218 267 218 286
                 C218 305 232 318 252 318
                 L327 318
                 C357 318 373 332 373 351
                 C373 369 357 382 334 382
                 L229 382"
              fill="none" stroke="url(#glassTube)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M194 176 C242 171 286 171 319 176 C352 181 375 196 375 218"
              fill="none" stroke="#f2ffff" stroke-opacity=".72" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M375 220 C375 244 354 259 320 259 L262 259 C229 259 212 272 212 287"
              fill="none" stroke="#c4f0f7" stroke-opacity=".68" stroke-width="2" stroke-linecap="round"/>
        <path d="M223 299 C228 316 241 324 261 324 L328 324 C359 324 379 337 379 351"
              fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M379 351 C379 373 359 388 334 388 L229 388"
              fill="none" stroke="#b9e8f0" stroke-opacity=".65" stroke-width="2" stroke-linecap="round"/>

        <!-- Mouthpiece -->
        <path d="M229 382 L205 382 Q198 382 195 388 L187 394 Q184 397 188 400 L198 402 L229 397"
              fill="url(#glass)" stroke="#e6fbff" stroke-opacity=".7" stroke-width="2"/>
        <path d="M191 395 L211 393" stroke="#ffffff" stroke-opacity=".72" stroke-width="2" stroke-linecap="round"/>

        <!-- Valve block and three glass valve stems -->
        <path d="M270 180 L305 180 L305 210 L270 210Z" fill="url(#glass)" stroke="#e5fbff" stroke-opacity=".65" stroke-width="2"/>
        <path d="M276 181 L276 163 M288 181 L288 158 M300 181 L300 164"
              stroke="url(#glassTube)" stroke-width="8" stroke-linecap="round"/>
        <path d="M272 159 L280 159 M284 154 L292 154 M296 160 L304 160"
              stroke="#f4ffff" stroke-opacity=".82" stroke-width="3" stroke-linecap="round"/>
        <path d="M276 182 L276 205 M288 181 L288 205 M300 181 L300 205"
              stroke="#ffffff" stroke-opacity=".4" stroke-width="1.5"/>
        <path d="M269 210 L306 210" stroke="#efffff" stroke-opacity=".55" stroke-width="2"/>

        <!-- Reflections -->
        <path d="M336 192 C353 197 362 205 362 217" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="2" stroke-linecap="round"/>
        <path d="M339 244 C355 240 362 232 363 225" fill="none" stroke="#d9f6fb" stroke-opacity=".52" stroke-width="2" stroke-linecap="round"/>
        <path d="M238 269 C247 263 258 263 271 263" fill="none" stroke="#fff" stroke-opacity=".56" stroke-width="2" stroke-linecap="round"/>
        <path d="M345 329 C361 333 368 340 368 350" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>
        <circle cx="240" cy="173" r="2" fill="#fff" opacity=".8"/>
      </g>

      <!-- Candle shadow and warm light -->
      <ellipse cx="302" cy="414" rx="68" ry="17" fill="#07090a" opacity=".62" filter="url(#shadow)"/>
      <ellipse cx="304" cy="294" rx="80" ry="110" fill="url(#flameGlow)" filter="url(#blur)"/>

      <!-- Candle body -->
      <path d="M255 278
               Q255 267 265 264
               C276 259 286 263 296 262
               C309 260 319 264 330 263
               Q343 264 346 275
               L344 406
               Q329 416 301 416
               Q274 416 257 407Z"
            fill="url(#wax)" stroke="#f5d493" stroke-opacity=".55" stroke-width="1.5"/>
      <ellipse cx="300.5" cy="276" rx="45" ry="13" fill="#f9dda1"/>
      <ellipse cx="300.5" cy="276" rx="38" ry="8" fill="#d7a45e" opacity=".38"/>
      <path d="M257 278 C268 282 276 281 281 275 C285 270 287 267 291 268
               C295 269 295 278 300 281 C306 285 311 279 314 273
               C317 268 321 267 325 271 C330 277 336 280 345 276"
            fill="none" stroke="#fff0c3" stroke-width="3" stroke-linecap="round"/>
      <path d="M263 284 C264 319 262 369 264 397" fill="none" stroke="#fff0c7" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>
      <path d="M335 289 C338 323 336 376 336 399" fill="none" stroke="#a86637" stroke-opacity=".28" stroke-width="5" stroke-linecap="round"/>
      <path d="M281 282 C282 305 281 327 282 343" fill="none" stroke="#fff5d7" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>

      <!-- Wick and flame -->
      <path d="M300 268 C299 261 301 255 300 250" fill="none" stroke="#38231a" stroke-width="4" stroke-linecap="round"/>
      <path d="M300 255
               C290 245 292 230 302 214
               C305 227 319 232 314 246
               C312 252 307 256 300 255Z"
            fill="url(#flame)" stroke="#ffdd8b" stroke-opacity=".75" stroke-width="1"/>
      <path d="M302 250 C298 243 301 236 305 230 C307 238 312 242 308 248 C307 251 304 252 302 250Z"
            fill="#fff4c3" opacity=".9"/>
      <ellipse cx="303" cy="243" rx="17" ry="26" fill="url(#flameGlow)" opacity=".8"/>
    </svg>
  `;
}