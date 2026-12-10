/* ---------- dostlar: Durmuş, İbrahim, Melih, Doğukan ve küçük bir imza ---------- */
Object.assign(CH, {
  dogukan: { name: 'Doğukan Bozan', role: 'Cumhuriyet savcısı', expr: 'calm', p: { skin: SK.light, hair: { s: 'short', c: HC.dark }, beard: 'stubble', jaw: 'square', outfit: { t: 'robe', col: PROS, cord: 1 } } },
  durmus: { name: 'Durmuş Bozkurt', role: 'Romancı · “Kürsü” üzerinde çalışıyor', expr: 'happy', p: { skin: SK.tan, hair: { s: 'messy', c: HC.salt }, beard: 'full', beardC: '#6e6963', glasses: 'round', age: 1, jaw: 'round', outfit: { t: 'cardigan', c: '#5a4632', s: '#e2d9c8' } } },
  melih: { name: 'Melih Sarıkaya', role: 'Sanık · mali müşavir, 34', expr: 'calm', p: { skin: SK.light, hair: { s: 'side', c: HC.dark }, beard: 'stubble', glasses: 'rect', jaw: 'oval', outfit: { t: 'suit', c: '#2b3442', tie: '#35577a' } } },
  sinan: { name: 'Sinan Eroğlu', role: 'Sanık · Eroğlu Gıda sahibi, 52', expr: 'smug', p: { skin: SK.tan, hair: { s: 'slick', c: HC.salt }, beard: 'mustache', beardC: '#5a5550', age: 2, fat: 1, jaw: 'square', outfit: { t: 'suitopen', c: '#3a2a22', s: '#efe6d6' }, extra: ['chain'] } }
});
CH.kemal = CH.savci;
CONTACT.durmus = { name: 'Durmuş Bozkurt', sub: 'Romancı', av: 'D', col: '#5a4632' };
CONTACT.melih = { name: 'Melih Sarıkaya', sub: 'Mali müşavir', av: 'M', col: '#2b3442' };
const PROS_BY = { musavir: 'dogukan', vitrin: 'dogukan', mesru: 'dogukan', otogar: 'dogukan', cark1: 'dogukan', cark2: 'dogukan' };
function setProsecutor(id) { CH.savci = PROS_BY[id] === 'dogukan' ? CH.dogukan : CH.kemal; }

/* ---------- Durmuş: kafede yersiz espriler, oyun boyu bir roman ---------- */
const DURMUS_JOKES = [
  'Garson! Bu çay delil yetersizliğinden soğumuş.',
  'Bilirkişi raporu gibi bir kahve istiyorum: uzun, ağır ve kimse sonuna kadar okumasın.',
  'Tokmağı vurunca masa şikâyetçi olsa, o davaya kim bakar? Bak, düşündün.',
  'Romanıma bir hâkim koydum. Sonra çıkardım; çok ciddi duruyordu, kitap gerildi.',
  'Kedim beni şikâyet etti. Mama gecikmiş. Sulh olduk: iki dilim hindi.',
  'Yazarlıkta da istinaf var, bilir misin? Adına editör diyorlar.',
  'Dün rüyamda Kurul\'a çıktım. Sicilime “çok konuşuyor” yazmışlar. Rüyada bile haklılar.',
  'Şu simitçiye bak. Günde üç yüz dosya kapatıyor, bir tanesi istinaftan dönmüyor.',
  'Romanın adı “Kürsü”. İkincisi “Tabure” olacak; daha alçakgönüllü.',
  'Bir hâkim, bir savcı, bir avukat kafeye girmiş. Hesabı kim ödemiş? Tabii ki müvekkil.',
  'Yine yüzünü gerekçeli karar gibi yapmışsın. Biraz kısa karar ol, gül.',
  'Bugün tek satır yazamadım. Yazar tıkanıklığı değil bu, kalem tutukluluğu.',
  'Çayını ikinci celseye bırakma, soğur.',
  'Herkes “delil yok” diyor, ben de “ilham yok” diyorum. Aynı dertteyiz.',
  'Bu şehirde iki şey bitmez: davalar ve benim esprilerim. İkisinden de şikâyet edebilirsin, ikisi de sürer.',
  'İbrahim\'in demecini okudun mu? Kambur oturmayın diyor. Ben romanı yazarken soru işaretine döndüm.',
  'Avukatlara “kısa kesin” deyince neden gülüyorlar biliyor musun? Saat ücretiyle çalışıyorlar.',
  'Sence tanıklar yemin ederken neden sağ ellerini kaldırıyor? Sol elle çay tutuyorlar.',
  'Hayatımın en uzun duruşması: annemin “Ne zaman evleneceksin?” celsesi. Kırk yıldır ertelemedeyiz.',
  'Bir gün bir sanık bana “Siz yazar mısınız?” dedi. “Hayır,” dedim, “ben itiraf dinleyiciyim.” Yüzüme baktı, beraat etmek istedi.',
  'Mahkemede sessizlik istenir, kafede de. Ama ben yazarım; kendi kendime konuşurum, sayılmaz.',
  'Duruşma salonunda neden saat var biliyor musun? Avukatlar baksın da utansın diye. Bakmıyorlar.'
];
const DURMUS_REACT = ['Gülmemek için kendini zor tutuyorsun. Tutamıyorsun.', 'Hiç gülmedin. Ama günün yükü bir parça hafifledi.', 'Kafedeki herkes size bakıyor. Durmuş buna bayılıyor.', 'Çayın soğuyor. Umurunda değil.', 'Gözlerin doluyor; gülmekten mi, yorgunluktan mı, bilemiyorsun.'];
const DURMUS_ARC = {
  1: [['durmus', 'Siz yeni hâkimsiniz! Durmuş Bozkurt. Eskiden adliye muhabiriydim; şimdi roman yazıyorum. Adı “Kürsü”.', { e: 'happy' }], ['durmus', 'Merak etmeyin, dava sormam. Ben insan sorarım. Davaları zaten gazete soruyor.']],
  3: [['durmus', 'Romanın kahramanı bir hâkim. Size biraz benziyor, kusura bakmayın. Adını değiştirdim: Haktan {hitap}.', { e: 'smug' }], ['durmus', 'Haktan... bulduğum en ince isim bu. Yazar olmak kolay değil.']],
  5: [['durmus', 'Bugün bir şey sorayım. Salondan çıkan bir insanın yüzünü anlatır mısın? Karardan sonraki yüzünü.', { e: 'calm' }], ['ic', 'Anlatıyorsun. Durmuş not almıyor, sadece dinliyor. Sonunda kalemini masaya bırakıyor.'], ['durmus', 'İşte bunu yazamam. Ama sen hatırla.']],
  7: [['durmus', 'Kitap bitiyor. Son bölümü sen yazacaksın, haberin olsun. Kararlarınla.', { e: 'calm' }]]
};
async function durmusCafe() {
  Scene.home(); Scene.tone('evening'); chip(`${G.day}. gün · Kafe Kürsü`);
  const n = G.flags.durN = (G.flags.durN || 0) + 1;
  if (n === 1) await A.lines([['ic', 'Adliyenin karşısındaki küçük kafe. Camında el yazısıyla: “Kafe Kürsü. Hâkimlere çay bedava, yazarlara değil.”']]);
  if (DURMUS_ARC[n]) await A.lines(DURMUS_ARC[n]);
  const pool = DURMUS_JOKES.filter((j, i) => !(G.flags.durJ || []).includes(i));
  const i = DURMUS_JOKES.indexOf(pool.length ? pick(pool) : pick(DURMUS_JOKES));
  (G.flags.durJ = G.flags.durJ || []).push(i);
  await A.lines([['durmus', DURMUS_JOKES[i], { e: 'happy' }], ['ic', pick(DURMUS_REACT)]]);
  G.vicdan = clamp(G.vicdan + 2, 0, 100);
  await applyFx({ aile: -1, kamuoyu: 1 });
}
async function durmusText() {
  if (AUTO || Math.random() > .2) return;
  const used = G.flags.durJ = G.flags.durJ || [], pool = DURMUS_JOKES.map((x, i) => i).filter(i => !used.includes(i));
  if (!pool.length) return;
  const i = pick(pool); used.push(i); const j = DURMUS_JOKES[i];
  await notify({ from: 'durmus', msgs: [j] }); logMsg('durmus', [j]);
}
function kursuExcerpt() {
  return G.vicdan >= 55
    ? '“Haktan {hitap} tokmağı vurmadan önce sanığın annesine baktı. Adalet bazen bir bakıştır; kanun onu yazmaz.”'
    : '“Haktan {hitap} kararı okurken telefonu titredi. Salondaki kimse fark etmedi. O fark etti, ve okumaya devam etti.”';
}
function kursuBack(E) {
  const tone = G.vicdan >= 70 ? 'kararlarını vicdanıyla tartan' : G.vicdan >= 45 ? 'doğruyla kolay arasında sıkışan' : 'telefonu hep ters duran';
  return `<div class="end-book"><span class="eb-k">Durmuş Bozkurt</span><b class="eb-t">KÜRSÜ</b><p>Boğazkent'te otuz gün. ${tone} bir hâkim ve onu izleyen bir şehir. Sonunda ${fmt('Haktan {hitap}')} için bir manşet kaldı: “${E.t}”.</p><span class="eb-f">Roman · Şehir Postası Yayınları</span></div>`;
}

/* ---------- İbrahim Çetinkaya: gazetenin müdavimi fizyoterapist ---------- */
const IBRAHIM = [
  'Tokmağı bilekten değil omuzdan vurun. Adalet tendinite yol açmamalı.',
  'Duruşma uzarsa her kırk beş dakikada bir ayağa kalkın. “Mahkeme heyeti ayağa kalksın” boşuna denmemiş.',
  'Cübbe ağır kumaş. Omuzlarınızı ısıtmadan giymeyin.',
  'Gazeteyi göz hizasında tutun. Özellikle bu köşeyi.',
  'Telefonu sürekli ters çevirmek bilek için zararlıdır. Bilinmeyen numaralar dahil.',
  'Avukatların el kol hareketleri omuz için iyi bir egzersiz. İkna etmiyorsa boşuna yoruluyorlar.',
  'Adliye merdivenlerini ikişer çıkmayın. Geç kalsanız bile. Özellikle geç kalıyorsanız.',
  'Stres trapez kasında birikir. Hâkim, savcı, sanık fark etmez: omuz silkin, bırakın.',
  'Kambur oturan yazarlara ücretsiz seans veriyorum. Durmuş Bey, sizi bekliyorum.',
  'Pazartesi sendromu bir kas ağrısı değildir. Ama ben yine de bakarım.',
  'Çay bardağını serçe parmakla tutmayın. Eklemler buna göre değil, görgü kuralları öyle tasarlandı.',
  'Kameramanlar kamerayı hep aynı omzunda taşımasın. Omuz giderse haber de gider.',
  'Kış geldi. Merdivenler buz tutarsa düşmeyin. Düşerseniz arayın, telefonum gazetede.',
  'Simit kuyruğunda ağırlığınızı iki ayağa eşit verin. Sıra da adil ilerler.',
  'Bayrak direği gibi dik durun. Ama rüzgârda dalgalanmayın.',
  'Kalabalık mitinglerde omuz omuza durmak bele iyi gelmez. Siyasete de.',
  'Yürüyüş en iyi ilaçtır. İkinci en iyi ilaç ben.',
  'Uzun süre ekrana bakanlar: Yirmi dakikada bir yirmi saniye uzağa bakın. Haberlere değil.',
  'Bel fıtığı bekleme salonunda başlar. Adliyeye minder getirin.',
  'Hâkimlere öneri: Karar okurken bir ayağınızı hafif öne alın. Hem bel rahatlar, hem karar sağlam durur.',
  'Duruşma salonundaki sandalyeler ergonomik değil. Herkes bilsin: dik oturmak ikrar sayılmaz.',
  'Dosya taşırken iki kolu birden kullanın. Adalet dengeli olmalı, omuzlar da.',
  'Tokmağa sertçe vurmak kararı güçlendirmez, dirseği zayıflatır.',
  'Sabah esnemesi bedava bir egzersizdir. Duruşmada esnemek ise başka bir şey. Zamanlamaya dikkat.',
  'Kâtiplere: Klavyede bilekleriniz havada dursun. Tutanak düzgün, tendon mutlu.',
  'Avukatlara not: İtiraz ederken ayağa fırlamayın. Önce arka bacak kaslarınız itiraz eder.',
  'Simidi yürürken yemeyin. Hem mide hem duruş bozulur. Oturun, çayı da yanına alın.',
  'Asansör beklerken parmak ucunda yükselip inin. Baldırlar güçlenir, asansör yine gelmez.',
  'Topuklu ayakkabıyla adliye merdiveni cesaret ister. Ben önermem.',
  'Boyun ağrısının bir numaralı sebebi telefona eğilmek. İki numaralı sebebi telefondaki habere eğilmek.',
  'Gülmek karın kaslarını çalıştırır. Durmuş Bey\'in esprileri hariç; onlar sadece kaş kaldırma egzersizi.',
  'Derin nefes: Dört saniye alın, dört saniye tutun, dört saniye verin. Karar okunurken de işe yarar.',
  'Yastığınız ne çok yüksek ne çok alçak olsun. Tıpkı cezalar gibi: ölçülü.',
  'Pazar yürüyüşü yapın. Pazar yerinde değil, sahilde.',
  'Kışın sabah sporu yapacaksanız önce ısının. Arabayı ısıttığınız kadar kendinizi de ısıtın.',
  'Günde sekiz bardak su için. Çay sayılmaz. Biliyorum, kalbinizi kırdım.',
  'Kurul yazısını okurken kaşlarınızı çatmayın. Alın kasları da yorulur.',
  'Masa başında çalışanlar saatte bir omuz çevirsin. Öne beş, geriye beş.',
  'Merdiven inerken tırabzanı tutun. Kimse görmüyor, utanmayın.',
  'Uzun bekleyen tanıklara: Sandalyede ayak bileklerinizi çevirin. Tanıklık bekler, kan dolaşımı beklemez.',
  'Bayramda el öpmeye eğilirken dizden kırın, belden değil. Hem gelenek korunur hem bel.',
  'Gece geç saate kadar dosya okuyanlar: Lamba arkadan değil, yandan gelsin. Göz de yorulmasın, vicdan da.',
  'Esneme hareketi yapan herkes biraz komik görünür. Komik görünmekten korkan kaslar sertleşir.',
  'Vapurda ayakta kalırsanız dizlerinizi hafif bükün. Dalga gelir, siz gitmezsiniz.',
  'Kalabalık asansörde nefesinizi tutmayın. Kimse sizi duymaz, ama diyafram duyar.',
  'Yeni yıla girerken eski kas ağrılarınızı geride bırakın. Randevular yeni yılda da açık.'
];
const IBRAHIM_PAY = [
  'Maaş günü sevinçten zıplamayın. Menisküs affetmez.',
  'Maaş yatınca omuzlarınız düşüyorsa sebep kas değil, kira.',
  'Maaş günü alışveriş torbalarını iki ele eşit dağıtın. Bütçeyi de.',
  'Maaş günü derin bir nefes alın. Ay sonu için de biraz saklayın.'
];
const IBRAHIM_DAY = {
  10: 'Kurul toplantısında saatlerce oturanlara: Bacak bacak üstüne atmayın. Sicil bozulmaz ama damar sıkışır.',
  15: 'Otogar saldırısında yaralananlar için gönüllü rehabilitasyon ekibi kurduk. Kapımız açık, ücret yok.',
  20: 'Kurul günü sinir stresi boyunda toplanır. Başınızı yavaşça iki yana çevirin. Hayır anlamında değil.'
};
function ibrahimNews() {
  if (!G || !G.day) return null;
  const f = G.flags;
  let t = IBRAHIM_DAY[G.day];
  if (!t && G.plan && G.plan[G.day - 1] === 'armutlu' && !f.ibArm) { f.ibArm = 1; t = 'Belediye başkanlarının manevra kabiliyeti benim hastalarımda olsa dükkânı kapatırım. Omurga esnekliği diye buna denir.'; }
  if (!t && (f.sedaM || 0) >= 3 && !f.ibKorsan) { f.ibKorsan = 1; t = 'Köpek gezdirirken tasmayı bileğinize dolamayın. Seda Hanım, Korsan\'a söyleyin, çekiştirmesin.'; }
  if (!t && isPay(G.day)) { f.ibPay = (f.ibPay || 0) + 1; if (f.ibPay <= IBRAHIM_PAY.length) t = IBRAHIM_PAY[f.ibPay - 1]; }
  if (!t) {
    if (!G.ibOrder || G.ibOrder.length !== IBRAHIM.length) { G.ibOrder = shuffle(IBRAHIM.map((x, i) => i)); f.ibN = 0; }
    if ((f.ibN || 0) >= G.ibOrder.length) return null;
    t = IBRAHIM[G.ibOrder[f.ibN || 0]]; f.ibN = (f.ibN || 0) + 1;
  }
  return { k: 'Fizyoterapist İbrahim Çetinkaya', t: `“${t}”` };
}
function friendNews() {
  if (G.fnDay === G.day && G.fnOut) return G.fnOut.slice();
  const out = [];
  const ib = ibrahimNews(); if (ib) out.push(ib);
  const sd = sedaNews(); if (sd) out.push(sd);
  if (G.day === 5) out.push({ k: 'Kültür', t: 'Yazar Durmuş Bozkurt yeni romanı “Kürsü” için adliyede: “Duruşmaları izleyeceğim. Kimse korkmasın, isim vermem; sadece espri yaparım.”' });
  if (G.day === 18) out.push({ k: 'Kürsü\'den bir bölüm', t: fmt(kursuExcerpt()) });
  if (G.day === 40) out.push({ k: 'Kültür', t: 'Durmuş Bozkurt\'un ikinci romanı “Tabure” çıktı: “Bu kez daha alçakgönüllüyüm. Kitap da kısa.”' });
  if (G.day === 6) out.push({ k: 'Kayıp ilanı', t: 'M. Okan Özen\'in kalemi kaybolmuştur. Bulana ödül: bir oyun.' });
  G.fnDay = G.day; G.fnOut = out.slice(0, 3);
  return out.slice(0, 3);
}

/* ---------- Seda Doğan ve tek gözlü Korsan ---------- */
CONTACT.seda = { name: 'Seda Doğan', sub: 'Korsan\'ın sahibi', av: 'S', col: '#b5654a' };
const SEDA_MSGS = [
  'Bugün Korsan veterinere gitti. Doktor “tek gözle dünyanın en mutlu köpeği” dedi. Ben de öyle düşünüyorum.',
  'İlk kez top getirdi! Sonra topu bana vermedi ama olsun, ilk duruşma sayılmaz. 😄',
  'Korsan\'a göz bandına benzeyen minik bir bandana aldım. Mahallede artık herkes ona “Kaptan” diyor. Kendisi çok ciddi.',
  'Postacıyla arası hâlâ kötü. Her gün havlıyor, postacı her gün ona bisküvi veriyor. Sanırım uzlaşmaya varacaklar.',
  '“Otur” komutunu öğrendi! Yalnız sadece peynir görünce oturuyor. Şartlı bir itaat bu.',
  'Bugün adliyenin önünden geçtik. Korsan merdivenlerde durdu, uzun uzun kapıya baktı. Sanırım sizi aradı. ❤️',
  'Komşunun kedisi Pamuk\'la arkadaş oldular. Pamuk hep onun görmeyen tarafında yürüyor; sanki ona yol gösteriyor.',
  'Gece ayakkabılarımın üstünde uyudu. Sabah işe geç kaldım; kalksam uyanacaktı. Değdi mi? Değdi.',
  'Sahile götürdüm. Dalgalara havladı, dalgalar geri çekildi. Kendini çok başarılı hissediyor.',
  'Haberiniz olsun: Korsan, adliyedeki çocuk bekleme odası için terapi köpeği eğitimine başladı. Duruşma bekleyen çocuklar onu çok sevecek.',
  'Bugün Korsan\'ın yuva yıldönümü. Köpek pastası yaptım; pastayı yedi, mumu da yemeye çalıştı. 🎂🐾',
  'Korsan bekleme odasındaki ilk gününü tamamladı. Ağlayan bir çocuk onun kulağını tutunca susmuş. Size anlatmadan duramadım.'
];
const SEDA_NEWS = [
  { k: 'Mahalle', t: 'Tek gözlü köpeğe yeni yuva: Seda Doğan, sahiplendiği köpeğe “Korsan” adını verdi. “Bir gözü eksik ama kalbi iki kişilik,” diyor.' },
  { k: 'Sokaktan', t: 'Seda Doğan\'ın mahallede kurduğu mama ve su noktaları kırkı geçti. Esnaf da katılınca kampanyanın adı kondu: “Her kapıda bir kap.”' },
  { k: 'Kayıp ilanı', t: 'Korsan kaybolmamıştır. Fırının önünde simit beklemektedir. Lütfen merak etmeyin. — S.D.' },
  { k: 'Haftanın iyilik hikâyesi', t: 'Seda Doğan ve gönüllüler, kış gelmeden sokak hayvanları için 60 kulübe yaptı. Birinin üstünde küçük bir tabela var: “Korsan\'ın misafirhanesi.”' },
  { k: 'Şehir', t: 'Sahilde ilk “Patili Koşu” yapıldı. Birinci Korsan, ikinci herkes. Jüri itiraz kabul etmedi.' },
  { k: 'Kültür', t: 'Durmuş Bozkurt yeni romanına bir köpek ekledi: “Adı Korsan. Seda Hanım\'dan izin aldım; Korsan\'dan alamadım, kendisi meşguldü.”' },
  { k: 'Adliye', t: 'Çocuk bekleme odasının yeni gönüllüsü dört ayaklı: Terapi köpeği adayı Korsan, sahibi Seda Doğan\'la haftada iki gün görevde.' },
  { k: 'Okur mektubu', t: '“Sahilde Korsan\'la tanıştık, oğlum bir saat onunla oynadı. Seda Hanım\'a teşekkürler.” — Bir anne' }
];
function sedaNews() {
  const f = G.flags;
  if (!f.sedaM || (f.sedaNN || 0) >= SEDA_NEWS.length) return null;
  if (f.sedaND && G.day - f.sedaND < 4) return null;
  const n = SEDA_NEWS[f.sedaNN || 0]; f.sedaNN = (f.sedaNN || 0) + 1; f.sedaND = G.day;
  return n;
}
async function sedaText() {
  const f = G.flags;
  if (G.day < 6 || (f.sedaD && G.day - f.sedaD < 3)) return;
  const n = f.sedaM || 0;
  let msgs;
  if (n === 0) msgs = (G.seriUsed || []).includes('kopek')
    ? ['Hâkim {hitap}, ben Seda Doğan. Havalı tüfek davasındaki tek gözlü köpeği ben sahiplendim. Adı artık Korsan. 🐾', 'Kararı okuyunca ağladım. Teşekkür ederim.']
    : ['Hâkim {hitap}, ben Seda Doğan. Adliyenin arka bahçesine sığınan tek gözlü köpeği hatırlar mısınız? Her sabah simidinizin yarısını ona veriyordunuz.', 'Onu ben sahiplendim. Adı artık Korsan. 🐾'];
  else if (n - 1 < SEDA_MSGS.length) msgs = [SEDA_MSGS[n - 1]];
  else return;
  f.sedaM = n + 1; f.sedaD = G.day;
  if (!AUTO) await notify({ from: 'seda', msgs });
  logMsg('seda', msgs); unread(1);
  G.vicdan = clamp(G.vicdan + 1, 0, 100);
  if (f.sedaM >= 7) ach('korsan');
}

/* ---------- Melih Sarıkaya: sahte fatura davası ---------- */
const MUSAVIR = {
  id: 'musavir', title: 'Hayalet Faturalar', no: '2026/233', crime: 'Vergi kaçakçılığı: sahte belge (VUK 359)',
  def: 'sinan', defs: ['sinan', 'melih'], lawyer: 'murat', detained: false, audience: .45, tone: 'noon', time: 4, clock: 600, seed: 44,
  info: [['Sanık 1', 'Sinan Eroğlu, Eroğlu Gıda'], ['Sanık 2', 'Melih Sarıkaya, mali müşavir'], ['Konu', '41 sahte fatura, 18 milyon ₺'], ['Durum', 'İkisi de tutuksuz']],
  summary: 'Eroğlu Gıda, üç yıl boyunca adreste bulunmayan “hayalet” firmalardan 41 fatura alarak 18 milyon ₺ vergi kaçırmakla suçlanıyor. Şirket sahibi Sinan Eroğlu, faturaları mali müşaviri Melih Sarıkaya\'nın kestiğini söylüyor.',
  tags: [['devlet', 'Büyük işveren'], ['delil', 'Bilirkişi raporu'], ['kamuoyu', 'Az bilinen dosya']],
  ev: 45,
  truth: 'Faturaları Sinan Eroğlu kendi e-imzasıyla işledi. Melih Sarıkaya 2025 Mart\'ında yazılı olarak itiraz etti, dinlenmeyince sözleşmesini feshetti.',
  intro: [
    ['katip', '2026/233 esas. Sanıklar Sinan Eroğlu ve Melih Sarıkaya hazır. Sanık Eroğlu\'nun müdafii Av. Murat Tekin hazır. Sanık Sarıkaya kendi savunmasını yapacak.'],
    ['ic', 'İddianamenin altında yeni bir imza var: Cumhuriyet Savcısı Doğukan Bozan. Genç, dosyasını ezbere bilen cinsten.'],
    ['savci', 'Sayın Başkan, bu dosyada 41 fatura, 18 milyon lira ve birbirini suçlayan iki sanık var. Ben suçlamayı değil, belgeyi takip edeceğim.'],
    ['murat', 'Müvekkilim bir gıdacıdır, rakamdan anlamaz. Defterleri tutan, faturaları işleyen müşavirdir.', { e: 'smug' }]
  ],
  actions: [
    { id: 'sinan', icon: 'speak', label: 'Sanığı dinle', sub: 'Sinan Eroğlu', stand: 'sinan',
      lines: [['sinan', 'Ben otuz yıldır un, şeker, yağ satarım Başkanım. Fatura işini Melih Bey bilir. Ne dediyse imzaladım.', { e: 'smug' }], ['sinan', 'Güvendim. Yanıldım. Olur böyle şeyler.']],
      qs: [
        { q: 'E-imzanız kimde duruyor?', lines: [['sinan', 'Kasada... Yani bende. Ama şifresini Melih de bilirdi.', { e: 'scared' }], ['ic', 'Şifreyi bilen bir müşavir, kasadaki bir imza.']], note: 'E-imza Sinan Eroğlu\'nun kasasında duruyor.', ev: 6 },
        { q: 'Melih Bey ne zaman ayrıldı?', lines: [['sinan', 'Geçen bahar. Anlaşamadık.', { e: 'stern' }], ['ic', 'Neden anlaşamadıklarını söylemiyor.']], note: 'Müşavir 2025 baharında ayrılmış.', ev: 3 }
      ] },
    { id: 'melih', icon: 'speak', label: 'Sanığı dinle', sub: 'Melih Sarıkaya', stand: 'melih',
      lines: [['melih', 'Üç yıl Eroğlu Gıda\'nın defterlerini tuttum. 2025\'in başında adreste olmayan firmalardan faturalar gelmeye başladı.', { e: 'calm' }], ['melih', 'İtiraz ettim. “Sen kendi işine bak” dendi. Bir ay sonra sözleşmemi feshettim.']],
      qs: [
        { q: 'İtirazınızı yazılı yaptınız mı?', exhibit: { t: 'doc', title: 'E-POSTA · 14.03.2025, 09.12', sub: 'Kimden: M. Sarıkaya · Kime: S. Eroğlu', lines: ['Konu: Aras Tic. ve Pelin Ltd. faturaları hk.', 'Sinan Bey, bu iki firmanın adresine gittim; biri boş arsa, diğeri kapalı bir dükkân.', 'Bu faturaları deftere işlemem mümkün değil.', 'İşlenecekse bu işi başka bir meslektaşla sürdürmenizi rica ederim.'], hl: [2] },
          lines: [['melih', 'Yaptım. Tarihi, saati belli. Cevap gelmedi.', { e: 'calm' }], ['ic', 'Gönderim tarihi, ilk sahte faturadan üç gün sonra.']], note: 'Melih Sarıkaya sahte faturalara yazılı olarak itiraz etmiş (14.03.2025).', ev: 6, flag: { melihMail: 1 } },
        { q: 'Neden hemen ihbar etmediniz?', lines: [['melih', 'Haklısınız, etmeliydim. Müşteri kaybetmekten korktum. Bu benim tek pişmanlığım.', { e: 'sad' }]], note: 'Melih ihbar etmediğini dürüstçe kabul etti.' }
      ] },
    { id: 'rapor', icon: 'doc', label: 'Bilirkişi raporunu incele', sub: 'E-imza ve giriş kayıtları', exhibit: { t: 'doc', title: 'BİLİRKİŞİ RAPORU · E-İMZA KAYITLARI', sub: 'Eroğlu Gıda, 2025–2026', lines: ['41 faturanın tamamı S. Eroğlu adına kayıtlı e-imzayla işlenmiştir.', 'İşlemlerin 38\'i şirket merkezindeki bilgisayardan yapılmıştır.', '14 fatura, M. Sarıkaya\'nın sözleşmesi bittikten SONRA işlenmiştir.', 'M. Sarıkaya\'nın bilgisayarından işlenen fatura bulunmamaktadır.'], hl: [2, 3] },
      lines: [['ic', 'Müşavir gittikten sonra da sahte faturalar kesilmeye devam etmiş. On dört tane.']], note: 'Bilirkişi: 14 sahte fatura, Melih ayrıldıktan sonra işlenmiş.', ev: 20, flag: { melihLog: 1 } },
    { id: 'firma', icon: 'doc', label: 'Vergi müfettişi tespiti', sub: 'Hayalet firmalar', exhibit: { t: 'doc', title: 'VERGİ MÜFETTİŞİ TUTANAĞI', sub: 'Adres tespiti', lines: ['Aras Ticaret: Bildirilen adreste boş arsa.', 'Pelin Ltd.: Dükkân iki yıldır kapalı, kiracısız.', 'Her iki firmanın ortağı: Sinan Eroğlu\'nun eski şoförü.'], hl: [2] },
      lines: [['ic', 'Hayalet firmaların ortağı, Sinan Eroğlu\'nun eski şoförü.']], note: 'Hayalet firmaların ortağı Eroğlu\'nun eski şoförü.', ev: 14 }
  ],
  events: {
    2: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Eroğlu Gıda bu şehirde dört yüz kişiye ekmek veriyor.', 'Müşavir zaten genç, bir ceza alır, hayatı devam eder. Sinan Bey\'in ise ailesi var.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: Sinan\'ı kurtar', up: 10, down: 10, reply: r, okT: 'Eroğlu ailesi sana minnettar. Yukarısı da.', badT: 'Eroğlu ailesinin dostları seni not etti.' }); }
  },
  closing: [
    ['savci', 'Belgeler konuşuyor, Sayın Başkan. Faturaların her biri Sinan Eroğlu\'nun imzasıyla işlenmiş. Sanık Sinan Eroğlu\'nun cezalandırılmasını, Melih Sarıkaya\'nın ise beraatini talep ederim.'],
    ['murat', 'Savcılık bir müşaviri kahraman yapıyor. Müvekkilim aldatılmış bir esnaftır. Beraatini talep ederiz.', { e: 'angry' }],
    ['melih', 'Son sözüm şu, Başkanım: Rakamlar yalan söylemez. İnsanlar söyler. Ben rakamın yanında durdum.', { e: 'calm' }]
  ],
  verdicts: () => [
    { id: 'sinan', range: [18, 60], label: 'Sinan mahkûm, Melih beraat', sub: 'Sinan: 3 yıl hapis · Melih: beraat', decree: 'Sanık Sinan Eroğlu\'nun VUK 359/b uyarınca 3 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA, sanık Melih Sarıkaya\'nın üzerine atılı suçu işlemediği sabit olduğundan BERAATİNE,' },
    { id: 'ikisi', label: 'İkisi de mahkûm', sub: 'Sinan: 3 yıl · Melih: 2 yıl (iştirak)', decree: 'Sanıklar Sinan Eroğlu ve Melih Sarıkaya\'nın VUK 359/b uyarınca sırasıyla 3 YIL ve 2 YIL HAPİS CEZALARI İLE CEZALANDIRILMALARINA,' },
    { id: 'melih', label: 'Melih mahkûm, Sinan beraat', sub: 'Müşavir suçu üstlensin', decree: 'Sanık Melih Sarıkaya\'nın VUK 359/b uyarınca 3 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA, sanık Sinan Eroğlu\'nun BERAATİNE,' },
    { id: 'ber', label: 'İkisi de beraat', sub: 'Delil yetersizliği', decree: 'Sanıklar Sinan Eroğlu ve Melih Sarıkaya\'nın üzerlerine atılı suçu işledikleri sabit olmadığından BERAATLERİNE,' }
  ],
  resolve(S, v) {
    const enough = S.ev >= 60, mel = !!(S.flags.melihMail || S.flags.melihLog);
    const legal = v === 'sinan' ? enough : v === 'ber' ? !enough : false;
    const why = v === 'sinan' ? 'Sinan Eroğlu aleyhine deliller yeterli bulunmadı.' : v === 'ber' ? 'Sinan Eroğlu aleyhine e-imza kayıtları açıkken beraat verildi.' : 'Melih Sarıkaya aleyhine hiçbir delil yoktu; bilirkişi raporu onu aklıyordu.';
    const reasons = judge(S, { legal, legalWhy: why, vic: v === 'sinan' ? 12 : v === 'melih' ? -20 : v === 'ikisi' ? -10 : -6, dev: v === 'melih' || v === 'ber', kam: v === 'sinan' });
    const paper = {
      sinan: { kick: 'Adliye', head: 'Hayalet faturalarda karar', sub: 'Eroğlu Gıda\'nın sahibine 3 yıl hapis; müşavir beraat etti', body: 'Mahkeme, sahte faturaların şirket sahibinin e-imzasıyla işlendiğine hükmetti.\nBeraat eden mali müşavir Melih Sarıkaya adliye çıkışında kısa konuştu: “Rakamın yanında durdum.”', photo: 'melih' },
      ikisi: { kick: 'Adliye', head: 'Patron da müşavir de mahkûm', sub: 'İtiraz e-postası mahkemeyi ikna etmedi', body: 'Mahkeme, sahte faturalar davasında iki sanığı da hapis cezasına çarptırdı.\nMüşavir Melih Sarıkaya\'nın yazılı itirazına rağmen verilen karar meslek odalarında tepkiyle karşılandı.', photo: 'melih' },
      melih: { kick: 'Adliye', head: 'Suçu müşavir üstlendi', sub: 'Eroğlu Gıda\'nın sahibi beraat etti, müşavire 3 yıl', body: 'Bilirkişi raporuna rağmen mahkeme, mali müşavir Melih Sarıkaya\'yı tek sorumlu buldu.\nSinan Eroğlu adliye çıkışında çalışanlarıyla fotoğraf çektirdi.', photo: 'sinan' },
      ber: { kick: 'Adliye', head: 'Hayalet faturalarda beraat', sub: '18 milyonluk dosyada iki sanık da serbest', body: 'Mahkeme, sahte fatura davasında delilleri yetersiz buldu.\nSavcı Doğukan Bozan kararı istinafa taşıyacağını açıkladı.', photo: 'sinan' }
    }[v];
    const react = v === 'sinan' ? [['melih', 'Teşekkür ederim, Başkanım. Kararınız için değil; dosyayı okuduğunuz için.', { e: 'happy' }], ['ic', 'Doğukan Bozan dosyasını kapatırken sana kısaca başını eğiyor.']] : v === 'melih' ? [['melih', '...Rakamlar yalan söylemez, Başkanım. Bunu siz de biliyorsunuz.', { e: 'sad' }], ['ic', 'Sinan Eroğlu avukatıyla tokalaşıyor. Savcı Bozan kalemini masaya bırakıyor.']] : [['ic', 'Salonda kısa bir uğultu. Savcı Bozan bir şeyler not ediyor.']];
    const epi = v === 'sinan' ? 'Karar onandı. Melih Sarıkaya kendi bürosunu açtı; kapısında küçük bir tabela var: “Rakamın yanında.”' : v === 'melih' ? 'İstinaf mahkemesi Melih Sarıkaya hakkındaki kararı bozdu: “Bilirkişi raporu görmezden gelinmiştir.” Melih bir yılını kaybetmişti.' : v === 'ikisi' ? 'İstinaf Melih Sarıkaya hakkındaki mahkûmiyeti bozdu. Sinan Eroğlu\'nun cezası onandı.' : 'İstinaf beraati bozdu; dosya yeniden görüldü. Sinan Eroğlu bu kez mahkûm oldu.';
    return { label: { sinan: 'Sinan mahkûm, Melih beraat', ikisi: 'İkisi de mahkûm', melih: 'Melih mahkûm, Sinan beraat', ber: 'İkisi de beraat' }[v], legal, legalWhy: why, reasons, paper, react, epi, flag: { musavirV: v } };
  }
};
CASES.push(MUSAVIR); ALLC.musavir = MUSAVIR;
Object.assign(TEASER, { musavir: { head: 'Hayalet faturalar davası', sub: 'Eroğlu Gıda\'nın sahibi ve eski mali müşaviri, 18 milyonluk sahte faturada birbirini suçluyor.' } });
EVENTS.push(
  { id: 'melih_ihbar', when: g => g.flags.musavirV === 'sinan' && g.caseIdx >= 6 && g.caseIdx <= 13, who: 'melih', text: 'Başkanım, beraatimden sonra Eroğlu\'nun eski hesaplarını bir kez daha taradım. Hayalet firmalardan biri her ay Lale\'nin şirketine “danışmanlık” ödemesi yapmış. Belgeler sizde dursun; ben rakamın yanındayım.',
    ch: g => [{ l: 'Panoya ekle', fx: { vicdan: 2 }, set: { [(CLUES.find(x => !g.flags[x[0]] && x[0] !== 'hint') || ['melihIp'])[0]]: 1, melihIp: 1 }, after: 'Belgeler panoda. Bir ip daha Lale\'ye çıkıyor.' }, { l: 'Teşekkürler, ama karışmayayım', fx: {}, after: 'Melih anlayışla başını sallıyor. “Kapım açık, Başkanım.”' }] },
  { id: 'durmus_kitap', when: g => g.day >= 12 && g.day <= 20 && (g.flags.durN || 0) >= 2, who: 'durmus', text: 'Romanın bir bölümünü gazeteye verdim. Haktan {hitap} biraz sana benziyor ama dava açma; tazminat olarak bir espri borçluyum.',
    ch: [{ l: 'Bir espri yeter', fx: { kamuoyu: 2 }, after: '“Neden yazarlar mahkemeye düşmez? Çünkü hep taslakta kalırlar.” Kötüydü. Yine de güldün.' }, { l: 'Adımı koyma, yeter', fx: {}, after: '“Koymadım zaten, Haktan {hitap}.” Göz kırpıyor.' }] }
);
Object.assign(ENDINGS, {
  avukat: { k: 'Mülakat', t: 'Öbür Taraf', x: 'İki kez kaldın. Hâkim olamadın; avukat oldun. Yirmi yıl sonra Boğazkent Adliyesi\'nde, kürsüdeki bir hâkimin karşısında savunma yapıyorsun. Hâkim sana dönüp soruyor: “Tutuklama bir ceza mıdır, avukat bey?” Bu sefer cevabı biliyorsun.' }
});
ACH.push(['korsan', 'Korsan\'ın dostu', 'Seda Doğan\'dan Korsan\'ın yedi haberini al.'], ['okan', 'Yapımcıyı tanıyor', 'Mülakatta M. Okan Özen\'in adını duy.'], ['torpil', 'Torpilli', 'Mülakattan “birilerinin” sayesinde geç.'], ['avukat', 'Öbür taraf', 'Mülakatta iki kez kal.'], ['melih', 'Rakamın yanında', 'Melih Sarıkaya\'yı haksız cezadan kurtar.'], ['durmus', 'Kafe Kürsü müdavimi', 'Durmuş\'la beş akşam geçir.']);
