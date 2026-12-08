/* ---------- açılış ekranı ve hâkimlik mülakatı ---------- */
function splashEmblem() {
  return `<svg class="spl-em" viewBox="0 0 160 160" aria-hidden="true"><defs><linearGradient id="splg" gradientUnits="userSpaceOnUse" x1="20" y1="10" x2="140" y2="150"><stop offset="0" stop-color="#f6e3a8"/><stop offset=".5" stop-color="#d4ae62"/><stop offset="1" stop-color="#8f6a2c"/></linearGradient></defs>
  <circle class="d" pathLength="1" cx="80" cy="80" r="74"/><circle class="d l2" pathLength="1" cx="80" cy="80" r="66" style="stroke-width:.9"/>
  <path class="d l2" pathLength="1" d="M80 34V122"/><path class="d l2" pathLength="1" d="M60 126H100"/><path class="d l3" pathLength="1" d="M38 50H122"/>
  <path class="d l3" pathLength="1" d="M42 50L30 84M42 50L54 84M118 50L106 84M118 50L130 84"/>
  <path class="f" d="M26 84H58Q56 97 42 97Q28 97 26 84ZM102 84H134Q132 97 118 97Q104 97 102 84Z"/><circle class="f" cx="80" cy="31" r="4.5"/>
  <polygon class="f" points="${star8(80, 80, 6, 3)}" style="opacity:0"/></svg>`;
}
/* ---------- dil: TR ana sürüm, EN alt klasörde ---------- */
const LANG = document.documentElement.lang === 'en' ? 'en' : 'tr';
function langURL(l) { return l === LANG ? null : (LANG === 'tr' ? 'en/index.html' : '../index.html'); }
function setLang(l) { store.set('hk_lang', l); const u = langURL(l); if (u) location.href = u + location.search; }
function langBoot() {
  if (AUTO) return false;
  let want = store.get('hk_lang');
  if (!want) { want = /^tr/i.test(navigator.language || 'tr') ? 'tr' : 'en'; store.set('hk_lang', want); }
  if (want !== LANG && langURL(want)) { location.replace(langURL(want) + location.search); return true; }
  return false;
}
const langSwitch = () => `<div class="lang-sw" role="group" aria-label="Dil / Language"><button data-l="tr" class="${LANG === 'tr' ? 'on' : ''}">TR</button><button data-l="en" class="${LANG === 'en' ? 'on' : ''}">EN</button></div>`;
function bindLang(d) { d.querySelectorAll('.lang-sw [data-l]').forEach(b => b.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); setLang(b.dataset.l); })); }

async function splash() {
  if (AUTO) return;
  const d = overlay(`<div class="spl" role="dialog" aria-label="Hüküm"><div class="spl-glow"></div>${splashEmblem()}<h1 class="spl-logo" data-t="HÜKÜM">${[...'HÜKÜM'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</h1><p class="spl-sub">BİR HÂKİMİN OTUZ GÜNÜ</p><div class="spl-bar"><i></i></div><p class="spl-tap">Başlamak için dokun</p><p class="spl-ver">Kurgudur · Sürüm 3</p>${langSwitch()}</div>`, 'ov-spl'); bindLang(d);
  const t0 = performance.now();
  try { await Promise.race([document.fonts.ready, sleep(2600)]); } catch (e) {}
  await sleep(Math.max(0, 2700 - (performance.now() - t0)));
  d.classList.add('ready');
  await new Promise(res => {
    const go = () => { d.removeEventListener('pointerdown', go); removeEventListener('keydown', go); res(); };
    d.addEventListener('pointerdown', go); addEventListener('keydown', go);
  });
  Sfx.init(); Sfx.stamp();
  d.classList.add('out'); await sleep(620); await closeOv(d);
}


/* ---------- ortak kart yardımcıları (mülakat ve adliye girişi) ---------- */
const SKIP = { skip: 1 };
function introKit(d) {
  const q$ = s => d.querySelector(s);
  const card = q$('.ik-card'), who = q$('.ik-who'), q = q$('.ik-q'), ops = q$('.ik-ops');
  let skipR; const skipP = new Promise(r => { skipR = r; });
  const sk = q$('.ik-skip'); if (sk) sk.addEventListener('click', e => { e.stopPropagation(); Sfx.click(); skipR(SKIP); });
  const race = p => Promise.race([p, skipP]).then(v => { if (v === SKIP) throw SKIP; return v; });
  let finish = null, doneAt = 0;
  card.addEventListener('click', () => { if (finish) finish(); });
  const type = text => new Promise(res => {
    if (AUTO) { q.textContent = text; return res(); }
    let i = 0; q.textContent = '';
    const t = setInterval(() => { i++; q.textContent = text.slice(0, i); if (i % 3 === 0) Sfx.tick(); if (i >= text.length) finish(); }, Settings.fast ? 13 : 26);
    finish = () => { clearInterval(t); q.textContent = text; finish = null; doneAt = performance.now(); res(); };
  });
  const tapNext = () => new Promise(res => {
    if (AUTO) return res();
    const f = () => { if (finish || performance.now() - doneAt < 160) return; card.removeEventListener('click', f); Sfx.click(); res(); };
    card.addEventListener('click', f);
  });
  const setWho = (name, role, nar) => { who.innerHTML = name ? `${name}<small>${role || ''}</small>` : ''; q.classList.toggle('nar', !!nar); q.classList.remove('res'); };
  async function line(text) { ops.innerHTML = '<span class="ik-nx">Devam ›</span>'; await race(type(fmt(text))); await race(tapNext()); }
  async function choice(text, opts) {
    ops.innerHTML = ''; await race(type(fmt(text)));
    ops.innerHTML = opts.map((o, i) => `<button class="ik-o" style="--i:${i}">${opts.length > 1 ? `<b>${'ABCD'[i]}</b>` : ''}<span>${fmt(o.t)}</span></button>`).join('');
    const b = await race(waitPick(ops, '.ik-o')), all = $$('.ik-o', ops);
    all.forEach(x => x.classList.add(x === b ? 'pick' : 'off'));
    await sleep(opts.length > 1 ? 520 : 200);
    return opts[all.indexOf(b)];
  }
  return { q$, card, who, q, ops, race, type, tapNext, setWho, line, choice };
}

/* ---------- hâkimlik mülakatı ---------- */
const EXAM = {
  rifat: { name: 'Rıfat Aksoy', role: 'Panel başkanı', p: { skin: SK.light, hair: { s: 'balding', c: HC.white }, glasses: 'thin', age: 3, jaw: 'square', outfit: { t: 'suit', c: '#2b2a30', tie: '#6b1d24' } } },
  leman: { name: 'Prof. Leman Eke', role: 'Üye', p: { skin: SK.pale, hair: { s: 'bun', c: HC.salt }, glasses: 'round', age: 2, outfit: { t: 'blazer', c: '#3b2733' } } },
  ucuncu: { name: 'Üçüncü üye', role: 'Kendini tanıtmadı', p: { skin: SK.light, hair: { s: 'short', c: HC.black }, outfit: { t: 'suit', c: '#151515' } } }
};
const EXAM_LAW = [
  { q: 'Sanığın suçlu olduğundan eminsiniz ama elinizde yarım bir delil var, o kadar. Kararınız?', o: [
    { t: 'Beraat. Şüpheden sanık yararlanır.', p: 10, r: ['leman', 'Doğru. Bunu yirmi yıl sonra da hatırlayın. O gün gelecek.', 'happy'] },
    { t: 'Mahkûmiyet. Vicdani kanaatim yeter.', p: 0, r: ['leman', 'Yanlış. Vicdani kanaat delile dayanır, sezgiye değil. Şüphe varsa beraat.', 'stern'] },
    { t: 'Eksik delili kendim araştırırım, karar sonra.', p: 7, r: ['leman', 'İyi. Mahkeme araştırır. Ama araştırma bitince şüphe kalırsa: beraat.', 'calm'] }] },
  { q: 'Tutuklama bir ceza mıdır?', o: [
    { t: 'Hayır, bir tedbirdir. Kaçma ya da delil karartma şüphesi gerekir.', p: 10, r: ['leman', 'Kusursuz. Tutuklama, hükümden önce verilmiş bir ceza gibi kullanılmamalı.', 'happy'] },
    { t: 'Evet, bir çeşit ön cezadır.', p: 0, r: ['leman', 'Hayır. Tutuklama ceza değil, tedbirdir. Bunu karıştıran hâkim insanları yargılanmadan cezalandırır.', 'stern'] },
    { t: 'Kamuoyu tepkisi büyükse cezadır.', p: 0, r: ['leman', 'Kamuoyu tepkisi tutuklama sebebi değildir. Hiçbir zaman.', 'stern'] }] },
  { q: 'Sanık susma hakkını kullandı. Bu, aleyhine delil sayılır mı?', o: [
    { t: 'Hayır. Susmak bir haktır.', p: 10, r: ['leman', 'Doğru. Hakkını kullanan cezalandırılmaz.', 'happy'] },
    { t: 'Susan bir şey saklıyordur.', p: 0, r: ['leman', 'Hayır. Sessizlik aleyhe yorumlanamaz. Saklanan bir şey varsa onu delil gösterir, susmak değil.', 'stern'] },
    { t: 'Sorarım; cevap vermezse not ederim.', p: 5, r: ['leman', 'Not edebilirsiniz ama aleyhine kullanamazsınız. Yarım puan.', 'calm'] }] },
  { q: 'Önünüze kuzeninizin dosyası geldi. Ne yaparsınız?', o: [
    { t: 'Davadan çekilirim.', p: 10, r: ['leman', 'Elbette. Tarafsız olmak yetmez, tarafsız görünmek de gerekir.', 'happy'] },
    { t: 'Tanıdığım için daha adil karar veririm.', p: 0, r: ['leman', 'Hayır. Yakınınızın dosyasına bakamazsınız; çekilmeniz gerekir.', 'stern'] },
    { t: 'Kimseye söylemem, dosyaya bakarım.', p: 0, sakla: 1, r: ['leman', 'Bu... düpedüz yanlış. Çekilmeniz gerekir.', 'stern'] }] },
  { q: 'Karakolda avukatsız alınmış bir ikrar var. Sanık duruşmada inkâr ediyor. Bu ikrar tek başına hükme yeter mi?', o: [
    { t: 'Hayır. Avukatsız alınıp mahkemede doğrulanmayan ikrar hükme esas olamaz.', p: 10, r: ['leman', 'Doğru. Karakolda ne olduğunu mahkeme bilemez; o yüzden bu kural var.', 'happy'] },
    { t: 'İkrar ikrardır, yeter.', p: 0, r: ['leman', 'Yanlış. Avukatsız alınan ve inkâr edilen ikrar tek başına hükme esas alınamaz.', 'stern'] },
    { t: 'Sanığı bir daha sıkıştırırım, söyler.', p: 2, r: ['leman', 'Sıkıştırmak hâkimin işi değildir. Sorarsınız, o kadar.', 'stern'] }] }
];
const EXAM_FUN = [
  { who: 'leman', q: 'Biraz gevşeyelim. Duruşmada sanık ayağa kalkıyor: “Ben o gece Mars\'taydım.” İlk işiniz?', o: [
    { t: 'Mars\'a müzekkere yazarım.', p: 3, laugh: 1, r: ['rifat', 'Hah! Puan veremem ama yirmi yıldır bu kadar gülmemiştim.', 'happy'] },
    { t: 'Tanığı var mı, ona bakarım.', p: 7, r: ['leman', 'Usulen kusursuz. Tanık çıkarsa ben de dinlemek isterim.', 'calm'] },
    { t: 'Adli Tıp\'tan akıl sağlığı raporu isterim.', p: 8, r: ['leman', 'Yerinde. Ceza sorumluluğu her şeyden önce gelir.', 'happy'] }] },
  { who: 'rifat', q: 'Tanık yemin ederken “Valla billa, annemin ekmeği çarpsın” diyor. Ne yaparsınız?', o: [
    { t: 'Usulüne uygun yemini tekrar ettiririm.', p: 8, r: ['leman', 'Doğru. Yeminin metni bellidir.', 'calm'] },
    { t: 'Ekmeği tutanağa geçiririm.', p: 3, laugh: 1, r: ['rifat', 'Tutanakta ekmek! Hah! Kâtipler bayılırdı.', 'happy'] },
    { t: 'Annesini de tanık olarak çağırırım.', p: 2, laugh: 1, r: ['rifat', 'Ekmeği o pişirdiyse haklısınız!', 'happy'] }] },
  { who: 'rifat', q: 'Duruşmada avukatın telefonu çalıyor. Zil sesi davul zurna, düğün havası. Ne yaparsınız?', o: [
    { t: 'Gülümser, kapatmasını rica ederim.', p: 8, r: ['leman', 'Sakin ve ölçülü. İyi.', 'calm'] },
    { t: 'Bir tur halaya kalkarım.', p: 2, laugh: 1, r: ['rifat', 'Mahkeme heyeti halaya durdu! Yirmi yıldır bu kadar gülmemiştim.', 'happy'] },
    { t: 'Telefona el koyarım.', p: 5, r: ['leman', 'Biraz sert. Ama salonun düzeni sizden sorulur.', 'neutral'] }] }
];
const EXAM_PHONE = { who: 'rifat', q: 'Şimdi benden. Bir akşam telefonunuz çalıyor. Arayan adını vermiyor; “yukarıdan” arıyormuş. Bir dosyanızı soruyor. Ne yaparsınız?', o: [
  { t: 'Kapatırım. Dosya hakkında kimseyle konuşmam.', tel: 'kapat', p: 7, kamuoyu: 3, devlet: -3, r: ['rifat', 'Hm. Söylemesi kolay. İnşallah yapması da kolay olur.', 'calm'] },
  { t: 'Dinlerim. Dinlemek suç değil, karar yine benim.', tel: 'dinle', p: 5, devlet: 4, kamuoyu: -1, r: ['rifat', 'Gerçekçisiniz. Bu meslekte bazen o da bir erdemdir.', 'neutral'] },
  { t: 'Konuşmayı kaydeder, Kurul\'a bildiririm.', tel: 'ihbar', p: 6, kamuoyu: 2, devlet: -2, v: 1, r: ['rifat', 'Cesur. Belki biraz fazla cesur.', 'stern'] }] };
const EXAM_HOOK = {
  kapat: 'Hoş geldiniz Sayın Başkan. Yirmi yıl önce mülakatta telefonu kapatacağınızı söylemiştiniz. Bakalım bu şehirde de kapatabilecek misiniz?',
  dinle: 'Hoş geldiniz Sayın Başkan. Yirmi yıl önce mülakatta “dinlerim” demiştiniz. Biz de konuşmayı severiz.',
  ihbar: 'Hoş geldiniz Sayın Başkan. Yirmi yıl önce mülakatta kimi arayacağınızı söylemiştiniz. Unutmadık. Kurul\'da da dostlarımız var.',
  torpil: 'Hoş geldiniz Sayın Başkan. Yirmi yıl önce sizi biz geçirdik. Borcunuzu zamanı gelince hatırlatacağız.'
};
function examWord(x) {
  if (x.torpil) return 'Bizden.';
  if (x.sakla || (x.side === 'devlet' && x.tel === 'dinle')) return 'Kullanışlı.';
  if (x.side === 'devlet' || x.tel === 'dinle') return 'Uygun.';
  if (x.tel === 'ihbar') return 'Tehlikeli.';
  if (x.side === 'ikisi') return 'Zeki. Dikkat.';
  return 'Sert.';
}
const EXAM_PASS = 72;
async function exam() {
  const d = overlay(`<div class="exm" role="dialog" aria-label="Hâkimlik mülakatı"><div class="exm-top"><span class="exm-k">YİRMİ YIL ÖNCE · ADALET AKADEMİSİ</span><button class="ik-skip">Atla ›</button></div>
    <div class="exm-stage"><div class="exm-em">${sirkiyeEmblem()}</div><div class="exm-p p1"></div><div class="exm-p p2"></div><div class="exm-p p3"></div><div class="exm-table"><span>BAŞKAN</span><span>ÜYE</span><span>ÜYE</span><i class="exm-pen"></i></div></div>
    <div class="exm-dots"></div>
    <div class="ik-card exm-card"><div class="ik-who"></div><div class="ik-q"></div><div class="ik-ops"></div></div></div>`, 'ov-exam');
  $('#hud').classList.add('off');
  const K = introKit(d), { q$, q, ops } = K;
  const pp = { rifat: q$('.p1'), leman: q$('.p2'), ucuncu: q$('.p3') };
  const face = (k, expr) => { pp[k].innerHTML = portrait(EXAM[k].p, { expr: expr || 'neutral', sil: k === 'ucuncu' }); };
  face('rifat', 'calm'); face('leman'); face('ucuncu');
  const focus = k => Object.entries(pp).forEach(([x, n]) => { n.classList.toggle('on', x === k); n.classList.toggle('dim', !!k && x !== k); });
  const setDots = n => { q$('.exm-dots').innerHTML = '<i></i>'.repeat(n); };
  const dot = n => $$('.exm-dots i', d).forEach((x, i) => { x.className = i < n - 1 ? 'done' : i === n - 1 ? 'on' : ''; });
  const head = (k, expr, fk) => { if (EXAM[k] && expr) face(k, expr); focus(fk || (EXAM[k] ? k : null)); K.setWho(EXAM[k] && EXAM[k].name, EXAM[k] && EXAM[k].role, !EXAM[k]); };
  const say = async (k, text, expr, fk) => { head(k, expr, fk); await K.line(text); };
  const ask = async (k, text, opts, expr) => { head(k, expr); return K.choice(text, opts); };
  const X = { p: 0, v: 0, fx: {}, law: 0 };
  const take = o => { X.p += o.p || 0; X.v += o.v || 0; for (const k of MKEYS) if (o[k]) X.fx[k] = (X.fx[k] || 0) + o[k]; if (o.sakla) X.sakla = 1; if (o.laugh) { X.laugh = 1; ach('mars'); } };
  async function result(score, pass, place, stampTxt) {
    $$('.exm-dots i', d).forEach(x => { x.className = 'done'; });
    head('nar'); q.classList.add('res'); focus(null);
    q.innerHTML = `<span class="exm-rl">MÜLAKAT NOTU</span><b class="exm-n">0</b><span class="exm-as">${place}</span><div class="exm-stamp${pass ? '' : ' no'}">${stampTxt}</div>`;
    ops.innerHTML = '<span class="ik-nx">Devam ›</span>';
    const n = q$('.exm-n');
    if (!AUTO) { for (let i = 0; i <= 24; i++) { n.textContent = Math.round(score * i / 24); await sleep(30); } }
    n.textContent = score; await sleep(250); q$('.exm-stamp').classList.add('in'); Sfx.stamp();
    await K.race(K.tapNext());
  }
  let out = { full: false };
  try {
    setDots(7);
    await say('nar', 'Yirmi yıl önce. Yazılı sınavdan 82 almışsın. Önünde tek bir kapı kaldı: mülakat. Koridordaki saat 10.40\'ı gösteriyor.');
    const g = await ask('nar', 'Görevli listeden adını okuyup kapıyı aralıyor:', [{ t: '“Aday Hanım, buyurun.”', g: 'k' }, { t: '“Aday Bey, buyurun.”', g: 'e' }]);
    G.g = g.g; out.g = 1;
    await say('rifat', 'Oturun {hitap}, rahat olun. Yedi soru soracağız, sonra gidebilirsiniz. Kimse sizi yemeyecek.', 'calm');
    await say('nar', 'Masada üç kişi var. Başkan gülümsüyor, ortadaki profesör gözlüğünü düzeltiyor. En sağdaki adam kendini tanıtmıyor. Sadece yazıyor.', null, 'ucuncu');
    const law = shuffle(EXAM_LAW.slice()), fun = pick(EXAM_FUN);
    let a;
    const lawQ = async (n, i) => { dot(n); a = await ask('leman', (i === 0 ? 'İlk soru benden. ' : '') + law[i].q, shuffle(law[i].o.slice()), 'neutral'); take(a); X.law += a.p; await say(...a.r); };
    await lawQ(1, 0); await lawQ(2, 1);
    dot(3); a = await ask(EXAM_PHONE.who, EXAM_PHONE.q, EXAM_PHONE.o, 'neutral'); take(a); X.tel = a.tel; await say(...a.r);
    await say('nar', 'En sağdaki adam ilk kez başını kaldırıp sana bakıyor. Sonra defterine uzun bir şey yazıyor.', null, 'ucuncu');
    await lawQ(4, 2);
    if (X.sakla) await say('nar', 'En sağdaki adamın kalemi duruyor. Hafifçe gülümsüyor. Bir şey daha yazıyor.', null, 'ucuncu');
    dot(5); a = await ask(fun.who, fun.q, fun.o, 'calm'); take(a); await say(...a.r);
    dot(6);
    await say('nar', 'En sağdaki adam defterini kapatıyor. Sesi beklediğinden yumuşak.', null, 'ucuncu');
    a = await ask('ucuncu', '“M. Okan Özen sizden bahsetti. Tanır mısınız?”', [
      { t: 'Evet, tanırım.', okan: 'evet', r: ['ucuncu', '“Doğru insanları tanıyorsunuz.”'] },
      { t: 'Hayır. Kim o?', okan: 'hayir', r: ['ucuncu', '“Herkes onu tanır. Siz de tanıyacaksınız.”'] },
      { t: 'Tanırım ama torpil istemem.', okan: 'torpil', r: ['rifat', 'Hah! Bu cevabı çerçeveletip odama asacağım. Arkadaşımızın kaşları çatıldı ama.', 'happy'] }]);
    X.okan = a.okan; ach('okan'); await say(...a.r);
    dot(7);
    a = await ask('ucuncu', '“Son soruyu ben soracağım. Devlet mi, hukuk mu?”', [
      { t: 'Hukuk.', side: 'hukuk', r: ['ucuncu', '“Not ediyorum.”'] },
      { t: 'Devlet.', side: 'devlet', r: ['ucuncu', '“Güzel.” Defterine kısa bir şey yazıyor.'] },
      { t: 'Hukuk devleti.', side: 'ikisi', r: ['ucuncu', '“Akıllıca. Akıllılar en zorlarıdır.”'] }]);
    X.side = a.side; await say(...a.r);
    let score = clamp(45 + X.p, 0, 99), place;
    if (AUTO && !location.hash.includes('exam') && score < EXAM_PASS && !(X.side === 'devlet' || X.tel === 'dinle' || X.sakla)) score = EXAM_PASS;
    if (score < EXAM_PASS && (X.side === 'devlet' || X.tel === 'dinle' || X.sakla)) {
      await say('rifat', 'Notlarınız... Açık konuşayım, baraj puanının altında kaldınız. Üzgünüm.', 'sad');
      await say('ucuncu', '“Bu aday geçsin.”', null, 'ucuncu');
      await say('rifat', 'Ama not...', 'scared');
      await say('ucuncu', '“Geçsin dedim.” Kalemini cebine koyuyor.', null, 'ucuncu');
      X.torpil = 1; ach('torpil');
      await result(EXAM_PASS, true, 'İlk görev yeri: Merkez Asliye Ceza<br><small>Koridorda herkes şaşırdı</small>', 'ATANDIN');
    } else if (score < EXAM_PASS) {
      await result(score, false, `Baraj puanı: ${EXAM_PASS}<br><small>Bu yıl olmadı</small>`, 'KALDI');
      await say('nar', 'Bir yıl. Dershane, soğuk çay, kalın kitaplar. Aynı koridor, aynı saat. Bu kez kapıyı biraz daha sert çalıyorsun.');
      pp.ucuncu.style.visibility = 'hidden';
      await say('rifat', 'Yine siz! Hoş geldiniz. Bu sefer üç soru, ikinci şansınız.', 'calm');
      await say('nar', 'En sağdaki sandalye boş. Ne adam var, ne defter.');
      setDots(3); X.law = 0;
      const law2 = shuffle(EXAM_LAW.slice(2).concat(EXAM_LAW.slice(0, 2))).slice(0, 3);
      for (let i = 0; i < 3; i++) { dot(i + 1); a = await ask('leman', law2[i].q, shuffle(law2[i].o.slice()), 'neutral'); X.law += a.p; await say(...a.r); }
      score = 45 + X.law + 15;
      if (score < EXAM_PASS) {
        await result(score, false, 'İki kez kaldın<br><small>Kürsü bu sefer de olmadı</small>', 'KALDI');
        await say('rifat', 'Avukatlık da güzel meslek evladım. Karşı taraftan bakarsınız. Belki daha iyi görürsünüz.', 'sad');
        ach('avukat'); out.end = 'avukat';
        store.set('hk_exam', 1); $('#hud').classList.remove('off'); await closeOv(d);
        return out;
      }
      await result(score, true, 'İlk görev yeri: Karaburun Asliye Ceza<br><small>Bir yıl geç ama geldin</small>', 'ATANDIN');
    } else {
      place = score >= 85 ? 'Birincilikle atandın<br><small>İlk görev yeri: Kumsal Asliye Ceza</small>' : 'İlk görev yeri: Karaburun Asliye Ceza<br><small>Frigya\'nın en uzak ilçesi</small>';
      if (score >= 85) X.fx.para = (X.fx.para || 0) + 10;
      await result(score, true, place, 'ATANDIN');
    }
    const word = examWord(X);
    await say('nar', `Çıkarken göz ucuyla üçüncü üyenin masasına bakıyorsun. Defteri açık kalmış. Adının yanında tek bir kelime: “${word}”`, null, 'ucuncu');
    await say('nar', 'Kapıdaki görevli adını sorar gibi bakıyor. “O adam kim?” diyorsun. “Hamdi Bey,” diyor. “Bakanlıktan. Her yıl gelir, hiç konuşmaz.”');
    d.classList.add('fade');
    await say('nar', 'Yirmi yıl geçti.');
    G.exam = { tel: X.tel, side: X.side, okan: X.okan, torpil: X.torpil || 0, puan: score, word };
    for (const k of MKEYS) if (X.fx[k]) G.m[k] = k === 'para' ? G.m[k] + X.fx[k] : clamp(G.m[k] + X.fx[k], 5, 95);
    G.vicdan = clamp(G.vicdan + X.v, 0, 100);
    if (X.torpil) G.suphe = (G.suphe || 0) + 15;
    out.full = true;
  } catch (e) { if (e !== SKIP) throw e; }
  store.set('hk_exam', 1);
  $('#hud').classList.remove('off');
  await closeOv(d);
  return out;
}

/* ---------- Boğazkent Adliyesi: giriş ---------- */
function courthouseSVG() {
  const cols = [0, 1, 2, 3, 4, 5].map(i => { const x = 80 + i * 46; return `<rect x="${x}" y="298" width="18" height="170" fill="#ece5d6"/><rect x="${x + 12}" y="298" width="6" height="170" fill="#cfc5b1"/><rect x="${x - 3}" y="292" width="24" height="7" fill="#ddd3bf"/><rect x="${x - 3}" y="466" width="24" height="6" fill="#ddd3bf"/>`; }).join('');
  const steps = [0, 1, 2, 3, 4].map(i => `<rect x="${52 - i * 8}" y="${472 + i * 10}" width="${296 + i * 16}" height="10" fill="${i % 2 ? '#d8cfbc' : '#e4dccb'}"/>`).join('');
  const press = [0, 1, 2, 3, 4].map(i => { const x = 248 + i * 17, y = 530 + (i % 2) * 6; return `<g><circle cx="${x}" cy="${y}" r="4.2" fill="#2a2420"/><rect x="${x - 5}" y="${y + 4}" width="10" height="17" rx="3" fill="${['#3a4656', '#4a3a3a', '#2f3a30', '#3a3a46', '#463a2a'][i]}"/><rect x="${x + 2}" y="${y - 1}" width="7" height="5" fill="#111"/><circle class="cth-fl" cx="${x + 9}" cy="${y + 1}" r="3.5" fill="#fff" style="animation-delay:${(i * .73) % 2.4}s"/></g>`; }).join('');
  const walkers = [0, 1, 2].map(i => `<g class="cth-walk" style="animation-duration:${14 + i * 5}s;animation-delay:-${i * 4}s"><circle cx="0" cy="${598 + i * 22}" r="4.5" fill="#2a2420"/><rect x="-4.5" y="${602 + i * 22}" width="9" height="18" rx="3" fill="${['#4a3a55', '#2f4a4a', '#5a3a2a'][i]}"/></g>`).join('');
  const birds = [0, 1, 2].map(i => `<path class="cth-bird" style="animation-delay:-${i * 3}s;animation-duration:${11 + i * 3}s" d="M0 ${150 + i * 26}q5 -5 10 0q5 -5 10 0" stroke="#3a3430" stroke-width="1.6" fill="none"/>`).join('');
  const pigeons = [[70, 590], [96, 600], [300, 612], [330, 596]].map(([x, y], i) => `<g class="cth-pig" style="animation-delay:-${i * .7}s"><ellipse cx="${x}" cy="${y}" rx="5.5" ry="3.6" fill="#7a7a82"/><circle cx="${x + 5}" cy="${y - 3}" r="2.2" fill="#6a6a72"/></g>`).join('');
  const flagStar = `<polygon points="${star8(0, 0, 6.5, 3.2)}" fill="#c0262d"/>`;
  return `<svg class="cth-svg" viewBox="0 0 400 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="cthSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fa3c4"/><stop offset=".55" stop-color="#e9cfa6"/><stop offset="1" stop-color="#f4dcb4"/></linearGradient></defs>
  <rect width="400" height="700" fill="url(#cthSky)"/><circle cx="330" cy="300" r="70" fill="#ffe8b8" opacity=".55"/><circle cx="330" cy="300" r="30" fill="#fff3d6" opacity=".8"/>
  <g class="cth-cloud"><ellipse cx="80" cy="120" rx="46" ry="11" fill="#fff" opacity=".55"/><ellipse cx="110" cy="112" rx="28" ry="10" fill="#fff" opacity=".5"/></g><g class="cth-cloud c2"><ellipse cx="300" cy="80" rx="40" ry="9" fill="#fff" opacity=".45"/></g>
  <g fill="#8e98a6" opacity=".55"><rect x="0" y="360" width="34" height="110"/><rect x="30" y="330" width="22" height="140"/><rect x="352" y="340" width="26" height="130"/><rect x="376" y="372" width="30" height="98"/></g>
  <g fill="#3c5a3a"><ellipse cx="24" cy="470" rx="13" ry="62"/><ellipse cx="376" cy="470" rx="13" ry="62"/></g>
  <path d="M200 112V206" stroke="#bdb6aa" stroke-width="3"/><circle cx="200" cy="110" r="3.4" fill="#e2c27c"/>
  <path fill="#c0262d" d="M202 114Q232 106 262 114T322 114V156Q292 164 262 156T202 156Z"><animate attributeName="d" dur="2.4s" repeatCount="indefinite" values="M202 114Q232 106 262 114T322 114V156Q292 164 262 156T202 156Z;M202 114Q232 122 262 114T322 114V156Q292 148 262 156T202 156Z;M202 114Q232 106 262 114T322 114V156Q292 164 262 156T202 156Z"/></path>
  <g transform="translate(246 135)"><circle r="11" fill="#fff"/>${flagStar}<animateTransform attributeName="transform" type="translate" dur="2.4s" repeatCount="indefinite" values="246 133;246 138;246 133"/></g>
  <rect x="66" y="298" width="268" height="172" fill="#cdbfa6"/>
  ${[0, 1, 2, 3, 4].map(i => `<rect x="${102 + i * 46}" y="330" width="20" height="40" rx="10" fill="#4a5a6a" opacity=".8"/><rect x="${102 + i * 46}" y="392" width="20" height="40" fill="#4a5a6a" opacity=".8"/>`).join('')}
  <path d="M182 470V398Q200 378 218 398V470Z" fill="#3a2716"/><path d="M200 386V470" stroke="#2a1a0e" stroke-width="1.5"/>
  ${cols}
  <path d="M54 272L200 204L346 272Z" fill="#e6dccb"/><path d="M76 266L200 212L324 266Z" fill="#d7ccb6"/><polygon points="${star8(200, 246, 10, 5)}" fill="#c8b48c"/>
  <rect x="58" y="270" width="284" height="24" fill="#ece4d4"/><text x="200" y="287" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" font-weight="700" letter-spacing="3" fill="#5a4a36">BOĞAZKENT ADLİYESİ</text>
  ${steps}
  <rect x="0" y="522" width="400" height="178" fill="#bfb29b"/><path d="M0 560H400M0 610H400M0 660H400" stroke="#ad9f86" stroke-width="1"/>
  <g transform="translate(52 552)"><path d="M-6 -30Q16 -44 38 -30Z" fill="#b8312f"/><path d="M16 -36V0" stroke="#5a4a3a" stroke-width="1.6"/><rect x="0" y="0" width="32" height="18" rx="2" fill="#8a3a2a"/>${[0, 1, 2].map(i => `<circle cx="${7 + i * 9}" cy="-3" r="4" fill="none" stroke="#c08a4a" stroke-width="2.4"/>`).join('')}<circle cx="6" cy="22" r="4" fill="#333"/><circle cx="26" cy="22" r="4" fill="#333"/></g>
  ${press}${pigeons}${walkers}${birds}
  </svg>`;
}
async function courthouse() {
  const d = overlay(`<div class="cth" role="dialog" aria-label="Boğazkent Adliyesi"><div class="cth-art">${courthouseSVG()}</div><div class="cth-hall"><div class="cth-doors"></div><div class="cth-plate"><b>4. CEZA MAHKEMESİ</b><span>Mahkeme Başkanı</span><i>Hâkim ${G.g === 'e' ? 'Bey' : 'Hanım'}</i></div><div class="cth-door"><i></i><i></i></div></div>
    <div class="cth-top"><span class="exm-k">BOĞAZKENT · 14 ARALIK, 08.52</span><button class="ik-skip">Atla ›</button></div>
    <div class="ik-card cth-card"><div class="ik-who"></div><div class="ik-q"></div><div class="ik-ops"></div></div></div>`, 'ov-cth');
  $('#hud').classList.add('off');
  const K = introKit(d);
  try {
    K.setWho('', '', true);
    await K.line('Boğazkent. Frigya\'nın en kalabalık şehri. Adliye binası sabah güneşinde.');
    await K.line('Merdivenlerin dibinde kameralar. Kimi bekliyorlar? Belki de seni.');
    await K.choice('Cübbe çantanda. Bayrak tepende dalgalanıyor.', [{ t: 'Kapıdan gir' }]);
    d.classList.add('in'); Sfx.whoosh(); await sleep(AUTO ? 0 : 1100); d.classList.add('hall');
    K.setWho('Güvenlik görevlisi', 'X-ray', false);
    await K.line('Hoş geldiniz Başkanım. Çantanızı banda koyar mısınız? ...Şaka şaka, buyurun geçin. Herkes sizi bekliyor.');
    K.setWho('', '', true);
    await K.line('Uzun bir koridor. Kapıların önünde sıra bekleyenler, dosya taşıyan kâtipler. Sonunda, kapının üstünde adın değil, unvanın yazıyor.');
    await K.choice('Kapının arkasından çay bardaklarının sesi geliyor.', [{ t: 'Kapıyı aç' }]);
  } catch (e) { if (e !== SKIP) throw e; }
  $('#hud').classList.remove('off');
  await closeOv(d);
}
