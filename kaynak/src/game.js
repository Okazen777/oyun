/* ---------- state ---------- */
const SAVE = 'hukum_save_v3';
const START = { para: 25, aile: 60, devlet: 62, kamuoyu: 55 };
let G = null, S = null;
const FRESH = () => ({ vicdan: 50, day: 1, caseIdx: 0, flags: {}, history: [], g: 'k', extraTime: 0, usedEv: [], usedNews: [], maas: 30, kademe: 1, sicil: 0, suphe: 0, borc: 0, icra: 0, frozen: 0, denied: 0, exposures: 0, casinoVisits: 0, tired: 0, budget: { kira: 12, fatura: 5, mutfak: 7, servis: 3, kredi: 2 }, seri: { ok: 0, bad: 0 }, seriLog: {}, lastPaper: null, exposedNews: 0 });
function newGame() { G = Object.assign(FRESH(), { m: Object.assign({}, START) }); ensureTruth(); buildPlan(); }
function save() { if (G) store.set(SAVE, G); }
function load() { const s = store.get(SAVE); if (!s || !s.m) return false; G = Object.assign(FRESH(), s); applyPlan(); return true; }

/* consequences of a verdict: appeal, pressure from above, the street, the envelope, conscience */
/* 'upstairs' only leans on the political files; elsewhere nobody dares to text a judge */
const UST_OK = ['cete', 'kopru', 'gece', 'belgeler', 'ilgaz1', 'ilgaz2', 'meydan', 'otogar', 'cark1', 'cark2', 'limansef', 'armutlu', 'basamak1', 'basamak2', 'basamak3'];
const ustOK = () => !S || !S.c || UST_OK.includes(S.c.id);
function judge(S, cfg) {
  const R = [];
  R.push({ k: 'devlet', d: 0, t: '' });
  const dp = S.press.devlet, B = typeof caseWeight === 'function' ? caseWeight(S.c) : 10;
  if (dp && cfg.dev !== undefined) {
    const st = streak('devlet', S, !!cfg.dev);
    if (cfg.dev) { let d = B, t = dp.okT; if (dp.reply === 'ok') d += 5; if (dp.reply === 'law') d = Math.round(B / 2); if (st >= 3) { d = Math.round(d / 2); t += BAL_TXT.devUp; } R.push({ k: 'devlet', d, t }); }
    else { let d = -Math.round(B * .8), t = (dp.reply === 'ok' ? 'Söz verdin ama tutmadın. ' : '') + dp.badT; if (dp.reply === 'ok') d -= 8; if (dp.reply === 'law') d += 5; if (st >= 3 && d < 0) { d *= 2; t += BAL_TXT.devDn; } R.push({ k: 'devlet', d, t }); }
  }
  const kp = S.press.kamuoyu;
  if (kp && cfg.kam !== undefined) {
    const st = streak('kamuoyu', S, !!cfg.kam);
    if (cfg.kam) R.push({ k: 'kamuoyu', d: st >= 3 ? Math.round(B / 2) : B, t: kp.okT + (st >= 3 ? BAL_TXT.kamUp : '') });
    else R.push({ k: 'kamuoyu', d: st >= 3 ? -2 * B : -B, t: kp.badT + (st >= 3 ? BAL_TXT.kamDn : '') });
  }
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
  press(kind, o) { if (kind === 'devlet' && !ustOK()) return; S.press[kind] = Object.assign(S.press[kind] || {}, o); },
  async phone(o) {
    if (o.from === 'bilinmeyen' && !ustOK()) return 'none';
    const go = await phoneAsk(o);
    if (!go) { logMsg(o.from, o.photo ? ['[Fotoğraf]', ...o.msgs] : o.msgs, null); unread(1); toast('Mesaj telefonda bekliyor', 'speak', 'le'); return 'none'; }
    const r = await phoneChat(o); if (r.fx) await applyFx(r.fx); return r.v;
  },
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
function caseChip() { const n = G.day; return `${n}. gün · ${dayDate(n).day} · ${G.endless ? 'Kariyer' : (n <= 10 ? 'I' : n <= 20 ? 'II' : 'III') + '. perde'}`; }
async function fire(c, step) {
  if (!c.events) return;
  for (const k of Object.keys(c.events).map(Number).sort((a, b) => a - b)) {
    if (S.fired.has(k)) continue;
    if (step === 99 || k === step) { S.fired.add(k); await c.events[k](A, S); if (step !== 99) break; }
  }
}
/* ---------- the hearing: tap a person, only that person speaks ---------- */
function buildHearing(c, part) {
  const intro = val(part.intro) || [], closing = val(part.closing || c.closing) || [], people = [];
  const add = k => { if (k && CH[k] && !people.includes(k)) people.push(k); };
  (c.defs || [c.def]).forEach(add); part.actions.forEach(a => a.stand && add(a.stand)); add(c.cmp); add(c.lawyer); add('savci');
  const open = {}, close = {}, keep = [];
  intro.forEach(l => { if (l[0][0] === '@') return; if (people.includes(l[0])) (open[l[0]] = open[l[0]] || []).push(l); else keep.push(l); });
  closing.forEach(l => { if (people.includes(l[0])) (close[l[0]] = close[l[0]] || []).push(l); });
  const short = []; const kl = keep.find(l => l[0] === 'katip'); if (kl) short.push(kl); keep.filter(l => l[0] === 'ic').slice(0, 2).forEach(l => short.push(l));
  return { people, open, close, intro: short, seen: {}, asked: new Set() };
}
function spendTime() { S.time--; S.step++; S.clock += 25; Scene.clock(S.clock); renderTime(); }
async function afterStep(c) {
  if (!S.second) await fire(c, S.step);
  if (S.step === 2 && !S.second && c.lawyer && !G.flags.retUsed && !c.noRet && Math.random() < .1) await retTalebi(c);
}
async function runStatement(a) {
  if (a.stand) await Scene.stand(a.stand, a.expr);
  if (a.run) { await a.run(A, S); return; }
  if (a.exhibit) showExhibit(val(a.exhibit));
  await A.lines(val(a.lines)); gain(a);
  if (a.exhibit) hideExhibit();
}
async function askQ(q) { if (q.exhibit) showExhibit(val(q.exhibit)); await A.lines(val(q.lines)); gain(q); if (q.run2) await q.run2(A, S); if (q.exhibit) hideExhibit(); }
/* the case tells itself first: charges, defence and the defendants' own statements, free of time */
async function autoOpen(c, H, part) {
  const defs = c.defs || [c.def], order = ['savci', c.lawyer, ...defs];
  for (const k of order) if (k && H.open[k] && !H.seen[k + ':o']) { H.seen[k + ':o'] = 1; await A.lines(H.open[k]); }
  for (const k of defs) {
    const a = part.actions.find(x => x.stand === k && !S.done.has(x.id) && (!x.cond || x.cond(S)) && !x.run);
    if (!a) continue;
    S.done.add(a.id); await runStatement(a);
  }
}
async function hearingLoop(c, H, part) {
  const stOf = k => part.actions.filter(a => a.stand === k && (!a.cond || a.cond(S)));
  const qsLeft = k => stOf(k).filter(a => S.done.has(a.id)).flatMap(a => (a.qs || []).filter(q => !H.asked.has(q) && (!q.cond || q.cond(S))));
  const pend = k => ({ open: !!(H.open[k] && !H.seen[k + ':o']), st: stOf(k).filter(a => !S.done.has(a.id)), qs: qsLeft(k), close: !!(H.close[k] && !H.seen[k + ':c']) });
  const evid = () => part.actions.filter(a => !a.stand && !S.done.has(a.id) && (!a.cond || a.cond(S)));
  let guard = 0;
  while (guard++ < 60 && S.time > 0) {
    renderTime();
    const opts = [];
    for (const k of H.people) {
      const p = pend(k); if (!(p.open || p.st.length || p.qs.length || p.close)) continue;
      const ch = CH[k], what = p.st.length ? 'İfadesini al' : p.qs.length ? `${p.qs.length} soru sorabilirsin` : k === 'savci' ? 'Mütalaayı dinle' : k === c.lawyer ? 'Savunmayı dinle' : p.close ? 'Son sözü' : 'Dinle';
      opts.push({ label: ch.name, sub: `${(ch.role || '').split('·')[0].trim()}${ch.role ? ' · ' : ''}${what}`, av: ch.p ? portrait(ch.p, { expr: ch.expr, still: 1, sil: ch.sil }) : null, icon: 'speak', value: { k } });
    }
    const ev = evid();
    if (ev.length) opts.push({ label: 'Delilleri incele', sub: ev.map(a => a.label).slice(0, 2).join(' · ') + (ev.length > 2 ? ' …' : ''), icon: 'doc', value: { ev: 1 } });
    if (S.time === 1 && !S.adTime) opts.push({ label: 'Biraz daha zaman', sub: NATIVE ? 'Kısa bir reklam izle: +1 süre' : '+1 süre · web sürümünde ücretsiz', icon: 'hour', value: 'AD' });
    opts.push({ label: 'Hükme geç', icon: 'scale', value: 'END', cls: 'stop' });
    const v = await choose(opts, { prompt: guard === 1 ? 'Olay bu. Kimi daha dinlemek istersin? Yeterliyse hükme geç.' : pick(PROMPTS) });
    if (v === 'END') break;
    if (v === 'AD') { S.adTime = 1; if (await rewardedAd()) { S.time++; S.max++; renderTime(); toast('+1 duruşma süresi', 'hour', 'le'); } else toast('Reklam şu an yüklenemedi', 'hour', 'ag'); continue; }
    if (v.ev) {
      const a = await choose([...ev.map(a => ({ label: a.label, sub: a.sub, icon: a.icon || 'doc', cost: 1, value: a })), { label: 'Geri', icon: 'exit', value: 'BACK' }], { prompt: 'Hangi delile bakacaksın?' });
      if (a === 'BACK') continue;
      S.done.add(a.id); spendTime(); await runStatement(a); await afterStep(c); continue;
    }
    const k = v.k;
    if (k !== 'savci' && k !== c.lawyer) await Scene.stand(k);
    let g = 0;
    while (g++ < 14 && S.time > 0) {
      const p = pend(k);
      if (p.open) { H.seen[k + ':o'] = 1; await A.lines(H.open[k]); continue; }
      const o2 = [];
      p.st.forEach(a => o2.push({ label: p.st.length > 1 ? a.label : 'İfadesini al', sub: a.sub, icon: 'speak', cost: 1, value: { a } }));
      p.qs.forEach(q => o2.push({ label: q.q, icon: 'q', cls: 'q', cost: 1, value: { q } }));
      if (p.close) o2.push({ label: k === 'savci' ? 'Mütalaayı dinle' : k === c.lawyer ? 'Savunmayı dinle' : 'Son sözünü dinle', icon: 'speak', value: { cl: 1 } });
      if (!o2.length) break;
      o2.push({ label: 'Başkasına geç', icon: 'exit', value: 'BACK' });
      const w = await choose(o2, { prompt: `${CH[k].name}${p.qs.length ? ': ne soracaksın?' : ''}` });
      if (w === 'BACK') break;
      if (w.cl) { H.seen[k + ':c'] = 1; await A.lines(H.close[k]); continue; }
      if (w.a) { S.done.add(w.a.id); spendTime(); await runStatement(w.a); await afterStep(c); continue; }
      if (w.q) { H.asked.add(w.q); spendTime(); await askQ(w.q); await afterStep(c); }
    }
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
/* The verdict is yours. Most decisions simply become final; only a wrong one is sometimes appealed, and the answer comes days later. */
const APPEAL_RX = /(istinaf|yargıtay|bozul|bozdu|onand|onadı|üst mahkeme)/i;
function stripAppeal(t) { if (!t) return t; const parts = String(t).split(/(?<=[.!?])\s+/); const k = parts.filter(x => !APPEAL_RX.test(x)); return k.length ? k.join(' ') : ''; }
function applyAppeal(c, res) {
  if (res.legal == null || c.trial) return null;
  const big = !!c.political || (c.audience || 0) >= .85 || !!c.cblocks;
  const appeal = !c.noAppeal && !res.legal && Math.random() < (big ? .35 : .2);
  if (appeal) {
    const acq = /beraat|düşme|çekil|tahliye/i.test(res.label || '');
    (G.appeals = G.appeals || []).push({ id: c.id, title: c.title, legal: false, partial: !!(res.ist && res.ist.partial), why: res.legalWhy || '', due: G.day + 2 + Math.floor(Math.random() * 3) });
    res.ist = { cls: 'mid', text: 'Kararını verdin. ' + (acq ? 'Savcılık' : 'Savunma') + ' karara itiraz etti; istinafın cevabını birkaç gün içinde gazetede okuyacaksın.' }; res.sicil = 0;
    return 'bekle';
  }
  res.epi = stripAppeal(res.epi);
  if (res.ist && res.ist.counts) return 'kesin';
  res.ist = res.legal ? { cls: 'ok', text: 'Karar kesinleşti. Hukuka uygun bir hüküm verdin.' } : { cls: 'mid', text: 'Karar kesinleşti. Hukuki not: ' + (res.legalWhy || 'Bu hüküm kanunla tam örtüşmüyordu.') + ' Müfettiş dosyayı not aldı.' };
  if (!res.legal) res.sicil = -1;
  return 'kesin';
}
function dueAppeals() {
  const out = [], keep = [];
  for (const a of G.appeals || []) {
    if (a.due > G.day) { keep.push(a); continue; }
    const h = G.history.find(x => x.id === a.id); if (h) h.ap = a.legal ? 'onay' : 'bozma';
    G.sicil += a.legal ? 2 : a.partial ? 0 : -2;
    out.push({ k: 'İstinaf', t: `“${a.title}” davasında verdiğin karar ${a.legal ? 'onandı' : a.partial ? 'kısmen bozuldu' : 'bozuldu'}.${!a.legal && a.why ? ' ' + a.why : ''}` });
  }
  G.appeals = keep; return out;
}
async function playCase(c, resume) {
  const bonus = (G.extraTime || 0) - (G.tired ? 1 : 0), tired = G.tired; G.extraTime = 0; G.tired = 0;
  const P = resume ? G.pending : null, part = resume ? c.celse2 : c;
  S = { c, ev: P ? P.ev : c.ev, ev2: P ? P.ev2 : (c.ev2 || 0), notes: P ? P.notes : [], flags: P ? P.flags : {}, press: P ? P.press : {}, var: (G.vars || {})[c.id], time: Math.max(3, (part.time || c.time) + bonus + 3), max: Math.max(3, (part.time || c.time) + bonus + 3), done: new Set(), step: 0, fired: new Set(P ? [1, 2] : []), clock: c.clock || 570, vic: P ? P.vic : 0, second: !!resume };
  if (resume) G.pending = null;
  setProsecutor(c.id);
  Scene.court(); Scene.tone(c.tone); Scene.audience(c.audience, c.seed); Scene.lawyer(c.lawyer); Scene.complainant(c.cmp || null); Scene.detained(!!c.detained); Scene.clock(S.clock);
  await Scene.stand(null);
  hideExhibit(); chip(resume ? `${caseChip()} · 2. celse` : caseChip()); renderTime(true); tools(false); speaker(null); $('#dlg-t').textContent = ''; $('#ch').innerHTML = '';
  Sfx.ambient(true);
  if (!resume) await caseFile(c);
  tools(true); renderTime();
  let res = null;
  if (!resume && c.pre) { const r = await c.pre(A, S); if (r === 'withdraw') res = await c.withdraw(A, S); }
  if (!res) {
    const H = buildHearing(c, part);
    await Scene.stand(c.def);
    await A.lines(H.intro);
    await autoOpen(c, H, part);
    if (tired) toast('Gece nöbetinden yorgunsun: −1 duruşma süresi', 'moon', 'ag');
    else if (bonus > 0) toast('Dün gece dosyayı çalıştın: +1 duruşma süresi', 'hour', 'le');
    if (!G.tips || !G.tips.talk) tip('talk', 'Olayı dinledin. Daha fazlası için kişilere ya da delillere dokun; her ek ifade ve soru kum saatinden bir dilim yer. İstersen hemen hükme geçebilirsin.');
    await hearingLoop(c, H, part);
    if (!resume) await fire(c, 99);
    if (S.time <= 0) await A.lines([['katip', 'Başkanım, duruşma süresi doldu. Hükme geçiyoruz.']]);
    renderTime(true); hideExhibit();
    let sel = c.cblocks ? await countsVerdict(c) : c.blocks ? await countsVerdict(blocksAsCounts(c)) : await verdictScreen(c);
    if (c.blocks && !c.cblocks && sel && typeof sel === 'object') { const o = {}; for (const k in sel) o[k] = sel[k].v; sel = o; }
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
    camFocus('bench', 2200); impact(); await sleep(700);
    if (S.sent && res.reasons) {
      const f = (S.sent.m - S.sent.min) / ((S.sent.max - S.sent.min) || 1), s = ayStr(S.sent.m);
      res.label = sentSub(res.label, S.sent.m);
      if (res.paper) { res.paper.sub = sentSub(res.paper.sub, S.sent.m); res.paper.head = sentSub(res.paper.head, S.sent.m); }
      if (f > .6) { res.reasons.push({ k: 'kamuoyu', d: 3, t: `${s}: ağır ceza kamuoyunda karşılık buldu.` }); if (res.legal) { res.sicilX = 1; res.reasons.push({ k: 'vicdan', d: -2, t: 'Üst sınıra yakın ceza için yeterli gerekçe yoktu.' }); } }
      else if (f < .15 && (S.press.kamuoyu || {}).up) res.reasons.push({ k: 'kamuoyu', d: -3, t: `${s}: “Alt sınırdan ceza” tepkisi.` });
      else if (res.legal) res.reasons.push({ k: 'vicdan', d: 2, t: `${s}: ölçülü bir ceza.` });
    }
    await A.lines(res.react || []);
  }
  tools(false);
  if (res.legal != null && res.sicil == null) res.sicil = res.legal ? 2 : -2;
  if (res.sicilX) res.sicil = res.sicilX;
  if (c.id === 'musavir' && res.flag && res.flag.musavirV === 'sinan') ach('melih');
  const apIdx = applyAppeal(c, res);
  await results(res);
  if (resume) (G.extraNews = G.extraNews || []).push({ k: 'Dünkü karar', t: res.paper.head }); else G.lastPaper = res.paper;
  { const vd = res.reasons.filter(r => r.k === 'vicdan').reduce((a, b) => a + b.d, 0); if (vd <= -8) G.nightmare = c.defs ? c.defs[0] : c.def; }
  { const sc = store.get('hk_seenCases') || []; if (!sc.includes(c.id)) { sc.push(c.id); store.set('hk_seenCases', sc.slice(-80)); } }
  G.history.push({ id: c.id, ap: apIdx, title: c.title, v: res.label, legal: res.legal, truth: typeof c.truth === 'function' ? c.truth(S.var) : c.truth, epi: res.epi });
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
  const mapNight = isMapNight(G.day);
  let home = true;
  if (mapNight) {
    Scene.city(); Scene.tone('night'); chip(`${G.day}. gün · Akşam`);
    tip('map', 'Akşam nereye gittiğin; aileni, sicilini ve kasanı etkiler.');
    const where = await choose(eveningOptions(), { prompt: 'Adliyeden çıktın. Şehrin ışıkları yanıyor. Bu akşam nereye?' });
    home = where === 'ev';
    if (!home) {
      await eveningOut(where);
      if (FRICTION.includes(where)) await applyFx({ aile: -2 });
      if (G.flags.promiseHome) { G.flags.promiseHome = 0; await applyFx({ aile: -5 }); toast('Deniz: “Hani erken gelecektin?”', 'home', 'ag'); }
    } else { G.flags.promiseHome = 0; await applyFx({ aile: 3 }); }
  } else { G.flags.promiseHome = 0; await durmusText(); }
  if (typeof sedaText === 'function') await sedaText();
  let z = await lastChance(); if (z) return z;
  Scene.home(); Scene.tone('night'); chip(`${G.day}. gün · Gece`);
  await A.lines([['ic', home ? pick(EVE_INTRO) : pick(LATE_INTRO)]]);
  if (G.day === 1 && !G.flags.hook) {
    G.flags.hook = 1;
    const hm = G.exam && EXAM_HOOK[G.exam.torpil ? 'torpil' : G.exam.tel], ms = (hm ? [hm, 'Bu şehirde herkesin bir fiyatı var. Sizinki ne?'] : ['Hoş geldiniz Sayın Başkan. Bu şehirde herkesin bir fiyatı var. Sizinki ne?']);
    await notify({ from: 'bilinmeyen', msgs: ms });
    logMsg('bilinmeyen', ms);
    await A.lines(hm ? [['ic', 'Yirmi yıl önceki mülakat. En sağdaki adam. Defterindeki o tek kelime.'], ['ic', 'Numara gizli. Telefonu ters çeviriyorsun. Uyuyamıyorsun.']] : [['ic', '“Bu şehirde herkesin bir fiyatı var. Sizinki ne?” Numara gizli.'], ['ic', 'Telefonu ters çeviriyorsun. Uyuyamıyorsun.']]);
  }
  if (isPay(G.day)) { tip('pay', 'Cuma akşamları maaş yatar, giderler düşer. Kasa iki hafta üst üste ekside kalırsa icra gelir. Paranı menüdeki Harcamalar\'da kullanabilirsin.'); await payday(); }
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
  await balanceEvening();
  return await lastChance();
}

/* ---------- a career ---------- */
async function prologue() {
  Scene.court(); Scene.tone('morning'); Scene.audience(.12, 3); Scene.lawyer(null); Scene.complainant(null); Scene.detained(false); Scene.clock(540);
  await Scene.stand(null); chip(''); tools(false); renderTime(true);
  const ex = await exam();
  if (ex.end) return ENDINGS[ex.end];
  if (!ex.g) G.g = await choose([{ label: 'Hâkim Hanım', icon: 'scale', value: 'k' }, { label: 'Hâkim Bey', icon: 'scale', value: 'e' }], { prompt: 'Cübbeni giyiyorsun. Adliyede sana nasıl hitap edecekler?' });
  await courthouse();
  await A.lines([
    ex.full ? ['ic', 'O mülakattan çıktığında annen kapıda ağlıyordu. “Adaletli ol,” demişti, “gerisi gelir.” Aradan yirmi yıl, dört şehir ve binlerce dosya geçti.'] : ['ic', 'Yirmi yıl önce cübbeni ilk giydiğinde annen ağlamıştı. “Adaletli ol,” demişti, “gerisi gelir.”'],
    ['ic', 'Bugün Boğazkent\'teki yeni görev yerinde ilk günün. Frigya\'nın en kalabalık şehri, en ağır dosyaları.'],
    ['@stand', 'katip', 'happy'],
    ['katip', 'Hoş geldiniz Başkanım. Ben zabıt kâtibiniz Zeynep. Çayınızı koydum.', { e: 'happy' }],
    ['katip', 'Her sabah önce seri dosyalar gelir, sonra günün büyük davası. Hafta sonları adliye kapalı, Allah\'tan.'],
    ['katip', 'Bir şey daha... Bu adliyede telefonlar çok çalar. Bazıları hiç iyi haber getirmez.', { e: 'neutral' }],
    ['ic', 'Maaşın haftalık 30 bin ₺. Kira, faturalar, mutfak, Ada\'nın servisi, kredi taksiti... Her hafta ucu ucuna.'],
    ['ic', 'Masanda dosyalar, ince belli bir bardakta çay ve ekranı kararmış bir telefon. Dört şeyi dengede tutman gerekecek: kasanı, aileni, devletle aranı ve kamuoyunu.']
  ]);
  await howto(true);
}
async function finish(fe) {
  const fin = finalEnding();
  await morningPaper(null, { final: true });
  if (!fe) return endingScreen(Object.assign({}, fin, { cont: 1 }));
  const no = [ENDINGS.kacak, ENDINGS.disli_itiraf, ENDINGS.sadik].includes(fe);
  return endingScreen(Object.assign({}, fe, { x2: `Kariyerinin geri kalanı: “${fin.t}”. ${fin.x}`, cont: !no }));
}
function retireEnding() {
  const ok = G.history.filter(h => h.legal === true).length, n = G.history.length, s = (G.seri.ok || 0) + (G.seri.bad || 0);
  const tail = G.vicdan >= 70 ? 'Veda töreninde Zeynep ağladı. Doğukan Bozan bir konuşma yaptı; “Kürsüye hiç eğilmeden oturdu,” dedi.' : G.vicdan >= 45 ? 'Veda töreni kısa sürdü. Kimse kötü bir şey söylemedi; bu da bir şeydir.' : 'Veda törenine pek kimse gelmedi. Telefonun hâlâ ters duruyor.';
  return { k: 'Emeklilik', t: 'Son Celse', x: `${G.day} gün kürsüde kaldın. ${n} büyük dava, ${s} seri dosya; ${ok} kararın onandı. Son gün cübbeni katlayıp çekmeceye koydun. ${tail}` };
}
async function career() {
  applyPlan(); unread();
  while (G.caseIdx < CASES.length || G.endless) {
    if (G.endless && G.caseIdx >= CASES.length) endlessExtend();
    const c0 = CASES[G.caseIdx], done0 = c0.id !== 'bos' && (G.history || []).some(h => h.id === c0.id), c = done0 || (c0.skip && c0.skip(G)) ? BOS : c0;
    G.day = G.caseIdx + 1; setProsecutor(null);
    Scene.court(); Scene.tone(c.tone || 'morning'); Scene.audience(c.audience == null ? .4 : c.audience, c.seed || 3); Scene.lawyer(c.lawyer || null); Scene.complainant(c.cmp || null); Scene.detained(!!c.detained); Scene.clock(c.clock || 540);
    hideExhibit(); renderTime(true); tools(false); speaker(null); $('#dlg-t').textContent = ''; $('#ch').innerHTML = ''; chip(caseChip());
    Sfx.ambient(true);
    await morningPaper(c);
    if (c.special) { const e = await c.special(); if (e) return finish(e); }
    await seriDocket(c);
    let z = await lastChance(); if (z) return endingScreen(z);
    if (G.pending && ALLC[G.pending.id]) { await playCase(ALLC[G.pending.id], true); z = await lastChance(); if (z) return endingScreen(z); }
    if (!c.none) { await playCase(c); z = await lastChance(); if (z) return endingScreen(z); }
    G.caseIdx++;
    if (G.trialEnd && c.id === 'cark2') return finish(ENDINGS['trial_' + G.trialEnd]);
    z = await evening(c.id); if (z) return endingScreen(z);
    if (AUTO && G.endless && G.day >= 48) G.retire = 1;
    if (G.retire) { save(); return endingScreen(retireEnding()); }
    if (G.day === 24 && !G.finaleDone) { G.finaleDone = 1; await finale(); routePlan(G.carkTrial ? 'trial' : G.route || 'sus'); }
    if (G.route === 'sus' && G.day === 27 && !G.carkTrial) { const e = await secondChance(); if (e) return finish(e); routePlan('gec'); }
    save();
  }
  if (G.trialEnd) return finish(ENDINGS['trial_' + G.trialEnd]);
  return finish(G.routeEnd || null);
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
  if (langBoot()) return;
  buildHUD(); makeGrain(); Dust.init(); bindUI();
  if (data && data.m) store.set(SAVE, data);
  Scene.court(); Scene.tone('noon'); Scene.audience(.45, 5); Scene.clock(600);
  try { if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => (G ? JSON.parse(JSON.stringify(G)) : {})); } catch (e) {}
  await splash();
  for (;;) {
    const a = await titleScreen();
    if (!(a === 'cont' && load())) { await disclaimer(); newGame(); applyDiff(await pickDiff()); renderMeters(); const pe = await prologue(); if (pe) { await endingScreen(pe); continue; } }
    renderMeters(); Sfx.ambient(true);
    await career();
  }
}
{
  const start = d => { main(d).catch(err => { console.error(err); window.__err = err.stack; const t = $('#dlg-t'); if (t) t.textContent = 'Bir hata oluştu: ' + err.message; }); };
  try { if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start); else start((window.claude && window.claude.hot && window.claude.hot.data) || {}); } catch (e) { start({}); }
}
