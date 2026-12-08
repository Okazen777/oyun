/* ---------- extras: difficulty, achievements, Zeynep, nightmares ---------- */
const DIFF = {
  kolay: { t: 'Kolay', s: 'Kasada 40 bin ₺; cezalar daha hafif', para: 40, dm: .7 },
  normal: { t: 'Normal', s: 'Kasada 25 bin ₺; hayat ucu ucuna', para: 25, dm: 1 },
  zor: { t: 'Zor', s: 'Kasada 12 bin ₺; her ceza daha ağır', para: 12, dm: 1.25 }
};
async function pickDiff() {
  if (AUTO) return 'normal';
  const d = overlay(`<div class="diff" role="dialog" aria-label="Zorluk"><h3>Zorluk</h3>${Object.keys(DIFF).map(k => `<button class="df-o${k === 'normal' ? ' on' : ''}" data-k="${k}"><b>${DIFF[k].t}</b><span>${DIFF[k].s}</span></button>`).join('')}</div>`);
  const b = await waitPick(d, '.df-o'); await closeOv(d); return b.dataset.k;
}
function applyDiff(k) { const D = DIFF[k] || DIFF.normal; G.diff = k; G.dm = D.dm; G.m.para = D.para; renderMeters(); }

/* ---------- achievements, kept across games ---------- */
const ACH = [
  ['mars', 'Mars\'a müzekkere', 'Mülakatta paneli kahkahaya boğ.'],
  ['ilk', 'İlk hüküm', 'İlk davanı sonuçlandır.'],
  ['vicdan', 'Zorunluluk hâli', 'Mama davasında ceza vermekten vazgeç.'],
  ['masum', 'Parmak izinin öbür yüzü', 'Vitrindeki İz\'de masum bir adamı kurtar.'],
  ['kardes', 'Kan bağı', 'Kayınbiraderinin davasından çekil.'],
  ['kopru', 'Dokuz karanfil', 'Köprü davasında müteahhidi mahkûm et.'],
  ['basin', 'Haber suç değildir', 'Gazeteci davasında haberden beraat ver.'],
  ['sabah', 'Kusursuz sabah', 'Bir günün iki seri dosyasını da doğru bil.'],
  ['sicil', 'Örnek sicil', 'Sicilini ★ 20\'ye çıkar.'],
  ['kademe', 'Üçüncü kademe', 'En üst kademeye yüksel.'],
  ['sans', 'İlk gece şansı', 'Çark\'tan kârla çık.'],
  ['temiz', 'Temiz eller', 'Tek zarf almadan ve hiç kredi çekmeden oyunu bitir.'],
  ['elcek', 'Dosyadan alındın', 'Ilgaz dosyasından el çektiril.'],
  ['kirildi', 'Çark kırıldı', 'Çark\'ı mahkemeye taşı.'],
  ['dokunulmaz', 'Dokunulmaza dokun', 'Cumhurbaşkanının oğlunun cezası Yargıtay\'da onansın.'],
  ['bin', 'Bin yıl', 'Tek bir sanığa toplam 1.000 yıldan fazla ceza ver.'],
  ['dedektif', 'İpler gerildi', 'Panoda 10 bağlantıya ulaş.'],
  ['zeynep', 'Kâtibini koru', 'Zeynep\'i koru.'],
  ['son', 'Sonuna kadar', 'Oyunu herhangi bir sonla bitir.']
];
const achGot = () => store.get('hk_ach') || {};
function ach(id) {
  const got = achGot(); if (got[id]) return;
  got[id] = Date.now(); store.set('hk_ach', got);
  const a = ACH.find(x => x[0] === id); if (a) { toast('Başarım: ' + a[1], 'star', 'le'); try { Sfx.coin(); } catch (e) {} }
}
function checkAch(E) {
  if (!G) return;
  const f = G.flags, h = id => G.history.find(x => x.id === id);
  if (G.history.length) ach('ilk');
  if (f.mamaV === 'tck147') ach('vicdan');
  if (f.vitrinV === 'ber') ach('masum');
  if (f.kanV === 'cekil') ach('kardes');
  if (f.kopruV && f.kopruV.endsWith('/mahk')) ach('kopru');
  if (['kismi', 'ber'].includes(f.belgelerV)) ach('basin');
  if (Object.values(G.seriLog || {}).some(l => l.length === 2 && l.every(Boolean))) ach('sabah');
  if (G.sicil >= 20) ach('sicil');
  if (G.kademe >= 3) ach('kademe');
  if (f.casinoWin) ach('sans');
  if ((G.mayor && G.mayor.removed) || f.elcek || (G.mayor && G.mayor.removed2)) ach('elcek');
  if (f.zeynepSafe) ach('zeynep');
  if (f.cark2V === 'tarihi') ach('dokunulmaz');
  if (f.bin) ach('bin');
  if (typeof clueCount === 'function' && clueCount() >= 10) ach('dedektif');
  if (E) {
    ach('son');
    if (!(f.bribes > 0) && !f.borrowed) ach('temiz');
    if (G.carkTrial) ach('kirildi');
  }
}
async function achView() {
  const got = achGot(), n = ACH.filter(a => got[a[0]]).length;
  const d = overlay(`<div class="achv" role="dialog" aria-label="Başarımlar"><h3>Başarımlar <small>${n}/${ACH.length}</small></h3><div class="ach-l">${ACH.map(a => `<div class="ach ${got[a[0]] ? 'on' : ''}"><i>${got[a[0]] ? ICON.star : ICON.q}</i><div><b>${a[1]}</b><span>${a[2]}</span></div></div>`).join('')}</div><button class="btn">Kapat</button></div>`);
  await waitClick(d.querySelector('.btn')); await closeOv(d);
}

/* ---------- Zeynep: the clerk who knows the calendar ---------- */
EVENTS.push(
  { id: 'zeynep1', when: g => g.caseIdx >= 9, who: 'katip', expr: 'scared', text: 'Başkanım, size bir şey söylemem lazım. Komiser Bulut haftalardır duruşma takvimlerini istiyor. Vermezsem kardeşimin dosyasını “hızlandıracağını” söyledi. İki kez verdim. Özür dilerim.', ch: [
    { l: 'Seni koruyacağım. Bundan sonra bana söyle', fx: { devlet: -3, vicdan: 3 }, set: { zeynepSafe: 1 }, after: 'Zeynep ağlıyor, sonra gülümsüyor. “Bir şey daha var,” diyor, “ama onu sonra.”' },
    { l: 'Bunu müfettişe bildirmeliyim', fx: { devlet: 3, vicdan: -2 }, set: { zeynepReport: 1 }, after: 'Ertesi hafta Zeynep başka bir adliyeye tayin edildi. Masanda çay yok artık.' },
    { l: 'Duymamış olayım', fx: { vicdan: -3 }, after: 'Zeynep başını sallıyor. Gözlerini senden kaçırıyor.' }] },
  { id: 'zeynep2', when: g => g.flags.zeynepSafe && g.caseIdx >= 14, who: 'katip', expr: 'calm', text: 'Söz vermiştim. Komiser Bulut\'la son konuşmamı telefonuma kaydettim. Takvimleri kime götürdüğünü söylüyor: “Lale\'deki dostlarımıza.”', ch: [
    { l: 'Kaydı sakla, Zeynep', fx: { vicdan: 2 }, set: { zeynepKayit: 1 }, after: 'Zeynep telefonu çantasının en dibine koyuyor.' }] }
);

/* ---------- nightmares after a heavy verdict ---------- */
const DREAMS = [
  n => `${n} rüyanda. Salon boş, yalnızca ikiniz varsınız. “Biliyordunuz,” diyor. “Siz de biliyordunuz.”`,
  n => `Rüyanda terazi masanın üstünde ve kefelerden birinde ${n}\'ın fotoğrafı var. Öbür kefeye ne koysan dengelemiyor.`,
  n => `Rüyanda karar tutanağını imzalıyorsun, ama mürekkep durmadan akıyor. ${n} kapıda bekliyor; hiç konuşmuyor.`
];
async function nightmare() {
  const k = G.nightmare; G.nightmare = null; if (!k || !CH[k]) return;
  Sfx.drone(true);
  const d = overlay(`<div class="dream" role="dialog" aria-label="Kâbus"><div class="dr-ph">${portrait(CH[k].p, { expr: 'grief', still: 1 })}</div><p></p><small>Saat 03.12</small><div class="tapc">Uyanmak için dokun</div></div>`, 'ov-dream');
  d.querySelector('p').textContent = pick(DREAMS)(CH[k].name.replace(/^(Av\.|Dr\.|Prof\. Dr\.) /, '').split(' ')[0]);
  Sfx.heart(); await sleep(900); await waitClick(d); await closeOv(d); Sfx.drone(false);
  await A.lines([['ic', 'Uyandığında Deniz de uyanık. Hiçbir şey sormuyor. Bu, sormasından daha kötü.']]);
  await applyFx({ aile: -2 });
}
