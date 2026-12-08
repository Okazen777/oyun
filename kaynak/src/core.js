"use strict";
/* ---------- core helpers ---------- */
const AUTO = /auto/.test(location.hash);
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(Math.random() * a.length)];
const sleep = ms => new Promise(r => setTimeout(r, AUTO ? 0 : ms));
const frame = () => new Promise(r => requestAnimationFrame(() => r()));
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function seeded(s) { s = Math.abs(Math.floor(s)) % 2147483646 + 1; return () => { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
const store = {
  get(k) { try { const v = localStorage.getItem(k); return v == null ? null : JSON.parse(v); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const Settings = { fast: store.get('hk_fast') !== false };
const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
/* hearing days: two per week, Tuesdays and Thursdays, from 15 December 2026 */
function dayDate(n) { const i = Math.max(0, (n || 1) - 1), d = new Date(2026, 11, 14 + 7 * Math.floor(i / 5) + (i % 5)); return { d, s: `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`, day: DAYS[d.getDay()], week: Math.floor(i / 5) + 1 }; }
function nextDate(n) { const a = dayDate(n), d = new Date(a.d); d.setDate(d.getDate() + (d.getDay() === 5 ? 3 : 1)); return { d, s: `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`, day: DAYS[d.getDay()] }; }
const isPay = d => d % 5 === 0, isMapNight = d => d === 1 || d % 5 === 3 || d % 5 === 0;
const TL = n => `${n < 0 ? '−' : ''}${Math.abs(Math.round(n)).toLocaleString('tr-TR')} bin ₺`;
const CITY = 'Boğazkent';

/* ---------- sound: everything synthesized, nothing to download ---------- */
const Sfx = (() => {
  let ctx = null, master = null, nb = null, amb = null, drn = null, lastTick = 0;
  let muted = store.get('hk_mute') === true;
  function init() {
    if (AUTO) return;
    try {
      if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ctx = new AC(); master = ctx.createGain(); master.gain.value = muted ? 0 : .85; master.connect(ctx.destination); }
      if (ctx.state === 'suspended') ctx.resume();
    } catch (e) { ctx = null; }
  }
  const ok = () => ctx && !muted && ctx.state === 'running';
  function noise() { if (nb) return nb; const len = ctx.sampleRate * 2; nb = ctx.createBuffer(1, len, ctx.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; return nb; }
  function hiss({ t = 0, dur = .2, type = 'bandpass', f = 1000, f2 = 0, q = 1, vol = .3 }) {
    const now = ctx.currentTime + t, s = ctx.createBufferSource(); s.buffer = noise();
    const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, now); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, now + dur); fl.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(.0001, now); g.gain.exponentialRampToValueAtTime(vol, now + .012); g.gain.exponentialRampToValueAtTime(.0001, now + dur);
    s.connect(fl); fl.connect(g); g.connect(master); s.start(now, Math.random()); s.stop(now + dur + .05);
  }
  function tone({ t = 0, f = 440, f2 = 0, dur = .2, type = 'sine', vol = .2, a = .006 }) {
    const now = ctx.currentTime + t, o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, now); if (f2) o.frequency.exponentialRampToValueAtTime(f2, now + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(.0001, now); g.gain.exponentialRampToValueAtTime(vol, now + a); g.gain.exponentialRampToValueAtTime(.0001, now + dur);
    o.connect(g); g.connect(master); o.start(now); o.stop(now + dur + .05);
  }
  return {
    init,
    get muted() { return muted; },
    toggle() { muted = !muted; store.set('hk_mute', muted); if (master) master.gain.value = muted ? 0 : .85; return muted; },
    tick() { if (!ok()) return; const n = performance.now(); if (n - lastTick < 55) return; lastTick = n; tone({ f: 1700 + Math.random() * 600, dur: .016, type: 'square', vol: .01 }); },
    click() { if (!ok()) return; tone({ f: 880, f2: 520, dur: .06, type: 'triangle', vol: .07 }); },
    paper() { if (!ok()) return; hiss({ dur: .3, f: 2400, f2: 5200, q: .6, vol: .12 }); hiss({ t: .09, dur: .22, f: 1800, f2: 900, q: .8, vol: .08 }); },
    stamp() { if (!ok()) return; tone({ f: 120, f2: 36, dur: .5, vol: .75 }); hiss({ dur: .16, type: 'lowpass', f: 900, vol: .55 }); hiss({ t: .004, dur: .05, f: 3200, q: 2, vol: .22 }); },
    buzz() { try { if (!AUTO && navigator.vibrate) navigator.vibrate([170, 90, 170]); } catch (e) {} if (!ok()) return; for (const t of [0, .27]) { tone({ t, f: 148, dur: .18, type: 'sawtooth', vol: .06 }); tone({ t, f: 153, dur: .18, type: 'square', vol: .025 }); } },
    coin() { if (!ok()) return; tone({ f: 1320, dur: .25, vol: .1 }); tone({ t: .08, f: 1760, dur: .4, vol: .1 }); },
    whoosh() { if (!ok()) return; hiss({ dur: .55, f: 280, f2: 2600, q: .7, vol: .14 }); },
    sting() { if (!ok()) return; [110, 130.8, 155.6].forEach((f, i) => { tone({ t: i * .03, f, dur: 1.8, type: 'triangle', vol: .07, a: .03 }); tone({ t: i * .03, f: f * 2, dur: 1.3, vol: .025, a: .03 }); }); tone({ f: 55, dur: 1.6, vol: .2, a: .01 }); },
    murmur() { if (!ok()) return; for (let i = 0; i < 7; i++) hiss({ t: i * .22, dur: .9, f: 360 + Math.random() * 320, q: 1.3, vol: .045 + Math.random() * .04 }); },
    heart() { if (!ok()) return; tone({ f: 72, f2: 40, dur: .18, vol: .42 }); tone({ t: .23, f: 64, f2: 36, dur: .2, vol: .3 }); },
    static() { if (!ok()) return; hiss({ dur: .9, f: 3000, q: .4, vol: .06 }); },
    ambient(on) {
      if (!ctx) return;
      if (on && !amb && !muted) {
        const len = ctx.sampleRate * 4, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0); let last = 0;
        for (let i = 0; i < len; i++) { last = (last + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.4; }
        const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 480;
        const g = ctx.createGain(); g.gain.setValueAtTime(0, ctx.currentTime); g.gain.linearRampToValueAtTime(.05, ctx.currentTime + 2.5);
        s.connect(f); f.connect(g); g.connect(master); s.start(); amb = { s, g };
      } else if (!on && amb) { const a = amb; amb = null; a.g.gain.linearRampToValueAtTime(0, ctx.currentTime + 1); setTimeout(() => { try { a.s.stop(); } catch (e) {} }, 1200); }
    },
    drone(on) {
      if (!ctx) return;
      if (on && !drn && !muted) {
        const g = ctx.createGain(); g.gain.setValueAtTime(0, ctx.currentTime); g.gain.linearRampToValueAtTime(.05, ctx.currentTime + 2.5);
        const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 260; f.connect(g); g.connect(master);
        const os = [55, 55.4, 82.4].map(fr => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fr; o.connect(f); o.start(); return o; });
        const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = .12; lg.gain.value = 90; l.connect(lg); lg.connect(f.frequency); l.start();
        drn = { g, os: os.concat([l]) };
      } else if (!on && drn) { const d = drn; drn = null; d.g.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2); setTimeout(() => d.os.forEach(o => { try { o.stop(); } catch (e) {} }), 1400); }
    }
  };
})();

/* ---------- light dust floating in the window beams ---------- */
const Dust = (() => {
  let cv, cx, W = 1, H = 1, dpr = 1, P = [], B = [], on = false, last = 0;
  function size() { const r = cv.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(1, r.width * dpr); H = Math.max(1, r.height * dpr); cv.width = W; cv.height = H; cx.fillStyle = '#ffe1ad'; }
  function make() { return { x: Math.random() * W, y: Math.random() * H, r: (.5 + Math.random() * 1.5) * dpr, vx: (.04 + Math.random() * .13) * dpr, vy: (Math.random() - .5) * .08 * dpr, a: .12 + Math.random() * .45, p: Math.random() * 6.28 }; }
  function loop(t) {
    if (!on) return; requestAnimationFrame(loop);
    if (document.hidden || t - last < 34) return; last = t;
    cx.clearRect(0, 0, W, H);
    for (const q of P) {
      q.x += q.vx; q.y += q.vy + Math.sin(t / 1300 + q.p) * .06 * dpr;
      if (q.x > W + 4) q.x = -4; if (q.y > H + 4) q.y = -4; if (q.y < -4) q.y = H + 4;
      const band = 1 - Math.min(1, Math.abs(q.x / W - q.y / H * .55 - .2) * 2.4);
      const al = q.a * (.3 + .7 * Math.max(0, band)) * (.6 + .4 * Math.sin(t / 900 + q.p));
      if (al < .02) continue;
      cx.globalAlpha = al; cx.beginPath(); cx.arc(q.x, q.y, q.r, 0, 6.2832); cx.fill();
    }
    for (let i = B.length - 1; i >= 0; i--) {
      const b = B[i]; b.x += b.vx; b.y += b.vy; b.vy += .06 * dpr; b.vx *= .97; b.life -= 1;
      if (b.life <= 0) { B.splice(i, 1); continue; }
      cx.globalAlpha = Math.min(1, b.life / 30) * .7; cx.beginPath(); cx.arc(b.x, b.y, b.r, 0, 6.2832); cx.fill();
    }
  }
  return { burst() { if (!on) return; for (let i = 0; i < 34; i++) { const a = Math.PI + Math.random() * Math.PI, sp = (1 + Math.random() * 3.2) * dpr; B.push({ x: W * .5 + (Math.random() - .5) * 40 * dpr, y: H * .9, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 1.3, r: (.8 + Math.random() * 1.8) * dpr, life: 40 + Math.random() * 40 }); } }, init() { cv = $('#dust'); if (!cv || AUTO) return; cx = cv.getContext('2d'); size(); P = Array.from({ length: 44 }, make); on = true; requestAnimationFrame(loop); const ro = new ResizeObserver(() => { size(); P.forEach(q => { q.x = Math.random() * W; q.y = Math.random() * H; }); }); ro.observe(cv); } };
})();

function makeGrain() {
  if (AUTO) return;
  try {
    const c = document.createElement('canvas'); c.width = c.height = 150; const x = c.getContext('2d'), d = x.createImageData(150, 150);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255 | 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); document.documentElement.style.setProperty('--grain', `url(${c.toDataURL()})`);
  } catch (e) {}
}

/* ---------- tablets: scale the phone layout up, or split it in landscape ---------- */
function fitLayout() {
  const w = innerWidth, h = innerHeight, r = document.documentElement;
  let z = 1, mode = 'phone';
  if (w >= 900 && w > h * 1.15 && h >= 560) { mode = 'tab-l'; z = Math.min(1.6, Math.max(1, h / 700)); }
  else if (w >= 680 && h >= 860) { mode = 'tab-p'; z = Math.min(1.9, Math.max(1, h / 860)); }
  r.classList.remove('tab-l', 'tab-p'); if (mode !== 'phone') r.classList.add(mode);
  r.style.zoom = z === 1 ? '' : String(Math.round(z * 100) / 100);
}
fitLayout(); addEventListener('resize', fitLayout); addEventListener('orientationchange', () => setTimeout(fitLayout, 120));
