/* ---------- balance: how the meters move ----------
   1. Effect size follows the weight of the case (small 5, medium 10, big/political 18).
   2. Zone multiplier: below 20 a helping move counts 1.5x, a hurting one 1.2x; above 80 a move back to the middle counts 1.5x.
   3. Streaks: three times in a row on the same side and power starts expecting it (half the thanks, double the anger at the first "no").
   4. Above 80: a meter that runs too high starts pulling another one down.
   5. Crisis cards: two meters critical at once bring a realistic offer, once per game each.
   6. Friction: a night out costs the family a little; the state's favour slowly drifts back to the middle. */
const BAL_M = ['aile', 'devlet', 'kamuoyu'];
function caseWeight(c) {
  if (!c) return 10;
  const a = c.audience || 0;
  if (c.political || c.cblocks || a >= .9) return 18;
  if (a >= .5) return 10;
  return 5;
}
function zoneAdj(k, d) {
  if (!d || !G || !BAL_M.includes(k)) return d;
  const v = G.m[k];
  if (v < 20) return Math.round(d * (d > 0 ? 1.5 : 1.2));
  if (v > 80 && d < 0) return Math.round(d * 1.5);
  return d;
}
/* one streak step per meter per case, however many times judge() runs */
function streak(k, S, comply) {
  G.chain = G.chain || {}; G.chainSeen = G.chainSeen || {};
  const prev = G.chain[k] || 0, key = `${G.day}:${S.c && S.c.id}:${k}`;
  if (!G.chainSeen[key]) { G.chainSeen[key] = 1; G.chain[k] = comply ? prev + 1 : 0; }
  return prev;
}
const BAL_TXT = {
  devUp: ' Yukarısı artık bunu senden bekliyor; minnet azaldı.',
  devDn: ' Üç “evet”ten sonra gelen ilk “hayır” daha çok battı.',
  kamUp: ' Kalabalık alıştı; alkış eskisi kadar gür değil.',
  kamDn: ' Seni kahraman sanan kalabalık, ilk kararda daha sert döndü.'
};
const FRICTION = ['nobet', 'cem', 'kafe', 'cark'], FRICTION_TXT = ' · Aile −2';
const HIGH_CARDS = {
  devlet: { who: 'cem', text: 'Yarınki manşet hazır, Başkan: “Kurul\'un hâkimi.” Fazla uyumlu görünmeye başladın. Halk bunu fark eder.', ch: [{ l: 'Anladım' }] },
  kamuoyu: { who: 'selcuk', text: 'Kurul\'da adın geçiyor. “Kendini halk kahramanı sanıyor” diyorlar. Alkış çok olunca dosyan da kalınlaşır, dikkat et.', ch: [{ l: 'Anladım' }] }
};
const CRISES = [
  { id: 'kredi', when: m => m.aile < 20 && m.para < 0, card: { who: 'necmi', text: 'Duydum, sıkışmışsın Başkanım. Kırk bin. Faiz yok, senet yok. Bir gün küçük bir ricam olursa... o kadar.', ch: [
    { l: 'Kabul et', fx: { para: 40, suphe: 12 }, set: { necmiBorc: 1 }, after: 'Zarf ertesi sabah kapının önündeydi. İçinde para ve bir kartvizit.' },
    { l: 'Reddet', fx: { vicdan: 3 } }] } },
  { id: 'hsk', when: m => m.devlet < 20 && m.kamuoyu > 80, card: { who: 'cem', text: 'Kurul hakkında soruşturma başlattı. Ama baro dün açıklama yaptı, yarınki manşet de senden yana. Ne yapacaksın?', ch: [
    { l: 'Savunmanı yazıp Kurul\'a gönder', fx: { devlet: 12, kamuoyu: -4 } },
    { l: 'Cem\'e röportaj ver', fx: { kamuoyu: 6, devlet: -4, suphe: 4 } }] } },
  { id: 'terfi', when: m => m.devlet > 80 && m.kamuoyu < 20, card: { who: 'selcuk', text: 'Yüksek mahkemede bir kadro boşaldı. Adın listenin başında. Adliye önündeki kalabalığı boş ver; o geçer.', ch: [
    { l: 'Kabul et', fx: { devlet: 6, kamuoyu: -6, sicil: 2, vicdan: -4 }, set: { terfiKabul: 1 } },
    { l: 'Şimdilik kürsüde kalayım', fx: { kamuoyu: 10, devlet: -10 } }] } },
  { id: 'tayin', when: m => m.aile < 20 && m.devlet < 20, card: { who: 'deniz', text: 'Bir tayin iste. Başka bir şehir, küçük bir adliye. Ada okul değiştirir, alışır. Biz de belki birbirimize yeniden alışırız.', ch: [
    { l: 'Tayin dilekçesi yaz', fx: { aile: 15, devlet: 5, kamuoyu: -5 }, after: 'Dilekçe Kurul\'da. Deniz o gece aylardır ilk kez erken uyudu.' },
    { l: 'Burada kalmalıyım', fx: { vicdan: 3, aile: -3 } }] } }
];
async function balanceEvening() {
  if (!G || (AUTO && location.hash.includes('god'))) return;
  const f = G.flags;
  /* 4. too high pulls another meter down */
  if (G.m.devlet > 80) { if (!f.highDev && !AUTO) { f.highDev = 1; await eventCard(HIGH_CARDS.devlet); } await applyFx({ kamuoyu: -3 }); }
  if (G.m.kamuoyu > 80) { if (!f.highKam && !AUTO) { f.highKam = 1; await eventCard(HIGH_CARDS.kamuoyu); } await applyFx({ devlet: -3 }); }
  /* 5. crisis cards, once each */
  for (const c of CRISES) if (!f['kriz_' + c.id] && c.when(G.m)) {
    f['kriz_' + c.id] = 1;
    const r = await eventCard(c.card); if (r && r.set) Object.assign(f, r.set);
    break;
  }
  /* 6. the state's favour drifts back toward the middle */
  const dv = G.m.devlet > 55 ? -1 : G.m.devlet < 45 ? 1 : 0;
  if (dv) { G.m.devlet = clamp(G.m.devlet + dv, 0, 100); renderMeters(); }
}
