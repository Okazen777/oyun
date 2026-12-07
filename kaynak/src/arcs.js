/* ---------- the long story: family, friends, the machine ---------- */
EVENTS.push(
  { id: 'deniz_is', when: g => g.caseIdx >= 6 && g.caseIdx <= 9, who: 'deniz', text: 'Bugün bir teklif aldım. Karahan Yapı\'nın kurumsal iletişim bölümü. Maaşı haftalık 8 bin. Kira, okul... Rahatlarız. Ne dersin?', ch: [
    { l: 'Kabul et, rahatlarız', fx: { aile: 4 }, set: { denizKarahan: 1 }, after: 'Deniz pazartesi başlıyor. Karahan adı bir yerde aklına takılıyor ama sesini çıkarmıyorsun.' },
    { l: 'Karahan olmaz, bekleyelim', fx: { aile: -3, vicdan: 2 }, after: 'Deniz bir şey demiyor. Sadece teklif mektubunu katlayıp çekmeceye koyuyor.' }] },
  { id: 'deniz_karahan_haber', after: 'kopru', when: g => g.flags.denizKarahan, who: 'cem', text: 'Yarın çıkıyor, haberin olsun: “Köprü davasının hâkiminin eşi Karahan Yapı\'da çalışıyor.” Yazmamak elimde değil; başka gazete yazacaktı.', ch: [
    { l: 'Deniz istifa etsin', fx: { aile: -6, kamuoyu: -3 }, set: { denizKarahan: 0, denizIstifa: 1 }, after: 'Deniz o akşam istifa mektubunu yazdı. Sana tek kelime etmedi.' },
    { l: 'Açıklama yapmayacağım', fx: { kamuoyu: -10, suphe: 8 }, after: 'Ertesi sabah manşet senin. Kurul\'dan bir “bilgi notu” istendi.' }] },
  { id: 'cem_sizinti', when: g => g.caseIdx >= 9 && g.caseIdx <= 13, who: 'cem', text: 'Bir iyilik. Ilgaz dosyası size gelecek, biliyorum. Duruşma tarihini ve iddianamenin ilk sayfasını önceden görsem... Kamuoyu hazırlıklı olur.', ch: [
    { l: 'Gönder', fx: { kamuoyu: 4, devlet: -4, suphe: 6 }, set: { cemLeak: 1 }, after: 'Cem\'in haberi ertesi gün herkesten önce çıktı. Kâtip Zeynep sana uzun uzun baktı.' },
    { l: 'Hayır, Cem', fx: { vicdan: 2 }, after: '“Anladım,” yazdı Cem. Bir dakika sonra: “Saygı duyuyorum.”' }] },
  { id: 'saldiri_gece', when: g => g.caseIdx === 15, who: 'deniz', text: 'Ada bugün okulda ağlamış. Sınıfında bir çocuğun ağabeyi otogardaymış. Yarın okula göndermek istemiyorum.', ch: [
    { l: 'Yarın onu ben bırakırım', fx: { aile: 6 }, extraTime: -1, after: 'Sabah Ada elini hiç bırakmadı. Okul kapısında “Sen kötüleri yakalarsın, değil mi?” dedi.' },
    { l: 'Evde kalsın bir gün', fx: { aile: 2 } }] },
  { id: 'ada_okul2', when: g => g.caseIdx >= 18 && g.caseIdx <= 22, who: 'ada', text: g => g.flags.otogarV === 'ber' ? 'Okulda biri dedi ki sen teröristleri bırakıyormuşsun. Doğru mu? Ben ona vurdum. Öğretmen seni çağırıyor.' : 'Okulda biri dedi ki sen herkesi hapse atıyormuşsun. Arkadaşının babasını da. Doğru mu?', ch: [
    { l: 'Okula git, öğretmenle konuş', fx: { aile: 5 }, after: 'Öğretmen anlayışlıydı. Çıkışta Ada sana “Bazen doğru olan zor oluyor, değil mi?” dedi.' },
    { l: 'Akşam Ada\'yla uzun uzun konuş', fx: { aile: 3, vicdan: 2 }, after: 'Ada uyumadan önce sordu: “Sen hiç yanlış karar verdin mi?” Uzun süre cevap veremedin.' }] },
  { id: 'selcuk_teklif', when: g => g.caseIdx >= 19 && g.caseIdx <= 22, who: 'selcuk', text: 'Kulağına: Ilgaz kararından sonra Başkent\'e, Yüksek Mahkeme\'ye tetkik hâkimi olarak çekilebilirsin. Tek şart, kararın “doğru” olması. Gerisini ben hallederim.', ch: [
    { l: 'Düşüneceğim', fx: { devlet: 4 }, set: { selcukTeklif: 1 }, after: '“Düşün,” dedi Selçuk. “Ama çok düşünme.”' },
    { l: 'Karar dosyaya göre olur', fx: { devlet: -4, vicdan: 3 }, after: 'Selçuk güldü. “Hep böyleydin zaten.” Telefonu kapattı. Sesi artık gülmüyordu.' }] },
  { id: 'necmi_tehdit', after: 'icerde1', when: g => g.flags.defy1, who: 'necmi', text: 'Dosyayı okudunuz, değil mi Sayın Başkan? Biz de sizin dosyanızı okuduk. Ada\'nın okulu ne güzel bir okul.', ch: [
    { l: 'Anladım', fx: { aile: -4, suphe: 5 } }, { l: 'Ailemi karıştırma', fx: { aile: -2, vicdan: 2 }, set: { rage: 1 } }] }
);

/* inside the machine: two marked files, then the fall */
SERI.push(
  { id: 'yegen', special: 1, t: 'Bizim Çocuk', crime: 'Taksirle öldürme ve olay yerini terk · CK 85', who: 'Onur Karahan, 26 · Cevdet Karahan\'ın yeğeni', facts: ['Sanığın aracı gece 03.00\'te bir kuryeye çarptı; kurye öldü. Sanık durmadan kaçtı.', 'Araç ertesi gün bir oto yıkamacıda bulundu. Kamera, plaka ve boya izi eşleşiyor.', 'Dosyanın kapağında el yazısıyla tek kelime: “Beraat.”'], talep: 'Savcı: “Sanığın cezalandırılmasını talep ederim.”', opts: [
    { l: 'Beraat', s: 'Talimat böyle', ok: false, why: 'İstinaf bozdu ama dosya çoktan “kayboldu.” Kasana 40 bin girdi. Kuryenin annesi adliye merdivenlerinde bekliyordu.', fx: { para: 40, vicdan: -12, devlet: 4 }, set: { obey1: 1 } },
    { l: 'Mahkûmiyet', s: 'Delil açık', ok: true, why: 'Karar yerinde. Necmi\'nin telefonu o akşam üç kez çaldı. Açmadın.', fx: { vicdan: 5 }, set: { defy1: 1 } }] },
  { id: 'gazeteci_tutuklama', special: 1, t: 'Gece Haberi', crime: 'Tutuklama talebi · terör örgütü propagandası', who: g => `${(G && G.flags.belgelerV === 'mahk') ? 'Sena Ateş, 33, muhabir' : 'Cem Arslan, 38, Şehir Postası muhabiri'}`, facts: ['Gazeteci, Lale\'nin defterine dair bir haber hazırlarken gözaltına alındı.', 'Dosyada “propaganda” olarak gösterilen tek şey, otogar saldırısını eleştiren bir köşe yazısı.', 'Necmi\'nin mesajı sabah geldi: “Tutuklanacak. Yoksa defter senin adınla yayımlanır.”'], talep: 'Savcı: “Kaçma şüphesi vardır. Tutuklanmasını talep ederim.”', opts: [
    { l: 'Tutuklama', s: 'Talimat böyle', ok: false, why: 'Gazeteci cezaevine gönderildi. Haber hiç çıkmadı. Kasana 60 bin girdi.', fx: { para: 60, vicdan: -14, devlet: 5, kamuoyu: -6 }, set: { obey2: 1 } },
    { l: 'Adli kontrol', s: 'Delil yok', ok: true, why: 'Gazeteci serbest. Necmi\'den tek kelime: “Peki.”', fx: { vicdan: 5, kamuoyu: 3 }, set: { defy2: 1 } }] }
);
const DAYX = (id, title, extra) => Object.assign({ id, none: 1, title, no: '—', crime: 'Kısa dosyalar', tone: 'evening', audience: .3, seed: 9, clock: 540, def: null }, extra);
ALLC_EXTRA = [
  DAYX('icerde1', 'İşaretli dosya', { force: ['yegen'], special: async () => { await notify({ from: 'bilinmeyen', msgs: ['Bugün ikinci dosya bizim çocuk. Beraat.'] }); logMsg('bilinmeyen', ['Bugün ikinci dosya bizim çocuk. Beraat.']); return null; } }),
  DAYX('icerde2', 'Gece haberi', { force: ['gazeteci_tutuklama'], special: async () => { await notify({ from: 'necmi', msgs: ['Bugün bir gazeteci gelecek. Tutuklanacak.'] }); logMsg('necmi', ['Bugün bir gazeteci gelecek. Tutuklanacak.']); return null; } }),
  DAYX('ihanet', 'Defter', { lead: { kick: 'Son dakika', head: 'Lale\'ye operasyon: Defter ele geçirildi', sub: 'Necmi Turan\'ın kasasından çıkan defterde hâkim, savcı ve emniyet müdürlerinin isimleri var.', photo: 'necmi', expr: 'shock', body: 'Operasyonu, Kurul\'un da bilgisi dışında, Başkent\'ten gelen bir savcı yönetti.\nDefterde 4. Ceza Mahkemesi\'nin başkanına ait olduğu belirtilen ödemeler de yer alıyor.' }, special: async () => {
    const good = (G.flags.defy1 ? 1 : 0) + (G.flags.defy2 ? 1 : 0);
    Sfx.sting();
    const c = await eventCard({ who: 'mufettis', text: `Defterde adınız var, Sayın Başkan. ${good ? 'Ama bazı talimatları uygulamadığınız da defterde yazıyor; Necmi öfkeyle not düşmüş.' : 'Talimatların hepsini uygulamışsınız. Necmi titiz bir adammış.'} Şimdi bir seçim yapacaksınız.`, ch: [
      { l: 'İtirafçı ol, her şeyi anlat', fx: {}, v: 'itiraf' }, { l: 'Bu gece ülkeden çık', fx: {}, v: 'kac' }, { l: 'Sus, suçu üstlen', fx: {}, v: 'sadik' }] });
    return ENDINGS[{ itiraf: good ? 'disli_itiraf_iyi' : 'disli_itiraf', kac: 'kacak', sadik: 'sadik' }[c.v]];
  } })
];
var ALLC_EXTRA;
ALLC_EXTRA.forEach(c => { ALLC[c.id] = c; });

async function secondChance() {
  const who = G.flags.zeynepSafe ? 'katip' : G.flags.belgelerV !== 'mahk' ? 'cem' : 'deniz';
  const text = { katip: 'Başkanım, sustunuz, biliyorum. Ama elimde hâlâ Bulut\'un kaydı var. Kardeşim için değil artık; sizin için. Birlikte savcılığa gidelim mi?', cem: 'Defterin bir kopyası bende. Tek başıma yayımlarsam beni ezerler. Bir hâkim yanımda olursa ezemezler. Son kez soruyorum.', deniz: 'Uyuyamıyorsun. Ben de uyuyamıyorum. Ne biliyorsan anlat artık. Ne olursa olsun, yanındayım.' }[who];
  const c = await eventCard({ who, text, ch: [{ l: 'Savcılığa gidelim', fx: { vicdan: 6 }, v: 'go' }, { l: 'Hayır. Bitti.', fx: { vicdan: -4 }, v: 'no' }] });
  if (c.v === 'no') return ENDINGS.cark_sus;
  G.carkTrial = 'gec'; G.flags.secondProof = 1;
  G.lastPaper = { kick: 'Son dakika', head: 'Çark çözülüyor', sub: 'Bir hâkimin ifadesiyle Lale\'ye operasyon', body: 'Haftalardır sessiz kalan bir hâkimin savcılığa giderek ifade verdiği öğrenildi. Lale\'nin alt katı mühürlendi.\nİddianamenin günler içinde hazırlanması bekleniyor.', photo: 'necmi', expr: 'shock' };
  await A.lines([['ic', 'Ertesi sabah savcılığın kapısındasın. Elin titremiyor. Buna şaşırıyorsun.']]);
  return null;
}
Object.assign(ENDINGS, {
  disli_itiraf: { t: 'Kırık Dişli', k: 'İtirafçı oldun', x: 'Dört gün boyunca anlattın: talimatları, zarfları, kapandığını sandığın dosyaları. Çark\'ın yarısı senin ifadenle çöktü. Sen de çöktün: ihraç, yargılama, ve her duruşmada salonda oturan bir kurye annesi.' },
  disli_itiraf_iyi: { t: 'Kırık Dişli', k: 'İtirafçı oldun; dinlemediğin talimatlar seni kurtardı', x: 'Defterdeki öfkeli notlar senin lehine işledi: Çark\'ın her emrini yerine getirmemiştin. İfaden Çark\'ı çökertti; cezan ertelendi. Cübbeni geri vermedin. Ama Ada\'ya bir gün her şeyi anlatabileceksin.' },
  kacak: { t: 'Kaçak', k: 'Gece yarısı uçağı', x: 'Pasaportunu, biraz nakit ve Ada\'nın bir çizimini aldın. Deniz gelmedi. Şimdi adını bilmediğin bir şehirde, adını değiştirmiş biri olarak yaşıyorsun. Bazen Boğazkent haberlerini açıyorsun. Çark yeni bir hâkim bulmuş.' },
  sadik: { t: 'Sadık Dişli', k: 'Suçu üstlendin', x: 'Kimsenin adını vermedin. On iki yıl aldın. Cezaevinin kapısında bir avukat seni bekliyordu; Murat Tekin. “Ailenizle ilgileniyoruz,” dedi. Bu cümlenin neden bu kadar korkutucu geldiğini hâlâ düşünüyorsun.' }
});
