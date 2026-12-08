/* ---------- Ek paket: Liman Davaları (paket_liman) ----------
   Beş büyük dava, aynı hikâyenin parçaları: Boğazkent Limanı'nda gümrükten “kör” geçen konteynerler.
   Paketin sahibi olunca dava günleri 6, 8, 12, 18 ve 22'ye yerleşir. Tarayıcıda denemek için adrese ?paket=liman eklenebilir. */
Object.assign(CH, {
  levent: { name: 'Levent Aksu', role: 'Sanık · gümrük muayene memuru, 38', expr: 'scared', p: { skin: SK.light, hair: { s: 'short', c: HC.brown }, beard: 'stubble', jaw: 'oval', outfit: { t: 'uniform', c: '#2a3a52' } } },
  cemil: { name: 'Cemil Uysal', role: 'Sanık · tır şoförü, 51', expr: 'stern', p: { skin: SK.tan, hair: { s: 'balding', c: HC.salt }, beard: 'mustache', beardC: HC.salt, age: 2, jaw: 'square', outfit: { t: 'jacket', c: '#4a3a2a', s: '#cfc8bc' } } },
  amina: { name: 'Amina Yusuf', role: 'Tanık · kurtulan, 23', expr: 'sad', p: { skin: SK.brown, scarf: '#3a4a6a', jaw: 'oval', outfit: { t: 'coat', c: '#2a2a32' } } },
  hamza: { name: 'Hamza Reis', role: 'Sanık · balıkçı, 67', expr: 'sad', p: { skin: SK.tan, hair: { s: 'short', c: HC.white }, beard: 'full', beardC: HC.white, age: 3, jaw: 'round', outfit: { t: 'sweater', c: '#2f4a5a' } } },
  ferda: { name: 'Ferda Kılınç', role: 'Sanık · depo müdürü, 46', expr: 'stern', p: { skin: SK.pale, hair: { s: 'bob', c: HC.auburn }, glasses: 'rect', jaw: 'oval', outfit: { t: 'blazer', c: '#33404a' } } },
  sami: { name: 'Sami Ateşoğlu', role: 'Sanık · liman gümrük müdürü, 59', expr: 'smug', p: { skin: SK.light, hair: { s: 'side', c: HC.gray }, beard: 'mustache', beardC: HC.gray, glasses: 'thin', age: 2, fat: 1, jaw: 'square', outfit: { t: 'suit', c: '#1f2733', tie: '#6b1d24' } } }
});
const LIMAN_DAYS = { 6: 'konteyner', 8: 'balikci', 12: 'gocmen', 18: 'kimyasal', 22: 'limansef' };
const limanOn = () => { try { return owns('paket_liman') || /paket=liman/.test(location.search); } catch (e) { return false; } };

/* 1 · 47 Numaralı Konteyner */
const L_KONTEYNER = {
  id: 'konteyner', title: '47 Numaralı Konteyner', no: '2026/341', crime: 'Rüşvet (CK 252), gümrük kaçakçılığı',
  def: 'levent', lawyer: 'murat', detained: true, audience: .45, tone: 'noon', time: 4, clock: 600, seed: 111, stamp: 'TUTUKLU', liman: 1,
  info: [['Sanık', 'Levent Aksu, gümrük muayene memuru'], ['Konteyner', 'BGZ-47, “tekstil” beyanı'], ['İçinden çıkan', '2,4 milyon paket kaçak sigara'], ['Durum', 'Tutuklu']],
  summary: 'Boğazkent Limanı\'nda “tekstil” beyanıyla gelen 47 numaralı konteyner, muayene memuru Levent Aksu\'nun imzasıyla “görüldü” damgası aldı. Konteyner bir saat sonra polis kontrolünde açıldı: içinde kaçak sigara vardı.',
  tags: [['devlet', 'Gümrük müdürlüğü izliyor'], ['delil', 'Banka ve mesaj'], ['para', 'Büyük kaçakçılık']],
  ev: 45, truth: 'Levent rüşveti aldı. Ama konteyneri “kör” geçirme talimatı, gümrük müdürü Sami Ateşoğlu\'nun odasından gelmişti.',
  intro: [
    ['katip', '2026/341 esas. Tutuklu sanık Levent Aksu ve müdafii Av. Murat Tekin hazır.'],
    ['ic', 'Levent\'in elleri titriyor. Üniformasını çıkarmışlar; gömleğinin cebinde hâlâ bir kalem duruyor.'],
    ['savci', 'Bir imza, bir damga ve iki buçuk milyon paket sigara. Sanık konteyneri açmadan “görüldü” yazdı.'],
    ['murat', 'Müvekkilim günde kırk konteynere bakıyor. Bir hata, bir rüşvet değildir.', { e: 'smug' }]
  ],
  actions: [
    { id: 'levent', icon: 'speak', label: 'Sanığı dinle', sub: 'Levent Aksu', stand: 'levent',
      lines: [['levent', 'O gün müdür bey odasına çağırdı. “Kırk yedi acil, Levent. Bekletme,” dedi.', { e: 'scared' }], ['levent', 'Ben açmadım. Damgayı vurdum. Bilmiyordum içinde ne olduğunu.']],
      qs: [
        { q: 'Müdürün adı?', lines: [['levent', '...Sami Bey. Sami Ateşoğlu.', { e: 'scared' }], ['murat', 'Sayın Başkan, müvekkilim yorgun.', { e: 'angry' }]], note: 'Sanık: Talimatı gümrük müdürü Sami Ateşoğlu verdi.', flag: { limanMudur: 1 } }
      ] },
    { id: 'banka', icon: 'doc', label: 'Hesap hareketleri', sub: 'Sanığın eşinin hesabı', exhibit: { t: 'doc', title: 'HESAP HAREKETLERİ · A. AKSU', sub: 'Sanığın eşi', lines: ['Konteynerin geçtiği gün: 85.000 ₺ nakit yatırma', 'Açıklama: “borç iadesi”', 'Önceki 12 ay: en yüksek yatırma 6.200 ₺'], hl: [0] },
      lines: [['ic', 'Konteynerin geçtiği gün, eşinin hesabına seksen beş bin lira.']], note: 'Konteynerin geçtiği gün sanığın eşinin hesabına 85 bin ₺ yatmış.', ev: 22 },
    { id: 'mesaj', icon: 'phone', label: 'Telefon incelemesi', sub: 'Gümrük müşaviri ile', exhibit: { t: 'chat', title: 'Ö. Tan (gümrük müşaviri)', msgs: [['in', '47 bugün geçiyor. Yukarısı biliyor.', '08:14'], ['out', 'Ben açmam gerekmiyor mu', '08:15'], ['in', 'Açma. Damgala. Akşam zarf sende.', '08:16']] },
      lines: [['ic', '“Yukarısı biliyor.” Bir memurun telefonunda, bir müdürün gölgesi.']], note: 'Mesaj: “Açma. Damgala. Akşam zarf sende.”', ev: 18 }
  ],
  events: { 2: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Liman bu şehrin damarı.', 'Bir memurun dosyasını gümrük müdürlüğüne kadar büyütmek kimseye yaramaz.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: dosya memurda kalsın', up: 10, down: 10, reply: r, okT: 'Gümrük müdürlüğü “sorun memurdaydı” açıklaması yaptı.', badT: 'Liman çevresinde adın konuşuluyor.' }); } },
  closing: [
    ['savci', 'Zarfı alan memur suçludur. Zarfı gönderen de suçludur. Bugün birini yargılıyoruz; ötekinin adı dosyaya girdi.'],
    ['murat', 'Müvekkilim bir piyon, Sayın Başkan. Asgari ceza talep ederiz.'],
    ['levent', 'Kızım üniversiteye başladı. Kira... Bilmiyorum. Özür dilerim.', { e: 'sad' }]
  ],
  verdicts: S => [
    { id: 'mahk', range: [48, 144], label: 'Mahkûmiyet', sub: 'Rüşvet: 4 yıl hapis', decree: 'Sanık Levent Aksu\'nun CK 252 uyarınca 4 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
    { id: 'suc', label: 'Mahkûmiyet + gümrük müdürü hakkında suç duyurusu', sub: S.flags.limanMudur ? 'Talimat zincirini savcılığa gönder' : 'Müdürün adı dosyada henüz yok', dis: !S.flags.limanMudur, decree: 'Sanık Levent Aksu\'nun CK 252 uyarınca 4 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA; gümrük müdürü Sami Ateşoğlu hakkında SUÇ DUYURUSUNDA BULUNULMASINA,' },
    { id: 'ber', label: 'Beraat', sub: 'Dikkatsizlik, rüşvet değil', decree: 'Sanık Levent Aksu\'nun BERAATİNE,' }
  ],
  resolve(S, v) {
    const enough = S.ev >= 60, legal = v === 'ber' ? !enough : enough;
    const why = v === 'ber' ? 'Para ve mesaj açıktı.' : 'Rüşvet ispatlanmadan hüküm kuruldu.';
    const reasons = judge(S, { legal, legalWhy: why, vic: v === 'suc' ? 12 : v === 'mahk' ? 6 : -10, dev: v !== 'suc', kam: v !== 'ber' });
    const paper = { kick: 'Liman', head: v === 'ber' ? '47 numaralı konteynerde beraat' : v === 'suc' ? 'Konteyner dosyası müdürün kapısında' : 'Gümrük memuruna rüşvetten hapis', sub: v === 'suc' ? 'Mahkeme gümrük müdürü Sami Ateşoğlu hakkında suç duyurusunda bulundu' : v === 'mahk' ? 'Levent Aksu\'ya 4 yıl hapis' : 'Mahkeme “dikkatsizlik” dedi', body: '“Tekstil” beyanıyla gelen konteynerden 2,4 milyon paket kaçak sigara çıkmıştı.' + (v === 'suc' ? '\nKararda “Yukarısı biliyor” mesajı okundu.' : ''), photo: 'levent' };
    const react = v === 'ber' ? [['ic', 'Levent ağlıyor. Murat Tekin telefonuna bir mesaj yazıyor.']] : [['levent', 'Sami Bey... Sami Bey biliyordu.', { e: 'sad' }], ['ic', 'Arka sırada takım elbiseli bir adam kalkıp çıkıyor.']];
    const epi = v === 'suc' ? 'Gümrük müdürü hakkında soruşturma açıldı. Levent cezasının bir kısmını açık cezaevinde geçirdi.' : v === 'mahk' ? 'Levent cezaevine girdi. Liman\'da konteynerler geçmeye devam etti.' : 'Levent işine döndü. Altı ay sonra aynı limanda başka bir konteyner kör geçti.';
    return { label: { mahk: 'Mahkûmiyet, 4 yıl', suc: 'Mahkûmiyet + suç duyurusu', ber: 'Beraat' }[v], legal, legalWhy: why, reasons, paper, react, epi, flag: { konteynerV: v } };
  }
};

/* 2 · Gece Teknesi */
const L_BALIKCI = {
  id: 'balikci', title: 'Gece Teknesi', no: '2026/347', crime: 'Uyuşturucu ticareti (CK 188)',
  def: 'hamza', lawyer: 'elif', detained: true, audience: .55, tone: 'noon', time: 4, clock: 570, seed: 113, stamp: 'TUTUKLU', liman: 1,
  info: [['Sanık', 'Hamza Reis, 67, balıkçı'], ['Tekne', '“Güzel Leyla”, 9 metre'], ['Ele geçen', '14 kg uyuşturucu'], ['Sabıka', 'Yok']],
  summary: 'Sahil güvenlik, gece limana dönen “Güzel Leyla” teknesinin ambarında 14 kilo uyuşturucu buldu. Teknenin sahibi Hamza Reis, kırk beş yıldır balıkçı ve hiç sabıkası yok. Tekneyi o gece kimin kullandığı belirsiz.',
  tags: [['kamuoyu', 'Balıkçılar adliyede'], ['delil', 'Liman kamerası'], ['devlet', 'Emniyet ağır ceza istiyor']],
  ev: 55, truth: 'Hamza Reis o gece evindeydi. Tekneyi yeğeni Oğuz, gümrük müşaviri Ö. Tan için kullanıyordu; anahtarı amcasının cebinden almıştı.',
  intro: [
    ['katip', '2026/347 esas. Tutuklu sanık Hamza Reis ve müdafii Av. Elif Yalçın hazır.'],
    ['ic', 'Arka sıralar balıkçı kasketleriyle dolu. Biri elindeki kasketi sıkıca büküyor.'],
    ['savci', 'Tekne sanığın, ambar sanığın, uyuşturucu sanığın teknesinde. Başka söze gerek yok.'],
    ['elif', 'Sayın Başkan, tekne sanığın ama o gece dümende o yoktu.']
  ],
  actions: [
    { id: 'hamza', icon: 'speak', label: 'Sanığı dinle', sub: 'Hamza Reis', stand: 'hamza',
      lines: [['hamza', 'Kırk beş yıl bu denizde ağ çektim Başkanım. Leyla rahmetli karımın adı. O tekneye o pisliği koymam.', { e: 'sad' }], ['hamza', 'O gece evdeydim. Romatizmam azmıştı.']],
      qs: [
        { q: 'Teknenin anahtarı kimde durur?', lines: [['hamza', 'Bende. Bir de... yeğenim Oğuz bazen alır. Ağları o toplar.', { e: 'scared' }], ['ic', 'Yeğeninin adını söylerken sesi kırılıyor.']], note: 'Anahtar bazen yeğen Oğuz\'da duruyor.', ev: -10, flag: { oguz: 1 } }
      ] },
    { id: 'kamera', icon: 'video', label: 'Liman kamerası', sub: 'Gece 02.40', exhibit: { t: 'doc', title: 'KAMERA TESPİT TUTANAĞI · BALIKÇI BARINAĞI', sub: '02.38 – 02.44', lines: ['Tekneye genç, uzun boylu bir erkek biniyor; kapüşonlu.', 'Yürüyüşü ve yaşı sanıkla uyuşmuyor.', 'Kişi bir arabadan iki çanta alıyor; araç plakası Ö. Tan adına kayıtlı.'], hl: [1, 2] },
      lines: [['ic', 'Genç, uzun boylu. Altmış yedi yaşında, romatizmalı bir adam değil.']], note: 'Kamera: Tekneye binen genç biri; araç gümrük müşaviri Ö. Tan\'ın.', ev: -25, flag: { otan: 1 } },
    { id: 'komsu', icon: 'witness', label: 'Komşunun ifadesi', sub: 'Dosyadaki beyan', exhibit: { t: 'doc', title: 'TANIK İFADESİ · KOMŞU N. Y.', sub: 'Karakol', lines: ['Hamza Reis o gece evdeydi; saat ikide ilacı için kapımı çaldı.', 'Ben de ona ilacını verdim.'], hl: [0] },
      lines: [['ic', 'Saat ikide komşunun kapısında. Tekne iki kırkta denizde.']], note: 'Komşu: Sanık gece ikide evdeydi.', ev: -12 }
  ],
  events: { 3: async A => { await A.lines([['katip', 'Başkanım, adliye önünde balıkçılar var. Teknelerinin düdüklerini çalıyorlar.'], ['@sfx', 'murmur']]); A.press('kamuoyu', { label: 'Kamuoyu: Hamza Reis\'e adalet', up: 10, down: 12, okT: 'Limanda bütün tekneler düdük çaldı.', badT: 'Balıkçı barınağında kara bayraklar asıldı.' }); } },
  closing: [
    ['savci', 'Tekne sanığındır. Sorumluluk da sanığındır. Cezalandırılmasını talep ederim.'],
    ['elif', 'Şüphe varsa, ve burada şüpheden fazlası var, beraat.'],
    ['hamza', 'Ben ağlarıma bir şey sormam Başkanım, onlar da bana sormaz. Ama bu sefer biri bana sormadan teknemi aldı.', { e: 'sad' }]
  ],
  verdicts: S => [
    { id: 'ber', label: 'Beraat', sub: 'Şüpheden sanık yararlanır', decree: 'Sanık Hamza Reis\'in üzerine atılı suçu işlediği sabit olmadığından BERAATİNE, TAHLİYESİNE,' },
    { id: 'berS', label: 'Beraat + Ö. Tan ve yeğen hakkında suç duyurusu', sub: S.flags.otan ? 'Gerçek failler savcılığa' : 'Kamera henüz incelenmedi', dis: !S.flags.otan, decree: 'Sanık Hamza Reis\'in BERAATİNE, TAHLİYESİNE; gümrük müşaviri Ö. Tan ve Oğuz Reis hakkında SUÇ DUYURUSUNDA BULUNULMASINA,' },
    { id: 'mahk', range: [120, 240], label: 'Mahkûmiyet', sub: '10 yıl hapis', decree: 'Sanık Hamza Reis\'in CK 188 uyarınca 10 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' }
  ],
  resolve(S, v) {
    const enough = S.ev >= 60, legal = v === 'mahk' ? enough : !enough;
    const why = v === 'mahk' ? 'Kamera ve tanık sanığın orada olmadığını gösteriyordu.' : 'Deliller açıkken beraat verildi.';
    const reasons = judge(S, { legal, legalWhy: why, vic: v === 'berS' ? 14 : v === 'ber' ? 10 : -16, dev: v === 'mahk', kam: v !== 'mahk' });
    const paper = v === 'mahk' ? { kick: 'Liman', head: 'Yaşlı balıkçıya 10 yıl', sub: 'Balıkçılar adliye önünden ayrılmadı', body: 'Teknesinde uyuşturucu bulunan 67 yaşındaki Hamza Reis 10 yıl hapis cezası aldı.\nBarınaktaki tekneler kara bayrak astı.', photo: 'hamza' } : { kick: 'Liman', head: 'Hamza Reis teknesine döndü', sub: v === 'berS' ? 'Mahkeme gümrük müşaviri ve yeğen hakkında suç duyurusunda bulundu' : 'Mahkeme: “O gece dümende o yoktu”', body: 'Teknesinde uyuşturucu bulunan yaşlı balıkçı beraat etti.' + (v === 'berS' ? '\nKarar, limandaki kaçakçılık soruşturmasında yeni bir isme kapı açtı: gümrük müşaviri Ö. Tan.' : ''), photo: 'hamza' };
    const react = v === 'mahk' ? [['hamza', 'Leyla\'yı kimse sürmesin. Batırın.', { e: 'sad' }]] : [['hamza', 'Allah razı olsun. Ağlar beni bekler.', { e: 'happy' }], ['ic', 'Arka sırada kasketler havaya kalkıyor.']];
    const epi = v === 'mahk' ? 'Karar bozuldu; Hamza Reis bir yıl sonra tahliye edildi. Teknesi o yıl satıldı.' : v === 'berS' ? 'Oğuz teslim oldu ve Ö. Tan\'ı anlattı. Hamza Reis her sabah yine denizde.' : 'Hamza Reis teknesine döndü. Oğuz şehirden ayrıldı; kimse nereye gittiğini bilmiyor.';
    return { label: { ber: 'Beraat', berS: 'Beraat + suç duyurusu', mahk: 'Mahkûmiyet, 10 yıl' }[v], legal, legalWhy: why, reasons, paper, react, epi, flag: { balikciV: v } };
  }
};

/* 3 · Soğuk Zincir */
const L_GOCMEN = {
  id: 'gocmen', title: 'Soğuk Zincir', no: '2026/356', crime: 'Göçmen kaçakçılığı (CK 79), hayati tehlike',
  def: 'cemil', lawyer: 'murat', detained: true, audience: .6, tone: 'noon', time: 4, clock: 600, seed: 117, stamp: 'TUTUKLU', liman: 1,
  info: [['Sanık', 'Cemil Uysal, tır şoförü'], ['Araç', 'Frigorifik tır, “dondurulmuş balık”'], ['Kasada', '19 kişi, 4\'ü çocuk'], ['Durum', '3 kişi hipotermiyle hastanede']],
  summary: 'Liman çıkışındaki kontrolde, “dondurulmuş balık” taşıdığı beyan edilen frigorifik bir tırın kasasında 19 kişi bulundu. Kasa eksi dört dereceydi; üç kişi hipotermiyle hastaneye kaldırıldı. Şoför, arkada insan olduğunu bilmediğini söylüyor.',
  tags: [['kamuoyu', 'Görüntüler sarsıcı'], ['delil', 'Kasa sıcaklık kaydı'], ['devlet', 'Sınır güvenliği gündemde']],
  ev: 45, truth: 'Cemil biliyordu. Kişi başı ücretin bir kısmı ona ödenmişti. Ama kasanın soğutmasını gece yarısı kendisi kapatmış, kapıyı iki kez açıp su vermişti.',
  intro: [
    ['katip', '2026/356 esas. Tutuklu sanık Cemil Uysal ve müdafii Av. Murat Tekin hazır. Tanık Amina Yusuf tercüman eşliğinde salonda.'],
    ['ic', 'Amina\'nın parmaklarında hâlâ bandaj var. Donmanın izleri.'],
    ['savci', 'On dokuz insan, bir dondurucunun içinde. Sanık bunu biliyordu.'],
    ['murat', 'Müvekkilim kasayı yükletmedi, mühürlü teslim aldı. Bir şoför kasasını açıp bakmaz.', { e: 'smug' }]
  ],
  actions: [
    { id: 'cemil', icon: 'speak', label: 'Sanığı dinle', sub: 'Cemil Uysal', stand: 'cemil',
      lines: [['cemil', 'Otuz yıldır direksiyondayım. Kasayı mühürlü verdiler, mühürlü götürürüm. Bakmam.', { e: 'stern' }], ['cemil', 'Ses duydum diyorlar. Ben motor sesinden başka ses duymadım.']],
      qs: [
        { q: 'Soğutmayı neden kapattın?', lines: [['cemil', '...Arıza verdi. Kapattım.', { e: 'scared' }], ['ic', 'Arıza veren bir soğutucu kayda “elle kapatıldı” diye düşmez.']], note: 'Sanık soğutmayı “arıza” diye kapattığını söylüyor.', ev: 8 }
      ] },
    { id: 'amina', icon: 'witness', label: 'Tanığı dinle', sub: 'Amina Yusuf', stand: 'amina',
      lines: [['amina', 'Kapı iki kez açıldı. Bir adam su verdi. Bıyıklıydı. “Sesinizi çıkarmayın, az kaldı” dedi.', { e: 'sad' }], ['ic', 'Tercüman cümleyi bitirmeden Amina sanığa bakıyor. Bir şey söylemiyor.']],
      note: 'Tanık: Kapıyı açıp su veren bıyıklı bir adam “sesinizi çıkarmayın” dedi.', ev: 15 },
    { id: 'kayit', icon: 'doc', label: 'Kasa sıcaklık kaydı', sub: 'Frigorifik ünite', exhibit: { t: 'doc', title: 'SOĞUTMA ÜNİTESİ KAYDI', sub: 'Tır 34 BGZ 77', lines: ['22.10 Kasa: −18 °C', '00.40 Soğutma ELLE KAPATILDI', '01.15 ve 02.30: Kapı açıldı (2 dk)', '05.50 Kasa: −4 °C'], hl: [1, 2] },
      lines: [['ic', 'Elle kapatılmış. Kapı iki kez açılmış. Kasadakileri hiç bilmeyen bir şoför bunu neden yapsın?']], note: 'Kayıt: Soğutma elle kapatılmış; kapı iki kez açılmış.', ev: 20, flag: { sogutma: 1 } },
    { id: 'para', icon: 'doc', label: 'Sanığın telefonu', sub: 'Ödeme mesajı', exhibit: { t: 'chat', title: 'Ö. Tan', msgs: [['in', 'Balıklar 19. Kişi başı 400 senin.', '21:02'], ['out', 'Çocuk var mı', '21:03'], ['in', 'Sorma.', '21:03']] },
      lines: [['ic', '“Balıklar 19.” Ve yine aynı isim: Ö. Tan.']], note: 'Mesaj: “Balıklar 19. Kişi başı 400 senin.” Gönderen Ö. Tan.', ev: 18, flag: { otan: 1 } }
  ],
  events: { 2: PRESS_K('Kamuoyu: ağır ceza', 12, 8, 'Karar görüntülerle birlikte paylaşıldı.', '“Dondurucudaki çocuklar” etiketi gündeme oturdu.') },
  closing: [
    ['savci', 'Sanık biliyordu, para aldı, sustu. Göçmen kaçakçılığından ve hayati tehlikeye sokmaktan cezalandırılmasını talep ederim.'],
    ['murat', 'Kasayı açıp su veren bir adam katil değildir.'],
    ['cemil', 'Ben... soğutmayı kapattım. Çocuk sesi duydum. Kapattım. Başka bir şey yapamadım.', { e: 'sad' }]
  ],
  verdicts: () => [
    { id: 'mahk', range: [36, 96], label: 'Mahkûmiyet', sub: 'Göçmen kaçakçılığı, 5 yıl', decree: 'Sanık Cemil Uysal\'ın CK 79 uyarınca 5 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
    { id: 'ber', label: 'Beraat', sub: 'Bilmiyordu', decree: 'Sanık Cemil Uysal\'ın BERAATİNE,' }
  ],
  resolve(S, v) {
    const enough = S.ev >= 60, legal = v === 'ber' ? !enough : enough;
    const why = v === 'ber' ? 'Mesaj ve kayıt bilgisini açıkça gösteriyordu.' : 'Bilgi ispatlanmadan mahkûmiyet verildi.';
    const lean = S.sent && S.flags.sogutma && (S.sent.m - S.sent.min) / (S.sent.max - S.sent.min) < .4;
    const reasons = judge(S, { legal, legalWhy: why, vic: v === 'mahk' ? (lean ? 12 : 6) : -12, kam: v === 'mahk' });
    if (lean) reasons.push({ k: 'vicdan', d: 3, t: 'Soğutmayı kapatıp su verdiğini cezaya yansıttın.' });
    const paper = v === 'mahk' ? { kick: 'Liman', head: 'Dondurucudaki 19 kişi: şoföre 5 yıl', sub: 'Mahkeme “biliyordu” dedi', body: 'Frigorifik tırın kasasında 19 kişiyle yakalanan şoför Cemil Uysal cezaya çarptırıldı.\nKararda şoförün soğutmayı kapatıp kasaya su verdiği de yer aldı.', photo: 'amina' } : { kick: 'Liman', head: 'Dondurucu tırın şoförüne beraat', sub: 'Mahkeme “mühürlü kasa” savunmasını kabul etti', body: 'Kasasında 19 kişi bulunan tırın şoförü beraat etti.\nHastanedeki üç kişiden biri hâlâ yoğun bakımda.', photo: 'cemil' };
    const react = v === 'mahk' ? [['amina', 'O su vermeseydi ölürdük. Bunu da bilin.', { e: 'sad' }], ['ic', 'Cemil başını kaldırıp Amina\'ya bakıyor. İlk kez.']] : [['ic', 'Amina bandajlı ellerini kucağına koyuyor. Tercüman bir şey söylemiyor.']];
    const epi = v === 'mahk' ? 'Ö. Tan\'ın adı ikinci kez bir karara girdi. Amina bir yıl sonra bir terzide iş buldu.' : 'Tır üç ay sonra aynı yolda yeniden durduruldu. Bu kez kasada 23 kişi vardı.';
    return { label: v === 'mahk' ? 'Mahkûmiyet, 5 yıl' : 'Beraat', legal, legalWhy: why, reasons, paper, react, epi, flag: { gocmenV: v } };
  }
};

/* 4 · Ölü Balıklar */
const L_KIMYASAL = {
  id: 'kimyasal', title: 'Ölü Balıklar', no: '2026/362', crime: 'Çevreyi kasten kirletme (CK 181)',
  def: 'ferda', lawyer: 'murat', detained: false, audience: .7, tone: 'noon', time: 4, clock: 600, seed: 121, liman: 1,
  info: [['Sanık', 'Ferda Kılınç, liman depo müdürü'], ['Olay', 'Kimyasal sızıntı, Boğazkent Koyu'], ['Sonuç', '3 ton ölü balık, 40 gün avlanma yasağı'], ['Şirket', 'Ateş Lojistik']],
  summary: 'Liman deposundan denize sızan kimyasal yüzünden Boğazkent Koyu\'nda tonlarca balık öldü; koyda kırk gün avlanma yasaklandı. Depo müdürü Ferda Kılınç, sızıntının bir kaza olduğunu söylüyor.',
  tags: [['kamuoyu', 'Balıkçılar ve çevreciler'], ['delil', 'Numune raporu'], ['devlet', 'Liman şirketi güçlü']],
  ev: 45, truth: 'Ferda, varilleri gece denize boşalttırdı; arıtma pahalıydı. Ama emri yazılı aldı: depo sahibi Ateş Lojistik\'in ortağı, gümrük müdürü Sami Ateşoğlu\'nun kardeşiydi.',
  intro: [
    ['katip', '2026/362 esas. Sanık Ferda Kılınç ve müdafii Av. Murat Tekin hazır.'],
    ['ic', 'Arka sırada Hamza Reis\'i görüyorsun. Kasketi elinde.'],
    ['savci', 'Kırk varil kimyasal, gece yarısı, denize. Kaza değil, tercih.'],
    ['murat', 'Varillerden biri devrildi, gerisi bir zincirleme kaza. Müvekkilim tedbirleri aldı.', { e: 'smug' }]
  ],
  actions: [
    { id: 'ferda', icon: 'speak', label: 'Sanığı dinle', sub: 'Ferda Kılınç', stand: 'ferda',
      lines: [['ferda', 'Depoda üç yüz varil vardı. Bir tanesi devrildi, sızdı. Kanala gitti. Kaza.', { e: 'stern' }], ['ferda', 'Arıtma firmasını aradık, gelmediler.']],
      qs: [
        { q: 'Arıtma firması neden gelmedi?', lines: [['ferda', '...Ödeme yapılmamıştı. Yönetim onaylamadı.', { e: 'scared' }]], note: 'Arıtma firmasına ödeme yönetim tarafından onaylanmamış.', ev: 8 },
        { q: 'Yönetimden kim?', lines: [['ferda', 'Ortak. Kenan Ateşoğlu. Gümrük müdürünün kardeşi.', { e: 'scared' }], ['ic', 'Ateşoğlu. Bu dosyada ikinci kez.']], note: 'Depo ortağı Kenan Ateşoğlu, gümrük müdürü Sami Ateşoğlu\'nun kardeşi.', flag: { atesoglu: 1 } }
      ] },
    { id: 'numune', icon: 'doc', label: 'Numune raporu', sub: 'Kıyı ve depo', exhibit: { t: 'doc', title: 'ÇEVRE LABORATUVARI RAPORU', sub: 'Boğazkent Koyu', lines: ['Denizde tespit edilen kimyasal, depodaki 40 varille aynı parti.', 'Kıyıdaki izler tek bir devrilmeyle değil, en az 40 ayrı boşaltmayla uyumlu.', 'Boşaltma noktası: depo arkasındaki gizli boru.'], hl: [1, 2] },
      lines: [['ic', 'Kırk ayrı boşaltma. Gizli bir boru. “Bir varil devrildi” değil.']], note: 'Rapor: En az 40 ayrı boşaltma; gizli boru.', ev: 25 },
    { id: 'email', icon: 'doc', label: 'Şirket e-postası', sub: 'Yönetimden depoya', exhibit: { t: 'doc', title: 'E-POSTA · K. ATEŞOĞLU → F. KILINÇ', sub: '02.10.2026', lines: ['Arıtma teklifi 1,8 milyon. Onaylamıyorum.', 'Variller ay sonuna kadar depoda olmayacak. Nasıl olacağını sen bilirsin.'], hl: [1] },
      lines: [['ic', '“Nasıl olacağını sen bilirsin.” Yine o cümlenin bir kardeşi.']], note: 'E-posta: “Variller ay sonuna kadar depoda olmayacak. Nasıl olacağını sen bilirsin.”', ev: 10, flag: { atesoglu: 1 } }
  ],
  events: { 2: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Ateş Lojistik limanda bin kişi çalıştırıyor.', 'Bir depo müdürü yeterli. Şirkete dokunmayın.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: şirket dosyaya girmesin', up: 10, down: 12, reply: r, okT: 'Liman şirketi sessizce teşekkür etti.', badT: 'Ateşoğlu ailesi seni not etti.' }); } },
  closing: [
    ['savci', 'Sanık emri aldı ve uyguladı. Ama emri verenin adı da artık dosyada.'],
    ['murat', 'Müvekkilim şirketin kurbanı. En az ceza.'],
    ['ferda', 'Ben de bu şehirde yaşıyorum. Kızım o koyda yüzerdi.', { e: 'sad' }]
  ],
  verdicts: S => [
    { id: 'mahk', range: [12, 60], label: 'Mahkûmiyet', sub: 'Çevreyi kasten kirletme, 2 yıl', decree: 'Sanık Ferda Kılınç\'ın CK 181 uyarınca 2 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
    { id: 'suc', label: 'Mahkûmiyet + şirket ortağı hakkında suç duyurusu', sub: S.flags.atesoglu ? 'Kenan Ateşoğlu savcılığa' : 'Emri verenin adı dosyada yok', dis: !S.flags.atesoglu, decree: 'Sanık Ferda Kılınç\'ın 2 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA; Ateş Lojistik ortağı Kenan Ateşoğlu hakkında SUÇ DUYURUSUNDA BULUNULMASINA,' },
    { id: 'tak', label: 'Taksirle kirletme', sub: 'Adli para cezası', decree: 'Sanık Ferda Kılınç\'ın CK 182 uyarınca ADLİ PARA CEZASI İLE CEZALANDIRILMASINA,' }
  ],
  resolve(S, v) {
    const enough = S.ev >= 60, legal = v === 'tak' ? !enough : enough;
    const why = v === 'tak' ? 'Kırk ayrı boşaltma kazayla açıklanamaz; kast açıktı.' : 'Kast ispatlanmadan hüküm kuruldu.';
    const reasons = judge(S, { legal, legalWhy: why, vic: v === 'suc' ? 14 : v === 'mahk' ? 6 : -10, dev: v === 'tak', kam: v !== 'tak' });
    const paper = { kick: 'Çevre', head: v === 'tak' ? 'Ölü balıklara para cezası' : v === 'suc' ? 'Koyu zehirleyen emir: Ateşoğlu' : 'Koyu zehirleyen müdüre hapis', sub: v === 'suc' ? 'Mahkeme şirket ortağı Kenan Ateşoğlu hakkında suç duyurusunda bulundu' : v === 'mahk' ? 'Ferda Kılınç\'a 2 yıl' : 'Mahkeme “taksir” dedi', body: 'Boğazkent Koyu\'nda üç ton balığın ölümüne yol açan kimyasal sızıntı davası sonuçlandı.' + (v === 'suc' ? '\nAteşoğlu soyadı bu ay liman dosyalarında ikinci kez geçti.' : ''), photo: 'ferda' };
    const react = v === 'tak' ? [['ic', 'Hamza Reis kasketini başına geçirip çıkıyor.']] : [['ic', 'Arka sırada Hamza Reis başını sallıyor. Yavaşça.']];
    const epi = v === 'suc' ? 'Koyda avlanma yasağı otuz günde kalktı. Kenan Ateşoğlu ifadeye çağrıldı; ağabeyi Sami Bey o gün izin aldı.' : v === 'mahk' ? 'Ferda cezasını aldı. Depo bir ay kapalı kaldı, sonra başka bir müdürle açıldı.' : 'Para cezası şirket tarafından ödendi. Ertesi yaz koyda yine ölü balıklar görüldü.';
    return { label: { mahk: 'Mahkûmiyet, 2 yıl', suc: 'Mahkûmiyet + suç duyurusu', tak: 'Taksir, adli para cezası' }[v], legal, legalWhy: why, reasons, paper, react, epi, flag: { kimyasalV: v } };
  }
};

/* 5 · Gümrük Müdürü (paketin finali) */
const L_SEF = {
  id: 'limansef', title: 'Gümrük Müdürü', no: '2026/371', crime: 'Suç örgütü kurma (CK 220), rüşvet (CK 252)',
  def: 'sami', lawyer: 'murat', detained: false, audience: .95, tone: 'noon', time: 5, clock: 570, seed: 127, liman: 1,
  info: [['Sanık', 'Sami Ateşoğlu, liman gümrük müdürü'], ['İddia', 'Konteyner, tekne ve tır ağı'], ['Tanık', 'Gümrük müşaviri Ö. Tan (itirafçı)'], ['Durum', 'Tutuksuz, yurt dışı yasağı']],
  summary: 'Konteyner, balıkçı teknesi ve dondurucu tır davalarında adı geçen gümrük müşaviri Ö. Tan itirafçı oldu: Hepsinin arkasında liman gümrük müdürü Sami Ateşoğlu\'nun olduğunu söylüyor.',
  tags: [['devlet', 'Bakanlık çok rahatsız'], ['kamuoyu', 'Liman dosyası'], ['delil', 'İtirafçı ve kayıtlar']],
  ev: 30, truth: 'Sami Ateşoğlu yedi yıl boyunca limandan “kör” konteyner, tekne ve tır geçirdi. Her geçişten pay aldı.',
  intro: [
    ['katip', '2026/371 esas. Sanık Sami Ateşoğlu ve müdafii Av. Murat Tekin hazır. İtirafçı tanık Ö. Tan koruma altında salonda.'],
    ['ic', 'Salon tıklım tıklım. Ön sırada Levent Aksu, Hamza Reis ve bandajlı elleriyle Amina oturuyor.'],
    ['savci', 'Üç dosya, üç ayrı sanık. Ama hepsinin ucu aynı odaya çıkıyor.'],
    ['murat', 'Bir itirafçının ceza indirimi için söyledikleri, otuz yıllık bir kamu görevlisini mahkûm etmeye yetmez.', { e: 'smug' }]
  ],
  actions: [
    { id: 'sami', icon: 'speak', label: 'Sanığı dinle', sub: 'Sami Ateşoğlu', stand: 'sami',
      lines: [['sami', 'Otuz yıl bu devlete hizmet ettim. Bir müşavirin yalanlarıyla mı yargılanacağım?', { e: 'smug' }], ['sami', 'Kardeşimin şirketi ayrı, benim görevim ayrı.']],
      qs: [
        { q: 'Levent Aksu\'yu o gün odanıza çağırdınız mı?', lines: [['sami', 'Ben günde yirmi memur çağırırım.', { e: 'stern' }], ['ic', 'Ne evet, ne hayır.']], note: 'Sanık memuru çağırdığını inkâr etmedi.', ev: 6 }
      ] },
    { id: 'otan', icon: 'witness', label: 'İtirafçıyı dinle', sub: 'Gümrük müşaviri Ö. Tan', exhibit: { t: 'doc', title: 'İTİRAFÇI İFADESİ · Ö. TAN', sub: 'Koruma altında', lines: ['Her “kör” geçişin listesini Sami Bey\'e ben götürürdüm.', 'Konteyner başına 200 bin, tır başına 150 bin, tekne başına 80 bin.', 'Paralar Ateş Lojistik\'in “danışmanlık” faturalarıyla aklanırdı.'], hl: [1, 2] },
      lines: [['ic', 'Tarife bile var. Konteyner, tır, tekne.']], note: 'İtirafçı: Her kör geçiş için müdüre pay; Ateş Lojistik üzerinden aklama.', ev: 15 },
    { id: 'fatura', icon: 'doc', label: 'MASAK raporu', sub: 'Ateş Lojistik faturaları', exhibit: { t: 'doc', title: 'MASAK ANALİZİ · ATEŞ LOJİSTİK', sub: '2019–2026', lines: ['Ö. Tan\'ın şirketinden Ateş Lojistik\'e 212 “danışmanlık” faturası.', 'Faturaların tarihleri, şüpheli geçişlerle 198 kez aynı gün.', 'Ateş Lojistik\'ten S. Ateşoğlu\'nun eşine düzenli “kira” ödemesi.'], hl: [1, 2] },
      lines: [['ic', 'İki yüz on iki faturanın yüz doksan sekizi, kör geçişlerle aynı gün.']], note: 'MASAK: Faturalar şüpheli geçişlerle 198 kez aynı gün; müdürün eşine düzenli ödeme.', ev: 22 },
    { id: 'zincir', icon: 'doc', label: 'Önceki dosyaları birleştir', sub: 'Konteyner, tekne, tır, koy', cond: S => (G.flags.konteynerV === 'suc') + (G.flags.balikciV === 'berS') + (G.flags.gocmenV === 'mahk') + (G.flags.kimyasalV === 'suc') >= 2,
      lines: [['ic', 'Kendi kararlarını önüne koyuyorsun. Her suç duyurusu, her “yukarısı biliyor”, her Ateşoğlu. Bir ağ beliriyor.'], ['savci', 'Sayın Başkan, mahkemenizin önceki kararları bu dosyanın omurgasıdır.']], note: 'Önceki liman kararlarındaki suç duyuruları aynı kişiyi gösteriyor.', ev: 25 }
  ],
  events: {
    2: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Sami Bey\'in dosyası Bakanlıkta çok konuşuluyor.', 'Bir itirafçının sözüyle otuz yıllık bürokrat harcanmaz.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: beraat', up: 16, down: 18, reply: r, okT: 'Bakanlık “sükûnetle karşılandı” açıklaması yaptı.', badT: 'Bir bakan yardımcısı adını telaffuz etti.' }); },
    3: PRESS_K('Kamuoyu: Liman hesap versin', 14, 14, 'Liman işçileri karar anında iş bıraktı ve alkışladı.', '“Limanda kör karar” manşeti çıktı.')
  },
  closing: [
    ['savci', 'Üç sanık mahkemenizden geçti; üçü de aynı adı verdi. Sanığın örgüt kurmak ve rüşvetten cezalandırılmasını talep ederim.'],
    ['murat', 'Bir itirafçı, birkaç fatura, bir tesadüfler zinciri. Beraat.'],
    ['sami', 'Bu limanı ben döndürdüm. Benden sonra da biri döndürecek. Unutmayın.', { e: 'smug' }]
  ],
  verdicts: () => [
    { id: 'mahk', range: [96, 240], label: 'Mahkûmiyet', sub: 'Örgüt ve rüşvet, 12 yıl', decree: 'Sanık Sami Ateşoğlu\'nun CK 220 ve 252 uyarınca toplam 12 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA, TUTUKLANMASINA,' },
    { id: 'ber', label: 'Beraat', sub: 'İtirafçı sözü yetmez', decree: 'Sanık Sami Ateşoğlu\'nun BERAATİNE,' }
  ],
  resolve(S, v) {
    const enough = S.ev >= 60, legal = v === 'mahk' ? enough : !enough;
    const why = v === 'mahk' ? 'Tek başına itirafçı beyanıyla mahkûmiyet kurulamaz; destekleyici delil yetersizdi.' : 'MASAK raporu ve önceki dosyalar itirafçıyı doğruluyordu.';
    const reasons = judge(S, { legal, legalWhy: why, vic: v === 'mahk' ? (legal ? 18 : 4) : -14, dev: v === 'ber', kam: v === 'mahk' });
    const paper = v === 'mahk' ? { kick: 'Son dakika', head: 'Limanın kör noktası kapandı', sub: 'Gümrük müdürü Sami Ateşoğlu\'na 12 yıl hapis', body: 'Konteyner, balıkçı teknesi ve dondurucu tır davalarının ardından gelen dosyada gümrük müdürü Sami Ateşoğlu tutuklandı.\nLiman işçileri kararı iş bırakıp alkışlayarak karşıladı.', photo: 'sami' } : { kick: 'Liman', head: 'Gümrük müdürüne beraat', sub: 'Mahkeme itirafçıyı yeterli bulmadı', body: 'Liman kaçakçılık ağının başı olmakla suçlanan gümrük müdürü Sami Ateşoğlu beraat etti.\nAteşoğlu adliye çıkışında gazetecilere el salladı.', photo: 'sami' };
    const react = v === 'mahk' ? [['sami', 'Bu karar bozulur. Bekleyin.', { e: 'angry' }], ['ic', 'Ön sırada Hamza Reis kasketini kalbine bastırıyor. Amina bandajlı ellerini birbirine kenetliyor.']] : [['ic', 'Sami Ateşoğlu ceketini ilikleyip çıkıyor. Ön sıradakiler kıpırdamıyor.']];
    const epi = v === 'mahk' ? (legal ? 'Karar onandı. Limanda yeni bir gümrük müdürü göreve başladı; ilk işi bütün konteynerleri açtırmak oldu.' : 'Karar “destekleyici delil eksikliğinden” bozuldu; dosya yeniden görüldü. Sami Ateşoğlu bu kez de mahkûm oldu.') : 'Sami Ateşoğlu bir yıl sonra emekli oldu ve kardeşinin şirketine danışman oldu.';
    if (v === 'mahk' && legal) ach('liman');
    return { label: v === 'mahk' ? 'Mahkûmiyet, 12 yıl' : 'Beraat', legal, legalWhy: why, reasons, paper, react, epi, flag: { limansefV: v } };
  }
};

[L_KONTEYNER, L_BALIKCI, L_GOCMEN, L_KIMYASAL, L_SEF].forEach(c => { CASES.push(c); ALLC[c.id] = c; });
Object.assign(PROS_BY, { balikci: 'dogukan', gocmen: 'dogukan', limansef: 'dogukan' });
Object.assign(TEASER, {
  konteyner: { head: '47 numaralı konteyner', sub: 'Kaçak sigara dolu konteyneri “görüldü” diye damgalayan gümrük memuru hâkim karşısında.' },
  balikci: { head: 'Gece teknesi davası', sub: 'Teknesinde uyuşturucu bulunan 67 yaşındaki balıkçı yargılanıyor. Balıkçılar adliyede.' },
  gocmen: { head: 'Soğuk zincir davası', sub: 'Dondurucu tırın kasasında 19 kişiyle yakalanan şoför hâkim karşısında.' },
  kimyasal: { head: 'Ölü balıklar davası', sub: 'Boğazkent Koyu\'nu zehirleyen kimyasal sızıntının depo müdürü yargılanıyor.' },
  limansef: { head: 'Liman davasında büyük gün', sub: 'Gümrük müdürü Sami Ateşoğlu hâkim karşısında. İtirafçı müşavir konuşacak.' }
});
ACH.push(['liman', 'Limanın kör noktası', 'Liman Davaları paketinde gümrük müdürünü haklı bir kararla mahkûm et.']);
NEWS.push(
  { k: 'Liman', t: 'Boğazkent Limanı\'nda konteyner trafiği rekor kırdı; gümrükte bekleme süresi “sıfıra yakın”.', days: [3, 6], liman: 1 },
  { k: 'Liman', t: 'Balıkçılar: “Gece limandan çıkan tekneler balığa gitmiyor.”', days: [5, 9], liman: 1 }
);
