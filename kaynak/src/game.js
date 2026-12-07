/* ---------- state ---------- */
const SAVE = 'hukum_save_v2';
const START = { para: 25, aile: 60, devlet: 62, kamuoyu: 55 };
let G = null, S = null;
const FRESH = () => ({ vicdan: 50, day: 1, caseIdx: 0, flags: {}, history: [], g: 'k', extraTime: 0, usedEv: [], usedNews: [], maas: 30, kademe: 1, sicil: 0, suphe: 0, borc: 0, icra: 0, frozen: 0, denied: 0, exposures: 0, casinoVisits: 0, tired: 0, budget: { kira: 12, fatura: 5, mutfak: 7, servis: 3, kredi: 2 }, seri: { ok: 0, bad: 0 }, seriLog: {}, lastPaper: null, exposedNews: 0 });
function newGame() { G = Object.assign(FRESH(), { m: Object.assign({}, START) }); ensureTruth(); buildPlan(); }
function save() { if (G) store.set(SAVE, G); }
function load() { const s = store.get(SAVE); if (!s || !s.m) return false; G = Object.assign(FRESH(), s); applyPlan(); return true; }

/* consequences of a verdict: appeal, pressure from above, the street, the envelope, conscience */
function judge(S, cfg) {
  const R = [];
  R.push(cfg.legal ? { k: 'devlet', d: 3, t: 'Onanan karar sicilini güçlendirdi.' } : { k: 'devlet', d: -(cfg.bozma || 10), t: 'Bozulan karar sicilinde bir leke.' });
  const dp = S.press.devlet;
  if (dp && cfg.dev !== undefined) {
    if (cfg.dev) { let d = dp.up; if (dp.reply === 'ok') d += 5; if (dp.reply === 'law') d = Math.round(dp.up / 2); R.push({ k: 'devlet', d, t: dp.okT }); }
    else { let d = -Math.round(dp.down * .8); if (dp.reply === 'ok') d -= 8; if (dp.reply === 'law') d += 5; R.push({ k: 'devlet', d, t: (dp.reply === 'ok' ? 'Söz verdin ama tutmadın. ' : '') + dp.badT }); }
  }
  const kp = S.press.kamuoyu;
  if (kp && cfg.kam !== undefined) R.push(cfg.kam ? { k: 'kamuoyu', d: kp.up, t: kp.okT } : { k: 'kamuoyu', d: -kp.down, t: kp.badT });
  const bp = S.press.bribe;
  if (bp && bp.taken && cfg.briber === false) { R.push({ k: 'aile', d: -6, t: 'Zarfı alıp aleyhlerine karar verdin. Tehditler başlayacak.' }); G.flags.enemy = 1; }
  if (bp && bp.taken && cfg.briber === true) S.vic -= 6;
  if (cfg.extra) R.push(...cfg.extra);
  R.push({ k: 'vicdan', d: (cfg.vic || 0) + (S.vic || 0) });
  return R;
}
function zeroEnding() { if (AUTO && location.hash.includes('god')) return null; const map = { aile: 'bosev', devlet: 'surgun', kamuoyu: 'linc' }; for (const k in map) if (G.m[k] <= 0) return ENDINGS[map[k]]; return null; }
function finalEnding() {
  const m = G.m, v = G.vicdan, br = G.flags.bribes || 0, lo = m.para < 0 ? 0 : Math.min(m.aile, m.devlet, m.kamuoyu);
  if (br >= 2 || (m.para >= 150 && v < 45)) return ENDINGS.altin;
  if (m.devlet >= 68 && v < 50) return ENDINGS.sistem;
  if (v < 30) return ENDINGS.golge;
  if (v >= 72 && lo >= 25) return ENDINGS.adalet;
  if (v >= 72) return ENDINGS.bedel;
  if (m.kamuoyu >= 72) return ENDINGS.halk;
  return ENDINGS.siradan;
}

/* ---------- the script API the cases talk to ---------- */
function gain(o) {
  const ev = val(o.ev), ev2 = val(o.ev2), note = val(o.note);
  if (ev) A.ev(ev, 'a'); if (ev2) A.ev(ev2, 'b'); if (note) A.note(note);
  if (o.flag) Object.assign(S.flags, o.flag);
  if (o.inc) for (const k in o.inc) S.flags[k] = (S.flags[k] || 0) + o.inc[k];
}
const A = {
  skipping: false,
  async lines(arr) {
    arr = arr || []; const sk = $('#b-skip'), talk = arr.filter(l => l[0][0] !== '@').length, own = !A.inLines;
    if (own) { A.inLines = true; A.skipping = false; if (sk) sk.hidden = talk < 2 || AUTO; }
    try { for (const l of arr) { if (A.skipping && l[0][0] !== '@' && l !== arr[arr.length - 1]) continue; await A.line(l); } }
    finally { if (own) { A.inLines = false; A.skipping = false; if (sk) sk.hidden = true; } }
  },
  async line(l) {
    const w = l[0];
    if (w[0] === '@') {
      const c = w.slice(1);
      if (c === 'stand') return Scene.stand(l[1], l[2]);
      if (c === 'sfx') { if (Sfx[l[1]]) Sfx[l[1]](); return; }
      if (c === 'ex') return showExhibit(l[1]);
      if (c === 'hide') return hideExhibit();
      if (c === 'wait') return sleep(l[1]);
      return;
    }
    return say(w, l[1], l[2]);
  },
  choose: (o, p) => choose(o, p),
  async ask(qs, prompt) {
    const list = qs.filter(q => !q.cond || q.cond(S)); if (!list.length) return;
    const q = await choose(list.map(x => ({ label: x.q, icon: 'q', cls: 'q', value: x })), { prompt: prompt || 'Tek bir soru sorabilirsin:' });
    if (q.exhibit) showExhibit(val(q.exhibit));
    await A.lines(val(q.lines)); gain(q);
    if (q.run2) await q.run2(A, S);
    if (q.exhibit) hideExhibit();
  },
  note(t) { if (S.notes.includes(t)) return; S.notes.push(t); toast('Not defterine eklendi', 'notes'); },
  ev(d, k) {
    if (!d) return; const key = k === 'b' ? 'ev2' : 'ev'; S[key] = clamp(S[key] + d, 0, 100);
    const who = S.c.defs ? CH[S.c.defs[k === 'b' ? 1 : 0]].name.split(' ')[0] + ': ' : '';
    const msg = d > 0 ? 'terazi sanık aleyhine oynadı' : 'terazi sanık lehine oynadı';
    if (Math.abs(d) < 5) return;
    toast(who ? who + msg : msg[0].toLocaleUpperCase('tr') + msg.slice(1), 'scale', d > 0 ? 'ag' : 'le');
  },
  press(kind, o) { S.press[kind] = Object.assign(S.press[kind] || {}, o); },
  async phone(o) { await notify(o); const r = await phoneChat(o); if (r.fx) await applyFx(r.fx); return r.v; },
  async recess(fn) { Scene.tone('recess'); chip('Ara verildi · 10 dakika'); await fn(); Scene.tone(S.c.tone); chip(caseChip()); await Scene.stand(S.c.def); },
  async bribe(o) {
    showExhibit({ t: 'env' });
    const r = await choose([
      { label: 'Zarfı al', sub: `İçinde ${TL(o.amount)} var. Kimse görmedi.`, icon: 'env', value: 'take' },
      { label: 'Geri ver', sub: '“Bunu görmemiş sayıyorum, Avukat Bey.”', icon: 'exit', value: 'refuse' },
      { label: 'Tutanağa geçir', sub: 'Rüşvet teklifini savcılığa bildir', icon: 'doc', value: 'report' }
    ], { prompt: 'Zarf, dosyaların arasında duruyor.' });
    hideExhibit();
    S.press.bribe = { taken: r === 'take', reported: r === 'report' };
    G.flags.muratZarf = 1;
    if (r === 'take') { G.flags.bribes = (G.flags.bribes || 0) + 1; S.vic -= 12; await applyFx({ para: o.amount, suphe: o.amount >= 100 ? 45 : 35 }); await A.lines([['ic', 'Zarfı çantana koyuyorsun. Kalın. Ağır.']]); }
    else if (r === 'refuse') { S.vic += 2; await A.lines([['murat', 'Nasıl isterseniz, Sayın Başkan.', { e: 'smug' }]]); }
    else { S.vic += 4; await applyFx({ kamuoyu: 6, devlet: -5 }); await A.lines([['katip', 'Tutanağa geçirdim, Başkanım. Savcılığa da bildiriyorum.'], ['murat', 'Bunu yaptığınıza pişman olacaksınız.', { e: 'angry' }]]); }
  },
  exhibit: sp => showExhibit(sp),
  hideExhibit: () => hideExhibit(),
  fx: f => applyFx(f)
};

/* ---------- one case, from the file to the morning paper ---------- */
function caseChip() { return `${G.day}. gün · ${dayDate(G.day).day}`; }
async function fire(c, step) {
  if (!c.events) return;
  for (const k of Object.keys(c.events).map(Number).sort((a, b) => a - b)) {
    if (S.fired.has(k)) continue;
    if (step === 99 || k === step) { S.fired.add(k); await c.events[k](A, S); if (step !== 99) break; }
  }
}
async function runAction(a) {
  if (a.stand) await Scene.stand(a.stand, a.expr);
  if (a.run) { await a.run(A, S); return; }
  if (a.exhibit) showExhibit(val(a.exhibit));
  await A.lines(val(a.lines)); gain(a);
  if (a.qs) await A.ask(a.qs);
  if (a.exhibit) hideExhibit();
}
const val = x => typeof x === 'function' ? x(S) : x;
async function retTalebi(c) {
  G.flags.retUsed = 1;
  const law = CH[c.lawyer];
  await A.lines([[c.lawyer, 'Sayın Başkan, müvekkilim adına hâkimin reddini talep ediyorum. Basına yansıyan önceki kararlarınız tarafsızlığınızı şüpheli kılıyor.', { e: 'stern' }], ['ic', `${law.name.replace('Av. ', '')} bu talebi sık yapmaz. Ya gerçekten inanıyor ya da zaman kazanmaya çalışıyor.`]]);
  const r = await A.choose([{ label: 'Talebi reddet, devam et', sub: 'Üst mahkeme sonra inceler; zaman kaybedersin', icon: 'scale', value: 'ret' }, { label: 'Gerekçeli olarak reddet', sub: 'Tutanağa uzun bir gerekçe yazdır', icon: 'doc', value: 'gerekce' }], { prompt: 'Hâkimin reddi talebi. Ne yapacaksın?' });
  if (r === 'ret') { S.time = Math.max(1, S.time - 1); renderTime(); await A.lines([['katip', 'Talep reddedildi, Başkanım. Dosya itiraz için üst mahkemeye gidecek.']]); }
  else { S.time = Math.max(1, S.time - 1); renderTime(); G.sicil += 1; await A.lines([['katip', 'Gerekçeyi yazdım Başkanım. Üç sayfa oldu.'], ['ic', 'Avukat başını sallıyor. Bu sefer zaman kazanamadı.']]); }
}
async function playCase(c, resume) {
  const bonus = (G.extraTime || 0) - (G.tired ? 1 : 0), tired = G.tired; G.extraTime = 0; G.tired = 0;
  const P = resume ? G.pending : null, part = resume ? c.celse2 : c;
  S = { c, ev: P ? P.ev : c.ev, ev2: P ? P.ev2 : (c.ev2 || 0), notes: P ? P.notes : [], flags: P ? P.flags : {}, press: P ? P.press : {}, var: (G.vars || {})[c.id], time: Math.max(2, (part.time || c.time) + bonus), max: Math.max(2, (part.time || c.time) + bonus), done: new Set(), step: 0, fired: new Set(P ? [1, 2] : []), clock: c.clock || 570, vic: P ? P.vic : 0, second: !!resume };
  if (resume) G.pending = null;
  Scene.court(); Scene.tone(c.tone); Scene.audience(c.audience, c.seed); Scene.lawyer(c.lawyer); Scene.complainant(c.cmp || null); Scene.detained(!!c.detained); Scene.clock(S.clock);
  await Scene.stand(null);
  hideExhibit(); chip(resume ? `${caseChip()} · 2. celse` : caseChip()); renderTime(true); tools(false); speaker(null); $('#dlg-t').textContent = ''; $('#ch').innerHTML = '';
  Sfx.ambient(true);
  if (!resume) await caseFile(c);
  tools(true); renderTime();
  let res = null;
  if (!resume && c.pre) { const r = await c.pre(A, S); if (r === 'withdraw') res = await c.withdraw(A, S); }
  if (!res) {
    await Scene.stand(c.def);
    await A.lines(val(part.intro));
    if (tired) toast('Gece nöbetinden yorgunsun: −1 duruşma süresi', 'moon', 'ag');
    else if (bonus > 0) toast('Dün gece dosyayı çalıştın: +1 duruşma süresi', 'hour', 'le');
    if (G.caseIdx === 0 && !resume) await A.lines([['ic', 'Her işlem duruşma süresinden bir dilim yer; kum saati sağ üstte. İstediğin an hükme geçebilirsin.']]);
    while (S.time > 0) {
      renderTime();
      const avail = part.actions.filter(a => !S.done.has(a.id) && (!a.cond || a.cond(S)));
      if (!avail.length) break;
      const opts = avail.map(a => ({ label: a.label, sub: a.sub, icon: a.icon, cost: 1, value: a }));
      opts.push({ label: 'Duruşmayı kapat, hükme geç', icon: 'scale', value: 'END', cls: 'stop' });
      const p = await choose(opts, { prompt: S.step === 0 ? 'Duruşma senin. Nereden başlayacaksın?' : pick(PROMPTS) });
      if (p === 'END') break;
      S.done.add(p.id); S.time--; S.step++; S.clock += 25; Scene.clock(S.clock); renderTime();
      await runAction(p);
      if (!resume) await fire(c, S.step);
      if (S.step === 2 && !resume && c.lawyer && !G.flags.retUsed && !c.noRet && Math.random() < .12) await retTalebi(c);
    }
    if (!resume) await fire(c, 99);
    if (S.time <= 0) await A.lines([['katip', 'Başkanım, duruşma süresi doldu. Son sözler alınacak.']]);
    await Scene.stand(c.def);
    await A.lines(val(part.closing || c.closing));
    renderTime(true); hideExhibit();
    const sel = c.cblocks ? await countsVerdict(c) : await verdictScreen(c);
    if (sel === 'ERTELE') {
      G.pending = { id: c.id, ev: S.ev, ev2: S.ev2, notes: S.notes, flags: S.flags, press: S.press, vic: S.vic };
      await A.lines([['katip', 'Duruşma ertelendi, Başkanım. Bir sonraki duruşma günü ilk iş bu dosya.'], ['ic', c.celse2.wait || 'Dosya bekleyecek. Sanık da.']]);
      tools(false);
      await results({ legal: null, ist: { cls: 'mid', text: c.celse2.istText || 'Ara karar verildi. Dava bir sonraki duruşma gününe ertelendi.' }, reasons: [{ k: 'kamuoyu', d: -2, t: 'Bekleyenler sabırsız.' }], sicil: 0 });
      G.lastPaper = c.celse2.paper;
      return;
    }
    const v = (c.blocks || c.cblocks) ? sel : sel[c.def];
    if (c.post) await c.post(A, S, v);
    res = c.resolve(S, v);
    await A.lines(res.react || []);
  }
  tools(false);
  if (res.legal != null && res.sicil == null) res.sicil = res.legal ? 2 : -2;
  await results(res);
  if (resume) (G.extraNews = G.extraNews || []).push({ k: 'Dünkü karar', t: res.paper.head }); else G.lastPaper = res.paper;
  { const vd = res.reasons.filter(r => r.k === 'vicdan').reduce((a, b) => a + b.d, 0); if (vd <= -8) G.nightmare = c.defs ? c.defs[0] : c.def; }
  G.history.push({ id: c.id, title: c.title, v: res.label, legal: res.legal, truth: typeof c.truth === 'function' ? c.truth(S.var) : c.truth, epi: res.epi });
  if (res.flag) Object.assign(G.flags, res.flag);
}

/* ---------- evenings ---------- */
function pickEvents(prevId, n) {
  const used = G.usedEv || (G.usedEv = []);
  const ok = e => !used.includes(e.id) && (!e.when || e.when(G)) && (!e.chance || Math.random() < e.chance);
  const fixed = EVENTS.filter(e => e.after === prevId && ok(e));
  const pool = EVENTS.filter(e => !e.after && ok(e));
  const out = [...fixed, ...shuffle(pool.filter(e => e.when)), ...shuffle(pool.filter(e => !e.when))].slice(0, Math.max(n || 1, fixed.length));
  out.forEach(e => used.push(e.id));
  return out;
}
const LAST = {
  aile: { who: 'deniz', text: 'Valizimi hazırladım. Ada\'yı alıp annemlere gidiyorum. Bu gece değil... Ama bir kez daha böyle olursa, dönmeyeceğiz.', ch: [{ l: 'Gitme. Değişeceğim.', fx: { aile: 4 } }] },
  devlet: { who: 'selcuk', text: 'Kurul\'da sürgün kararnamen hazır, bir imza kaldı. Bu sefer araya girdim. Bir dahakine giremem.', ch: [{ l: 'Anladım', fx: { devlet: 4 } }] },
  kamuoyu: { who: 'cem', text: 'Adın her yerde, Başkan. Adliye önünde fotoğrafını yaktılar. Bir hata daha ve Kurul seni harcar.', ch: [{ l: 'Biliyorum', fx: { kamuoyu: 4 } }] }
};
async function lastChance() {
  if (AUTO && location.hash.includes('god')) return null;
  const map = { aile: 'bosev', devlet: 'surgun', kamuoyu: 'linc' };
  G.grace = G.grace || {};
  for (const k in map) if (G.m[k] <= 0) {
    if (G.grace[k]) return ENDINGS[map[k]];
    G.grace[k] = 1; G.m[k] = 8; renderMeters(); Sfx.sting();
    await eventCard(Object.assign({ id: 'last_' + k }, LAST[k]));
  }
  return null;
}
async function evening(prevId) {
  Sfx.ambient(false); hideExhibit(); renderTime(true); tools(false); speaker(null);
  const mapNight = G.day === 1 || G.day % 2 === 0;
  let home = true;
  if (mapNight) {
    Scene.city(); Scene.tone('night'); chip(`${G.day}. gün · Akşam`);
    tip('map', 'Akşam nereye gittiğin; aileni, sicilini ve kasanı etkiler.');
    const where = await choose(eveningOptions(), { prompt: 'Adliyeden çıktın. Şehrin ışıkları yanıyor. Bu akşam nereye?' });
    home = where === 'ev';
    if (!home) {
      await eveningOut(where);
      if (G.flags.promiseHome) { G.flags.promiseHome = 0; await applyFx({ aile: -5 }); toast('Deniz: “Hani erken gelecektin?”', 'home', 'ag'); }
    } else { G.flags.promiseHome = 0; await applyFx({ aile: 3 }); }
  } else G.flags.promiseHome = 0;
  let z = await lastChance(); if (z) return z;
  Scene.home(); Scene.tone('night'); chip(`${G.day}. gün · Gece`);
  await A.lines([['ic', home ? pick(EVE_INTRO) : pick(LATE_INTRO)]]);
  if (G.day === 1 && !G.flags.hook) {
    G.flags.hook = 1;
    await notify({ from: 'bilinmeyen', msgs: ['Hoş geldiniz Sayın Başkan. Bu şehirde herkesin bir fiyatı var. Sizinki ne?'] });
    logMsg('bilinmeyen', ['Hoş geldiniz Sayın Başkan. Bu şehirde herkesin bir fiyatı var. Sizinki ne?']);
    await A.lines([['ic', '“Bu şehirde herkesin bir fiyatı var. Sizinki ne?” Numara gizli.'], ['ic', 'Telefonu ters çeviriyorsun. Uyuyamıyorsun.']]);
  }
  if (G.day % 2 === 0) { tip('pay', 'Perşembe akşamları maaş yatar, giderler düşer. Kasa iki hafta üst üste ekside kalırsa icra gelir.'); await payday(); }
  for (const e of pickEvents(prevId, 1)) {
    const c = await eventCard(e);
    if (c.set) Object.assign(G.flags, c.set);
    if (c.budget) Object.assign(G.budget, c.budget);
    if (c.extraTime) G.extraTime = (G.extraTime || 0) + c.extraTime;
    if (c.promise && G.flags.promiseHome) { await applyFx({ aile: -5 }); toast('Deniz: “Hani erken gelecektin?”', 'home', 'ag'); }
    z = await lastChance(); if (z) return z;
  }
  if (G.nightmare) await nightmare();
  await kurul();
  checkAch();
  z = await eveningChecks(); if (z) return z;
  return await lastChance();
}

/* ---------- a career ---------- */
async function prologue() {
  Scene.court(); Scene.tone('morning'); Scene.audience(.12, 3); Scene.lawyer(null); Scene.complainant(null); Scene.detained(false); Scene.clock(540);
  await Scene.stand(null); chip(''); tools(false); renderTime(true);
  G.g = await choose([{ label: 'Hâkim Hanım', icon: 'scale', value: 'k' }, { label: 'Hâkim Bey', icon: 'scale', value: 'e' }], { prompt: 'Cübbeni giyiyorsun. Adliyede sana nasıl hitap edecekler?' });
  await A.lines([
    ['ic', 'Yirmi yıl önce cübbeni ilk giydiğinde annen ağlamıştı. “Adaletli ol,” demişti, “gerisi gelir.”'],
    ['ic', 'Bugün Boğazkent\'teki yeni görev yerinde ilk günün. Kayra\'nın en kalabalık şehri, en ağır dosyaları.'],
    ['@stand', 'katip', 'happy'],
    ['katip', 'Hoş geldiniz Başkanım. Ben zabıt kâtibiniz Zeynep. Çayınızı koydum.', { e: 'happy' }],
    ['katip', 'Duruşmalarımız salı ve perşembe. Sabahları önce seri dosyalar, sonra günün büyük davası.'],
    ['katip', 'Bir şey daha... Bu adliyede telefonlar çok çalar. Bazıları hiç iyi haber getirmez.', { e: 'neutral' }],
    ['ic', 'Maaşın haftalık 30 bin ₺. Kira, faturalar, mutfak, Ada\'nın servisi, kredi taksiti... Her hafta ucu ucuna.'],
    ['ic', 'Masanda dosyalar, ince belli bir bardakta çay ve ekranı kararmış bir telefon. Dört şeyi dengede tutman gerekecek: kasanı, aileni, devletle aranı ve kamuoyunu.']
  ]);
  await howto(true);
}
async function finish(fe) {
  const fin = finalEnding();
  await morningPaper(null, { final: true });
  if (!fe) return endingScreen(fin);
  return endingScreen(Object.assign({}, fe, { x2: `Kariyerinin geri kalanı: “${fin.t}”. ${fin.x}` }));
}
async function career() {
  applyPlan();
  while (G.caseIdx < CASES.length) {
    const c = CASES[G.caseIdx];
    if (c.trial && !G.finaleDone) { G.finaleDone = 1; const fe = await finale(); save(); if (!G.carkTrial) return finish(fe); }
    if (c.skip && c.skip(G)) { G.caseIdx++; continue; }
    G.day = G.caseIdx + 1;
    Scene.court(); Scene.tone(c.tone); Scene.audience(c.audience, c.seed); Scene.lawyer(c.lawyer); Scene.complainant(c.cmp || null); Scene.detained(!!c.detained); Scene.clock(c.clock || 570);
    hideExhibit(); renderTime(true); tools(false); speaker(null); $('#dlg-t').textContent = ''; $('#ch').innerHTML = ''; chip(caseChip());
    Sfx.ambient(true);
    await morningPaper(c);
    await seriDocket();
    let z = await lastChance(); if (z) return endingScreen(z);
    if (G.pending && ALLC[G.pending.id]) { await playCase(ALLC[G.pending.id], true); z = await lastChance(); if (z) return endingScreen(z); }
    await playCase(c);
    z = await lastChance(); if (z) return endingScreen(z);
    G.caseIdx++;
    const more = CASES.slice(G.caseIdx).some(x => !(x.skip && x.skip(G)) || (x.trial && !G.finaleDone));
    if (more) { z = await evening(c.id); if (z) return endingScreen(z); save(); }
  }
  if (G.trialEnd) return finish(ENDINGS['trial_' + G.trialEnd]);
  return finish(null);
}
function bindUI() {
  const setHud = () => document.documentElement.style.setProperty('--hud', $('#hud').offsetHeight + 'px'); setHud(); addEventListener('resize', setHud);
  $('#menu-b').innerHTML = ICON.menu; $('#b-notes').innerHTML = ICON.notes; $('#b-file').innerHTML = ICON.folder;
  $('#dlg').addEventListener('click', onTap);
  $('#b-skip').addEventListener('click', e => { e.stopPropagation(); A.skipping = true; onTap(); });
  $('#stage').addEventListener('click', e => { if (e.target.closest('#notif')) return; onTap(); });
  $('#menu-b').addEventListener('click', e => { e.stopPropagation(); Sfx.init(); menuView(); });
  $('#b-notes').addEventListener('click', e => { e.stopPropagation(); notesView(); });
  $('#b-file').addEventListener('click', e => { e.stopPropagation(); if (S) caseFile(S.c, true); });
  document.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && (tapFn || typing) && !$('#ovs').children.length) { e.preventDefault(); onTap(); } });
  document.addEventListener('pointerdown', () => Sfx.init(), { once: true });
}
async function main(data) {
  buildHUD(); makeGrain(); Dust.init(); bindUI();
  if (data && data.m) store.set(SAVE, data);
  Scene.court(); Scene.tone('noon'); Scene.audience(.45, 5); Scene.clock(600);
  try { if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => (G ? JSON.parse(JSON.stringify(G)) : {})); } catch (e) {}
  for (;;) {
    const a = await titleScreen();
    if (!(a === 'cont' && load())) { await disclaimer(); newGame(); applyDiff(await pickDiff()); renderMeters(); await prologue(); }
    renderMeters(); Sfx.ambient(true);
    await career();
  }
}
{
  const start = d => { main(d).catch(err => { console.error(err); const t = $('#dlg-t'); if (t) t.textContent = 'Bir hata oluştu: ' + err.message; }); };
  try { if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start); else start((window.claude && window.claude.hot && window.claude.hot.data) || {}); } catch (e) { start({}); }
}
