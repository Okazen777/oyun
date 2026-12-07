/* ---------- the phone's contact list: who is who ---------- */
const PEOPLE = [
  ['deniz', g => `Eşin. ${g.m.aile >= 60 ? 'Aranız iyi.' : g.m.aile >= 30 ? 'Son zamanlarda gergin.' : 'Ev buz gibi.'}`, () => true],
  ['ada', 'Kızın, 9 yaşında. Çizimleri telefonunda.', () => true],
  ['katip', g => g.flags.zeynepSafe ? 'Zabıt kâtibin. Ona söz verdin; o da sana bir kayıt borçlu.' : 'Zabıt kâtibin. Çayını o koyar, dosyaları o bilir.', () => true],
  ['savci', 'Cumhuriyet savcısı. Sert ama düzgün; itirazlarını hep zamanında yapar.', () => true],
  ['selcuk', g => `Kurul\'daki eski dönem arkadaşın. Yemekleri meşhur.${g.flags.selcukDin ? ' Telefonunu hep ters çeviriyor.' : ''}`, g => g.day >= 2 || g.flags.selcukDin],
  ['cem', g => `Şehir Postası muhabiri. ${g.flags.belgelerV === 'mahk' ? 'Şu an cezaevinde. Senin kararınla.' : 'Her şeyi bilir, yarısını yazar.'}`, g => g.day >= 2],
  ['murat', 'Avukat. Pahalı takım elbiseler, kalın zarflar.', g => g.flags.muratZarf || g.history.some(h => h.id === 'gece')],
  ['necmi', 'Lale\'nin sahibi. Alt katta Çark dönüyor.', g => g.casinoVisits > 0 || g.flags.cemTip2 || g.flags.cark1],
  ['tarik', g => `Komiser. ${g.flags.cark1 || g.flags.cark2 ? 'Lale baskınının imzası onun.' : 'Sert, sessiz.'}`, g => g.history.some(h => h.id === 'vitrin') || g.flags.cark1 || g.flags.cark2],
  ['cevdet', 'Karahan Yapı\'nın sahibi. Her dönemin müteahhidi.', g => g.history.some(h => h.id === 'kopru') || g.flags.karahan1],
  ['ilgaz', 'Boğazkent Büyükşehir Belediye Başkanı. Tutuklu. Dava bitmiyor.', g => g.day >= 2],
  ['reis', 'Frigya Cumhurbaşkanı. Yüzünü hiç görmedin; sesini her gün duyuyorsun.', g => g.day >= 3],
  ['bilinmeyen', g => `Kim olduğunu bilmiyorsun. ${g.flags.hint ? 'Ama hattın izi bir yere çıkıyor.' : 'Henüz.'}`, () => true]
];
