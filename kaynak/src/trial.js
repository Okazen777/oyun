/* ---------- the Çark trial: only for those who brought it to court ---------- */
Object.assign(CH, {
  batuhan: { name: 'Batuhan Varol', role: 'Sanık · Cumhurbaşkanının oğlu, 38', expr: 'smug', p: { skin: SK.light, hair: { s: 'slick', c: '#3a2a1e' }, beard: 'stubble', jaw: 'square', outfit: { t: 'suit', c: '#101318', s: '#f4f1ea', tie: '#2a1a30' }, extra: ['earpiece'] } },
  nevzat: { name: 'Nevzat Oral', role: 'Sanık · eski Bayındırlık Bakanı', expr: 'stern', p: { skin: SK.tan, hair: { s: 'balding', c: HC.white }, beard: 'mustache', beardC: HC.white, glasses: 'rect', age: 3, jaw: 'round', fat: 1, outfit: { t: 'suit', c: '#262a33', s: '#ffffff', tie: '#4a1a1a' } } },
  cahit: { name: 'Cahit Tunalı', role: 'Sanık · eski İçişleri Bakanı', expr: 'stern', p: { skin: SK.light, hair: { s: 'side', c: HC.gray }, glasses: 'thin', age: 2, jaw: 'narrow', outfit: { t: 'suit', c: '#1a1d24', s: '#f1f1f1', tie: '#1a2a4a' } } },
  selim: { name: 'Selim Erbil', role: 'Sanık · Erbil Holding', expr: 'smug', p: { skin: SK.light, hair: { s: 'side', c: HC.salt }, age: 2, jaw: 'square', outfit: { t: 'suit', c: '#1e2128', s: '#f0ece4', tie: '#6a5a1a' }, extra: ['chain'] } }
});
CH.saray = { name: 'Gizli numara', role: 'Başkent', av: '☎' };
CONTACT.saray = { name: 'Gizli numara', sub: 'Başkent', av: '☎', col: '#2a2a33' };
CONTACT.selcuk = { name: 'Selçuk', sub: 'Kurul', av: 'S', col: '#2a4a7a' };
CONTACT.necmi = { name: 'Necmi Turan', sub: 'Lale', av: 'N', col: '#4a1424' };

function trialDefs() {
  const bil = (G.truth && G.truth.bil) || 'selcuk';
  const keys = ['batuhan', 'nevzat', 'cahit', 'selim', 'haldun', 'cevdet', 'necmi', 'tarik'];
  if (bil !== 'tarik') keys.push(bil);
  return keys;
}
function trialEvInit() {
  if (G.cark) return G.cark;
  const f = G.flags, base = 38 + Math.min(12, clueCount()) * 2, lale = f.clueLale || f.cark3 || f.cemTip5;
  const ev = {};
  trialDefs().forEach(k => ev[k] = base);
  if (lale) ['batuhan', 'selim', 'haldun', 'cevdet'].forEach(k => ev[k] += 10);
  if (f.karahan1) ev.cevdet += 8;
  if (f.cark1 || f.cark2) ev.tarik += 8;
  if (G.casinoVisits) ev.necmi += 10;
  if (f.hint) ev[(G.truth && G.truth.bil) || 'selcuk'] += 12;
  if (f.muratZarf && ev.murat != null) ev.murat += 6;
  G.cark = { ev, h1: null };
  return G.cark;
}
const bump = (o, label) => { for (const k in o) if (G.cark.ev[k] != null) G.cark.ev[k] = clamp(G.cark.ev[k] + o[k], 0, 100); toast(label || 'Deliller güçlendi', 'scale', 'ag'); };

/* day 11: the first hearing */
CASES.push({
  id: 'cark1', title: 'Çark', no: '2027/100', crime: 'Suç örgütü, rüşvet, karapara aklama, ihaleye fesat',
  def: 'batuhan', lawyer: 'murat', cmp: null, detained: true, audience: 1, tone: 'morning', time: 5, clock: 570, seed: 99, noRet: true, trial: 1,
  skip: g => g.finaleDone && !g.carkTrial,
  info: [['Sanıklar', '9 kişi'], ['Başta', 'Batuhan Varol, Cumhurbaşkanının oğlu'], ['Ayrıca', 'İki eski bakan, üç aile, Necmi Turan'], ['İddianame', '3.900 sayfa']],
  summary: 'Lale\'ye yapılan şafak operasyonunun ardından hazırlanan iddianameye göre Boğazkent\'in büyük ihalelerinin rüşvet parası, Lale\'nin alt katındaki kumarhanede aklanarak yurt dışına çıkarıldı. Paranın en büyük alıcısı, Cumhurbaşkanı Tahsin Varol\'un oğlu Batuhan Varol. İki eski bakan, ihaleleri ve baskınları yönetmekle suçlanıyor.',
  tags: [['devlet', 'Rejimin kalbi'], ['kamuoyu', 'Ülke nefesini tuttu'], ['aile', 'Tehdit'], ['delil', 'Senin topladıkların']],
  ev: 60,
  truth: 'Çark gerçekti. Kimin ne kadar suçlu olduğunu ise yalnızca senin topladığın deliller söyleyebilirdi.',
  intro: [
    ['katip', '2027/100 esas. Dokuz sanık, on dokuz avukat. Salona sığmadılar, Başkanım; yan salona ekran kurduk.', { e: 'scared' }],
    ['ic', 'Batuhan Varol ön sırada. Takım elbisesi ütülü, kulağında bir kulaklık. Sanık değil, misafir gibi oturuyor.'],
    ['ic', 'Arka sırada Necmi Turan. Haftalar önce sana fiş uzatan adam, şimdi gözlerini yerden kaldırmıyor.'],
    ['savci', 'Bu salonda yargılanan, bir şehrin ihaleleri değil; bir ülkenin vicdanıdır. Delillerimiz dosyadadır.'],
    ['murat', 'Müvekkillerim adına söylüyorum: Bu dava siyasidir. Ve bu mahkeme, sanıklardan biriyle kumar masasında oturmuş bir hâkimin mahkemesidir.', { e: 'smug' }]
  ],
  pre: async (A, S) => {
    trialEvInit();
    await A.lines([['ic', 'Dosya sana geldi. Çünkü kimse almak istemedi. Ya da çünkü biri almanı istedi.']]);
    if (G.casinoVisits || G.flags.bribes) await A.lines([['ic', 'Murat Tekin\'in sözleri salonda asılı kalıyor. Ellerin temiz değil; herkes bunu biliyor. Ama dosya senin.']]);
  },
  actions: [
    { id: 'batuhan', icon: 'speak', label: 'Sanığı dinle', sub: 'Batuhan Varol', stand: 'batuhan',
      lines: [['batuhan', 'Ben bir iş insanıyım, Sayın Başkan. Lale Eğlence\'de hissem vardı, evet; Boğazkent\'in en iyi kulübüydü.', { e: 'smug' }], ['batuhan', 'Alt katta ne döndüğünü bilmem. Babamın adını kirletmek isteyenler bu davayı kurdu.']],
      qs: [
        { q: '146 ayrı transferin hepsinde imzanız var. Ne için?', lines: [['batuhan', 'Danışmanlık hizmetleri. Avukatlarım açıklar.', { e: 'stern' }], ['ic', 'Danışmanlık. Yüz kırk altı kez. Hep gece yarısı, hep aynı Lale hesabından.']], run2: async () => bump({ batuhan: 6 }, 'Batuhan\'ın imzaları dosyada') , note: 'Batuhan, 146 transferi “danışmanlık” diye açıklıyor.' },
        { q: 'Babanız bu davadan haberdar mı?', lines: [['batuhan', 'Babam devletin başı. Her şeyden haberdardır.', { e: 'smug' }], ['ic', 'Bir tehdit değil. Daha kötüsü: bir hatırlatma.']], note: 'Batuhan: “Babam her şeyden haberdardır.”' }
      ] },
    { id: 'necmi', icon: 'witness', label: 'Necmi Turan konuşmak istiyor', sub: 'Etkin pişmanlık talebi', stand: 'necmi',
      lines: [['necmi', 'Konuşacağım, Sayın Başkan. Hepsini. Çark\'ın her dişlisini.', { e: 'scared' }], ['necmi', 'Para ihalelerden gelirdi. Karahan\'dan, Erbil\'den, Sezer\'den. Bakanlar ihaleyi verirdi, Batuhan Bey payını alırdı. Ben masayı çevirirdim.']],
      qs: [
        { q: 'Batuhan Varol Lale\'ye hiç geldi mi?', lines: [['necmi', 'Her ayın son cuması. Üst kat, köşe masa. Kayıtlar kasada; savcılık aldı.']], run2: async () => bump({ batuhan: 14, nevzat: 6, cahit: 6, necmi: 20 }, 'Necmi\'nin itirafı: Çark çözülüyor'), note: 'Necmi: Batuhan her ay Lale\'ye gelirdi; kayıtlar kasada.' },
        { q: 'Baskınları kim sızdırdı?', lines: [['necmi', 'Tarık Bey haber verirdi. Ama emir Bakan\'dan gelirdi; Cahit Bey\'den.'], ['@stand', 'cahit', 'shock'], ['ic', 'Eski İçişleri Bakanı ilk kez yerinden kıpırdıyor.'], ['@stand', 'necmi']], run2: async () => bump({ cahit: 14, tarik: 10, necmi: 10 }, 'Necmi baskınları anlattı'), note: 'Necmi: Baskınları Tarık sızdırırdı, emir Cahit Tunalı\'dan gelirdi.' }
      ] },
    { id: 'zeynep', icon: 'wave', label: 'Zeynep\'in ses kaydını dinlet', sub: 'Komiser Bulut ile görüşme', cond: () => G.flags.zeynepKayit, exhibit: { t: 'wave', name: 'ZEYNEP_KAYIT_03', dur: '01:52' },
      lines: [['ic', 'Hoparlörden Tarık Bulut\'un sesi: “Takvimi ver, kardeşinin dosyası çözülür. Lale\'deki dostlarımız minnettar olur.”'], ['@sfx', 'murmur'], ['ic', 'Tarık başını öne eğiyor. Cahit Tunalı avukatına bir şey fısıldıyor.']],
      run: async (A) => { showExhibit({ t: 'wave', name: 'ZEYNEP_KAYIT_03', dur: '01:52' }); await A.lines([['ic', 'Hoparlörden Tarık Bulut\'un sesi: “Takvimi ver, kardeşinin dosyası çözülür. Lale\'deki dostlarımız minnettar olur.”'], ['@sfx', 'murmur'], ['ic', 'Tarık başını öne eğiyor. Cahit Tunalı avukatına bir şey fısıldıyor.']]); hideExhibit(); bump({ tarik: 18, cahit: 8 }, 'Ses kaydı: Bulut ve Lale'); A.note('Zeynep\'in kaydı: Bulut, Lale\'deki dostlar için takvim istiyor.'); } },
    { id: 'cem', icon: 'doc', label: 'Cem\'in belgelerini incele', sub: 'İhale yazışmaları', cond: () => G.flags.belgelerV !== 'mahk',
      run: async (A) => { showExhibit({ t: 'doc', title: 'BAYINDIRLIK BAKANLIĞI · İÇ YAZIŞMA', sub: 'Cem Arslan\'ın arşivinden', lines: ['“Dereboyu ve Sahil Yolu ihaleleri Karahan Yapı\'ya verilecektir. Bakan Bey\'in talimatıdır.”', '“Yüzde 12 pay, bilinen hesaba.”', 'Paraf: N.O.'], hl: [0, 1], stamp: 'GİZLİ' }); await A.lines([['ic', 'N.O. Nevzat Oral. Köprü çöktüğünde ilk taziye mesajını yayımlayan bakan.'], ['@stand', 'nevzat', 'stern'], ['nevzat', 'Bu parafı ben atmadım.'], ['ic', 'Grafoloji raporu aksini söylüyor.'], ['@stand', 'batuhan']]); hideExhibit(); bump({ nevzat: 18, cevdet: 12 }, 'Belgeler: Bakan ve Karahan'); A.note('Cem\'in belgeleri: Nevzat Oral\'ın paraflı talimatı, yüzde 12 pay.'); } },
    { id: 'hat', icon: 'phone', label: 'Bilinmeyen numaranın kayıtları', sub: 'Ön ödemeli hat', cond: () => G.flags.hint,
      run: async (A) => { const b = (G.truth && G.truth.bil) || 'selcuk'; showExhibit({ t: 'doc', title: 'HAT KAYITLARI · ÖN ÖDEMELİ', sub: 'Baz istasyonu eşleşmesi', lines: ['Hat, haftalar boyunca hâkimlere, savcılara ve tanıklara 214 mesaj göndermiştir.', `Hat her gece aynı baz istasyonunda: ${b === 'selcuk' ? 'Kurul lojmanları' : b === 'murat' ? 'Adliye karşısı, avukatlık bürosu' : 'Emniyet Müdürlüğü'}.`, `Eşleşen kişisel hat: ${CH[b].name}.`], hl: [2] }); await A.lines([['ic', `${CH[b].name}. Sana “rica” eden ses.`]]); hideExhibit(); bump({ [b]: 20 }, 'Bilinmeyen numara eşleşti'); A.note(`Hat kayıtları: Bilinmeyen numara ${CH[b].name}.`); } },
    { id: 'msak', icon: 'doc', label: 'Para izi raporunu incele', sub: 'Lale Eğlence hesapları',
      run: async (A) => { showExhibit({ t: 'doc', title: 'MALİ SUÇLARI ARAŞTIRMA KURULU · ÇARK RAPORU', sub: 'Lale Eğlence Ltd. 2023–2026', lines: ['Kumarhane kasasına “kazanç” olarak giren 3,1 milyar ₺, ihale hak edişleriyle aynı günlere denk gelmektedir.', 'Paranın 1,8 milyar ₺\'si 146 transferle yurt dışına çıkarılmıştır. Transferlerin tamamında Batuhan Varol\'un imzası vardır.', 'Erbil, Sezer ve Karahan şirketleri, Lale\'ye “kayıp” göstererek para yatırmıştır.'], hl: [1, 2], stamp: 'MSAK' }); await A.lines([['ic', 'Ruletin kazanç dediği şey, köprünün çeliğinden çalınan paraydı.']]); hideExhibit(); bump({ batuhan: 8, selim: 10, haldun: 10, cevdet: 6, necmi: 6 }, 'Para izi: Lale\'nin kasası'); A.note('Para izi: Rulet “kazançları” ihale hak edişleriyle aynı günler; 146 transferde Batuhan\'ın imzası.'); } }
  ],
  events: {
    1: async A => { const r = await A.phone({ from: 'saray', msgs: ['Sayın Başkan. Size bir şey söylemiyoruz.', 'Sadece bir hatırlatma: Ada\'nın okulu yeni yılda özel bir okula nakledilebilir. Ya da hiçbir okula.'], replies: [{ label: 'Bu bir tehdit mi?', v: 'q', fx: { aile: -3 } }, { label: 'Yanıt verme', v: 'none' }] }); A.press('devlet', { label: 'Saray: Batuhan için beraat', up: 30, down: 30, reply: r === 'none' ? 'none' : 'law', okT: 'Saray memnun. Kurul\'dan tebrik telefonu.', badT: 'Saray bu kararı bir savaş ilanı saydı.' }); },
    2: async A => { await A.lines([['katip', 'Başkanım... Dışarıda iki kalabalık var. Biri “Hesap verecekler”, öteki “Cumhurbaşkanımıza dokunmayın”. Polis arada.', { e: 'scared' }], ['@sfx', 'murmur']]); A.press('kamuoyu', { label: 'Kamuoyu: ikiye bölünmüş, ama izliyor', up: 18, down: 14, okT: 'Meydanlar kararını alkışladı.', badT: '“Dokunulmazlar yine kazandı.”' }); await A.phone({ from: 'deniz', msgs: ['Okulun önünde sabahtan beri siyah bir araç var.', 'Ada\'yı erken aldım. Ne olur dikkat et.'], replies: [{ label: 'Kapıyı kilitleyin. Akşam geliyorum.', v: 'ok', fx: { aile: 2 } }, { label: 'Polisi arayın.', v: 'p' }] }); }
  },
  closing: [
    ['savci', 'Bugün yalnızca tutukluluğu konuşacağız. Batuhan Varol\'un kaçma şüphesi açıktır; yurt dışında 1,8 milyar ₺\'si var.'],
    ['murat', 'Müvekkilim Cumhurbaşkanının oğludur. Nereye kaçacak? Tahliyesini talep ederim.'],
    ['batuhan', 'Sayın Başkan, ikimiz de biliyoruz ki bu dava sizin kariyerinizden uzun sürecek.', { e: 'smug' }]
  ],
  verdicts: S => [
    { id: 'tutuk', label: 'Batuhan Varol tutuklansın', sub: 'Kaçma şüphesi: yurt dışında 1,8 milyar ₺', decree: 'Sanık Batuhan Varol\'un kaçma şüphesi bulunduğundan TUTUKLANMASINA, diğer sanıkların tutukluluk hâllerinin devamına,' },
    { id: 'adli', label: 'Adli kontrol', sub: 'Yurt dışı yasağı, pasaporta el koyma', decree: 'Sanık Batuhan Varol hakkında yurt dışına çıkış yasağı ve pasaportuna el konulması şeklinde ADLİ KONTROL TEDBİRİ uygulanmasına,' },
    { id: 'tahliye', label: 'Tutuksuz yargılansın', sub: 'Cumhurbaşkanının oğlu kaçmaz', decree: 'Sanık Batuhan Varol\'un TUTUKSUZ YARGILANMASINA,' }
  ],
  resolve(S, v) {
    G.cark.h1 = v;
    const extra = v === 'tutuk' ? [{ k: 'devlet', d: -12, t: 'Saray\'dan tek kelimelik bir açıklama: “Göreceğiz.”' }, { k: 'kamuoyu', d: 10, t: 'Cumhurbaşkanının oğlu cezaevi aracında. Bunu ilk kez görüyorlar.' }] : v === 'tahliye' ? [{ k: 'kamuoyu', d: -10, t: '“Yine dokunamadılar.”' }] : [{ k: 'kamuoyu', d: 2, t: 'Orta yol: Pasaportu masanda.' }];
    const reasons = judge(S, { legal: true, vic: { tutuk: 6, adli: 4, tahliye: -6 }[v], dev: v === 'tahliye', kam: v === 'tutuk', extra }).slice(1);
    const P = {
      tutuk: { kick: 'Çark davası', head: 'Cumhurbaşkanının oğlu tutuklandı', sub: 'Batuhan Varol cezaevine götürüldü. Saray: “Göreceğiz”', body: 'Çark davasının ilk duruşmasında mahkeme, Batuhan Varol\'un tutuklanmasına karar verdi.\nAdliye önündeki iki kalabalık gece yarısına kadar dağılmadı.', photo: 'batuhan', expr: 'shock' },
      adli: { kick: 'Çark davası', head: 'Batuhan Varol\'a yurt dışı yasağı', sub: 'Mahkeme pasaporta el koydu; tutuklama talebi reddedildi', body: 'Çark davasının ilk duruşmasında Batuhan Varol hakkında adli kontrol kararı verildi.\nKarar duruşması perşembe günü.', photo: 'batuhan', expr: 'stern' },
      tahliye: { kick: 'Çark davası', head: 'Batuhan Varol tutuksuz yargılanacak', sub: 'Sanık adliyeden kendi aracıyla ayrıldı', body: 'Mahkeme, savcılığın tutuklama talebini reddetti.\nKarar duruşması perşembe günü. Muhalefet: “Uçak hazır mı?”', photo: 'batuhan', expr: 'smug' }
    };
    const react = v === 'tutuk' ? [['@stand', 'batuhan', 'shock'], ['@sfx', 'murmur'], ['ic', 'Batuhan kulaklığını çıkarıp avukatına uzatıyor. İlk kez bir şey söyleyecek gibi oluyor; söylemiyor.']] : [['@stand', 'batuhan', 'smug'], ['ic', 'Batuhan ceketini ilikleyip kalkıyor. Kapıdan çıkarken sana hafifçe başıyla selam veriyor.']];
    return { label: { tutuk: 'Batuhan tutuklandı', adli: 'Adli kontrol', tahliye: 'Tutuksuz yargılama' }[v], legal: null, ist: { cls: 'mid', text: 'Ara karar. Karar duruşması iki gün sonra.' }, sicil: 0, reasons, paper: P[v], react, epi: '', flag: { cark1V: v } };
  }
});

/* day 12: the verdict */
function trialBlocks() {
  const E = G.cark ? G.cark.ev : {};
  const C = (id, t, law, n, y, m, mod) => ({ id, t, law, n, ev: () => clamp((E[cur] || 50) + (mod || 0), 0, 100), opts: [{ id: 'mahk', l: 'Mahkûmiyet', y, m }, { id: 'ber', l: 'Beraat' }] });
  let cur = '';
  const make = (key, list) => { cur = key; const counts = list.map(a => { const c = C(...a); const k = key; c.ev = () => clamp((E[k] || 50) + (a[6] || 0), 0, 100); return c; }); return { key, counts }; };
  const out = [
    make('batuhan', [['orgut', 'Suç örgütü kurma ve yönetme', 'CK 220/1', 1, 8, 0, 0], ['aklama', 'Suçtan kaynaklanan malvarlığını aklama', 'CK 282 · her transfer ayrı suç', 146, 5, 0, 0], ['rusvet', 'Rüşvet alma', 'CK 252', 31, 8, 0, -4], ['fesat', 'İhaleye fesat karıştırma', 'CK 235', 17, 5, 0, -6]]),
    make('nevzat', [['rusvet', 'Rüşvet alma', 'CK 252', 24, 8, 0, 0], ['fesat', 'İhaleye fesat karıştırma', 'CK 235', 17, 5, 0, 2], ['kotuye', 'Görevi kötüye kullanma', 'CK 257', 17, 1, 6, 4]]),
    make('cahit', [['gizlilik', 'Soruşturmanın gizliliğini ihlal', 'CK 285 · her baskın ayrı', 14, 2, 0, 0], ['rusvet', 'Rüşvet alma', 'CK 252', 9, 8, 0, -4], ['orgut', 'Örgüte yardım', 'CK 220/7', 1, 5, 0, 0]]),
    make('selim', [['aklama', 'Malvarlığını aklama', 'CK 282', 52, 5, 0, 0], ['rusvet', 'Rüşvet verme', 'CK 252', 8, 6, 0, -2]]),
    make('haldun', [['aklama', 'Malvarlığını aklama', 'CK 282', 40, 5, 0, 0], ['rusvet', 'Rüşvet verme', 'CK 252', 6, 6, 0, -2]]),
    make('cevdet', [['rusvet', 'Rüşvet verme', 'CK 252', 31, 6, 0, 0], ['fesat', 'İhaleye fesat karıştırma', 'CK 235', 17, 5, 0, 2]]),
    make('necmi', [['orgut', 'Suç örgütü yönetme', 'CK 220/1', 1, 6, 0, 0], ['aklama', 'Malvarlığını aklama', 'CK 282', 146, 5, 0, 0], ['kumar', 'Kumar için yer sağlama', 'CK 228', 1, 3, 0, 10]]),
    make('tarik', [['gizlilik', 'Soruşturmanın gizliliğini ihlal', 'CK 285', 14, 2, 0, 0], ['rusvet', 'Rüşvet alma', 'CK 252', 20, 8, 0, -2], ['tehdit', 'Tehdit (Zeynep Kaya)', 'CK 106', 1, 2, 0, 6]])
  ];
  const b = (G.truth && G.truth.bil) || 'selcuk';
  if (b !== 'tarik') out.push(make(b, [['orgut', 'Örgüt üyeliği', 'CK 220/2', 1, 5, 0, 0], ['tehdit', 'Tehdit (hâkim ve tanıklara)', 'CK 106 · her mesaj ayrı', 214, 1, 6, 4], ['nufuz', 'Nüfuz ticareti', 'CK 255', 12, 3, 0, -4]]));
  else { const t = out.find(x => x.key === 'tarik'); t.counts.push(make('tarik', [['tehdit2', 'Tehdit (hâkim ve tanıklara)', 'CK 106 · her mesaj ayrı', 214, 1, 6, 4]]).counts[0]); }
  return out;
}
CASES.push({
  id: 'cark2', title: 'Çark: Karar', no: '2027/100', crime: 'Suç örgütü, rüşvet, karapara aklama, ihaleye fesat',
  def: 'batuhan', lawyer: 'murat', cmp: null, detained: true, audience: 1, tone: 'evening', time: 3, clock: 600, seed: 98, noRet: true, trial: 1,
  skip: g => g.finaleDone && !g.carkTrial,
  info: [['Sanıklar', '9 kişi'], ['Bugün', 'Karar'], ['Ayrı suç sayısı', 'Yüzlerce'], ['Talep', 'Binlerce yıl']],
  summary: 'Karar duruşması. Savcılık her transfer, her rüşvet, her ihale için ayrı ceza istiyor. Taleplerin toplamı binlerce yıl. Her suçta delilin ne kadar güçlü olduğu, haftalardır topladığın iplere bağlı.',
  tags: [['devlet', 'Saray izliyor'], ['kamuoyu', 'Ülke izliyor'], ['delil', 'Her suç ayrı']],
  ev: 60,
  truth: 'Çark gerçekti. Kimin ne kadar suçlu olduğunu ise yalnızca senin topladığın deliller söyleyebilirdi.',
  intro: S => [
    ['katip', '2027/100 esas, karar duruşması. Bütün sanıklar hazır. Başkanım... iyi misiniz?', { e: 'scared' }],
    ['ic', G.flags.batuhanFirari ? 'Batuhan Varol\'un sandalyesi boş. Avukatı “sağlık sorunu” diyor. Pasaport kayıtları ise dün gece bir özel uçak diyor.' : 'Batuhan Varol yerinde. Bu kez kulaklığı yok.'],
    ['ic', 'Masanda bir zarf. İçinde Ada\'nın okul fotoğrafı. Arkasında tek kelime: “Düşün.”'],
    ['savci', 'Her suç ayrı bir hayat, ayrı bir köprü, ayrı bir çalınmış emekli maaşıdır. Her biri için ayrı ceza talep ediyorum.']
  ],
  pre: async () => { trialEvInit(); if (G.cark.h1 === 'tahliye') G.flags.batuhanFirari = Math.random() < .5 ? 1 : 0; },
  actions: [
    { id: 'son_murat', icon: 'speak', label: 'Savunmanın son sözü', sub: 'Av. Murat Tekin', stand: 'murat', lines: [['murat', 'Bu dava bir intikam davasıdır, Sayın Başkan. Ama intikam kararları kalıcı olmaz. Yargıtay\'da, Anayasa Mahkemesi\'nde, bir sonraki seçimde... bozulur.', { e: 'smug' }], ['ic', 'Bozulur. Delil zayıfsa. Bu yüzden her suçta delile bakacaksın; öfkeye değil.']] },
    { id: 'son_necmi', icon: 'witness', label: 'Necmi\'nin son sözü', sub: 'Etkin pişmanlık', stand: 'necmi', lines: [['necmi', 'Ben masayı çevirdim. Ama masayı kuran ben değildim. Ne ceza verirseniz razıyım.', { e: 'sad' }]] },
    { id: 'son_aile', icon: 'witness', label: 'Köprü ailelerini dinle', sub: 'Ahmet Kurt', stand: 'ahmet', lines: [['ahmet', 'Kızımın düştüğü köprünün çeliği bu masada kumar parası oldu. Başka bir şey istemiyorum. Sadece bunu yazın.', { e: 'grief' }]] }
  ],
  events: {
    1: async A => { await A.phone({ from: 'selcuk', msgs: ['Son kez dost olarak yazıyorum.', 'Batuhan\'a beraat ver, gerisini istediğin gibi yap. Kimse bakanları sevmez zaten.'], replies: [{ label: 'Delil neyse o.', v: 'law' }, { label: 'Yanıt verme', v: 'none' }] }); }
  },
  closing: [
    ['savci', 'Talebimiz dosyadadır. Takdir yüce mahkemenizindir.'],
    ['batuhan', 'Ne yazarsanız yazın, Sayın Başkan. Babam bir imzayla hepsini siler.', { e: 'smug' }],
    ['ic', 'Belki. Ama imzayı ilk atan sen olacaksın.']
  ],
  cblocks: S => trialBlocks(),
  resolve(S, sel) {
    const cb = trialBlocks(), J = countsJudge(S, cb, sel), bt = J.defs.batuhan, convB = bt.total.y > 0 || bt.total.m > 0;
    const grand = Object.values(J.defs).reduce((a, d) => addSent(a, d.total, 1), { y: 0, m: 0, agm: 0, mu: 0 });
    const strongB = (G.cark.ev.batuhan || 0) >= 60;
    G.trialEnd = !convB ? 'dokunulmaz' : (strongB && bt.bad === 0) ? 'tarihi' : 'bozma';
    const reasons = judge(S, { legal: J.legal, vic: (J.legal ? 18 : J.partial ? 4 : -10) + (convB ? 4 : -8), dev: !convB, kam: convB, extra: convB ? [{ k: 'devlet', d: -20, t: 'Saray: “Bu kararın hesabını soracağız.”' }] : [{ k: 'devlet', d: 10, t: 'Saray\'dan bir teşekkür: Adın terfi listesinde.' }] }).slice(1);
    const paper = convB ? { kick: 'Çark davası', head: `Batuhan Varol\'a ${bt.total.y.toLocaleString('tr-TR')} yıl`, sub: `Dokuz sanığa toplam ${sentStr(grand)} hapis`, body: `Çark davasında karar açıklandı. Cumhurbaşkanının oğlu Batuhan Varol ${bt.str} hapis cezasına çarptırıldı. Eski bakanlar Nevzat Oral ve Cahit Tunalı da ağır cezalar aldı.\nKarar okunurken salonda kimse kıpırdamadı. Saray\'dan açıklama gelmedi.`, photo: 'batuhan', expr: 'shock' }
      : { kick: 'Çark davası', head: 'Batuhan Varol\'a beraat', sub: `Diğer sanıklara toplam ${sentStr(grand)}`, body: 'Çark davasında mahkeme, Cumhurbaşkanının oğlu hakkında beraat kararı verdi. Bakanlar ve aileler ise ağır cezalar aldı.\nMuhalefet: “Dişliler içeride, çark dışarıda.”', photo: 'batuhan', expr: 'smug' };
    const react = convB ? [['@stand', 'batuhan', 'shock'], ['@sfx', 'murmur'], ['ic', 'Batuhan Varol ayağa kalkıyor, bir şey söylemek istiyor. Sesi çıkmıyor.'], ['ahmet', 'Ece... Yazdılar kızım. Yazdılar.', { e: 'grief' }]] : [['@stand', 'batuhan', 'smug'], ['ic', 'Batuhan ceketini ilikliyor. Arka sırada Ahmet Kurt kızının fotoğrafını yavaşça cebine koyuyor.']];
    const epi = { tarihi: 'Karar Yargıtay\'da onandı. Batuhan Varol\'un cezası infaz sınırıyla 40 yıla indi; yine de ilk kez bir “dokunulmaz” cezaevine girdi.', bozma: 'Yargıtay, Batuhan Varol\'un cezasını “delil yetersizliği” gerekçesiyle bozdu. Diğer sanıkların cezaları onandı.', dokunulmaz: 'Batuhan Varol, karardan bir ay sonra bir vakıf başkanı olarak televizyondaydı.' }[G.trialEnd];
    return { label: `Toplam: ${sentStr(grand)}`, legal: J.legal, ist: J.ist, sicil: J.sicil, reasons, paper, react, epi, flag: { cark2V: G.trialEnd } };
  }
});
Object.assign(TEASER, {
  cark1: { head: 'Çark davası başlıyor', sub: 'Cumhurbaşkanının oğlu, iki eski bakan ve şehrin büyük aileleri hâkim karşısında.' },
  cark2: { head: 'Çark davasında karar günü', sub: 'Savcılık binlerce yıl hapis istiyor. Ülke nefesini tuttu.' }
});
Object.assign(ENDINGS, {
  trial_tarihi: { t: 'Tarihi Karar', k: 'Çark kırıldı, karar ayakta', x: 'Kararın Yargıtay\'da onandığı gün, adliyenin önünde kimse slogan atmadı. İnsanlar sadece bekledi, sonra dağıldı; sanki bir şeye inanmayı yeniden öğreniyorlardı. Bir hafta sonra kararnameyle uzak bir ilçeye atandın. Valizine cübbeni koyarken Ada sordu: “Kötüleri yendin mi?” “Bu sefer,” dedin.' },
  trial_bozma: { t: 'Bozma', k: 'Öfke yetmedi', x: 'Batuhan Varol\'a verdiğin ceza Yargıtay\'da bozuldu: “Delil yetersizliği.” Haklıydılar; sen de biliyordun. Bakanlar ve aileler içeride kaldı, ama asıl isim bir ay sonra tahliye edildi. Murat Tekin bir televizyon programında senin adını andı: “Öfkeyle karar veren hâkim.”' },
  trial_dokunulmaz: { t: 'Dokunulmaz', k: 'Çarkın merkezine dokunmadın', x: 'Bakanlar, aileler, Necmi... Hepsi ceza aldı. Batuhan Varol ise beraat etti. Saray\'dan bir teşekkür mektubu geldi; çekmecene koydun, hiç açmadın. Köprü aileleri adliyenin önünde dokuz karanfil bıraktı. Birini senin kapına.' }
});
