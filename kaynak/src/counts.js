/* ---------- many crimes, many sentences: each count judged on its own, then added up ---------- */
function sentenceOf(o) { return o ? { y: o.y || 0, m: o.m || 0, agm: o.agm ? 1 : 0, mu: o.mu ? 1 : 0 } : null; }
function addSent(a, s, n) { a.y += (s.y || 0) * n; a.m += (s.m || 0) * n; a.agm += (s.agm || 0) * n; a.mu += (s.mu || 0) * n; return a; }
function sentStr(t, upper) {
  const y = t.y + Math.floor(t.m / 12), m = t.m % 12, parts = [];
  if (t.agm) parts.push(`${t.agm > 1 ? t.agm + ' kez ' : ''}ağırlaştırılmış müebbet`);
  if (t.mu) parts.push(`${t.mu > 1 ? t.mu + ' kez ' : ''}müebbet`);
  if (y || m) parts.push(`${y ? y.toLocaleString('tr-TR') + ' yıl' : ''}${y && m ? ' ' : ''}${m ? m + ' ay' : ''}`);
  const s = parts.join(' + ') || 'ceza yok';
  return upper ? s.toLocaleUpperCase('tr') : s;
}
function optSent(o) { if (!o) return ''; if (o.agm) return 'ağırlaştırılmış müebbet'; if (o.mu) return 'müebbet'; if (o.y || o.m) return `${o.y ? o.y + ' yıl' : ''}${o.y && o.m ? ' ' : ''}${o.m ? o.m + ' ay' : ''}`; return ''; }
function isConv(o) { return !!(o && (o.y || o.m || o.agm || o.mu || o.conv)); }
function evLabel(ev) { return ev >= 60 ? ['g', 'Delil güçlü'] : ev >= 45 ? ['y', 'Delil yetersiz'] : ['r', 'Delil zayıf']; }
const cntEv = (S, ct) => typeof ct.ev === 'function' ? ct.ev(S) : (ct.ev != null ? ct.ev : S.ev);
function countOk(S, ct, o) { if (ct.ok) return ct.ok(S, o.id); if (o.ok) return o.ok(S); const ev = cntEv(S, ct); return isConv(o) ? ev >= 60 : ev < 60; }

/* evaluate a whole counts verdict */
function countsJudge(S, cb, sel) {
  const out = { defs: {}, ok: 0, bad: 0, why: [], conv: 0, all: 0 };
  for (const b of cb) {
    const t = { y: 0, m: 0, agm: 0, mu: 0 }; let okN = 0, badN = 0;
    for (const ct of b.counts) {
      const o = ct.opts.find(x => x.id === sel[b.key][ct.id]), n = ct.n || 1, good = countOk(S, ct, o);
      if (isConv(o)) { addSent(t, o, n); out.conv++; }
      out.all++; if (good) { okN++; out.ok++; } else { badN++; out.bad++; out.why.push(`${(b.name || CH[b.key].name).replace(/^Av\. /, '')}: ${ct.t.toLocaleLowerCase('tr')}${ct.why ? ' (' + ct.why(S, o.id) + ')' : ''}`); }
    }
    out.defs[b.key] = { total: t, ok: okN, bad: badN, str: sentStr(t) }; if (t.y + t.m / 12 >= 1000 && G) G.flags.bin = 1;
  }
  out.legal = out.bad === 0; out.partial = out.bad > 0 && out.ok > 0;
  out.sicil = out.legal ? 2 : out.bad * 3 <= out.all ? 0 : -1;
  out.ist = { counts: 1, partial: out.partial, cls: out.legal ? 'ok' : 'mid', text: out.legal ? 'Karar kesinleşti. Her suç için hukuka uygun hüküm verdin.' : `Karar kesinleşti. Hukuki not (${out.bad}/${out.all} suç): ` + out.why.slice(0, 3).join('; ') + (out.why.length > 3 ? '…' : '') + '.' };
  out.legalWhy = out.why.slice(0, 3).join('; ');
  return out;
}

/* the screen: every defendant, every count */
async function countsVerdict(c) {
  Sfx.drone(true);
  const cb = c.cblocks(S), sel = {};
  cb.forEach(b => { sel[b.key] = {}; });
  const canDelay = c.celse2 && !S.second;
  const notes = S.notes.length ? `<ul>${S.notes.map(n => `<li>${ICON.notes}<span>${n}</span></li>`).join('')}</ul>` : '<p class="evt">Not almadın.</p>';
  const body = cb.map((b, bi) => `<div class="vb cb" data-b="${bi}"><div class="vb-h"><div class="vb-av">${portrait(CH[b.key].p, { expr: CH[b.key].expr, still: 1, sil: CH[b.key].sil })}</div><div><div class="vb-n">${b.name || CH[b.key].name}</div><div class="vb-r">${b.role || CH[b.key].role || ''}</div></div></div>${b.counts.map((ct, ci) => { const e = evLabel(cntEv(S, ct)); return `<div class="cn"><div class="cn-h"><b>${ci + 1}. ${ct.t}</b>${(ct.n || 1) > 1 ? `<span class="cn-x">× ${ct.n}</span>` : ''}<span class="cn-ev ${e[0]}">${e[1]}</span></div>${ct.law ? `<div class="cn-l">${ct.law}${(ct.n || 1) > 1 ? ` · ${ct.n} ayrı suç, her biri için ayrı ceza` : ''}</div>` : ''}<div class="cn-o">${ct.opts.map(o => `<button data-b="${bi}" data-c="${ct.id}" data-o="${o.id}"><b>${o.l}</b>${o.ad ? (o.s ? `<span>${o.s}</span>` : '') : optSent(o) ? `<span>${(ct.n || 1) > 1 ? ct.n + ' × ' : ''}${optSent(o)}</span>` : o.s ? `<span>${o.s}</span>` : ''}</button>`).join('')}</div></div>`; }).join('')}<div class="cb-t">Toplam: <b>—</b></div></div>`).join('');
  const d = overlay(`<div class="vd" role="dialog" aria-label="Hüküm"><h2 class="vd-h">Hüküm zamanı</h2><div class="vd-s">${c.title} · Esas no. ${c.no}</div><p class="cb-i">Her suç ayrı yargılanır, cezalar toplanır. Bir suçta yanlış hüküm, kararın o kısmını bozdurur.</p>${body}<div class="vs"><h4>Baskılar</h4>${pressureList()}</div><div class="vs"><h4>Notların</h4>${notes}</div>${canDelay ? `<button class="btn ghost dly">${ICON.hour} Ara karar: Duruşmayı ertele<small>${c.celse2.why}</small></button>` : ''}<button class="btn go" disabled style="opacity:.45">Hükmü yaz</button></div>`, 'ov-v');
  const go = d.querySelector('.go');
  const total = () => {
    let all = true;
    cb.forEach((b, bi) => {
      const t = { y: 0, m: 0, agm: 0, mu: 0 }; let done = true;
      b.counts.forEach(ct => { const id = sel[b.key][ct.id]; if (!id) { done = false; return; } const o = ct.opts.find(x => x.id === id); if (isConv(o)) addSent(t, o, ct.n || 1); });
      if (!done) all = false;
      d.querySelector(`.cb[data-b="${bi}"] .cb-t b`).textContent = done ? sentStr(t) : '—';
    });
    go.disabled = !all; go.style.opacity = all ? '' : '.45';
    return all;
  };
  const paras = () => cb.map(b => {
    if (b.counts.length === 1 && b.counts[0].opts[0].ad) { const o = b.counts[0].opts.find(x => x.id === sel[b.key][b.counts[0].id]); return o.decree; }
    const parts = b.counts.map((ct, ci) => { const o = ct.opts.find(x => x.id === sel[b.key][ct.id]), n = ct.n || 1; return `${ci + 1}- ${ct.t.toLocaleLowerCase('tr')} suçundan ${isConv(o) ? `${n > 1 ? n + ' KEZ ' : ''}${optSent(o).toLocaleUpperCase('tr')} ${o.agm || o.mu ? 'HAPİS CEZASI' : 'HAPİS CEZASI'} İLE CEZALANDIRILMASINA` : o.id === 'ber' || !isConv(o) ? (o.dtext || 'BERAATİNE') : ''}`; });
    const t = addSent({ y: 0, m: 0, agm: 0, mu: 0 }, { y: 0 }, 1); b.counts.forEach(ct => { const o = ct.opts.find(x => x.id === sel[b.key][ct.id]); if (isConv(o)) addSent(t, o, ct.n || 1); });
    return `${b.name ? b.name + ' hakkında' : `Sanık ${CH[b.key].name}'in`}; ${parts.join('; ')}.${isConv({ y: t.y, m: t.m, agm: t.agm, mu: t.mu }) ? ` Toplam: ${sentStr(t, true)}.` : ''}`;
  });
  const out = await new Promise(res => {
    let busy = false;
    const tryDecree = async () => { if (busy || !total()) return; busy = true; const ok = await decreeParas(c, paras()); busy = false; if (ok) res(JSON.parse(JSON.stringify(sel))); };
    d.addEventListener('click', e => {
      e.stopPropagation();
      const b = e.target.closest('.cn-o button');
      if (b) { Sfx.click(); const bi = +b.dataset.b, key = cb[bi].key; sel[key][b.dataset.c] = b.dataset.o; $$(`.cn-o button[data-b="${bi}"][data-c="${b.dataset.c}"]`, d).forEach(x => x.classList.toggle('on', x === b)); total(); }
      if (e.target.closest('.dly')) { res('ERTELE'); }
      if (e.target.closest('.go')) tryDecree();
    });
    if (AUTO) { if (canDelay && Math.random() < .35) return res('ERTELE'); cb.forEach(b => b.counts.forEach(ct => { sel[b.key][ct.id] = ct.opts[Math.floor(Math.random() * ct.opts.length)].id; })); tryDecree(); }
  });
  Sfx.drone(false);
  await closeOv(d);
  if (out !== 'ERTELE') await readVerdict(c, cb, out);
  return out;
}

/* reading the verdict aloud: the room goes dark, count by count */
async function readVerdict(c, cb, sel) {
  const lines = [];
  cb.forEach(b => {
    lines.push({ h: b.name || CH[b.key].name, who: b.key, g: !!b.name });
    const t = { y: 0, m: 0, agm: 0, mu: 0 };
    b.counts.forEach(ct => { const o = ct.opts.find(x => x.id === sel[b.key][ct.id]), n = ct.n || 1; if (isConv(o)) addSent(t, o, n); lines.push({ t: o.ad ? o.l : ct.t, v: isConv(o) ? (optSent(o) ? `${n > 1 ? n + ' kez ' : ''}${optSent(o)}` : o.l) : (o.rtext || 'Beraat'), conv: isConv(o) }); });
    lines.push({ tot: sentStr(t), conv: isConv(t) || t.y || t.m });
  });
  const d = overlay(`<div class="rv" role="dialog" aria-label="Karar okunuyor"><div class="rv-k">Karar okunuyor</div><div class="rv-l"></div><div class="tapc">Devam etmek için dokun</div></div>`, 'ov-read');
  const L = d.querySelector('.rv-l'); let skip = false;
  d.addEventListener('click', () => { skip = true; });
  Sfx.drone(true);
  for (const x of lines) {
    let el2;
    if (x.h) { el2 = el('div', 'rv-h', `<i>${portrait(CH[x.who].p, { expr: 'stern', still: 1, sil: CH[x.who].sil })}</i><b></b>`); el2.querySelector('b').textContent = (x.g ? '' : 'Sanık ') + x.h; }
    else if (x.tot) el2 = el('div', 'rv-tot ' + (x.conv ? '' : 'z'), `<span>Toplam</span><b>${x.tot}</b>`);
    else el2 = el('div', 'rv-r ' + (x.conv ? 'rc' : 'rb'), `<span>${x.t}</span><b>${x.v}</b>`);
    L.appendChild(el2); L.scrollTop = L.scrollHeight;
    if (x.tot) { Sfx.stamp(); shake(); } else if (!x.h) { if (x.conv) Sfx.stamp(); else Sfx.paper(); }
    if (!AUTO && !skip) await sleep(x.h ? 700 : x.tot ? 1300 : 850);
  }
  Sfx.drone(false); Sfx.murmur();
  await waitClick(d); await closeOv(d);
}

/* one screen for every file with more than one defendant: per-defendant choices are shown on the count-by-count screen */
function decreeSent(d) {
  d = String(d || ''); const o = {};
  if (/AĞIRLAŞTIRILMIŞ MÜEBBET/i.test(d)) o.agm = 1; else if (/MÜEBBET/i.test(d)) o.mu = 1;
  else { const m = d.match(/(\d+)(?:'\S+)?\s*(?:YIL|yıl)(?:\s*(\d+)(?:'\S+)?\s*(?:AY|ay))?|(\d+)(?:'\S+)?\s*(?:AY|ay)/); if (m) { if (m[1]) { o.y = +m[1]; o.m = +(m[2] || 0); } else o.m = +m[3]; } }
  return o;
}
function blocksAsCounts(c) {
  return Object.assign(Object.create(c), { cblocks: S => c.blocks(S).map(b => ({ key: b.key, name: b.name, role: b.role, counts: [{ id: 'v', t: 'Hüküm', law: b.law || c.crime, ev: S2 => b.evf ? b.evf(S2) : b.evKey === 'b' ? S2.ev2 : S2.ev, opts: b.opts.map(o => Object.assign({ id: o.id, l: o.label, s: o.sub, decree: o.decree, rtext: o.label, ad: 1, conv: !/^(ber|cekil)/.test(o.id) }, /^(ber|cekil)/.test(o.id) ? {} : decreeSent(o.decree))) }] })) });
}
