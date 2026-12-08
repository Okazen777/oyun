/* ---------- a hearing day: the card, the morning paper, the quick files ---------- */
const SERI_INTRO = ['Başkanım, seri dosya hazır. Önce onu bitirelim.', 'Günaydın Başkanım. Büyük davadan önce kısa bir dosya.', 'Çayınız masada. Seri dosyayla başlayalım mı?'];
function seriToday() { return SERI.filter(f => f.day === G.day && (!f.cond || f.cond(G))).slice(0, 2); }

async function dayCard(c) {
  const dt = dayDate(G.day), n = seriToday().length;
  const d = overlay(`<div class="wk"><div class="wk-n">${G.day}. gün · ${dt.day}</div><div class="wk-d">${dt.s} · ${dt.week}. hafta</div><div class="wk-t">${c.title}</div><div class="wk-c">${c.crime}</div><div class="wk-l">${n ? `<span>${ICON.doc}${n} seri dosya</span>` : ''}${G.pending ? `<span>${ICON.hour}Ertelenen dava: 2. celse</span>` : ''}<span>${ICON.gavel}Günün davası</span>${G.day % 2 === 0 ? `<span>${ICON.coin}Maaş günü</span>` : ''}</div><div class="wk-r"></div></div>`, 'ov-wk');
  Sfx.sting();
  await Promise.race([waitClick(d), sleep(2900)]);
  await closeOv(d);
}

function paperArt() {
  const cols = [0, 1, 2, 3, 4, 5].map(i => `<rect x="${14 + i * 13.4}" y="52" width="6" height="44" fill="#d9d0bc"/><rect x="${12.6 + i * 13.4}" y="50" width="8.8" height="3" fill="#bfb49c"/>`).join('');
  return `<svg viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="100" height="125" fill="#9aa1a8"/><rect y="0" width="100" height="40" fill="#b9c0c6"/><path d="M6 46L50 22L94 46Z" fill="#e7dfcc"/><path d="M14 44L50 26L86 44Z" fill="#c9bfa8"/><g transform="translate(50 36)" stroke="#6a6050" stroke-width="1.2" fill="none"><path d="M0 -7V5M-8 -4H8M-8 -4L-11 1H-5ZM8 -4L5 1H11Z"/></g><rect x="6" y="46" width="88" height="5" fill="#ddd4c0"/>${cols}<rect x="6" y="96" width="88" height="5" fill="#cfc6b0"/><rect x="2" y="101" width="96" height="5" fill="#bfb6a0"/><rect x="0" y="106" width="100" height="19" fill="#6d6a62"/><rect x="42" y="74" width="16" height="22" fill="#5a5146"/><g fill="#2a2a2a">${[8, 20, 70, 84, 31, 62].map((x, i) => `<circle cx="${x}" cy="${110 + (i % 2) * 4}" r="2.4"/><rect x="${x - 2.2}" y="${112 + (i % 2) * 4}" width="4.4" height="9" rx="1.5"/>`).join('')}</g></svg>`;
}
function pickNews(n) {
  const used = G.usedNews || (G.usedNews = []);
  const okDay = x => !x.days || (G.day >= x.days[0] && G.day <= x.days[1]);
  const pool = NEWS.filter(x => okDay(x) && (!x.when || x.when(G)) && !used.includes(x.t) && (!x.liman || (typeof limanOn === 'function' && limanOn())));
  const out = [...pool.filter(x => x.when), ...shuffle(pool.filter(x => !x.when))].slice(0, n);
  out.forEach(x => used.push(x.t));
  return out;
}
async function morningPaper(c, o) {
  o = o || {};
  Sfx.whoosh();
  const dt = o.final ? nextDate(G.day) : dayDate(G.day);
  let lead = (c && c.lead) || G.lastPaper || DAY1_LEAD; const kk = [];
  if (G.day === 15 && !o.final) { if (G.lastPaper) kk.push({ k: 'Dünkü karar', t: G.lastPaper.head }); lead = TERROR_LEAD; }
  { const ap = dueAppeals(); if (ap.length) { kk.push(...ap.slice(0, 2)); ap.forEach(x => toast(x.t.split('.')[0], 'scale', x.t.includes('onandı') ? 'le' : 'ag')); } }
  if (G.extraNews && G.extraNews.length) { kk.push(...G.extraNews.slice(0, 1)); G.extraNews = []; }
  if (G.exposedNews) { if (G.lastPaper) kk.push({ k: 'Dünkü karar', t: G.lastPaper.head }); lead = EXPOSE_LEAD; G.exposedNews = 0; }
  if (!o.final && typeof friendNews === 'function') kk.unshift(...friendNews());
  kk.push(...pickNews(Math.max(0, (o.final ? 3 : 3) - kk.length)));
  const vis = x => !x.none && TEASER[x.id] && !(x.skip && x.skip(G)) && !(x.trial && !G.carkTrial);
  const nextC = o.final ? null : CASES.slice(G.caseIdx + 1).find(vis), tz = o.final ? null : TEASER[c.id];
  const ticker = pickNews(3).map(x => `${x.k.toLocaleUpperCase('tr')}: ${x.t}`);
  CASES.slice(G.caseIdx + (o.final ? 1 : 2), G.caseIdx + 4).filter(vis).forEach(x => ticker.push(`TAKVİM · ${dayDate(CASES.indexOf(x) + 1).day}: ${TEASER[x.id].head}`));
  if (!ticker.length) ticker.push('Adliye muhabirimiz bildiriyor: Takvimdeki dosyalar tamamlandı.');
  const photo = lead.photo ? portrait(CH[lead.photo].p, { expr: lead.expr || CH[lead.photo].expr, still: 1, sil: CH[lead.photo].sil }) : paperArt();
  const gd = (o.final ? G.day >= 8 : true) ? dayGundem(G.day, o.final) : null;
  const gdHTML = gd ? `<div class="gd"><div class="gd-ph">${portrait(CH[gd.who].p, { expr: CH[gd.who].expr, still: 1, sil: CH[gd.who].sil })}</div><div><b class="tk">Gündem · Büyükşehir soruşturması</b><h4></h4><p></p></div></div>` : '';
  const today = tz ? `<div class="today"><b class="tk">Bugün adliyede</b><h4></h4><p></p>${nextC ? `<div class="nx">Sırada · ${dayDate(CASES.indexOf(nextC) + 1).day}: ${TEASER[nextC.id].head}</div>` : '<div class="nx">Takvimdeki son büyük dosya.</div>'}</div>` : '';
  const d = overlay(`<article class="news" aria-label="Gazete"><div class="mast">Şehir Postası</div><div class="dl2"><span>${dt.day}, ${dt.s}</span><span>${CITY}</span><span>Sayı ${14200 + G.day + (o.final ? 1 : 0)}</span><span>15 ₺</span></div>${o.final ? '' : `<div class="rib"><b>${G.day}. gün</b><span>Bugün: ${seriToday().length ? seriToday().length + ' seri dosya · ' : ''}${G.pending ? 'ertelenen dava · ' : ''}${c.title}</span></div>`}<span class="kick">${lead.kick || 'Adliye'}</span><h2></h2><p class="sub"></p><div class="nb"><div><div class="ph">${photo}</div><div class="cap"></div></div><div class="tx"></div></div>${gdHTML}<div class="bot ${today ? '' : 'solo'}">${today}<div class="kk"><b class="tk">Kısa kısa</b>${kk.map(x => `<div><b>${x.k}</b>${x.t}</div>`).join('')}</div></div><div class="ticker"><span>SON DAKİKA</span><div class="tk-w"><div class="tk-m">${ticker.concat(ticker).map(x => `<i>${x}</i>`).join('')}</div></div></div><div class="tapc" style="color:#6a5a45">Devam etmek için dokun</div></article>`, 'ov-news');
  d.querySelector('h2').textContent = lead.head; d.querySelector('.sub').textContent = lead.sub; d.querySelector('.cap').textContent = lead.cap || (lead.photo ? CH[lead.photo].name : '');
  d.querySelector('.tx').innerHTML = (lead.body || '').split('\n').map(x => `<p>${x}</p>`).join('');
  if (gd) { d.querySelector('.gd h4').textContent = gd.head; d.querySelector('.gd p').textContent = gd.t; }
  if (tz) { d.querySelector('.today h4').textContent = tz.head; d.querySelector('.today p').textContent = tz.sub; }
  (G.papers = G.papers || []).push({ day: G.day + (o.final ? 1 : 0), kick: lead.kick, head: lead.head }); if (gd && !o.final) G.papers.push({ day: G.day, kick: 'Gündem', head: gd.head });
  G.lastPaper = null;
  await sleep(700); await waitClick(d); await closeOv(d);
}

async function seriFile(f, i, n, o) {
  o = o || {};
  Sfx.paper();
  const pre = f.pre ? f.pre(G) : '';
  const d = overlay(`<div class="seri${o.night ? ' night' : ''}" role="dialog" aria-label="${f.t}"><div class="sr-tab">${o.night ? `${ICON.moon}Nöbetçi hâkimlik` : `Seri dosya ${i + 1}/${n}`}${f.no ? ` · Esas no. ${f.no}` : ''}</div><div class="sr-body"><h3>${f.t}</h3>${f.crime ? `<div class="sr-c">${f.crime}</div>` : ''}<div class="sr-w">${typeof f.who === 'function' ? f.who(G) : f.who}</div><ul class="sr-f">${f.facts.map(x => `<li>${x}</li>`).join('')}</ul>${f.talep ? `<p class="sr-t">${f.talep}</p>` : ''}${pre ? `<p class="sr-pre">${pre}</p>` : ''}<div class="sr-o">${f.opts.map((x, k) => `<button data-k="${k}"><b>${x.l}</b>${x.s ? `<span>${x.s}</span>` : ''}</button>`).join('')}</div>${o.canDelay ? '<button class="sr-later">Yarına ertele</button>' : ''}<div class="sr-r"></div></div></div>`, 'ov-seri');
  const b = await new Promise(res => { waitPick(d, '.sr-o button').then(res); const lt = d.querySelector('.sr-later'); if (lt) lt.onclick = e => { e.stopPropagation(); res('LATER'); }; if (AUTO && lt && Math.random() < .08) res('LATER'); });
  if (b === 'LATER') { await closeOv(d); return 'LATER'; }
  const x = f.opts[+b.dataset.k]; const lt2 = d.querySelector('.sr-later'); if (lt2) lt2.remove();
  d.querySelector('.sr-o').classList.add('done'); $$('.sr-o button', d).forEach(y => { y.classList.toggle('on', y === b); y.disabled = true; });
  const r = d.querySelector('.sr-r');
  const pol = !!f.political, ok = pol ? !!x.dev : x.ok, kesin = !pol && !o.night && Math.random() < .4;
  const why = pol ? (ok ? 'İstinaf kararı bir haftada onadı. Yukarısı memnun.' + (x.fx && x.fx.vicdan ? ' Vicdanın o kadar değil.' : '') : 'İstinaf kararı bozdu: “eksik inceleme.” Kimse asıl gerekçeyi yazmadı. Ama sen doğruyu yaptın.') : kesin ? 'Taraflar itiraz etmedi; karar kesinleşti. Doğru muydu? Bunu belki hiç öğrenmeyeceksin.' : x.why;
  const sc = kesin ? (ok ? 1 : 0) : ok ? 1 : -1;
  r.innerHTML = `<div class="sr-st ${kesin ? 'k' : ok ? 'ok' : 'no'}"><small>${kesin ? 'İtiraz yok' : 'İstinaf incelemesi'}</small>${kesin ? 'KESİNLEŞTİ' : ok ? 'ONANDI' : 'BOZULDU'}</div><p>${why}</p><div class="sr-fx"><span class="st">${ICON.star}Sicil ${sc > 0 ? '+1' : sc < 0 ? '−1' : '±0'}</span>${o.pay ? `<span class="st">${ICON.coin}+${TL(o.pay)}</span>` : ''}<span class="fxd">${fxDots(x.fx)}</span></div><button class="btn sm">${o.night ? 'Eve dön' : i + 1 < n ? 'Sıradaki dosya' : 'Duruşma salonuna geç'}</button>`;
  await sleep(250); Sfx.stamp();
  G.sicil += sc; G.seri[x.ok ? 'ok' : 'bad']++;
  if (x.set) Object.assign(G.flags, x.set);
  await applyFx(x.fx);
  const body = d.querySelector('.sr-body'); if (body) body.scrollTo({ top: body.scrollHeight, behavior: 'smooth' });
  await waitClick(r.querySelector('.btn')); await closeOv(d);
  return x.ok;
}
async function seriDocket(c) {
  const list = buildDocket(c), files = list.map(fileOf).filter(Boolean); if (!files.length) return;
  await Scene.stand('katip', 'calm');
  await A.lines([['katip', G.day === 1 ? `Başkanım, bugün ${files.length} kısa dosyamız var. Okuyup hükmü yazacaksınız; yetişmeyeni yarına erteleyebiliriz.` : files.length >= 3 ? `Başkanım, bugün ${files.length} dosya var. Yoğun bir gün.` : pick(SERI_INTRO)]]);
  const log = G.seriLog[G.day] = G.seriLog[G.day] || [];
  for (let i = 0; i < files.length; i++) {
    G.clockMin = 540 + i * 35; chip(`${caseChip()} · ${String(Math.floor(G.clockMin / 60)).padStart(2, '0')}.${String(G.clockMin % 60).padStart(2, '0')}`);
    const r = await seriFile(files[i], i, files.length, { canDelay: files[i].day == null && !files[i].special });
    if (r === 'LATER') { (G.backlog = G.backlog || []).push(list[i]); toast('Dosya yarına ertelendi', 'hour', 'ag'); continue; }
    log.push(r);
  }
  save();
}

/* ---------- the calendar: what happened, what is coming ---------- */
async function calendarView() {
  if (!G) return;
  const okN = G.history.filter(h => h.legal === true).length, badN = G.history.filter(h => h.legal === false).length;
  let rows = '';
  CASES.forEach((c, i) => {
    if (c.trial && !G.carkTrial) return;
    const day = i + 1, dt = dayDate(day), h = G.history.find(x => x.id === c.id), seri = G.seriLog[day] || [], skipped = !h && c.skip && c.skip(G);
    if (day % 5 === 1) rows += `<div class="cl-wk">${dt.week}. hafta</div>`;
    const st = h || skipped ? 'past' : i === G.caseIdx ? 'now' : 'fut';
    const badge = skipped ? '<span class="cl-b no">El çektirildi</span>' : h && h.ap === 'kesin' ? '<span class="cl-b">Kesinleşti</span>' : h && h.ap === 'bekle' ? '<span class="cl-b">İstinafta</span>' : h ? (h.legal == null ? `<span class="cl-b">${c.id.startsWith('ilgaz') ? 'Sürüyor' : 'Çekildin'}</span>` : `<span class="cl-b ${h.legal ? 'ok' : 'no'}">${h.legal ? 'Onandı' : 'Bozuldu'}</span>`) : st === 'now' ? '<span class="cl-b now">Bugün</span>' : '';
    const tz = TEASER[c.id] || { head: c.title, sub: c.crime };
    const body = c.none ? `<div class="cl-t">${c.title}</div><div class="cl-v">${seri.length ? 'Kısa dosyalar görüldü' : 'Kısa dosyalar'}</div>` : skipped ? `<div class="cl-t">${c.title}</div><div class="cl-v">Dosya başka heyette. Sen yoksun.</div>` : h ? `<div class="cl-t">${c.title}</div><div class="cl-v">${h.v}</div>` : st === 'now' ? `<div class="cl-t">${c.title}</div><div class="cl-v">${tz.sub}</div>` : `<div class="cl-t">${i <= G.caseIdx + 2 ? tz.head : 'Dosya henüz gelmedi'}</div><div class="cl-v">${c.crime}</div>`;
    const dots = seri.length ? `<div class="cl-s">${seri.map(ok => `<i class="${ok ? 'ok' : 'no'}"></i>`).join('')}<span>seri</span></div>` : '';
    rows += `<div class="cl-r ${st}"><div class="cl-d"><b>${dt.d.getDate()}</b><span>${dt.day.slice(0, 3)}</span></div><div class="cl-n"></div><div class="cl-c">${badge}${body}${dots}${isPay(day) ? `<div class="cl-pay">${ICON.coin}Maaş günü</div>` : ''}</div></div>`;
  });
  const d = overlay(`<div class="cal" role="dialog" aria-label="Duruşma takvimi"><h3>Duruşma takvimi</h3><div class="cl-sum"><span><b>${okN}</b>onanan</span><span><b>${badN}</b>bozulan</span><span><b>${G.seri.ok}/${G.seri.ok + G.seri.bad}</b>seri dosya</span><span><b>★ ${G.sicil}</b>sicil</span></div><div class="cl-list">${rows}</div><button class="btn">Kapat</button></div>`);
  await waitClick(d.querySelector('.btn')); await closeOv(d);
}

/* ---------- evenings: where to go ---------- */
const LATE_INTRO = ['Eve döndüğünde saat biri geçiyordu. Ada çoktan uyumuştu.', 'Anahtarı sessizce çeviriyorsun. Salonun ışığı açık; Deniz kanepede uyuyakalmış.', 'Ev karanlık. Mutfak masasında streç filmle kapatılmış bir tabak yemek seni bekliyor.'];
const CEM_TIPS = {
  1: ['cem', 'Lale\'yi bilir misin? Sahildeki kulüp. Alt katında bütün gece rulet dönüyor. Polis biliyor, ama dokunmuyor. Neden dokunmuyor, onu bul.'],
  2: ['cem', 'Lale\'nin sahibi Necmi Turan. Kâğıt üstünde gece kulübü işletiyor. Kasası ise bir bankanınki kadar kalın.'],
  3: ['cem', 'Karahan Yapı\'nın ihalelerine bak. Hepsi en yakın teklifin bin lira altında. Bin lira! Ya müneccimler ya da biri zarfları açıyor.'],
  4: ['cem', 'Lale baskınında Necmi\'ye haberi kim verdi biliyor musun? Baskını yöneten komiserin adı Tarık Bulut. Tanıdık geldi mi?'],
  5: ['cem', 'Bir şey söyleyeyim mi? Erbil\'ler, Sezer\'ler, Karahan\'lar... Hepsinin parası bir yerde aynı masada dönüyor. O masa bir rulet masası.']
};
function eveningOptions() {
  const o = [
    { label: 'Eve git', sub: 'Ada uyumadan yetiş · Aile +3', icon: 'home', value: 'ev' },
    { label: 'Mesaiye kal', sub: 'Dosya çalış · Sicil +1, yarın +1 süre · Aile −5', icon: 'brief', value: 'mesai' },
    { label: 'Nöbetçi hâkimlik', sub: `+${TL(4)} · Gece bir tutuklama dosyası · Yarın yorgunsun`, icon: 'moon', value: 'nobet' }
  ];
  if (G.day % 5 !== 0) o.push({ label: 'Selçuk\'un yemeği', sub: 'Kurul\'dan önemli isimler · Devlet +6 · Aile −4', icon: 'dinner', value: 'selcuk' });
  else o.push({ label: 'Gazeteci Cem\'le meyhane', sub: 'Kulis bilgisi · Kamuoyu +4 · Devlet −4', icon: 'news', value: 'cem' });
  o.push({ label: 'Kafe Kürsü', sub: 'Durmuş\'un yersiz esprileri · Kafa dağıt', icon: 'dinner', value: 'kafe' });
  o.push({ label: 'Lale\'nin alt katı', sub: 'Kaçak kumarhane · Çark dönüyor', icon: 'chip', value: 'cark' });
  return o;
}
async function lateText() { if (Math.random() < .5) return; await notify({ from: 'deniz', msgs: [pick(['Neredesin? Ada seni bekledi.', 'Yemek soğudu. Yine mi geç?', 'Ada “{ebv} nerede” diye sordu. Ne diyeyim?'])] }); }
async function eveningOut(where) {
  if (where === 'mesai') {
    Scene.court(); Scene.tone('night'); Scene.audience(0, 1); Scene.lawyer(null); Scene.complainant(null); Scene.detained(false); Scene.clock(1290);
    await Scene.stand('katip', 'calm');
    await A.lines([['katip', 'Başkanım, siz de mi kaldınız? Ben de yarının dosyalarını hazırlıyorum. Çay taze.'], ['ic', 'Gece yarısına kadar dosya okudun. Yarın salonda bir adım öndesin.']]);
    G.sicil++; G.extraTime = (G.extraTime || 0) + 1; toast('Sicil +1 · Yarın +1 duruşma süresi', 'star', 'le');
    await lateText(); await applyFx({ aile: -5 });
  } else if (where === 'nobet') {
    Scene.court(); Scene.tone('night'); Scene.audience(0, 1); Scene.lawyer(null); Scene.complainant(null); Scene.detained(true); Scene.clock(130);
    await Scene.stand(null);
    await A.lines([['ic', 'Adliye gece başka bir yer. Koridorda ayak sesin yankılanıyor. Telefon çalıyor: savcılık, bir tutuklama talebi.']]);
    await seriFile(pick(NOBET), 0, 1, { night: true, pay: 4 });
    await applyFx({ para: 4, aile: -3 }); G.tired = 1; await lateText();
  } else if (where === 'selcuk') {
    Scene.home(); Scene.tone('evening');
    await A.lines([
      ['selcuk', 'Gel bakalım! Masada Kurul\'dan Hamdi Bey var, Bakanlık\'tan iki müsteşar yardımcısı. Sen sadece gülümse, gerisini ben hallederim.', { e: 'happy' }],
      ['ic', 'Yemek uzun sürdü. Kimse dava konuşmadı; herkes dava konuşuyordu.'],
      ['ic', ensureTruth().bil === 'selcuk' ? (G.flags.selcukDin ? 'Selçuk\'un telefonu yine masada titredi. Ekranda kayıtlı olmayan bir numara. Bu kez telefonu cebine koydu.' : 'Tatlı gelirken Selçuk\'un telefonu masada titredi. Ekranda kayıtlı olmayan bir numara. Hızla ters çevirdi.') : pick(['Selçuk bütün akşam telefonuna bir kez bile bakmadı. “Yemekte telefon ayıp,” dedi.', 'Masada biri Komiser Bulut\'tan, biri Av. Murat Tekin\'den bahsetti. Selçuk konuyu hemen değiştirdi.'])]
    ]);
    G.flags.selcukDin = (G.flags.selcukDin || 0) + 1;
    await applyFx({ devlet: 6, aile: -4 }); await lateText();
  } else if (where === 'cem') {
    Scene.home(); Scene.tone('evening');
    G.flags.cemN = (G.flags.cemN || 0) + 1; const tip = cemTip(G.flags.cemN);
    await A.lines([['cem', 'Hâkimler basına konuşmaz, biliyorum. Ben konuşurum, sen dinlersin.', { e: 'calm' }], tip, ['ic', 'Rakı bitti, soru kaldı.']]);
    G.flags['cemTip' + G.day] = 1;
    await applyFx({ kamuoyu: 4, devlet: -4 }); await lateText();
  } else if (where === 'kafe') {
    await durmusCafe(); if ((G.flags.durN || 0) >= 5) ach('durmus'); await lateText();
  } else if (where === 'cark') {
    Scene.home(); Scene.tone('evening');
    if (!G.casinoVisits) await A.lines([['ic', 'Lale\'nin arka kapısı. Bir koruma seni süzüyor, sonra kenara çekiliyor. Merdivenler aşağıya, gürültüden uzağa iniyor.'], ['necmi', 'Sayın Başkan! Sizi burada görmek ne büyük şeref. Merak etmeyin, burada kimse kimseyi tanımaz.', { e: 'happy' }], ['necmi', 'İlk fişler bizden. Şansınız bol olsun.', { e: 'smug' }]]);
    else await A.lines([['ic', pick(['Merdivenler yine aşağıya iniyor. Necmi uzaktan kadehini kaldırıyor.', 'Yeşil çuha, duman, fişlerin tıkırtısı. Burada saat yok.'])]]);
    await casino();
    await lateText();
  }
}

/* ---------- Çark: roulette and twenty-one under the nightclub ---------- */
const RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
const WHEEL = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const BETS = [['red', 'Kırmızı', 1], ['black', 'Siyah', 1], ['odd', 'Tek', 1], ['even', 'Çift', 1], ['low', '1–18', 1], ['high', '19–36', 1], ['d1', '1. düzine', 2], ['d2', '2. düzine', 2], ['d3', '3. düzine', 2]];
function betWins(n, b) {
  if (n === 0) return false;
  return { red: RED.has(n), black: !RED.has(n), odd: n % 2 === 1, even: n % 2 === 0, low: n <= 18, high: n >= 19, d1: n <= 12, d2: n > 12 && n <= 24, d3: n > 24 }[b];
}
function wheelSVG() {
  const a = 360 / 37, p = (deg, r) => { const t = (deg - 90) * Math.PI / 180; return `${(100 + r * Math.cos(t)).toFixed(2)} ${(100 + r * Math.sin(t)).toFixed(2)}`; };
  let w = '';
  WHEEL.forEach((n, i) => {
    const a0 = (i - .5) * a, a1 = (i + .5) * a, col = n === 0 ? '#1d7a45' : RED.has(n) ? '#a4232a' : '#151515';
    w += `<path d="M${p(a0, 93)}A93 93 0 0 1 ${p(a1, 93)}L${p(a1, 60)}A60 60 0 0 0 ${p(a0, 60)}Z" fill="${col}" stroke="#c9a45c" stroke-width=".6"/><path d="M${p(a0, 74)}A74 74 0 0 1 ${p(a1, 74)}" stroke="#000" stroke-opacity=".35" stroke-width="1"/>`;
    w += `<text transform="rotate(${(i * a).toFixed(2)} 100 100)" x="100" y="17.5" text-anchor="middle" font-size="8.6" font-weight="700" fill="#f6ecd6" font-family="InterH,sans-serif">${n}</text>`;
  });
  const spokes = [0, 1, 2, 3].map(k => `<rect x="97" y="56" width="6" height="88" rx="3" fill="url(#whB)" transform="rotate(${k * 45} 100 100)"/>`).join('');
  return `<svg viewBox="0 0 200 200" class="whl" aria-hidden="true"><defs><radialGradient id="whW" cx=".5" cy=".5" r=".5"><stop offset=".8" stop-color="#4a2a16"/><stop offset="1" stop-color="#1c0f08"/></radialGradient><linearGradient id="whB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c4"/><stop offset=".5" stop-color="#d4ae62"/><stop offset="1" stop-color="#8a6424"/></linearGradient><radialGradient id="whH" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#6a4426"/><stop offset="1" stop-color="#22140a"/></radialGradient></defs><circle cx="100" cy="100" r="99" fill="url(#whW)" stroke="#c9a45c" stroke-width="1.6"/><g class="whl-r">${w}<circle cx="100" cy="100" r="60" fill="url(#whH)" stroke="#c9a45c" stroke-width="1.2"/>${spokes}<circle cx="100" cy="100" r="11" fill="url(#whB)"/></g><circle class="whl-ball" cx="100" cy="31" r="4.6" fill="#fbf7ee" stroke="#9a8a70" stroke-width=".6"/><path d="M100 9L94 0H106Z" fill="url(#whB)"/></svg>`;
}
const SUIT = ['<path d="M12 21s-8.5-5.4-8.5-11.2A4.6 4.6 0 0 1 12 7.2a4.6 4.6 0 0 1 8.5 2.6C20.5 15.6 12 21 12 21z"/>', '<path d="M12 2.5l7.2 9.5L12 21.5 4.8 12z"/>', '<path d="M12 2.5s8 5.8 8 10.8a4 4 0 0 1-6.6 3l1.6 5.2H9l1.6-5.2A4 4 0 0 1 4 13.3c0-5 8-10.8 8-10.8z"/>', '<circle cx="12" cy="7.2" r="4.2"/><circle cx="7" cy="13.4" r="4.2"/><circle cx="17" cy="13.4" r="4.2"/><path d="M10.6 13h2.8l1.6 8.5H9z"/>'];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
function drawCard(force) { const r = force || RANKS[Math.floor(Math.random() * 13)]; return { r, s: Math.floor(Math.random() * 4) }; }
function handVal(h) { let t = 0, a = 0; for (const c of h) { if (c.r === 'A') { t += 11; a++; } else t += ['J', 'Q', 'K'].includes(c.r) ? 10 : +c.r; } while (t > 21 && a) { t -= 10; a--; } return t; }
function cardHTML(c, hide) { if (hide) return '<div class="pc back"></div>'; return `<div class="pc${c.s < 2 ? ' r' : ''}"><b>${c.r}</b><svg viewBox="0 0 24 24" aria-hidden="true">${SUIT[c.s]}</svg></div>`; }

async function casino() {
  G.casinoVisits = (G.casinoVisits || 0) + 1;
  const first = G.casinoVisits === 1, start = G.m.para;
  let wins = 0, chipV = 5, game = 'rulet', busy = false, rot = 0, bj = null, lastNum = null;
  const rig = () => first && wins < 2;
  await applyFx({ suphe: 4, aile: -3 });
  const d = overlay(`<div class="cas" role="dialog" aria-label="Kumarhane"><div class="cas-h"><div><div class="cas-l">ÇARK</div><div class="cas-s">Lale · alt kat</div></div><div class="cas-m"><span>Kasa<b class="k-kasa"></b></span><span>Borç<b class="k-borc"></b></span></div></div><div class="cas-tabs"><button data-g="rulet" class="on">Rulet</button><button data-g="bj">Yirmi Bir</button></div><div class="cas-g"></div><div class="cas-chips"><span>Fiş</span>${[2, 5, 10, 20].map(v => `<button data-c="${v}" class="${v === chipV ? 'on' : ''}"><i>${v}</i></button>`).join('')}<span>bin ₺</span></div><div class="cas-msg" aria-live="polite">Bir oyun seç, fişini koy.</div><div class="cas-f"><button data-a="kredi">Kredi iste<small>+20 bin · Necmi\'den</small></button><button data-a="ode">Borcu öde<small></small></button><button data-a="kalk" class="kalk">Kalk</button></div></div>`, 'ov-cas');
  const g = d.querySelector('.cas-g'), msg = d.querySelector('.cas-msg');
  const say2 = (t, cls) => { msg.textContent = t; msg.className = 'cas-msg ' + (cls || ''); };
  const upd = () => {
    d.querySelector('.k-kasa').textContent = TL(G.m.para); d.querySelector('.k-borc').textContent = G.borc ? TL(G.borc) : '—';
    d.querySelector('[data-a=kredi]').disabled = G.borc >= 100 || busy;
    const ode = d.querySelector('[data-a=ode]'); ode.disabled = !G.borc || G.m.para <= 0 || busy; ode.querySelector('small').textContent = G.borc ? `−${TL(Math.min(G.borc, Math.max(0, G.m.para)))}` : '';
    $$('.cas-chips button', d).forEach(b => b.disabled = +b.dataset.c > G.m.para);
    if (chipV > G.m.para) { const ok = [2, 5, 10, 20].filter(v => v <= G.m.para); chipV = ok.length ? ok[ok.length - 1] : 2; $$('.cas-chips button', d).forEach(b => b.classList.toggle('on', +b.dataset.c === chipV)); }
    $$('.bet', d).forEach(b => b.disabled = busy || chipV > G.m.para);
    d.querySelector('[data-a=kalk]').disabled = busy || (bj && !bj.done);
  };
  const settle = async (delta, text) => { if (delta > 0) wins++; await applyFx({ para: delta }); say2(text, delta > 0 ? 'win' : delta < 0 ? 'lose' : ''); if (delta > 0) Sfx.coin(); upd(); };
  const rouletteOut = b => { if (rig()) { const c = WHEEL.filter(n => betWins(n, b)); return c[Math.floor(Math.random() * c.length)]; } let n = WHEEL[Math.floor(Math.random() * 37)]; if (betWins(n, b) && Math.random() < .24) { const lose = WHEEL.filter(x => !betWins(x, b)); n = lose[Math.floor(Math.random() * lose.length)]; } return n; };
  const renderRulet = () => { g.innerHTML = `<div class="rl">${wheelSVG()}<div class="rl-n">${lastNum == null ? '' : `<b class="${lastNum === 0 ? 'z' : RED.has(lastNum) ? 'r' : 'k'}">${lastNum}</b>`}</div></div><div class="bets">${BETS.map(b => `<button class="bet ${b[0]}" data-b="${b[0]}">${b[1]}<small>${b[2] === 2 ? '2:1' : '1:1'}</small></button>`).join('')}</div>`; if (rot) g.querySelector('.whl-r').style.transform = `rotate(${rot}deg)`; upd(); };
  const spin = async b => {
    if (busy || chipV > G.m.para) return; busy = true; upd();
    const bet = chipV, n = rouletteOut(b), i = WHEEL.indexOf(n), a = 360 / 37;
    await applyFx({ para: -bet }); say2('Top dönüyor...');
    const target = (360 - i * a) % 360, cur = ((rot % 360) + 360) % 360;
    rot += 360 * 5 + ((target - cur + 360) % 360);
    const wr = g.querySelector('.whl-r'); if (wr) wr.style.transform = `rotate(${rot}deg)`;
    if (!AUTO) { for (let k = 0; k < 14; k++) { Sfx.tick(); await sleep(90 + k * 16); } await sleep(700); }
    lastNum = n; const nb = g.querySelector('.rl-n'); if (nb) nb.innerHTML = `<b class="${n === 0 ? 'z' : RED.has(n) ? 'r' : 'k'}">${n}</b>`;
    const lbl = BETS.find(x => x[0] === b);
    busy = false;
    if (betWins(n, b)) { const pay = bet * (lbl[2] + 1); await settle(pay, `${n} ${n === 0 ? 'yeşil' : RED.has(n) ? 'kırmızı' : 'siyah'}! ${lbl[1]} kazandı: +${TL(pay - bet)}`); }
    else await settle(0, `${n} ${n === 0 ? 'yeşil' : RED.has(n) ? 'kırmızı' : 'siyah'}. Kasa kazandı: −${TL(bet)}`);
  };
  const renderBJ = () => {
    const dv = bj ? (bj.done ? handVal(bj.d) : handVal([bj.d[0]])) : '', pv = bj ? handVal(bj.p) : '';
    g.innerHTML = `<div class="bj"><div class="bj-r"><span>Krupiye${bj ? ` · ${dv}` : ''}</span><div class="bj-h">${bj ? bj.d.map((c, k) => cardHTML(c, k === 1 && !bj.done)).join('') : '<div class="pc ghost"></div><div class="pc ghost"></div>'}</div></div><div class="bj-r"><span>Sen${bj ? ` · ${pv}` : ''}</span><div class="bj-h">${bj ? bj.p.map(c => cardHTML(c)).join('') : '<div class="pc ghost"></div><div class="pc ghost"></div>'}</div></div><div class="bj-a">${!bj || bj.done ? '<button class="bet deal" data-x="deal">Dağıt</button>' : '<button class="bet" data-x="hit">Kart çek</button><button class="bet" data-x="stand">Dur</button>'}</div></div>`;
    upd();
  };
  const bjEnd = async () => {
    bj.done = true;
    const pv = handVal(bj.p);
    if (pv <= 21 && !(bj.bj)) { while (handVal(bj.d) < 17) bj.d.push(drawCard(bj.rig ? 'K' : null)); }
    const dv = handVal(bj.d); renderBJ();
    let delta = 0, t = '';
    if (pv > 21) { t = `${pv}: Battın. −${TL(bj.bet)}`; }
    else if (bj.bj && !(dv === 21 && bj.d.length === 2)) { delta = Math.round(bj.bet * 2.5); t = `Yirmi bir! +${TL(delta - bj.bet)}`; }
    else if (dv > 21) { delta = bj.bet * 2; t = `Krupiye battı (${dv}). +${TL(bj.bet)}`; }
    else if (pv > dv) { delta = bj.bet * 2; t = `${pv} – ${dv}. Kazandın: +${TL(bj.bet)}`; }
    else if (pv === dv) { delta = bj.bet; t = `${pv} – ${dv}. Berabere, fişin geri.`; }
    else t = `${pv} – ${dv}. Kasa kazandı: −${TL(bj.bet)}`;
    busy = false;
    await settle(delta, t); if (delta === bj.bet) wins--;
    renderBJ();
  };
  const bjAct = async x => {
    if (x === 'deal') {
      if (busy || chipV > G.m.para) return;
      const r = rig(); bj = { bet: chipV, rig: r, p: r ? [drawCard('K'), drawCard('9')] : [drawCard(), drawCard()], d: r ? [drawCard('6'), drawCard('10')] : Math.random() < .22 ? [drawCard('K'), drawCard('9')] : [drawCard(), drawCard()], done: false };
      await applyFx({ para: -chipV }); Sfx.paper();
      bj.bj = handVal(bj.p) === 21; renderBJ(); say2('Kart çek ya da dur.');
      if (bj.bj) { busy = true; await sleep(500); await bjEnd(); }
    } else if (x === 'hit' && bj && !bj.done) {
      bj.p.push(drawCard(bj.rig && handVal(bj.p) <= 11 ? '9' : bj.rig ? '2' : null)); Sfx.paper(); renderBJ();
      if (handVal(bj.p) >= 21) { busy = true; await sleep(450); await bjEnd(); }
    } else if (x === 'stand' && bj && !bj.done) { busy = true; await bjEnd(); }
  };
  const render = () => { $$('.cas-tabs button', d).forEach(b => b.classList.toggle('on', b.dataset.g === game)); if (game === 'rulet') renderRulet(); else renderBJ(); };
  render();
  await new Promise(res => {
    d.addEventListener('click', async e => {
      e.stopPropagation();
      const t = e.target.closest('button'); if (!t || t.disabled) return;
      if (t.dataset.g && !busy && !(bj && !bj.done)) { Sfx.click(); game = t.dataset.g; render(); }
      else if (t.dataset.c) { Sfx.click(); chipV = +t.dataset.c; $$('.cas-chips button', d).forEach(b => b.classList.toggle('on', b === t)); upd(); }
      else if (t.dataset.b) spin(t.dataset.b);
      else if (t.dataset.x) bjAct(t.dataset.x);
      else if (t.dataset.a === 'kredi' && G.borc < 100) { Sfx.coin(); G.borc += 20; G.flags.borrowed = 1; await applyFx({ para: 20 }); say2(G.borc === 20 ? 'Necmi kulağına eğiliyor: “Sizin için hesap açtım. Acelesi yok.”' : `Necmi gülümsüyor: “Hesabınız ${TL(G.borc)} oldu Sayın Başkan.”`, ''); upd(); }
      else if (t.dataset.a === 'ode' && G.borc && G.m.para > 0) { const p = Math.min(G.borc, G.m.para); G.borc -= p; await applyFx({ para: -p }); say2(G.borc ? `Borcun ${TL(G.borc)}'e indi.` : 'Borcun kapandı. Necmi seni alkışlıyor.', ''); upd(); }
      else if (t.dataset.a === 'kalk') res();
    });
    if (AUTO) (async () => {
      const n = 1 + Math.floor(Math.random() * 3);
      for (let k = 0; k < n; k++) {
        if (G.m.para < 2) { if (G.borc < 100 && Math.random() < .6) { G.borc += 20; G.flags.borrowed = 1; await applyFx({ para: 20 }); } else break; }
        chipV = G.m.para >= 10 && Math.random() < .5 ? 10 : G.m.para >= 5 ? 5 : 2;
        if (Math.random() < .6) await spin(BETS[Math.floor(Math.random() * BETS.length)][0]);
        else { game = 'bj'; render(); await bjAct('deal'); let guard = 0; while (bj && !bj.done && guard++ < 6) await bjAct(handVal(bj.p) < 16 ? 'hit' : 'stand'); }
      }
      if (G.borc && G.m.para > 30 && Math.random() < .5) { const p = Math.min(G.borc, G.m.para - 10); G.borc -= p; await applyFx({ para: -p }); }
      res();
    })();
  });
  await closeOv(d);
  const net = G.m.para - start; if (net > 0) G.flags.casinoWin = 1;
  await A.lines([['ic', net > 0 ? `Merdivenleri çıkarken cebin ${TL(net)} daha kalın. Kalbin hâlâ hızlı atıyor.` : net < 0 ? `Merdivenleri çıkarken ${TL(-net)} eksiksin. “Bir dahakine,” diyor içinden bir ses. O sesi tanımıyorsun.` : 'Merdivenleri çıkarken ne kazandın ne kaybettin. Yalnızca birkaç saat.']]);
  if (G.borc) await A.lines([['ic', `Çark\'a borcun: ${TL(G.borc)}. Her hafta yüzde on faiz işliyor.`]]);
  if (Math.random() < .35) {
    G.flags.photo = (G.flags.photo || 0) + 1; Sfx.static();
    await A.lines([['ic', 'Arka kapıdan çıkarken karşı kaldırımda bir flaş patlıyor. Döndüğünde kimse yok.']]);
    await applyFx({ suphe: 15 });
  }
}

/* ---------- money, the Kurul, the inspector ---------- */
async function payday() {
  const b = G.budget, interest = G.borc ? Math.ceil(G.borc * .1) : 0;
  const items = [[`Maaş · ${G.kademe}. kademe`, G.maas], ...(G.flags.denizKarahan ? [['Deniz\'in maaşı', 8]] : []), ['Kira', -b.kira], ['Faturalar', -b.fatura], ['Mutfak', -b.mutfak], ['Okul servisi', -b.servis], ['Kredi taksiti', -b.kredi]];
  const extra = interest ? [['Çark\'a borç', `${TL(G.borc + interest)} (+${interest} faiz)`]] : [];
  G.borc += interest;
  await receipt(items, { title: 'Haftanın hesabı', sub: `${dayDate(G.day).week}. hafta · maaş yattı`, extra });
  const v = await choose([{ label: `Kısa bir reklam izle: +${TL(10)} ikramiye`, sub: NATIVE ? 'İsteğe bağlı' : 'Web sürümünde ücretsiz', icon: 'coin', value: 1 }, { label: 'Geç', icon: 'exit', value: 0 }], { prompt: 'Adliye lokalinde bir duyuru: “Hafta sonu ikramiyesi için kısa bir tanıtım filmi izleyin.”' });
  if (v) { if (await rewardedAd()) await applyFx({ para: 10 }); else toast('Reklam şu an yüklenemedi', 'coin', 'ag'); }
}
async function kurul() {
  if (G.day % 10 || (G.day > 20 && !G.endless)) return;
  if ((G.backlog || []).length >= 4) { G.sicil -= 3; toast('Kurul: Biriken dosyalar sicile işlendi (−3)', 'star', 'ag'); }
  const need = G.day === 10 ? 14 : G.day === 20 ? 30 : 30 + Math.round((G.day - 20) * 1.2), din = Math.min(2, G.flags.selcukDin || 0), score = G.sicil + din;
  let text, ok = false;
  if (G.kademe >= (G.endless ? 6 : 3)) return;
  if (G.frozen) text = 'Terfi listesi yayımlandı. Adın yok. Hakkındaki soruşturma sürdükçe dosyan donduruldu.';
  else if (G.m.devlet < 40) text = `Terfi listesi yayımlandı. Adın yok. Sicilin ★ ${G.sicil}. Gerekçe yazılmadı; yazılmasına gerek de yoktu.`;
  else if (score < need) text = `Terfi listesi yayımlandı. Adın yok. Kurul\'a göre sicilin yetersiz: ★ ${G.sicil} / ${need}.`;
  else { ok = true; G.kademe++; G.maas = [30, 30, 35, 40, 46, 52, 60][G.kademe] || 60; G.flags.promoted = G.day; text = `Kararname yayımlandı: ${G.kademe}. kademeye yükseldin. Yeni maaşın haftalık ${TL(G.maas)}.${din ? ' Selçuk\'un yemeklerinde adın birkaç kez anılmış.' : ''}`; }
  await eventCard({ who: 'kurul', text, ch: [{ l: ok ? 'Deniz\'e haber ver' : 'Telefonu bırak', fx: ok ? { aile: 4, devlet: 2 } : {} }] });
}
async function exposureRoll() {
  const s = G.suphe || 0;
  if (s <= 0 || Math.random() >= s / 260) return null;
  G.exposures = (G.exposures || 0) + 1; G.frozen = 1; G.exposedNews = 1;
  const base = { devlet: -16, kamuoyu: -10, aile: -10 };
  Sfx.sting(); shake();
  const c = await eventCard({ who: 'mufettis', text: G.exposures > 1 ? 'Yine biz. Bu kez elimizde banka kayıtları ve fotoğraflar var. Yarın sabah gazeteler de yazacak.' : 'Hakkınızda soruşturma izni verildi. Hesaplarınızdaki nakit hareketleri ve bazı gece ziyaretlerinizi açıklamanız gerekecek. Yarın sabah gazeteler de yazacak.', ch: [
    { l: `Avukat tut (−${TL(40)})`, fx: Object.assign({ para: -40, suphe: -30 }, base), v: 'avukat' },
    { l: G.denied ? 'Yine inkâr et' : 'Her şeyi inkâr et', fx: Object.assign({ suphe: -10 }, base), v: 'inkar' },
    { l: 'İtiraf et', fx: {}, v: 'itiraf' }] });
  if (c.v === 'itiraf') return ENDINGS.itiraf;
  if (c.v === 'inkar') { if (G.denied) return ENDINGS.kelepce; G.denied = 1; }
  return null;
}
async function eveningChecks() {
  if (G.m.para > 100 && !G.flags.lavish) { G.flags.lavish = 1; toast('Harcamaların göze batıyor', 'eye', 'ag'); await applyFx({ suphe: 6 }); }
  const e = AUTO && location.hash.includes('god') ? null : await exposureRoll(); if (e) return e;
  if (isPay(G.day)) {
    if (G.m.para < 0) {
      if (G.icra && !(AUTO && location.hash.includes('god'))) return ENDINGS.iflas;
      G.icra = 1;
      const c = await eventCard({ who: 'icra', text: `Kasan ekside: ${TL(G.m.para)}. Haftaya hâlâ ekside olursan maaşına haciz konacak ve Kurul durumu öğrenecek.`, ch: G.borc < 100 ? [{ l: 'Bir yolunu bulacağım', fx: {} }, { l: 'Necmi\'den borç iste (+20 bin)', fx: { para: 20, suphe: 5 }, v: 'necmi' }] : [{ l: 'Bir yolunu bulacağım', fx: {} }] });
      if (c.v === 'necmi') { G.borc += 20; G.flags.borrowed = 1; }
    } else G.icra = 0;
  }
  if (!G.supheUp && G.suphe > 0) { G.suphe = Math.max(0, G.suphe - 5); renderEye(); }
  G.supheUp = false;
  return null;
}
