// Grandpa is fast asleep in his armchair while his family freezes
// mid-surprise behind him: cake lit, balloons up, party hats on,
// everyone whispering and tiptoeing, nobody daring to wake him yet.
const rnd = (seed) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
const r = rnd(122402);
const confetti = (n) => Array.from({ length: n }, () => {
  const x = 40 + r() * 944, y = 40 + r() * 700, rot = Math.floor(r() * 360);
  const c = ["#e63946", "#f4a261", "#e9c46a", "#2a9d8f", "#6a7fd7", "#ef7d9b"][Math.floor(r() * 6)];
  return r() > 0.5
    ? `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="16" height="7" rx="3" fill="${c}" transform="rotate(${rot} ${x.toFixed(0)} ${y.toFixed(0)})"/>`
    : `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="6" fill="${c}"/>`;
}).join("");
const balloon = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
<path d="M0 62 q-14 60 8 118 q18 48-4 96" stroke="#8a7a68" stroke-width="3" fill="none"/>
<ellipse cx="0" cy="0" rx="52" ry="64" fill="${c}"/>
<ellipse cx="-18" cy="-24" rx="15" ry="24" fill="#ffffff" opacity="0.45"/>
<polygon points="-9,60 9,60 0,76" fill="${c}"/></g>`;
const partyHat = (x, y, c1, c2, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})">
<polygon points="-34,0 34,0 0,-88" fill="${c1}"/>
<path d="M-24-26 L24-26 M-15-52 L15-52" stroke="${c2}" stroke-width="9"/>
<circle cx="0" cy="-92" r="13" fill="${c2}"/></g>`;
const person = (o) => `<g>
<path d="M${o.x - 34} ${o.y + 150} l-14 118 M${o.x + 34} ${o.y + 150} l22 118" stroke="${o.pants}" stroke-width="34" stroke-linecap="round"/>
<ellipse cx="${o.x - 56}" cy="${o.y + 272}" rx="30" ry="13" fill="#3a2a22"/>
<ellipse cx="${o.x + 64}" cy="${o.y + 272}" rx="30" ry="13" fill="#3a2a22"/>
<path d="M${o.x - 58} ${o.y + 165} C${o.x - 62} ${o.y + 60} ${o.x - 40} ${o.y + 18} ${o.x} ${o.y + 14} C${o.x + 40} ${o.y + 18} ${o.x + 62} ${o.y + 60} ${o.x + 58} ${o.y + 165} Q${o.x} ${o.y + 185} ${o.x - 58} ${o.y + 165}Z" fill="${o.shirt}"/>
<circle cx="${o.x}" cy="${o.y - 38}" r="47" fill="${o.skin}"/>
<path d="M${o.x - 47} ${o.y - 42} a47 47 0 0 1 94 0 l0 -14 a47 40 0 0 0 -94 0Z" fill="${o.hair}"/>
${o.bun ? `<circle cx="${o.x}" cy="${o.y - 92}" r="20" fill="${o.hair}"/>` : ""}
<circle cx="${o.x - 17}" cy="${o.y - 36}" r="5.5" fill="#2b211b"/><circle cx="${o.x + 17}" cy="${o.y - 36}" r="5.5" fill="#2b211b"/>
<path d="M${o.x - 28} ${o.y - 52} q11-8 22-2 M${o.x + 6} ${o.y - 54} q11-6 22 2" stroke="#2b211b" stroke-width="5" fill="none" stroke-linecap="round"/>
<ellipse cx="${o.x - 30}" cy="${o.y - 14}" rx="11" ry="7" fill="#f2a65a" opacity="0.6"/>
<ellipse cx="${o.x + 30}" cy="${o.y - 14}" rx="11" ry="7" fill="#f2a65a" opacity="0.6"/>
</g>`;

export const description = "Grandpa naps peacefully in his armchair, glasses askew, while his family freezes behind him mid-surprise with a lit birthday cake, balloons and party hats, whispering and tiptoeing so as not to wake him too soon.";

export const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
<defs>
<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdeeda"/><stop offset="1" stop-color="#f6d9b8"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c08a56"/><stop offset="1" stop-color="#96683c"/></linearGradient>
<linearGradient id="chair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4a63"/><stop offset="1" stop-color="#5c3649"/></linearGradient>
<radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffe9a8" stop-opacity="0.9"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1024" height="715" fill="url(#wall)"/>
<rect y="715" width="1024" height="309" fill="url(#floor)"/>
${[0,1,2,3,4].map(i=>`<path d="M0 ${762+i*52} H1024" stroke="#7a4e2a" stroke-width="4" opacity="0.45"/>`).join("")}
<!-- bunting strung for the party -->
${[0,1].map(row=>{const y=38+row*72;return `<path d="M-10 ${y} Q512 ${y+105} 1034 ${y}" stroke="#8a7a68" stroke-width="4" fill="none"/>`+
 Array.from({length:11},(_,i)=>{const t=(i+0.5)/11,x=-10+1044*t,yy=y+2*105*t*(1-t)*2*0.5+8;
 const c=["#e63946","#f4a261","#e9c46a","#2a9d8f","#6a7fd7"][i%5];
 return `<polygon points="${x-30},${yy} ${x+30},${yy} ${x},${yy+58}" fill="${c}"/>`;}).join("");}).join("")}
<!-- window, curtains half drawn for the ambush -->
<g><rect x="812" y="185" width="168" height="265" rx="12" fill="#cdeef7" stroke="#8a5a33" stroke-width="12"/>
<circle cx="925" cy="245" r="30" fill="#ffd166"/><path d="M896 185 V450 M812 318 H980" stroke="#8a5a33" stroke-width="8"/>
<path d="M812 185 h44 v265 h-26 q-18-132-18-265Z" fill="#2a9d8f"/><path d="M980 185 h-44 v265 h26 q18-132 18-265Z" fill="#2a9d8f"/></g>
<!-- family photo frames -->
<g transform="rotate(-3 110 300)"><rect x="48" y="238" width="125" height="125" rx="8" fill="#fff8ea" stroke="#7a4e2a" stroke-width="10"/>
<circle cx="88" cy="292" r="17" fill="#f2b183"/><circle cx="132" cy="292" r="17" fill="#c97e5a"/><path d="M62 350 q48-38 97 0Z" fill="#6a7fd7"/></g>
<g transform="rotate(4 110 470)"><rect x="52" y="418" width="112" height="104" rx="8" fill="#fff8ea" stroke="#7a4e2a" stroke-width="10"/>
<path d="M70 505 L108 452 L146 505Z" fill="#7fb069"/><circle cx="132" cy="448" r="13" fill="#ffd166"/></g>
${confetti(46)}
<!-- balloons held by the ambush party -->
${balloon(120, 205, "#e63946")}${balloon(205, 150, "#2a9d8f", 0.85)}${balloon(880, 150, "#6a7fd7", 0.9)}${balloon(950, 235, "#f4a261", 0.8)}
<ellipse cx="512" cy="880" rx="460" ry="128" fill="#8e4a5b"/>
<ellipse cx="512" cy="880" rx="398" ry="104" fill="#a85d70"/>
<ellipse cx="512" cy="880" rx="318" ry="78" fill="#e9c46a" opacity="0.4"/>
<!-- SON, left: tiptoeing, finger to lips, whispering shhh -->
${person({x:215,y:430,skin:"#c97e5a",hair:"#2b211b",shirt:"#2a9d8f",pants:"#35506b"})}
${partyHat(215, 352, "#e9c46a", "#e63946", -8)}
<path d="M165 500 q-58 30-72 92" stroke="#c97e5a" stroke-width="27" fill="none" stroke-linecap="round"/>
<path d="M262 478 q42-34 22-78" stroke="#c97e5a" stroke-width="27" fill="none" stroke-linecap="round"/>
<circle cx="282" cy="392" r="17" fill="#c97e5a"/>
<path d="M282 392 L240 402" stroke="#c97e5a" stroke-width="13" stroke-linecap="round"/>
<ellipse cx="228" cy="408" rx="10" ry="13" fill="#7a3b2e"/>
<!-- DAUGHTER, right: holding the lit cake very, very carefully -->
${person({x:812,y:430,skin:"#f2b183",hair:"#5b3a24",shirt:"#e63946",pants:"#5c3649",bun:true})}
${partyHat(838, 350, "#6a7fd7", "#e9c46a", 12)}
<path d="M762 505 q-52 42-118 38 M862 505 q-30 58-108 52" stroke="#f2b183" stroke-width="27" fill="none" stroke-linecap="round"/>
<ellipse cx="640" cy="548" rx="17" ry="14" fill="#f2b183"/><ellipse cx="752" cy="560" rx="17" ry="14" fill="#f2b183"/>
<ellipse cx="700" cy="500" rx="118" ry="86" fill="url(#glow)"/>
<g><!-- the cake -->
<ellipse cx="696" cy="548" rx="102" ry="20" fill="#d9d9d9"/><ellipse cx="696" cy="542" rx="102" ry="20" fill="#f1faee"/>
<rect x="622" y="478" width="148" height="62" rx="10" fill="#8a5a33"/>
<path d="M622 488 q18 26 36 2 q18 28 37 2 q18 26 37 2 q18 24 38-2 v-10 h-148Z" fill="#fff3e0"/>
<rect x="645" y="432" width="102" height="50" rx="9" fill="#c97e5a"/>
<path d="M645 442 q14 22 28 2 q14 22 28 2 q14 20 28 0 q9 12 18 2 v-16 h-102Z" fill="#ef7d9b"/>
${[662,696,730].map(x=>`<rect x="${x-5}" y="392" width="10" height="42" rx="4" fill="#f4d35e"/><path d="M${x} 392 q-11-20 0-34 q11 14 0 34Z" fill="#ff9f1c"/><circle cx="${x}" cy="380" r="5" fill="#ffe9a8"/>`).join("")}
${[640,672,704,736].map(x=>`<circle cx="${x}" cy="522" r="9" fill="#e63946"/><path d="M${x} 514 q4-8 12-9" stroke="#2a9d8f" stroke-width="4" fill="none"/>`).join("")}
</g>
<ellipse cx="812" cy="408" rx="11" ry="14" fill="#7a3b2e"/>
<!-- GRANDKID peeking from behind the chair, hands over mouth -->
<g><circle cx="688" cy="468" r="40" fill="#f6c79b"/>
<path d="M648 462 a40 40 0 0 1 80 0 l0-12 a40 34 0 0 0-80 0Z" fill="#2b211b"/>
<circle cx="673" cy="466" r="5" fill="#2b211b"/><circle cx="703" cy="466" r="5" fill="#2b211b"/>
<ellipse cx="688" cy="492" rx="24" ry="15" fill="#f6c79b" stroke="#d99a63" stroke-width="4"/>
<path d="M672 486 v12 M688 484 v14 M704 486 v12" stroke="#d99a63" stroke-width="4" stroke-linecap="round"/></g>
${partyHat(688, 434, "#2a9d8f", "#f4a261", 6)}
<!-- GRANDPA'S ARMCHAIR -->
<g>
<rect x="352" y="395" width="320" height="330" rx="70" fill="url(#chair)"/>
<rect x="385" y="428" width="254" height="270" rx="54" fill="#6d4259"/>
${[0,1,2,3].map(i=>`<path d="M${425+i*58} 440 v245" stroke="#55303f" stroke-width="7" opacity="0.6"/>`).join("")}
<rect x="318" y="585" width="105" height="190" rx="46" fill="#63394e"/>
<rect x="601" y="585" width="105" height="190" rx="46" fill="#63394e"/>
<rect x="395" y="685" width="234" height="88" rx="34" fill="#7a4a63"/>
<rect x="368" y="770" width="30" height="48" fill="#4a2c1a"/><rect x="626" y="770" width="30" height="48" fill="#4a2c1a"/>
</g>
<!-- GRANDPA, asleep through all of it -->
<g>
<ellipse cx="512" cy="828" rx="190" ry="30" fill="#000000" opacity="0.18"/>
<!-- slippers and trousers -->
<path d="M452 700 h52 v108 h-52Z M520 700 h52 v108 h-52Z" fill="#6b705c"/>
<ellipse cx="468" cy="826" rx="46" ry="20" fill="#8a5a33"/><ellipse cx="556" cy="826" rx="46" ry="20" fill="#8a5a33"/>
<path d="M438 818 q30-16 62 0 M526 818 q30-16 62 0" stroke="#6d4525" stroke-width="7" fill="none"/>
<!-- cardigan body, belly rising -->
<path d="M512 520 C438 520 408 600 418 690 Q512 722 606 690 C616 600 586 520 512 520Z" fill="#b5651d"/>
<path d="M512 535 V700" stroke="#8a4b12" stroke-width="8"/>
${[575,615,655].map(y=>`<circle cx="512" cy="${y}" r="8" fill="#5b3a24"/>`).join("")}
<path d="M470 540 l42 42 42-42-14-26h-56Z" fill="#f6e3c5"/>
<!-- arms resting on chair arms, newspaper sliding off -->
<path d="M432 575 q-58 55-52 128" stroke="#b5651d" stroke-width="46" fill="none" stroke-linecap="round"/>
<path d="M592 575 q58 55 52 128" stroke="#b5651d" stroke-width="46" fill="none" stroke-linecap="round"/>
<circle cx="380" cy="712" r="24" fill="#f2b183"/><circle cx="644" cy="712" r="24" fill="#f2b183"/>
<g transform="rotate(18 640 760)"><rect x="575" y="715" width="135" height="95" rx="6" fill="#f4f1de" stroke="#c9c2a8" stroke-width="4"/>
${[735,752,769,786].map(y=>`<path d="M590 ${y} h105" stroke="#9a937b" stroke-width="6"/>`).join("")}
<rect x="590" y="722" width="48" height="8" fill="#6b705c"/></g>
<!-- head tipped back, mouth open, gentle snore -->
<circle cx="512" cy="452" r="74" fill="#f2b183"/>
<path d="M440 430 a74 74 0 0 1 40-62 q-34 22-32 66Z M584 430 a74 74 0 0 0-40-62 q34 22 32 66Z" fill="#e8e3d8"/>
<ellipse cx="438" cy="462" rx="15" ry="21" fill="#f2b183"/><ellipse cx="586" cy="462" rx="15" ry="21" fill="#f2b183"/>
<!-- closed happy eyes -->
<path d="M462 448 q16 12 34 0 M528 448 q16 12 34 0" stroke="#2b211b" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M458 424 q20-12 40-3 M526 421 q20-9 40 3" stroke="#e8e3d8" stroke-width="11" fill="none" stroke-linecap="round"/>
<!-- glasses slipped down his nose -->
<g stroke="#3a2a22" stroke-width="6" fill="none"><circle cx="479" cy="472" r="27"/><circle cx="545" cy="472" r="27"/><path d="M506 466 q6-7 12 0 M452 462 l-18-8 M572 462 l18-8"/></g>
<ellipse cx="512" cy="486" rx="15" ry="19" fill="#e89a6a"/>
<!-- big white moustache and open snoring mouth -->
<path d="M512 508 C478 492 448 500 440 522 C462 532 492 528 512 518 C532 528 562 532 584 522 C576 500 546 492 512 508Z" fill="#f2ede2"/>
<ellipse cx="512" cy="538" rx="17" ry="21" fill="#7a3b2e"/><ellipse cx="512" cy="548" rx="11" ry="9" fill="#ef7d9b"/>
<ellipse cx="455" cy="500" rx="17" ry="11" fill="#f2a65a" opacity="0.65"/><ellipse cx="569" cy="500" rx="17" ry="11" fill="#f2a65a" opacity="0.65"/>
<!-- sleep bubbles drifting up -->
<circle cx="588" cy="385" r="13" fill="#bfe6f2" opacity="0.85"/><circle cx="622" cy="338" r="19" fill="#bfe6f2" opacity="0.7"/>
<circle cx="668" cy="278" r="27" fill="#bfe6f2" opacity="0.55"/>
<circle cx="580" cy="379" r="4" fill="#ffffff"/><circle cx="614" cy="330" r="6" fill="#ffffff"/><circle cx="657" cy="267" r="8" fill="#ffffff"/>
</g>
<!-- gifts waiting at his feet -->
<g><rect x="255" y="845" width="105" height="85" rx="8" fill="#2a9d8f"/><rect x="255" y="845" width="105" height="24" fill="#21867a"/>
<rect x="298" y="845" width="19" height="85" fill="#e9c46a"/><circle cx="295" cy="838" r="15" fill="none" stroke="#e9c46a" stroke-width="8"/><circle cx="322" cy="838" r="15" fill="none" stroke="#e9c46a" stroke-width="8"/></g>
<g><rect x="668" y="862" width="88" height="70" rx="8" fill="#6a7fd7"/><rect x="668" y="862" width="88" height="20" fill="#5568bd"/>
<rect x="703" y="862" width="17" height="70" fill="#ef7d9b"/><circle cx="700" cy="856" r="13" fill="none" stroke="#ef7d9b" stroke-width="7"/><circle cx="724" cy="856" r="13" fill="none" stroke="#ef7d9b" stroke-width="7"/></g>
<!-- party popper, still un-popped, held in reserve -->
<g transform="rotate(-32 150 800)"><polygon points="118,838 182,838 164,742 136,742" fill="#e63946"/>
<path d="M128 800 h44 M134 768 h32" stroke="#e9c46a" stroke-width="9"/></g>
<!-- revision detail: string lights, tiptoe prints, side table, frozen-motion marks -->
<path d="M-10 215 Q512 320 1034 205" stroke="#8a7a68" stroke-width="3.5" fill="none"/>
${Array.from({length:13},(_,i)=>{const t=(i+0.5)/13,x=-10+1044*t,y=215+ (320-215)*2*t*(1-t) -10*t +18;
const c=["#ffd166","#ef7d9b","#7fd1c0","#f4a261"][i%4];
return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="17" fill="${c}" opacity="0.35"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="8.5" fill="${c}"/>`;}).join("")}
${[[300,905,-18],[368,878,14],[648,892,-12],[712,918,16]].map(([x,y,rot])=>`<g transform="translate(${x} ${y}) rotate(${rot})" fill="#7a4e2a" opacity="0.4"><ellipse cx="0" cy="8" rx="15" ry="21"/><ellipse cx="0" cy="-20" rx="11" ry="9"/></g>`).join("")}
<g><!-- side table with his tea, gone cold -->
<ellipse cx="238" cy="742" rx="72" ry="17" fill="#8a5a33"/><path d="M238 758 v78 M196 836 h84" stroke="#6d4525" stroke-width="13" stroke-linecap="round"/>
<path d="M202 712 h62 l-7 30 h-48Z" fill="#f1faee"/><path d="M264 718 q24 3 17 17 q-6 12-20 8" fill="none" stroke="#f1faee" stroke-width="8"/>
<ellipse cx="233" cy="713" rx="31" ry="7" fill="#b5651d"/>
<rect x="272" y="724" width="44" height="15" rx="4" fill="#6a7fd7" transform="rotate(-7 294 731)"/></g>
<!-- hushed-motion arcs around the whisperers, and a held-breath puff -->
<path d="M300 372 q26 22 22 56 M332 356 q38 32 32 82" stroke="#b08968" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.7"/>
<path d="M758 378 q-24 24-18 54" stroke="#b08968" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.7"/>
<circle cx="742" cy="420" r="10" fill="#ffffff" opacity="0.75"/><circle cx="722" cy="436" r="7" fill="#ffffff" opacity="0.6"/>
${confetti(20)}
</svg>`;

console.log(svg.length);
