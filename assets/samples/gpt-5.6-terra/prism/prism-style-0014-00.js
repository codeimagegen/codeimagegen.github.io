async function render(stage) {
  stage.innerHTML = `
  <svg viewBox="0 0 512 512" width="512" height="512" xmlns="http://www.w3.org/2000/svg" aria-label="Architectural sketch of a traditional two-story house">
    <defs>
      <pattern id="paper" width="18" height="18" patternUnits="userSpaceOnUse">
        <rect width="18" height="18" fill="#faf9f5"/>
        <path d="M1 4l1 .3M13 2l1 .2M7 14l1 .25M16 11l.8-.2M3 17l.8-.15" stroke="#c9c7bf" stroke-width=".45" opacity=".55"/>
      </pattern>
      <pattern id="roofHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
        <rect width="8" height="8" fill="#e5e4df"/>
        <path d="M0 1h8 M0 5h8" stroke="#474747" stroke-width=".65" opacity=".8"/>
      </pattern>
      <pattern id="brick" width="18" height="10" patternUnits="userSpaceOnUse">
        <rect width="18" height="10" fill="#f4f3ef"/>
        <path d="M0 1.5h18M0 9h18M9 1.5v7.5M0 9v1M18 9v1" fill="none" stroke="#92918d" stroke-width=".42"/>
      </pattern>
      <pattern id="ground" width="10" height="10" patternUnits="userSpaceOnUse">
        <path d="M0 8l5-2 5 2M2 3l3 1M8 1l2 1" stroke="#aaa9a4" stroke-width=".4" fill="none"/>
      </pattern>
      <filter id="soft">
        <feGaussianBlur stdDeviation=".25"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#paper)"/>
    
    <g stroke="#252525" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <!-- horizon and garden ground -->
      <path d="M18 421 C72 416 101 422 147 418 S237 420 285 417 S390 416 493 421" stroke-width="1.2"/>
      <path d="M13 430 C87 426 132 435 194 429 S311 433 376 427 S450 432 503 428" stroke="#767676" stroke-width=".55"/>
      <path d="M20 421 C47 442 76 449 111 451 M165 423c-18 13-25 21-51 27 M352 424c25 12 45 19 76 23 M443 423c16 8 31 14 47 16" stroke="#8b8b87" stroke-width=".5"/>
      
      <!-- left shrubs -->
      <g stroke-width=".8">
        <path d="M28 407c-7-8 0-16 8-12-4-11 9-16 13-8 5-13 21-10 21 1 10-9 22 2 16 13 11 0 13 13 4 17H27c-7-3-5-9 1-11z" fill="#ecebe6"/>
        <path d="M30 410c9-8 19-7 26 1m-17-19c7 6 8 15 7 23m11-25c-4 9-3 17 2 25m10-16c-4 3-6 9-6 16m16-9c-5 2-8 6-9 11"/>
        <path d="M36 403l8-3m5 10l8-5m6 2l7-4m-31 10l-7 2"/>
      </g>
      <!-- right shrubs -->
      <g stroke-width=".8">
        <path d="M414 414c-6-7 1-15 9-12-3-13 13-16 17-7 5-12 20-8 19 3 10-6 19 5 12 15 10 3 5 12-3 12h-51c-8-3-7-9-3-11z" fill="#ecebe6"/>
        <path d="M421 415c7-8 15-8 22-1m-9-18c4 6 5 13 4 21m12-24c-4 9-4 16 0 24m10-12c-3 4-4 8-3 14m9-7c-4 2-5 6-5 11"/>
        <path d="M423 407l8-3m5 9l8-4m7 2l8-4m-29 10l-8 2"/>
      </g>

      <!-- house body -->
      <path d="M103 414V220 L161 157 L256 75 L351 157 L409 220V414Z" fill="#f7f6f1" stroke-width="2.1"/>
      <path d="M112 414V221L161 168V414M400 414V221L351 168V414" fill="url(#brick)" stroke-width="1.2"/>
      
      <!-- main gable -->
      <path d="M136 220L256 74L376 220Z" fill="url(#roofHatch)" stroke-width="2.5"/>
      <path d="M126 222L256 62L386 222" stroke-width="3.1"/>
      <path d="M136 220L256 74L376 220" stroke="#6d6d6d" stroke-width=".7"/>
      <path d="M144 210L256 84L368 210M153 210L256 95L359 210M165 210L256 107L347 210" stroke="#777" stroke-width=".42" opacity=".7"/>
      
      <!-- chimney -->
      <path d="M330 119V61H361V155" fill="url(#brick)" stroke-width="1.7"/>
      <path d="M326 62h39v8h-39z" fill="#e3e2dc" stroke-width="1.5"/>
      <path d="M332 55h27v7h-27z" fill="#f5f4ef" stroke-width="1.35"/>
      <path d="M336 76h20m-20 12h20m-20 12h20m-20 12h20" stroke="#777" stroke-width=".45"/>
      
      <!-- front facade -->
      <path d="M160 214H352V414H160Z" fill="#f8f7f2" stroke-width="1.8"/>
      <path d="M160 214h192" stroke-width="2.4"/>
      <path d="M166 217h180" stroke="#898989" stroke-width=".55"/>
      
      <!-- subtle facade hatching -->
      <g stroke="#b5b3ae" stroke-width=".35">
        <path d="M171 225l-7 12m19-12l-8 12m21-12l-8 12m21-12l-8 12m21-12l-8 12m21-12l-8 12m21-12l-8 12m21-12l-8 12m21-12l-8 12m21-12l-8 12m21-12l-8 12"/>
        <path d="M171 304l-7 13m20-13l-8 13m21-13l-8 13m21-13l-8 13m21-13l-8 13m21-13l-8 13m21-13l-8 13m21-13l-8 13m21-13l-8 13m21-13l-8 13"/>
      </g>
      
      <!-- central upper window -->
      <g>
        <path d="M226 240h60v59h-60z" fill="#e9e9e5" stroke-width="1.8"/>
        <path d="M222 236h68v67h-68z" stroke-width="1.3"/>
        <path d="M256 240v59M226 269.5h60" stroke-width="1.1"/>
        <path d="M230 244l22 21m4-21l26 25m-52 4l22 21m4-21l26 24" stroke="#aaa" stroke-width=".45"/>
        <path d="M218 305h76" stroke-width="2.2"/>
      </g>
      
      <!-- left upper window -->
      <g>
        <path d="M177 250h35v49h-35z" fill="#e7e7e3" stroke-width="1.55"/>
        <path d="M174 247h41v55h-41z" stroke-width="1.15"/>
        <path d="M194.5 250v49M177 274.5h35" stroke-width=".85"/>
        <path d="M180 254l12 15m4-15l13 16m-29 8l13 15m4-15l13 15" stroke="#aaa" stroke-width=".4"/>
        <path d="M171 304h47" stroke-width="1.8"/>
      </g>
      
      <!-- right upper window -->
      <g>
        <path d="M300 250h35v49h-35z" fill="#e7e7e3" stroke-width="1.55"/>
        <path d="M297 247h41v55h-41z" stroke-width="1.15"/>
        <path d="M317.5 250v49M300 274.5h35" stroke-width=".85"/>
        <path d="M303 254l12 15m4-15l13 16m-29 8l13 15m4-15l13 15" stroke="#aaa" stroke-width=".4"/>
        <path d="M294 304h47" stroke-width="1.8"/>
      </g>
      
      <!-- porch roof -->
      <path d="M205 334l51-31 51 31z" fill="url(#roofHatch)" stroke-width="1.8"/>
      <path d="M198 336l58-36 58 36" stroke-width="2.2"/>
      <path d="M204 337h104" stroke-width="2.8"/>
      
      <!-- porch columns -->
      <path d="M211 337v76h13v-76M288 337v76h13v-76" fill="#f4f3ee" stroke-width="1.45"/>
      <path d="M208 337h19m-19 5h19m-19 69h19m61-74h19m-19 5h19m-19 69h19" stroke-width="1"/>
      
      <!-- entry door -->
      <path d="M231 340h50v74h-50z" fill="#deded9" stroke-width="1.8"/>
      <path d="M236 345h40v69h-40z" fill="#f3f2ed" stroke-width=".9"/>
      <path d="M256 345v69M236 379h40" stroke-width=".9"/>
      <path d="M242 351h8v20h-8zm20 0h8v20h-8zm-20 35h8v20h-8zm20 0h8v20h-8z" fill="#e2e1dc" stroke-width=".55"/>
      <circle cx="271" cy="381" r="1.8" fill="#333"/>
      
      <!-- ground floor windows -->
      <g>
        <path d="M170 337h35v52h-35z" fill="#e8e8e4" stroke-width="1.45"/>
        <path d="M167 334h41v58h-41z" stroke-width="1.15"/>
        <path d="M187.5 337v52M170 363h35" stroke-width=".8"/>
        <path d="M164 394h47" stroke-width="2"/>
        <path d="M307 337h35v52h-35z" fill="#e8e8e4" stroke-width="1.45"/>
        <path d="M304 334h41v58h-41z" stroke-width="1.15"/>
        <path d="M324.5 337v52M307 363h35" stroke-width=".8"/>
        <path d="M301 394h47" stroke-width="2"/>
      </g>
      
      <!-- foundation -->
      <path d="M96 414h320v9H96z" fill="#e6e5df" stroke-width="1.5"/>
      <path d="M96 423h320" stroke-width="2.1"/>
      
      <!-- walkway -->
      <path d="M225 423l-30 69h122l-30-69z" fill="url(#ground)" stroke-width="1"/>
      <path d="M225 423l-30 69m92-69l30 69M205 447h102M199 470h114" stroke="#888782" stroke-width=".55"/>
      
      <!-- trees / planting accents -->
      <g stroke-width=".65">
        <path d="M84 414c-2-31 2-64 13-89m-13 48c-12-11-19-13-26-13m30-9c9-13 16-17 25-19m-20 35c13-10 22-10 32-8" stroke-width="1"/>
        <path d="M99 326c-5 7-10 11-17 13m15-1c5-7 11-10 17-11m-20 28c-8 2-13 6-18 11m21-1c8 0 14 3 19 7" />
        <path d="M429 414c0-34-5-61-15-84m14 47c10-10 17-13 27-15m-30-10c-9-11-15-15-23-17m18 31c-12-8-21-8-29-6" stroke-width="1"/>
        <path d="M415 335c5 6 10 10 16 12m-14-2c-4-7-9-11-15-13m18 30c8 2 13 6 17 10m-21-1c-7 0-13 3-17 7"/>
      </g>
      
      <!-- sketch contour accents -->
      <path d="M99 416c58 2 109 1 157 2s104-2 159 0" stroke="#555" stroke-width=".55"/>
      <path d="M118 226l2 181M393 226l-2 181" stroke="#777" stroke-width=".45" opacity=".7"/>
    </g>
    
    <g fill="#333" opacity=".65">
      <circle cx="52" cy="425" r=".8"/><circle cx="67" cy="435" r=".55"/><circle cx="78" cy="428" r=".7"/>
      <circle cx="447" cy="438" r=".65"/><circle cx="469" cy="425" r=".7"/><circle cx="486" cy="442" r=".5"/>
      <circle cx="137" cy="444" r=".45"/><circle cx="374" cy="449" r=".55"/>
    </g>
    
    <text x="256" y="478" text-anchor="middle" font-family="Georgia, serif" font-size="9" letter-spacing="3" fill="#555">FRONT ELEVATION</text>
    <path d="M175 483h162" stroke="#777" stroke-width=".55"/>
  </svg>`;
}