/* ---------- Mağaza: ek paketler, kozmetik, ödüllü reklam ----------
   Android uygulamasında window.HukumNative (Store.java) Google Play satın alma ve AdMob ile konuşur.
   Tarayıcıda köprü yoktur: satın alma "Android uygulamasında" der, ödüllü reklam ücretsiz geçer. */
const NATIVE = (() => { try { return window.HukumNative || null; } catch (e) { return null; } })();
const MAGAZA = [
  { grp: 'Dava paketleri', items: [
    { id: 'paket_liman', t: 'Liman Davaları', s: '5 büyük dava, tek bir kaçakçılık ağı: kör geçen konteynerler, bir balıkçı teknesi, dondurucu bir tır ve limanın müdürü. Yeni oyunda başlar.', pack: 1 },
    { id: 'paket_secim', t: 'Boğazkent\'te Seçim', s: 'Seçim haftası: sandık, oy pusulası, bir aday ve senin kürsün.', soon: 1 },
    { id: 'sehir_kumsal', t: 'Yeni şehir: Kumsal', s: 'Başka bir şehirde yeni bir 30 gün, yeni bir örgüt.', soon: 1 }] },
  { grp: 'Kürsü teması', items: [
    { id: 'tema_pirinc', t: 'Pirinç', s: 'Varsayılan tema', free: 1, theme: ['#d4ae62', '#a7813c', '#f3dc9c'] },
    { id: 'tema_gumus', t: 'Gümüş', s: 'Soğuk ve sakin bir kürsü', theme: ['#c9ccd2', '#8f949c', '#eef1f5'] },
    { id: 'tema_zumrut', t: 'Zümrüt', s: 'Eski bir kütüphane yeşili', theme: ['#6cc497', '#2f8a5f', '#c2f0d8'] },
    { id: 'tema_bordo', t: 'Bordo', s: 'Kadife perde, ağır karar', theme: ['#d77a84', '#9c3a46', '#f6c8ce'] }] },
  { grp: 'Karar mührü', items: [
    { id: 'muhur_kirmizi', t: 'Kırmızı mühür', s: 'Varsayılan', free: 1, seal: '#a4232a' },
    { id: 'muhur_altin', t: 'Altın mühür', s: 'Kararların altın yaldızla', seal: '#b8902f' },
    { id: 'muhur_lacivert', t: 'Lacivert mühür', s: 'Mürekkep mavisi', seal: '#2a4a8a' }] }
];
const magItem = id => MAGAZA.flatMap(g => g.items).find(x => x.id === id);
function ownedSet() { const s = new Set(store.get('hk_owned') || []); try { if (NATIVE) NATIVE.owned().split(',').filter(Boolean).forEach(x => s.add(x)); } catch (e) {} return s; }
const owns = id => { const it = magItem(id); return !!(it && it.free) || ownedSet().has(id); };
function addOwned(id) { const s = ownedSet(); s.add(id); store.set('hk_owned', [...s]); }
window.__hkOwned = list => { (list || '').split(',').filter(Boolean).forEach(addOwned); applyCosmetics(); };
let buyWait = null, adWait = null;
window.__hkPurchase = (id, ok) => { if (ok) addOwned(id); if (buyWait) { const f = buyWait; buyWait = null; f(!!ok); } };
window.__hkRewarded = ok => { if (adWait) { const f = adWait; adWait = null; f(!!ok); } };
function buyItem(id) {
  if (!NATIVE) { toast('Satın alma Android uygulamasında açılacak', 'coin', 'le'); return Promise.resolve(false); }
  return new Promise(res => { buyWait = res; try { NATIVE.buy(id); } catch (e) { buyWait = null; res(false); } });
}
function rewardedAd() {
  if (!NATIVE) return Promise.resolve(true);
  return new Promise(res => { adWait = res; try { NATIVE.rewarded(); } catch (e) { adWait = null; res(false); } });
}
let SEAL_C = '#a4232a';
function applyCosmetics() {
  const th = magItem(store.get('hk_theme') || 'tema_pirinc'), se = magItem(store.get('hk_seal') || 'muhur_kirmizi');
  const t = th && owns(th.id) ? th.theme : MAGAZA[1].items[0].theme, r = document.documentElement.style;
  r.setProperty('--brass', t[0]); r.setProperty('--brass-2', t[1]); r.setProperty('--brass-hi', t[2]);
  SEAL_C = se && owns(se.id) ? se.seal : '#a4232a';
}
{ const base = sealSVG; sealSVG = function () { return base().replace(/#a4232a/g, SEAL_C); }; }
async function magazaView() {
  const render = () => MAGAZA.map(g => `<h4>${g.grp}</h4>` + g.items.map(it => {
    const own = owns(it.id), using = (it.theme && (store.get('hk_theme') || 'tema_pirinc') === it.id) || (it.seal && (store.get('hk_seal') || 'muhur_kirmizi') === it.id);
    const sw = it.theme ? `<i class="mg-sw" style="background:linear-gradient(135deg,${it.theme[2]},${it.theme[0]} 50%,${it.theme[1]})"></i>` : it.seal ? `<i class="mg-sw" style="border:3px solid ${it.seal};background:transparent"></i>` : `<i class="mg-sw pk">${ICON.brief}</i>`;
    const btn = it.soon ? '<span class="mg-soon">Yakında</span>' : it.pack && own ? '<span class="mg-on">Sahipsin</span>' : using ? '<span class="mg-on">Kullanılıyor</span>' : own ? `<button class="mg-b" data-use="${it.id}">Kullan</button>` : `<button class="mg-b buy" data-buy="${it.id}">${NATIVE ? 'Satın al' : 'Android\'de'}</button>`;
    return `<div class="mg-i">${sw}<div class="mg-t"><b>${it.t}</b><span>${it.s}</span></div>${btn}</div>`;
  }).join('')).join('');
  const d = overlay(`<div class="mag" role="dialog" aria-label="Mağaza"><h3>Mağaza</h3><p class="mg-n">Oyunun tamamı ücretsiz. Buradakiler isteğe bağlı: yeni dava paketleri ve görünüm.</p><div class="mg-l">${render()}</div><button class="btn">Kapat</button></div>`);
  d.addEventListener('click', async e => {
    const u = e.target.closest('[data-use]'), b = e.target.closest('[data-buy]');
    if (u) { e.stopPropagation(); const it = magItem(u.dataset.use); store.set(it.theme ? 'hk_theme' : 'hk_seal', it.id); applyCosmetics(); Sfx.click(); d.querySelector('.mg-l').innerHTML = render(); }
    if (b) { e.stopPropagation(); b.disabled = true; b.textContent = '…'; const ok = await buyItem(b.dataset.buy); if (ok) { const it = magItem(b.dataset.buy); if (it.theme || it.seal) { store.set(it.theme ? 'hk_theme' : 'hk_seal', it.id); applyCosmetics(); } toast('Satın alındı: ' + it.t + (it.pack ? ' · yeni oyunda başlar' : ''), 'star', 'le'); } d.querySelector('.mg-l').innerHTML = render(); }
  });
  await waitClick(d.querySelector('.btn')); await closeOv(d);
}
applyCosmetics();
