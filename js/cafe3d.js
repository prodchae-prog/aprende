// Motor de la cafetería en 3D: objetos hechos con cajas (se pueden girar de 90° en 90°), sprites y objetos de pared/colgantes.
import { ITEMS as OLD, defsSvg, leaf, books, cupS, steam, pot } from './cafescene.js';
export { defsSvg, P };

const CX = 450, CY = 230, WH = 190, HANG = 175;
const P = (x, y) => [CX + (x - y) * 50, CY + (x + y) * 25];
const p0 = (x, y) => [(x - y) * 50, (x + y) * 25];
const f1 = (n) => Math.round(n * 10) / 10;
const pts = (a) => a.map((q) => f1(q[0]) + ',' + f1(q[1])).join(' ');
const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (c, t, a) => c.map((v, i) => Math.round(v + (t[i] - v) * a));
const tri = (h) => { const c = hx(h); return [`rgb(${mix(c, [255, 255, 255], 0.16)})`, `rgb(${c})`, `rgb(${mix(c, [20, 10, 0], 0.27)})`]; };
const GLASS = ['rgba(255,255,255,.30)', 'rgba(205,228,240,.20)', 'rgba(160,190,210,.26)'];
const BC = ['#b5523b', '#3d6a8a', '#d6a441', '#5a7d5a', '#7d5a8a', '#c98b6b', '#8a3f4c', '#4a7a7a'];

// ---------- cajas ----------
const isWood = (h) => { if (typeof h !== 'string' || h[0] !== '#') return false; const [r, g, b] = hx(h); const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 510; if (mx === mn) return false; let hu = mx === r ? ((g - b) / (mx - mn)) * 60 : mx === g ? (2 + (b - r) / (mx - mn)) * 60 : (4 + (r - g) / (mx - mn)) * 60; if (hu < 0) hu += 360; const sat = (mx - mn) / (255 - Math.abs(mx + mn - 255) || 1); return hu >= 14 && hu <= 42 && sat > 0.22 && l > 0.16 && l < 0.72; };
function part(pt) {
  const [x, y, w, d, z, h, col] = pt, t = typeof col === 'string' ? tri(col) : col, glass = typeof col !== 'string';
  const b = p0(x + w, y), c = p0(x + w, y + d), e = p0(x, y + d), a = p0(x, y);
  const s = (q, k) => [q[0], q[1] - k];
  const L = [s(e, z), s(c, z), s(c, z + h), s(e, z + h)], R = [s(b, z), s(c, z), s(c, z + h), s(b, z + h)], T = [s(a, z + h), s(b, z + h), s(c, z + h), s(e, z + h)];
  let o = `<polygon points="${pts(L)}" fill="${t[1]}"/><polygon points="${pts(R)}" fill="${t[2]}"/><polygon points="${pts(T)}" fill="${t[0]}"/>`;
  if (glass) return o;
  // luz suave: arriba más claro, abajo más oscuro
  if (h >= 4) o += `<polygon points="${pts(L)}" fill="url(#shF)" stroke="none"/><polygon points="${pts(R)}" fill="url(#shF)" stroke="none"/>`;
  if (w * d >= 0.12) o += `<polygon points="${pts(T)}" fill="url(#shT)" stroke="none"/>`;
  // vetas de la madera
  if (isWood(col)) {
    const g = [];
    if (h >= 9) { const n = Math.min(4, Math.floor(h / 8)); for (let k = 1; k <= n; k++) { const zz = z + (h * k) / (n + 1) + ((k * 7 + x * 13) % 3) - 1; g.push([s(e, zz), s(c, zz)], [s(b, zz + 0.6), s(c, zz + 0.6)]); } }
    if (h <= 9 && Math.max(w, d) >= 0.6) { const n = Math.min(5, Math.floor(Math.min(w, d) / 0.18)); for (let k = 1; k <= n; k++) { const f = k / (n + 1); g.push(w >= d ? [s(p0(x, y + d * f), z + h), s(p0(x + w, y + d * f), z + h)] : [s(p0(x + w * f, y), z + h), s(p0(x + w * f, y + d), z + h)]); } }
    if (g.length) o += `<path d="${g.map(([p, q]) => 'M' + f1(p[0]) + ' ' + f1(p[1]) + 'L' + f1(q[0]) + ' ' + f1(q[1])).join('')}" stroke="rgba(60,28,8,.16)" stroke-width=".7" fill="none"/>`;
  }
  // brillo en el canto delantero
  if (w > 0.08 && d > 0.08) o += `<polyline points="${pts([s(e, z + h), s(c, z + h), s(b, z + h)])}" fill="none" stroke="rgba(255,244,220,.55)" stroke-width=".9"/>`;
  return o;
}
function turn(parts, fp, r) {
  let W = fp[0], D = fp[1], ps = parts;
  for (let k = 0; k < (r % 4); k++) { ps = ps.map(([x, y, w, d, z, h, c]) => [D - y - d, x, d, w, z, h, c]); [W, D] = [D, W]; }
  return { parts: ps, fp: [W, D] };
}
const order = (ps) => ps.slice().sort((a, b) => (a[0] + a[2] / 2 + a[1] + a[3] / 2) - (b[0] + b[2] / 2 + b[1] + b[3] / 2) || a[4] - b[4]);
const rowBooks = (x0, x1, y, d, z, seed) => { const o = []; let x = x0, i = seed; while (x < x1 - 0.09) { const w = 0.07 + ((i * 3) % 3) * 0.015; o.push([x, y, w, d, z, 22 + ((i * 7) % 17), BC[i % BC.length]]); x += w + 0.012; i++; } return o; };
const legs = (x, y, w, d, h, c, t) => [[x, y, t, t, 0, h, c], [x + w - t, y, t, t, 0, h, c], [x, y + d - t, t, t, 0, h, c], [x + w - t, y + d - t, t, t, 0, h, c]];
const chair = (x, y, back) => [...legs(x, y, 0.45, 0.5, 18, '#5d3216', 0.06), [x, y, 0.45, 0.5, 18, 4, '#9a5a2c'], [x + 0.03, y + 0.03, 0.39, 0.44, 22, 2, '#b8322c'], [back ? x + 0.38 : x, y, 0.07, 0.5, 22, 30, '#7a4220'], [back ? x + 0.38 : x, y + 0.08, 0.07, 0.34, 40, 8, '#9a5a2c']];

const PARTS = {
  counter: () => [[0, 0, 2, 1, 0, 5, '#5e3216'], [0.02, 0.02, 1.96, 0.96, 5, 26, '#8f5229'], [0.1, 0.98, 0.56, 0.04, 9, 18, '#a8652f'], [0.72, 0.98, 0.56, 0.04, 9, 18, '#a8652f'], [1.34, 0.98, 0.56, 0.04, 9, 18, '#a8652f'], [0.06, 1.1, 1.88, 0.05, 6, 3, '#d4ac4e'], [-0.06, -0.06, 2.12, 1.12, 31, 4, '#7a4220'], [-0.04, -0.04, 2.08, 1.08, 35, 3, '#e6d2ab']],
  espresso: () => [[0, 0, 0.7, 0.8, 0, 5, '#2b2e35'], [0.04, 0.04, 0.62, 0.5, 5, 44, '#c9ced6'], [0.01, 0.01, 0.68, 0.56, 49, 7, '#8e3b3b'], [0.2, 0.54, 0.3, 0.14, 22, 10, '#3b3f48'], [0.28, 0.58, 0.12, 0.12, 5, 12, '#ffffff'], [0.52, 0.54, 0.08, 0.04, 34, 8, '#d6a441']],
  espresso2: () => [[0, 0, 1.1, 0.9, 0, 6, '#255458'], [0.04, 0.04, 1.02, 0.62, 6, 46, '#2f6a70'], [0.02, 0.02, 1.06, 0.66, 52, 5, '#d08a3c'], [0.3, 0.14, 0.5, 0.4, 58, 14, '#c9ced6'], [0.18, 0.66, 0.26, 0.14, 26, 12, '#2b2e35'], [0.66, 0.66, 0.26, 0.14, 26, 12, '#2b2e35'], [0.25, 0.7, 0.12, 0.12, 6, 12, '#ffffff'], [0.73, 0.7, 0.12, 0.12, 6, 12, '#ffffff'], [0.5, 0.66, 0.1, 0.04, 40, 8, '#d6a441']],
  table1: () => [[0.45, 0.1, 1.5, 1.1, 34, 5, '#b77a42'], ...legs(0.5, 0.15, 1.4, 1.0, 34, '#6b4426', 0.1), ...chair(0, 0.4, false), ...chair(1.95, 0.4, true), [0.85, 0.5, 0.17, 0.17, 39, 10, '#ffffff'], [1.3, 0.62, 0.32, 0.26, 39, 3, '#ffffff'], [1.38, 0.68, 0.16, 0.14, 42, 6, '#e6b373']],
  table2: () => [[0, 0.3, 0.55, 0.6, 0, 10, '#b5523b'], [1.65, 0.3, 0.55, 0.6, 0, 10, '#d6a441'], ...legs(0.45, 0.1, 1.3, 1.0, 16, '#5d3c20', 0.1), [0.4, 0.05, 1.4, 1.1, 16, 5, '#8a5a36'], [0.8, 0.4, 0.22, 0.22, 21, 11, '#e8e1d3'], [1.25, 0.55, 0.14, 0.14, 21, 8, '#ffffff']],
  sofa: () => [[0, 0.1, 2.1, 0.85, 0, 4, '#5e3216'], [0, 0.1, 2.1, 0.85, 4, 12, '#6f2832'], [0, 0, 2.1, 0.3, 16, 40, '#7e2f3a'], [0, 0.1, 0.3, 0.85, 16, 20, '#8e3b46'], [1.8, 0.1, 0.3, 0.85, 16, 20, '#8e3b46'], [0.3, 0.3, 0.75, 0.65, 16, 9, '#a24b56'], [1.05, 0.3, 0.75, 0.65, 16, 9, '#a24b56'], [0.4, 0.34, 0.3, 0.14, 25, 17, '#d6a441']],
  shelf: () => { const o = [[0, 0, 2, 0.62, 0, 6, '#5e3216'], [0, 0, 0.08, 0.6, 0, 150, '#8f5229'], [1.92, 0, 0.08, 0.6, 0, 150, '#8f5229'], [0.08, 0, 1.84, 0.06, 0, 150, '#5d3216']]; [0, 1, 2].forEach((r) => { o.push([0.07, 0.04, 1.86, 0.56, r * 48, 5, '#8a5a36']); o.push(...rowBooks(0.12, 1.88, 0.14, 0.4, r * 48 + 5, r * 4 + 1)); }); o.push([-0.03, -0.03, 2.06, 0.66, 144, 7, '#6b4426']); return o; },
  breadcase: () => { const o = [[0, 0, 1.2, 0.8, 0, 28, '#7a4f2b'], [0.04, 0.02, 1.12, 0.06, 28, 92, '#f2e4c8'], [0.04, 0.04, 1.12, 0.72, 58, 3, '#8a5a36'], [0.04, 0.04, 1.12, 0.72, 88, 3, '#8a5a36']];
    [28, 61, 91].forEach((z, r) => { o.push([0.12, 0.2, 0.5, 0.14, z, 11, '#d9964a'], [0.7, 0.2, 0.26, 0.26, z, 14, '#c98a3e']); if (r !== 1) o.push([0.2, 0.5, 0.2, 0.15, z, 8, '#e0a557'], [0.5, 0.5, 0.2, 0.15, z, 8, '#e0a557']); });
    o.push([0, 0.76, 1.2, 0.04, 28, 92, GLASS], [1.16, 0, 0.04, 0.8, 28, 92, GLASS], [-0.02, -0.02, 1.24, 0.84, 120, 8, '#6b4426'], [0.3, 0.2, 0.6, 0.1, 128, 12, '#f3ead8']); return o; },
  produce: () => { const o = [[0, 0, 1.6, 0.9, 0, 18, '#7a4f2b'], [0, 0, 1.6, 0.45, 18, 18, '#8a5a36']]; for (let i = 0; i < 6; i++) { o.push([0.1 + i * 0.24, 0.58, 0.19, 0.19, 18, 10, i % 2 ? '#e0953a' : '#c0392b'], [0.08 + i * 0.25, 0.1, 0.21, 0.21, 36, 12, i % 2 ? '#8bbf6a' : '#6aab70']); } return o; },
  rug: () => [[0, 0, 2.6, 1.8, 0, 1.5, '#8e3b3b'], [0.15, 0.15, 2.3, 1.5, 1.5, 0.6, '#e8c89a'], [0.28, 0.28, 2.04, 1.24, 2.1, 0.6, '#a24b4b'], [0.9, 0.6, 0.8, 0.6, 2.7, 0.6, '#d6a441']]
};
const DECO = { espresso: (W, D) => steam(0, -64, 0) + steam(-8, -64, 1.4), espresso2: () => steam(0, -76, 0) + steam(10, -76, 1.2) };

// ---------- objetos ----------
const lampDraw = () => '<ellipse cx="0" cy="-2" rx="14" ry="4" fill="#2b2e35"/><path d="M0 -112v110" stroke="#3b3f48" stroke-width="3"/><circle class="lamp-g" cx="0" cy="-104" r="40" fill="url(#glowG)"/><path d="M-14 -96l5 -20h18l5 20z" fill="#ffd9a0" stroke="#c9904a" stroke-width="1.4"/>';
const fernDraw = () => `<ellipse cx="0" cy="-3" rx="7" ry="2.6" fill="#6b4426"/><path d="M-14 22L0 0L14 22M0 0v22" stroke="#8a5a36" stroke-width="1.6" fill="none"/><path d="M-17 22h34l-4 17h-26z" fill="url(#potG)"/>${[-50, -25, 0, 25, 50].map((r, i) => `<path d="M0 40Q${r * 0.9} ${56 + (i % 2) * 8} ${r * 1.5} ${72 + i * 4}" fill="none" stroke="${i % 2 ? '#5ca262' : '#4f8f55'}" stroke-width="5" stroke-linecap="round"/>${leaf(r * 1.3, 62 + i * 4, 12, 6, r + 70, '#6aab70')}`).join('')}`;
const stoolDraw = () => `<g stroke="#4a2810" stroke-width="3.2" stroke-linecap="round"><path d="M-9 -24L-11 -1M9 -24L11 -1M-4 -26L-4 2M4 -22L5 3"/></g><ellipse cx="0" cy="-10" rx="10" ry="4" fill="none" stroke="#6e3c1c" stroke-width="2"/><path d="M-13 -30v5a13 5.5 0 0 0 26 0v-5z" fill="#8e231f"/><ellipse cx="0" cy="-30" rx="13" ry="5.5" fill="#c4362e"/><ellipse cx="-3" cy="-31.5" rx="7" ry="2.2" fill="#e0675c" opacity=".7"/><path d="M-13 -26a13 5.5 0 0 0 26 0" fill="none" stroke="#5e1512" stroke-width=".8" opacity=".6"/>`;
const lanDraw = () => '<ellipse cx="0" cy="-3" rx="6" ry="2.4" fill="#6b4426"/>' + old('lanterns').draw();
function old(id) { return OLD.find((i) => i.id === id); }
const spr = (id, o) => Object.assign({ kind: 'spr', draw: old(id).draw, vb: old(id).vb }, o);
const wall = (id, o) => { const it = old(id); return Object.assign({ kind: 'wall', draw: it.draw, vb: it.vb, w: it.vb[2], h: it.vb[3], wall: it.wall, x: it.x, y: it.y }, o); };
const box = (o) => Object.assign({ kind: 'box' }, o);

export const ITEMS = [
  box({ id: 'counter', name: 'Mostrador', cat: 'Muebles', desc: 'Madera clara con la encimera saliente. Une varios para hacer una barra larga.', price: 80, fp: [2, 1] }),
  box({ id: 'espresso', name: 'Cafetera', cat: 'Comida', desc: 'Cafetera de espresso en acero con tapa roja y su vapor.', price: 130, fp: [0.7, 0.8] }),
  box({ id: 'espresso2', name: 'Cafetera · nivel 2', cat: 'Comida', desc: 'Cafetera profesional azul petróleo y cobre, de dos salidas.', price: 280, fp: [1.1, 0.9] }),
  { kind: 'spr', id: 'stool', name: 'Taburete', cat: 'Muebles', desc: 'Taburete de bar con asiento rojo, para sentarse a la barra.', price: 30, fp: [0.5, 0.5], draw: stoolDraw, vb: [-18, -40, 36, 46] },
  box({ id: 'table1', name: 'Mesa con dos sillas (×2)', cat: 'Muebles', desc: 'Cada compra son dos mesas de madera con sus sillas y un cafecito.', price: 200, qty: 2, fp: [2.4, 1.3] }),
  box({ id: 'table2', name: 'Mesita baja con cojines (×2)', cat: 'Muebles', desc: 'Estilo kissaten, para té en el suelo. Cada compra son dos.', price: 170, qty: 2, fp: [2.2, 1.2] }),
  box({ id: 'sofa', name: 'Sofá granate', cat: 'Muebles', desc: 'Con brazos, respaldo y un cojín dorado.', price: 160, fp: [2.1, 0.95] }),
  box({ id: 'shelf', name: 'Estantería de libros', cat: 'Libros', desc: 'Tres baldas llenas de libros, en 3D. Compra todas las que quieras.', price: 140, fp: [2, 0.6] }),
  box({ id: 'breadcase', name: 'Vitrina de pan y bollería', cat: 'Comida', desc: 'Cristal, madera y croissants calentitos.', price: 180, fp: [1.2, 0.8] }),
  box({ id: 'produce', name: 'Puesto de fruta y verdura', cat: 'Comida', desc: 'Manzanas, naranjas y repollos en cajas.', price: 120, fp: [1.6, 0.9] }),
  box({ id: 'rug', name: 'Alfombra tejida', cat: 'Decoración', desc: 'Calienta el suelo y reúne las mesas.', price: 100, fp: [2.6, 1.8], flat: true }),
  spr('bread', { id: 'bread', name: 'Cesta de pan recién hecho', cat: 'Comida', desc: 'Barras crujientes y olor a mantequilla.', price: 45, fp: [0.9, 0.6] }),
  spr('monstera', { id: 'monstera', name: 'Monstera grande', cat: 'Plantas', desc: 'Hojas enormes que atrapan la luz de la ventana.', price: 70, fp: [0.9, 0.9] }),
  spr('cat', { id: 'cat', name: 'Gato blanco', cat: 'Compañía', desc: 'Se sienta mirando la calle. Muy buen cliente.', price: 130, fp: [0.6, 0.6] }),
  { kind: 'spr', id: 'lamp', name: 'Lámpara de pie', cat: 'Luz', desc: 'Luz cálida para leer.', price: 60, fp: [0.5, 0.5], draw: lampDraw, vb: [-44, -146, 88, 150] },
  { kind: 'hang', id: 'ferns', name: 'Helecho colgante', cat: 'Plantas', desc: 'Cuélgalo donde quieras, arriba del local.', price: 40, fp: [0.5, 0.5], draw: fernDraw, vb: [-76, -8, 152, 110] },
  { kind: 'hang', id: 'lanterns', name: 'Farolillo colgante', cat: 'Luz', desc: 'Papel cálido que parece flotar en el aire.', price: 35, fp: [0.5, 0.5], draw: lanDraw, vb: [-30, -6, 60, 100] },
  wall('lights', { id: 'lights', name: 'Guirnalda de luces', cat: 'Luz', desc: 'Lucecitas cálidas bajo la viga.', price: 80 }),
  wall('menu', { id: 'menu', name: 'Pizarra del menú', cat: 'Decoración', desc: 'Escrito a tiza con el pan y el café del día.', price: 40 }),
  wall('frames', { id: 'frames', name: 'Cuadros de pan y café', cat: 'Decoración', desc: 'Tres marcos de madera con dibujos sencillos.', price: 45 }),
  wall('cards', { id: 'cards', name: 'Vitrina de cartas', cat: 'Libros', desc: 'Expones tus cartas coleccionables favoritas.', price: 180 }),
  wall('noren', { id: 'noren', name: 'Cortina noren', cat: 'Decoración', desc: 'Tela azul con un círculo blanco.', price: 40 }),
  wall('loft', { id: 'loft', name: 'Altillo-librería', cat: 'Libros', desc: 'Una galería de madera con más estanterías, para la pared.', price: 600 })
];
export const CATS = ['Todo', 'Muebles', 'Comida', 'Plantas', 'Libros', 'Luz', 'Decoración', 'Compañía'];
const BY = Object.fromEntries(ITEMS.map((i) => [i.id, i]));
export const itemById = (id) => BY[id];
export const SNAP = 0.5;

// ---------- apilar: cafeteras y pan encima de muebles ----------
export const SURF = { counter: 38, table1: 39, table2: 21, breadcase: 128, produce: 36 };   // altura de la superficie
export const STACK = new Set(['espresso', 'espresso2', 'bread']);
export function surfaceAt(cx, cy, placed, selfU) {
  let best = null;
  (placed || []).forEach((p) => {
    if (p.s || p.u === selfU || !SURF[p.id] || p.on) return;
    const [w, d] = footprint(BY[p.id], p.r || 0);
    if (cx >= p.x - 0.05 && cx <= p.x + w + 0.05 && cy >= p.y - 0.05 && cy <= p.y + d + 0.05 && (!best || SURF[p.id] > SURF[best.id])) best = p;
  });
  return best;
}
export function liftOf(inst, placed) {
  if (!inst.on) return 0;
  const s = (placed || []).find((p) => p.u === inst.on && !p.s);
  return s ? SURF[s.id] || 0 : 0;
}

// tamaño en el suelo con el giro aplicado
export function footprint(it, r) { const [w, d] = it.fp || [0.5, 0.5]; return (r % 2) ? [d, w] : [w, d]; }

// dibujo local de un objeto (origen en su esquina del suelo) y su recuadro
function local(it, r) {
  if (it.kind === 'box') {
    const t = turn(PARTS[it.id](), it.fp, r), fp = t.fp;
    const sh = `<polygon points="${pts([p0(-0.05, -0.05), p0(fp[0] + 0.08, -0.05), p0(fp[0] + 0.08, fp[1] + 0.08), p0(-0.05, fp[1] + 0.08)])}" fill="rgba(60,35,10,${it.flat ? 0 : 0.2})" filter="url(#bl2)"/>`;
    const dec = DECO[it.id] ? `<g transform="translate(${f1(p0(fp[0] / 2, fp[1] / 2)[0])} ${f1(p0(fp[0] / 2, fp[1] / 2)[1])})">${DECO[it.id](fp[0], fp[1])}</g>` : '';
    return { svg: `${sh}<g stroke="rgba(40,20,5,.22)" stroke-width=".6" stroke-linejoin="round">${order(t.parts).map(part).join('')}</g>${dec}`, fp, ox: 0, oy: 0 };
  }
  const fp = footprint(it, r), flip = r % 2 === 1;
  const body = `<g${flip ? ' transform="scale(-1 1)"' : ''}>${it.draw()}</g>`;
  return { svg: body, fp, ox: it.kind === 'hang' ? 0 : p0(fp[0] / 2, fp[1] / 2)[0], oy: it.kind === 'hang' ? 0 : p0(fp[0] / 2, fp[1] / 2)[1] };
}
function ring(fp, ox, oy, on) {
  if (!on) return '';
  const q = [p0(0, 0), p0(fp[0], 0), p0(fp[0], fp[1]), p0(0, fp[1])].map((a) => [a[0] - ox, a[1] - oy]);
  return `<polygon points="${pts(q)}" fill="rgba(47,107,255,.14)" stroke="#2F6BFF" stroke-width="2.2" stroke-dasharray="6 4"/>`;
}

// miniatura para la tienda (con el mismo dibujo del local)
export function thumb(it) {
  if (it.kind === 'box') {
    const l = local(it, 0), [W, D] = l.fp;
    const xs = [p0(0, D)[0] - 6, p0(W, 0)[0] + 6], top = -(it.id === 'shelf' ? 160 : it.id === 'breadcase' ? 135 : it.flat ? 4 : 96);
    return `<svg class="th" viewBox="${f1(xs[0])} ${top} ${f1(xs[1] - xs[0])} ${f1(p0(W, D)[1] + 12 - top)}" aria-hidden="true">${l.svg}</svg>`;
  }
  const [x, y, w, h] = it.vb;
  return `<svg class="th" viewBox="${x} ${y} ${w} ${h}" aria-hidden="true">${it.draw()}</svg>`;
}

// ---------- la escena ----------
export function sceneSvg(o) {
  const W = o.room.w, D = o.room.d, sel = o.sel;
  // n: 0 = tarde (sol) … 1 = noche (luna). Se cambia en vivo con la variable CSS --n.
  const n = typeof o.night === 'number' ? Math.max(0, Math.min(1, o.night)) : (o.mood === 'noche' ? 1 : 0);
  const T = P(0, 0), L = P(0, D), R = P(W, 0), F = P(W, D);
  const Lt = [L[0], L[1] - WH], Rt = [R[0], R[1] - WH];

  // suelo de baldosas en damero (granate y crema)
  let floor = '';
  for (let i = 0; i < W; i++) for (let j = 0; j < D; j++) {
    floor += `<polygon points="${pts([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)])}" fill="${(i + j) % 2 ? '#86343a' : '#eddcba'}"/>`;
  }
  let grout = '';
  for (let k = 0; k <= D; k++) { const a1 = P(0, k), b1 = P(W, k); grout += `M${a1[0]} ${a1[1]}L${b1[0]} ${b1[1]}`; }
  for (let k = 0; k <= W; k++) { const a1 = P(k, 0), b1 = P(k, D); grout += `M${a1[0]} ${a1[1]}L${b1[0]} ${b1[1]}`; }
  floor += `<path d="${grout}" stroke="rgba(70,30,15,.22)" stroke-width="1.1" fill="none"/><polygon points="${pts([T, R, F, L])}" fill="url(#floorSheen)"/><polygon points="${pts([T, R, F, L])}" fill="url(#floorAO)"/>`;
  const slab = `<polygon points="${pts([L, F, [F[0], F[1] + 18], [L[0], L[1] + 18]])}" fill="#7a4220"/><polygon points="${pts([F, R, [R[0], R[1] + 18], [F[0], F[1] + 18]])}" fill="#5e3216"/><polyline points="${pts([L, F, R])}" fill="none" stroke="#a8652f" stroke-width="2"/>`;

  // ventana: el exterior de la tarde y el de la noche se funden con --n
  const dayOut = `<rect x="0" y="0" width="200" height="110" fill="url(#dayG)"/>${Array.from({ length: 6 }, (_, i) => `<ellipse cx="${20 + i * 34}" cy="${78 + (i * 9) % 16}" rx="${22 + (i % 3) * 6}" ry="${34 + (i % 2) * 8}" fill="${['#8fbf6a', '#6aa05a', '#a5cc78'][i % 3]}" opacity=".7" filter="url(#bl2)"/>`).join('')}<circle cx="160" cy="30" r="16" fill="#fff4c4" filter="url(#bl2)"/>`;
  const nightOut = `<rect x="0" y="0" width="200" height="110" fill="url(#nightG)"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${(i * 37) % 196 + 2}" cy="${(i * 23) % 50 + 4}" r="${0.6 + (i % 3) * 0.4}" fill="#fff" opacity=".8"/>`).join('')}<circle cx="156" cy="28" r="11" fill="#f4f0dc"/><circle cx="161" cy="24" r="10" fill="#26345c"/>${Array.from({ length: 9 }, (_, i) => `<circle cx="${14 + i * 22}" cy="${78 + (i * 17) % 22}" r="${4 + (i % 3) * 2}" fill="${['#ffd27a', '#ff9a6a', '#9ad0ff'][i % 3]}" opacity=".6" filter="url(#bl2)"/>`).join('')}<g class="rain" stroke="#bcd3f0" stroke-width="1.2" stroke-linecap="round">${Array.from({ length: 22 }, (_, i) => `<line x1="${6 + i * 9}" y1="${(i * 11) % 40}" x2="${3 + i * 9}" y2="${16 + (i * 11) % 40}" style="animation-delay:${(i % 6) * 0.15}s"/>`).join('')}</g>`;
  const win = `<g transform="translate(62 24)"><rect x="-9" y="-9" width="218" height="128" rx="4" fill="#6e3c1c"/><rect x="-5" y="-5" width="210" height="120" rx="2" fill="#9a5a2c"/><g clip-path="url(#winClip)"><g class="dl">${dayOut}</g><g class="nl">${nightOut}</g></g><rect x="0" y="0" width="200" height="110" fill="url(#glassG)"/><path d="M67 0v110M133 0v110M0 55h200" stroke="#7a4220" stroke-width="5"/><path d="M67 0v110M133 0v110M0 55h200" stroke="#b87a45" stroke-width="1.2" transform="translate(-1 -1)"/><rect x="-12" y="110" width="224" height="9" rx="2" fill="#a8652f"/><rect x="-12" y="117" width="224" height="3" fill="#5e3216"/><rect class="dl" x="0" y="0" width="200" height="110" fill="rgba(255,235,170,.22)"/></g>`;

  // zócalo de madera con paneles, moldura y rodapié
  const wains = (len, c1, c2) => {
    let pnl = '';
    for (let x = 10; x + 46 <= len - 6; x += 62) pnl += `<rect x="${x}" y="128" width="52" height="48" rx="2" fill="${c2}" opacity=".55"/><rect x="${x + 4}" y="132" width="44" height="40" rx="1.5" fill="${c1}"/><path d="M${x + 4} 172V132H${x + 48}" stroke="rgba(255,225,180,.28)" stroke-width="1.2" fill="none"/><path d="M${x + 48} 132V172H${x + 4}" stroke="rgba(40,18,5,.3)" stroke-width="1.2" fill="none"/>`;
    return `<rect x="0" y="116" width="${len}" height="74" fill="${c1}"/>${pnl}<rect x="0" y="112" width="${len}" height="9" fill="${c2}"/><rect x="0" y="112" width="${len}" height="2" fill="rgba(255,225,180,.35)"/><rect x="0" y="180" width="${len}" height="10" fill="#4a2810"/><rect x="0" y="180" width="${len}" height="1.5" fill="rgba(255,225,180,.25)"/>`;
  };
  const crown = (len) => `<rect x="0" y="0" width="${len}" height="13" fill="#6e3c1c"/><rect x="0" y="13" width="${len}" height="5" fill="#a8652f"/><rect x="0" y="18" width="${len}" height="2" fill="rgba(60,28,8,.3)"/>`;
  const plaster = (len) => `${Array.from({ length: Math.floor(len / 14) }, (_, i) => `<rect x="${i * 14}" y="20" width="7" height="92" fill="rgba(150,90,40,.05)"/>`).join('')}<rect x="0" y="20" width="${len}" height="92" fill="url(#wallShade)"/>`;
  const onWall = (side) => (o.placed || []).filter((i) => !i.s && BY[i.id] && BY[i.id].kind === 'wall' && (i.wall || 'R') === side).map((i) => {
    const it = BY[i.id], on = sel === i.u;
    return `<g transform="translate(${f1(i.x)} ${f1(i.y)})"><g class="mv${i.u === o.just ? ' ci new' : ''}" data-u="${i.u}">${on ? `<rect x="-4" y="-4" width="${it.w + 8}" height="${it.h + 8}" fill="rgba(47,107,255,.14)" stroke="#2F6BFF" stroke-width="2.2" stroke-dasharray="6 4"/>` : ''}${it.draw()}</g></g>`;
  }).join('');
  const lenL = D * 50, lenR = W * 50;
  const door = `<g transform="translate(280 62)"><rect x="-8" y="-4" width="76" height="132" rx="4" fill="#6e3c1c"/><rect x="-4" y="0" width="68" height="128" rx="2" fill="#a8652f"/><rect x="2" y="6" width="56" height="120" fill="#2f5a46"/><rect x="8" y="12" width="44" height="50" rx="22" ry="20" fill="#cfe3ee"/><rect x="8" y="12" width="44" height="50" rx="22" ry="20" fill="url(#glassG)"/><path d="M30 12v50M8 40h44" stroke="#6e3c1c" stroke-width="2.5"/><rect x="8" y="70" width="44" height="50" rx="2" fill="#27493a" stroke="#1d3a2d"/><rect x="14" y="76" width="32" height="38" rx="1" fill="none" stroke="rgba(255,255,255,.12)"/><circle cx="48" cy="92" r="3.2" fill="#d4ac4e"/></g>`;
  const sign = `<g transform="translate(270 34)"><rect x="0" y="0" width="80" height="22" rx="5" fill="#3a1c0c" stroke="#d4ac4e" stroke-width="2"/><text x="40" y="15.5" font-size="11" text-anchor="middle" fill="#ffc66b" font-family="Georgia,serif" font-weight="700" letter-spacing="1.6">ABIERTO</text><g class="nl"><rect x="0" y="0" width="80" height="22" rx="5" fill="none" stroke="#ffb347" stroke-width="2.4"/><text x="40" y="15.5" font-size="11" text-anchor="middle" fill="#fff6d6" font-family="Georgia,serif" font-weight="700" letter-spacing="1.6">ABIERTO</text></g></g>`;
  const signGlow = '<g transform="translate(270 34)"><rect x="-4" y="-4" width="88" height="30" rx="8" fill="none" stroke="#ffb347" stroke-width="6" opacity=".55" filter="url(#bl6)"/></g>';
  const wL = `<g transform="matrix(-1 .5 0 1 450 40)"><rect width="${lenL}" height="190" fill="url(#wallLG)"/>${plaster(lenL)}${wains(lenL, '#8f5229', '#6e3c1c')}${win}${crown(lenL)}${onWall('L')}</g>`;
  const wR = `<g transform="matrix(1 .5 0 1 450 40)"><rect width="${lenR}" height="190" fill="url(#wallRG)"/>${plaster(lenR)}${wains(lenR, '#7a4220', '#5e3216')}${door}${sign}${crown(lenR)}${onWall('R')}</g>`;
  const ends = `<polygon points="${pts([L, Lt, [Lt[0] - 12, Lt[1] - 6], [L[0] - 12, L[1] - 6]])}" fill="#b87a45"/><polygon points="${pts([R, Rt, [Rt[0] + 12, Rt[1] - 6], [R[0] + 12, R[1] - 6]])}" fill="#8f5229"/>`;
  const corner = `<rect x="${CX - 5}" y="${CY - WH}" width="10" height="${WH}" fill="#7a4220"/><rect x="${CX - 5}" y="${CY - WH}" width="3" height="${WH}" fill="rgba(255,225,180,.25)"/>`;

  // objetos del suelo ordenados por profundidad; los colgantes encima
  const items = (o.placed || []).filter((i) => !i.s && BY[i.id] && ['box', 'spr', 'hang'].includes(BY[i.id].kind));
  const lights = [];
  const drawn = items.map((i) => {
    const it = BY[i.id], l = local(it, i.r || 0), on = sel === i.u, [w, d] = l.fp, lift = liftOf(i, o.placed);
    const [px, py0] = P(i.x, i.y), py = py0 - lift, cls = 'mv' + (i.u === o.just ? ' ci new' : '');
    let g;
    if (it.kind === 'hang') {
      const [cx, cy] = P(i.x + w / 2, i.y + d / 2);
      if (it.id === 'lanterns') lights.push([cx, cy, cy - HANG + 46, 1]);
      g = `<g transform="translate(${f1(cx)} ${f1(cy)})"><g class="${cls}" data-u="${i.u}">${ring(l.fp, p0(w / 2, d / 2)[0], p0(w / 2, d / 2)[1], on)}${on ? `<line x1="0" y1="${-HANG}" x2="0" y2="0" stroke="#2F6BFF" stroke-dasharray="3 4" opacity=".5"/>` : ''}<g transform="translate(0 ${-HANG})"><g class="sway" style="animation-delay:${(i.x * 3) % 2}s">${l.svg}</g></g></g></g>`;
    } else if (it.kind === 'spr') {
      const [cx, cy0] = P(i.x + w / 2, i.y + d / 2), cy = cy0 - lift;
      if (it.id === 'lamp') lights.push([cx, cy, cy - 104, 1.15]);
      g = `<g transform="translate(${f1(cx)} ${f1(cy)})"><g class="${cls}" data-u="${i.u}">${ring(l.fp, l.ox, l.oy, on)}<ellipse cx="0" cy="2" rx="${f1(w * 28)}" ry="${f1(w * 10)}" fill="rgba(50,22,6,.3)" filter="url(#bl2)"/>${l.svg}</g></g>`;
    } else {
      g = `<g transform="translate(${f1(px)} ${f1(py)})"><g class="${cls}" data-u="${i.u}">${ring(l.fp, 0, 0, on)}${l.svg}</g></g>`;
    }
    let key = it.kind === 'hang' ? 5000 : it.flat ? -1000 : i.x + w / 2 + i.y + d / 2;
    if (lift) { const su = o.placed.find((p) => p.u === i.on), sf = footprint(BY[su.id], su.r || 0); key = su.x + sf[0] / 2 + su.y + sf[1] / 2 + 0.01 + (i.x + i.y) * 0.001; }
    return [key, g];
  }).sort((a, b) => a[0] - b[0]).map((a) => a[1]).join('');

  // luz de la tarde por la ventana y polvo flotando (se apaga al anochecer)
  const shafts = `<g class="dl" filter="url(#bl6)" style="mix-blend-mode:screen;pointer-events:none"><polygon points="370,134 244,200 470,420 640,330" fill="url(#shaftG)"/><polygon points="296,168 244,200 330,392 400,360" fill="url(#shaftG)" opacity=".7"/>${Array.from({ length: 16 }, (_, i) => `<circle class="dust" style="animation-delay:${-i * 0.7}s;animation-duration:${9 + (i % 5)}s" cx="${300 + (i * 29) % 240}" cy="${230 + (i * 41) % 150}" r="${1 + (i % 3) * 0.6}" fill="#fff3c8"/>`).join('')}</g>`;
  const big = 'x="-800" y="-400" width="2600" height="1600"';
  const tint = `<rect class="dl" ${big} fill="url(#dayTint)" style="pointer-events:none"/><rect class="nl" ${big} fill="url(#nightTint)" style="pointer-events:none"/>`;
  // luces cálidas: más fuertes de noche (no se oscurecen con el tinte)
  const glow = `<g class="lit" style="mix-blend-mode:screen;pointer-events:none">${lights.map(([fx, fy, by, k]) => `<ellipse cx="${f1(fx)}" cy="${f1(fy + 4)}" rx="${f1(95 * k)}" ry="${f1(46 * k)}" fill="url(#poolG)"/><circle cx="${f1(fx)}" cy="${f1(by)}" r="${f1(46 * k)}" fill="url(#bulbG)"/>`).join('')}<g transform="matrix(1 .5 0 1 450 40)">${signGlow}</g><g transform="matrix(-1 .5 0 1 450 40)"><rect x="62" y="24" width="200" height="110" fill="url(#winNight)"/></g></g>`;
  const vx = CX - 50 * D - 40, vw = 50 * (W + D) + 80, vy = CY - WH - 44, vh = CY + 25 * (W + D) + 18 + 44 - vy;
  return `<svg class="cf-svg${o.edit ? ' edit' : ''}" style="--n:${n};min-width:${o.zoom ? Math.round(vw * 1.2) : 0}px" viewBox="${vx} ${vy} ${vw} ${vh}" role="img" aria-label="Tu cafetería vista en 3D">
    <defs>
      <linearGradient id="wallLG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f1dfbc"/><stop offset="1" stop-color="#e2c79a"/></linearGradient>
      <linearGradient id="wallRG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dcbf8e"/><stop offset="1" stop-color="#c9a873"/></linearGradient>
      <linearGradient id="wallShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5e3216" stop-opacity=".18"/><stop offset=".35" stop-color="#5e3216" stop-opacity="0"/></linearGradient>
      <linearGradient id="dayG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#f7c978"/></linearGradient>
      <linearGradient id="nightG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141c36"/><stop offset="1" stop-color="#34456e"/></linearGradient>
      <linearGradient id="shaftG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></linearGradient>
      <linearGradient id="shF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2a1004" stop-opacity=".22"/></linearGradient>
      <linearGradient id="shT" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <radialGradient id="floorSheen" cx=".28" cy=".3" r=".7"><stop offset="0" stop-color="#fff2cf" stop-opacity=".28"/><stop offset="1" stop-color="#fff2cf" stop-opacity="0"/></radialGradient>
      <linearGradient id="floorAO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1004" stop-opacity=".28"/><stop offset=".25" stop-color="#2a1004" stop-opacity="0"/><stop offset="1" stop-color="#2a1004" stop-opacity=".12"/></linearGradient>
      <radialGradient id="dayTint" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#ffb347" stop-opacity="0"/><stop offset="1" stop-color="#7a3d10" stop-opacity=".35"/></radialGradient>
      <radialGradient id="nightTint" cx=".5" cy=".55" r=".8"><stop offset=".2" stop-color="#1c2a5a" stop-opacity=".32"/><stop offset="1" stop-color="#0b1230" stop-opacity=".78"/></radialGradient>
      <radialGradient id="poolG"><stop offset="0" stop-color="#ffc66b" stop-opacity=".55"/><stop offset=".6" stop-color="#ff9a3c" stop-opacity=".16"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>
      <radialGradient id="bulbG"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset=".35" stop-color="#ffc66b" stop-opacity=".45"/><stop offset="1" stop-color="#ffc66b" stop-opacity="0"/></radialGradient>
      <linearGradient id="winNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f8fd6" stop-opacity=".18"/><stop offset="1" stop-color="#6f8fd6" stop-opacity=".05"/></linearGradient>
      <clipPath id="winClip"><rect x="0" y="0" width="200" height="110"/></clipPath>
    </defs>
    <rect class="dl" ${big} fill="#f4e2b8"/><rect class="nl" ${big} fill="#10162c"/>
    ${floor}${slab}${wL}${wR}${ends}${corner}${drawn}${shafts}${tint}${glow}
    <rect ${big} filter="url(#grain)" opacity=".12" style="mix-blend-mode:multiply;pointer-events:none"/>
  </svg>`;
}

// conversiones pantalla → suelo / pared (para arrastrar)
export const toGrid = (x, y) => { const a = (x - CX) / 50, b = (y - CY) / 25; return [(a + b) / 2, (b - a) / 2]; };
export const toWall = (x, y) => { const side = x < CX ? 'L' : 'R', u = side === 'L' ? CX - x : x - CX; return { side, u, v: y - 40 - 0.5 * u }; };
export const WALL_H = WH;
