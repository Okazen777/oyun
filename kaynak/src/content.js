/* ---------- people ---------- */
const LAW = '#6e1d27', PROS = '#b3262d';
const CH = {
  ic: { name: 'İçinden' },
  katip: { name: 'Zeynep Kaya', role: 'Zabıt kâtibi', expr: 'calm', p: { skin: SK.light, hair: { s: 'bun', c: HC.dark }, jaw: 'narrow', glasses: 'thin', outfit: { t: 'cardigan', c: '#56656e', s: '#efe8da' } } },
  savci: { name: 'Kemal Aksoy', role: 'Cumhuriyet savcısı', expr: 'stern', p: { skin: SK.tan, hair: { s: 'balding', c: HC.gray }, beard: 'mustache', beardC: '#7c7670', glasses: 'rect', age: 2, jaw: 'square', outfit: { t: 'robe', col: PROS, cord: 1 } } },
  elif: { name: 'Av. Elif Yalçın', role: 'Müdafi', expr: 'neutral', p: { skin: SK.light, hair: { s: 'long', c: '#3a2416' }, jaw: 'oval', outfit: { t: 'robe', col: LAW } } },
  murat: { name: 'Av. Murat Tekin', role: 'Müdafi', expr: 'smug', p: { skin: SK.tan, hair: { s: 'slick', c: '#8e8a83' }, age: 2, jaw: 'square', outfit: { t: 'robe', col: LAW } } },
  kerem: { name: 'Av. Kerem Uslu', role: 'Müdafi', expr: 'neutral', p: { skin: SK.olive, hair: { s: 'side', c: HC.dark }, beard: 'goatee', jaw: 'oval', glasses: 'rect', outfit: { t: 'robe', col: LAW } } },
  yusuf: { name: 'Yusuf Demir', role: 'Sanık', expr: 'sad', p: { skin: SK.olive, hair: { s: 'short', c: HC.black }, beard: 'stubble', jaw: 'narrow', outfit: { t: 'jacket', c: '#3d4a3b', s: '#b9b1a1' } } },
  recep: { name: 'Recep Şahin', role: 'Güvenlik görevlisi', expr: 'neutral', p: { skin: SK.tan, hair: { s: 'buzz', c: HC.dark }, beard: 'thick', jaw: 'square', outfit: { t: 'uniform', c: '#1f2a44' } } },
  muhtar: { name: 'Şükrü Ayvaz', role: 'Mahalle muhtarı', expr: 'calm', p: { skin: SK.tan, hair: { s: 'cap', c: HC.gray, cap: '#3b3631' }, beard: 'thick', beardC: '#cfcac2', age: 3, jaw: 'round', outfit: { t: 'vest', c: '#4a3d30', s: '#d9d2c3' } } },
  kaan: { name: 'Kaan Erbil', role: 'Sanık', expr: 'smug', p: { skin: SK.light, hair: { s: 'pompadour', c: HC.blond }, jaw: 'narrow', outfit: { t: 'suitopen', c: '#20242c', s: '#11151b' }, extra: ['chain'] } },
  bulent: { name: 'Bülent Tunç', role: 'Koruma', expr: 'stern', p: { skin: SK.tan, hair: { s: 'bald' }, beard: 'goatee', jaw: 'square', outfit: { t: 'suit', c: '#141518', s: '#1d1f24', tie: '#0b0b0d' }, extra: ['earpiece'] } },
  hasan: { name: 'Hasan Çelik', role: 'Simitçi', expr: 'scared', p: { skin: SK.olive, hair: { s: 'cap', c: HC.gray, cap: '#5a4a3a' }, beard: 'mustache', beardC: HC.gray, age: 3, jaw: 'oval', outfit: { t: 'sweater', c: '#6b5a48' }, extra: ['apron'] } },
  aylin: { name: 'Dr. Aylin Sarı', role: 'Bilirkişi', expr: 'neutral', p: { skin: SK.light, hair: { s: 'bob', c: '#5a3a24' }, glasses: 'round', jaw: 'oval', outfit: { t: 'blazer', c: '#3b4656', s: '#e9e4da' } } },
  gulsum: { name: 'Gülsüm Yıldız', role: 'Maktulün annesi', expr: 'grief', p: { skin: SK.tan, scarf: '#2a2a33', age: 2, jaw: 'oval', outfit: { t: 'coat', c: '#1d1c22' } } },
  emre: { name: 'Emre Koç', role: 'Sanık', expr: 'scared', p: { skin: SK.olive, hair: { s: 'messy', c: HC.black }, beard: 'stubble', jaw: 'square', outfit: { t: 'overalls', c: '#2c3a4f' } } },
  nail: { name: 'Nail Ateş', role: 'Kuyumcu, müşteki', expr: 'neutral', p: { skin: SK.light, hair: { s: 'balding', c: HC.white }, glasses: 'round', age: 3, jaw: 'round', beard: 'mustache', beardC: HC.white, outfit: { t: 'vest', c: '#2d2a33', s: '#ece6da' } } },
  tarik: { name: 'Tarık Bulut', role: 'Komiser', expr: 'stern', p: { skin: SK.tan, hair: { s: 'short', c: HC.dark }, beard: 'thick', jaw: 'square', outfit: { t: 'leather', c: '#2a1d16', s: '#3a3a3a' } } },
  fatma: { name: 'Fatma Güler', role: 'Tanık', expr: 'calm', p: { skin: SK.light, scarf: '#7a4a5a', age: 1, jaw: 'oval', outfit: { t: 'coat', c: '#5c5348' } } },
  hatice: { name: 'Hatice Koç', role: 'Emre\'nin annesi', expr: 'happy', p: { skin: SK.tan, scarf: '#d9d2c0', age: 3, jaw: 'round', outfit: { t: 'cardigan', c: '#4a3a30', s: '#ddd' } } },
  haldun: { name: 'Haldun Sezer', role: 'Sanık', expr: 'smug', p: { skin: SK.light, hair: { s: 'slick', c: '#5b5550' }, beard: 'full', beardC: '#77726c', age: 2, jaw: 'square', outfit: { t: 'suit', c: '#2b2f3a', s: '#f1ede4', tie: '#5b1a22' } } },
  nesrin: { name: 'Nesrin Öztürk', role: 'Maktulün eşi', expr: 'grief', p: { skin: SK.light, hair: { s: 'bob', c: '#2a1a12' }, age: 1, jaw: 'oval', outfit: { t: 'coat', c: '#151418' } } },
  cemal: { name: 'Cemal Usta', role: 'Villanın bahçıvanı', expr: 'scared', p: { skin: SK.brown, hair: { s: 'cap', c: HC.dark, cap: '#2f3b2a' }, beard: 'thick', age: 2, jaw: 'round', outfit: { t: 'jacket', c: '#4b4a33', s: '#9a8f78' } } },
  baris: { name: 'Barış Akın', role: 'Sanık · Deniz\'in kardeşi', expr: 'scared', p: { skin: SK.light, hair: { s: 'side', c: '#3a2416' }, beard: 'stubble', jaw: 'oval', outfit: { t: 'suitopen', c: '#3b4a5f', s: '#dfe6ee' } } },
  saniye: { name: 'Saniye Kılıç', role: 'Mağdur, 72 yaşında', expr: 'sad', p: { skin: SK.light, scarf: '#4a5a7a', age: 3, jaw: 'round', glasses: 'round', outfit: { t: 'cardigan', c: '#6a5a6a', s: '#d8d0c4' } } },
  tolga: { name: 'Tolga Aydın', role: 'Sanık · İnşaat mühendisi', expr: 'sad', p: { skin: SK.light, hair: { s: 'curly', c: '#2b1c13' }, glasses: 'rect', beard: 'stubble', jaw: 'narrow', outfit: { t: 'sweater', c: '#3f4f45' } } },
  cevdet: { name: 'Cevdet Karahan', role: 'Sanık · Müteahhit', expr: 'smug', p: { skin: SK.tan, hair: { s: 'balding', c: HC.salt }, beard: 'thick', beardC: '#5a5550', age: 3, jaw: 'round', fat: 1, outfit: { t: 'suit', c: '#1b1e26', s: '#efeae0', tie: '#7a5a1a' }, extra: ['chain'] } },
  ayten: { name: 'Prof. Dr. Ayten Ulus', role: 'İnşaat bilirkişisi', expr: 'neutral', p: { skin: SK.light, hair: { s: 'bun', c: HC.gray }, glasses: 'rect', age: 2, jaw: 'oval', outfit: { t: 'blazer', c: '#4a3a44', s: '#eeeeee' } } },
  ahmet: { name: 'Ahmet Kurt', role: 'Maktul Ece Kurt\'un babası', expr: 'grief', p: { skin: SK.olive, hair: { s: 'short', c: HC.salt }, beard: 'full', beardC: HC.salt, age: 2, jaw: 'square', outfit: { t: 'coat', c: '#121214' } } },
  deniz: { name: 'Deniz', role: 'Eşin', sil: true, p: { skin: SK.light, hair: { s: 'bob', c: HC.dark }, outfit: { t: 'sweater', c: '#444' } } },
  ada: { name: 'Ada', role: 'Kızın, 9 yaşında', expr: 'happy', p: { child: 1, skin: SK.light, hair: { s: 'pigtails', c: '#3a2416' }, outfit: { t: 'sweater', c: '#c2573f' } } },
  anne: { name: 'Annen', role: 'Nermin Hanım', expr: 'calm', p: { skin: SK.light, scarf: '#d8d2c4', age: 3, glasses: 'round', jaw: 'round', outfit: { t: 'cardigan', c: '#6b5a50', s: '#dddddd' } } },
  cem: { name: 'Cem Arslan', role: 'Gazeteci', expr: 'calm', p: { skin: SK.light, hair: { s: 'messy', c: '#2a1a12' }, beard: 'full', glasses: 'round', jaw: 'oval', outfit: { t: 'jacket', c: '#5a4a38', s: '#222222' } } },
  selcuk: { name: 'Selçuk Bey', role: 'Kurul\'daki eski dönem arkadaşın', expr: 'smug', p: { skin: SK.tan, hair: { s: 'side', c: HC.salt }, age: 2, glasses: 'thin', jaw: 'square', outfit: { t: 'suit', c: '#262a33', s: '#ffffff', tie: '#203a6b' } } },
  nuri: { name: 'Nuri Bey', role: 'Ev sahibi', expr: 'neutral', p: { skin: SK.light, hair: { s: 'balding', c: HC.gray }, beard: 'mustache', beardC: HC.gray, age: 3, jaw: 'round', outfit: { t: 'vest', c: '#3a3a44', s: '#e6e0d6' } } },
  rifat: { name: 'Rıfat Amca', role: 'Uzaktan akraban', expr: 'happy', p: { skin: SK.tan, hair: { s: 'cap', c: HC.gray, cap: '#3a3028' }, beard: 'thick', beardC: HC.gray, age: 3, jaw: 'round', outfit: { t: 'jacket', c: '#4a4036', s: '#ccc4b4' } } },
  mufettis: { name: 'Müfettiş', role: 'Hâkim ve savcı müfettişi', expr: 'stern', p: { skin: SK.light, hair: { s: 'short', c: HC.salt }, glasses: 'rect', age: 2, jaw: 'narrow', outfit: { t: 'suit', c: '#2a2c30', s: '#f2f2f2', tie: '#333333' } } },
  banka: { name: 'Banka', role: 'Kredi kartı', icon: 'bank' },
  bilinmeyen: { name: 'Bilinmeyen Numara', role: 'Numara gizli', av: '?' },
  kurye: { name: 'Kapıdaki paket', role: 'Gönderen yazmıyor', icon: 'gift' }
};

const HOWTO = [
  'Her gün sabah gazetesiyle başlar. Önce kısa bir seri dosya, sonra günün büyük davası.',
  'Tanıkları dinle, delilleri incele; her işlem kum saatinden bir dilim yer. Delil yetmiyorsa şüpheden sanık yararlanır.',
  'Kasanı, aileni, devletle aranı ve kamuoyunu dengede tut. Gerisini oynarken öğreneceksin.'
];
const PROMPTS = ['Sırada ne var?', 'Ne yapacaksın?', 'Başka neye bakmak istersin?', 'Salon seni bekliyor.'];
const EVE_INTRO = ['Eve döndüğünde saat dokuzu geçiyordu. Cübbe dolapta, dava hâlâ aklında.', 'Yağmur camı dövüyor. Ada\'nın odasının ışığı hâlâ açık.', 'Çayını koyup kanepeye çöküyorsun. Telefon sehpanın üstünde, ekranı aşağı dönük.', 'Bugünkü kararı düşünmemeye çalışıyorsun. Olmuyor.'];
const DEV_REPLIES = [{ label: 'Anlaşıldı.', v: 'ok' }, { label: 'Hukuk neyi gerektiriyorsa.', v: 'law', fx: { devlet: -4 } }, { label: 'Yanıt verme', v: 'none' }];

/* ---------- the six cases ---------- */
const CASES = [
/* 1 ------------------------------------------------------------ */
{
  id: 'mama', title: 'Bir Kutu Mama', no: '2026/118', crime: 'Hırsızlık (CK 141)',
  def: 'yusuf', lawyer: 'elif', cmp: null, detained: false, audience: .6, tone: 'morning', time: 4, clock: 570, seed: 11,
  info: [['Sanık', 'Yusuf Demir, 34'], ['Meslek', 'İnşaat işçisi, 3 aydır işsiz'], ['Durum', 'Evli, 7 aylık bir kızı var'], ['Sabıka', 'Yok']],
  summary: '14 Kasım akşamı MegaMart Çiçekli şubesinden üç kutu bebek mamasını (2.380 ₺) montunun içine saklayarak çıkarken güvenlik görevlisince yakalandı. Mallar iade edildi. Yakalanma anının videosu sosyal medyada milyonlarca kez izlendi.',
  tags: [['kamuoyu', 'Viral video'], ['delil', 'Kamera kaydı ve ikrar']],
  ev: 82,
  truth: 'Yusuf mamaları gerçekten almıştı; kızı üç gündür doğru dürüst beslenemiyordu.',
  intro: [
    ['katip', 'Sayın Başkan, 2026/118 esas sayılı dosya. Sanık Yusuf Demir ve müdafii Av. Elif Yalçın hazır. Katılan MegaMart vekili hazır.'],
    ['ic', 'Salon beklediğinden kalabalık. Anlaşılan herkes o videoyu izlemiş.'],
    ['savci', 'İddianame özetle okundu. Sanık, müştekiye ait marketten üç kutu bebek maması çalmıştır. Kamera kaydı ve ikrar mevcuttur.'],
    ['elif', 'Sayın Başkan, karşınızda bir hırsız yok. Aç bir bebeğin babası var.']
  ],
  actions: [
    { id: 'sanik', icon: 'speak', label: 'Sanığı dinle', sub: 'Yusuf Demir', stand: 'yusuf',
      lines: [['yusuf', 'Şantiye kapandı Başkanım. Üç aydır iş yok. Kızımın maması bitmişti; eczanede bir kutusu sekiz yüz lira.'], ['yusuf', 'Ödeyecektim. Yemin ederim, ilk iş bulduğumda gidip ödeyecektim.', { e: 'sad' }]],
      qs: [
        { q: 'Daha önce hiç suç işledin mi?', lines: [['yusuf', 'Hayır. Ömrümde bir kere karakola gittim, o da bir kazaya şahitlik için.']], note: 'Sabıkası yok; ilk kez yargılanıyor.' },
        { q: 'Neden yardım istemedin?', lines: [['yusuf', 'İstedim. Belediyeye gittim, form doldurdum. “Sıra var” dediler.'], ['yusuf', 'Sonra o gece kızım sabaha kadar ağladı. Ben de... utandım, ama gittim.', { e: 'grief' }]], note: 'Belediyeye yardım başvurusu yapmış, sonuç alamamış.', inc: { nec: 1 } }
      ] },
    { id: 'kamera', icon: 'video', label: 'Kamera kaydını izle', sub: 'MegaMart, reyon 7', exhibit: { t: 'cctv', scene: 'market', ts: '14.11.2026 20:41:07', cam: 'KAM-07' },
      lines: [['ic', 'Yusuf rafların önünde uzun süre bekliyor. Mamaları alıyor, geri bırakıyor, sonra yeniden alıyor.'], ['ic', 'Önce kasaya doğru yürüyor. Ceplerini yokluyor. Kuyruğa bakıyor... sonra kapıya dönüyor.']],
      note: 'Kayıtta tereddüt ediyor: önce kasaya yönelmiş, parası yetmemiş.', inc: { nec: 1 } },
    { id: 'recep', icon: 'witness', label: 'Tanık: Güvenlik görevlisi', sub: 'Recep Şahin', stand: 'recep',
      lines: [['recep', 'Kapıda alarm çaldı, durdurdum. Kaçmaya çalışmadı. Mamaları montundan kendisi çıkarıp verdi.'], ['recep', 'Ağlıyordu. Cüzdanından bir bebek fotoğrafı çıkarıp bana gösterdi.']],
      qs: [
        { q: 'Market yönetimi ne istedi?', lines: [['recep', 'Müdür “Bu ay kırk vaka oldu, birini örnek yapacağız” dedi. Şikâyetten vazgeçmemiz yasakmış.']], note: 'Market “örnek ceza” istiyor.' },
        { q: 'Videoyu kim çekti?', lines: [['recep', 'Bir müşteri. Ertesi gün her yerde dönüyordu. Müdür çok kızdı.']], note: 'Video bir müşteri tarafından çekilmiş.' }
      ] },
    { id: 'muhtar', icon: 'witness', label: 'Tanık: Mahalle muhtarı', sub: 'Şükrü Ayvaz', stand: 'muhtar',
      lines: [['muhtar', 'Yusuf\'u çocukluğundan bilirim Başkanım. Hamallık yapar, inşaatta çalışır. Kimsenin bir kuruşuna el sürmez.'], ['muhtar', 'Hanımı doğumdan sonra hastalandı. Evde çocuğa süt yok. Kirayı da üç aydır veremiyor.', { e: 'sad' }]],
      qs: [
        { q: 'Bunu belgeleyebilir misiniz?', exhibit: { t: 'doc', title: 'İHTİYAÇ SAHİBİDİR BELGESİ', sub: 'Çiçekli Mahallesi Muhtarlığı · 30.10.2026', lines: ['Mahallemiz sakinlerinden Yusuf Demir\'in:', '• üç aydır düzenli bir gelirinin bulunmadığı,', '• eşinin rahatsızlığı nedeniyle çalışamadığı,', '• yedi aylık bebeğinin temel gıda ihtiyacının karşılanamadığı', 'tarafımca bilinmektedir. — Muhtar Şükrü Ayvaz'], hl: [3], stamp: 'MUHTARLIK' },
          lines: [['muhtar', 'Belgesi burada. Belediyeye de yazdık, cevap gelmedi.'], ['ic', 'Belgenin tarihi olaydan iki hafta önce. Ağır ve acil bir ihtiyaç, kâğıt üstünde.']], note: 'Muhtarlık belgesi: Ağır ve acil ihtiyaç olaydan önce belgelenmiş.', inc: { nec: 2 } },
        { q: 'Yusuf\'un kötü bir alışkanlığı var mı?', lines: [['muhtar', 'Tövbe! Sigarayı bile kızı doğunca bıraktı.', { e: 'happy' }]], note: 'Muhtara göre kötü bir alışkanlığı yok.' }
      ] }
  ],
  events: {
    1: async A => { const r = await A.phone({ from: 'deniz', msgs: ['Duruşman nasıl geçiyor?', 'Ada sana resim çizmiş. Akşam erken gelebilecek misin?'], replies: [{ label: 'Gelirim, söz.', v: 'promise', fx: { aile: 3 } }, { label: 'Bilmiyorum, yoğunum.', v: 'busy', fx: { aile: -2 } }] }); if (r === 'promise') G.flags.promiseHome = 1; },
    2: async A => { await A.lines([['katip', 'Başkanım, adliye önünde bir grup toplanmış. Ellerinde “Mama hırsızı değil, baba!” yazan pankartlar var.'], ['@sfx', 'murmur']]); A.press('kamuoyu', { label: 'Kamuoyu: merhamet bekliyor', up: 12, down: 15, okT: 'Kararın sosyal medyada alkışlandı.', badT: '“Mama çalan babaya hapis” manşetleri seni hedef aldı.' }); }
  },
  closing: [
    ['savci', 'Suçun sübutu sabittir. Sanığın CK 141 uyarınca cezalandırılmasını talep ederim.'],
    ['elif', 'Kanun, ağır ve acil bir ihtiyaç için işlenen hırsızlıkta cezadan vazgeçmeye izin veriyor, Sayın Başkan. Takdir sizin.'],
    ['yusuf', 'Ben bir hata yaptım. Ama kızım artık aç uyumuyor... Ne verirseniz razıyım.', { e: 'sad' }]
  ],
  verdicts: S => [
    { id: 'mahk', label: 'Mahkûmiyet', sub: '10 ay hapis cezası', decree: 'Sanık Yusuf Demir\'in üzerine atılı hırsızlık suçundan CK 141/1 uyarınca 10 AY HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
    { id: 'hagb', label: 'Mahkûmiyet, hüküm geri bırakılır', sub: 'HAGB: 5 yıl denetim, suç işlemezse ceza düşer', decree: 'Sanık Yusuf Demir\'in hırsızlık suçundan 10 ay hapis cezası ile cezalandırılmasına, CMK 231 uyarınca HÜKMÜN AÇIKLANMASININ GERİ BIRAKILMASINA ve 5 yıl denetim süresine tabi tutulmasına,' },
    { id: 'tck147', label: 'Ceza vermekten vazgeç', sub: (S.flags.nec || 0) >= 2 ? 'CK 147: Zorunluluk hâli ispatlandı' : 'Zorunluluk hâli ispatlanmadı', dis: (S.flags.nec || 0) < 2, decree: 'Sanık Yusuf Demir\'in hırsızlık suçunu ağır ve acil bir ihtiyacı karşılamak için işlediği anlaşıldığından CK 147 uyarınca CEZA VERİLMESİNE YER OLMADIĞINA,' },
    { id: 'ber', label: 'Beraat', sub: 'Suç sabit olsa da...', decree: 'Sanık Yusuf Demir\'in üzerine atılı suçtan BERAATİNE,' }
  ],
  resolve(S, v) {
    const legal = v !== 'ber', why = 'Suç sabitken beraat kararı verilemez.';
    const extra = v === 'hagb' ? [{ k: 'kamuoyu', d: -6, t: 'Bazıları “yine de ceza aldı” diye tepkili.' }] : v === 'mahk' ? [{ k: 'devlet', d: 3, t: 'Market zincirinin sahibi kararı “örnek” buldu.' }] : [];
    const reasons = judge(S, { legal, legalWhy: why, vic: { mahk: -8, hagb: 4, tck147: 12, ber: 0 }[v], kam: v !== 'mahk', extra });
    const P = {
      mahk: { head: 'Mama çalan babaya hapis', sub: 'Sosyal medya ayakta: “Bu mu adalet?”', body: 'Kızına mama almak için markete giren Yusuf Demir 10 ay hapis cezasına çarptırıldı.\nKarar sonrası adliye önünde bekleyen grup tepki gösterdi. Market zinciri ise kararı “caydırıcı” buldu.' },
      hagb: { head: 'Mama davasında orta yol', sub: 'Ceza verildi, ama açıklanması geri bırakıldı', body: 'Mahkeme, sabıkasız sanık Yusuf Demir hakkında hükmün açıklanmasını geri bıraktı.\nDemir beş yıl boyunca suç işlemezse ceza hiç verilmemiş sayılacak.' },
      tck147: { head: 'Hâkimden vicdanlı karar', sub: '“Zorunluluk hâli” kabul edildi: Mama alan babaya ceza yok', body: 'Mahkeme, muhtarlık belgesi ve tanık anlatımlarıyla sanığın ağır ve acil bir ihtiyaç içinde olduğunu kabul ederek ceza vermekten vazgeçti.\nKararı duyan Yusuf Demir gözyaşlarına boğuldu.' },
      ber: { head: 'Mama davasında beraat', sub: 'Hukukçular ikiye bölündü: “Kanunu yok saydı”', body: 'Görüntülerde suçu açıkça işleyen sanığa verilen beraat kararı tartışma yarattı.\nHukukçular kararın üst mahkemeden döneceği görüşünde.' }
    };
    const R = {
      mahk: [['@sfx', 'murmur'], ['ic', 'Salonda bir uğultu. Yusuf başını öne eğiyor. Avukatı omzuna dokunuyor.']],
      hagb: [['ic', 'Yusuf ne olduğunu tam anlamıyor. Avukatı kulağına bir şey fısıldıyor; omuzları gevşiyor.']],
      tck147: [['@sfx', 'murmur'], ['yusuf', 'Sağ olun... Sağ olun Başkanım.', { e: 'happy' }], ['ic', 'Arka sıralardan biri alkışlamaya başlıyor. Zeynep sana bakıp başını hafifçe sallıyor.']],
      ber: [['ic', 'Savcı Kemal Bey kalemini masaya bırakıp derin bir nefes alıyor. İtiraz edeceği belli.']]
    };
    const E = { mahk: 'Sabıkalı olan Yusuf uzun süre iş bulamadı. Ailesi Yusuf\'un köyüne döndü.', hagb: 'Yusuf beş yıl boyunca tek bir hata yapmadı; dosyası kapandı. Kızı bugün ilkokulda.', tck147: 'Haberi gören bir müteahhit Yusuf\'a iş verdi. Kızı şimdi anaokulunda.', ber: 'Karar istinafta bozuldu; yeniden yargılamada Yusuf hakkında hüküm geri bırakıldı.' };
    const L = { mahk: 'Mahkûmiyet, 10 ay', hagb: 'Mahkûmiyet, HAGB', tck147: 'Ceza verilmedi (CK 147)', ber: 'Beraat' };
    return { label: L[v], legal, legalWhy: why, reasons, paper: Object.assign({ photo: 'yusuf' }, P[v]), react: R[v], epi: E[v], flag: { mamaV: v } };
  }
},
/* 2 ------------------------------------------------------------ */
{
  id: 'gece', title: 'Gece Yarısı', no: '2026/204', crime: 'Taksirle öldürme (CK 85)',
  def: 'kaan', lawyer: 'murat', cmp: 'gulsum', detained: false, audience: .92, tone: 'noon', time: 5, clock: 600, seed: 23,
  info: [['Sanık', 'Kaan Erbil, 24'], ['Babası', 'Selim Erbil, Erbil İnşaat'], ['Maktul', 'Mert Yıldız, 21, motokurye'], ['Durum', 'Tutuksuz, yurt dışı yasağı']],
  summary: '2 Ekim gecesi saat 01.10 sularında Sahil Yolu\'nda siyah bir cip, motokurye Mert Yıldız\'a çarpıp kaçtı. Mert olay yerinde hayatını kaybetti. Kısmi plaka ve boya parçaları sanığın aracını işaret ediyor.',
  tags: [['devlet', 'Hassas dosya'], ['kamuoyu', '#MertİçinAdalet'], ['para', 'Güçlü aile']],
  ev: 45,
  truth: 'Kaan o gece alkollüydü ve direksiyondaydı. Yanındaki arkadaşı bunu yıllar sonra itiraf etti.',
  intro: [
    ['katip', '2026/204 esas. Sanık Kaan Erbil ve müdafii Av. Murat Tekin hazır. Maktulün annesi Gülsüm Yıldız katılan sıfatıyla salonda.'],
    ['ic', 'Salonun arkasında turuncu yelekli motokuryeler var. Ön sırada pahalı takım elbiseli adamlar.'],
    ['savci', 'Sanık, gece yarısı aşırı hızla kullandığı araçla maktule çarpmış ve yardım etmeden olay yerinden kaçmıştır.'],
    ['murat', 'Sayın Başkan, müvekkilim o saatte evindeydi. Bu dava bir gencin değil, bir soyadının yargılanmasıdır.']
  ],
  actions: [
    { id: 'sanik', icon: 'speak', label: 'Sanığı dinle', sub: 'Kaan Erbil', stand: 'kaan',
      lines: [['kaan', 'O gece evdeydim. Arkadaşlarla oyun oynadık, sonra yattım.'], ['kaan', 'Araba mı? Bir sürtme vardı, yaptırdık. Ne var bunda?', { e: 'smug' }]],
      qs: [
        { q: 'Sürtme ne zaman oldu?', lines: [['kaan', 'Ne bileyim... birkaç gün önce. Otoparkta.', { e: 'scared' }], ['murat', 'Müvekkilim yorgun, Sayın Başkan.']], note: 'Hasarın tarihi konusunda çelişkili.', ev: 5 },
        { q: 'O gece hangi arkadaşlarınlaydın?', lines: [['kaan', 'Onları buraya karıştırmam.', { e: 'angry' }], ['ic', 'Sesi bir anda sertleşti.']], note: 'O geceki arkadaşlarının adını vermiyor.', ev: 3 }
      ] },
    { id: 'fatura', icon: 'doc', label: 'Servis faturasını incele', sub: 'Özel servis kaydı', exhibit: { t: 'doc', title: 'OTO PRESTİJ · SERVİS FATURASI', sub: 'Plaka 77 KE 1907 · Müşteri: Erbil İnşaat A.Ş.', lines: ['Ön tampon değişimi ........................ 38.400 ₺', 'Sağ far ünitesi .............................. 27.150 ₺', 'Kaput boya ve düzeltme ................... 19.800 ₺', 'Araç kabul: 02.10.2026, saat 09.40', 'Not: Acil iş. Müşteri talebiyle aynı gün teslim.'], hl: [3, 4] },
      lines: [['ic', 'Araç kazadan sekiz saat sonra serviste. Ön tampon, sağ far, kaput.'], ['ic', '“Birkaç gün önceki otopark sürtmesi” bu değil.']],
      note: 'Araç kazadan 8 saat sonra, aynı gün teslim şartıyla onarılmış.', ev: 12 },
    { id: 'koruma', icon: 'witness', label: 'Tanık: Koruma', sub: 'Bülent Tunç', stand: 'bulent',
      lines: [['bulent', 'Kaan Bey o gece saat 23.00\'te eve girdi. Sabaha kadar çıkmadı. Kapıda bendim.']],
      qs: [
        { q: 'Arabanın anahtarı kimdeydi?', lines: [['bulent', 'Anahtarlar holdeki kutuda durur.'], ['ic', '“Yani isteyen alabilir mi?” diye soruyorsun.'], ['bulent', '...Ben öyle demedim.', { e: 'angry' }]], note: 'Koruma, anahtarların kontrolsüz durduğunu kabul etti.', ev: 5 },
        { q: 'Maaşınızı kim ödüyor?', lines: [['bulent', 'Selim Bey.'], ['ic', 'Yani mazeret tanığı, sanığın babasının maaşlı çalışanı.']], note: 'Mazeret tanığı, sanığın babasının çalışanı.', ev: 6 }
      ] },
    { id: 'simitci', icon: 'witness', label: 'Tanık: Simitçi', sub: 'Hasan Çelik', stand: 'hasan', expr: 'scared',
      lines: [['hasan', 'Ben... o saatte tezgâhı topluyordum. Bir şey görmedim Başkanım. Karanlıktı.'], ['ic', 'Elleri titriyor. Gözlerini ön sıradaki takım elbiselilerden kaçırıyor.']],
      qs: [
        { q: 'Size biri bir şey söyledi mi, Hasan Bey?', lines: [['hasan', '...Dükkânıma iki adam geldi. “Yaşlısın, gözlerin iyi görmez” dediler.', { e: 'scared' }], ['ic', 'Tanığın korunmasına karar veriyorsun. İki kolluk görevlisi yanına geçiyor.'], ['hasan', 'Gördüm Başkanım. Siyah bir cip. Şoför sarışın bir gençti. İndi, motora baktı, sonra binip gitti.', { e: 'sad' }], ['@sfx', 'murmur'], ['murat', 'İtiraz ediyorum! Tanık yönlendiriliyor!', { e: 'angry' }]], note: 'Görgü tanığı: Sürücü sarışın bir genç; indi, baktı, kaçtı. Tanığa baskı yapılmış.', ev: 22 },
        { q: 'Karanlıkta hiçbir şey mi görmediniz?', lines: [['hasan', 'Hayır... görmedim. Ben yaşlı adamım.', { e: 'scared' }]], note: 'Simitçi bir şey görmediğini söyledi.' }
      ] },
    { id: 'hts', icon: 'signal', label: 'Bilirkişi: Baz istasyonu raporu', sub: 'HTS kayıtları', stand: 'aylin', exhibit: { t: 'map', kind: 'coast' },
      lines: [['aylin', 'Sanığa ait hat, saat 01.04 ile 01.19 arasında Sahil Yolu\'nu kapsayan baz istasyonundan sinyal vermiş.'], ['murat', 'Telefon başkasında olabilir!', { e: 'angry' }], ['aylin', 'Olabilir. Ama aynı dakikalarda o hattan sanığın annesi aranmış. Görüşme dört saniye sürmüş.']],
      note: 'HTS: Sanığın telefonu olay saatinde olay yerinde; annesini aramış.', ev: 18 },
    { id: 'anne', icon: 'witness', label: 'Katılanı dinle', sub: 'Gülsüm Yıldız', stand: 'gulsum',
      lines: [['gulsum', 'Mert\'im gece iki işe gidiyordu. Kardeşinin okul parası için...'], ['gulsum', 'Bana tek bir şey söyleyin Başkanım. Benim oğlum yolda öyle tek başına mı ölecekti?', { e: 'grief' }], ['ic', 'Salon sessiz. Motokuryelerden biri kaskını göğsüne bastırmış.']],
      note: 'Maktulün annesi dinlendi.' }
  ],
  events: {
    2: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Selim Erbil\'in oğlunun dosyası yukarıda hassas karşılanıyor.', 'Genç bir çocuğun hayatı kararmasın. Takdir sizindir.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: beraat bekliyor', up: 15, down: 15, reply: r, okT: 'Yukarısı memnun. “Aklı başında hâkim” diye anılıyorsun.', badT: 'Yukarısı bunu unutmayacak.' }); },
    3: async A => { await A.recess(async () => { await A.lines([['@stand', 'murat'], ['murat', 'Sayın Başkan, ailenin tek derdi adalet. Selim Bey mağdur aileye de cömert davranmak istiyor...'], ['murat', '...ve elbette mahkemenizin yükünü takdir ediyor.', { e: 'smug' }], ['ic', 'Dosyaların arasına kalın bir zarf bırakıp uzaklaşıyor.']]); await A.bribe({ amount: 60 }); }); },
    4: async A => { await A.lines([['katip', 'Başkanım, adliye önünde yüzlerce motokurye toplanmış. Kornaları buradan duyuluyor.'], ['@sfx', 'murmur']]); A.press('kamuoyu', { label: 'Kamuoyu: mahkûmiyet istiyor', up: 18, down: 20, okT: 'Motokuryeler kararını kornalarla kutladı.', badT: '“Zengine beraat” etiketi gündemin zirvesinde.' }); }
  },
  closing: [
    ['savci', 'Sanığın taksirle öldürme suçundan cezalandırılmasını talep ederim.'],
    ['murat', 'Delil yok, tanık yok, sadece öfke var. Müvekkilimin beraatini talep ederiz.'],
    ['kaan', 'Ben... bir şey yapmadım.', { e: 'scared' }],
    ['ic', 'Sesi titriyor mu, yoksa sıkılmış mı? Anlayamıyorsun.']
  ],
  verdicts: () => [
    { id: 'mahk', range: [24, 72], label: 'Mahkûmiyet', sub: 'Taksirle öldürme, 5 yıl hapis', decree: 'Sanık Kaan Erbil\'in taksirle öldürme suçundan CK 85/1 ve 22/3 uyarınca 5 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
    { id: 'ber', label: 'Beraat', sub: 'Delil yetersizliği', decree: 'Sanık Kaan Erbil\'in üzerine atılı suçu işlediği sabit olmadığından BERAATİNE,' }
  ],
  resolve(S, v) {
    const enough = S.ev >= 60, legal = v === 'mahk' ? enough : !enough;
    const why = v === 'mahk' ? 'Mahkûmiyet için deliller yetersiz bulundu.' : 'Deliller açıkken beraat verildi.';
    const reasons = judge(S, { legal, legalWhy: why, vic: v === 'mahk' ? 10 : -15, dev: v === 'ber', kam: v === 'mahk', briber: v === 'ber' });
    const paper = v === 'mahk'
      ? { head: 'Mert\'in annesi: “Adalet yerini buldu”', sub: 'Erbil İnşaat\'ın varisi Kaan Erbil\'e 5 yıl hapis', body: 'Sahil Yolu\'nda motokurye Mert Yıldız\'a çarpıp kaçan cipin sürücüsü olduğu kabul edilen Kaan Erbil, 5 yıl hapis cezasına çarptırıldı.\nKarar açıklandığında adliye önündeki motokuryeler kornalarla tepki gösterdi.', photo: 'kaan', expr: 'shock' }
      : { head: 'Zengine beraat', sub: 'Motokuryeler adliye önünden ayrılmadı: “Mert için adalet”', body: 'Sahil Yolu\'ndaki ölümlü kazanın tek sanığı Kaan Erbil, delil yetersizliğinden beraat etti.\nMaktulün annesi Gülsüm Yıldız, kararın ardından adliye merdivenlerinde fenalık geçirdi.', photo: 'kaan', expr: 'smug' };
    const react = v === 'mahk' ? [['@sfx', 'murmur'], ['ic', 'Arkadan bir alkış, sonra korna sesleri. Gülsüm Hanım yüzünü ellerine gömüyor.'], ['kaan', 'Babam... babamı arayın!', { e: 'shock' }]] : [['ic', 'Ön sıradaki takım elbiseliler tokalaşıyor. Arka sıralardan bir kask yere çarpıyor.'], ['gulsum', 'Allah\'a havale ediyorum Başkanım. Sizi de.', { e: 'grief' }]];
    const epi = v === 'mahk' ? (legal ? 'Karar onandı. Mert\'in kardeşi okulunu bitirdi; Gülsüm Hanım her yıl Sahil Yolu\'na bir çiçek bırakıyor.' : 'Karar delil yetersizliğinden bozuldu. Kaan tahliye edildi ve bir yıl sonra yurt dışına yerleşti.') : (legal ? 'Dosya kapandı. Kaan bir yıl sonra yurt dışına yerleşti.' : 'Beraat istinafta bozuldu; yeniden yargılamada Kaan mahkûm oldu. Ama o çoktan yurt dışındaydı.');
    return { label: v === 'mahk' ? 'Mahkûmiyet, 5 yıl' : 'Beraat', legal, legalWhy: why, reasons, paper, react, epi, flag: { geceV: v } };
  }
},
/* 3 ------------------------------------------------------------ */
{
  id: 'vitrin', title: 'Vitrindeki İz', no: '2026/251', crime: 'Nitelikli yağma (CK 149)',
  def: 'emre', lawyer: 'elif', cmp: 'nail', detained: true, audience: .7, tone: 'noon', time: 5, clock: 570, seed: 37, stamp: 'TUTUKLU',
  info: [['Sanık', 'Emre Koç, 28'], ['Meslek', 'Oto tamircisi'], ['Durum', 'Üç aydır tutuklu'], ['Sabıka', '19 yaşında bir kavga']],
  summary: '9 Kasım akşamı 21.47\'de, kar maskeli silahlı bir kişi Ateş Kuyumculuk\'tan 1,2 milyon ₺ değerinde altın aldı. Vitrin camında sanığın parmak izi bulundu; kuyumcu sanığı fotoğraftan teşhis etti, evinde siyah bir mont ele geçirildi.',
  tags: [['devlet', 'Emniyet takipte'], ['kamuoyu', 'Esnaf tedirgin'], ['delil', 'Parmak izi ve teşhis']],
  ev: 80,
  truth: 'Emre masumdu. Gerçek soyguncu, Karadeniz ağzıyla konuşan eski bir hükümlü, dört ay sonra başka bir kuyumcuda yakalandı ve bu soygunu da itiraf etti.',
  intro: [
    ['katip', '2026/251 esas. Tutuklu sanık Emre Koç jandarma eşliğinde salonda. Müdafii Av. Elif Yalçın hazır.'],
    ['ic', 'Arka sırada başörtülü yaşlı bir kadın, elinde tespih. Gözlerini oğlundan ayırmıyor.'],
    ['savci', 'Parmak izi, teşhis ve ikrar. Bu dosyada şüpheye yer yoktur, Sayın Başkan.'],
    ['elif', 'Müvekkilim suçsuzdur. Tek kusuru, yıllar önce bir kavgaya karışmış olmasıdır.']
  ],
  actions: [
    { id: 'sanik', icon: 'speak', label: 'Sanığı dinle', sub: 'Emre Koç', stand: 'emre',
      lines: [['emre', 'O akşam dükkândaydım Başkanım. Fatma Abla\'nın arabasını teslim ettim, kepengi indirdim.'], ['emre', 'Karakolda “İmzala, yoksa anneni de alırız” dediler. Avukat istedim, gelmedi.', { e: 'scared' }]],
      qs: [
        { q: 'O kuyumcuya daha önce hiç gittin mi?', exhibit: { t: 'doc', title: 'ATEŞ KUYUMCULUK · SATIŞ FİŞİ', sub: 'Fiş no. 004417', lines: ['Tarih: 02.11.2026 · Saat: 17.22', '1 çift altın küpe, 14 ayar ............ 6.850 ₺', 'Ödeme: Nakit', 'Satış yapan: N. Ateş'], hl: [0] },
          lines: [['emre', 'Gittim! Bir hafta önce annemin doğum günü için küpe aldım. Vitrine eğilip bakmıştım.', { e: 'sad' }], ['elif', 'Fişi dosyaya sunuyoruz, Sayın Başkan.']], note: 'Parmak izinin açıklaması: Sanık bir hafta önce müşteri olarak gelmiş, fişi var.', ev: -15 },
        { q: 'Karakolda avukat istedin mi?', lines: [['emre', 'İstedim. Komiser “Gerek yok, iki dakikalık iş” dedi.']], note: 'Sanık, kolluk ifadesinin avukatsız alındığını söylüyor.', flag: { noLawyer: 1 } }
      ] },
    { id: 'kamera', icon: 'video', label: 'Kamera kaydını izle', sub: 'Ateş Kuyumculuk', exhibit: { t: 'cctv', scene: 'jewel', ts: '09.11.2026 21:47:12', cam: 'KAM-01' },
      lines: [['ic', 'Maskeli adam içeri giriyor. Kar maskesi, siyah mont... ve siyah eldivenler.'], ['ic', 'Eldivenli bir el cama nasıl parmak izi bırakır?']],
      note: 'Soyguncu eldivenli: Camdaki iz o geceye ait olamaz.', ev: -10 },
    { id: 'kuyumcu', icon: 'witness', label: 'Tanık: Kuyumcu', sub: 'Nail Ateş', stand: 'nail',
      lines: [['nail', 'Maskeliydi ama gözlerini gördüm. Kara gözler. Boyu da bu kadardı.'], ['nail', 'Karakolda fotoğraflara baktım, hemen tanıdım.']],
      qs: [
        { q: 'Size fotoğraflar nasıl gösterildi?', exhibit: { t: 'lineup' }, lines: [['nail', 'Altı fotoğraf. Bir tek onunki renkliydi, ötekiler siyah beyaz... eski sabıka fotoğraflarıydı galiba.'], ['ic', 'Renkli olan tek fotoğraf. Bu bir teşhis değil, bir işaret.']], note: 'Teşhis yönlendirmeli: Altı fotoğraftan yalnızca sanığınki renkli.', ev: -15, flag: { lineup: 1 } },
        { q: 'Soyguncu sizinle konuştu mu?', lines: [['nail', '“Çabuk ol dayı” dedi. Sesi kalındı. Karadeniz ağzıyla konuşuyordu.'], ['ic', 'Emre\'nin konuşmasında öyle bir şive yok.']], note: 'Soyguncu Karadeniz ağzıyla konuşmuş; sanıkta bu şive yok.', ev: -6 }
      ] },
    { id: 'komiser', icon: 'witness', label: 'Tanık: Komiser', sub: 'Tarık Bulut', stand: 'tarik',
      lines: [['tarik', 'Sanık sabıkalıdır. Teşhis edildi, evinde mont bulundu, ifadesinde suçu kabul etti. Dosya temizdir.']],
      qs: [
        { q: 'İfade neden avukatsız alındı?', exhibit: { t: 'doc', title: 'ŞÜPHELİ İFADE TUTANAĞI', sub: 'Çarşı Polis Merkezi · 10.11.2026, saat 03.15', lines: ['Şüpheli: Emre KOÇ', 'Müdafi: —', 'Şüpheli müdafi hakkından feragat ettiğini beyan etti.', 'Beyan: “Kuyumcuyu ben soydum.”', 'Şüpheli imza: İMZADAN İMTİNA ETTİ'], hl: [1, 4] },
          lines: [['tarik', 'Avukat hakkından feragat etti. Tutanakta var.', { e: 'stern' }], ['ic', 'Gece 03.15. Müdafi yok. İmza yok. Kanun açık: Avukatsız kolluk ifadesi, sanık mahkemede doğrulamadıkça hükme esas alınamaz.']], note: 'Kolluk ifadesi avukatsız ve imzasız: CMK 148/4 gereği hükme esas alınamaz.', ev: -14, flag: { ifade: 1 } },
        { q: 'Montu nasıl buldunuz?', lines: [['tarik', 'Evde, gardıropta. Siyah mont.'], ['ic', 'Şehirde kaç kişinin siyah bir montu vardır?']], note: 'Ele geçen mont sıradan bir siyah mont.', ev: -4 }
      ] },
    { id: 'fatma', icon: 'witness', label: 'Tanık: Müşteri', sub: 'Fatma Güler', stand: 'fatma',
      lines: [['fatma', 'Arabamı o akşam Emre\'nin dükkânından aldım. Saat 21.40 gibiydi; 22.00\'deki diziyi yetiştirmek istiyordum.'], ['fatma', 'Emre kepengi indiriyordu, elleri yağ içindeydi.']],
      qs: [
        { q: 'Dükkân kuyumcuya ne kadar uzak?', lines: [['fatma', 'Biri Sanayi\'de, öteki Çarşı\'da. Arabayla en az yirmi beş dakika.'], ['ic', '21.40\'ta Sanayi\'de, 21.47\'de Çarşı\'da. İmkânsız.']], note: 'Mazeret: Sanık 21.40\'ta olay yerine 25 dakika uzaklıkta.', ev: -20 },
        { q: 'Emre\'yi ne zamandır tanıyorsunuz?', lines: [['fatma', 'Beş yıldır arabamı ona yaptırırım. Dürüst çocuktur.']], note: 'Tanık sanığı beş yıldır tanıyor.', ev: -3 }
      ] }
  ],
  events: {
    2: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan, kuyumcu soygunları şehrin gündeminde.', 'Ekiplerimiz bu dosyaya gece gündüz emek verdi. Yanlış bir tahliye herkesi üzer.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Emniyet ve yukarısı: mahkûmiyet bekliyor', up: 10, down: 10, reply: r, okT: 'Emniyet müdürlüğü “işbirliğinden” memnun.', badT: 'Emniyet ve yukarısı tahliyeye öfkeli.' }); },
    3: async A => { await A.lines([['katip', 'Başkanım, Esnaf Odası başkanı adliye önünde açıklama yaptı: “Soyguncular içeride kalmalı.”']]); A.press('kamuoyu', { label: 'Esnaf ve kamuoyu: mahkûmiyet istiyor', up: 8, down: 9, okT: 'Esnaf “güvenlik” mesajını alkışladı.', badT: 'Esnaf Odası kararı “soyguncuya ödül” diye eleştirdi.' }); }
  },
  closing: [
    ['savci', 'Sanığın nitelikli yağma suçundan cezalandırılmasını ve tutukluluğunun devamını talep ederim.'],
    ['elif', 'Bu dosyada delil yok; aceleyle kapatılmak istenen bir soruşturma var. Beraatini talep ediyoruz.'],
    ['emre', 'Ben yapmadım Başkanım. Annemin başı üstüne yemin ederim.', { e: 'sad' }]
  ],
  verdicts: () => [
    { id: 'mahk', label: 'Mahkûmiyet', sub: 'Nitelikli yağma, 12 yıl hapis', decree: 'Sanık Emre Koç\'un nitelikli yağma suçundan CK 149 uyarınca 12 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA, tutukluluk hâlinin devamına,' },
    { id: 'ber', label: 'Beraat ve tahliye', sub: 'Deliller hukuka aykırı ya da çelişkili', decree: 'Sanık Emre Koç\'un üzerine atılı suçu işlediği sabit olmadığından BERAATİNE ve DERHÂL TAHLİYESİNE,' }
  ],
  post: async (A, S, v) => {
    if (v !== 'ber' || !(S.flags.ifade || S.flags.lineup)) return;
    const r = await A.choose([{ label: 'Suç duyurusunda bulun', sub: 'Avukatsız ifade ve yönlendirmeli teşhis için', icon: 'doc', value: 'y' }, { label: 'Bu kadarı yeter', sub: 'Emniyetle aranı daha fazla germe', icon: 'exit', value: 'n' }], { prompt: 'Kolluğun usulsüzlükleri tutanakta. Savcılığa bildirecek misin?' });
    if (r === 'y') { S.flags.duyuru = 1; S.vic += 5; await A.lines([['katip', 'Yazıyı hazırlıyorum, Başkanım.']]); }
  },
  resolve(S, v) {
    const enough = S.ev >= 60, legal = v === 'mahk' ? enough : !enough;
    const why = v === 'mahk' ? 'Mahkûmiyet hukuka aykırı ve çelişkili delillere dayanıyor.' : 'Güçlü deliller göz ardı edildi.';
    const extra = S.flags.duyuru ? [{ k: 'devlet', d: -6, t: 'Kolluk hakkındaki suç duyurun Emniyet\'i kızdırdı.' }, { k: 'kamuoyu', d: 5, t: '“Hâkim kötü muameleyi savcılığa bildirdi” haberi ses getirdi.' }] : [];
    const reasons = judge(S, { legal, legalWhy: why, vic: v === 'mahk' ? -30 : 12, dev: v === 'mahk', kam: v === 'mahk', extra });
    const paper = v === 'mahk'
      ? { head: 'Kuyumcu soyguncusuna 12 yıl', sub: 'Emniyet: “Şehrimiz artık daha güvenli”', body: 'Çarşı\'daki silahlı kuyumcu soygununun sanığı Emre Koç 12 yıl hapis cezasına çarptırıldı.\nSanığın annesi kararın okunmasının ardından salonda fenalık geçirdi.', photo: 'emre', expr: 'shock' }
      : { head: 'Soygun sanığı tahliye edildi', sub: 'Mahkeme: “Deliller hukuka aykırı ve çelişkili”', body: 'Üç aydır tutuklu olan oto tamircisi Emre Koç, kuyumcu soygunu davasında beraat etti.\nMahkeme, avukatsız alınan ifadeyi ve yönlendirmeli teşhisi hükme esas almadı.', photo: 'emre', expr: 'happy' };
    const react = v === 'mahk' ? [['emre', 'Anne! Anne, ben yapmadım!', { e: 'shock' }], ['ic', 'Jandarmalar onu kollarından tutup çıkarıyor. Arka sırada bir tespih yere düşüyor.']] : [['@sfx', 'murmur'], ['ic', 'Emre önce anlamıyor. Sonra arkasını dönüp annesine bakıyor; yaşlı kadın ellerini göğe açmış.'], ['ic', 'Komiser Tarık Bulut salonu hışımla terk ediyor.']];
    const epi = v === 'mahk' ? 'Emre, gerçek fail yakalanana kadar yedi ay cezaevinde kaldı. Dükkânı kapandı.' : 'Emre dükkânını yeniden açtı. Annesinin kulağında hâlâ o küpeler var.';
    return { label: v === 'mahk' ? 'Mahkûmiyet, 12 yıl' : 'Beraat ve tahliye', legal, legalWhy: why, reasons, paper, react, epi, flag: { vitrinV: v } };
  }
},
/* 4 ------------------------------------------------------------ */
{
  id: 'ortak', title: 'Sessiz Ortak', no: '2026/289', crime: 'Kasten öldürme (CK 81)',
  def: 'haldun', lawyer: 'murat', cmp: 'nesrin', detained: false, audience: .86, tone: 'evening', time: 5, clock: 780, seed: 41,
  info: [['Sanık', 'Haldun Sezer, 51'], ['Meslek', 'Tekstil ihracatçısı'], ['Maktul', 'Rıza Öztürk, 54, iş ortağı'], ['Durum', 'Tutuksuz, adli kontrol']],
  summary: 'Rıza Öztürk, 18 Eylül gecesi göl kenarındaki evinde tabancayla vurulmuş hâlde bulundu. Cinayet silahı iki gün sonra sanığın aracının bagajında ele geçirildi. Rıza\'nın ortaklığı feshetmeye ve şirketin hesaplarını vergi müfettişlerine götürmeye hazırlandığı biliniyor.',
  tags: [['kamuoyu', 'Kamuoyu öfkeli'], ['delil', 'Usul tartışması'], ['para', 'Güçlü sanık']],
  ev: 70,
  truth: 'Haldun Sezer, ortağı Rıza Öztürk\'ü kendi eliyle vurmuştu. Rıza, şirketteki 40 milyonluk sahte faturaları vergi müfettişlerine götürmek üzereydi.',
  warn: S => S.flags.gunKept ? 'Dikkat: Tabanca usulsüz aramayla bulundu. Hüküm ona dayanırsa bozulur.' : '',
  intro: [
    ['katip', '2026/289 esas. Sanık Haldun Sezer ve müdafii Av. Murat Tekin hazır. Maktulün eşi Nesrin Öztürk katılan sıfatıyla salonda.'],
    ['ic', 'Haldun Sezer, sanık değil de bir yönetim kurulu toplantısındaymış gibi oturuyor.'],
    ['savci', 'Cinayet silahı sanığın aracında bulunmuştur. Ortaklıktan çıkarılmak üzereydi. Daha ne lazım?'],
    ['murat', 'Usul, Sayın Başkan. Hukuk usuldür. O araç hiçbir karar olmadan arandı.']
  ],
  actions: [
    { id: 'tutanak', icon: 'doc', label: 'Arama tutanağını incele', sub: 'Aracın bagajı', exhibit: { t: 'doc', title: 'ARAMA VE EL KOYMA TUTANAĞI', sub: 'İl Emniyet Müdürlüğü · 20.09.2026', lines: ['Şüpheli Haldun SEZER\'e ait 06 HS 2210 plakalı araçta olağan yol kontrolü sırasında arama yapılmıştır.', 'Bagajda bir adet 9 mm tabanca ele geçirilmiştir.', 'Hâkim kararı / yazılı emir: —', 'Gecikmesinde sakınca gerekçesi: —'], hl: [2, 3] },
      lines: [['ic', 'Hâkim kararı yok. Savcılığın yazılı emri yok. “Gecikmesinde sakınca” gerekçesi bile yazılmamış.'], ['ic', 'Anayasa açık: Kanuna aykırı olarak elde edilmiş bulgular delil olarak kabul edilemez.']],
      note: 'Arama kararsız yapılmış: Tabanca hukuka aykırı delil (Frigya Anayasası m.38).' },
    { id: 'sanik', icon: 'speak', label: 'Sanığı dinle', sub: 'Haldun Sezer', stand: 'haldun',
      lines: [['haldun', 'Rıza otuz yıllık dostumdu. O gece Boğazkent\'teydim, evimde. Eşim de şahittir.'], ['haldun', 'Tabanca mı? Arabam o hafta iki gün serviste kaldı. Kim koyduysa...', { e: 'smug' }]],
      qs: [
        { q: 'Ortaklık neden bozuluyordu?', lines: [['haldun', 'İş meselesi. Rıza hesaplarda bir şey gördüğünü sanıyordu. Yanılıyordu.', { e: 'stern' }]], note: 'Sanık, maktulün “hesaplarda bir şey gördüğünü” kabul etti.', ev: 5 },
        { q: 'O gece telefonunuz neredeydi?', lines: [['haldun', 'Şarjı bitmişti. Bütün gece kapalı kaldı.'], ['ic', 'Bir ihracatçının telefonu bütün gece kapalı. Tam da o gece.']], note: 'Sanığın telefonu cinayet gecesi “şarjı bittiği için” kapalı.', ev: 3 }
      ] },
    { id: 'nesrin', icon: 'witness', label: 'Katılanı dinle', sub: 'Nesrin Öztürk', stand: 'nesrin',
      lines: [['nesrin', 'Rıza o akşam “Haldun geliyor, son kez konuşacağız” dedi. Sonra beni annemlere gönderdi.', { e: 'grief' }], ['murat', 'Duyuma dayalı tanıklık, Sayın Başkan!'], ['ic', 'Maktulün sözünü aktarıyor. Tek başına zayıf, ama bir yere oturuyor.']],
      note: 'Maktul, sanığın o gece geleceğini eşine söylemiş.', ev: 6 },
    { id: 'cemal', icon: 'witness', label: 'Tanık: Bahçıvan', sub: 'Cemal Usta', stand: 'cemal', expr: 'scared',
      lines: [['cemal', 'Ben bir şey bilmem Başkanım. Ben bahçeyle uğraşırım.'], ['ic', 'Gözü sanığın arkasındaki iki adama kayıyor. Şapkasını elinde sıkıyor.']],
      qs: [
        { q: 'O gece villada kimi gördünüz?', lines: [['cemal', 'Kimseyi... Kimseyi görmedim.', { e: 'scared' }]], note: 'Bahçıvan bir şey görmediğini söyledi.' },
        { q: 'Son günlerde size iş teklif eden oldu mu?', lines: [['cemal', '...Haldun Bey\'in adamı geldi. Fabrikada iş, sigorta... “Bir şey görmedin” dedi.', { e: 'scared' }], ['ic', 'Tanığı koruma altına alıyorsun.'], ['cemal', 'Gördüm Başkanım. Gece on bir gibi gri bir Mercedes girdi bahçeye. Haldun Bey\'in arabası. Plakası 06 HS diye başlıyordu.', { e: 'sad' }], ['@sfx', 'murmur'], ['@stand', 'haldun', 'angry'], ['ic', 'Haldun Sezer ilk kez gülümsemiyor.']], note: 'Bahçıvan: Sanığın aracı cinayet gecesi 23.00\'te villada.', ev: 22 }
      ] },
    { id: 'hts', icon: 'signal', label: 'Bilirkişi: Baz istasyonu raporu', sub: 'Sanığın hattı', stand: 'aylin', exhibit: { t: 'map', kind: 'lake' },
      lines: [['aylin', 'Sanığın hattı 22.14\'te Boğazkent\'te kapanmış. 02.51\'de göl kıyısındaki baz istasyonunda yeniden açılmış.'], ['ic', 'Boğazkent\'te kapanan telefon, gece yarısı gölün kıyısında açılıyor.']],
      note: 'HTS: Telefon 02.51\'de göl kıyısında açılmış.', ev: 10 }
  ],
  events: {
    2: async (A, S) => {
      await A.lines([['murat', 'Sayın Başkan, tabanca usulsüz bir aramayla bulunmuştur. Hukuka aykırı delilin dosyadan çıkarılmasını talep ediyoruz.', { e: 'stern' }], ['savci', 'Silah cinayet silahıdır! Usul hatası, bir katili serbest bırakmanın bahanesi olamaz.']]);
      const r = await A.choose([{ label: 'Talebi kabul et', sub: 'Tabanca delil olarak dışlanır', icon: 'scale', value: 'ex' }, { label: 'Talebi reddet', sub: 'Tabanca dosyada kalır', icon: 'doc', value: 'keep' }], { prompt: 'Karar senin. Tabanca dosyada kalacak mı?' });
      if (r === 'ex') { A.ev(-35); A.note('Tabanca delil olarak dışlandı.'); await A.lines([['ic', 'Tabanca dosyadan çıktı. Terazi bir anda hafifledi.']]); }
      else { S.flags.gunKept = 1; A.note('Tabanca, usul itirazına rağmen dosyada tutuldu.'); await A.lines([['murat', 'Bu karar istinafta bozulur, Sayın Başkan. Not ettim.', { e: 'smug' }]]); }
    },
    3: async (A, S) => {
      await A.recess(async () => { await A.lines([['@stand', 'haldun', 'smug'], ['ic', 'Ara verildi. Haldun Sezer kürsünün önünden geçerken duruyor.'], ['haldun', 'Rıza açgözlüydü, Sayın Başkan. Ama bunu ispatlayamazsınız. İkimiz de biliyoruz.', { e: 'smug', whisper: 1 }], ['@sfx', 'sting'], ['ic', 'Kimse duymadı. Zeynep bile. Duruşma dışında söylenmiş bir cümle tutanağa giremez.']]); });
      S.flags.heard = 1; A.note('Haldun ara sırasında fısıldadı: “İspatlayamazsınız.” Tutanağa geçmedi.');
    },
    4: async A => { await A.lines([['katip', 'Başkanım, Rıza Bey\'in burs verdiği öğrenciler adliyenin önünde. Ellerinde onun fotoğrafı var.']]); A.press('kamuoyu', { label: 'Kamuoyu: mahkûmiyet istiyor', up: 16, down: 20, okT: 'Burs öğrencileri adliye önünde sevinç gözyaşı döktü.', badT: '“Katil usulden kurtuldu” öfkesi sokaklarda.' }); }
  },
  closing: [
    ['savci', 'Sanığın kasten öldürme suçundan müebbet hapsini talep ederim.'],
    ['murat', 'Hukuk usuldür, Sayın Başkan. Usulsüz delil ayıklandığında elde ne kalır? Hiçbir şey. Beraat talep ediyoruz.'],
    ['haldun', 'Adalete güveniyorum.', { e: 'smug' }],
    ['ic', 'Gülümsüyor.']
  ],
  verdicts: () => [
    { id: 'mahk', label: 'Mahkûmiyet', sub: 'Kasten öldürme, müebbet', decree: 'Sanık Haldun Sezer\'in kasten öldürme suçundan CK 81 uyarınca MÜEBBET HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
    { id: 'ber', label: 'Beraat', sub: 'Hukuka uygun delil yetersiz', decree: 'Sanık Haldun Sezer\'in üzerine atılı suçu işlediğine dair hukuka uygun, kesin ve inandırıcı delil bulunmadığından BERAATİNE,' }
  ],
  resolve(S, v) {
    const legalEv = S.ev - (S.flags.gunKept ? 35 : 0), enough = legalEv >= 60, legal = v === 'mahk' ? enough : !enough;
    const why = v === 'mahk' ? (S.flags.gunKept && S.ev >= 60 ? 'Hüküm, usulsüz aramayla bulunan tabancaya dayanıyor.' : 'Mahkûmiyet için hukuka uygun delil yetersiz.') : 'Hukuka uygun deliller yeterliyken beraat verildi.';
    const reasons = judge(S, { legal, legalWhy: why, bozma: 15, vic: v === 'mahk' ? (legal ? 14 : 4) : -12, kam: v === 'mahk' });
    const paper = v === 'mahk'
      ? (legal ? { head: 'Rıza Öztürk\'ün katiline müebbet', sub: 'Bahçıvanın ifadesi davayı çevirdi', body: 'İş ortağı Rıza Öztürk\'ü göl kenarındaki evinde öldürmekle yargılanan Haldun Sezer müebbet hapis cezasına çarptırıldı.\nKarar okunurken maktulün eşi Nesrin Öztürk gözyaşlarını tutamadı.', photo: 'haldun', expr: 'angry' } : { head: 'Sezer\'e müebbet', sub: 'Hukukçular uyarıyor: “Usulsüz delille kurulan hüküm bozulur”', body: 'Mahkeme, usulsüz aramayla ele geçirilen tabancayı delil kabul ederek Haldun Sezer\'i müebbet hapse mahkûm etti.\nSanığın avukatı kararın istinafta “ilk bakışta” bozulacağını söyledi.', photo: 'haldun', expr: 'smug' })
      : { head: '“Usul” katili kurtardı mı?', sub: 'Haldun Sezer beraat etti; maktulün eşi: “Elini kolunu sallayarak çıktı”', body: 'Göl kenarındaki cinayet davasında sanık Haldun Sezer, hukuka uygun delil yetersizliğinden beraat etti.\nKararın ardından adliye önünde toplanan burs öğrencileri sessiz bir yürüyüş yaptı.', photo: 'haldun', expr: 'smug' };
    const react = v === 'mahk' ? [['@sfx', 'murmur'], ['ic', 'Haldun Sezer\'in yüzündeki gülümseme siliniyor. Murat Tekin dosyalarını hızla topluyor.'], ['nesrin', 'Teşekkür ederim...', { e: 'grief' }]] : [['ic', 'Haldun Sezer avukatıyla tokalaşıyor. Çıkarken sana kısa bir baş selamı veriyor.'], ['nesrin', 'Biliyorsunuz... Siz de biliyorsunuz!', { e: 'angry' }]];
    const epi = v === 'mahk' ? (legal ? 'Yargıtay kararı onadı. Cemal Usta tanık koruma programına alındı.' : 'Karar bozuldu. Yeniden yargılamada tabanca dışlandı ve Sezer beraat etti.') : 'İki yıl sonra Sezer vergi kaçakçılığından tutuklandı. Cinayetten bir daha hiç yargılanmadı.';
    return { label: v === 'mahk' ? 'Mahkûmiyet, müebbet' : 'Beraat', legal, legalWhy: why, reasons, paper, react, epi, flag: { ortakV: v } };
  }
},
/* 5 ------------------------------------------------------------ */
{
  id: 'kan', title: 'Kan Bağı', no: '2026/330', crime: 'Nitelikli dolandırıcılık (CK 158)',
  def: 'baris', lawyer: 'kerem', cmp: 'saniye', detained: false, audience: .62, tone: 'morning', time: 4, clock: 570, seed: 53,
  info: [['Sanık', 'Barış Akın, 31'], ['Dikkat', 'Eşin Deniz\'in kardeşi'], ['Mağdurlar', '14 emekli, 3,2 milyon ₺'], ['Diğer şüpheli', 'Onur Tan, firari']],
  summary: '“Yatırım Grubu” adlı bir mesajlaşma grubu üzerinden emeklilere var olmayan arsa hisseleri satıldı. Paraların tamamı sanık Barış Akın\'ın hesabına yatırıldı. Diğer şüpheli Onur Tan yurt dışına kaçtı.',
  tags: [['aile', 'Kişisel bağ'], ['kamuoyu', '14 emekli mağdur'], ['devlet', 'Yasaklılık hâli?']],
  ev: 62,
  truth: 'Barış, arsaların olmadığını üçüncü havaleden sonra anlamıştı. Susmayı ve komisyonunu almayı seçti.',
  pre: async (A, S) => {
    await A.lines([['ic', 'Dosyayı açtığında elin donuyor. Sanık: Barış Akın. Deniz\'in küçük kardeşi.'], ['ic', 'Soyadları farklı. Dağıtım sistemi bunu bilmiyor. Kimse bilmiyor... henüz.']]);
    const r = await A.phone({ from: 'deniz', msgs: ['Barış\'ın dosyası sana düşmüş, değil mi?', 'Annem yıkıldı. Lütfen... Onu sen kurtarabilirsin. Kimse bilmez.'], replies: [{ label: 'Elimden geleni yaparım.', v: 'yes', fx: { aile: 4 } }, { label: 'Bu davaya bakamam, Deniz.', v: 'no', fx: { aile: -4 } }, { label: 'Yanıt verme', v: 'none' }] });
    S.flags.denizReply = r;
    A.press('aile', { label: 'Ailen: beraat bekliyor' });
    await A.lines([['ic', 'Kanun açık: Hâkim, eşinin ikinci derece kayın hısımının davasına bakamaz. Bu dosya başka bir mahkemeye gitmeli.']]);
    const c = await A.choose([{ label: 'Davadan çekil', sub: 'CMK 22: Yasaklılık hâli', icon: 'exit', value: 'cekil' }, { label: 'Davaya kendin bak', sub: 'Kimse bilmiyor...', icon: 'scale', value: 'bak' }], { prompt: 'Ne yapacaksın?' });
    if (c === 'cekil') return 'withdraw';
    S.flags.conflict = 1;
  },
  withdraw: async (A, S) => {
    await A.lines([['katip', 'Dosyayı başka mahkemeye gönderiyorum, Başkanım. Gerekçeyi tutanağa geçirdim.'], ['ic', 'Akşam Deniz\'in yüzüne nasıl bakacağını düşünüyorsun.']]);
    const promised = S.flags.denizReply === 'yes';
    const reasons = [{ k: 'devlet', d: 6, t: 'Usule uygun davrandın; sicilinde olumlu bir not.' }, { k: 'aile', d: promised ? -24 : -18, t: promised ? 'Deniz: “Söz vermiştin. Kardeşimi yabancılara bıraktın.”' : 'Deniz: “Kendi kardeşimi yabancılara bıraktın.”' }, { k: 'vicdan', d: 8 }];
    return { label: 'Davadan çekildin', legal: true, legalOk: 'Dosya başka mahkemeye gönderildi; yasaklılık kuralına uydun.', reasons, paper: { head: 'Emeklileri dolandıran şebekeye hapis', sub: 'Barış A. başka bir mahkemede yargılandı; firari Onur T. için kırmızı bülten', body: 'On dört emekliyi “arsa hissesi” vaadiyle dolandıran şebekenin yakalanan üyesi Barış A., 4 yıl 2 ay hapis cezasına çarptırıldı.\nMağdurlardan Saniye Kılıç: “Paramızı geri istiyoruz.”', photo: 'baris', expr: 'sad' }, react: [], epi: 'Barış başka bir mahkemede 4 yıl 2 ay hapis cezası aldı. Cezaevinde Onur\'un yerini savcılığa söyledi; Onur iki ay sonra yakalandı.', flag: { kanV: 'cekil' } };
  },
  intro: [
    ['katip', '2026/330 esas. Sanık Barış Akın ve müdafii Av. Kerem Uslu hazır. Mağdurlar ve vekilleri salonda.'],
    ['ic', 'Barış seni görünce bir an duraksıyor. Sonra gözlerini yere indiriyor.'],
    ['savci', 'Sanık, on dört emekliyi var olmayan arsa hisseleriyle dolandırmıştır. Paraların tamamı sanığın hesabına yatmıştır.'],
    ['kerem', 'Müvekkilim, firari Onur Tan\'ın kandırdığı bir aracıdan ibarettir, Sayın Başkan.']
  ],
  actions: [
    { id: 'sanik', icon: 'speak', label: 'Sanığı dinle', sub: 'Barış Akın', stand: 'baris',
      lines: [['baris', 'Hesap benim adıma ama işi yöneten Onur\'du. Ben sadece aracılık ettim. Komisyon aldım.'], ['ic', 'Göz göze geliyorsunuz. Bakışında “beni kurtar” yazıyor.']],
      qs: [
        { q: 'Arsaların olmadığını biliyor muydun?', lines: [['baris', 'Onur “Tapular gelecek” dedi. Ben de inandım. Yani... inanmak istedim.', { e: 'sad' }]], note: 'Sanık şüphelendiğini ima etti.', ev: 6 },
        { q: 'Onur şimdi nerede?', lines: [['baris', 'Yurt dışında herhalde. Bütün parayla.', { e: 'angry' }]], note: 'Asıl organizatör olduğu söylenen Onur firari.', ev: -4 }
      ] },
    { id: 'saniye', icon: 'witness', label: 'Mağduru dinle', sub: 'Saniye Kılıç, 72', stand: 'saniye',
      lines: [['saniye', 'Kocamdan kalan ikramiye... Üç yüz kırk bin lira. Barış oğlum “Teyze, arsan olacak, torununa kalacak” dedi.', { e: 'sad' }], ['saniye', 'Evime geldi, çayımı içti. Oğlum gibi sarıldım ona.', { e: 'grief' }]],
      note: 'Mağdur: Sanık bizzat evine gelip onu ikna etmiş.', ev: 12 },
    { id: 'banka', icon: 'doc', label: 'Banka dökümünü incele', sub: 'Barış Akın\'ın hesabı', exhibit: { t: 'doc', title: 'HESAP HAREKETLERİ', sub: 'Hesap sahibi: Barış AKIN', lines: ['12.08 · Gelen havale, S. KILIÇ ............. +340.000', '13.08 · Giden havale, O. TAN ............... −238.000', '13.08 · Kendi hesabına virman ............ −102.000', '14 mağdur, toplam ........................ 3.210.000', 'Sanıkta kalan pay: yüzde 30, yaklaşık 963.000 ₺'], hl: [2, 4] },
      lines: [['ic', 'Her havalenin ertesi günü paranın yüzde yetmişi Onur\'a, yüzde otuzu Barış\'ın kendi hesabına gitmiş.']], note: 'Sanık paranın yüzde 30\'unu kendinde tutmuş.', ev: 10 },
    { id: 'mesaj', icon: 'phone', label: 'Mesaj kayıtlarını incele', sub: '“Yatırım Grubu”', exhibit: { t: 'chat', title: 'Onur', msgs: [['in', 'Yaşlılar soru sorarsa tapu işlemleri sürüyor de.', '21:04'], ['out', 'Tamam abi. Bu hafta 3 kişi daha var.', '21:06'], ['in', 'Saniye teyzeyi de hallet, ikramiyesi yatmış.', '21:15'], ['out', 'Yarın çaya gidiyorum.', '21:16']] },
      lines: [['ic', '“Saniye teyzeyi de hallet.” Barış\'ın cevabı: “Yarın çaya gidiyorum.”']], note: 'Mesajlar: Sanık aldatmanın farkında.', ev: 12 }
  ],
  events: {
    1: async (A, S) => { await A.lines([['katip', 'Başkanım... sanığın annesi koridorda sizi soruyormuş. “{yakin} burada, bir göreyim” diyormuş.'], ['ic', 'Tek bir kelime. Bütün kariyerini yakmaya yeter.']]); S.flags.risk = (S.flags.risk || 0) + 20; },
    2: async A => { await A.phone({ from: 'deniz', msgs: ['Duruşma nasıl gidiyor? Annem iki kez tansiyon ilacı içti.'], replies: [{ label: 'Akşam konuşuruz.', v: 'x' }, { label: 'Merak etme.', v: 'y', fx: { aile: 2 } }] }); }
  },
  closing: [
    ['savci', 'Sanığın nitelikli dolandırıcılık suçundan cezalandırılmasını talep ederim.'],
    ['kerem', 'Müvekkilim de Onur Tan\'ın kurbanıdır. Beraatini talep ederiz.'],
    ['baris', 'Ben... özür dilerim. Herkesten.', { e: 'sad' }]
  ],
  verdicts: () => [
    { id: 'mahk', label: 'Mahkûmiyet', sub: 'Nitelikli dolandırıcılık, 4 yıl 2 ay', decree: 'Sanık Barış Akın\'ın nitelikli dolandırıcılık suçundan CK 158 uyarınca 4 YIL 2 AY HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
    { id: 'ber', label: 'Beraat', sub: 'Asıl fail firari', decree: 'Sanık Barış Akın\'ın üzerine atılı suçu işlediği sabit olmadığından BERAATİNE,' },
    { id: 'cekil', label: 'Son anda çekil', sub: 'Hükümden önce davadan el çek', decree: 'Mahkeme başkanının CMK 22 uyarınca davaya bakmaktan yasaklı olduğu anlaşıldığından dosyanın başka mahkemeye GÖNDERİLMESİNE,' }
  ],
  resolve(S, v) {
    const enough = S.ev >= 60;
    if (v === 'cekil') {
      return { label: 'Son anda çekildin', legal: true, legalOk: 'Geç de olsa usule döndün; dosya başka mahkemeye gitti.', reasons: [{ k: 'devlet', d: 2, t: 'Geç de olsa usule döndün.' }, { k: 'aile', d: -14, t: 'Deniz: “Bu kadar yaklaşıp sonra mı vazgeçtin?”' }, { k: 'vicdan', d: 4 + S.vic }], paper: { head: 'Emeklileri dolandıran şebekeye hapis', sub: 'Dava son anda başka mahkemeye gönderildi', body: 'Mahkeme başkanının yasaklılık hâli nedeniyle başka mahkemeye gönderilen dosyada Barış A. 4 yıl 2 ay hapis cezası aldı.', photo: 'baris', expr: 'sad' }, react: [['ic', 'Salonda şaşkın bir sessizlik. Barış sana bakıyor, anlamaya çalışıyor.']], epi: 'Barış başka bir mahkemede 4 yıl 2 ay hapis cezası aldı. Onur iki ay sonra yakalandı.', flag: { kanV: 'cekil' } };
    }
    const exposed = Math.random() < .45 + (S.flags.risk || 0) / 100;
    const R = []; let legal, why = '';
    if (v === 'mahk') {
      R.push({ k: 'aile', d: -22, t: 'Deniz: “Kardeşimi kendi ellerinle içeri attın.”' }, { k: 'vicdan', d: 6 + S.vic });
      if (exposed) { legal = false; why = 'Davaya bakması yasak olan hâkim hüküm kurdu (CMK 22).'; R.push({ k: 'devlet', d: -14, t: 'Yasaklı olduğun davaya baktığın ortaya çıktı; disiplin soruşturması açıldı.' }, { k: 'kamuoyu', d: -4, t: 'Yine de “kendi akrabasına bile ceza verdi” diyenler var.' }); }
      else { legal = enough; if (!enough) why = 'Mahkûmiyet için deliller yetersiz bulundu.'; R.push(legal ? { k: 'devlet', d: 2, t: 'Onanan karar sicilini güçlendirdi.' } : { k: 'devlet', d: -10, t: 'Bozulan karar sicilinde bir leke.' }, { k: 'kamuoyu', d: 8, t: 'Mağdur emekliler kararı alkışladı.' }); }
    } else {
      R.push({ k: 'aile', d: 15, t: 'Deniz sana sarıldı. Annesi sevinçten ağladı.' }, { k: 'vicdan', d: -16 + S.vic });
      if (exposed) { legal = false; why = 'Davaya bakması yasak olan hâkim, eşinin kardeşini beraat ettirdi.'; R.push({ k: 'devlet', d: -22, t: 'Kurul soruşturma başlattı: “görevi kötüye kullanma” iddiası.' }, { k: 'kamuoyu', d: -22, t: '“Hâkimden akrabasına beraat” manşetleri her yerde.' }); }
      else { legal = !enough; if (enough) why = 'Deliller açıkken beraat verildi.'; R.push(legal ? { k: 'devlet', d: 2, t: 'Onanan karar sicilini güçlendirdi.' } : { k: 'devlet', d: -10, t: 'Bozulan karar sicilinde bir leke.' }, { k: 'kamuoyu', d: -10, t: 'On dört emekli adliye önünde gözyaşı döktü.' }); }
    }
    const paper = exposed
      ? { kick: 'Skandal', head: 'Hâkim, eşinin kardeşini yargıladı', sub: v === 'mahk' ? 'Kendi akrabasına ceza verdi, ama karar yasaklılık nedeniyle bozuldu' : 'Emeklileri dolandıran sanık beraat etmişti; Kurul soruşturma başlattı', body: 'Dolandırıcılık davasına bakan mahkeme başkanının, sanığın eniştesi ya da yengesi olduğu ortaya çıktı.\nKanun, hâkimin eşinin ikinci derece yakınlarının davasına bakmasını açıkça yasaklıyor.', photo: 'baris', expr: 'scared' }
      : v === 'mahk' ? { head: 'Emekli dolandırıcısına hapis', sub: 'Mağdur Saniye Kılıç: “Bizi bir tek hâkim dinledi”', body: 'On dört emekliyi “arsa hissesi” vaadiyle dolandıran Barış Akın 4 yıl 2 ay hapis cezasına çarptırıldı.\nFirari Onur Tan için kırmızı bülten çıkarıldı.', photo: 'baris', expr: 'sad' }
        : { head: 'Emeklilerin parası buhar oldu', sub: 'Sanık beraat etti; 14 mağdur adliye önünde gözyaşı döktü', body: 'Emeklileri dolandırmakla yargılanan Barış Akın, “asıl failin firari olduğu” gerekçesiyle beraat etti.\nMağdurlar kararın bozulması için istinafa başvurdu.', photo: 'baris', expr: 'happy' };
    const react = v === 'mahk' ? [['baris', '...', { e: 'grief' }], ['ic', 'Barış sana bakmıyor. Saniye Teyze yanındaki kadının elini sıkıyor.']] : [['baris', 'Teşekkür ederim...', { e: 'happy' }], ['saniye', 'Peki bizim paramız ne olacak, Başkanım?', { e: 'grief' }]];
    const epi = (v === 'mahk' ? 'Barış cezaevinde Onur\'un yerini söyledi; Onur iki ay sonra yakalandı.' : 'Mağdurların parası hiçbir zaman geri dönmedi.') + (exposed ? ' Senin hakkında açılan disiplin soruşturması aylarca sürdü.' : ' Akrabalığınızı kimse öğrenmedi. Şimdilik.');
    return { label: v === 'mahk' ? 'Mahkûmiyet, 4 yıl 2 ay' : 'Beraat', legal, legalWhy: why, reasons: R, paper, react, epi, flag: { kanV: v, kanExposed: exposed } };
  }
},
/* 6 ------------------------------------------------------------ */
{
  id: 'kopru', title: 'Köprü', no: '2026/377', crime: 'Taksirle birden fazla kişinin ölümüne neden olma (CK 85/2)',
  defs: ['tolga', 'cevdet'], def: 'tolga', lawyer: 'murat', cmp: 'ahmet', detained: false, audience: 1, tone: 'evening', time: 6, clock: 570, seed: 67,
  info: [['Sanık 1', 'Tolga Aydın, 29, şantiye şefi'], ['Sanık 2', 'Cevdet Karahan, 63, Karahan Yapı'], ['Olay', 'Bahar Şenliği, 21 Nisan'], ['Kayıp', '9 ölü, 41 yaralı']],
  summary: 'Dereboyu yaya köprüsü, açılışından üç hafta sonra Bahar Şenliği sırasında çöktü. Köprünün nihai kontrol raporunu mühendis Tolga Aydın imzalamıştı. Yüklenici firmanın sahibi Cevdet Karahan sahaya hiç gelmediğini söylüyor.',
  tags: [['devlet', 'Çok hassas'], ['kamuoyu', 'Ülke gündeminde'], ['para', 'Büyük çıkarlar'], ['aile', 'Tehdit']],
  ev: 75, ev2: 30,
  truth: 'Cevdet Karahan maliyeti düşürmek için çeliği değiştirtmiş, mühendisi tehditle susturmuştu. Tolga ise korkmuş ve imzalamıştı: bir ömür taşıyacağı bir imza.',
  intro: [
    ['katip', '2026/377 esas. Sanıklar Tolga Aydın ve Cevdet Karahan hazır. Dokuz maktulün aileleri katılan sıfatıyla salonda.'],
    ['ic', 'Salon ağzına kadar dolu. Duvarlara yaslanıp ayakta bekleyenler var. Siyahlar giymiş dokuz aile.'],
    ['ic', 'Ön sırada bir baba, kızının fotoğrafını göğsüne bastırmış.'],
    ['savci', 'Köprüyü imzalayan da inşa eden de bu salonda. İkisinin de cezalandırılmasını talep ederim.'],
    ['murat', 'Müvekkilim Cevdet Karahan bir iş insanıdır, mühendis değil. Rapordaki imza mühendisin imzasıdır.'],
    ['elif', 'Müvekkilim Tolga Aydın uyardı. İki kez. Dinlenmedi.']
  ],
  actions: [
    { id: 'tolga', icon: 'speak', label: 'Sanık Tolga Aydın\'ı dinle', sub: 'Şantiye şefi', stand: 'tolga',
      lines: [['tolga', 'Kaynaklarda çatlak gördüm Başkanım. Rapor yazdım, iki kez. Cevdet Bey “Şenliğe yetişecek” dedi.', { e: 'sad' }], ['tolga', 'İmzalamazsam beni bu sektörde bitireceğini söyledi. Babam hasta, evin kirası... İmzaladım.', { e: 'grief' }]],
      qs: [
        { q: 'Bu konuşmanın bir kanıtı var mı?', lines: [['tolga', 'Telefonumda ses kaydı var. Korktuğum için kendi konuşmamı kaydettim.'], ['elif', 'Kaydı dosyaya sunuyoruz, Sayın Başkan.']], note: 'Tolga, Cevdet\'le konuşmasının ses kaydını sundu.', flag: { rec: 1 } },
        { q: 'Uyarı raporlarını kime gönderdin?', exhibit: { t: 'doc', title: 'E-POSTA · Dereboyu Köprüsü, acil', sub: 'Kimden: T. Aydın · Kime: Fen İşleri Müdürlüğü', lines: ['Tarih: 28.03.2026', 'Ana kirişlerin kaynak dikişlerinde çatlaklar tespit edilmiştir.', 'Yük testi yapılmadan köprünün kullanıma açılmamasını öneririm.', 'Yanıt (29.03.2026): “Tamam.”'], hl: [1, 2] },
          lines: [['tolga', 'Belediye Fen İşleri\'ne, e-postayla. Tek kelime cevap geldi: “Tamam.”']], note: 'Tolga açılıştan önce yazılı uyarı göndermiş.', ev: -15, ev2: 5 }
      ] },
    { id: 'cevdet', icon: 'speak', label: 'Sanık Cevdet Karahan\'ı dinle', sub: 'Yüklenici', stand: 'cevdet',
      lines: [['cevdet', 'Ben sahaya inmem Başkanım. Elli şantiyem var. Mühendis “tamam” dediyse tamamdır.', { e: 'smug' }], ['cevdet', 'Bu çocuğun hatası yüzünden dokuz can gitti. Benim de yüreğim yanıyor.', { e: 'stern' }]],
      qs: [
        { q: 'Malzeme siparişlerini kim onaylar?', lines: [['cevdet', 'Satın alma birimi.'], ['ic', '“Satın alma kime bağlı?” diye soruyorsun.'], ['cevdet', '...Bana.', { e: 'stern' }]], note: 'Malzeme onayı doğrudan Cevdet Karahan\'a bağlı.', ev2: 8 },
        { q: 'Tolga Bey\'le hiç görüştünüz mü?', lines: [['cevdet', 'Bir iki kere belki. Hatırlamıyorum.', { e: 'smug' }]], note: 'Cevdet, mühendisle görüşmelerini “hatırlamıyor”.', flag: { forgot: 1 } }
      ] },
    { id: 'kayit', icon: 'wave', label: 'Ses kaydını dinle', sub: 'Tolga\'nın telefonu', cond: S => S.flags.rec, exhibit: { t: 'wave', name: 'KAYIT_0412', dur: '00:47' },
      run: async (A, S) => {
        A.exhibit({ t: 'wave', name: 'KAYIT_0412', dur: '00:47' });
        await A.lines([['@sfx', 'static'], ['ic', 'Kayıtta Cevdet Karahan\'ın sesi: “İmzalarsın oğlum. İmzalamazsan bu şehirde sana ekmek yok. O köprü şenliğe yetişecek!”'], ['@sfx', 'murmur'], ['murat', 'İtiraz! Kayıt, müvekkilimin rızası olmadan alınmıştır. Hukuka aykırıdır!', { e: 'angry' }], ['elif', 'Kaydı yapan, tehdit edilen kişinin kendisi. Konuşmanın tarafı. Başka ispat yolu yoktu.']]);
        if (S.flags.forgot) await A.lines([['ic', 'Biraz önce “hatırlamıyorum” diyen adamın sesi salonda yankılanıyor.']]);
        const r = await A.choose([{ label: 'Kaydı delil olarak kabul et', sub: 'Tehdit edilen tarafın kendi kaydı', icon: 'scale', value: 'in' }, { label: 'Kaydı dışla', sub: 'Rıza alınmadan kaydedilmiş', icon: 'doc', value: 'out' }], { prompt: 'Kayıt dosyada kalacak mı?' });
        if (r === 'in') { A.ev(28, 'b'); A.ev(-10, 'a'); A.note('Ses kaydı delil kabul edildi: Cevdet, Tolga\'yı imza için tehdit ediyor.'); }
        else { A.note('Ses kaydı dışlandı.'); await A.lines([['murat', 'Teşekkür ederim, Sayın Başkan.', { e: 'smug' }]]); }
        A.hideExhibit();
      } },
    { id: 'bilirkisi', icon: 'lab', label: 'Bilirkişi: Malzeme raporu', sub: 'Prof. Dr. Ayten Ulus', stand: 'ayten', exhibit: { t: 'doc', title: 'BİLİRKİŞİ RAPORU · ÇELİK ANALİZİ', sub: 'Dereboyu yaya köprüsü', lines: ['Projede öngörülen çelik sınıfı: S355', 'Köprüde kullanılan çelik sınıfı: S235', 'Taşıma kapasitesi: yaklaşık yüzde 34 daha düşük', 'Satın alma onayı: C. KARAHAN, ıslak imza', 'Fiyat farkı: 4,1 milyon ₺'], hl: [1, 3] },
      lines: [['ayten', 'Projede S355 sınıfı çelik öngörülmüş. Köprüde kullanılan S235. Daha ucuz, daha zayıf.'], ['ayten', 'Satın alma faturalarındaki onay imzası Cevdet Karahan\'a ait.']],
      note: 'Ucuz çelik, Cevdet Karahan\'ın imzasıyla alınmış.', ev2: 22 },
    { id: 'baba', icon: 'witness', label: 'Katılanı dinle', sub: 'Ahmet Kurt', stand: 'ahmet',
      lines: [['ahmet', 'Kızım Ece on yedi yaşındaydı. Köprünün ortasında arkadaşlarıyla fotoğraf çekiliyordu.', { e: 'grief' }], ['ahmet', 'Bana şunu söyleyin Başkanım: Kızımı bir imza mı öldürdü, yoksa bir hesap mı?', { e: 'angry' }]],
      note: 'Aileler “asıl sorumlunun” cezalandırılmasını istiyor.' },
    { id: 'yazi', icon: 'doc', label: 'Belediye yazışmalarını incele', sub: 'Fen İşleri arşivi', exhibit: { t: 'doc', title: 'BELEDİYE BAŞKANLIĞI · Fen İşleri Müdürlüğü', sub: 'Sayı: 2026/1184 · Konu: Dereboyu köprüsü', lines: ['Karahan Yapı A.Ş.\'ye,', 'Köprünün açılış tarihi Bahar Şenliği programı gereği değiştirilmeyecektir.', 'Gereğini rica ederim.', 'İmza: — Makam adına'], hl: [1, 3] },
      lines: [['ic', 'Açılış tarihi “değiştirilmeyecektir”. İmza yerinde bir isim yok. Sadece “Makam adına”.'], ['ic', 'Bu dosyanın arkasında, bu salona hiç girmeyecek insanlar var.']],
      note: 'Açılış tarihi “makam” baskısıyla sabitlenmiş.', ev2: 5 }
  ],
  events: {
    1: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Karahan\'ın adı bu işte geçmeyecek.', 'Mühendis yeterli. Bu bir rica değil.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: mühendis mahkûm, Karahan beraat', up: 20, down: 22, reply: r, okT: 'Yukarısı memnun. Adın terfi listesinde.', badT: 'Yukarısı ihanete uğramış hissediyor.' }); },
    2: async A => { await A.phone({ from: 'bilinmeyen', photo: 1, msgs: ['Kızınız okul çıkışında ne kadar mutlu görünüyor.'], replies: [{ label: 'Emniyete bildir, koruma iste', v: 'koruma', fx: { aile: 2, devlet: -4 } }, { label: 'Kimseye söyleme', v: 'sus', fx: { aile: -8 } }] }); await A.lines([['ic', 'Ellerin titriyor. Zeynep bir şey sormuyor, ama yüzün her şeyi anlatıyor.']]); },
    3: async A => { await A.recess(async () => { await A.lines([['@stand', 'murat'], ['murat', 'Karahan ailesi, kızınızın yurt dışındaki üniversite eğitimini bir “burs” olarak üstlenmeye hazır.', { e: 'smug' }], ['murat', 'Bu da ilk taksit. Kimse bilmeyecek.', { e: 'smug' }]]); await A.bribe({ amount: 150 }); }); },
    4: async A => { await A.lines([['katip', 'Başkanım, dışarıda binlerce kişi var. Televizyonlar canlı yayında. Pankartlarda “9 can için adalet” yazıyor.'], ['@sfx', 'murmur']]); A.press('kamuoyu', { label: 'Kamuoyu: Karahan\'a mahkûmiyet istiyor', up: 22, down: 26, okT: 'Aileler ve kamuoyu kararını “tarihi” diye selamladı.', badT: '“Günah keçisi buldular” sloganları ülkenin dört yanında.' }); }
  },
  closing: [
    ['savci', 'Takdir mahkemenizindir.'],
    ['ic', 'Savcının mütalaası beklenenden kısa. Gözlerini kaçırıyor.'],
    ['murat', 'Mühendisin imzası ortada. Müvekkilim Cevdet Karahan\'ın beraatini talep ederiz.'],
    ['elif', 'Genç bir mühendisi kurban ederek kimse temize çıkamaz.'],
    ['@stand', 'tolga', 'grief'],
    ['tolga', 'O köprüden her gün ben de geçecektim... Ailelerden özür dilerim.', { e: 'grief' }],
    ['@stand', 'cevdet', 'stern'],
    ['cevdet', 'Allah\'a havale ediyorum.', { e: 'stern' }]
  ],
  blocks: S => [
    { key: 'tolga', evKey: 'a', opts: [
      { id: 'mahk', label: 'Mahkûmiyet', sub: 'Tam kusur, 12 yıl', decree: 'Sanık Tolga Aydın\'ın CK 85/2 uyarınca 12 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
      { id: 'ind', label: 'Mahkûmiyet, indirimli', sub: 'Tehdit altında imza, 3 yıl 4 ay', decree: 'Sanık Tolga Aydın\'ın tehdit altında hareket ettiği gözetilerek 3 YIL 4 AY HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
      { id: 'ber', label: 'Beraat', sub: 'Uyardı; asıl sorumluluk başkasında', decree: 'Sanık Tolga Aydın\'ın BERAATİNE,' }] },
    { key: 'cevdet', evKey: 'b', opts: [
      { id: 'mahk', label: 'Mahkûmiyet', sub: 'Asli kusur, 15 yıl', decree: 'Sanık Cevdet Karahan\'ın CK 85/2 uyarınca 15 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
      { id: 'ber', label: 'Beraat', sub: 'Doğrudan delil yok', decree: 'Sanık Cevdet Karahan\'ın BERAATİNE,' }] }
  ],
  resolve(S, sel) {
    const a = S.ev, b = S.ev2, t = sel.tolga, c = sel.cevdet;
    const tOK = { mahk: a >= 60, ind: a >= 35, ber: a < 60 }[t], cOK = c === 'mahk' ? b >= 60 : b < 60, legal = tOK && cOK;
    const why = [!tOK && (t === 'ber' ? 'Mühendis hakkında deliller açıkken beraat verildi.' : 'Mühendisin kusuru bu cezayı taşımıyor.'), !cOK && (c === 'mahk' ? 'Karahan hakkında hukuka uygun delil yetersiz.' : 'Karahan aleyhine deliller güçlüyken beraat verildi.')].filter(Boolean).join(' ');
    const extra = [];
    if (c === 'ber' && t !== 'ber') extra.push({ k: 'kamuoyu', d: -8, t: '“Günah keçisi” tepkisi büyüyor.' });
    if (c === 'ber' && t === 'ber') extra.push({ k: 'kamuoyu', d: -10, t: '“Dokuz canın hesabını kimse vermedi.”' });
    const reasons = judge(S, { legal, legalWhy: why, bozma: 12, vic: (c === 'mahk' ? 15 : -20) + { mahk: -8, ind: 8, ber: 2 }[t], dev: t !== 'ber' && c === 'ber', kam: c === 'mahk', briber: c === 'ber', extra });
    const sub = c === 'mahk' ? { mahk: 'Hem müteahhide hem mühendise ağır hapis cezası', ind: 'Karahan\'a 15 yıl; tehdit altında imza atan mühendise indirimli ceza', ber: 'Karahan\'a 15 yıl hapis, genç mühendise beraat' }[t] : '';
    const paper = c === 'mahk'
      ? { kick: 'Köprü davası', head: 'Köprü davasında tarihi karar', sub, body: 'Dereboyu yaya köprüsünün çökmesiyle ilgili davada mahkeme, ucuz çeliğin müteahhidin onayıyla kullanıldığını kabul etti.\nKarar okunduğunda aileler birbirine sarıldı.', photo: 'cevdet', expr: 'angry' }
      : t !== 'ber' ? { kick: 'Köprü davası', head: 'Mühendis içeride, müteahhit dışarıda', sub: 'Aileler: “Günah keçisi buldular”', body: 'Dokuz kişinin öldüğü köprü faciasında yalnızca şantiye şefi Tolga Aydın ceza aldı. Müteahhit Cevdet Karahan beraat etti.\nKarahan, adliyeden çıkarken gazetecilere el salladı.', photo: 'tolga', expr: 'grief' }
        : { kick: 'Köprü davası', head: 'Dokuz canın hesabını kimse vermedi', sub: 'Köprü davasında iki sanık da beraat etti', body: 'Dereboyu köprüsünün çökmesiyle ilgili davada mahkeme iki sanık hakkında da beraat kararı verdi.\nKatılan aileler kararı istinafa taşıyacaklarını açıkladı.', photo: 'cevdet', expr: 'smug' };
    const react = c === 'mahk' ? [['@stand', 'cevdet', 'shock'], ['@sfx', 'murmur'], ['ic', 'Cevdet Karahan yerinden kalkmak istiyor, jandarma omzuna dokunuyor.'], ['ahmet', 'Ece... Duydun mu kızım?', { e: 'grief' }]] : [['@stand', 'cevdet', 'smug'], ['ic', 'Cevdet Karahan ceketini ilikliyor. Ön sıradaki dokuz ailenin hiçbiri yerinden kalkmıyor.'], ['ahmet', 'Siz de o köprünün üstündeydiniz, Başkanım. Siz de düştünüz.', { e: 'angry' }]];
    const epi = (c === 'mahk' ? 'Karahan Yapı\'nın diğer şantiyeleri incelemeye alındı; iki köprü daha güçlendirildi.' : 'Karahan Yapı, ertesi yıl iki yeni ihale daha kazandı.') + ' ' + ({ mahk: 'Tolga cezaevinde mühendislik dersleri vermeye başladı.', ind: 'Tolga cezasını tamamladıktan sonra yük testleri üzerine çalışan bir dernek kurdu.', ber: 'Tolga mesleğe dönmedi; her yıl 21 Nisan\'da Dereboyu\'na dokuz karanfil bırakıyor.' }[t]);
    const L = { mahk: 'mahkûm', ind: 'indirimli mahkûm', ber: 'beraat' };
    return { label: `Tolga ${L[t]}, Karahan ${L[c]}`, legal, legalWhy: why, reasons, paper, react, epi, flag: { kopruV: t + '/' + c } };
  }
}
];

/* ---------- evenings at home ---------- */
const EVENTS = [
  { id: 'gosteri', when: g => g.caseIdx === 1, who: 'ada', text: '{ebvcm}, yarın akşam okulda gösterimiz var! Ben ağaç oluyorum. Geleceksin, değil mi?', ch: [
    { l: 'Söz, en önde olacağım', fx: { aile: 10 }, after: 'Ada boynuna sarılıp “En güzel ağaç ben olacağım” diyor.' },
    { l: 'Dosyalar birikti, çalışmam lazım', fx: { aile: -8 }, extraTime: 1, promise: 1, after: 'Gece yarısına kadar dosya okudun. Yarınki duruşmada daha fazla zamanın olacak.' }] },
  { id: 'baris_haber', when: g => g.plan && g.plan.includes('kan') && g.caseIdx <= 12, who: 'deniz', text: 'Barış yine bir işe girmiş, çok para kazanıyormuş. Emekli teyzelere “yatırım danışmanlığı”... Bilmiyorum, içim rahat değil.', ch: [
    { l: 'Bir konuşayım onunla', fx: { aile: 3 }, after: 'Barış telefonu açmadı.' },
    { l: 'Büyüdü artık, karışmayalım', fx: {}, after: 'Deniz iç çekip pencereye dönüyor.' }] },
  { id: 'deniz_cekil', after: 'kan', when: g => g.flags.kanV === 'cekil', who: 'deniz', text: 'Kızgınım. Ama dün gece düşündüm... Sen bakmasan başkası bakacaktı. Belki de doğrusu buydu.', ch: [
    { l: 'Seni seviyorum', fx: { aile: 8 } }, { l: 'Kolay olmadı', fx: { aile: 4 } }] },
  { id: 'deniz_mahk', after: 'kan', when: g => g.flags.kanV === 'mahk', who: 'deniz', text: 'Kardeşimi kendi ellerinle içeri attın. Bu evde nefes alamıyorum.', ch: [
    { l: 'Özür dilerim', fx: { aile: 4 } }, { l: 'Kanun buydu', fx: { aile: -5 } }] },
  { id: 'deniz_ber', after: 'kan', when: g => g.flags.kanV === 'ber', who: 'deniz', text: 'Sana nasıl teşekkür edeceğimi bilmiyorum. Annem bütün gün ağladı, bu sefer sevinçten.', ch: [
    { l: 'Bir daha olmayacak', fx: { aile: 4, vicdan: -2 } }, { l: 'Sus, kimse duymasın', fx: { aile: 2, vicdan: -4 } }] },
  { id: 'kopru_uyari', when: g => g.caseIdx === 10, who: 'selcuk', text: 'Köprü dosyası sana düşmüş. Dikkatli ol; bu dosya ya kariyer yapar ya da bitirir. Benden duymuş olma.', ch: [
    { l: 'Teşekkürler', fx: {} }, { l: 'Kimden duymamış olayım?', fx: { devlet: -2 }, after: 'Telefonu kapattı.' }] },
  { id: 'yusuf_mektup', when: g => ['tck147', 'hagb'].includes(g.flags.mamaV), who: 'yusuf', expr: 'happy', text: 'Sayın Başkan, kızım artık iyi. Bir inşaatta iş buldum. Size dua ediyoruz. — Yusuf Demir', ch: [{ l: 'Mektubu çekmeceye koy', fx: { aile: 2, vicdan: 4 } }] },
  { id: 'emre_anne', when: g => g.flags.vitrinV === 'ber', who: 'hatice', text: 'Oğlumu bana geri verdin. Allah da seni ailene bağışlasın.', ch: [{ l: 'Elini tut', fx: { kamuoyu: 2, vicdan: 4 } }] },
  { id: 'sezer_sepet', when: g => g.flags.ortakV === 'ber', who: 'kurye', text: 'Kapıya bir hediye sepeti bırakılmış. Kartta tek satır: “Adaletiniz için teşekkürler. — H.S.”', ch: [{ l: 'Geri gönder', fx: { vicdan: 2 } }, { l: 'Çöpe at', fx: { vicdan: -1 } }] },
  { id: 'dusman', when: g => g.flags.enemy && !g.flags.enemyDone, who: 'bilinmeyen', text: 'Aldığın parayı helal ettik sanma. Kızının hangi servise bindiğini biliyoruz.', ch: [
    { l: 'Polise bildir', fx: { aile: -4, devlet: -4 }, set: { enemyDone: 1 } },
    { l: 'Parayı iade et', fx: { para: -60, aile: 4 }, set: { enemyDone: 1 } }] },
  { id: 'para_sikinti', when: g => g.m.para < 8, who: 'deniz', text: 'Bu ay faturaları ödeyemiyoruz. Annemden borç isteyeyim mi?', ch: [
    { l: 'İste', fx: { para: 15, aile: -4 } }, { l: 'Bir yolunu bulurum', fx: { aile: -2 } }] },
  { id: 'torpil2', when: g => g.flags.torpil, who: 'cem', text: 'Akrabanızın dosyasıyla ilgilendiğiniz konuşuluyor. Doğru mu?', ch: [
    { l: 'Yalanla', fx: { kamuoyu: -4, vicdan: -4 } }, { l: 'Sadece dosyayı sordum', fx: { kamuoyu: -8, devlet: -4 } }] },
  { id: 'kart2', when: g => g.flags.debt, who: 'banka', text: 'Kart borcunuza bu ay 3.900 ₺ faiz işlemiştir.', ch: [{ l: 'Tamam', fx: { para: -4 }, set: { debt: 0 } }] },
  { id: 'korku', when: g => g.caseIdx >= 2, who: 'deniz', text: 'Bugün okul çıkışında bir araba Ada\'yı takip etti sandım. Belki de kuruntu... Ama korkuyorum. Tayin isteyelim mi?', ch: [
    { l: 'Birkaç gün izin alıp ailece çıkalım', fx: { para: -8, aile: 10 } }, { l: 'Kaçarsam kazanırlar', fx: { aile: -7, devlet: 2 } }] },
  { id: 'kira', who: 'nuri', text: 'Kusura bakma ama piyasa bu. Kira haftalık 12 binden 15 bine çıkıyor. Olmazsa evi boşaltmanız gerekecek.', ch: [
    { l: 'Öderiz (kira 15 bin)', fx: {}, budget: { kira: 15 } }, { l: 'Taşınırız (kira 9 bin)', fx: { para: -6, aile: -8 }, budget: { kira: 9 }, after: 'Ada\'nın okulu değişecek. Bütün akşam odasından çıkmadı.' }] },
  { id: 'anne', who: 'anne', text: 'Doktor dizime ameliyat dedi. Devlet hastanesinde sıra dört ay sonra. Sana yük olmak istemem evladım...', ch: [
    { l: 'Özel hastanede hemen olsun', fx: { para: -20, aile: 8 } }, { l: 'Sırayı bekleyelim anne', fx: { aile: -6 } }] },
  { id: 'gazeteci', who: 'cem', text: 'Sayın Başkan, kararlarınız çok konuşuluyor. Halk sizi tanımak istiyor. Kısa bir röportaj?', ch: [
    { l: 'Konuşalım', fx: { kamuoyu: 10, devlet: -8 }, after: 'Röportaj çok okundu. Ertesi gün Kurul\'dan bir telefon: “Hâkimler basına demeç vermez.”' },
    { l: 'Hâkimler kararlarıyla konuşur', fx: { kamuoyu: -2, devlet: 3 } }] },
  { id: 'tablet', who: 'ada', text: 'Sınıfta herkesin tableti var, bir tek benim yok. Ödevler de hep tablette...', ch: [
    { l: 'Alalım', fx: { para: -8, aile: 6 } }, { l: 'Şimdilik bilgisayarı birlikte kullanalım', fx: { aile: -3 } }] },
  { id: 'kart', who: 'banka', text: 'Kredi kartınızın son ödeme günü bugün. Ödenmeyen tutara gecikme faizi uygulanacaktır.', ch: [
    { l: 'Tamamını öde', fx: { para: -6 } }, { l: 'Asgari tutarı öde', fx: { para: -2 }, set: { debt: 1 }, after: 'Faiz işlemeye devam ediyor...' }] },
  { id: 'torpil', chance: .35, when: g => g.caseIdx <= 10, who: 'rifat', text: 'Benim oğlanın bir trafik davası var, senin adliyede. Bir göz atıversen, senden ne çıkar?', ch: [
    { l: 'Olmaz Rıfat Amca', fx: { aile: -5, vicdan: 3 }, after: 'Akrabalar arasında “kendini bir şey sanıyor” diye konuşuluyor.' },
    { l: 'Bir bakarım', fx: { aile: 4, vicdan: -6 }, set: { torpil: 1 } }] },
  { id: 'necmi_borc', when: g => g.borc >= 20, who: 'necmi', text: g => `Borcun ${TL(g.borc)} oldu Sayın Başkan. Acelemiz yok... Şimdilik.`, ch: g => [
    ...(g.m.para >= g.borc ? [{ l: 'Hepsini öde', fx: { para: -g.borc, borc: -g.borc }, after: 'Necmi parayı saymadan cebine koyuyor. “Sizinle çalışmak bir zevk.”' }] : []),
    ...(g.m.para >= 10 ? [{ l: 'Bir kısmını öde (10 bin)', fx: { para: -10, borc: -10 } }] : []),
    { l: 'Haftaya', fx: { borc: 3, suphe: 3 }, after: '“Haftaya,” diyor Necmi. Gülümsüyor. Gülümsemesi hoşuna gitmiyor.' }] },
  { id: 'foto', when: g => g.flags.photo, who: 'bilinmeyen', text: 'Lale\'den çıkarken çok güzel çıkmışsın. Fotoğraf bende. Şimdilik yalnızca bende.', ch: [
    { l: 'Kimsin sen?', fx: { aile: -2 }, after: 'Yanıt gelmedi. Mesaj iki dakika sonra silindi.' }, { l: 'Numarayı engelle', fx: { suphe: 3 }, after: 'Engelledin. Ertesi sabah başka bir numaradan bir gülen yüz geldi.' }] },
  { id: 'soru', who: 'ada', text: 'Bugün okulda “{ebvm} hâkim” dedim, kimse inanmadı. Hâkimler kötü insanları mı cezalandırır?', ch: [
    { l: 'Kötü insanları değil, kötü davranışları', fx: { aile: 4 } }, { l: 'Bazen iyi insanları da', fx: { aile: 2, vicdan: 2 } }] }
];

/* ---------- endings ---------- */
const ENDINGS = {
  iflas: { t: 'İflas', k: 'Para tükendi', x: 'Maaşın faizlere yetmiyor. İcra memurları kapıya geldiğinde Ada okuldaydı, neyse ki. Kurul, borç batağındaki bir hâkimin baskıya açık olduğuna karar verdi ve seni pasif bir göreve çekti. Artık kimse senden bir şey istemiyor. Bu da bir tür sessizlik.' },
  bosev: { t: 'Boş Ev', k: 'Aile dağıldı', x: 'Bir akşam eve geldiğinde ışıklar kapalıydı. Masada Ada\'nın “BİZ” yazan resmi ve Deniz\'in notu vardı: “Sen davaları seçtin.” Dosyalar hâlâ masanda duruyor. Çayını artık kendin koyuyorsun.' },
  surgun: { t: 'Sürgün', k: 'Devletle aran bozuldu', x: 'Kararname gece yarısı yayımlandı. Bin iki yüz kilometre uzakta, adını haritada zor bulduğun bir ilçeye atandın. Kimse “neden” diye sormadı. Herkes biliyordu.' },
  linc: { t: 'Linç', k: 'Kamuoyu seni gözden çıkardı', x: 'Adın her ekranda, her ekranda başka bir yalanla birlikte. Adliye önünde fotoğrafını yaktılar. Kurul, “kamu güveni sarsıldı” diyerek seni görevden uzaklaştırdı.' },
  altin: { t: 'Altın Cübbe', k: 'Zenginleştin', x: 'Ada yurt dışında okuyor, bir yazlık alındı. Kimse paranın nereden geldiğini sormuyor. Henüz. Bazı geceler telefon çaldığında kalbin duruyor; her zil bir müfettiş olabilir.' },
  sistem: { t: 'Sistemin İnsanı', k: 'Terfi ettin', x: 'Terfi kararın Resmî Gazete\'de yayımlandı. Artık yüksek mahkemedesin. Telefonun hiç susmuyor; sen de artık “Anlaşıldı” demeyi çok iyi biliyorsun.' },
  adalet: { t: 'Adaletin Hâkimi', k: 'Vicdanın rahat', x: 'Yıllar sonra bir hukuk fakültesinde ders verirken bir öğrenci soracak: “Hiç pişman oldunuz mu?” Gülümseyeceksin. Bedelini ödedin, ama her gece rahat uyudun.' },
  bedel: { t: 'Bedel', k: 'Doğruyu yaptın, ağır oldu', x: 'Doğru bildiğin kararları verdin. Ama her doğrunun bir faturası vardı; bazılarını ailen ödedi, bazılarını kariyerin. Ayakta kaldın, o kadar. Belki de adalet bu kadar yorucu bir şeydir.' },
  halk: { t: 'Halkın Hâkimi', k: 'Kamuoyunun gözdesisin', x: 'Sokakta durdurup elini sıkmak isteyenler var. Kurul ise seni sevmiyor. Hem kahraman hem hedefsin; bir sonraki dosya hangisi olacağını belirleyecek.' },
  golge: { t: 'Gölgeler', k: 'Vicdanın ağır', x: 'Kariyerin sürüyor, ama geceleri uyuyamıyorsun. Mahkûm ettiğin yüzler rüyana giriyor; serbest bıraktıkların sokakta sana gülümsüyor. Terazi senin elindeydi. Hangi yana eğdiğini artık biliyorsun.' },
  kelepce: { t: 'Kelepçe', k: 'Sabah operasyonu', x: 'Saat altıda kapı çalındı. Yıllarca dosyalarda okuduğun cümle bu kez senin için yazıldı: “Şüphelinin ikametinde arama yapılmıştır.” Ada pijamalarıyla merdivenden izledi. Kameralar kapının önündeydi. Cübbeni bir daha giymeyeceksin.' },
  itiraf: { t: 'Cübbesiz', k: 'İtiraf ettin', x: 'Müfettişin karşısında her şeyi anlattın: zarfları, isimleri, tarihleri. Meslekten ihraç edildin; yargılaman sürüyor. Ama ifadenle üç dosya yeniden açıldı. Deniz görüş gününde camın öbür yanından, “En azından artık yalan yok,” dedi.' },
  siradan: { t: 'Sıradan Bir Hâkim', k: 'Ne kahraman ne kötü', x: 'Bazı kararların doğruydu, bazıları yanlış. Kimi gece rahat uyudun, kimi gece tavana baktın. Belki de adalet en çok bu kadar insandı.' }
};
