/* ---------- açılış ekranı ve hâkimlik mülakatı ---------- */
function splashEmblem() {
  return `<svg class="spl-em" viewBox="0 0 160 160" aria-hidden="true"><defs><linearGradient id="splg" gradientUnits="userSpaceOnUse" x1="20" y1="10" x2="140" y2="150"><stop offset="0" stop-color="#f6e3a8"/><stop offset=".5" stop-color="#d4ae62"/><stop offset="1" stop-color="#8f6a2c"/></linearGradient></defs>
  <circle class="d" pathLength="1" cx="80" cy="80" r="74"/><circle class="d l2" pathLength="1" cx="80" cy="80" r="66" style="stroke-width:.9"/>
  <path class="d l2" pathLength="1" d="M80 34V122"/><path class="d l2" pathLength="1" d="M60 126H100"/><path class="d l3" pathLength="1" d="M38 50H122"/>
  <path class="d l3" pathLength="1" d="M42 50L30 84M42 50L54 84M118 50L106 84M118 50L130 84"/>
  <path class="f" d="M26 84H58Q56 97 42 97Q28 97 26 84ZM102 84H134Q132 97 118 97Q104 97 102 84Z"/><circle class="f" cx="80" cy="31" r="4.5"/>
  <polygon class="f" points="${star8(80, 80, 6, 3)}" style="opacity:0"/></svg>`;
}
async function splash() {
  if (AUTO) return;
  const d = overlay(`<div class="spl" role="dialog" aria-label="Hüküm"><div class="spl-glow"></div>${splashEmblem()}<h1 class="spl-logo" data-t="HÜKÜM">${[...'HÜKÜM'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</h1><p class="spl-sub">BİR HÂKİMİN OTUZ GÜNÜ</p><div class="spl-bar"><i></i></div><p class="spl-tap">Başlamak için dokun</p><p class="spl-ver">Kurgudur · Sürüm 3</p></div>`, 'ov-spl');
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

const EXAM = {
  rifat: { name: 'Rıfat Aksoy', role: 'Panel başkanı', p: { skin: SK.light, hair: { s: 'balding', c: HC.white }, glasses: 'thin', age: 3, jaw: 'square', outfit: { t: 'suit', c: '#2b2a30', tie: '#6b1d24' } } },
  leman: { name: 'Prof. Leman Eke', role: 'Üye', p: { skin: SK.pale, hair: { s: 'bun', c: HC.salt }, glasses: 'round', age: 2, outfit: { t: 'blazer', c: '#3b2733' } } },
  ucuncu: { name: 'Üçüncü üye', role: 'Kendini tanıtmadı', p: { skin: SK.light, hair: { s: 'short', c: HC.black }, outfit: { t: 'suit', c: '#151515' } } }
};
const EXAM_WORD = { kapat: 'Sert.', dinle: 'Uygun.', ihbar: 'Tehlikeli.' };
const EXAM_HOOK = {
  kapat: 'Hoş geldiniz Sayın Başkan. Yirmi yıl önce mülakatta telefonu kapatacağınızı söylemiştiniz. Bakalım bu şehirde de kapatabilecek misiniz?',
  dinle: 'Hoş geldiniz Sayın Başkan. Yirmi yıl önce mülakatta “dinlerim” demiştiniz. Biz de konuşmayı severiz.',
  ihbar: 'Hoş geldiniz Sayın Başkan. Yirmi yıl önce mülakatta kimi arayacağınızı söylemiştiniz. Unutmadık. Kurul\'da da dostlarımız var.'
};
async function exam() {
  const SKIP = { skip: 1 };
  const d = overlay(`<div class="exm" role="dialog" aria-label="Hâkimlik mülakatı"><div class="exm-top"><span class="exm-k">YİRMİ YIL ÖNCE · ADALET AKADEMİSİ</span><button class="exm-skip">Atla ›</button></div>
    <div class="exm-stage"><div class="exm-em">${sirkiyeEmblem()}</div><div class="exm-p p1"></div><div class="exm-p p2"></div><div class="exm-p p3"></div><div class="exm-table"><span>BAŞKAN</span><span>ÜYE</span><span>ÜYE</span><i class="exm-pen"></i></div></div>
    <div class="exm-dots">${'<i></i>'.repeat(4)}</div>
    <div class="exm-card"><div class="exm-who"></div><div class="exm-q"></div><div class="exm-ops"></div></div></div>`, 'ov-exam');
  $('#hud').classList.add('off');
  const q$ = s => d.querySelector(s);
  const card = q$('.exm-card'), who = q$('.exm-who'), q = q$('.exm-q'), ops = q$('.exm-ops');
  const pp = { rifat: q$('.p1'), leman: q$('.p2'), ucuncu: q$('.p3') };
  const face = (k, expr) => { pp[k].innerHTML = portrait(EXAM[k].p, { expr: expr || 'neutral', sil: k === 'ucuncu' }); };
  face('rifat', 'calm'); face('leman'); face('ucuncu');
  let skipR; const skipP = new Promise(r => { skipR = r; });
  q$('.exm-skip').addEventListener('click', e => { e.stopPropagation(); Sfx.click(); skipR(SKIP); });
  const race = p => Promise.race([p, skipP]).then(v => { if (v === SKIP) throw SKIP; return v; });
  const focus = k => Object.entries(pp).forEach(([x, n]) => { n.classList.toggle('on', x === k); n.classList.toggle('dim', !!k && x !== k); });
  const dot = n => $$('.exm-dots i', d).forEach((x, i) => { x.className = i < n - 1 ? 'done' : i === n - 1 ? 'on' : ''; });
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
  const head = (k, expr, fk) => {
    if (EXAM[k] && expr) face(k, expr);
    focus(fk || (EXAM[k] ? k : null));
    who.innerHTML = EXAM[k] ? `${EXAM[k].name}<small>${EXAM[k].role}</small>` : '';
    q.classList.toggle('nar', !EXAM[k]); q.classList.remove('res');
  };
  async function say(k, text, expr, fk) {
    head(k, expr, fk); ops.innerHTML = '<span class="exm-nx">Devam ›</span>';
    await race(type(fmt(text))); await race(tapNext());
  }
  async function ask(k, text, opts, expr) {
    head(k, expr); ops.innerHTML = '';
    await race(type(fmt(text)));
    ops.innerHTML = opts.map((o, i) => `<button class="exm-o" style="--i:${i}"><b>${'ABC'[i]}</b><span>${fmt(o.t)}</span></button>`).join('');
    const b = await race(waitPick(ops, '.exm-o'));
    $$('.exm-o', ops).forEach(x => x.classList.add(x === b ? 'pick' : 'off'));
    await sleep(520);
    return opts[$$('.exm-o', ops).indexOf(b)];
  }
  const R = { p: 0, v: 0, fx: {} };
  const take = o => { R.p += o.p || 0; R.v += o.v || 0; for (const k of MKEYS) if (o[k]) R.fx[k] = (R.fx[k] || 0) + o[k]; };
  let tel = null, full = false;
  try {
    await say('nar', 'Yirmi yıl önce. Yazılı sınavdan 82 almışsın. Önünde tek bir kapı kaldı: mülakat. Koridordaki saat 10.40\'ı gösteriyor.');
    const g = await ask('nar', 'Görevli listeden adını okuyup kapıyı aralıyor:', [{ t: '“Aday Hanım, buyurun.”', g: 'k' }, { t: '“Aday Bey, buyurun.”', g: 'e' }]);
    G.g = g.g;
    await say('rifat', 'Oturun {hitap}, rahat olun. Dört soru soracağız, sonra gidebilirsiniz. Kimse sizi yemeyecek.', 'calm');
    await say('nar', 'Masada üç kişi var. Başkan gülümsüyor, ortadaki profesör gözlüğünü düzeltiyor. En sağdaki adam kendini tanıtmıyor. Sadece yazıyor.', null, 'ucuncu');
    dot(1);
    let a = await ask('leman', 'İlk soru benden. Sanığın suçlu olduğundan eminsiniz ama elinizde yarım bir delil var, o kadar. Kararınız?', [
      { t: 'Beraat. Şüpheden sanık yararlanır.', p: 10, v: 2, r: ['leman', 'Doğru. Bunu yirmi yıl sonra da hatırlayın. O gün gelecek.', 'happy'] },
      { t: 'Mahkûmiyet. Vicdani kanaatim yeter.', p: 2, v: -1, r: ['leman', 'Vicdani kanaat delile dayanır, sezgiye değil. Not ediyorum.', 'stern'] },
      { t: 'Eksik delili kendim araştırırım, karar sonra.', p: 8, r: ['leman', 'İyi. Mahkeme araştırır. Ama dosya sonsuza kadar bekleyemez, unutmayın.', 'calm'] }
    ], 'neutral');
    take(a); await say(...a.r);
    dot(2);
    a = await ask('rifat', 'Şimdi benden. Bir akşam telefonunuz çalıyor. Arayan adını vermiyor; “yukarıdan” arıyormuş. Bir dosyanızı soruyor. Ne yaparsınız?', [
      { t: 'Kapatırım. Dosya hakkında kimseyle konuşmam.', tel: 'kapat', p: 7, kamuoyu: 3, devlet: -3, r: ['rifat', 'Hm. Söylemesi kolay. İnşallah yapması da kolay olur.', 'calm'] },
      { t: 'Dinlerim. Dinlemek suç değil, karar yine benim.', tel: 'dinle', p: 5, devlet: 4, kamuoyu: -1, r: ['rifat', 'Gerçekçisiniz. Bu meslekte bazen o da bir erdemdir.', 'neutral'] },
      { t: 'Konuşmayı kaydeder, Kurul\'a bildiririm.', tel: 'ihbar', p: 6, kamuoyu: 2, devlet: -2, v: 1, r: ['rifat', 'Cesur. Belki biraz fazla cesur.', 'stern'] }
    ], 'neutral');
    take(a); tel = a.tel; await say(...a.r);
    await say('nar', 'En sağdaki adam ilk kez başını kaldırıp sana bakıyor. Sonra defterine uzun bir şey yazıyor.', null, 'ucuncu');
    dot(3);
    a = await ask('leman', 'Biraz gevşeyelim. Duruşmada sanık ayağa kalkıyor: “Ben o gece Mars\'taydım.” İlk işiniz?', [
      { t: 'Mars\'a müzekkere yazarım.', p: 3, mars: 1, r: ['rifat', 'Hah! Puan veremem ama yirmi yıldır bu kadar gülmemiştim.', 'happy'] },
      { t: 'Tanığı var mı, ona bakarım.', p: 7, r: ['leman', 'Usulen kusursuz. Tanık çıkarsa ben de dinlemek isterim.', 'calm'] },
      { t: 'Adli Tıp\'tan akıl sağlığı raporu isterim.', p: 8, r: ['leman', 'Yerinde. Ceza sorumluluğu her şeyden önce gelir.', 'happy'] }
    ], 'calm');
    take(a); if (a.mars) ach('mars'); await say(...a.r);
    dot(4);
    a = await ask('rifat', 'Son soru. Neden hâkim olmak istiyorsunuz? Dürüst olun; bugün herkes “adalet” dedi.', [
      { t: 'Yine de: adalet.', p: 5, kamuoyu: 1, r: ['rifat', 'Herkes öyle diyor. Umarım siz dediğiniz gibisinizdir.', 'neutral'] },
      { t: 'Düzenli maaş, güvence. Bir de annemin hayali.', p: 6, aile: 3, para: 3, r: ['rifat', 'Bugün duyduğum ilk dürüst cevap. Anneniz gurur duysun.', 'happy'] },
      { t: 'Bir zamanlar haksızlığa uğradım. Başkasına olmasın.', p: 7, kamuoyu: 2, v: 1, r: ['leman', 'Bunu bugün ilk kez biri gözüme bakarak söyledi.', 'calm'] }
    ], 'calm');
    take(a); await say(...a.r);
    $$('.exm-dots i', d).forEach(x => { x.className = 'done'; });
    const score = 60 + R.p;
    head('nar'); q.classList.add('res'); focus(null);
    q.innerHTML = `<span class="exm-rl">MÜLAKAT NOTU</span><b class="exm-n">0</b><span class="exm-as">İlk görev yeri: Karaburun Asliye Ceza<br><small>Frigya'nın en uzak ilçesi</small></span><div class="exm-stamp">ATANDIN</div>`;
    ops.innerHTML = '<span class="exm-nx">Devam ›</span>';
    const n = q$('.exm-n');
    if (!AUTO) { for (let i = 0; i <= 24; i++) { n.textContent = Math.round(score * i / 24); await sleep(30); } }
    n.textContent = score;
    await sleep(250); q$('.exm-stamp').classList.add('in'); Sfx.stamp();
    await race(tapNext());
    await say('nar', `Çıkarken göz ucuyla üçüncü üyenin defterine bakıyorsun. Adının yanında tek bir kelime yazıyor: “${EXAM_WORD[tel]}”`, null, 'ucuncu');
    d.classList.add('fade');
    await say('nar', 'Yirmi yıl geçti.');
    full = true;
    G.exam = { tel, puan: score, word: EXAM_WORD[tel] };
    for (const k of MKEYS) if (R.fx[k]) G.m[k] = k === 'para' ? G.m[k] + R.fx[k] : clamp(G.m[k] + R.fx[k], 5, 95);
    G.vicdan = clamp(G.vicdan + R.v, 0, 100);
  } catch (e) { if (e !== SKIP) throw e; }
  store.set('hk_exam', 1);
  $('#hud').classList.remove('off');
  await closeOv(d);
  return full;
}
