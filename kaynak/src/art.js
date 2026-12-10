/* ---------- icons ---------- */
const I = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  speak: I('<path d="M4 5h16v10H10l-5 4v-4H4z"/>'),
  witness: I('<circle cx="12" cy="7.5" r="3.5"/><path d="M5 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5"/>'),
  video: I('<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>'),
  doc: I('<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7"/>'),
  lab: I('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 15h9"/>'),
  signal: I('<path d="M12 21v-9"/><path d="M8.5 8.5a5 5 0 0 1 7 0M5.5 5.5a9 9 0 0 1 13 0"/><circle cx="12" cy="11" r="1"/>'),
  q: I('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.2v.3"/>'),
  scale: I('<path d="M12 3v18M7 21h10M4 7h16"/><path d="M6 7l-3 6a3 3 0 0 0 6 0zM18 7l-3 6a3 3 0 0 0 6 0z"/>'),
  phone: I('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
  env: I('<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 7l9 6 9-6"/>'),
  notes: I('<path d="M5 3h12l2 2v16H5z"/><path d="M9 8h7M9 12h7M9 16h4"/>'),
  folder: I('<path d="M3 6h6l2 2h10v11H3z"/>'),
  menu: I('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  sound: I('<path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>'),
  mute: I('<path d="M4 10v4h4l5 4V6l-5 4z"/><path d="M17 9l5 6M22 9l-5 6"/>'),
  exit: I('<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>'),
  hour: I('<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>'),
  wave: I('<path d="M3 12h1M7 8v8M11 5v14M15 9v6M19 7v10"/>'),
  check: I('<path d="M5 12l5 5 9-10"/>'),
  x: I('<path d="M6 6l12 12M18 6L6 18"/>'),
  alert: I('<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.2"/>'),
  building: I('<path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2 9l10-6 10 6z"/>'),
  coin: I('<circle cx="12" cy="12" r="9"/><path d="M10.5 7v10c3 0 5-2 5.3-4.6M8 11.3l6-2.3M8 14.3l6-2.3"/>'),
  home: I('<path d="M3 11l9-8 9 8M5 9.5V21h14V9.5"/><path d="M12 18s-3-1.8-3-4a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 2.2-3 4-3 4z"/>'),
  bank: I('<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>'),
  mega: I('<path d="M3 10v4h3l9 5V5L6 10z"/><path d="M18 9a4 4 0 0 1 0 6"/>'),
  gift: I('<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M12 9v12M3 13h18M12 9c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z"/>'),
  letter: I('<path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/>'),
  badge: I('<path d="M12 3l7 3v6c0 4-3 7.5-7 9-4-1.5-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>'),
  eye: I('<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  star: I('<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z"/>'),
  cal: I('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3M13 14h3M8 17h3"/>'),
  moon: I('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
  chip: I('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21M5.6 5.6l2.5 2.5M15.9 15.9l2.5 2.5M5.6 18.4l2.5-2.5M15.9 8.1l2.5-2.5"/>'),
  brief: I('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12.5h18"/>'),
  dinner: I('<path d="M5 3v7a2 2 0 0 0 2 2v9M9 3v7a2 2 0 0 1-2 2M7 3v6M17 21V3c-2 1.5-3 4-3 7v3h3"/>'),
  news: I('<path d="M4 5h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v10a2 2 0 0 1-2 2M7.5 9h6M7.5 12.5h6M7.5 16h4"/>'),
  gavel: I('<path d="M13.5 4.5l6 6M11 7l6 6M12.2 5.8l-4.4 4.4 6 6 4.4-4.4M10.5 12.5L3.5 19.5"/><path d="M13 21h8"/>')
};
const TAGICON = { kamuoyu: 'mega', devlet: 'building', para: 'coin', aile: 'home', delil: 'doc' };

/* ---------- meter icons: the shape fills like a vessel ---------- */
const MSHAPE = {
  para: '<circle cx="20" cy="20" r="15.5"/>',
  aile: '<path d="M20 4.5L36.5 18H32.5V35.5H7.5V18H3.5Z"/>',
  devlet: '<path d="M20 3.5L37 12.5H3Z"/><rect x="4.5" y="13.5" width="31" height="3"/><rect x="6.5" y="17.5" width="4.5" height="13"/><rect x="13.7" y="17.5" width="4.5" height="13"/><rect x="21.8" y="17.5" width="4.5" height="13"/><rect x="29" y="17.5" width="4.5" height="13"/><rect x="3.5" y="31" width="33" height="5"/>',
  kamuoyu: '<circle cx="20" cy="10.5" r="5.5"/><path d="M9.5 35c0-7.5 4.6-12 10.5-12s10.5 4.5 10.5 12Z"/><circle cx="8" cy="15" r="4.2"/><path d="M.5 35c0-6 3-9.2 7.5-9.2 1.9 0 3.5.5 4.7 1.4-1.6 2.3-2.5 5-2.6 7.8Z"/><circle cx="32" cy="15" r="4.2"/><path d="M39.5 35c0-6-3-9.2-7.5-9.2-1.9 0-3.5.5-4.7 1.4 1.6 2.3 2.5 5 2.6 7.8Z"/>'
};
const MGLYPH = {
  para: '<circle cx="20" cy="20" r="12" fill="none" stroke="rgba(30,18,8,.35)" stroke-width="1.2"/><path d="M17.5 11.5v16c4.8 0 7.8-3 8.2-7.4M13.6 18.6l8.6-3.3M13.6 22.6l8.6-3.3" fill="none" stroke="rgba(30,18,8,.55)" stroke-width="2" stroke-linecap="round"/>',
  aile: '<path d="M20 31s-5.8-3.6-5.8-7.7a3.1 3.1 0 0 1 5.8-1.5 3.1 3.1 0 0 1 5.8 1.5c0 4.1-5.8 7.7-5.8 7.7z" fill="rgba(30,18,8,.45)"/>',
  devlet: '', kamuoyu: ''
};
let MUID = 0;
function meterSVG(k) {
  const u = 'm' + (++MUID);
  return `<svg viewBox="0 0 40 40" aria-hidden="true"><defs><clipPath id="${u}c">${MSHAPE[k]}</clipPath><linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7de98"/><stop offset="1" stop-color="#b6853a"/></linearGradient><linearGradient id="${u}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8f78"/><stop offset="1" stop-color="#a3262a"/></linearGradient></defs><g clip-path="url(#${u}c)"><rect width="40" height="40" fill="rgba(255,236,200,.1)"/><rect class="fl" width="40" height="40" fill="url(#${u}g)" data-g="url(#${u}g)" data-r="url(#${u}r)"/></g><g fill="none" stroke="rgba(243,220,156,.28)" stroke-width=".8">${MSHAPE[k]}</g>${MGLYPH[k]}</svg>`;
}
function miniMeter(k, col) { return `<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="${col || '#d4ae62'}">${MSHAPE[k]}</g></svg>`; }

/* ---------- portraits: one parametric bust, lit from the windows on the left ---------- */
const SK = { pale: '#f0cfb0', light: '#e3b48f', tan: '#cf9a70', olive: '#b98858', brown: '#946240', dark: '#6b4429' };
const HC = { black: '#16100c', dark: '#2a1b12', brown: '#4a2f1e', auburn: '#6b3420', gray: '#8e8983', salt: '#6e6963', white: '#d8d4cd', blond: '#d6bc78' };
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255;
  const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
  r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
const HEADS = {
  oval: 'M60 98C60 58 80 46 100 46C120 46 140 58 140 98C140 134 124 162 100 166C76 162 60 134 60 98Z',
  square: 'M60 96C60 56 80 46 100 46C120 46 140 56 140 96L139 128C137 152 120 164 100 166C80 164 63 152 61 128Z',
  round: 'M57 100C57 58 80 46 100 46C120 46 143 58 143 100C143 140 124 163 100 165C76 163 57 140 57 100Z',
  long: 'M63 96C63 56 82 44 100 44C118 44 137 56 137 96C137 136 123 166 100 172C77 166 63 136 63 96Z',
  narrow: 'M63 98C63 58 82 46 100 46C118 46 137 58 137 98C137 134 122 162 100 167C78 162 63 134 63 98Z',
  child: 'M56 106C56 62 78 48 100 48C122 48 144 62 144 106C144 140 126 160 100 162C74 160 56 140 56 106Z'
};
const EXPR = {
  neutral: { b: 'neutral', e: 'normal', m: 'neutral' }, sad: { b: 'sad', e: 'tired', m: 'sad' }, smug: { b: 'smug', e: 'narrow', m: 'smirk' },
  scared: { b: 'worried', e: 'wide', m: 'tight' }, angry: { b: 'angry', e: 'narrow', m: 'grim' }, happy: { b: 'raised', e: 'normal', m: 'smile' },
  stern: { b: 'angry', e: 'normal', m: 'tight' }, shock: { b: 'raised', e: 'wide', m: 'open' }, grief: { b: 'sad', e: 'closed', m: 'sad' },
  calm: { b: 'neutral', e: 'normal', m: 'smile0' }
};
const BROWS = {
  neutral: ['M74 97Q84 92 95 96', 'M105 96Q116 92 126 97'], sad: ['M74 98Q85 96 95 91', 'M105 91Q115 96 126 98'],
  worried: ['M74 97Q85 94 95 91', 'M105 91Q115 94 126 97'], angry: ['M74 92Q85 95 96 99.5', 'M104 99.5Q115 95 126 92'],
  raised: ['M74 93Q84 86 95 91', 'M105 91Q116 86 126 93'], smug: ['M74 97Q84 93 95 96', 'M105 92Q116 86 126 93']
};
const MOUTHS = { neutral: 'M90 146Q100 148.5 110 146', sad: 'M90 149Q100 142.5 110 149', smile: 'M88 144Q100 154 112 144', smile0: 'M90 146Q100 150 110 145', smirk: 'M90 147Q103 148.5 112 141', tight: 'M91 146.5L109 146.5', grim: 'M89 148Q100 144.5 111 148' };
let PID = 0;

function eyesSVG(e, y, child) {
  let s = '';
  for (const cx of [84, 116]) {
    if (e === 'closed') { s += `<path d="M${cx - 7} ${y}Q${cx} ${y + 3.5} ${cx + 7} ${y}" stroke="#3a2418" stroke-width="1.8" fill="none" stroke-linecap="round"/>`; continue; }
    const ry = e === 'narrow' ? 2.6 : e === 'wide' ? 5.4 : child ? 5.4 : 4.2, rx = child ? 8 : 7.4, ir = e === 'wide' ? 2.9 : child ? 4.2 : 3.5;
    s += `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}" fill="#f3ece1"/><ellipse cx="${cx + .4}" cy="${y + .3}" rx="${ir}" ry="${Math.min(ir, ry + .2)}" fill="#3a2617"/><circle cx="${cx - .8}" cy="${y - 1}" r="1" fill="#fff" opacity=".85"/><path d="M${cx - rx - .6} ${y - .4}Q${cx} ${y - ry - 2.8} ${cx + rx + .6} ${y - .4}" stroke="#2a1a12" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    if (e === 'tired') s += `<path d="M${cx - 6} ${y + 5.6}Q${cx} ${y + 8.6} ${cx + 6} ${y + 5.6}" stroke="rgba(70,35,20,.35)" stroke-width="1.2" fill="none"/>`;
  }
  return s;
}
function torsoSVG(o, id, sh2) {
  const c = o.c || '#3a3a3a', sh = o.s || '#ece6da';
  let s = `<path d="M8 240C10 206 34 190 64 184C78 181 88 180 100 180C112 180 122 181 136 184C166 190 190 206 192 240Z" fill="url(#${id}cl)"/>`;
  const lap = (x1, x2, x3) => `<path d="M84 181L${x1} 197L${x2} 204L99 232Z" fill="${shade(c, -.2)}"/><path d="M116 181L${200 - x1} 197L${200 - x2} 204L101 232Z" fill="${shade(c, -.2)}"/><path d="M84 181L${x1} 197" stroke="rgba(255,236,200,.18)" stroke-width="1"/>`;
  switch (o.t) {
    case 'suit': s += `<path d="M85 182L100 220L115 182Q100 190 85 182Z" fill="${sh}"/><path d="M97 191L103 191L106 226L100 236L94 226Z" fill="${o.tie || '#5a1a20'}"/><path d="M95 184L105 184L103 192L97 192Z" fill="${shade(o.tie || '#5a1a20', -.25)}"/>` + lap(69, 79); break;
    case 'suitopen': s += `<path d="M85 182L100 218L115 182Q100 190 85 182Z" fill="${sh}"/><path d="M86 181L94 196L100 187L106 196L114 181" fill="${shade(sh, -.12)}"/>` + lap(70, 80); break;
    case 'robe':
      s += `<path d="M88 184L100 214L112 184Q100 192 88 184Z" fill="#efeae0"/><path d="M98 190L102 190L104 213L100 219L96 213Z" fill="#1c1c22"/><path d="M84 181Q74 205 70 240L87 240Q89 214 98 194Z" fill="${o.col}"/><path d="M116 181Q126 205 130 240L113 240Q111 214 102 194Z" fill="${o.col}"/><path d="M84 181Q74 205 70 240" stroke="rgba(255,236,200,.22)" stroke-width="1" fill="none"/><path d="M60 214Q66 226 64 240M140 214Q134 226 136 240" stroke="rgba(0,0,0,.35)" stroke-width="2" fill="none"/>`;
      if (o.cord) s += `<path d="M150 190Q130 214 112 226" stroke="#d9b45a" stroke-width="4.2" fill="none" stroke-linecap="round"/><path d="M150 190Q131 215 114 228" stroke="#9c782b" stroke-width="1.4" fill="none" stroke-dasharray="2 2.6"/><circle cx="150" cy="189" r="3.8" fill="#ecc96f"/><path d="M112 226l-3 9M115 228l-1 9" stroke="#d9b45a" stroke-width="1.6"/>`;
      break;
    case 'jacket': case 'leather':
      s += `<path d="M86 183Q100 194 114 183L112 192Q100 200 88 192Z" fill="${sh}"/><path d="M100 196V240" stroke="${shade(c, -.35)}" stroke-width="2"/><path d="M84 180L72 192L90 202Z" fill="${shade(c, .08)}"/><path d="M116 180L128 192L110 202Z" fill="${shade(c, -.1)}"/>`;
      if (o.t === 'leather') s += `<path d="M40 206Q52 196 66 192" stroke="rgba(255,236,200,.25)" stroke-width="2" fill="none"/>`;
      break;
    case 'overalls': s += `<path d="M86 183Q100 194 114 183L112 192Q100 200 88 192Z" fill="${shade(c, .15)}"/><rect x="88" y="208" width="24" height="18" rx="2" fill="${shade(c, -.15)}"/><path d="M70 186L82 240M130 186L118 240" stroke="${shade(c, -.25)}" stroke-width="5"/><circle cx="78" cy="214" r="5" fill="rgba(0,0,0,.25)"/><circle cx="126" cy="226" r="7" fill="rgba(0,0,0,.2)"/>`; break;
    case 'uniform': s += `<path d="M86 181L95 198L100 188L105 198L114 181" fill="${shade(c, .12)}"/><path d="M100 190V240" stroke="${shade(c, -.3)}" stroke-width="1.5"/><path d="M40 192L66 186L64 194L42 200Z" fill="${shade(c, .2)}"/><path d="M160 192L134 186L136 194L158 200Z" fill="${shade(c, .2)}"/><path d="M122 204l9 0 0 8q-4.5 5-9 0z" fill="#d8b45a"/>`; break;
    case 'sweater': s += `<path d="M83 181Q100 197 117 181" stroke="${shade(c, -.25)}" stroke-width="6" fill="none"/><path d="M30 228H170" stroke="${shade(c, -.2)}" stroke-width="1" opacity=".5"/>`; break;
    case 'vest': s += `<path d="M86 181L95 198L100 188L105 198L114 181" fill="${shade(sh, -.1)}"/><path d="M62 186L90 240H46Z" fill="${c}"/><path d="M138 186L110 240H154Z" fill="${shade(c, -.12)}"/><circle cx="96" cy="214" r="1.8" fill="#222"/><circle cx="96" cy="228" r="1.8" fill="#222"/>`; break;
    case 'puffer':
      s += `<path d="M85 182Q100 200 115 182L113 194Q100 204 87 194Z" fill="${sh}"/>`;
      s += `<path d="M66 190Q70 172 84 174L92 196Q96 202 99 204L88 204Q74 200 66 190Z" fill="${shade(c, -.18)}"/><path d="M134 190Q130 172 116 174L108 196Q104 202 101 204L112 204Q126 200 134 190Z" fill="${shade(c, -.25)}"/><path d="M70 184Q78 176 85 178M130 184Q122 176 115 178" stroke="rgba(255,240,220,.15)" stroke-width="1.6" fill="none"/><path d="M100 204V240" stroke="${shade(c, -.5)}" stroke-width="2.4"/><rect x="98" y="204" width="4" height="7" rx="1" fill="#8d8a86"/><path d="M89 186Q100 197 111 186" stroke="${o.rim || '#c0503c'}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
      for (const y of [206, 222, 238]) s += `<path d="M${y > 230 ? 10 : 20} ${y}Q60 ${y - 7} 98 ${y - 2}M102 ${y - 2}Q140 ${y - 7} ${y > 230 ? 190 : 180} ${y}" stroke="${shade(c, -.4)}" stroke-width="1.6" fill="none" opacity=".8"/><path d="M${y > 230 ? 14 : 24} ${y - 4}Q60 ${y - 11} 96 ${y - 6}M104 ${y - 6}Q140 ${y - 11} ${y > 230 ? 186 : 176} ${y - 4}" stroke="rgba(255,240,220,.12)" stroke-width="2" fill="none"/>`;
      break;
    case 'cardigan': s += `<path d="M86 182Q100 192 114 182L100 222Z" fill="${sh}"/><path d="M84 181L100 224L116 181" stroke="${shade(c, -.25)}" stroke-width="3" fill="none"/><circle cx="100" cy="230" r="2" fill="${shade(c, -.4)}"/>`; break;
    case 'blazer': s += `<path d="M86 182Q100 194 114 182L100 216Z" fill="${sh}"/>` + lap(72, 81); break;
    case 'coat': s += `<path d="M80 178L70 200L92 212L100 190Z" fill="${shade(c, .1)}"/><path d="M120 178L130 200L108 212L100 190Z" fill="${shade(c, -.08)}"/>`; break;
    default: s += `<path d="M86 181L95 198L100 188L105 198L114 181" fill="${shade(c, .15)}"/>`;
  }
  s += `<path d="M8 240C10 206 34 190 64 184" stroke="url(#${id}rim)" stroke-width="3" fill="none"/>`;
  return s;
}
function hairBack(h, col) {
  switch (h.s) {
    case 'long': return `<path d="M55 102C49 50 151 50 145 102C151 152 152 196 160 222L40 222C48 196 49 152 55 102Z" fill="${col}"/>`;
    case 'bob': return `<path d="M53 100C49 50 151 50 147 100C150 130 148 152 141 162L59 162C52 152 50 130 53 100Z" fill="${col}"/>`;
    case 'bun': return `<circle cx="100" cy="40" r="17" fill="${col}"/><circle cx="95" cy="35" r="6" fill="${shade(col, .18)}" opacity=".5"/>`;
    case 'pigtails': return `<ellipse cx="48" cy="134" rx="13" ry="25" fill="${col}" transform="rotate(14 48 134)"/><ellipse cx="152" cy="134" rx="13" ry="25" fill="${col}" transform="rotate(-14 152 134)"/>`;
    default: return '';
  }
}
function hairFront(h, col) {
  const hi = shade(col, .22);
  switch (h.s) {
    case 'short': return `<path d="M59 100C55 60 82 42 104 42C128 42 147 60 141 100C138 84 131 73 119 68C105 74 85 72 72 70C64 77 61 87 59 100Z" fill="${col}"/>`;
    case 'buzz': return `<path d="M60 96C58 60 82 46 100 46C118 46 142 60 140 96C136 78 124 66 100 64C76 66 64 78 60 96Z" fill="${col}" opacity=".6"/>`;
    case 'side': return `<path d="M59 102C53 58 90 38 112 42C135 46 149 62 141 102C138 84 132 74 123 70C109 66 90 70 78 60C70 72 63 86 59 102Z" fill="${col}"/><path d="M80 58Q96 52 118 54" stroke="${hi}" stroke-width="1.4" fill="none" opacity=".6"/>`;
    case 'slick': return `<path d="M59 98C57 56 91 40 112 42C135 44 145 62 141 98C135 72 119 57 100 57C82 57 66 70 59 98Z" fill="${col}"/><path d="M72 62Q96 48 128 56M76 70Q98 56 132 64" stroke="${hi}" stroke-width="1.3" fill="none" opacity=".55"/>`;
    case 'balding': return `<path d="M57 114C55 96 59 84 66 79L68 114Z" fill="${col}"/><path d="M143 114C145 96 141 84 134 79L132 114Z" fill="${col}"/><ellipse cx="90" cy="60" rx="16" ry="6" fill="#fff" opacity=".13"/>`;
    case 'bald': return `<ellipse cx="90" cy="60" rx="16" ry="6" fill="#fff" opacity=".15"/>`;
    case 'curly': { let d = `<path d="M58 100C56 62 82 50 100 50C118 50 144 62 142 100C136 80 122 70 100 70C78 70 64 80 58 100Z" fill="${col}"/>`; for (let i = 0; i <= 8; i++) { const a = Math.PI * (1 - i / 8); d += `<circle cx="${(100 + Math.cos(a) * 42).toFixed(1)}" cy="${(90 - Math.sin(a) * 42).toFixed(1)}" r="11" fill="${col}"/>`; } return d + `<path d="M72 60Q84 52 96 54" stroke="${hi}" stroke-width="1.4" fill="none" opacity=".5"/>`; }
    case 'crop': return `<path d="M62 108C60 98 60 90 62 84L67 108Z" fill="${col}" opacity=".5"/><path d="M138 108C140 98 140 90 138 84L133 108Z" fill="${col}" opacity=".5"/><path d="M60 94C54 62 66 40 84 36C92 30 104 30 112 34C130 34 150 52 141 94C139 88 136 84 132 80L129 89L123 80L118 90L111 81L106 91L99 82L93 92L88 83L82 91L77 83L72 89L67 83C64 86 61 90 60 94Z" fill="${col}"/><path d="M70 56Q90 42 116 46M74 66Q98 54 130 60" stroke="${hi}" stroke-width="1.4" fill="none" opacity=".45"/><path d="M82 74L88 86M98 74L102 86M114 74L116 84M128 72L129 80" stroke="${shade(col, -.3)}" stroke-width="1.4" fill="none" opacity=".7"/>`;
    case 'fringe': return `<path d="M58 102C54 60 80 42 102 42C126 42 148 58 142 102C140 92 137 85 133 80L128 84L124 77L118 83L112 76L106 82L100 75L94 82L88 76L82 83L76 77L71 84L66 80C62 86 59 93 58 102Z" fill="${col}"/><path d="M78 56Q100 47 124 54M84 64Q102 58 120 63" stroke="${hi}" stroke-width="1.3" fill="none" opacity=".5"/>`;
    case 'messy': return `<path d="M58 100L56 72L68 76L70 52L84 62L92 44L104 58L116 44L121 61L134 52L133 73L145 70L142 100C136 82 120 72 100 72C80 72 64 82 58 100Z" fill="${col}"/>`;
    case 'pompadour': return `<path d="M59 98C57 60 74 30 104 27C132 25 150 44 141 98C137 76 128 66 116 63C103 59 86 62 74 69C65 77 61 86 59 98Z" fill="${col}"/><path d="M78 44Q102 30 128 40M84 52Q104 42 126 50" stroke="${shade(col, .35)}" stroke-width="2" fill="none" opacity=".7"/><path d="M60 98C60 84 64 76 70 72" stroke="${shade(col, -.4)}" stroke-width="3" fill="none" opacity=".6"/>`;
    case 'long': return `<path d="M60 104C57 60 96 44 116 48C139 54 146 76 140 104C132 80 116 66 98 66C84 74 69 87 60 104Z" fill="${col}"/><path d="M82 56Q100 48 120 54" stroke="${hi}" stroke-width="1.4" fill="none" opacity=".5"/>`;
    case 'bob': return `<path d="M58 106C54 62 84 46 104 46C130 46 148 64 142 106C138 84 126 70 110 66C96 72 78 82 58 106Z" fill="${col}"/>`;
    case 'bun': return `<path d="M60 98C58 58 86 46 100 46C114 46 142 58 140 98C134 72 118 60 100 60C82 60 66 72 60 98Z" fill="${col}"/><path d="M100 48V60" stroke="${shade(col, -.3)}" stroke-width="1.2"/>`;
    case 'pigtails': return `<path d="M57 106C55 62 82 48 100 48C118 48 145 62 143 106C137 82 121 72 100 70C79 72 63 82 57 106Z" fill="${col}"/><circle cx="58" cy="108" r="4" fill="#e85a5a"/><circle cx="142" cy="108" r="4" fill="#e85a5a"/>`;
    case 'cap': return `<path d="M58 112C56 100 58 92 62 88L66 112Z" fill="${col}"/><path d="M142 112C144 100 142 92 138 88L134 112Z" fill="${col}"/><path d="M55 95C55 56 145 50 149 86C161 87 168 93 163 98C143 101 100 100 55 99Z" fill="${h.cap || '#3b3631'}"/><path d="M57 96C92 98 132 98 163 97" stroke="rgba(0,0,0,.35)" stroke-width="1.5" fill="none"/><path d="M70 66Q100 54 132 62" stroke="rgba(255,236,200,.12)" stroke-width="2" fill="none"/>`;
    default: return '';
  }
}
function beardSVG(t, col) {
  const must = `<path d="M85 140Q92 134.5 100 136.5Q108 134.5 115 140Q111 143.5 100 141.3Q89 143.5 85 140Z" fill="${col}"/>`;
  const thick = `<path d="M81 142Q89 132 100 135.5Q111 132 119 142Q121 149 116.5 151Q111 143.5 100 142.5Q89 143.5 83.5 151Q79 149 81 142Z" fill="${col}"/>`;
  const full = `<path d="M61 112C61 150 77 171 100 175C123 171 139 150 139 112C136 133 128 149 116 154Q100 160 84 154C72 149 64 133 61 112Z" fill="${col}"/><path d="M84 153Q100 160 116 153L113 160Q100 166 87 160Z" fill="${col}"/>`;
  switch (t) {
    case 'mustache': return must;
    case 'thick': return thick;
    case 'full': return full + must;
    case 'stubble': return `<g opacity=".24">${full}${must}</g>`;
    case 'shadow': return `<g opacity=".2">${full}</g><g opacity=".42">${must}<path d="M91 154Q100 166 109 154Q100 159 91 154Z" fill="${col}"/></g>`;
    case 'goatee': return `<path d="M91 152Q100 168 109 152Q100 157 91 152Z" fill="${col}"/>` + must;
    default: return '';
  }
}
function glassesSVG(t) {
  if (!t) return '';
  const st = t === 'thin' ? '#b8924a' : '#1f1712', w = t === 'thin' ? 1.4 : 2.1;
  const lens = t === 'round' ? `<circle cx="84" cy="108" r="10.5"/><circle cx="116" cy="108" r="10.5"/>` : `<rect x="72.5" y="100.5" width="23" height="15" rx="${t === 'thin' ? 6 : 3}"/><rect x="104.5" y="100.5" width="23" height="15" rx="${t === 'thin' ? 6 : 3}"/>`;
  return `<g fill="rgba(220,235,255,.1)" stroke="${st}" stroke-width="${w}">${lens}</g><path d="M95 107Q100 104 105 107M73 105L60 103M127 105L140 103" stroke="${st}" stroke-width="${w}" fill="none"/><path d="M76 103l4 -2" stroke="#fff" stroke-width="1.2" opacity=".5"/>`;
}
function ageSVG(a, c) {
  let s = '';
  if (a >= 1) s += `<path d="M90 131Q87 139 89 146M110 131Q113 139 111 146" stroke="${c}" stroke-width="1.1" fill="none" opacity=".45"/>`;
  if (a >= 2) s += `<path d="M84 80Q100 76 116 80M87 87Q100 84 113 87" stroke="${c}" stroke-width="1" fill="none" opacity=".4"/><path d="M70 107l-4-2M70 111l-4 1M130 107l4-2M130 111l4 1" stroke="${c}" stroke-width=".9" opacity=".45"/>`;
  if (a >= 3) s += `<path d="M86 159Q100 165 114 159" stroke="${c}" stroke-width="1" fill="none" opacity=".4"/><path d="M78 121Q84 124 90 121M110 121Q116 124 122 121" stroke="${c}" stroke-width=".9" fill="none" opacity=".5"/>`;
  return s;
}
function portraitParts(p, o) {
  o = o || {}; p = p || {};
  const id = 'p' + (++PID), sil = !!o.sil, child = !!p.child;
  const ex = EXPR[o.expr || p.expr || 'neutral'] || EXPR.neutral;
  let skin = p.skin || SK.light, hc = (p.hair && p.hair.c) || HC.dark, bc = p.beardC || hc, scarf = p.scarf;
  const outfit = Object.assign({ t: 'shirt', c: '#4a4a4a' }, p.outfit || {});
  if (sil) { skin = '#241a14'; hc = '#140e0b'; bc = hc; outfit.c = '#1a1310'; outfit.col = '#1a1310'; outfit.s = '#211812'; outfit.tie = '#140e0b'; if (scarf) scarf = '#140e0b'; }
  const sk2 = shade(skin, -.16), sk3 = shade(skin, -.4);
  const head = HEADS[child ? 'child' : (p.jaw || 'oval')];
  const ey = child ? 113 : 108, base = outfit.t === 'robe' ? '#1b191f' : outfit.c;
  const defs = `<linearGradient id="${id}sh" x1="0" x2="1"><stop offset=".38" stop-color="#1a0b04" stop-opacity="0"/><stop offset="1" stop-color="#1a0b04" stop-opacity="${sil ? .1 : .36}"/></linearGradient><linearGradient id="${id}rim" x1="0" x2="1"><stop offset="0" stop-color="#ffd9a4" stop-opacity="${sil ? .95 : .8}"/><stop offset=".34" stop-color="#ffd9a4" stop-opacity="0"/></linearGradient><linearGradient id="${id}cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(base, .07)}"/><stop offset="1" stop-color="${shade(base, -.42)}"/></linearGradient><clipPath id="${id}hc"><path d="${head}"/></clipPath>`;
  let b = scarf ? `<path d="M50 104C46 50 154 50 150 104C152 140 150 168 164 196C140 202 120 198 100 200C80 198 60 202 36 196C50 168 48 140 50 104Z" fill="${scarf}"/>` : hairBack(p.hair || {}, hc);
  let body = torsoSVG(outfit, id) + `<path d="M86 148C86 166 85 178 82 186Q100 197 118 186C115 178 114 166 114 148Z" fill="${sk2}"/><path d="M84 158Q100 176 116 158L116 172Q100 184 84 172Z" fill="rgba(0,0,0,.2)"/>`;
  if (p.extra && p.extra.includes('apron')) body += `<path d="M74 198L126 198L134 240L66 240Z" fill="#ebe6da"/><path d="M74 198L66 186M126 198L134 186" stroke="#ebe6da" stroke-width="2"/>`;
  if (p.extra && p.extra.includes('chain')) body += `<path d="M86 186Q100 206 114 186" stroke="#e0bd62" stroke-width="1.7" fill="none"/>`;
  if (child) body = `<g transform="translate(100 240) scale(.8) translate(-100 -240)">${body}</g>`;
  b += body;
  if (scarf) b += `<path d="M66 148C72 172 88 184 100 185C112 184 128 172 134 148L146 160C140 186 120 200 100 201C80 200 60 186 54 160Z" fill="${shade(scarf, -.12)}"/>`;
  let h = '';
  if (!scarf) h += p.ears === 'big' ? `<ellipse cx="58" cy="${ey + 1}" rx="8.5" ry="13.5" fill="${skin}" transform="rotate(-8 58 ${ey + 1})"/><ellipse cx="142" cy="${ey + 1}" rx="8.5" ry="13.5" fill="${sk2}" transform="rotate(8 142 ${ey + 1})"/>` : `<ellipse cx="60" cy="${ey + 2}" rx="6.5" ry="11" fill="${skin}"/><ellipse cx="140" cy="${ey + 2}" rx="6.5" ry="11" fill="${sk2}"/>`; h += `<path d="M58 ${ey - 2}q3 4 0 8" stroke="${sk3}" stroke-width="1" fill="none" opacity=".5"/>`;
  h += `<path d="${head}" fill="${skin}"/><g clip-path="url(#${id}hc)"><rect x="50" y="40" width="100" height="132" fill="url(#${id}sh)"/>${sil ? '' : `<ellipse cx="80" cy="129" rx="9" ry="5" fill="#d9705f" opacity=".11"/><ellipse cx="120" cy="129" rx="9" ry="5" fill="#d9705f" opacity=".08"/>` + ageSVG(p.age || 0, sk3)}<path d="M56 146Q100 192 144 146L144 176L56 176Z" fill="rgba(0,0,0,.07)"/>${p.fat ? `<path d="M74 162Q100 178 126 162" stroke="${sk3}" stroke-width="1.2" fill="none" opacity=".4"/>` : ''}</g>`;
  if (!sil) {
    const dy = ey - 108;
    h += `<g class="eyes"${o.still ? ' style="animation:none"' : ` style="animation-delay:-${(Math.random() * 5).toFixed(2)}s"`}>${eyesSVG(ex.e, ey, child)}</g>`;
    h += `<g transform="translate(0 ${dy})" stroke="${shade(hc === HC.white || hc === HC.gray ? '#6a645e' : hc, -.05)}" stroke-width="${child ? 2.6 : 3.4}" stroke-linecap="round" fill="none"><path d="${BROWS[ex.b][0]}"/><path d="${BROWS[ex.b][1]}"/></g>`;
    if (p.bags) h += `<path d="M78 116Q86 121 95 117M105 117Q114 121 122 116" stroke="${sk3}" stroke-width="1.6" fill="none" opacity=".6"/>`;
    if (p.nose === 'long') h += `<path d="M101 110Q98 124 95 131Q100 135 106 132" stroke="${sk3}" stroke-width="1.7" fill="none" stroke-linecap="round"/><path d="M94 131q-2 -1 -3 1M107 131q2 -1 3 1" stroke="${sk3}" stroke-width="1.1" fill="none" opacity=".6"/><ellipse cx="104" cy="131" rx="3.4" ry="1.8" fill="rgba(0,0,0,.08)"/>`; else
    h += `<g transform="translate(0 ${child ? 2 : 0})"><path d="M101 112Q97 124 95.5 128.5Q100 132 105 129.5" stroke="${sk3}" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="104" cy="129" rx="3" ry="1.6" fill="rgba(0,0,0,.08)"/></g>`;
    if (p.beard) h += beardSVG(p.beard, bc);
    h += `<g transform="translate(0 ${child ? -3 : 0})"><g class="mth">` + (ex.m === 'open' ? `<ellipse cx="100" cy="147" rx="6.5" ry="5" fill="#3b1612"/><path d="M95 145h10" stroke="#f1ece4" stroke-width="1.6"/>` : `<path d="${MOUTHS[ex.m]}" stroke="${shade(skin, -.5)}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M95 150.5Q100 152 105 150.5" stroke="${shade(skin, -.12)}" stroke-width="1.4" fill="none" opacity=".7"/>`) + `</g></g>`;
  }
  if (scarf) h += `<path d="M58 104C58 60 142 60 142 104C142 72 124 57 100 57C76 57 58 72 58 104Z" fill="${scarf}"/><path d="M61 100C62 68 138 68 139 100" stroke="${shade(scarf, .25)}" stroke-width="1.6" fill="none" opacity=".45"/>`;
  else h += hairFront(p.hair || {}, hc);
  if (!sil) h += glassesSVG(p.glasses);
  h += `<path d="${head}" fill="none" stroke="url(#${id}rim)" stroke-width="3"/>`;
  if (p.extra && p.extra.includes('earpiece')) h += `<path d="M141 116C151 126 149 154 139 186" stroke="#1a1a1a" stroke-width="1.6" fill="none"/><circle cx="141" cy="114" r="2.6" fill="#222"/>`;
  return { defs, body: `<g class="pt-b"${o.still ? ' style="animation:none"' : ` style="animation-delay:-${(Math.random() * 4).toFixed(2)}s"`}>${b}${h}</g>` };
}
function portrait(p, o) { const r = portraitParts(p, o); return `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${r.defs}</defs>${r.body}</svg>`; }

/* ---------- court exhibits ---------- */
function cctvSVG(scene) {
  let s = '';
  if (scene === 'market') {
    s = `<rect width="320" height="200" fill="#1b231e"/><path d="M0 200L126 92H194L320 200Z" fill="#28322c"/><path d="M0 18L118 76V154L0 210Z" fill="#303c35"/><path d="M320 18L202 76V154L320 210Z" fill="#303c35"/>`;
    const r = seeded(5);
    for (let i = 0; i < 4; i++) {
      const yl = 50 + i * 38, yr = 90 + i * 16;
      for (let j = 0; j < 7; j++) { const t = j / 7, x = t * 108 + 4, yt = yl * (1 - t) + yr * t, h = 22 - 8 * t, w = 12 - 5 * t; s += `<rect x="${x.toFixed(1)}" y="${(yt - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${r() > .5 ? '#5d7064' : '#495a4f'}"/><rect x="${(320 - x - w).toFixed(1)}" y="${(yt - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${r() > .5 ? '#56695d' : '#435249'}"/>`; }
      s += `<path d="M0 ${yl}L118 ${yr}" stroke="#151c17" stroke-width="3"/><path d="M320 ${yl}L202 ${yr}" stroke="#151c17" stroke-width="3"/>`;
    }
    s += `<rect x="118" y="40" width="84" height="52" fill="#212a24"/><rect x="132" y="48" width="56" height="13" rx="2" fill="#3e4c43"/><text x="160" y="57.5" font-size="8" text-anchor="middle" fill="#d6e5d8" font-family="InterH,Inter,sans-serif" font-weight="700">BEBEK</text>`;
    s += `<g transform="translate(176 96)"><ellipse cx="6" cy="98" rx="24" ry="5" fill="#0c100d" opacity=".6"/><path d="M-12 44Q-14 20 6 18Q26 20 24 44L26 96H-14Z" fill="#3a4a3e"/><path d="M6 18Q26 20 24 44L26 96H8Z" fill="#2c3a30"/><circle cx="6" cy="7" r="10" fill="#75867a"/><path d="M-4 3Q6 -7 16 3V7H-4Z" fill="#1d241f"/><path d="M20 36L40 26" stroke="#3a4a3e" stroke-width="8" stroke-linecap="round"/><rect x="38" y="16" width="13" height="15" rx="2" fill="#b5c9b4"/><rect x="40" y="19" width="9" height="3" fill="#7a8e7a"/></g>`;
  } else if (scene === 'jewel') {
    s = `<rect width="320" height="200" fill="#1a201c"/><rect y="24" width="320" height="82" fill="#232c26"/>`;
    for (let i = 0; i < 5; i++) { const x = 8 + i * 63; s += `<rect x="${x}" y="34" width="54" height="62" fill="#2f3a33" stroke="#4d5c52" stroke-width="1.5"/>`; for (let k = 0; k < 6; k++) s += `<circle cx="${x + 9 + (k % 3) * 18}" cy="${50 + Math.floor(k / 3) * 22}" r="4" fill="none" stroke="#c9c08a" stroke-width="1.6" opacity=".75"/>`; }
    s += `<path d="M0 142H320V200H0Z" fill="#2a352e"/><path d="M0 132H320V144H0Z" fill="#53645a" opacity=".8"/><path d="M0 132H320" stroke="#8a9c90" stroke-width="1"/>`;
    s += `<g transform="translate(70 70)"><path d="M-16 74Q-16 40 0 38Q16 40 16 74Z" fill="#5e6e64"/><circle cx="0" cy="26" r="11" fill="#8c9a90"/><path d="M-14 46L-24 16M14 46L24 16" stroke="#5e6e64" stroke-width="7" stroke-linecap="round"/><circle cx="-24" cy="14" r="4.5" fill="#8c9a90"/><circle cx="24" cy="14" r="4.5" fill="#8c9a90"/></g>`;
    s += `<g transform="translate(206 58)"><path d="M-22 84Q-24 40 0 36Q24 40 22 84Z" fill="#0c0f0d"/><circle cx="0" cy="22" r="13" fill="#101411"/><rect x="-9" y="17" width="18" height="6" rx="3" fill="#6f7d73"/><circle cx="-4" cy="20" r="1.6" fill="#0c0f0d"/><circle cx="4" cy="20" r="1.6" fill="#0c0f0d"/><path d="M-18 50L-52 42" stroke="#0c0f0d" stroke-width="9" stroke-linecap="round"/><circle cx="-54" cy="41" r="6.5" fill="#030403"/><rect x="-74" y="37" width="18" height="6" rx="1.5" fill="#030403"/><path d="M18 52L30 70" stroke="#0c0f0d" stroke-width="9" stroke-linecap="round"/><circle cx="31" cy="72" r="6.5" fill="#030403"/></g>`;
  } else {
    s = `<defs><radialGradient id="cgl"><stop offset="0" stop-color="#eaf3cf" stop-opacity=".5"/><stop offset="1" stop-color="#eaf3cf" stop-opacity="0"/></radialGradient></defs><rect width="320" height="200" fill="#0e1411"/>`;
    const r = seeded(9); let x = 0; while (x < 320) { const w = 18 + r() * 30, h = 20 + r() * 50; s += `<rect x="${x.toFixed(1)}" y="${(118 - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="#151e19"/>`; for (let k = 0; k < 4; k++) if (r() > .55) s += `<rect x="${(x + 4 + r() * (w - 8)).toFixed(1)}" y="${(118 - h + 6 + r() * (h - 12)).toFixed(1)}" width="3" height="3" fill="#d9e3a8" opacity=".5"/>`; x += w + 2; }
    s += `<path d="M0 118H320V200H0Z" fill="#1a231e"/><path d="M0 160H320" stroke="#c9d2a8" stroke-width="2" stroke-dasharray="18 14" opacity=".45"/><path d="M262 18V122" stroke="#2c3630" stroke-width="3"/><circle cx="252" cy="16" r="4" fill="#eef5d2"/><circle cx="252" cy="16" r="46" fill="url(#cgl)"/>`;
    s += `<g transform="translate(46 96)"><path d="M0 44L12 16Q16 8 28 8H86Q98 8 106 18L122 30Q132 32 132 44V56H0Z" fill="#070908"/><path d="M30 14H60V30H24ZM66 14H90L102 30H66Z" fill="#2a3530"/><path d="M132 38L210 28V56L132 48Z" fill="#eef5d2" opacity=".16"/><rect x="104" y="40" width="24" height="8" rx="1" fill="#e4ecdd"/><text x="116" y="46.2" font-size="5.6" text-anchor="middle" fill="#111" font-family="ui-monospace,monospace" font-weight="700">34 KE ··</text><circle cx="28" cy="58" r="10" fill="#030403"/><circle cx="104" cy="58" r="10" fill="#030403"/><circle cx="130" cy="40" r="3" fill="#f6fbe6"/></g>`;
    s += `<g transform="translate(244 152) rotate(-18)"><rect x="-12" y="-10" width="24" height="20" rx="2" fill="#c96a2a" opacity=".85"/><rect x="-12" y="-4" width="24" height="3" fill="#7a3a14"/></g>`;
  }
  return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}<rect width="320" height="200" fill="#9fffb0" opacity=".05"/></svg>`;
}
function lineupHTML() {
  const f = [
    { skin: SK.tan, hair: { s: 'short', c: HC.dark }, beard: 'mustache', jaw: 'square', outfit: { t: 'jacket', c: '#333', s: '#777' }, age: 1 },
    { skin: SK.olive, hair: { s: 'buzz', c: HC.black }, beard: 'stubble', jaw: 'oval', outfit: { t: 'sweater', c: '#444' } },
    { skin: SK.light, hair: { s: 'balding', c: HC.dark }, beard: 'full', jaw: 'round', outfit: { t: 'shirt', c: '#555' }, age: 2 },
    null,
    { skin: SK.brown, hair: { s: 'short', c: HC.black }, jaw: 'narrow', outfit: { t: 'jacket', c: '#2a2a2a', s: '#666' } },
    { skin: SK.tan, hair: { s: 'side', c: HC.dark }, beard: 'goatee', jaw: 'square', outfit: { t: 'sweater', c: '#3a3a3a' }, age: 1 }
  ];
  return `<div class="lu">${f.map((p, i) => `<div class="${p ? 'g' : ''}"><span>${i + 1}</span>${portrait(p || CH.emre.p, { expr: p ? 'neutral' : 'scared', still: 1 })}</div>`).join('')}</div>`;
}
function tower(x, y, l1, l2, col) {
  return `<g transform="translate(${x} ${y})"><circle r="46" fill="${col}" opacity=".08"/><circle r="46" fill="none" stroke="${col}" stroke-width="1" stroke-dasharray="3 4" opacity=".6"/><path d="M0 -14L-6 6M0 -14L6 6M-4 0H4" stroke="${col}" stroke-width="1.8" fill="none"/><path d="M-7 -18a10 10 0 0 1 14 0M-10 -21a14 14 0 0 1 20 0" stroke="${col}" stroke-width="1.4" fill="none"/><rect x="10" y="-28" width="${Math.max(l1.length, l2.length) * 5.6 + 12}" height="30" rx="4" fill="#0b0f14" stroke="${col}" stroke-width="1"/><text x="16" y="-16" font-size="9" fill="#e8eef4" font-family="InterH,sans-serif" font-weight="700">${l1}</text><text x="16" y="-5" font-size="9" fill="${col}" font-family="ui-monospace,monospace">${l2}</text></g>`;
}
function mapSVG(kind) {
  const grid = Array.from({ length: 9 }, (_, i) => `<path d="M${i * 40} 0V190M0 ${i * 24}H320" stroke="#1d2731" stroke-width="1"/>`).join('');
  if (kind === 'coast') return `<svg viewBox="0 0 320 190" aria-hidden="true"><rect width="320" height="190" fill="#121920"/>${grid}<path d="M0 0H122Q102 44 122 86T104 190H0Z" fill="#0d2537"/><path d="M122 0Q102 44 122 86T104 190" stroke="#2f5f82" stroke-width="2" fill="none"/><path d="M140 0Q120 46 140 88T122 190" stroke="#d1b679" stroke-width="5" fill="none" opacity=".75"/><path d="M140 88H320M200 0V190M260 40L320 20" stroke="#3a4652" stroke-width="3" fill="none"/><text x="150" y="20" font-size="10" fill="#d1b679" font-family="InterH,sans-serif" font-weight="700">Sahil Yolu</text><text x="20" y="120" font-size="10" fill="#4f7fa3" font-family="InterH,sans-serif">Deniz</text><g transform="translate(132 118)"><path d="M-6 -6L6 6M6 -6L-6 6" stroke="#ff5a5a" stroke-width="3"/><text x="10" y="4" font-size="9.5" fill="#ff8a7a" font-family="InterH,sans-serif" font-weight="700">Olay yeri 01.10</text></g>${tower(206, 120, 'Baz no. 2241', '01.04 – 01.19', '#6fd0a8')}</svg>`;
  return `<svg viewBox="0 0 320 190" aria-hidden="true"><rect width="320" height="190" fill="#121920"/>${grid}<path d="M150 70C190 52 262 60 282 92C300 122 262 160 206 158C160 156 118 132 124 102C128 86 138 76 150 70Z" fill="#0d2537" stroke="#2f5f82" stroke-width="2"/><text x="196" y="118" font-size="11" fill="#4f7fa3" font-family="InterH,sans-serif">Göl</text><path d="M0 22Q80 34 120 60T150 70" stroke="#3a4652" stroke-width="4" fill="none"/><path d="M8 14l-6 8 9 2" stroke="#e8c46a" stroke-width="1.8" fill="none"/>${tower(34, 46, 'İstanbul', '22.14 kapandı', '#e8c46a')}<g transform="translate(140 96)"><rect x="-6" y="-6" width="12" height="10" fill="#d1b679"/><path d="M-8 -6L0 -13L8 -6" fill="#d1b679"/><text x="-8" y="16" font-size="9" fill="#d1b679" font-family="InterH,sans-serif" font-weight="700">Villa</text></g>${tower(118, 150, 'Göl kıyısı', '02.51 açıldı', '#6fd0a8')}</svg>`;
}
function waveSVG(name, dur) {
  const r = seeded(31); let bars = '';
  for (let i = 0; i < 58; i++) { const h = 6 + Math.pow(r(), 1.5) * 56 * (i > 6 && i < 52 ? 1 : .35); bars += `<rect x="${12 + i * 5.1}" y="${(68 - h / 2).toFixed(1)}" width="3" height="${h.toFixed(1)}" rx="1.5" fill="#6fd0a8" opacity="${(.55 + r() * .45).toFixed(2)}"/>`; }
  return `<svg viewBox="0 0 320 126" aria-hidden="true"><rect width="320" height="126" fill="#101317"/><text x="12" y="20" font-size="11" fill="#cfd6dd" font-family="InterH,sans-serif" font-weight="700">${name}.m4a</text><text x="308" y="20" font-size="11" fill="#8a949e" text-anchor="end" font-family="ui-monospace,monospace">${dur}</text>${bars}<g class="ph"><rect x="10" y="32" width="2" height="72" fill="#ffd36b"/><circle cx="11" cy="32" r="3" fill="#ffd36b"/></g><circle cx="22" cy="112" r="8" fill="#1f2a33"/><path d="M19.5 108v8l6-4z" fill="#e8eef4"/><rect x="38" y="111" width="270" height="2" rx="1" fill="#2a333c"/></svg>`;
}
function envelopeSVG() {
  return `<svg viewBox="0 0 320 196" aria-hidden="true"><defs><linearGradient id="eng" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ddc38b"/><stop offset="1" stop-color="#b79959"/></linearGradient></defs><rect x="18" y="26" width="284" height="162" rx="4" fill="#c4a467" transform="rotate(-3 160 107)"/><rect x="34" y="34" width="250" height="146" fill="#f3ead7" transform="rotate(-1.5 160 107)"/>${Array.from({ length: 8 }, (_, i) => `<rect x="52" y="${52 + i * 14}" width="${150 + (i * 37) % 60}" height="2" fill="#a99b84" transform="rotate(-1.5 160 107)"/>`).join('')}<g transform="rotate(7 176 112)"><rect x="86" y="50" width="178" height="12" fill="#c9a0b8"/><rect x="92" y="46" width="166" height="12" fill="#9fb7c9"/><rect x="74" y="58" width="204" height="108" rx="5" fill="url(#eng)"/><path d="M74 60L176 118L278 60" fill="none" stroke="#9a7e45" stroke-width="2"/><path d="M74 164L150 112M278 164L202 112" stroke="#a88a50" stroke-width="1.2" opacity=".6"/></g></svg>`;
}
function schoolSVG() {
  let win = ''; for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) win += `<rect x="${18 + i * 30}" y="${48 + j * 22}" width="18" height="13" fill="#5f6f78"/>`;
  return `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="#a9b1ab"/><rect y="36" width="200" height="66" fill="#c9b38c"/>${win}<rect y="100" width="200" height="40" fill="#5c625d"/><path d="M60 102V72H140V102" stroke="#2b2f2c" stroke-width="3" fill="none"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${66 + i * 9} 74V102" stroke="#2b2f2c" stroke-width="1.6"/>`).join('')}<text x="100" y="68" font-size="7" text-anchor="middle" fill="#3a2f22" font-family="InterH,sans-serif" font-weight="700">İLKOKULU</text><g transform="translate(112 104)"><path d="M-6 22V6Q0 0 6 6V22Z" fill="#c2573f"/><rect x="-8" y="6" width="6" height="12" rx="2" fill="#3f6fa0"/><circle cy="-2" r="5" fill="#e3b48f"/><path d="M-5 -4Q0 -10 5 -4" fill="#3a2416"/><circle cx="-6" cy="0" r="2.5" fill="#3a2416"/><circle cx="6" cy="0" r="2.5" fill="#3a2416"/></g><rect width="200" height="140" fill="#000" opacity=".12"/><path d="M0 0H200V140H0Z" fill="none" stroke="#000" stroke-width="18" opacity=".18"/><text x="190" y="132" font-size="8" text-anchor="end" fill="#fff" font-family="ui-monospace,monospace" opacity=".8">15:42</text></svg>`;
}
function scaleSVG(id) {
  const pan = (x, label, side) => `<g class="pan" id="${id}${side}" style="transform-origin:${x}px 22px"><path d="M${x} 22L${x - 16} 62M${x} 22L${x + 16} 62" stroke="#a7813c" stroke-width="1.3"/><path d="M${x - 22} 62H${x + 22}Q${x + 20} 76 ${x} 76Q${x - 20} 76 ${x - 22} 62Z" fill="#c9a45c"/><path d="M${x - 22} 62H${x + 22}" stroke="#f3dc9c" stroke-width="1"/><text x="${x}" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#cdbb9c" font-family="InterH,sans-serif">${label}</text></g>`;
  return `<svg class="scl" viewBox="0 0 240 112" aria-hidden="true"><path d="M120 18V100" stroke="#c9a45c" stroke-width="3.2"/><path d="M92 103H148" stroke="#c9a45c" stroke-width="5" stroke-linecap="round"/><path d="M104 97H136" stroke="#a7813c" stroke-width="3" stroke-linecap="round"/><circle cx="120" cy="15" r="4.5" fill="#f0d48e"/><g class="beam" id="${id}b" style="transform-origin:120px 22px"><path d="M40 22H200" stroke="#ecca82" stroke-width="3.4" stroke-linecap="round"/>${pan(40, 'Şüphe', 'l')}${pan(200, 'Delil', 'r')}</g></svg>`;
}
function tiltScale(id, ev) {
  const a = clamp((ev - 60) * .45, -20, 20), b = document.getElementById(id + 'b');
  if (!b) return;
  b.style.transform = `rotate(${a}deg)`;
  document.getElementById(id + 'l').style.transform = `rotate(${-a}deg)`;
  document.getElementById(id + 'r').style.transform = `rotate(${-a}deg)`;
}
function star8(cx, cy, R, r) { const p = []; for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + i * Math.PI / 8, q = i % 2 ? r : R; p.push(`${(cx + q * Math.cos(a)).toFixed(2)},${(cy + q * Math.sin(a)).toFixed(2)}`); } return p.join(' '); }
function sealSVG() {
  return `<svg class="seal" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="sealp" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0"/></defs><circle cx="60" cy="60" r="56" fill="none" stroke="#a4232a" stroke-width="3.4"/><circle cx="60" cy="60" r="35" fill="none" stroke="#a4232a" stroke-width="1.5"/><text font-size="8.6" font-weight="700" fill="#a4232a" font-family="InterH,sans-serif" letter-spacing=".5"><textPath href="#sealp">FRİGYA CUMHURİYETİ • 4. CEZA MAHKEMESİ •</textPath></text><circle cx="60" cy="60" r="15" fill="none" stroke="#a4232a" stroke-width="2.4"/><polygon points="${star8(60, 60, 10, 4.4)}" fill="#a4232a"/><text x="60" y="88" text-anchor="middle" font-size="7" font-weight="700" fill="#a4232a" font-family="InterH,sans-serif" letter-spacing="1">2026</text></svg>`;
}
function sirkiyeEmblem() {
  return `<svg viewBox="0 0 120 80" aria-hidden="true"><defs><linearGradient id="sfl" x1="0" x2="1"><stop offset="0" stop-color="#8f0f17"/><stop offset=".5" stop-color="#c81e28"/><stop offset="1" stop-color="#9a141c"/></linearGradient></defs><rect x="2" y="2" width="116" height="76" rx="3" fill="url(#sfl)"/><rect x="2" y="2" width="116" height="76" rx="3" fill="none" stroke="#e9c97a" stroke-width="1.5" opacity=".6"/><circle cx="60" cy="40" r="20" fill="none" stroke="#f7efe4" stroke-width="3.4"/><polygon points="${star8(60, 40, 13.5, 6)}" fill="#f7efe4"/></svg>`;
}
const SIGPATH = 'M10 40C12 22 20 8 26 14C32 20 18 44 22 46C28 48 34 24 40 26C46 28 38 42 46 40C54 38 56 20 62 24C68 28 60 42 68 40C78 38 80 18 88 20C94 22 86 42 96 40C104 38 108 28 116 30C124 32 120 42 128 40C134 38 138 30 144 32M24 50C60 44 104 46 142 44';
