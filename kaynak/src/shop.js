/* ---------- spending: money that buys family time, reputation, or the truth ---------- */
const CLUES = [
  ['cemTip1', 'Dedektif raporu: Lale\'nin alt katında her gece rulet dönüyor. Polis biliyor, dokunmuyor.'],
  ['cemTip2', 'Dedektif raporu: Lale\'nin sahibi Necmi Turan. Avukatı Murat Tekin; ikisi her hafta aynı lokantada.'],
  ['cark1', 'Dedektif raporu: Lale baskınlarından önce Necmi\'ye haber veriliyor. Baskın tutanaklarında hep aynı imza: Komiser T. Bulut.'],
  ['cemTip3', 'Dedektif raporu: Karahan Yapı\'nın ihaleleri hep en yakın teklifin bin lira altında. Biri zarfları önceden açıyor.'],
  ['karahan1', 'Dedektif raporu: Belediye ihale memuru Karahan\'a teklifleri e-postayla sızdırmış. Kayıtlar elimde.'],
  ['cemTip4', 'Dedektif raporu: Bulut\'un eşinin hesabına her ay Lale Eğlence\'den “danışmanlık” ödemesi yatıyor.'],
  ['cemTip5', 'Dedektif raporu: Erbil, Sezer ve Karahan şirketleri Lale\'ye “kayıp” göstererek para yatırıyor. Rulet bir çamaşırhane.'],
  ['hint', 'Dedektif raporu: Bilinmeyen numara ön ödemeli bir hat. Hattın alındığı bayiyi buldum.']
];
const SHOP = [
  { id: 'dedektif', t: 'Özel dedektif', s: 'Çark hakkında yeni bir ip bulur; panoya eklenir', p: 30, icon: 'eye', ok: () => CLUES.some(c => !G.flags[c[0]]), weekly: true,
    buy: async () => { const c = CLUES.find(x => !G.flags[x[0]]); G.flags[c[0]] = 1; if (c[0] === 'hint') ensureTruth(); await eventCard({ who: 'dedektif', text: c[1] + (c[0] === 'hint' ? ' ' + BIL_HINT[G.truth.bil] : ''), ch: [{ l: 'Panoya ekle', fx: {} }] }); } },
  { id: 'ihbar_ad', t: 'Anonim ihbar', s: 'Kısa bir reklam izle; panoya bir ip eklensin', p: 0, ad: 1, icon: 'eye', ok: () => CLUES.some(c => !G.flags[c[0]]), weekly: true,
    buy: async () => { if (!(await rewardedAd())) { toast('Reklam şu an yüklenemedi', 'eye', 'ag'); G.buys.ihbar_ad = 0; return; } const c = CLUES.find(x => !G.flags[x[0]]); G.flags[c[0]] = 1; if (c[0] === 'hint') ensureTruth(); await eventCard({ who: 'bilinmeyen', text: 'Zarfın içinde imzasız bir not: ' + c[1].replace(/^Dedektif raporu: /, '') + (c[0] === 'hint' ? ' ' + BIL_HINT[G.truth.bil] : ''), ch: [{ l: 'Panoya ekle', fx: {} }] }); } },
  { id: 'hediye', t: 'Deniz\'e hediye', s: 'Aile +4', p: 10, icon: 'gift', weekly: true, fx: { aile: 4 }, msg: 'Deniz hediyeyi açınca güldü. Uzun zamandır görmediğin bir gülüş.' },
  { id: 'tatil', t: 'Hafta sonu kaçamağı', s: 'Aile +8 · yorgunluk geçer', p: 25, icon: 'home', weekly: true, fx: { aile: 8 }, after: () => { G.tired = 0; }, msg: 'İki gün telefonsuz, dosyasız. Ada denizi ilk kez kışın gördü.' },
  { id: 'okul', t: 'Ada\'nın özel okulu', s: 'Aile +10 · bir kez', p: 60, icon: 'star', once: true, fx: { aile: 10 }, msg: 'Ada yeni okulunda ilk gün bir resim çizdi: Üç kişi, bir terazi, kocaman bir güneş.' },
  { id: 'basin', t: 'Basın danışmanı', s: 'Kamuoyu +8 · şüphe biraz artar', p: 35, icon: 'mega', weekly: true, fx: { kamuoyu: 8, suphe: 3 }, msg: 'Danışman iki köşe yazısı ayarladı: “Boğazkent\'in vicdanlı hâkimi.”' },
  { id: 'torpil', t: 'Kurul\'da bir dost', s: 'Devlet +8 · şüphe +15', p: 50, icon: 'building', weekly: true, fx: { devlet: 8, suphe: 15 }, msg: 'Bir telefon, bir öğle yemeği, bir zarf. Adın “güvenilirler” listesine yazıldı.' },
  { id: 'ev', t: 'Ev peşinatı', s: 'Kira biter (konut kredisi +6/hafta) · Aile +12', p: 220, icon: 'home', once: true, fx: { aile: 12 }, after: () => { G.budget.kira = 0; G.budget.kredi += 6; if (G.flags.bribes) { G.suphe = Math.min(100, G.suphe + 15); toast('Hâkim maaşıyla ev? Şüphe arttı', 'eye', 'ag'); } }, msg: 'Anahtarı Ada\'ya verdin. Kapıyı o açtı. “Burası artık bizim mi?”' }
];
CH.dedektif = { name: 'Rauf Ekici', role: 'Özel dedektif', expr: 'calm', p: { skin: SK.tan, hair: { s: 'short', c: HC.gray }, beard: 'stubble', age: 2, jaw: 'square', outfit: { t: 'coat', c: '#2a2a28' } } };
function shopAvail(it) {
  const B = G.buys || (G.buys = {}), wk = dayDate(G.day).week;
  if (it.once && B[it.id]) return 'Alındı';
  if (it.weekly && B[it.id] === wk) return 'Bu hafta alındı';
  if (it.ok && !it.ok()) return 'Bulunacak bir şey kalmadı';
  if (G.m.para < it.p) return 'Kasa yetmiyor';
  return '';
}
async function shopView() {
  if (!G) return;
  const d = overlay(`<div class="shop" role="dialog" aria-label="Harcamalar"><h3>Harcamalar <small>Kasa: ${TL(G.m.para)}</small></h3><div class="sh-l">${SHOP.map(it => { const why = shopAvail(it); return `<button class="sh-i" data-id="${it.id}" ${why ? 'disabled' : ''}><i>${ICON[it.icon]}</i><span><b>${it.t}</b><small>${why || it.s}</small></span><em>${it.ad ? (NATIVE ? 'Reklam' : 'Ücretsiz') : TL(it.p)}</em></button>`; }).join('')}</div><button class="btn x">Kapat</button></div>`);
  const id = await new Promise(res => { d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('.sh-i'); if (b && !b.disabled) res(b.dataset.id); else if (e.target.closest('.x')) res(null); }); if (AUTO) res(null); });
  await closeOv(d);
  if (!id) return;
  const it = SHOP.find(x => x.id === id);
  G.buys[id] = it.once ? 1 : dayDate(G.day).week;
  await applyFx({ para: -it.p });
  if (it.buy) await it.buy(); else { await applyFx(it.fx); if (it.after) it.after(); toast(it.msg, it.icon, 'le'); }
  save();
}
