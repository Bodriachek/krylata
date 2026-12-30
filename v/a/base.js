/* Спільне для трьох варіантів: перегляд робіт, відео, розрахунок, Telegram */
const TG = 'https://t.me/horbyk_anhelina?text=';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const CALM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const SZ = { A4: ['20 × 30', 150], A3: ['30 × 40', 200], A2: ['40 × 60', 350], A1: ['50 × 70', 500] };

const lb = document.createElement('dialog');
lb.className = 'lb';
lb.setAttribute('aria-label', 'Перегляд роботи');
document.body.append(lb);
function big(el) {
  const v = el.dataset.video, im = $('img', el);
  lb.innerHTML = '<button type="button">Закрити</button>' + (v
    ? `<video src="../../video/${v}.mp4" poster="../../img/v-${v}.webp" controls autoplay playsinline></video>`
    : `<img src="${im.src.replace('-s.webp', '.webp')}" alt="${im.alt}">`);
  lb.showModal();
}
lb.onclick = e => { if (!e.target.closest('video')) lb.close(); };
lb.onclose = () => { lb.innerHTML = ''; };
document.addEventListener('click', e => {
  const el = e.target.closest('[data-big],[data-video]');
  if (el && !window.dragged) big(el);
});

/* Відео без звуку грають лише тоді, коли їх видно */
const vio = new IntersectionObserver(es => es.forEach(({ target: t, isIntersecting: i }) => {
  if (CALM) return;
  if (i) { if (!t.src) t.src = t.dataset.src; t.play().catch(() => {}); } else t.pause();
}), { threshold: .2 });
$$('video[data-src]').forEach(v => vio.observe(v));

$$('.calc').forEach(c => {
  const f = c.elements, upd = () => {
    const s = f.s.value, n = +f.n.value, col = f.c.checked, t = SZ[s][1] + (n - 1) * 70 + (col ? 35 : 0);
    $('.sum', c).textContent = t + ' €';
    $('.nn', c).textContent = n;
    c.dispatchEvent(new CustomEvent('size', { detail: s }));
    $('.go', c).href = TG + encodeURIComponent(`Добрий день! Хочу замовити портрет ${s} (${SZ[s][0]} см), людей: ${n}${col ? ', з кольоровим елементом' : ''}. Орієнтовно ${t} €.`);
  };
  c.addEventListener('input', upd);
  $$('[data-d]', c).forEach(b => b.onclick = () => { f.n.value = Math.min(6, Math.max(1, +f.n.value + +b.dataset.d)); upd(); });
  setTimeout(upd);
});
$$('.tg').forEach(a => { a.href = TG + encodeURIComponent('Добрий день! Хочу запитати про портрет.'); });
