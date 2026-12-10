// Rueda «Paneles»: láminas transparentes en perspectiva isométrica, paralelas entre sí,
// que giran en círculo. Cada panel muestra su número en puntos que laten.
// Misma interfaz que wheel.js: mountPanels(el, items, {initial, onSelect, onStyle}).
const mod = (a, n) => ((a % n) + n) % n;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => 1 - Math.pow(1 - t, 3);
const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const FONT = {
  0: ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  1: ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  2: ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  3: ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  4: ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  5: ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  6: ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  7: ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  9: ['01110', '10001', '10001', '01111', '00001', '00010', '01100']
};
const COLS = ['#8A7FA0', '#A8C9BC', '#D08A3C', '#2F6A70', '#C99A62', '#9784A1'];
const INK = '#1E2230';

function glyph(num, col, k) {
  const digits = String(num).split('');
  const W = digits.length * 6 - 1, H = 7, cell = 12;
  let halo = '', core = '';
  digits.forEach((d, di) => {
    (FONT[d] || FONT[0]).forEach((row, y) => [...row].forEach((c, x) => {
      if (c !== '1') return;
      const cx = (di * 6 + x + 0.5) * cell, cy = (y + 0.5) * cell;
      const h = ((di * 31 + x * 17 + y * 13 + k * 7) % 5) / 4;       // 0..1 fijo por punto
      const dly = ((x + y) * 0.12).toFixed(2);
      halo += `<circle class="pd-h" cx="${cx}" cy="${cy}" r="${(cell * (0.55 + h * 0.4)).toFixed(1)}" fill="${col}" style="animation-delay:${dly}s"/>`;
      core += `<circle class="pd-c" cx="${cx}" cy="${cy}" r="${(cell * (0.14 + h * 0.2)).toFixed(1)}" fill="${INK}" style="animation-delay:${dly}s"/>`;
    }));
  });
  return `<svg class="pn-g" viewBox="0 0 ${W * cell} ${H * cell}" aria-hidden="true">${halo}${core}</svg>`;
}

export function mountPanels(el, items, opts) {
  const n = items.length;
  let pos = opts.initial || 0, target = pos, raf = 0, lastWheel = 0;

  el.innerHTML =
    `<div class="pn-view"><div class="pn-stage">` +
    items.map((it, i) => {
      const col = COLS[i % COLS.length];
      return `<button class="pn" data-i="${i}" aria-label="${it.n} ${it.t}" style="--c:${col}">
        <span class="pn-cap">parámetro:<br>${it.t.toLowerCase()}</span>
        ${glyph(it.n, col, i)}
        <span class="pn-sc"><i>${it.n}</i><i>${it.n}</i></span>
      </button>`;
    }).join('') + `</div></div>
    <div class="pn-info" aria-live="polite"><span class="pn-n mono"></span><span class="pn-t"></span><span class="pn-d"></span></div>
    <div class="wheel-ctrl">
      <button class="round" data-w="prev" aria-label="Panel anterior"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <button class="round" data-w="next" aria-label="Panel siguiente"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
    </div>
    <button class="wheel-style" data-style="1" aria-label="Cambiar a la rueda clásica">Rueda clásica</button>`;

  const btns = [...el.querySelectorAll('.pn')];
  const stage = el.querySelector('.pn-stage');
  const view = el.querySelector('.pn-view');
  const iN = el.querySelector('.pn-n'), iT = el.querySelector('.pn-t'), iD = el.querySelector('.pn-d');
  let shown = -1;

  function layout() {
    const W = el.clientWidth || 440, H = el.clientHeight || 600;
    const small = W < 460;
    const pw = Math.min(small ? 150 : 210, W * 0.4), ph = pw * 1.36;
    const R = pw * (small ? 0.95 : 1.1);
    view.style.perspective = (W * 3) + 'px';
    stage.style.transform = `translate(${-W * (small ? 0.02 : 0.06)}px, ${-H * 0.04}px) rotateX(-16deg) rotateY(-34deg)`;
    const cur = mod(Math.round(pos), n);
    btns.forEach((b, i) => {
      const off = mod(i - pos + n / 2, n) - n / 2;            // -n/2..n/2
      const th = off * (Math.PI * 2 / n);
      const x = Math.sin(th) * R, z = Math.cos(th) * R - R;
      const d = Math.abs(off);
      const front = Math.max(0, 1 - d);                       // 1 al estar delante
      b.style.width = pw + 'px'; b.style.height = ph + 'px';
      b.style.marginLeft = -pw / 2 + 'px'; b.style.marginTop = -ph / 2 + 'px';
      b.style.transform = `translate3d(${x.toFixed(1)}px, ${(-front * 6).toFixed(1)}px, ${(z + front * 34).toFixed(1)}px)`;
      b.style.opacity = (0.28 + 0.72 * Math.max(0, 1 - d / (n / 2 + 0.4))).toFixed(3);
      b.style.setProperty('--f', front.toFixed(3));
      b.classList.toggle('on', d < 0.5);
      b.setAttribute('aria-current', d < 0.5 ? 'true' : 'false');
    });
    if (cur !== shown) {
      shown = cur;
      iN.textContent = items[cur].n; iT.textContent = items[cur].t; iD.textContent = items[cur].d;
      const inf = iN.parentNode; inf.classList.remove('swap'); void inf.offsetWidth; inf.classList.add('swap');
    }
  }

  function animateTo(to) {
    cancelAnimationFrame(raf);
    const from = pos; target = to;
    opts.onSelect(mod(Math.round(to), n));
    const dur = reduce() ? 1 : 700 + 120 * Math.max(0, Math.abs(to - from) - 1);
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      pos = lerp(from, to, ease(t));
      layout();
      if (t < 1) raf = requestAnimationFrame(tick); else { pos = to; layout(); }
    };
    raf = requestAnimationFrame(tick);
  }
  // elige el camino más corto
  function select(i) {
    const base = Math.round(target);
    let d = mod(i - mod(base, n), n); if (d > n / 2) d -= n;
    if (d) animateTo(base + d);
    else if (opts.onPick) opts.onPick(i);   // tocar el que ya está elegido: ir a su contenido
  }

  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-style]')) { if (opts.onStyle) opts.onStyle(); return; }
    const w = e.target.closest('[data-w]');
    if (w) { animateTo(Math.round(target) + (w.dataset.w === 'next' ? 1 : -1)); return; }
    const b = e.target.closest('.pn');
    if (b) select(Number(b.dataset.i));
  });
  el.addEventListener('wheel', (e) => {
    e.preventDefault();
    const now = Date.now();
    if (now - lastWheel < 420 || Math.abs(e.deltaY) < 6) return;
    lastWheel = now;
    animateTo(Math.round(target) + (e.deltaY > 0 ? 1 : -1));
  }, { passive: false });
  let tx = null, ty = null;
  el.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (tx == null) return;
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null;
    const m = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    if (Math.abs(m) > 30) animateTo(Math.round(target) + (m < 0 ? 1 : -1));
  });
  el.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); animateTo(Math.round(target) + 1); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); animateTo(Math.round(target) - 1); }
  });
  if (window.ResizeObserver) new ResizeObserver(layout).observe(el);
  layout();
  return { select, current: () => mod(Math.round(target), n) };
}
