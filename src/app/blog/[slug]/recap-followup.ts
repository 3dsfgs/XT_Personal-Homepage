const drawing = 'viewBox="0 0 740 366" role="img" fill="none" stroke="#40594f" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round"';

const dinner = `<svg ${drawing} class="recap-dinner" aria-label="两位朋友围坐吃北京烤鸭，一人夹菜，一人端着茶杯">
  <defs>
    <linearGradient id="recap-lamp" x2="0" y2="1">
      <stop stop-color="#e6bc72" stop-opacity=".24"/><stop offset="1" stop-color="#e6bc72" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g data-ink="room" stroke-width="1.55" stroke="#849486">
    <path d="M41 300Q110 297 186 300M552 300H705M71 307h33m161 18q100-2 204 0m132-19h63"/>
    <path d="M108 312l-9-136q-1-17 9-18 13-3 18 12l13 83 92 3-2 57m414 0 9-153q-1-15-13-13-11 0-14 14l-9 91-105 5v56"/>
    <path d="M112 258l118 2m284 0 124-3m-524-94 11 88m515-90-12 87" stroke-width="1.23"/>
    <path d="M339 56L241 204H496L398 56Z" stroke="none" fill="url(#recap-lamp)"/>
    <path d="M370 8v25m-37 23q7-24 37-24 26 0 36 24z" fill="#dce5da"/>
    <path d="M356 57q13 24 28 0" fill="#f2d595" stroke="#b89360"/>
    <path d="M344 71l-5 7m31-2v9m23-14 7 6" stroke="#bd9c6c"/>
  </g>
  <g data-ink="diners">
    <path d="M149 235Q137 258 174 257L243 255Q249 277 245 298L275 300L300 237M585 218Q601 250 568 256L501 254L493 298L465 297L448 227" fill="#d9e4d9"/>
    <path d="M244 299l-3 13q7 5 48 2t-12-14m213-1 3 13q-9 6-48 2t18-15" fill="#faf7ed"/>
    <path d="M190 115l-6 26 35 14 3-32m311-19 5 33-34 7-1-28" fill="#fbf8ee"/>
    <g class="recap-diner-lean">
      <use href="#recap-profile" transform="translate(210 104) rotate(5) scale(1.29)" color="#e3c5b6"/>
    </g>
    <path pathLength="1" d="M185 132Q210 150 222 141C241 156 249 198 236 236Q186 258 137 238C140 198 133 154 185 132Z" fill="#fbf8ee"/>
    <path d="M178 136q20 17 48 12m-75 73q14 12 41 9" stroke-width="1.6"/>
    <path d="M145 194q7 38 47 41l-48 2" fill="url(#recap-stipple)" stroke="none"/>
    <g class="recap-diner-nod">
      <use href="#recap-friend" transform="translate(516 94) rotate(-6) scale(-1.31 1.31)"/>
    </g>
    <path pathLength="1" d="M536 124C565 131 590 143 593 167L604 238Q552 258 498 235C486 204 485 161 500 136Q516 143 536 124Z" fill="#e1e9dc"/>
    <path d="M500 144q24 5 43-17m50 99-15 4m-70-75-5 24m23-33 2 14" stroke-width="1.55"/>
    <path d="M562 227q24-5 32-22l5 28-20 7" fill="url(#recap-stipple)" stroke="none"/>
  </g>
  <g data-ink="meal">
    <path d="M358 254l-4 56q-20 4-24 12h78q-4-9-24-12l-3-56" fill="#e5e3d6"/>
    <path d="M159 224C164 266 580 270 582 224L579 238C558 278 175 275 160 238Z" fill="#e9ddca"/>
    <path pathLength="1" d="M159 224C159 178 580 178 582 224C583 265 159 264 159 224Z" fill="#fcf9f0"/>
    <path d="M290 218c6 22 153 21 157-1-7-19-140-21-157 1Z" fill="#e6ede2" stroke-width="1.65"/>
    <path d="M305 218q7-12 22-14c13-25 61-24 79 1q14-6 24 9-51 19-125 4Z" fill="#dab58d"/>
    <path d="M318 217q8-14 22-15m-4 17q3-15 19-17m-6 18q6-18 24-17m-7 18q8-16 19-16m-4 16 13-13m-3-14q6-16 28-18l4 5-17 16-7 5" fill="#efcda6" stroke-width="1.8"/>
    <path d="M415 178q1-8 7-5l4-4q6-1 4 6 2 6-9 7" fill="#fcf5e0" stroke-width="1.7"/>
    <path d="M448 212c5-11 62-11 65 1-1 15-63 14-65-1Z" fill="#f1e3bd"/>
    <path d="M450 213q30 12 61 0m-61 5q28 11 60 0m-285 13q28 20 57-1-30-10-57 1m242 0q27 17 53-1-29-10-53 1" stroke-width="1.55"/>
    <path d="M233 232q20-6 39-1m204 1q18-6 34-1" stroke="#b99163" stroke-width="2"/>
    <path d="M196 211q10-4 23 0l-2 15q-10 4-18 0zm0 0q9 4 23 0m259 32 70-24m-62 25 64-22" stroke-width="1.75"/>
    <g class="recap-steam" stroke="#b39570" stroke-width="1.7">
      <path d="M365 174c-14-13 13-20 2-34m16 27c-3-11 9-11 4-23"/>
      <path d="M349 177q-6-4-1-12t1-15"/>
    </g>
  </g>
  <g data-ink="reach">
    <g class="recap-diner-cup">
      <path d="M567 182C565 221 541 212 527 202L454 164Q438 166 430 151Q431 144 437 142L456 145L537 178L540 161" fill="#fbf8ee"/>
      <path d="M428 134q14-5 35 0l-4 25q-14 5-27-2zm0 0q17 7 35 0" fill="#f8edd7"/>
      <path d="M457 144q-15 1-12 7l3 7q7 7 20 7" fill="#fbf8ee"/>
      <path d="M457 150l-9 2m10 3-8 2m27-3-6 17m10-15-6 16" stroke-width="1.45"/>
    </g>
    <path d="M563 145Q580 155 572 193L534 185Q536 149 547 148" fill="#e1e9dc"/>
    <path d="M536 179l35 8" stroke-width="1.5"/>
    <g class="recap-diner-sleeve">
      <path d="M165 183L174 224Q180 244 208 234L209 185" fill="#fbf8ee"/>
      <path d="M165 157Q145 168 159 205L212 193Q210 162 187 156" fill="#f1f0e4"/>
      <path d="M158 198l50-11" stroke-width="1.5"/>
    </g>
    <g class="recap-bite">
      <path d="M180 224C183 207 193 213 206 211L261 182Q272 174 283 181L290 191Q289 199 278 199L271 196C245 217 191 254 181 231" fill="#fbf8ee"/>
      <g class="recap-chopsticks">
        <path d="M244 164L337 207M242 176L336 210" stroke-width="2.65"/>
        <path d="M330 212q5-11 16-6l-6 9q-5 4-10-3Z" fill="#dbaa80" stroke-width="1.5"/>
      </g>
      <path d="M267 185q8-8 14-3l6 6q1 7-7 3l-4-3-5 6" fill="#fbf8ee"/>
      <path d="M252 188l9 14m-13-12 9 15" stroke-width="1.4"/>
    </g>
  </g>
</svg>`;

const pass = `<g id="recap-pass" stroke="#748e80" stroke-width="1.65">
  <path d="M17 183Q45 182 103 141T211 118C268 144 294 119 340 101Q402 79 468 106T590 95Q649 63 721 106L726 202H18" fill="#e1e8de" opacity=".68" stroke="none"/>
  <path d="M16 153C82 142 120 62 192 102S289 106 337 87C412 57 446 68 490 102M465 125C507 112 518 91 573 90Q612 92 642 76T715 77" opacity=".74"/>
  <path d="M12 218Q70 209 98 176Q137 131 211 133C318 146 333 74 413 134S518 156 583 139Q646 116 721 150" fill="#f0f1e8"/>
  <path d="M43 209Q75 200 101 167T158 136L160 107H190L192 136Q235 134 251 165C293 234 411 138 519 163Q584 175 683 131" fill="#e4e6d9"/>
  <path d="M56 208q40-34 54-48t48-16m31 0q52 2 68 45m-101-53h38m-34-28-3-8h8v4h7v-4h7v4h7v-4h7l-3 8m-21 26v-8q7-12 12 0v8m-16-20v3m9-3v3m10-3v3" stroke-width="1.32"/>
  <path d="M66 80q11-7 22 0 4-10 21-11m367-29q13-10 26-2 11-9 28-2 12 4 31-4M464 46h42" stroke="#b0956b"/>
  <path d="M535 169l62-29 6-50 49-1 19 8 3 55 52 19v56l-201 19Z" fill="#e3e5da" stroke="none"/>
  <path d="M534 168l63-28 6-50 49-1 19 8 4 56 47 17m-50-71-20-2-1 58M601 97h50m-24 55v-17c0-16 14-17 15 0v19m-32-44v8m15-8v8m15-8v8m23-6v7"/>
  <path d="M602 90l-2-10h10v4h7v-4h10v4h7v-5h10v5h8v-5l19 10v8l-19-8z" fill="#efeee3"/>
  <path d="M615 81l4-16h26l1 14m-38-13q14-4 20-15h7q6 11 20 15z" fill="#e3e7da"/>
  <path d="M597 141l8 1m-17 9-26 11m106-21 3 2m6 20 28 11" stroke-width="1.4"/>
</g>`;

// Two treads per stride. Each planted shoe stays fixed on its step while the
// opposite knee rises. The moving group advances by the same 84 × 28 units.
const climb = [
  "M-11 -99 Q-3 -79 9 -54 L4 -11 L20 -5 Q24 0 19 0 L-8 0 L-11 -51 Q-21 -72 -27 -96Z",
  "M-11 -99 Q22 -82 28 -65 L9 -31 L23 -24 Q27 -20 22 -18 L-6 -21 L7 -61 Q-16 -67 -27 -96Z",
  "M-11 -99 Q32 -91 53 -72 L48 -24 L62 -18 Q65 -14 60 -14 L34 -14 L33 -62 Q-5 -62 -27 -96Z",
  "M-11 -99 Q14 -87 31 -64 L26 -17 L42 -11 Q45 -7 40 -7 L13 -7 L12 -57 Q-13 -68 -27 -96Z",
];

function climber(leader: boolean) {
  const head = leader ? "recap-friend" : "recap-profile";
  const shirt = leader ? "#dce8de" : "#faf6ec";
  return `<g transform="translate(${leader ? "336 276" : "168 332"})">
    <g class="recap-hike">
      <path class="recap-boot recap-boot-back" d="${climb[2]}" fill="#b9cdbf"/>
      <path class="recap-boot" d="${climb[0]}" fill="#edf0e7"/>
      <g transform="rotate(${leader ? -4 : 7} -12 -86)">
        <g class="recap-hiker">
          <path d="M25-137Q47-116 48-109L68-129Q65-141 74-140Q82-138 79-126L54-92Q42-84 22-111" fill="#eff1e6"/>
          <path d="M18-163l-8 18 22 17 6-21" fill="#fbf8ef"/>
          <use href="#${head}" transform="translate(34 -163) rotate(${leader ? -8 : 7}) scale(.83)" color="#e3c5b6"/>
          <path d="M9-151Q17-142 36-138C50-115 17-107 13-73Q-7-68-38-85Q-17-142 9-151Z" fill="${shirt}"/>
          <path d="M1-147q12 11 29 14M-25-96l15 9m24 1 1-6" stroke-width="1.46"/>
          <g class="recap-hike-arm">
            <path d="M4-134Q-8-119-12-100L26-78L31-86 6-106 18-126" fill="${shirt}"/>
            <path d="M23-80l5-9m-33-18 4-2" stroke-width="1.6"/>
            <path d="M26-78q4 11 14 5 4-5-9-13" fill="#fbf8ee"/>
          </g>
          <path d="M5-150Q15-149 17-136M-5-122l-23 18-14-7q-2-37 26-40l18 4-9 24" fill="${leader ? "#ebe4d0" : "#ceded2"}"/>
          <path d="M-33-115l6-14 12 3m-25 16 15-25" stroke-width="1.5"/>
        </g>
      </g>
    </g>
  </g>`;
}

const wall = `<svg ${drawing} class="recap-wall" aria-label="两人背着小包，沿八达岭长城拾级而上"
  style="${climb.map((pose, index) => "--step-up-" + index + ":path('" + pose + "')").join(";")}">
  <defs>${pass}</defs>
  <use href="#recap-pass"/>
  <g stroke="#7e9383" stroke-width="1.7" fill="#f3f1e8">
    <path d="M20 279L54 268V254L80 245V258L99 252V238L126 229V243L146 236V222L173 213V227L192 221V207L220 197V211L241 204V190L267 181V196L284 190V176L311 167V180L330 175V161L357 152V166L380 158V144L408 135V149L427 143V131L450 124V137L469 130V118L492 111V123L509 117V105L533 98V109L550 104V91L570 85V96L595 87V216L130 358H22" fill="#e8e9dd"/>
    <path d="M10 322L586 129m-573 203 578-194m-488 189 118-39m210-72 46-15m98-27 72-20m-432 83v11m259-88v11m-355 93v13m130-58v12"/>
    <path d="M43 360h42v-14h42v-14h76v-14h42v-14h42v-14h42v-14h42v-14h42v-14h42v-14h42v-14h42v-14h42v-14h42v-14h42v-14h42v-14h50v54L209 362" fill="#faf7ee" stroke-width="2.3"/>
    <path d="M175 345l158-52m16-6 342-115m-407 176 395-132m-162 70 166-55" stroke-width="1.3"/>
  </g>
  ${climber(false)}
  ${climber(true)}
  <path d="M326 359l55-19v-20l45-14v20l28-10v-20l47-15v19l31-10v-20l44-14v20l35-11v-20l46-16v20l29-10v-20l37-13v153" fill="#e4e6d8" stroke="#7a8c7f" stroke-width="1.7"/>
  <path d="M444 349l255-85m-141 74 90-30m-113 11 13-4m78-10v-12m33-12h21" stroke="#859789" stroke-width="1.3"/>
</svg>`;

const photo = `<svg ${drawing} class="recap-photo" aria-label="在长城上搭着肩，拍一张合影">
  <use href="#recap-pass"/>
  <g stroke="#7e9084" stroke-width="1.7" fill="#e7ebdf">
    <path d="M24 274L27 191H69V211H121V189H175V210H225V191H285V209H467V191H543V210H589V190H649V210H683V189H719L718 276"/>
    <path d="M24 219Q325 215 719 219M49 247h70m40 0h45m326-1h179m-146 17h49m27-17v11M70 223v13m115 17v11" stroke-width="1.4"/>
  </g>
  <path d="M247 209Q225 215 223 185Q229 137 265 148L398 145Q470 128 502 164L518 207" fill="#dde8dc"/>
  <g data-ink="portrait">
    <path d="M272 179L278 138H321L329 181" fill="#faf6ed"/>
    <path d="M277 155Q293 184 326 155C390 162 384 223 384 307L221 306C217 216 220 166 277 155Z" fill="#faf7ee"/>
    <path d="M249 226l-4 74m81-120q-21 19-55-3m4-17q24 26 52-2m22 77 10 61" stroke-width="1.65"/>
    <path d="M252 245l23 57h-25M355 222q-21 57-42 78h44" fill="url(#recap-stipple)" stroke="none"/>
    <g transform="rotate(6 303 123)">
      <path d="M262 113C250 98 245 129 261 133C271 173 330 173 339 133C356 126 353 99 341 113C345 42 258 47 262 113Z" fill="#fbf8ee"/>
      <path d="M258 112Q239 98 248 77L240 81Q251 58 271 57L264 53Q283 46 298 52Q322 39 348 58L339 59Q354 67 354 96L346 111L338 120L335 96Q321 97 317 80L311 94Q292 92 288 78Q285 94 269 97L267 117Z" fill="#e3c5b6"/>
      <path d="M275 105q7-4 14-1m21-1q8-3 14 2m-48 9q5-5 10 0m27-1q6-5 11 2m-25 2-2 11 4 1m-11 9q11 12 25-1m-56-67 17-8" stroke-width="1.95"/>
      <path d="M267 129l7-2m-3 5 5-2m49-2 6-2m-4 6 4-1" stroke="#d09a7e" stroke-width="1.55"/>
    </g>
    <path d="M410 117l-5 36 53-2-3-34" fill="#fbf8ee"/>
    <path d="M399 134Q429 166 460 132Q499 137 514 179L537 305H369L361 188Q360 149 399 134Z" fill="#dae6d9"/>
    <path d="M398 135l33 23-27 18-17-36m73-7-29 25 21 17 18-38m-42 24 3 71m51-32 11 94m-50-92 24 2-1 22q-11 9-21-1z" stroke-width="1.6"/>
    <path d="M378 213q16 44 42 89h-47zM487 197q11 68 44 103h-35" fill="url(#recap-stipple)" stroke="none"/>
    <g transform="rotate(-8 421 106)">
      <path d="M384 85C368 80 367 108 386 110Q397 146 433 137Q461 131 464 107C479 106 481 83 464 84C459 16 386 18 384 85Z" fill="#fbf8ee"/>
      <path d="M384 100Q381 82 374 86Q361 75 369 52L363 54Q369 37 386 34L380 29Q391 24 411 28C419 18 453 23 461 35Q477 44 472 70L464 90L458 72Q442 70 437 56Q432 63 405 61L409 56Q392 62 389 71Z" fill="#bdd1c3"/>
      <path d="M387 87l-7-1m12-9q9-4 19-1m24 0q10-4 16 0m-31 10h8m-40 1q19-7 31 0-1 19-15 18-15 0-16-18Zm40 0q15-8 31-2-1 19-16 19-14 0-15-17Z" stroke-width="1.85"/>
      <path d="M397 92q6-5 12 0m29-1q5-6 11 0m-25 6 2 7-4 2m-10 10q12 12 24-1m-44-77 14-4" stroke-width="1.95"/>
    </g>
    <path d="M373 145Q356 142 335 146L338 158L360 169L365 215" fill="#dae6d9"/>
    <path d="M264 150Q242 140 228 150Q215 164 221 179Q225 183 228 177L231 166Q227 186 235 179L242 166Q236 185 245 177L253 163Q274 162 264 150Z" fill="#fbf8ee"/>
  </g>
  <path d="M127 306Q363 311 611 306m-482 7h94m349 3h31" stroke-width="1.5" stroke="#7b9483"/>
  <path d="M65 66V27H109M625 27H670V66M65 299V338H110M626 338H670V299" stroke="#b4976c" stroke-width="2"/>
  <path class="recap-shutter" d="M60 20H675V343H60Z" fill="#fffdf6" stroke="none" opacity="0"/>
</svg>`;

export const recapFriends = dinner + wall + photo;

export const recapTalk = `<svg ${drawing} class="recap-talk" aria-label="在台上握紧话筒，慢慢放松下来，抬手讲解">
  <g data-ink="stage" stroke="#7f9283" stroke-width="1.7">
    <path pathLength="1" d="M68 247V38H648V243H69" fill="#eaece2"/>
    <path d="M60 31H656V39H60ZM56 246H661m-625 73 634-2m-553 11h130m222-199 85-1m-132 5h93m-7-56 71 1m-78 5h40" fill="#f5f3e8"/>
    <path d="M405 207Q458 206 482 186T533 176T627 156V217H404" fill="#dce5db" stroke="none"/>
    <path d="M433 206q20-2 58-18t74-10q33 4 59-2m-55 18h37" stroke="#99aa99"/>
    <path d="M502 174a29 29 0 0 1 58-1" fill="#e9d5b3" stroke="none"/>
  </g>
  <g data-ink="speaker">
    <path d="M209 180Q206 209 214 239L205 302L235 305L253 212L268 244L279 296L309 293L302 229Q298 206 285 175" fill="#d3e1d5"/>
    <path d="M217 297q-5 6-7 16 6 4 50 1 3-8-24-14m48-6-1 15q33 4 50 0 8-7-25-16" fill="#faf8ee"/>
    <path d="M235 303l5 6m61-12 6 7m-95-17 22 3m49-7 21-2m-71-69 18-8" stroke-width="1.5"/>
    <g class="recap-speaker">
      <path d="M240 87l-9 25 36 5 1-25" fill="#fbf8ee"/>
      <use href="#recap-profile-awake" transform="translate(257 73) rotate(-4) scale(1.09)" color="#ddc4b5"/>
      <path pathLength="1" d="M232 100Q246 116 268 106C286 120 292 146 293 191Q243 199 201 188C200 145 204 111 232 100Z" fill="#fbf8ee"/>
      <path d="M228 105Q248 126 270 112M223 111l32 55 17-51m-30 47 24-3 3 23-23 3Z" stroke-width="1.55"/>
      <path d="M244 163l20-2 1 6-19 2Z" fill="#a1b7a6" stroke="none"/>
      <path d="M205 146q16 35 36 44l-35-3Z" fill="url(#recap-stipple)" stroke="none"/>
      <path d="M275 128Q278 148 291 150L296 121 311 128Q313 175 296 176L281 173" fill="#e8ede2"/>
      <path d="M297 99l12 43 8-3-11-43" fill="#718a80"/>
      <path d="M292 95q-4-12 7-13 11-1 10 10-1 12-15 7Z" fill="#8fa799"/>
      <path d="M297 128Q289 118 298 111L308 109Q314 109 310 115Q317 120 310 128L301 133" fill="#fbf8ee"/>
      <path d="M298 117l12-3m-9 9 10-4" stroke-width="1.42"/>
      <path d="M219 133Q209 143 215 170L250 178L252 155L238 145" fill="#fbf8ee"/>
      <path d="M218 117C205 121 201 143 207 158L240 150Q239 121 230 120" fill="#e6ede3"/>
      <path d="M207 152l32-7" stroke-width="1.48"/>
      <g class="recap-explain">
        <path d="M219 163Q223 181 241 180L302 180Q320 184 331 166Q334 160 325 165L317 169L309 168Q321 158 313 157L297 164L237 160" fill="#fbf8ee"/>
        <path d="M291 164v15m4-15v15m22-10 10-3" stroke-width="1.45"/>
      </g>
    </g>
  </g>
  <g data-ink="audience" stroke="#748d81" stroke-width="1.97" fill="#e4e9de">
    <path d="M482 337Q480 301 523 289L526 273Q505 264 512 239Q511 213 535 212Q563 205 573 238Q581 262 563 274L569 286Q613 299 604 337"/>
    <path d="M515 254Q504 238 514 220L521 221Q534 196 560 215Q579 222 576 241L567 270Q551 282 528 276L523 254Z" fill="#cbdbce"/>
    <path d="M348 350Q352 308 397 303L400 279Q378 253 389 232Q404 204 433 221Q461 227 457 258Q454 277 442 287L449 298Q494 304 502 349"/>
    <path d="M389 253Q378 233 397 220L393 218Q413 201 442 217C471 222 470 278 440 287L409 281L404 257Q397 247 395 263" fill="#c1d4c6"/>
    <path d="M556 350Q573 319 606 310L610 288Q585 257 611 233Q650 212 672 247Q682 277 654 304L666 318Q699 326 708 351"/>
    <path d="M601 264Q592 256 607 234L602 237Q618 210 653 225Q678 222 679 251Q686 278 659 302L625 297L617 277Q606 260 605 280" fill="#d0dbcc"/>
    <path d="M394 305q24 18 56-2m70-13q23 15 50-3m36 25q24 25 58 6m-266-90 9-4m210 17q4-5 12-5" stroke-width="1.6"/>
  </g>
</svg>`;
