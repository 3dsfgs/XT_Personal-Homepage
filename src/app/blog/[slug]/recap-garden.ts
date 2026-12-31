// A continuous garden path runs through the panels. Keep the foreground
// gestures separate from the moving strip so that the horizon stays still.
const paper = 'viewBox="0 0 840 267" role="img" stroke="#435a52" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" fill="none"';

const courtyard = `<g id="recap-courtyard" stroke="#7c9484" stroke-width="1.35">
  <path d="M0 107Q116 112 239 107T547 108Q676 112 840 107M0 115Q149 119 242 115T537 116Q688 119 840 115M0 195C235 190 504 200 840 195"/>
  <path d="M55 178h42m180-18h68m-9 1v12m-76 11h34m73-4h33m137-45h71m-5 5v12m82 26h97m-43-9h28m-6 0v-8"/>
  <path d="M0 221Q147 215 376 220T840 221M24 229h58m107-1q91-4 151 0m82 7h34m54-9h88m124 5q31 2 78 0" opacity=".86"/>
</g>`;

const afternoon = `<svg ${paper} aria-label="在院子里躺着喝茶、晒太阳，然后蹲下种花">
  <defs>${courtyard}</defs>
  <use href="#recap-courtyard"/>
  <g stroke="#839985" stroke-width="1.65">
    <path d="M42 187Q49 85 20 63M46 141Q59 111 81 87m-44 30L22 96"/>
    <path d="M2 78Q20 84 35 69Q54 88 79 66Q105 76 113 56C128 30 97 19 80 23Q62 3 32 22Q16 18 2 26" fill="#dfe9d9"/>
    <path d="M40 58Q19 55 22 40Q38 43 40 58M61 44Q72 28 84 34Q81 45 61 44M68 60Q51 61 51 47Q69 49 68 60" fill="#8faa96" stroke="none"/>
    <path d="M18 196Q8 176 25 174Q33 155 49 167Q54 155 73 164Q84 167 86 185L112 193" fill="#e6ecde"/>
    <path d="M442 145Q495 111 430 60M471 163Q450 124 494 88m-34 15-3-37M470 90q-16-26 19-36" stroke-width="2.35"/>
    <path d="M395 81Q376 59 404 46Q393 21 430 24Q450 5 483 28Q512 22 516 48C548 66 522 96 497 87Q490 102 467 97M398 85Q408 93 424 85" fill="#e0e8da"/>
    <path d="M425 56q2-12 17-11m40 27q17 1 16-14m-50 17q16-2 17-13" stroke-width="1.35"/>
    <path d="M468 71q-5-11-17-11 0 12 17 11m-4-18q14 1 20-12-19 0-20 12m-15 29q-6-16-20-13 0 13 20 13" fill="#97af98" stroke="none"/>
    <path d="M398 192q9-21 25-13 4-20 19-9 5-30 28-17 11-10 22 5 23-5 33 23m-81 6 5-11m22 0q3-11 16-8" fill="#e0e9d9"/>
    <path d="M224 60a24 24 0 1 1 48 1 24 24 0 1 1-48-1" fill="#eddbb8" stroke="none"/>
    <path d="M211 44l-16-8m19 38-13 6m28-51-4-10m46 12 9-11m5 30 19-6m-28 40 8 11" stroke="#be9964" stroke-width="1.8"/>
  </g>
  <g data-ink="relax">
    <path d="M92 218l151-73m-106 11 109 64m-68-49 23 8m-95 33-2 6" stroke="#7b876f" stroke-width="2.8"/>
    <path d="M64 81Q76 71 85 99L131 169Q193 161 243 144L250 154Q213 177 127 183L66 92Z" fill="#e8dcc3"/>
    <path d="M102 142l-1 26h57" stroke="#947d58" stroke-width="1.7"/>
    <g class="garden-rest">
      <path d="M139 143Q183 135 219 135Q249 133 261 158L281 200L262 209L233 166L179 174L147 168" fill="#c7dace"/>
      <path d="M266 203L265 213Q290 215 306 210Q306 202 281 200" fill="#f9f7ed"/>
      <path d="M106 108l7 27 27-11-10-23" fill="#fbf8ee"/>
      <use href="#recap-profile" transform="translate(114 95) rotate(-28) scale(.85)" color="#ddc3b3"/>
      <path pathLength="1" d="M107 122Q120 128 138 109Q165 112 188 165Q164 177 130 165Q103 143 107 122Z" fill="#fcf8ee"/>
      <path d="M111 130q24 1 32-17m-10 44 10 7" stroke-width="1.45"/>
      <path d="M119 138Q133 163 154 156L193 141Q205 150 212 140Q211 132 195 131L150 139L139 127" fill="#fbf8ee"/>
      <path d="M115 135q2 11 12 17l22-17-10-13m-15 26 20-16" fill="#edf0e6" stroke-width="1.87"/>
      <path d="M193 132l3 10m-9-10 3 10m70 50 14-6" stroke-width="1.43"/>
    </g>
    <g transform="translate(19 0)">
      <path d="M302 155l-5 64m80-65 5 65m-86-69q41-5 87 0v9q-38 3-87-1Z" fill="#f4eddd"/>
      <path d="M318 123q-9 8-2 22 19 7 32 0 6-14-4-21-10-9-26-1Z" fill="#d7e4d8"/>
      <path d="M314 138q-13-2-13-14l5-1 9 7m35-1q16-8 13 4-1 8-13 8m-33-17h28m-17-6v-4h6v4m30 19q6-4 14 0l-2 10q-4 3-10 0Z" stroke-width="1.82"/>
      <path d="M329 106c-11-12 10-15 0-26m13 20c-3-9 7-10 4-17" stroke="#ad946e" class="garden-steam" stroke-width="1.6"/>
    </g>
  </g>
  <g data-ink="plant">
    <path d="M529 193q-19 4-24 19l39-1 14-17m21 4-2 16 42 1q-1-12-23-16" fill="#f8f6ed"/>
    <path d="M522 166Q504 195 537 197L566 191L540 210L528 202L552 176L593 148L609 165" fill="#c9dacd"/>
    <path d="M576 117l-13 8 35 20 18-32" fill="#fbf8ee"/>
    <use href="#recap-profile" transform="translate(606 96) rotate(19) scale(.94)" color="#e1c6b6"/>
    <path pathLength="1" d="M580 109Q592 130 609 134Q608 163 583 179L515 172Q531 119 580 109Z" fill="#fbf8ee"/>
    <path d="M524 161l33-32-2 37" stroke="none" fill="url(#recap-stipple)"/>
    <path d="M531 173C550 147 575 140 590 156Q602 163 598 177L596 202Q581 205 570 201L573 176Q552 200 526 190" fill="#e0ebdf"/>
    <path d="M575 196l19 1m-22-80q6 21 34 24" stroke-width="1.52"/>
    <g class="garden-tend">
      <path d="M572 147L583 171Q587 178 598 180L642 197Q652 208 665 201Q658 189 645 186L596 163L589 139" fill="#fbf8ee"/>
      <path d="M555 134Q560 151 568 159L594 145L586 130" fill="#edf0e6"/>
      <path d="M566 154l24-12m45 39-4 10m9-8-4 10" stroke-width="1.46"/>
    </g>
    <path d="M610 215q2-10 19-9 8-9 27-3 31-11 51-3t54-3q32 4 34 13" fill="#e6e2cd" stroke="#88997d" stroke-width="1.64"/>
    <g class="garden-flowers" stroke="#718d79" stroke-width="1.84">
      <path d="M671 205Q672 176 660 159m56 41q4-40 18-55m19 55 14-34m-72 32-4-22"/>
      <path d="M668 191q-21-2-26-18 22 1 26 18m8-11q1-16 13-19-1 13-13 19m39 10q-12-3-13-26 14 9 13 26m18-19q9-16 24-14-9 12-24 14m12 18q11 0 18-10-12 0-18 10" fill="#adbf9e"/>
      <path d="M654 161q-15-5-8-12-3-9 9-6 5-10 11 0 13-1 9 10-4 11-21 8ZM728 148q-14-4-11-15-1-10 11-6 7-10 13-1 12-5 10 8 2 11-23 14Z" fill="#dfb4a2"/>
      <path d="M768 171q-14-10-4-15 4-9 10 0 10-2 7 6-3 7-13 9ZM693 178q-13-9-3-15 7-3 10 4 1 7-7 11Z" fill="#e9ce9d"/>
    </g>
  </g>
</svg>`;

const company = `<svg ${paper} aria-label="和朋友见面，在树下坐着听歌">
  <use href="#recap-courtyard"/>
  <g stroke="#789383" stroke-width="1.65">
    <path d="M37 188Q37 125 19 86M41 172Q48 129 69 116m-6 10 2-27m-41 3-10-13M385 190Q381 118 403 88M389 157Q376 108 354 95m37 23 3-34"/>
    <path d="M22 96Q9 98 8 85q21 1 14 11m45 15q-4-19 10-22 4 17-10 22m307 1q-18 1-21-14 17 4 21 14m20-11q14-4 17-23-19 1-17 23m-16 24q-15 3-28-11 18-4 28 11" fill="#b6c9b2"/>
    <path d="M0 184Q8 167 26 175Q39 150 60 166Q71 159 82 172L94 190M337 190Q343 169 362 176Q372 152 389 164Q406 146 417 171Q434 165 446 194" fill="#e6ecde"/>
    <path d="M526 195Q540 139 496 68m20 57q-28-17-30-45m51 104q-2-76 36-101m-29 30 4-44" stroke-width="2.6"/>
    <path d="M434 85Q415 72 439 58Q437 30 481 35C499 7 536 7 555 26Q576 13 591 37C626 42 621 77 596 86Q579 99 554 94M437 91Q451 104 482 92" fill="#dce8d9"/>
    <path d="M487 47q-24 5-20 19m74-27q16-8 26 6m8 32q10-1 16-13"/>
    <path d="M516 52q0-20 17-21-1 14-17 21m-14 25q-23-1-24-19 18 5 24 19m29-5q1-12 21-18-4 15-21 18" fill="#9cb29c" stroke="none"/>
    <path d="M753 183l75-6m-28-1 5-23m-30 20 4-15" stroke-width="1.23"/>
  </g>
  <g>
    <path d="M107 119L99 165L107 210L125 208L124 168L143 153L150 211L171 210L169 129" fill="#d1ded3"/>
    <path d="M107 207l-3 10q15 4 39 0-1-7-18-11m27 3-2 10q21 2 41-1-1-8-21-11" fill="#faf7ee"/>
    <path d="M120 72l-2 18 28 4V69" fill="#fbf8ee"/>
    <use href="#recap-profile" transform="translate(135 57) rotate(-8) scale(.84)" color="#e2c4b6"/>
    <path d="M118 79Q132 89 148 84Q176 97 173 145Q140 151 92 138Q93 84 118 79Z" fill="#fcf8ee"/>
    <path d="M108 82q11 14 39 9M100 204l24-3m29-1 16-1" stroke-width="1.5"/>
    <g class="garden-wave">
      <path d="M124 112Q135 143 154 137Q173 132 192 86Q210 75 204 56Q200 48 196 58L193 66Q195 49 190 49Q184 47 183 71Q173 60 171 68L177 85L151 114L140 96" fill="#fbf8ee"/>
      <path d="M116 101Q115 116 127 125L150 108Q147 99 135 95" fill="#eff1e7"/>
      <path d="M123 120l23-17m27-14 15 7m10-37-3 15" stroke-width="1.45"/>
    </g>
    <path d="M261 130L249 165L236 203L256 209L281 159L296 173L295 210L315 210L321 167L311 129" fill="#e8ede4"/>
    <path d="M238 202q-20 1-24 10l41 5 1-10m40 1q-16 2-21 10 18 3 42 0l-2-10" fill="#fbf8ee"/>
    <path d="M280 75L275 93L250 84L256 56" fill="#fbf8ee"/>
    <use href="#recap-friend" transform="translate(263 44) scale(-.86 .86)"/>
    <path d="M250 74Q266 82 282 70C303 68 318 103 324 141Q285 155 239 141Q231 102 250 74Z" fill="#e0e9dc"/>
    <path d="M258 126l24 1m-23 8h20m35 1-4-9m-70 69 17 6m39 0h18" stroke-width="1.5"/>
    <path d="M290 97L275 115Q270 123 253 117L210 85L205 59Q207 50 213 57L218 71Q223 54 227 64L226 81L266 97L271 87" fill="#fbf8ee"/>
    <path d="M270 81L256 96L283 114L297 95" fill="#e0e9dc"/>
    <path d="M260 92l26 17m-54-24-10 10m-5-23 3 9" stroke-width="1.48"/>
  </g>
  <g>
    <path d="M484 220l6-54 156-1 6 56m-178-55q77-6 186-3v11l-187 2Z" stroke="#769186" fill="#e1e5d6"/>
    <path d="M562 148C543 171 587 175 620 164L643 158L666 203L691 197L670 144Q663 121 642 127L600 134" fill="#c4d6cb"/>
    <path d="M564 140Q564 171 600 167L628 164Q627 184 643 208L662 204L649 150C647 128 637 130 601 135" fill="#e7ebe1"/>
    <path d="M644 207l1 10q25 4 41 0-6-10-24-14m8-3 6 9q19-2 38-8-1-9-25-6" fill="#fbf8ee"/>
    <path d="M559 93L563 107L592 100L586 79" fill="#fbf8ee"/>
    <g class="garden-listen">
      <use href="#recap-profile" transform="translate(569 75) rotate(-9) scale(.85)" color="#e0c5b5"/>
      <path d="M545 78C536 33 585 29 592 57" stroke-width="2.9"/>
      <path d="M551 71q15-9 15 8t-14 8q-7-6-1-16Z" fill="#98b4a4"/>
    </g>
    <path d="M553 101Q571 105 589 93Q609 103 623 144Q597 164 551 164Q535 115 553 101Z" fill="#fbf8ee"/>
    <path d="M552 118Q563 156 584 149L623 140Q640 143 638 135Q635 125 619 128L583 132L570 110" fill="#fbf8ee"/>
    <path d="M551 112l-2 20 25-7-5-15" fill="#eaeee3"/>
    <path d="M556 89Q551 106 566 112M569 121q8 12 16 13m55 62 19-3" stroke-width="1.45"/>
    <path class="garden-notes" stroke="#ae8e61" d="M635 83q-10-5-12 3-1 7 12 2V62l23-5v22q-13-5-13 4 3 5 13 0v-20l-23 6m50 32q-8-3-9 5 1 6 10 0V86l9 3"/>
    <path d="M722 215l1-47q19-2 34 1l1 46Zm3-36h31m-25 14a9 9 0 1 0 18 3 9 9 0 0 0-18-3Z" fill="#dce5d8"/>
  </g>
</svg>`;

const gathering = `<svg ${paper} aria-label="串灯下和朋友们坐在一张桌上吃饭、碰杯">
  <use href="#recap-courtyard"/>
  <g stroke="#9e8866" stroke-width="1.55">
    <path d="M16 192l8-173Q208 50 436 43T804 16L817 192M21 16l-7 3m790-6 8 4"/>
    <path d="M102 30v14m126-5v10m132-6v10m124-11v9m120-13v12m118-22v12"/>
    <path class="garden-bulbs" d="M102 44q-17 16 0 16t0-16ZM228 49q-14 14 0 14t0-14ZM360 53q-13 13 0 13t0-13ZM484 51q-15 15 0 15t0-15ZM604 50q-15 14 0 14t0-14ZM722 40q-15 17 0 17t0-17Z" fill="#f1d69d"/>
  </g>
  <g stroke="#779383" stroke-width="1.8">
    <path d="M26 193q0-24 26-21 7-24 32-14 12-10 23 2 13-3 19 13m599 18q1-22 18-20 4-22 21-9 11-7 27 7 14-2 19 23" fill="#d8e4d5"/>
    <path d="M52 171l-1-33m-6 8q-14-8-5-22 14 11 5 22m10-4q3-15 17-18 1 13-17 18m704 12q-3-12-25-18-1 18 25 18m13-5q3-23 23-19-5 17-23 19" fill="#b4c8b1"/>
  </g>
  <g stroke-width="1.98">
    <path d="M290 156Q289 130 311 117L314 97H336L340 119Q368 131 360 156" fill="#d5e2d6"/>
    <use href="#recap-profile" transform="translate(325 94) rotate(5) scale(.76)" color="#c6d7cb"/>
    <path d="M304 121q18 16 39 3m-38 12 1 20" stroke-width="1.53"/>
    <path d="M465 158Q459 124 486 116L489 94H516L518 115Q544 124 547 161" fill="#f9f4e8"/>
    <use href="#recap-friend" transform="translate(500 92) rotate(-7) scale(-.75 .75)"/>
    <path d="M484 124q16 11 38-6M526 137l2 21" stroke-width="1.53"/>
    <g class="garden-cheers-left">
      <path d="M332 134Q341 156 361 153L394 132Q405 131 407 118L397 108L386 120L359 133L346 123" fill="#fbf8ee"/>
      <path d="M388 105q11-4 23-1l-3 22-16 1Z" fill="#edd6a9"/>
      <path d="M348 125l-15 11m55-30 22-1m-22 14 8-1" stroke-width="1.5"/>
    </g>
    <g class="garden-cheers-right">
      <path d="M497 130Q497 156 468 149L442 128Q429 126 431 115L439 111L449 118L475 132L480 124" fill="#fbf8ee"/>
      <path d="M425 102q12-4 23 1l-3 20-16 2Z" fill="#edd6a9"/>
      <path d="M478 126l16 10m-68-32 21 1m0 11-7-1" stroke-width="1.49"/>
    </g>
  </g>
  <g>
    <path d="M242 178l-16 48m348-48 16 48M157 174L229 147H596L664 174L659 185Q378 192 162 184Z" fill="#efe4d0"/>
    <path d="M158 174Q425 181 664 174M235 153h41m150 14q28 14 56-2-21-8-56 2m-161-4q26 16 58 1-35-8-58-1m224 0q32-15 73-2-11 17-73 2Z" fill="#fbf9ee" stroke-width="1.6"/>
    <path d="M341 159q5-11 21-10 6-12 18-4 15-9 27 6l10 9q-33 13-76-1Z" fill="#e3c298"/>
    <path d="M332 158q53 9 91 0-9 18-91 0Zm179-6q7-13 17-10 4-12 17 2 9 1 10 10-26 8-44-2Z" fill="#d7e4cd" stroke-width="1.75"/>
    <path d="M366 136c-5-8 7-10 1-16m10 14q6-6 2-12" stroke="#b3966b" stroke-width="1.54"/>
  </g>
  <g>
    <path d="M117 218l-11-94q2-9 10-4l21 63 73 2 6 39m-97-33h89m506 25 10-94q-2-10-10-2l-19 64-70 2-7 36m8-30h79" stroke-width="1.72" stroke="#748b7e"/>
    <path d="M158 164Q142 192 164 193L231 192L246 214L265 204L254 177L205 165M680 166Q691 192 659 193L602 190L579 213L565 203L583 173L625 166" fill="#d8e3d7"/>
    <path d="M246 212l1 8q21 2 40-3-1-8-22-12m306 4q-21 1-22 10l33 1 2-10" fill="#faf7ef"/>
    <path d="M183 101L180 121L209 124L208 101M646 99L650 127L621 124L621 100" fill="#fbf8ee"/>
    <use href="#recap-profile" transform="translate(196 88) rotate(4) scale(.95)" color="#e3c5b6"/>
    <use href="#recap-profile" transform="translate(631 87) rotate(-6) scale(-.94 .94)" color="#b7cec3"/>
    <path d="M178 109Q198 124 211 115L226 175Q198 185 147 174Q145 125 178 109Z" fill="#fbf8ee"/>
    <path d="M650 108Q641 116 621 113L607 175Q652 185 685 171Q683 126 650 108Z" fill="#dfe8d9"/>
    <path d="M164 118q11 13 42 9m423-5q20 3 28-7" stroke-width="1.6"/>
    <g class="garden-taste">
      <path d="M172 145Q183 179 212 169L264 142Q288 146 280 125L259 124L206 145L196 134" fill="#fbf8ee"/>
      <path d="M253 113l60 45m-67-33 64 35" stroke-width="1.95"/>
      <path d="M264 130l10-4q9 0 6 9l-6 6" fill="#fbf8ee"/>
    </g>
    <path d="M162 140Q162 151 178 160L206 141L193 127" fill="#e6e9de"/>
    <path d="M652 134Q650 176 626 170L575 163Q565 165 561 158Q560 149 577 149L621 146L627 134" fill="#fbf8ee"/>
    <path d="M656 124L663 151L623 144L632 128" fill="#e8efe0"/>
    <path d="M175 155l26-18m387 13-1 14m40-25 34 6" stroke-width="1.45"/>
  </g>
</svg>`;

const drive = `<svg ${paper} aria-label="院门敞开，三个人开车去兜风" class="garden-drive">
<defs>
 <linearGradient id="recap-garden-hillfade" x1="0" x2="1" y1="0" y2="0"><stop stop-color="#90a58f" stop-opacity=".02"/><stop offset=".64" stop-color="#90a58f" stop-opacity=".16"/><stop offset="1" stop-color="#90a58f" stop-opacity=".02"/></linearGradient>
 <linearGradient id="recap-garden-paint" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fcf9f0"/><stop offset="1" stop-color="#d9e6de"/></linearGradient>
 <g id="recap-garden-wheel" stroke-width="2.3"><path d="M-24 0C-24-33 24-32 24 0S-24 33-24 0Z" fill="#7f9387"/><path d="M-16 0C-16-21 16-21 16 0S-16 21-16 0Z" fill="#f5f4eb" stroke-width="1.75"/><path d="M-5 0C-5-7 5-7 5 0S-5 7-5 0Z" fill="#93aaa0" stroke-width="1.4"/><path d="M0-11v2m10 7-2 .5m-2 9L5 6m-13 2 1-1m-3-10 2 1" stroke-width="1.45"/></g>
</defs>
<g stroke="#7c9587" stroke-width="1.5">
 <path d="M238 145C297 146 341 101 416 134Q479 154 566 114T690 107Q763 135 818 124" opacity=".8"/>
 <path d="M341 149Q495 101 583 119c39 9 86-27 109-27 48 0 67 25 118 30v27Z" fill="url(#recap-garden-hillfade)" stroke="none"/>
 <path d="M608 130q41 0 82-18c37-15 55-7 80 1m-56 34 89-1m-47 6h31M320 80q9-5 17 0 5-9 18-10m-281 126q66-2 115 0m107 4h76m358 5q18 2 65 1" opacity=".76"/>
 <path d="M657 72q14-9 27-1 7-6 23-3 23 4 31-2m-85 11h30" stroke="#ae9671" stroke-width="1.3"/>
</g>
<g data-ink="gate" stroke="#687f73" stroke-width="1.8">
 <path d="M0 115q80-5 201-3l4 84-205-1M0 107q83-2 200-3M41 178h157m-143 8h21m81 2h24M177 197l-12 17m32-17-5 17m18-18-2 16" stroke-width="1.38"/>
 <path d="M164 185l1-96h23l-1 96m-26-96V81q13-2 30 0v8Zm7-8v-6q8-3 15 0v5m-16 16h18m-18 76h18m89 14-1-97h19v98m-24-96v-9l27-1v9zm8-9v-8h13v6"/>
 <path d="M191 96l33 17v87l-33-17zm8 11 19 10v56l-19-8zM271 95l-19 17v84l18-13m-14-64 9-8-.5 54-9 8" fill="#f6f3ea"/>
 <path d="M139 165q-7-58-26-80m15 30-1-33m9 48q0-14 12-33m-5 78q-6-42 12-59" stroke-width="2.4"/>
 <g class="garden-tree">
  <path d="M71 119q-17-14-2-29-4-15 16-18-2-19 19-21c11-20 35-19 43-5 20-5 29 11 25 22q20 13 6 24-20 3-29 16m-46 3q-14 5-19-2M98 81q2-13 15-12m30-7q11-2 13 11" fill="#e3e9db" stroke-width="1.65"/>
  <path d="M116 106q-14-2-16-14 15 0 16 14m20-23q3-15 14-11-6 13-14 11m-9 5q1-13-9-17 0 11 9 17" fill="#9fb39e" stroke="none"/>
 </g>
 <path d="M48 188q8-18 24-12 6-15 16-8 17-24 33 0 11-16 22-2 21-7 27 21m-97-4q7-7 15-1m17-3 4-10m179 16q6-22 16-13 9-13 21-3 13-4 19 6" fill="#e9ebe0"/>
 <path d="M299 191q25-4 68 .6m-212 26q100-6 200-1m-281 5h37m201 4h49m-221 3h11" stroke-width="1.35"/>
</g>
<g data-ink="road"><path stroke="#84998c" d="M0 221Q83 222 184 220c172-10 374 6 622-1m-444 9 343 1m-307 7 71 .4m247-5h55" stroke-width="1.3"/></g>
<g class="garden-car">
 <path d="M417 218q122-9 276-1-51 8-276 1" stroke="none" fill="#768e84" opacity=".25"/>
 <g class="garden-speed" stroke="#b99a71" stroke-width="1.75">
  <path d="M339 169h53m-79-14h69m-30-18h44m-95 49q30-1 72 0"/>
 </g>
 <g class="garden-car-body">
  <path d="M399 177L409 130q4-11 15-16l31-24q8-7 19-7c31-2 119-3 133 1 12 3 33 25 58 49l42 8q22 4 24 18l4 22-32 16-277 1Z" fill="url(#recap-garden-paint)" stroke-width="2.45"/>
  <path d="M424 129l34-31q6-6 17-6l118-.5q16 0 24 10l32 31Z" fill="#fdfaf2"/>
  <path d="M440 126l17-17 2 19m147-35 29 39m-101-40 .5 37m8-37 1 37" stroke-width="1.65"/>
  <g stroke-width="1.8">
   <path d="M465 129q1-10 9-12-5-14 4-19c9-4 16 2 16 11l4 4-4 1q1 7-7 7l11 8" fill="#f8f6ed"/>
   <path d="M473 117q-9-11 3-19 9-7 19 6l-9 0-1 7-5-4-4 10" fill="#bdd0c4"/>
   <path d="M490 109h1m-2 7 4 1m-24 5 5 3" stroke-width="1.25"/>
   <path d="M499 129q1-6 8-10-9-16 4-21 14-4 14 11l4 5-4 1q-1 6-7 6l4 9" fill="#f9f6ea"/>
   <path d="M506 118q-9-6-4-15 5-11 16-5l6 5-10 2-3 7-4-2 1 7" fill="#d4ddcd"/>
   <path d="M520 109h1m0 7 2-.5" stroke-width="1.16"/>
  </g>
  <g stroke-width="1.85">
   <path d="M548 130q1-7 13-11-6-15 3-20 15-8 21 9l4 5-4 1q0 8-8 8l6 8" fill="#f8f5ec"/>
   <path d="M561 120q-10-6-7-17l-4 2c5-6 8-9 14-9l-3-2c16-3 23 5 24 11l-8-3-2 6-6-3-2 8-4-1 1 6" fill="#e3c5b6"/>
   <path d="M561 120l14 10m5-20h1m-1 7 4-.5m-3 8q14 6 20-4 6-5 10 4m-9-7 11 14" stroke-width="1.55"/>
  </g>
  <path d="M408 135q248 6 273 3m-225 2q45-1 157 3m-77-9-.5 44m-126-15q42-5 65 14m45 4h102q2-25 9-42M479 145l15 .2m57 .7h15" stroke-width="1.4"/>
  <path d="M410 152q-13 0-11 12h23q-1-11-12-12Z" fill="#c3907b" stroke-width="1.6"/>
  <path d="M709 149q18 3 21 13l-19-1q-9-7-2-12Z" fill="#e8cda1"/>
  <path d="M401 176q-9-1-8 7t9 9l31 1c1-42 64-44 68 1h125c1-41 62-44 66 2h37q12-1 10-14-1-5-12-4l-27-.3" fill="#e0eae0"/>
  <path d="M502 187h123m71 0 24 1m-113-51q0-15 16-11l2 9-14 1" stroke-width="1.9"/>
  <path d="M426 118l-13 9m24-11-17 12m167-29 6 6m4-7 10 10" stroke="#8fa899" stroke-width="1.3"/>
 </g>
 <g transform="translate(467 194)"><use class="garden-tyre" href="#recap-garden-wheel"/></g>
 <g transform="translate(659 194)"><use class="garden-tyre" href="#recap-garden-wheel"/></g>
</g>
</svg>`;

export const recapGarden = `<div class="garden-pan">${afternoon}${company}${gathering}${drive}</div>`;
