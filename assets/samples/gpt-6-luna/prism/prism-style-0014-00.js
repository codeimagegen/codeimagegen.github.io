async function render(stage) {
  stage.innerHTML = "";
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Hand-drawn architectural sketch of a traditional two-story house");
  svg.style.display = "block";
  svg.style.width = "100%";
  svg.style.height = "100%";
  svg.style.background = "#fff";

  svg.innerHTML = `
  <defs>
    <pattern id="roofHatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <path d="M0 0V9 M4 0V9" stroke="#777" stroke-width=".55" opacity=".55"/>
    </pattern>
    <pattern id="wallHatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">
      <path d="M0 0V12" stroke="#999" stroke-width=".45" opacity=".48"/>
    </pattern>
    <pattern id="darkHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path d="M0 0V6 M3 0V6" stroke="#555" stroke-width=".65" opacity=".7"/>
    </pattern>
    <pattern id="glassHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
      <path d="M0 0V8" stroke="#aaa" stroke-width=".5" opacity=".65"/>
    </pattern>
  </defs>

  <g fill="none" stroke="#171717" stroke-linecap="round" stroke-linejoin="round">
    <!-- Paper and distant ground -->
    <path d="M31 424 C112 420 153 426 221 423 S370 419 481 425" stroke-width="1"/>
    <path d="M45 428 C114 425 169 430 244 427 S381 425 466 430" stroke="#888" stroke-width=".65"/>
    <path d="M73 436l7-2m5 4 10-3m24 2 8-3m14 4 7-2m173 1 9-4m12 3 10-3m15 4 8-3m21 2 8-3" stroke="#777" stroke-width=".7"/>

    <!-- Main roof planes -->
    <path d="M58 168L255 67L454 168L440 176L255 84L72 177Z" fill="url(#roofHatch)" stroke-width="2.1"/>
    <path d="M58 168L255 67L454 168" stroke-width="2.3"/>
    <path d="M66 173L255 78L446 173" stroke-width="1.1"/>
    <path d="M72 177L255 84L440 176" stroke-width="1.4"/>
    <path d="M255 67l2-5m-5 8 4-3M58 168l-6 2m8 2-5 1M454 168l6 2m-8 2 5 1" stroke-width=".8"/>
    <!-- Roof shingle courses -->
    <path d="M91 158l-4-9m23-4-4-9m25-3-4-9m26-4-4-9m24-3-4-9m25-3-4-9m26-2-2-8
             M115 170l-4-9m26-4-4-9m27-3-4-9m27-4-4-9m28-2-3-9m27-3-2-8
             M148 172l-3-8m28-5-4-8m29-6-3-8m30-5-3-8m30-5-2-8
             M370 157l4-9m-27-4 4-9m-28-3 4-9m-28-4 4-9m-27-3 4-9m-27-3 3-8
             M395 169l4-9m-27-4 4-9m-28-3 4-9m-28-4 4-9m-28-2 3-9m-27-3 2-8
             M363 172l3-8m-28-5 4-8m-29-6 3-8m-30-5 3-8m-30-5 2-8" stroke="#555" stroke-width=".55"/>

    <!-- Gable and upper facade -->
    <path d="M108 164L255 91L404 164V280H108Z" fill="#fff" stroke-width="2"/>
    <path d="M113 168L255 97L399 168V276H113Z" stroke="#777" stroke-width=".65"/>
    <path d="M117 169V275m280-106v106" stroke="#999" stroke-width=".6"/>
    <path d="M111 275H401" stroke-width="2"/>
    <!-- Fine wall texture -->
    <path d="M120 184l10-5m-8 17 8-4m-8 20 9-5m-8 19 8-4m-8 19 8-4m253-64-8-4m8 20-9-4m9 20-8-4m8 20-8-4m8 20-8-4" stroke="#aaa" stroke-width=".55"/>

    <!-- Gable trim -->
    <path d="M118 164L255 96L394 164" stroke-width="1.5"/>
    <path d="M126 162L255 102L386 162" stroke="#555" stroke-width=".7"/>
    <path d="M255 99V106m-5-5 5 3 5-3" stroke-width=".65"/>

    <!-- Attic vent -->
    <path d="M236 130Q255 119 274 130V150H236Z" fill="#fff" stroke-width="1.4"/>
    <path d="M240 132Q255 123 270 132V147H240Z" stroke-width=".65"/>
    <path d="M244 134v10m5-12v12m5-13v13m5-12v12m5-10v9" stroke-width=".8"/>
    <path d="M235 151h40" stroke-width="1"/>

    <!-- Upper windows, left -->
    <g>
      <path d="M143 185H191V238H143Z" fill="#fff" stroke-width="1.7"/>
      <path d="M147 189H187V234H147Z" fill="url(#glassHatch)" stroke-width=".8"/>
      <path d="M167 189v45m-20-22h40" stroke-width="1.1"/>
      <path d="M138 182h58v5h-58zm1 56h57v4h-57z" fill="#fff" stroke-width="1"/>
      <path d="M141 184h52m-51 56h53" stroke="#555" stroke-width=".55"/>
      <path d="M151 191l12 13m-10 7 9 10m20-29-12 13m11 8-8 9" stroke="#fff" stroke-width=".6"/>
    </g>
    <!-- Upper windows, right -->
    <g>
      <path d="M319 185H367V238H319Z" fill="#fff" stroke-width="1.7"/>
      <path d="M323 189H363V234H323Z" fill="url(#glassHatch)" stroke-width=".8"/>
      <path d="M343 189v45m-20-22h40" stroke-width="1.1"/>
      <path d="M314 182h58v5h-58zm1 56h57v4h-57z" fill="#fff" stroke-width="1"/>
      <path d="M317 184h52m-51 56h53" stroke="#555" stroke-width=".55"/>
      <path d="M327 191l12 13m-10 7 9 10m20-29-12 13m11 8-8 9" stroke="#fff" stroke-width=".6"/>
    </g>

    <!-- Floor division and lower facade -->
    <path d="M108 276H404V399H108Z" fill="#fff" stroke-width="2"/>
    <path d="M114 282H398V393H114Z" stroke="#999" stroke-width=".6"/>
    <path d="M109 278H403M110 284H402" stroke-width=".8"/>
    <path d="M120 294l8-4m-7 18 8-4m-8 19 8-4m-8 19 8-4m-8 19 8-4m-8 19 8-4
             m264-89-8-4m8 18-8-4m8 19-8-4m8 19-8-4m8 19-8-4m8 19-8-4" stroke="#aaa" stroke-width=".55"/>

    <!-- Lower side windows -->
    <g>
      <path d="M136 296H189V355H136Z" fill="#fff" stroke-width="1.8"/>
      <path d="M141 301H184V350H141Z" fill="url(#glassHatch)" stroke-width=".8"/>
      <path d="M162.5 301v49m-21.5-24h43" stroke-width="1.1"/>
      <path d="M131 292h63v5h-63zm1 63h61v5h-61z" fill="#fff" stroke-width="1"/>
      <path d="M135 294h55m-55 63h55" stroke="#555" stroke-width=".55"/>
      <path d="M145 304l13 14m-12 7 10 12m24-32-13 14m12 8-9 10" stroke="#fff" stroke-width=".6"/>
    </g>
    <g>
      <path d="M323 296H376V355H323Z" fill="#fff" stroke-width="1.8"/>
      <path d="M328 301H371V350H328Z" fill="url(#glassHatch)" stroke-width=".8"/>
      <path d="M349.5 301v49m-21.5-24h43" stroke-width="1.1"/>
      <path d="M318 292h63v5h-63zm1 63h61v5h-61z" fill="#fff" stroke-width="1"/>
      <path d="M322 294h55m-55 63h55" stroke="#555" stroke-width=".55"/>
      <path d="M332 304l13 14m-12 7 10 12m24-32-13 14m12 8-9 10" stroke="#fff" stroke-width=".6"/>
    </g>

    <!-- Porch roof and cornice -->
    <path d="M178 279L256 258L334 279L330 287L256 269L182 287Z" fill="url(#roofHatch)" stroke-width="1.7"/>
    <path d="M176 279L256 257L336 279" stroke-width="1.8"/>
    <path d="M182 286H330" stroke-width="1.3"/>
    <path d="M188 281l2-6m15 2 2-6m15 1 2-6m15 2 2-6m15 1 2-6m15 8 2-6m15 10 2-6m14 14 2-6" stroke="#555" stroke-width=".55"/>

    <!-- Porch supports -->
    <path d="M199 286V386m-4-100v100m8-100v100M313 286V386m-4-100v100m8-100v100" stroke-width="1.5"/>
    <path d="M192 286h14l-2 5h-10zm0 98h14v5h-14zm107-98h14l-2 5h-10zm0 98h14v5h-14z" fill="#fff" stroke-width="1.2"/>
    <path d="M197 296h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6
             M311 296h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6m-6 4h6" stroke="#888" stroke-width=".5"/>

    <!-- Recessed entrance and door -->
    <path d="M222 303H290V393H222Z" fill="#fafafa" stroke-width="1.2"/>
    <path d="M229 310H283V392H229Z" fill="#fff" stroke-width="1.8"/>
    <path d="M233 314H279V388H233Z" stroke="#777" stroke-width=".7"/>
    <path d="M237 318H275V343H237Z" fill="url(#glassHatch)" stroke-width=".9"/>
    <path d="M256 318v25m-19-12h38" stroke-width=".9"/>
    <path d="M237 349H275V386H237Z" fill="url(#wallHatch)" stroke-width="1"/>
    <path d="M242 354H270V382H242Z" stroke-width=".8"/>
    <path d="M256 354v28" stroke-width=".8"/>
    <circle cx="268" cy="368" r="1.4" fill="#171717" stroke="none"/>
    <path d="M224 306h64m-57 86h52" stroke-width=".7"/>
    <!-- Door casing and transom details -->
    <path d="M226 307v85m60-85v85M232 346h48" stroke="#555" stroke-width=".7"/>
    <path d="M239 320l8 8m18-8-8 8m-18-1 8 8m18-8-8 8" stroke="#fff" stroke-width=".55"/>

    <!-- Steps -->
    <path d="M219 393H293L299 400H213Z" fill="#fff" stroke-width="1.5"/>
    <path d="M213 400H299L305 407H207Z" fill="#fff" stroke-width="1.5"/>
    <path d="M207 407H305L311 414H201Z" fill="#fff" stroke-width="1.5"/>
    <path d="M217 396h78m-85 8h88m-94 8h98" stroke="#777" stroke-width=".55"/>
    <path d="M213 400l-4 2m95-2 4 2" stroke-width=".8"/>

    <!-- Foundation -->
    <path d="M108 393H404V412H108Z" fill="url(#darkHatch)" stroke-width="1.4"/>
    <path d="M111 399h289m-288 7h290" stroke="#666" stroke-width=".6"/>
    <path d="M125 393v18m24-18v18m25-18v18m25-18v18m25-18v18m25-18v18m25-18v18m25-18v18m25-18v18m25-18v18m25-18v18" stroke="#777" stroke-width=".55"/>

    <!-- Walkway -->
    <path d="M228 414L215 448m54-34 15 34M215 448h69" stroke="#555" stroke-width=".8"/>
    <path d="M225 421h59m-63 9h67m-71 9h75" stroke="#999" stroke-width=".55"/>
    <path d="M221 418l-4 3m70-3 4 3m-72 12-4 2m78-2 4 2" stroke="#777" stroke-width=".55"/>

    <!-- Shrubs and garden beds -->
    <path d="M60 411q-2-12 7-17 4-13 15-10 8-11 18-3 11-4 15 8 12 2 10 17l-4 7H62Z" fill="#fff" stroke-width="1.2"/>
    <path d="M63 407q5-8 12-5 2-11 12-9 8-9 14 1 9-2 13 9 5 3 5 9" stroke="#555" stroke-width=".7"/>
    <path d="M72 402l5-4m9 10 5-7m7-7 5 7m3 9 6-6m-43 5 7-2" stroke="#777" stroke-width=".6"/>
    <path d="M397 410q-2-12 7-16 4-13 15-10 8-11 18-3 11-4 15 8 12 2 10 17l-4 7h-61Z" fill="#fff" stroke-width="1.2"/>
    <path d="M400 406q5-8 12-5 2-11 12-9 8-9 14 1 9-2 13 9 5 3 5 9" stroke="#555" stroke-width=".7"/>
    <path d="M409 401l5-4m9 10 5-7m7-7 5 7m3 9 6-6m-43 5 7-2" stroke="#777" stroke-width=".6"/>

    <!-- Small trees at edges -->
    <path d="M53 411v-78m0 48-17-16m17 3 16-18m-16 42 19-15m-19 7-15-12" stroke-width="1"/>
    <path d="M53 337q-13 5-9 15-14 10-3 20-7 13 7 19 10 12 18 1 13-2 9-15 10-11-2-18 1-14-13-15-5-12-18-7Z" fill="#fff" stroke-width="1.1"/>
    <path d="M40 354l10 4m-5 17 11-10m4-18-3 14m-11 20 11-5m12-19-8 8" stroke="#777" stroke-width=".65"/>
    <path d="M459 411v-78m0 48-17-16m17 3 16-18m-16 42 19-15m-19 7-15-12" stroke-width="1"/>
    <path d="M459 337q-13 5-9 15-14 10-3 20-7 13 7 19 10 12 18 1 13-2 9-15 10-11-2-18 1-14-13-15-5-12-18-7Z" fill="#fff" stroke-width="1.1"/>
    <path d="M446 354l10 4m-5 17 11-10m4-18-3 14m-11 20 11-5m12-19-8 8" stroke="#777" stroke-width=".65"/>

    <!-- Loose architectural pencil accents -->
    <path d="M104 165q2-2 5-1m294 1 5 2M255 65l4-3m-201 105-4 1m401 2 5 1M104 397l4 1m294-1 5 1" stroke="#555" stroke-width=".65"/>
    <path d="M94 177l6-3m312 5 7 3M123 270l7 1m258-1 8 1M197 274l5-2m108 1 5 2" stroke="#888" stroke-width=".6"/>
  </g>`;
  stage.appendChild(svg);
}