/* ---------- II. perde: the bus station ---------- */
Object.assign(CH, {
  harun: { name: 'Harun Tekeli', role: 'Sanık · örgüt mensubu, 31', expr: 'stern', p: { skin: SK.olive, hair: { s: 'buzz', c: HC.black }, beard: 'thick', jaw: 'square', outfit: { t: 'jacket', c: '#1e2226', s: '#30343a' } } },
  furkan: { name: 'Furkan Tekeli', role: 'Sanık · Harun\'un kuzeni, 20', expr: 'scared', p: { skin: SK.olive, hair: { s: 'messy', c: HC.dark }, jaw: 'narrow', outfit: { t: 'sweater', c: '#3a4a3a' } } },
  semra: { name: 'Semra Karaca', role: 'Katılan · oğlunu kaybetti', expr: 'grief', p: { skin: SK.light, scarf: '#22262c', age: 2, jaw: 'oval', outfit: { t: 'coat', c: '#18191c' } } },
  uzman: { name: 'Bülent Arı', role: 'Terörle Mücadele · bilirkişi', expr: 'calm', p: { skin: SK.light, hair: { s: 'short', c: HC.salt }, glasses: 'thin', age: 1, jaw: 'square', outfit: { t: 'suit', c: '#2a2e36', s: '#e6e6e6', tie: '#2a3a5a' } } }
});
const TERROR_LEAD = { kick: 'Son dakika', head: 'Otogarda patlama: 9 ölü', sub: 'Boğazkent Otogarı\'nda sabah saatlerinde patlama. 31 kişi yaralandı. Saldırıyı Kızıl Şafak üstlendi.', cap: 'Boğazkent Otogarı', body: 'Patlama, peronların en kalabalık olduğu 08.10\'da meydana geldi. Ölenler arasında iki öğrenci ve bir otobüs şoförü var.\nCumhurbaşkanı Varol: “Bu kanlı saldırının hesabı sorulacak.” Şehirde üç günlük yas ilan edildi.' };
const TERROR_GUNDEM = {
  15: { who: 'reis', head: '“Hesabı sorulacak”', t: 'Cumhurbaşkanı Varol, otogar saldırısının ardından “terörle mücadelede hiçbir hassasiyet tanınmayacak” dedi. Şehre giriş çıkışlarda kontrol noktaları kuruldu.' },
  16: { who: 'semra', head: 'Otogarda ölenler toprağa verildi', t: 'Cenazelerde binlerce kişi vardı. Semra Karaca, 19 yaşındaki oğlunun tabutu başında: “Bunu yapanların yüzünü görmek istiyorum.”' },
  18: { who: 'reis', head: 'Şafak operasyonları: 212 gözaltı', t: 'Otogar saldırısının ardından düzenlenen operasyonlarda gözaltı sayısı 212\'ye çıktı. Gözaltına alınanlar arasında öğretmenler ve öğrenciler de var.' },
  20: { who: 'uzman', head: '“Delil değil, liste”', t: 'Baro: “Örgüt üyeliği dosyalarının bir kısmında banka hesabı ve uygulama dışında delil yok.” Bakanlık: “Kimse teröre kalkan olamaz.”' },
  22: { who: 'semra', head: 'Otogar yeniden açıldı', t: 'Peronların yanına ölenlerin isimlerinin yazılı olduğu bir anıt konuldu. Semra Karaca her sabah oraya bir karanfil bırakıyor.' }
};
const MAYOR_STAGE = { 1: 1, 3: 2, 5: 3, 7: 4, 9: 5, 12: 6, 14: 7, 16: 8, 17: 9, 23: 10 };
function dayGundem(day, final) {
  if (final) return G.day >= 16 ? mayorGundem(day, true) : null;
  if (TERROR_GUNDEM[day]) return TERROR_GUNDEM[day];
  const st = MAYOR_STAGE[day]; return st ? mayorGundem(st, false) : null;
}

CASES.push({
  id: 'otogar', title: 'Otogar', no: '2027/077', crime: 'Kasten öldürme (9), öldürmeye teşebbüs (31), silahlı örgüt üyeliği',
  defs: ['harun', 'furkan'], def: 'harun', lawyer: 'kerem', cmp: 'semra', detained: true, audience: 1, tone: 'noon', time: 4, clock: 570, seed: 61, political: 1, noRet: true,
  vars: ['bilir', 'bilmez'],
  info: [['Sanık 1', 'Harun Tekeli, saldırının lojistikçisi'], ['Sanık 2', 'Furkan Tekeli, saldırganı otogara bıraktı'], ['Ölen', '9'], ['Yaralı', '31']],
  summary: 'Saldırganın kendisi olay yerinde öldü. Savcılığa göre Harun Tekeli saldırının hazırlığını yaptı, aracı kiraladı, saldırganı barındırdı. Kuzeni Furkan ise saldırganı sabah otogara arabayla bıraktı. Furkan “ne yaptığını bilmiyordum” diyor.',
  tags: [['devlet', 'Terör davası'], ['kamuoyu', 'Şehir yasta, öfkeli'], ['delil', 'Kamera, telefon, tanık']],
  ev: 74, ev2: 52,
  truth: v => v === 'bilir' ? 'Harun saldırının beyniydi. Furkan da biliyordu: Bir gece önce kuzeniyle örgütün videolarını izlemiş, “yarın büyük gün” mesajını o göndermişti.' : 'Harun saldırının beyniydi. Furkan ise hiçbir şey bilmiyordu; kuzeninin memlekete gideceğini sanmış, onu sabah otogara bırakıp işe gitmişti.',
  intro: [
    ['katip', '2027/077 esas. Tutuklu sanıklar Harun Tekeli ve Furkan Tekeli, müdafii Av. Kerem Uslu hazır. Katılan aileler adına Semra Karaca hazır.'],
    ['ic', 'Salonun yarısı siyah giyinmiş. Ön sırada dokuz fotoğraf, dokuz isim.'],
    ['savci', 'Sanıklar, dokuz insanın hayatını bir sabah peronda bitirdi. Her ölüm için ayrı ceza talep ediyorum.'],
    ['kerem', 'Harun Tekeli için söyleyecek sözüm yok, Sayın Başkan. Ama Furkan\'ı onunla aynı terazide tartmayın.']
  ],
  actions: [
    { id: 'semra', icon: 'witness', label: 'Katılanı dinle', sub: 'Semra Karaca', stand: 'semra',
      lines: [['semra', 'Oğlum Doruk, on dokuz yaşındaydı. Üniversiteye dönüyordu. Annem dedi, “Bir gün daha kalsaydı.”', { e: 'grief' }], ['semra', 'Ben bir şey istemiyorum. Sadece bunu yapanlar bir daha güneşi görmesin.']],
      qs: [{ q: 'Furkan Tekeli için ne düşünüyorsunuz?', lines: [['semra', '...Onun da annesi salonda. Gördüm. Bilmiyorum, Başkanım. Gerçekten bilmiyorum.', { e: 'sad' }]], note: 'Semra Karaca, Furkan hakkında emin değil.' }] },
    { id: 'harun', icon: 'speak', label: 'Sanığı dinle', sub: 'Harun Tekeli', stand: 'harun',
      lines: [['harun', 'Bu mahkemeyi tanımıyorum.', { e: 'stern' }], ['ic', 'Başka bir şey söylemiyor. Bakışları salonun arka duvarında.']],
      qs: [{ q: 'Furkan planı biliyor muydu?', lines: S => S.var === 'bilir' ? [['harun', 'Furkan davaya inanır. Herkes kendi payını taşır.', { e: 'stern' }], ['furkan', 'Abi, yapma!', { e: 'scared' }]] : [['harun', '...Furkan bir şey bilmez. O çocuk tavuk bile kesemez.', { e: 'stern' }], ['ic', 'İlk kez Harun\'un sesi değişiyor.']], note: S => S.var === 'bilir' ? 'Harun: “Furkan davaya inanır.”' : 'Harun: “Furkan bir şey bilmez.”', ev2: S => S.var === 'bilir' ? 10 : -12 }] },
    { id: 'furkan', icon: 'speak', label: 'Sanığı dinle', sub: 'Furkan Tekeli', stand: 'furkan',
      lines: [['furkan', 'Abim “memlekete gidiyorum, beni otogara bırak” dedi. Bıraktım. Sonra işe gittim. Haberleri iş yerinde duydum.', { e: 'scared' }], ['furkan', 'Dokuz kişi... Ben onu oraya götürdüm. Bunu hiç unutmayacağım.', { e: 'grief' }]],
      qs: [{ q: 'Bir gece önce ne yaptınız?', lines: S => S.var === 'bilir' ? [['furkan', '...Abimdeydim. Film izledik.', { e: 'scared' }], ['ic', 'Gözlerini kaçırıyor.']] : [['furkan', 'Gece vardiyasındaydım. Fabrikanın kart kayıtlarında var.', { e: 'sad' }]], note: S => S.var === 'bilir' ? 'Furkan, önceki geceyi geçiştirdi.' : 'Furkan: Önceki gece vardiyadaymış; kart kaydı var.', ev2: S => S.var === 'bilir' ? 6 : -6 }] },
    { id: 'uzman', icon: 'witness', label: 'Bilirkişiyi dinle', sub: 'Terörle Mücadele', stand: 'uzman',
      lines: [['uzman', 'Aracı Harun Tekeli kiraladı. Saldırgan üç hafta onun evinde kaldı. Evde patlayıcı kalıntısı bulundu.', { e: 'calm' }], ['uzman', 'Harun\'un örgütle bağlantısı yazışmalarla sabit.']],
      note: 'Bilirkişi: Harun\'un hazırlığı ve örgüt bağı sabit.', ev: 8 },
    { id: 'kamera', icon: 'video', label: 'Otogar kamerasını izle', sub: 'Peron 7', exhibit: { t: 'cctv', scene: 'street', ts: '15.01.2027 07:52:10', cam: 'OTOGAR-P7' },
      lines: [['ic', 'Furkan\'ın arabası perona yanaşıyor. Saldırgan iniyor, sırt çantasını alıyor. Furkan el sallıyor, gidiyor.'], ['ic', 'El sallamak. Bir veda mı, sıradan bir sabah mı?']], note: 'Kamera: Furkan saldırganı bırakıp el sallayarak gitmiş.' }
  ],
  events: {
    1: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Ülke bu kararı izliyor.', 'İkisine de en ağır ceza. Bunun tartışması olmaz.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: iki sanığa da en ağır ceza', up: 12, down: 14, reply: r, okT: 'Yukarısı memnun: “Terörle mücadelede taviz yok.”', badT: '“Teröriste merhamet eden hâkim” diye anılıyorsun.' }); },
    2: async A => { await A.lines([['katip', 'Başkanım, adliye önünde yüzlerce kişi var. Ellerinde ölenlerin fotoğrafları.'], ['@sfx', 'murmur']]); A.press('kamuoyu', { label: 'Kamuoyu: en ağır ceza', up: 12, down: 16, okT: 'Aileler karara başını eğip teşekkür etti.', badT: '“Dokuz can, bir de bu karar.” Sosyal medya alev alev.' }); }
  },
  celse2: {
    why: 'Furkan\'ın telefonu için dijital inceleme raporu', wait: 'Furkan\'ın telefonu inceleniyor. Bir çocuğun hayatı birkaç mesaja bağlı.', istText: 'Ara karar: Furkan\'ın telefonu için dijital inceleme raporu beklenecek.',
    paper: { kick: 'Otogar davası', head: 'Otogar davası ertelendi', sub: 'Mahkeme, kuzenin telefonunu inceletiyor', body: 'Otogar saldırısı davası, ikinci sanık Furkan Tekeli\'nin telefonunun incelenmesi için ertelendi.\nAileler kararı sessizce karşıladı.', photo: 'semra', expr: 'grief' },
    time: 2,
    intro: [['katip', '2027/077 esas, ikinci celse. Dijital inceleme raporu dosyada, Başkanım.']],
    actions: [
      { id: 'tel', icon: 'phone', label: 'Dijital inceleme raporu', sub: 'Furkan\'ın telefonu', exhibit: S => S.var === 'bilir' ? { t: 'chat', title: 'Harun Abi', msgs: [['in', 'Yarın büyük gün. Sabah 7.30\'da kapıdayım.', '23:41'], ['out', 'Tamam abi. Hazırım.', '23:43'], ['in', 'Telefonu yarın kapat.', '23:44']] } : { t: 'chat', title: 'Harun Abi', msgs: [['in', 'Sabah beni otogara bırakır mısın? Memlekete gidiyorum.', '21:12'], ['out', 'Tamam abi, işe giderken bırakırım. Teyzeme selam söyle', '21:20'], ['in', 'Söylerim.', '21:21']] },
        lines: S => S.var === 'bilir' ? [['ic', '“Yarın büyük gün.” “Telefonu kapat.” Furkan biliyordu.']] : [['ic', '“Teyzeme selam söyle.” Furkan, kuzeninin memlekete gittiğini sanıyordu.']], note: S => S.var === 'bilir' ? 'Telefon: Furkan saldırıyı biliyordu.' : 'Telefon: Furkan, kuzeninin memlekete gittiğini sanıyordu.', ev2: S => S.var === 'bilir' ? 22 : -24 }
    ]
  },
  closing: [
    ['savci', 'Dokuz ölüm, otuz bir yaralı. Her biri için ayrı ceza talep ediyorum.'],
    ['kerem', 'Harun için bir şey istemiyorum. Furkan için yalnızca şunu: Bilmediği bir suçun cezasını çekmesin.'],
    ['furkan', 'Ne ceza verirseniz verin. Ama ben bilmiyordum. Annem duysun diye söylüyorum.', { e: 'grief' }]
  ],
  cblocks: S => [
    { key: 'harun', counts: [
      { id: 'olum', t: 'Kasten öldürme (terör amacıyla)', law: 'CK 82 · her ölüm ayrı suç', n: 9, ev: S => S.ev + 6, opts: [{ id: 'agm', l: 'Ağırlaştırılmış müebbet', agm: 1 }, { id: 'ber', l: 'Beraat' }] },
      { id: 'tes', t: 'Öldürmeye teşebbüs', law: 'CK 82, 35 · her yaralı ayrı suç', n: 31, ev: S => S.ev, opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 15 }, { id: 'ber', l: 'Beraat' }] },
      { id: 'orgut', t: 'Silahlı örgüt üyeliği', law: 'CK 314', ev: S => S.ev + 4, opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 7, m: 6 }, { id: 'ber', l: 'Beraat' }] }
    ] },
    { key: 'furkan', counts: [
      { id: 'olum', t: 'Kasten öldürmeye katılma', law: 'CK 82, 37/39 · 9 ölüm', n: 9, ev: S => S.ev2, opts: [{ id: 'agm', l: 'Ağırlaştırılmış müebbet', agm: 1, s: 'Müşterek fail' }, { id: 'yard', l: 'Yardım eden', y: 15, s: 'İndirimli' }, { id: 'ber', l: 'Beraat', s: 'Bilmiyordu' }],
        ok: (S, id) => S.ev2 >= 60 ? id === 'yard' : id === 'ber', why: (S, id) => S.ev2 >= 60 ? (id === 'agm' ? 'saldırganı taşıdı ama eylemi yapan o değildi; yardım eden' : 'bildiği sabit; beraat olamaz') : 'bildiği ispatlanamadı' },
      { id: 'orgut', t: 'Silahlı örgüt üyeliği', law: 'CK 314', ev: S => S.ev2 - 4, opts: [{ id: 'mahk', l: 'Mahkûmiyet', y: 7, m: 6 }, { id: 'ber', l: 'Beraat' }] }
    ] }
  ],
  resolve(S, sel) {
    const J = countsJudge(S, this.cblocks(S), sel), f = sel.furkan.olum, both = f !== 'ber' && sel.furkan.orgut === 'mahk' && sel.harun.olum === 'agm';
    const reasons = judge(S, { legal: J.legal, vic: (J.legal ? 12 : -8) + (f !== 'ber' && S.var === 'bilmez' ? -10 : 0), dev: both, kam: sel.harun.olum === 'agm' && f !== 'ber' }).slice(1);
    const paper = { kick: 'Otogar davası', head: `Harun Tekeli\'ye ${J.defs.harun.str}`, sub: `Kuzen Furkan Tekeli: ${J.defs.furkan.str === 'ceza yok' ? 'beraat' : J.defs.furkan.str}`, body: 'Dokuz kişinin öldüğü otogar saldırısı davasında karar açıklandı. Mahkeme her ölüm için ayrı ceza verdi.\nSemra Karaca kararı ayakta dinledi, sonra oğlunun fotoğrafını göğsüne bastırdı.', photo: 'harun', expr: 'stern' };
    const react = [['@stand', 'furkan', f === 'ber' ? 'grief' : 'shock'], ['@sfx', 'murmur'], ['ic', f === 'ber' ? 'Furkan yere çöküyor. Arka sırada bir kadın hıçkırıyor; onun annesi. Semra Karaca o kadına uzun uzun bakıyor.' : 'Furkan\'ın annesi bayılıyor. Harun hiçbir şey hissetmiyormuş gibi tavana bakıyor.']];
    const epi = S.var === 'bilir' ? (f === 'ber' ? 'Furkan çıktığı gün ortadan kayboldu. İki yıl sonra adı başka bir dosyada geçti.' : 'Furkan cezaevinde ilk kez Semra Karaca\'ya bir mektup yazdı. Semra Hanım okumadan sakladı.') : (f === 'ber' ? 'Furkan bir yıl boyunca evden çıkamadı. Sonra her ayın 15\'inde otogardaki anıta bir karanfil bırakmaya başladı; Semra Hanım\'ınkinin yanına.' : 'Furkan bilmediği bir suçun cezasını çekti. Annesi her hafta cezaevinin önünde bekledi.');
    return { label: `Harun: ${J.defs.harun.str} · Furkan: ${J.defs.furkan.str === 'ceza yok' ? 'beraat' : J.defs.furkan.str}`, legal: J.legal, ist: J.ist, sicil: J.sicil, reasons, paper, react, epi, flag: { otogarV: f } };
  }
});
Object.assign(TEASER, { otogar: { head: 'Otogar davası başlıyor', sub: 'Dokuz kişinin öldüğü saldırıda iki sanık hâkim karşısında. Biri saldırganın kuzeni, 20 yaşında.' } });
