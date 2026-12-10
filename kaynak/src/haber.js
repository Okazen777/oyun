/* ---------- haberlerden: gerçek olaylardan esinlenen 10 dava + Çarşı Kavgası ----------
   Hepsi kurgudur; isimler ve yerler değiştirilmiştir. Şimdilik yalnızca Türkçe sürümde. */
const HABER_ON = document.documentElement.lang !== 'en';
Object.assign(CH, {
  yusufc: { name: 'Yusuf Çetinkaya', role: 'Sanık · ziyarete gelen akraba', expr: 'calm', p: { skin: '#e8bd98', hair: { s: 'crop', c: '#2b1c13' }, beard: 'shadow', jaw: 'long', ears: 'big', nose: 'long', bags: 1, outfit: { t: 'puffer', c: '#211c1a', s: '#ebe6dc', rim: '#b8473a' } } },
  adem: { name: 'Adem', role: 'Sanık · dondurmacı çalışanı', expr: 'stern', p: { skin: SK.tan, hair: { s: 'buzz', c: HC.black }, beard: 'thick', jaw: 'square', outfit: { t: 'shirt', c: '#ece6da' }, extra: ['apron'] } },
  azad: { name: 'Azad', role: 'Sanık · dondurmacı çalışanı', expr: 'scared', p: { skin: SK.olive, hair: { s: 'short', c: HC.black }, beard: 'stubble', jaw: 'narrow', outfit: { t: 'shirt', c: '#ece6da' }, extra: ['apron'] } },
  tarikb: { name: 'Tarık Bilgin', role: 'Müşteki · ayakkabıcı, 48', expr: 'angry', p: { skin: SK.light, hair: { s: 'side', c: HC.salt }, beard: 'mustache', beardC: '#5a5550', age: 1, fat: 1, jaw: 'round', outfit: { t: 'vest', c: '#5a4632', s: '#e6dccb' } } },
  nurcan: { name: 'Nurcan Bilgin', role: 'Müşteki · ayakkabıcı, 45', expr: 'sad', p: { skin: SK.light, hair: { s: 'bob', c: HC.auburn }, age: 1, jaw: 'oval', outfit: { t: 'cardigan', c: '#7a4a5a', s: '#e6dccb' } } },
  simitci2: { name: 'Remzi Usta', role: 'Tanık · simitçi', expr: 'calm', p: { skin: SK.tan, hair: { s: 'cap', c: HC.gray, cap: '#5a4a3a' }, beard: 'mustache', beardC: HC.gray, age: 2, jaw: 'round', outfit: { t: 'jacket', c: '#6a5a44', s: '#e2d9c8' } } },
  ferhan: { name: 'Ferhan Kural', role: 'Sanık · otel sahibi, 63', expr: 'stern', p: { skin: SK.light, hair: { s: 'slick', c: HC.white }, glasses: 'rect', age: 2, fat: 1, jaw: 'square', outfit: { t: 'suit', c: '#2a2a30', tie: '#5a3a2a' } } },
  emir: { name: 'Emir Kural', role: 'Sanık · gece müdürü, damat, 36', expr: 'scared', p: { skin: SK.light, hair: { s: 'side', c: HC.brown }, beard: 'stubble', jaw: 'oval', outfit: { t: 'blazer', c: '#3a4250' } } },
  sevim: { name: 'Sevim Ateş', role: 'Tanık · otel aşçısı', expr: 'sad', p: { skin: SK.tan, scarf: '#5a6a5a', age: 1, jaw: 'round', outfit: { t: 'shirt', c: '#f0ece4' }, extra: ['apron'] } },
  nedim: { name: 'Nedim Yalın', role: 'Katılan · kızını kaybeden baba', expr: 'grief', p: { skin: SK.light, hair: { s: 'balding', c: HC.salt }, beard: 'full', beardC: '#6a6560', age: 2, jaw: 'oval', outfit: { t: 'coat', c: '#2a2a2a' } } },
  serdarh: { name: 'Serdar Akın', role: 'Sanık · klasman hakemi, 34', expr: 'stern', p: { skin: SK.light, hair: { s: 'buzz', c: HC.dark }, jaw: 'square', outfit: { t: 'jacket', c: '#1a1a1a', s: '#e9c43a' } } },
  drkerem: { name: 'Dr. Kerem Ilgın', role: 'Sanık · yenidoğan yoğun bakım sorumlusu', expr: 'smug', p: { skin: SK.light, hair: { s: 'slick', c: HC.dark }, glasses: 'rect', jaw: 'oval', outfit: { t: 'blazer', c: '#e9edf0' } } },
  nurten: { name: 'Nurten Aksoy', role: 'Tanık · yoğun bakım hemşiresi', expr: 'scared', p: { skin: SK.light, hair: { s: 'bun', c: HC.brown }, jaw: 'oval', outfit: { t: 'uniform', c: '#4f8a9a' } } },
  tahsin: { name: 'Tahsin Gür', role: 'Sanık · zemin kat market sahibi, 55', expr: 'scared', p: { skin: SK.tan, hair: { s: 'balding', c: HC.dark }, beard: 'mustache', age: 1, fat: 1, jaw: 'round', outfit: { t: 'sweater', c: '#4a5a3a' } } },
  sevda: { name: 'Sevda Kaya', role: 'Katılan · enkazdan çıkan, 34', expr: 'grief', p: { skin: SK.light, hair: { s: 'long', c: HC.black }, jaw: 'oval', outfit: { t: 'coat', c: '#3a3a44' } } },
  celal: { name: 'Hâkim Celal Uysal', role: 'Sanık · başka ilde görevli hâkim, 58', expr: 'smug', p: { skin: SK.light, hair: { s: 'side', c: HC.gray }, glasses: 'round', age: 2, jaw: 'square', outfit: { t: 'suit', c: '#30343c', tie: '#3a2a4a' } } },
  fehime: { name: 'Fehime Er', role: 'Sanık · bakıcı, 49', expr: 'scared', p: { skin: SK.tan, scarf: '#7a5a6a', jaw: 'round', outfit: { t: 'cardigan', c: '#5a5a6a', s: '#e0dad0' } } },
  mihrisah: { name: 'Mihrişah Hanım', role: 'Müşteki · son kralın torunu, 91', expr: 'calm', p: { skin: SK.pale, hair: { s: 'bun', c: HC.white }, glasses: 'round', age: 3, jaw: 'oval', outfit: { t: 'blazer', c: '#4a3a5a' }, extra: ['chain'] } },
  yasark: { name: 'Yaşar Kılınç', role: 'Sanık · kuyumcu, 57', expr: 'smug', p: { skin: SK.olive, hair: { s: 'balding', c: HC.salt }, beard: 'mustache', beardC: '#5a5550', age: 2, jaw: 'square', outfit: { t: 'suitopen', c: '#3a2e26', s: '#efe6d6' }, extra: ['chain'] } },
  cengiz: { name: 'Cengiz Tan', role: 'Sanık · seyyar midyeci, 29', expr: 'scared', p: { skin: SK.olive, hair: { s: 'messy', c: HC.black }, beard: 'stubble', jaw: 'narrow', outfit: { t: 'jacket', c: '#2f3a46', s: '#cfd3da' } } },
  oktay: { name: 'Oktay Şen', role: 'Sanık · ilaçlama firması sahibi, 44', expr: 'stern', p: { skin: SK.light, hair: { s: 'short', c: HC.brown }, beard: 'goatee', jaw: 'square', outfit: { t: 'overalls', c: '#3a5a4a' } } },
  baran: { name: 'Baran Kılıç', role: 'Katılan · ölen ailenin yakını', expr: 'grief', p: { skin: SK.tan, hair: { s: 'short', c: HC.black }, beard: 'full', jaw: 'square', outfit: { t: 'coat', c: '#1e1e1e' } } },
  farukt: { name: 'Faruk Tez', role: 'Sanık · kripto borsası kurucusu, 31', expr: 'smug', p: { skin: SK.light, hair: { s: 'pompadour', c: HC.brown }, jaw: 'narrow', outfit: { t: 'sweater', c: '#1a1a1e' } } },
  hayri: { name: 'Hayri Öz', role: 'Katılan · emekli öğretmen, 68', expr: 'sad', p: { skin: SK.light, hair: { s: 'balding', c: HC.white }, glasses: 'rect', age: 2, jaw: 'oval', outfit: { t: 'cardigan', c: '#5a4a3a', s: '#e0dad0' } } },
  ceren: { name: 'Ceren Tok', role: 'Sanık · “avukat”, 33', expr: 'smug', p: { skin: SK.light, hair: { s: 'long', c: HC.dark }, jaw: 'oval', outfit: { t: 'blazer', c: '#1e2430' } } },
  borak: { name: 'Bora Kayra', role: 'Sanık · televizyon sunucusu, 39', expr: 'smug', p: { skin: SK.tan, hair: { s: 'pompadour', c: HC.black }, beard: 'stubble', jaw: 'square', outfit: { t: 'suitopen', c: '#2a2030', s: '#e8e2d4' } } }
});
Object.assign(CONTACT, {
  celal: { name: 'Hâkim Celal Uysal', sub: 'Meslektaş', av: 'C', col: '#30343c' },
  esnafodasi: { name: 'Esnaf Odası', sub: 'Çarşı', av: 'E', col: '#6a5a44' }
});
Object.assign(PROS_BY, { yanginf: 'dogukan', fosfin: 'dogukan', kuvoz: 'dogukan', sahteav: 'dogukan' });

const hE = n => S => S.ev >= n, hF = f => S => !!S.flags[f];
const hPK = (label, up, down, okT, badT) => async A => { await A.lines([['katip', 'Başkanım, adliye önü kalabalık. Kameralar da geldi.'], ['@sfx', 'murmur']]); A.press('kamuoyu', { label, up, down, okT, badT }); };
function hMk(s) {
  const c = {
    id: s.id, title: s.title, no: s.no, crime: s.crime, def: s.def, lawyer: s.lawyer || 'murat', cmp: s.cmp || null, detained: !!s.detained, stamp: s.detained ? 'TUTUKLU' : undefined, audience: s.aud || .8,
    tone: 'noon', time: s.time || 4, clock: 600, seed: s.seed, info: s.info, summary: s.summary, tags: s.tags, ev: s.ev || 35, truth: s.truth,
    intro: s.intro, actions: s.actions, events: s.events || {}, closing: s.closing,
    blocks: s.B,
    verdicts: S => s.V.map(v => ({ id: v.id, label: v.label, sub: typeof v.sub === 'function' ? v.sub(S) : v.sub, decree: v.decree, range: v.range, dis: v.dis ? v.dis(S) : undefined })),
    resolve(S, id) {
      if (id && typeof id === 'object') id = s.combo(id);
      const v = s.V.find(x => x.id === id) || s.V[0], legal = !!v.ok(S), w0 = legal ? (v.okWhy || '') : v.why, why = typeof w0 === 'function' ? w0(S) : w0;
      const reasons = judge(S, { legal, legalWhy: why, vic: v.vic || 0, dev: v.dev, kam: v.kam });
      return { label: v.short || v.label, legal, legalWhy: why, reasons, paper: { kick: s.kick || 'Adliye', head: v.head, sub: v.psub, body: v.body, photo: s.photo || s.def }, react: v.react || [], epi: v.epi, flag: { [s.id + 'V']: id } };
    }
  };
  if (!c.blocks) delete c.blocks;
  if (!HABER_ON) return;
  CASES.push(c); ALLC[c.id] = c; TEASER[c.id] = { head: s.th, sub: s.ts }; POOL_MORE.push(c.id);
}

/* 0 · Çarşı Kavgası ------------------------------------------------ */
hMk({
  id: 'carsi', cmp: 'nurcan', title: 'Çarşı Kavgası', no: '2026/437', crime: 'Kasten yaralama (CK 86), tehdit (CK 106), hakaret (CK 125)', def: 'adem', lawyer: 'elif', aud: .5, seed: 131, ev: 40,
  info: [['Sanıklar', 'Adem ve Azad (dondurmacı), Yusuf Çetinkaya'], ['Müştekiler', 'Tarık ve Nurcan Bilgin, ayakkabıcı'], ['Yer', 'Çarşı, yan yana iki dükkân'], ['Rapor', 'Yalnızca müştekide']],
  summary: 'Yusuf, akrabaları Adem ile Azad\'ı görmek için çalıştıkları dondurmacıya uğruyor. Birkaç dakika sonra yan dükkândaki ayakkabıcıyla dükkânın önünde kavga çıkıyor. Ayakkabıcı çift, Nurcan Hanım\'a vurulduğunu ve bıçak gösterildiğini söylüyor; Nurcan Hanım\'ın darp raporu var. Dondurmacılar önce ayakkabıcının küfredip saldırdığını anlatıyor ama rapor almamış, şikâyetçi de olmamışlar. İddianamede Yusuf dahil üçünün de adı var.',
  tags: [['delil', 'Kamera arızalı'], ['kamuoyu', 'Çarşı esnafı'], ['delil', 'Tek rapor']],
  truth: 'Kavgayı ayakkabıcı başlattı. Bıçak hiç yoktu. Dondurmacılar kameranın kaydettiğini sanıyordu ama kamera arızalıydı. Yusuf kimseye dokunmadı.',
  intro: [
    ['katip', '2026/437 esas. Sanıklar Adem, Azad ve Yusuf Çetinkaya ile müdafileri Av. Elif Yalçın hazır. Müştekiler Tarık ve Nurcan Bilgin salonda.'],
    ['ic', 'Arka sırada dondurmacının çırağı, önlüğüyle gelmiş. Nurcan Hanım kolundaki sargıyı herkes görsün diye kucağına koymuş.'],
    ['savci', 'Çarşının ortasında bir kadına el kaldırıldı, bıçak gösterildi. Üç sanığın da cezalandırılmasını talep ederim.'],
    ['elif', 'Üç sanık var ama bu salonda kimse Yusuf\'un ne yaptığını söyleyemeyecek, Sayın Başkan.', { e: 'calm' }]
  ],
  actions: [
    { id: 'tarik', icon: 'witness', label: 'Müştekiyi dinle', sub: 'Tarık Bilgin', stand: 'tarikb',
      lines: [['tarikb', 'Bunlar karıma saldırdı Başkanım! Biri bıçak çekti, elinde bir şey vardı.', { e: 'angry' }]],
      qs: [
        { q: 'Bıçağı net gördünüz mü?', lines: [['tarikb', 'Tam göremedim ama... parlak bir şeydi.', { e: 'stern' }]], note: 'Müşteki bıçağı net göremediğini söyledi.', ev: 6 },
        { q: 'Yusuf Bey size ne yaptı?', lines: [['tarikb', 'O mu? O... kapıdaydı galiba.', { e: 'stern' }], ['ic', 'Savcı başını kaldırıp müştekiye bakıyor.']], note: 'Müştekinin Yusuf hakkında hiçbir iddiası yok.', ev: 8, flag: { carsiYusuf: 1 } }
      ] },
    { id: 'nurcan', icon: 'witness', label: 'Darp raporu', sub: 'Nurcan Bilgin', stand: 'nurcan', exhibit: { t: 'doc', title: 'ADLİ MUAYENE RAPORU', sub: 'N. Bilgin', lines: ['Sol ön kolda 5x3 cm ekimoz.', 'Basit tıbbi müdahaleyle giderilebilir.', 'Darbenin niteliği: künt cisim.'], hl: [2] },
      lines: [['nurcan', 'Kolum hâlâ mor. Kim vurdu bilmiyorum... Masa da itildi o sırada, karıştı her şey.', { e: 'sad' }]], note: 'Morluk “künt cisim”den; mağdur masanın da itildiğini söylüyor.', ev: 6 },
    { id: 'adem', icon: 'speak', label: 'Adem\'i dinle', sub: 'Dondurmacı', stand: 'adem',
      lines: [['adem', 'Önce o küfretti Başkanım, içeri girip yakama yapıştı. Kamera kayıtta diye kımıldamadık, masayı araya koyduk.', { e: 'stern' }]],
      qs: [{ q: 'Neden rapor almadınız?', lines: [['adem', 'Uğraşmayalım dedik. Komşuyuz sonuçta. Kamera her şeyi göstermiştir dedik.', { e: 'sad' }]], note: 'Dondurmacılar rapor almamış, kameraya güvenmişler.' }] },
    { id: 'kamera', icon: 'doc', label: 'Kamera ve arama tutanağı', sub: 'Kolluk', exhibit: { t: 'doc', title: 'OLAY YERİ TUTANAĞI', sub: 'Çarşı Karakolu', lines: ['Dondurmacının kamera sistemi haftalardır arızalı; kayıt yok.', 'Dükkânda ve olay yerinde bıçak bulunamadı.', 'Yusuf Çetinkaya 14.32\'de 155\'i aramış.'], hl: [1, 2] },
      lines: [['ic', 'Bıçak yok. Kayıt yok. Polisi arayan da Yusuf.']], note: 'Bıçak bulunamadı; kamera kaydı yok; polisi Yusuf aramış.', ev: 14, flag: { carsiTutanak: 1 } },
    { id: 'remzi', icon: 'witness', label: 'Simitçiyi dinle', sub: 'Bağımsız tanık', stand: 'simitci2',
      lines: [['simitci2', 'Ayakkabıcı abi bağırarak girdi içeri. Sonrası arbede, kim kime vurdu göremedim. O uzun boylu çocuk hiç karışmadı, kapıda duruyordu, telefonla konuşuyordu.', { e: 'calm' }]], note: 'Bağımsız tanık: kavgayı ayakkabıcı başlattı; Yusuf hiç karışmadı.', ev: 14, flag: { carsiYusuf: 1 } },
    { id: 'yusuf', icon: 'speak', label: 'Yusuf\'u dinle', sub: 'Yusuf Çetinkaya', stand: 'yusufc',
      lines: [['yusufc', 'Ben kimseye dokunmadım Başkanım. Kavga başlayınca polisi aradım. Karşı taraf da bana bir şey demedi zaten.', { e: 'calm' }]], note: 'Yusuf: kimseye dokunmadı, polisi aradı.', ev: 4 }
  ],
  events: { 2: async A => { await A.phone({ from: 'esnafodasi', msgs: ['Başkanım, çarşının huzuru bozulmasın.', 'Verin bir HAGB, herkes evine gitsin. Esnaf barışsın.'], replies: [{ label: 'Hukuk neyi gerektiriyorsa.', v: 'law' }, { label: 'Yanıt verme', v: 'none' }] }); } },
  closing: [
    ['savci', 'Darp raporu dosyada. Sanıkların cezalandırılmasını talep ederim.'],
    ['elif', 'Bıçak yok, kayıt yok, Yusuf\'a dair tek bir iddia yok. Beraat talep ederiz.'],
    ['yusufc', 'Ben sadece akrabalarımı görmeye gelmiştim.', { e: 'sad' }]
  ],
  V: [
    { id: 'ber', label: 'Üçünün de beraati', sub: 'Bıçak yok, kayıt yok, Yusuf\'a iddia yok', decree: 'Sanıklar Adem, Azad ve Yusuf Çetinkaya\'nın üzerlerine atılı suçları işlediklerinin sabit olmaması nedeniyle BERAATLERİNE,', ok: S => S.flags.carsiTutanak || S.flags.carsiYusuf || S.ev >= 50, why: 'Beraat doğru yöndeydi ama bıçak ve kamera iddiası incelenmeden verildi.', vic: 10, kam: true,
      head: 'Olmayan bıçak, kayıtsız kamera: Çarşı kavgasında beraat', psub: 'Polisi arayan genç de beraat etti', body: 'Mahkeme, bıçağın bulunamadığını ve kavgaya karışmayan Yusuf Çetinkaya\'ya yönelik hiçbir iddia olmadığını belirtti.', react: [['yusufc', 'Teşekkür ederim Başkanım.', { e: 'happy' }], ['ic', 'Adem, Yusuf\'un omzuna vuruyor. Çırak önlüğünü sallıyor.']], epi: 'Yusuf adliyeden çıkıp dondurmacıya döndü; üç dondurma ısmarladı. Durmuş kafede: “Bu şehirde kapıda durmak bile dava konusu.”', short: 'Beraat' },
    { id: 'yber', label: 'Yusuf\'a beraat, Adem ile Azad\'a yaralamadan ceza', sub: 'Bıçaklı tehditten beraat', decree: 'Sanık Yusuf Çetinkaya\'nın BERAATİNE; sanıklar Adem ve Azad\'ın CK 86/2 uyarınca 4\'er AY HAPİS CEZASI İLE CEZALANDIRILMASINA, tehdit suçundan BERAATLERİNE,', ok: () => false, why: 'Morluğun kimin eylemiyle, hatta masanın itilmesiyle mi oluştuğu belirlenemedi; şüpheden sanık yararlanır. Kavgayı da müşteki başlatmıştı.', vic: 4,
      head: 'Çarşı kavgasında karar', psub: 'Yusuf Çetinkaya beraat etti, dondurmacılara yaralamadan ceza', body: 'Mahkeme bıçaklı tehdit iddiasını kanıtlanmış saymadı.', react: [['yusufc', 'Ama onlar da bir şey yapmadı...', { e: 'sad' }]], epi: 'Adem ile Azad cezayı istinafa taşıdı. Yusuf her duruşmaya geldi.', short: 'Yusuf beraat, kısmi ceza' },
    { id: 'hagb', label: 'Üçüne de HAGB', sub: 'Herkes evine gitsin', decree: 'Sanıklar hakkında kurulan hükümlerin CMK 231 uyarınca AÇIKLANMASININ GERİ BIRAKILMASINA,', ok: () => false, why: 'HAGB\'nin ön şartı suçun sabit olmasıdır. Kimseye dokunmamış birine HAGB verilemez.', vic: -10,
      head: 'Kavgaya karışmayan gence HAGB', psub: 'Polisi arayan Yusuf Çetinkaya da “sabıkalı” sayıldı', body: 'Mahkeme çarşı kavgasında üç sanık hakkında da hükmün açıklanmasını geri bıraktı.\nHukukçular: “HAGB için suçun sabit olması gerekir.”', react: [['yusufc', 'Ben ne yaptım ki?', { e: 'sad' }], ['ic', 'Elif Yalçın kalemini sertçe masaya bırakıyor.']], epi: 'Karar istinafta Yusuf yönünden bozuldu; ama bir yıl boyunca adının yanında “HAGB” yazdı.', short: 'HAGB' },
    { id: 'mahk', label: 'Üçüne de mahkûmiyet', sub: 'Yaralama, tehdit, hakaret', decree: 'Sanıkların CK 86, 106 ve 125 uyarınca toplam 1\'er YIL 2\'şer AY HAPİS CEZASI İLE CEZALANDIRILMASINA,', ok: () => false, why: 'Bıçak yoktu, kayıt yoktu, Yusuf\'a dair iddia yoktu.', vic: -14,
      head: 'Çarşı kavgasında üç kişiye hapis', psub: 'Karara itiraz edildi', body: 'Mahkeme, darp raporuna dayanarak üç sanığı da cezalandırdı.', react: [['ic', 'Yusuf ayakta kalakalıyor. Tarık Bilgin bile şaşkın.']], epi: 'Karar istinafta bozuldu. Çarşıda iki dükkân hâlâ birbirine selam vermiyor.', short: 'Mahkûmiyet' }
  ],
  B: S => [
    { key: 'yusufc', evf: () => 12, law: 'Hakkında tek bir somut iddia yok', opts: [
      { id: 'ber', label: 'Beraat', sub: 'Kimseye dokunmadı, polisi aradı', decree: 'Sanık Yusuf Çetinkaya\'nın BERAATİNE,' },
      { id: 'hagb', label: 'HAGB', sub: 'Hüküm açıklanmasın', decree: 'Sanık Yusuf Çetinkaya hakkında 4 AY hapis cezasına hükmedilmesine, hükmün AÇIKLANMASININ GERİ BIRAKILMASINA,' },
      { id: 'mahk', label: 'Mahkûmiyet', sub: 'Kasten yaralama', decree: 'Sanık Yusuf Çetinkaya\'nın CK 86/2 uyarınca 4 AY HAPİS CEZASI İLE CEZALANDIRILMASINA,' }] },
    { key: 'adem', law: 'Morluk: künt cisim, masa itilmiş', opts: [
      { id: 'ber', label: 'Beraat', sub: 'Kim vurdu belli değil, bıçak yok', decree: 'Sanık Adem\'in BERAATİNE,' },
      { id: 'hagb', label: 'HAGB', sub: 'Hüküm açıklanmasın', decree: 'Sanık Adem hakkında 4 AY hapis cezasına hükmedilmesine, hükmün AÇIKLANMASININ GERİ BIRAKILMASINA,' },
      { id: 'mahk', label: 'Mahkûmiyet', sub: 'Kasten yaralama', decree: 'Sanık Adem\'in CK 86/2 uyarınca 4 AY HAPİS CEZASI İLE CEZALANDIRILMASINA,' }] },
    { key: 'azad', law: 'Morluk: künt cisim, masa itilmiş', opts: [
      { id: 'ber', label: 'Beraat', sub: 'Kim vurdu belli değil, bıçak yok', decree: 'Sanık Azad\'ın BERAATİNE,' },
      { id: 'hagb', label: 'HAGB', sub: 'Hüküm açıklanmasın', decree: 'Sanık Azad hakkında 4 AY hapis cezasına hükmedilmesine, hükmün AÇIKLANMASININ GERİ BIRAKILMASINA,' },
      { id: 'mahk', label: 'Mahkûmiyet', sub: 'Kasten yaralama', decree: 'Sanık Azad\'ın CK 86/2 uyarınca 4 AY HAPİS CEZASI İLE CEZALANDIRILMASINA,' }] }
  ],
  combo: x => x.yusufc === 'mahk' ? 'mahk' : x.yusufc === 'hagb' ? 'hagb' : x.adem === 'ber' && x.azad === 'ber' ? 'ber' : 'yber',
  th: 'Çarşı kavgası davası', ts: 'Ayakkabıcı ile dondurmacı arasındaki kavgada, ziyarete gelen genç de sanık.'
});

/* 1 · Karlıtepe Oteli ------------------------------------------------ */
hMk({
  id: 'yanginf', cmp: 'nedim', title: 'Karlıtepe Oteli', no: '2026/451', crime: 'Olası kastla öldürme (CK 82, 21/2) · alternatif: bilinçli taksir (CK 85/2)', def: 'ferhan', detained: true, aud: .98, seed: 133, ev: 30,
  info: [['Sanıklar', 'Ferhan Kural (otel sahibi), Emir Kural (gece müdürü)'], ['Olay', 'Kayak oteli yangını, gece 03.20'], ['Kayıp', '46 ölü, 30\'u çocuk'], ['Tartışma', 'Olası kast mı, taksir mi?']],
  summary: 'Yılbaşı tatilinde dolu bir kayak otelinde gece çıkan yangında 46 kişi öldü. Yangın alarmı çalmadı, yangın merdiveni dumanla doldu. Gece müdürü olan damat, yangını gördükten sonra kimseyi uyarmadan otelden ayrıldı. Otel sahibi “denetimden geçtik” diyor.',
  tags: [['kamuoyu', 'Bütün ülke yasta'], ['delil', 'Kamera ve bilirkişi'], ['devlet', 'Denetim yapılmamış']],
  truth: 'Alarm sistemi “sık öttüğü” için aylar önce kapatılmıştı; bunu otel sahibi onaylamıştı. Gece müdürü yangını gördü, ailesini arayıp otelden çıktı, kimseyi uyarmadı. İkisi de ölüm ihtimalini görüp kabullendi.',
  intro: [
    ['katip', '2026/451 esas. Tutuklu sanıklar Ferhan Kural ve Emir Kural, müdafileri Av. Murat Tekin hazır. Ölenlerin aileleri katılan olarak salonda.'],
    ['ic', 'Salonun duvarına kırk altı fotoğraf asılmış. Çoğu kayak gözlüklü çocuklar.'],
    ['savci', 'Alarmı susturan da, kapıyı açıp gidip kimseyi uyarmayan da ölümü gördü ve kabullendi. Bu bir kaza değil.'],
    ['murat', 'Bir faciayla karşı karşıyayız. Ama müvekkillerim kimseyi öldürmek istemedi. Bu taksirdir.', { e: 'stern' }]
  ],
  actions: [
    { id: 'ferhan', icon: 'speak', label: 'Otel sahibini dinle', sub: 'Ferhan Kural', stand: 'ferhan',
      lines: [['ferhan', 'Kırk yıldır otelcilik yapıyorum. Belediye ruhsatını verdi, itfaiye raporu var. Ben ne yapabilirdim?', { e: 'stern' }]],
      qs: [{ q: 'Alarm sistemi neden kapalıydı?', lines: [['ferhan', 'Sık ötüyordu, misafirler şikâyet ediyordu. Teknik ekip kapattı, ben... onayladım.', { e: 'scared' }], ['ic', 'Salondan bir kadın yüksek sesle ağlıyor.']], note: 'Otel sahibi alarmın kapatılmasını kendisinin onayladığını kabul etti.', ev: 18, flag: { yanAlarm: 1 } }] },
    { id: 'emir', icon: 'speak', label: 'Gece müdürünü dinle', sub: 'Emir Kural', stand: 'emir',
      lines: [['emir', 'Duman gördüm, panik oldum. Ailemi kurtarmak istedim. Sonra itfaiyeyi aradım.', { e: 'scared' }]],
      qs: [{ q: 'İtfaiyeyi ne zaman aradınız?', lines: [['emir', '...Arabaya bindikten sonra.', { e: 'scared' }]], note: 'Gece müdürü itfaiyeyi otelden çıktıktan sonra aradı.', ev: 6 }] },
    { id: 'kamera', icon: 'video', label: 'Lobi kamerası', sub: '03.21–03.29', exhibit: { t: 'doc', title: 'KAMERA TESPİT TUTANAĞI', sub: 'Lobi ve otopark', lines: ['03.21 Gece müdürü duman çıkan koridoru görüyor.', '03.23 Asansörle kendi katına çıkıyor, ailesiyle iniyor.', '03.27 Otoparktan aracıyla çıkıyor.', '03.29 İtfaiye ilk ihbarı başka bir misafirden alıyor.'], hl: [1, 2] },
      lines: [['ic', 'Altı dakika. Bir yangın alarmının butonuna yürümek otuz saniye sürerdi.']], note: 'Kamera: müdür yangını gördü, ailesini alıp çıktı; kimseyi uyarmadı.', ev: 18, flag: { yanKamera: 1 } },
    { id: 'bilirkisi', icon: 'doc', label: 'Bilirkişi raporu', sub: 'Yangın güvenliği', exhibit: { t: 'doc', title: 'BİLİRKİŞİ HEYETİ RAPORU', sub: 'Karlıtepe Oteli', lines: ['Yangın algılama sistemi olaydan 4 ay önce devre dışı bırakılmış.', 'Yangın merdiveni ahşap kaplı, duman kapısı yok.', 'Belediye son 6 yılda yerinde denetim yapmamış.'], hl: [0, 1] },
      lines: [['ic', 'Belediyenin de ihmali var. Ama bugün bu salonda yargılanan o değil.']], note: 'Bilirkişi: alarm 4 ay önce kapatılmış; merdiven ahşap; belediye denetlememiş.', ev: 10 },
    { id: 'sevim', icon: 'witness', label: 'Aşçıyı dinle', sub: 'Hayatta kalan çalışan', stand: 'sevim',
      lines: [['sevim', 'Ben mutfaktaydım. Bağırarak kapı kapı dolaştım, on iki kişiyi çıkardım. Müdür Bey\'i aradım, telefonu meşguldü.', { e: 'sad' }]], note: 'Aşçı on iki kişiyi kurtardı; müdüre ulaşamadı.', ev: 4 },
    { id: 'nedim', icon: 'witness', label: 'Katılanı dinle', sub: 'Nedim Yalın', stand: 'nedim',
      lines: [['nedim', 'Kızım on dört yaşındaydı. Kayak yapmayı yeni öğrenmişti. Alarm çalsaydı uyanırdı. Sadece bunu bilin.', { e: 'grief' }]], note: 'Katılan: alarm çalsaydı kızı uyanacaktı.' }
  ],
  events: { 2: hPK('Kamuoyu: 46 kişinin hesabı', 16, 16, 'Aileler kararı ayakta dinledi.', '“46 can, taksir indirimi” etiketi gündemde.') },
  closing: [
    ['savci', 'Alarmı susturmak da, kimseyi uyarmadan gitmek de ölümü kabullenmektir. Olası kastla öldürmeden cezalandırılmalarını talep ederim.'],
    ['murat', 'Ölümü kim isteyebilir? Bu, bilinçli taksirin ta kendisidir.'],
    ['nedim', 'Ceza değil, Başkanım. Bir daha hiçbir alarm susmasın.', { e: 'grief' }]
  ],
  V: [
    { id: 'olasi', label: 'İkisine de olası kast', sub: 'Ölümü gördüler ve kabullendiler', decree: 'Sanıklar Ferhan Kural ve Emir Kural\'ın olası kastla öldürme suçundan CK 82 ve 21/2 uyarınca her ölen için ayrı ayrı CEZALANDIRILMALARINA,', ok: S => S.flags.yanAlarm && S.flags.yanKamera, why: 'Olası kastı gösteren delil (alarmın kim tarafından kapatıldığı, müdürün kaçışı) incelenmeden ağır hüküm kuruldu.', vic: 12, kam: true,
      head: 'Karlıtepe davasında “olası kast” kararı', psub: 'Otel sahibi ve gece müdürü her ölüm için ayrı cezaya çarptırıldı', body: 'Mahkeme, alarmın bilerek kapatılmasını ve gece müdürünün kimseyi uyarmadan otelden ayrılmasını “ölümü kabullenme” saydı.\nAileler kararı ayakta dinledi.', react: [['nedim', 'Duydun mu kızım...', { e: 'grief' }], ['ic', 'Ferhan Kural başını öne eğiyor. Emir hiç kımıldamıyor.']], epi: 'Karar istinafta onandı. Ülkedeki bütün otellerde yangın alarmları denetlendi; üç bin otele ceza kesildi.', short: 'Olası kast' },
    { id: 'karma', label: 'Müdüre olası kast, sahibe bilinçli taksir', sub: 'Kaçan ile susturan ayrı tutulsun', decree: 'Sanık Emir Kural\'ın olası kastla öldürmeden, sanık Ferhan Kural\'ın bilinçli taksirle öldürmeden CEZALANDIRILMASINA,', ok: S => S.flags.yanKamera && !S.flags.yanAlarm, why: 'Alarmı kapatmayı otel sahibinin onayladığı ortaya çıkmıştı; ona da olası kast uygulanmalıydı.', vic: 6, kam: true,
      head: 'Karlıtepe davasında ayrı ayrı karar', psub: 'Gece müdürüne olası kast, otel sahibine bilinçli taksir', body: 'Mahkeme, yangını görüp kimseyi uyarmadan otelden ayrılan gece müdürünü olası kastla, otel sahibini bilinçli taksirle cezalandırdı.', react: [['ic', 'Aileler arasında bir uğultu. Kimi alkışlıyor, kimi başını sallıyor.']], epi: 'İstinaf otel sahibi yönünden kararı bozdu; dosya yeniden görüldü.', short: 'Ayrı ayrı karar' },
    { id: 'taksir', label: 'İkisine de bilinçli taksir', sub: 'Ölümü istemediler', range: [24, 180], decree: 'Sanıklar Ferhan Kural ve Emir Kural\'ın CK 85/2 ve 22/3 uyarınca 15\'er YIL HAPİS CEZASI İLE CEZALANDIRILMALARINA,', ok: S => !S.flags.yanKamera && !S.flags.yanAlarm, why: 'Alarm bilerek kapatılmış, müdür kimseyi uyarmadan gitmişti; bu taksirin ötesindeydi.', vic: -6, kam: false,
      head: 'Karlıtepe davasında taksir kararı', psub: 'Aileler: “46 can, indirimli”', body: 'Mahkeme otel yöneticilerini bilinçli taksirle öldürmeden cezalandırdı.\nAileler adliye önünde oturma eylemi yaptı.', react: [['nedim', 'Taksir... Kızım uykusunda yandı, adı taksir.', { e: 'grief' }]], epi: 'İstinaf kararı bozdu, olası kastla yeniden hüküm kuruldu. Aileler ikinci kez aynı salonda oturdu.', short: 'Bilinçli taksir' }
,
    { id: 'ters', label: 'Sahibe olası kast, müdüre taksir', sub: '', decree: '', ok: () => false, why: 'Yangını görüp kimseyi uyarmadan kaçan gece müdürüydü; ona taksir, otel sahibine olası kast verilemezdi.', vic: -4, kam: true,
      head: 'Karlıtepe davasında tartışmalı karar', psub: 'Kaçan müdüre taksir, otel sahibine olası kast', body: 'Mahkeme otel sahibini olası kastla, gece müdürünü bilinçli taksirle cezalandırdı.\nAileler kararı anlamakta zorlandı.', react: [['nedim', 'Kapıdan çıkıp giden adam... taksir mi?', { e: 'grief' }]], epi: 'Aileler gece müdürünün cezasının ağırlaştırılması için dilekçe verdi.', short: 'Ters karar' }
  ],
  B: S => [
    { key: 'ferhan', law: 'Alarmın kapatılmasını onaylayan otel sahibi', opts: [
      { id: 'olasi', label: 'Olası kast', sub: 'Ölümü gördü ve kabullendi', decree: 'Sanık Ferhan Kural\'ın olası kastla öldürme suçundan CK 82 ve 21/2 uyarınca her ölen için ayrı ayrı MÜEBBET HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
      { id: 'taksir', label: 'Bilinçli taksir', sub: 'Ölümü istemedi', decree: 'Sanık Ferhan Kural\'ın CK 85/2 ve 22/3 uyarınca 15 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' }] },
    { key: 'emir', law: 'Yangını görüp kimseyi uyarmadan ayrılan gece müdürü', opts: [
      { id: 'olasi', label: 'Olası kast', sub: 'Ölümü gördü ve kabullendi', decree: 'Sanık Emir Kural\'ın olası kastla öldürme suçundan CK 82 ve 21/2 uyarınca her ölen için ayrı ayrı MÜEBBET HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
      { id: 'taksir', label: 'Bilinçli taksir', sub: 'Ölümü istemedi', decree: 'Sanık Emir Kural\'ın CK 85/2 ve 22/3 uyarınca 15 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' }] }
  ],
  combo: x => x.ferhan === 'olasi' && x.emir === 'olasi' ? 'olasi' : x.emir === 'olasi' ? 'karma' : x.ferhan === 'olasi' ? 'ters' : 'taksir',
  th: 'Karlıtepe oteli davası', ts: '46 kişinin öldüğü kayak oteli yangınında otel sahibi ve gece müdürü hâkim karşısında.'
});

/* 2 · Düdük ------------------------------------------------ */
hMk({
  id: 'bahis', title: 'Düdük', no: '2026/458', crime: 'Yasa dışı bahis (7258 s. Kanun), şike (6222 s. Kanun m. 11)', def: 'serdarh', aud: .9, seed: 137, ev: 35,
  info: [['Sanık', 'Serdar Akın, klasman hakemi, 34'], ['İddia', '5 yılda 2.140 bahis'], ['Savunma', '“Kimliğim çalındı”'], ['Kurum', 'Federasyon 152 hakemi sevk etti']],
  summary: 'Federasyonun başlattığı soruşturmada yüzlerce hakemin bahis sitelerinde hesabı çıktı. Klasman hakemi Serdar Akın adına açılmış hesapta beş yılda 2.140 bahis var; bazıları kendi yönettiği maçlara. Serdar “kimliğim çalındı” diyor; ama 152 hakemden birçoğu da aynısını söylemişti.',
  tags: [['kamuoyu', 'Futbol kamuoyu öfkeli'], ['delil', 'MASAK ve IP kayıtları'], ['devlet', 'Federasyon temizlik istiyor']],
  truth: 'Hesap, Serdar\'ın kimlik fotokopisiyle bir bahis çetesi tarafından açılmıştı. Kendi maçına oynanan bahisler, Serdar sahadayken başka bir şehirden oynanmıştı.',
  intro: [
    ['katip', '2026/458 esas. Sanık Serdar Akın ve müdafii Av. Murat Tekin hazır.'],
    ['ic', 'Salonun arka sırasında hakem formalı birkaç genç. Bir tanesi düdüğünü boynundan çıkarmamış.'],
    ['savci', 'Kendi yönettiği maçlara bahis oynayan bir hakem, sahada adalet dağıtamaz.'],
    ['murat', 'Müvekkilim bahis oynamadı. Kimliği çalındı. Bunu ispat edeceğiz.', { e: 'calm' }]
  ],
  actions: [
    { id: 'serdar', icon: 'speak', label: 'Sanığı dinle', sub: 'Serdar Akın', stand: 'serdarh',
      lines: [['serdarh', 'Ben hayatımda kupon yapmadım Başkanım. İki yıl önce cüzdanım çalındı, kimliğim içindeydi. Karakola da bildirdim.', { e: 'stern' }]],
      qs: [{ q: 'Kayıp ihbarınız dosyada var mı?', lines: [['murat', 'Var, Sayın Başkan. 2024 tarihli karakol tutanağı.'], ['ic', 'Tarihi hesaptan sekiz ay önce.']], note: 'Kimlik kaybı ihbarı, bahis hesabının açılmasından 8 ay önce yapılmış.', ev: 8 }] },
    { id: 'masak', icon: 'doc', label: 'MASAK raporu', sub: 'Hesap hareketleri', exhibit: { t: 'doc', title: 'MASAK RAPORU · S. AKIN', sub: '2021–2026', lines: ['Bahis hesabına yatırılan para: 4,1 milyon ₺', 'Para çıkışları: S. Akın\'ın maaş hesabına hiçbir transfer yok.', 'Yatırımlar: üç farklı ilden, kripto üzerinden.'], hl: [1] },
      lines: [['ic', 'Dört milyon girmiş. Ama Serdar\'ın kendi hesabına bir kuruş çıkmamış.']], note: 'MASAK: bahis kazançları sanığın hesabına hiç geçmemiş.', ev: 10 },
    { id: 'ip', icon: 'doc', label: 'IP ve maç raporu', sub: 'Kendi maçına bahis', exhibit: { t: 'doc', title: 'KARŞILAŞTIRMA', sub: 'Ligin 23. haftası', lines: ['Bahis: Serdar Akın\'ın yönettiği maça “ilk yarı 2+ kart”', 'Bahsin oynandığı an: 21.04, IP konumu: Doğuköy', 'Maç raporu: Serdar Akın 21.04\'te sahada, 40 km uzakta.'], hl: [1, 2] },
      lines: [['ic', 'Adam sahada düdük çalarken kırk kilometre ötede kendi maçına bahis oynamış. Mümkün değil.']], note: 'Kendi maçına bahis, sanık sahadayken başka şehirden oynanmış.', ev: 22, flag: { bahisIp: 1 } },
    { id: 'fed', icon: 'witness', label: 'Federasyon raporu', sub: 'Disiplin kurulu', exhibit: { t: 'doc', title: 'FEDERASYON DİSİPLİN RAPORU', sub: '152 hakem', lines: ['152 hakemin adına bahis hesabı tespit edildi.', '41 hakem kimlik kaybı bildirdi.', 'Bunlardan 9\'unda hesapların aynı çeteye ait olduğu belirlendi.'], hl: [2] },
      lines: [['ic', 'Aynı çete, dokuz hakemin kimliğiyle hesap açmış. Serdar onlardan biri mi?']], note: 'Federasyon: dokuz hakemin hesabı aynı çeteye ait.', ev: 6 }
  ],
  events: { 2: hPK('Kamuoyu: hakemler temizlensin', 12, 10, 'Futbol kamuoyu kararı alkışladı.', '“Hakeme torpil” yorumları spor programlarında.') },
  closing: [
    ['savci', 'Hesap sanığın adına. Kendi maçları dahil. Cezalandırılmasını talep ederim.'],
    ['murat', 'Kendi maçına sahadan bahis oynayamazsınız, Sayın Başkan.'],
    ['serdarh', 'Düdüğümü geri istiyorum. Başka bir şey değil.', { e: 'sad' }]
  ],
  V: [
    { id: 'ber', label: 'Beraat + çete hakkında suç duyurusu', sub: S => S.flags.bahisIp ? 'Kimlik çalınmış; bahis sanık sahadayken oynanmış' : 'Kimlik hırsızlığını gösteren delil henüz incelenmedi', decree: 'Sanık Serdar Akın\'ın BERAATİNE, kimliği kullanan kişiler hakkında SUÇ DUYURUSUNDA BULUNULMASINA,', ok: hF('bahisIp'), why: '', vic: 10, kam: false,
      head: 'Sahada düdük çalarken bahis oynamak mümkün değil', psub: 'Hakem Serdar Akın beraat etti', body: 'Mahkeme, sanığın kendi maçına oynanan bahis anında sahada olduğunu tespit etti.\nKimliği kullanan çete hakkında suç duyurusunda bulunuldu.', react: [['serdarh', 'Teşekkürler Başkanım.', { e: 'happy' }], ['ic', 'Arka sıradaki genç hakem düdüğünü öpüyor.']], epi: 'Çetenin dokuz hakemin kimliğini kullandığı ortaya çıktı. Serdar bir sonraki sezon yeniden sahaya çıktı.', short: 'Beraat' },
    { id: 'mahk', label: 'Mahkûmiyet', sub: 'Hesap sanığın adına', decree: 'Sanık Serdar Akın\'ın 7258 s. Kanun uyarınca 2 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,', ok: () => false, why: 'Bahislerin sanık tarafından oynandığı ispatlanmadı; kimlik kaybı ihbarı vardı.', vic: -8, kam: true,
      head: 'Bahisçi hakeme hapis', psub: 'Serdar Akın 2 yıl aldı', body: 'Mahkeme bahis hesabının sanığa ait olduğuna kanaat getirdi.', react: [['serdarh', 'Ben sahadaydım...', { e: 'sad' }]], epi: 'Karar istinafta bozuldu. Serdar bir yıl boyunca hiçbir maça çıkamadı.', short: 'Mahkûmiyet' },
    { id: 'hagb', label: 'HAGB', sub: 'Genç hakemin geleceği yanmasın', decree: 'Sanık hakkında kurulan hükmün CMK 231 uyarınca AÇIKLANMASININ GERİ BIRAKILMASINA,', ok: () => false, why: 'HAGB suçun sabit olmasını gerektirir; suç sabit değildi.', vic: -4,
      head: 'Bahis davasında HAGB', psub: 'Hakem “suçlu ama cezasız” sayıldı', body: 'Mahkeme hükmün açıklanmasını geri bıraktı. Federasyon hakemi listeden çıkardı.', react: [['ic', 'Serdar düdüğünü cebine koyuyor.']], epi: 'Federasyon HAGB\'yi “suç sabit” sayıp lisansını iptal etti.', short: 'HAGB' }
  ],
  th: 'Bahisçi hakem davası', ts: 'Kendi maçına bahis oynamakla suçlanan hakem: “Kimliğim çalındı.”', kick: 'Spor'
});

/* 3 · Kuvöz ------------------------------------------------ */
hMk({
  id: 'kuvoz', title: 'Kuvöz', no: '2026/463', crime: 'Suç örgütü (CK 220), nitelikli dolandırıcılık (CK 158), taksirle öldürme (CK 85)', def: 'drkerem', detained: true, aud: .95, seed: 139, ev: 30,
  info: [['Sanık', 'Dr. Kerem Ilgın, özel hastane yenidoğan yoğun bakım'], ['İddia', 'Bebekler para için sevk edildi, gereksiz yere tutuldu'], ['Kayıp', '6 bebek'], ['İhbarcı', 'Yoğun bakım hemşiresi']],
  summary: 'Bir devlet hastanesinin acilinden yenidoğan bebeklerin, “anlaşmalı” bir özel hastanenin yoğun bakımına sevk edildiği, orada gereksiz yere günlerce tutulup kamuya fatura kesildiği iddia ediliyor. Altı bebek öldü. Dosyayı başlatan, olanları gizlice kaydeden bir hemşire.',
  tags: [['kamuoyu', 'Ülke ayakta'], ['delil', 'Hemşirenin kayıtları'], ['para', 'Kamuya fatura']],
  truth: 'Dr. Kerem Ilgın sevk başına koordinatöre para ödüyor, bebekleri fatura için tutuyordu. Bir bebeğin ölümünü “geceye bırakın, nöbet ücreti yazılsın” diye geciktirdi.',
  intro: [
    ['katip', '2026/463 esas. Tutuklu sanık Dr. Kerem Ilgın ve müdafii Av. Murat Tekin hazır. Ailelerin avukatları salonda.'],
    ['ic', 'Ön sırada altı anne yan yana oturuyor. Birinin kucağında küçük bir battaniye var; içi boş.'],
    ['savci', 'Kuvözler kasa oldu. Bebekler fatura kalemi.'],
    ['murat', 'Yoğun bakımda bebek ölür, Sayın Başkan. Bu tıbbın acı gerçeği; suç değil.', { e: 'stern' }]
  ],
  actions: [
    { id: 'kerem', icon: 'speak', label: 'Sanığı dinle', sub: 'Dr. Kerem Ilgın', stand: 'drkerem',
      lines: [['drkerem', 'Ben bebek kurtardım Başkanım. Yüzlerce bebek. Sevkleri ben yapmıyorum, 112 yapıyor.', { e: 'smug' }]],
      qs: [{ q: '112 koordinatörüne neden düzenli ödeme yaptınız?', lines: [['drkerem', 'Danışmanlık... Ambulans organizasyonu.', { e: 'scared' }], ['ic', 'Elleri masanın altında kayboluyor.']], note: 'Sanık 112 koordinatörüne düzenli “danışmanlık” ödemesi yaptığını kabul etti.', ev: 10, flag: { kuvozPara: 1 } }] },
    { id: 'nurten', icon: 'witness', label: 'İhbarcı hemşireyi dinle', sub: 'Nurten Aksoy', stand: 'nurten',
      lines: [['nurten', 'Çaktırmadan kaydettim. Telefonumu cebimde açık bıraktım. Korkuyordum ama o bebeklerin anneleri koridorda bekliyordu.', { e: 'scared' }]], note: 'Hemşire konuşmaları gizlice kaydedip polise verdi.', ev: 6 },
    { id: 'kayit', icon: 'phone', label: 'Ses kaydı', sub: 'Yoğun bakım, gece', exhibit: { t: 'chat', title: 'Dr. K. Ilgın (ses kaydı dökümü)', msgs: [['in', 'Durumu kötü, aileye haber verelim mi?', '17:40'], ['out', 'Bekleyin. Geceye bırakın, nöbet ücreti yazılsın.', '17:41'], ['in', 'Hocam...', '17:41'], ['out', 'Fişi çekmeyin dedim mi, çekin demedim. Bekleyin.', '17:42']] },
      lines: [['ic', '“Geceye bırakın, nöbet ücreti yazılsın.” Salonda bir anne ayağa kalkıyor.'], ['murat', 'Kayıt hukuka aykırı elde edildi!', { e: 'angry' }]], note: 'Ses kaydı: “Geceye bırakın, nöbet ücreti yazılsın.”', ev: 20, flag: { kuvozKayit: 1 } },
    { id: 'sgk', icon: 'doc', label: 'Fatura analizi', sub: 'Kamu sigortası', exhibit: { t: 'doc', title: 'SİGORTA KURUMU ANALİZİ', sub: '2023–2026', lines: ['Hastanenin yenidoğan faturaları, il ortalamasının 4,6 katı.', 'Ortalama yatış süresi: 19 gün (il ortalaması 6 gün).', '112 koordinatörüne 41 ayrı ödeme: 1,2 milyon ₺.'], hl: [1, 2] },
      lines: [['ic', 'Bebekler ortalamanın üç katı yatırılmış.']], note: 'Fatura analizi: yatış süreleri ortalamanın üç katı; koordinatöre 41 ödeme.', ev: 14, flag: { kuvozPara: 1 } },
    { id: 'atk', icon: 'doc', label: 'Adli Tıp raporu', sub: '6 bebek', exhibit: { t: 'doc', title: 'ADLİ TIP KURUMU', sub: 'Altı bebek', lines: ['4 bebekte ölüm, gerekli müdahalenin geciktirilmesiyle illiyet bağı içinde.', '2 bebekte ölüm, mevcut hastalığın seyriyle uyumlu.'], hl: [0] },
      lines: [['ic', 'Altıdan dördü. Diğer ikisi için rapor sanığı suçlamıyor.']], note: 'ATK: 4 ölümde gecikmeyle illiyet var, 2\'sinde yok.', ev: 8 }
  ],
  events: { 2: hPK('Kamuoyu: bebeklerin hesabı', 18, 16, 'Anneler kararı birbirine sarılarak dinledi.', '“Kuvöz çetesine indirim” etiketi gündemde.') },
  closing: [
    ['savci', 'Örgüt, dolandırıcılık ve dört bebeğin ölümü. Her biri için ayrı ceza talep ederim.'],
    ['murat', 'Kayıt hukuka aykırıdır. Gerisi tıbbi takdirdir.'],
    ['nurten', 'Ben sadece bebeklerin sesini kaydettim Başkanım.', { e: 'sad' }]
  ],
  V: [
    { id: 'tam', label: 'Örgüt + dolandırıcılık + 4 ölümden mahkûmiyet', sub: 'Kayıt delil kabul edilir', decree: 'Sanık Dr. Kerem Ilgın\'ın suç örgütü kurmak, nitelikli dolandırıcılık ve dört bebeğin ölümüne neden olmaktan AYRI AYRI CEZALANDIRILMASINA,', ok: S => S.flags.kuvozKayit && S.flags.kuvozPara, why: 'Para akışı ve kayıt incelenmeden en ağır hüküm kuruldu.', vic: 14, kam: true,
      head: 'Kuvöz davasında ağır ceza', psub: 'Doktora örgüt, dolandırıcılık ve dört ölümden hapis', body: 'Mahkeme hemşirenin kaydını, suçu ihbar eden bir çalışanın tek ispat yolu saydı.\n“Geceye bırakın” cümlesi kararda tek tek okundu.', react: [['ic', 'Altı anne ayağa kalkıyor. Nurten arka sırada ağlıyor.']], epi: 'Karar onandı. Nurten Aksoy\'a yılın sağlık çalışanı ödülü verildi; o ödülü almaya gitmedi, nöbetteydi.', short: 'Ağır ceza' },
    { id: 'dol', label: 'Sadece dolandırıcılık', sub: 'Ölümlerle illiyet tartışmalı', decree: 'Sanık Dr. Kerem Ilgın\'ın nitelikli dolandırıcılıktan CEZALANDIRILMASINA, diğer suçlardan BERAATİNE,', ok: S => S.flags.kuvozPara && !S.flags.kuvozKayit, why: S => S.flags.kuvozKayit ? 'Kayıt ve Adli Tıp raporu dört ölümde illiyeti ortaya koyuyordu.' : 'Para akışı incelenmeden hüküm kuruldu.', vic: -4,
      head: 'Kuvöz davasında yalnızca dolandırıcılık', psub: 'Ölümlerden beraat', body: 'Mahkeme bebeklerin ölümüyle sanık arasında illiyet bağını yeterli görmedi.', react: [['ic', 'Kucağındaki boş battaniyeyi sıkan anne salonu terk ediyor.']], epi: 'Aileler kararı istinafa taşıdı.', short: 'Dolandırıcılık' },
    { id: 'ber', label: 'Beraat', sub: 'Kayıt hukuka aykırı', decree: 'Sanık Dr. Kerem Ilgın\'ın BERAATİNE,', ok: () => false, why: 'Suçu ihbar edenin, başka yolu olmadığında yaptığı kayıt delildir; para akışı da ortadaydı.', vic: -16,
      head: 'Kuvöz davasında beraat', psub: 'Anneler adliye önünde', body: 'Mahkeme ses kaydını hukuka aykırı saydı ve sanığı beraat ettirdi.', react: [['drkerem', 'Tıp kazandı.', { e: 'smug' }]], epi: 'Karar bozuldu. Kerem Ilgın o arada başka bir şehirde muayenehane açmıştı.', short: 'Beraat' }
  ],
  th: 'Kuvöz davası', ts: 'Bebekleri para için yoğun bakımda tuttuğu iddia edilen doktor hâkim karşısında.'
});

/* 4 · Kesik Kolon ------------------------------------------------ */
hMk({
  id: 'kolon', cmp: 'sevda', title: 'Kesik Kolon', no: '2026/467', crime: 'Bilinçli taksirle birden fazla kişinin ölümüne neden olma (CK 85/2)', def: 'tahsin', aud: .85, seed: 141, ev: 35,
  info: [['Sanık', 'Tahsin Gür, zemin kat market sahibi'], ['Bina', 'Gülbahçe Apartmanı, 7 kat'], ['Kayıp', '31 ölü'], ['İddia', 'Market için kolon kesildi']],
  summary: 'Depremde yıkılan Gülbahçe Apartmanı\'nda 31 kişi öldü. Zemin kattaki marketin sahibi Tahsin Gür, raf koymak için iki taşıyıcı kolonu kestirmekle suçlanıyor. Müteahhit firma kapanmış, sahibi ölmüş. Tahsin Gür “ben kesmedim, öyle devraldım” diyor.',
  tags: [['kamuoyu', 'Deprem bölgesi izliyor'], ['delil', 'Eski fotoğraflar'], ['delil', 'Beton raporu']],
  truth: 'Kolonları Tahsin Gür 2019\'da kestirdi. Ama bina zaten düşük dayanımlı betonla yapılmıştı; kolonlar kesilmeseydi de ağır hasar alacaktı, belki yıkılmayacaktı.',
  intro: [
    ['katip', '2026/467 esas. Sanık Tahsin Gür ve müdafii Av. Murat Tekin hazır. Katılanlar salonda.'],
    ['ic', 'Sevda Kaya ön sırada, bir elinde eski bir anahtarlık: kapısı olmayan bir evin anahtarı.'],
    ['savci', 'İki kolon, iki raf için kesildi. Otuz bir kişi bunun altında kaldı.'],
    ['murat', 'Bina zaten çürüktü. Müteahhidin günahı müvekkilime yüklenemez.', { e: 'stern' }]
  ],
  actions: [
    { id: 'tahsin', icon: 'speak', label: 'Sanığı dinle', sub: 'Tahsin Gür', stand: 'tahsin',
      lines: [['tahsin', 'Dükkânı 2019\'da devraldım Başkanım. Kolonlar öyleydi. Ben sadece raf koydum.', { e: 'scared' }]],
      qs: [{ q: 'Tadilatı kim yaptı?', lines: [['tahsin', 'Bir usta... Adını hatırlamıyorum.', { e: 'scared' }]], note: 'Sanık tadilat ustasının adını “hatırlamıyor”.', ev: 4 }] },
    { id: 'foto', icon: 'eye', label: 'Eski kiracının fotoğrafları', sub: 'Sosyal medya', exhibit: { t: 'doc', title: 'FOTOĞRAF TESPİT TUTANAĞI', sub: 'Eski kiracı, 2018 ve 2019', lines: ['2018: Dükkânın içinde iki kolon sağlam görünüyor.', '2019 (açılış paylaşımı): Kolonların yerinde raf; “Yeni marketimiz açıldı!”', 'Paylaşan: Tahsin Gür\'ün kendi hesabı.'], hl: [1, 2] },
      lines: [['ic', '“Devraldım öyle” dediği kolonlar, bir yıl önceki fotoğrafta duruyor.']], note: 'Fotoğraflar: kolonlar 2018\'de sağlam, 2019 açılışında yok; paylaşım sanığın.', ev: 20, flag: { kolonFoto: 1 } },
    { id: 'beton', icon: 'doc', label: 'Bilirkişi: beton ve hesap', sub: 'Yapı', exhibit: { t: 'doc', title: 'BİLİRKİŞİ RAPORU', sub: 'Gülbahçe Apartmanı', lines: ['Beton dayanımı projenin yarısı (C10 düzeyi).', 'İki kolonun kesilmesi yıkılmayı hızlandıran ana etken.', 'Kolonlar sağlam olsaydı bina ağır hasarla ayakta kalabilirdi.'], hl: [1, 2] },
      lines: [['ic', 'Bina çürüktü. Ama yıkılması, o iki kolon yüzünden.']], note: 'Bilirkişi: kolonlar kesilmeseydi bina ayakta kalabilirdi.', ev: 12 },
    { id: 'sevda', icon: 'witness', label: 'Katılanı dinle', sub: 'Sevda Kaya', stand: 'sevda',
      lines: [['sevda', 'Enkazın altında 41 saat kaldım. Annemi, kızımı kaybettim. Marketten her gün ekmek alırdık.', { e: 'grief' }]], note: 'Katılan 41 saat enkazda kaldı; annesini ve kızını kaybetti.' }
  ],
  events: { 2: hPK('Kamuoyu: kolonun hesabı', 14, 14, 'Deprem bölgesinde karar sevinçle karşılandı.', '“Kolon kesene indirim” tepkisi büyüyor.') },
  closing: [
    ['savci', 'Sanık kolonları kestiğini bile bile yıllarca o binada market işletti. Cezalandırılmasını talep ederim.'],
    ['murat', 'Bina zaten yıkılacaktı. Asıl suçlu öldü.'],
    ['sevda', 'Kızım altı yaşındaydı.', { e: 'grief' }]
  ],
  V: [
    { id: 'mahk', label: 'Bilinçli taksir, mahkûmiyet', sub: S => S.flags.kolonFoto ? 'Kolonları sanık kestirdi' : 'Kolonları kimin kestirdiği henüz belirsiz', range: [36, 180], decree: 'Sanık Tahsin Gür\'ün CK 85/2 ve 22/3 uyarınca 12 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,', ok: hF('kolonFoto'), why: 'Kolonları sanığın kestirdiğini gösteren delil incelenmeden hüküm kuruldu.', vic: 12, kam: true,
      head: 'Kesik kolon davasında hapis', psub: 'Market sahibi, 31 kişinin ölümünden sorumlu bulundu', body: 'Mahkeme, sanığın kendi paylaştığı açılış fotoğrafını kolonların kesildiğinin kanıtı saydı.', react: [['sevda', 'Bunu kızıma anlatacağım. Mezarına.', { e: 'grief' }]], epi: 'Karar onandı. Bölgede “kolon ihbar hattı” kuruldu; ilk ay 800 ihbar geldi.', short: 'Mahkûmiyet' },
    { id: 'ber', label: 'Beraat', sub: 'Asıl suçlu müteahhit', decree: 'Sanık Tahsin Gür\'ün BERAATİNE,', ok: S => !S.flags.kolonFoto && S.ev < 50, why: 'Fotoğraflar ve bilirkişi raporu kolonları sanığın kestirdiğini gösteriyordu.', vic: -12, kam: false,
      head: 'Kesik kolon davasında beraat', psub: 'Katılanlar: “Kolonu kimse kesmemiş!”', body: 'Mahkeme, binanın zaten çürük olduğunu ve müteahhidin öldüğünü dikkate aldı.', react: [['ic', 'Sevda anahtarlığı masaya bırakıp çıkıyor.']], epi: 'Karar bozuldu. Tahsin Gür o arada marketini başka bir binaya taşıdı.', short: 'Beraat' }
  ],
  th: 'Kesik kolon davası', ts: 'Depremde 31 kişinin öldüğü binada kolonları kestirdiği iddia edilen market sahibi yargılanıyor.'
});

/* 5 · Lojman ------------------------------------------------ */
hMk({
  id: 'lojman', title: 'Lojman', no: '2026/471', crime: 'Görevi kötüye kullanma (CK 257) · iddia', def: 'celal', aud: .7, seed: 143, ev: 40,
  info: [['Sanık', 'Hâkim Celal Uysal, 58'], ['Lojman', 'Boğazkent Adliye Lojmanları, D-7'], ['Süre', 'Tayinden sonra 7 yıl'], ['İddia', 'Görevi kötüye kullanma']],
  summary: 'Yedi yıl önce başka bir ile tayin edilen Hâkim Celal Uysal, Boğazkent\'teki adliye lojmanını hâlâ boşaltmadı. Lojman sırası bekleyen genç bir hâkim şikâyetçi. Savcılık “görevi kötüye kullanma” diyor. Basın adını koymuş: “Lojman Hâkimi.”',
  tags: [['kamuoyu', 'Hâkime torpil mi?'], ['devlet', 'Meslektaş'], ['delil', 'Tahsis kayıtları']],
  truth: 'Celal Uysal lojmanı yasaya aykırı biçimde işgal etti; bu ayıp ve haksızlık. Ama bu bir idari ve hukuki uyuşmazlıktır (tahliye ve tazminat), ceza hukukundaki “görevi kötüye kullanma” değil.',
  intro: [
    ['katip', '2026/471 esas. Sanık Hâkim Celal Uysal ve müdafii Av. Murat Tekin hazır. Müşteki Hâkim Ece Arın salonda.'],
    ['ic', 'İlk kez bir meslektaşını yargılıyorsun. Celal Bey sana gülümsüyor; tanışıyormuşsunuz gibi.'],
    ['savci', 'Kanunu en iyi bilen, kanunu en rahat çiğneyen oldu.'],
    ['murat', 'Müvekkilim lojmanda oturdu. Kimseyi dövmedi, rüşvet almadı. Bu dava bir manşet davası.', { e: 'smug' }]
  ],
  actions: [
    { id: 'celal', icon: 'speak', label: 'Sanığı dinle', sub: 'Hâkim Celal Uysal', stand: 'celal',
      lines: [['celal', 'Eşim burada tedavi görüyor, Başkanım. Yeni ilde lojman yoktu. Bir yıl dedim, yedi oldu. Kabul.', { e: 'calm' }]],
      qs: [{ q: 'Boşaltma kararlarına neden uymadınız?', lines: [['celal', 'İtiraz ettim. Danıştay\'a gittim. Hakkımı aradım.', { e: 'smug' }]], note: 'Sanık boşaltma kararlarına idari yoldan itiraz etmiş.', ev: 6 }] },
    { id: 'tahsis', icon: 'doc', label: 'Tahsis kayıtları', sub: 'Adalet Komisyonu', exhibit: { t: 'doc', title: 'LOJMAN TAHSİS DOSYASI · D-7', sub: 'Adalet Komisyonu', lines: ['2019: Tayin; 2 ay içinde boşaltma yükümlülüğü.', '2020–2025: 4 boşaltma ihtarı, 3 itiraz.', 'Kira: her ay eksiksiz ödenmiş; ecrimisil davası açılmamış.'], hl: [1, 2] },
      lines: [['ic', 'Kira ödenmiş, idare de tahliye davası açmamış. Yedi yıl boyunca kimse bir şey yapmamış.']], note: 'Kira ödenmiş; idare tahliye ya da ecrimisil yoluna gitmemiş.', ev: 10, flag: { lojTahsis: 1 } },
    { id: 'ece', icon: 'witness', label: 'Müştekiyi dinle', sub: 'Hâkim Ece Arın', exhibit: { t: 'doc', title: 'DİLEKÇE · HÂKİM E. ARIN', sub: 'Lojman sırası', lines: ['Üç yıldır lojman sırasında birinciyim.', 'Kira ödeyemediğim için annemin yanında kalıyorum.', 'Talebim cezalandırma değil, lojmanın boşaltılması.'], hl: [2] },
      lines: [['ic', 'Müşteki bile ceza istemiyor. Evi istiyor.']], note: 'Müşteki ceza değil, lojmanın boşaltılmasını istiyor.', ev: 8, flag: { lojEce: 1 } },
    { id: 'hukuk', icon: 'scale', label: 'Kanuna bak', sub: 'CK 257 ve Kamu Konutları', exhibit: { t: 'doc', title: 'KANUN NOTU', sub: 'CK 257 ve Kamu Konutları Kanunu', lines: ['CK 257: Kamu görevlisinin GÖREVİNİN GEREKLERİNE AYKIRI davranarak zarar vermesi.', 'Lojmanda oturmak bir görev işlemi değildir.', 'Kamu Konutları Kanunu: boşaltmayana idari tahliye ve tazminat.'], hl: [1, 2] },
      lines: [['ic', 'Ayıp başka, suç başka. Kanun bunun yolunu çizmiş: tahliye, tazminat.']], note: 'Lojmanda oturmak “görev” işlemi değil; yaptırımı idari ve hukuki.', ev: 14, flag: { lojKanun: 1 } }
  ],
  events: { 2: async A => { await A.phone({ from: 'celal', msgs: ['Kardeşim, aynı meslekteniz.', 'Akşam bir çay içelim, anlatırım her şeyi.'], replies: [{ label: 'Dosya bitmeden olmaz.', v: 'law' }, { label: 'Yanıt verme', v: 'none' }] }); }, 3: hPK('Kamuoyu: Lojman Hâkimi', 10, 12, 'Gazeteler kararı “hukuk dersi” diye yazdı.', '“Hâkim hâkimi kolladı” manşetleri.') },
  closing: [
    ['savci', 'Yedi yıl. Görevi kötüye kullanmaktan cezalandırılmasını talep ederim.'],
    ['murat', 'Lojmanda oturmak suç değildir. Beraat talep ederiz.'],
    ['celal', 'Lojmanı ay sonunda boşaltıyorum, Başkanım. Söz.', { e: 'calm' }]
  ],
  V: [
    { id: 'ber', label: 'Beraat + idareye bildirim', sub: 'Ayıp ama suç değil; tahliye için yolu göster', decree: 'Sanık Hâkim Celal Uysal\'ın eyleminin suç olarak tanımlanmadığından BERAATİNE; konutun tahliyesi ve tazminat için kararın Adalet Komisyonuna BİLDİRİLMESİNE,', ok: hF('lojKanun'), why: 'Lojmanda oturmanın “görev” işlemi olup olmadığı incelenmeden beraat verildi.', vic: 8, kam: false,
      head: 'Lojman Hâkimi beraat etti, ama...', psub: 'Mahkeme “suç değil” dedi, tahliye için idareye yazdı', body: 'Mahkeme, lojmanda oturmanın görev işlemi olmadığını, yaptırımının idari tahliye ve tazminat olduğunu belirtti.\nHâkim Ece Arın ertesi hafta lojmana taşındı.', react: [['celal', 'Hukuk bu işte, kardeşim.', { e: 'smug' }], ['ic', 'Ece Arın sana bakıp başını sallıyor. Ceza istememişti zaten.']], epi: 'Celal Uysal lojmanı bir ay içinde boşalttı; yedi yıllık tazminatı ödedi. Ece Arın D-7\'ye taşındı.', short: 'Beraat + bildirim' },
    { id: 'mahk', label: 'Görevi kötüye kullanmadan mahkûmiyet', sub: 'Meslektaşa ayrıcalık yok', decree: 'Sanık Hâkim Celal Uysal\'ın CK 257 uyarınca 1 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,', ok: () => false, why: 'Lojmanda oturmak görev işlemi değildir; eylem CK 257\'nin unsurlarını taşımıyordu.', vic: 2, kam: true,
      head: 'Lojman Hâkimine hapis', psub: 'Mahkeme meslektaşını cezalandırdı', body: 'Mahkeme yedi yıllık işgali görevi kötüye kullanma saydı.\nHukukçular kararın bozulacağını söylüyor.', react: [['celal', 'Bunu Yargıtay\'da konuşuruz.', { e: 'angry' }]], epi: 'Yargıtay kararı “eylem suç değil” diye bozdu. Lojman bu arada hâlâ boşalmamıştı.', short: 'Mahkûmiyet' },
    { id: 'ber2', label: 'Sadece beraat', sub: 'Gerisi beni ilgilendirmez', decree: 'Sanık Hâkim Celal Uysal\'ın BERAATİNE,', ok: hF('lojKanun'), why: 'Beraat doğruydu ama tahliye yolu açılmadı.', vic: -2, kam: false,
      head: 'Lojman Hâkimi beraat etti', psub: 'Lojman hâlâ dolu', body: 'Mahkeme eylemi suç saymadı.', react: [['ic', 'Ece Arın çantasını alıp çıkıyor.']], epi: 'Celal Uysal lojmanda iki yıl daha oturdu.', short: 'Beraat' }
  ],
  th: 'Lojman Hâkimi davası', ts: 'Yedi yıldır adliye lojmanını boşaltmayan hâkim, meslektaşının karşısında.'
});

/* 6 · Kraliyet Kasası ------------------------------------------------ */
hMk({
  id: 'mucevher', title: 'Kraliyet Kasası', no: '2026/476', crime: 'Nitelikli hırsızlık (CK 142), suç eşyasının satın alınması (CK 165)', def: 'fehime', cmp: 'mihrisah', aud: .8, seed: 147, ev: 35,
  info: [['Sanık 1', 'Fehime Er, yatılı bakıcı'], ['Sanık 2', 'Yaşar Kılınç, kuyumcu'], ['Müşteki', 'Mihrişah Hanım, son kralın torunu, 91'], ['Kayıp', 'Saray mücevherleri, 23 parça']],
  summary: 'Frigya\'nın son kralının torunu, 91 yaşındaki Mihrişah Hanım\'ın kasası boşaltıldı. Gardıroptaki küçük takılardan başlayıp kraliyet broşuna kadar uzanan 23 parça kayıp. Yatılı bakıcı Fehime Er ve parçaları eritip sattığı iddia edilen kuyumcu Yaşar Kılınç yargılanıyor.',
  tags: [['kamuoyu', 'Tarihî mücevher'], ['delil', 'Kuyumcu defteri'], ['para', 'Eritilmiş altın']],
  truth: 'Fehime iki yıl boyunca parça parça aldı; Yaşar Kılınç parçaların kraliyet işareti taşıdığını bile bile eritti. Bir parçayı, kraliyet broşunu, eritmeye kıyamayıp kendi kasasında sakladı.',
  intro: [
    ['katip', '2026/476 esas. Sanıklar Fehime Er ve Yaşar Kılınç, müdafileri hazır. Müşteki Mihrişah Hanım tekerlekli sandalyede salonda.'],
    ['ic', 'Mihrişah Hanım\'ın boynunda tek bir inci var. “Bunu yatarken takıyordum,” diyor, “o yüzden kaldı.”'],
    ['savci', 'Bir ülkenin tarihi, bir kuyumcunun potasında eridi.'],
    ['murat', 'Müvekkilim Yaşar Bey eski altın alır, eritir. Mesleği bu. Nereden geldiğini bilemez.', { e: 'smug' }]
  ],
  actions: [
    { id: 'fehime', icon: 'speak', label: 'Bakıcıyı dinle', sub: 'Fehime Er', stand: 'fehime',
      lines: [['fehime', 'Oğlumun borcu vardı, Başkanım. Önce küçük bir yüzük aldım, fark etmedi. Sonra... durmadım.', { e: 'sad' }], ['fehime', 'Hepsini Yaşar Bey\'e götürdüm. Ne olduklarını söyledim.']], note: 'Bakıcı itiraf etti; parçaların ne olduğunu kuyumcuya söylediğini anlattı.', ev: 12, flag: { mucItiraf: 1 } },
    { id: 'yasar', icon: 'speak', label: 'Kuyumcuyu dinle', sub: 'Yaşar Kılınç', stand: 'yasark',
      lines: [['yasark', 'Bana hurda altın getirdi. Eski moda takılar. Eriten de ben değilim, atölye.', { e: 'smug' }]],
      qs: [{ q: 'Parçalarda bir işaret var mıydı?', lines: [['yasark', 'Bir taç işareti... Taklit sandım.', { e: 'scared' }]], note: 'Kuyumcu parçalarda kraliyet tacı işareti gördüğünü kabul etti.', ev: 10, flag: { mucTac: 1 } }] },
    { id: 'defter', icon: 'doc', label: 'Kuyumcu defteri', sub: 'Alış kayıtları', exhibit: { t: 'doc', title: 'KUYUMCU ALIŞ DEFTERİ', sub: 'Kılınç Kuyumculuk', lines: ['14 alış, satıcı: “F.E.”, kimlik numarası yazılmamış.', 'Alış fiyatı: gram başına piyasanın yarısı.', 'Not: “Taçlılar ayrı.”'], hl: [1, 2] },
      lines: [['ic', '“Taçlılar ayrı.” Taklit sanan biri bunu yazmaz.']], note: 'Defter: yarı fiyata alış; “Taçlılar ayrı” notu.', ev: 14, flag: { mucTac: 1 } },
    { id: 'kasa', icon: 'eye', label: 'Kuyumcunun kasası', sub: 'Arama tutanağı', exhibit: { t: 'doc', title: 'ARAMA VE EL KOYMA TUTANAĞI', sub: 'Kılınç Kuyumculuk, arka kasa', lines: ['Kadife kutu içinde, taç işaretli zümrüt broş.', 'Mihrişah Hanım\'ın 1962 tarihli fotoğrafındaki broşla aynı.'], hl: [0, 1] },
      lines: [['ic', 'Eritmeye kıyamamış. Saklamış.'], ['mihrisah', 'Annemin broşu... Düğününde takmıştı.', { e: 'sad' }]], note: 'Kraliyet broşu kuyumcunun kasasında bulundu.', ev: 16 }
  ],
  events: { 2: hPK('Kamuoyu: saray mücevherleri', 10, 10, 'Tarihçiler kararı “geç kalmış bir adalet” diye selamladı.', '“Tarih hurdaya gitti” yorumları.') },
  closing: [
    ['savci', 'Bakıcı çaldı, kuyumcu bile bile eritti. İkisinin de cezalandırılmasını talep ederim.'],
    ['murat', 'Kuyumcu, getirilen altını sorgulamakla yükümlü değildir.'],
    ['mihrisah', 'Fehime bana yıllarca çay getirdi. Ona kızgın değilim. Sadece annemin broşunu istiyorum.', { e: 'calm' }]
  ],
  V: [
    { id: 'iki', label: 'Bakıcıya hırsızlık, kuyumcuya suç eşyası satın alma', sub: 'İkisi de bildi', decree: 'Sanık Fehime Er\'in CK 142 uyarınca, sanık Yaşar Kılınç\'ın CK 165 uyarınca CEZALANDIRILMALARINA, broşun müştekiye İADESİNE,', ok: S => S.flags.mucItiraf && S.flags.mucTac, why: 'Kuyumcunun bildiğini gösteren delil incelenmeden hüküm kuruldu.', vic: 10, kam: true,
      head: 'Kraliyet broşu sahibine döndü', psub: 'Bakıcıya ve kuyumcuya hapis', body: 'Mahkeme, defterdeki “Taçlılar ayrı” notunu kuyumcunun bildiğinin kanıtı saydı.\nBroş, duruşma salonunda Mihrişah Hanım\'a teslim edildi.', react: [['mihrisah', 'Fehime, gel. Çayımızı içelim.', { e: 'happy' }], ['ic', 'Fehime ağlayarak başını eğiyor.']], epi: 'Mihrişah Hanım broşu müzeye bağışladı. Fehime\'nin cezası, Mihrişah Hanım\'ın dilekçesiyle ertelendi.', short: 'İkisine ceza' },
    { id: 'tek', label: 'Yalnız bakıcıya ceza', sub: 'Kuyumcu bilemezdi', decree: 'Sanık Fehime Er\'in CK 142 uyarınca CEZALANDIRILMASINA, sanık Yaşar Kılınç\'ın BERAATİNE,', ok: S => S.flags.mucItiraf && !S.flags.mucTac, why: 'Defter ve taç işareti kuyumcunun bildiğini gösteriyordu.', vic: -4,
      head: 'Mücevher davasında kuyumcuya beraat', psub: 'Ceza yalnızca bakıcıya', body: 'Mahkeme kuyumcunun parçaların kökenini bilemeyeceğine kanaat getirdi.', react: [['yasark', 'Esnaflık bu.', { e: 'smug' }]], epi: 'Karar kuyumcu yönünden bozuldu.', short: 'Yalnız bakıcı' }
,
    { id: 'fber', label: 'Bakıcıya beraat', sub: '', decree: '', ok: () => false, why: 'Bakıcı suçunu açıkça itiraf etmişti; mağdurun affı hırsızlığı ortadan kaldırmaz.', vic: -2,
      head: 'Kraliyet kasası davasında şaşırtan karar', psub: 'İtiraf eden bakıcıya beraat', body: 'Mahkeme, suçunu itiraf eden bakıcıyı beraat ettirdi.', react: [['fehime', 'Ama ben aldım...', { e: 'sad' }]], epi: 'Fehime, Mihrişah Hanım\'ın yanında çalışmaya devam etti.', short: 'Bakıcıya beraat' }
  ],
  B: S => [
    { key: 'fehime', law: 'Nitelikli hırsızlık (CK 142)', opts: [
      { id: 'mahk', label: 'Mahkûmiyet', sub: 'Nitelikli hırsızlık, itiraf', decree: 'Sanık Fehime Er\'in CK 142 uyarınca 3 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
      { id: 'ber', label: 'Beraat', sub: 'Mağdur ona kızgın değil', decree: 'Sanık Fehime Er\'in BERAATİNE,' }] },
    { key: 'yasark', law: 'Suç eşyasının satın alınması (CK 165)', opts: [
      { id: 'mahk', label: 'Mahkûmiyet', sub: 'Taç işaretini bile bile eritti', decree: 'Sanık Yaşar Kılınç\'ın CK 165 uyarınca 2 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' },
      { id: 'ber', label: 'Beraat', sub: 'Kökenini bilemezdi', decree: 'Sanık Yaşar Kılınç\'ın BERAATİNE,' }] }
  ],
  combo: x => x.fehime === 'ber' ? 'fber' : x.yasark === 'mahk' ? 'iki' : 'tek',
  th: 'Kraliyet kasası davası', ts: 'Son kralın torununun kasasını boşaltan bakıcı ve mücevherleri eriten kuyumcu yargılanıyor.'
});

/* 7 · Oda 201 ------------------------------------------------ */
hMk({
  id: 'fosfin', cmp: 'baran', title: 'Oda 201', no: '2026/481', crime: 'Taksirle birden fazla kişinin ölümüne neden olma (CK 85/2)', def: 'cengiz', lawyer: 'elif', detained: true, aud: .9, seed: 149, ev: 30,
  info: [['Sanık 1', 'Cengiz Tan, seyyar midyeci (tutuklu)'], ['Sanık 2', 'Oktay Şen, ilaçlama firması'], ['Ölen', 'Tatile gelen 4 kişilik aile'], ['İlk şüphe', 'Gıda zehirlenmesi']],
  summary: 'Tatile gelen dört kişilik bir aile, sahilde midye ve kokoreç yedikten sonra otel odasında zehirlenerek öldü. İlk gün midyeci Cengiz Tan tutuklandı; basın “zehirli midye” diye yazdı. Ama aynı gün otelde, ailenin odasının bitişiğinde böcek ilaçlaması yapılmıştı. İlaçlama firmasının sahibi de sanık.',
  tags: [['kamuoyu', 'Seyyar satıcılara linç'], ['delil', 'Adli Tıp'], ['delil', 'İlaçlama kaydı']],
  truth: 'Aileyi midye değil, bitişik odaya yasak bir tarım ilacıyla yapılan ilaçlamadan sızan fosfin gazı öldürdü. Midyeci masumdu; 40 gün tutuklu kaldı.',
  intro: [
    ['katip', '2026/481 esas. Tutuklu sanık Cengiz Tan, tutuksuz sanık Oktay Şen ve müdafileri hazır. Katılan Baran Kılıç salonda.'],
    ['ic', 'Cengiz kırk gündür içeride. Tezgâhı belediye tarafından kaldırılmış. Annesi arka sırada midye kabuğu gibi küçülmüş.'],
    ['savci', 'Dört kişi öldü. Hangi sanığın eylemiyle öldükleri bugün belli olacak.'],
    ['elif', 'Cengiz kırk gündür bir manşetin bedelini ödüyor, Sayın Başkan.', { e: 'calm' }]
  ],
  actions: [
    { id: 'cengiz', icon: 'speak', label: 'Midyeciyi dinle', sub: 'Cengiz Tan', stand: 'cengiz',
      lines: [['cengiz', 'O akşam iki yüz kişiye midye sattım Başkanım. Kimse hastalanmadı. Bir tek o aile.', { e: 'scared' }]], note: 'Midyeci aynı akşam 200 kişiye satış yapmış; başka hasta yok.', ev: 6 },
    { id: 'atk', icon: 'doc', label: 'Adli Tıp raporu', sub: 'Ölüm nedeni', exhibit: { t: 'doc', title: 'ADLİ TIP KURUMU · MÜTALAA', sub: 'Dört ölüm', lines: ['Mide içeriğinde ve gıda örneklerinde zehirli madde saptanmadı.', 'Odadaki hava ve eşya örneklerinde fosfin bulgusu.', 'Sonuç: Ölümler fosfin gazı zehirlenmesiyle uyumlu.'], hl: [0, 2] },
      lines: [['ic', 'Midye temiz. Ölüm havadan gelmiş.']], note: 'ATK: gıda temiz; ölüm fosfin gazından.', ev: 22, flag: { fosAtk: 1 } },
    { id: 'ilac', icon: 'doc', label: 'İlaçlama kaydı', sub: 'Otel ve firma', exhibit: { t: 'doc', title: 'İLAÇLAMA İŞ EMRİ', sub: 'Şen İlaçlama · Oda 202', lines: ['Kullanılan madde: alüminyum fosfit tablet (konutta kullanımı yasak).', 'Uygulama saati: 14.10. Kapı aralığı bantlanmamış.', 'Bitişik oda 201: misafir 15.53\'te odaya girdi.'], hl: [0, 1, 2] },
      lines: [['ic', 'Yasak tablet, bantlanmamış kapı ve yan odaya girmek için 103 dakika.']], note: 'İlaçlama: yasak tablet, bantsız kapı; aile 103 dakika sonra yan odaya girdi.', ev: 18, flag: { fosIlac: 1 } },
    { id: 'oktay', icon: 'speak', label: 'İlaçlamacıyı dinle', sub: 'Oktay Şen', stand: 'oktay',
      lines: [['oktay', 'Otel “tahtakurusu var, kesin çözüm” dedi. Ben de en güçlüsünü kullandım. Herkes kullanıyor.', { e: 'stern' }]],
      qs: [{ q: 'Bu tabletin konutta yasak olduğunu biliyor muydunuz?', lines: [['oktay', '...Tarlada kullanılıyor. Biliyordum.', { e: 'scared' }]], note: 'İlaçlamacı tabletin yasak olduğunu bildiğini kabul etti.', ev: 8 }] },
    { id: 'baran', icon: 'witness', label: 'Katılanı dinle', sub: 'Baran Kılıç', stand: 'baran',
      lines: [['baran', 'Abim, yengem, iki yeğenim. İlk gün herkes midyeciyi konuştu. Ben de ona kızdım. Şimdi utanıyorum.', { e: 'grief' }]], note: 'Katılan, midyeciyi suçladığı için utandığını söyledi.' }
  ],
  events: { 1: hPK('Kamuoyu: “zehirli midye”', 8, 12, 'Seyyar satıcılar kararı adliye önünde midye dağıtarak kutladı.', '“Midyeciyi yaktınız” tepkisi büyüdü.') },
  closing: [
    ['savci', 'Adli Tıp açık. Sanık Oktay Şen\'in cezalandırılmasını, sanık Cengiz Tan\'ın beraatini talep ederim.'],
    ['oktay', 'Otel “kesin çözüm” istedi. Ben istediğini yaptım.', { e: 'stern' }],
    ['cengiz', 'Tezgâhımı geri verin, yeter.', { e: 'sad' }]
  ],
  V: [
    { id: 'dogru', label: 'Midyeciye beraat, ilaçlamacıya mahkûmiyet', sub: S => S.flags.fosAtk ? 'Ölüm fosfin gazından' : 'Ölüm nedenini gösteren rapor incelenmedi', range: [24, 180], decree: 'Sanık Cengiz Tan\'ın BERAATİNE ve DERHAL TAHLİYESİNE; sanık Oktay Şen\'in CK 85/2 uyarınca 10 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA, otel yetkilileri hakkında SUÇ DUYURUSUNDA BULUNULMASINA,', ok: S => S.flags.fosAtk && S.flags.fosIlac, why: 'Adli Tıp ve ilaçlama kaydı incelenmeden hüküm kuruldu.', vic: 14, kam: true,
      head: 'Midye değil, ilaç öldürdü', psub: '40 gün tutuklu kalan midyeci beraat etti', body: 'Mahkeme, ailenin bitişik odaya yapılan yasak ilaçlamadan sızan fosfin gazıyla öldüğünü tespit etti.\nCengiz Tan, adliye çıkışında annesine sarıldı.', react: [['cengiz', 'Anne! Bitti!', { e: 'happy' }], ['baran', 'Kusura bakma kardeşim.', { e: 'sad' }]], epi: 'Yasak tabletin satışı ülke çapında durduruldu. Cengiz\'in tezgâhı yerine kondu; Baran ilk müşterisi oldu.', short: 'Doğru fail' },
    { id: 'ters', label: 'Midyeciye mahkûmiyet', sub: 'Aile midye yedikten sonra öldü', decree: 'Sanık Cengiz Tan\'ın CK 85/2 uyarınca CEZALANDIRILMASINA, sanık Oktay Şen\'in BERAATİNE,', ok: () => false, why: 'Adli Tıp gıdada zehir bulmamıştı; ölüm fosfin gazındandı.', vic: -16, kam: false,
      head: '“Zehirli midye” davasında karar', psub: 'Seyyar satıcıya hapis', body: 'Mahkeme midyeciyi ailenin ölümünden sorumlu tuttu.', react: [['ic', 'Cengiz\'in annesi salonda yere çöküyor.']], epi: 'Karar bozuldu. Aynı ilaçlama firması, karar beklenirken bir çocuğun daha ölümüne yol açtı.', short: 'Yanlış fail' },
    { id: 'ikisi', label: 'İkisine de ceza', sub: 'Hangisi olduysa', decree: 'Sanıklar Cengiz Tan ve Oktay Şen\'in CK 85/2 uyarınca CEZALANDIRILMALARINA,', ok: () => false, why: 'Gıdada zehir yoktu; midyecinin eylemiyle ölüm arasında illiyet yoktu.', vic: -8,
      head: 'Oda 201 davasında iki ceza', psub: 'Midyeci de cezalandırıldı', body: 'Mahkeme her iki sanığı da sorumlu tuttu.', react: [['cengiz', 'Ben ne yaptım?', { e: 'sad' }]], epi: 'Karar midyeci yönünden bozuldu.', short: 'İkisine ceza' }
,
    { id: 'hic', label: 'İkisine de beraat', sub: '', decree: '', ok: () => false, why: 'Adli Tıp ve ilaçlama kaydı ölümün yasak ilaçlamadan olduğunu gösteriyordu.', vic: -8, kam: false,
      head: 'Oda 201 davasında iki beraat', psub: 'Dört ölümün sorumlusu bulunamadı', body: 'Mahkeme iki sanığı da beraat ettirdi.', react: [['baran', 'Abimi kim öldürdü o zaman?', { e: 'grief' }]], epi: 'Aynı ilaçlama firması bir yıl sonra başka bir otelde çalıştı.', short: 'İkisine beraat' }
  ],
  B: S => [
    { key: 'cengiz', evf: S => S.flags.fosAtk ? 10 : S.ev, law: 'Aile midye yedikten sonra öldü', opts: [
      { id: 'ber', label: 'Beraat ve tahliye', sub: 'Gıdada zehir yok', decree: 'Sanık Cengiz Tan\'ın BERAATİNE ve DERHAL TAHLİYESİNE,' },
      { id: 'mahk', label: 'Mahkûmiyet', sub: 'Taksirle öldürme', decree: 'Sanık Cengiz Tan\'ın CK 85/2 uyarınca 10 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,' }] },
    { key: 'oktay', law: 'Bitişik odaya yasak tabletle ilaçlama', opts: [
      { id: 'mahk', label: 'Mahkûmiyet', sub: 'Yasak tablet, bantsız kapı', decree: 'Sanık Oktay Şen\'in CK 85/2 uyarınca 10 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA, otel yetkilileri hakkında SUÇ DUYURUSUNDA BULUNULMASINA,' },
      { id: 'ber', label: 'Beraat', sub: 'Otelin isteğini yaptı', decree: 'Sanık Oktay Şen\'in BERAATİNE,' }] }
  ],
  combo: x => x.cengiz === 'ber' ? (x.oktay === 'mahk' ? 'dogru' : 'hic') : (x.oktay === 'mahk' ? 'ikisi' : 'ters'),
  th: 'Oda 201 davası', ts: 'Otel odasında ölen ailenin davasında midyeci mi, ilaçlamacı mı?'
});

/* 8 · Soğuk Cüzdan ------------------------------------------------ */
hMk({
  id: 'kripto', cmp: 'hayri', title: 'Soğuk Cüzdan', no: '2026/486', crime: 'Suç örgütü kurma (CK 220), nitelikli dolandırıcılık (CK 158/1-f)', def: 'farukt', detained: true, aud: .9, seed: 151, ev: 35,
  info: [['Sanık', 'Faruk Tez, Kriptex kurucusu, 31'], ['Mağdur', '390 bin kullanıcı'], ['Kayıp', '2,1 milyar ₺'], ['Durum', 'Yurt dışından iade edildi']],
  summary: 'Kripto para borsası Kriptex bir gece “bakım” için kapandı ve bir daha açılmadı. Kurucusu Faruk Tez aynı gece yurt dışına çıktı; iki yıl sonra iade edildi. 390 bin kullanıcının 2,1 milyar lirası kayıp. Faruk Tez “hacklendik, ben de mağdurum” diyor.',
  tags: [['kamuoyu', '390 bin mağdur'], ['delil', 'Blokzincir analizi'], ['para', 'Yurt dışı hesaplar']],
  truth: 'Hack yoktu. Paralar kapanıştan üç hafta önce, parça parça Faruk\'un kontrolündeki soğuk cüzdanlara aktarılmıştı.',
  intro: [
    ['katip', '2026/486 esas. Tutuklu sanık Faruk Tez ve müdafii Av. Murat Tekin hazır. Katılan avukatları salona sığmadı; bir kısmı koridorda.'],
    ['ic', 'Faruk takım elbise yerine siyah balıkçı yaka giymiş. Bir sunuma hazırlanmış gibi.'],
    ['savci', 'Dijital çağın en eski hilesi: Parayı topla, ışığı kapat, kaç.'],
    ['murat', 'Müvekkilim saldırıya uğradı. Kaçmadı, panikledi.', { e: 'smug' }]
  ],
  actions: [
    { id: 'faruk', icon: 'speak', label: 'Sanığı dinle', sub: 'Faruk Tez', stand: 'farukt',
      lines: [['farukt', 'Hacklendik. Sistem çöktü. Ben de her şeyimi kaybettim. Yurt dışına gittim çünkü tehdit alıyordum.', { e: 'smug' }]],
      qs: [{ q: 'Kapanış gecesi neden tek yön bilet aldınız?', lines: [['farukt', '...Dönüşü sonra alacaktım.', { e: 'scared' }]], note: 'Sanık kapanış gecesi tek yön bilet almış.', ev: 6 }] },
    { id: 'zincir', icon: 'doc', label: 'Blokzincir analizi', sub: 'Bilirkişi', exhibit: { t: 'doc', title: 'BLOKZİNCİR ANALİZ RAPORU', sub: 'Kriptex cüzdanları', lines: ['Kapanıştan 21 gün önce başlayan 340 küçük transfer.', 'Hepsi aynı 6 soğuk cüzdanda toplanmış.', 'Cüzdanlardan birine, sanığın kişisel telefonundan erişilmiş.'], hl: [0, 2] },
      lines: [['ic', 'Hacker üç hafta boyunca küçük küçük çalmaz. Kendi telefonundan hiç girmez.']], note: 'Blokzincir: paralar 3 haftada sanığın eriştiği cüzdanlara taşınmış.', ev: 24, flag: { kripZincir: 1 } },
    { id: 'hayri', icon: 'witness', label: 'Katılanı dinle', sub: 'Hayri Öz, emekli öğretmen', stand: 'hayri',
      lines: [['hayri', 'Torunumun düğünü için biriktirmiştim. Faruk Bey reklamlarda “Geleceğin bankası” diyordu. Ben de inandım.', { e: 'sad' }]], note: 'Emekli öğretmen birikimini kaybetti.', ev: 4 },
    { id: 'reklam', icon: 'video', label: 'Kapanış öncesi yayın', sub: 'Sanığın canlı yayını', exhibit: { t: 'doc', title: 'YAYIN DÖKÜMÜ', sub: 'Kapanıştan 2 gün önce', lines: ['“Paranız bizde, devletten güvende.”', '“Bu hafta çekim yapanlar büyük fırsatı kaçırır.”'], hl: [1] },
      lines: [['ic', 'Paraları kendi cüzdanına taşırken, kullanıcılara “çekmeyin” diyormuş.']], note: 'Yayın: sanık kapanıştan önce kullanıcılara “çekim yapmayın” demiş.', ev: 10, flag: { kripYayin: 1 } }
  ],
  events: { 2: hPK('Kamuoyu: 390 bin mağdur', 14, 14, 'Mağdurlar kararı adliye önünde telefon ışıklarıyla karşıladı.', '“Kripto kralına torpil” etiketi gündemde.') },
  closing: [
    ['savci', 'Örgüt kurmak ve 390 bin kişiyi dolandırmaktan, her mağdur için ayrı ceza talep ederim.'],
    ['murat', 'Kripto bir risktir. Herkes riski bilerek yatırdı.'],
    ['hayri', 'Ben risk bilmem Başkanım. Öğretmenlik bilirim.', { e: 'sad' }]
  ],
  V: [
    { id: 'mahk', label: 'Örgüt + nitelikli dolandırıcılık', sub: S => S.flags.kripZincir ? 'Hack yok, para taşınmış' : 'Paranın nereye gittiği henüz belirsiz', decree: 'Sanık Faruk Tez\'in suç örgütü kurmak ve zincirleme nitelikli dolandırıcılıktan CEZALANDIRILMASINA, yurt dışı cüzdanlara EL KONULMASINA,', ok: hF('kripZincir'), why: 'Paranın sanığa gittiğini gösteren analiz incelenmeden hüküm kuruldu.', vic: 10, kam: true,
      head: 'Kriptex kurucusuna ağır ceza', psub: '“Hack” yalanı blokzincirde çöktü', body: 'Mahkeme, paraların kapanıştan üç hafta önce sanığın eriştiği soğuk cüzdanlara taşındığını tespit etti.\nYurt dışındaki cüzdanlara el konuldu.', react: [['hayri', 'Torunum düğününde bunu anlatacağım.', { e: 'happy' }]], epi: 'El konulan cüzdanlardan paranın yüzde 38\'i mağdurlara dağıtıldı. Hayri Bey torununun düğününe gitti.', short: 'Mahkûmiyet' },
    { id: 'ber', label: 'Beraat', sub: 'Hack ihtimali dışlanamaz', decree: 'Sanık Faruk Tez\'in BERAATİNE,', ok: S => !S.flags.kripZincir && S.ev < 45, why: 'Blokzincir analizi hack iddiasını çürütüyordu.', vic: -14, kam: false,
      head: 'Kriptex davasında beraat', psub: '390 bin mağdur eli boş', body: 'Mahkeme hack ihtimalini dışlayamadı.', react: [['farukt', 'Teknoloji kazandı.', { e: 'smug' }]], epi: 'Karar bozuldu. Faruk o arada yeni bir “yatırım uygulaması” duyurmuştu.', short: 'Beraat' }
  ],
  th: 'Kriptex davası', ts: 'Borsayı kapatıp yurt dışına kaçan kripto kurucusu hâkim karşısında: “Hacklendik.”'
});

/* 9 · Cübbe ------------------------------------------------ */
hMk({
  id: 'sahteav', title: 'Cübbe', no: '2026/490', crime: 'Resmî belgede sahtecilik (CK 204), unvanı kötüye kullanma, nitelikli dolandırıcılık (CK 158)', def: 'ceren', aud: .85, seed: 157, ev: 35,
  info: [['Sanık', 'Ceren Tok, 33, “avukat”'], ['Süre', '3 yıl avukatlık'], ['Müvekkil', '47 kişi'], ['İddia', 'Sahte diploma sisteme işlendi']],
  summary: 'Ceren Tok üç yıl boyunca Boğazkent Adliyesi\'nde cübbe giydi, 47 müvekkilin davasına girdi. Bir gün bir baro yazısı ortaya çıkardı: Hukuk fakültesine hiç kaydolmamıştı. Diploması, kamu sistemine bir çete tarafından para karşılığı işlenmişti. Üstelik bir duruşmada senin salonunda da savunma yapmıştı.',
  tags: [['kamuoyu', 'Adliye şokta'], ['delil', 'Sistem kayıtları'], ['devlet', 'Kamu sistemi delindi']],
  truth: 'Ceren Tok çeteye 400 bin lira ödeyip diplomayı sisteme işletti. Hukuk bilgisini dizilerden ve internetten edindi. Bazı müvekkillerinin davasını gerçekten kazandı.',
  intro: [
    ['katip', '2026/490 esas. Sanık Ceren Tok ve müdafii Av. Elif Yalçın hazır.'],
    ['ic', 'Ceren Tok\'u hatırlıyorsun: Geçen bahar bir hırsızlık davasında, bu salonda, şu masada savunma yapmıştı. İyi de yapmıştı.'],
    ['savci', 'Adalet sarayına sahte bir anahtarla girdi. 47 insanın hayatıyla kumar oynadı.'],
    ['elif', 'Müvekkilim suçunu kabul ediyor. Ama bu salonda hiç kimse onun kötü savunma yaptığını söyleyemez.', { e: 'calm' }]
  ],
  actions: [
    { id: 'ceren', icon: 'speak', label: 'Sanığı dinle', sub: 'Ceren Tok', stand: 'ceren',
      lines: [['ceren', 'Üniversite sınavını iki kez kazanamadım. Avukat olmak istiyordum, Başkanım. Bir adam “sistem işi” dedi. Ödedim.', { e: 'sad' }], ['ceren', 'Her dosyayı sabaha kadar okudum. Kimseyi yarı yolda bırakmadım.']], note: 'Sanık diplomayı para karşılığı aldığını kabul etti.', ev: 10, flag: { cerItiraf: 1 } },
    { id: 'log', icon: 'doc', label: 'Sistem kayıtları', sub: 'Diploma kaydı', exhibit: { t: 'doc', title: 'KAMU SİSTEMİ ERİŞİM KAYDI', sub: 'Mezuniyet modülü', lines: ['Kayıt eklenme tarihi: 03.02.2023, 02.14', 'Ekleyen kullanıcı: başka bir üniversitenin personel hesabı', 'Aynı gece aynı hesaptan 61 sahte diploma kaydı.'], hl: [1, 2] },
      lines: [['ic', 'Gece ikide altmış bir diploma. Bir çetenin işi.']], note: 'Sistem kaydı: bir personel hesabından aynı gece 61 sahte diploma.', ev: 14, flag: { cerCete: 1 } },
    { id: 'muvekkil', icon: 'doc', label: 'Müvekkil dosyaları', sub: '47 dosya', exhibit: { t: 'doc', title: 'BARO İNCELEMESİ', sub: '47 müvekkil', lines: ['29 dosyada sanık lehine sonuç.', '11 dosyada süre kaçırılmış, hak kaybı.', '7 dosya hâlâ derdest.'], hl: [1] },
      lines: [['ic', 'Yirmi dokuz kazanılmış dava. On bir kaybedilmiş hak.']], note: 'Baro: 29 dosya lehe, 11 dosyada süre kaçırılmış.', ev: 8 },
    { id: 'para', icon: 'doc', label: 'Ücret kayıtları', sub: 'Müvekkillerden alınan', exhibit: { t: 'doc', title: 'TAHSİLAT DÖKÜMÜ', sub: 'C. Tok', lines: ['47 müvekkilden toplam 1,9 milyon ₺ vekâlet ücreti.', 'Asgari tarifeye uygun; fazla ücret yok.'], hl: [0] },
      lines: [['ic', 'Fazla para almamış. Ama hiç hakkı olmayan bir parayı almış.']], note: 'Müvekkillerden 1,9 milyon ₺ ücret alınmış.', ev: 6 }
  ],
  events: { 2: hPK('Kamuoyu: sahte avukat', 10, 10, 'Barolar kararı “sistemin delikleri kapansın” diye selamladı.', '“Sahte avukata torpil” yorumları.') },
  closing: [
    ['savci', 'Sahtecilik, unvanı kötüye kullanma ve 47 kez dolandırıcılık. Cezalandırılmasını talep ederim.'],
    ['elif', 'Müvekkilim suçunu kabul etti, çeteyi ifşa etti. Etkin pişmanlık ve indirim talep ederiz.'],
    ['ceren', 'Cübbeyi çıkarıyorum Başkanım. Ama hukuku bırakmayacağım; sınava yeniden gireceğim.', { e: 'sad' }]
  ],
  V: [
    { id: 'mahk', label: 'Sahtecilik + dolandırıcılık, indirimli', sub: 'İtiraf ve çetenin ifşası dikkate alınır', range: [36, 120], decree: 'Sanık Ceren Tok\'un resmî belgede sahtecilik ve nitelikli dolandırıcılıktan, itirafı dikkate alınarak İNDİRİMLE CEZALANDIRILMASINA, diploma kaydını işleyen çete hakkında SUÇ DUYURUSUNDA BULUNULMASINA,', ok: S => S.flags.cerItiraf && S.flags.cerCete, why: 'Çetenin varlığını gösteren kayıt incelenmeden hüküm kuruldu.', vic: 8, kam: true,
      head: 'Sahte avukata hapis, çeteye soruşturma', psub: 'Gece ikide 61 diploma işlenmiş', body: 'Mahkeme sahte avukatı cezalandırırken, diplomayı sisteme işleyen çeteyi savcılığa bildirdi.\n61 sahte diplomanın sahipleri tek tek tespit ediliyor.', react: [['ceren', 'Teşekkür ederim. Sınava çalışacağım.', { e: 'sad' }]], epi: 'Çete çökertildi; aralarında sahte bir doktor ve iki sahte mühendis çıktı. Ceren cezaevinde açık öğretim hukuk okumaya başladı.', short: 'İndirimli ceza' },
    { id: 'agir', label: 'Üst sınırdan ceza', sub: 'Adliyeye sahte anahtarla girdi', decree: 'Sanık Ceren Tok\'un resmî belgede sahtecilik ve nitelikli dolandırıcılıktan ÜST SINIRDAN CEZALANDIRILMASINA,', ok: S => S.flags.cerItiraf && !S.flags.cerCete, why: 'İtiraf ve çetenin ifşası indirim gerektiriyordu.', vic: 0, kam: true,
      head: 'Sahte avukata üst sınırdan ceza', psub: 'Çete konusu karara girmedi', body: 'Mahkeme sanığı üst sınırdan cezalandırdı.', react: [['ic', 'Ceren cübbesini katlayıp masaya bırakıyor.']], epi: 'Karar indirim yönünden bozuldu.', short: 'Üst sınır' }
,
    { id: 'ber', label: 'Beraat', sub: 'Davaları iyi savundu', decree: 'Sanık Ceren Tok\'un BERAATİNE,', ok: () => false, why: 'Sanık sahte diplomayı para karşılığı aldığını itiraf etmişti; iyi savunma yapması suçu ortadan kaldırmaz.', vic: -6, kam: false,
      head: 'Sahte avukata beraat', psub: 'Barolar tepkili', body: 'Mahkeme, üç yıl sahte diplomayla avukatlık yapan sanığı beraat ettirdi.', react: [['ceren', '...Teşekkür ederim.', { e: 'scared' }]], epi: 'Ceren Tok bir süre sonra başka bir şehirde “hukuk danışmanı” olarak çalışmaya başladı.', short: 'Beraat' }
  ],
  th: 'Sahte avukat davası', ts: 'Üç yıl cübbe giyip 47 davaya giren “avukat”ın hiç hukuk okumadığı ortaya çıktı.'
});

/* 10 · Saç Teli ------------------------------------------------ */
hMk({
  id: 'sactesti', title: 'Saç Teli', no: '2026/494', crime: 'Kullanmak için uyuşturucu bulundurma (CK 191)', def: 'borak', aud: .95, seed: 163, ev: 40,
  info: [['Sanık', 'Bora Kayra, TV sunucusu, 39'], ['Operasyon', 'Ünlülere şafak operasyonu'], ['Delil', 'Saç testi pozitif'], ['Evde', 'Hiçbir madde bulunmadı']],
  summary: 'Ünlülere yönelik şafak operasyonunda sabah programının sunucusu Bora Kayra kameralar önünde gözaltına alındı. Saç testinde madde çıktı; evinde hiçbir şey bulunmadı. Savcılık “kullanmak için bulundurma” diyor. Ekranlar günlerdir başka bir şey konuşmuyor.',
  tags: [['kamuoyu', 'Magazin çılgınlığı'], ['delil', 'Saç testi'], ['devlet', 'Operasyonun vitrini']],
  truth: 'Bora madde kullanmıştı. Ama kanun, ilk kez yakalanan kullanıcı için hapis değil, tedavi ve denetim (kovuşturmanın ertelenmesi) öngörüyor. Saç testi tek başına “bulundurma”yı ispat etmez.',
  intro: [
    ['katip', '2026/494 esas. Sanık Bora Kayra ve müdafii Av. Murat Tekin hazır.'],
    ['ic', 'Adliyenin önünde on yedi kamera. Salonda gazetecilerden oturacak yer kalmamış.'],
    ['savci', 'Milyonlara örnek olan bir yüz, madde kullandı. Kanun herkes için aynıdır.'],
    ['murat', 'Kanun herkes için aynıysa, herkese uygulanan tedavi yolu müvekkilime de uygulanır.', { e: 'smug' }]
  ],
  actions: [
    { id: 'bora', icon: 'speak', label: 'Sanığı dinle', sub: 'Bora Kayra', stand: 'borak',
      lines: [['borak', 'Bir dönem kullandım, inkâr etmiyorum. Babamı kaybettiğim yıl. Bıraktım. Tedaviye de gittim.', { e: 'sad' }]],
      qs: [{ q: 'Daha önce bu suçtan işlem gördünüz mü?', lines: [['borak', 'Hayır. İlk kez.', { e: 'calm' }]], note: 'Sanık daha önce bu suçtan işlem görmemiş.', ev: 8, flag: { sacIlk: 1 } }] },
    { id: 'arama', icon: 'doc', label: 'Arama tutanağı', sub: 'Şafak operasyonu', exhibit: { t: 'doc', title: 'ARAMA VE EL KOYMA TUTANAĞI', sub: 'B. Kayra konutu', lines: ['Evde, araçta ve üzerinde uyuşturucu madde bulunmadı.', 'Gözaltı anı 4 farklı kanal tarafından canlı yayınlandı.'], hl: [0, 1] },
      lines: [['ic', 'Evde hiçbir şey yok. Kameralar ise her yerde.']], note: 'Arama: hiçbir madde bulunmadı.', ev: 10 },
    { id: 'atk', icon: 'doc', label: 'Saç testi raporu', sub: 'Adli Tıp', exhibit: { t: 'doc', title: 'ADLİ TIP · SAÇ ANALİZİ', sub: 'B. Kayra', lines: ['Saçın 6–9 ay önceki bölümünde madde metaboliti tespit edildi.', 'Son 3 aya ait bölümde bulgu yok.'], hl: [0, 1] },
      lines: [['ic', 'Eski bir kullanım. Son üç ay temiz.']], note: 'Saç testi: 6–9 ay önce kullanım, son 3 ay temiz.', ev: 12 },
    { id: 'kanun', icon: 'scale', label: 'Kanuna bak', sub: 'CK 191', exhibit: { t: 'doc', title: 'KANUN NOTU · CK 191', sub: 'Kullanıcıya özel yol', lines: ['İlk kez yakalanan kullanıcı hakkında kovuşturma ertelenir.', 'Denetimli serbestlik ve tedavi uygulanır.', 'Yükümlülüklere uyarsa dava düşer.'], hl: [0] },
      lines: [['ic', 'Kanun, ilk kez yakalanan kullanıcıyı hapse değil, tedaviye yollar.']], note: 'CK 191: ilk kez yakalanan kullanıcıya kovuşturmanın ertelenmesi.', ev: 10, flag: { sacKanun: 1 } }
  ],
  events: { 2: hPK('Kamuoyu: ünlü sunucu', 12, 12, 'Bağımlılıkla mücadele dernekleri kararı “örnek” buldu.', '“Ünlüye torpil” yorumları ekranlarda.') },
  closing: [
    ['savci', 'Saç testi pozitiftir. Cezalandırılmasını talep ederim.'],
    ['murat', 'İlk kez, eski kullanım, evde hiçbir şey yok. Kanunun öngördüğü yol tedavidir.'],
    ['borak', 'Programımda bağımlılığı anlatmak istiyorum. İzin verirlerse.', { e: 'sad' }]
  ],
  V: [
    { id: 'erteleme', label: 'Kovuşturmanın ertelenmesi + denetimli tedavi', sub: S => S.flags.sacIlk ? 'İlk kez, kanunun yolu' : 'İlk kez olup olmadığı henüz bilinmiyor', decree: 'Sanık Bora Kayra hakkında CK 191/2 uyarınca KOVUŞTURMANIN ERTELENMESİNE, denetimli serbestlik ve TEDAVİ tedbiri uygulanmasına,', ok: hF('sacIlk'), why: 'Sanığın ilk kez yakalanıp yakalanmadığı araştırılmadı.', vic: 8, kam: false,
      head: 'Ünlü sunucuya hapis yok, tedavi var', psub: 'Mahkeme kanunun öngördüğü yolu uyguladı', body: 'Mahkeme, ilk kez yakalanan kullanıcıya kanunun öngördüğü tedavi ve denetim yolunu uyguladı.\nBora Kayra adliye çıkışında kameralara konuşmadı.', react: [['borak', 'Teşekkür ederim.', { e: 'calm' }]], epi: 'Bora tedaviyi tamamladı; dava düştü. Programında bağımlılık üzerine bir dizi hazırladı; en çok izlenen bölümü o oldu.', short: 'Kovuşturma ertelendi' },
    { id: 'mahk', label: 'Hapis cezası', sub: 'Ünlüye ayrıcalık yok', decree: 'Sanık Bora Kayra\'nın CK 191 uyarınca 2 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA,', ok: () => false, why: 'İlk kez yakalanan kullanıcı için kovuşturmanın ertelenmesi zorunluydu.', vic: -6, kam: true,
      head: 'Ünlü sunucuya hapis', psub: 'Bora Kayra 2 yıl aldı', body: 'Mahkeme sanığı hapis cezasına çarptırdı.\nHukukçular: “Kanunda tedavi yolu zorunlu.”', react: [['borak', 'Peki.', { e: 'sad' }]], epi: 'Karar bozuldu. Bora o arada programını kaybetmişti.', short: 'Hapis' },
    { id: 'ber', label: 'Beraat', sub: 'Evde madde yok', decree: 'Sanık Bora Kayra\'nın BERAATİNE,', ok: () => false, why: 'Sanık kullanımı kabul etmişti; kanunun öngördüğü yol beraat değil, kovuşturmanın ertelenmesiydi.', vic: -2,
      head: 'Ünlü sunucuya beraat', psub: '“Kullandım” demişti', body: 'Mahkeme bulundurma suçunun unsurlarının oluşmadığına karar verdi.', react: [['ic', 'Gazeteciler aynı anda telefonlarına eğiliyor.']], epi: 'Karar bozuldu; kovuşturmanın ertelenmesine hükmedildi.', short: 'Beraat' }
  ],
  th: 'Ünlü sunucu davası', ts: 'Şafak operasyonunda gözaltına alınan sabah programı sunucusu hâkim karşısında.'
});
