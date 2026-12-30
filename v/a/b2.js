/* Кімната із сюжетами та вибір відео для варіантів 4–6 */
const SUBJ = [["Лев", "Ежен Делакруа", [["k-lev", 50, 33]]], ["Коні", "італійський малюнок XVI століття", [["k-kin-b", 39.5, 19], ["k-kin-a", 60.5, 19]]], ["Лебідь", "Жан-Батіст Удрі", [["k-lebid", 50, 35]]], ["Півонії", "за Анн Валлаєр-Костер", [["k-piv1", 35.6, 13], ["k-piv2", 50, 13], ["k-piv3", 64.4, 13]]], ["Ліс", "Огюст Аллонже", [["k-lis", 50, 38]]], ["Погляд", "Ангеліна Горбик", [["k-pohliad", 50, 39]]]], VID = [["khvyli", "Довге волосся"], ["maty-syn", "Обійми"], ["usmishka", "Червона помада"], ["domiy", "Співачка Domiy"], ["navushnyky", "Навушники"], ["okuliary", "Темні окуляри"], ["kolir", "Рожеве волосся"]];
const RAT = { 'k-lev': 1.5, 'k-kin-a': .92, 'k-kin-b': .92, 'k-lebid': 1.62, 'k-piv1': .667, 'k-piv2': .667, 'k-piv3': .667, 'k-lis': 1.8, 'k-pohliad': 1.968 };
const hang = $('#hang');
function room(i) {
  const k = innerWidth < 760 ? 1.55 : 1, [, by, p] = SUBJ[i];
  hang.innerHTML = p.map(([f, x, w]) => `<img src="../../img/${f}.webp" alt="" style="left:${50 + (x - 50) * k}%;width:${w * k}%;aspect-ratio:${RAT[f]}">`).join('');
  $('#by').textContent = i === 5 ? 'Робота Ангеліни Горбик' : 'Сюжет для прикладу: ' + by;
  $$('#sj button').forEach((b, j) => b.classList.toggle('on', j === i));
}
$$('#sj button').forEach(b => { b.onclick = () => room(+b.dataset.i); });
room(5);
/* Одне велике відео, кнопки [data-v] його перемикають, [data-snd] вмикає звук */
const bv = $('#bv');
function vid(i) {
  const [f, t] = VID[i];
  bv.poster = `../../img/v-${f}.webp`;
  bv.dataset.src = bv.src = `../../video/${f}.mp4`;
  if (!CALM) bv.play().catch(() => {});
  $$('[data-v]').forEach(b => b.classList.toggle('on', +b.dataset.v === i));
  const n = $('#vn'); if (n) n.textContent = t;
  document.dispatchEvent(new CustomEvent('vid', { detail: i }));
}
if (bv) {
  $$('[data-v]').forEach(b => { b.onclick = () => vid(+b.dataset.v); });
  const s = $('[data-snd]');
  s.onclick = () => { bv.muted = !bv.muted; if (!bv.src) bv.src = bv.dataset.src; bv.play(); s.textContent = bv.muted ? 'Увімкнути звук' : 'Вимкнути звук'; };
  new IntersectionObserver(([e]) => { if (!e.isIntersecting && !bv.muted) { bv.muted = true; s.textContent = 'Увімкнути звук'; } }).observe(bv);
}
/* м'який рух шарів: data-p = сила */
const P = CALM ? [] : $$('[data-p]');
(function mv() { P.forEach(e => { const r = e.parentElement.getBoundingClientRect(); if (r.bottom > -300 && r.top < innerHeight + 300) e.style.translate = `0 ${((r.top + r.height / 2 - innerHeight / 2) * e.dataset.p).toFixed(1)}px`; }); if (P.length) requestAnimationFrame(mv); })();
