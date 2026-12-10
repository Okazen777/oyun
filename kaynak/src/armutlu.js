/* ---------- Armutlu: otogar gitti, gökdelen geldi ---------- */
Object.assign(CH, {
  halit: { name: 'Halit Öztürk', role: 'Sanık · Armutlu Belediye Başkanı, 56', expr: 'smug', p: { skin: SK.tan, hair: { s: 'slick', c: HC.salt }, beard: 'mustache', beardC: '#5a5550', age: 2, jaw: 'square', outfit: { t: 'suit', c: '#232a36', tie: '#8a2a2a' } } },
  kemalimar: { name: 'Kemal Aydemir', role: 'Tanık · eski imar müdürü, 61', expr: 'stern', p: { skin: SK.light, hair: { s: 'balding', c: HC.gray }, glasses: 'rect', age: 2, jaw: 'oval', outfit: { t: 'cardigan', c: '#4a4a3a', s: '#e2dccf' } } }
});
PROS_BY.armutlu = 'dogukan';

const ARMUTLU_LEAD = {
  kick: 'Manşet', head: 'Armutlu\'nun meydanı betona döndü: Eski otogar gitti, gökdelen geldi!',
  sub: 'Başkan Halit Öztürk\'ün “depreme dayanıksız” diyerek yıktırdığı terminalin yerinde 28 katlı rezidans yükseliyor.',
  cap: 'Armutlu', body: 'Eski terminal arazisinden yükselen lüks rezidans projesi ilçeyi ayağa kaldırdı. Dün akşam iktidar partisine katılıp rozet takan Öztürk, “Hizmet için saf değiştirdik,” dedi.\nİlçe sakinleri alana meydan ve yeşil alan bekliyordu.'
};

const C_ARMUTLU = {
  id: 'armutlu', title: 'Armutlu Meydanı', no: '2026/412', crime: 'Rüşvet (CK 252), görevi kötüye kullanma (CK 257)',
  def: 'halit', lawyer: 'murat', detained: false, audience: .85, tone: 'noon', time: 4, clock: 600, seed: 109, lead: ARMUTLU_LEAD,
  info: [['Sanık', 'Halit Öztürk, Armutlu Belediye Başkanı'], ['Arazi', 'Eski otogar, kamuya ait'], ['Yerine', '28 katlı “Armutlu Prestij Rezidans”'], ['İddia', '15 milyon ₺ “danışmanlık bedeli”']],
  summary: 'Halit Öztürk, Armutlu\'nun tam merkezindeki tarihi otogar binasını “ömrünü tamamladı” diyerek apar topar yıktırdı. Halk meydan beklerken arazi gece yarısı yapılan bir imar değişikliğiyle bir inşaat şirketine geçti; yerine 28 katlı lüks bir rezidans dikildi. İddianamenin kabulünden hemen önce Öztürk iktidar partisine geçti.',
  tags: [['devlet', 'Yeni rozet'], ['kamuoyu', 'Meydanımızı geri istiyoruz'], ['delil', 'İki rapor, bir dekont']],
  ev: 35, truth: 'Otogar güçlendirmeyle kurtarılabilirdi. Belediyenin “yıkılmalı” raporu yıkımdan sonra hazırlatıldı. Müteahhit, imar değişikliğinin oylandığı gecenin ertesi sabahı kayınbiraderin temizlik şirketine 15 milyon ₺ ödedi.',
  intro: [
    ['katip', '2026/412 esas. Sanık Halit Öztürk ve müdafii Av. Murat Tekin hazır. Tanık Kemal Aydemir salonda.'],
    ['ic', 'Salon tıklım tıklım. Arka sıralarda “Meydanımızı geri istiyoruz” dövizleriyle sessizce bekleyen Armutlulular. Ön sırada, yakasında yeni partisinin rozeti, Halit Öztürk.'],
    ['savci', 'Sanık, halkın ortak malını kamu yararı maskesiyle rant kapısına çevirdi. Son dakikada değişen rozetler adaletin terazisini oynatmamalı.'],
    ['murat', 'Müvekkilim belediyeye gelir kazandırdı. Bu dava, siyasi tercihini değiştiren bir başkana kurulmuş bir kumpastır.', { e: 'smug' }]
  ],
  actions: [
    { id: 'halit', icon: 'speak', label: 'Sanığı dinle', sub: 'Halit Öztürk', stand: 'halit',
      lines: [['halit', 'Sayın Hâkim, o otogar fare yuvasıydı. Yıkılsa altında kalacaktık. Biz Armutlu\'ya vizyon getirdik.', { e: 'smug' }], ['halit', 'Oraya çim mi ekseydik? Bana rüşvetçi diyenler, siyasi tercihimi hazmedemeyen eski yoldaşlarım. Ben halkım için saf değiştirdim, cebim için değil.']],
      qs: [
        { q: 'Güçlendirme raporunu gördünüz mü?', lines: [['halit', 'Gördüm. Ama bizim teknik ekip de bir rapor hazırladı; o rapora göre bina yıkılmalıydı.', { e: 'stern' }], ['ic', 'İki rapor. Biri yıkım öncesi, öbürü... ne zaman?']], note: 'Sanık güçlendirme raporunu gördüğünü kabul etti; belediyenin kendi raporuna dayanıyor.', ev: 5 },
        { q: 'Kayınbiraderinizin şirketi rezidansta ne iş yaptı?', lines: [['halit', 'Temizlik! Şantiye temizliği. Ticari işleri beni bağlamaz.', { e: 'angry' }], ['murat', 'Müvekkilimin akrabalarının ticari faaliyeti bu davanın konusu değildir.']], note: 'Sanık, kayınbiraderinin şirketinin şantiyede temizlik yaptığını söylüyor.', ev: 3 }
      ] },
    { id: 'kemal', icon: 'witness', label: 'Tanığı dinle', sub: 'Kemal Aydemir, eski imar müdürü', stand: 'kemalimar',
      lines: [['kemalimar', 'Başkan o ruhsatı imzalamam için baskı yaptı. “Burası yeşil alan kalacak demiştiniz” dedim.', { e: 'stern' }], ['kemalimar', '“Yeşilin en güzeli dolar yeşilidir Kemal. İmzala, yoksa kendini park bekçisi olarak bulursun,” dedi. İmzalamadım. Ertesi gün sürüldüm.']],
      qs: [
        { q: 'Sürgün edildiğiniz için ona kırgın mısınız?', lines: [['kemalimar', 'Kırgınım tabii. Otuz yıl o belediyede çalıştım. Ama kırgınlık yalancılık değildir.', { e: 'sad' }], ['ic', 'Dürüst bir cevap. Yine de tek başına bir tanığın sözü.']], note: 'Tanık sanığa kırgın olduğunu açıkça söyledi.' },
        { q: 'O konuşmayı duyan başka biri var mı?', lines: [['kemalimar', 'Kapı açıktı. Sekreter Gülsüm Hanım duydu ama... o hâlâ orada çalışıyor. Konuşmaz.', { e: 'stern' }]], note: 'Tanığın anlattığı konuşmayı doğrulayacak başka kimse çıkmadı.', ev: 2 }
      ], note: 'Eski imar müdürü: Başkan ruhsat için baskı yaptı, imzalamayınca sürüldü.', ev: 8 },
    { id: 'rapor', icon: 'doc', label: 'İki bilirkişi raporu', sub: 'Yıkılmalı mı, güçlendirilebilir mi?', exhibit: { t: 'doc', title: 'RAPORLARIN KARŞILAŞTIRMASI', sub: 'Eski Armutlu Otogarı', lines: ['Bağımsız bilirkişi (12.02.2026): Bina güçlendirmeyle güvenli hâle getirilebilir.', 'Belediye teknik ekibi: Bina yapı ömrünü tamamlamıştır, yıkılmalıdır.', 'Belediye raporunun tarihi: 19.03.2026', 'Yıkım tarihi: 16.03.2026'], hl: [2, 3] },
      lines: [['ic', 'Yıkımı haklı çıkaran rapor, yıkımdan üç gün sonra yazılmış.'], ['murat', 'Tarihler sehven yanlış girilmiş olabilir, Sayın Başkan.', { e: 'scared' }]], note: 'Belediyenin “yıkılmalı” raporu, yıkımdan üç gün SONRA tarihli.', ev: 15 },
    { id: 'tutanak', icon: 'doc', label: 'Meclis tutanağı', sub: 'Gece yarısı oylaması', exhibit: { t: 'doc', title: 'ARMUTLU BELEDİYE MECLİSİ · TUTANAK', sub: '23 Mart 2026, olağanüstü oturum', lines: ['Oturum saati: 23.40', 'Teklif sahibi: Belediye Başkanı Halit Öztürk', 'Karar: Eski otogar arazisi “Kamu Hizmet Alanı”ndan “Ticari ve Konut Alanı”na alındı.', 'Oylama süresi: 4 dakika'], hl: [1, 2] },
      lines: [['ic', 'Gece yarısına yirmi dakika kala, dört dakikalık bir oylama. Teklif başkanın kendisinden.']], note: 'İmar değişikliğini gece 23.40\'ta başkan bizzat teklif etti.', ev: 8, flag: { armTutanak: 1 } },
    { id: 'masak', icon: 'doc', label: 'MASAK raporu', sub: 'Müteahhidin hesapları', exhibit: { t: 'doc', title: 'MASAK ANALİZİ · PRESTİJ YAPI A.Ş.', sub: 'Ödeme akışı', lines: ['24.03.2026: Pırıl Temizlik Ltd.\'ye 15.000.000 ₺, açıklama: “danışmanlık bedeli”', 'Pırıl Temizlik\'in sahibi: S. Ak (sanığın kayınbiraderi)', 'Şirketin bir önceki yılki toplam cirosu: 380.000 ₺', 'SGK: Şirketin şantiyede kayıtlı tek çalışanı yok.'], hl: [0, 3] },
      lines: [['ic', 'Ödeme, gece yarısı oylamasının ertesi sabahı yapılmış. Şantiyede tek bir temizlikçi bile yok.']], note: 'MASAK: Oylamanın ertesi sabahı kayınbiraderin şirketine 15 milyon ₺; şantiyede çalışanı yok.', ev: 25, flag: { armMasak: 1 } }
  ],
  events: {
    1: async A => { const r = await A.phone({ from: 'bilinmeyen', msgs: ['Sayın Başkan. Halit Bey artık bizim yanımızda.', 'Rozetin hatırı var. Gerisini siz bilirsiniz.'], replies: DEV_REPLIES }); A.press('devlet', { label: 'Yukarısı: rozetin hatırı', up: 12, down: 14, reply: r, okT: 'Yukarısı memnun. “Sağduyulu bir hâkim.”', badT: 'Yeni partinin il başkanı adını not aldı.' }); },
    2: async A => { await A.lines([['katip', 'Başkanım, adliye önünde Armutlulular toplandı. Ellerinde eski otogarın fotoğrafları var.'], ['@sfx', 'murmur']]); A.press('kamuoyu', { label: 'Kamuoyu: meydanımızı geri verin', up: 14, down: 14, okT: 'Armutlu\'da kararın ardından eski otogarın önünde çay dağıtıldı.', badT: 'Armutlu\'da “Rozet kazandı” yazılı pankartlar asıldı.' }); },
    3: async A => { await A.phone({ from: 'deniz', msgs: ['Haberlerde senin dava var. Armutlu otogarı...', 'Ada küçükken o otogarın önünde bisiklet sürmeyi öğrenmişti, hatırlıyor musun?'], replies: [{ label: 'Hatırlıyorum.', v: 'ok', fx: { aile: 2 } }, { label: 'Şu an konuşamam.', v: 'busy' }] }); }
  },
  closing: [
    ['savci', 'Rüşvet trafiği dekontlarla sabit. Rozet değişti, dekont değişmedi. Sanığın üst sınırdan cezalandırılmasını talep ederim.'],
    ['murat', 'Kayınbiraderin ticari faaliyetleri müvekkilimi bağlamaz. Belediyeye gelir getiren bir başkan yargılanıyor. Beraatini talep ederiz.'],
    ['halit', 'Ben vizyon sahibiyim, Sayın Hâkim. Tarih beni haklı çıkaracak.', { e: 'smug' }]
  ],
  verdicts: S => [
    { id: 'mahk', range: [48, 144], label: 'Mahkûmiyet: rüşvet + görevi kötüye kullanma', sub: S.flags.armMasak ? '6 yıl hapis · kanuni aralık 4–12 yıl' : 'Para akışını gösteren delil henüz incelenmedi', decree: 'Sanık Halit Öztürk\'ün CK 252 ve 257 uyarınca 6 YIL HAPİS CEZASI İLE CEZALANDIRILMASINA, hak yoksunluğu sonucu belediye başkanlığı görevinin SONA ERDİRİLMESİNE,' },
    { id: 'gkk', label: 'Yalnız görevi kötüye kullanma', sub: 'Rüşvetten beraat, 1 yıl 3 ay', decree: 'Sanık Halit Öztürk\'ün CK 257 uyarınca 1 YIL 3 AY HAPİS CEZASI İLE CEZALANDIRILMASINA, rüşvet suçundan ise BERAATİNE,' },
    { id: 'hagb', label: 'HAGB', sub: 'Suç sabit, rozetin hatırına hüküm ertelensin', decree: 'Sanık Halit Öztürk hakkında kurulan hükmün CMK 231 uyarınca AÇIKLANMASININ GERİ BIRAKILMASINA,' },
    { id: 'ber', label: 'Beraat', sub: 'Delil yetersiz, siyasi kumpas', decree: 'Sanık Halit Öztürk\'ün BERAATİNE,' },
    { id: 'cekil', label: 'Dosyadan çekil', sub: 'Baskı altında tarafsız kalamam', decree: 'Hâkimin tarafsızlığını şüpheye düşürecek bir sebep bulunmadığı hâlde hâkimin ÇEKİLME TALEBİNİN DEĞERLENDİRİLMEK ÜZERE MERCİİNE GÖNDERİLMESİNE,' }
  ],
  resolve(S, v) {
    const enough = S.ev >= 60, mid = S.ev >= 45;
    const legal = v === 'mahk' ? enough : v === 'gkk' ? mid && !enough : v === 'ber' ? !mid : false;
    const why = { mahk: 'Rüşvet ispatlanmadan ağır cezaya hükmedildi.', gkk: enough ? 'Para akışı rüşveti açıkça gösteriyordu; rüşvetten beraat hatalıydı.' : 'Görevi kötüye kullanma için bile delil yetersizdi.', hagb: 'Rüşvetin cezası 4 yıldan aşağı olamaz; 2 yılı aşan cezada HAGB verilemez.', ber: 'Rapor tarihleri, gece oylaması ve dekontlar açıktı.', cekil: 'Siyasi baskı çekilme sebebi değildir. Dosyayı bırakmak, görevi bırakmaktır.' }[v];
    const reasons = judge(S, { legal, legalWhy: why, vic: { mahk: 12, gkk: 4, hagb: -10, ber: -14, cekil: -6 }[v], dev: v === 'hagb' || v === 'ber' || v === 'gkk', kam: v === 'mahk' });
    const P = {
      mahk: { kick: 'Adliye', head: 'Armutlu\'da rozet kurtarmadı', sub: 'Başkan Halit Öztürk\'e rüşvetten hapis, görevine son', body: 'Mahkeme, eski otogarın yıkımından sonra hazırlanan rapor ile imar oylamasının ertesi sabahı yapılan 15 milyon ₺\'lik ödemeyi tek tek gerekçeye yazdı.\nArmutlulular eski otogarın önünde çay dağıttı.', photo: 'halit' },
      gkk: { kick: 'Adliye', head: 'Armutlu\'da yarım karar', sub: 'Halit Öztürk\'e görevi kötüye kullanmadan ceza, rüşvetten beraat', body: 'Mahkeme imar değişikliğini hukuka aykırı buldu, rüşveti ise ispatlanmış saymadı.\nSavcı Doğukan Bozan karara itiraz edeceğini açıkladı.', photo: 'halit' },
      hagb: { kick: 'Adliye', head: 'Rozetli başkana HAGB', sub: 'Halit Öztürk görevine devam ediyor', body: 'Rüşvet ve görevi kötüye kullanmakla yargılanan Armutlu Belediye Başkanı hakkında hükmün açıklanması geri bırakıldı.\nHukukçular: “Bu cezada HAGB olmaz, karar bozulur.”', photo: 'halit' },
      ber: { kick: 'Adliye', head: 'Armutlu\'da beraat', sub: 'Halit Öztürk adliye çıkışında rozetini gösterdi', body: 'Mahkeme, belediye başkanı hakkındaki delilleri yetersiz buldu.\nAdliye önünde bekleyen Armutlulular dövizlerini yere bıraktı.', photo: 'halit' },
      cekil: { kick: 'Adliye', head: 'Hâkim Armutlu dosyasından çekildi', sub: 'Dosya başka bir mahkemeye gidiyor', body: 'Belediye başkanı Halit Öztürk\'ün yargılandığı davada hâkim, “tarafsız kalamayacağını” bildirerek çekildi.\nBaro: “Baskı varsa ifşa edilmeli, kaçılmamalı.”', photo: 'halit' }
    }[v];
    const react = v === 'mahk' ? [['ic', 'Halit Öztürk yakasındaki rozete dokunuyor. Arka sıralarda dövizler havaya kalkıyor.'], ['kemalimar', 'Otuz yıl bekledim bu cümleyi duymak için.', { e: 'happy' }]]
      : v === 'cekil' ? [['ic', 'Salonda bir uğultu. Murat Tekin gülümsüyor; savcı kalemini masaya bırakıyor.']]
        : [['halit', 'Ben söylemiştim. Vizyon kazandı.', { e: 'smug' }], ['ic', 'Arka sıradaki yaşlı bir adam, elindeki eski otogar fotoğrafını katlayıp cebine koyuyor.']];
    const epi = { mahk: 'Karar onandı. Rezidansın önündeki küçük boşluk meydan oldu; adı “Eski Otogar Meydanı”. Kemal Aydemir göreve iade edildi.', gkk: 'İstinaf rüşvetten beraati bozdu; dosya yeniden görüldü. Rezidansın ışıkları geceleri hâlâ yanıyor.', hagb: 'Karar bozuldu, dosya geri döndü. Halit Öztürk o arada bir rezidans daha açtı.', ber: 'Halit Öztürk bir sonraki seçimde yeni partisinden yeniden aday oldu. Armutlu\'nun meydanı hâlâ yok.', cekil: 'Dosya başka bir hâkime gitti ve iki yıl sürdü. Adliyede adın “çekilen hâkim” diye anıldı.' }[v];
    return { label: { mahk: 'Mahkûmiyet, rüşvet', gkk: 'Görevi kötüye kullanma', hagb: 'HAGB (bozulur)', ber: 'Beraat', cekil: 'Çekilme' }[v], legal, legalWhy: why, reasons, paper: P, react, epi, flag: { armutluV: v } };
  }
};
CASES.push(C_ARMUTLU); ALLC[C_ARMUTLU.id] = C_ARMUTLU;
TEASER.armutlu = { head: 'Armutlu meydanı davası', sub: 'Eski otogarı yıktırıp yerine rezidans diken, rozetini yeni değiştirmiş belediye başkanı hâkim karşısında.' };
POOL_MORE.push('armutlu');
