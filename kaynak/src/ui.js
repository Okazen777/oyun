/* ---------- meters ---------- */
const MKEYS = ['para', 'aile', 'devlet', 'kamuoyu'];
const MLABEL = { para: 'Kasa', aile: 'Aile', devlet: 'Devlet', kamuoyu: 'Kamuoyu', vicdan: 'Vicdan' };
const PARA_FULL = 120;
function buildHUD() {
  $('#meters').innerHTML = MKEYS.map(k => `<div class="m" id="m-${k}" role="img" aria-label="${MLABEL[k]}">${meterSVG(k)}<b>${MLABEL[k]}</b></div>`).join('');
  const eye = $('#eye'); if (eye) eye.innerHTML = `${ICON.eye}<span class="ey-b"><i></i></span>`;
}
function renderMeters() {
  if (!G) return;
  for (const k of MKEYS) {
    const v = G.m[k], m = $('#m-' + k); if (!m) continue;
    const isP = k === 'para', f = isP ? clamp(v / PARA_FULL, 0, 1) : v / 100;
    const fl = m.querySelector('.fl'); fl.style.transform = `scaleY(${Math.max(.03, f)})`;
    const low = isP ? v < 10 : v <= 25; m.classList.toggle('low', low); fl.setAttribute('fill', low ? fl.dataset.r : fl.dataset.g);
    if (isP) { m.querySelector('b').textContent = TL(v); m.setAttribute('aria-label', `Kasa: ${TL(v)}`); }
    else m.setAttribute('aria-label', `${MLABEL[k]}: ${v} / 100`);
  }
  renderEye();
}
function renderEye() {
  const e = $('#eye'); if (!e || !G) return;
  const v = G.suphe || 0; e.hidden = v <= 0;
  e.classList.toggle('hot', v >= 50);
  const b = e.querySelector('.ey-b i'); if (b) b.style.width = v + '%';
  e.setAttribute('aria-label', `Şüphe: %${v}`); e.title = `Şüphe %${v}`;
}
function meterDelta(k, d) {
  const m = $('#m-' + k); if (!m || !d) return;
  const s = el('span', 'dl ' + (d > 0 ? 'up' : 'dn'), (d > 0 ? '+' : '−') + Math.abs(d)); m.appendChild(s); setTimeout(() => s.remove(), 1900);
  m.classList.remove('fu', 'fd'); void m.offsetWidth; m.classList.add(d > 0 ? 'fu' : 'fd');
}
async function applyFx(fx, raw) {
  if (!fx || !G) return;
  let any = false;
  for (const k in fx) {
    let d = fx[k]; if (!d) continue;
    if (!raw && typeof zoneAdj === 'function') d = zoneAdj(k, d);
    if (d < 0 && G.dm && (k === 'aile' || k === 'devlet' || k === 'kamuoyu')) d = Math.round(d * G.dm);
    if (k === 'vicdan') { G.vicdan = clamp(G.vicdan + d, 0, 100); continue; }
    if (k === 'suphe') { const was = G.suphe || 0; G.suphe = clamp(was + d, 0, 100); G.supheUp = G.supheUp || d > 0; if (d > 0) tip('suphe', 'Üstteki göz şüpheni gösterir. Yükseldikçe müfettişin kapını çalma ihtimali artar.'); if (d >= 5) { const e = $('#eye'); if (e) { e.classList.remove('ping'); void e.offsetWidth; e.classList.add('ping'); } toast(`Şüphe arttı: %${G.suphe}`, 'eye', 'ag'); } renderEye(); continue; }
    if (k === 'sicil') { G.sicil = (G.sicil || 0) + d; continue; }
    if (k === 'borc') { G.borc = Math.max(0, (G.borc || 0) + d); continue; }
    if (!(k in G.m)) continue;
    G.m[k] = k === 'para' ? Math.max(-999, G.m[k] + d) : clamp(G.m[k] + d, 0, 100);
    if (AUTO && location.hash.includes('god') && k !== 'para') G.m[k] = Math.max(5, G.m[k]); meterDelta(k, d); any = true;
    if (k === 'para' && d > 0) Sfx.coin();
  }
  if (any) renderMeters();
}

/* ---------- small UI pieces ---------- */
function toast(text, icon, cls) {
  const box = $('#toasts'), t = el('div', 'toast ' + (cls || ''), `<i>${ICON[icon] || ICON.notes}</i><span></span>`);
  t.querySelector('span').textContent = text; box.appendChild(t); setTimeout(() => t.remove(), 3100);
  while (box.children.length > 2) box.firstChild.remove();
}
function tip(id, text) { if (!G || AUTO) return; G.tips = G.tips || {}; if (G.tips[id]) return; G.tips[id] = 1; const box = $('#toasts'), t = el('div', 'toast tipx', `<i>${ICON.q}</i><span></span>`); t.querySelector('span').textContent = text; box.appendChild(t); setTimeout(() => t.remove(), 6500); }
function chip(t) { $('#chip').textContent = t || ''; }
function fmt(t) {
  if (t == null) return '';
  const k = !G || G.g !== 'e';
  return String(t).replace(/\{ebv\}/g, k ? 'Anne' : 'Baba').replace(/\{ebvm\}/g, k ? 'Annem' : 'Babam').replace(/\{ebvcm\}/g, k ? 'Anneciğim' : 'Babacığım').replace(/\{yakin\}/g, k ? 'Gelinim' : 'Damadım').replace(/\{hitap\}/g, k ? 'Hanım' : 'Bey');
}
function renderTime(hide) {
  const h = $('#hg'); if (!h) return;
  if (!S || hide) { h.innerHTML = ''; h.removeAttribute('aria-label'); return; }
  h.innerHTML = Array.from({ length: S.max }, (_, i) => `<i class="${i < S.time ? '' : 'u'}"></i>`).join('');
  h.setAttribute('aria-label', `Kalan duruşma süresi: ${S.time}`); h.setAttribute('role', 'img');
}
function tools(on) { $('#b-notes').hidden = !on; $('#b-file').hidden = !on; }
/* gentle camera: a small lean toward whoever speaks, never more than a few percent */
function cam(who) {
  const s = $('#stage'); if (!s || Scene.mode !== 'court') { if (s) s.dataset.cam = ''; return; }
  const k = !who || who === 'ic' || who === 'katip' ? '' : who === Scene.cur ? 'stand' : who === (S && S.c && S.c.lawyer) ? 'left' : who === (S && S.c && S.c.cmp) ? 'right' : '';
  s.dataset.cam = k;
}
function camFocus(k, ms) { const s = $('#stage'); if (!s) return; s.dataset.cam = k; if (ms) setTimeout(() => { if (s.dataset.cam === k) s.dataset.cam = ''; }, ms); }
function impact() {
  const s = $('#stage'); if (!s) return;
  s.classList.remove('hit'); void s.offsetWidth; s.classList.add('hit');
  if (typeof Dust !== 'undefined' && Dust.burst) Dust.burst();
}
function shake() { const a = $('#app'); a.classList.remove('shake'); void a.offsetWidth; a.classList.add('shake'); }

/* ---------- dialogue ---------- */
let typing = false, skipType = false, tapFn = null;
function speaker(who, expr) {
  const d = $('#dlg'), av = $('#dlg-av'), ch = who ? CH[who] : null;
  d.classList.toggle('inner', who === 'ic');
  d.classList.remove('prompt', 'whisper');
  av.className = '';
  if (!ch || who === 'ic') { av.innerHTML = ''; $('#dlg-n').textContent = who === 'ic' ? 'İçinden' : ''; $('#dlg-r').textContent = ''; }
  else if (ch.p) { av.innerHTML = portrait(ch.p, { expr: expr || ch.expr, still: 1, sil: ch.sil }); $('#dlg-n').textContent = ch.name; $('#dlg-r').textContent = ch.role || ''; }
  else { av.className = 'ico'; av.innerHTML = ch.icon ? ICON[ch.icon] : (ch.av || '?'); $('#dlg-n').textContent = ch.name; $('#dlg-r').textContent = ch.role || ''; }
  Scene.spot(!!(who && who === Scene.cur));
}
async function typeText(text) {
  const t = $('#dlg-t');
  if (AUTO) { t.textContent = text; return; }
  typing = true; skipType = false; t.textContent = '';
  const cps = Settings.fast ? 120 : 50;
  let i = 0, acc = 0, last = performance.now();
  while (i < text.length && !skipType) {
    await frame();
    const now = performance.now(); acc += (now - last) / 1000 * cps; last = now;
    let n = 0;
    while (acc >= 1 && i < text.length) { const c = text[i++]; acc -= 1; n++; if ('.!?…'.includes(c)) acc -= Settings.fast ? 2 : 7; else if (',;:'.includes(c)) acc -= Settings.fast ? 1 : 3; }
    if (n) { t.textContent = text.slice(0, i); Sfx.tick(); }
  }
  t.textContent = text; typing = false;
}
function onTap() { if (typing) { skipType = true; return; } if (tapFn) { const f = tapFn; tapFn = null; f(); } }
async function say(who, text, o) {
  o = o || {};
  if (who && who === Scene.cur && o.e) Scene.setExpr(o.e);
  speaker(who, o.e);
  if (o.whisper) $('#dlg').classList.add('whisper');
  $('#ch').innerHTML = '';
  cam(who);
  const st = $('#sc-stand'), talk = st && who && who === Scene.cur && !o.whisper;
  if (talk) st.classList.add('talk');
  await typeText(fmt(text));
  if (st) st.classList.remove('talk');
  if (AUTO) return;
  const d = $('#dlg'); d.classList.add('wait');
  await new Promise(r => { tapFn = r; });
  d.classList.remove('wait');
}
function choose(opts, o) {
  o = o || {};
  return new Promise(res => {
    if (o.prompt != null) { speaker(null); $('#dlg').classList.add('prompt'); $('#dlg-t').textContent = fmt(o.prompt); }
    const box = $('#ch'); box.innerHTML = '';
    box.classList.toggle('grid', opts.filter(x => x.av).length >= 3);
    opts.forEach((op, i) => {
      const b = el('button', 'c ' + (op.cls || '') + (op.av ? ' pp' : '') + (op.dis ? ' dis' : '')); b.style.animationDelay = (i * 55) + 'ms';
      b.innerHTML = `${op.av ? `<span class="ci av">${op.av}</span>` : op.icon ? `<span class="ci">${ICON[op.icon] || ''}</span>` : ''}<span><span class="ct"></span>${op.sub ? '<span class="cs"></span>' : ''}</span>${op.cost ? `<span class="cc">${ICON.hour}${op.cost}</span>` : ''}`;
      b.querySelector('.ct').textContent = fmt(op.label); if (op.sub) b.querySelector('.cs').textContent = fmt(op.sub);
      if (op.dis) b.setAttribute('aria-disabled', 'true');
      b.onclick = e => { e.stopPropagation(); if (op.dis) return; Sfx.click(); box.innerHTML = ''; res(op.value !== undefined ? op.value : op); };
      box.appendChild(b);
    });
    box.scrollTop = 0;
    const more = () => box.classList.toggle('more', box.scrollHeight - box.scrollTop - box.clientHeight > 8);
    box.onscroll = more; requestAnimationFrame(more); setTimeout(more, 700);
    if (AUTO) { const en = opts.filter(x => !x.dis); const c = en[Math.floor(Math.random() * en.length)]; setTimeout(() => { box.innerHTML = ''; res(c.value !== undefined ? c.value : c); }, 0); }
  });
}

/* ---------- overlays ---------- */
function overlay(html, cls) { const d = el('div', 'ov ' + (cls || ''), html); $('#ovs').appendChild(d); return d; }
async function closeOv(d) { if (!d || !d.isConnected) return; d.classList.add('bye'); await sleep(280); d.remove(); }
function waitClick(t) { return new Promise(res => { if (AUTO) return res(); const f = e => { e.stopPropagation(); t.removeEventListener('click', f); res(); }; t.addEventListener('click', f); }); }
function waitPick(root, sel) {
  return new Promise(res => {
    const bs = $$(sel, root).filter(b => !b.classList.contains('dis'));
    if (AUTO) return res(bs[Math.floor(Math.random() * bs.length)]);
    bs.forEach(b => b.addEventListener('click', e => { e.stopPropagation(); Sfx.click(); res(b); }, { once: true }));
  });
}

async function caseFile(c, view) {
  Sfx.paper();
  const defs = c.defs || [c.def];
  const mugs = defs.map(k => `<figure class="mug"><div class="clip"></div><div class="ph">${portrait(CH[k].p, { expr: CH[k].expr, still: 1 })}</div><figcaption>${CH[k].name}</figcaption></figure>`).join('');
  const meta = `<dl class="meta">${c.info.map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>`;
  const d = overlay(`<div class="file" role="dialog" aria-label="Dava dosyası"><div class="file-tab">Esas no. ${c.no}</div><div class="file-body"><div class="sheet"><div class="mugs">${mugs}${defs.length === 1 ? meta : ''}</div>${defs.length > 1 ? `<div style="margin-top:10px">${meta}</div>` : ''}<h2 class="ftitle">${c.title}${c.stamp ? ` <span class="stamp">${c.stamp}</span>` : ''}</h2><div class="fcrime">${c.crime}</div><p class="fsum">${c.summary}</p><div class="tags">${c.tags.map(t => `<span class="tag">${ICON[TAGICON[t[0]]] || ''}${t[1]}</span>`).join('')}</div></div></div><button class="btn go">${view ? 'Kapat' : 'Duruşmayı aç'}</button></div>`);
  await waitClick(d.querySelector('.go'));
  await closeOv(d);
}

const CONTACT = { deniz: { name: 'Deniz', sub: 'Eşin', av: 'D', col: '#7a5a8a' }, bilinmeyen: { name: 'Bilinmeyen Numara', sub: 'Numara gizli', av: '?', col: '#45474f' } };
async function notify(o) {
  const c = CONTACT[o.from], n = $('#notif');
  Scene.phone(true); Sfx.buzz();
  n.innerHTML = `<span class="ni">${ICON.speak}</span><span class="nt"><b></b><span></span></span><small>şimdi</small>`;
  n.querySelector('b').textContent = c.name; n.querySelector('.nt span').textContent = o.photo ? 'Bir fotoğraf gönderdi' : fmt(o.msgs[0]);
  n.classList.add('on');
  await Promise.race([new Promise(r => { n.onclick = e => { e.stopPropagation(); r(); }; }), sleep(2000)]);
  n.classList.remove('on'); n.onclick = null; Scene.phone(false);
}
async function phoneAsk(o) {
  const c = CONTACT[o.from] || { name: o.from }, n = $('#notif');
  Scene.phone(true); Sfx.buzz();
  n.innerHTML = `<span class="ni">${ICON.speak}</span><span class="nt"><b></b><span></span></span><span class="n-act"><i data-a="open">Oku</i><i data-a="later">Sonra</i></span>`;
  n.querySelector('b').textContent = c.name; n.querySelector('.nt span').textContent = o.photo ? 'Bir fotoğraf gönderdi' : fmt(o.msgs[0]);
  n.classList.add('on', 'ask');
  const r = AUTO ? Math.random() < .6 : await Promise.race([new Promise(res => { n.onclick = e => { e.stopPropagation(); const a = e.target.closest('[data-a]'); Sfx.click(); res(!a || a.dataset.a === 'open'); }; }), sleep(9000).then(() => false)]);
  n.classList.remove('on', 'ask'); n.onclick = null; Scene.phone(false);
  await sleep(AUTO ? 0 : 250);
  return r;
}
function unread(d) {
  if (!G) return;
  if (d !== undefined) G.unread = d === 0 ? 0 : (G.unread || 0) + d;
  const b = $('#menu-b'); if (b) { b.dataset.n = G.unread || ''; b.classList.toggle('has-n', !!G.unread); }
}
async function phoneChat(o) {
  const c = CONTACT[o.from], mins = S ? S.clock : 1260, tm = `${String(Math.floor(mins / 60) % 24).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
  const d = overlay(`<div class="phone" role="dialog" aria-label="Telefon"><div class="ph-in"><div class="ph-sb"><span>${tm}</span><span>%${Math.max(9, 78 - G.day * 9)}</span></div><div class="ph-hd"><div class="ph-av" style="background:${c.col}">${c.av}</div><div><div class="ph-nm"></div><div class="ph-sub"></div></div></div><div class="ph-ms"></div><div class="ph-rp"></div></div></div>`);
  d.querySelector('.ph-nm').textContent = c.name; d.querySelector('.ph-sub').textContent = c.sub;
  const ms = d.querySelector('.ph-ms'), rp = d.querySelector('.ph-rp');
  const add = (cls, html) => { const b = el('div', 'bub ' + cls, html); ms.appendChild(b); ms.scrollTop = ms.scrollHeight; return b; };
  const typingDots = async t => { const ty = add('in ty', '<i></i><i></i><i></i>'); await sleep(t); ty.remove(); };
  if (o.photo) { await typingDots(900); add('in img', schoolSVG()); await sleep(400); }
  for (const m of o.msgs) { await typingDots(750); add('in', '').textContent = fmt(m); Sfx.tick(); await sleep(300); }
  const r = await new Promise(res => {
    o.replies.forEach((x, i) => { const b = el('button', 'rp'); b.textContent = fmt(x.label); b.style.animationDelay = (i * 60) + 'ms'; b.onclick = e => { e.stopPropagation(); Sfx.click(); res(x); }; rp.appendChild(b); });
    if (AUTO) res(o.replies[Math.floor(Math.random() * o.replies.length)]);
  });
  rp.innerHTML = '';
  logMsg(o.from, o.photo ? ['[Fotoğraf]', ...o.msgs] : o.msgs, r.v !== 'none' ? r.label : null);
  if (r.v !== 'none') { add('out', '').textContent = fmt(r.label); await sleep(800); } else await sleep(300);
  await closeOv(d);
  return r;
}

function showExhibit(sp) {
  const x = $('#exhibit'); let h = '';
  if (sp.t === 'cctv') h = `<div class="ex-cc">${cctvSVG(sp.scene)}<div class="scan"></div><div class="ts">${sp.cam} · ${sp.ts}</div><div class="rec"><i></i>REC</div></div>`;
  else if (sp.t === 'doc') h = `<div class="doc"><div class="doc-h">${sp.title}</div>${sp.sub ? `<div class="doc-sub">${sp.sub}</div>` : ''}${sp.lines.map((l, i) => `<p class="${(sp.hl || []).includes(i) ? 'hl' : ''}">${l}</p>`).join('')}${sp.stamp ? `<div class="doc-st">${sp.stamp}</div>` : ''}</div>`;
  else if (sp.t === 'lineup') h = lineupHTML();
  else if (sp.t === 'chat') h = `<div class="chat"><div class="chat-h"><i>${sp.title[0]}</i>${sp.title}</div><div class="chat-b">${sp.msgs.map(m => `<p class="${m[0] === 'out' ? 'o' : ''}">${m[1]}<small>${m[2] || ''}</small></p>`).join('')}</div></div>`;
  else if (sp.t === 'map') h = `<div class="mapx">${mapSVG(sp.kind)}</div>`;
  else if (sp.t === 'wave') h = `<div class="wave">${waveSVG(sp.name, sp.dur)}</div>`;
  else if (sp.t === 'env') h = `<div class="envx">${envelopeSVG()}</div>`;
  x.innerHTML = `<div class="ex">${h}</div>`; x.classList.remove('on'); void x.offsetWidth; x.classList.add('on'); Sfx.paper();
}
function hideExhibit() { const x = $('#exhibit'); if (!x) return; x.classList.remove('on'); x.innerHTML = ''; }

function fxDots(fx) { if (!fx) return ''; return MKEYS.filter(k => fx[k]).map(k => { const a = Math.abs(fx[k]), s = a <= 5 ? 5 : a <= 11 ? 7 : 10; return `<span title="${MLABEL[k]}">${miniMeter(k, '#5a4630')}<i style="width:${s}px;height:${s}px"></i></span>`; }).join(''); }
async function eventCard(ev) {
  const ch = CH[ev.who] || { name: ev.who };
  const top = ch.p ? portrait(ch.p, { expr: ev.expr || ch.expr, sil: ch.sil }) : `<div class="bigi">${ch.icon ? ICON[ch.icon] : (ch.av || '?')}</div>`;
  const text = typeof ev.text === 'function' ? ev.text(G) : ev.text, opts = typeof ev.ch === 'function' ? ev.ch(G) : ev.ch;
  const d = overlay(`<div class="card" role="dialog" aria-label="${ch.name}"><div class="card-top">${top}</div><div class="card-b"><div class="card-n">${ch.name}</div><div class="card-r">${ch.role || ''}</div><div class="card-t">${fmt(text)}</div><div class="card-o">${opts.map((c, i) => `<button class="copt" data-i="${i}"><span>${fmt(c.l)}${c.fx && c.fx.para ? `<small class="cpara ${c.fx.para > 0 ? 'up' : 'dn'}">${c.fx.para > 0 ? '+' : ''}${TL(c.fx.para)}</small>` : ''}</span><span class="fxd">${fxDots(c.fx)}</span></button>`).join('')}</div></div></div>`);
  Sfx.paper();
  const b = await waitPick(d, '.copt'), c = opts[+b.dataset.i];
  if (['deniz', 'bilinmeyen', 'selcuk', 'cem', 'necmi', 'ada', 'anne', 'rifat'].includes(ev.who)) logMsg(ev.who, [text], c.l);
  await applyFx(c.fx);
  if (c.after) { d.querySelector('.card-o').innerHTML = `<p class="card-a">${fmt(c.after)}</p><div class="tapc" style="color:#7a6a55">Devam etmek için dokun</div>`; await waitClick(d); }
  else await sleep(500);
  await closeOv(d);
  return c;
}
async function receipt(items, o) {
  o = o || {};
  const tot = items.reduce((a, b) => a + b[1], 0), before = G.m.para, after = before + tot;
  const d = overlay(`<div class="rcpt" role="dialog" aria-label="Haftalık hesap"><h4>${o.title || 'Haftanın hesabı'}</h4><div class="rc-s">${o.sub || ''}</div>${items.map(i => `<div><span>${i[0]}</span><b class="${i[1] < 0 ? 'neg' : ''}">${i[1] > 0 ? '+' : ''}${TL(i[1])}</b></div>`).join('')}${(o.extra || []).map(i => `<div class="xr"><span>${i[0]}</span><b>${i[1]}</b></div>`).join('')}<div class="tot"><span>Kasa</span><b>${TL(before)} → <em class="${after < 0 ? 'neg' : ''}">${TL(after)}</em></b></div>${after < 0 ? '<p class="rc-w">Kasa ekside. Haftaya da ekside kalırsa icra takibi başlar.</p>' : ''}<div class="tapc" style="color:#7a6a55">Devam etmek için dokun</div></div>`);
  await sleep(450); await applyFx({ para: tot }); await waitClick(d); await closeOv(d);
}
/* ---------- verdict: weigh, choose, sign, seal ---------- */
function evText(ev) {
  if (ev >= 60) return '<strong>Deliller mahkûmiyete yeterli.</strong> Terazi delilden yana.';
  if (ev >= 45) return '<strong>Deliller yetersiz.</strong> Makul şüphe var; şüpheden sanık yararlanır.';
  return '<strong>Deliller zayıf.</strong> Mahkûmiyet için çok uzak.';
}
function pressureList() {
  const P = S.press, out = [], rep = { ok: 'Yanıtın: “Anlaşıldı.”', law: 'Yanıtın: “Hukuk neyi gerektiriyorsa.”', none: 'Yanıt vermedin.' };
  if (P.devlet) out.push(['building', `${P.devlet.label}. ${rep[P.devlet.reply] || ''}`]);
  if (P.kamuoyu) out.push(['mega', P.kamuoyu.label]);
  if (P.aile) out.push(['home', P.aile.label]);
  if (P.bribe) out.push(['coin', P.bribe.taken ? 'Zarfı aldın. Karşılığında ne beklendiği belli.' : P.bribe.reported ? 'Rüşvet teklifini tutanağa geçirdin.' : 'Zarfı geri verdin.']);
  return out.length ? `<ul>${out.map(p => `<li>${ICON[p[0]]}<span>${p[1]}</span></li>`).join('')}</ul>` : '<p class="evt">Bu davada kimse seni aramadı. Henüz.</p>';
}
function hold(btn, ms) {
  return new Promise(res => {
    if (AUTO) return res();
    const ring = btn.querySelector('.ring-fg'); let t0 = 0, raf = 0, done = false, beat = 0;
    const fin = () => { done = true; clearInterval(beat); btn.classList.remove('holding'); res(); };
    const step = () => { const p = Math.min(1, (performance.now() - t0) / ms); ring.style.strokeDashoffset = (126 * (1 - p)).toFixed(1); if (p >= 1) fin(); else raf = requestAnimationFrame(step); };
    const start = e => { e.preventDefault(); if (done) return; t0 = performance.now(); btn.classList.add('holding'); Sfx.heart(); clearInterval(beat); beat = setInterval(() => Sfx.heart(), 620); raf = requestAnimationFrame(step); try { btn.setPointerCapture(e.pointerId); } catch (x) {} };
    const stop = () => { if (done) return; clearInterval(beat); cancelAnimationFrame(raf); ring.style.strokeDashoffset = '126'; btn.classList.remove('holding'); };
    btn.addEventListener('pointerdown', start); btn.addEventListener('pointerup', stop); btn.addEventListener('pointercancel', stop); btn.addEventListener('lostpointercapture', stop);
    btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!done) fin(); } });
    btn.addEventListener('click', e => e.stopPropagation());
    btn.addEventListener('contextmenu', e => e.preventDefault());
  });
}
async function decree(c, blocks, sel) {
  const items = blocks.map(b => b.opts.find(o => o.id === sel[b.key]));
  return decreeParas(c, items.map(o => o.decree));
}
async function decreeParas(c, paras) {
  const items = paras.map(t => ({ decree: t }));
  const dt = dayDate(G.day);
  const d = overlay(`<div class="dec" role="dialog" aria-label="Karar"><div class="dec-h">FRİGYA CUMHURİYETİ<br>BOĞAZKENT 4. CEZA MAHKEMESİ</div><div class="dec-no">Esas no. ${c.no} · Karar tarihi: ${dt.s}</div><div class="dec-gd">Gereği düşünüldü:</div>${items.map((o, i) => `<p>${items.length > 1 ? (i + 1) + '- ' : ''}${o.decree}</p>`).join('')}<p class="fin">Dair, kanun yolu açık olmak üzere verilen karar açıkça okunup usulen anlatıldı.</p><div class="sigbox"><div class="who">Başkan<br>${G.g === 'e' ? 'Hâkim Bey' : 'Hâkim Hanım'}</div><svg class="sig" viewBox="0 0 150 56" aria-hidden="true"><path d="${SIGPATH}"/></svg>${sealSVG()}</div><div class="holdrow"><button class="back">Geri dön</button><button class="hold" aria-label="İmzalamak için basılı tut"><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="ring-bg" cx="22" cy="22" r="20"/><circle class="ring-fg" cx="22" cy="22" r="20"/></svg><span>Basılı tut, imzala</span></button></div></div>`, 'ov-dec');
  const quick = (G.signs || 0) >= 2, hb = d.querySelector('.hold');
  if (quick) { hb.classList.add('quick'); hb.querySelector('span').textContent = 'İmzala'; }
  const ok = await new Promise(res => { d.querySelector('.back').onclick = e => { e.stopPropagation(); res(false); }; if (quick && !AUTO) hb.addEventListener('click', e => { e.stopPropagation(); res(true); }, { once: true }); else hold(hb, 1150).then(() => res(true)); });
  if (ok) G.signs = (G.signs || 0) + 1;
  if (!ok) { await closeOv(d); return false; }
  d.querySelector('.dec').classList.add('signed');
  await sleep(1000); Sfx.stamp(); shake(); impact(); await sleep(1200);
  await closeOv(d);
  return true;
}
const ayStr = m => { const y = Math.floor(m / 12), a = m % 12; return [y && `${y} yıl`, a && `${a} ay`].filter(Boolean).join(' ') || '0 ay'; };
function sentSub(t, m, up) { const s = ayStr(m); return String(t || '').replace(/\d+ (YIL|yıl)( \d+ (AY|ay))?|\d+ (AY|ay)/, x => up ? s.toLocaleUpperCase('tr') : s); }
async function sentencePick(c, o) {
  const [mn, mx] = o.range, mid = Math.round(mn + (mx - mn) * .5);
  let v = AUTO ? mn + Math.floor(Math.random() * (mx - mn + 1)) : mn;
  if (AUTO) return v;
  const d = overlay(`<div class="sp" role="dialog" aria-label="Ceza miktarı"><div class="sp-k">${c.crime}</div><h3>Cezayı belirle</h3><div class="sp-r">Kanuni aralık: <b>${ayStr(mn)}</b> – <b>${ayStr(mx)}</b></div><div class="sp-v">${ayStr(v)}</div>
    <div class="sp-tr"><i class="sp-z" style="width:50%"></i><input type="range" min="${mn}" max="${mx}" step="1" value="${v}" aria-label="Ceza miktarı"></div><div class="sp-lb"><span>Alt sınır</span><span>Orta</span><span>Üst sınır</span></div>
    <p class="sp-h">Ağırlaştırıcı bir sebep yoksa ceza alt sınıra yakın belirlenir. Üst sınıra yaklaştıkça istinafta “gerekçesiz” bulunma riski artar.</p>
    <div class="sp-q"><button data-q="${mn}">Alt</button><button data-q="${mid}">Orta</button><button data-q="${mx}">Üst</button></div>
    <div class="holdrow"><button class="back">Geri</button><button class="btn sp-go">Bu cezayı ver</button></div></div>`, 'ov-sp');
  const inp = d.querySelector('input'), out = d.querySelector('.sp-v');
  const upd = () => { v = +inp.value; out.textContent = ayStr(v); out.classList.toggle('hi', (v - mn) / (mx - mn || 1) > .6); };
  inp.addEventListener('input', () => { upd(); if (v % 6 === 0) Sfx.tick(); });
  d.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); inp.value = b.dataset.q; upd(); Sfx.click(); }));
  const r = await new Promise(res => { d.querySelector('.sp-go').addEventListener('click', e => { e.stopPropagation(); res(v); }); d.querySelector('.back').addEventListener('click', e => { e.stopPropagation(); res(null); }); });
  await closeOv(d);
  return r;
}
async function verdictScreen(c) {
  Sfx.drone(true);
  const blocks = c.blocks ? c.blocks(S) : [{ key: c.def, evKey: 'a', opts: c.verdicts(S), warn: c.warn }];
  const sel = {}, multi = blocks.length > 1;
  const notes = S.notes.length ? `<ul>${S.notes.map(n => `<li>${ICON.notes}<span>${n}</span></li>`).join('')}</ul>` : '<p class="evt">Not almadın.</p>';
  const d = overlay(`<div class="vd" role="dialog" aria-label="Hüküm"><h2 class="vd-h">${c.interim ? 'Ara karar' : 'Hüküm zamanı'}</h2><div class="vd-s">${c.title} · Esas no. ${c.no}</div>${c.interim ? '<p class="cb-i">Bu bir ara karar. Dava sürüyor; hükmü sonraki celsede vereceksin.</p>' : ''}${blocks.map((b, bi) => { const ev = b.evKey === 'b' ? S.ev2 : S.ev, w = b.warn ? b.warn(S) : ''; return `<div class="vb"><div class="vb-h"><div class="vb-av">${portrait(CH[b.key].p, { expr: CH[b.key].expr, still: 1 })}</div><div><div class="vb-n">${CH[b.key].name}</div><div class="vb-r">${CH[b.key].role}</div></div></div>${scaleSVG('sc' + bi)}<div class="evb"><i style="width:0%"></i><b></b></div><div class="evt">${evText(ev)}</div>${w ? `<div class="evw">${w}</div>` : ''}<div class="vo">${b.opts.map(o => `<button data-b="${bi}" data-o="${o.id}" class="${o.dis ? 'dis' : ''}"><b>${o.label}</b><span>${o.sub || ''}</span></button>`).join('')}</div></div>`; }).join('')}<div class="vs"><h4>Baskılar</h4>${pressureList()}</div><div class="vs"><h4>Notların</h4>${notes}</div>${c.celse2 && !S.second ? `<button class="btn ghost dly">${ICON.hour} Ara karar: Duruşmayı ertele<small>${c.celse2.why}</small></button>` : ''}${multi ? '<button class="btn go" disabled style="opacity:.45">Hükmü yaz</button>' : ''}</div>`, 'ov-v');
  setTimeout(() => blocks.forEach((b, bi) => { const ev = b.evKey === 'b' ? S.ev2 : S.ev; tiltScale('sc' + bi, ev); const bar = d.querySelectorAll('.evb i')[bi]; if (bar) bar.style.width = ev + '%'; }), AUTO ? 0 : 120);
  const go = d.querySelector('.go');
  const out = await new Promise(res => {
    let busy = false;
    const tryDecree = async () => {
      if (busy) return; busy = true;
      const o = !multi && blocks[0].opts.find(x => x.id === sel[blocks[0].key]);
      if (o && o.range) { const m = await sentencePick(c, o); if (m == null) { busy = false; return; } S.sent = { m, min: o.range[0], max: o.range[1] }; o.decree = sentSub(o.decree, m, true); }
      else S.sent = null;
      const ok = await decree(c, blocks, sel); busy = false; if (ok) res(Object.assign({}, sel));
    };
    d.addEventListener('click', e => {
      e.stopPropagation();
      const b = e.target.closest('.vo button');
      if (b && !b.classList.contains('dis')) {
        Sfx.click(); const bi = +b.dataset.b; sel[blocks[bi].key] = b.dataset.o;
        $$(`.vo button[data-b="${bi}"]`, d).forEach(x => x.classList.toggle('on', x === b));
        if (!multi) tryDecree();
        else if (Object.keys(sel).length === blocks.length) { go.disabled = false; go.style.opacity = ''; }
      }
      if (e.target.closest('.go') && Object.keys(sel).length === blocks.length) tryDecree();
      if (e.target.closest('.dly')) res('ERTELE');
    });
    if (AUTO && c.celse2 && !S.second && Math.random() < .35) { res('ERTELE'); return; }
    if (AUTO) { blocks.forEach(b => { const en = b.opts.filter(o => !o.dis); sel[b.key] = en[Math.floor(Math.random() * en.length)].id; }); tryDecree(); }
  });
  Sfx.drone(false);
  await closeOv(d);
  return out;
}

/* ---------- the next morning ---------- */
async function results(res) {
  if (typeof zoneAdj === 'function') res.reasons.forEach(r => { if (r.k !== 'vicdan' && !r.z) { r.d = zoneAdj(r.k, r.d); r.z = 1; } });
  const allRows = res.reasons.filter(r => r.k !== 'vicdan' && r.d), rows = allRows.slice().sort((a, b) => Math.abs(b.d) - Math.abs(a.d)).slice(0, 3), rest = allRows.filter(r => !rows.includes(r));
  const d = overlay(`<div class="res" role="dialog" aria-label="Sonuçlar"><h3>Sonuçlar</h3>${res.ist ? `<div class="ist ${res.ist.cls}">${res.ist.cls === 'no' ? ICON.x : res.ist.cls === 'ok' ? ICON.check : ICON.alert}<span>${res.ist.text}</span></div>` : `<div class="ist ${res.legal ? 'ok' : 'no'}">${res.legal ? ICON.check : ICON.x}<span>${res.legal ? (res.legalOk || 'Karar kesinleşti. Hukuka uygun bir hüküm verdin.') : 'Karar kesinleşti. Hukuki not: ' + (res.legalWhy || '')}</span></div>`}${rows.map((r, i) => `<div class="rr" style="animation-delay:${150 + i * 170}ms">${miniMeter(r.k)}<span>${r.t}</span><span class="d ${r.d > 0 ? 'up' : 'dn'}">${r.d > 0 ? '+' : ''}${r.d}</span></div>`).join('')}${res.sicil ? `<div class="rr" style="animation-delay:${150 + rows.length * 170}ms"><i class="star">${ICON.star}</i><span>${res.sicil > 0 ? 'Karar sicil dosyana olumlu işlendi.' : 'Müfettiş notu sicil dosyana işlendi.'}</span><span class="d ${res.sicil > 0 ? 'up' : 'dn'}">Sicil ${res.sicil > 0 ? '+' : ''}${res.sicil}</span></div>` : ''}${res.vicLine ? `<p class="vic">${res.vicLine}</p>` : ''}<button class="btn">Devam</button></div>`);
  for (const r of rows) { await sleep(250); await applyFx({ [r.k]: r.d }, true); }
  if (rest.length) { const fx = {}; rest.forEach(r => fx[r.k] = (fx[r.k] || 0) + r.d); await applyFx(fx, true); }
  if (res.sicil) G.sicil = (G.sicil || 0) + res.sicil;
  G.vicdan = clamp(G.vicdan + res.reasons.filter(r => r.k === 'vicdan').reduce((a, b) => a + b.d, 0), 0, 100);
  await waitClick(d.querySelector('.btn')); await closeOv(d);
}

/* ---------- notebook, menu, how to play ---------- */
async function notesView() {
  const n = S ? S.notes : [];
  const d = overlay(`<div class="pad" role="dialog" aria-label="Notlar"><h3>Notların</h3>${n.length ? `<ol>${n.map(x => `<li>${x}</li>`).join('')}</ol>` : '<p class="empty">Henüz not almadın.</p>'}<button class="btn">Kapat</button></div>`);
  await waitClick(d.querySelector('.btn')); await closeOv(d);
}
async function howto(first) {
  const d = overlay(`<div class="howto" role="dialog" aria-label="Nasıl oynanır"><h3>${first ? 'Kürsü senin' : 'Nasıl oynanır?'}</h3><ul>${HOWTO.map(x => `<li>${x}</li>`).join('')}</ul><button class="btn">${first ? 'Başlayalım' : 'Kapat'}</button></div>`);
  await waitClick(d.querySelector('.btn')); await closeOv(d);
}
function statsHTML() {
  if (!G) return '';
  const st = [['Kademe', `${G.kademe}. kademe`], ['Haftalık maaş', TL(G.maas)], ['Sicil', `★ ${G.sicil}`], ['Kasa', TL(G.m.para)], ['Borç', G.borc ? TL(G.borc) : 'Yok'], ['Şüphe', `%${G.suphe || 0}`]];
  return `<div class="stats">${st.map(x => `<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>${G.frozen ? '<p class="st-w">Hakkında soruşturma var: terfi dosyan donduruldu.</p>' : ''}${G.icra ? '<p class="st-w">İcra uyarısı: kasa ekside.</p>' : ''}`;
}
function menuView() {
  const d = overlay(`<div class="menu" role="dialog" aria-label="Menü"><h3>Menü</h3>${statsHTML()}<div class="mrow"><button class="btn ghost" data-a="phone">${ICON.phone} Telefon</button><button class="btn ghost" data-a="board">${ICON.notes} Pano</button></div><div class="mrow"><button class="btn ghost" data-a="shop">${ICON.coin} Harcamalar</button><button class="btn ghost" data-a="mag">${ICON.star} Mağaza</button></div><button class="btn ghost" data-a="cal">${ICON.cal} Duruşma takvimi</button><div class="mrow"><button class="btn ghost" data-a="snd"></button><button class="btn ghost" data-a="spd"></button></div><div class="mrow"><button class="btn ghost" data-a="how">Rehber</button><button class="btn ghost" data-a="ach">${ICON.star} Başarımlar</button></div><button class="btn ghost" data-a="home">Ana menüye dön</button>${G && G.endless ? `<button class="btn ghost" data-a="retire">${G.retire ? 'Emeklilik dilekçesi verildi' : 'Emekli ol'}</button>` : ''}<button class="btn" data-a="x">Kapat</button></div>`);
  const upd = () => { d.querySelector('[data-a=snd]').innerHTML = (Sfx.muted ? ICON.mute : ICON.sound) + (Sfx.muted ? ' Ses kapalı' : ' Ses açık'); d.querySelector('[data-a=spd]').textContent = Settings.fast ? 'Yazı: hızlı' : 'Yazı: normal'; $$('.btn svg', d).forEach(s => { s.style.width = '20px'; s.style.height = '20px'; }); };
  upd();
  d.addEventListener('click', e => {
    e.stopPropagation(); const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a;
    if (a === 'snd') { Sfx.init(); const m = Sfx.toggle(); if (!m && Scene.mode === 'court') Sfx.ambient(true); if (m) Sfx.ambient(false); upd(); }
    else if (a === 'spd') { Settings.fast = !Settings.fast; store.set('hk_fast', Settings.fast); upd(); }
    else if (a === 'how') howto();
    else if (a === 'cal') calendarView();
    else if (a === 'ach') achView();
    else if (a === 'phone') phoneHub();
    else if (a === 'shop') { closeOv(d); shopView(); }
    else if (a === 'mag') { closeOv(d); magazaView(); }
    else if (a === 'board') boardView();
    else if (a === 'home') location.reload();
    else if (a === 'retire') { G.retire = !G.retire; toast(G.retire ? 'Bu akşam son mesain. Yarın emeklisin.' : 'Dilekçeni geri çektin.', 'scale', 'le'); closeOv(d); }
    else closeOv(d);
  });
}
async function disclaimer() {
  if (AUTO) return;
  const d = overlay(`<div class="discl" role="dialog" aria-label="Uyarı"><div class="discl-em">${sirkiyeEmblem()}</div><h3>Bu bir kurgudur</h3><p>Oyun, hayali bir ülke olan <b>Frigya Cumhuriyeti</b>'nde geçer.</p><p>Kişiler, kurumlar, şehirler, davalar ve olaylar tamamen hayal ürünüdür. Gerçek kişi, kurum ya da olaylarla hiçbir ilgisi yoktur; benzerlikler tesadüftür.</p><p class="discl-s">Oyundaki kanun maddeleri Frigya kanunlarıdır; hukuki bilgi ya da tavsiye değildir.</p><button class="btn">Anladım</button></div>`);
  await waitClick(d.querySelector('.btn')); await closeOv(d);
}
async function titleScreen() {
  $('#hud').classList.add('off'); tools(false);
  if (AUTO) return 'new';
  const has = !!(store.get(SAVE) || {}).m;
  if (has && store.get('hk_autocont')) { store.del('hk_autocont'); $('#hud').classList.remove('off'); return 'cont'; }
  const d = overlay(`<div class="ttl"><div class="ttl-bg">${titleSVG()}</div><div class="grain"></div>${langSwitch()}<div class="ttl-top"><h1 class="logo">HÜKÜM</h1><p class="ttl-sub">Delil mi, vicdan mı?</p></div><div class="ttl-act"><button class="btn" data-a="new">Kürsüye çık</button>${has ? '<button class="btn ghost" data-a="cont">Kaldığın yerden devam et</button>' : ''}<div class="ttl-row"><button class="btn ghost sm" data-a="how">Rehber</button><button class="btn ghost sm" data-a="ach">Başarımlar</button><button class="btn ghost sm" data-a="mag">Mağaza</button></div>${store.get('hk_best') ? `<p class="ttl-best">En uzun kariyer: ${store.get('hk_best')} gün</p>` : ''}<p class="ttl-foot">Kurgudur. Frigya hayali bir ülkedir; gerçek kişi ve kurumlarla ilgisi yoktur.</p></div></div>`, 'ov-title'); bindLang(d);
  for (;;) {
    const b = await waitPick(d, '[data-a]'); const a = b.dataset.a; Sfx.init();
    if (a === 'how') { await howto(); continue; }
    if (a === 'ach') { await achView(); continue; }
    if (a === 'mag') { await magazaView(); continue; }
    await closeOv(d); $('#hud').classList.remove('off');
    return a;
  }
}
async function endingScreen(E) {
  Sfx.ambient(false); Sfx.drone(false); Sfx.sting();
  checkAch(E);
  if (AUTO && location.hash.includes('endless') && E.cont && !G.endless) { Object.assign(G, { endless: 1, storyEnd: E.t, route: 'endless', finaleDone: 1, trialEnd: 0 }); G.caseIdx = Math.max(G.caseIdx, CASES.length); return career(); }
  if (G && G.day) store.set('hk_best', Math.max(store.get('hk_best') || 0, G.day));
  const snap = store.get(SAVE), revOK = !AUTO && snap && snap.m && !(snap.flags && snap.flags.revived) && ['iflas', 'bosev', 'surgun', 'linc', 'kelepce', 'itiraf'].some(k => ENDINGS[k] === E);
  store.del(SAVE); tools(false); chip('');
  const vd = G.vicdan >= 75 ? 'rahat' : G.vicdan >= 55 ? 'huzurlu sayılır' : G.vicdan >= 40 ? 'huzursuz' : 'ağır';
  const rev = G.history.map(h => `<div class="rev"><div class="rev-h"><span class="rev-t">${h.title}</span><span class="rev-v">${h.v}</span></div>${h.legal == null ? '' : `<span class="rev-l ${h.legal ? 'ok' : 'no'}">${h.legal ? 'Karar onandı' : 'Karar bozuldu'}</span>`}<div class="rev-g"><b>Gerçek</b> · ${h.truth}</div><div class="rev-e">${h.epi}</div></div>`).join('');
  const d = overlay(`<div class="end"><svg class="end-art" viewBox="0 0 240 112" aria-hidden="true"><path d="M120 18V100" stroke="#c9a45c" stroke-width="3"/><path d="M92 103H148" stroke="#c9a45c" stroke-width="5" stroke-linecap="round"/><circle cx="120" cy="15" r="4.5" fill="#f0d48e"/><g transform="rotate(${clamp((50 - G.vicdan) * .3, -14, 14)} 120 22)"><path d="M40 22H200" stroke="#ecca82" stroke-width="3.4" stroke-linecap="round"/><path d="M40 22L24 62M40 22L56 62M200 22L184 62M200 22L216 62" stroke="#a7813c" stroke-width="1.3"/><path d="M18 62H62Q60 76 40 76Q20 76 18 62ZM178 62H222Q220 76 200 76Q180 76 178 62Z" fill="#c9a45c"/></g></svg><div class="end-k">${E.k}</div><h2 class="end-t">${E.t}</h2><p class="end-x">${fmt(E.x)}</p>${E.x2 ? `<p class="end-x x2">${fmt(E.x2)}</p>` : ''}${G.day >= 5 && typeof kursuBack === 'function' ? kursuBack(E) : ''}<div class="end-m">${MKEYS.map(k => `<div><b>${G.m[k]}</b><span>${k === 'para' ? 'bin ₺' : MLABEL[k]}</span></div>`).join('')}<div class="vc"><b>${G.vicdan}</b><span>Vicdan</span></div></div><p class="end-x" style="font-size:15.5px">Gizli tuttuğun puan artık senin de önünde: vicdanın <b>${vd}</b>.</p><h3>Dosyalar ve gerçekler</h3>${rev || '<p class="end-x">Hiçbir davayı bitiremedin.</p>'}<button class="btn">Ana menüye dön</button>${E.cont && !G.endless && !AUTO ? '<button class="btn ghost cont-b">Kürsüde kal · kariyere devam</button><p class="rev-n">Hikâye bitti, kürsü bitmedi. Sınırsız günler, yeni davalar, terfiler.</p>' : ''}${revOK ? `<button class="btn ghost rev-b">${NATIVE ? 'Reklam izle, dünü geri al' : 'Dünü geri al'}</button><p class="rev-n">Bir oyunda bir kez. Dünün sonuna dönersin.</p>` : ''}</div>`, 'ov-end');
  const cb = d.querySelector('.cont-b');
  if (cb) cb.addEventListener('click', e => { e.stopPropagation(); Object.assign(G, { endless: 1, storyEnd: E.t, route: 'endless', finaleDone: 1, trialEnd: 0, carkTrial: G.carkTrial }); G.caseIdx = Math.max(G.caseIdx, CASES.length); save(); store.set('hk_autocont', 1); location.reload(); });
  const rb = d.querySelector('.rev-b');
  if (rb) rb.addEventListener('click', async e => { e.stopPropagation(); rb.disabled = true; rb.textContent = 'Bekleniyor…'; if (await rewardedAd()) { snap.flags = snap.flags || {}; snap.flags.revived = 1; store.set(SAVE, snap); store.set('hk_autocont', 1); location.reload(); } else { rb.textContent = 'Reklam şu an yüklenemedi'; } });
  $('#hud').classList.add('off');
  if (AUTO) { window.__done = { ending: E.t, m: G.m, x: { day: G.day, kademe: G.kademe, sicil: G.sicil, suphe: G.suphe, borc: G.borc, casino: G.casinoVisits, seri: G.seri }, v: G.vicdan, hist: G.history.map(h => h.id + ':' + h.v + ':' + h.legal) }; return new Promise(() => {}); }
  await waitClick(d.querySelector('.btn'));
  location.reload();
}
