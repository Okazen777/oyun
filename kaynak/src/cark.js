/* ---------- 3. parti: the board, the phone, the night at Lale ---------- */
/* Who is behind the unknown number changes from game to game. */
const BIL_HINT = {
  selcuk: 'Kurul lojmanlarının olduğu sokaktaki bir bayiden alınmış.',
  murat: 'Adliyenin karşısındaki, avukat bürolarıyla dolu pasajdaki bir bayiden alınmış.',
  tarik: 'Emniyet Müdürlüğü\'nün arka sokağındaki bir bayiden alınmış.'
};
function ensureTruth() { if (!G.truth) G.truth = { bil: pick(['selcuk', 'murat', 'tarik']) }; return G.truth; }
Object.assign(CEM_TIPS, {
  6: ['cem', 'O bilinmeyen numaradan herkese mesaj gidiyor; sana da, savcılara da. Ön ödemeli bir hat. Peşine düştüm: Hat, ' + '{HINT}'],
  8: ['cem', 'Hattın izini buldum dedim ya... {HINT} Bunu kimseye söyleme. Ben de söylemedim.']
});
function cemTip(day) { const t = CEM_TIPS[day >= 8 ? 8 : day] || CEM_TIPS[5]; if (day >= 6) { G.flags.hint = 1; day = day >= 8 ? 8 : 6; return [t[0], t[1].replace('{HINT}', BIL_HINT[ensureTruth().bil].replace(/^./, c => c.toLocaleLowerCase('tr')))]; } return t; }

/* ---------- the board: photos, pins, red strings ---------- */
const played = id => G.history.some(h => h.id === id);
function boardNodes() {
  const f = G.flags, tip = n => f['cemTip' + n];
  return [
    { id: 'lale', x: 180, y: 70, t: 'Lale · Çark', s: 'Sahildeki kulüp, alt kat', icon: 'chip', on: G.casinoVisits > 0 || tip(1) || f.cark1 },
    { id: 'necmi', x: 70, y: 175, t: 'Necmi Turan', s: 'Lale\'nin sahibi', ch: 'necmi', on: G.casinoVisits > 0 || tip(2) || f.cark1 },
    { id: 'tarik', x: 290, y: 175, t: 'Tarık Bulut', s: 'Komiser', ch: 'tarik', on: f.cark1 || f.cark2 || tip(4) || played('vitrin') },
    { id: 'murat', x: 70, y: 330, t: 'Av. Murat Tekin', s: 'Zarfları getiren', ch: 'murat', on: f.muratZarf },
    { id: 'bil', x: 290, y: 330, t: 'Bilinmeyen Numara', s: G.flags.hint ? 'Ön ödemeli hat' : 'Kim?', icon: 'q', on: played('gece') || played('vitrin') },
    { id: 'erbil', x: 40, y: 480, t: 'Erbil ailesi', s: 'Gece Yarısı davası', ch: 'kaan', on: played('gece') },
    { id: 'sezer', x: 145, y: 500, t: 'Haldun Sezer', s: 'Sessiz Ortak davası', ch: 'haldun', on: played('ortak') },
    { id: 'karahan', x: 250, y: 500, t: 'Cevdet Karahan', s: 'Köprü, ihaleler', ch: 'cevdet', on: played('kopru') || f.karahan1 },
    { id: 'foto', x: 330, y: 470, t: 'Flaş', s: 'Lale\'nin arka kapısı', icon: 'eye', on: f.photo },
    { id: 'zeynep', x: 180, y: 410, t: 'Zeynep Kaya', s: 'Zabıt kâtibin', ch: 'katip', on: f.zeynepSafe || f.zeynepReport },
    { id: 'hat', x: 180, y: 250, t: 'Ön ödemeli hat', s: 'Bayi izi', icon: 'phone', on: f.hint }
  ];
}
function boardEdges() {
  const f = G.flags, tip = n => f['cemTip' + n], lale = tip(5) || f.clueLale || f.cark3;
  return [
    ['necmi', 'lale', 'İşletiyor', true],
    ['tarik', 'necmi', 'Baskından önce haber?', f.cark1 || f.cark2 || tip(4)],
    ['murat', 'necmi', 'Necmi\'nin avukatı', tip(2) || f.cark1 && f.muratZarf],
    ['erbil', 'lale', 'Para trafiği', lale],
    ['sezer', 'lale', 'Para trafiği', lale],
    ['karahan', 'lale', 'Para trafiği', lale || tip(3) && f.karahan1],
    ['bil', 'erbil', '“Oğlu hassas”', played('gece')],
    ['bil', 'tarik', '“Ekiplerimiz emek verdi”', played('vitrin')],
    ['bil', 'karahan', '“Adı geçmeyecek”', played('kopru')],
    ['foto', 'bil', 'Fotoğraf onda', f.photo],
    ['hat', 'bil', 'Hattın izi', f.hint],
    ['bil', 'murat', 'Zarf ve telefon aynı gün', f.muratZarf && played('kopru')],
    ['zeynep', 'tarik', 'Takvimleri istedi', f.zeynepSafe || f.zeynepReport],
    ['zeynep', 'lale', 'Kayıt: “Lale\'deki dostlar”', f.zeynepKayit]
  ];
}
function clueCount() { const on = {}; boardNodes().forEach(n => on[n.id] = n.on); return boardEdges().filter(e => e[3] && on[e[0]] && on[e[1]]).length; }
async function boardView() {
  if (!G) return;
  const N = boardNodes(), on = {}; N.forEach(n => on[n.id] = n);
  const E = boardEdges().filter(e => e[3] && on[e[0]].on && on[e[1]].on);
  const strings = E.map(e => { const a = on[e[0]], b = on[e[1]], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + 22; return `<path d="M${a.x} ${a.y}Q${mx} ${my} ${b.x} ${b.y}" stroke="#b0161f" stroke-width="2" fill="none" opacity=".9"/><text x="${mx}" y="${my - 6}" text-anchor="middle" font-size="9" font-weight="700" fill="#5a0e12" font-family="InterH,sans-serif" paint-order="stroke" stroke="#e8d3a8" stroke-width="3">${e[2]}</text>`; }).join('');
  const cards = N.map(n => {
    if (!n.on) return `<div class="bd-n off" style="left:${n.x / 3.6}%;top:${n.y / 5.6}%"><div class="bd-ph">?</div></div>`;
    const ph = n.ch ? portrait(CH[n.ch].p, { expr: CH[n.ch].expr, still: 1 }) : `<i>${ICON[n.icon]}</i>`;
    return `<div class="bd-n" style="left:${n.x / 3.6}%;top:${n.y / 5.6}%;--r:${((n.x * 7 + n.y) % 9) - 4}deg"><b class="pin"></b><div class="bd-ph">${ph}</div><div class="bd-t">${n.t}</div><div class="bd-s">${n.s}</div></div>`;
  }).join('');
  const n = E.length;
  const d = overlay(`<div class="board" role="dialog" aria-label="Bağlantılar panosu"><div class="bd-h"><h3>Bağlantılar</h3><span>${n} bağlantı</span></div><div class="bd-c"><svg viewBox="0 0 360 560" preserveAspectRatio="none" aria-hidden="true">${strings}</svg>${cards}</div><p class="bd-f">${G.flags.hint ? `<b>Hat:</b> ${BIL_HINT[ensureTruth().bil]} ` : ''}${n >= 5 ? 'İplerin hepsi aynı masaya çıkıyor. Kanıt sayılır mı? Belki.' : 'Duruşmalarda doğru soruları sor, akşamları doğru insanlarla konuş. İpler kendiliğinden gerilir.'}</p><button class="btn">Kapat</button></div>`);
  await waitClick(d.querySelector('.btn')); await closeOv(d);
}

/* ---------- the phone ---------- */
function logMsg(from, msgs, reply) { if (!G) return; (G.msgs = G.msgs || []).push({ from, day: G.day, msgs, reply }); if (G.msgs.length > 60) G.msgs.shift(); }
const SOC_NAMES = ['kentli_ayse', 'bogazkentli', 'hukukcu_nur', 'emekli_hasan', 'ogr_deniz', 'saat_kulesi', 'gercek_haber', 'mahalleli77', 'vicdan_sesi', 'sahil_yolu'];
const SOC_POS = ['Bu ülkede hâlâ hâkim var demek.', 'Helal olsun, ilk kez bir karara sevindim.', 'Kanun da vicdan da yerini buldu.', 'Bunu çerçeveletip asacağım.'];
const SOC_NEG = ['Bu mu adalet? Ayıp.', 'Telefon nereden geldi acaba?', 'Kararı kim yazdı, onu merak ediyorum.', 'Hâkimin adını unutmayacağız.'];
async function phoneHub() {
  if (!G) return;
  unread(0);
  ensureTruth();
  const apps = [['msg', 'Mesajlar', 'speak', '#3a7a5a'], ['news', 'Haberler', 'news', '#a4232a'], ['bank', 'Banka', 'bank', '#2a4a7a'], ['soc', 'Kuşbakışı', 'mega', '#3a6ab0'], ['gal', 'Ada\'nın çizimleri', 'gift', '#c2573f'], ['kisi', 'Kişiler', 'witness', '#5a4a7a'], ['board', 'Pano', 'notes', '#8a6424']];
  const d = overlay(`<div class="phone hub" role="dialog" aria-label="Telefon"><div class="ph-in"><div class="ph-sb"><span>${dayDate(G.day).day}</span><span>%${Math.max(9, 78 - G.day * 7)}</span></div><div class="hub-b"></div><button class="hub-x">Telefonu bırak</button></div></div>`);
  const body = d.querySelector('.hub-b');
  const home = () => { body.innerHTML = `<div class="hub-w">${dayDate(G.day).s}<b>${CITY}</b></div><div class="hub-g">${apps.map(a => `<button data-app="${a[0]}"><i style="background:${a[3]}">${ICON[a[2]]}</i><span>${a[1]}</span></button>`).join('')}</div>`; };
  const back = t => `<div class="hub-top"><button data-app="home">‹</button><b>${t}</b></div>`;
  const view = app => {
    if (app === 'home') return home();
    if (app === 'msg') { const m = (G.msgs || []).slice().reverse(); body.innerHTML = back('Mesajlar') + (m.length ? m.map(x => { const c = CONTACT[x.from] || CH[x.from] || { name: x.from }; return `<div class="hub-m"><div class="hub-av">${c.av || (c.icon ? ICON[c.icon] : c.name[0])}</div><div><b>${c.name}</b><small>${x.day}. gün</small>${x.msgs.map(t => `<p>${fmt(t)}</p>`).join('')}${x.reply ? `<p class="me">${fmt(x.reply)}</p>` : ''}</div></div>`; }).join('') : '<p class="hub-e">Mesaj yok.</p>'); }
    if (app === 'news') { const p = (G.papers || []).slice().reverse(); body.innerHTML = back('Haberler') + (p.length ? p.map(x => `<div class="hub-n"><small>${x.day}. gün · ${x.kick || 'Adliye'}</small><b>${x.head}</b></div>`).join('') : '<p class="hub-e">Henüz gazete çıkmadı.</p>'); }
    if (app === 'bank') { const b = G.budget; body.innerHTML = back('Banka') + `<div class="hub-bk"><small>Vadesiz hesap</small><b class="${G.m.para < 0 ? 'neg' : ''}">${TL(G.m.para)}</b></div><div class="hub-l"><div><span>Maaş (${G.kademe}. kademe)</span><b>+${TL(G.maas)}</b></div><div><span>Kira</span><b>−${TL(b.kira)}</b></div><div><span>Faturalar</span><b>−${TL(b.fatura)}</b></div><div><span>Mutfak</span><b>−${TL(b.mutfak)}</b></div><div><span>Okul servisi</span><b>−${TL(b.servis)}</b></div><div><span>Kredi taksiti</span><b>−${TL(b.kredi)}</b></div>${G.borc ? `<div class="red"><span>Çark\'a borç (faizli)</span><b>${TL(G.borc)}</b></div>` : ''}</div>${G.icra ? '<p class="hub-w2">İcra uyarısı aktif.</p>' : ''}`; }
    if (app === 'soc') { const r = seeded(G.day * 31 + G.history.length); const posts = []; G.history.slice().reverse().forEach(h => { const pos = (G.m.kamuoyu + r() * 40) > 60; posts.push({ u: SOC_NAMES[Math.floor(r() * SOC_NAMES.length)], t: `“${h.title}”: ${h.v}. ${pos ? SOC_POS[Math.floor(r() * 4)] : SOC_NEG[Math.floor(r() * 4)]}`, l: Math.floor(40 + r() * 4000) }); }); if (G.frozen) posts.unshift({ u: 'gercek_haber', t: 'Soruşturma geçiren hâkim hâlâ dava bakıyor. Bu nasıl iş?', l: 9120 }); body.innerHTML = back('Kuşbakışı') + (posts.length ? posts.map(p => `<div class="hub-s"><b>@${p.u}</b><p>${p.t}</p><small>♥ ${p.l.toLocaleString('tr-TR')}</small></div>`).join('') : '<p class="hub-e">Henüz kimse senden bahsetmiyor.</p>'); }
    if (app === 'gal') body.innerHTML = back('Ada\'nın çizimleri') + `<div class="hub-gal">${ADA_ART.map((a, i) => { const open = G.day >= a.day && (a.day === 1 || G.m.aile >= 35); return `<figure class="${open ? '' : 'lk'}">${open ? a.svg() : '<div class="lkx">Ada henüz çizmedi</div>'}<figcaption>${open ? fmt(a.t) : a.day + '. günden sonra'}</figcaption></figure>`; }).join('')}</div>`;
    if (app === 'kisi') { const L = PEOPLE.filter(p => p[2](G)); body.innerHTML = back('Kişiler') + L.map(p => { const c = CH[p[0]]; return `<div class="hub-p"><div class="hub-pp">${c.p ? portrait(c.p, { expr: c.expr, still: 1, sil: c.sil }) : ''}</div><div><b>${c.name}</b><small>${c.role || ''}</small><p>${fmt(typeof p[1] === 'function' ? p[1](G) : p[1])}</p></div></div>`; }).join(''); }
    if (app === 'board') { boardView(); home(); }
  };
  home();
  await new Promise(res => {
    d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-app]'); if (b) { Sfx.click(); view(b.dataset.app); body.scrollTop = 0; } else if (e.target.closest('.hub-x')) res(); });
    if (AUTO) res();
  });
  await closeOv(d);
}
const kid = (inner, bg) => `<svg viewBox="0 0 120 90" aria-hidden="true"><rect width="120" height="90" fill="${bg || '#fbf7ee'}"/>${inner}<g stroke="#2a2a2a" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"></g></svg>`;
const fig = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#2a2a2a" stroke-width="1.6" fill="none" stroke-linecap="round"><circle cy="-14" r="5" fill="${c || 'none'}"/><path d="M0 -9V6M-7 -3H7M0 6l-5 9M0 6l5 9"/></g>`;
const ADA_ART = [
  { day: 1, t: 'BİZ', svg: () => kid(`<circle cx="100" cy="16" r="9" fill="#f2c23a"/><path d="M14 60V44L28 32L42 44V60Z" fill="#4a7ac9"/><path d="M11 45L28 30L45 45" stroke="#d24a3a" stroke-width="3" fill="none"/>${fig(62, 60, 1)}${fig(78, 61, .95)}${fig(92, 64, .7)}<text x="8" y="82" font-size="11" font-weight="700" fill="#c24a6a" font-family="InterH,sans-serif">BİZ</text>`) },
  { day: 3, t: 'Hâkim {ebv}', svg: () => kid(`<path d="M60 18V70M40 74H80M28 28H92" stroke="#a7813c" stroke-width="3"/><path d="M28 28L18 50H38ZM92 28L82 50H102Z" fill="#f2c23a" stroke="#a7813c"/><text x="18" y="48" font-size="8" fill="#2a2a2a">♥</text><text x="88" y="48" font-size="10" fill="#2a2a2a" font-family="InterH,sans-serif">?</text><circle cx="60" cy="16" r="4" fill="#d24a3a"/>`, '#fdf1d8') },
  { day: 5, t: 'Kar yağdı', svg: () => kid(`${Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 37) % 118 + 2}" cy="${(i * 23) % 60 + 4}" r="1.8" fill="#9ab4d8"/>`).join('')}<circle cx="60" cy="62" r="14" fill="#fff" stroke="#9ab4d8"/><circle cx="60" cy="40" r="9" fill="#fff" stroke="#9ab4d8"/><path d="M60 41l6 2-6 1z" fill="#e8762a"/><path d="M0 76H120" stroke="#9ab4d8" stroke-width="2"/>`, '#eef4fb') },
  { day: 7, t: 'Yeni yıl', svg: () => kid(`<path d="M60 10L80 60H40Z" fill="#3a8a4a"/><rect x="56" y="60" width="8" height="10" fill="#7a4a2a"/><circle cx="52" cy="40" r="3" fill="#d24a3a"/><circle cx="66" cy="48" r="3" fill="#f2c23a"/><circle cx="60" cy="28" r="3" fill="#4a7ac9"/><text x="60" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#c24a6a" font-family="InterH,sans-serif">2027</text>`, '#1e2752') },
  { day: 9, t: '{ebv} ve ben', svg: () => kid(`${fig(48, 58, 1.2)}${fig(72, 64, .8, '#f2c23a')}<path d="M54 48Q63 40 68 52" stroke="#d24a3a" stroke-width="2" fill="none"/><text x="60" y="20" text-anchor="middle" font-size="16" fill="#d24a3a">♥</text>`) }
];

/* ---------- blackmail on the way to the end ---------- */
EVENTS.push(
  { id: 'santaj', when: g => (g.flags.photo || g.borc >= 40 || (g.flags.bribes || 0) > 0) && g.caseIdx >= 17, who: 'bilinmeyen', text: g => `${g.flags.photo ? 'Fotoğrafların hâlâ bende. ' : ''}${g.borc >= 40 ? `Necmi\'ye ${TL(g.borc)} borcun var. ` : ''}${g.flags.bribes ? 'Zarfların da kayıtlı. ' : ''}Ilgaz dosyasında doğru tarafta dur. Gerisini unuturuz.`, ch: [
    { l: 'Tamam', fx: { vicdan: -5, devlet: 3 }, set: { santajOk: 1 }, after: 'Telefon ekranı karardı. İçinde bir şey de karardı.' },
    { l: 'Bana bir daha yazma', fx: { suphe: 8, vicdan: 2 }, set: { santajNo: 1 }, after: 'Yanıt gelmedi. Ertesi sabah kapının önünde kimse yoktu. Bu daha da korkutucuydu.' }] }
);

/* ---------- the finale: a night on the upper floor of Lale ---------- */
const FINALE_WHO = { selcuk: 'selcuk', murat: 'murat', tarik: 'tarik' };
async function finale() {
  ensureTruth();
  const who = FINALE_WHO[G.truth.bil], n = clueCount();
  Sfx.ambient(false); hideExhibit(); renderTime(true); tools(false);
  Scene.city(); Scene.tone('night'); chip('Son gece');
  await notify({ from: 'bilinmeyen', msgs: ['Bu gece. Lale\'nin üst katı. Yalnız gel.'] });
  logMsg('bilinmeyen', ['Bu gece. Lale\'nin üst katı. Yalnız gel.']);
  await A.lines([['ic', 'Bilinmeyen Numara. Haftalardır sana yazan, seni arayan, “rica” eden ses. Bu kez bir adres veriyor.'], ['ic', n >= 5 ? 'Panodaki ipleri düşünüyorsun. Hepsi aynı masaya çıkıyordu. Belki de o masaya oturmanın vakti geldi.' : 'Elinde birkaç kopuk ip var, hepsi bu. Yine de gidiyorsun.']]);
  Scene.home(); Scene.tone('evening'); chip('Lale · üst kat');
  await A.lines([['necmi', 'Sayın Başkan. Buyurun, sizi bekliyorlar.', { e: 'smug' }], ['ic', 'Kapı açılıyor. Deri koltukta, elinde aynı telefonla, biri oturuyor.']]);
  const line = {
    selcuk: [['selcuk', 'Otur. Şaşırmış gibi yapma; yemeklerde telefonumu hep ters çeviriyordum.', { e: 'smug' }], ['selcuk', 'Kurul\'da, emniyette, bu şehrin büyük ailelerinde... Her yerde biraz ben varım. Çark dönsün diye.']],
    murat: [['murat', 'Zarfları ben getiriyordum, mesajları da ben atıyordum. Avukatlık, Sayın Başkan, iletişim sanatıdır.', { e: 'smug' }], ['murat', 'Erbil, Sezer, Karahan... Hepsi müvekkilim. Paraları bu katta, bu masada temizleniyor.']],
    tarik: [['tarik', 'Bilinmeyen numara bendim. Baskını da ben sızdırdım. Şaşırdın mı?', { e: 'stern' }], ['tarik', 'Polis maaşıyla bu şehirde yaşanmıyor, Başkan. Senin maaşınla da yaşanmıyor; biliyorum.']]
  }[G.truth.bil];
  await A.lines(line);
  if (G.exam && G.exam.word) await A.lines([[who, 'Önce bir şey göstereyim.'], ['ic', 'Masaya eski, kahverengi bir defter bırakıyor. Kenarları yıpranmış.'], [who, 'Hamdi Bey\'in defteri. Yirmi yıl önce mülakatında en sağda oturan adam. Bugün Kurul\'da; yarın daha yukarıda.'], ['ic', `Sayfayı çeviriyor. Adının yanında, solmuş mürekkeple tek kelime: “${G.exam.word}”`], [who, G.exam.torpil ? 'Seni o gün biz geçirdik. Borç faiziyle büyür, Başkan.' : 'Seni o gün seçmedik ama elemedik de. İzledik. Yirmi yıl.']]);
  await A.lines([[who, 'Ilgaz dosyası bitmeyecek, çünkü paranın ucu bu odaya çıkıyor. Bunu sen de gördün.'], [who, 'Teklifim basit: Bizimle çalış. Haftada 150 bin. Kademen, terfin, Ada\'nın okulu... hepsi halledilir.']]);
  const lev = [G.flags.photo && 'fotoğrafların', G.borc > 0 && `${TL(G.borc)} borcun`, (G.flags.bribes || 0) > 0 && 'aldığın zarflar'].filter(Boolean);
  if (lev.length) await A.lines([[who, `Reddedersen ${lev.join(', ')} yarın sabah müfettişin masasında olur. Bunu da bil.`]]);
  const cemIn = G.flags.belgelerV === 'mahk', dirty = (G.flags.bribes || 0) >= 2;
  let c = await A.choose([
    { label: 'Savcılığa git', sub: n < 5 ? 'Elinde yeterli kanıt yok' : dirty ? 'Kendi zarfların da dosyada; olsun' : 'Panodaki her şeyi anlat', icon: 'building', value: 'savci', dis: n < 5 },
    { label: 'Her şeyi Cem\'e ver', sub: cemIn ? 'Cem cezaevinde; senin kararınla' : n < 5 ? 'Haber için yeterli değil' : 'Yarın manşet olsun', icon: 'news', value: 'basin', dis: cemIn || n < 5 },
    { label: 'Sus ve çık', sub: 'Hiçbir şey görmedin', icon: 'exit', value: 'sus' },
    { label: 'Elini sık', sub: 'Çark\'ın bir dişlisi ol', icon: 'coin', value: 'katil' }
  ], { prompt: 'Teklif masada. Telefon masada. Ne yapacaksın?' });
  if (AUTO && location.hash.includes('trial')) c = 'savci';
  if (c === 'savci') await A.lines([['ic', 'Sabaha karşı adliye. Nöbetçi savcının odasında ışık yanıyor.'], ['dogukan', 'Başkanım? Bu saatte... Oturun, anlatın.', { e: 'calm' }], ['ic', 'Anlatıyorsun. Panodaki her ip, her zarf, her mesaj. Defterdeki o tek kelime dahil.'], ['dogukan', 'Bu dosyayı ben alırım. Kimseye vermem. Şafakta Lale\'nin kapısındayız.', { e: 'stern' }]]);
  const nm = CH[who].name;
  const papers = {
    savci: { kick: 'Son dakika', head: 'Çark kırıldı', sub: `Lale\'ye şafak operasyonu: ${nm} gözaltında`, body: 'Bir hâkimin savcılığa verdiği ifadeyle başlayan operasyonda kulübün alt katındaki kumarhane mühürlendi.\nErbil, Sezer ve Karahan ailelerine bağlı şirketlere de el konuldu.', photo: who, expr: 'shock' },
    basin: { kick: 'Şehir Postası özel', head: 'Çark\'ın sırları', sub: `Cem Arslan yazdı: Bilinmeyen numaranın sahibi ${nm}`, body: 'Gazetemizin ulaştığı belgeler, şehrin büyük ailelerinin parasının Lale\'nin alt katında aklandığını ortaya koyuyor.\nİsmi açıklanmayan bir hâkim “kaynak” olarak gösteriliyor.', photo: who, expr: 'angry' },
    sus: { kick: 'Şehir', head: 'Lale\'de yılbaşı partisi', sub: 'Gece kulübünün sahibi Necmi Turan: “Bu şehir eğlenmeyi hak ediyor”', body: 'Sahil\'deki Lale kulübü yeni yıl kutlamalarının adresi oldu.\nKulübün alt katına dair iddialar ise yine yanıtsız kaldı.', photo: 'necmi', expr: 'happy' },
    katil: { kick: 'Adliye', head: 'Kurul\'dan yeni atamalar', sub: '4. Ceza\'nın başkanı da terfi edenler arasında', body: 'Kurul\'un son kararnamesinde Boğazkent\'ten birçok isim üst görevlere taşındı.\nKararname hakkında açıklama yapılmadı.', photo: 'selcuk', expr: 'smug' }
  };
  G.lastPaper = papers[c];
  if (c === 'savci') {
    await A.lines([['ic', 'Kalkıyorsun. Telefonunu masaya, onun telefonunun yanına koyuyorsun. Ekranda bir kayıt simgesi yanıyor.'], [who, '...', { e: 'shock' }], ['ic', 'Merdivenleri inerken Necmi\'nin yüzündeki gülümseme yok.'], ['ic', 'Üç gün sonra şafak operasyonu. Bir hafta sonra iddianame. Ve dosya... senin masanda.']]);
    G.carkTrial = 'savci'; return null;
  }
  if (c === 'basin') { await A.lines([['ic', 'Gülümseyip çıkıyorsun. Arabada Cem\'e tek kelime yazıyorsun: “Gel.”'], ['ic', 'Manşetten iki gün sonra savcılık harekete geçmek zorunda kaldı. Dosya senin mahkemene düştü.']]); G.carkTrial = 'basin'; return null; }
  if (c === 'sus') { await A.lines([[who, 'Akıllı insan. Biliyordum.', { e: 'smug' }], ['ic', 'Merdivenler yine aşağı iniyor. Sen yukarı çıkmak istiyordun.']]); G.route = 'sus'; return null; }
  await applyFx({ para: 150 }); G.vicdan = Math.max(0, G.vicdan - 20);
  await A.lines([['ic', 'Elini sıkıyorsun. Sıcak bir el. Necmi kapıda kadeh kaldırıyor.'], [who, 'Hoş geldin. Pazartesiden itibaren bazı dosyalar sana işaretli gelecek.', { e: 'happy' }]]);
  G.route = 'katil'; return null;
}
Object.assign(ENDINGS, {
  cark_savci: { t: 'Çark Kırıldı', k: 'Savcılığa gittin', x: 'Üç gün boyunca ifade verdin. Panodaki her ip bir dosyaya, her dosya bir operasyona dönüştü. Lale mühürlendi; büyük aileler ilk kez avukatlarıyla değil, kelepçeyle adliyeye girdi. Ilgaz dosyası mı? O hâlâ sürüyor. Ama artık paranın nereye gittiğini herkes biliyor.' },
  cark_savci_kirli: { t: 'Çark Kırıldı, Sen de', k: 'Savcılığa gittin, kendi zarflarınla', x: 'Her şeyi anlattın; kendi zarflarını, borcunu, fotoğraflarını da. Çark kırıldı, Lale mühürlendi. Sen de meslekten ihraç edildin. Deniz mahkeme koridorunda elini tuttu: “Yanlış yaptın. Ama sonunda doğruyu yaptın.” Bazen ikisi aynı insanda olur.' },
  cark_basin: { t: 'Manşet', k: 'Her şeyi Cem\'e verdin', x: 'Ertesi sabah bütün şehir aynı manşeti okudu. Kaynağın adı yazılmadı, ama Kurul kimin olduğunu bildi: Bir hafta sonra uzak bir ilçeye atandın. Valizini toplarken Cem aradı: “Üç gazete daha yazdı. Artık durduramazlar.” Haklıydı.' },
  cark_sus: { t: 'Sessizlik', k: 'Sustun', x: 'Hiçbir şey olmadı. Çark dönmeye devam etti, Ilgaz tutuklu kaldı, Necmi yılbaşında yine kadeh kaldırdı. Her ayın ilk günü bilinmeyen bir numaradan tek kelimelik bir mesaj geliyor: “Teşekkürler.” Hiç yanıt vermiyorsun. Ama silmiyorsun da.' },
  cark_katil: { t: 'Çarkın Dişlisi', k: 'Elini sıktın', x: 'Kasa doldu, kademe atladın, Ada özel okula geçti. Dosyalar masana önceden işaretlenmiş geliyor; sen yalnızca imzalıyorsun. Bir gün Ada sordu: “Hâkimler kötü insanları mı cezalandırır?” Bu kez cevap veremedin.' }
});
