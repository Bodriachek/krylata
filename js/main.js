(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement; root.classList.add('js');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const tg = t => `https://t.me/${TG}?text=${encodeURIComponent(t)}`;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const step = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };

/* Двері: гортання збільшує шпарину, доки не опинишся всередині */
const door = $('.door'), din = $('.door-in'), top = $('#top');
let tick = 0;
function scene() {
  tick = 0;
  const run = door.offsetHeight - innerHeight, p = clamp(scrollY / run), q = calm.matches ? (p > .3 ? 1 : 0) : p;
  const s = din.style, z = Math.pow(13, step(q, 0, .74));
  s.setProperty('--z', calm.matches ? 1 : z.toFixed(3));
  s.setProperty('--ps', (.52 + .48 * step(q, .05, .8)).toFixed(3));
  s.setProperty('--po', (1 - step(q, .5, .72)).toFixed(3));
  s.setProperty('--to', (1 - step(q, .02, .22)).toFixed(3));
  const n = step(q, .68, .88); s.setProperty('--no', n.toFixed(3));
  s.setProperty('--nv', n > .02 ? 'visible' : 'hidden'); s.setProperty('--kv', q > .5 ? 'hidden' : 'visible');
  top.classList.toggle('on', p > .66);
}
const ask = () => { tick ||= requestAnimationFrame(scene); };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); calm.addEventListener('change', ask); scene();
$('#key').onclick = () => scrollTo({ top: (door.offsetHeight - innerHeight) * .95, behavior: calm.matches ? 'auto' : 'smooth' });

/* Поява під час гортання */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.rv').forEach(e => io.observe(e));

/* Матове скло */
const glass = $('#glass'), gi = $('input', glass);
gi.oninput = () => glass.style.setProperty('--g', gi.value + '%');

/* Підписи й перегляд зблизька */
$$('[data-cap]').forEach(c => c.textContent = WORKS[c.dataset.cap] || '');
const box = $('#box'), bi = $('img', box), bc = $('figcaption', box), pics = $$('[data-w]'); let at = 0;
const show = i => { at = (i + pics.length) % pics.length; const b = pics[at], id = b.dataset.w; bi.src = `img/${id}.webp`; bi.alt = $('img', b).alt; bc.textContent = WORKS[id]; };
pics.forEach((b, i) => { b.setAttribute('aria-label', 'Роздивитися: ' + WORKS[b.dataset.w]); b.onclick = () => { show(i); box.showModal(); }; });
$('.x', box).onclick = () => box.close(); $('.pv', box).onclick = () => show(at - 1); $('.nx', box).onclick = () => show(at + 1);
box.onclick = e => { if (e.target === box || e.target.tagName === 'FIGURE') box.close(); };
box.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };

/* Аркуш / у домі */
const turn = $('#turn'), tb = $$('.seg button', turn);
tb.forEach((b, i) => b.onclick = () => { turn.classList.toggle('home', !!i); tb.forEach((x, k) => x.setAttribute('aria-pressed', k === i)); $('.pic', turn).tabIndex = i ? -1 : 0; $('.room', turn).tabIndex = i ? 0 : -1; });

/* Музика: сім історій на орбіті, вузли наповнюються, як місяць */
const sv = $('#s-v'), moons = $('#moons'), sp = $('#s-play'); let cur = 0, ac, an, fq;
STORIES.forEach((s, i) => {
  const a = (i / STORIES.length) * 2 * Math.PI - Math.PI / 2, x = Math.cos(a), y = Math.sin(a), b = document.createElement('button');
  b.style.setProperty('--x', x.toFixed(4)); b.style.setProperty('--y', y.toFixed(4));
  b.className = Math.abs(x) < .2 ? (y < 0 ? 'o-t' : 'o-b') : x > 0 ? 'o-r' : 'o-l';
  b.innerHTML = '<i></i><b></b>'; $('b', b).textContent = s.t; b.setAttribute('aria-label', 'Історія: ' + s.t);
  b.onclick = () => { pick(i); play(); }; moons.append(b);
});
const mb = $$('button', moons);
function pick(i) {
  cur = (i + STORIES.length) % STORIES.length; const s = STORIES[cur];
  sv.poster = `img/v-${s.id}.webp`; sv.src = `video/${s.id}.mp4`; sv.setAttribute('aria-label', 'Відеоісторія портрета: ' + s.t);
  $('#s-n').textContent = cur + 1; $('#s-t').textContent = s.t;
  mb.forEach((b, k) => { b.setAttribute('aria-current', k === cur); b.firstChild.style.setProperty('--f', '0%'); });
}
function audio() {
  if (ac) { ac.resume(); return; }
  try { ac = new (window.AudioContext || window.webkitAudioContext)(); an = ac.createAnalyser(); an.fftSize = 128; an.smoothingTimeConstant = .86; fq = new Uint8Array(an.frequencyBinCount); ac.createMediaElementSource(sv).connect(an); an.connect(ac.destination); ac.resume(); } catch (e) { an = null; }
}
function play() { audio(); sv.play().catch(() => {}); }
const label = () => sp.textContent = sv.paused ? (sv.currentTime ? 'Продовжити' : 'Увімкнути зі звуком') : 'Зупинити';
sp.onclick = sv.onclick = () => sv.paused ? play() : sv.pause();
$('#s-prev').onclick = () => { const p = !sv.paused; pick(cur - 1); p ? play() : label(); };
$('#s-next').onclick = () => { const p = !sv.paused; pick(cur + 1); p ? play() : label(); };
sv.onplay = () => { label(); rings(); }; sv.onpause = label;
sv.ontimeupdate = () => mb[cur].firstChild.style.setProperty('--f', (sv.currentTime / (sv.duration || 1) * 100).toFixed(1) + '%');
sv.onended = () => { pick(cur + 1); play(); };
const rc = $('#rings'), rx = rc.getContext('2d'); let ra = 0;
function rings() {
  cancelAnimationFrame(ra);
  const w = rc.width = rc.clientWidth * Math.min(devicePixelRatio, 2); rc.height = w;
  const lv = [0, 0, 0];
  const f = () => {
    if (an) an.getByteFrequencyData(fq);
    rx.clearRect(0, 0, w, w); let live = !sv.paused;
    for (let k = 0; k < 3; k++) {
      let v = 0; if (an && !sv.paused) { for (let j = k * 7 + 1; j < k * 7 + 8; j++) v += fq[j]; v /= 7 * 255; }
      lv[k] += (v - lv[k]) * .16; if (lv[k] > .01) live = true;
      rx.beginPath(); const n = 160, R = w * (.30 + k * .045), t = calm.matches ? 0 : performance.now() / 2600;
      for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI, d = fq && !calm.matches ? fq[2 + Math.round(Math.abs(Math.sin(a * 1.5 + k)) * 26)] / 255 : 0, r = R + w * .05 * lv[k] * (.6 + d * 1.4 * Math.sin(a * (5 + k) + t * (k + 1))); rx[i ? 'lineTo' : 'moveTo'](w / 2 + r * Math.cos(a), w / 2 + r * Math.sin(a)); }
      rx.strokeStyle = `rgba(232,214,188,${.08 + lv[k] * .75})`; rx.lineWidth = w / 640 * (1 + lv[k]); rx.stroke();
    }
    if (live) ra = requestAnimationFrame(f);
  }; f();
}
pick(0); rings();
new IntersectionObserver(([e]) => { if (!e.isIntersecting) sv.pause(); }).observe($('#orbit'));

/* Майстерня: німе відео грає, поки його видно */
const nv = $('#n-v'); new IntersectionObserver(([e]) => { e.isIntersecting && !calm.matches ? nv.play().catch(() => {}) : nv.pause(); }, { threshold: .1 }).observe(nv);
if (calm.matches) nv.controls = true;

/* Сюжети */
const cv = $('#cv'), st = { main: 'lev', bg: 'nich', add: new Set() };
const chips = (k, on) => MIX[k].forEach(o => { const b = document.createElement('button'); b.type = 'button'; b.textContent = o.t; b.dataset.id = o.id; b.onclick = () => { on(o.id); mix(); }; $('#mx-' + k).append(b); });
chips('main', id => st.main = id); chips('bg', id => st.bg = id); chips('add', id => st.add.has(id) ? st.add.delete(id) : st.add.add(id));
function mix() {
  cv.dataset.main = st.main; cv.dataset.bg = st.bg; MIX.add.forEach(a => cv.classList.toggle('add-' + a.id, st.add.has(a.id)));
  for (const k of ['main', 'bg', 'add']) $$('#mx-' + k + ' button').forEach(b => b.setAttribute('aria-pressed', k === 'add' ? st.add.has(b.dataset.id) : st[k] === b.dataset.id));
  const m = MIX.main.find(o => o.id === st.main).say, a = MIX.add.filter(o => st.add.has(o.id)).map(o => o.say), g = MIX.bg.find(o => o.id === st.bg).say;
  const c = [m, ...a].join(', ') + '; ' + g;
  $('#mix-cap').textContent = c[0].toUpperCase() + c.slice(1);
  $('#mix-go').href = tg(`Вітаю! Хочу інтер’єрну картину вугіллям. Мій задум: ${c}. Що порадите?`);
}
mix();

/* Умови */
let sz = PRICE.sizes[1], ppl = 1; const sizes = $('#sizes'), col = $('#col');
PRICE.sizes.forEach(s => {
  const b = document.createElement('button'); b.setAttribute('role', 'radio'); b.style.cssText = `--w:${s.w};--h:${s.h}`;
  b.innerHTML = `<span class="sh"></span><b>${s.id}</b><small>${s.w} × ${s.h} см</small><span class="e">${s.eur} €</span><small>${s.note}</small>`;
  b.onclick = () => { sz = s; sum(); }; sizes.append(b);
});
sizes.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = PRICE.sizes.length; sz = PRICE.sizes[(PRICE.sizes.indexOf(sz) + d + n) % n]; sum(); sizes.children[PRICE.sizes.indexOf(sz)].focus(); };
function sum() {
  [...sizes.children].forEach((b, i) => { const on = PRICE.sizes[i] === sz; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
  const e = sz.eur + (ppl - 1) * PRICE.person + (col.checked ? PRICE.color : 0), w = ppl === 1 ? 'людина' : ppl < 5 ? 'людини' : 'людей';
  $('#pn').textContent = ppl; $('#p-').disabled = ppl === 1; $('#sum').textContent = e + ' €';
  $('#sum-t').textContent = `${sz.id}, ${ppl} ${w}` + (col.checked ? ', з кольором' : '');
  $('#go').href = tg(`Вітаю, Ангеліно! Хочу портрет вугіллям: формат ${sz.id} (${sz.w} × ${sz.h} см), ${ppl} ${w}${col.checked ? ', з кольоровим елементом' : ''}. На сайті вийшло ${e} €. Що потрібно, щоб почати?`);
}
document.getElementById('p-').onclick = () => { ppl = Math.max(1, ppl - 1); sum(); }; document.getElementById('p+').onclick = () => { ppl = Math.min(10, ppl + 1); sum(); };
col.onchange = sum; sum();
})();
