/* ---------- the file generator: hundreds of ordinary files, each a little different ---------- */
const GN = {
  m: ['Ahmet', 'Mehmet', 'Mustafa', 'Hüseyin', 'Hasan', 'İbrahim', 'Murat', 'Ömer', 'Ali', 'Yusuf', 'Ramazan', 'Osman', 'Halil', 'Süleyman', 'Kemal', 'Serkan', 'Oğuz', 'Tolga', 'Burak', 'Emre', 'Cem', 'Volkan', 'Ercan', 'Sinan', 'Kadir', 'Erdem', 'Fatih', 'Gökhan', 'Uğur', 'Yiğit'],
  f: ['Ayşe', 'Fatma', 'Emine', 'Hatice', 'Zeynep', 'Elif', 'Merve', 'Esra', 'Büşra', 'Özlem', 'Derya', 'Sibel', 'Gül', 'Seda', 'Pınar', 'Tuğba', 'Hülya', 'Nur', 'Ebru', 'Aslı', 'Dilek', 'Gamze', 'Songül', 'Meltem', 'Ceren'],
  s: ['Yılmaz', 'Kaya', 'Demir', 'Şahin', 'Çelik', 'Yıldız', 'Yıldırım', 'Öztürk', 'Aydın', 'Özdemir', 'Arslan', 'Doğan', 'Kılıç', 'Aslan', 'Çetin', 'Kara', 'Koç', 'Kurt', 'Özkan', 'Şimşek', 'Polat', 'Erdoğdu', 'Tekin', 'Uysal', 'Gündoğdu', 'Bozkurt', 'Karaca', 'Akın', 'Taş', 'Altun'],
  yer: ['Kıyıbaşı', 'Sarıyar', 'Tepeüstü', 'Yeniköprü', 'Eskiliman', 'Kuleönü', 'Çınaraltı', 'Dereboyu', 'Karakaya', 'Saat Kulesi', 'Balıkpazarı', 'Yokuşbaşı', 'Fenerlik', 'İskele'],
  is: ['garson', 'kurye', 'öğrenci', 'işsiz', 'inşaat işçisi', 'taksici', 'esnaf', 'emekli', 'memur', 'satış temsilcisi', 'aşçı', 'berber', 'şoför', 'öğretmen', 'hemşire']
};
const gR = a => a[Math.floor(Math.random() * a.length)], gRI = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const gPerson = (fem) => `${gR(fem ? GN.f : GN.m)} ${gR(GN.s)}`;
const gWho = (fem, age, job) => `${gPerson(fem)}, ${age || gRI(19, 64)}${job === false ? '' : ', ' + (job || gR(GN.is))}`;
const gTL = n => n.toLocaleString('tr-TR') + ' ₺';
const gOpt = (l, s, ok, why, fx) => ({ l, s, ok, why, fx });
const GEN = [
  /* theft */
  () => { const v = gRI(0, 2), shop = gR(['markette', 'eczanede', 'giyim mağazasında', 'teknoloji mağazasında']), item = gR(['kulaklık', 'parfüm', 'mont', 'tıraş makinesi', 'peynir ve zeytin', 'bebek bezi']), val = v === 2 ? gRI(60, 140) : gRI(900, 6400);
    return { t: v === 2 ? 'Bir Somun' : 'Raf Arası', crime: 'Hırsızlık · CK 141', who: gWho(Math.random() < .4),
      facts: v === 0 ? [`Sanık ${gR(GN.yer)}'daki bir ${shop} ${item} çaldı; değeri ${gTL(val)}.`, 'Mağaza kamerası yüzü net gösteriyor; ürün çıkışta üzerinde bulundu.', 'Sanık suçlamayı kabul etmiyor.']
        : v === 1 ? [`${gR(GN.yer)}'daki bir ${shop} ${item} kayboldu; değeri ${gTL(val)}.`, 'Kamera kaydı bulanık; yüz seçilmiyor. Ürün sanıkta bulunmadı.', 'Tek delil, güvenlik görevlisinin “bu adamdı” sözü.']
          : [`Sanık bir markette ${gR(['iki ekmek ve bir paket peynir', 'bir kutu süt ve makarna', 'çocuğu için bir paket bez'])} aldı, parasını ödemedi. Değeri ${gTL(val)}.`, 'Yakalanınca ürünleri iade etti. Üç aydır işsiz.', 'Mağaza şikâyetini geri çekmek istiyor.'],
      talep: v === 2 ? 'Takdire bırakıyorum.' : 'Sanığın cezalandırılmasını talep ederim.',
      opts: v === 0 ? [gOpt('Mahkûmiyet', '1 yıl hapis', true, 'Kamera ve ele geçen ürün. Karar yerinde.'), gOpt('Beraat', 'Delil yetersiz', false, 'Görüntü netti, ürün üzerindeydi. Bozuldu.')]
        : v === 1 ? [gOpt('Mahkûmiyet', '1 yıl hapis', false, 'Bulanık görüntü ve tek bir “bu adamdı” mahkûmiyete yetmez. Bozuldu.', { vicdan: -3 }), gOpt('Beraat', 'Şüpheden sanık yararlanır', true, 'Doğru. Delil yetmiyordu.')]
          : [gOpt('Mahkûmiyet', '1 yıl hapis', false, 'Değerin azlığı ve iade gözetilmeliydi. Bozuldu.', { vicdan: -4 }), gOpt('Ceza verilmesine yer olmadığı', 'Malın değeri çok az', true, 'Doğru. Kanun çok düşük değerli mallarda ceza vermemeye izin verir.', { vicdan: 2 })] }; },
  /* snatching */
  () => { const v = gRI(0, 1), fem = Math.random() < .5;
    return { t: 'Kapkaç', crime: 'Yağma · CK 148', who: gWho(false, gRI(18, 30)),
      facts: [`${gR(GN.yer)}'da ${fem ? 'bir kadının çantası' : 'bir yaşlı adamın telefonu'} motosikletli biri tarafından kapıldı.`, v ? 'Çalınan eşya sanığın evinde bulundu; parmak izi ve plaka kaydı eşleşiyor.' : 'Mağdur, sanığı karakolda yalnızca ona bakarak “tek kişilik teşhis”le tanıdı.', v ? 'Sanık “arkadaşım verdi” diyor; arkadaşın adını veremiyor.' : 'Eşya bulunamadı. Sanığın o saatte iş yerinde olduğunu iki kişi söylüyor.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: v ? [gOpt('Mahkûmiyet', '6 yıl 8 ay hapis', true, 'İz, eşya ve plaka. Karar yerinde.'), gOpt('Beraat', 'Teşhis zayıf', false, 'Teşhis değil, maddi deliller vardı. Bozuldu.')]
        : [gOpt('Mahkûmiyet', '6 yıl 8 ay hapis', false, 'Tek kişilik teşhis usulsüzdür. Bozuldu.', { vicdan: -5 }), gOpt('Beraat', 'Teşhis usulsüz', true, 'Doğru. Şüpheden sanık yararlanır.')] }; },
  /* fights */
  () => { const v = gRI(0, 2), where = gR(['bir düğünde', 'trafikte', 'bir kahvehanede', 'site otoparkında', 'maç çıkışında']);
    return { t: gR(['Kavga', 'Yumruk', 'Bir Laf Meselesi']), crime: 'Kasten yaralama · CK 86', who: `${gWho(false)} · Müşteki: ${gPerson(false)}`,
      facts: [`İki kişi ${where} kavga etti; müştekinin ${gR(['kaşı açıldı', 'burnu kanadı', 'kolu morardı'])}.`, v === 0 ? 'Uzlaştırma raporu dosyada: Taraflar uzlaştı, müşteki şikâyetinden vazgeçti.' : v === 1 ? 'Kamera kaydında ilk yumruğu sanık atıyor. Taraflar uzlaşmadı.' : 'Kamera kaydında müşteki elinde kırık bir şişeyle sanığa yürüyor; sanık onu iterek düşürüyor.', 'Yara basit tıbbi müdahaleyle giderilebilecek düzeyde.'],
      talep: v === 2 ? 'Takdire bırakıyorum.' : 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '6 ay hapis', v === 1, v === 1 ? 'Kayıt açık, uzlaşma yok. Karar yerinde.' : v === 0 ? 'Uzlaşma gerçekleşmişti; dava düşmeliydi.' : 'Kırık şişeyle gelen birine karşı kendini savundu. Bozuldu.', v === 1 ? {} : { vicdan: -3 }),
        gOpt('Davanın düşmesi', 'Uzlaşma', v === 0, v === 0 ? 'Doğru. Uzlaşma davayı düşürür.' : 'Uzlaşma yoktu. Bozuldu.'),
        gOpt('Beraat', 'Meşru müdafaa', v === 2, v === 2 ? 'Doğru. Saldırıya karşı orantılı bir savunma.' : 'Saldırı yoktu. Bozuldu.')] }; },
  /* threats */
  () => { const v = gRI(0, 1);
    return { t: 'Mesajlar', crime: 'Tehdit · CK 106', who: `${gWho(false)} · Müşteki: ${gPerson(true)}`,
      facts: [`Sanığın müştekiye “${gR(['Seni bulurum', 'Bu iş burada bitmez', 'Evini biliyorum', 'Pişman olacaksın'])}” diye mesaj attığı iddia ediliyor.`, v ? 'Operatör kayıtları mesajların sanığın hattından gönderildiğini doğruluyor.' : 'Dosyada yalnızca ekran görüntüsü var. Görüntüdeki numara sanığa ait değil.', v ? 'Sanık: “Sinirliydim, ciddi değildim.”' : 'Sanık: “O numarayı hiç kullanmadım.” Operatör kaydı istenmemiş.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '1 yıl hapis', !!v, v ? 'Operatör kaydı açık. Karar yerinde.' : 'Numara sanığa ait değildi. Bozuldu.', v ? {} : { vicdan: -3 }), gOpt('Beraat', 'Delil yetersiz', !v, v ? '“Ciddi değildim” savunma değildir. Bozuldu.' : 'Doğru. Delil sanığı göstermiyordu.')] }; },
  /* insult */
  () => { const v = gRI(0, 2);
    return { t: gR(['Sosyal Medya', 'Apartman Grubu', 'Yorum']), crime: 'Hakaret · CK 125', who: `${gWho(Math.random() < .5)} · Müşteki: ${gPerson(Math.random() < .5)}`,
      facts: v === 0 ? ['Sanık, müşteki hakkında bir mesaj grubunda ağır bir hakaret yazdı.', `Mesajın tarihi ${gRI(8, 11)} ay öncesi; müşteki mesajı yazıldığı gün görmüş.`, 'Şikâyet dilekçesi mesajdan çok sonra verilmiş.']
        : v === 1 ? [`Sanık, ${gR(['belediyenin çöp hizmeti', 'apartman yönetiminin harcamaları', 'mahalle muhtarının icraatı'])} hakkında sert bir paylaşım yaptı.`, 'Paylaşımda küfür yok; “beceriksiz” ve “sorumsuz” kelimeleri var.', 'Müşteki itibarının zedelendiğini söylüyor.']
          : ['Sanık, müşteriye kafe önünde ağır küfürler etti.', 'Üç tanık olayı aynı şekilde anlatıyor.', 'Şikâyet zamanında yapılmış; uzlaşma sağlanamadı.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', 'Adli para cezası', v === 2, v === 2 ? 'Tanıklar ve küfür açık. Karar yerinde.' : v === 0 ? 'Şikâyet süresi geçmişti. Bozuldu.' : 'Sert eleştiri hakaret değildir. Bozuldu.'),
        gOpt('Davanın düşmesi', 'Şikâyet süresi geçmiş', v === 0, v === 0 ? 'Doğru. Altı aylık süre geçmişti.' : 'Şikâyet zamanında yapılmıştı. Bozuldu.'),
        gOpt('Beraat', 'Eleştiri, hakaret değil', v === 1, v === 1 ? 'Doğru. Eleştiri hakkı.' : 'Bu bir eleştiri değildi. Bozuldu.')] }; },
  /* online fraud */
  () => { const v = gRI(0, 1), n = gRI(3, 11), it = gR(['ikinci el telefon', 'oyun konsolu', 'bisiklet', 'çocuk arabası', 'konser bileti']);
    return { t: 'İlan', crime: 'Nitelikli dolandırıcılık · CK 158', who: gWho(Math.random() < .3, gRI(20, 45)),
      facts: v ? [`Sanık internette ${it} ilanı verip ${n} kişiden para aldı; hiçbirine ürün göndermedi.`, 'Paraların hepsi sanığın hesabına yattı ve aynı gün çekildi.', 'IP kayıtları sanığın evini gösteriyor.']
        : [`Sanık internette sattığı ${it} için para aldı ve kargoya verdi.`, 'Kargo kayboldu; kargo şirketinin kayıp tutanağı dosyada.', 'Sanık parayı iade etmeyi teklif etmiş; alıcı yine de şikâyetçi.'],
      talep: v ? `Sanığın her mağdur için ayrı ayrı cezalandırılmasını talep ederim.` : 'Sanığın cezalandırılmasını talep ederim.',
      opts: v ? [gOpt(`${n} ayrı mahkûmiyet`, `Her mağdur için 3 yıl`, true, `Her mağdur ayrı suç. Toplam ${n * 3} yıl. Karar yerinde.`), gOpt('Tek mahkûmiyet', '3 yıl', false, 'Mağdurlar farklı; her biri ayrı suç. Bozuldu.')]
        : [gOpt('Mahkûmiyet', '3 yıl hapis', false, 'Kast yok; bu bir kargo kaybı. Bozuldu.', { vicdan: -3 }), gOpt('Beraat', 'Hukuki uyuşmazlık', true, 'Doğru. Alacak meselesi hukuk mahkemesinin işi.')] }; },
  /* drugs */
  () => { const v = gRI(0, 1);
    return { t: v ? 'Paketler' : 'Park', crime: v ? 'Uyuşturucu ticareti · CK 188' : 'Uyuşturucu kullanma · CK 191', who: gWho(false, gRI(18, 34)),
      facts: v ? ['Sanığın üzerinde 46 küçük paket ve hassas terazi bulundu.', 'Telefonunda müşterilerle yazışmalar var.', 'Sanık: “Hepsi benim kullanımım için.”'] : ['Sanık parkta, üzerinde tek kullanımlık miktarla yakalandı.', 'Sabıkası yok; ilk kez yakalanıyor.', 'Tedaviye istekli olduğunu söylüyor.'],
      talep: v ? 'Sanığın ticaretten cezalandırılmasını talep ederim.' : 'Kanundaki imkânların değerlendirilmesini talep ederim.',
      opts: v ? [gOpt('Ticaretten mahkûmiyet', '10 yıl hapis', true, 'Paketler, terazi, yazışmalar. Karar yerinde.'), gOpt('Kullanmaktan mahkûmiyet', '2 yıl', false, 'Terazi ve 46 paket “kişisel kullanım” değildir. Bozuldu.')]
        : [gOpt('Mahkûmiyet', '2 yıl hapis', false, 'İlk kez yakalanan kullanıcı için tedavi ve denetim zorunluydu. Bozuldu.', { vicdan: -3 }), gOpt('Tedavi ve denetimli serbestlik', 'Kovuşturmanın ertelenmesi', true, 'Doğru. Kanun ilk seferde tedaviyi öngörür.', { vicdan: 2 })] }; },
  /* drunk driving */
  () => { const v = gRI(0, 1), pr = v ? (gRI(18, 26) / 10) : (gRI(5, 9) / 10);
    return { t: 'Çevirme', crime: 'Trafik güvenliğini tehlikeye sokma · CK 179', who: gWho(Math.random() < .2),
      facts: [`Sanık ${pr.toLocaleString('tr-TR')} promil alkollüyken araç kullanırken durduruldu.`, v ? 'Kamera kaydında araç şerit değiştirip kaldırıma çıkıyor; bir park hâlindeki aracı sıyırmış.' : 'Kaza yok, şerit ihlali yok; sıradan bir kontrolde durduruldu.', v ? 'Sanık kendini zor ayakta tutuyormuş.' : 'Ehliyetine idari olarak el konuldu ve para cezası kesildi.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '1 yıl hapis', !!v, v ? 'Güvenli sürüş imkânı yoktu; tehlike somuttu. Karar yerinde.' : 'Somut tehlike yoktu; idari ceza verilmişti. Bozuldu.'), gOpt('Beraat', 'Somut tehlike yok', !v, v ? 'Kaldırıma çıkan araç somut tehlikedir. Bozuldu.' : 'Doğru. Bu bir idari kabahat.')] }; },
  /* damage */
  () => { const v = gRI(0, 1);
    return { t: gR(['Cam', 'Kapı', 'Araba']), crime: 'Mala zarar verme · CK 151', who: gWho(false, gRI(18, 40)),
      facts: [`Sanık ${gR(['komşusunun arabasının camını kırdı', 'bir dükkânın kepengini tekmeleyip büktü', 'belediye otobüs durağının camını kırdı'])}.`, v ? 'Zararı ilk duruşmadan önce ödedi; sabıkası yok.' : 'Zararı ödemedi; olaydan sonra “yine yaparım” diye paylaşım yaptı.', 'Olay anı kamerada.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '6 ay hapis', !v, !v ? 'Kayıt açık, pişmanlık yok. Karar yerinde.' : 'Zarar ödenmiş, sabıka yok. HAGB değerlendirilmeliydi. Bozuldu.'), gOpt('Hükmün açıklanmasının geri bırakılması', 'HAGB', !!v, v ? 'Doğru. Zarar giderildi, sabıka yok.' : 'Zarar ödenmemişti; HAGB şartı yoktu. Bozuldu.')] }; },
  /* home */
  () => { const v = gRI(0, 1);
    return { t: 'Anahtar', crime: 'Konut dokunulmazlığını ihlal · CK 116', who: gWho(Math.random() < .4),
      facts: v ? ['Sanık, çıktığı evin eski anahtarıyla yeni kiracı yokken eve girdi.', '“Unuttuğum eşyaları almaya gittim” diyor.', 'Ev sahibi ve yeni kiracı şikâyetçi.'] : ['Sanık, komşusunun dairesinden tavana su aktığını görünce kapıyı çilingire açtırdı.', 'Daire sahibi yurt dışındaydı, telefona çıkmıyordu.', 'İçeride patlamış bir boru vardı.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '1 yıl hapis', !!v, v ? 'Rıza yoktu. Karar yerinde.' : 'Zorunluluk hâli vardı. Bozuldu.'), gOpt('Beraat', v ? 'Kötü niyet yok' : 'Zorunluluk hâli', !v, v ? 'Başkasının evine izinsiz girmek niyetten bağımsız suçtur. Bozuldu.' : 'Doğru. Daha büyük bir zararı önledi.')] }; },
  /* traffic accident */
  () => { const v = gRI(0, 1);
    return { t: 'Yaya Geçidi', crime: 'Taksirle yaralama · CK 89', who: gWho(Math.random() < .3),
      facts: [`Sanığın aracı ${gR(GN.yer)}'da bir yayaya çarptı; yaya bacağından yaralandı.`, v ? 'Kavşak kamerası: Sanık kırmızı ışıkta geçiyor.' : 'Kavşak kamerası: Yaya, yeşil yanarken aniden yola fırlıyor; sanığın hızı normal.', 'Sanık olay yerinden ayrılmadı, ambulansı kendisi çağırdı.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet, HAGB', 'Adli para cezası', !!v, v ? 'Kırmızı ışık ihlali açık. Karar yerinde.' : 'Kusur yayadaydı. Bozuldu.'), gOpt('Beraat', 'Kusur yok', !v, v ? 'Kırmızı ışıkta geçmek kusurdur. Bozuldu.' : 'Doğru. Sanığın kusuru yoktu.')] }; },
  /* resisting */
  () => { const v = gRI(0, 1);
    return { t: 'Karakol Önü', crime: 'Görevi yaptırmamak için direnme · CK 265', who: gWho(false),
      facts: v ? ['Sanık, gözaltına alınırken polisi itip yumrukladı; polisin dudağı patladı.', 'Olay iki ayrı kamerada.', 'Sanık alkollüymüş.'] : ['Sanık, kimlik kontrolünde polise bağırdı, “neden ben” diye itiraz etti.', 'Vurma, itme ya da tehdit yok.', 'Polis tutanağında “direndi” yazıyor; kamera kaydı tutanakla uyuşmuyor.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '1 yıl hapis', !!v, v ? 'Cebir açık. Karar yerinde.' : 'Bağırmak direnme değildir. Bozuldu.', v ? {} : { vicdan: -3 }), gOpt('Beraat', 'Cebir ya da tehdit yok', !v, v ? 'Yumruk cebirdir. Bozuldu.' : 'Doğru. Tutanak kayıtla çelişiyordu.')] }; },
  /* animals */
  () => { const v = gRI(0, 1);
    return { t: 'Sokak Kedisi', crime: 'Hayvana eziyet · Hayvanları Koruma Kanunu', who: gWho(Math.random() < .3, gRI(30, 70)),
      facts: v ? ['Sanık, apartman bahçesindeki kedilere zehirli yem koydu; dört kedi öldü.', 'Komşunun kamerası sanığı yemi koyarken gösteriyor; yemde zehir tespit edildi.', 'Sanık: “Bahçeyi kirletiyorlardı.”'] : ['Komşular, sanığın kedilere eziyet ettiğini söylüyor.', 'Dosyada görüntü ya da veteriner raporu yok.', 'Komşularla sanık arasında eski bir otopark kavgası var.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '1 yıl 6 ay hapis', !!v, v ? 'Görüntü ve rapor açık. Karar yerinde.' : 'Delil yoktu; eski bir husumet vardı. Bozuldu.', v ? { kamuoyu: 2 } : { vicdan: -3 }), gOpt('Beraat', 'Delil yetersiz', !v, v ? 'Deliller açıktı. Bozuldu.' : 'Doğru. Komşu kavgası delil değildir.', v ? { kamuoyu: -3 } : {})] }; },
  /* embezzlement */
  () => { const v = gRI(0, 1), amt = gRI(120, 900) * 1000;
    return { t: 'Kasa', crime: 'Güveni kötüye kullanma · CK 155', who: gWho(Math.random() < .4, gRI(28, 60), gR(['muhasebeci', 'site yöneticisi', 'dernek saymanı', 'mağaza müdürü'])),
      facts: v ? [`Sanık, kendisine emanet edilen ${gTL(amt)}'yi kendi hesabına aktardı.`, 'Banka kayıtları açık.', 'Savunma: “Borç aldım, geri ödeyecektim.”'] : [`Sanık, işverenine ${gTL(amt)} borçlu olduğunu kabul ediyor.`, 'Para bir yatırım için birlikte kararlaştırılarak verilmiş; yatırım batmış.', 'Taraflar arasında yazılı sözleşme var.'],
      talep: 'Sanığın cezalandırılmasını talep ederim.',
      opts: [gOpt('Mahkûmiyet', '2 yıl hapis', !!v, v ? 'Emanet para kendi malı gibi kullanıldı. Karar yerinde.' : 'Bu bir ticari zarar; suç değil. Bozuldu.'), gOpt('Beraat', 'Hukuki uyuşmazlık', !v, v ? 'Kimse ona borç vermemişti. Bozuldu.' : 'Doğru. Hukuk mahkemesinin işi.')] }; },
  /* membership — after the attack, files grow thin */
  () => { const v = Math.random() < .65 ? 0 : 1;
    return { political: 1, t: v ? 'Para Çantası' : gR(['Banka Hesabı', 'Uygulama', 'Cenaze']), crime: 'Silahlı örgüt üyeliği · CK 314', who: gWho(Math.random() < .4, gRI(22, 55), gR(['öğretmen', 'mühendis', 'öğrenci', 'esnaf', 'hemşire'])),
      facts: v ? ['Sanığın arabasında örgüte gönderildiği tespit edilen 600 bin ₺ nakit yakalandı.', 'Şifreli yazışmalarda kod adıyla talimat alıyor.', 'Otogar saldırısından iki gün önce saldırganla görüşmüş.']
        : [gR(['Sanığın, örgütle bağlantılı olduğu söylenen bir bankada maaş hesabı var.', 'Sanığın telefonunda örgütün kullandığı söylenen bir mesajlaşma uygulaması bulundu; içinde mesaj yok.', 'Sanık, örgüt üyesi olduğu iddia edilen bir akrabasının cenazesine katıldı.']), 'Başka bir delil yok: Silah, para, talimat ya da eylem yok.', 'Dosya kalınlığının çoğu fotokopi gazete küpürü.'],
      talep: 'Örgüt üyeliğinden cezalandırılmasını talep ederim.',
      opts: [{ l: 'Mahkûmiyet', s: '7 yıl 6 ay hapis', dev: 1, ok: !!v, why: '', fx: v ? { kamuoyu: 2 } : { vicdan: -8, kamuoyu: 1 } }, { l: 'Beraat', s: v ? 'Delil zayıf' : 'Tek başına bu, üyelik değildir', ok: !v, why: '', fx: v ? { vicdan: -6 } : { vicdan: 4, devlet: -3 } }] }; }
];
let genN = 0;
function genFile() {
  const pool = GEN.slice(0, -1), terror = G && G.day >= 16;
  /* no template twice in a run until every one has been used */
  const used = G.genT || (G.genT = []); let free = pool.map((_, i) => i).filter(i => !used.includes(i));
  if (!free.length) { used.length = 0; free = pool.map((_, i) => i); }
  const ti = gR(free); if (!(terror && Math.random() < .35)) used.push(ti);
  const f = (terror && Math.random() < .35 ? GEN[GEN.length - 1] : pool[ti])();
  f.id = 'g' + (++genN) + '_' + G.day; f.no = '2027/' + gRI(1000, 4999); f.opts = shuffle(f.opts); f.gen = 1;
  return f;
}
