/* ---------- one rulebook for every verdict screen ----------
   1. One defendant: one list. Every prison sentence opens the sentence slider with its legal range;
      no option carries a fixed number, and there is no separate "upper limit" option.
   2. More than one defendant: the per-defendant screen (each defendant judged on their own).
   3. Interim decisions (detention, evidence rulings) open under their own title. */
const V_RANGES = {
  mama: { mahk: [12, 36] }, vitrin: { mahk: [120, 180] }, kan: { mahk: [36, 120] }, belgeler: { mahk: [60, 120] }, ilgaz2: { mahk: [96, 240] },
  ses: { yard: [18, 60] }, kiraci: { suc: [12, 36] }, yayin: { guv: [6, 24] }, konteyner: { suc: [48, 144] }, kimyasal: { suc: [12, 60] },
  armutlu: { gkk: [6, 24] }, bahis: { mahk: [12, 36] }, lojman: { mahk: [6, 24] }, sactesti: { mahk: [24, 60] },
  kuvoz: { tam: [180, 360], dol: [36, 120] }, kripto: { mahk: [84, 240] }, mesru: { tahrik: [216, 288] }
};
const V_DROP = { sahteav: ['agir'] };
const V_INTERIM = ['ilgaz1', 'cark1', 'basamak1', 'basamak2'];
const V_LAST = /^(ber|ber2|berS|mesru|erteleme_yok)$/, V_END = /cekil|ertele/;
const NUM_RX = /\d+[’']?\S*\s*(?:yıl|YIL|years?|YEARS?)(?:\s*\d+[’']?\S*\s*(?:ay|AY|months?|MONTHS?))?|\d+[’']?\S*\s*(?:ay|AY|months?|MONTHS?)\b/;
function cleanSub(t) {
  return String(t || '').replace(new RegExp('(?:' + NUM_RX.source + ')(?:\\s*(?:hapis|HAPİS|in prison))?(?:\\s*cezası)?', 'g'), '').replace(/\(\s*\)/g, '').replace(/\s*[,:·+]\s*(?=[,:·+]|$)/g, '').replace(/^\s*[,:·+]\s*/, '').replace(/\s{2,}/g, ' ').trim();
}
function unifyVerdicts(c) {
  const v0 = c.verdicts, R = V_RANGES[c.id] || {}, drop = V_DROP[c.id] || [], interim = V_INTERIM.includes(c.id);
  if (interim) c.interim = 1;
  c.verdicts = S => {
    let v = v0.call(c, S).filter(o => !drop.includes(o.id)).map(o0 => {
      const o = Object.assign({}, o0);
      if (!o.range && R[o.id]) o.range = R[o.id];
      if (o.range) {
        if (!/\d+ (YIL|AY|yıl|ay|years?|months?)/i.test(o.decree || '')) o.decree = String(o.decree || '').replace(/CEZALANDIRILMASINA/, `${ayStr(o.range[0]).toLocaleUpperCase('tr')} HAPİS CEZASI İLE CEZALANDIRILMASINA`);
        const sub = cleanSub(o.sub);
        o.sub = (sub ? sub + ' · ' : '') + `Ceza: ${ayStr(o.range[0])} – ${ayStr(o.range[1])}`;
      }
      return o;
    });
    if (!interim) { const rk = o => V_END.test(o.id) ? 3 : V_LAST.test(o.id) ? 2 : 1; v = v.map((o, i) => [o, i]).sort((a, b) => rk(a[0]) - rk(b[0]) || a[1] - b[1]).map(x => x[0]); }
    return v;
  };
}
(function unifyAll() {
  /* single-defendant file that used the count screen → list */
  const M = ALLC.mesru;
  if (M && M.cblocks) {
    const cb0 = M.cblocks, r0 = M.resolve;
    M.verdicts = S => cb0(S)[0].counts[0].opts.map(o => ({ id: o.id, label: o.l, sub: o.s || '', decree: o.agm ? 'Sanık Sevgi Tan\'ın CK 82 uyarınca AĞIRLAŞTIRILMIŞ MÜEBBET HAPİS CEZASI İLE CEZALANDIRILMASINA,' : o.y ? `Sanık Sevgi Tan\'ın haksız tahrik indirimiyle ${o.y} YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,` : 'Sanık Sevgi Tan\'ın meşru müdafaa sınırları içinde hareket ettiğinden BERAATİNE,' }));
    M.resolve = function (S, id) { return r0.call({ cblocks: cb0 }, S, { sevgi: { olum: id } }); };
    delete M.cblocks;
  }
  /* "upper limit" was a separate option in one count file; the count screen keeps the legal sentence */
  const C = ALLC.cete;
  if (C && C.cblocks) { const cb0 = C.cblocks; C.cblocks = S => cb0(S).map(b => Object.assign({}, b, { counts: b.counts.map(ct => Object.assign({}, ct, { opts: ct.opts.filter(o => o.id !== 'ust') })) })); }
  /* two-defendant file that used combination options → per-defendant screen */
  const F = ALLC.musavir;
  if (F && !F.blocks) {
    const r0 = F.resolve;
    F.blocks = S => [
      { key: 'sinan', evf: S2 => S2.ev, law: '41 sahte fatura, imza Sinan Eroğlu\'nun', opts: [
        { id: 'mahk', label: 'Mahkûmiyet', sub: 'Sahte fatura kullanma', decree: 'Sanık Sinan Eroğlu\'nun VUK 359/b uyarınca 3 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
        { id: 'ber', label: 'Beraat', sub: 'Delil yetersiz', decree: 'Sanık Sinan Eroğlu\'nun BERAATİNE,' }] },
      { key: 'melih', evf: S2 => (S2.flags.melihMail || S2.flags.melihLog) ? 20 : 40, law: 'Mali müşavir: uyarı e-postaları ve kayıtlar', opts: [
        { id: 'mahk', label: 'Mahkûmiyet', sub: 'İştirak', decree: 'Sanık Melih Sarıkaya\'nın VUK 359/b ve CK 39 uyarınca 2 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
        { id: 'ber', label: 'Beraat', sub: 'Uyardı, imza atmadı', decree: 'Sanık Melih Sarıkaya\'nın BERAATİNE,' }] }
    ];
    F.resolve = function (S, sel) { const id = typeof sel === 'object' ? (sel.sinan === 'mahk' ? (sel.melih === 'mahk' ? 'ikisi' : 'sinan') : (sel.melih === 'mahk' ? 'melih' : 'ber')) : sel; return r0.call(F, S, id); };
  }
  for (const id in ALLC) { const c = ALLC[id]; if (c && !c.none && c.verdicts && !c.blocks && !c.cblocks) unifyVerdicts(c); }
})();
