/* ---------- more quick files: the pool grows ---------- */
const SR = (id, t, crime, who, facts, talep, opts) => ({ id, t, crime, who, facts, talep: talep ? 'Savcı: “' + talep + '”' : '', opts, no: '2026/' + (1600 + (id.length * 37 + id.charCodeAt(0)) % 400) });
SERI.push(
  SR('bisiklet', 'Kurye Bisikleti', 'Hırsızlık · CK 141', 'Tuna Aydemir, 17 (suç tarihinde)', ['Sanık, bir motokuryenin kilitsiz bisikletini aldı; iki gün sonra yakalandı.', 'Suç tarihinde 17 yaşındaydı, sabıkası yok.', 'Bisiklet sağlam olarak sahibine verildi.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet, çocuk indirimiyle; HAGB', s: 'Yaş küçüklüğü ve iade', ok: true, why: 'Yaş, iade ve sabıkasızlık birlikte değerlendirildi. Doğru.' },
    { l: 'Tam ceza', s: '1 yıl hapis', ok: false, why: 'Suç tarihindeki yaş küçüklüğü indirimi zorunluydu.', fx: { vicdan: -3 } }]),
  SR('hasta', 'Acil Serviste', 'Kamu görevlisini yaralama · CK 86/3', 'Mehmet Uçar, 45', ['Sanık, babasının sırası gelmediği için acil serviste doktoru tokatladı.', 'Olay güvenlik kamerasında net.', 'Doktorun burnu kırıldı.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '2 yıl 6 ay hapis', ok: true, why: 'Görüntü ve rapor açık. Sağlık çalışanına şiddet nitelikli hâl.', fx: { kamuoyu: 2 } },
    { l: 'Haksız tahrik indirimi', s: 'Babası saatlerce bekletildi', ok: false, why: 'Bekletilmek bir doktoru tokatlamayı haklı kılmaz. Bozuldu.' }]),
  SR('sahte_ilan', 'Hayalet Daire', 'Nitelikli dolandırıcılık · CK 158/1-f', 'Selin Uysal, 29', ['Sanık, internette olmayan bir kiralık daire için 9 kişiden kapora aldı.', 'Paraların hepsi sanığın hesabına yattı; hepsini çekti.', 'Savunma: “Ev sahibi beni de kandırdı.” Ev sahibi diye biri yok.'], 'Sanığın 9 kez cezalandırılmasını talep ederim.', [
    { l: '9 ayrı mahkûmiyet', s: 'Her mağdur için 3 yıl', ok: true, why: 'Her mağdur ayrı suç. Toplam 27 yıl. Doğru.' },
    { l: 'Zincirleme suç: tek ceza', s: '4 yıl 6 ay', ok: false, why: 'Mağdurlar farklı; zincirleme suç hükümleri uygulanamazdı.' }]),
  SR('ehliyet', 'Ehliyetsiz', 'Trafik güvenliğini tehlikeye sokma · CK 179', 'Kenan Ay, 52', ['Sanık, ehliyeti alkolden iptal edilmişken araç kullanırken yakalandı.', 'Kaza yok, alkol yok. Polis sıradan bir kontrolde durdurdu.', 'Ehliyetsiz araç kullanmak tek başına idari para cezası gerektirir.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '6 ay hapis', ok: false, why: 'Somut bir tehlike yoktu; ehliyetsizlik idari bir kabahat. Bozuldu.' },
    { l: 'Beraat', s: 'Somut tehlike yok; idari kabahat', ok: true, why: 'Doğru. Trafik cezası ayrıca kesildi.' }]),
  SR('mesai', 'Ödenmeyen Maaşlar', 'Güveni kötüye kullanma · CK 155', 'Turgut Kalkan, 60, inşaat şirketi sahibi', ['Şirket 40 işçinin üç aylık maaşını ödemedi.', 'Aynı dönemde patron kendine lüks bir araç aldı.', 'Ücret alacağı, iş mahkemesinin konusudur.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '2 yıl hapis', ok: false, why: 'Ücret alacağı hukuki bir uyuşmazlık; ceza davasının konusu değil. İşçiler iş mahkemesinde haklı çıktı.' },
    { l: 'Beraat', s: 'Hukuki uyuşmazlık; iş mahkemesi', ok: true, why: 'Doğru. Kötü bir patron, ama bu dosyada suç yok. İşçiler iş mahkemesine yönlendirildi.', fx: { kamuoyu: -2 } }]),
  SR('tefeci', 'Senet', 'Tefecilik · CK 241', 'İlhan Koç, 58', ['Sanık, çarşı esnafına aylık yüzde 20 faizle borç para veriyordu.', 'Evinde 140 senet ve bir defter ele geçirildi.', 'Dört esnaf tanıklık yaptı.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '3 yıl hapis ve adli para cezası', ok: true, why: 'Defter, senetler, tanıklar. Doğru.' },
    { l: 'Beraat', s: 'Borç para vermek suç değil', ok: false, why: 'Kazanç amacıyla, sürekli ve yüksek faizle vermek tefeciliktir. Bozuldu.' }]),
  SR('kizma', 'Trafikte Beyzbol Sopası', 'Tehdit ve mala zarar verme · CK 106, 151', 'Okan Tatlı, 36', ['Sanık, kendisini sollayan sürücüyü durdurup aracını beyzbol sopasıyla dövdü.', 'Video sosyal medyada 4 milyon kez izlendi.', 'Sürücü araçtan inmedi, yaralanmadı.'], 'Sanığın her iki suçtan cezalandırılmasını talep ederim.', [
    { l: 'İki suçtan ayrı ayrı mahkûmiyet', s: 'Tehdit 1 yıl + mala zarar 6 ay', ok: true, why: 'İki ayrı suç, iki ayrı ceza. Doğru.', fx: { kamuoyu: 2 } },
    { l: 'Yalnızca mala zarar', s: 'Tehdit oluşmadı', ok: false, why: 'Sopayla araç dövmek açık bir tehdittir. Bozuldu.' }]),
  SR('miras', 'Babadan Kalan', 'Resmî belgede sahtecilik · CK 204', 'Gönül Arık, 49', ['Sanık, babasının ölümünden sonra tarihi eski gösterilmiş bir vasiyetname sundu.', 'Grafoloji raporu: İmza babaya ait değil.', 'Kardeşleri şikâyetçi.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '3 yıl hapis', ok: true, why: 'Grafoloji raporu kesin. Doğru.' },
    { l: 'Beraat', s: 'Aile içi bir mesele', ok: false, why: 'Sahte belge aile içinde de sahtedir. Bozuldu.' }]),
  SR('drone', 'Havaalanında Dron', 'Genel güvenliği tehlikeye sokma · CK 170', 'Efe Durmaz, 23', ['Sanık, havaalanının 2 km yakınında dron uçurdu; iki uçak bekletildi.', 'Uçuş yasağı tabelası vardı; sanık “görmedim” diyor.', 'Dronda doğum günü videosu var.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet, HAGB', s: 'Somut tehlike; sabıka yok', ok: true, why: 'İki uçak bekletildi; tehlike somuttu. Sabıkasız genç için HAGB yerinde.' },
    { l: 'Beraat', s: 'Kast yok', ok: false, why: 'Tabela açıktı; olası kast var. Bozuldu.' }]),
  SR('sahte_doktor', 'Beyaz Önlük', 'Mesleği yetkisiz icra ve dolandırıcılık', 'Rıza Önal, 51', ['Sanık, diploması olmadan iki yıl “estetik uzmanı” olarak çalıştı.', '37 hastaya dolgu yaptı; ikisinde kalıcı iz kaldı.', 'Muayenehanede sahte bir diploma değil, kendi bastırdığı bir “sertifika” asılıydı.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: 'Her iki suçtan', ok: true, why: 'Yetki yok, zarar var. Doğru.', fx: { kamuoyu: 2 } },
    { l: 'Yalnızca adli para cezası', s: 'Hastalar razıydı', ok: false, why: 'Rıza, yetkisiz tıbbi müdahaleyi suç olmaktan çıkarmaz. Bozuldu.' }]),
  SR('ozel_hayat', 'Gizli Kamera', 'Özel hayatın gizliliğini ihlal · CK 134', 'Taner Yazgan, 39, apart otel sahibi', ['Sanığın işlettiği apart otelin odalarında gizli kameralar bulundu.', 'Kayıtlar sanığın bilgisayarında. Mağdur sayısı belirlenemedi.', 'Savunma: “Hırsızlık için taktım.”'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '4 yıl hapis', ok: true, why: 'Odalarda “hırsızlık önlemi” olmaz. Doğru.', fx: { kamuoyu: 3 } },
    { l: 'HAGB', s: 'Sabıkası yok', ok: false, why: 'Suçun ağırlığı ve mağdur sayısı HAGB\'ye engel. Bozuldu.', fx: { vicdan: -3 } }]),
  SR('kopek3', 'Çoban Köpeği', 'Taksirle yaralama · CK 89', 'Sabri Er, 66, çoban', ['Çobanın köpeği yol kenarında koşan birini ısırdı.', 'Köpek tasmalıydı; zincir koptu.', 'Zincirin paslı olduğu bilirkişi raporunda.'], 'Takdire bırakıyorum.', [
    { l: 'Mahkûmiyet, adli para cezası; HAGB', s: 'Paslı zincir: özen eksikliği', ok: true, why: 'Basit bir özen eksikliği; hafif bir yaptırım yerinde.' },
    { l: 'Beraat', s: 'Kaza', ok: false, why: 'Paslı zincir öngörülebilir bir riskti. Bozuldu.' }]),
  SR('baret', 'Baretsiz', 'Taksirle yaralama · CK 89', 'Hüseyin Kurt, 47, şantiye şefi', ['İskeleden düşen bir işçi ağır yaralandı. Emniyet kemeri yoktu.', 'Şef, kemerlerin depoda olduğunu ama dağıtılmadığını kabul etti.', 'İşçi şikâyetçi değil; işini kaybetmekten korkuyor.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '1 yıl 3 ay hapis', ok: true, why: 'Kemer depodaydı. Bu bir tercihti. Doğru.' },
    { l: 'Beraat', s: 'İşçi şikâyetçi değil', ok: false, why: 'Bu suç şikâyete bağlı değil. Bozuldu.' }]),
  SR('dilenci', 'Çocuk Dilenciler', 'Çocukları dilencilikte kullanma · CK 229', 'Sabit Ok, 44', ['Sanık, dört çocuğu her sabah minibüsle kavşaklara bırakıyordu.', 'Çocuklardan biri sanığın yeğeni.', 'Akşamları paraları topladığı kamerada.'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '4 kez, her çocuk için', ok: true, why: 'Her çocuk ayrı suç. Doğru.', fx: { kamuoyu: 2 } },
    { l: 'Tek mahkûmiyet', s: 'Tek bir eylem', ok: false, why: 'Her çocuk ayrı bir mağdur. Bozuldu.' }]),
  SR('site', 'Site Aidatı', 'Güveni kötüye kullanma · CK 155', 'Yavuz Ekin, 57, site yöneticisi', ['Yönetici, site aidatlarından 860 bin ₺\'yi kendi hesabına aktardı.', 'Banka kayıtları açık.', 'Savunma: “Borç olarak aldım, geri ödeyecektim.”'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '2 yıl 6 ay hapis', ok: true, why: 'Kendisine emanet edilen parayı kendi malı gibi kullandı. Doğru.' },
    { l: 'Beraat', s: 'Borç ilişkisi', ok: false, why: 'Kimse ona borç vermedi. Bozuldu.' }]),
  SR('gazete_ilan', 'Öğrenci Yurdu', 'Kişisel verileri yayma · CK 136', 'Derya Saka, 33, yurt müdürü', ['Müdür, yurttan atılan iki öğrencinin kimlik bilgilerini ve fotoğraflarını yurt panosuna astı.', 'Öğrenciler şikâyetçi.', 'Müdür: “Diğerlerine ders olsun diye.”'], 'Sanığın cezalandırılmasını talep ederim.', [
    { l: 'Mahkûmiyet', s: '2 kez, her öğrenci için', ok: true, why: 'Kişisel veriler ders aracı değildir. Doğru.' },
    { l: 'Beraat', s: 'Disiplin amacı', ok: false, why: 'Amaç, hukuka aykırılığı ortadan kaldırmaz. Bozuldu.' }])
);
SERI.forEach(f => { if (!['garson', 'ihale', 'torpil'].includes(f.id)) { delete f.day; if (f.id === 'grafiti') delete f.cond; } else f.day = { garson: 8, ihale: 9, torpil: 12 }[f.id]; });
SERI.push({ id: 'zkardes', special: 1, t: 'Kâtibin Kardeşi', crime: 'Trafik güvenliğini tehlikeye sokma · CK 179', who: 'Mert Kaya, 24 · Zabıt kâtibin Zeynep\'in kardeşi', facts: ['Sanık 1,4 promil alkollü araç kullanırken bir aracın arkasına çarptı. Yaralanan yok.', 'Dosyayı açınca Zeynep\'in elleri titriyor.', 'Kanun, hâkimin tarafsızlığından şüphe edilecek durumlarda davadan çekilmesine izin verir.'], talep: 'Savcı: “Sanığın cezalandırılmasını talep ederim.”', opts: [{ l: 'Davadan çekil', s: 'Tarafsızlık', ok: true, why: 'Doğru. Dosya başka mahkemeye gitti. Zeynep sana minnetle baktı.', fx: { vicdan: 3 } }, { l: 'Beraat', s: 'Zeynep\'e bir iyilik', ok: false, why: 'Bozuldu. Adliyede fısıltılar başladı: “Kâtibin kardeşine torpil.”', fx: { vicdan: -6, suphe: 10 } }, { l: 'Mahkûmiyet', s: 'Kanun neyse o', ok: true, why: 'Karar yerinde. Zeynep ertesi gün işe gelmedi; sonra geldi, hiçbir şey söylemedi.', fx: { vicdan: 2 } }] });

/* the day's docket: carried-over files, story files, the handwritten pool, and generated ones */
function buildDocket(c) {
  if (G.docket && G.docket.day === G.day) return G.docket.list;
  const used = G.seriUsed || (G.seriUsed = []), seen = store.get('hk_seen') || [];
  const list = (G.backlog || []).splice(0);
  if (c && c.force) list.push(...c.force);
  SERI.filter(f => f.day === G.day && (!f.cond || f.cond(G))).forEach(f => list.push(f.id));
  if (G.flags.zeynepSafe && G.day >= 12 && !G.flags.zkardes) { G.flags.zkardes = 1; list.push('zkardes'); }
  const n = Math.max(list.length, c && !c.none ? gRI(1, 2) : gRI(3, 4));
  const fresh = shuffle(SERI.filter(f => f.day == null && !f.special && !used.includes(f.id) && !seen.includes(f.id)));
  const stale = shuffle(SERI.filter(f => f.day == null && !f.special && !used.includes(f.id) && seen.includes(f.id)));
  while (list.length < n) {
    const hw = Math.random() < .45 ? (fresh.shift() || stale.shift()) : null;
    if (hw) { list.push(hw.id); used.push(hw.id); seen.push(hw.id); } else list.push(genFile());
  }
  store.set('hk_seen', seen.slice(-40));
  G.docket = { day: G.day, list };
  return list;
}
const fileOf = x => typeof x === 'string' ? SERI.find(f => f.id === x) : x;
function seriToday() { return G ? buildDocket(CASES[G.caseIdx]).map(fileOf).filter(Boolean) : []; }
/* ---------- the plan: which case on which day ---------- */
const ALLC = {}; CASES.forEach(c => ALLC[c.id] = c);
const BOS = { id: 'bos', none: 1, title: 'Seri duruşmalar', no: '—', crime: 'Kısa dosyalar', tone: 'morning', audience: .35, seed: 7, clock: 540, def: null };
ALLC.bos = BOS;
/* 30 hearing days in three acts; the last six depend on the night at Lale */
const SPINE = { 3: 'gece', 4: 'musavir', 7: 'ortak', 11: 'kopru', 14: 'belgeler', 16: 'ilgaz1', 17: 'otogar', 19: 'meydan', 23: 'ilgaz2' };
const POOLDAYS = [1, 2, 5, 9, 10, 13, 15, 20, 21, 24];
const ROUTES = {
  trial: { 25: 'bos', 26: 'cark1', 27: 'bos', 28: 'cark2' },
  katil: { 25: 'icerde1', 26: 'bos', 27: 'icerde2', 28: 'ihanet' },
  sus: { 25: 'bos', 26: 'bos', 27: 'bos' },
  gec: { 28: 'cark1', 29: 'bos', 30: 'cark2' }
};
function buildPlan() {
  const recent = store.get('hk_recent') || [];
  let pool = shuffle(['mama', 'vitrin', 'cete', 'mesru', 'atolye'].concat(typeof POOL_MORE !== 'undefined' ? POOL_MORE : []));
  /* a case is never in the pool twice, and never in the pool if the story already places it on a fixed day */
  const fixed = new Set([...Object.values(SPINE), ...(typeof LIMAN_DAYS !== 'undefined' ? Object.values(LIMAN_DAYS) : []), ...Object.values(ROUTES).flatMap(r => Object.values(r)), 'basamak1', 'basamak2', 'basamak3']);
  pool = [...new Set(pool)].filter(x => ALLC[x] && !fixed.has(x));
  /* across runs: cases you have not seen come first; once you have seen them all, a new round starts */
  let seenC = store.get('hk_seenCases') || [];
  if (pool.every(x => seenC.includes(x))) { seenC = []; store.set('hk_seenCases', []); }
  pool = [...pool.filter(x => !seenC.includes(x) && !recent.includes(x)), ...pool.filter(x => !seenC.includes(x) && recent.includes(x)), ...pool.filter(x => seenC.includes(x) && !recent.includes(x)), ...pool.filter(x => seenC.includes(x) && recent.includes(x))];
  if (pool.includes('carsi') && !seenC.includes('carsi')) { pool.splice(pool.indexOf('carsi'), 1); pool.splice(1, 0, 'carsi'); }
  if (pool.includes('armutlu') && !recent.includes('armutlu') && !seenC.includes('armutlu')) { pool.splice(pool.indexOf('armutlu'), 1); pool.splice(3, 0, 'armutlu'); }
  if (Math.random() < .25 && !pool.includes('kan') && !seenC.includes('kan')) pool.splice(2, 0, 'kan');
  const basOn = typeof BASAMAK_ON !== 'undefined' && BASAMAK_ON && ALLC.basamak1, PD = POOLDAYS.filter(d => !(basOn && (d === 20 || d === 24)));
  store.set('hk_recent', pool.slice(0, PD.length));
  const plan = [];
  for (let d = 1; d <= 24; d++) plan.push(SPINE[d] || (PD.includes(d) ? pool[PD.indexOf(d)] : 'bos'));
  if (typeof limanOn === 'function' && limanOn()) for (const d in LIMAN_DAYS) if (plan[d - 1] === 'bos') plan[d - 1] = LIMAN_DAYS[d];
  if (basOn) { plan[19] = 'basamak1'; plan[21] = 'basamak2'; plan[23] = 'basamak3'; }
  G.plan = plan; G.vars = {};
  plan.forEach(id => { const c = ALLC[id]; if (c && c.vars) G.vars[id] = pick(c.vars); });
}
function routePlan(r) {
  const R2 = ROUTES[r]; G.plan = G.plan.slice(0, r === 'gec' ? 27 : 24);
  for (let d = G.plan.length + 1; d <= 30; d++) { if (!R2[d]) break; G.plan.push(R2[d]); }
  applyPlan();
}
function endlessExtend() {
  const played = G.history.map(h => h.id), all = ['mama', 'vitrin', 'cete', 'mesru', 'atolye', 'kan', 'musavir'].concat(typeof POOL_MORE !== 'undefined' ? POOL_MORE : [], typeof limanOn === 'function' && limanOn() ? ['konteyner', 'balikci', 'gocmen', 'kimyasal'] : []).filter(id => ALLC[id]);
  for (let i = 0; i < 6; i++) {
    const d = G.plan.length + 1;
    if (d % 3) { G.plan.push('bos'); continue; }
    const fresh = all.filter(id => !played.includes(id) && !G.plan.includes(id));
    if (!fresh.length) { G.plan.push('bos'); continue; }   /* no repeats, ever: when the files run out, the day is quick files */
    const id = pick(fresh);
    if (ALLC[id].vars) G.vars[id] = pick(ALLC[id].vars);
    G.plan.push(id);
  }
  applyPlan();
}
/* hard guard: a case id appears at most once in a run's plan */
function dedupePlan(plan) { const seen = new Set(); return plan.map(id => { if (!id || id === 'bos') return 'bos'; if (seen.has(id)) return 'bos'; seen.add(id); return id; }); }
function applyPlan() { if (!G.plan) buildPlan(); G.plan = dedupePlan(G.plan); CASES.splice(0, CASES.length, ...G.plan.map(id => ALLC[id] || BOS)); }
NEWS.forEach(n => { if (n.days) n.days = [Math.max(1, Math.round(n.days[0] * 2.4) - 1), Math.round(n.days[1] * 2.4)]; });
