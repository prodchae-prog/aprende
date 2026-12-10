// Cajón de carpetas en vertical: están apiladas una detrás de otra, con las pestañas asomando arriba.
// Se agarra la pestaña, el título o las pestañas de atrás y se tira hacia abajo para pasar a la siguiente
// (hacia arriba para volver). El texto de dentro se desplaza normal sin mover las carpetas.
// Movimiento con muelle por tiempo real: suave y con un pequeño rebote final.

export function mountDrawer(stage, opts) {
  const folders = [...stage.querySelectorAll('.folder')];
  const n = folders.length;
  const dots = [...(opts.dots ? opts.dots.querySelectorAll('button') : [])];
  const STEP = 38;                       // cuánto asoma cada carpeta de atrás (px)
  const OFF = 280;                       // px de arrastre para pasar una carpeta
  let p = opts.initial || 0, target = p, vel = 0;   // p y vel en "carpetas" y carpetas/segundo
  let drag = null, committed = false, alive = true, raf = 0, lastT = 0, last = -1;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function paint() {
    const H = stage.clientHeight;
    folders.forEach((f, i) => {
      const d = i - p;                    // d>0: detrás de la de delante; d<0: ya pasada (cae hacia abajo)
      let y, s, op;
      if (d >= 0) {
        const k = Math.min(d, 4);
        y = -k * STEP; s = 1 - k * 0.035; op = d > 3.2 ? clamp(1 - (d - 3.2) * 1.25, 0, 1) : 1;
      } else {
        y = -d * OFF * 1.05; s = 1; op = clamp(1 - (-d - 0.55) / 0.35, 0, 1);   // opaca mientras cae y desaparece antes de llegar abajo
        if (y > H) { op = 0; }
      }
      f.style.transform = `translate3d(0,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`;
      f.style.opacity = String(op);
      f.style.visibility = op <= 0.01 ? 'hidden' : 'visible';
      f.style.filter = d > 0.02 ? `brightness(${(1 - Math.min(d, 3) * 0.035).toFixed(3)})` : 'none';
      f.style.zIndex = String(200 - Math.round(Math.abs(d) * 20) + (d < 0 ? 100 : 0));
    });
    const cur = clamp(Math.round(p), 0, n - 1);
    if (cur !== last) {
      last = cur;
      folders.forEach((f, i) => { f.classList.toggle('act', i === cur); f.setAttribute('aria-hidden', i === cur ? 'false' : 'true'); });
      dots.forEach((b, i) => { b.classList.toggle('on', i === cur); b.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
      if (opts.onChange) opts.onChange(cur);
    }
  }

  function tick(now) {
    if (!alive) return;
    const dt = Math.min(0.033, lastT ? (now - lastT) / 1000 : 0.016); lastT = now;
    if (!drag) {
      if (reduce) { p = target; vel = 0; }
      else {
        // muelle ligeramente subamortiguado: llega suave y se asienta con un mínimo rebote
        const k = 150, c = 2 * Math.sqrt(k) * 0.86;
        vel += (k * (target - p) - c * vel) * dt;
        p += vel * dt;
        if (Math.abs(target - p) < 0.0005 && Math.abs(vel) < 0.005) { p = target; vel = 0; }
      }
    }
    paint();
    raf = requestAnimationFrame(tick);
  }

  const goto = (i) => { target = clamp(Math.round(i), 0, n - 1); };

  // Solo se arrastra desde la pestaña, el título o las carpetas de atrás (no desde el texto)
  const grip = (el) => el.closest('.f-tab, .f-title, .f-grip') || (el.closest('.folder') && !el.closest('.folder').classList.contains('act'));

  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (!grip(e.target)) return;
    drag = { x: e.clientX, y: e.clientY, p0: p, ly: e.clientY, lt: performance.now(), v: 0, id: e.pointerId };
    committed = false;
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dy = e.clientY - drag.y, dx = e.clientX - drag.x;
    if (!committed) {
      if (Math.abs(dy) > 6 && Math.abs(dy) >= Math.abs(dx)) { committed = true; try { stage.setPointerCapture(e.pointerId); } catch (err) { /* nada */ } stage.classList.add('dragging'); }
      else if (Math.abs(dx) > 12) { drag = null; return; }
      else return;
    }
    let np = drag.p0 + dy / OFF;          // hacia abajo = siguiente carpeta
    if (np < 0) np *= 0.3; else if (np > n - 1) np = (n - 1) + (np - (n - 1)) * 0.3;   // goma en los extremos
    p = np; vel = 0;
    const now = performance.now(), dt = now - drag.lt;
    if (dt > 0) drag.v = 0.75 * drag.v + 0.25 * ((e.clientY - drag.ly) / dt) * 1000 / OFF; // carpetas por segundo
    drag.ly = e.clientY; drag.lt = now;
  });
  const end = () => {
    if (!drag) return;
    const was = committed, v = drag.v, start = Math.round(drag.p0);
    drag = null; stage.classList.remove('dragging');
    if (was) {
      // con el impulso del dedo: sigue su velocidad en vez de saltar de golpe
      target = clamp(Math.round(p + clamp(v, -4, 4) * 0.18), start - 1, start + 1);
      vel = clamp(v, -4, 4) * 0.6;
      stage._dragged = true; setTimeout(() => { stage._dragged = false; }, 60);
    }
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);

  // Tocar una carpeta de atrás la trae al frente
  stage.addEventListener('click', (e) => {
    if (stage._dragged) { e.preventDefault(); e.stopPropagation(); return; }
    const f = e.target.closest('.folder');
    if (f && !f.classList.contains('act')) { e.preventDefault(); e.stopPropagation(); goto(folders.indexOf(f)); }
  }, true);

  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { goto(target + 1); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') { goto(target - 1); e.preventDefault(); }
  });
  dots.forEach((b, i) => b.addEventListener('click', () => goto(i)));
  window.addEventListener('resize', paint);

  raf = requestAnimationFrame(tick);
  return {
    goto,
    destroy() { alive = false; cancelAnimationFrame(raf); window.removeEventListener('resize', paint); }
  };
}
