/* ---------- Basamak davası: 487 sanıklı toplu dava, üç celse (20, 22, 24. gün) ----------
   Kurgudur. Gerçek kişi ve örgüt adı yoktur. Şimdilik yalnızca Türkçe sürümde. */
const BASAMAK_ON = document.documentElement.lang !== 'en';
Object.assign(CH, {
  bsabri: { name: 'Sabri Duman', role: 'Sanık · Boğazkent bölge sorumlusu, 61', expr: 'stern', p: { skin: SK.light, hair: { s: 'balding', c: HC.white }, beard: 'full', beardC: '#bdb8b0', glasses: 'rect', age: 3, jaw: 'oval', outfit: { t: 'suit', c: '#2c2c30', tie: '#3a3a44' } } },
  bscemil: { name: 'Cemal Toker', role: 'Sanık · eski istihbarat şube müdürü, 48', expr: 'stern', p: { skin: SK.light, hair: { s: 'short', c: HC.salt }, beard: 'mustache', beardC: HC.salt, age: 1, jaw: 'square', outfit: { t: 'suit', c: '#1f2630', tie: '#2a3a52' } } },
  bsomer: { name: 'Ömer Taşçı', role: 'Sanık · polis memuru, 27', expr: 'scared', p: { skin: SK.tan, hair: { s: 'buzz', c: HC.black }, jaw: 'narrow', outfit: { t: 'shirt', c: '#dfe3ea' } } },
  bsferit: { name: 'Ferit Akgün', role: 'Sanık · Kamu Sınav Kurumu eski daire başkanı, 55', expr: 'smug', p: { skin: SK.light, hair: { s: 'side', c: HC.gray }, glasses: 'round', age: 2, jaw: 'round', outfit: { t: 'blazer', c: '#3a3a40' } } },
  bsgokhan: { name: 'Gökhan Arslan', role: 'Sanık · komiser, 36', expr: 'stern', p: { skin: SK.light, hair: { s: 'short', c: HC.dark }, beard: 'stubble', jaw: 'square', outfit: { t: 'shirt', c: '#e6e9ee' } } },
  bszehra: { name: 'Zehra Kılıç', role: 'Sanık · öğretmen, 41', expr: 'sad', p: { skin: SK.light, scarf: '#4a5a6a', jaw: 'oval', outfit: { t: 'cardigan', c: '#5a5a4a', s: '#e6e0d4' } } },
  bshaluk: { name: 'Haluk Sever', role: 'Sanık · eski banka genel müdür yardımcısı, 57', expr: 'smug', p: { skin: SK.light, hair: { s: 'slick', c: HC.salt }, age: 2, jaw: 'square', outfit: { t: 'suit', c: '#262a33', tie: '#6a4a2a' } } },
  bsyasin: { name: 'Yasin Oral', role: 'Sanık (etkin pişmanlık) · eski “emniyet sorumlusu”, 44', expr: 'scared', p: { skin: SK.tan, hair: { s: 'side', c: HC.dark }, beard: 'goatee', jaw: 'oval', outfit: { t: 'sweater', c: '#4a4a4a' } } },
  bsaysel: { name: 'Aysel Karadağ', role: 'Tanık · polis memuru, Sis Gecesi telsiz kaydı', expr: 'calm', p: { skin: SK.light, hair: { s: 'bun', c: HC.dark }, jaw: 'oval', outfit: { t: 'uniform', c: '#26344a' } } },
  bsgulay: { name: 'Gülay Tan', role: 'Katılan · öldürülen güvenlik görevlisinin eşi', expr: 'grief', p: { skin: SK.tan, scarf: '#2a2a2a', age: 1, jaw: 'round', outfit: { t: 'coat', c: '#1e1e1e' } } }
});
PROS_BY.basamak1 = PROS_BY.basamak2 = PROS_BY.basamak3 = 'dogukan';
const bF = (S, k) => !!((S && S.flags && S.flags[k]) || (G && G.flags && G.flags[k]));
const BAS_KEEP = S => { const o = {}; Object.keys(S.flags).forEach(k => { if (k.startsWith('bas')) o[k] = S.flags[k]; }); return o; };
const BAS_BASE = { no: '2026/500', crime: 'Anayasal düzeni ortadan kaldırmaya teşebbüs (CK 309), silahlı örgüt (CK 314), terörün finansmanı ve diğerleri', def: 'bsabri', lawyer: 'kerem', detained: true, stamp: 'TUTUKLU', audience: 1, tone: 'noon', clock: 600, noRet: true, noAppeal: true };
const BAS_INFO = [['Sanık', '487 kişi (213 tutuklu) · 112 firari için dosya ayrıldı'], ['İddianame', '6.240 sayfa, 1.180 ek klasör'], ['Örgüt', '“Basamak” yapılanması'], ['Salon', 'Boğazkent Cezaevi Kampüsü, 1.200 kişilik duruşma salonu']];
function basCase(o) {
  const c = Object.assign({}, BAS_BASE, o);
  c.verdicts = S => o.V.map(v => ({ id: v.id, label: v.label, sub: typeof v.sub === 'function' ? v.sub(S) : v.sub, decree: v.decree }));
  c.resolve = function (S, id) {
    const v = o.V.find(x => x.id === id) || o.V[0], legal = !!v.ok(S), w = legal ? '' : v.why, why = typeof w === 'function' ? w(S) : w;
    const reasons = judge(S, { legal, legalWhy: why, vic: v.vic || 0, kam: v.kam });
    return { label: v.short, legal, legalWhy: why, reasons, paper: Object.assign({ kick: 'Basamak davası', photo: o.photo || 'bsabri' }, v.paper), react: v.react || [], epi: v.epi, flag: Object.assign(BAS_KEEP(S), { [o.id + 'V']: id }) };
  };
  return c;
}

/* ---- 1. celse: kimlik tespiti, savunmalar, tutukluluk ---- */
const BAS1 = basCase({
  id: 'basamak1', title: 'Basamak Davası · 1. celse', seed: 171, ev: 40, time: 5,
  info: BAS_INFO,
  summary: 'Yirmi beş yılda yurtlar, dershaneler ve “sohbet evleri” üzerinden büyüyen Basamak yapılanması, iddianameye göre kamu sınavlarının sorularını sızdırarak emniyete, yargıya, üniversitelere ve bakanlıklara kendi mensuplarını yerleştirdi. Üç yıl önceki “Sis Gecesi”nde örgütün emniyet ve yargıdaki mensupları, sahte gözaltı kararlarıyla bakanları ve yüksek yargı kurulu üyelerini gözaltına almaya, devlet televizyonunu ele geçirmeye kalktı. Televizyon binasında bir güvenlik görevlisi ve bir polis memuru öldürüldü. Bu ilk celse dokuz gün sürecek: kimlik tespiti, iddianame özeti, savunmalar ve tutukluluk incelemesi.',
  tags: [['devlet', 'Ülkenin en büyük dosyası'], ['kamuoyu', '487 sanık'], ['delil', '6.240 sayfa']],
  truth: 'Yapı gerçekti ve Sis Gecesi bir darbe teşebbüsüydü. Ama 487 sanığın her biri aynı yerde durmuyordu.',
  lead: { kick: 'Manşet', head: 'Ülkenin en büyük davası bugün başlıyor', sub: '487 sanık, 6.240 sayfa iddianame, 1.200 kişilik salon. Basamak davasında ilk celse dokuz gün sürecek.', cap: 'Basamak davası', body: 'Boğazkent Cezaevi Kampüsü\'ndeki salonda sabah 9\'da kimlik tespitiyle başlayacak duruşmayı 400\'e yakın avukat ve yüzlerce gazeteci izleyecek.\nSis Gecesi\'nde ölen iki kişinin aileleri katılan olarak salonda olacak.', photo: 'bsabri', expr: 'stern' },
  intro: [
    ['katip', '2026/500 esas. Sanıkların kimlik tespiti tamamlandı, Başkanım. 213 tutuklu sanık salonda, 274 tutuksuz sanık ve 391 müdafi hazır. Katılanlar ve kurum vekilleri yerlerinde.'],
    ['ic', 'Salon bir spor salonundan büyük. Sanıklar numaralı sıralarda oturuyor; her sırada iki jandarma. Arkada sanık yakınları, onların arkasında basın.'],
    ['ic', 'Kimlik tespiti tek başına iki gün sürdü. Masanda 6.240 sayfanın 40 sayfalık özeti var.'],
    ['savci', 'Bu dosya bir torpil dosyası olarak başladı, Sayın Başkan. Bir darbe teşebbüsü olarak bitti.'],
    ['kerem', 'Bu salonda 487 insan var. 487 ayrı dosya istiyoruz, tek bir etiket değil.', { e: 'stern' }]
  ],
  actions: [
    { id: 'iddia', icon: 'doc', label: 'İddianame özeti', sub: 'Savcılık', exhibit: { t: 'doc', title: 'İDDİANAME ÖZETİ', sub: 'Basamak yapılanması', lines: ['Yapı: “Üstat” H. Sarıyıldız (firari) → bölge sorumluları → kurum “imamları” → hücreler.', 'Yöntem: Kamu sınavı sorularının sızdırılması; mülakat komisyonlarına yerleşme; terfi listeleri.', 'Haberleşme: “Fısıltı” şifreli uygulaması. Finans: “himmet” ve örgüte bağlı banka.', 'Sis Gecesi: Sahte gözaltı kararları, devlet televizyonuna baskın, 2 ölü.'], hl: [1, 3] },
      lines: [['savci', 'Sınav sorusu çalarak memur olan, sonra o memuriyetle devleti ele geçirmeye kalkan bir yapı.']], note: 'İddianame: sızdırılan sınavlar, kurumlara yerleşme, Sis Gecesi.', ev: 4 },
    { id: 'sabri', icon: 'speak', label: 'Bölge sorumlusunu dinle', sub: 'Sabri Duman', stand: 'bsabri',
      lines: [['bsabri', 'Ben bir eğitim gönüllüsüyüm. Yurt açtım, burs verdim. Darbe denen şeyi televizyondan öğrendim.', { e: 'stern' }]],
      qs: [{ q: 'Sis Gecesi saat 01.40\'ta kimi aradınız?', lines: [['bsabri', 'Hatırlamıyorum.', { e: 'stern' }], ['savci', 'HTS kaydına göre Cemal Toker\'i. Dört dakika.'], ['bsabri', 'Geçmiş olsun demek için aramışımdır.', { e: 'smug' }]], note: 'Sabri Duman Sis Gecesi 01.40\'ta istihbarat müdürünü aramış.', ev: 6, flag: { basSabri: 1 } }] },
    { id: 'gokhan', icon: 'speak', label: 'Komiseri dinle', sub: 'Gökhan Arslan', stand: 'bsgokhan',
      lines: [['bsgokhan', 'Polis akademisine kendi çalışmamla girdim. Ders çalıştığım evin kime ait olduğunu nereden bileyim?', { e: 'stern' }]],
      qs: [{ q: 'Akademi sınavında kaç doğrunuz vardı?', lines: [['bsgokhan', '120 sorudan 119.', { e: 'stern' }], ['savci', 'Lise son sınıf matematik notu: 2. Aynı sınavda il birincisi.'], ['ic', 'Salonun ortasından bir uğultu geçiyor.']], note: 'Komiser akademi sınavında 120\'de 119 yapmış; lise matematik notu 2.', ev: 6, flag: { basGokhan: 1 } }] },
    { id: 'zehra', icon: 'speak', label: 'Öğretmeni dinle', sub: 'Zehra Kılıç', stand: 'bszehra',
      lines: [['bszehra', 'Maaş hesabımı o bankada okul açtırdı. Oğlum o dershaneye gitti çünkü evimize en yakın oydu. Benim hakkımda başka hiçbir şey yok, iddianameye bakın.', { e: 'sad' }]], note: 'Öğretmen: aleyhindeki tek delil banka hesabı ve çocuğunun dershanesi.' },
    { id: 'aysel', icon: 'witness', label: 'Telsiz tanığını dinle', sub: 'Aysel Karadağ', stand: 'bsaysel',
      lines: [['bsaysel', 'O gece 02.05\'te telsizden “bakanlık lojmanlarına intikal” emri geldi. Yazılı emri sordum. “Yazı sonra gelecek” dediler. Merkezi aradım, merkezin böyle bir emirden haberi yoktu. Telsize bunu söyledim. Kayıtta var.', { e: 'calm' }]], note: 'Telsiz tanığı: emir yazısızdı; merkezin haberi yoktu.', ev: 8, flag: { basSis: 1 } },
    { id: 'yasin', icon: 'doc', label: 'İtirafçının ifadesi', sub: 'Yasin Oral · etkin pişmanlık', exhibit: { t: 'doc', title: 'ETKİN PİŞMANLIK İFADESİ', sub: 'Y. Oral, 41 sayfa', lines: ['Emniyetteki yapılanma 9 “hücre” hâlinde; her hücrede 5–7 kişi.', 'Akademi sınavından önce sorular “sohbet evlerinde” çözülürdü.', 'Sis Gecesi emri bana Cemal Toker\'den geldi; kimin “bizden” olduğunu biliyorduk.', 'Hücre listelerini teslim ediyorum: 214 isim.'], hl: [1, 2, 3] },
      lines: [['ic', 'İki yüz on dört isim. Her birinin yanında bir kod.']], note: 'İtirafçı: sınav soruları sohbet evlerinde çözüldü; 214 isimlik hücre listesi.', ev: 10, flag: { basItiraf: 1 } },
    { id: 'gulay', icon: 'witness', label: 'Katılanı dinle', sub: 'Gülay Tan', stand: 'bsgulay',
      lines: [['bsgulay', 'Eşim televizyon binasının gece bekçisiydi. Otuz yıl o kapıda durdu. Bu insanların hiçbirini tanımıyordu.', { e: 'grief' }]], note: 'Katılan: öldürülen güvenlik görevlisi Şükrü Tan otuz yıldır o kapıdaydı.' }
  ],
  events: {
    1: async A => { await A.lines([['@sfx', 'murmur'], ['katip', 'Başkanım, 312 numaralı sanık ayağa kalkıp slogan attı. Jandarma salondan çıkardı.'], ['ic', 'Duruşma tutanağına bir satır daha. Bu dosyada her şey satır satır.']]); },
    2: async A => { await A.lines([['katip', 'Kampüsün önünde iki ayrı kalabalık var Başkanım. Bir yanda katılanlar, öbür yanda sanık yakınları. Polis arada.']]); A.press('kamuoyu', { label: 'Kamuoyu: kimse dışarı çıkmasın', up: 10, down: 14, okT: 'Katılanlar ara kararı sessizce karşıladı.', badT: '“Darbecilere tahliye” manşetleri.' }); }
  },
  closing: [
    ['savci', 'Kaçma şüphesi somut: 112 sanık yurt dışında. Delil karartma riski sürüyor. Tutukluluğun devamını talep ederim.'],
    ['kerem', 'Aleyhinde yalnızca bir banka hesabı olan öğretmenler de iki yıldır tutuklu. Bireysel değerlendirme istiyoruz.'],
    ['murat', 'Toplu tahliye talep ediyoruz. Bu tutukluluk artık cezaya dönüştü.']
  ],
  V: [
    { id: 'kismi', label: 'Tutukluluğun devamı; zayıf delilli 40 sanığa adli kontrol', sub: 'Herkese ayrı bakılır', decree: 'Tutuklu sanıklardan 173\'ünün TUTUKLULUK HÂLİNİN DEVAMINA; aleyhlerine yalnızca hesap ve dershane kaydı bulunan 40 sanığın yurt dışı çıkış yasağı ve imza yükümlülüğü ile TAHLİYESİNE,', ok: () => true, vic: 6, kam: true, short: 'Kısmi tahliye',
      paper: { head: 'Basamak davasında ilk ara karar', sub: '173 tutukluya devam, 40 sanığa adli kontrol', body: 'Dokuz gün süren ilk celsenin sonunda mahkeme, aleyhinde yalnızca banka hesabı ve dershane kaydı bulunan 40 sanığı yurt dışı yasağıyla tahliye etti.\nDuruşma, delillerin tartışılacağı ikinci celseye ertelendi.' },
      react: [['ic', 'Arka sıralarda birkaç kadın birbirine sarılıyor. Ön sırada Gülay Tan hiç kıpırdamıyor.']], epi: 'Tahliye edilen 40 sanığın hiçbiri imza yükümlülüğünü aksatmadı.' },
    { id: 'devam', label: 'Tüm tutukluların tutukluluğunun devamı', sub: 'Dosya bütün olarak ağır', decree: '213 tutuklu sanığın TUTUKLULUK HÂLİNİN DEVAMINA,', ok: () => true, vic: -2, kam: true, short: 'Tutukluluğun devamı',
      paper: { head: 'Basamak davasında 213 tutukluya devam', sub: 'Duruşma ikinci celseye ertelendi', body: 'Mahkeme, dokuz gün süren ilk celsenin sonunda tüm tutuklu sanıkların tutukluluğunun devamına karar verdi.\nAvukatlar karara itiraz edeceklerini açıkladı.' },
      react: [['bszehra', 'İki yıl oldu...', { e: 'sad' }]], epi: 'Avukatların itirazı üst mahkemece reddedildi.' },
    { id: 'tahliye', label: 'Toplu tahliye, adli kontrolle', sub: 'Tutukluluk cezaya dönüştü', decree: 'Tutuklu sanıkların tamamının adli kontrol şartıyla TAHLİYESİNE,', ok: () => false, why: '112 sanık firariyken kaçma şüphesi somuttu; Sis Gecesi sanıkları için tahliye hukuken savunulamazdı.', vic: -6, kam: false, short: 'Toplu tahliye',
      paper: { head: 'Basamak davasında toplu tahliye', sub: '213 sanık serbest', body: 'Mahkeme tüm tutuklu sanıkları adli kontrolle tahliye etti.\nSavcılığın itirazı üzerine üst mahkeme kararı iki gün sonra kaldırdı; o arada 9 sanık yurt dışına çıktı.' },
      react: [['bsgulay', 'Eşimi öldürenler bu akşam evlerinde yatacak.', { e: 'grief' }]], epi: 'Tahliye kararı itiraz üzerine kaldırıldı. Dokuz sanık yakalanamadı.' }
  ],
  th: 'Basamak davası başlıyor', ts: '487 sanıklı dava cezaevi kampüsünde başladı. İlk celse dokuz gün sürecek.'
});

/* ---- 2. celse: deliller ---- */
const BAS2 = basCase({
  id: 'basamak2', title: 'Basamak Davası · 2. celse', seed: 173, ev: 40, time: 5,
  info: BAS_INFO.concat([['Bu celse', 'Delillerin tartışılması, 21 gün']]),
  summary: 'İkinci celse delillere ayrıldı. Şifreli “Fısıltı” uygulamasının sunucu kayıtları, internet trafiği (IP) eşleşmeleri, sınav bilirkişi raporu, banka talimat analizi ve Sis Gecesi\'nin telsiz ve kamera kayıtları tek tek okunacak. Savunma, uygulama kayıtlarının yurt dışındaki bir sunucudan alındığını ve hukuka aykırı olduğunu söylüyor.',
  tags: [['delil', 'Fısıltı kayıtları'], ['delil', 'Sınav bilirkişisi'], ['para', 'Banka talimatı']],
  truth: 'Uygulama kayıtları tek başına zayıftı; IP eşleşmesiyle birlikte güçlüydü. Bazı sanıklar hakkında ise hesap dışında hiçbir şey yoktu.',
  intro: [
    ['katip', '2026/500 esas, ikinci celse. Bilirkişi raporları ve tespit tutanakları dosyada, Başkanım. Celse 21 gün sürecek.'],
    ['ic', 'Masanda dört klasör: Fısıltı, IP, sınav, banka. Bir de Sis Gecesi\'nin telsiz kaydı.']
  ],
  actions: [
    { id: 'fisilti', icon: 'phone', label: 'Fısıltı tespit tutanakları', sub: 'Şifreli uygulama', exhibit: { t: 'chat', title: 'Fısıltı · “Emniyet-4” grubu', msgs: [['in', 'Yarın 02.00. Sis.', '21:12'], ['in', 'Kimse telsize cevap vermeyecek. Talimat sözlü.', '21:13'], ['out', 'Anlaşıldı abi.', '21:20'], ['in', 'Listedeki adreslere ikişer ekip.', '23:48']] },
      lines: [['ic', 'Sanıklardan 341\'inin kullanıcı adı listede. Ama liste yurt dışındaki bir sunucudan gelmiş.'], ['kerem', 'Bu verinin zinciri yok, Sayın Başkan. Kim aldı, kim değiştirdi, bilmiyoruz.', { e: 'stern' }]], note: 'Fısıltı: 341 sanığın kullanıcı adı listede; savunma zincirin eksik olduğunu söylüyor.', ev: 8, flag: { basFisilti: 1 } },
    { id: 'ip', icon: 'doc', label: 'IP eşleşme raporu', sub: 'İnternet trafiği', exhibit: { t: 'doc', title: 'BİLİRKİŞİ RAPORU · IP EŞLEŞMESİ', sub: 'Operatör kayıtları', lines: ['341 kullanıcıdan 327\'sinin hattı, uygulamanın sunucusuna en az 30 kez bağlanmış.', 'Bağlantı zamanları, uygulama kayıtlarındaki mesaj saatleriyle örtüşüyor.', '14 kullanıcıda eşleşme yok.'], hl: [0, 1] },
      lines: [['ic', 'Uygulama kaydı yurt dışından geldi; ama operatör kaydı bu ülkenin. İkisi birbirini tutuyor.']], note: 'IP eşleşmesi: 327 sanığın hattı uygulamanın sunucusuna bağlanmış; saatler örtüşüyor.', ev: 12, flag: { basHts: 1 } },
    { id: 'sinav', icon: 'doc', label: 'Sınav bilirkişi raporu', sub: 'Kamu Sınav Kurumu', exhibit: { t: 'doc', title: 'SINAV BİLİRKİŞİ RAPORU', sub: '2009–2016, 4 sınav', lines: ['Sohbet evi kayıtlı adayların ortalaması: 118/120. Genel ortalama: 54.', 'Sızan kitapçıktaki hatalı cevap anahtarını 1.412 aday aynen işaretlemiş.', 'Bu adayların 1.380\'i sohbet evi kayıtlarında.'], hl: [1, 2] },
      lines: [['ic', 'Hatalı cevap anahtarını aynen işaretlemek. Soruyu önceden görmeyen kimse aynı hatayı yapamaz.']], note: 'Sınav raporu: 1.412 aday sızan kitapçıktaki hatalı anahtarı aynen işaretlemiş.', ev: 12, flag: { basSinav: 1 } },
    { id: 'banka', icon: 'doc', label: 'Banka talimat analizi', sub: 'MASAK', exhibit: { t: 'doc', title: 'MASAK RAPORU', sub: 'Talimat analizi ve para akışı', lines: ['“Üstat” çağrısından sonraki 72 saatte 18.400 hesaba para yatırılmış.', 'Banka hesabı olan 73 sanıktan 51\'i bu pencerede yatırmış ve himmet listelerinde adı var.', '22 sanıkta hesap dışında hiçbir bulgu yok.', 'Himmet paraları 39 şirket üzerinden yurt dışına aktarılmış.'], hl: [1, 2, 3] },
      lines: [['ic', 'Elli bir kişi çağrıyla birlikte para yatırmış ve listede. Yirmi iki kişinin ise yalnızca bir hesabı var.']], note: 'MASAK: 73 hesap sahibinden 51\'i talimatla yatırmış; 22\'sinde başka bulgu yok. Para 39 şirketle yurt dışına.', ev: 10, flag: { basBanka: 1, basMasak: 1 } },
    { id: 'sis', icon: 'video', label: 'Sis Gecesi kayıtları', sub: 'Telsiz ve kamera', exhibit: { t: 'doc', title: 'SIS GECESİ TESPİT TUTANAĞI', sub: 'Telsiz, kamera, Fısıltı', lines: ['38 sanık o gece görevli. 31\'i Fısıltı\'daki “Emniyet-4” grubunda.', 'Televizyon binası kamerası: Baskını yapan 9 kişi; ikisi silah kullanıyor.', '7 polis memuru grupta yok; telsizde “yazılı emir” sormuşlar, amirleri “sözlü” demiş.'], hl: [0, 1, 2] },
      lines: [['ic', 'Otuz bir kişi ne yaptığını biliyordu. Yedi kişi ise amirine güvenip arabaya binmiş.']], note: 'Sis Gecesi: 38 görevliden 31\'i örgüt grubunda; 7 memur grupta değil, yazılı emir sormuş.', ev: 10, flag: { basSisKayit: 1, basSis: 1 } },
    { id: 'omer', icon: 'speak', label: 'Genç polisi dinle', sub: 'Ömer Taşçı', stand: 'bsomer',
      lines: [['bsomer', 'Komiserim “bakanlığa koruma” dedi. Ben de bindim. Lojmanın önüne gelince durumu anladım, telsizden merkezi aradım. O kayıt da var.', { e: 'scared' }]], note: 'Genç polis: “koruma” denerek götürülmüş; anlayınca merkezi aramış.', ev: 2 },
    { id: 'yasin2', icon: 'witness', label: 'İtirafçıyı tanık olarak dinle', sub: 'Yasin Oral', stand: 'bsyasin',
      lines: [['bsyasin', 'Sorular sınavdan bir hafta önce gelirdi. Evlerde gece çözerdik, sabah kâğıtları yakardık. Ben de böyle girdim. On iki yıl “abi” oldum.', { e: 'scared' }]], note: 'İtirafçı: sorular sınavdan bir hafta önce sohbet evlerine gelirdi.', ev: 8, flag: { basItiraf: 1 } }
  ],
  events: {
    2: async A => { await A.lines([['katip', 'Başkanım, savunma avukatlarından 60\'ı aynı dilekçeyle “Fısıltı verisinin delil dışı bırakılmasını” istedi.']]); A.press('kamuoyu', { label: 'Kamuoyu: delil tartışması', up: 8, down: 10, okT: 'Hukukçular ara kararı “özenli” buldu.', badT: '“Basamak davası çökertiliyor mu?” tartışması.' }); }
  },
  closing: [
    ['savci', 'Uygulama kaydı, IP kaydı, sınav raporu ve itiraf birbirini doğruluyor. Delillerin hükme esas alınmasını talep ederim.'],
    ['kerem', 'Uygulama kaydı hukuka aykırıdır, delil dışı bırakılmalıdır.'],
    ['murat', 'En azından tek başına hiçbir şey ispat etmez.']
  ],
  V: [
    { id: 'birlikte', label: 'Fısıltı kayıtları diğer delillerle birlikte değerlendirilsin', sub: S => bF(S, 'basHts') ? 'IP eşleşmesiyle doğrulanan kayıt delildir' : 'IP raporu henüz incelenmedi', decree: 'Fısıltı tespit tutanaklarının, IP eşleşme raporu ve diğer delillerle birlikte DEĞERLENDİRİLMESİNE; eşleşmesi bulunmayan 14 kullanıcı yönünden tek başına hükme esas alınmamasına, esas hakkında mütalaa için duruşmanın ERTELENMESİNE,', ok: S => bF(S, 'basHts'), why: 'IP eşleşmesi incelenmeden uygulama kaydının doğrulandığı kabul edildi.', vic: 6, kam: true, short: 'Delil birlikte değerlendirilecek',
      paper: { head: 'Basamak davasında kritik ara karar', sub: 'Fısıltı kayıtları IP verisiyle birlikte delil sayıldı', body: '21 gün süren ikinci celsenin sonunda mahkeme, şifreli uygulama kayıtlarını operatör verileriyle doğrulandığı ölçüde delil kabul etti.\nEşleşmesi olmayan 14 kullanıcı için kayıt tek başına yeterli sayılmadı.\nSavcılık esas hakkındaki mütalaasını bir sonraki celsede açıklayacak.' }, epi: 'Ara karar istinaf incelemesinde örnek gösterildi.' },
    { id: 'tek', label: 'Fısıltı kaydı tek başına yeterli', sub: 'Listede olan örgüt üyesidir', decree: 'Fısıltı tespit tutanaklarının tek başına HÜKME ESAS ALINMASINA, mütalaa için duruşmanın ERTELENMESİNE,', ok: () => false, why: 'Zinciri tartışmalı bir kayıt, doğrulanmadan tek başına mahkûmiyete yetmez.', vic: -4, kam: true, short: 'Fısıltı tek başına yeterli',
      paper: { head: 'Basamak davasında “Fısıltı” kararı', sub: 'Uygulama kaydı tek başına delil sayıldı', body: 'Mahkeme şifreli uygulama kayıtlarını tek başına yeterli buldu. Hukukçular kararın istinafta tartışılacağını söylüyor.' }, epi: 'Karar sonradan istinafın gerekçesinde eleştirildi.' },
    { id: 'dislat', label: 'Fısıltı kaydı delil dışı', sub: 'Yurt dışından, zincirsiz', decree: 'Fısıltı tespit tutanaklarının hukuka aykırı delil olarak DOSYADAN ÇIKARILMASINA,', ok: () => false, why: 'Kayıt, ülkedeki operatör verisiyle doğrulanabiliyordu; tamamen dışlamak delilleri birlikte değerlendirme yükümlülüğüne aykırıydı.', vic: -6, kam: false, short: 'Fısıltı delil dışı',
      paper: { head: 'Basamak davasında Fısıltı delil dışı', sub: 'Savcılık karara itiraz etti', body: 'Mahkeme şifreli uygulama kayıtlarını dosyadan çıkardı. Katılan avukatları kararı “davanın omurgasının kırılması” olarak niteledi.' }, react: [['bsgulay', 'Bu dosyada hiç kimse bir şey yapmamış olacak, öyle mi?', { e: 'grief' }]], epi: 'Savcılığın itirazı üzerine kayıtlar yeniden dosyaya alındı.' }
  ],
  th: 'Basamak davasında deliller', ts: '487 sanıklı davada şifreli uygulama kayıtları, sınav raporu ve banka analizi okunuyor.'
});

/* ---- 3. celse: mütalaa, son sözler, hüküm ---- */
const BAS3 = Object.assign({}, BAS_BASE, {
  id: 'basamak3', title: 'Basamak Davası · Karar', seed: 177, ev: 40, time: 4,
  info: BAS_INFO.concat([['Bu celse', 'Mütalaa, savunmalar, son sözler, hüküm']]),
  summary: 'Savcılık 3.100 sayfalık esas hakkındaki mütalaasını açıkladı. Savunmalar, 487 sanığın son sözleri dört gün sürdü. Hüküm sanık grupları hâlinde kurulacak: yönetim, Sis Gecesi\'ni uygulayanlar, sınav ağı, kurumlardaki mensuplar, finans ve hakkında yalnızca banka kaydı olanlar. Her suç ayrı, cezalar toplanır.',
  tags: [['devlet', 'Ülke kararı bekliyor'], ['kamuoyu', '487 sanık'], ['delil', 'Grup grup hüküm']],
  truth: 'Yapı bir darbe teşebbüsünde bulundu. Ama herkes aynı suçu işlemedi; hukuk, her sanığı kendi eylemiyle yargılamayı istiyordu.',
  intro: [
    ['katip', '2026/500 esas, karar duruşması. Mütalaa okundu, savunmalar ve son sözler tamamlandı. Hüküm için hazırız, Başkanım.'],
    ['ic', 'Dört gün boyunca 487 kişi tek tek ayağa kalktı. Kimi bir dakika konuştu, kimi bir saat.']
  ],
  actions: [
    { id: 'mutalaa', icon: 'doc', label: 'Mütalaa özeti', sub: 'Savcılık talepleri', exhibit: { t: 'doc', title: 'ESAS HAKKINDA MÜTALAA', sub: '3.100 sayfa', lines: ['Yönetim ve Sis Gecesi: CK 309, ağırlaştırılmış müebbet; ölümler için ayrıca.', 'Sınav ağı ve kurum mensupları: CK 314/2, örgüt üyeliği.', 'Finans: CK 314/2 ve terörün finansmanı.', 'Yalnızca hesap kaydı olan 22 sanık: BERAAT talebi.', 'Yazılı emir soran 7 memur: BERAAT talebi.'], hl: [3, 4] },
      lines: [['ic', 'Savcı bile herkes için ceza istemiyor.']], note: 'Mütalaa: 22 hesap sahibi ve 7 memur için savcılık da beraat istiyor.', ev: 4, flag: { basMutalaa: 1 } },
    { id: 'sonsabri', icon: 'speak', label: 'Son söz: Sabri Duman', stand: 'bsabri', lines: [['bsabri', 'Tarih bizi başka yazacak.', { e: 'stern' }]] },
    { id: 'songokhan', icon: 'speak', label: 'Son söz: Gökhan Arslan', stand: 'bsgokhan', lines: [['bsgokhan', 'Sınava sorularla girdim. Kimseye söyleyemedim. Etkin pişmanlıktan yararlanmak istiyorum.', { e: 'sad' }]], note: 'Komiser son sözünde sorularla sınava girdiğini kabul etti.', ev: 4 },
    { id: 'sonzehra', icon: 'speak', label: 'Son söz: Zehra Kılıç', stand: 'bszehra', lines: [['bszehra', 'Ben yirmi yıldır öğretmenim. Hesabımı bile ben açmadım.', { e: 'sad' }]] },
    { id: 'songulay', icon: 'witness', label: 'Katılanın son sözü', sub: 'Gülay Tan', stand: 'bsgulay', lines: [['bsgulay', 'Kim ne yaptıysa onu ödesin. Ben bunu istiyorum.', { e: 'grief' }]] }
  ],
  events: {
    1: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Ülke bu kararı izliyor.', 'Beraat çıkarsa kimse anlamaz.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: hiç beraat çıkmasın', up: 12, down: 12, reply: r, okT: 'Yukarısı memnun: “Tek bir beraat yok.”', badT: '“Darbecilere beraat” cümlesi bir yerde not edildi.' }); },
    2: async A => { await A.lines([['katip', 'Başkanım, kampüsün önünde binlerce kişi var. Televizyonlar karar anını canlı verecek.'], ['@sfx', 'murmur']]); A.press('kamuoyu', { label: 'Kamuoyu: hesap sorulsun', up: 14, down: 16, okT: 'Katılanlar kararı ayakta dinledi.', badT: '“Basamak davası sulandırıldı” tepkisi.' }); }
  },
  closing: [
    ['savci', 'Her sanık kendi eylemiyle. Mütalaamızı tekrar ediyoruz.'],
    ['kerem', 'Hepsi için beraat istemiyoruz. Her biri için ayrı bir karar istiyoruz.']
  ],
  cblocks: S => {
    const sk = bF(S, 'basSisKayit'), bk = bF(S, 'basBanka'), strong = bF(S, 'basFisilti') && bF(S, 'basHts');
    const B = [
      { key: 'bsabri', name: 'A · Yönetim (7 sanık)', role: 'Sabri Duman ve 6 bölge/kurum sorumlusu', counts: [
        { id: 'darbe', t: 'Anayasal düzeni ortadan kaldırmaya teşebbüs', law: 'CK 309 · yönetim, 7 sanık', n: 7, ev: S => 40 + (bF(S, 'basSis') ? 15 : 0) + (bF(S, 'basItiraf') ? 15 : 0) + (bF(S, 'basSabri') ? 5 : 0), opts: [{ id: 'agm', l: 'Ağırlaştırılmış müebbet', agm: 1 }, { id: 'ber', l: 'Beraat' }] },
        { id: 'yon', t: 'Silahlı örgüt yöneticiliği', law: 'CK 314/1 · 7 sanık', n: 7, ev: S => 45 + (bF(S, 'basItiraf') ? 15 : 0) + (strong ? 10 : 0), opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 15 }, { id: 'ber', l: 'Beraat' }] }] },
      { key: 'bscemil', name: 'B · Sis Gecesi', role: 'Cemal Toker ve gece görevli olup örgüt grubunda olanlar', counts: [
        { id: 'darbe', t: 'Anayasal düzeni ortadan kaldırmaya teşebbüs', law: `CK 309 · Sis Gecesi, ${sk ? 31 : 38} sanık`, n: sk ? 31 : 38, ev: S => 40 + (bF(S, 'basSis') ? 15 : 0) + (bF(S, 'basItiraf') ? 10 : 0) + (sk ? 15 : 0), opts: [{ id: 'agm', l: 'Ağırlaştırılmış müebbet', agm: 1 }, { id: 'ber', l: 'Beraat' }] },
        { id: 'olum', t: 'Kasten öldürme (televizyon binası)', law: 'CK 82 · 9 sanık × 2 ölüm', n: 18, ev: S => 45 + (bF(S, 'basSis') ? 10 : 0) + (sk ? 20 : 0), opts: [{ id: 'agm', l: 'Ağırlaştırılmış müebbet', agm: 1 }, { id: 'ber', l: 'Beraat' }] }] }
    ];
    if (sk) B.push({ key: 'bsomer', name: 'B2 · Yazılı emir soran 7 memur', role: 'Ömer Taşçı ve 6 polis memuru', counts: [
      { id: 'darbe', t: 'Darbe teşebbüsüne iştirak (yazılı emir soranlar)', law: 'CK 309 · 7 polis memuru', n: 7, ev: () => 30, opts: [{ id: 'agm', l: 'Ağırlaştırılmış müebbet', agm: 1 }, { id: 'ber', l: 'Beraat' }] }] });
    B.push(
      { key: 'bsferit', name: 'C · Sınav ağı (41 sanık)', role: 'Ferit Akgün ve soru sızdıranlar', counts: [
        { id: 'uye', t: 'Silahlı örgüt üyeliği', law: 'CK 314/2 · sınav ağı, 41 sanık', n: 41, ev: S => 40 + (bF(S, 'basSinav') ? 20 : 0) + (bF(S, 'basItiraf') ? 5 : 0), opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 7, m: 6 }, { id: 'ber', l: 'Beraat' }] },
        { id: 'sahte', t: 'Sınav sorularını sızdırma (resmî belgede sahtecilik)', law: 'CK 204 · 41 sanık', n: 41, ev: S => 40 + (bF(S, 'basSinav') ? 25 : 0), opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 5 }, { id: 'ber', l: 'Beraat' }] }] },
      { key: 'bsgokhan', name: 'D · Kurumlardaki mensuplar', role: 'Gökhan Arslan ve sorularla göreve girenler', counts: [
        { id: 'uye', t: 'Silahlı örgüt üyeliği (kurumlardaki mensuplar)', law: `CK 314/2 · ${bk ? 340 : 289} sanık`, n: bk ? 340 : 289, ev: S => 35 + (bF(S, 'basFisilti') ? 10 : 0) + (bF(S, 'basHts') ? 15 : 0) + (bF(S, 'basSinav') ? 5 : 0), opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 6, m: 3 }, { id: 'ber', l: 'Beraat' }] }] },
      { key: 'bshaluk', name: 'E · Finans (39 sanık)', role: 'Haluk Sever, banka ve şirket yöneticileri', counts: [
        { id: 'uye', t: 'Silahlı örgüt üyeliği', law: 'CK 314/2 · finans, 39 sanık', n: 39, ev: S => 40 + (bF(S, 'basMasak') ? 20 : 0) + (bF(S, 'basItiraf') ? 5 : 0), opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 7, m: 6 }, { id: 'ber', l: 'Beraat' }] },
        { id: 'fin', t: 'Terörün finansmanı', law: '6415 s. Kanun · 39 sanık', n: 39, ev: S => 40 + (bF(S, 'basMasak') ? 25 : 0), opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 5 }, { id: 'ber', l: 'Beraat' }] }] },
      { key: 'bszehra', name: 'F · Yalnızca banka kaydı olanlar', role: 'Zehra Kılıç ve hakkında başka bulgu olmayanlar', counts: [
        { id: 'uye', t: 'Silahlı örgüt üyeliği (yalnızca banka kaydı)', law: `CK 314/2 · ${bk ? 22 : 73} sanık`, n: bk ? 22 : 73, ev: () => 32, opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 6, m: 3 }, { id: 'ber', l: 'Beraat' }] }] }
    );
    return B;
  },
  resolve(S, sel) {
    const cb = this.cblocks(S), J = countsJudge(S, cb, sel);
    let convP = 0, berP = 0;
    cb.forEach(b => { const n = b.counts[0].n, any = b.counts.some(ct => isConv(ct.opts.find(o => o.id === sel[b.key][ct.id]))); if (any) convP += n; else berP += n; });
    const allIn = berP === 0;
    const reasons = judge(S, { legal: J.legal, vic: (J.legal ? 14 : -6) + (allIn ? -4 : 0), dev: allIn, kam: convP >= 400 }).slice(1);
    const paper = { kick: 'Basamak davası', head: allIn ? `Basamak davasında karar: 487 sanığın 487'si mahkûm` : `Basamak davasında karar: ${convP} sanığa hapis, ${berP} beraat`, sub: `Toplam ${J.conv} suç için mahkûmiyet; ${cb.map(b => J.defs[b.key].str).filter(s => s !== 'ceza yok').length} sanık grubunda ceza`, body: `Üç celse ve 34 duruşma günü süren davada karar açıklandı. Yönetim kadrosuna ve Sis Gecesi sanıklarına ${J.defs.bsabri.str === 'ceza yok' ? 'beraat' : J.defs.bsabri.str.split(' + ')[0]} verildi.\nKarar televizyonlardan canlı yayımlandı. Gülay Tan kararı ayakta dinledi.`, photo: 'bsabri', expr: 'stern' };
    const react = [['@sfx', 'murmur'], ['ic', allIn ? 'Salonun her köşesinde aynı anda ağlama sesi. Zehra Kılıç dizlerinin üstüne çöküyor.' : 'Jandarma sanıkları sıra sıra dışarı çıkarıyor. Beraat edenlerin sırası en arkada; çoğu yerinden kalkamıyor.'], ['bsgulay', 'Kim ne yaptıysa...', { e: 'grief' }]];
    const epi = (J.legal ? 'Yargıtay kararı iki yıl sonra büyük ölçüde onadı. ' : 'Yargıtay kararı kısmen bozdu; dosyanın bir bölümü yeniden görüldü. ') + 'Kamu Sınav Kurumu 2009–2016 arasındaki dört sınavın sonuçlarını iptal etti; 1.900 memur ihraç edildi. 112 firari için kırmızı bülten çıkarıldı.';
    return { label: `${convP} mahkûm · ${berP} beraat`, legal: J.legal, ist: J.ist, sicil: J.sicil, reasons, paper, react, epi, flag: { basamakV: convP + '/' + berP } };
  },
  th: 'Basamak davasında karar günü', ts: '487 sanıklı davada hüküm açıklanacak. Kampüsün önünde binlerce kişi var.'
});
if (BASAMAK_ON) [BAS1, BAS2, BAS3].forEach(c => { ALLC[c.id] = c; TEASER[c.id] = { head: c.th, sub: c.ts }; });
