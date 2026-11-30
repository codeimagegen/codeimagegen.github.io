async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#f6f4ee;";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "#161616");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.innerHTML = `
    <defs>
      <pattern id="paper" width="22" height="22" patternUnits="userSpaceOnUse">
        <rect width="22" height="22" fill="#f8f7f2"/>
        <circle cx="4" cy="6" r=".55" fill="#8b8b83" opacity=".28"/>
        <circle cx="15" cy="14" r=".45" fill="#777770" opacity=".2"/>
        <path d="M1 18l4-1M17 3l3 1" stroke="#aaa9a0" stroke-width=".45" opacity=".2"/>
      </pattern>
      <pattern id="brick" width="30" height="14" patternUnits="userSpaceOnUse">
        <path d="M0 0H30M0 7H30M15 0V7M0 14H30" stroke="#666" stroke-width=".65" opacity=".6"/>
      </pattern>
      <pattern id="siding" width="17" height="8" patternUnits="userSpaceOnUse">
        <path d="M0 1H17M0 8H17" stroke="#555" stroke-width=".55" opacity=".42"/>
      </pattern>
      <pattern id="roofLines" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
        <path d="M0 0L0 31M8 0L8 31M16 0L16 31M24 0L24 31" stroke="#353535" stroke-width="1.05" opacity=".68"/>
      </pattern>
      <filter id="rough">
        <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="8" result="noise"/>
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.1"/>
      </filter>
      <filter id="soft">
        <feGaussianBlur stdDeviation="2.1"/>
      </filter>
      <filter id="shadow">
        <feGaussianBlur stdDeviation="3"/>
      </filter>
    </defs>

    <rect width="512" height="512" fill="url(#paper)"/>
    <path d="M48 439Q135 421 211 437T382 434T474 423" stroke="#777" stroke-width=".8" opacity=".42"/>
    <path d="M79 454Q167 440 252 453T452 447" stroke="#555" stroke-width=".55" opacity=".3"/>
    <ellipse cx="258" cy="455" rx="188" ry="18" fill="#222" opacity=".11" filter="url(#soft)"/>

    <!-- distant landscaping -->
    <g fill="none" stroke="#3e3e3e" stroke-width="1.05" opacity=".72">
      <path d="M61 398q16-35 41-42M96 402q-3-42 18-66M405 400q-5-37 16-66M457 400q-7-41-31-61M46 410q17-48 53-77M467 410q-20-51-53-75"/>
      <path d="M81 380l-20-21m15 11-29-9m104 20 23-30m-26 18 27-7M429 385l21-27m-19 18 31-13M392 374l-25-27m21 20-31-17"/>
      <path d="M53 365q22-18 48-4M425 366q24-17 50-1"/>
    </g>

    <!-- house shadow -->
    <path d="M109 390L400 387 435 412 83 415Z" fill="#333" opacity=".17" filter="url(#shadow)"/>

    <!-- main facade -->
    <g filter="url(#rough)">
      <path d="M121 228L255 132 392 229V399H121Z" fill="#e9e7de" stroke="#171717" stroke-width="2.4"/>
      <path d="M125 233L255 145 388 235V394H125Z" fill="url(#siding)" opacity=".5"/>

      <!-- central front gable -->
      <path d="M201 225L255 145 311 225V229H201Z" fill="#f4f2ea" stroke="#181818" stroke-width="2.3"/>
      <path d="M204 225L255 150 308 225" fill="#dedcd2" stroke="#181818" stroke-width="2"/>
      <path d="M218 214L255 166 291 214" stroke="#676761" stroke-width=".8" opacity=".65"/>

      <!-- side roof planes -->
      <path d="M91 242L253 121L255 132L121 229V247Z" fill="#b9b7ae" stroke="#171717" stroke-width="2.5"/>
      <path d="M399 244L257 121L255 132L391 230V248Z" fill="#b9b7ae" stroke="#171717" stroke-width="2.5"/>
      <path d="M93 241L253 122L255 132L118 232Z" fill="url(#roofLines)"/>
      <path d="M397 242L257 122L255 132L391 232Z" fill="url(#roofLines)"/>
      <path d="M88 246L119 246M392 246L403 246" stroke="#111" stroke-width="3"/>

      <!-- chimney -->
      <path d="M334 157L334 104 355 104 355 180" fill="#d2d0c8" stroke="#181818" stroke-width="2.1"/>
      <path d="M330 105L356 105 359 98 329 98Z" fill="#d7d5cc" stroke="#181818" stroke-width="2"/>
      <path d="M338 111v59m14-59v64M335 122h20M335 139h20" stroke="#686762" stroke-width=".7" opacity=".7"/>
    </g>

    <!-- facade corner quoins -->
    <g fill="#d6d3ca" stroke="#272727" stroke-width="1">
      <path d="M119 253h16v12h-16zm0 24h16v12h-16zm0 24h16v12h-16zm0 24h16v12h-16zm0 24h16v12h-16zm0 24h16v12h-16z"/>
      <path d="M376 253h16v12h-16zm0 24h16v12h-16zm0 24h16v12h-16zm0 24h16v12h-16zm0 24h16v12h-16zm0 24h16v12h-16z"/>
    </g>

    <!-- windows -->
    <g stroke="#181818">
      <g>
        <path d="M140 255h47v75h-47Z" fill="#d7d8d1" stroke-width="2"/>
        <path d="M136 256l4-11h48l4 11" fill="#f2f0e7" stroke-width="1.5"/>
        <path d="M144 260h39v65h-39z" fill="#555" stroke-width=".8"/>
        <path d="M163.5 260v65M144 293h39" stroke="#ddd" stroke-width="2"/>
        <path d="M138 330h53" stroke-width="3"/>
        <path d="M146 336l7 10h27l7-10" fill="none" stroke-width=".8"/>
        <path d="M149 265l25-10M149 279l18-9" stroke="#eee" stroke-width=".8" opacity=".7"/>
      </g>
      <g>
        <path d="M327 255h47v75h-47Z" fill="#d7d8d1" stroke-width="2"/>
        <path d="M323 256l4-11h48l4 11" fill="#f2f0e7" stroke-width="1.5"/>
        <path d="M331 260h39v65h-39z" fill="#555" stroke-width=".8"/>
        <path d="M350.5 260v65M331 293h39" stroke="#ddd" stroke-width="2"/>
        <path d="M325 330h53" stroke-width="3"/>
        <path d="M334 336l7 10h27l7-10" fill="none" stroke-width=".8"/>
        <path d="M336 265l25-10M336 279l18-9" stroke="#eee" stroke-width=".8" opacity=".7"/>
      </g>

      <!-- upper gable windows -->
      <g transform="translate(218 184)">
        <path d="M0 0h31v35H0Z" fill="#555" stroke-width="1.7"/>
        <path d="M15.5 0v35M0 17h31" stroke="#ddd" stroke-width="1.8"/>
        <path d="M-4 36h39" stroke-width="3"/>
      </g>
      <g transform="translate(264 184)">
        <path d="M0 0h31v35H0Z" fill="#555" stroke-width="1.7"/>
        <path d="M15.5 0v35M0 17h31" stroke="#ddd" stroke-width="1.8"/>
        <path d="M-4 36h39" stroke-width="3"/>
      </g>
    </g>

    <!-- entrance -->
    <g>
      <path d="M223 317h65v82h-65Z" fill="#dad8cf" stroke="#171717" stroke-width="2.2"/>
      <path d="M218 318l4-10h56l4 10" fill="#f0eee5" stroke="#171717" stroke-width="1.7"/>
      <path d="M230 324h51v75h-51Z" fill="#393936" stroke="#171717" stroke-width="1.7"/>
      <path d="M255.5 324v75" stroke="#aaa" stroke-width="1.4"/>
      <path d="M235 331h17v20h-17zm23 0h17v20h-17zM235 359h17v18h-17zm23 0h17v18h-17z" stroke="#cfcfc8" stroke-width=".8"/>
      <circle cx="252" cy="365" r="1.5" fill="#111"/><circle cx="260" cy="365" r="1.5" fill="#111"/>
      <path d="M224 400h64" stroke="#111" stroke-width="3"/>
      <path d="M212 402h88l9 8h-106Z" fill="#d0cec5" stroke="#171717" stroke-width="1.5"/>
      <path d="M222 410h70l8 8h-86Z" fill="#c7c5bd" stroke="#171717" stroke-width="1.3"/>
      <path d="M211 418h101l-10 6h-82Z" fill="#d8d6cd" stroke="#171717" stroke-width="1.2"/>
    </g>

    <!-- foundation and landscaping -->
    <g stroke="#292929">
      <path d="M116 400h280v11H116Z" fill="url(#brick)" stroke-width="1.6"/>
      <path d="M110 412h293" stroke-width="2"/>
      <path d="M86 425q18-22 41 0v18H73Z" fill="#c9c7be"/>
      <path d="M383 425q21-22 43 0v18h-54Z" fill="#c9c7be"/>
      <path d="M88 426q16-31 31-43m5 38 3-45m10 34 17-31m254 71-4-52m-11 47-14-41m18 47-29-37" stroke-width="1.5"/>
      <path d="M65 444q74-17 146-4t152-1q66-11 103-2" stroke-width="1"/>
    </g>

    <!-- garden plants -->
    <g fill="none" stroke="#353535" stroke-width="1.2">
      <path d="M79 438q-13-19-5-36m8 30 10-36m-13 41-20-19m43-31q9-27 4-41m5 38 17-27m-7 45 25-13"/>
      <path d="M427 439q4-22 15-39m-11 45-15-35m11 39-27-24m70 8q11-27 8-43m10 34 14-23"/>
    </g>
    <g fill="#d5d3ca" stroke="#292929" stroke-width="1">
      <ellipse cx="75" cy="438" rx="24" ry="6"/><ellipse cx="438" cy="439" rx="25" ry="6"/>
      <ellipse cx="59" cy="449" rx="31" ry="5"/><ellipse cx="468" cy="449" rx="31" ry="5"/>
    </g>

    <!-- sketch construction marks -->
    <g stroke="#777" stroke-width=".65" opacity=".45">
      <path d="M38 216h28M37 221h28M446 196h27M446 201h27"/>
      <path d="M40 284h20M455 277h20M47 306h18M462 305h18"/>
      <path d="M175 73l-21 14M342 65l20 15"/>
    </g>

    <!-- title-like architectural annotation -->
    <g fill="#444" stroke="none" font-family="Georgia, serif" font-style="italic">
      <text x="62" y="476" font-size="9" letter-spacing="1.2">RESIDENCE — FRONT ELEVATION</text>
      <text x="408" y="476" font-size="8" letter-spacing="1">SCALE 1:50</text>
    </g>
  `;
  stage.appendChild(svg);
}