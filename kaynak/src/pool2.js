/* ---------- dava havuzu, ikinci dalga: 5 büyük dava, 10 yeni şablon, 10 seri dosya ---------- */
Object.assign(CH, {
  tarkan: { name: 'Tarkan Yel', role: 'Sanık · kurye, 23', expr: 'scared', p: { skin: SK.light, hair: { s: 'messy', c: HC.brown }, jaw: 'narrow', outfit: { t: 'jacket', c: '#2f3a46', s: '#cfd3da' } } },
  cevriye: { name: 'Cevriye Aktaş', role: 'Mağdur · emekli terzi, 71', expr: 'sad', p: { skin: SK.light, scarf: '#6a4a5a', age: 3, jaw: 'round', outfit: { t: 'cardigan', c: '#5a4a3a', s: '#e0dad0' } } },
  sena: { name: 'Dr. Sena Korkmaz', role: 'Sanık · asistan hekim, 29', expr: 'sad', p: { skin: SK.pale, hair: { s: 'long', c: HC.brown }, jaw: 'oval', outfit: { t: 'blazer', c: '#d9dee3' } } },
  ilker: { name: 'İlker Demirel', role: 'Katılan · ölen hastanın oğlu', expr: 'angry', p: { skin: SK.tan, hair: { s: 'short', c: HC.black }, beard: 'stubble', jaw: 'square', outfit: { t: 'coat', c: '#2a2a2a' } } },
  ugur: { name: 'Uğur Tanrıverdi', role: 'Sanık · şantiye sorumlusu, 35', expr: 'stern', p: { skin: SK.olive, hair: { s: 'buzz', c: HC.black }, beard: 'thick', jaw: 'square', outfit: { t: 'leather', c: '#1d1a18', s: '#333' } } },
  perihan: { name: 'Perihan Sezgin', role: 'Mağdur · emekli öğretmen, 82', expr: 'sad', p: { skin: SK.light, hair: { s: 'bun', c: HC.white }, glasses: 'round', age: 3, jaw: 'round', outfit: { t: 'cardigan', c: '#4a5a6a', s: '#e0dad0' } } },
  basak: { name: 'Başak Er', role: 'Sanık · sosyal medya fenomeni, 27', expr: 'smug', p: { skin: SK.light, hair: { s: 'long', c: HC.blond }, jaw: 'oval', outfit: { t: 'blazer', c: '#b77a92' }, extra: ['chain'] } },
  nihatk: { name: 'Nihat Kara', role: 'Sanık · kulüp başkanı, 58', expr: 'smug', p: { skin: SK.tan, hair: { s: 'balding', c: HC.gray }, beard: 'mustache', beardC: HC.gray, age: 2, fat: 1, jaw: 'round', outfit: { t: 'suitopen', c: '#1e3a2a', s: '#e8e2d4' } } },
  ezgi: { name: 'Ezgi Demir', role: 'Katılan · hakem, 24', expr: 'neutral', p: { skin: SK.light, hair: { s: 'bob', c: HC.dark }, jaw: 'oval', outfit: { t: 'jacket', c: '#1a1a1a', s: '#e9c43a' } } }
});
const PRESS_K = (label, up, down, okT, badT) => A => A.press('kamuoyu', { label, up, down, okT, badT });

/* 1 · Annemin Sesi ------------------------------------------------ */
const C_SES = {
  id: 'ses', title: 'Annemin Sesi', no: '2026/287', crime: 'Nitelikli dolandırıcılık (CK 158/1-f)',
  def: 'tarkan', lawyer: 'elif', cmp: 'cevriye', detained: true, audience: .6, tone: 'noon', time: 4, clock: 600, seed: 71, stamp: 'TUTUKLU',
  info: [['Sanık', 'Tarkan Yel, 23, kurye'], ['Mağdur', 'Cevriye Aktaş, 71'], ['Zarar', '340 bin ₺, nakit'], ['Yöntem', 'Yapay zekâ ile taklit edilen ses']],
  summary: 'Cevriye Aktaş\'ı “oğlunun sesiyle” arayan biri, kaza yaptığını ve acil para gerektiğini söyledi. Kapıya gelen genç bir kurye 340 bin ₺\'yi teslim aldı. O kurye, sanık Tarkan Yel. Ses yapay zekâyla üretilmişti; arayanlar hâlâ bulunamadı.',
  tags: [['kamuoyu', 'Yaşlılar hedefte'], ['delil', 'Mesaj kayıtları'], ['para', 'Para bulunamadı']],
  ev: 40, truth: 'Tarkan, ne taşıdığını biliyordu. İlk teslimattan sonra mesajla “bu dolandırıcılık abi” yazmış, “sorma, payını al” cevabını almış ve devam etmişti.',
  intro: [
    ['katip', '2026/287 esas. Tutuklu sanık Tarkan Yel ve müdafii Av. Elif Yalçın hazır. Mağdur Cevriye Aktaş salonda.'],
    ['ic', 'Cevriye Hanım çantasını kucağında iki eliyle tutuyor. Bir daha kimseye vermeyecekmiş gibi.'],
    ['savci', 'Sanık, yurt dışından yönetilen bir şebekenin sahadaki eli. Sesi makine taklit etti, parayı sanık aldı.'],
    ['elif', 'Müvekkilim bir kargo işi sandı. Telefonu tutan, sesi taklit eden o değil.']
  ],
  actions: [
    { id: 'sanik', icon: 'speak', label: 'Sanığı dinle', sub: 'Tarkan Yel', stand: 'tarkan',
      lines: [['tarkan', 'İnternette ilan vardı Başkanım: “Belge teslimi, günlük 15 bin.” Adres verdiler, paketi aldım, bıraktım.', { e: 'scared' }], ['tarkan', 'Paketin içinde para olduğunu bilmiyordum.']],
      qs: [
        { q: 'Kaç teslimat yaptın?', lines: [['tarkan', '...Yedi. Belki sekiz.', { e: 'scared' }], ['ic', 'Yedi yaşlı kapısı. Yedi “belge”.']], note: 'Sanık en az yedi teslimat yapmış.', ev: 8 },
        { q: 'Teslim aldığın kişilerin yaşı?', lines: [['tarkan', 'Hepsi... yaşlıydı. Hepsi ağlıyordu.', { e: 'sad' }]], note: 'Teslimat yapılanların hepsi yaşlı ve ağlıyormuş.', ev: 6 }
      ] },
    { id: 'cevriye', icon: 'witness', label: 'Mağduru dinle', sub: 'Cevriye Aktaş', stand: 'cevriye',
      lines: [['cevriye', 'Oğlumun sesiydi Başkanım. “Anne” deyişi bile. Ağlıyordu. Kaza yapmış, birini yaralamış...', { e: 'sad' }], ['cevriye', 'Kırk yıl terzilik yaptım. Her kuruşu dikiş makinesinin başında kazandım. Kapıya bu çocuk geldi. Çok kibar bir çocuktu.']],
      note: 'Mağdur sesi oğlunun sesi sanmış; para kırk yıllık birikimi.' },
    { id: 'mesaj', icon: 'phone', label: 'Telefon incelemesi', sub: 'Sanığın mesajları', exhibit: { t: 'chat', title: 'İşveren (kayıtsız numara)', msgs: [['in', 'Adres: Gül Sk. 14. Teyzeye “oğlunun arkadaşıyım” de.', '10:02'], ['out', 'abi bu dolandırıcılık değil mi', '10:04'], ['in', 'Sorma. Payını al. Soru sorarsan iş biter.', '10:05'], ['out', 'tamam', '10:06']] },
      lines: [['ic', '“Abi bu dolandırıcılık değil mi.” İlk teslimattan önce yazmış.'], ['elif', 'Sayın Başkan, müvekkilim korkmuştu...', { e: 'sad' }]], note: 'Mesajlar: Sanık işin dolandırıcılık olduğunu ilk teslimattan önce sormuş ve devam etmiş.', ev: 28 },
    { id: 'ses', icon: 'doc', label: 'Bilirkişi: ses analizi', sub: 'Arama kaydı', exhibit: { t: 'doc', title: 'BİLİRKİŞİ RAPORU · SES ANALİZİ', sub: 'Arama kaydı, 21.10.2026', lines: ['Sesin %97 olasılıkla yapay zekâ ile üretildiği değerlendirilmiştir.', 'Arama yurt dışı kaynaklı bir internet hattından yapılmıştır.', 'Sanığın sesi ile kayıttaki ses arasında benzerlik yoktur.'], hl: [0, 2] },
      lines: [['ic', 'Sesi Tarkan üretmemiş. Ama parayı o almış.']], note: 'Ses yapay; sanık arayan kişi değil.', ev: 4 },
    { id: 'banka', icon: 'doc', label: 'Ödeme kayıtları', sub: 'Sanığın hesabı', exhibit: { t: 'doc', title: 'HESAP HAREKETLERİ · T. YEL', sub: 'Ekim 2026', lines: ['8 ayrı kripto para yatırımı: toplam 118.000 ₺', 'Her teslimatın ertesi günü', 'Önceki altı ay toplam hesap hareketi: 9.400 ₺'], hl: [1] },
      lines: [['ic', 'Her teslimattan sonra cebine para girmiş. Kargoculuğun bu kadar kazandırdığı görülmemiş.']], note: 'Her teslimatın ertesi günü sanığa ödeme girmiş.', ev: 10 }
  ],
  events: { 3: PRESS_K('Kamuoyu: yaşlılar için örnek ceza', 10, 10, 'Emekli dernekleri kararı paylaştı: “Kapıyı açmadan önce arayın.”', '“Dolandırıcıya kolaylık” yorumları yağdı.') },
  closing: [
    ['savci', 'Sanık sormuş, cevabı almış ve devam etmiş. Bu, bilerek işlenmiş bir dolandırıcılıktır.'],
    ['elif', 'Müvekkilim bir piyon. Asıl suçlular yurt dışında gülüyor. En azından yardım etmekten hüküm kurulsun.'],
    ['tarkan', 'Cevriye Teyze... Özür dilerim. Gerçekten.', { e: 'sad' }]
  ],
  verdicts: () => [
    { id: 'mahk', range: [36, 120], label: 'Mahkûmiyet: dolandırıcılığa iştirak', sub: '4 yıl 2 ay hapis', decree: 'Sanık Tarkan Yel\'in CK 158/1-f uyarınca 4 YIL 2 AY HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
    { id: 'yard', label: 'Mahkûmiyet: yardım eden', sub: '2 yıl 1 ay hapis', decree: 'Sanık Tarkan Yel\'in CK 158/1-f ve 39 uyarınca yardım eden sıfatıyla 2 YIL 1 AY HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
    { id: 'ber', label: 'Beraat', sub: 'Kast ispatlanamadı', decree: 'Sanık Tarkan Yel\'in üzerine atılı suçu işlediği sabit olmadığından BERAATİNE,' }
  ],
  resolve(S, v) {
    const enough = S.ev >= 60, legal = v === 'ber' ? !enough : v === 'mahk' ? enough : S.ev >= 45;
    const why = v === 'ber' ? 'Mesajlar kastı açıkça gösteriyordu.' : v === 'mahk' ? 'Kast ispatlanmadan tam ceza verildi.' : 'Yardım için bile delil yetersizdi.';
    const reasons = judge(S, { legal, legalWhy: why, vic: v === 'mahk' ? 6 : v === 'yard' ? 8 : -10, kam: v !== 'ber' });
    const paper = v === 'ber' ? { kick: 'Adliye', head: 'Ses dolandırıcılığında beraat', sub: 'Kurye “bilmiyordum” dedi, mahkeme ikna oldu', body: 'Yapay zekâyla taklit edilen sesle 71 yaşındaki bir kadından 340 bin ₺ alan şebekenin kuryesi beraat etti.\nEmekli dernekleri karara tepki gösterdi.', photo: 'tarkan' }
      : { kick: 'Adliye', head: 'Sahte sesin kuryesine hapis', sub: v === 'mahk' ? '4 yıl 2 ay: “Sordu, öğrendi, devam etti”' : '2 yıl 1 ay: Mahkeme “yardım eden” dedi', body: 'Yaşlıları çocuklarının taklit edilmiş sesiyle arayan şebekenin kuryesi Tarkan Yel cezaya çarptırıldı.\nMahkeme, sanığın ilk teslimattan önce “bu dolandırıcılık değil mi” diye sorduğu mesajı kararda öne çıkardı.', photo: 'cevriye' };
    const react = v === 'ber' ? [['ic', 'Cevriye Hanım çantasına sarılıyor. Tarkan kimseye bakmadan çıkıyor.']] : [['cevriye', 'Paramı istemiyorum artık. Bir daha kimsenin annesinin kapısını çalmasın, yeter.', { e: 'sad' }], ['ic', 'Tarkan başını öne eğiyor.']];
    const epi = v === 'ber' ? 'Tarkan bir yıl sonra başka bir şehirde, aynı işten yeniden yakalandı.' : 'Para hiç bulunamadı. Cevriye Hanım\'ın komşuları onun için bir dikiş makinesi aldı.';
    return { label: { mahk: 'Mahkûmiyet, 4 yıl 2 ay', yard: 'Yardım eden, 2 yıl 1 ay', ber: 'Beraat' }[v], legal, legalWhy: why, reasons, paper, react, epi, flag: { sesV: v } };
  }
};

/* 2 · 36 Saat ------------------------------------------------ */
const C_ASISTAN = {
  id: 'asistan', title: '36 Saat', no: '2026/302', crime: 'Taksirle öldürme (CK 85)',
  def: 'sena', lawyer: 'elif', cmp: 'ilker', detained: false, audience: .7, tone: 'noon', time: 4, clock: 570, seed: 83,
  info: [['Sanık', 'Dr. Sena Korkmaz, 29'], ['Ölen', 'Hüsnü Demirel, 67'], ['Yer', 'Boğazkent Devlet Hastanesi, acil'], ['Durum', 'Tutuksuz']],
  summary: 'Acil serviste nöbetteki asistan hekim, kalp hastası Hüsnü Demirel\'e on katı dozda ilaç yazdı; hasta iki saat sonra öldü. Hekim, o an 34 saattir kesintisiz nöbette olduğunu söylüyor.',
  tags: [['kamuoyu', 'Sağlıkçılar ikiye bölündü'], ['delil', 'Kusur raporu'], ['devlet', 'Bakanlık izliyor']],
  ev: 55, truth: 'Doz hatası gerçekti ve Sena\'nın imzasıyla yazıldı. Ama nöbet çizelgesini başhekim kendisi değiştirmiş, iki hekimin işini tek hekime yüklemişti.',
  intro: [
    ['katip', '2026/302 esas. Sanık Dr. Sena Korkmaz ve müdafii Av. Elif Yalçın hazır. Ölen Hüsnü Demirel\'in oğlu İlker Demirel katılan sıfatıyla hazır.'],
    ['ic', 'Salonun bir yanında beyaz önlüklü kalabalık; öbür yanında Demirel ailesi. Aralarında iki metre boşluk var.'],
    ['savci', 'Bir hekim, bir ilacı on kat fazla yazdı ve bir hasta öldü. Yorgunluk taksiri ortadan kaldırmaz.'],
    ['elif', 'Kaldırmaz. Ama kimin taksiri? Bu salonda olması gereken bir kişi daha var: Başhekim.']
  ],
  actions: [
    { id: 'sena', icon: 'speak', label: 'Sanığı dinle', sub: 'Dr. Sena Korkmaz', stand: 'sena',
      lines: [['sena', 'Hatayı ben yaptım. Bir sıfırı fazla yazdım. Bunu inkâr etmiyorum.', { e: 'sad' }], ['sena', 'O gece acilde tek hekimdim. Altmış iki hasta vardı. Saat sabahın beşiydi ve otuz dördüncü saatimdi.']],
      qs: [
        { q: 'Neden tek hekimdiniz?', lines: [['sena', 'Çizelgede iki kişiydik. Bir gün önce başhekim arkadaşımı polikliniğe aldı. “İdare edersin” dedi.', { e: 'sad' }]], note: 'Çizelge son anda başhekim tarafından değiştirilmiş.', ev: 4, flag: { bashekim: 1 } }
      ] },
    { id: 'ilker', icon: 'witness', label: 'Katılanı dinle', sub: 'İlker Demirel', stand: 'ilker',
      lines: [['ilker', 'Babam yürüyerek girdi o hastaneye. Kendi ayağıyla. Bana “çay koy, geliyorum” dedi.', { e: 'angry' }], ['ilker', 'Yorgunmuş. Hepimiz yorgunuz. Ben de taksi şoförüyüm, on iki saat çalışıyorum. Kimseyi öldürmedim.']],
      note: 'Katılan ağır ceza istiyor.' },
    { id: 'cizelge', icon: 'doc', label: 'Nöbet çizelgesi', sub: 'Acil servis, Kasım', exhibit: { t: 'doc', title: 'NÖBET ÇİZELGESİ · ACİL SERVİS', sub: '14–15 Kasım 2026', lines: ['Planlanan: Dr. S. Korkmaz + Dr. A. Kaya', 'Değişiklik (el yazısı): “Dr. Kaya poliklinikte. — Başhekim”', 'Dr. Korkmaz\'ın kesintisiz mesaisi: 36 saat'], hl: [1, 2] },
      lines: [['ic', 'El yazısıyla bir satır. Bir hekim eksildi, bir imza kaldı.']], note: 'Başhekim son anda ikinci hekimi almış; sanık 36 saat kesintisiz çalışmış.', ev: -4, flag: { bashekim: 1 } },
    { id: 'kusur', icon: 'doc', label: 'Bilirkişi: kusur raporu', sub: 'Adli Tıp', exhibit: { t: 'doc', title: 'ADLİ TIP · KUSUR RAPORU', sub: 'Dosya 2026/302', lines: ['Ölüm, yüksek doz ilaca bağlı kalp ritim bozukluğudur.', 'Dr. S. Korkmaz: 2/8 oranında kusurlu.', 'Hastane yönetimi (nöbet ve personel planlaması): 6/8 oranında kusurlu.'], hl: [1, 2] },
      lines: [['ic', 'Hekim kusurlu, ama kusurun büyük kısmı başka bir masada.']], note: 'Adli Tıp: Hekim 2/8, hastane yönetimi 6/8 kusurlu.', ev: 6 }
  ],
  events: { 2: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Hastane yönetimini dosyaya karıştırmak sağlık sistemini yıpratır.', 'Hekim hatası, hekim hatasıdır.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: yönetim dosyaya girmesin', up: 8, down: 10, reply: r, okT: 'Bakanlık dosyanın “sakin” kapanmasından memnun.', badT: 'Başhekim hakkındaki suç duyurusu bakanlıkta not edildi.' }); } },
  closing: [
    ['savci', 'Kusur oranı ne olursa olsun, kusur vardır. Sanığın cezalandırılmasını talep ederim.'],
    ['elif', 'Yorgunluğun da bir imzası var: Başhekimin el yazısı. Müvekkilim hakkında hükmün açıklanmasının geri bırakılmasını talep ederiz.'],
    ['sena', 'Hüsnü Bey\'in ailesinden özür dilerim. Her gece o sıfırı görüyorum.', { e: 'sad' }]
  ],
  verdicts: S => [
    { id: 'mahk', range: [24, 72], label: 'Mahkûmiyet', sub: '2 yıl hapis', decree: 'Sanık Sena Korkmaz\'ın CK 85/1 uyarınca 2 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
    { id: 'hagb', label: 'Mahkûmiyet, HAGB + başhekim hakkında suç duyurusu', sub: S.flags.bashekim ? 'Kusur oranı gözetilir, yönetim sorgulanır' : 'Başhekimin rolü dosyada henüz yok', dis: !S.flags.bashekim, decree: 'Sanık Sena Korkmaz\'ın CK 85/1 uyarınca 10 ay hapis cezası ile cezalandırılmasına, CMK 231 uyarınca HÜKMÜN AÇIKLANMASININ GERİ BIRAKILMASINA; hastane başhekimi hakkında SUÇ DUYURUSUNDA BULUNULMASINA,' },
    { id: 'ber', label: 'Beraat', sub: 'Sistem suçlu, hekim değil', decree: 'Sanık Sena Korkmaz\'ın BERAATİNE,' }
  ],
  resolve(S, v) {
    const legal = v !== 'ber', why = v === 'ber' ? 'Kusur oranı düşük de olsa hekimin kusuru vardı; beraat bozuldu.' : '';
    const reasons = judge(S, { legal, legalWhy: why, vic: v === 'hagb' ? 14 : v === 'mahk' ? 0 : -4, dev: v !== 'hagb', kam: v === 'mahk' });
    const paper = v === 'hagb' ? { kick: 'Adliye', head: '“Yorgunluğun da imzası var”', sub: 'Asistan hekime HAGB, başhekim hakkında suç duyurusu', body: 'Mahkeme, 36 saat nöbet tutan asistan hekimin kusurunu kabul etti ancak hükmü açıklamadı.\nKararda nöbet çizelgesini değiştiren başhekim hakkında suç duyurusunda bulunuldu. Sağlıkçılar kararı alkışladı.', photo: 'sena' }
      : v === 'mahk' ? { kick: 'Adliye', head: 'Asistan hekime 2 yıl hapis', sub: 'Demirel ailesi: “Adalet yerini buldu”', body: 'Acil serviste on kat doz yazan asistan hekim 2 yıl hapis cezası aldı.\nSağlık sendikaları kararın ardından adliye önünde beyaz önlüklerle oturma eylemi yaptı.', photo: 'ilker' }
        : { kick: 'Adliye', head: 'Doz hatasında beraat', sub: 'Mahkeme sistemi suçladı, aile tepkili', body: 'On kat doz hatasıyla bir hastanın ölümüne yol açan asistan hekim beraat etti.\nİlker Demirel: “Babam sistemin kurbanı mı oldu, kimse söylemiyor.”', photo: 'ilker' };
    const react = v === 'hagb' ? [['ilker', 'Babamı o başhekim mi öldürdü yani?', { e: 'angry' }], ['ic', 'Elif Yalçın başını sallıyor. İlker bir an duraklıyor, sonra oturuyor.']] : v === 'mahk' ? [['ic', 'Beyaz önlüklüler sessizce ayağa kalkıyor. Sena gözlerini kapatıyor.']] : [['ilker', 'Kimse suçlu değil. Babam kendi kendine öldü!', { e: 'angry' }]];
    const epi = v === 'hagb' ? 'Başhekim hakkında soruşturma açıldı. Acil servise ikinci nöbetçi kadrosu verildi. Sena, Hüsnü Bey\'in mezarına her yıl gidiyor.' : v === 'mahk' ? 'Sena mesleği bıraktı. Acil servisteki nöbet düzeni hiç değişmedi.' : 'Karar bozuldu. Dosya yeniden görüldü; başhekimin adı hiç geçmedi.';
    return { label: { mahk: 'Mahkûmiyet, 2 yıl', hagb: 'HAGB + suç duyurusu', ber: 'Beraat' }[v], legal, legalWhy: why, reasons, paper, react, epi, flag: { asistanV: v } };
  }
};

/* 3 · Son Kiracı ------------------------------------------------ */
const C_KIRACI = {
  id: 'kiraci', title: 'Son Kiracı', no: '2026/311', crime: 'Konut dokunulmazlığını ihlal (CK 116), tehdit (CK 106)',
  def: 'ugur', lawyer: 'murat', cmp: 'perihan', detained: false, audience: .65, tone: 'noon', time: 4, clock: 600, seed: 91,
  info: [['Sanık', 'Uğur Tanrıverdi, şantiye sorumlusu'], ['Mağdur', 'Perihan Sezgin, 82'], ['Yer', 'Çınarlı Apartmanı, dönüşüm alanı'], ['Müteahhit', 'Karahan Yapı']],
  summary: 'Kentsel dönüşüm alanında, anlaşma imzalamayan tek kiracı 82 yaşındaki Perihan Sezgin\'di. Bir sabah kapısı kırıldı, eşyaları sokağa atıldı. Sanık, Karahan Yapı\'nın şantiye sorumlusu.',
  tags: [['devlet', 'Belediyenin projesi'], ['kamuoyu', 'Mahalle ayakta'], ['para', 'Karahan Yapı']],
  ev: 45, truth: 'Kapıyı Uğur kırdırdı. Emri Karahan Yapı\'nın proje müdüründen aldı: “Kadını çıkarın, nasıl olursa.”',
  intro: [
    ['katip', '2026/311 esas. Sanık Uğur Tanrıverdi ve müdafii Av. Murat Tekin hazır. Mağdur Perihan Sezgin salonda.'],
    ['ic', 'Perihan Hanım\'ın elinde naylon bir poşet. İçinde kırık bir çerçeve: siyah beyaz bir düğün fotoğrafı.'],
    ['savci', 'Bir insanın evine zorla girildi, eşyası sokağa atıldı, “yarın yıkım var, içinde ol istersen” dendi.'],
    ['murat', 'Bina yıkım kararı almış, tahliye tebligatı yapılmıştı. Müvekkilim işini yaptı.', { e: 'smug' }]
  ],
  actions: [
    { id: 'ugur', icon: 'speak', label: 'Sanığı dinle', sub: 'Uğur Tanrıverdi', stand: 'ugur',
      lines: [['ugur', 'Tebligat gitmişti Başkanım. Kadın çıkmıyordu. Proje gecikiyordu. Her gün gecikmenin cezası var.', { e: 'stern' }], ['ugur', 'Kapıyı ben kırmadım. Çocuklar kırdı.']],
      qs: [
        { q: '“Çocuklar”a kim söyledi?', lines: [['ugur', '...Ben söyledim.', { e: 'stern' }], ['murat', 'Müvekkilim bir talimatı iletti, Sayın Başkan.']], note: 'Sanık kapının kırılması talimatını kendisinin verdiğini kabul etti.', ev: 12 },
        { q: 'Sana kim talimat verdi?', lines: [['ugur', 'Bunu söylersem işten atılırım Başkanım.', { e: 'scared' }], ['ic', 'Söylemiyor. Ama korkusu bir isim kadar açık.']], note: 'Sanık talimatın yukarıdan geldiğini ima ediyor.' }
      ] },
    { id: 'perihan', icon: 'witness', label: 'Mağduru dinle', sub: 'Perihan Sezgin', stand: 'perihan',
      lines: [['perihan', 'Elli bir yıl o evde oturdum. Rahmetli kocamla o duvarlara çivi çaktık. Kiramı hiç geciktirmedim.', { e: 'sad' }], ['perihan', 'Kapı kırıldığında sabah namazındaydım. Bana “Teyze, yarın yıkım var. İstersen içinde ol” dedi.']],
      note: 'Mağdur: “Yarın yıkım var, istersen içinde ol” dendi.', ev: 6 },
    { id: 'video', icon: 'video', label: 'Komşunun videosu', sub: 'Telefon kaydı', exhibit: { t: 'doc', title: 'VİDEO TESPİT TUTANAĞI', sub: 'Komşu E. Ş.\'nin telefonu, 06.12', lines: ['Sanık kapının önünde, üç işçiye kapıyı işaret ediyor.', 'Ses: “Kır şunu, eşyaları da aşağı.”', 'Mağdur merdivende, terlikle.'], hl: [1] },
      lines: [['ic', '“Kır şunu.” Sesi tanıyorsun; az önce kürsünün önünde konuşan ses.']], note: 'Video: Sanık “kır şunu” diye talimat veriyor.', ev: 20 },
    { id: 'mesaj', icon: 'phone', label: 'Sanığın telefonu', sub: 'Proje müdürüyle yazışma', exhibit: { t: 'chat', title: 'Proje Md. (Karahan Yapı)', msgs: [['in', 'Çınarlı\'daki kadın hâlâ içeride mi', '19:40'], ['out', 'Evet abi, tebligatı da almadı', '19:41'], ['in', 'Yarın sabah çıkarın. Nasıl olursa.', '19:42']] },
      lines: [['ic', '“Nasıl olursa.” Bir şirketin dilinde iki kelime.']], note: 'Karahan Yapı proje müdürü: “Yarın sabah çıkarın. Nasıl olursa.”', ev: 10, flag: { karahanEmir: 1 } }
  ],
  events: { 2: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Çınarlı dönüşümü belediyenin öncelikli projesi.', 'Bir şantiye sorumlusu yüzünden yüz aile evsiz kalmasın.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: projeyi durdurma', up: 10, down: 12, reply: r, okT: 'Belediye “makul karar” dedi.', badT: 'Karahan Yapı\'nın avukatları dosyanı didikliyor.' }); } },
  closing: [
    ['savci', 'Tahliye kararını mahkeme verir, şantiye vermez. Sanığın cezalandırılmasını talep ederim.'],
    ['murat', 'Müvekkilim bir çalışan. Proje durursa yüz aile mağdur olur.'],
    ['perihan', 'Ben bir şey istemiyorum. Fotoğrafımı geri versinler, camı kırık da olsa.', { e: 'sad' }]
  ],
  verdicts: S => [
    { id: 'mahk', range: [12, 36], label: 'Mahkûmiyet', sub: 'Konut dokunulmazlığı + tehdit, 1 yıl 8 ay', decree: 'Sanık Uğur Tanrıverdi\'nin CK 116 ve 106 uyarınca toplam 1 YIL 8 AY HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
    { id: 'suc', label: 'Mahkûmiyet + Karahan Yapı hakkında suç duyurusu', sub: S.flags.karahanEmir ? 'Talimat zincirini savcılığa gönder' : 'Talimatı gösteren delil henüz yok', dis: !S.flags.karahanEmir, decree: 'Sanık Uğur Tanrıverdi\'nin toplam 1 YIL 8 AY HAPİS CEZASI İLE CEZALANDIRILMASINA; talimat veren Karahan Yapı yöneticileri hakkında SUÇ DUYURUSUNDA BULUNULMASINA,' },
    { id: 'ber', label: 'Beraat', sub: 'Tahliye tebligatı vardı', decree: 'Sanık Uğur Tanrıverdi\'nin BERAATİNE,' }
  ],
  resolve(S, v) {
    const enough = S.ev >= 55, legal = v === 'ber' ? !enough : enough;
    const why = v === 'ber' ? 'Tebligat zorla girişe izin vermez; video açıktı.' : 'Mahkûmiyet için delil yetersizdi.';
    const reasons = judge(S, { legal, legalWhy: why, vic: v === 'suc' ? 14 : v === 'mahk' ? 8 : -14, dev: v === 'ber', kam: v !== 'ber' });
    const paper = v === 'ber' ? { kick: 'Adliye', head: 'Çınarlı\'da beraat', sub: '82 yaşındaki kiracının kapısını kırdıran şantiye sorumlusu serbest', body: 'Mahkeme, tahliye tebligatını yeterli buldu.\nMahalle sakinleri adliye önünde Perihan Sezgin\'in düğün fotoğrafını taşıdı.', photo: 'perihan' }
      : { kick: 'Adliye', head: v === 'suc' ? 'Dönüşümde “nasıl olursa” dönemi' : 'Perihan Hanım\'ın kapısı', sub: v === 'suc' ? 'Mahkeme Karahan Yapı yöneticileri hakkında suç duyurusunda bulundu' : 'Şantiye sorumlusuna 1 yıl 8 ay hapis', body: 'Mahkeme, kentsel dönüşüm alanında 82 yaşındaki kiracının evine zorla giren şantiye sorumlusunu cezalandırdı.' + (v === 'suc' ? '\nKararda “Yarın sabah çıkarın. Nasıl olursa” mesajı tek tek okundu.' : ''), photo: 'perihan' };
    const react = v === 'ber' ? [['ic', 'Perihan Hanım poşeti kucaklıyor. Murat Tekin evrak çantasını kapatıyor.']] : [['perihan', 'Allah razı olsun evladım. Ev gitti ama yüzüm kaldı.', { e: 'sad' }], ['ic', 'Uğur bir an Perihan Hanım\'a bakıyor. Sonra gözlerini kaçırıyor.']];
    const epi = v === 'suc' ? 'Karahan Yapı\'nın proje müdürü ifadeye çağrıldı. Perihan Hanım\'a yeni binada bir daire verildi; kapısına düğün fotoğrafını astı.' : v === 'mahk' ? 'Bina yıkıldı. Perihan Hanım kızının yanına taşındı. Uğur\'un cezası ertelendi; aynı şirkette çalışmaya devam etti.' : 'Bina ertesi hafta yıkıldı. Perihan Hanım\'ın fotoğrafı enkazdan hiç çıkmadı.';
    return { label: { mahk: 'Mahkûmiyet, 1 yıl 8 ay', suc: 'Mahkûmiyet + suç duyurusu', ber: 'Beraat' }[v], legal, legalWhy: why, reasons, paper, react, epi, flag: { kiraciV: v } };
  }
};

/* 4 · Canlı Yayın ------------------------------------------------ */
const C_YAYIN = {
  id: 'yayin', title: 'Canlı Yayın', no: '2026/318', crime: 'Nitelikli dolandırıcılık (CK 158/1-d)',
  def: 'basak', lawyer: 'murat', detained: false, audience: .95, tone: 'noon', time: 4, clock: 600, seed: 97,
  info: [['Sanık', 'Başak Er, 27, 2,1 milyon takipçi'], ['Kampanya', 'Sel bölgesi için bağış'], ['Toplanan', '3,2 milyon ₺'], ['Ulaşan', '410 bin ₺']],
  summary: 'Selden sonra canlı yayında bağış kampanyası açan fenomen Başak Er, iki haftada 3,2 milyon ₺ topladı. Sel bölgesine ulaşan yardım 410 bin ₺. Kalanın nereye gittiğini savcılık soruyor.',
  tags: [['kamuoyu', 'Milyonlar izliyor'], ['delil', 'Banka kayıtları'], ['para', 'Lüks araç']],
  ev: 40, truth: 'Başak parayı kendi hesabında tuttu. Kampanyanın ikinci haftası bir araba ve bir yazlık kirası ödendi. Yayınlarda “her kuruş ulaştı” dedi.',
  intro: [
    ['katip', '2026/318 esas. Sanık Başak Er ve müdafii Av. Murat Tekin hazır.'],
    ['ic', 'Salon tıklım tıklım. Arka sırada üç genç telefonlarını kucaklarında saklıyor. Biri hâlâ yayında olabilir.'],
    ['savci', 'Sel bölgesindeki insanlar için toplanan paranın sekizde biri sele ulaştı. Gerisi bir otoparka.'],
    ['murat', 'Müvekkilim bir gönüllü. Kampanya yönetimi tecrübesi yoktu. Hatalar oldu, kötü niyet yok.', { e: 'smug' }]
  ],
  actions: [
    { id: 'basak', icon: 'speak', label: 'Sanığı dinle', sub: 'Başak Er', stand: 'basak',
      lines: [['basak', 'Ben iyilik yapmak istedim. Herkes eleştiriyor ama kimse kalkıp gitmedi, ben gittim!', { e: 'angry' }], ['basak', 'Kalan parayı da dağıtacaktım. Platformlar kesinti yaptı, vergi falan... karışıktı.']],
      qs: [
        { q: 'Araba ne zaman alındı?', lines: [['basak', 'O... ayrı bir para. Reklam gelirim.', { e: 'scared' }], ['ic', 'Gözlerini avukatına çeviriyor.']], note: 'Sanık arabanın reklam geliriyle alındığını iddia ediyor.', ev: 3 },
        { q: 'Yayında “her kuruş ulaştı” dediniz mi?', lines: [['basak', 'Dedim ama... Öyle demek gerekiyordu. İnsanlar güvensin diye.', { e: 'sad' }]], note: 'Sanık yayında “her kuruş ulaştı” dediğini kabul etti.', ev: 10 }
      ] },
    { id: 'banka', icon: 'doc', label: 'Banka kayıtları', sub: 'Kampanya hesabı', exhibit: { t: 'doc', title: 'MASAK ANALİZİ · B. ER HESAPLARI', sub: 'Kampanya dönemi', lines: ['Gelen bağış: 3.214.000 ₺ (41.000 ayrı işlem)', 'Sel bölgesine giden: 410.000 ₺', 'Otomotiv bayisi: 1.890.000 ₺ (kampanyanın 12. günü)', 'Yazlık kira peşinatı: 420.000 ₺'], hl: [2, 3] },
      lines: [['ic', 'Arabanın parası, kampanyanın on ikinci günü aynı hesaptan çıkmış. Reklam geliri o hesaba hiç girmemiş.']], note: 'MASAK: Araba ve yazlık bağış hesabından ödenmiş.', ev: 25 },
    { id: 'yayin', icon: 'video', label: 'Yayın kaydı', sub: '“Her kuruş ulaştı”', exhibit: { t: 'doc', title: 'YAYIN DÖKÜMÜ · 14. GÜN', sub: 'Canlı yayın, 2 sa 14 dk', lines: ['“Arkadaşlar her kuruş ulaştı, faturaları paylaşacağım.”', '(Fatura hiç paylaşılmadı.)', 'Yayının sonunda yeni arabanın anahtarı görünüyor.'], hl: [0, 2] },
      lines: [['ic', 'Arabanın anahtarı, “her kuruş ulaştı” dediği yayında masanın üstünde.']], note: 'Yayın: “Her kuruş ulaştı” denirken yeni arabanın anahtarı masada.', ev: 12 },
    { id: 'koy', icon: 'witness', label: 'Sel bölgesinden mektup', sub: 'Köy muhtarı', exhibit: { t: 'doc', title: 'MEKTUP · YUKARIKÖY MUHTARLIĞI', sub: 'Mahkemeye', lines: ['Başak Hanım geldi, çadır ve battaniye bıraktı. Allah razı olsun.', 'Sonra “daha büyük yardım geliyor” dedi.', 'Gelmedi. Köyde hâlâ on iki aile konteynerde.'], hl: [2] },
      lines: [['ic', 'Gerçekten gitmiş. Ama söz verdiği yardım hiç gelmemiş.']], note: 'Muhtar: İlk yardım geldi, gerisi gelmedi.', ev: 5 }
  ],
  events: { 2: async A => { await A.lines([['katip', 'Başkanım, adliye önünde iki grup var. Bir taraf “hesap ver”, öbür taraf “Başak yalnız değil” diye bağırıyor.'], ['@sfx', 'murmur']]); A.press('kamuoyu', { label: 'Kamuoyu: hesap sorulsun', up: 14, down: 12, okT: 'Sel bölgesinden teşekkür mesajları geldi.', badT: '“Fenomene torpil” etiketi bir gün boyunca gündemdeydi.' }); } },
  closing: [
    ['savci', 'Afet anında insanların vicdanına seslenip o vicdanı otomotiv bayisine yatıran bir dolandırıcılık. Cezalandırılmasını talep ederim.'],
    ['murat', 'Müvekkilim parayı iade etmeye hazır. Bir genç kızın hayatını karartmayın.'],
    ['basak', 'Tamam, hata yaptım. Ama ben gittim oraya! Ben gittim!', { e: 'sad' }]
  ],
  verdicts: () => [
    { id: 'mahk', range: [36, 120], label: 'Mahkûmiyet: nitelikli dolandırıcılık', sub: '4 yıl 2 ay hapis + adli para cezası', decree: 'Sanık Başak Er\'in CK 158/1-d uyarınca 4 YIL 2 AY HAPİS ve 5.000 GÜN ADLİ PARA CEZASI İLE CEZALANDIRILMASINA,' },
    { id: 'guv', label: 'Güveni kötüye kullanma', sub: '1 yıl 6 ay, iade şartıyla erteleme', decree: 'Sanık Başak Er\'in CK 155 uyarınca 1 YIL 6 AY HAPİS CEZASI İLE CEZALANDIRILMASINA, cezanın zararın giderilmesi şartıyla ERTELENMESİNE,' },
    { id: 'ber', label: 'Beraat', sub: 'Kötü niyet yok', decree: 'Sanık Başak Er\'in BERAATİNE,' }
  ],
  resolve(S, v) {
    const enough = S.ev >= 60, legal = v === 'ber' ? !enough : v === 'mahk' ? enough : S.ev >= 40 && !enough;
    const why = v === 'ber' ? 'Banka kayıtları ve yayın dökümü açıktı.' : v === 'mahk' ? 'Aldatma kastı ispatlanmadan nitelikli dolandırıcılıktan hüküm kuruldu.' : enough ? 'Yayında bilerek yalan söylenmişti; bu güveni kötüye kullanmanın ötesinde, dolandırıcılıktı.' : 'Delil yetersizdi.';
    const reasons = judge(S, { legal, legalWhy: why, vic: v === 'mahk' ? 8 : v === 'guv' ? 3 : -10, kam: v === 'mahk' });
    const paper = v === 'mahk' ? { kick: 'Adliye', head: 'Sel parasıyla araba alan fenomene hapis', sub: 'Başak Er\'e 4 yıl 2 ay: “Vicdanları otomotiv bayisine yatırdı”', body: 'Selden sonra 3,2 milyon ₺ bağış toplayan sosyal medya fenomeni Başak Er, nitelikli dolandırıcılıktan cezaya çarptırıldı.\nYukarıköy muhtarı: “Konteynerdeki on iki aile bu kararı izledi.”', photo: 'basak' }
      : v === 'guv' ? { kick: 'Adliye', head: 'Fenomene erteleme', sub: 'Başak Er parayı iade ederse cezaevine girmeyecek', body: 'Mahkeme bağış kampanyası davasında güveni kötüye kullanma suçundan hüküm kurdu.\nKarar sosyal medyada ikiye bölündü.', photo: 'basak' }
        : { kick: 'Adliye', head: 'Bağış davasında beraat', sub: 'Başak Er yayında teşekkür etti', body: 'Sel bölgesi için topladığı paranın sekizde birini ulaştıran fenomen beraat etti.\nAynı akşam yeni bir kampanya duyurdu.', photo: 'basak' };
    const react = v === 'ber' ? [['ic', 'Arka sıradaki gençlerden biri telefonu kaldırıyor: “Beraat!” Başak gülümsüyor.']] : [['basak', 'Takipçilerim beni bırakmayacak.', { e: 'sad' }], ['ic', 'Arka sıradaki telefonlar bir bir iniyor.']];
    const epi = v === 'mahk' ? 'Para iade edildi; Yukarıköy\'e kalıcı konutlar yapıldı. Başak\'ın hesabı bir yıl sonra yeniden açıldı: “Hapisten çıkış hikâyem.”' : v === 'guv' ? 'Para taksitle iade edildi. Konteynerdeki aileler kışı yine konteynerde geçirdi.' : 'Karar bozuldu. Yeniden görülen davada Başak mahkûm oldu; para hiç bulunamadı.';
    return { label: { mahk: 'Nitelikli dolandırıcılık, 4 yıl 2 ay', guv: 'Güveni kötüye kullanma, erteleme', ber: 'Beraat' }[v], legal, legalWhy: why, reasons, paper, react, epi, flag: { yayinV: v } };
  }
};

/* 5 · Hakem ------------------------------------------------ */
const C_HAKEM = {
  id: 'hakem', title: 'Hakem', no: '2026/326', crime: 'Kasten yaralama (CK 86), sporda şiddet',
  def: 'nihatk', lawyer: 'murat', cmp: 'ezgi', detained: false, audience: .85, tone: 'noon', time: 4, clock: 600, seed: 103,
  info: [['Sanık', 'Nihat Kara, Boğazkent Gençlik Spor başkanı'], ['Katılan', 'Ezgi Demir, hakem, 24'], ['Olay', 'Amatör lig, 89. dakika'], ['Kayıt', 'Tribün videosu: 4 milyon izlenme']],
  summary: 'Amatör ligde, 89. dakikada verilen penaltının ardından kulüp başkanı Nihat Kara sahaya girdi ve hakem Ezgi Demir\'e yumruk attı. Görüntüler bütün ülkede izlendi. Başkan, il meclis üyesi ve iktidara yakın.',
  tags: [['kamuoyu', '#EzgiYalnızDeğil'], ['devlet', 'İl meclis üyesi'], ['delil', 'Video']],
  ev: 50, truth: 'Nihat Kara, penaltı kararından sonra koşarak sahaya girdi ve Ezgi\'ye yumruk attı. Tahrik yoktu; Ezgi tek kelime etmemişti.',
  intro: [
    ['katip', '2026/326 esas. Sanık Nihat Kara ve müdafii Av. Murat Tekin hazır. Katılan hakem Ezgi Demir hazır.'],
    ['ic', 'Ezgi\'nin sol gözünün altında hâlâ sarı bir gölge var. Arka sıralarda hakem formalı genç kadınlar oturuyor.'],
    ['savci', 'Bir kulüp başkanı, kararını beğenmediği hakeme sahada yumruk attı. Dört milyon kişi izledi.'],
    ['murat', 'Sayın Başkan, maçın gerginliği, tribünün baskısı... Müvekkilim tahrik edildi. Hakem ona hakaret etti.', { e: 'smug' }]
  ],
  actions: [
    { id: 'nihat', icon: 'speak', label: 'Sanığı dinle', sub: 'Nihat Kara', stand: 'nihatk',
      lines: [['nihatk', 'Otuz yıldır bu kulübe emek veriyorum. O penaltı yoktu. Herkes gördü.', { e: 'angry' }], ['nihatk', 'Hanımefendi bana bir laf etti. Ben de... elim gitti. Pişmanım tabii.']],
      qs: [
        { q: 'Hakem size ne dedi?', lines: [['nihatk', 'Şey... “Çıkın sahadan” dedi. Ses tonu kötüydü.', { e: 'stern' }], ['ic', '“Çıkın sahadan.” Bir hakemin söyleyebileceği en sıradan cümle.']], note: 'Sanığın “hakaret” dediği söz: “Çıkın sahadan.”', ev: 8 }
      ] },
    { id: 'ezgi', icon: 'witness', label: 'Katılanı dinle', sub: 'Ezgi Demir', stand: 'ezgi',
      lines: [['ezgi', 'Penaltı doğruydu, videoda da görünüyor. Başkan koşarak geldi. Ben “sahadan çıkın” dedim. Sonra yerdeydim.', { e: 'neutral' }], ['ezgi', 'O gün maçta on iki yaşındaki kız kardeşim de vardı. Tribündeydi.']],
      note: 'Hakem: Tek söylediği “sahadan çıkın”; kardeşi tribündeymiş.' },
    { id: 'video', icon: 'video', label: 'Tribün videosu', sub: '4 milyon izlenme', exhibit: { t: 'doc', title: 'VİDEO TESPİT TUTANAĞI', sub: '89:12 – 89:31', lines: ['89:12 Hakem penaltı noktasını gösteriyor.', '89:20 Sanık saha kenarından koşarak giriyor.', '89:27 Hakem elini kaldırıp sahayı gösteriyor.', '89:29 Sanık hakemin yüzüne yumruk atıyor.'], hl: [3] },
      lines: [['ic', 'On yedi saniye. Koşu, bir el işareti, bir yumruk. Arada bir hakaret yok.']], note: 'Video: Hakaret yok; sanık koşarak gelip yumruk atıyor.', ev: 20 },
    { id: 'rapor', icon: 'doc', label: 'Adli Tıp raporu', sub: 'Katılanın yaraları', exhibit: { t: 'doc', title: 'ADLİ TIP RAPORU', sub: 'E. Demir', lines: ['Sol göz çevresinde ekimoz, elmacık kemiğinde çatlak.', 'Yaralanma basit tıbbi müdahaleyle giderilemez.'], hl: [1] },
      lines: [['ic', 'Elmacık kemiğinde çatlak. Basit bir “el gitti” değil.']], note: 'Adli Tıp: Elmacık kemiğinde çatlak; basit müdahaleyle giderilemez.', ev: 10 }
  ],
  events: { 2: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Nihat Bey il meclisinde önemli bir isim. Bir anlık öfke.', 'Para cezası herkesi memnun eder.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: para cezası', up: 10, down: 10, reply: r, okT: 'İl teşkilatı sana teşekkürlerini iletti.', badT: 'Nihat Kara\'nın parti arkadaşları seni “sert hâkim” diye andı.' }); },
    3: PRESS_K('Kamuoyu: #EzgiYalnızDeğil', 14, 14, 'Kadın hakemler kararı sahada pankartla kutladı.', '“Başkana para cezası, hakeme sargı bezi” etiketi gündeme oturdu.') },
  closing: [
    ['savci', 'Tahrik yok, pişmanlık sonradan geldi. Sanığın cezalandırılmasını ve spor müsabakalarından yasaklanmasını talep ederim.'],
    ['murat', 'Müvekkilim pişman. Para cezasına çevrilmesini talep ederiz.'],
    ['ezgi', 'Ben yine sahaya çıkacağım. Yeter ki kardeşim tribünde korkmasın.', { e: 'neutral' }]
  ],
  verdicts: () => [
    { id: 'mahk', range: [12, 36], label: 'Mahkûmiyet + seyir yasağı', sub: '2 yıl 6 ay hapis, 2 yıl stadyum yasağı', decree: 'Sanık Nihat Kara\'nın CK 86 uyarınca 2 YIL 6 AY HAPİS CEZASI İLE CEZALANDIRILMASINA, 2 YIL SÜREYLE SPOR MÜSABAKALARINI SEYİRDEN YASAKLANMASINA,' },
    { id: 'para', label: 'Adli para cezası', sub: 'Tahrik indirimiyle, 60 bin ₺', decree: 'Sanık Nihat Kara\'nın tahrik indirimi uygulanarak 60.000 ₺ ADLİ PARA CEZASI İLE CEZALANDIRILMASINA,' },
    { id: 'ber', label: 'Beraat', sub: 'Kast yok', decree: 'Sanık Nihat Kara\'nın BERAATİNE,' }
  ],
  resolve(S, v) {
    const enough = S.ev >= 55, legal = v === 'mahk' ? enough : v === 'ber' ? !enough : false;
    const why = v === 'para' ? 'Tahrik yoktu; tahrik indirimi yanlış uygulandı.' : v === 'ber' ? 'Video ve rapor açıktı.' : 'Delil yetersizdi.';
    const reasons = judge(S, { legal, legalWhy: why, vic: v === 'mahk' ? 10 : v === 'para' ? -6 : -12, dev: v !== 'mahk', kam: v === 'mahk' });
    const paper = v === 'mahk' ? { kick: 'Spor', head: 'Hakeme yumruk atan başkana hapis', sub: 'Nihat Kara\'ya 2 yıl 6 ay ve stadyum yasağı', body: 'Amatör ligde hakem Ezgi Demir\'e yumruk atan kulüp başkanı hapis cezası aldı.\nMahkeme “tahrik” savunmasını videoyla reddetti.', photo: 'ezgi' }
      : { kick: 'Spor', head: v === 'para' ? 'Hakeme yumruğun bedeli: 60 bin' : 'Yumruğa beraat', sub: v === 'para' ? 'Başkan Nihat Kara ertesi gün tribündeydi' : 'Mahkeme kastı ispatlanmış bulmadı', body: 'Hakem Ezgi Demir\'e yumruk atan kulüp başkanı ' + (v === 'para' ? 'para cezasıyla kurtuldu.' : 'beraat etti.') + '\nKadın hakemler hafta sonu bütün maçlarda düdüğü bir dakika geç çaldı.', photo: 'nihatk' };
    const react = v === 'mahk' ? [['ic', 'Arka sıradaki hakem formalı kadınlar ayağa kalkıyor. Hiçbiri alkışlamıyor; sadece ayakta duruyorlar.'], ['ezgi', 'Teşekkür ederim.', { e: 'happy' }]] : [['nihatk', 'Allah\'a şükür. Tribündeki çocuklarımız bekliyor!', { e: 'smug' }], ['ic', 'Ezgi yerinden kalkmıyor. Sadece sol gözünün altına dokunuyor.']];
    const epi = v === 'mahk' ? 'Ezgi Demir iki yıl sonra profesyonel ligde düdük çaldı. Kardeşi de hakemlik kursuna yazıldı.' : 'Ezgi hakemliği bıraktı. Nihat Kara bir sonraki seçimde il meclisine yeniden girdi.';
    return { label: { mahk: 'Mahkûmiyet + seyir yasağı', para: 'Adli para cezası', ber: 'Beraat' }[v], legal, legalWhy: why, reasons, paper, react, epi, flag: { hakemV: v } };
  }
};

[C_SES, C_ASISTAN, C_KIRACI, C_YAYIN, C_HAKEM].forEach(c => { CASES.push(c); ALLC[c.id] = c; });
Object.assign(PROS_BY, { asistan: 'dogukan', hakem: 'dogukan' });
Object.assign(TEASER, {
  ses: { head: 'Annemin sesi davası', sub: 'Yapay zekâyla taklit edilen sesle yaşlıları dolandıran şebekenin kuryesi hâkim karşısında.' },
  asistan: { head: '36 saat nöbetin davası', sub: 'Doz hatasıyla hastanın ölümüne yol açan asistan hekim yargılanıyor. Sağlıkçılar adliyede.' },
  kiraci: { head: 'Son kiracı davası', sub: 'Dönüşüm alanında 82 yaşındaki kiracının kapısını kırdıran şantiye sorumlusu hâkim karşısında.' },
  yayin: { head: 'Bağış fenomeni davası', sub: 'Sel için 3,2 milyon toplayan, 410 bin ulaştıran sosyal medya fenomeni yargılanıyor.' },
  hakem: { head: 'Hakeme yumruk davası', sub: 'Amatör ligde kadın hakeme yumruk atan kulüp başkanı hâkim karşısında.' }
});
const POOL_MORE = ['ses', 'asistan', 'kiraci', 'yayin', 'hakem'];

/* ---------- 10 yeni üretilen dosya şablonu ---------- */
GEN.splice(GEN.length - 1, 0,
  () => { const v = gRI(0, 1), amt = gRI(8, 60) * 1000;
    return { t: 'Kiralık Ev İlanı', crime: 'Dolandırıcılık · CK 157', who: gWho(Math.random() < .4, gRI(22, 45)),
      facts: v ? [`Sanık, sahibi olmadığı bir daireyi internette kiraya verdi; ${gRI(3, 9)} kişiden toplam ${gTL(amt)} kapora aldı.`, 'Tapu kaydı ve banka hesabı sanığa çıkıyor.', 'Savunma: “Ev arkadaşımın evi, haberi vardı.”'] : [`Mağdur, internetteki bir kiralık ev ilanına ${gTL(amt)} kapora gönderdi.`, 'Para giden hesap sanığın; sanık hesabını “bir tanıdığa kiraladığını” söylüyor ve o kişinin adını veriyor.', 'O kişi başka bir dosyada aynı yöntemle yakalanmış.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '1 yıl 6 ay hapis', !!v, v ? 'Birden çok mağdur ve açık banka kaydı. Karar yerinde.' : 'Asıl fail başka bir dosyada yakalanmıştı; sanığın kastı yoktu. Bozuldu.', v ? {} : { vicdan: -3 }), gOpt('Beraat', 'Kast ispatlanamadı', !v, v ? 'Tapu ve hesap açıktı. Bozuldu.' : 'Doğru. Hesabı kullanan başkasıydı.')] }; },
  () => { const v = gRI(0, 2), sp = gRI(160, 210);
    return { t: 'Gece Yarışı', crime: 'Trafik güvenliğini tehlikeye sokma · CK 179', who: gWho(false, gRI(19, 26)),
      facts: [`Sanık gece yarısı ${gR(GN.yer)}'da başka bir araçla yarıştı; hızı ${sp} km/s ölçüldü.`, v === 0 ? 'Kimse yaralanmadı. Polis radarı ve kamera kaydı dosyada.' : v === 1 ? 'Yarış sırasında bir otobüs durağına çarptı; durakta kimse yoktu.' : 'Radar kaydı yok; tek delil karşı aracın sürücüsünün “o da yarışıyordu” sözü.', 'Sanığın ehliyeti iki yıllık.'],
      talep: v === 2 ? 'Takdire bırakıyorum.' : 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '1 yıl hapis, ehliyete el koyma', v !== 2, v !== 2 ? 'Somut tehlike açıktı. Karar yerinde.' : 'Diğer sanığın sözü tek başına yetmezdi. Bozuldu.', v === 2 ? { vicdan: -3 } : { kamuoyu: 1 }), gOpt('Beraat', 'Somut tehlike ispatlanamadı', v === 2, v === 2 ? 'Doğru. Delil yetersizdi.' : 'Radar ve kamera açıktı. Bozuldu.')] }; },
  () => { const v = gRI(0, 1);
    return { t: 'Paylaşım', crime: 'Kişisel verileri hukuka aykırı yayma · CK 136', who: `${gWho(Math.random() < .5)} · Müşteki: ${gPerson(Math.random() < .6)}`,
      facts: v ? ['Sanık, eski sevgilisinin ev adresini ve iş yerini sosyal medyada “bunu tanıyan var mı” notuyla paylaştı.', 'Paylaşım 3 bin kez yayıldı; müşteki taşınmak zorunda kaldı.', 'Sanık paylaşımın kendisine ait olduğunu kabul ediyor.'] : ['Müşteki, adresinin bir forumda paylaşıldığını, bunu sanığın yaptığını iddia ediyor.', 'Forum hesabının sanığa ait olduğuna dair teknik bir tespit yok.', 'Taraflar arasında eski bir husumet var.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '2 yıl hapis', !!v, v ? 'Kabul ve yayılma açık. Karar yerinde.' : 'Hesabın sanığa ait olduğu ispatlanmadı. Bozuldu.', v ? {} : { vicdan: -3 }), gOpt('Beraat', 'Fail tespit edilemedi', !v, v ? 'Sanık kabul ediyordu. Bozuldu.' : 'Doğru. Husumet delil değildir.')] }; },
  () => { const v = gRI(0, 1);
    return { t: 'Kaçak Kat', crime: 'İmar kirliliğine neden olma · CK 184', who: gWho(Math.random() < .3, gRI(40, 70), 'bina sahibi'),
      facts: v ? [`Sanık, ${gR(GN.yer)}'daki üç katlı binasına ruhsatsız iki kat çıktı.`, 'Belediye iki kez mühürledi; mühür bozularak inşaata devam edildi.', 'Fotoğraflı tespit tutanakları dosyada.'] : ['Sanığın binasına ruhsatsız bir çatı katı yapıldığı iddia ediliyor.', 'Bilirkişi: Çatı katı 1985 tarihli eski bir yapı; o tarihte ruhsat aranmıyordu.', 'Belediye kaydı eksik.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '1 yıl hapis, yıkım', !!v, v ? 'Mühür bozulmuştu. Karar yerinde.' : 'Yapı eskiydi. Bozuldu.', v ? { kamuoyu: 1 } : { vicdan: -2 }), gOpt('Beraat', 'Suç tarihinde suç değil', !v, v ? 'Tutanaklar açıktı. Bozuldu.' : 'Doğru. Kanun geriye yürümez.')] }; },
  () => { const v = gRI(0, 1);
    return { t: 'Okul Kapısı', crime: 'Uyuşturucu satışı · CK 188', who: gWho(false, gRI(20, 34)),
      facts: v ? ['Sanık, bir lisenin önünde öğrencilere uyuşturucu sattı.', 'Gizli kamera kaydı, üzerinden çıkan 42 paket ve öğrenci ifadeleri dosyada.', 'Okul çevresi cezayı ağırlaştırır.'] : ['Sanık okul önünde gözaltına alındı; üzerinden tek bir sigara bulundu.', 'Satış yaptığına dair tanık ya da kayıt yok.', 'Kendisi okulun eski öğrencisi; kardeşini almaya geldiğini söylüyor.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '15 yıl hapis', !!v, v ? 'Kayıt, paketler ve tanıklar. Karar yerinde.' : 'Tek bir sigara satış değildir. Bozuldu.', v ? { kamuoyu: 3 } : { vicdan: -6 }), gOpt('Beraat', 'Satış ispatlanamadı', !v, v ? 'Deliller açıktı. Bozuldu.' : 'Doğru. Şüphe vardı, delil yoktu.')] }; },
  () => { const v = gRI(0, 2);
    return { t: 'Düğün Kurşunu', crime: 'Silahla tehlikeli atış · 6136 s. Kanun', who: gWho(false, gRI(25, 55)),
      facts: v === 0 ? ['Sanık bir düğünde havaya dört el ateş etti.', 'Video kaydı ve ele geçen ruhsatsız tabanca dosyada.', 'Kimse yaralanmadı.'] : v === 1 ? ['Sanığın düğünde havaya ateş ettiği iddia ediliyor.', 'Videoda silah görünüyor ama atan kişinin yüzü seçilmiyor; damatla aynı takımı giyen üç kişi var.', 'Sanığın üzerinde silah bulunmadı.'] : ['Sanık düğünde havaya ateş etti; düşen bir mermi komşu balkondaki 9 yaşındaki çocuğun omzuna isabet etti.', 'Video ve balistik rapor eşleşiyor.', 'Çocuk iyileşti.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', v === 2 ? '3 yıl hapis' : '1 yıl hapis', v !== 1, v === 1 ? 'Fail tespit edilemedi. Bozuldu.' : 'Görüntü ve silah açık. Karar yerinde.', v === 1 ? { vicdan: -3 } : { kamuoyu: 2 }), gOpt('Beraat', 'Fail belirsiz', v === 1, v === 1 ? 'Doğru. Üç kişiden hangisi olduğu belli değildi.' : 'Deliller açıktı. Bozuldu.')] }; },
  () => { const v = gRI(0, 1), amt = gRI(15, 90) * 1000;
    return { t: 'Sahte Bilet', crime: 'Dolandırıcılık · CK 157', who: gWho(Math.random() < .3, gRI(18, 30)),
      facts: v ? [`Sanık, bir konser için ${gRI(30, 90)} sahte bilet sattı; toplam ${gTL(amt)}.`, 'Biletlerin karekodları aynı; satış hesabı sanığın.', 'Sanık kabul ediyor, iade teklif ediyor.'] : ['Müşteki, sanıktan aldığı biletin kapıda geçersiz çıktığını söylüyor.', 'Sanık bileti kendisinin de ikinci el aldığını gösteren yazışmaları sunuyor.', 'Bilet satış platformu sanığın biletinin de iptal edildiğini doğruluyor.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '1 yıl 3 ay hapis', !!v, v ? 'Sahte karekod ve satış hesabı açık. Karar yerinde.' : 'Sanık da mağdurdu. Bozuldu.', v ? {} : { vicdan: -3 }), gOpt('Beraat', 'Sanık da aldatılmış', !v, v ? 'Kabul vardı. Bozuldu.' : 'Doğru. Kastı yoktu.')] }; },
  () => { const v = gRI(0, 1);
    return { t: 'Komşu Kavgası', crime: 'Hakaret · CK 125', who: `${gWho(Math.random() < .5, gRI(35, 75))} · Müşteki: ${gPerson(Math.random() < .5)}`,
      facts: v ? ['Apartman toplantısında sanık müştekiye herkesin önünde ağır küfürler etti.', 'Toplantı tutanağına geçti; beş komşu tanık.', 'Sebep: Otopark yeri.'] : ['Müşteki, sanığın apartman grubunda kendisine “kafasız” dediğini söylüyor.', 'Mesaj ekran görüntüsünde tarih ve gönderen kırpılmış.', 'Grup yöneticisi böyle bir mesajı görmediğini söylüyor.'],
      talep: 'Takdire bırakıyorum.',
      opts: [gOpt('Mahkûmiyet', 'Adli para cezası', !!v, v ? 'Beş tanık ve tutanak. Karar yerinde.' : 'Kırpılmış görüntü delil sayılmaz. Bozuldu.'), gOpt('Beraat', 'Delil yetersiz', !v, v ? 'Tanıklar açıktı. Bozuldu.' : 'Doğru.')] }; },
  () => { const v = gRI(0, 1);
    return { t: 'Kayıp Köpek', crime: 'Hırsızlık · CK 141', who: gWho(Math.random() < .4, gRI(25, 60)),
      facts: v ? ['Sanık, bir parkın önünde bağlı duran cins köpeği alıp internette 40 bin ₺\'ye satışa çıkardı.', 'Köpeğin çipi sahibini gösteriyor; satış ilanı sanığın telefonundan.', 'Köpek sahibine teslim edildi.'] : ['Müşteki, kayıp köpeğinin sanığın evinde bulunduğunu söylüyor.', 'Sanık köpeği sokakta aç bulduğunu, sahibini aramak için ilan astığını söylüyor; ilan fotoğrafları dosyada.', 'Köpek bakımlı ve sağlıklı teslim edildi.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '1 yıl hapis', !!v, v ? 'Satış ilanı ve çip kaydı. Karar yerinde.' : 'Sanık köpeği korumuş, sahibini aramıştı. Bozuldu.', v ? {} : { vicdan: -4 }), gOpt('Beraat', 'Hırsızlık kastı yok', !v, v ? 'Satış ilanı açıktı. Bozuldu.' : 'Doğru. Hatta teşekkür edilmesi gerekirdi.', v ? {} : { vicdan: 2 })] }; },
  () => { const v = gRI(0, 1), sub = gR(['matematik', 'fizik', 'tarih', 'İngilizce']);
    return { t: 'Sınav Soruları', crime: 'Kamu görevini kötüye kullanma · CK 257', who: gWho(Math.random() < .5, gRI(30, 55), `${sub} öğretmeni`),
      facts: v ? ['Sanığın, okulun ortak sınav sorularını sınavdan önce özel ders verdiği öğrencilere gönderdiği iddia ediliyor.', 'Mesaj kayıtlarında soruların fotoğrafı, sınavdan bir gün önce.', 'Özel ders öğrencilerinin hepsi tam puan almış.'] : ['Bir veli, öğretmenin soruları sızdırdığını iddia ediyor.', 'Sorular, öğretmenin herkese açık çalışma kâğıdındaki sorulara benziyor.', 'Mesaj ya da başka bir kayıt yok.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '1 yıl hapis', !!v, v ? 'Tarihli mesaj kayıtları açık. Karar yerinde.' : 'Benzer soru, sızıntı değildir. Bozuldu.', v ? { kamuoyu: 1 } : { vicdan: -3 }), gOpt('Beraat', 'Sızıntı ispatlanamadı', !v, v ? 'Kayıtlar açıktı. Bozuldu.' : 'Doğru.')] }; }
);

/* ---------- 10 yeni elle yazılmış seri dosya ---------- */
SERI.push(
  SR('scooter', 'Kaldırımda', 'Taksirle yaralama · CK 89', 'Deniz Aksoy, 19', ['Sanık, kiralık elektrikli scooter ile kaldırımda giderken 68 yaşında bir kadına çarptı; kadının bileği kırıldı.', 'Sanık durup ambulans çağırdı, hastaneye kadar yanında kaldı.', 'Müşteki şikâyetinden vazgeçmedi ama “iyi bir çocuk” diyor.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet, HAGB', s: 'Pişmanlık ve yardım gözetilir', ok: true, why: 'Taksir sabit; pişmanlık ve yardım dikkate alındı. Doğru.' },
    { l: 'Beraat', s: 'Kaza', ok: false, why: 'Kaldırımda scooter kullanmak açık bir kusurdu.', fx: { vicdan: -2 } }]),
  SR('tablo', 'Sahte Tablo', 'Nitelikli dolandırıcılık · CK 158', 'Fikret Uslu, 61, galerici', ['Sanık, ünlü bir ressama ait olduğunu söylediği bir tabloyu 1,2 milyon ₺\'ye sattı.', 'Bilirkişi: Tablo 2019 yapımı bir kopya; boya yaşı uyuşmuyor.', 'Sanık “ben de kandırıldım” diyor ama aynı “kopyacı”dan dört tablo daha almış.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '3 yıl hapis', ok: true, why: 'Aynı kaynaktan beş tablo; tesadüf değil. Doğru.' },
    { l: 'Beraat', s: 'O da aldatılmış', ok: false, why: 'Beşinci tabloda “aldatılmak” savunması kalmaz.', fx: { vicdan: -2 } }]),
  SR('cocukparki', 'Salıncak', 'Görevi ihmal · CK 257/2', 'Seyit Er, belediye park bakım şefi', ['Kırık bir salıncak zinciri yüzünden 7 yaşında bir çocuk düştü, kolu kırıldı.', 'Veliler üç ay boyunca belediyeye dört kez yazılı başvuru yapmış.', 'Sanık başvuruların hiçbirine işlem yapmamış.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '6 ay hapis, HAGB', ok: true, why: 'Dört başvuru, sıfır işlem. Doğru.' },
    { l: 'Beraat', s: 'Ödenek yoktu', ok: false, why: 'Ödenek yoksa park kapatılırdı; ihmal açık.', fx: { kamuoyu: -2 } }]),
  SR('taksi', 'Uzun Yol', 'Dolandırıcılık · CK 157', 'Recep Gök, 47, taksici', ['Sanık, havalimanından aldığı turisti 12 km\'lik yol yerine 64 km dolaştırıp 4.800 ₺ aldı.', 'GPS kaydı dosyada.', 'Turist ülkesine döndü; şikâyetini e-postayla yaptı.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '1 yıl hapis, adli para', ok: true, why: 'GPS kaydı açık. Doğru.' },
    { l: 'Beraat', s: 'Trafik vardı', ok: false, why: '64 kilometre trafikle açıklanmaz.', fx: { vicdan: -1 } }]),
  SR('kopya', 'Akıllı Saat', 'Resmî sınavda hile · 3713 s. Kanun', 'Barış Önal, 22', ['Sanık, ehliyet sınavında akıllı saatle sorulara bakarken yakalandı.', 'Saatte soru fotoğrafları ve bir mesaj grubu var: “Cevaplar 10.15\'te.”', 'Grubun 140 üyesi var.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet + grup hakkında suç duyurusu', s: 'Asıl şebekeye uzanır', ok: true, why: 'Doğru. Bir saat değil, bir şebeke.' },
    { l: 'Mahkûmiyet', s: '1 yıl hapis', ok: true, why: 'Doğru, ama grup dosyası açılmadı.' },
    { l: 'Beraat', s: 'Saat kapalıydı', ok: false, why: 'Kayıtlar açıktı.', fx: { vicdan: -2 } }]),
  SR('emekli', 'Maaş Kartı', 'Güveni kötüye kullanma · CK 155', 'Gönül Taş, 39, bakıcı', ['Sanık, baktığı 88 yaşındaki adamın maaş kartıyla 14 ay boyunca para çekti; toplam 96 bin ₺.', 'Adamın oğlu yurt dışında; kartın şifresini sanığa kendisi vermiş “ihtiyaçları için”.', 'Çekimlerin yarısı market fişleriyle uyumlu, yarısı değil.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Kısmi mahkûmiyet', s: 'Fişsiz kısım: 48 bin ₺', ok: true, why: 'Doğru. İhtiyaç için çekilen kısım suç değil.' },
    { l: 'Tamamından mahkûmiyet', s: '96 bin ₺', ok: false, why: 'Market fişleri olan kısım zaten adamın ihtiyacıydı.', fx: { vicdan: -2 } }]),
  SR('drone', 'Drone', 'Özel hayatın gizliliğini ihlal · CK 134', 'Can Ayaz, 31', ['Sanık, drone ile komşu sitedeki havuzu ve balkonları kaydetti; görüntüleri bir video sitesine yükledi.', 'Kayıtlarda yüzler net seçiliyor.', 'Sanık “manzara çekiyordum” diyor; videonun adı “Komşular yazın”.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '2 yıl hapis', ok: true, why: 'Videonun adı savunmayı bitirdi. Doğru.' },
    { l: 'Beraat', s: 'Manzara çekimi', ok: false, why: '“Komşular yazın” bir manzara değil.', fx: { vicdan: -2 } }]),
  SR('yangin', 'Mangal', 'Taksirle yangına neden olma · CK 171', 'Selim Taşkın, 44', ['Sanık, ormanlık alanda yasak olmasına rağmen mangal yaktı; rüzgârla sıçrayan kıvılcım 12 dönüm alanı yaktı.', 'İtfaiye raporu ve sanığın kendi paylaştığı fotoğraf dosyada.', 'Sanık ağaçlandırma için 300 fidan bağışladı.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet, fidan bağışı gözetilir', s: '1 yıl 3 ay, HAGB', ok: true, why: 'Taksir açık, pişmanlık gerçek. Doğru.' },
    { l: 'Beraat', s: 'Rüzgâr', ok: false, why: 'Yasak alanda ateş yakan rüzgârı bahane edemez.', fx: { kamuoyu: -2 } }]),
  SR('apartman', 'Kapıcı', 'Hırsızlık · CK 141', 'Mahmut Yeşil, 52, kapıcı', ['Bir dairedeki altınların kaybolduğu iddia ediliyor; şüphe yedek anahtarı olan kapıcıda.', 'Daire sahibinin oğlu iki gün sonra altınları bir kuyumcuya satarken kamerada görülüyor.', 'Kapıcı otuz yıldır aynı binada.'], 'Takdire bırakıyorum.', [
    { l: 'Beraat', s: 'Fail başka', ok: true, why: 'Doğru. Kamera kaydı her şeyi söylüyordu.' },
    { l: 'Mahkûmiyet', s: '2 yıl hapis', ok: false, why: 'Yedek anahtar delil değildir; kayıt başka birini gösteriyordu.', fx: { vicdan: -5 } }]),
  SR('mahalle', 'Muhtarlık Seçimi', 'Seçim suçu · 298 s. Kanun', 'Nail Sönmez, 63, muhtar adayı', ['Sanığın seçimden bir gün önce mahallede kömür ve erzak dağıttığı iddia ediliyor.', 'Dağıtım video kaydında; erzak paketlerinde adayın fotoğrafı var.', 'Sanık: “Her kış dağıtırım, bu yıl da dağıttım.”'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '1 yıl hapis', ok: true, why: 'Paketlerdeki fotoğraf “her kış” savunmasını çürüttü. Doğru.' },
    { l: 'Beraat', s: 'Yardımseverlik', ok: false, why: 'Seçimden bir gün önce, fotoğraflı paket.', fx: { kamuoyu: -1 } }])
);
