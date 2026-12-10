// La rueda: gira suave, siempre de abajo hacia arriba al elegir, con un pequeño rebote.
const mod = (a, n) => ((a % n) + n) % n;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function hex(c) { return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); }
function mix(a, b, t) { const x = hex(a), y = hex(b); return 'rgb(' + x.map((v, i) => Math.round(lerp(v, y[i], t))).join(',') + ')'; }

export function mountWheel(el, items, opts) {
  const n = items.length;
  let pos = opts.initial || 0;
  let target = pos;
  let raf = 0;
  let lastWheel = 0;

  el.innerHTML =
    '<svg class="wheel-arc" aria-hidden="true"><circle fill="none" stroke-width="1.5"></circle></svg>' +
    items.map((it, i) =>
      `<button class="wi" data-i="${i}" aria-label="${it.n} ${it.t}">
        <span class="wi-dot"></span><span class="wi-n">${it.n}</span>
        <span class="wi-txt"><span class="wi-t">${it.t}</span><span class="wi-d">${it.d}</span></span>
      </button>`).join('') +
    `<div class="wheel-ctrl">
      <button class="round" data-w="prev" aria-label="Girar hacia arriba"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg></button>
      <button class="round" data-w="next" aria-label="Girar hacia abajo"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
    </div>
    <div class="wheel-hint">Gira con la rueda del ratón, desliza o usa las flechas</div>
    <button class="wheel-style" data-style="1" aria-label="Cambiar a la rueda de paneles">Rueda de paneles</button>`;

  const btns = [...el.querySelectorAll('.wi')];
  const circle = el.querySelector('circle');

  function geo() {
    const H = el.clientHeight || 600, W = el.clientWidth || 440;
    const R = Math.max(260, H * 0.62);
    const anchor = Math.min(150, W * 0.3);
    return { cx: anchor - R, cy: H / 2, R, small: W < 400 };
  }

  function layout() {
    const g = geo();
    circle.setAttribute('cx', g.cx); circle.setAttribute('cy', g.cy); circle.setAttribute('r', g.R);
    const step = g.small ? 0.3 : 0.36;
    btns.forEach((b, i) => {
      const off = mod(i - pos + n / 2, n) - n / 2;
      const d = Math.abs(off);
      const a = off * step;
      const x = g.cx + g.R * Math.cos(a), y = g.cy + g.R * Math.sin(a);
      const scale = d <= 1 ? lerp(1, 0.56, d) : lerp(0.56, 0.44, Math.min(1, d - 1));
      const op = d > 2 ? Math.max(0, (n / 2 - d) / (n / 2 - 2)) : 1;
      b.style.transform = `translate(${x}px, ${y}px) translateY(-50%)`;
      b.style.opacity = op.toFixed(3);
      b.style.pointerEvents = op < 0.3 ? 'none' : 'auto';
      b.style.color = mix('#1E2230', '#AEB4BE', Math.min(1, d / 2));
      b.querySelector('.wi-n').style.fontSize = (g.small ? 60 : 78) * scale + 'px';
      const act = Math.max(0, 1 - d * 2);
      b.querySelector('.wi-d').style.opacity = act.toFixed(2);
      b.querySelector('.wi-dot').style.opacity = act.toFixed(2);
      b.classList.toggle('on', d < 0.5);
      b.setAttribute('aria-current', d < 0.5 ? 'true' : 'false');
    });
  }

  function animateTo(to) {
    cancelAnimationFrame(raf);
    const from = pos;
    target = to;
    opts.onSelect(mod(Math.round(to), n));
    const dist = Math.abs(to - from);
    const dur = reduce() ? 1 : 520 + 150 * Math.max(0, dist - 1);
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      pos = lerp(from, to, ease(t));
      layout();
      if (t < 1) raf = requestAnimationFrame(tick);
      else { pos = to; layout(); }
    };
    raf = requestAnimationFrame(tick);
  }

  // Elegir un número: siempre gira hacia delante (sube desde abajo)
  function select(i) {
    const steps = mod(i - mod(Math.round(target), n), n);
    if (steps) animateTo(Math.round(target) + steps);
    else if (opts.onPick) opts.onPick(i);   // tocar el que ya está elegido: ir a su contenido
  }

  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-style]')) { if (opts.onStyle) opts.onStyle(); return; }
    const w = e.target.closest('[data-w]');
    if (w) { animateTo(Math.round(target) + (w.dataset.w === 'next' ? 1 : -1)); return; }
    const b = e.target.closest('.wi');
    if (b) select(Number(b.dataset.i));
  });
  el.addEventListener('wheel', (e) => {
    e.preventDefault();
    const now = Date.now();
    if (now - lastWheel < 420 || Math.abs(e.deltaY) < 6) return;
    lastWheel = now;
    animateTo(Math.round(target) + (e.deltaY > 0 ? 1 : -1));
  }, { passive: false });
  let ty = null;
  el.addEventListener('touchstart', (e) => { ty = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (ty == null) return;
    const dy = e.changedTouches[0].clientY - ty;
    ty = null;
    if (Math.abs(dy) > 30) animateTo(Math.round(target) + (dy < 0 ? 1 : -1));
  });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); animateTo(Math.round(target) + 1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); animateTo(Math.round(target) - 1); }
  });

  if (window.ResizeObserver) new ResizeObserver(layout).observe(el);
  layout();
  return { select, current: () => mod(Math.round(target), n) };
}
