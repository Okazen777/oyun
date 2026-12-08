/* ---------- the courtroom, seen from the bench ---------- */
function windowSVG(x) {
  const w = 64, r = 32, top = 136, bot = 228, cx = x + w / 2, ay = top + r;
  const r2 = seeded(x + 3); let city = `M${x} ${bot}`; let xx = x;
  while (xx < x + w) { const ww = 7 + r2() * 12, hh = 10 + r2() * 26; city += `L${xx.toFixed(1)} ${(bot - hh).toFixed(1)}L${(xx + ww).toFixed(1)} ${(bot - hh).toFixed(1)}`; xx += ww; }
  city += `L${x + w} ${bot}Z`;
  return `<g><path d="M${x - 4} ${bot + 3}V${ay}A${r + 4} ${r + 4} 0 0 1 ${x + w + 4} ${ay}V${bot + 3}Z" fill="#1a110b"/>
  <path d="M${x} ${bot}V${ay}A${r} ${r} 0 0 1 ${x + w} ${ay}V${bot}Z" fill="url(#cWin)"/>
  <clipPath id="wc${x}"><path d="M${x} ${bot}V${ay}A${r} ${r} 0 0 1 ${x + w} ${ay}V${bot}Z"/></clipPath>
  <g clip-path="url(#wc${x})"><path d="${city}" fill="#c27f42" opacity=".45"/><circle cx="${x + (x < 200 ? 46 : 18)}" cy="${ay + 8}" r="11" fill="#fff6dc" opacity=".55"/></g>
  <g stroke="#2a1a10" stroke-width="2.2" fill="none"><path d="M${cx} ${top}V${bot}"/><path d="M${x} ${ay + 18}H${x + w}M${x} ${ay + 40}H${x + w}"/><path d="M${x + 5} ${ay}A${r - 5} ${r - 5} 0 0 1 ${x + w - 5} ${ay}"/></g>
  <rect x="${x - 8}" y="${bot}" width="${w + 16}" height="5" fill="#4a3322"/><rect x="${x - 8}" y="${bot}" width="${w + 16}" height="1.4" fill="#8a6440" opacity=".6"/>
  <path d="M${x - 13} 124C${x - 6} 160 ${x - 11} 200 ${x - 5} 238L${x + 8} 238C${x + 4} 200 ${x + 10} 160 ${x + 4} 124Z" fill="url(#cCurt)"/>
  <path d="M${x + w + 13} 124C${x + w + 6} 160 ${x + w + 11} 200 ${x + w + 5} 238L${x + w - 8} 238C${x + w - 4} 200 ${x + w - 10} 160 ${x + w - 4} 124Z" fill="url(#cCurt)"/>
  <path d="M${x - 5} 190q8 6 14 0M${x + w + 5} 190q-8 6 -14 0" stroke="#c9a45c" stroke-width="1.5" fill="none"/>
  <rect x="${x - 17}" y="119" width="${w + 34}" height="10" rx="2" fill="#5a1418"/><path d="M${x - 17} 129H${x + w + 17}" stroke="#c9a45c" stroke-width="1.3" stroke-dasharray="2 2"/></g>`;
}
function gendarme(x) {
  return `<g transform="translate(${x} 262)"><path d="M-21 172V62C-21 46 -12 39 0 39C12 39 21 46 21 62V172Z" fill="#3a4532"/><path d="M0 39C12 39 21 46 21 62V172H6Z" fill="#2c3526"/><rect x="-5" y="31" width="10" height="10" fill="#9a7458"/><ellipse cx="0" cy="20" rx="11" ry="13" fill="#a97f60"/><path d="M-13 13C-13 0 13 0 13 13L17 15L-17 15Z" fill="#283021"/><rect x="-15" y="12" width="30" height="4" rx="1" fill="#171c13"/><rect x="5" y="52" width="6" height="7" fill="#c9a45c"/><path d="M-21 162V62C-21 46 -12 39 0 39" stroke="rgba(255,214,160,.35)" stroke-width="2" fill="none"/></g>`;
}
function courtSVG() {
  const panels = [8, 58, 108, 252, 302, 352].map(x => `<rect x="${x}" y="218" width="40" height="28" rx="1.5" fill="#2e1c11" stroke="#5a3a24" stroke-width="1"/><rect x="${x + 4}" y="221" width="32" height="22" fill="none" stroke="#1a0f08" stroke-width="1" opacity=".7"/>`).join('');
  const ticks = Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(Math.sin(a) * 11.8).toFixed(2)} ${(-Math.cos(a) * 11.8).toFixed(2)}L${(Math.sin(a) * 14.2).toFixed(2)} ${(-Math.cos(a) * 14.2).toFixed(2)}" stroke="#3a2810" stroke-width="${i % 3 ? 1 : 1.8}"/>`; }).join('');
  let floor = ''; for (let x = -600; x <= 1000; x += 46) floor += `<path d="M200 190L${x} 520" stroke="rgba(0,0,0,.22)" stroke-width="1"/>`;
  [352, 361, 373, 388, 407, 431, 461, 498].forEach(y => floor += `<path d="M0 ${y}H400" stroke="rgba(0,0,0,.26)" stroke-width="1"/>`);
  let rail = ''; for (let x = 4; x < 398; x += 11) { if (x > 182 && x < 218) continue; rail += `<rect x="${x}" y="324" width="3.6" height="20" rx="1" fill="#3c2416"/><rect x="${x}" y="324" width="1.2" height="20" fill="#7a4e30" opacity=".6"/>`; }
  const table = side => {
    const L = side === 'L';
    const top = L ? '0,384 116,380 122,400 0,406' : '400,384 284,380 278,400 400,406';
    const front = L ? '0,406 122,400 120,440 0,446' : '400,406 278,400 280,440 400,446';
    return `<polygon points="${top}" fill="#5a3824"/><polygon points="${front}" fill="url(#cTab)"/><path d="M${L ? 0 : 400} 406L${L ? 122 : 278} 400" stroke="#8a5a36" stroke-width="1.2" opacity=".7"/><rect x="${L ? 18 : 318}" y="384" width="30" height="13" fill="#efe6d1" transform="rotate(${L ? -4 : 5} ${L ? 33 : 333} 390)"/><rect x="${L ? 56 : 300}" y="386" width="24" height="11" fill="#e2d6bc" transform="rotate(${L ? 7 : -6} ${L ? 68 : 312} 391)"/><rect x="${L ? 44 : 316}" y="416" width="40" height="11" rx="1.5" fill="url(#cBrass)"/><text x="${L ? 64 : 336}" y="424.2" text-anchor="middle" font-size="6" font-weight="700" fill="#3a2810" font-family="InterH,sans-serif">${L ? 'MÜDAFİ' : 'KATILAN'}</text>`;
  };
  return `<svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Duruşma salonu, kürsüden görünüm">
<defs>
<linearGradient id="cWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#170f0b"/><stop offset=".45" stop-color="#2e2219"/><stop offset=".8" stop-color="#3e2e22"/><stop offset="1" stop-color="#33251b"/></linearGradient>
<linearGradient id="cWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2d1"/><stop offset=".55" stop-color="#ffc781"/><stop offset="1" stop-color="#e09450"/></linearGradient>
<radialGradient id="cBloom" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".42"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>
<linearGradient id="cBeam" x1="0" y1="0" x2=".55" y2="1"><stop offset="0" stop-color="#ffd8a0" stop-opacity=".26"/><stop offset="1" stop-color="#ffd8a0" stop-opacity="0"/></linearGradient>
<linearGradient id="cBeam2" x1="1" y1="0" x2=".45" y2="1"><stop offset="0" stop-color="#ffd8a0" stop-opacity=".16"/><stop offset="1" stop-color="#ffd8a0" stop-opacity="0"/></linearGradient>
<linearGradient id="cCurt" x1="0" x2="1"><stop offset="0" stop-color="#3a0b10"/><stop offset=".3" stop-color="#7a1c23"/><stop offset=".55" stop-color="#4a0f15"/><stop offset=".8" stop-color="#6b1820"/><stop offset="1" stop-color="#330a0e"/></linearGradient>
<linearGradient id="cWain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2416"/><stop offset="1" stop-color="#241509"/></linearGradient>
<linearGradient id="cDoor" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3b2416"/><stop offset="1" stop-color="#2a180d"/></linearGradient>
<linearGradient id="cPew" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3820"/><stop offset="1" stop-color="#2a170b"/></linearGradient>
<linearGradient id="cRail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4e30"/><stop offset="1" stop-color="#3c2416"/></linearGradient>
<linearGradient id="cFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2416"/><stop offset="1" stop-color="#1e120a"/></linearGradient>
<radialGradient id="cSpot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".26"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>
<linearGradient id="cTab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e2516"/><stop offset="1" stop-color="#1e1109"/></linearGradient>
<linearGradient id="cLec" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2d1b"/><stop offset="1" stop-color="#22140b"/></linearGradient>
<linearGradient id="cDesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2b18"/><stop offset=".12" stop-color="#341e11"/><stop offset="1" stop-color="#170d07"/></linearGradient>
<linearGradient id="cBrass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d48b"/><stop offset=".5" stop-color="#b68a3c"/><stop offset="1" stop-color="#6e5022"/></linearGradient>
<linearGradient id="cTea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8742a"/><stop offset="1" stop-color="#6e240a"/></linearGradient>
<radialGradient id="cLampG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf8a" stop-opacity=".35"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient>
<radialGradient id="cGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9fd3ff" stop-opacity=".55"/><stop offset="1" stop-color="#9fd3ff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="400" height="250" fill="url(#cWall)"/>
${[110, 200, 290].map(x => `<path d="M${x} 0V78" stroke="#2a1d14" stroke-width="1.5"/><ellipse cx="${x}" cy="94" rx="66" ry="42" fill="url(#cLampG)"/><path d="M${x - 15} 96Q${x - 14} 80 ${x} 78Q${x + 14} 80 ${x + 15} 96Z" fill="#3a2a1a"/><path d="M${x - 15} 96H${x + 15}" stroke="url(#cBrass)" stroke-width="2"/><ellipse cx="${x}" cy="97" rx="11" ry="2.6" fill="#ffe6b0"/>`).join('')}
<rect y="114" width="400" height="13" fill="#1a110b"/><rect y="127" width="400" height="2.5" fill="#5a4030" opacity=".6"/>
${[118, 270].map(x => `<rect x="${x}" y="129" width="12" height="83" fill="#3f2e22"/><rect x="${x}" y="129" width="2" height="83" fill="#5b4433" opacity=".6"/><rect x="${x + 10}" y="129" width="2" height="83" fill="#1c130d" opacity=".6"/>`).join('')}
<ellipse cx="54" cy="182" rx="74" ry="74" fill="url(#cBloom)"/><ellipse cx="346" cy="182" rx="74" ry="74" fill="url(#cBloom)"/>
${windowSVG(22)}${windowSVG(314)}
<g transform="translate(200 150)"><circle r="19.5" fill="url(#cBrass)"/><circle r="15.8" fill="#efe2c4"/>${ticks}<line id="sc-hh" x1="0" y1="1.6" x2="0" y2="-7.5" stroke="#2a1a10" stroke-width="2.2" stroke-linecap="round"/><line id="sc-mh" x1="0" y1="2" x2="0" y2="-11.8" stroke="#2a1a10" stroke-width="1.4" stroke-linecap="round"/><circle r="1.7" fill="#2a1a10"/></g>
<rect x="170" y="173" width="60" height="9" rx="1.5" fill="url(#cBrass)"/><text x="200" y="179.6" text-anchor="middle" font-size="5" font-weight="700" fill="#3a2810" font-family="InterH,sans-serif">4. DURUŞMA SALONU</text>
<rect x="164" y="184" width="72" height="66" fill="#1a100a"/><rect x="167" y="187" width="32" height="63" fill="url(#cDoor)"/><rect x="201" y="187" width="32" height="63" fill="url(#cDoor)"/>
<rect x="172" y="214" width="22" height="30" fill="none" stroke="#1a0f08" stroke-width="1.3"/><rect x="206" y="214" width="22" height="30" fill="none" stroke="#1a0f08" stroke-width="1.3"/>
<circle cx="183" cy="199" r="6.5" fill="#d9a865" opacity=".5"/><circle cx="217" cy="199" r="6.5" fill="#d9a865" opacity=".5"/><circle cx="183" cy="199" r="6.5" fill="none" stroke="#1a0f08" stroke-width="1.5"/><circle cx="217" cy="199" r="6.5" fill="none" stroke="#1a0f08" stroke-width="1.5"/>
<rect x="194" y="220" width="3.6" height="10" rx="1" fill="url(#cBrass)"/><rect x="202.4" y="220" width="3.6" height="10" rx="1" fill="url(#cBrass)"/>
<rect y="212" width="164" height="38" fill="url(#cWain)"/><rect x="236" y="212" width="164" height="38" fill="url(#cWain)"/><rect y="209" width="165" height="4.5" fill="#5a3b26"/><rect x="235" y="209" width="165" height="4.5" fill="#5a3b26"/>
${panels}
<g class="beams"><polygon class="beam" points="22,172 86,172 300,520 124,520" fill="url(#cBeam)"/><polygon class="beam" style="animation-delay:-4s" points="314,172 378,172 282,520 98,520" fill="url(#cBeam2)"/></g>
<g id="sc-standers"></g>
<g id="sc-aud"></g>
<rect y="318" width="400" height="7" fill="url(#cRail)"/><rect y="318" width="400" height="1.4" fill="#b07a4c" opacity=".7"/>
${rail}
<path d="M184 324h14v20h-14zM202 324h14v20h-14z" fill="#3c2416"/><circle cx="196" cy="334" r="1.6" fill="#c9a45c"/><circle cx="204" cy="334" r="1.6" fill="#c9a45c"/>
<rect y="344" width="400" height="176" fill="url(#cFloor)"/>
<g clip-path="url(#flc)">${floor}</g><clipPath id="flc"><rect y="344" width="400" height="176"/></clipPath>
<rect y="343" width="400" height="4" fill="#24150b"/>
<ellipse id="sc-spot" cx="200" cy="452" rx="150" ry="42" fill="url(#cSpot)"/>
<ellipse cx="210" cy="400" rx="110" ry="20" fill="#ffd8a0" opacity=".05"/>
<g id="sc-gend" style="display:none">${gendarme(146)}${gendarme(254)}</g>
<g id="sc-def"></g>${table('L')}
<g id="sc-cmp"></g>${table('R')}
<g id="sc-stand"></g>
<g><polygon points="168,422 232,422 240,437 160,437" fill="#5a3824"/><polygon points="162,437 238,437 233,488 167,488" fill="url(#cLec)"/><path d="M162 437H238" stroke="#8a5a36" stroke-width="1.2"/><rect x="189" y="452" width="22" height="8" rx="1" fill="url(#cBrass)"/><path d="M217 424C217 410 212 402 205 396" stroke="#151515" stroke-width="2.2" fill="none"/><ellipse cx="203.5" cy="394" rx="3.2" ry="4.6" fill="#0d0d0d" transform="rotate(-30 203.5 394)"/><circle cx="217" cy="425" r="2.4" fill="#111"/></g>
<g>
<polygon points="-20,468 420,468 420,520 -20,520" fill="url(#cDesk)"/>
<rect x="-20" y="461" width="440" height="8" fill="#2a170c"/><rect x="-20" y="461" width="440" height="1.6" fill="#d6a46a" opacity=".5"/>
<ellipse cx="130" cy="482" rx="170" ry="9" fill="#ffcf8a" opacity=".05"/>
<g transform="translate(152 474) rotate(-2)"><rect x="6" y="-6" width="104" height="60" rx="2" fill="#a88748" transform="rotate(4 58 24)"/><rect width="104" height="60" rx="2" fill="#bf9d5e"/><rect x="5" y="-5" width="34" height="7" rx="1.5" fill="#bf9d5e"/><rect x="4" y="4" width="96" height="56" fill="#f1e8d4"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="12" y="${12 + i * 6}" width="${[70, 62, 74, 50, 68, 58, 40][i]}" height="1.5" fill="#8a7a63" opacity=".6"/>`).join('')}<circle cx="82" cy="40" r="8" fill="none" stroke="#a4232a" stroke-width="1.4" opacity=".7"/><path d="M50 0V60" stroke="#8d2020" stroke-width="1.5"/></g>
<g transform="translate(236 500) rotate(-28)"><rect x="-26" y="-2" width="44" height="4.2" rx="2" fill="#121212"/><rect x="10" y="-2" width="8" height="4.2" fill="url(#cBrass)"/><path d="M18 -2L27 0L18 2.2Z" fill="#c9a45c"/></g>
<g transform="translate(318 468) rotate(4)"><rect width="66" height="46" rx="2" fill="#5a1418"/><rect y="40" width="66" height="7" fill="#efe6d1"/><rect x="4" y="4" width="58" height="33" fill="none" stroke="#c9a45c" stroke-width=".8"/><text x="33" y="18" text-anchor="middle" font-size="7" font-weight="700" fill="#e2c37b" font-family="CardoH,serif">FRİGYA CEZA</text><text x="33" y="28" text-anchor="middle" font-size="7" font-weight="700" fill="#e2c37b" font-family="CardoH,serif">KANUNU</text></g>
<path d="M298 471C296 456 286 448 274 444" stroke="#161616" stroke-width="2.6" fill="none"/><ellipse cx="271" cy="443" rx="4.4" ry="3.2" fill="#0c0c0c"/><ellipse cx="299" cy="471" rx="9" ry="2.6" fill="#0f0f0f"/>
<ellipse cx="46" cy="506" rx="20" ry="5.6" fill="#f2ede4"/><ellipse cx="46" cy="505.3" rx="15.5" ry="3.9" fill="none" stroke="#b3262a" stroke-width="1.3"/>
<path d="M37 474Q35 484 41 490Q35 497 38 504L54 504Q57 497 51 490Q57 484 55 474Z" fill="url(#cTea)" stroke="rgba(255,255,255,.55)" stroke-width=".8"/><ellipse cx="46" cy="474.5" rx="9" ry="2" fill="#e5914a"/><path d="M38.5 477Q37.6 484 42 489" stroke="rgba(255,255,255,.6)" stroke-width="1" fill="none"/>
<path class="steam" d="M43 468q-4 -7 0 -13t0 -13" stroke="rgba(255,255,255,.3)" stroke-width="2.2" fill="none" stroke-linecap="round"/><path class="steam s2" d="M49 467q4 -7 0 -12t0 -12" stroke="rgba(255,255,255,.26)" stroke-width="2" fill="none" stroke-linecap="round"/>
<ellipse id="sc-phglow" cx="108" cy="492" rx="34" ry="28" fill="url(#cGlow)"/>
<g id="sc-phone" transform="translate(108 492) rotate(-12)"><rect x="-13" y="-21" width="26" height="42" rx="5" fill="#0d0d10" stroke="#3a3a40" stroke-width=".8"/><rect id="sc-phscr" x="-11" y="-18" width="22" height="36" rx="3" fill="#06080c"/><circle cx="0" cy="-19.6" r=".8" fill="#333"/></g>
</g>
</svg>`;
}
function person(x, y, s, r) {
  const cloth = ['#2e3440', '#3d302a', '#4a3b2c', '#2f3a33', '#55302c', '#2b2b31', '#41362c', '#33404b', '#4b4038', '#2a2f3a'];
  const hairs = ['#120d0a', '#1e150e', '#2b1e14', '#4f4a44', '#0d0a08'];
  const skins = ['#7d5a40', '#6c4c35', '#8a6648', '#5e412c', '#94704f'];
  const c = cloth[Math.floor(r() * cloth.length)], hc = hairs[Math.floor(r() * hairs.length)], sk = skins[Math.floor(r() * skins.length)];
  const scarf = r() < .22 ? ['#4a3a4a', '#2f3b4a', '#5a4a3a', '#3a2a2a'][Math.floor(r() * 4)] : null;
  const hy = y - 25 * s;
  let g = `<path d="M${x - 12 * s} ${y + 6 * s}Q${x - 12 * s} ${y - 12 * s} ${x - 4 * s} ${y - 14 * s}H${x + 4 * s}Q${x + 12 * s} ${y - 12 * s} ${x + 12 * s} ${y + 6 * s}Z" fill="${c}"/>`;
  if (scarf) g += `<path d="M${x - 8.6 * s} ${hy + 10 * s}Q${x - 9.4 * s} ${hy - 10 * s} ${x} ${hy - 9.6 * s}Q${x + 9.4 * s} ${hy - 10 * s} ${x + 8.6 * s} ${hy + 10 * s}Z" fill="${scarf}"/><ellipse cx="${x}" cy="${hy + 1.5 * s}" rx="${4.8 * s}" ry="${6 * s}" fill="${sk}"/>`;
  else g += `<ellipse cx="${x}" cy="${hy}" rx="${6.6 * s}" ry="${7.6 * s}" fill="${sk}"/><path d="M${x - 6.9 * s} ${hy - 1 * s}Q${x - 7.2 * s} ${hy - 9.4 * s} ${x} ${hy - 8.8 * s}Q${x + 7.2 * s} ${hy - 9.4 * s} ${x + 6.9 * s} ${hy - 1 * s}Q${x} ${hy - 5 * s} ${x - 6.9 * s} ${hy - 1 * s}Z" fill="${hc}"/>`;
  g += `<path d="M${x - 6 * s} ${hy - 4 * s}Q${x - 4 * s} ${hy - 8.6 * s} ${x + 1.5 * s} ${hy - 8.8 * s}" stroke="#ffd7a0" stroke-opacity=".5" stroke-width="${(1.3 * s).toFixed(2)}" fill="none"/><path d="M${x - 12 * s} ${y + 2 * s}Q${x - 12 * s} ${y - 12 * s} ${x - 4 * s} ${y - 14 * s}" stroke="#ffd7a0" stroke-opacity=".28" stroke-width="${(1.2 * s).toFixed(2)}" fill="none"/>`;
  const anim = r() < .4 ? ` class="aud" style="animation-delay:-${(r() * 8).toFixed(2)}s"` : '';
  return `<g${anim}>${g}</g>`;
}
function audienceSVG(level, seed) {
  const r = seeded(seed || 7); let out = '';
  for (const row of [{ y: 248, s: .58 }, { y: 274, s: .74 }, { y: 302, s: .92 }]) {
    const s = row.s, step = 21 * s; let people = '';
    for (const [a, b] of [[10, 190], [210, 390]]) for (let x = a + step / 2; x < b - step / 2 + 1; x += step) { const keep = r() < level; const jit = (r() - .5) * 4 * s; if (keep) people += person(x + jit, row.y, s, r); }
    const hh = 12 * s;
    out += people + `<rect x="8" y="${row.y - 6 * s}" width="184" height="${hh}" rx="${2 * s}" fill="url(#cPew)"/><rect x="208" y="${row.y - 6 * s}" width="184" height="${hh}" rx="${2 * s}" fill="url(#cPew)"/><rect x="8" y="${row.y - 6 * s}" width="184" height="${1.6 * s}" fill="#9a6a40" opacity=".55"/><rect x="208" y="${row.y - 6 * s}" width="184" height="${1.6 * s}" fill="#9a6a40" opacity=".55"/>`;
  }
  return out;
}
function standersSVG(level, seed) {
  if (level < .82) return '';
  const r = seeded((seed || 7) + 99); let out = '';
  for (const x of [100, 140, 258, 298, 72, 330]) {
    if (r() > level - .1) continue;
    const s = .62, y = 246, c = ['#2b2b31', '#3d302a', '#2e3440', '#33404b'][Math.floor(r() * 4)];
    out += `<g><path d="M${x - 11 * s} ${y}V${y - 44 * s}Q${x - 11 * s} ${y - 56 * s} ${x} ${y - 57 * s}Q${x + 11 * s} ${y - 56 * s} ${x + 11 * s} ${y - 44 * s}V${y}Z" fill="${c}"/><ellipse cx="${x}" cy="${y - 66 * s}" rx="${6.6 * s}" ry="${7.6 * s}" fill="#6c4c35"/><path d="M${x - 6.9 * s} ${y - 67 * s}Q${x} ${y - 78 * s} ${x + 6.9 * s} ${y - 67 * s}Z" fill="#16100c"/><path d="M${x - 11 * s} ${y - 6 * s}V${y - 44 * s}" stroke="#ffd7a0" stroke-opacity=".3" stroke-width="1"/></g>`;
  }
  return out;
}

/* ---------- home, at night ---------- */
function homeSVG() {
  const r = seeded(44); let city = '', lit = '';
  let x = 64; while (x < 336) { const w = 14 + r() * 26, h = 30 + r() * 80; city += `<rect x="${x.toFixed(1)}" y="${(266 - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="#0b0f1c"/>`; for (let k = 0; k < 6; k++) if (r() > .5) lit += `<rect x="${(x + 3 + r() * (w - 6)).toFixed(1)}" y="${(266 - h + 5 + r() * (h - 10)).toFixed(1)}" width="2.6" height="3.2" fill="#f3c66b" opacity="${(.5 + r() * .5).toFixed(2)}"/>`; x += w + 1; }
  let stars = ''; for (let i = 0; i < 26; i++) stars += `<circle cx="${(66 + r() * 268).toFixed(1)}" cy="${(48 + r() * 90).toFixed(1)}" r="${(.4 + r() * .8).toFixed(2)}" fill="#fff" opacity="${(.3 + r() * .6).toFixed(2)}"/>`;
  let rain = ''; for (let i = 0; i < 40; i++) { const rx = 50 + r() * 300, ry = r() * 260; rain += `<path d="M${rx.toFixed(1)} ${ry.toFixed(1)}l-4 14" stroke="rgba(190,205,255,.25)" stroke-width="1"/>`; }
  return `<svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Ev, gece">
<defs><linearGradient id="hWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#151a27"/><stop offset="1" stop-color="#2a2230"/></linearGradient>
<linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1230"/><stop offset=".7" stop-color="#1e2752"/><stop offset="1" stop-color="#43375a"/></linearGradient>
<radialGradient id="hLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffbf6b" stop-opacity=".5"/><stop offset="1" stop-color="#ffbf6b" stop-opacity="0"/></radialGradient>
<radialGradient id="hMoon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></radialGradient>
<linearGradient id="hSofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f4a3e"/><stop offset="1" stop-color="#14221c"/></linearGradient>
<clipPath id="hwin"><rect x="66" y="44" width="268" height="222"/></clipPath></defs>
<rect width="400" height="520" fill="url(#hWall)"/>
<rect x="56" y="34" width="288" height="242" fill="#0d0f17"/><rect x="66" y="44" width="268" height="222" fill="url(#hSky)"/>
<g clip-path="url(#hwin)">${stars}<circle cx="282" cy="88" r="40" fill="url(#hMoon)"/><circle cx="282" cy="88" r="13" fill="#f6eed4"/><circle cx="287" cy="85" r="11" fill="#1e2752" opacity=".35"/>${city}${lit}<g class="rain">${rain}</g></g>
<rect x="197" y="44" width="6" height="222" fill="#0d0f17"/><rect x="66" y="150" width="268" height="5" fill="#0d0f17"/>
<path d="M50 28C64 110 52 200 66 286L94 286C82 200 92 110 80 28Z" fill="#c9b9a6" opacity=".18"/><path d="M350 28C336 110 348 200 334 286L306 286C318 200 308 110 320 28Z" fill="#c9b9a6" opacity=".18"/><rect x="40" y="24" width="320" height="6" rx="3" fill="#6a5a48"/>
<ellipse cx="350" cy="300" rx="210" ry="230" fill="url(#hLamp)"/>
<path d="M352 262V462" stroke="#1d1712" stroke-width="3"/><path d="M332 236H372L380 266H324Z" fill="#e8b36a"/><path d="M332 236H372L380 266H324Z" fill="#fff0c8" opacity=".35"/><ellipse cx="352" cy="464" rx="16" ry="4" fill="#1d1712"/>
<g transform="translate(18 300) rotate(-4)"><rect width="58" height="44" fill="#fbf7ee"/><rect x="18" y="-4" width="20" height="8" fill="#e8dfa8" opacity=".8"/><circle cx="46" cy="10" r="5" fill="#f2c23a"/><path d="M10 32V22L18 15L26 22V32Z" fill="#4a7ac9"/><path d="M8 23L18 13L28 23" stroke="#d24a3a" stroke-width="2.4" fill="none"/><g stroke="#2a2a2a" stroke-width="1.3" fill="none"><circle cx="35" cy="24" r="2.2"/><path d="M35 26.5V33M32 29H38M35 33l-2 4M35 33l2 4"/><circle cx="44" cy="25" r="2"/><path d="M44 27V33M41.5 29.5H46.5M44 33l-2 3.5M44 33l2 3.5"/><circle cx="51" cy="27" r="1.6"/><path d="M51 29v4M49 30.5h4M51 33l-1.5 3M51 33l1.5 3"/></g><text x="8" y="41.5" font-size="6.5" font-weight="700" fill="#c24a6a" font-family="InterH,sans-serif">BİZ</text></g>
<path d="M14 352Q14 330 40 330L360 330Q386 330 386 352L386 432L14 432Z" fill="url(#hSofa)"/><path d="M14 352Q14 330 40 330L200 330" stroke="#ffbf6b" stroke-opacity=".12" stroke-width="2" fill="none"/>
<path d="M40 380Q40 364 60 364L340 364Q360 364 360 380V432H40Z" fill="#203a30"/><path d="M200 366V432" stroke="#14221c" stroke-width="2"/>
<rect y="432" width="400" height="88" fill="#100c0b"/><ellipse cx="200" cy="486" rx="190" ry="26" fill="#3a1416" opacity=".55"/><ellipse cx="200" cy="486" rx="150" ry="18" fill="none" stroke="#7a3a2a" stroke-width="1.5" stroke-dasharray="4 5" opacity=".5"/>
<rect x="70" y="454" width="260" height="10" rx="3" fill="#3a271b"/><rect x="80" y="464" width="6" height="40" fill="#2a1c14"/><rect x="314" y="464" width="6" height="40" fill="#2a1c14"/>
<g transform="translate(150 440) rotate(-4)"><rect width="80" height="16" rx="2" fill="#bf9d5e"/><rect x="4" y="-4" width="72" height="5" fill="#efe6d1"/><path d="M38 0V16" stroke="#8d2020" stroke-width="1.4"/></g>
<g transform="translate(110 430)"><ellipse cx="0" cy="24" rx="13" ry="3.6" fill="#f2ede4"/><path d="M-7 4Q-8 12 -3 16Q-8 21 -5 24H5Q8 21 3 16Q8 12 7 4Z" fill="url(#cTea)" opacity=".9"/></g>
</svg>`;
}

/* ---------- title: the bench seen from the defendant's rail ---------- */
function titleSVG() {
  const r = seeded(12); let slats = ''; for (let x = 0; x < 400; x += 50) slats += `<rect x="${x + 3}" y="60" width="44" height="330" fill="#2f1b12"/><rect x="${x + 3}" y="60" width="2" height="330" fill="#5a3a24" opacity=".4"/>`;
  let tufts = ''; const chair = (cx, top, w) => { let t = `<path d="M${cx - w / 2 - 5} 392V${top + 20}Q${cx - w / 2 - 5} ${top - 5} ${cx} ${top - 12}Q${cx + w / 2 + 5} ${top - 5} ${cx + w / 2 + 5} ${top + 20}V392Z" fill="#4a2b18"/><path d="M${cx - w / 2 - 5} 392V${top + 20}Q${cx - w / 2 - 5} ${top - 5} ${cx} ${top - 12}" stroke="#a87a4c" stroke-width="1.4" fill="none" opacity=".7"/><path d="M${cx - w / 2} 392V${top + 22}Q${cx - w / 2} ${top + 2} ${cx} ${top - 4}Q${cx + w / 2} ${top + 2} ${cx + w / 2} ${top + 22}V392Z" fill="url(#tChair)"/><path d="M${cx - w / 2 + 5} 392V${top + 22}Q${cx - w / 2 + 5} ${top + 8} ${cx} ${top + 3}Q${cx + w / 2 - 5} ${top + 8} ${cx + w / 2 - 5} ${top + 22}V392" fill="none" stroke="#c9a45c" stroke-width="1.4" stroke-dasharray="1.5 4"/><circle cx="${cx}" cy="${top - 14}" r="4.5" fill="url(#tGold)"/>`; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) t += `<circle cx="${cx - w / 3 + j * w / 3}" cy="${top + 26 + i * 22}" r="1.7" fill="#3a0a0e"/>`; return t; };
  tufts = chair(126, 292, 62) + chair(274, 292, 62) + chair(200, 256, 74);
  let dust = ''; for (let i = 0; i < 40; i++) dust += `<circle cx="${(r() * 260).toFixed(1)}" cy="${(r() * 520).toFixed(1)}" r="${(.5 + r() * 1.4).toFixed(2)}" fill="#ffe1ad" opacity="${(.15 + r() * .45).toFixed(2)}"/>`;
  return `<svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-label="Hâkim kürsüsü">
<defs><linearGradient id="tWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#170c07"/><stop offset=".55" stop-color="#2c1910"/><stop offset="1" stop-color="#120905"/></linearGradient>
<linearGradient id="tGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c4"/><stop offset=".5" stop-color="#d9b062"/><stop offset="1" stop-color="#9a6e28"/></linearGradient>
<linearGradient id="tChair" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a0d12"/><stop offset=".4" stop-color="#7c1a22"/><stop offset="1" stop-color="#3a0a0e"/></linearGradient>
<linearGradient id="tBench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2b18"/><stop offset="1" stop-color="#1f1109"/></linearGradient>
<linearGradient id="tBeam" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#ffd8a0" stop-opacity=".32"/><stop offset="1" stop-color="#ffd8a0" stop-opacity="0"/></linearGradient>
<linearGradient id="tFlag" x1="0" x2="1"><stop offset="0" stop-color="#8f0f17"/><stop offset=".3" stop-color="#d0202b"/><stop offset=".6" stop-color="#a3141d"/><stop offset="1" stop-color="#c81e28"/></linearGradient>
<linearGradient id="tFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1810"/><stop offset="1" stop-color="#0a0604"/></linearGradient></defs>
<rect width="400" height="700" fill="url(#tWall)"/>${slats}
<path d="M0 228H400" stroke="url(#tGold)" stroke-width="1.2" opacity=".55"/>

<g transform="translate(352 238) scale(.9)"><path d="M0 0V340" stroke="url(#tGold)" stroke-width="4"/><path d="M-5 -2L0 -16L5 -2Z" fill="#e9c97a"/><circle cx="0" cy="-1" r="4" fill="#e9c97a"/>
<path d="M-2 6C-30 6 -48 14 -60 26C-66 70 -60 120 -64 168C-50 178 -26 170 -2 176Z" fill="url(#tFlag)"/><path d="M-60 26C-66 70 -60 120 -64 168" stroke="#5a0a10" stroke-width="2" fill="none" opacity=".5"/><g transform="translate(-33 88)"><circle r="15" fill="none" stroke="#f7efe4" stroke-width="2.6"/><polygon points="${star8(0, 0, 10.5, 4.6)}" fill="#f7efe4"/></g><path d="M-64 168C-50 178 -26 170 -2 176" stroke="#e9c97a" stroke-width="3" stroke-dasharray="2 2" fill="none"/></g>
${tufts}
<polygon points="0,86 120,86 400,700 60,700" fill="url(#tBeam)"/>
<rect x="10" y="376" width="380" height="14" rx="2" fill="#6a4228"/><rect x="10" y="376" width="380" height="2" fill="#d6a46a" opacity=".6"/>
<rect x="16" y="390" width="368" height="180" fill="url(#tBench)"/>
${[24, 146, 268].map(x => `<rect x="${x}" y="404" width="108" height="150" rx="2" fill="none" stroke="#6a4228" stroke-width="2"/><rect x="${x + 8}" y="412" width="92" height="134" rx="2" fill="#2a170c" stroke="#120904" stroke-width="1"/>`).join('')}
<g transform="translate(200 478)" stroke="url(#tGold)" stroke-width="2.4" fill="none"><path d="M0 -38V30M-16 30H16M-30 -26H30"/><path d="M-30 -26L-40 -4H-20ZM30 -26L20 -4H40Z"/><path d="M-41 -4Q-30 8 -19 -4M19 -4Q30 8 41 -4"/><circle cx="0" cy="-41" r="3" fill="url(#tGold)"/></g>
${[118, 200, 282].map(x => `<path d="M${x} 378C${x} 362 ${x - 6} 352 ${x - 14} 346" stroke="#121212" stroke-width="2.4" fill="none"/><ellipse cx="${x - 16}" cy="345" rx="4" ry="3" fill="#0b0b0b"/>`).join('')}
<rect y="570" width="400" height="130" fill="url(#tFloor)"/><path d="M16 572H384" stroke="#5a3a24" stroke-width="1" opacity=".6"/>
<g opacity=".95"><rect y="618" width="400" height="10" fill="#0a0604"/>${Array.from({ length: 20 }, (_, i) => `<rect x="${i * 21 + 4}" y="628" width="6" height="72" fill="#0a0604"/>`).join('')}<rect y="618" width="400" height="1.4" fill="#5a3a24" opacity=".5"/></g>
<g>${dust}</g>
<rect width="400" height="700" fill="url(#tBeam)" opacity=".15"/>
</svg>`;
}


/* ---------- the city at night: where to go after the hearing ---------- */
function citySVG() {
  const r = seeded(91); let blocks = '', lit = '', lights = '', stars = '';
  for (let i = 0; i < 30; i++) stars += `<circle cx="${(r() * 400).toFixed(1)}" cy="${(r() * 110).toFixed(1)}" r="${(.4 + r() * .9).toFixed(2)}" fill="#fff" opacity="${(.25 + r() * .6).toFixed(2)}"/>`;
  for (let y = 112; y < 520; y += 22) for (let x = -6; x < 404; x += 24) {
    if (r() < .18) continue;
    const w = 14 + r() * 8, h = 12 + r() * 8, c = ['#141b2e', '#172036', '#111829'][Math.floor(r() * 3)];
    blocks += `<rect x="${(x + r() * 3).toFixed(1)}" y="${(y + r() * 3).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" fill="${c}"/>`;
    for (let k = 0; k < 3; k++) if (r() > .45) lit += `<rect x="${(x + 2 + r() * (w - 4)).toFixed(1)}" y="${(y + 2 + r() * (h - 4)).toFixed(1)}" width="1.8" height="1.8" fill="#f3c66b" opacity="${(.35 + r() * .6).toFixed(2)}"/>`;
  }
  const roads = ['M0 300C80 290 160 320 200 330S320 360 400 350', 'M40 112C60 200 90 260 110 330S120 450 140 520', 'M260 112C300 200 330 260 340 330S360 450 380 520', 'M0 200C100 190 240 215 400 205', 'M0 440C120 430 260 450 400 430'];
  roads.forEach(d => { lights += `<path d="${d}" stroke="#1e2942" stroke-width="7" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#f3b45a" stroke-width="1.4" fill="none" stroke-dasharray="1.2 9" opacity=".8"/>`; });
  const icon = (k, col) => ICON[k].replace('<svg ', `<svg x="-7.5" y="-29.5" width="15" height="15" color="${col}" `);
  const pin = (id, x, y, k, label, col, glow) => `<g class="pin" id="pin-${id}" transform="translate(${x} ${y})"><circle r="22" fill="${glow}" opacity=".35"/><ellipse cy="1" rx="6" ry="2" fill="#000" opacity=".5"/><path d="M0 0C-8 -10 -12 -15 -12 -22A12 12 0 1 1 12 -22C12 -15 8 -10 0 0Z" fill="${col}" stroke="#0b0f1c" stroke-width="1.2"/>${icon(k, '#170f08')}<g transform="translate(0 14)"><rect x="${-label.length * 2.9 - 6}" y="-8" width="${label.length * 5.8 + 12}" height="15" rx="7.5" fill="#0b0f1c" fill-opacity=".85" stroke="${col}" stroke-opacity=".6"/><text y="3" text-anchor="middle" font-size="9" font-weight="700" fill="#f2e7d3" font-family="InterH,sans-serif">${label}</text></g></g>`;
  return `<svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-label="Boğazkent, gece">
<defs><linearGradient id="cySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b1a"/><stop offset="1" stop-color="#1a2244"/></linearGradient>
<linearGradient id="cyWater" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d2e48"/><stop offset=".5" stop-color="#0a2238"/><stop offset="1" stop-color="#123a58"/></linearGradient>
<radialGradient id="cyNeon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff4fa3" stop-opacity=".55"/><stop offset="1" stop-color="#ff4fa3" stop-opacity="0"/></radialGradient>
<radialGradient id="cyGold" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".6"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
<radialGradient id="cyVig" cx=".5" cy=".6" r=".7"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient></defs>
<rect width="400" height="520" fill="#0c1222"/><rect width="400" height="112" fill="url(#cySky)"/>${stars}
<circle cx="70" cy="52" r="15" fill="#f4ecd2"/><circle cx="76" cy="48" r="13" fill="#0d1430"/>
<path d="M0 112C60 96 90 104 140 92S240 86 300 98S370 92 400 100V114H0Z" fill="#0f1528"/>
${blocks}${lit}${lights}
<path d="M300 104C285 210 262 268 214 330S96 440 52 540" stroke="#05080f" stroke-width="88" fill="none"/>
<path d="M300 104C285 210 262 268 214 330S96 440 52 540" stroke="url(#cyWater)" stroke-width="76" fill="none"/>
<path d="M300 104C285 210 262 268 214 330S96 440 52 540" stroke="#7fb4dc" stroke-width="1" stroke-dasharray="14 22" fill="none" opacity=".25" class="cy-flow"/>
<path d="M286 170C276 230 250 280 214 320" stroke="#e8c27a" stroke-width="1" stroke-dasharray="3 10" fill="none" opacity=".35"/>
<g><path d="M222 226L332 254" stroke="#0b0f1c" stroke-width="6"/><path d="M222 226L332 254" stroke="#c9a45c" stroke-width="2.2"/><path d="M236 230Q277 262 318 250M236 230V212M318 250V232M236 212Q277 252 318 232" stroke="#e8c27a" stroke-width=".8" fill="none" opacity=".8"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => `<circle cx="${(226 + k * 12.5).toFixed(1)}" cy="${(227 + k * 3.2).toFixed(1)}" r="1.3" fill="#ffd98f"/>`).join('')}</g>
<ellipse cx="248" cy="382" rx="60" ry="40" fill="url(#cyNeon)"/><text x="248" y="358" text-anchor="middle" font-size="15" font-family="AntonH,Impact,sans-serif" fill="#ffd3ea" stroke="#ff4fa3" stroke-width=".8" letter-spacing="3" class="cy-neon">LALE</text>
<ellipse cx="92" cy="318" rx="56" ry="38" fill="url(#cyGold)"/>
${pin('selcuk', 70, 190, 'dinner', 'Selçuk\'un köşkü', '#9fb7e0', '#9fb7e0')}
${pin('cem', 348, 196, 'news', 'Cem · meyhane', '#c9d6a0', '#c9d6a0')}
${pin('adliye', 96, 318, 'building', 'Adliye · mesai, nöbet', '#d4ae62', '#ffcf7a')}
${pin('lale', 252, 396, 'chip', 'Lale · alt kat', '#ff7ab8', '#ff4fa3')}
${pin('ev', 344, 470, 'home', 'Ev', '#f3dc9c', '#ffcf7a')}
<g class="rain">${Array.from({ length: 36 }, () => `<path d="M${(r() * 400).toFixed(1)} ${(r() * 500).toFixed(1)}l-4 13" stroke="rgba(190,205,255,.18)" stroke-width="1"/>`).join('')}</g>
<rect width="400" height="520" fill="url(#cyVig)"/>
</svg>`;
}

/* ---------- scene controller ---------- */
const Scene = {
  mode: '', cur: null, expr: null,
  setMode(m) { this.mode = m; this.cur = null; const s = $('#stage'); if (s) { s.dataset.mode = m; s.dataset.cam = ''; } },
  court() { if (this.mode === 'court') return; $('#scene').innerHTML = courtSVG(); this.setMode('court'); },
  home() { $('#scene').innerHTML = homeSVG(); this.setMode('home'); },
  city() { $('#scene').innerHTML = citySVG(); this.setMode('city'); },
  tone(t) { $('#tint').className = 't-' + (t || 'noon'); },
  audience(level, seed) { if (this.mode !== 'court') return; $('#sc-aud').innerHTML = audienceSVG(level, seed); $('#sc-standers').innerHTML = standersSVG(level, seed); },
  slot(sel, key, x, y, sc) { const g = $(sel); if (!g) return; if (!key) { g.innerHTML = ''; return; } const r = portraitParts(CH[key].p, { expr: CH[key].expr }); g.innerHTML = `<g transform="translate(${x} ${y}) scale(${sc})"><defs>${r.defs}</defs>${r.body}</g>`; },
  lawyer(key) { this.slot('#sc-def', key, 22, 292, .42); },
  complainant(key) { this.slot('#sc-cmp', key, 294, 292, .42); },
  detained(on) { const g = $('#sc-gend'); if (g) g.style.display = on ? '' : 'none'; },
  clock(min) { const hh = $('#sc-hh'), mh = $('#sc-mh'); if (!hh) return; hh.setAttribute('transform', `rotate(${((min / 60) % 12) * 30})`); mh.setAttribute('transform', `rotate(${(min % 60) * 6})`); },
  draw(key, expr) { const r = portraitParts(CH[key].p, { expr }); return `<g transform="translate(120 270) scale(.8)"><defs>${r.defs}</defs>${r.body}</g>`; },
  async stand(key, expr) {
    if (this.mode !== 'court') return;
    const g = $('#sc-stand'); if (!g) return;
    expr = expr || (key && CH[key].expr) || 'neutral';
    if (this.cur === key) { this.setExpr(expr); return; }
    if (this.cur) { g.classList.remove('in'); g.classList.add('out'); await sleep(300); }
    this.cur = key; this.expr = expr;
    g.classList.remove('out', 'in'); g.innerHTML = key ? this.draw(key, expr) : '';
    void g.getBoundingClientRect(); if (key) g.classList.add('in');
  },
  setExpr(expr) { if (!this.cur || !expr || this.expr === expr || this.mode !== 'court') return; this.expr = expr; const g = $('#sc-stand'); if (!g) return; g.innerHTML = this.draw(this.cur, expr); if (['shock', 'angry', 'scared', 'grief'].includes(expr)) { g.classList.remove('jolt'); void g.getBoundingClientRect(); g.classList.add('jolt'); } },
  spot(on) { const s = $('#sc-spot'); if (s) s.style.opacity = on ? '1' : '.55'; },
  phone(on) { const p = $('#sc-phone'); if (p) p.classList.toggle('alert', !!on); }
};
