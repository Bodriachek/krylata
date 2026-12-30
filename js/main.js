(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)'), wide = matchMedia('(min-width: 821px)');
const tg = t => `https://t.me/${TG}?text=${encodeURIComponent(t)}`;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const step = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };

/* Гортання: паралакс, прогулянка галереєю, шпарина, лінії */
const hero = $('.hero'), walk = $('.walk'), track = $('#track'), peek = $('.peek'), pk = $('.pk'), pg = $('#pg'), plate = $('.plate'), gift = $('.gift');
let tick = 0, run = 0;
function measure() {
  if (wide.matches) { run = Math.max(0, track.scrollWidth - innerWidth); walk.style.height = run + innerHeight + 'px'; }
  else { run = 0; walk.style.height = ''; track.style.transform = ''; }
  scene();
}
function scene() {
  tick = 0; const H = innerHeight;
  if (scrollY < H * 1.2 && !calm.matches) hero.style.setProperty('--sy', (scrollY / H).toFixed(3));
  if (run) { const p = clamp(-walk.getBoundingClientRect().top / run); track.style.transform = `translate3d(${(-p * run).toFixed(1)}px,0,0)`; walk.style.setProperty('--p', p.toFixed(4)); }
  const r = peek.getBoundingClientRect();
  if (r.top < H && r.bottom > 0) {
    let q = clamp(-r.top / (r.height - H)); if (calm.matches) q = q > .25 ? 1 : 0;
    const s = 1.85 * Math.pow(15, step(q, .04, .7)); pg.setAttribute('transform', `translate(0 -20) scale(${s.toFixed(3)}) translate(0 20)`);
    plate.style.visibility = q > .72 ? 'hidden' : ''; pk.style.setProperty('--k', step(q, .5, .8).toFixed(3)); pk.style.setProperty('--ho', (1 - step(q, .02, .16)).toFixed(3));
  }
  const g = gift.getBoundingClientRect();
  if (g.top < H && g.bottom > 0) { const p = clamp((H - g.top) / (g.height + H * .2)); gift.style.setProperty('--d', step(p, .15, .95).toFixed(3)); if (!calm.matches) gift.style.setProperty('--gx', (.5 - p).toFixed(3)); }
}
const ask = () => { tick ||= requestAnimationFrame(scene); };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', measure); addEventListener('load', measure); measure();
track.addEventListener('focusin', e => { if (!run) return; $('.stick').scrollLeft = 0; if (!e.target.matches(':focus-visible')) return; const b = e.target.getBoundingClientRect(), x = b.left - track.getBoundingClientRect().left + b.width / 2 - innerWidth / 2; scrollTo({ top: walk.offsetTop + clamp(x, 0, run), behavior: 'auto' }); });

/* Матове скло йде за вказівником */
const lk = $('#glass'), gi = $('input', lk); let gx = 50, gt = 50, ga = 0;
const glide = () => { gx += (gt - gx) * .12; lk.style.setProperty('--g', gx.toFixed(2) + '%'); ga = Math.abs(gt - gx) > .05 ? requestAnimationFrame(glide) : 0; };
const to = v => { gt = clamp(v, 12, 88); ga ||= requestAnimationFrame(glide); };
gi.oninput = () => to(+gi.value);
lk.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') to(e.clientX / innerWidth * 100); });

/* Підписи й перегляд зблизька */
$$('[data-cap]').forEach(c => c.textContent = WORKS[c.dataset.cap] || '');
const box = $('#box'), bi = $('img', box), bc = $('figcaption', box), pics = $$('[data-w]'); let at = 0;
const show = i => { at = (i + pics.length) % pics.length; const b = pics[at], id = b.dataset.w; bi.src = `img/${id}.webp`; bi.alt = $('img', b).alt; bc.textContent = WORKS[id]; };
pics.forEach((b, i) => { b.setAttribute('aria-label', 'Роздивитися: ' + WORKS[b.dataset.w]); b.onclick = () => { show(i); box.showModal(); }; });
$('.x', box).onclick = () => box.close(); $('.pv', box).onclick = () => show(at - 1); $('.nx', box).onclick = () => show(at + 1);
box.onclick = e => { if (e.target === box || e.target.tagName === 'FIGURE') box.close(); };
box.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };

/* Музика: одна лінія, яку веде звук */
const sv = $('#s-v'), mv = $('.m-v'), sp = $('#s-play'), names = $('#names'), music = $('.music'); let cur = 0, ac, an, td;
STORIES.forEach((s, i) => { const l = document.createElement('li'), b = document.createElement('button'); b.textContent = s.t; b.onclick = () => { pick(i); play(); }; l.append(b); names.append(l); });
const nb = $$('button', names);
function pick(i) { cur = (i + STORIES.length) % STORIES.length; const s = STORIES[cur]; sv.poster = `img/v-${s.id}.webp`; sv.src = `video/${s.id}.mp4`; sv.setAttribute('aria-label', 'Відеоісторія портрета: ' + s.t); nb.forEach((b, k) => b.setAttribute('aria-current', k === cur)); }
function play() {
  if (!ac) try { ac = new (window.AudioContext || window.webkitAudioContext)(); an = ac.createAnalyser(); an.fftSize = 1024; an.smoothingTimeConstant = .8; td = new Uint8Array(an.fftSize); ac.createMediaElementSource(sv).connect(an); an.connect(ac.destination); } catch (e) { an = null; }
  ac && ac.resume(); sv.play().catch(() => {});
}
sp.onclick = sv.onclick = () => sv.paused ? play() : sv.pause();
sv.onplay = sv.onpause = () => { mv.classList.toggle('on', !sv.paused); $('span', sp).textContent = sv.paused ? 'зі звуком' : 'пауза'; sp.setAttribute('aria-label', sv.paused ? 'Увімкнути зі звуком' : 'Зупинити'); };
sv.onended = () => { pick(cur + 1); play(); };
pick(0);
const wc = $('#wave'), wx = wc.getContext('2d'); let wa = 0, amp = 0;
function wave(t) {
  wa = 0; const d = Math.min(devicePixelRatio, 2), w = music.clientWidth, h = music.clientHeight;
  if (wc.width !== Math.round(w * d) || wc.height !== Math.round(h * d)) { wc.width = Math.round(w * d); wc.height = Math.round(h * d); }
  wx.setTransform(d, 0, 0, d, 0, 0); wx.clearRect(0, 0, w, h);
  let e = 0; if (an && !sv.paused) { an.getByteTimeDomainData(td); for (let i = 0; i < td.length; i += 4) e += Math.abs(td[i] - 128); e = e / (td.length / 4) / 40; }
  amp += (clamp(e, 0, 1.4) - amp) * .12;
  const v = mv.getBoundingClientRect(), y0 = v.top - music.getBoundingClientRect().top, T = t / 1000;
  for (let k = 0; k < 3; k++) {
    wx.beginPath();
    for (let x = -4; x <= w + 4; x += 4) {
      const u = x / w, env = Math.sin(Math.PI * clamp(u)) ** 1.4, s = an && !sv.paused ? (td[Math.floor(u * 500) + 200 & 1023] - 128) / 128 : 0;
      const y = y0 + v.height * (wide.matches ? .8 - .62 * step(u, .1, .9) : .5) + (Math.sin(u * 7 + T * .5 + k * .5) * 26 + Math.sin(u * 15 - T * .8 + k) * 10) * (1 - k * .2) + env * (amp * 74 * Math.sin(u * 34 + T * 3.2 + k * .9) + s * 90 * (1 - k * .3));
      wx[x < 0 ? 'moveTo' : 'lineTo'](x, y);
    }
    wx.strokeStyle = k ? `rgba(126,31,43,${.3 - k * .1})` : '#7e1f2b'; wx.lineWidth = k ? 1 : 1.7; wx.stroke();
  }
  if (seen && !calm.matches) wa = requestAnimationFrame(wave);
}
let seen = false;
new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wa ||= requestAnimationFrame(wave); else sv.pause(); }).observe(music);

/* Майстерня */
const nv = $('#n-v'); new IntersectionObserver(([e]) => { e.isIntersecting && !calm.matches ? nv.play().catch(() => {}) : nv.pause(); }).observe(pk);

/* Колажі */
const stage = $('#stage'); let ci = 0;
const PCS = ['arc', 'cir', 'kry', 'kvi', 'sm', 'k1', 'k2', 'mar', 'yan', 'amu', 'lev', 'sm2', 'piv'];
function collage(i) {
  ci = (i + COLLAGES.length) % COLLAGES.length; const c = COLLAGES[ci]; stage.classList.toggle('arcd', !!c.arcd);
  PCS.forEach(p => { const s = $('.' + p, stage).style, v = c[p]; s.setProperty('--o', v ? 1 : 0); s.setProperty('--s', v ? 1 : .8); if (v) { s.setProperty('--x', v[0] + '%'); s.setProperty('--y', v[1] + '%'); s.setProperty('--w', v[2] + '%'); s.setProperty('--r', v[3] + 'deg'); } });
  $('#mx-name').textContent = c.t; stage.setAttribute('aria-label', 'Колаж: ' + c.t);
  $('#mx-go').href = tg(`Вітаю, Ангеліно! Хочу картину для інтер’єру. Сподобалася ідея «${c.t}». Що порадите?`);
}
$('#mx-next').onclick = () => collage(ci + 1); collage(0);
if (!calm.matches) $('.mix').addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const b = stage.getBoundingClientRect(); stage.style.setProperty('--mx', clamp((e.clientX - b.left) / b.width * 2 - 1, -1, 1).toFixed(2)); stage.style.setProperty('--my', clamp((e.clientY - b.top) / b.height * 2 - 1, -1, 1).toFixed(2)); });

/* Ціни */
let sz = PRICE.sizes[1], ppl = 1; const sizes = $('#sizes'), nest = $('#nest'), col = $('#col');
PRICE.sizes.forEach(s => {
  const b = document.createElement('button'); b.setAttribute('role', 'radio'); b.innerHTML = `<b>${s.id}</b><small>${s.w} × ${s.h} см<br>${s.note}</small><b>${s.eur} €</b>`; b.onclick = () => { sz = s; sum(); }; sizes.append(b);
});
[...PRICE.sizes].reverse().forEach(s => { nest.insertAdjacentHTML('beforeend', `<g data-s="${s.id}"><rect x="0" y="${70 - s.h}" width="${s.w}" height="${s.h}"/><text x="${s.w - 1.2}" y="${70 - s.h + 3.6}" text-anchor="end">${s.id}</text></g>`); });
sizes.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = PRICE.sizes.length, i = (PRICE.sizes.indexOf(sz) + d + n) % n; sz = PRICE.sizes[i]; sum(); sizes.children[i].focus(); };
function sum() {
  [...sizes.children].forEach((b, i) => { const on = PRICE.sizes[i] === sz; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
  $$('g', nest).forEach(g => g.classList.toggle('on', g.dataset.s === sz.id));
  const e = sz.eur + (ppl - 1) * PRICE.person + (col.checked ? PRICE.color : 0), w = ppl === 1 ? 'людина' : ppl < 5 ? 'людини' : 'людей';
  $('#pn').textContent = ppl; document.getElementById('p-').disabled = ppl === 1; $('#sum').textContent = e + ' €';
  $('#go').href = tg(`Вітаю, Ангеліно! Хочу портрет вугіллям: формат ${sz.id} (${sz.w} × ${sz.h} см), ${ppl} ${w}${col.checked ? ', з кольоровим елементом' : ''}. На сайті вийшло ${e} €. Що потрібно, щоб почати?`);
}
document.getElementById('p-').onclick = () => { ppl = Math.max(1, ppl - 1); sum(); }; document.getElementById('p+').onclick = () => { ppl = Math.min(10, ppl + 1); sum(); };
col.onchange = sum; sum();
})();
