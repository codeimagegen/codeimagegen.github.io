async function render(stage) {
  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="The Statue of Liberty glowing above New York Harbor at sunset" style="display:block;width:100%;height:100%;background:#172e40">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#142c44"/>
        <stop offset=".38" stop-color="#526f80"/>
        <stop offset=".7" stop-color="#c39a82"/>
        <stop offset="1" stop-color="#efc89c"/>
      </linearGradient>
      <radialGradient id="sunset" cx="78%" cy="47%" r="54%">
        <stop offset="0" stop-color="#ffe5b0" stop-opacity=".76"/>
        <stop offset=".35" stop-color="#efbb8c" stop-opacity=".23"/>
        <stop offset="1" stop-color="#d58c72" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7f8f91"/>
        <stop offset=".25" stop-color="#465f69"/>
        <stop offset="1" stop-color="#132f40"/>
      </linearGradient>
      <linearGradient id="waterLight" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#f6c998" stop-opacity="0"/>
        <stop offset=".72" stop-color="#f6c998" stop-opacity=".45"/>
        <stop offset="1" stop-color="#f6c998" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="stoneFront" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#9a9281"/>
        <stop offset=".45" stop-color="#756f65"/>
        <stop offset="1" stop-color="#494d4b"/>
      </linearGradient>
      <linearGradient id="stoneSide" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#5e625c"/>
        <stop offset="1" stop-color="#333e3d"/>
      </linearGradient>
      <linearGradient id="stoneTop" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#c2b8a1"/>
        <stop offset="1" stop-color="#77776b"/>
      </linearGradient>
      <linearGradient id="copperBody" x1="0" y1="0" x2="1" y2=".25">
        <stop stop-color="#244f4c"/>
        <stop offset=".16" stop-color="#6d9d87"/>
        <stop offset=".36" stop-color="#a4bea0"/>
        <stop offset=".53" stop-color="#6c9d88"/>
        <stop offset=".77" stop-color="#3e786c"/>
        <stop offset="1" stop-color="#1f504d"/>
      </linearGradient>
      <linearGradient id="copperArm" x1="0" y1="0" x2="1" y2=".6">
        <stop stop-color="#b6c5a0"/>
        <stop offset=".22" stop-color="#84ae91"/>
        <stop offset=".56" stop-color="#4f8978"/>
        <stop offset="1" stop-color="#24564f"/>
      </linearGradient>
      <linearGradient id="copperFace" x1="0" y1="0" x2="1" y2=".3">
        <stop stop-color="#bfd0aa"/>
        <stop offset=".32" stop-color="#8fb096"/>
        <stop offset=".7" stop-color="#568777"/>
        <stop offset="1" stop-color="#285b54"/>
      </linearGradient>
      <linearGradient id="copperDark" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#4c8170"/>
        <stop offset="1" stop-color="#173f3e"/>
      </linearGradient>
      <linearGradient id="robeLight" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#adc5a4" stop-opacity=".1"/>
        <stop offset=".5" stop-color="#d0d5ac" stop-opacity=".65"/>
        <stop offset="1" stop-color="#7ca28b" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="tablet" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#8caf93"/>
        <stop offset=".5" stop-color="#4f8272"/>
        <stop offset="1" stop-color="#285a53"/>
      </linearGradient>
      <linearGradient id="torchMetal" x1="0" y1="0" x2="1" y2="0">
        <stop stop-color="#705a35"/>
        <stop offset=".25" stop-color="#d4b369"/>
        <stop offset=".48" stop-color="#f3d58a"/>
        <stop offset=".7" stop-color="#a78042"/>
        <stop offset="1" stop-color="#4d513b"/>
      </linearGradient>
      <radialGradient id="flame" cx="45%" cy="70%" r="75%">
        <stop stop-color="#fffbd0"/>
        <stop offset=".25" stop-color="#ffe37e"/>
        <stop offset=".65" stop-color="#ee9c38"/>
        <stop offset="1" stop-color="#b85624"/>
      </radialGradient>
      <radialGradient id="torchHalo">
        <stop stop-color="#ffd981" stop-opacity=".62"/>
        <stop offset=".3" stop-color="#ffc66a" stop-opacity=".2"/>
        <stop offset="1" stop-color="#ffba5e" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="vignette">
        <stop offset=".55" stop-color="#06131b" stop-opacity="0"/>
        <stop offset="1" stop-color="#06131b" stop-opacity=".48"/>
      </radialGradient>
      <filter id="cloudBlur" x="-20%" y="-50%" width="140%" height="200%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
      <filter id="softGlow" x="-150%" y="-150%" width="400%" height="400%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
      <filter id="statueShadow" x="-30%" y="-20%" width="170%" height="150%">
        <feDropShadow dx="5" dy="6" stdDeviation="4" flood-color="#071f25" flood-opacity=".5"/>
      </filter>
      <filter id="patina" x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="17" result="noise"/>
        <feColorMatrix in="noise" type="saturate" values="0" result="gray"/>
        <feComponentTransfer in="gray" result="faint">
          <feFuncA type="linear" slope=".17"/>
        </feComponentTransfer>
        <feComposite in="faint" in2="SourceGraphic" operator="in" result="texture"/>
        <feBlend in="SourceGraphic" in2="texture" mode="soft-light"/>
      </filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="4"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <clipPath id="sceneClip"><rect width="512" height="512"/></clipPath>
    </defs>

    <g clip-path="url(#sceneClip)">
      <rect width="512" height="355" fill="url(#sky)"/>
      <rect width="512" height="355" fill="url(#sunset)"/>
      <circle cx="414" cy="230" r="31" fill="#ffe5b4" opacity=".17" filter="url(#softGlow)"/>
      <circle cx="414" cy="230" r="17" fill="#ffe8bb" opacity=".24"/>

      <g fill="none" stroke-linecap="round" filter="url(#cloudBlur)">
        <path d="M-35 104 C45 75 95 122 166 91 S293 72 342 93" stroke="#b5bdba" stroke-width="15" opacity=".12"/>
        <path d="M253 157 C326 133 369 156 433 135 S508 132 547 143" stroke="#e5c3a6" stroke-width="12" opacity=".17"/>
        <path d="M-42 215 C28 193 88 220 155 199 S250 194 286 205" stroke="#e1b99c" stroke-width="9" opacity=".12"/>
        <path d="M21 54 C84 45 114 60 153 50" stroke="#80949c" stroke-width="8" opacity=".12"/>
      </g>

      <g opacity=".28" fill="#283f4a">
        <path d="M0 318V302H12V294H20V307H31V282H39V275H46V314H55V299H68V288H75V311H87V301H99V278H107V270H113V315H126V293H139V285H148V317H161V305H170V296H183V321Z"/>
        <path d="M319 325V306H331V295H338V316H348V282H355V276H362V315H370V300H380V268H386V251H390V232H393V251H397V270H402V316H413V291H425V284H433V314H445V300H454V277H461V270H468V315H480V293H490V303H501V287H512V330Z"/>
      </g>
      <g opacity=".22" stroke="#e8c9a5" stroke-width="1">
        <path d="M353 291V312M358 286V313M383 282V311M389 270V311M455 287V311M461 282V311M104 287V311M36 291V311"/>
      </g>
      <path d="M0 325 C111 320 195 328 287 323 C374 318 445 325 512 321 V355 H0Z" fill="#344f58" opacity=".65"/>
      <rect y="326" width="512" height="186" fill="url(#water)"/>
      <rect y="326" width="512" height="98" fill="url(#waterLight)" opacity=".55"/>

      <g fill="none" stroke-linecap="round">
        <path d="M9 343H74M91 351H151M337 341H406M423 350H499" stroke="#d4b79a" stroke-width="2" opacity=".26"/>
        <path d="M-8 369H45M62 361H115M352 367H455M467 359H529" stroke="#adc0ba" opacity=".22"/>
        <path d="M12 397H98M115 385H161M340 394H398M416 384H493" stroke="#98aaa7" opacity=".19"/>
        <path d="M-10 434H68M80 417H150M350 430H442M459 411H522" stroke="#87a09e" stroke-width="2" opacity=".17"/>
        <path d="M0 469H106M397 467H521M22 490H158M363 494H485" stroke="#6c898b" stroke-width="2" opacity=".18"/>
        <path d="M371 333H436M382 338H425M391 345H417" stroke="#f4c898" stroke-width="2" opacity=".34"/>
      </g>

      <g opacity=".6">
        <path d="M68 352 L72 337 L76 352Z" fill="#e3d4b8"/>
        <path d="M72 337V354" stroke="#243f48"/>
        <path d="M58 354 Q72 358 86 354 L82 358 H63Z" fill="#243d47"/>
      </g>
      <g fill="none" stroke="#233e4b" stroke-width="1.4" stroke-linecap="round" opacity=".65">
        <path d="M96 179q5-5 10 0q5-5 10 0"/>
        <path d="M354 105q4-4 8 0q4-4 8 0"/>
        <path d="M377 126q3-3 6 0q3-3 6 0"/>
      </g>

      <ellipse cx="257" cy="473" rx="180" ry="27" fill="#102b32" opacity=".75"/>
      <path d="M116 438 L393 438 L429 473 L83 473Z" fill="#2d3d3b"/>
      <path d="M102 454 L410 454 L429 473 L83 473Z" fill="#172e31"/>
      <path d="M135 424 L376 424 L399 451 L111 451Z" fill="#5d6258"/>
      <path d="M135 424 L376 424 L363 433 L147 433Z" fill="#96917c"/>
      <path d="M111 451H399V461H111Z" fill="#3d4843"/>
      <path d="M89 471H423V480H89Z" fill="#596057"/>
      <path d="M72 480H441V490H72Z" fill="#343f3d"/>

      <g>
        <path d="M193 382 L315 382 L325 397 L184 397Z" fill="url(#stoneTop)"/>
        <path d="M184 397H325V406H184Z" fill="#555b54"/>
        <path d="M199 406 L310 406 L323 448 L183 448Z" fill="url(#stoneFront)"/>
        <path d="M310 406 L325 397 L338 438 L323 448Z" fill="url(#stoneSide)"/>
        <path d="M199 406 L184 397 L171 438 L183 448Z" fill="#686b60"/>
        <path d="M207 414H302L311 440H195Z" fill="none" stroke="#b1a78e" stroke-opacity=".22"/>
        <path d="M183 448H323V456H183Z" fill="#77786a"/>
        <path d="M171 438L183 448V456L164 448Z" fill="#4a524c"/>
        <path d="M323 448L338 438L345 448L323 456Z" fill="#313e3c"/>
        <path d="M192 385V397M205 385V397M219 385V397M233 385V397M247 385V397M261 385V397M275 385V397M289 385V397M303 385V397" stroke="#555c53" opacity=".45"/>
        <path d="M224 420H285V443H224Z" fill="#333e3b" opacity=".5"/>
        <path d="M229 420V443M237 420V443M245 420V443M253 420V443M261 420V443M269 420V443M277 420V443" stroke="#8a8876" stroke-width="2" opacity=".36"/>
        <path d="M178 459H331M159 466H352" stroke="#a29b84" stroke-opacity=".24"/>
      </g>

      <circle cx="187" cy="57" r="91" fill="url(#torchHalo)"/>
      <circle cx="187" cy="55" r="22" fill="#ffcc6f" opacity=".24" filter="url(#softGlow)"/>

      <g filter="url(#statueShadow)">
        <g filter="url(#patina)">
          <path d="M262 170 C280 173 291 187 294 207 C298 233 292 252 298 278 L310 368 C302 377 285 382 267 380 L246 242Z" fill="url(#copperDark)"/>

          <path d="M237 184 C227 187 218 178 211 163 L190 119 C186 111 185 103 190 99 C195 94 202 99 206 108 L224 145 C231 159 238 165 246 174Z" fill="url(#copperArm)"/>
          <path d="M193 103 C196 118 207 142 216 157 C222 168 227 174 234 176" fill="none" stroke="#d2d3a8" stroke-width="3" opacity=".38"/>
          <path d="M205 113 C207 129 216 145 223 153" fill="none" stroke="#285e54" stroke-width="3" opacity=".55"/>
          <path d="M216 157 Q224 153 231 157" fill="none" stroke="#346d5f" stroke-width="2"/>
          <path d="M187 103 C183 99 183 93 187 89 L195 88 C201 91 202 99 198 105Z" fill="url(#copperFace)"/>
          <path d="M185 94L198 96M186 98L198 100" stroke="#386e5e" stroke-width="1.2"/>

          <path d="M239 166 C229 176 220 187 220 204 C220 222 227 233 223 252 L212 299 C208 326 207 350 198 373 C213 382 238 386 263 382 L292 378 C284 355 284 331 278 306 L275 263 C281 240 280 215 274 192 L264 172Z" fill="url(#copperBody)"/>
          <path d="M239 169 C237 190 247 208 264 220 C273 226 277 236 275 250 C262 239 248 233 237 221 C225 208 224 191 229 180Z" fill="#9ab89a" opacity=".53"/>
          <path d="M229 180 C236 196 248 208 266 218" fill="none" stroke="#d1d2a9" stroke-width="3" opacity=".48"/>
          <path d="M225 191 C230 214 248 229 271 238" fill="none" stroke="#356e61" stroke-width="4" opacity=".65"/>
          <path d="M224 207 C230 228 247 242 269 250" fill="none" stroke="#bad0aa" stroke-width="2" opacity=".36"/>

          <path d="M241 222 C232 252 225 280 224 309 C223 337 216 359 211 376 C220 379 229 380 237 380 C234 354 239 334 238 309 C237 278 246 249 251 232Z" fill="url(#robeLight)"/>
          <path d="M259 230 C253 258 253 286 258 316 C262 341 260 361 256 381" fill="none" stroke="#b4c8a3" stroke-width="5" opacity=".43"/>
          <path d="M267 245 C263 273 268 294 272 318 C276 342 273 361 272 379" fill="none" stroke="#245c54" stroke-width="6" opacity=".55"/>
          <path d="M238 242 C229 275 230 303 230 327 C230 347 225 365 224 379" fill="none" stroke="#3d7868" stroke-width="4" opacity=".72"/>
          <path d="M217 264 C215 295 215 323 209 346" fill="none" stroke="#b1c39e" stroke-width="3" opacity=".32"/>
          <path d="M247 275 C243 310 249 337 244 379" fill="none" stroke="#285f56" stroke-width="3" opacity=".5"/>
          <path d="M282 307 C279 333 287 354 288 375" fill="none" stroke="#7da38a" stroke-width="3" opacity=".35"/>
          <path d="M200 371 Q215 367 229 376 T259 377 T291 373" fill="none" stroke="#bed0aa" stroke-width="2" opacity=".4"/>
          <path d="M213 379 Q223 374 237 380 L236 385 L211 384Z" fill="#376e60"/>
          <path d="M252 380 Q266 375 278 380 L278 384 L251 385Z" fill="#295c54"/>

          <path d="M244 151 L242 174 Q251 184 265 173 L262 151Z" fill="url(#copperFace)"/>
          <path d="M245 158 Q253 166 262 158" fill="none" stroke="#315f54" stroke-width="2"/>

          <g fill="url(#copperFace)" stroke="#406f60" stroke-width=".8" stroke-linejoin="round">
            <path d="M237 128 L207 110 L234 135Z"/>
            <path d="M241 121 L221 90 L247 117Z"/>
            <path d="M249 116 L244 79 L256 115Z"/>
            <path d="M257 115 L266 79 L265 119Z"/>
            <path d="M265 120 L285 91 L272 126Z"/>
            <path d="M271 127 L300 110 L273 135Z"/>
            <path d="M235 135 L205 135 L237 142Z"/>
          </g>
          <path d="M236 126 Q250 113 269 123 L272 137 Q253 130 236 140Z" fill="#3e7566"/>
          <path d="M237 127 Q252 118 269 126" fill="none" stroke="#c3cba2" stroke-width="3" opacity=".65"/>
          <path d="M239 135 C237 143 239 153 246 160 C251 165 260 163 265 157 C270 150 271 138 267 130 C257 125 247 127 239 135Z" fill="url(#copperFace)"/>
          <path d="M266 132 C274 140 271 154 264 160 L269 145Z" fill="#28584f"/>
          <path d="M240 137 C236 140 234 145 235 148 L241 149" fill="url(#copperFace)"/>
          <path d="M241 139 Q246 135 250 139" fill="none" stroke="#315e53" stroke-width="1.5"/>
          <path d="M243 140 L247 140" stroke="#173f3d" stroke-width="1.4"/>
          <path d="M255 137 Q260 135 264 139" fill="none" stroke="#315e53" stroke-width="1.3"/>
          <path d="M256 140 L260 140" stroke="#214b45" stroke-width="1.2"/>
          <path d="M251 140 L248 149 L253 150" fill="none" stroke="#4b7967" stroke-width="1.2"/>
          <path d="M243 154 Q251 157 258 153" fill="none" stroke="#315e53" stroke-width="1.2"/>
          <path d="M246 159 Q253 161 258 157" fill="none" stroke="#b6c49d" stroke-width="1" opacity=".55"/>
          <path d="M236 134 C233 143 236 154 242 160 C235 157 231 147 232 137Z" fill="#2b5d54"/>
          <path d="M266 127 C273 129 275 138 273 146" fill="none" stroke="#1e4d48" stroke-width="4"/>

          <path d="M271 183 C285 185 291 201 297 219 L313 248 C319 258 316 269 308 273 C299 277 293 269 289 260 L275 235 C268 222 263 204 262 193Z" fill="url(#copperDark)"/>
          <path d="M278 193 C283 211 289 226 299 241" fill="none" stroke="#7fa68b" stroke-width="3" opacity=".45"/>

          <g transform="rotate(-12 304 253)">
            <rect x="280" y="215" width="44" height="78" rx="2" fill="#1d4b47"/>
            <rect x="283" y="217" width="39" height="73" rx="1" fill="url(#tablet)" stroke="#a3b898" stroke-opacity=".45"/>
            <path d="M288 222H317M288 285H317" stroke="#bed0aa" stroke-opacity=".28"/>
            <text x="302.5" y="244" text-anchor="middle" fill="#244f49" font-size="6.2" font-weight="bold" font-family="serif" letter-spacing=".5">JULY IV</text>
            <text x="302.5" y="255" text-anchor="middle" fill="#244f49" font-size="5.2" font-family="serif">MDCCLXXVI</text>
            <path d="M290 264H315M290 269H315M290 274H309" stroke="#2d6055" stroke-width=".8" opacity=".55"/>
          </g>
          <path d="M306 258 C313 254 320 257 322 263 L324 274 C322 279 318 278 316 273 L314 266 C312 273 308 271 307 267Z" fill="url(#copperFace)"/>
          <path d="M315 261L318 272M311 262L314 270" stroke="#376c5d" stroke-width="1"/>
        </g>

        <g>
          <path d="M185 86 L181 110 L197 110 L194 86Z" fill="url(#torchMetal)"/>
          <path d="M183 105H198L200 111H180Z" fill="#507262"/>
          <path d="M181 82 L198 82 L203 88 L177 88Z" fill="url(#torchMetal)"/>
          <path d="M176 74 L202 74 L199 83 L180 83Z" fill="url(#torchMetal)"/>
          <ellipse cx="189" cy="74" rx="15" ry="4" fill="#dbc27b"/>
          <ellipse cx="189" cy="73" rx="11" ry="2.6" fill="#655536"/>
          <path d="M179 75L176 66M183 74L181 64M195 74L198 64M200 75L203 67" stroke="#b99a59" stroke-width="2"/>
          <path d="M176 65 Q189 59 203 66" fill="none" stroke="#d8b86c" stroke-width="2"/>
          <path d="M183 68 C176 59 183 52 181 43 C190 47 188 55 193 57 C197 49 194 40 199 32 C203 48 211 55 202 67 C197 74 187 75 183 68Z" fill="url(#flame)"/>
          <path d="M187 67 C184 60 191 57 190 49 C198 55 201 61 196 68 C193 71 189 70 187 67Z" fill="#fff5b0"/>
          <path d="M188 45 C186 38 190 31 187 24 C197 31 198 38 195 45Z" fill="#f4b34f" opacity=".85"/>
          <path d="M181 87H198" stroke="#f2d692" stroke-width="1.2" opacity=".65"/>
        </g>
      </g>

      <g opacity=".45">
        <path d="M359 416V354" stroke="#c0b498" stroke-width="2"/>
        <path d="M360 356 C374 349 382 361 397 353 L397 374 C382 382 375 367 360 376Z" fill="#e5d7bd"/>
        <path d="M360 356 C374 349 382 361 397 353 L397 359 C382 367 374 355 360 362Z" fill="#9d4e46"/>
        <path d="M360 368 C374 361 382 373 397 365 L397 371 C382 379 374 367 360 374Z" fill="#9d4e46"/>
        <path d="M360 356 C366 353 370 354 375 356 V367 C369 365 365 365 360 368Z" fill="#344d67"/>
      </g>

      <path d="M0 493 C98 486 152 499 237 492 C332 484 409 500 512 488 V512 H0Z" fill="#0c2631" opacity=".55"/>
      <rect width="512" height="512" filter="url(#grain)" opacity=".035" style="mix-blend-mode:soft-light"/>
      <rect width="512" height="512" fill="url(#vignette)"/>
    </g>
  </svg>`;
}