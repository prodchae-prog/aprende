// Retos visuales del juego "Recordar". Cada tarjeta sale con un formato distinto:
//  - enfoca: la pista está borrosa y se va aclarando; toca la burbuja correcta
//  - swipe: desliza la tarjeta a la derecha (verdadero) o a la izquierda (falso)
//  - letras: ordena las letras del término
// Cada reto llama a done(true|false) una sola vez.

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const FORMATS = {
  focus: { icon: '◎', name: 'Enfoca' },
  swipe: { icon: '⇄', name: 'Verdadero o falso' },
  scramble: { icon: '✦', name: 'Letras revueltas' }
};

// Qué formatos admite una tarjeta
export function formatsFor(card, pool) {
  const out = ['focus'];
  const t = card.term;
  if (pool.filter((c) => c.key !== card.key && c.def !== card.def).length) out.push('swipe');
  if (t.replace(/\s/g, '').length <= 16 && !/[()/]/.test(t)) out.push('scramble');
  return out;
}

export function pickFormat(card, pool, avoid, rnd) {
  const all = formatsFor(card, pool), ok = all.filter((f) => f !== avoid);
  const list = ok.length ? ok : all;
  return list[Math.floor(rnd() * list.length)];
}

// Estallido de confeti pequeño (solo adorno)
export function burst(host) {
  if (reduce()) return;
  const b = document.createElement('div'); b.className = 'rc-burst';
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('i');
    const a = (i / 16) * Math.PI * 2 + Math.random() * 0.4, d = 50 + Math.random() * 60;
    s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d - 20 + 'px');
    s.style.setProperty('--c', ['#7C5CFF', '#3B82F6', '#30D07B', '#F5B544', '#FF6B8A'][i % 5]);
    s.style.animationDelay = (Math.random() * 60) + 'ms';
    b.appendChild(s);
  }
  host.appendChild(b); setTimeout(() => b.remove(), 1100);
}

function focus(host, q, done) {
  host.innerHTML = `<p class="rq-kind">Enfoca la pista… ¿de qué término hablo?</p>
    <div class="rc-lens"><p class="rc-blur">${esc(q.card.def)}</p><span class="rc-scan" aria-hidden="true"></span></div>
    <div class="rc-bubbles">${q.options.map((o, i) => `<button class="rc-b b${i % 4}" data-i="${i}" style="animation-delay:${-i * 0.9}s">${esc(o)}</button>`).join('')}</div>`;
  const bs = [...host.querySelectorAll('.rc-b')];
  const goodIdx = q.type === 'def' ? q.a : q.options.indexOf(q.card.term);
  bs.forEach((b) => b.addEventListener('click', () => {
    if (host.dataset.done) return; host.dataset.done = '1';
    const i = Number(b.dataset.i), good = i === goodIdx;
    host.classList.add('answered'); host.querySelector('.rc-blur').classList.add('clear');
    bs.forEach((x, k) => { x.disabled = true; x.classList.add(k === goodIdx ? 'right' : k === i ? 'wrong' : 'dim'); });
    if (good) burst(host); else host.classList.add('shake');
    done(good);
  }));
}

function swipe(host, q, pool, rnd, done) {
  const card = q.card;
  const truth = rnd() < 0.5;
  let def = card.def;
  if (!truth) {
    const others = pool.filter((c) => c.key !== card.key && c.def !== card.def);
    const same = others.filter((c) => c.lid === card.lid);
    const pick = shuffle(same.length ? same : others, rnd)[0];
    def = pick ? pick.def : card.def;
  }
  const isTrue = def === card.def;
  host.innerHTML = `<p class="rq-kind">¿Verdadero o falso? Desliza la tarjeta</p>
    <div class="rc-deck"><div class="rc-sw" tabindex="0"><span class="rc-stamp t">VERDADERO</span><span class="rc-stamp f">FALSO</span>
      <b>${esc(card.term)}</b><span class="rc-eq">significa</span><p>${esc(def)}</p></div></div>
    <div class="rc-btns"><button class="btn ghost rc-no" data-v="0">✘ Falso</button><button class="btn dark rc-yes" data-v="1">✔ Verdadero</button></div>`;
  const el = host.querySelector('.rc-sw');
  let sx = null, dx = 0, finished = false;
  const paint = () => {
    el.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
    el.style.setProperty('--t', Math.max(0, Math.min(1, dx / 90))); el.style.setProperty('--f', Math.max(0, Math.min(1, -dx / 90)));
  };
  const finish = (yes) => {
    if (finished) return; finished = true; host.dataset.done = '1';
    const good = yes === isTrue;
    el.classList.add('fly'); dx = yes ? 520 : -520; paint(); el.style.opacity = '0';
    host.querySelectorAll('.rc-btns button').forEach((b) => { b.disabled = true; });
    // se muestra la solución en la tarjeta
    setTimeout(() => {
      el.style.transition = 'none'; el.style.transform = 'none'; el.style.opacity = '1'; el.style.setProperty('--t', 0); el.style.setProperty('--f', 0);
      el.classList.remove('fly'); el.classList.add(isTrue ? 'is-true' : 'is-false');
      el.querySelector('.rc-eq').textContent = isTrue ? '✔ es verdad' : '✘ no es así';
      if (!isTrue) el.querySelector('p').innerHTML = esc(def) + '<br><span class="rc-real">En realidad: ' + esc(card.def) + '</span>';
      if (good) burst(host); else host.classList.add('shake');
    }, reduce() ? 0 : 260);
    done(good);
  };
  el.addEventListener('pointerdown', (e) => { if (finished) return; sx = e.clientX; dx = 0; el.classList.add('drag'); try { el.setPointerCapture(e.pointerId); } catch (err) { /* nada */ } });
  el.addEventListener('pointermove', (e) => { if (sx == null || finished) return; dx = e.clientX - sx; paint(); });
  const up = () => {
    if (sx == null) return; sx = null; el.classList.remove('drag');
    if (Math.abs(dx) > 90) finish(dx > 0); else { dx = 0; paint(); }
  };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') finish(true); if (e.key === 'ArrowLeft') finish(false); });
  host.querySelectorAll('.rc-btns button').forEach((b) => b.addEventListener('click', () => finish(b.dataset.v === '1')));
}

function scramble(host, q, rnd, done) {
  const card = q.card, chars = [...card.term], letters = chars.filter((c) => c !== ' ');
  let order;
  let tries = 0;
  do { order = shuffle(letters.map((_, i) => i), rnd); tries++; } while (letters.length > 2 && tries < 8 && order.every((v, i) => v === i));
  const slots = new Array(letters.length).fill(null);
  let k = 0;
  const slotHtml = chars.map((c) => (c === ' ' ? '<span class="rc-gap"></span>' : `<button class="rc-slot" data-s="${k++}" aria-label="hueco"></button>`)).join('');
  host.innerHTML = `<p class="rq-kind">Ordena las letras de este término</p>
    <p class="rc-clue">${esc(card.def)}</p>
    <div class="rc-slots">${slotHtml}</div>
    <div class="rc-tiles">${order.map((ti) => `<button class="rc-tile" data-t="${ti}">${esc(letters[ti])}</button>`).join('')}</div>
    <div class="row center"><button class="chip" data-clear="1">Borrar</button></div>`;
  const slotEls = [...host.querySelectorAll('.rc-slot')], tileEls = [...host.querySelectorAll('.rc-tile')];
  const tile = (t) => tileEls.find((x) => Number(x.dataset.t) === t);
  const draw = () => {
    slotEls.forEach((s, i) => { const t = slots[i]; s.textContent = t == null ? '' : letters[t]; s.classList.toggle('on', t != null); });
    tileEls.forEach((x) => x.classList.toggle('used', slots.includes(Number(x.dataset.t))));
  };
  const check = () => {
    host.dataset.done = '1';
    const word = slots.map((t) => letters[t]).join('').toLowerCase(), good = word === letters.join('').toLowerCase();
    if (!good) { slots.forEach((_, i) => { slots[i] = null; }); const used = new Set(); letters.forEach((ch, i) => { const t = [...letters.keys()].find((j) => !used.has(j) && letters[j] === ch); used.add(t); slots[i] = t; }); }
    draw();
    host.querySelectorAll('button').forEach((b) => { b.disabled = true; });
    slotEls.forEach((s) => s.classList.add(good ? 'right' : 'wrong'));
    if (good) burst(host); else host.classList.add('shake');
    done(good);
  };
  tileEls.forEach((x) => x.addEventListener('click', () => {
    if (host.dataset.done || x.classList.contains('used')) return;
    const i = slots.indexOf(null); if (i < 0) return;
    slots[i] = Number(x.dataset.t); draw();
    if (!slots.includes(null)) check();
  }));
  slotEls.forEach((s, i) => s.addEventListener('click', () => { if (host.dataset.done || slots[i] == null) return; slots[i] = null; draw(); }));
  host.querySelector('[data-clear]').addEventListener('click', () => { if (host.dataset.done) return; slots.fill(null); draw(); });
  void tile;
}

export function renderChallenge(host, r, done, rnd) {
  rnd = rnd || Math.random;
  host.dataset.done = ''; host.className = 'rc-host rc-' + r.fmt;
  if (r.fmt === 'swipe') swipe(host, r.q, r.pool, rnd, done);
  else if (r.fmt === 'scramble') scramble(host, r.q, rnd, done);
  else focus(host, r.q, done);
}
