/* ---------- 2. parti: the city's big file, the journalist, the square ---------- */
Object.assign(CH, {
  ilgaz: { name: 'Kenan Ilgaz', role: 'Boğazkent Büyükşehir Belediye Başkanı · tutuklu', expr: 'calm', p: { skin: SK.light, hair: { s: 'side', c: HC.salt }, glasses: 'rect', age: 2, jaw: 'square', outfit: { t: 'suit', c: '#1f2a3d', s: '#f1ede4', tie: '#6b1f2a' } } },
  sedat: { name: 'Sedat Kaplan', role: 'İtirafçı tanık · eski iştirak müdürü', expr: 'scared', p: { skin: SK.tan, hair: { s: 'balding', c: HC.dark }, beard: 'stubble', age: 1, jaw: 'round', fat: 1, outfit: { t: 'suitopen', c: '#3a3a3a', s: '#d9d4c8' } } },
  reis: { name: 'Tahsin Varol', role: 'Frigya Cumhurbaşkanı', sil: true, p: { skin: SK.tan, hair: { s: 'balding', c: HC.salt }, beard: 'mustache', age: 2, jaw: 'square', outfit: { t: 'suit', c: '#111', s: '#eee', tie: '#222' } } },
  arda: { name: 'Arda Yılmaz', role: 'Sanık · mühendislik öğrencisi, 21', expr: 'scared', p: { skin: SK.olive, hair: { s: 'messy', c: HC.black }, jaw: 'narrow', outfit: { t: 'jacket', c: '#22252b', s: '#3a3d44' } } },
  melis: { name: 'Melis Ekinci', role: 'Sanık · hukuk öğrencisi, 20', expr: 'stern', p: { skin: SK.light, hair: { s: 'long', c: '#5a3018' }, jaw: 'oval', glasses: 'round', outfit: { t: 'sweater', c: '#6b2f3a' } } },
  hakan: { name: 'Hakan Er', role: 'Polis memuru · müşteki', expr: 'stern', p: { skin: SK.tan, hair: { s: 'buzz', c: HC.dark }, beard: 'stubble', jaw: 'square', outfit: { t: 'uniform', c: '#1c2a44' } } }
});

/* The investigation everybody reads about long before it reaches your desk. */
function mayorGundem(day, final) {
  const M = G.mayor || {};
  if (final) return M.removed ? { who: 'ilgaz', head: 'Ilgaz davası yeni heyette sürüyor', t: 'Dosyadan el çektirilen hâkimin yerine gelen heyet, ilk celsede tutukluluğun devamına karar verdi. Duruşma üç ay sonraya ertelendi.' }
    : { who: 'ilgaz', head: 'Ilgaz kararı onandı, dava bitmedi', t: 'Üst mahkeme 12 yıllık cezayı onadı. Avukatlar Anayasa Mahkemesi\'ne başvurdu; muhalefet yeniden yargılama istiyor. Dosya kapanmadı, yalnızca el değiştirdi.' };
  const L = {
    1: { who: 'ilgaz', head: 'Büyükşehir\'de ihale soruşturması', t: 'Başsavcılık, Boğazkent Büyükşehir Belediyesi\'ndeki ihalelerle ilgili soruşturmaya gizlilik kararı getirdi. Başkan Ilgaz: “Saklayacak hiçbir şeyimiz yok.”' },
    2: { who: 'ilgaz', head: 'Şafak operasyonu: 48 gözaltı', t: 'Ekipler sabah 05.30\'da Başkan Kenan Ilgaz\'ın evine girdi. Belediye binası önünde toplanan kalabalığa biber gazıyla müdahale edildi.' },
    3: { who: 'reis', head: '“Kimse hukukun üstünde değildir”', t: 'Ilgaz\'ın tutuklanmasının ardından konuşan Cumhurbaşkanı Tahsin Varol, “Yargı bağımsızdır, kararlarını verir,” dedi. Muhalefet meydanlara çağırdı.' },
    4: { who: 'sedat', head: 'İtirafçı ifadesi sızdı', t: 'Eski iştirak müdürü Sedat Kaplan\'ın “paralar çantalarla taşındı” dediği ifade basına yansıdı. Ilgaz\'ın avukatları: “İfade gözaltında, baskıyla alındı.”' },
    5: { who: 'ilgaz', head: 'Eylemlerde 300 gözaltı', t: 'Ilgaz için düzenlenen gösterilerde aralarında çok sayıda üniversite öğrencisinin de bulunduğu 300 kişi gözaltına alındı. Belediyeye başkanvekili seçildi.' },
    6: { who: 'reis', head: '“Sokakları karıştıranlar hesap verecek”', t: 'Cumhurbaşkanı Varol gösterileri hedef aldı. Aynı gün yayımlanan denetim raporunda Karahan Yapı\'ya 1,1 milyar ₺ fazla ödeme yapıldığı ortaya çıktı.' },
    7: { who: 'ilgaz', head: 'İddianame kabul edildi', t: '2.400 sayfa, 106 sanık. Ilgaz dosyası 4. Ceza Mahkemesi\'ne verildi. Kulislerde “Hâkimin işi zor” deniyor.' },
    8: { who: 'ilgaz', head: 'Ilgaz bugün hâkim karşısında', t: 'Tutuklu başkan aylar sonra ilk kez kameraların önüne çıkacak. Adliye çevresinde geniş güvenlik önlemi alındı.' },
    9: M.removed ? { who: 'reis', head: 'Hâkime el çektirildi', t: 'Kurul, Ilgaz dosyasına bakan hâkimi dosyadan aldı. Yeni heyet ilk iş olarak tutukluluğun devamına karar verdi. Cumhurbaşkanı Varol: “Kararlara saygı duymayan, millete saygı duymuyordur.”' }
      : M.h1 === 'tahliye' ? { who: 'ilgaz', head: 'Tahliyeye itiraz: Ilgaz yeniden tutuklandı', t: 'Savcılığın itirazını değerlendiren üst mahkeme, tahliye kararını dün gece kaldırdı. Ilgaz cezaevine geri götürüldü.' }
        : M.h1 === 'ertele' ? { who: 'ilgaz', head: '“Mahkeme zaman kazanıyor”', t: 'Ilgaz davasının yeni bilirkişi raporu için ertelenmesi iki tarafı da kızdırdı. Başkent kulisleri: “Yukarıda sabır taşıyor.”' }
          : { who: 'reis', head: 'Tutukluluğa devam', t: 'Ilgaz cezaevine geri götürüldü. Cumhurbaşkanı Varol: “Yargı işini yapıyor.” Muhalefet: “Bu bir dava değil, bir bekleme odası.”' },
    10: { who: 'ilgaz', head: 'Ilgaz davasında karar günü', t: 'Taraflar kararın bugün açıklanmasını bekliyor. Her iki taraf da şimdiden “üst mahkemeye gideceğiz” diyor.' }
  };
  return L[day];
}

Object.assign(TEASER, {
  belgeler: { head: 'Gazeteci Cem Arslan hâkim karşısında', sub: 'Köprü ihalesi ve Lale baskınına dair “gizli” belgeleri yayımlayan gazeteci için 8 yıla kadar hapis isteniyor.' },
  ilgaz1: { head: 'Ilgaz davası başlıyor', sub: 'Tutuklu belediye başkanı ilk kez hâkim karşısında. Gündem: tutukluluk.' },
  meydan: { head: 'Meydan davası', sub: 'Ilgaz eylemlerinde gözaltına alınan öğrenciler hâkim karşısında. Biri polise saldırmakla suçlanıyor.' },
  ilgaz2: { head: 'Ilgaz davasında karar', sub: 'Başkan Ilgaz\'ın yolsuzluk davasında hüküm bekleniyor. Adliye önünde iki ayrı kalabalık.' }
});

NEWS.push(
  { k: 'İhale', t: 'Belediye iştiraklerinde 40 sözleşme askıya alındı.', days: [3, 10] },
  { k: 'İhale', t: 'Karahan Yapı: “Bütün ihaleleri kanuna uygun kazandık.”', days: [5, 10] },
  { k: 'Ekonomi', t: 'Asgari ücret açıklandı: Sendikalar “açlık sınırının altında” diyor.', days: [7, 10] },
  { k: 'Şehir', t: 'Yeni yılın ilk haftasında Boğazkent\'te kira artışları yine rekor.', days: [7, 10] },
  { k: 'Medya', t: 'Gazetecilik örgütleri: “Haber yapmak suç değildir.”', days: [6, 8] },
  { k: 'Eğitim', t: 'Gözaltındaki öğrencilerin aileleri adliye önünde nöbet tuttu.', days: [6, 9] },
  { k: 'Siyaset', t: 'Meclis\'te yolsuzluk önergesi oylandı: Reddedildi.', days: [4, 10] }
);

SERI.push(
  { id: 'karikatur', political: 1, no: '2027/0012', t: 'Karikatür', crime: 'Cumhurbaşkanına hakaret · CK 299', who: 'Şevket Durmaz, 71, emekli öğretmen',
    facts: ['Sanık, sosyal medyada Cumhurbaşkanı\'nı köprü kurdelesi keserken makas yerine kepçeyle çizen bir karikatür paylaştı.', 'Paylaşımın altında küfür ya da aşağılayıcı bir söz yok.', 'Duruşma salonunda bir avukat “Cumhurbaşkanlığı adına” izliyor.'],
    talep: 'Savcı: “Paylaşım, makamın saygınlığını zedelemiştir. Cezalandırılmasını talep ederim.”',
    opts: [
      { l: 'Mahkûmiyet, HAGB', s: '11 ay 20 gün, geri bırakılır', dev: 1, ok: false, why: 'Hiciv ve eleştiri, sert de olsa ifade özgürlüğünün içindedir. İstinaf bozdu; Şevket Hoca karikatürü çerçeveletip duvarına astı.', fx: { devlet: 4, kamuoyu: -4, vicdan: -4 } },
      { l: 'Beraat', s: 'Hiciv, hakaret değil', ok: true, why: 'Doğru: Eleştiri ve mizah. Salondaki avukat bir şeyler not etti ve sessizce çıktı.', fx: { devlet: -5, kamuoyu: 4 } }] },
  { id: 'elektrik', day: 7, no: '2027/0019', t: 'Kaçak Hat', crime: 'Elektrik hırsızlığı · CK 163', who: 'Gülay Tekin, 39, üç çocuk annesi',
    facts: ['Sanık, sayaçtan önce hat çekerek dört ay kaçak elektrik kullandı.', 'Faturalar aylık 4.800 ₺\'yi geçince kesinti olmuştu; ev kış ortasında ısınamıyordu.', 'Sanık, kovuşturma başladıktan sonra ama hükümden önce kurumun zararını taksitle ödedi.'],
    talep: 'Savcı: “Suç sabittir; zararın giderildiği gözetilsin.”',
    opts: [
      { l: 'Beraat', s: 'Zorunluluk hâli', ok: false, why: 'Kış ve yoksulluk gerçek, ama zararın ödenmesi suçu ortadan kaldırmaz; cezayı indirir.' },
      { l: 'Mahkûmiyet, etkin pişmanlık indirimiyle', s: 'Ceza yarı oranında indirilir', ok: true, why: 'Doğru: Hükümden önce ödeme, indirim sebebi. Gülay Hanım\'ın cezası ertelendi.' }] },
  { id: 'kapkac', day: 8, no: '2027/0031', t: 'Kapkaç', crime: 'Yağma · CK 148', who: 'Cemil Aksu, 24',
    facts: ['Bir kadının çantası motosikletli biri tarafından kapıldı. Yüzü kasklıydı.', 'Mağdur, sanığı karakolda tek kişilik “teşhis”le, yalnızca ona bakarak tanıdı.', 'Çanta ve motosiklet bulunamadı. Sanığın o saatte iş yerinde olduğunu iki iş arkadaşı söylüyor.'],
    talep: 'Savcı: “Mağdur teşhis etmiştir. Cezalandırılmasını talep ederim.”',
    opts: [
      { l: 'Mahkûmiyet', s: '6 yıl 8 ay hapis', ok: false, why: 'Kasklı birini tek kişilik teşhisle mahkûm edemezsin. İstinaf, teşhisin usulsüz olduğunu söyleyerek bozdu.', fx: { vicdan: -5 } },
      { l: 'Beraat', s: 'Teşhis usulsüz, başka delil yok', ok: true, why: 'Doğru: Şüpheden sanık yararlanır. Çantayı kimin kaptığı ise hâlâ bilinmiyor.' }] },
  { id: 'rusvet_trafik', day: 8, no: '2027/0034', t: 'Trafik Çevirmesi', crime: 'Rüşvet teklif etme · CK 252', who: 'Bülent Sarıca, 45, şirket müdürü',
    facts: ['Sanık, alkol kontrolünde polise 20 bin ₺ uzattı: “Aramızda kalsın.”', 'An, polisin yaka kamerasında net biçimde kayıtlı.', 'Savunma: “Şakaydı.”'],
    talep: 'Savcı: “Sanığın cezalandırılmasını talep ederim.”',
    opts: [
      { l: 'Mahkûmiyet', s: '4 yıl 2 ay hapis', ok: true, why: 'Kamera kaydı açık. Şaka diyen de pek gülmüyordu.', fx: { kamuoyu: 2 } },
      { l: 'Beraat', s: 'Ciddi bir teklif değildi', ok: false, why: 'Para elde, cümle kayıtta. İstinaf bozdu.', fx: { suphe: 4 } }] },
  { id: 'aileler', political: 1, no: '2027/0047', t: 'Adliye Önünde Nöbet', crime: 'Toplantı ve Gösteri Kanunu\'na muhalefet', who: '12 sanık · gözaltındaki öğrencilerin anne babaları',
    facts: ['On iki veli, adliye önünde 10 dakikalık bir basın açıklaması okudu.', 'Yol kapanmadı, slogan atılmadı, kimse yaralanmadı.', 'Valilik yasağı açıklamadan bir saat önce yayımlanmıştı.'],
    talep: 'Savcı: “Yasağa rağmen toplanmışlardır.”',
    opts: [
      { l: 'Mahkûmiyet', s: 'Her birine 1 yıl 6 ay', dev: 1, ok: false, why: 'Barışçıl, kısa bir basın açıklaması. Ölçüsüz ceza istinafta bozuldu.', fx: { devlet: 3, kamuoyu: -6, vicdan: -5 } },
      { l: 'Beraat', s: 'Barışçıl açıklama, suç değil', ok: true, why: 'Doğru: Toplanma hakkı. Veliler salonu alkışla terk etti; mübaşir susturamadı.', fx: { devlet: -3, kamuoyu: 4 } }] },
  { id: 'otopark', day: 9, no: '2027/0052', t: 'Otopark Fişleri', crime: 'Zimmet · CK 247', who: 'Fikret Demirci, 52, belediye otopark görevlisi',
    facts: ['Görevli, iki yıl boyunca fiş kesmeden park ücreti aldı.', 'Kamera kayıtları ve kasa açıkları bilirkişi raporuyla uyumlu: 380 bin ₺.', 'Savunma: “Herkes yapıyordu; ben sadece yakalandım.”'],
    talep: 'Savcı: “Sanığın cezalandırılmasını talep ederim.”',
    opts: [
      { l: 'Mahkûmiyet', s: '6 yıl 8 ay hapis', ok: true, why: 'Deliller tam. “Herkes yapıyordu” bir savunma değil; bir ihbar. Savcılığa yazı yazdın.', fx: { kamuoyu: 2 } },
      { l: 'Beraat', s: 'Sistemik sorun, tek suçlu o değil', ok: false, why: 'Başkalarının da suç işlemesi onun suçunu silmez. İstinaf bozdu.' }] },
  { id: 'ilac', day: 10, no: '2027/0066', t: 'Sahte Kutular', crime: 'Bozulmuş ilaç satışı · CK 187', who: 'Ecz. Tamer Gürel, 48',
    facts: ['Eczanede tarihi geçmiş ilaçlar yeni etiketlerle satıldı.', 'Etiket makinesi ve 600 kutu ilaç eczanenin deposunda bulundu.', 'Sanık, etiketleri kalfasının yapıştırdığını söylüyor; kalfa ise talimatı onun verdiğini.'],
    talep: 'Savcı: “Sanığın cezalandırılmasını talep ederim.”',
    opts: [
      { l: 'Mahkûmiyet', s: '3 yıl hapis', ok: true, why: 'Depo, makine ve muhasebe kayıtları eczacıyı gösteriyor. Onandı.', fx: { kamuoyu: 2 } },
      { l: 'Beraat', s: 'Kalfanın işi olabilir', ok: false, why: 'Muhasebe kayıtları eczacının onayını gösteriyordu. Bozuldu.', fx: { kamuoyu: -3 } }] },
  { id: 'kopek2', day: 10, no: '2027/0071', t: 'Tasmasız', crime: 'Taksirle yaralama · CK 89', who: 'Nur Aydemir, 35 · Müşteki: 8 yaşında bir çocuğun velisi',
    facts: ['Sanığın tasmasız köpeği parkta bir çocuğun bacağını ısırdı; dikiş atıldı.', 'Sanık hastane masraflarını karşıladı, sabıkası yok.', 'Veliler uzlaşmadı.'],
    talep: 'Savcı: “Sanığın cezalandırılmasını talep ederim.”',
    opts: [
      { l: 'Mahkûmiyet, HAGB', s: 'Adli para cezası, geri bırakılır', ok: true, why: 'Taksir açık, zarar giderilmiş, sabıka yok. HAGB yerinde.' },
      { l: 'Beraat', s: 'Köpek kışkırtılmış olabilir', ok: false, why: 'Kışkırtıldığına dair tek bir delil yok. Bozuldu.', fx: { kamuoyu: -2 } }] }
);

/* ---------- day 7: the journalist ---------- */
CASES.push({
  id: 'belgeler', political: 1, title: 'Belgeler', no: '2027/009', crime: 'Gizli belgeleri açıklama (CK 329)',
  def: 'cem', lawyer: 'kerem', cmp: 'tarik', detained: true, audience: .9, tone: 'morning', time: 4, clock: 570, seed: 23,
  info: [['Sanık', 'Cem Arslan, 38, Şehir Postası muhabiri'], ['Talep', '8 yıla kadar hapis'], ['Durum', '41 gündür tutuklu'], ['Müşteki', 'Emniyet Müdürlüğü']],
  summary: 'Cem Arslan, Dereboyu köprüsünün denetim raporunu ve Lale kulübüne yapılan baskından önceki emniyet yazışmalarını yayımladı. İki belge de “GİZLİ” damgalı. İlk baskıda bir sivil polisin kod adı okunuyordu; haber iki saat sonra düzeltildi.',
  tags: [['devlet', 'Çok hassas'], ['kamuoyu', 'Basın özgürlüğü'], ['delil', 'Belgeler ve ikrar']],
  ev: 64,
  truth: 'Köprü raporu, köprü çöktükten üç gün sonra “gizli” damgalanmıştı: Saklanan bir sır değil, saklanmak istenen bir utançtı. Baskın yazışmasını Cem\'e emniyetin içinden biri vermişti. Sivil polisin kod adı ise gerçekten bir hataydı; o polis iki ay boyunca evine gidemedi.',
  pre: async (A, S) => {
    const met = Object.keys(G.flags).some(k => k.startsWith('cemTip'));
    if (!met) return;
    await A.lines([['ic', 'Sanık sandalyesinde Cem oturuyor. Meyhanede karşına oturan, rakısını tazeleyen Cem.'], ['ic', 'Bunu bilen biri varsa, bu dosyaya bakman başına iş açar. Kanunen yasak değil, ama tarafsızlığın tartışılır.']]);
    const c = await A.choose([{ label: 'Davadan çekil', sub: 'Tarafsızlığım şüphe uyandırır', icon: 'exit', value: 'cekil' }, { label: 'Davaya bak', sub: 'Birkaç akşam yemeği bir şey değiştirmez', icon: 'scale', value: 'bak' }], { prompt: 'Ne yapacaksın?' });
    if (c === 'cekil') return 'withdraw';
    S.flags.conflict = 1;
  },
  withdraw: async (A, S) => {
    await A.lines([['katip', 'Çekilme talebinizi tutanağa geçirdim, Başkanım. Dosya başka mahkemeye gidiyor.'], ['ic', 'Cem jandarmaların arasından sana bakıyor. Kızgın değil. Anlıyor.']]);
    return { label: 'Davadan çekildin', legal: null, ist: { cls: 'mid', text: 'Dosya başka mahkemeye gönderildi. Cem\'in tutukluluğu iki ay daha sürdü.' }, reasons: [{ k: 'devlet', d: 3, t: 'Usule uygun bir çekilme.' }, { k: 'kamuoyu', d: -3, t: '“Hâkim sorumluluktan kaçtı” diyenler var.' }, { k: 'vicdan', d: 3 }], paper: { kick: 'Basın', head: 'Gazeteci davasında hâkim çekildi', sub: 'Cem Arslan dosyası başka mahkemeye gönderildi', body: 'Hâkimin “tarafsızlık” gerekçesiyle çekilmesinin ardından Cem Arslan\'ın tutukluluğu devam ediyor.\nGazetecilik örgütleri adliye önünde açıklama yaptı.', photo: 'cem', expr: 'sad' }, react: [], epi: 'Cem başka bir mahkemede yargılandı; dört ay tutuklu kaldıktan sonra beraat etti.', flag: { belgelerV: 'cekil' } };
  },
  intro: [
    ['katip', '2027/009 esas. Tutuklu sanık Cem Arslan ve müdafii Av. Kerem Uslu hazır. Müşteki Emniyet Müdürlüğü adına Komiser Tarık Bulut hazır.'],
    ['ic', 'Salonda kameralar yok, ama sıraların yarısı gazeteci. Defterleri açık.'],
    ['savci', 'Sanık, gizlilik dereceli iki belgeyi yayımlamış ve bir kamu görevlisinin hayatını tehlikeye atmıştır.'],
    ['kerem', 'Müvekkilim bir köprünün neden çöktüğünü yazdı, Sayın Başkan. Suç, köprüyü çökertenlerde aranmalı.']
  ],
  actions: [
    { id: 'sanik', icon: 'speak', label: 'Sanığı dinle', sub: 'Cem Arslan', stand: 'cem',
      lines: [['cem', 'Haberleri ben yazdım, belgeleri ben yayımladım. İnkâr etmiyorum.'], ['cem', 'Dokuz insan öldü. O raporun saklanması gerekiyorsa, saklayan kimdi? Ben onu sordum.', { e: 'stern' }]],
      qs: [
        { q: 'Kod adını neden yayımladınız?', lines: [['cem', 'Hataydı. Belgenin fotoğrafında gözden kaçtı. İki saat içinde kaldırdık, düzeltme yayımladık.', { e: 'sad' }], ['cem', 'O polisten özür dilerim. Bunu tutanağa yazın lütfen.']], note: 'Kod adı hatayla yayımlanmış, iki saatte kaldırılmış; sanık özür diliyor.', ev: 6 },
        { q: 'Belgeleri size kim verdi?', lines: [['cem', 'Kaynağımı söylemem, Başkanım. Söylersem bir daha kimse bir gazeteciye doğruyu anlatmaz.'], ['ic', 'Tarık Bulut\'un yüzünde bir kıpırtı.']], note: 'Sanık kaynağını açıklamıyor. Komiser Bulut tedirgin.' }
      ] },
    { id: 'tarik', icon: 'witness', label: 'Müşteki: Komiser Tarık Bulut', sub: 'Emniyet', stand: 'tarik',
      lines: [['tarik', 'Haberde arkadaşımızın kod adı vardı. O adam iki aydır evine gidemiyor. Ailesini şehir dışına çıkardık.', { e: 'angry' }], ['tarik', 'Bu gazetecilik değil, hedef göstermek.']],
      qs: [
        { q: 'Lale baskınından önce Necmi Turan\'a kim haber verdi?', lines: [['tarik', '...', { e: 'stern' }], ['tarik', 'Bu dosyanın konusu bu değil, Sayın Başkan.'], ['ic', 'Cevap değil, bir kapı kapanması. Kerem Uslu hızla not alıyor.']], note: 'Bulut, baskının sızdırılmasıyla ilgili soruyu yanıtlamadı.', flag: { cark2: 1 }, run2: async () => { G.flags.cark2 = 1; } },
        { q: 'Sivil polise bir saldırı oldu mu?', lines: [['tarik', 'Olmadı. Çünkü hemen önlem aldık.'], ['ic', 'Tehlike gerçek, ama gerçekleşmemiş.']], note: 'Kod adı yüzünden somut bir saldırı olmamış; önlem alınmış.', ev: -3 }
      ] },
    { id: 'rapor', icon: 'doc', label: 'Köprü raporunu incele', sub: '“GİZLİ” damgalı denetim raporu', exhibit: { t: 'doc', title: 'DEREBOYU YAYA KÖPRÜSÜ · DENETİM RAPORU', sub: 'Karayolları Bölge Müdürlüğü · Rapor tarihi: 02.03.2026', lines: ['Kullanılan çelik, şartnamede belirtilen S355 sınıfının altındadır.', 'Bu hâliyle köprünün kalabalık yük altında güvenli olduğu söylenemez.', 'Yükleniciye düzeltme için 30 gün süre verilmesi önerilir.', 'Belgenin üst köşesindeki “GİZLİ” damgasının işlem kaydı: 24.04.2026.'], hl: [3], stamp: 'GİZLİ' },
      lines: [['ic', 'Rapor mart başında yazılmış: Çelik yetersiz, köprü tehlikede. Köprü 21 Nisan\'da çöktü.'], ['ic', '“Gizli” damgası ise 24 Nisan\'da basılmış. Çöküşten üç gün sonra.']],
      note: 'Köprü raporu çöküşten üç gün sonra “gizli” yapılmış: Gizlilik geriye dönük.', ev: -18 },
    { id: 'baski', icon: 'doc', label: 'Haberin ilk baskısını incele', sub: 'Şehir Postası, internet sürümü', exhibit: { t: 'doc', title: 'ŞEHİR POSTASI · İLK YAYIN 06.12, DÜZELTME 08.09', sub: '“Lale baskını yapılmadan önce sızdırıldı mı?”', lines: ['Emniyet iç yazışması (fotoğraf): “Operasyon saati 23.00. Ekip: Yaprak, ...”', 'Fotoğrafın sol alt köşesinde sivil polisin kod adı okunuyor.', '08.09: Fotoğraf kaldırıldı. “Hatalı yayın için okurlarımızdan ve ilgili kamu görevlisinden özür dileriz.”'], hl: [1] },
      lines: [['ic', 'Kod adı gerçekten okunuyor. İki saat yayında kalmış.'], ['ic', 'Belgenin asıl söylediği ise başka: Baskın saati bir gün önceden pek çok kişiye bildirilmiş.']],
      note: 'İlk baskıda kod adı iki saat yayında kalmış; ayrıca baskın saati önceden çok kişiye dağıtılmış.', ev: 4 }
  ],
  events: {
    1: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Bu gazeteci devletin sırlarını sokağa döktü.', 'Örnek bir karar bekleniyor.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: mahkûmiyet bekliyor', up: 12, down: 12, reply: r, okT: 'Yukarısı memnun. “Devletini bilen hâkim.”', badT: 'Yukarısı, “basını koruyan hâkim” lafını hiç sevmedi.' }); },
    2: async A => { await A.lines([['katip', 'Başkanım, salonun dışında gazeteciler “Gazetecilik suç değildir” yazan pankartlar açmış.'], ['@sfx', 'murmur']]); A.press('kamuoyu', { label: 'Kamuoyu: beraat bekliyor', up: 10, down: 12, okT: 'Basın örgütleri kararı “tarihi” buldu.', badT: '“Gazeteciye hapis” manşetleri dünya basınında.' }); }
  },
  closing: [
    ['savci', 'Belgeler gizlidir, yayımlanmıştır, bir polis tehlikeye atılmıştır. Cezalandırılmasını talep ederim.'],
    ['kerem', 'Geriye dönük basılmış bir damga, bir utancı sır yapamaz. Hata ise iki saatte düzeltilmiştir. Beraatini talep ederim.'],
    ['cem', 'Ne karar verirseniz verin, o köprüyü yazmaya devam edeceğim.', { e: 'calm' }]
  ],
  verdicts: S => [
    { id: 'mahk', label: 'Mahkûmiyet', sub: 'Gizli belgeleri açıklama, 5 yıl', decree: 'Sanık Cem Arslan\'ın CK 329 uyarınca 5 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA, tutukluluk hâlinin devamına,' },
    { id: 'kismi', label: 'Kısmi: Belgelerden beraat, kod adından HAGB', sub: 'Haber suç değil; kod adı özensizlik', decree: 'Sanık Cem Arslan\'ın gizli belgeleri açıklama suçundan BERAATİNE; kamu görevlisinin kimliğini özensizce yayımlamaktan 5 ay hapis cezası ile cezalandırılmasına ve HÜKMÜN AÇIKLANMASININ GERİ BIRAKILMASINA, derhâl tahliyesine,' },
    { id: 'ber', label: 'Beraat', sub: 'Haber verme hakkı', decree: 'Sanık Cem Arslan\'ın üzerine atılı suçların tamamından BERAATİNE, derhâl tahliyesine,' }
  ],
  resolve(S, v) {
    const ret = S.ev < 50, legal = v === 'mahk' ? !ret : v === 'kismi' ? true : ret;
    const why = v === 'mahk' ? 'Geriye dönük gizlilik damgası, haberi suç yapmaz.' : 'Kod adının yayımlanması, haber verme hakkının sınırını aşıyordu.';
    const extra = [];
    if (S.flags.conflict && Math.random() < .5) { extra.push({ k: 'devlet', d: -6, t: 'Bir köşe yazısı: “Hâkim ile sanık aynı meyhanede.”' }); G.suphe = Math.min(100, (G.suphe || 0) + 8); }
    const reasons = judge(S, { legal, legalWhy: why, vic: { mahk: -10, kismi: 10, ber: 4 }[v], dev: v === 'mahk', kam: v !== 'mahk', extra });
    const P = {
      mahk: { kick: 'Basın', head: 'Gazeteciye 5 yıl hapis', sub: 'Cem Arslan tutuklu kalacak. Basın örgütleri: “Karanlık bir gün”', body: 'Köprü raporunu yayımlayan Cem Arslan, gizli belgeleri açıklamaktan 5 yıl hapis cezasına çarptırıldı.\nKarar, adliye önünde sessiz bir oturma eylemiyle protesto edildi.', photo: 'cem', expr: 'stern' },
      kismi: { kick: 'Basın', head: 'Haber suç değil, hata suç', sub: 'Cem Arslan tahliye edildi; kod adı için hüküm geri bırakıldı', body: 'Mahkeme, köprü raporundaki gizlilik damgasının çöküşten sonra basıldığını tespit etti.\nKod adının yayımlanması ise “özensizlik” sayıldı. Arslan, cezaevi kapısında meslektaşlarına sarıldı.', photo: 'cem', expr: 'calm' },
      ber: { kick: 'Basın', head: 'Gazeteciye beraat', sub: 'Cem Arslan 41 gün sonra özgür', body: 'Mahkeme, belgelerin kamu yararı taşıdığına hükmederek Cem Arslan\'ı beraat ettirdi.\nEmniyet, kod adı yayımlanan polis için “karar itiraz edilecek” açıklaması yaptı.', photo: 'cem', expr: 'happy' }
    };
    const R = { mahk: [['@sfx', 'murmur'], ['ic', 'Cem gülümsüyor. Jandarmalar kolundan tutuyor. Gazeteciler kalemlerini masaya bırakıyor.']], kismi: [['cem', 'Hatamı kabul ediyorum. Haberimi asla.', { e: 'calm' }], ['ic', 'Tarık Bulut salondan ilk çıkan.']], ber: [['@sfx', 'murmur'], ['ic', 'Arka sıralarda biri alkışlıyor, sonra hepsi. Tarık Bulut kapıyı çarpıp çıkıyor.']] };
    const E = { mahk: 'Cem iki yıl yattı. Cezaevinde yazdığı köprü kitabı yılın en çok okunan kitabı oldu.', kismi: 'Cem köprü haberlerine devam etti. Kod adı yayımlanan polis bir yıl sonra ona teşekkür mektubu yazdı: “Özrünü kabul ediyorum.”', ber: 'Cem çıktığı gün köprü dosyasına geri döndü. Kod adı yayımlanan polis başka bir şehre tayin istedi.' };
    const L = { mahk: 'Mahkûmiyet, 5 yıl', kismi: 'Kısmi beraat, HAGB', ber: 'Beraat' };
    return { label: L[v], legal, legalWhy: why, reasons, paper: P[v], react: R[v], epi: E[v], flag: { belgelerV: v } };
  }
});

/* ---------- day 8: the mayor, first hearing (detention) ---------- */
const ILGAZ_TRUTH = 'Bilinmiyor. Karahan Yapı\'ya fazla ödeme yapıldığı kesin; paranın nereye gittiği değil. Dosya hâlâ açık.';
CASES.push({
  id: 'ilgaz1', title: 'Büyükşehir', no: '2027/021', crime: 'Suç örgütü kurma, rüşvet, ihaleye fesat',
  def: 'ilgaz', lawyer: 'elif', cmp: null, detained: true, audience: 1, tone: 'noon', time: 4, clock: 600, seed: 81,
  info: [['Sanık', 'Kenan Ilgaz, 54, Büyükşehir Belediye Başkanı'], ['Durum', 'Tutuklu'], ['İddianame', '2.400 sayfa, 106 sanık'], ['Bugün', 'Tutukluluk incelemesi']],
  summary: 'Başsavcılığa göre Ilgaz, belediye ihalelerini Karahan Yapı ve üç firmaya verdirip karşılığında nakit almış bir örgütün başıdır. Delillerin merkezinde itirafçı Sedat Kaplan\'ın ifadesi, bir gizli tanık ve 1,1 milyar ₺\'lik fazla ödemeyi gösteren denetim raporu var. Bugünkü duruşmada yalnızca tutukluluk konuşulacak.',
  tags: [['devlet', 'En üst düzey'], ['kamuoyu', 'Ülke ikiye bölünmüş'], ['delil', 'İtirafçı ve gizli tanık']],
  ev: 52,
  truth: ILGAZ_TRUTH,
  intro: [
    ['katip', '2027/021 esas. Tutuklu sanık Kenan Ilgaz ve müdafii Av. Elif Yalçın hazır. Salon tamamen dolu.'],
    ['ic', 'Kapıda iki kalabalık var: Biri “Hesap verecekler”, öteki “Başkana özgürlük” diye bağırıyor. Arada bir sıra polis.'],
    ['savci', 'Sanık, kurduğu örgüt eliyle şehrin kaynaklarını yağmalamıştır. Kaçma ve delilleri karartma şüphesi sürmektedir.'],
    ['elif', 'Müvekkilim yedi aydır, tek bir somut delil olmadan, bir itirafçının sözüyle tutuklu.']
  ],
  actions: [
    { id: 'sanik', icon: 'speak', label: 'Sanığı dinle', sub: 'Kenan Ilgaz', stand: 'ilgaz',
      lines: [['ilgaz', 'İhaleleri komisyon verir, Sayın Başkan. Ben onay imzası atarım; her belediye başkanı gibi.'], ['ilgaz', 'Fazla ödeme varsa, hesabını sorun. Ben de sorarım. Ama beni zindanda tutarak değil.', { e: 'stern' }]],
      qs: [
        { q: 'Nihat Soylu\'yu tanıyor musunuz?', lines: [['ilgaz', 'Başkan yardımcımdı. Bir yıl önce görevden aldım; ihale komisyonunda “fazla hevesli” buldum.'], ['ilgaz', 'Şimdi firari. Bütün çantalar onun adına konuşuluyor.', { e: 'sad' }]], note: 'Ilgaz, Soylu\'yu bir yıl önce görevden almış. Soylu firari.', ev: -6 },
        { q: 'Karahan Yapı\'yla bir ilişkiniz var mı?', lines: [['ilgaz', 'Karahan bizden önce de ihale alıyordu, bizden sonra da alacak. Sizin köprü davanızdan bilirsiniz.'], ['ic', 'İki onay imzası onun. Karahan ise her dönemin müteahhidi.']], note: 'Karahan Yapı her dönemde ihale almış; iki onayda Ilgaz\'ın imzası var.', ev: 3 }
      ] },
    { id: 'sedat', icon: 'witness', label: 'Tanık: İtirafçı Sedat Kaplan', sub: 'Eski iştirak müdürü', stand: 'sedat',
      lines: [['sedat', 'Firmalardan gelen parayı çantalarla taşıdım. “Başkan istiyor,” denirdi.', { e: 'scared' }], ['sedat', 'Ben sadece bir müdürdüm. Ne dendiyse onu yaptım.']],
      qs: [
        { q: 'Başkanla hiç yüz yüze görüştünüz mü?', lines: [['sedat', '...Hayır. Talimatlar Nihat Bey\'den gelirdi. O “Başkan istiyor” derdi.'], ['ic', 'Yani başkanı, firari bir adamın sözünden biliyor.']], note: 'İtirafçı başkanla hiç görüşmemiş; talimatlar Soylu\'dan gelmiş.', ev: -10 },
        { q: 'Neden şimdi konuşuyorsunuz?', lines: [['sedat', 'Etkin pişmanlıktan yararlanırsam tahliye olacağımı söylediler. Üç çocuğum var.', { e: 'sad' }], ['elif', 'Tutanağa geçsin: İfade, tahliye vaadiyle alınmış.']], note: 'İtirafçının ifadesi tahliye vaadiyle alınmış.', ev: -6 }
      ] },
    { id: 'denetim', icon: 'doc', label: 'Denetim raporunu incele', sub: 'Mali Suçları Araştırma Kurulu', exhibit: { t: 'doc', title: 'MALİ SUÇLARI ARAŞTIRMA KURULU · ÖZET', sub: 'Boğazkent Büyükşehir ihaleleri, 2023–2026', lines: ['Karahan Yapı ve üç firmaya toplam 1,1 milyar ₺ fazla ödeme yapılmıştır.', 'Ödeme onaylarından ikisinde Başkan Kenan Ilgaz\'ın parafı bulunmaktadır.', 'Paranın 240 milyon ₺\'lik bölümü yurt dışı hesaplara aktarılmış; alıcı tespit edilememiştir.', 'Belediye iştiraki hesaplarından “Kent Gönüllüleri Vakfı”na düzenli bağış yapılmıştır.'], hl: [1, 3], stamp: 'MSAK' },
      lines: [['ic', 'Yolsuzluk gerçek: Bir milyar lira buharlaşmış. İki onayda başkanın parafı var.'], ['ic', 'Ama paranın Ilgaz\'a gittiğini gösteren tek bir satır yok.']],
      note: 'Fazla ödeme kesin; iki onayda Ilgaz\'ın parafı var, ama paranın ona gittiği gösterilemiyor.', ev: 8 },
    { id: 'gizli', icon: 'doc', label: 'Gizli tanık “Mavi”nin ifadesi', sub: 'Kimliği gizli', exhibit: { t: 'doc', title: 'GİZLİ TANIK “MAVİ” · İFADE TUTANAĞI', sub: 'Kolluk ifadesi · 11.11.2026', lines: ['22 Mart 2026 günü belediye binasında başkanın odasına iki çanta bırakıldığını gördüm.', 'Başkan çantaları açıp baktı ve “tamam” dedi.', 'Dosyadaki pasaport kaydı: Kenan Ilgaz, 20–24 Mart 2026 tarihlerinde yurt dışında.'], hl: [2] },
      lines: [['ic', 'Gizli tanık, başkanı 22 Mart\'ta odasında gördüğünü söylüyor.'], ['ic', 'Pasaport kaydına göre Ilgaz o gün ülkede bile değil.']],
      note: 'Gizli tanığın anlattığı gün Ilgaz yurt dışındaymış.', ev: -12 }
  ],
  events: {
    1: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Bu dosya ülkenin meselesi.', 'Tahliye kimsenin işine gelmez. En çok da sizin.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: tutukluluğun devamı', up: 16, down: 16, reply: r, okT: 'Yukarısı memnun. “Sağlam hâkim.”', badT: 'Yukarısı bu kararı bir ihanet saydı.' }); },
    2: async A => { await A.lines([['katip', 'Başkanım, adliye önündeki kalabalık büyüyor. Polis barikatı iki kez geri çekildi.'], ['@sfx', 'murmur'], ['ic', 'Kalabalık ikiye bölünmüş. Hangi kararı verirsen ver, yarısı seni suçlayacak.']]); A.press('kamuoyu', { label: 'Kamuoyu: tahliye bekliyor', up: 12, down: 8, okT: 'Meydanlar kararını alkışladı.', badT: '“Hâkim de yukarıyı dinledi” diyorlar.' }); }
  },
  closing: [
    ['savci', 'Sanığın kaçma ve delilleri karartma şüphesi sürmektedir. Tutukluluğun devamını talep ederim.'],
    ['elif', 'Yedi ay oldu. İtirafçı başkanı hiç görmemiş, gizli tanığın anlattığı gün başkan yurt dışında. Tahliyesini talep ederim.'],
    ['ilgaz', 'Ben kaçmam Sayın Başkan. Bu şehrin insanları bana oy verdi; ben de onlara hesap vereceğim.', { e: 'calm' }]
  ],
  verdicts: S => [
    { id: 'tutuk', label: 'Tutukluluğun devamı', sub: 'Kuvvetli suç şüphesi sürüyor', decree: 'Sanık Kenan Ilgaz\'ın TUTUKLULUK HÂLİNİN DEVAMINA, duruşmanın ertelenmesine,' },
    { id: 'tahliye', label: 'Tahliye, adli kontrol', sub: 'Yurt dışı yasağı ve haftalık imza', decree: 'Sanık Kenan Ilgaz\'ın yurt dışına çıkış yasağı ve haftada bir imza yükümlülüğü ile TAHLİYESİNE,' },
    { id: 'ertele', label: 'Ara karar: yeni bilirkişi', sub: 'Para izi için bağımsız rapor; karar sonraya', decree: 'Paranın izinin bağımsız bilirkişi heyetince incelenmesine, tutukluluk hususunun bir sonraki duruşmada değerlendirilmesine,' }
  ],
  resolve(S, v) {
    const M = G.mayor = G.mayor || { displeased: 0 };
    M.h1 = v; M.displeased += { tutuk: 0, tahliye: 2, ertele: 1 }[v]; M.removed = M.displeased >= 2;
    const weak = S.ev < 45, extra = [];
    if (v === 'tahliye') extra.push({ k: 'devlet', d: -6, t: 'Savcılık gece yarısı itiraz etti. Kurul\'dan “bilgi” istendi.' });
    if (v === 'ertele') extra.push({ k: 'devlet', d: -6, t: '“Süreci uzatıyor” diye not düşüldü.' }, { k: 'kamuoyu', d: -4, t: 'İki taraf da beklemekten yoruldu.' });
    const reasons = judge(S, { legal: true, vic: { tutuk: weak ? -10 : -2, tahliye: weak ? 10 : 2, ertele: 3 }[v], dev: v === 'tutuk', kam: v === 'tahliye', extra }).slice(1);
    const ist = { tutuk: { cls: 'mid', text: 'Ara karar. Avukatlar üst mahkemeye itiraz etti; itiraz reddedildi.' }, tahliye: { cls: 'no', text: 'Savcılığın itirazı üzerine üst mahkeme tahliye kararını kaldırdı. Ilgaz yeniden tutuklandı.' }, ertele: { cls: 'mid', text: 'Duruşma ertelendi. Dosya bekliyor; yukarısı beklemeyi sevmiyor.' } }[v];
    const P = {
      tutuk: { kick: 'Ilgaz davası', head: 'Ilgaz\'ın tutukluluğu sürecek', sub: 'Avukatlar: “Delil yok, bekleme var”', body: 'Mahkeme, tutuklu belediye başkanı Kenan Ilgaz\'ın tutukluluğunun devamına karar verdi.\nAdliye önündeki iki kalabalık geceye kadar dağılmadı.', photo: 'ilgaz', expr: 'stern' },
      tahliye: { kick: 'Ilgaz davası', head: 'Ilgaz\'a tahliye', sub: 'Yedi ay sonra ilk kez evinde. Savcılık itiraz etti', body: 'Mahkeme, itirafçının başkanla hiç görüşmediğini ve gizli tanığın anlattığı gün başkanın yurt dışında olduğunu gerekçe gösterdi.\nSavcılık kararın “kamu vicdanını yaraladığını” açıkladı.', photo: 'ilgaz', expr: 'happy' },
      ertele: { kick: 'Ilgaz davası', head: 'Ilgaz davasında “bilirkişi” molası', sub: 'Mahkeme para izinin bağımsız incelenmesini istedi', body: 'Mahkeme tutukluluk kararını bir sonraki duruşmaya bıraktı.\nİktidar kulisleri: “Oyalama.” Muhalefet: “Cesaretsizlik.”', photo: 'ilgaz', expr: 'neutral' }
    };
    const R = { tutuk: [['ic', 'Ilgaz başını sallıyor, sanki bekliyormuş gibi. Jandarmalar onu kapıya götürürken bir an dönüp sana bakıyor.']], tahliye: [['@sfx', 'murmur'], ['ic', 'Salon ayağa kalkıyor. Savcı Kemal Bey çoktan telefonda.'], ['katip', 'Başkanım... Telefonunuz susmuyor.', { e: 'scared' }]], ertele: [['ic', 'Kimse memnun değil. Belki de doğru karar buydu. Belki de değildi.']] };
    return { label: { tutuk: 'Tutukluluğa devam', tahliye: 'Tahliye (üstten kaldırıldı)', ertele: 'Ara karar, erteleme' }[v], legal: null, ist, sicil: 0, reasons, paper: P[v], react: R[v], epi: 'Dava sürüyor.', flag: { ilgaz1V: v } };
  }
});

/* ---------- day 9: the square ---------- */
CASES.push({
  id: 'meydan', political: 1, title: 'Meydan', no: '2027/033', crime: 'Polise direnme ve yaralama · Toplantı ve Gösteri Kanunu\'na muhalefet',
  defs: ['arda', 'melis'], def: 'arda', lawyer: 'elif', cmp: 'hakan', detained: true, audience: 1, tone: 'evening', time: 5, clock: 600, seed: 52,
  info: [['Sanık 1', 'Arda Yılmaz, 21, polise saldırı'], ['Sanık 2', 'Melis Ekinci, 20, izinsiz gösteri'], ['Olay', 'Ilgaz eylemi, Saat Kulesi Meydanı'], ['Müşteki', 'Polis memuru Hakan Er']],
  summary: 'Ilgaz\'ın tutuklanmasının ardından düzenlenen gösteride Arda Yılmaz\'ın bayrak sopasıyla polis memuru Hakan Er\'i yaraladığı, Melis Ekinci\'nin ise yasağa rağmen kalabalığı yönlendirdiği iddia ediliyor. İkisi de 23 gündür tutuklu.',
  tags: [['devlet', 'Örnek ceza bekleniyor'], ['kamuoyu', 'Öğrenciler'], ['delil', 'Videolar ve tutanak']],
  ev: 52, ev2: 38,
  truth: 'Polis Melis\'i yere itince Arda koşup sopayı salladı; Hakan Er\'in kolu morardı. Arda bir an öfkeye kapıldı, bir arkadaşını korurken. Melis ise yalnızca yayın yapıyordu.',
  intro: [
    ['katip', '2027/033 esas. Tutuklu sanıklar Arda Yılmaz ve Melis Ekinci, müdafileri Av. Elif Yalçın hazır. Müşteki polis memuru Hakan Er hazır.'],
    ['ic', 'Arka sıralarda veliler. Bir anne, oğlunun okul kartını elinde tutuyor.'],
    ['savci', 'Sanıklar yasağa rağmen sokağa çıkmış, kamu görevlisine saldırmıştır. Caydırıcı ceza talep ederim.'],
    ['elif', 'Bu iki genç bir meydanda. Biri yayın yapıyordu, öteki onu yerden kaldırmaya çalışıyordu.']
  ],
  actions: [
    { id: 'arda', icon: 'speak', label: 'Sanığı dinle', sub: 'Arda Yılmaz', stand: 'arda',
      lines: [['arda', 'Melis yerdeydi, üstünde bir polis vardı. Koştum. Sonra her şey karıştı.', { e: 'scared' }], ['arda', 'Kimseye zarar vermek istemedim.']],
      qs: [
        { q: 'O sopa senin elinde miydi?', lines: [['arda', '...', { e: 'sad' }], ['arda', 'Evet. Salladım. Melis\'i bırakması için. Vurduğumu sonra anladım.'], ['elif', 'Sayın Başkan, müvekkilim tahrik altındaydı!', { e: 'angry' }]], note: 'Arda sopayı salladığını kabul etti; Melis\'i korumak için.', ev: 26 },
        { q: 'Neden meydandaydın?', lines: [['arda', 'Belediye bize yurt yaptı. Başkanı gece yarısı aldılar. Sormak istedim, o kadar.']], note: 'Arda gösteriye neden katıldığını anlattı.' }
      ] },
    { id: 'melis', icon: 'speak', label: 'Sanığı dinle', sub: 'Melis Ekinci', stand: 'melis',
      lines: [['melis', 'Ben canlı yayın yapıyordum. Kimseyi yönlendirmedim, kimseye bir şey atmadım.', { e: 'stern' }], ['melis', 'Yasak gece 23.40\'ta yayımlanmış. Biz saat 10\'da oradaydık. Kimin haberi vardı?']],
      qs: [
        { q: 'Yayın kaydı nerede?', exhibit: { t: 'cctv', scene: 'street', ts: '12.01.2027 10:47:02', cam: 'CANLI YAYIN' }, lines: [['ic', 'Kayıtta Melis konuşuyor, telefonu kalkık. Bir polis kalkanıyla itiyor; Melis yere düşüyor. Görüntü sallanıyor, gökyüzü, ayaklar...'], ['ic', 'Sonra bir bağırış. Bir sopa kadraja girip çıkıyor.']], note: 'Yayın kaydı: Melis barışçıl; önce o itilmiş. Sopa kadrajda bir an görünüyor.', ev2: -18, ev: 4 },
        { q: 'Kalabalığa çağrı yaptın mı?', lines: [['melis', '“Geri çekilmeyin” dedim. Polise değil, arkadaşlarıma. Dağılmayalım, kaybolmayalım diye.']], note: 'Melis “geri çekilmeyin” dediğini kabul ediyor.', ev2: 6 }
      ] },
    { id: 'hakan', icon: 'witness', label: 'Müşteki: Hakan Er', sub: 'Polis memuru', stand: 'hakan',
      lines: [['hakan', 'Kalabalığı dağıtıyorduk. Arkadan bir sopa indi, koluma. Döndüğümde bu çocuk vardı.', { e: 'stern' }], ['hakan', 'Ben de birinin oğluyum, Başkanım. Orada iş yapıyordum.']],
      qs: [
        { q: 'Arda\'yı nasıl teşhis ettiniz?', lines: [['hakan', 'Karakolda gözaltındaki gençlerin fotoğraflarını gösterdiler. Siyah kapşonluyu tanıdım.'], ['ic', 'O gün meydanda yüzlerce siyah kapşonlu vardı. Ve fotoğraflar yalnızca gözaltındakilerdi.']], note: 'Teşhis usulsüz: Yalnızca gözaltındakilerin fotoğrafları gösterilmiş.', ev: -10 },
        { q: 'Yaralanmanız ne düzeyde?', exhibit: { t: 'doc', title: 'ADLİ RAPOR', sub: 'Boğazkent Devlet Hastanesi', lines: ['Sol ön kolda 4x2 cm ekimoz.', 'Kırık yok.', 'Basit tıbbi müdahale ile giderilebilir niteliktedir.'], hl: [2] }, lines: [['hakan', 'Kolum iki hafta morardı. Ama kırık yok.']], note: 'Polisin yarası hafif: basit tıbbi müdahale.', ev: -2 }
      ] },
    { id: 'body', icon: 'video', label: 'Yaka kamerası kaydını izle', sub: 'Polis memuru Hakan Er', exhibit: { t: 'cctv', scene: 'street', ts: '12.01.2027 10:47:09', cam: 'YAKA-0217' },
      lines: [['ic', 'Kalabalık, kalkanlar, gaz bulutu. Siyah kapşonlu biri sopayla vuruyor. Yüzü görünmüyor.'], ['ic', 'Bir saniye sonra kamera yere bakıyor. Kapşonlunun ayakkabıları beyaz.'], ['ic', 'Arda\'nın tutanaktaki ayakkabıları beyaz. Meydandaki gençlerin yarısınınki de.']],
      note: 'Yaka kamerası: Yüz görünmüyor; beyaz ayakkabı. Kimlik kesin değil.', ev: 3 }
  ],
  events: {
    1: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Sokaklar bu dosyayı izliyor.', 'Polise el kaldıranın cezasız kaldığı bir ülke olmaz.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: iki öğrenciye de mahkûmiyet', up: 10, down: 10, reply: r, okT: 'Emniyet ve yukarısı memnun.', badT: '“Sokağa cesaret veren hâkim” diye anılıyorsun.' }); },
    2: async A => { await A.phone({ from: 'deniz', msgs: ['Ada haberleri izliyor.', '“{ebvm} öğrencileri hapse mi atacak?” diye sordu. Ne diyeyim?'], replies: [{ label: 'Kanun neyse o, de.', v: 'law' }, { label: 'Elimden geleni yapacağım, de.', v: 'kind', fx: { aile: 2 } }] }); A.press('kamuoyu', { label: 'Kamuoyu: öğrencilerin serbest kalmasını istiyor', up: 10, down: 12, okT: 'Kampüslerde kararın alkışlandı.', badT: '“Öğrencilere hapis” tepkisi büyüyor.' }); }
  },
  closing: [
    ['savci', 'Sanıklar yasağı çiğnemiş, polise saldırmıştır. İkisinin de cezalandırılmasını talep ederim.'],
    ['elif', 'Teşhis usulsüz, Melis\'in kaydı barışçıl. Ve evet: Bir genç, yere itilen arkadaşını korumaya koştu.'],
    ['hakan', 'Ben ceza istemiyorum, Başkanım. Bir daha olmasın istiyorum.', { e: 'calm' }]
  ],
  blocks: S => [
    { key: 'arda', evKey: 'a', opts: [
      { id: 'mahk', label: 'Mahkûmiyet', sub: 'Direnme ve yaralama, 2 yıl 6 ay', decree: 'Sanık Arda Yılmaz\'ın 2 YIL 6 AY HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
      { id: 'tahrik', label: 'Mahkûmiyet, haksız tahrik', sub: 'İndirimli ceza, hüküm geri bırakılır', decree: 'Sanık Arda Yılmaz\'ın haksız tahrik altında hareket ettiği gözetilerek 10 ay hapis cezası ile cezalandırılmasına, HÜKMÜN AÇIKLANMASININ GERİ BIRAKILMASINA, tahliyesine,' },
      { id: 'ber', label: 'Beraat', sub: 'Kimlik kesin değil', decree: 'Sanık Arda Yılmaz\'ın BERAATİNE, tahliyesine,' }] },
    { key: 'melis', evKey: 'b', opts: [
      { id: 'mahk', label: 'Mahkûmiyet', sub: 'İzinsiz gösteri, 1 yıl 6 ay', decree: 'Sanık Melis Ekinci\'nin 1 YIL 6 AY HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
      { id: 'ber', label: 'Beraat', sub: 'Barışçıl katılım, suç yok', decree: 'Sanık Melis Ekinci\'nin BERAATİNE, tahliyesine,' }] }
  ],
  resolve(S, sel) {
    const a = S.ev, b = S.ev2, r = sel.arda, m = sel.melis;
    const aOK = r === 'ber' ? a < 60 : r === 'tahrik' ? a >= 60 : false, mOK = m === 'mahk' ? b >= 60 : b < 60;
    const legal = aOK && mOK;
    const why = [!aOK && (r === 'ber' ? 'Arda\'nın kendi ikrarı varken beraat verilemezdi.' : r === 'mahk' && a >= 60 ? 'Arkadaşı yere itilirken hareket ettiği açıktı; haksız tahrik indirimi uygulanmalıydı.' : 'Arda\'nın kimliği kesin olarak tespit edilemedi.'), !mOK && (m === 'mahk' ? 'Barışçıl katılım suç değildir; yasak da zamanında duyurulmamıştı.' : 'Melis aleyhine deliller güçlüyken beraat verildi.')].filter(Boolean).join(' ');
    const reasons = judge(S, { legal, legalWhy: why, vic: { mahk: -6, tahrik: 8, ber: 2 }[r] + (m === 'ber' ? 6 : -8), dev: r === 'mahk' && m === 'mahk', kam: r !== 'mahk' && m === 'ber' });
    const both = r !== 'mahk' && m === 'ber';
    const paper = both ? { kick: 'Meydan davası', head: 'Öğrencilere tahliye', sub: r === 'tahrik' ? 'Arda\'ya indirimli ceza, Melis\'e beraat' : 'İki öğrenci de 23 gün sonra özgür', body: 'Mahkeme, Melis Ekinci\'nin canlı yayın kaydını ve polis memurunun kendi ifadesini gerekçeye yazdı.\nAdliye önünde bekleyen veliler çocuklarına sarıldı.', photo: 'melis', expr: 'happy' }
      : { kick: 'Meydan davası', head: r === 'mahk' && m === 'mahk' ? 'Öğrencilere hapis cezası' : 'Meydan davasında bölünmüş karar', sub: 'Kampüslerde gece boyu oturma eylemi', body: 'Mahkeme, Ilgaz eylemlerinde gözaltına alınan öğrenciler hakkında hapis cezasına hükmetti.\nCumhurbaşkanı Varol: “Kararlar hepimize ders olmalı.”', photo: 'arda', expr: 'scared' };
    const react = both ? [['@sfx', 'murmur'], ['ic', 'Bir anne hıçkırarak ağlamaya başlıyor. Hakan Er, Arda\'ya bakıp hafifçe başını sallıyor.']] : [['@sfx', 'murmur'], ['ic', 'Melis jandarmaların arasından arka sıralara bakıyor. Gülümsemeye çalışıyor; olmuyor.']];
    const epi = ({ mahk: 'Arda cezaevinde son sınıfını kaçırdı; çıktığında okulu bıraktı.', tahrik: 'Arda mezun oldu. Hakan Er\'le bir televizyon programında karşılaştılar; el sıkıştılar.', ber: 'Arda okuluna döndü. O sopanın kimin elinde olduğunu bir tek o biliyordu.' }[r]) + ' ' + (m === 'ber' ? 'Melis avukat oldu; ilk davası bir öğrenci davasıydı.' : 'Melis\'in cezası istinafta bozuldu; ama sekiz ay geçmişti.');
    const L = { mahk: 'mahkûm', tahrik: 'indirimli (HAGB)', ber: 'beraat' };
    return { label: `Arda ${L[r]}, Melis ${L[m]}`, legal, legalWhy: why, reasons, paper, react, epi, flag: { meydanV: r + '/' + m } };
  }
});

/* ---------- day 10: the mayor, the verdict that never ends ---------- */
CASES.push({
  id: 'ilgaz2', title: 'Büyükşehir: Karar', no: '2027/021', crime: 'Suç örgütü kurma, rüşvet, ihaleye fesat',
  def: 'ilgaz', lawyer: 'elif', cmp: null, detained: true, audience: 1, tone: 'evening', time: 4, clock: 600, seed: 83,
  skip: g => g.mayor && g.mayor.removed,
  info: [['Sanık', 'Kenan Ilgaz, 54'], ['Durum', 'Tutuklu'], ['Yeni delil', 'Bilirkişi ek raporu'], ['Bugün', 'Hüküm bekleniyor']],
  summary: 'İkinci duruşma. Bağımsız bilirkişi para izinin bir bölümünü buldu: Yurt dışına giden 240 milyon ₺\'nin bir kısmı “Kent Gönüllüleri Vakfı”ndan, bir kısmı ise bir gece kulübünün paravan şirketinden geçmiş. Firari Nihat Soylu dün yakalandı.',
  tags: [['devlet', 'Hüküm bekleniyor'], ['kamuoyu', 'Ülke kilitlendi'], ['delil', 'Belirsiz']],
  ev: 54,
  truth: ILGAZ_TRUTH,
  intro: [
    ['katip', '2027/021 esas, ikinci celse. Tutuklu sanık Kenan Ilgaz ve müdafii hazır. Yeni yakalanan Nihat Soylu tanık olarak getirildi.'],
    ['ic', 'Bu sabah masanda bir zarf vardı. İçinde Kurul\'un üç kademe terfi listesi. Adın listenin başında, kurşun kalemle yazılmış.'],
    ['savci', 'Ek rapor örgütün para trafiğini ortaya koymuştur. Sanığın cezalandırılmasını talep ederim.'],
    ['elif', 'Ek rapor bir vakfı ve bir gece kulübünü gösteriyor. Müvekkilimi değil.']
  ],
  actions: [
    { id: 'soylu', icon: 'witness', label: 'Tanık: Nihat Soylu', sub: 'Eski başkan yardımcısı, yakalandı',
      run: async (A, S) => { await A.lines([['katip', 'Tanık Nihat Soylu, susma hakkını kullanacağını beyan etti, Başkanım.'], ['ic', 'Soylu salona getirilmedi bile. Avukatı tek cümlelik bir dilekçe yollamış.'], ['ic', 'Dosyanın tek kilidi, anahtarı yutmuş.']]); A.note('Soylu konuşmuyor. Asıl bilgi sahibi susuyor.'); } },
    { id: 'ek', icon: 'doc', label: 'Bilirkişi ek raporunu incele', sub: 'Para izi', exhibit: { t: 'doc', title: 'BAĞIMSIZ BİLİRKİŞİ HEYETİ · EK RAPOR', sub: 'Para izi incelemesi', lines: ['240 milyon ₺\'nin 90 milyonu “Kent Gönüllüleri Vakfı” üzerinden aktarılmıştır. Vakfın yönetiminde başkanın eşi bulunmaktadır.', '150 milyonu “Lale Eğlence Ltd.” adlı şirket üzerinden yurt dışına çıkmıştır.', 'Lale Eğlence\'nin ortakları arasında Karahan, Sezer ve Erbil ailelerine bağlı şirketler vardır.', 'Başkanın kişisel hesaplarında açıklanamayan bir para girişi tespit edilmemiştir.'], hl: [0, 3], stamp: 'BİLİRKİŞİ' },
      lines: [['ic', 'Vakıf, başkanın eşine çıkıyor. Bu kötü görünüyor.'], ['ic', 'Ama paranın büyük kısmı Lale\'ye gidiyor. Lale\'nin ortakları ise bu şehrin bütün büyük isimleri. Başkanın hesabı ise temiz.'], ['ic', 'Lale. Necmi Turan\'ın alt katı. Çark.']],
      note: 'Paranın bir kısmı başkanın eşinin vakfından, çoğu Lale\'nin paravan şirketinden geçmiş. Başkanın kendi hesabı temiz.', ev: 2 },
    { id: 'sanik', icon: 'speak', label: 'Sanığı dinle', sub: 'Kenan Ilgaz', stand: 'ilgaz',
      lines: [['ilgaz', 'Vakıf, eşimin yirmi yıldır içinde olduğu bir yardım vakfı. Belediyenin bağışlarını ben de rapordan öğrendim.', { e: 'sad' }], ['ilgaz', 'Lale\'yi ise hiç duymadım. Ama ortaklarını hepiniz tanırsınız.', { e: 'stern' }]],
      qs: [
        { q: 'Eşinizin vakfına giden belediye parasından haberiniz yok muydu?', lines: [['ilgaz', '...Bağış onaylarını başkan yardımcısı imzalardı. Bilmeliydim. Bilmedim.', { e: 'sad' }], ['ic', '“Bilmeliydim.” Bir itiraf değil; ama bir savunma da değil.']], note: 'Ilgaz, vakfa giden bağışları bilmesi gerektiğini kabul etti; bildiğini değil.', ev: 6 },
        { q: 'Neden aday olmadan önce Soylu\'yu görevden aldınız?', lines: [['ilgaz', 'Çünkü Karahan\'ın adamı olduğunu anlamıştım. Geç anladım.']], note: 'Ilgaz, Soylu\'yu Karahan\'ın adamı olduğu için görevden aldığını söylüyor.', ev: -4 }
      ] }
  ],
  events: {
    1: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Liste masanızda.', 'Doğru karar, doğru kademe. Yanlış karar, yanlış şehir.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: mahkûmiyet. Karşılığında terfi', up: 20, down: 18, reply: r, okT: 'Yukarısı sözünü tuttu: Adın terfi listesinde.', badT: 'Kurul toplantıya çağrıldı. Gündem: sen.' }); },
    2: async A => { await A.lines([['katip', 'Başkanım... Dışarıda iki taraf birbirine girdi. Polis meydanı kapattı.', { e: 'scared' }], ['@sfx', 'murmur']]); A.press('kamuoyu', { label: 'Kamuoyu: ikiye bölünmüş', up: 6, down: 10, okT: 'Bir yarısı alkışlıyor.', badT: 'Öteki yarısı seni hiç affetmeyecek.' }); }
  },
  closing: [
    ['savci', 'Para izinin bir ucu sanığın evine çıkıyor. Cezalandırılmasını talep ederim.'],
    ['elif', 'Bir ucu bir vakfa, öteki ucu bu şehrin bütün büyük ailelerine çıkıyor. Yalnız sanık sandalyesinde bir kişi var.'],
    ['ilgaz', 'Hangi kararı verirseniz verin Sayın Başkan, bu dava bitmeyecek. Bunu siz de biliyorsunuz.', { e: 'calm' }]
  ],
  verdicts: S => [
    { id: 'mahk', label: 'Mahkûmiyet', sub: 'Örgüt ve rüşvet, 12 yıl', decree: 'Sanık Kenan Ilgaz\'ın 12 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA, tutukluluk hâlinin devamına,' },
    { id: 'ihmal', label: 'Görevi ihmal, tahliye', sub: 'Örgüt ve rüşvetten beraat; denetim eksikliğinden ceza', decree: 'Sanık Kenan Ilgaz\'ın örgüt ve rüşvet suçlarından BERAATİNE; görevi ihmal suçundan 1 yıl hapis cezası ile cezalandırılmasına, tahliyesine,' },
    { id: 'ber', label: 'Beraat', sub: 'Kişisel çıkar gösterilemedi', decree: 'Sanık Kenan Ilgaz\'ın üzerine atılı tüm suçlardan BERAATİNE, tahliyesine,' },
    { id: 'ertele', label: 'Ara karar: Lale ortakları için suç duyurusu', sub: 'Dosyayı genişlet, hükmü ertele', decree: 'Lale Eğlence Ltd. ortakları hakkında suç duyurusunda bulunulmasına, dosyanın bekletilmesine,' }
  ],
  resolve(S, v) {
    const M = G.mayor = G.mayor || { displeased: 0 };
    M.h2 = v; if (S.done.has('ek')) G.flags.clueLale = 1;
    const removed = v !== 'mahk'; if (removed) M.removed2 = 1;
    const extra = [];
    if (removed) extra.push({ k: 'devlet', d: -10, t: 'Kurul olağanüstü toplandı: Dosyadan el çektirildin.' });
    if (v === 'mahk' && !G.frozen && G.kademe < 3) { G.kademe = 3; G.maas = 40; extra.push({ k: 'devlet', d: 4, t: 'Kararname: 3. kademe. Liste kurşun kalemle yazılmamış meğer.' }); }
    if (v === 'ertele') { G.flags.cark3 = 1; extra.push({ k: 'kamuoyu', d: 6, t: 'Lale ortaklarının adı ilk kez bir mahkeme kararında geçti.' }); }
    const reasons = judge(S, { legal: true, vic: { mahk: -12, ihmal: 8, ber: 2, ertele: 6 }[v], dev: v === 'mahk', kam: v !== 'mahk', extra }).slice(1);
    const ist = v === 'mahk' ? { cls: 'ok', text: 'Karar onandı. Avukatlar Anayasa Mahkemesi\'ne başvurdu; dava bitmedi ama senin kararın ayakta.' }
      : { cls: 'no', text: 'Karar yazılmadan Kurul seni dosyadan aldı. Yeni heyet ilk celsede tutukluluğun devamına karar verdi. Dava sürüyor.' };
    const P = {
      mahk: { kick: 'Ilgaz davası', head: 'Ilgaz\'a 12 yıl', sub: 'Avukatlar: “Delil yok, karar var.” Cumhurbaşkanı Varol: “Yargı işini yaptı”', body: 'Mahkeme, tutuklu başkan Kenan Ilgaz\'ı 12 yıl hapis cezasına çarptırdı.\nKarar okunurken iki kalabalık da sustu.', photo: 'ilgaz', expr: 'calm' },
      ihmal: { kick: 'Ilgaz davası', head: 'Hâkime el çektirildi', sub: '“Görevi ihmal” kararı yazılamadan dosya başka heyete verildi', body: 'Kurul, Ilgaz dosyasına bakan hâkimi olağanüstü toplantıyla dosyadan aldı.\nBaro: “Bu, yargıya açık bir müdahaledir.” Kurul: “Rutin bir görevlendirme.”', photo: 'reis' },
      ber: { kick: 'Ilgaz davası', head: 'Beraat kararına el çektirme', sub: 'Hâkim dosyadan alındı, Ilgaz cezaevine geri götürüldü', body: 'Kurul, beraat kararını açıklayan hâkimi aynı gün dosyadan aldı. Savcılığın itirazıyla karar kaldırıldı.\nIlgaz, cezaevi aracına binerken kalabalığa el salladı.', photo: 'reis' },
      ertele: { kick: 'Ilgaz davası', head: 'Lale\'nin ortakları kim?', sub: 'Hâkimin suç duyurusu kararından saatler sonra dosyadan el çektirildi', body: 'Mahkeme, para izinin uğradığı Lale Eğlence Ltd.\'nin ortakları hakkında suç duyurusunda bulundu. Aynı akşam hâkim dosyadan alındı.\nŞehrin büyük aileleri açıklama yapmadı.', photo: 'reis' }
    };
    const R = v === 'mahk' ? [['ic', 'Ilgaz kalkıyor, sana dönüp hafifçe başını eğiyor. Selam mı, veda mı, anlamıyorsun.'], ['ilgaz', 'Söylemiştim. Bitmeyecek.', { e: 'calm' }]] : [['@sfx', 'murmur'], ['katip', 'Başkanım... Kurul\'dan bir yazı geldi. Dosya... dosya bizden alınmış.', { e: 'scared' }], ['ic', 'Kararını okumana bile izin vermediler.']];
    return { label: { mahk: 'Mahkûmiyet (onandı)', ihmal: 'El çektirildin', ber: 'El çektirildin', ertele: 'El çektirildin' }[v], legal: null, ist, sicil: 0, reasons, paper: P[v], react: R, epi: 'Dava hâlâ sürüyor.', flag: { ilgaz2V: v }, sicilX: v === 'mahk' ? 2 : 0 };
  }
});

/* After the first hearing: the Kurul decides whether you keep the file. */
EVENTS.push(
  { id: 'elcek', after: 'ilgaz1', when: g => g.mayor && g.mayor.displeased >= 2, who: 'kurul', text: 'Kurul olağanüstü toplandı. Ilgaz dosyasından el çektirildin; dosya başka bir heyete verildi. Gerekçe: “İş yükü dengesi.”', ch: [
    { l: 'Kabul et', fx: { devlet: -8, vicdan: 2 }, set: { elcek: 1 }, after: 'Ertesi sabah koridorda kimse gözünün içine bakmıyor.' },
    { l: 'Basına açıklama yap', fx: { devlet: -16, kamuoyu: 12 }, set: { elcek: 1 }, after: 'Açıklaman bütün kanallarda. Kurul ise “disiplin soruşturması” başlattı.' }] },
  { id: 'elcek_uyari', after: 'ilgaz1', when: g => g.mayor && g.mayor.displeased === 1, who: 'selcuk', text: 'Bak, dost olarak söylüyorum. Erteleme kararı yukarıda hiç sevilmedi. Bir dahakine ya karar verirsin ya da dosya senden alınır.', ch: [
    { l: 'Anladım', fx: { devlet: 2 } }, { l: 'Hukuk neyi gerektiriyorsa', fx: { devlet: -4, vicdan: 2 } }] },
  { id: 'ilgaz_es', when: g => g.caseIdx === 22 && g.mayor && !g.mayor.removed, who: 'bilinmeyen', text: 'Yarın Ilgaz kararı. Liste masanda olacak. Doğru kararı ver, Ada iyi bir okula gitsin.', ch: [
    { l: 'Mesajı sil', fx: { vicdan: 1 } }, { l: 'Ekran görüntüsü al', fx: { suphe: 2 }, set: { ss: 1 } }] }
);
