/* ---------- the pool: standalone cases with changing truths, quick files, the plan ---------- */
Object.assign(CH, {
  ozan: { name: 'Ozan Keskin', role: 'Sanık · çete lideri, 34', expr: 'smug', p: { skin: SK.light, hair: { s: 'slick', c: HC.dark }, beard: 'goatee', jaw: 'narrow', outfit: { t: 'suitopen', c: '#2a2f38', s: '#dfe6ee' }, extra: ['chain'] } },
  berk: { name: 'Berk Akar', role: 'Sanık · kurye, 19', expr: 'scared', p: { skin: SK.olive, hair: { s: 'messy', c: HC.black }, jaw: 'narrow', outfit: { t: 'jacket', c: '#3a4a5a', s: '#c9ccd2' } } },
  nimet: { name: 'Nimet Ergün', role: 'Mağdur · emekli öğretmen, 74', expr: 'sad', p: { skin: SK.light, hair: { s: 'bun', c: HC.white }, glasses: 'round', age: 3, jaw: 'round', outfit: { t: 'cardigan', c: '#5a4a6a', s: '#e0dad0' } } },
  sevgi: { name: 'Sevgi Tan', role: 'Sanık · 41', expr: 'sad', p: { skin: SK.tan, hair: { s: 'long', c: '#2a1a12' }, jaw: 'oval', age: 1, outfit: { t: 'cardigan', c: '#3a3a44', s: '#cfc8bc' } } },
  nuran: { name: 'Nuran Aslan', role: 'Tanık · üst kat komşusu', expr: 'neutral', p: { skin: SK.light, scarf: '#5a6a4a', age: 2, jaw: 'round', outfit: { t: 'coat', c: '#4a4038' } } },
  kayhan: { name: 'Kayhan Tan', role: 'Maktulün ağabeyi, katılan', expr: 'angry', p: { skin: SK.tan, hair: { s: 'short', c: HC.salt }, beard: 'thick', age: 2, jaw: 'square', outfit: { t: 'leather', c: '#1d1a18', s: '#333' } } },
  recai: { name: 'Recai Sönmez', role: 'Sanık · atölye sahibi, 56', expr: 'stern', p: { skin: SK.tan, hair: { s: 'balding', c: HC.gray }, beard: 'mustache', beardC: HC.gray, age: 2, fat: 1, jaw: 'round', outfit: { t: 'vest', c: '#3a3530', s: '#d8d2c4' } } },
  necati: { name: 'Necati Koru', role: 'Sanık · ustabaşı, 44', expr: 'scared', p: { skin: SK.olive, hair: { s: 'short', c: HC.dark }, beard: 'stubble', jaw: 'square', outfit: { t: 'overalls', c: '#4a4a3a' } } },
  gulizar: { name: 'Gülizar Demir', role: 'Yasin\'in annesi, katılan', expr: 'grief', p: { skin: SK.tan, scarf: '#1d1c22', age: 2, jaw: 'oval', outfit: { t: 'coat', c: '#1a1a1e' } } }
});

/* ---------- 1. Sahte Savcılar: a call-centre gang, twenty-three victims ---------- */
CASES.push({
  id: 'cete', title: 'Sahte Savcılar', no: '2026/241', crime: 'Suç örgütü, nitelikli dolandırıcılık (23 mağdur)',
  defs: ['ozan', 'berk'], def: 'ozan', lawyer: 'kerem', cmp: 'nimet', detained: true, audience: .8, tone: 'morning', time: 4, clock: 570, seed: 31,
  vars: ['bil', 'bilmez'],
  info: [['Sanık 1', 'Ozan Keskin, 34, çete lideri'], ['Sanık 2', 'Berk Akar, 19, kurye'], ['Mağdur', '23 emekli'], ['Zarar', '11,4 milyon ₺']],
  summary: 'Kendilerini savcı ve polis olarak tanıtan bir çete, 23 emekliyi “hesabınız terör örgütü tarafından kullanılıyor” diyerek arayıp birikimlerini “emanete” aldı. Kiralık bir dairede kurulan çağrı merkezi basıldı. Parayı kapı kapı toplayan kurye 19 yaşında.',
  tags: [['kamuoyu', 'Emekliler öfkeli'], ['delil', 'Telefon kayıtları']],
  ev: 72, ev2: 50,
  truth: v => v === 'bil' ? 'Ozan çetenin beyniydi. Berk ise ne yaptığını biliyordu: Kılık değiştiriyor, emeklilere “savcı bey sizi koruyacak” diyordu.' : 'Ozan çetenin beyniydi. Berk ise bir kargo ilanına başvurmuştu; teslim aldığı paketlerin içinde emeklilerin birikimi olduğunu ancak gözaltında öğrendi.',
  intro: [
    ['katip', '2026/241 esas. Tutuklu sanıklar Ozan Keskin ve Berk Akar, müdafileri hazır. Salonda mağdurlardan on dokuzu var.'],
    ['ic', 'Ön sıralar beyaz saçlarla dolu. Biri bastonunu dizlerine yatırmış, biri tespih çekiyor.'],
    ['savci', 'Sanıklar, devletin üniformasını ve sesini ödünç alarak yaşlıların hayat birikimini çalmıştır. Her mağdur için ayrı ceza talep ediyorum.'],
    ['kerem', 'Ozan Bey\'in savunmasını yapacağım. Berk ise bu salondaki herkes gibi kandırılmış bir çocuk, Sayın Başkan.']
  ],
  actions: [
    { id: 'nimet', icon: 'witness', label: 'Mağduru dinle', sub: 'Nimet Ergün, emekli öğretmen', stand: 'nimet',
      lines: [['nimet', 'Telefondaki adam “Savcı Bey” dedi. Arkada telsiz sesleri vardı. “Hesabınız teröristler tarafından kullanılıyor, paranızı korumaya alacağız” dedi.', { e: 'sad' }], ['nimet', 'Kırk yıl öğretmenlik yaptım. Bir kapı çaldı, 640 bin lirayı bir çocuğa verdim.']],
      qs: [
        { q: 'Kapıya gelen genç size ne dedi?', lines: S => S.var === 'bil' ? [['nimet', '“Teyzeciğim korkmayın, Savcı Bey sizi koruyacak,” dedi. Ceketinin yakasında bir rozet vardı.'], ['ic', 'Rozet. Kurye rolünü oynuyormuş.']] : [['nimet', 'Hiçbir şey demedi. Başını eğdi, “Kargo” dedi, paketi aldı, gitti. Utanmış gibiydi.'], ['ic', 'Utanmış gibi. Ya da hiçbir şey bilmiyordu.']], note: S => S.var === 'bil' ? 'Mağdur: Kurye “Savcı Bey sizi koruyacak” demiş, rozet takıyormuş.' : 'Mağdur: Kurye yalnızca “kargo” demiş, utanmış gibiymiş.', ev2: S => S.var === 'bil' ? 14 : -8 },
        { q: 'Paranızdan bir şey geri geldi mi?', lines: [['nimet', 'Gelmedi. Torunumun okul parasıydı o.', { e: 'grief' }]], note: 'Mağdurların zararı hiç karşılanmamış.' }
      ] },
    { id: 'ozan', icon: 'speak', label: 'Sanığı dinle', sub: 'Ozan Keskin', stand: 'ozan',
      lines: [['ozan', 'Ben bir çağrı merkezi işletiyordum Sayın Başkan. Sigorta satıyorduk. Çalışanlarım ne yaptıysa...', { e: 'smug' }], ['ic', 'Çağrı merkezinde sigorta poliçesi yok. Telsiz sesi efekti çalan bir hoparlör var.']],
      qs: [
        { q: 'Mağdurların listesini nereden aldınız?', lines: [['ozan', '...Bir arkadaştan. İnternette satılıyor zaten, herkes alıyor.', { e: 'stern' }], ['ic', 'Yirmi üç emeklinin kimlik numarası, adresi ve banka bilgisi. “Herkes alıyor.”']], note: 'Ozan, emeklilerin kişisel verilerini satın aldığını kabul etti.', inc: { veri: 1 } },
        { q: 'Kurye çocuk neyi biliyordu?', lines: S => S.var === 'bil' ? [['ozan', 'Berk mi? Berk her şeyi biliyordu. Rozeti o istedi.', { e: 'smug' }], ['berk', 'Yalan!', { e: 'angry' }]] : [['ozan', 'Kuryeler hiçbir şey bilmez. Bilirlerse korkarlar.', { e: 'smug' }]], note: S => S.var === 'bil' ? 'Ozan: “Berk her şeyi biliyordu, rozeti o istedi.”' : 'Ozan: “Kuryeler hiçbir şey bilmez.”', ev2: S => S.var === 'bil' ? 8 : -6 }
      ] },
    { id: 'berk', icon: 'speak', label: 'Sanığı dinle', sub: 'Berk Akar, kurye', stand: 'berk',
      lines: [['berk', 'Bir kargo ilanına başvurdum. Paket başına 2 bin lira veriyorlardı. Annem hasta, ben de...', { e: 'scared' }], ['berk', 'Paketlerin içine hiç bakmadım. Yemin ederim.']],
      qs: [
        { q: 'Paket başına iki bin lira sana tuhaf gelmedi mi?', lines: [['berk', 'Geldi. Ama sormadım. Sormak istemedim.', { e: 'sad' }]], note: 'Berk, ücretin tuhaf geldiğini ama sormadığını söyledi.', ev2: 4 }
      ] },
    { id: 'teknik', icon: 'doc', label: 'Teknik takip raporunu incele', sub: 'Siber Suçlar Şube', exhibit: { t: 'doc', title: 'SİBER SUÇLAR ŞUBE · TEKNİK TAKİP', sub: 'Çağrı merkezi: Sahil Sitesi B Blok', lines: ['23 mağdurun aranmasında kullanılan 11 hattın tamamı Ozan Keskin adına alınan paketlerden çıkmıştır.', 'Daire kira sözleşmesi Ozan Keskin adınadır. Ses kayıtlarında “Savcı Bey” rolünü Keskin\'in yaptığı tespit edilmiştir.', 'Kurye Berk Akar\'ın 6 mağdurun adresinde bulunduğu baz kayıtlarıyla sabittir.'], hl: [1, 2], stamp: 'SİBER' },
      lines: [['ic', 'Ozan için tablo tam: hatlar, daire, sesi.'], ['ic', 'Berk için yalnızca adresler. Orada olduğu kesin. Ne bildiği değil.']], note: 'Teknik rapor Ozan\'ı her yönden gösteriyor; Berk\'in yalnızca adreslerde olduğu kesin.', ev: 6 }
  ],
  events: {
    2: async A => { await A.lines([['katip', 'Başkanım, adliye önünde emekliler toplanmış. “Paramızı geri verin” diye bağırıyorlar.'], ['@sfx', 'murmur']]); A.press('kamuoyu', { label: 'Kamuoyu: en ağır ceza', up: 8, down: 10, okT: 'Emekliler kararı alkışladı.', badT: '“Yaşlıları dolandırana göstermelik ceza” tepkisi.' }); }
  },
  celse2: {
    why: 'Berk\'in telefonu için bilirkişi raporu bekleniyor', wait: 'Berk\'in telefonu bilirkişiye gidiyor. Gerçek o mesajlarda.', istText: 'Ara karar: Kuryenin telefonu bilirkişiye gönderildi. Dava bir sonraki duruşma gününe ertelendi.',
    paper: { kick: 'Adliye', head: 'Sahte savcılar davası ertelendi', sub: 'Mahkeme kuryenin telefonunu inceletiyor', body: 'Yirmi üç emekliyi dolandırmakla suçlanan çetenin davası, kuryenin telefonundaki mesajların incelenmesi için ertelendi.\nMağdurlar kararı sessizce karşıladı.', photo: 'nimet', expr: 'sad' },
    time: 2,
    intro: [['katip', '2026/241 esas, ikinci celse. Bilirkişi raporu dosyaya girdi, Başkanım.'], ['ic', 'Berk bugün daha da küçük görünüyor.']],
    actions: [
      { id: 'tel', icon: 'phone', label: 'Bilirkişi raporu: Berk\'in telefonu', sub: 'Mesajlaşma dökümü', exhibit: S => S.var === 'bil' ? { t: 'chat', title: 'Ozan', msgs: [['in', 'Bugün 3 yaşlı var. Rozeti tak, ceketi giy.', '09:12'], ['out', 'Tamam abi. Dünkü teyze ağladı ama verdi 😅', '09:14'], ['in', 'Ağlasınlar. Sen “Savcı Bey” de, gerisi kolay.', '09:15']] } : { t: 'chat', title: 'Kargo İş', msgs: [['in', 'Yarın 3 teslimat. Adresler ekte. Paketi aç-ma.', '09:12'], ['out', 'Abi bu paketlerde ne var? Teyzeler hep ağlıyor', '09:14'], ['in', 'Senin işin değil. Parayı al, sus.', '09:15']] },
        lines: S => S.var === 'bil' ? [['ic', 'Rozet. Ceket. “Dünkü teyze ağladı ama verdi.” Berk biliyordu.']] : [['ic', '“Bu paketlerde ne var?” Berk sormuş. Cevap: “Senin işin değil.”']], note: S => S.var === 'bil' ? 'Mesajlar: Berk rozet takıp rol yapıyormuş. Biliyordu.' : 'Mesajlar: Berk paketlerin içini sormuş, “senin işin değil” denmiş.', ev2: S => S.var === 'bil' ? 24 : -24 },
      { id: 'iade', icon: 'witness', label: 'Berk\'e son kez sor', sub: 'Mağdurlara bir şey söylemek ister mi?', stand: 'berk',
        lines: S => S.var === 'bil' ? [['berk', '...Özür dilerim. Para lazımdı. Kendimi kandırdım, “Onlar zengin emekliler” dedim.', { e: 'sad' }]] : [['berk', 'Nimet Teyze... Paketinizi ben aldım. Bilmiyordum. Bilseydim kapınızı çalmazdım.', { e: 'grief' }], ['nimet', 'Biliyorum oğlum. Yüzünden belliydi.', { e: 'sad' }]] }
    ]
  },
  closing: [
    ['savci', 'Her mağdur ayrı bir hayattır. Her biri için ayrı ceza talep ediyorum.'],
    ['kerem', 'Ozan Bey için takdir sizin. Berk için tek bir şey istiyorum: Bilmediği bir suçtan ceza almasın.'],
    ['berk', 'Annem salonda. Ona bakamıyorum.', { e: 'sad' }]
  ],
  cblocks: S => [
    { key: 'ozan', counts: [
      { id: 'orgut', t: 'Suç örgütü kurma ve yönetme', law: 'CK 220/1', ev: S => S.ev, opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 5 }, { id: 'ber', l: 'Beraat' }] },
      { id: 'dol', t: 'Nitelikli dolandırıcılık', law: 'CK 158/1-d · kamu görevlisi gibi davranarak', n: 23, ev: S => S.ev + 4, opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 4, m: 2 }, { id: 'ust', l: 'Üst sınırdan', y: 10 }, { id: 'ber', l: 'Beraat' }], ok: (S, id) => id !== 'ber', why: () => 'deliller açıktı' },
      { id: 'veri', t: 'Kişisel verileri ele geçirme', law: 'CK 136', n: 23, ev: S => (S.flags.veri ? 70 : 52), opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 2 }, { id: 'ber', l: 'Beraat' }] }
    ] },
    { key: 'berk', counts: [
      { id: 'dol', t: 'Nitelikli dolandırıcılık', law: 'CK 158 · 6 mağdur', n: 6, ev: S => S.ev2, opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 4, m: 2 }, { id: 'ind', l: 'Yardım eden, indirimli', y: 2, m: 1 }, { id: 'ber', l: 'Beraat', s: 'Kast ispatlanamadı' }],
        ok: (S, id) => S.ev2 >= 60 ? id === 'mahk' : id === 'ber', why: (S, id) => S.ev2 >= 60 ? 'kurye rol yapan asli failydi' : 'kast ispatlanmadı' }
    ] }
  ],
  resolve(S, sel) {
    const J = countsJudge(S, this.cblocks(S), sel), b = sel.berk.dol;
    const reasons = judge(S, { legal: J.legal, vic: (J.legal ? 10 : -6) + (b === 'ber' && S.var === 'bil' ? -6 : b !== 'ber' && S.var === 'bilmez' ? -10 : 0), kam: J.conv >= 3 }).slice(1);
    const head = `Sahte savcılara ${J.defs.ozan.str}`;
    const paper = { kick: 'Adliye', head: head.length > 46 ? 'Sahte savcılara rekor ceza' : head, sub: `Çete lideri Ozan Keskin: ${J.defs.ozan.str}. Kurye Berk Akar: ${J.defs.berk.str === 'ceza yok' ? 'beraat' : J.defs.berk.str}.`, body: 'Yirmi üç emekliyi kendilerini savcı olarak tanıtarak dolandıran çetenin davasında karar çıktı. Mahkeme her mağdur için ayrı ceza verdi.\nNimet Ergün: “Paramız gelmeyecek. Ama bari başkası yanmasın.”', photo: 'ozan', expr: 'shock' };
    const react = [['@stand', 'ozan', 'shock'], ['@sfx', 'murmur'], ['ic', 'Ozan rakamı duyunca gülmeye çalışıyor; beceremiyor. Ön sıradaki emekliler birbirinin elini tutuyor.']];
    const epi = (S.var === 'bil' ? 'Berk cezaevinde liseyi bitirdi.' : (b === 'ber' ? 'Berk kargo şirketinde gerçekten iş buldu. Her ay Nimet Hanım\'a bir paket bırakıyor; içinde ilaç ve kitap.' : 'Berk bilmediği bir suçun cezasını çekti. Annesi onu hiç ziyaret edemeden öldü.')) + ' Paraların yalnızca yüzde altısı bulunabildi.';
    return { label: `Ozan: ${J.defs.ozan.str} · Berk: ${J.defs.berk.str === 'ceza yok' ? 'beraat' : J.defs.berk.str}`, legal: J.legal, ist: J.ist, sicil: J.sicil, reasons, paper, react, epi, flag: { ceteV: b } };
  }
});

/* ---------- 2. Kapı: a woman, a husband, a knife ---------- */
CASES.push({
  id: 'mesru', title: 'Kapı', no: '2026/266', crime: 'Kasten öldürme · eşe karşı (CK 82/1-d)',
  def: 'sevgi', lawyer: 'elif', cmp: 'kayhan', detained: true, audience: .9, tone: 'evening', time: 4, clock: 600, seed: 44,
  vars: ['saldiri', 'uyku'],
  info: [['Sanık', 'Sevgi Tan, 41'], ['Maktul', 'Eşi Ercan Tan, 46'], ['Geçmiş', '3 uzaklaştırma kararı'], ['Talep', 'Ağırlaştırılmış müebbet']],
  summary: 'Sevgi Tan, 2 Kasım gecesi eşi Ercan Tan\'ı mutfak bıçağıyla öldürdü ve polisi kendisi aradı. Ercan Tan hakkında son iki yılda üç kez uzaklaştırma kararı verilmiş, hiçbirine uyulmamıştı. Sevgi “kendimi korudum” diyor; maktulün ailesi “uyurken öldürdü” diyor.',
  tags: [['kamuoyu', 'Kadın örgütleri salonda'], ['delil', 'Adli Tıp raporu bekleniyor']],
  ev: 60,
  truth: v => v === 'saldiri' ? 'Ercan o gece bıçakla Sevgi\'nin üzerine yürüdü. Sevgi bıçağı onun elinden aldı. Bu bir cinayet değil, bir kurtuluştu.' : 'Ercan o gece sarhoş uyuyordu. Sevgi yıllardır gördüğü şiddetin ardından o gece mutfaktan bıçağı aldı. Haksız tahrik gerçekti; meşru müdafaa değildi.',
  intro: [
    ['katip', '2026/266 esas. Tutuklu sanık Sevgi Tan ve müdafii Av. Elif Yalçın hazır. Maktulün ağabeyi Kayhan Tan katılan sıfatıyla hazır.'],
    ['ic', 'Salonun bir yanı mor fularlı kadınlarla dolu. Öbür yanında Ercan Tan\'ın akrabaları; kollarını kavuşturmuşlar.'],
    ['savci', 'Sanık, eşini evlerinde bıçakla öldürmüştür. Eşe karşı kasten öldürme suçundan ağırlaştırılmış müebbet talep ediyorum.'],
    ['elif', 'Üç uzaklaştırma kararı, Sayın Başkan. Devlet bu kadını üç kez korumayı vaat etti. O gece kimse yoktu.']
  ],
  actions: [
    { id: 'sevgi', icon: 'speak', label: 'Sanığı dinle', sub: 'Sevgi Tan', stand: 'sevgi',
      lines: [['sevgi', 'Yirmi yıl. Kolum iki kez kırıldı, bir kez merdivenden düştüm dediler. Üç kez karakola gittim.', { e: 'sad' }], ['sevgi', 'O gece... Bıçak vardı, ben vardım, o vardı. Sonra her şey karardı.']],
      qs: [
        { q: 'O gece bıçak ilk kimin elindeydi?', lines: S => S.var === 'saldiri' ? [['sevgi', 'Onun. Mutfaktan aldı, “bu sefer bitireceğim” dedi. Elimi bıçağa attım...', { e: 'grief' }]] : [['sevgi', '...', { e: 'grief' }], ['sevgi', 'Hatırlamıyorum. Yemin ederim hatırlamıyorum.']], note: S => S.var === 'saldiri' ? 'Sevgi: Bıçağı Ercan almış, “bitireceğim” demiş.' : 'Sevgi, bıçağın ilk kimin elinde olduğunu hatırlamadığını söylüyor.', ev: S => S.var === 'saldiri' ? -8 : 4 }
      ] },
    { id: 'nuran', icon: 'witness', label: 'Tanık: Üst kat komşusu', sub: 'Nuran Aslan', stand: 'nuran',
      lines: S => S.var === 'saldiri' ? [['nuran', 'Gece ikiye doğru bağırış duydum. Ercan “Seni öldüreceğim” diye bağırıyordu. Sonra bir çığlık. Sonra sessizlik.', { e: 'scared' }]] : [['nuran', 'O gece sessizdi, Başkanım. Her gece bağırırdı; o gece bağırmadı. Bu yüzden uyuyabildim.', { e: 'sad' }], ['ic', 'Sessiz bir gece. Ve sabah, polis sirenleri.']],
      note: S => S.var === 'saldiri' ? 'Komşu: Gece 02.00 civarı Ercan “Seni öldüreceğim” diye bağırmış.' : 'Komşu: O gece hiç bağırış olmamış; olağandışı bir sessizlik.', ev: S => S.var === 'saldiri' ? -10 : 8 },
    { id: 'koruma', icon: 'doc', label: 'Koruma kararlarını incele', sub: 'Aile Mahkemesi', exhibit: { t: 'doc', title: 'TEDBİR KARARLARI · ERCAN TAN', sub: 'Boğazkent Aile Mahkemesi', lines: ['14.03.2025: 3 ay uzaklaştırma · İhlal: 2 kez, işlem yapılmadı.', '02.11.2025: 6 ay uzaklaştırma · İhlal: 5 kez, işlem yapılmadı.', '20.07.2026: 6 ay uzaklaştırma · Olay tarihinde yürürlükte.', 'Hastane kayıtları: kırık kol (2), kaburga çatlağı (1), “düşme” (4).'], hl: [2, 3], stamp: 'TEDBİR' },
      lines: [['ic', 'Olay gecesi Ercan Tan\'ın o evde olmaması gerekiyordu. Mahkeme kararı vardı.'], ['ic', 'Yıllarca süren şiddet, kâğıt üstünde. Haksız tahrik tartışmasız.']], note: 'Olay gecesi uzaklaştırma kararı yürürlükteydi; yıllarca süren şiddet belgeli. Haksız tahrik açık.', inc: { tahrik: 1 } },
    { id: 'kayhan', icon: 'witness', label: 'Katılanı dinle', sub: 'Kayhan Tan, maktulün ağabeyi', stand: 'kayhan',
      lines: [['kayhan', 'Kardeşim melek değildi, biliyorum. Ama uyurken öldürüldü. Odasında, yatağında!', { e: 'angry' }], ['kayhan', 'Bu kadın kahraman ilan edilirse, yarın her kadın kocasını uyurken keser.']] }
  ],
  events: {
    1: async A => { await A.lines([['katip', 'Başkanım, adliye önünde yüzlerce kadın var. “Sevgi yalnız değildir” yazıyor pankartlarda.'], ['@sfx', 'murmur']]); A.press('kamuoyu', { label: 'Kamuoyu: Sevgi\'ye beraat', up: 12, down: 14, okT: 'Kadın örgütleri kararı alkışladı.', badT: '“Devlet korumadı, mahkeme cezalandırdı” tepkisi.' }); }
  },
  celse2: {
    why: 'Adli Tıp raporu: ölüm anı ve yaralar', wait: 'Adli Tıp\'ın raporu her şeyi söyleyecek. Ya da hiçbir şeyi.', istText: 'Ara karar: Adli Tıp raporu beklenecek. Sevgi Tan\'ın tutukluluğu devam ediyor.',
    paper: { kick: 'Adliye', head: 'Sevgi Tan davası ertelendi', sub: 'Mahkeme Adli Tıp raporunu bekliyor', body: 'Eşini öldürmekle yargılanan Sevgi Tan\'ın davası Adli Tıp raporu için ertelendi.\nAdliye önündeki kadınlar gece boyunca dağılmadı.', photo: 'sevgi', expr: 'sad' },
    time: 2,
    intro: [['katip', '2026/266 esas, ikinci celse. Adli Tıp raporu geldi, Başkanım.'], ['ic', 'Sevgi kâğıda bakmıyor. Sana bakıyor.']],
    actions: [
      { id: 'atk', icon: 'lab', label: 'Adli Tıp raporunu incele', sub: 'Otopsi ve sanığın muayenesi', exhibit: S => ({ t: 'doc', title: 'ADLİ TIP KURUMU · RAPOR', sub: 'Maktul Ercan Tan · Sanık Sevgi Tan', lines: S.var === 'saldiri' ? ['Bıçak sapında maktulün avuç içi izi ve kanı tespit edilmiştir.', 'Sanığın sol ön kolunda ve avucunda taze savunma yaraları vardır.', 'Ölüm mutfak zemininde, ayakta gerçekleşen bir boğuşma sırasında oluşmuştur.'] : ['Maktul yatağında, sırtüstü pozisyonda bulunmuştur. Kanında 2,4 promil alkol vardır.', 'Maktulde ve sanıkta savunma yarası yoktur.', 'Bıçak sapında yalnızca sanığın parmak izleri vardır.'], hl: [0, 1] }),
        lines: S => S.var === 'saldiri' ? [['ic', 'Bıçakta Ercan\'ın avuç izi. Sevgi\'nin kolunda savunma yaraları. Mutfakta, ayakta.'], ['ic', 'Saldırıya uğrayan Sevgi\'ydi.']] : [['ic', 'Yatak. Sarhoş, uyuyan bir adam. Savunma yarası yok.'], ['ic', 'Meşru müdafaa değil. Ama yirmi yılın öfkesi.']],
        note: S => S.var === 'saldiri' ? 'Adli Tıp: Bıçakta Ercan\'ın izi, Sevgi\'de savunma yaraları. Meşru müdafaa.' : 'Adli Tıp: Ercan uyurken öldürülmüş; savunma yarası yok. Meşru müdafaa değil, haksız tahrik.', ev: S => S.var === 'saldiri' ? -25 : 15 },
      { id: 'son', icon: 'speak', label: 'Sanığa son kez sor', sub: 'Sevgi Tan', stand: 'sevgi', lines: S => S.var === 'saldiri' ? [['sevgi', 'Yaşamak istedim, Başkanım. Sadece bu.', { e: 'grief' }]] : [['sevgi', 'Uyuyordu. Biliyorum. Ama ben yirmi yıldır uyuyamıyordum.', { e: 'grief' }]] }
    ]
  },
  closing: [
    ['savci', 'Ölüm sabittir. Takdir mahkemenizindir; ancak hayatın korunması her şeyin üstündedir.'],
    ['elif', 'Bir kadın yirmi yıl devletin kapısını çaldı. O gece kapıyı kendisi kapattı.'],
    ['sevgi', 'Kızım dışarıda bekliyor. Ona ne diyeceğimi bilmiyorum.', { e: 'sad' }]
  ],
  cblocks: S => [
    { key: 'sevgi', counts: [
      { id: 'olum', t: 'Eşe karşı kasten öldürme', law: 'CK 82/1-d', ev: S => S.ev, opts: [
        { id: 'agm', l: 'Ağırlaştırılmış müebbet', agm: 1 }, { id: 'tahrik', l: 'Haksız tahrik indirimi', y: 18, s: 'Yıllarca süren şiddet' }, { id: 'mesru', l: 'Meşru müdafaa', rtext: 'Beraat (meşru müdafaa)', dtext: 'meşru müdafaa sınırları içinde kaldığından BERAATİNE', s: 'Ceza verilmez' }],
        ok: (S, id) => S.var === 'saldiri' ? id === 'mesru' : id === 'tahrik', why: (S, id) => S.var === 'saldiri' ? 'saldırı karşısında meşru müdafaa vardı' : id === 'agm' ? 'belgeli şiddet haksız tahrik indirimini zorunlu kılıyordu' : 'maktul uyurken saldırı yoktu; meşru müdafaa olamaz' }
    ] }
  ],
  resolve(S, sel) {
    const J = countsJudge(S, this.cblocks(S), sel), v = sel.sevgi.olum;
    const reasons = judge(S, { legal: J.legal, vic: J.legal ? 14 : v === 'agm' ? -14 : -4, kam: v !== 'agm' }).slice(1);
    const P = { agm: { head: 'Sevgi Tan\'a ağırlaştırılmış müebbet', sub: 'Adliye önünde gözyaşı: “Devlet korumadı, mahkeme cezalandırdı”' }, tahrik: { head: 'Sevgi Tan\'a 18 yıl', sub: 'Mahkeme yıllarca süren şiddeti “haksız tahrik” saydı' }, mesru: { head: 'Sevgi Tan\'a beraat', sub: 'Mahkeme: “Meşru müdafaa.” Sevgi Tan 94 gün sonra kızına kavuştu' } }[v];
    const react = v === 'mesru' ? [['@sfx', 'murmur'], ['ic', 'Mor fularlı kadınlar ayağa kalkıyor. Kayhan Tan kapıyı çarpıp çıkıyor.']] : [['@sfx', 'murmur'], ['ic', 'Sevgi gözlerini kapatıyor. Arka sıralardan biri “Utanın!” diye bağırıyor; mübaşir susturamıyor.']];
    const epi = S.var === 'saldiri' ? (v === 'mesru' ? 'Sevgi bir kadın dayanışma derneğinde gönüllü oldu. Kızı hukuk fakültesine girdi.' : 'Sevgi\'nin cezası Yargıtay\'da bozuldu; ama iki yıl geçmişti.') : (v === 'tahrik' ? 'Sevgi cezaevinde okuma-yazma kursu veriyor. Kızı her hafta geliyor.' : v === 'mesru' ? 'Beraat kararı Yargıtay\'da bozuldu; yeniden yargılamada haksız tahrik indirimiyle mahkûm oldu.' : 'Ceza bozuldu; yeniden yargılamada haksız tahrik indirimi uygulandı.');
    return { label: { agm: 'Ağırlaştırılmış müebbet', tahrik: 'Haksız tahrik, 18 yıl', mesru: 'Beraat (meşru müdafaa)' }[v], legal: J.legal, ist: J.ist, sicil: J.sicil, reasons, paper: Object.assign({ kick: 'Adliye', body: 'Eşini öldürmekle yargılanan Sevgi Tan hakkında karar açıklandı.\nKarar, salonun iki yanında bambaşka karşılandı.', photo: 'sevgi', expr: v === 'mesru' ? 'happy' : 'grief' }, P), react, epi, flag: { mesruV: v } };
  }
});

/* ---------- 3. Bodrum Katı: a locked door, a fifteen-year-old ---------- */
CASES.push({
  id: 'atolye', title: 'Bodrum Katı', no: '2026/298', crime: 'Bilinçli taksirle öldürme, taksirle yaralama',
  defs: ['recai', 'necati'], def: 'recai', lawyer: 'murat', cmp: 'gulizar', detained: false, audience: .8, tone: 'noon', time: 4, clock: 570, seed: 58,
  vars: ['patron', 'usta'],
  info: [['Sanık 1', 'Recai Sönmez, atölye sahibi'], ['Sanık 2', 'Necati Koru, ustabaşı'], ['Ölen', 'Yasin Demir, 15'], ['Yaralı', '4 işçi']],
  summary: 'Kayıt dışı bir tekstil atölyesinde çıkan yangında 15 yaşındaki Yasin Demir hayatını kaybetti, dört işçi yaralandı. Bodrum katındaki tek yangın çıkışı zincirle kilitliydi. Patron “kilidi ustabaşı taktı” diyor, ustabaşı “patron emretti” diyor.',
  tags: [['kamuoyu', 'Çocuk işçi'], ['delil', 'İtfaiye raporu bekleniyor']],
  ev: 58, ev2: 58,
  truth: v => v === 'patron' ? 'Kilidi Recai Sönmez taktırdı: “Mallar çalınıyor, kapı kilitli kalacak.” Necati itiraz etti ama zinciri o taktı.' : 'Recai çıkış kapısını kilitletmemişti. Necati, işçiler sigara molasına kaçmasın diye kapıyı kendi kararıyla zincirledi.',
  intro: [
    ['katip', '2026/298 esas. Sanıklar Recai Sönmez ve Necati Koru, müdafii Av. Murat Tekin hazır. Ölen Yasin Demir\'in annesi Gülizar Demir katılan sıfatıyla hazır.'],
    ['ic', 'Gülizar Hanım\'ın elinde bir okul fotoğrafı. Yasin, sekizinci sınıf, bir kupa tutuyor.'],
    ['savci', 'On beş yaşında bir çocuğu bodrumda çalıştıran ve kapıyı kilitleyen sanıklar, ölümü öngörmüş ve kabullenmiştir.'],
    ['murat', 'Bir kaza, Sayın Başkan. Acı bir kaza. Kimse kimseyi öldürmek istemedi.']
  ],
  actions: [
    { id: 'recai', icon: 'speak', label: 'Sanığı dinle', sub: 'Recai Sönmez', stand: 'recai',
      lines: [['recai', 'Yirmi yıldır bu işi yaparım. O kapıyı ben kilitletmedim; Necati\'nin işiydi.', { e: 'stern' }], ['recai', 'Çocuğu da annesi yalvardı diye aldım. İyilik yaptım, başıma iş açtım.']],
      qs: [
        { q: 'Atölye neden kayıt dışıydı?', lines: [['recai', 'Kayıt olursan batarsın Başkanım. Vergiyle, sigortayla... Herkes böyle çalışıyor.']], note: 'Atölye kayıt dışı; işçilerin sigortası yok.' }
      ] },
    { id: 'necati', icon: 'speak', label: 'Sanığı dinle', sub: 'Necati Koru, ustabaşı', stand: 'necati',
      lines: [['necati', 'Zinciri ben taktım, inkâr etmiyorum.', { e: 'scared' }], ['necati', 'Ama...']],
      qs: [
        { q: 'Kimin emriyle taktın?', lines: S => S.var === 'patron' ? [['necati', 'Recai Abi\'nin. “Kumaş çalınıyor, kapı kilitli kalacak” dedi. İtiraz ettim, “İşine bak” dedi.', { e: 'sad' }]] : [['necati', '...Kendim. Çocuklar sigaraya kaçıyordu, iş yetişmiyordu. Recai Abi bilmiyordu.', { e: 'grief' }]], note: S => S.var === 'patron' ? 'Necati: Zinciri patronun emriyle taktım.' : 'Necati: Zinciri kendi kararımla taktım, patron bilmiyordu.', ev: S => S.var === 'patron' ? 10 : -12, ev2: S => S.var === 'patron' ? -8 : 10 }
      ] },
    { id: 'gulizar', icon: 'witness', label: 'Katılanı dinle', sub: 'Gülizar Demir', stand: 'gulizar',
      lines: [['gulizar', 'Okulu bırakmasın istedim. Ama babası yok, ev kirası var. “Anne, yazın çalışırım, eylülde dönerim” dedi.', { e: 'grief' }], ['gulizar', 'Eylül geldi. Yasin dönmedi.']] },
    { id: 'isci', icon: 'witness', label: 'Yaralı işçinin ifadesi', sub: 'Dosyadaki beyan', exhibit: S => ({ t: 'doc', title: 'TANIK İFADESİ · YARALI İŞÇİ H.K.', sub: 'Hastane, olaydan 2 gün sonra', lines: ['Duman gelince hepimiz arka kapıya koştuk. Zincirliydi.', S.var === 'patron' ? 'Recai Bey bir hafta önce “bu kapı açılmayacak” diye bağırmıştı, hepimiz duyduk.' : 'Necati Usta “sigaraya çıkan olursa maaşını keserim” deyip kapıyı zincirlemişti. Recai Bey o hafta atölyeye hiç gelmedi.', 'Yasin en arkadaydı. Ön merdivene ulaşamadı.'], hl: [1] }),
      lines: [['ic', 'Zincirli bir kapı ve en arkada kalan bir çocuk.']], note: S => S.var === 'patron' ? 'Yaralı işçi: Patron “bu kapı açılmayacak” demiş.' : 'Yaralı işçi: Zinciri usta kendi kararıyla takmış, patron o hafta yokmuş.', ev: S => S.var === 'patron' ? 6 : -6, ev2: S => S.var === 'patron' ? -4 : 6 }
  ],
  events: {
    2: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Sanayi odası bu dosyayı yakından izliyor.', 'Bir kazadan bütün sektör cezalandırılmasın.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Sanayi çevreleri: hafif ceza', up: 6, down: 8, reply: r, okT: 'Sanayi odası memnun.', badT: 'Sanayi odası “piyasayı korkuttu” diye yazdı.' }); A.press('kamuoyu', { label: 'Kamuoyu: Yasin için adalet', up: 10, down: 12, okT: 'Sosyal medyada #YasinİçinAdalet etiketi teşekkür ediyor.', badT: '“On beş yaşındaki çocuğun hayatı bu kadar ucuz mu?”' }); }
  },
  celse2: {
    why: 'İtfaiye raporu ve patronun mesajları', wait: 'İtfaiye raporu ve telefon kayıtları gelecek. Zinciri kim istedi, belli olacak.', istText: 'Ara karar: İtfaiye raporu ve telefon kayıtları istendi. Dava ertelendi.',
    paper: { kick: 'Adliye', head: 'Yasin davası ertelendi', sub: 'Mahkeme zincirin kimin emriyle takıldığını araştırıyor', body: 'Bodrum katındaki yangında 15 yaşındaki Yasin Demir\'in ölümüne ilişkin dava ertelendi.\nGülizar Demir: “Bekleriz. Yasin de bekledi.”', photo: 'gulizar', expr: 'grief' },
    time: 2,
    intro: [['katip', '2026/298 esas, ikinci celse. İtfaiye raporu ve sanıkların mesaj kayıtları dosyada, Başkanım.']],
    actions: [
      { id: 'mesaj', icon: 'phone', label: 'Mesaj kayıtlarını incele', sub: 'Recai ↔ Necati', exhibit: S => S.var === 'patron' ? { t: 'chat', title: 'Recai Abi', msgs: [['in', 'Arka kapıya zincir tak. Kumaş gidiyor.', '18:02'], ['out', 'Abi yangın kapısı orası, olmaz', '18:05'], ['in', 'İşine bak Necati. Kilitli kalacak.', '18:06']] } : { t: 'chat', title: 'Recai Abi', msgs: [['in', 'Bu hafta yokum, memlekette cenaze var. Atölye sende.', '09:02'], ['out', 'Tamam abi. Çocuklar sigaraya kaçıyor, bir önlem alacağım', '09:10'], ['in', 'Sen bilirsin. Yangın kapısına dokunma ama.', '09:11']] },
        lines: S => S.var === 'patron' ? [['ic', '“İşine bak Necati. Kilitli kalacak.” Emir açık.']] : [['ic', '“Yangın kapısına dokunma ama.” Recai uyarmış. Necati dinlememiş.']], note: S => S.var === 'patron' ? 'Mesajlar: Zincir emri Recai\'den.' : 'Mesajlar: Recai yoktu, “yangın kapısına dokunma” demiş; zincir Necati\'nin kararı.', ev: S => S.var === 'patron' ? 16 : -16, ev2: S => S.var === 'patron' ? -10 : 16 },
      { id: 'itfaiye', icon: 'doc', label: 'İtfaiye raporunu incele', sub: 'Yangının nedeni', exhibit: { t: 'doc', title: 'İTFAİYE DAİRESİ · RAPOR', sub: 'Yangın nedeni ve tahliye', lines: ['Yangın, kaçak elektrik tesisatındaki kısa devreden çıkmıştır.', 'Tek acil çıkış zincir ve asma kilitle kapatılmıştır.', 'Kapı açık olsaydı tüm çalışanların 40 saniyede tahliyesi mümkündü.'], hl: [2] },
        lines: [['ic', 'Kırk saniye.']], note: 'İtfaiye: Kapı açık olsaydı herkes 40 saniyede çıkabilirdi.' }
    ]
  },
  closing: [
    ['savci', 'Kilitli bir kapının arkasında ne olacağını herkes bilir. Sanıklar da biliyordu.'],
    ['murat', 'Bir trajedi. Ama kast yok. Taksir varsa da basit taksir.'],
    ['gulizar', 'Ben ceza bilmem. Bir daha hiçbir annenin kapısı çalınmasın.', { e: 'grief' }]
  ],
  cblocks: S => {
    const opts = [{ id: 'bil', l: 'Bilinçli taksir', y: 6, s: 'Ölümü öngördü' }, { id: 'tak', l: 'Basit taksir', y: 4 }, { id: 'ber', l: 'Beraat' }];
    const yar = [{ id: 'mahk', l: 'Mahkûmiyet', y: 1 }, { id: 'ber', l: 'Beraat' }];
    const right = who => (who === 'recai') === (S.var === 'patron') ? 'bil' : 'tak';
    return [
      { key: 'recai', counts: [
        { id: 'olum', t: 'Taksirle öldürme', law: 'CK 85 · 22/3', ev: S => S.ev, opts, ok: (S, id) => id === right('recai'), why: (S, id) => id === 'ber' ? 'kayıt dışı bodrumda çocuk çalıştırma kusuru açıktı' : right('recai') === 'bil' ? 'zinciri o emretti; bilinçli taksir' : 'zinciri o istemedi; basit taksir' },
        { id: 'yar', t: 'Taksirle yaralama', law: 'CK 89', n: 4, opts: yar, ok: (S, id) => id === 'mahk', why: () => 'dört işçinin yarası belgeli' }] },
      { key: 'necati', counts: [
        { id: 'olum', t: 'Taksirle öldürme', law: 'CK 85 · 22/3', ev: S => S.ev2, opts, ok: (S, id) => id === right('necati'), why: (S, id) => id === 'ber' ? 'zinciri kendi eliyle taktı' : right('necati') === 'bil' ? 'zinciri kendi kararıyla taktı; bilinçli taksir' : 'emirle hareket etti; basit taksir' },
        { id: 'yar', t: 'Taksirle yaralama', law: 'CK 89', n: 4, opts: yar, ok: (S, id) => id === 'mahk', why: () => 'dört işçinin yarası belgeli' }] }
    ];
  },
  resolve(S, sel) {
    const J = countsJudge(S, this.cblocks(S), sel);
    const reasons = judge(S, { legal: J.legal, vic: J.legal ? 12 : -6, kam: J.conv >= 3, dev: J.conv < 3 }).slice(1);
    const paper = { kick: 'Adliye', head: J.conv >= 3 ? 'Yasin davasında karar' : 'Yasin davasında tepki çeken karar', sub: `Atölye sahibi: ${J.defs.recai.str}. Ustabaşı: ${J.defs.necati.str}.`, body: 'Kayıt dışı atölyedeki yangında 15 yaşındaki Yasin Demir\'in ölümüne ilişkin davada karar açıklandı.\nGülizar Demir, oğlunun okul fotoğrafını adliyenin merdivenlerine bıraktı.', photo: 'gulizar', expr: 'grief' };
    const react = [['@sfx', 'murmur'], ['ic', 'Gülizar Hanım fotoğrafı göğsüne bastırıyor. Kimseye bakmıyor.']];
    const epi = 'Boğazkent\'te bodrum atölyelerine denetim başladı; üç hafta sürdü. Yasin\'in okulu, kütüphanesine onun adını verdi.';
    return { label: `Recai: ${J.defs.recai.str} · Necati: ${J.defs.necati.str}`, legal: J.legal, ist: J.ist, sicil: J.sicil, reasons, paper, react, epi, flag: { atolyeV: 1 } };
  }
});

Object.assign(TEASER, {
  cete: { head: 'Sahte savcılar hâkim karşısında', sub: '23 emekliyi “savcıyım” diyerek dolandıran çete ve 19 yaşındaki kurye yargılanıyor.' },
  mesru: { head: 'Sevgi Tan davası', sub: 'Yıllarca şiddet gördüğü eşini öldüren kadın hâkim karşısında. Adliye önünde kadınlar nöbette.' },
  atolye: { head: 'Bodrum katı davası', sub: '15 yaşındaki Yasin\'in öldüğü atölye yangınında patron ve ustabaşı yargılanıyor.' }
});
