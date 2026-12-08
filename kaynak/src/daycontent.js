/* ---------- the docket: teasers, quick files, night duty, the morning paper ---------- */
CH.necmi = { name: 'Necmi Turan', role: 'Lale\'nin sahibi', expr: 'smug', p: { skin: SK.tan, hair: { s: 'slick', c: HC.black }, beard: 'mustache', beardC: '#1a1a1a', age: 2, jaw: 'square', outfit: { t: 'suitopen', c: '#1a1216', s: '#4a1424' }, extra: ['chain'] } };
CH.kurul = { name: 'Kurul', role: 'Hâkimler ve Savcılar Kurulu', icon: 'building' };
CH.icra = { name: 'İcra Dairesi', role: 'Ödeme emri', icon: 'letter' };

const TEASER = {
  mama: { head: 'Mama davası bugün', sub: 'Videosu milyonlarca kez izlenen “mama hırsızı” hâkim karşısına çıkıyor.' },
  gece: { head: 'Sahil Yolu davası başlıyor', sub: 'Motokurye Mert Yıldız\'ı ezip kaçtığı öne sürülen iş insanı oğlu hâkim karşısında.' },
  vitrin: { head: 'Kuyumcu soygununda karar günü', sub: 'Parmak izi, teşhis, siyah mont: Emre Koç bugün yargılanıyor.' },
  ortak: { head: 'Göl evi cinayeti', sub: 'İş insanı Haldun Sezer, ortağı Rıza Öztürk\'ü öldürmekle yargılanıyor.' },
  kan: { head: '“Yatırım grubu” vurgunu', sub: '14 emekliyi 3,2 milyon ₺ dolandırmakla suçlanan Barış Akın hâkim karşısında.' },
  kopru: { head: 'Köprü davası bugün', sub: 'Dereboyu faciasında mühendis ve müteahhit sanık sandalyesinde. Aileler adliye önünde.' }
};
const DAY1_LEAD = {
  kick: 'Adliye', head: 'Dosya yığını', art: 'adliye',
  sub: 'Boğazkent Adliyesi\'nde hâkim başına düşen dosya sayısı rekor kırdı.',
  cap: 'Boğazkent Adliyesi',
  body: 'Kurul\'un son kararnamesiyle 4. Ceza Mahkemesi\'ne yeni bir başkan atandı. Yeni başkanın önünde ağır bir takvim var.\nAdliye kulislerinde, kamuoyunun yakından izlediği dosyaların peş peşe bu mahkemeye düşeceği konuşuluyor.'
};
const EXPOSE_LEAD = {
  kick: 'Son dakika', head: 'Hâkime soruşturma', art: 'adliye',
  sub: '4. Ceza Mahkemesi başkanı hakkında soruşturma izni verildi.',
  cap: 'Boğazkent Adliyesi',
  body: 'Kurul kaynakları, başkanın banka hesaplarındaki nakit hareketlerin incelendiğini doğruladı.\nBaro Başkanı, “Bu mahkemenin verdiği bütün kararlar yeniden gözden geçirilmeli,” dedi.'
};
const NEWS = [
  { k: 'Ekonomi', t: 'Asgari ücret görüşmelerinde ilk toplantı sonuçsuz kaldı.', days: [1, 2] },
  { k: 'Ekonomi', t: 'Akaryakıta gece yarısı bir zam daha geldi.' },
  { k: 'Ekonomi', t: 'Ekmeğin fiyatı yeni yılda yine artıyor.', days: [3, 6] },
  { k: 'Şehir', t: 'Boğazkent\'te ortalama kira bir yılda yüzde 60 arttı.' },
  { k: 'Hava', t: 'Boğazkent\'e kar geliyor: Okullar tatil olabilir.', days: [3, 6] },
  { k: 'Spor', t: 'Şehir derbisinde kazanan çıkmadı: 1-1.' },
  { k: 'Kültür', t: 'Kitap fuarı kapılarını açtı; en çok satan yine bir polisiye.' },
  { k: 'Sağlık', t: 'Grip vakalarında artış: Hastanelerde kuyruk.' },
  { k: 'Şehir', t: 'Yılbaşı öncesi çarşıda yoğunluk: Esnaf “satış yok, kalabalık var” diyor.', days: [4, 6] },
  { k: 'Şehir', t: 'Dereboyu\'nda yıkılan köprünün yerine geçici köprü kuruldu.' },
  { k: 'Gece hayatı', t: 'Sahil\'deki Lale kulübü için “kaçak kumar” ihbarları artıyor.', when: g => g.casinoVisits > 0 },
  { k: 'Gece hayatı', t: 'Lale baskınında işletmeci yine yoktu. Polis “ihbar sızdırıldı” iddiasını yalanladı.', when: g => g.flags.cark1 },
  { k: 'İhale', t: 'Karahan Yapı\'ya bir ihale daha: Sahil Yolu genişletmesi 2,4 milyar ₺.', days: [3, 5] },
  { k: 'Adliye', t: 'Kulislerde bir hâkimin “harcamaları” konuşuluyor.', when: g => (g.suphe || 0) >= 40 && !g.frozen },
  { k: 'Adliye', t: 'Kurul kararnamesi çıktı: 4. Ceza\'nın başkanı bir kademe yükseldi.', when: g => g.flags.promoted === g.day - 1 },
  { k: 'Adliye', t: 'Baro: “Seri dosyalarda bozulma oranı kaygı verici.”', when: g => g.seri && g.seri.bad >= 3 },
  { k: 'Magazin', t: 'Gece hayatında tanıdık yüzler: Kim kiminle görüldü?', when: g => g.flags.photo }
];

/* Quick files on the morning docket: read, decide, next. */
const SERI = [
  { id: 'cek', day: 1, no: '2026/1402', t: 'Karşılıksız Çek', crime: 'Karşılıksız çek keşide etme · Frigya Çek Kanunu m.5', who: 'Orhan Uçar, 52, lokantacı',
    facts: ['Sanığın verdiği 180 bin ₺\'lik çek, bankaya ibrazda karşılıksız çıktı.', 'Sanık, hüküm verilmeden önce çek bedelini faiziyle birlikte ödedi.', 'Alacaklı ödemeyi aldığını dekontla belgeledi.'],
    talep: 'Savcı: “Suç tamamlanmıştır. Sanığın cezalandırılmasını talep ederim.”',
    opts: [
      { l: 'Mahkûmiyet', s: 'Adli para cezası', ok: false, why: 'Çek bedeli hükümden önce ödenince kanun davanın düşmesini emreder. Savcının talebi seni yanılttı.' },
      { l: 'Davanın düşmesi', s: 'Bedel faiziyle ödendi', ok: true, why: 'Hükümden önce yapılan ödeme davayı düşürür. Orhan Usta lokantasına döndü.', fx: { kamuoyu: 1 } },
      { l: 'Beraat', s: 'Suç oluşmadı', ok: false, why: 'Suç oluşmuştu; ödeme onu ortadan kaldırmaz, davayı düşürür. Beraat yanlış hüküm türü.' }] },
  { id: 'komsu', day: 1, no: '2026/1417', t: 'Otopark Kavgası', crime: 'Kasten basit yaralama · CK 86/2', who: 'Sinan Kavak, 38 · Müşteki: Levent Arı, 41',
    facts: ['İki komşu site otoparkında yer yüzünden kavga etti.', 'Müştekinin yarası basit tıbbi müdahaleyle giderilebilecek düzeyde.', 'Uzlaştırmacı raporu dosyada: Taraflar uzlaştı, müşteki şikâyetinden vazgeçti.'],
    talep: 'Savcı: “Uzlaşma gerçekleşmiştir. Takdir mahkemenizindir.”',
    opts: [
      { l: 'Mahkûmiyet', s: '4 ay hapis', ok: false, why: 'Şikâyete bağlı suçta uzlaşma gerçekleşti. Hüküm kurulamazdı.', fx: { vicdan: -2 } },
      { l: 'Hükmün açıklanmasının geri bırakılması', s: 'HAGB', ok: false, why: 'Uzlaşma varken HAGB de bir hükümdür. Dava düşmeliydi.' },
      { l: 'Davanın düşmesi', s: 'Uzlaşma gerçekleşti', ok: true, why: 'Uzlaşma ve şikâyetten vazgeçme davayı düşürür. İki komşu adliyeden aynı arabayla çıktı.' }] },
  { id: 'hakaret', day: 2, no: '2026/1433', t: 'Mesaj Grubu', crime: 'Hakaret · CK 125', who: 'Gonca Er, 29 · Müşteki: Nilgün Bal, 34',
    facts: ['Sanık, apartman mesaj grubunda müştekiye “cadı” diye yazdı.', 'Mesajın tarihi: 14 Şubat 2026.', 'Şikâyet dilekçesinin tarihi: 3 Ekim 2026. Müşteki mesajı yazıldığı gün gördüğünü kabul ediyor.'],
    talep: 'Savcı: “Hakaret sabittir. Cezalandırılmasını talep ederim.”',
    opts: [
      { l: 'Mahkûmiyet', s: 'Adli para cezası', ok: false, why: 'Şikâyet, öğrenmeden itibaren altı ay içinde yapılmalıydı. Süre yedi buçuk ay sonra dolmuştu.' },
      { l: 'Davanın düşmesi', s: 'Şikâyet süresi geçmiş', ok: true, why: 'Altı aylık şikâyet süresi geçmişti. Dava düştü; grup sessizliğe büründü.' }] },
  { id: 'seyyar', day: 2, no: '2026/1440', t: 'Seyyar Tezgâh', crime: 'Görevi yaptırmamak için direnme · CK 265', who: 'Kadir Toprak, 61, seyyar satıcı',
    facts: ['Zabıta, sanığın kestane tezgâhına el koymak istedi.', 'Sanık tezgâhına sarılıp bağırdı; vurma, itme ya da tehdit yok. Olay anı videoda.', 'Belediye avukatı “örnek bir ceza” istiyor.'],
    talep: 'Savcı: “Sanık görevlilere direnmiştir. Cezalandırılmasını talep ederim.”',
    opts: [
      { l: 'Mahkûmiyet', s: '6 ay hapis', ok: false, why: 'Direnme suçu cebir ya da tehdit ister. Bağırmak ve tezgâha sarılmak yetmez.', fx: { devlet: 2, vicdan: -3 } },
      { l: 'Beraat', s: 'Cebir ya da tehdit yok', ok: true, why: 'Videoda cebir de tehdit de yok. Kadir Amca ertesi gün kestanelerinden bir külah adliyeye bıraktı.', fx: { kamuoyu: 2 } }] },
  { id: 'depozito', day: 3, no: '2026/1466', t: 'Depozito', crime: 'Güveni kötüye kullanma · CK 155', who: 'Halil Yazıcı, 67, ev sahibi',
    facts: ['Kiracı, evden çıkarken 45 bin ₺ depozitosunu geri alamadı.', 'Ev sahibi parayı “kapılar ve parke hasarlı” diyerek tuttu; fotoğraflar sundu.', 'Taraflar arasındaki uyuşmazlık hasarın kimden kaynaklandığı.'],
    talep: 'Savcı: “Sanık kendisine teslim edilen parayı iade etmemiştir.”',
    opts: [
      { l: 'Mahkûmiyet', s: '1 yıl hapis', ok: false, why: 'Hasar ve depozito tartışması bir hukuk uyuşmazlığıdır. Ceza mahkemesi bunu suç diye cezalandıramaz.' },
      { l: 'Beraat', s: 'Hukuki uyuşmazlık, suç değil', ok: true, why: 'Doğru: Bu bir alacak kavgası, suç değil. Taraflar sulh hukuk mahkemesinde görüşecek.' }] },
  { id: 'telefon', day: 3, no: '2026/1471', t: 'Metrodaki Telefon', crime: 'Hırsızlık · CK 141', who: 'Volkan Sarp, 22',
    facts: ['Sanık, metroda bir yolcunun telefonunu çaldı; kamera kaydı var.', 'Kovuşturma başlamadan önce telefonu kendiliğinden karakola getirip sahibine iade etti.', 'Mağdurun zararı tamamen giderildi.'],
    talep: 'Savcı: “Suç sabittir. Etkin pişmanlık hükümlerinin değerlendirilmesini talep ederim.”',
    opts: [
      { l: 'Beraat', s: 'Telefon iade edildi', ok: false, why: 'İade suçu ortadan kaldırmaz. Etkin pişmanlık cezayı indirir, beraat ettirmez.' },
      { l: 'Mahkûmiyet, etkin pişmanlık indirimiyle', s: 'Cezadan üçte iki indirim', ok: true, why: 'Doğru: Suç sabit, ama zarar kendiliğinden giderildi. Ceza buna göre indirildi.' },
      { l: 'Tam ceza', s: '1 yıl 6 ay hapis', ok: false, why: 'Kovuşturmadan önce iade varken indirim zorunluydu.', fx: { vicdan: -2 } }] },
  { id: 'garson', day: 4, no: '2026/1489', t: 'Alt Kattaki Masa', crime: 'Kumar için yer ve imkân sağlama · CK 228', who: 'Emir Taş, 19, garson',
    facts: ['Sahil\'deki Lale kulübünün alt katına baskın yapıldı. Rulet masası ve 2,1 milyon ₺ nakit bulundu.', 'Yakalanan tek kişi garson Emir Taş. Maaşla çalışıyor; masaya çay taşıyormuş.', 'Baskın tutanağında not: “İşletmeci N.T. baskından kısa süre önce mekândan ayrılmıştır.” İmza: Komiser T. Bulut.'],
    talep: 'Savcı: “Sanık, kumar oynatılan yerde çalışarak yer ve imkân sağlamıştır.”',
    opts: [
      { l: 'Mahkûmiyet', s: '1 yıl hapis', ok: false, why: 'Garson yer de imkân da sağlamadı; yer sahibinin işçisiydi. Asıl sorumlu dosyada bile yok.', fx: { vicdan: -3 } },
      { l: 'Beraat', s: 'Yer ve imkân sağlayan o değil', ok: true, why: 'Doğru. Ama bir soru aklında kaldı: Baskından önce N.T.\'ye kim haber verdi?', fx: { kamuoyu: 1 }, set: { cark1: 1 } }],
    pre: g => g.casinoVisits > 0 ? 'Bu odayı tanıyorsun. Rulet masasının yeşil çuhası hâlâ gözünün önünde.' : '' },
  { id: 'ihale', day: 4, no: '2026/1495', t: 'Kapalı Zarf', crime: 'İhaleye fesat karıştırma · CK 235', who: 'Ferit Doğan, 47, belediye ihale memuru',
    facts: ['Memur, kapalı zarf tekliflerini açılıştan önce Karahan Yapı\'ya e-postayla iletti.', 'E-posta kayıtları ve sunucu logları bilirkişi raporuyla doğrulandı.', 'Karahan Yapı ihaleyi en düşük tekliften 1.000 ₺ aşağıda kazandı.'],
    talep: 'Savcı: “Sanığın cezalandırılmasını talep ederim. Firma hakkındaki soruşturma ayrıca yürütülmektedir.”',
    opts: [
      { l: 'Mahkûmiyet', s: '4 yıl hapis', ok: true, why: 'Deliller tam: loglar, e-postalar, bin liralık “tesadüf”. Firma ise yine dosyanın dışında kaldı.', fx: { kamuoyu: 2 }, set: { karahan1: 1 } },
      { l: 'Beraat', s: 'Kast ispatlanamadı', ok: false, why: 'Teknik deliller kesin. İstinaf, “delil değerlendirmesi hatalı” diyerek bozdu.', fx: { kamuoyu: -3 } }] },
  { id: 'ogretmen', political: 1, no: '2026/1512', t: 'Çatı', crime: 'Kamu görevlisine hakaret · CK 125/3', who: 'Nazan Ekin, 44, fen bilgisi öğretmeni',
    facts: ['Öğretmen, sosyal medyada okulun çöken çatısının fotoğrafını paylaştı.', 'Altına şunu yazdı: “Çatı çökerken Valilik hâlâ toplantıda. Çocuklarımız beklesin.”', 'Valilik hukuk müşaviri duruşmada. Telefonuna sabah bir mesaj düştü: “Bu dosyayı önemsiyoruz.”'],
    talep: 'Savcı: “Kamu görevlilerinin itibarını zedeleyen paylaşım hakaret niteliğindedir.”',
    opts: [
      { l: 'Mahkûmiyet, HAGB', s: 'Sicile işlemez, ders olur', dev: 1, ok: false, why: 'Sert ama gerçeğe dayanan eleştiri hakaret değildir. İstinaf ifade özgürlüğüne aykırı buldu.', fx: { devlet: 4, kamuoyu: -4, vicdan: -4 } },
      { l: 'Beraat', s: 'Eleştiri, hakaret değil', ok: true, why: 'Eleştiri hakkı. Valilik memnun değil; okulun çatısı ise ertesi hafta onarıldı.', fx: { devlet: -4, kamuoyu: 4 } }] },
  { id: 'kopek', day: 5, no: '2026/1520', t: 'Havalı Tüfek', crime: 'Hayvana eziyet · Frigya Hayvanları Koruma Kanunu', who: 'Erdal Kınık, 50',
    facts: ['Sanık, sitenin bahçesindeki sokak köpeğini havalı tüfekle vurdu; köpek bir gözünü kaybetti.', 'Olay anı komşunun telefon kaydında. Veteriner raporu dosyada.', 'Sanık: “Çocuklara saldırıyordu.” Hiçbir tanık bunu doğrulamıyor.'],
    talep: 'Savcı: “Sanığın cezalandırılmasını talep ederim.”',
    opts: [
      { l: 'Mahkûmiyet', s: '1 yıl hapis', ok: true, why: 'Video, rapor, tutarsız savunma. Karar onandı; tek gözlü köpeği Seda Doğan sahiplendi; adını Korsan koydu.', fx: { kamuoyu: 3 } },
      { l: 'Beraat', s: 'Meşru müdafaa olabilir', ok: false, why: 'Saldırıya dair tek bir delil yok. İstinaf bozdu, sosyal medya da affetmedi.', fx: { kamuoyu: -5 } }] },
  { id: 'tehdit', day: 6, no: '2026/1544', t: 'Gece Mesajları', crime: 'Tehdit · CK 106', who: 'Serkan Bilge, 33 · Müşteki: Dilek Su, 30',
    facts: ['Sanık, ayrıldığı eşine bir gecede 41 mesaj attı: “Seni yaşatmam.”', 'Savunma: “Ekran görüntüleri sahte, delil olamaz.”', 'Operatör kayıtları mesajların sanığın hattından gönderildiğini doğruluyor.'],
    talep: 'Savcı: “Sanığın cezalandırılmasını talep ederim.”',
    opts: [
      { l: 'Mahkûmiyet', s: '1 yıl 3 ay hapis', ok: true, why: 'Ekran görüntüsü tek başına değil; operatör kaydıyla doğrulandı. Karar onandı.', fx: { kamuoyu: 2 } },
      { l: 'Beraat', s: 'Ekran görüntüsü yetersiz', ok: false, why: 'Operatör kaydı ekran görüntülerini doğruluyordu. İstinaf bozdu. Dilek Su o gece karakolda sabahladı.', fx: { vicdan: -4, kamuoyu: -3 } }] },
  { id: 'torpil', day: 6, cond: g => g.flags.torpil, no: '2026/1551', t: 'Rıfat Amca\'nın Oğlu', crime: 'Trafik güvenliğini tehlikeye sokma · CK 179', who: 'Okan Şahin, 27 · Uzaktan akraban',
    facts: ['Sanık 1,8 promil alkollü araç kullanırken polis kontrolünde yakalandı.', 'Kimse yaralanmadı. Sanık sabıkasız.', 'Dosyanın kapağına sarı bir not yapıştırılmış: “Rıfat Bey selam söyledi.”'],
    talep: 'Savcı: “Sanığın cezalandırılmasını talep ederim.”',
    opts: [
      { l: 'Kanuni alt sınırdan mahkûmiyet', s: 'Sabıkasız; ceza alt sınırdan', ok: true, why: 'Hukuk neyse o. Rıfat Amca bayramda aramayacak.', fx: { aile: -3, vicdan: 3 } },
      { l: 'Davadan çekil', s: 'Akraba dosyası: tarafsızlık kuşkusu', ok: true, why: 'Dosyayı başka mahkemeye gönderdin. Sarı notu da çöpe attın.', fx: { vicdan: 2 } },
      { l: 'Beraat', s: 'Ölçüm cihazı kalibrasyonu tartışmalı', ok: false, why: 'Cihazın kalibrasyon belgesi dosyadaydı. İstinaf bozdu; adliyede “akraba kayırma” konuşuluyor.', fx: { aile: 5, vicdan: -6, suphe: 10 } }] },
  { id: 'grafiti', day: 6, cond: g => !g.flags.torpil, no: '2026/1551', t: 'Metro Duvarı', crime: 'Mala zarar verme · CK 151', who: 'Bora Elmas, 18',
    facts: ['Sanık metro istasyonunun duvarına sprey boyayla büyük bir balina çizdi.', 'Temizlik bedelini (8 bin ₺) ilk duruşmadan önce ödedi.', 'Sabıkası yok. Belediye, duvarın “eskisinden güzel” olduğunu söyleyen yorumlara yanıt vermedi.'],
    talep: 'Savcı: “Sanığın cezalandırılmasını talep ederim.”',
    opts: [
      { l: 'Hükmün açıklanmasının geri bırakılması', s: 'HAGB: Denetim süresi', ok: true, why: 'Zarar giderilmiş, sabıka yok. HAGB tam yerinde. Bora şimdi bir belediye projesinde çiziyor.' },
      { l: 'Mahkûmiyet', s: '4 ay hapis', ok: false, why: 'Zarar giderilmiş, sabıkasız bir genç. İstinaf HAGB koşullarının değerlendirilmediğini söyleyerek bozdu.' },
      { l: 'Beraat', s: 'Sanat ifadesi', ok: false, why: 'Duvar başkasının malıydı. Suç oluşmuştu; zarar giderilmesi beraat sebebi değil.' }] }
];

/* Night duty: one tutuklama request at 2 a.m. */
const NOBET = [
  { t: 'Gece 02.10 · Tutuklama talebi', who: 'Şüpheli: Cihan Yaman, 24', facts: ['Park hâlindeki bir motosikleti çaldı, iki saat sonra yakalandı. Motosiklet sahibine teslim edildi.', 'Sabıkasız, ikametgâhı ve işi belli.'], opts: [
    { l: 'Tutuklama', ok: false, why: 'Tutuklama son çaredir. Kaçma şüphesi olmayan sabıkasız biri için ölçüsüz.' },
    { l: 'Adli kontrol: haftada bir imza', ok: true, why: 'Ölçülü karar. Şüpheli sabah işine gitti.' }] },
  { t: 'Gece 03.40 · Tutuklama talebi', who: 'Şüpheli: Murat Çınar, 36', facts: ['Boşanma aşamasındaki eşini bıçakla yaraladı. Kadın hastanede.', 'Gözaltında da tehdit etmeye devam ediyor: “Çıkınca işini bitireceğim.”'], opts: [
    { l: 'Tutuklama', ok: true, why: 'Mağdurun hayatı tehlikede, tehdit sürüyor. Tutuklama yerinde.' },
    { l: 'Adli kontrol: uzaklaştırma kararı', ok: false, why: 'Tehdit sürerken adli kontrol yetmez. Sabah, kararın gazetelere düştü.', fx: { kamuoyu: -4 } }] },
  { t: 'Gece 01.20 · Tutuklama talebi', who: 'Şüpheli: Rasim Ok, 58', facts: ['Oğlunun düğününde ruhsatsız tabancayla havaya ateş açtı. Kimse yaralanmadı.', 'Silah ele geçirildi. Sabıkasız.'], opts: [
    { l: 'Tutuklama', ok: false, why: 'Silah ele geçirilmiş, kaçma şüphesi yok. Ölçüsüz.' },
    { l: 'Adli kontrol: yurt dışı yasağı', ok: true, why: 'Ölçülü. Damat sabah adliyenin önünde teşekkür etmeye geldi.' }] }
];
