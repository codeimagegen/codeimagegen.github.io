async function render(stage) {
  stage.innerHTML = `
    <svg viewBox="0 0 512 512" width="512" height="512" role="img" aria-label="Black Bearbrick figure beside its anniversary packaging">
      <defs>
        <linearGradient id="backdrop" x2="0" y2="1">
          <stop stop-color="#f3f0e9"/>
          <stop offset="1" stop-color="#d6d1c8"/>
        </linearGradient>
        <linearGradient id="plastic" x1="0" y1="0" x2="1" y2=".35">
          <stop stop-color="#111213"/>
          <stop offset=".22" stop-color="#303235"/>
          <stop offset=".48" stop-color="#090a0b"/>
          <stop offset=".76" stop-color="#222426"/>
          <stop offset="1" stop-color="#050606"/>
        </linearGradient>
        <linearGradient id="headshine" x1="0" y1="0" x2=".95" y2=".4">
          <stop stop-color="#3a3b3d"/>
          <stop offset=".2" stop-color="#151617"/>
          <stop offset=".55" stop-color="#050606"/>
          <stop offset=".82" stop-color="#202123"/>
          <stop offset="1" stop-color="#080909"/>
        </linearGradient>
        <linearGradient id="boxfront" x2="1" y2=".2">
          <stop stop-color="#111213"/>
          <stop offset=".65" stop-color="#1b1c1e"/>
          <stop offset="1" stop-color="#101112"/>
        </linearGradient>
        <linearGradient id="boxside" x2="1">
          <stop stop-color="#090a0b"/>
          <stop offset="1" stop-color="#292a2b"/>
        </linearGradient>
        <linearGradient id="metal" x2="0" y2="1">
          <stop stop-color="#dfd8c8"/>
          <stop offset=".5" stop-color="#9d978b"/>
          <stop offset="1" stop-color="#e3ddcf"/>
        </linearGradient>
        <filter id="shadow" x="-.5" y="-.5" width="2" height="2">
          <feGaussianBlur stdDeviation="7"/>
        </filter>
        <filter id="soft" x="-.2" y="-.2" width="1.4" height="1.4">
          <feGaussianBlur stdDeviation="1.2"/>
        </filter>
      </defs>

      <rect width="512" height="512" fill="url(#backdrop)"/>
      <path d="M0 408 Q170 390 512 410 V512 H0Z" fill="#c9c4bb" opacity=".48"/>
      <ellipse cx="170" cy="440" rx="103" ry="17" fill="#262626" opacity=".24" filter="url(#shadow)"/>
      <ellipse cx="367" cy="444" rx="106" ry="16" fill="#222" opacity=".22" filter="url(#shadow)"/>

      <!-- Box top and side -->
      <path d="M277 110 L303 91 L466 91 L442 110Z" fill="#292a2b" stroke="#555350" stroke-width="1"/>
      <path d="M442 110 L466 91 L466 412 L442 433Z" fill="url(#boxside)" stroke="#4a4946" stroke-width="1"/>
      <path d="M442 110 L466 91 L466 107 L442 126Z" fill="#777269" opacity=".35"/>
      <rect x="277" y="110" width="165" height="323" rx="1" fill="url(#boxfront)" stroke="#6e695f" stroke-width="1.2"/>
      <rect x="284" y="117" width="151" height="309" fill="none" stroke="#9e988b" stroke-width=".65" opacity=".72"/>
      <path d="M291 121V421" stroke="#fff" opacity=".055" stroke-width="1"/>
      <path d="M429 119V423" stroke="#000" opacity=".5" stroke-width="1"/>
      <path d="M277 110h165v7H277z" fill="#a69f91" opacity=".22"/>

      <!-- Packaging typography -->
      <text x="360" y="145" text-anchor="middle" fill="#e8e2d5" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" letter-spacing="1.1">BE@RBRICK™</text>
      <text x="360" y="162" text-anchor="middle" fill="#bfb8aa" font-family="Arial, sans-serif" font-size="7" letter-spacing="2.2">15th ANNIVERSARY</text>
      <path d="M307 171H413" stroke="#8e887d" stroke-width=".7"/>

      <!-- Simple bear outline on the box -->
      <g fill="none" stroke="#d8d1c3" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" opacity=".94">
        <path d="M334 207 Q327 207 327 198 Q327 189 335 189 Q343 189 345 197
                 Q353 192 360 192 Q367 192 375 197 Q377 189 385 189 Q393 189 393 198
                 Q393 207 386 207 L385 230 Q391 234 391 244 L391 277
                 Q391 284 385 286 L385 319 Q385 326 378 326 L369 326 Q362 326 362 319
                 L362 289 L350 289 L350 319 Q350 326 343 326 L334 326 Q327 326 327 319
                 L327 286 Q321 284 321 277 L321 244 Q321 234 327 230Z"/>
        <path d="M327 235 Q322 237 316 238 Q311 239 311 247 L311 269 Q311 276 319 276"/>
        <path d="M385 235 Q390 237 396 238 Q401 239 401 247 L401 269 Q401 276 393 276"/>
        <path d="M328 230H384M328 286H384M349 289V319M363 289V319"/>
        <path d="M334 213 Q355 220 379 213" opacity=".55"/>
      </g>
      <text x="360" y="347" text-anchor="middle" fill="#e6e0d4" font-family="Arial, sans-serif" font-size="9" font-weight="700" letter-spacing=".8">BE@RBRICK™</text>
      <text x="360" y="362" text-anchor="middle" fill="#c9c2b6" font-family="Arial, sans-serif" font-size="8" letter-spacing="1.25">15th Anniversary</text>
      <path d="M307 371H413" stroke="#8e887d" stroke-width=".6"/>
      <text x="360" y="387" text-anchor="middle" fill="#c1baae" font-family="Arial, sans-serif" font-size="6.2" letter-spacing=".18">Puckele Odes Buicking • Mealibs</text>
      <text x="360" y="398" text-anchor="middle" fill="#c1baae" font-family="Arial, sans-serif" font-size="6.2" letter-spacing=".18">Cimenes de Baimares • Choff Morissy</text>
      <text x="360" y="415" text-anchor="middle" fill="#8f897e" font-family="Arial, sans-serif" font-size="5.5" letter-spacing="1.3">COLLECTIBLE FIGURE • NO. 15</text>

      <!-- Figure legs -->
      <g stroke="#050606" stroke-width="1">
        <path d="M111 304 Q111 297 120 297 H151 Q158 300 158 309 L158 410 Q158 422 148 426 L123 426 Q111 423 111 411Z" fill="url(#plastic)"/>
        <path d="M161 305 Q161 297 170 297 H200 Q208 300 208 309 L208 410 Q208 422 198 426 L173 426 Q161 423 161 411Z" fill="url(#plastic)"/>
        <path d="M112 405 Q134 412 157 405M162 405Q183 412 207 405" fill="none" stroke="#55575a" stroke-width="1"/>
        <path d="M119 414 Q132 419 150 414M169 414Q184 419 201 414" fill="none" stroke="#080909" stroke-width="2"/>
      </g>

      <!-- Arms -->
      <g stroke="#050606" stroke-width="1">
        <path d="M117 178 Q105 170 96 179 Q88 186 85 199 L69 264 Q66 276 75 281 Q84 286 90 276 L113 222Z" fill="url(#plastic)"/>
        <path d="M205 178 Q217 170 226 179 Q234 186 237 199 L253 264 Q256 276 247 281 Q238 286 232 276 L209 222Z" fill="url(#plastic)"/>
        <ellipse cx="102" cy="185" rx="15" ry="14" fill="#18191a"/>
        <ellipse cx="220" cy="185" rx="15" ry="14" fill="#18191a"/>
        <path d="M73 266 Q81 270 89 269M234 269Q243 270 251 266" fill="none" stroke="#55575a" stroke-width="1"/>
        <path d="M74 277q7 5 14 0M239 277q7 5 14 0" fill="none" stroke="#030404" stroke-width="2"/>
      </g>

      <!-- Torso -->
      <path d="M121 171 Q132 164 159 164 Q187 164 200 171
               Q211 178 212 195 L211 286 Q210 301 196 305
               Q160 312 124 305 Q110 301 109 286 L109 195 Q110 178 121 171Z"
            fill="url(#plastic)" stroke="#050606" stroke-width="1.3"/>
      <path d="M119 181 Q122 174 132 172" fill="none" stroke="#77797b" stroke-width="2" opacity=".32"/>
      <path d="M114 192 Q116 180 122 177" fill="none" stroke="#bfc0c0" stroke-width="2" opacity=".18" filter="url(#soft)"/>
      <path d="M111 235 Q159 240 210 235" fill="none" stroke="#55575a" stroke-width="1.2" opacity=".75"/>
      <path d="M112 239 Q160 244 209 239" fill="none" stroke="#030404" stroke-width="2"/>
      <path d="M116 287 Q160 294 205 287" fill="none" stroke="#484a4c" stroke-width="1" opacity=".8"/>
      <circle cx="160" cy="238" r="5" fill="#090a0b" stroke="#606164" stroke-width="1"/>
      <circle cx="160" cy="238" r="1.6" fill="#77797b" opacity=".8"/>

      <!-- Head and ears -->
      <circle cx="111" cy="71" r="20" fill="url(#headshine)" stroke="#050606" stroke-width="1.5"/>
      <circle cx="111" cy="71" r="9" fill="#111213" stroke="#4a4b4c" stroke-width="1"/>
      <circle cx="209" cy="71" r="20" fill="url(#headshine)" stroke="#050606" stroke-width="1.5"/>
      <circle cx="209" cy="71" r="9" fill="#111213" stroke="#4a4b4c" stroke-width="1"/>
      <path d="M109 91 Q109 81 120 77 Q143 70 160 70 Q182 70 200 78
               Q211 83 211 96 L208 145 Q207 166 190 172
               Q160 181 130 172 Q113 167 111 146Z"
            fill="url(#headshine)" stroke="#050606" stroke-width="1.5"/>
      <path d="M119 94 Q123 82 143 79" fill="none" stroke="#a9aaab" stroke-width="3" opacity=".22" filter="url(#soft)"/>
      <path d="M118 105 Q122 88 136 84" fill="none" stroke="#fff" stroke-width="1.6" opacity=".16"/>
      <path d="M201 98 Q207 124 201 151" fill="none" stroke="#55575a" stroke-width="2" opacity=".26"/>
      <ellipse cx="145" cy="126" rx="2.1" ry="2.6" fill="#bababa" opacity=".58"/>
      <ellipse cx="177" cy="126" rx="2.1" ry="2.6" fill="#bababa" opacity=".58"/>
      <path d="M151 139 Q160 135 169 139 Q168 148 160 149 Q152 148 151 139Z" fill="#101112" stroke="#424345" stroke-width=".8"/>
      <path d="M160 148 Q159 153 155 154 M160 148 Q161 153 165 154" fill="none" stroke="#696a6b" stroke-width=".8" opacity=".65"/>
      <path d="M125 157 Q160 169 196 157" fill="none" stroke="#414345" stroke-width="1" opacity=".5"/>

      <!-- Subtle molded articulation details -->
      <path d="M108 188 Q102 196 101 207" fill="none" stroke="#747678" stroke-width="1" opacity=".28"/>
      <path d="M214 188 Q220 196 221 207" fill="none" stroke="#747678" stroke-width="1" opacity=".28"/>
      <path d="M123 301 Q133 304 145 305M175 305Q188 304 198 301" fill="none" stroke="#55575a" stroke-width="1" opacity=".7"/>

      <!-- Small floor contact shadows -->
      <ellipse cx="135" cy="428" rx="23" ry="5" fill="#080909" opacity=".28" filter="url(#soft)"/>
      <ellipse cx="185" cy="428" rx="23" ry="5" fill="#080909" opacity=".28" filter="url(#soft)"/>
    </svg>`;
}