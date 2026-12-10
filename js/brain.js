// Cerebro 3D de líneas (como el dibujo del moodboard): miles de trazos sobre la superficie.
// Se gira arrastrando. Las zonas abiertas brillan; las bloqueadas quedan apagadas.

function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
const norm3 = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// Esfera unidad -> forma de cerebro (x delante, y arriba, z lados)
function shape(s) {
  let [sx, sy, sz] = s;
  const bump = 1 + 0.035 * Math.sin(sx * 23 + sy * 17) * Math.cos(sz * 19 - sy * 11);
  let x = sx * 1.0, y = sy * 0.8, z = sz * 0.74;
  if (sx < -0.3) { x *= 1.02; y *= 0.95; }                                // occipital algo más estrecho
  if (sy < 0) {
    const temporal = sx > -0.55 && sx < 0.55 && Math.abs(sz) > 0.35;
    y *= temporal ? 0.85 : 0.5;                                             // base plana; el temporal cuelga
  }
  if (sy > 0) {                                                             // cisura entre hemisferios
    const k = Math.exp(-Math.pow(sz / 0.13, 2)) * sy;
    y *= 1 - 0.16 * k;
    z += Math.sign(sz || 1) * 0.03;
  }
  return [x * bump, y * bump, z * bump];
}

function regionOf(p) {
  const [x, y] = p;
  if (x > 0.6) return 'prefrontal';
  if (y < -0.08 && x > -0.62 && x < 0.6) return 'temporal';
  if (x > 0.12) return 'frontal';
  if (x < -0.58) return 'occipital';
  return 'parietal';
}

function build() {
  const r = rng(20261111);
  const curves = [];
  // Corteza: trazos que serpentean (circunvoluciones)
  for (let c = 0; c < 430; c++) {
    let p = norm3([r() * 2 - 1, r() * 2 - 1, r() * 2 - 1]);
    let t = norm3(cross(p, [r() - 0.5, r() - 0.5, r() - 0.5]));
    let turn = (r() - 0.5) * 0.3;
    const pts = [];
    for (let i = 0; i < 64; i++) {
      turn += (r() - 0.5) * 0.32; turn = Math.max(-0.7, Math.min(0.7, turn));
      const b = cross(p, t);
      t = norm3([t[0] + b[0] * turn, t[1] + b[1] * turn, t[2] + b[2] * turn]);
      p = norm3([p[0] + t[0] * 0.03, p[1] + t[1] * 0.03, p[2] + t[2] * 0.03]);
      t = norm3([t[0] - p[0] * dot(t, p), t[1] - p[1] * dot(t, p), t[2] - p[2] * dot(t, p)]);
      pts.push(shape(p));
    }
    curves.push({ pts, reg: regionOf(pts[0]) });
  }
  // Cerebelo: láminas horizontales
  [-1, 1].forEach((side) => {
    for (let k = -7; k <= 7; k++) {
      const lat = (k / 8) * 1.35, pts = [];
      for (let i = 0; i <= 40; i++) {
        const az = (i / 40) * Math.PI;
        const w = 1 + 0.05 * Math.sin(az * 11 + k * 1.7);
        pts.push([-0.68 + 0.26 * Math.cos(lat) * Math.cos(az) * w,
          -0.47 + 0.16 * Math.sin(lat) * w,
          side * (0.04 + 0.34 * Math.cos(lat) * Math.sin(az) * w)]);
      }
      curves.push({ pts, reg: 'cerebelo' });
    }
  });
  // Tronco encefálico: se estrecha hacia abajo y se curva un poco
  for (let a = 0; a < 14; a++) {
    const ang = (a / 14) * Math.PI * 2, pts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14, y = -0.36 - t * 0.5, rad = 0.11 - t * 0.04 + 0.012 * Math.sin(t * 9 + a);
      pts.push([-0.3 - t * 0.08 + rad * Math.cos(ang), y, rad * Math.sin(ang) * 0.9]);
    }
    curves.push({ pts, reg: 'tronco' });
  }
  // Sistema límbico (dentro): hipocampo en forma de C y amígdala, en cada lado
  [-1, 1].forEach((sd) => {
    const pts = [];
    for (let i = 0; i <= 30; i++) {
      const s = (i / 30) * Math.PI * 1.25;
      pts.push([0.22 * Math.cos(s) - 0.02, 0.16 * Math.sin(s) - 0.14, sd * (0.2 + 0.03 * Math.sin(s))]);
    }
    curves.push({ pts, reg: 'limbico' });
    const am = [];
    for (let i = 0; i <= 24; i++) {
      const s = (i / 24) * Math.PI * 4;
      am.push([0.24 + 0.05 * Math.cos(s), -0.26 + 0.05 * Math.sin(s * 1.3), sd * (0.24 + 0.03 * Math.sin(s))]);
    }
    curves.push({ pts: am, reg: 'limbico' });
  });

  // Detalle fino: trazos cortos y más apretados que solo se ven en las zonas abiertas
  const detail = [];
  for (let c = 0; c < 1100; c++) {
    let p = norm3([r() * 2 - 1, r() * 2 - 1, r() * 2 - 1]);
    let t = norm3(cross(p, [r() - 0.5, r() - 0.5, r() - 0.5]));
    let turn = (r() - 0.5) * 0.8;
    const pts = [], regs = [];
    for (let i = 0; i < 26; i++) {
      turn += (r() - 0.5) * 0.6; turn = Math.max(-1.2, Math.min(1.2, turn));
      const b = cross(p, t);
      t = norm3([t[0] + b[0] * turn, t[1] + b[1] * turn, t[2] + b[2] * turn]);
      p = norm3([p[0] + t[0] * 0.022, p[1] + t[1] * 0.022, p[2] + t[2] * 0.022]);
      t = norm3([t[0] - p[0] * dot(t, p), t[1] - p[1] * dot(t, p), t[2] - p[2] * dot(t, p)]);
      const q = shape(p); q[0] *= 1.004; q[1] *= 1.004; q[2] *= 1.004;
      pts.push(q); regs.push(regionOf(q));
    }
    detail.push({ pts, regs, reg: regs[0] });
  }

  // Puntos de luz para iluminar cada zona como un bloque suave
  const samples = [];
  for (let i = 0; i < 3400; i++) {
    const q = shape(norm3([r() * 2 - 1, r() * 2 - 1, r() * 2 - 1]));
    samples.push({ p: q, reg: regionOf(q) });
  }
  for (let i = 0; i < 320; i++) {
    const lat = (r() - 0.5) * 2.6, az = r() * Math.PI * 2;
    samples.push({ p: [-0.68 + 0.26 * Math.cos(lat) * Math.cos(az), -0.47 + 0.16 * Math.sin(lat), 0.38 * Math.cos(lat) * Math.sin(az)], reg: 'cerebelo' });
  }
  for (let i = 0; i < 140; i++) {
    const t = r(), ang = r() * Math.PI * 2, rad = 0.1 - t * 0.04;
    samples.push({ p: [-0.3 - t * 0.08 + rad * Math.cos(ang), -0.36 - t * 0.5, rad * Math.sin(ang) * 0.9], reg: 'tronco' });
  }
  for (let i = 0; i < 180; i++) {
    const sd = r() < 0.5 ? -1 : 1, s2 = r() * Math.PI * 1.25, j = () => (r() - 0.5) * 0.06;
    samples.push({ p: [0.22 * Math.cos(s2) - 0.02 + j(), 0.16 * Math.sin(s2) - 0.14 + j(), sd * 0.21 + j()], reg: 'limbico' });
  }
  return { curves, detail, samples };
}

let MODEL = null;
function model() { return MODEL || (MODEL = build()); }

function glowSprite() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(200,232,220,1)'); gr.addColorStop(0.4, 'rgba(168,201,188,0.45)'); gr.addColorStop(1, 'rgba(168,201,188,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return c;
}

export function mountBrain(canvas, opts) {
  const ctx = canvas.getContext('2d');
  const { curves, detail, samples } = model();
  const sprite = glowSprite();
  let t0 = performance.now();
  let yaw = 0.9, pitch = -0.15, drag = null, moved = false, idle = 0, raf = 0, alive = true;
  let open = new Set(opts.open || []);
  let selected = opts.selected || null;
  let proj = [];

  function size() {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  function color(reg, a) {
    if (reg === selected) return `rgba(240,250,246,${Math.min(1, a * 1.25)})`;
    if (open.has(reg)) return `rgba(168,201,188,${a * (selected ? 0.26 : 0.85)})`;
    if (reg === 'prefrontal' && open.has('frontal')) return `rgba(120,150,140,${a * 0.38})`;
    return `rgba(120,140,132,${a * 0.26})`;
  }

  function draw() {
    if (!alive) return;
    const { w, h } = size();
    ctx.clearRect(0, 0, w, h);
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const sc = Math.min(w, h) * 0.4, ox = w / 2, oy = h / 2 + sc * 0.08;
    const P = (p) => {
      const x1 = p[0] * cy + p[2] * sy, z1 = -p[0] * sy + p[2] * cy;
      const y2 = p[1] * cp - z1 * sp, z2 = p[1] * sp + z1 * cp;
      const f = 3.4 / (3.4 - z2);
      return [ox + x1 * sc * f, oy - y2 * sc * f, z2, f];
    };
    const pulse = 0.85 + 0.15 * Math.sin((performance.now() - t0) / 700);

    // 1. Luz: cada zona abierta se ilumina como un bloque suave; la elegida, más
    ctx.globalCompositeOperation = 'lighter';
    samples.forEach((s) => {
      const isSel = s.reg === selected, isOpen = open.has(s.reg);
      if (!isSel && !isOpen) return;
      const q = P(s.p);
      const front = (q[2] + 1.1) / 2.2;
      const a = (isSel ? 0.2 * pulse : (selected ? 0.008 : 0.045)) * (0.35 + front);
      const rad = sc * (isSel ? 0.07 : 0.06) * q[3];
      ctx.globalAlpha = a;
      ctx.drawImage(sprite, q[0] - rad, q[1] - rad, rad * 2, rad * 2);
    });
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';

    // 2. Líneas principales
    const buckets = new Map();
    proj = [];
    const add = (key, reg, depth, a, b) => {
      let bk = buckets.get(key);
      if (!bk) { bk = { reg, depth, path: new Path2D(), fine: key.startsWith('d') }; buckets.set(key, bk); }
      bk.path.moveTo(a[0], a[1]); bk.path.lineTo(b[0], b[1]);
    };
    curves.forEach((c) => {
      let prev = null;
      c.pts.forEach((p, i) => {
        const q = P(p);
        const depth = Math.max(0, Math.min(3, Math.floor((q[2] + 1) * 2)));
        if (prev) add('c|' + c.reg + '|' + depth, c.reg, depth, prev, q);
        if (i % 4 === 0 && q[2] > -0.2) proj.push([q[0], q[1], c.reg]);
        prev = q;
      });
    });
    // 3. Detalle fino solo dentro de las zonas abiertas
    detail.forEach((c) => {
      if (!open.has(c.reg) && c.reg !== selected) return;
      let prev = null;
      c.pts.forEach((p, i) => {
        const q = P(p);
        if (prev && c.regs[i] === c.reg && c.regs[i - 1] === c.reg) {
          const depth = Math.max(0, Math.min(3, Math.floor((q[2] + 1) * 2)));
          add('d|' + c.reg + '|' + depth, c.reg, depth, prev, q);
        }
        prev = q;
      });
    });
    [...buckets.values()].sort((a, b) => a.depth - b.depth).forEach((b) => {
      const a = (0.22 + b.depth * 0.26) * (b.fine ? 0.75 : 1);
      ctx.strokeStyle = color(b.reg, a);
      ctx.lineWidth = b.fine ? 0.55 : (b.reg === selected ? 1.1 : (open.has(b.reg) ? 0.8 : 0.6));
      ctx.stroke(b.path);
    });
    if (!drag) { idle++; if (idle > 90) yaw += 0.0035; }
    raf = requestAnimationFrame(draw);
  }

  canvas.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, y: e.clientY, yaw, pitch }; moved = false; idle = 0;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
    yaw = drag.yaw + dx * 0.008;
    pitch = Math.max(-1.1, Math.min(1.1, drag.pitch + dy * 0.006));
  });
  canvas.addEventListener('pointerup', (e) => {
    const wasDrag = moved; drag = null; idle = 0;
    if (wasDrag) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    let best = null, bd = 22 * 22;
    proj.forEach((p) => { const d = (p[0] - mx) ** 2 + (p[1] - my) ** 2; if (d < bd) { bd = d; best = p; } });
    if (best && opts.onPick) opts.onPick(best[2]);
  });

  draw();
  return {
    setOpen(list) { open = new Set(list); },
    select(reg) { selected = reg; },
    destroy() { alive = false; cancelAnimationFrame(raf); }
  };
}

// Colores de cada parte (para el mapa completo)
export const REGION_COLORS = {
  prefrontal: '#F6C177', frontal: '#FF8A7A', parietal: '#7FB2FF', temporal: '#86D69B',
  occipital: '#B79BFF', cerebelo: '#6FD6E0', tronco: '#D9DEE3', limbico: '#FF6FB5'
};

function tint(hex) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, hex + 'FF'); gr.addColorStop(0.45, hex + '70'); gr.addColorStop(1, hex + '00');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return c;
}

// Cerebros pequeños fijos de lado (el frente a la izquierda).
// mode 'side': solo el dibujo, para ver qué es delante y qué detrás.
// mode 'color': todas las partes iluminadas en su color.
export function mountMiniBrain(canvas, opts) {
  const { curves, samples } = model();
  const ctx = canvas.getContext('2d');
  const color = opts.mode === 'color';
  const sprites = {};
  if (color) Object.keys(REGION_COLORS).forEach((k) => { sprites[k] = tint(REGION_COLORS[k]); });
  let alive = true, ro = null;

  function draw() {
    if (!alive) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const yaw = Math.PI, pitch = 0.02;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const sc = Math.min(w / 2.4, h / 2.05), ox = w / 2, oy = h / 2 + sc * 0.0;
    const P = (p) => {
      const x1 = p[0] * cy + p[2] * sy, z1 = -p[0] * sy + p[2] * cy;
      const y2 = p[1] * cp - z1 * sp, z2 = p[1] * sp + z1 * cp;
      const f = 3.4 / (3.4 - z2);
      return [ox + x1 * sc * f, oy - y2 * sc * f, z2, f];
    };
    if (color) {
      ctx.globalCompositeOperation = 'lighter';
      samples.forEach((s) => {
        const q = P(s.p);
        if (q[2] < -0.12) return;
        ctx.globalAlpha = 0.085;
        const rad = sc * 0.1 * q[3];
        ctx.drawImage(sprites[s.reg], q[0] - rad, q[1] - rad, rad * 2, rad * 2);
      });
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    }
    const buckets = new Map();
    curves.forEach((c) => {
      let prev = null;
      c.pts.forEach((p) => {
        const q = P(p);
        if (prev && (!color || (q[2] > -0.06 && prev[2] > -0.06))) {
          const depth = Math.max(0, Math.min(3, Math.floor((q[2] + 1) * 2)));
          const key = (color ? c.reg : 'x') + '|' + depth;
          let bk = buckets.get(key);
          if (!bk) { bk = { reg: c.reg, depth, path: new Path2D() }; buckets.set(key, bk); }
          bk.path.moveTo(prev[0], prev[1]); bk.path.lineTo(q[0], q[1]);
        }
        prev = q;
      });
    });
    [...buckets.values()].sort((a, b) => a.depth - b.depth).forEach((b) => {
      const a = 0.22 + b.depth * 0.22;
      ctx.strokeStyle = color ? hexA(REGION_COLORS[b.reg], Math.min(1, a + 0.15)) : `rgba(168,201,188,${a * 0.9})`;
      ctx.lineWidth = 0.7;
      ctx.stroke(b.path);
    });
  }
  function hexA(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
  }
  draw();
  if (window.ResizeObserver) { ro = new ResizeObserver(() => draw()); ro.observe(canvas); }
  return { destroy() { alive = false; if (ro) ro.disconnect(); } };
}
