// Premios como juego: una cafetería tranquila (estilo kissaten japonesa) que haces crecer con tus monedas,
// y cartas coleccionables de los conceptos que has estudiado.
import * as store from './store.js';
import * as ambient from './ambient.js';
import { OP_CARDS } from './content/onepiece.js';
import { ITEMS, CATS, itemById, defsSvg, thumb, sceneSvg, footprint, toGrid, toWall, WALL_H, P, SURF, STACK, surfaceAt, liftOf } from './cafe3d.js';
const reduce = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- niveles de la cafetería (por lo gastado en ella) ----------
const LEVELS = [
  { n: 1, at: 0, name: 'Puesto de barrio' },
  { n: 2, at: 120, name: 'Cafetería pequeña' },
  { n: 3, at: 400, name: 'Kissaten' },
  { n: 4, at: 900, name: 'Cafetería-librería' },
  { n: 5, at: 1600, name: 'Gran kissaten' }
];
export function cafeLevel() {
  const sp = store.get().cafe.spent || 0;
  let cur = LEVELS[0];
  LEVELS.forEach((l) => { if (sp >= l.at) cur = l; });
  const next = LEVELS.find((l) => l.n === cur.n + 1) || null;
  return { cur, next, spent: sp };
}

const S = { just: null, pack: null, open: null, idx: 0, cat: 'Todo', zoom: false, sel: null, edit: false };
const cf = () => store.get().cafe;
const today = () => store.today();
const coin = '<svg class="coin" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#f1c24b" stroke="#c9902a" stroke-width="1.2"/><circle cx="8" cy="8" r="3.6" fill="none" stroke="#c9902a" stroke-width="1.2"/></svg>';
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const have = (id) => cf().placed.filter((p) => p.id === id).length;
const boxed = (id) => cf().placed.filter((p) => p.id === id && p.s).length;

// ---------- colocar ----------
const PREF = { counter: [1, 0.1], espresso: [3.4, 0.1], espresso2: [3.4, 0.1], shelf: [4.4, 0.05], breadcase: [0.1, 3], produce: [5.2, 0.1], sofa: [0.4, 4.2], table1: [3, 3], table2: [4.4, 4.6], stool: [1.4, 1.5], rug: [2.6, 2.8], bread: [2.5, 1.5], monstera: [0.4, 5.6], cat: [5.2, 2.6], lamp: [2.8, 4.2], ferns: [2, 2], lanterns: [3, 3] };
function overlap(a, b) { return a[0] < b[0] + b[2] - 0.01 && b[0] < a[0] + a[2] - 0.01 && a[1] < b[1] + b[3] - 0.01 && b[1] < a[1] + a[3] - 0.01; }
function rectOf(p) { const it = itemById(p.id), [w, d] = footprint(it, p.r || 0); return [p.x, p.y, w, d]; }
function spot(id, placed, room) {
  const it = itemById(id);
  if (it.kind === 'wall') {
    const len = (s) => (s === 'L' ? room.d : room.w) * 50, side = it.wall || 'R';
    const hit = (s, u) => placed.some((p) => !p.s && itemById(p.id) && itemById(p.id).kind === 'wall' && (p.wall || 'R') === s && Math.abs(p.x - u) < it.w * 0.9 && Math.abs(p.y - it.y) < it.h * 0.9);
    for (const s of [side, side === 'L' ? 'R' : 'L']) for (let u = s === side ? it.x : 6; u <= len(s) - it.w; u += 20) if (!hit(s, u)) return { wall: s, x: u, y: it.y };
    return { wall: side, x: it.x, y: it.y };
  }
  const [w, d] = it.fp, pref = PREF[id] || [2, 3], cand = [];
  for (let x = 0; x <= room.w - w + 0.001; x += 0.5) for (let y = 0; y <= room.d - d + 0.001; y += 0.5) cand.push([x, y, Math.hypot(x - pref[0], y - pref[1])]);
  cand.sort((a, b) => a[2] - b[2]);
  const others = placed.filter((p) => !p.s && itemById(p.id) && (itemById(p.id).kind === 'box' || itemById(p.id).kind === 'spr') && !itemById(p.id).flat).map(rectOf);
  const flat = it.flat, hang = it.kind === 'hang';
  for (const [x, y] of cand) { if (flat || hang || !others.some((r) => overlap([x, y, w, d], r))) return { x, y }; }
  return { x: pref[0], y: pref[1] };
}
function clampInst(p, room) {
  const it = itemById(p.id);
  if (it.kind === 'wall') { const len = (p.wall === 'L' ? room.d : room.w) * 50; p.x = clamp(Math.round(p.x / 5) * 5, 0, Math.max(0, len - it.w)); p.y = clamp(Math.round(p.y / 5) * 5, 14, WALL_H - it.h - 4); return; }
  const [w, d] = footprint(it, p.r || 0);
  p.x = clamp(Math.round(p.x * 2) / 2, 0, room.w - w); p.y = clamp(Math.round(p.y * 2) / 2, 0, room.d - d);
}
function migrate() {
  if ((cf().v || 0) >= 2) return;
  store.update((st) => {
    const c = st.cafe; c.placed = c.placed || []; c.room = c.room || { w: 7, d: 7 };
    const map = { stools: ['stool', 'stool', 'stool'], table1: ['table1', 'table1'], table2: ['table2', 'table2'], reading: ['sofa', 'lamp'], bookwall: ['shelf'], ferns: ['ferns', 'ferns'], lanterns: ['lanterns', 'lanterns', 'lanterns'] };
    const put = (id, s) => { if (!itemById(id)) return; const sp = spot(id, c.placed, c.room); c.placed.push(Object.assign({ u: uid(), id, r: 0 }, sp, s ? { s: 1 } : {})); };
    if (!c.placed.some((p) => p.id === 'counter')) put('counter');
    Object.keys(c.items || {}).forEach((k) => { (map[k] || [k]).forEach((id) => put(id, (c.hidden || {})[k])); });
    c.v = 2;
  });
}

// ---------- interfaz ----------
function shopHtml(esc) {
  const co = store.coins();
  return ITEMS.filter((i) => S.cat === 'Todo' || i.cat === S.cat).map((i) => {
    const n = have(i.id), b = boxed(i.id);
    return `<li class="shop-i${n ? ' has' : ''}"><div class="shop-th">${thumb(i)}</div><b>${esc(i.name)}</b><span class="muted sm">${esc(i.desc)}</span>${n ? `<span class="sm own">Tienes ${n}${b ? ' · ' + b + ' guardado' + (b > 1 ? 's' : '') : ''}</span>` : ''}
      <button class="btn ${co >= i.price ? 'dark' : 'ghost'} sm" data-buy="${i.id}"${co >= i.price ? '' : ' disabled'}>${coin} ${i.price}${i.qty ? ' · ×' + i.qty : ''}</button>${b ? `<button class="btn ghost sm" data-unbox="${i.id}">Sacar del baúl</button>` : ''}</li>`;
  }).join('');
}
function roomCost() { const r = cf().room; return 250 + 150 * (((r.w - 7) + (r.d - 7)) / 2); }
function cafeTab(esc) {
  const lv = cafeLevel(), co = store.coins(), r = cf().room;
  const pct = lv.next ? Math.min(100, ((lv.spent - lv.cur.at) / (lv.next.at - lv.cur.at)) * 100) : 100;
  const tip = 4 + 3 * lv.cur.n, tipped = cf().tip === today();
  const st = store.settings(), snd = st.sound, nv = nightOf(st), maxed = (s) => r[s] >= 13;
  return `${defsSvg()}<div class="cf-top"><div class="cf-coins" aria-label="Monedas">${coin} <b class="mono">${co}</b> monedas</div>
      <div class="cf-lvl"><span class="eyebrow">NIVEL ${lv.cur.n} · ${esc(lv.cur.name.toUpperCase())}</span><div class="cf-bar" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
      <span class="muted sm">${lv.next ? 'Gasta ' + (lv.next.at - lv.spent) + ' monedas más para ser «' + esc(lv.next.name) + '»' : 'Has llegado al máximo.'}</span></div></div>
    <div class="cf-dn${nv > 0.5 ? ' moon' : ''}" style="--n:${nv}"><span class="cf-dn-ico sun" aria-hidden="true">☀</span><input type="range" id="cfdn" min="0" max="100" step="1" value="${Math.round(nv * 100)}" aria-label="De la tarde a la noche: desliza del sol a la luna" aria-valuetext="${nv > 0.5 ? 'Noche' : 'Tarde'}"><span class="cf-dn-ico moon" aria-hidden="true">☾</span></div>
    <div class="cf-scene${S.zoom ? ' zoom' : ''}" id="cfscene"></div><div class="cf-tool" id="cftool"></div>
    <div class="row cf-actions"><button class="btn ${S.edit ? 'dark' : 'ghost'} sm" data-edit="1" aria-pressed="${S.edit}">${S.edit ? 'Terminar de decorar' : 'Decorar: mover y girar'}</button><button class="btn ghost sm" data-zoom="1" aria-pressed="${S.zoom}">${S.zoom ? 'Ver entera' : 'Ampliar'}</button>
      <button class="btn ghost sm" data-tip="1"${tipped ? ' disabled' : ''}>${tipped ? 'Propinas de hoy recogidas' : 'Recoger propinas (+' + tip + ')'}</button>
      <button class="btn ghost sm" data-snd="1" aria-pressed="${!!snd}">${snd ? 'Sonido: activado' : 'Sonido ambiente: apagado'}</button></div>
    <div class="card"><span class="eyebrow">AMPLIAR EL LOCAL · ${r.w}×${r.d}</span><p class="muted sm">Añade un cuadrado más grande a un lado. Tus objetos se quedan donde están.</p>
      <div class="row"><button class="btn ${co >= roomCost() ? 'dark' : 'ghost'} sm" data-grow="w"${co < roomCost() || maxed('w') ? ' disabled' : ''}>${maxed('w') ? 'Derecha: máximo' : 'Ampliar a la derecha · ' + roomCost()}</button><button class="btn ${co >= roomCost() ? 'dark' : 'ghost'} sm" data-grow="d"${co < roomCost() || maxed('d') ? ' disabled' : ''}>${maxed('d') ? 'Izquierda: máximo' : 'Ampliar a la izquierda · ' + roomCost()}</button></div></div>
    <div class="card cf-shop"><span class="eyebrow">TIENDITA · ELIGE LO QUE QUIERAS</span><p class="muted sm">Las monedas son tus XP. Compra lo que quieras, las veces que quieras. Luego pulsa «Decorar» para moverlo y girarlo.</p>
      <div class="cf-cats" role="tablist">${CATS.map((c) => `<button class="chip${S.cat === c ? ' on' : ''}" data-cat="${c}">${c}</button>`).join('')}</div>
      <ul class="shop">${shopHtml(esc)}</ul></div>`;
}

// ---------- cartas ----------
const price = () => store.gold().price;
function allCards() {
  return OP_CARDS.map((c, i) => Object.assign({ n: i + 1, done: true }, c));
}
function rarityOf(id) {
  let h = 0; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  const r = h % 100;
  return r < 62 ? 0 : r < 88 ? 1 : r < 98 ? 2 : 3;
}
const RAR = ['Común', 'Rara', 'Épica', 'Holo'];
// Solo las comunes pueden repetirse: raras, épicas y holo salen solo si aún no las tienes.
function drawPack(pool, owned, taken) {
  const roll = Math.random() * 100, want = roll < 70 ? 0 : roll < 90 ? 1 : roll < 97 ? 2 : 3;   // 70 % común · 20 % rara · 7 % épica · 3 % holo
  const fresh = (c) => !owned[c.id] && !taken[c.id];
  let sub = want ? pool.filter((c) => c.rar === want && fresh(c)) : [];
  if (!sub.length) sub = pool.filter((c) => c.rar === 0 && !taken[c.id]);
  if (!sub.length) sub = pool.filter((c) => c.rar === 0);
  const c = sub[Math.floor(Math.random() * sub.length)]; taken[c.id] = 1; return c;
}
function cardFace(c, esc, extra) {
  return `<div class="tcg op r${c.rar}${extra || ''}"><span class="tcg-r">${RAR[c.rar]} · Nº ${String(c.n).padStart(2, '0')}</span><span class="op-img"><img src="${c.img}" alt="" loading="lazy" decoding="async"></span><p class="op-f">${esc(c.f)}</p></div>`;
}
function cardsTab(ctx, esc) {
  const s = store.get(), co = store.coins();
  const pool = allCards(), got = s.cafe.cards || {};
  const own_n = pool.filter((c) => got[c.id]).length;
  const g = store.gold(), can = pool.length > 0 && co >= g.price;
  let packHtml = '';
  if (S.pack) {
    const tag = (c) => (c.fresh ? '<em class="nuevo">¡Nueva!</em>' : '<em class="rep">Repetida (+5)</em>');
    if (S.idx < S.pack.length) {
      packHtml = `<div class="pack-open" aria-live="polite"><p class="muted sm pk-hint">Toca la carta para girarla. Vuelve a tocar para ver la siguiente.</p>
        <div class="pack-stack">${S.pack.map((c, i) => `<button class="flip st${c.card.rar === 3 ? ' holo' : ''}${i < S.idx ? ' gone' : ''}${S.open[i] ? ' on' : ''}" style="--k:${i - S.idx};z-index:${10 - i}" data-flip="${i}" aria-label="Carta ${i + 1} de ${S.pack.length}"${i === S.idx ? '' : ' tabindex="-1"'}><span class="fl-in"><span class="fl-back"><i></i></span><span class="fl-front">${cardFace(c.card, esc)}${tag(c)}</span></span>${c.card.rar === 3 ? '<span class="burst" aria-hidden="true"></span>' : ''}</button>`).join('')}</div>
        <p class="pk-count mono">${S.idx + 1} / ${S.pack.length}</p></div>`;
    } else {
      packHtml = `<div class="pack-open done" aria-live="polite"><p class="muted sm">Este sobre te ha dado:</p><div class="pack-row">${S.pack.map((c) => `<div class="pk-mini">${cardFace(c.card, esc)}${tag(c)}</div>`).join('')}</div>
      <div class="row"><button class="btn dark sm" data-closepack="1">Guardar en la colección</button></div></div>`;
    }
  }
  const grid = pool.map((c) => got[c.id]
    ? `<li><button class="cc op r${c.rar}" data-cc="${c.id}" aria-label="Ver carta Nº ${c.n} en grande"><span class="op-img"><img src="${c.img}" alt="" loading="lazy" decoding="async"></span><p class="op-f">${esc(c.f)}</p><span class="op-m">${RAR[c.rar]}${got[c.id] > 1 ? ' · x' + got[c.id] : ''}</span></button></li>`
    : `<li><div class="cc op empty"><b>?</b><span>Nº ${String(c.n).padStart(2, '0')}</span></div></li>`).join('');
  return `<div class="cf-top"><div class="cf-coins">${coin} <b class="mono">${co}</b> monedas</div>
      <div class="cf-lvl"><span class="eyebrow">COLECCIÓN</span><span class="muted sm">${own_n} de ${pool.length} cartas de One Piece</span></div></div>
    ${packHtml || `<div class="card pack-shop"><div><span class="eyebrow">SOBRE DE 3 CARTAS · ONE PIECE</span><p class="muted sm">Cada sobre trae 3 dibujos al azar. Solo las comunes se repiten. Las épicas y las holo salen muy poco: ¡a ver si te tocan tus favoritas!</p></div>
      <button class="btn ${can ? 'dark' : 'ghost'}" data-open="1"${can ? '' : ' disabled'} aria-label="Abrir sobre por ${g.price} monedas${g.on ? ', rebajado de 60' : ''}">${coin} ${g.on ? '<s class="old-p">60</s> ' : ''}${g.price} · Abrir sobre</button>
      ${g.on ? `<p class="gold-on">★ Racha de oro: sobres a ${g.price} mientras sigas tu racha</p>` : `<div class="gold-prog"><span>Racha de oro: sobres a 35</span><span class="mono">${Math.min(g.days, 26)}/26 días · ${Math.min(g.rounds, 4)}/4 rondas de Recordar</span><i style="--p:${Math.min(1, (Math.min(g.days, 26) / 26) * 0.75 + (Math.min(g.rounds, 4) / 4) * 0.25)}"></i></div>`}</div>`}
    <ul class="cc-grid">${grid}</ul>`;
}



const nightOf = (st) => (typeof st.night === 'number' ? st.night : st.mood === 'noche' ? 1 : 0);

// ---------- montaje ----------
function bindScene(host, ctx) {
  const box = host.querySelector('#cfscene'), tool = host.querySelector('#cftool');
  const draw = () => { box.innerHTML = sceneSvg({ placed: cf().placed, room: cf().room, night: nightOf(store.settings()), sel: S.sel, edit: S.edit, zoom: S.zoom, just: S.just }); S.just = null; };
  const drawTool = () => {
    const inst = cf().placed.find((p) => p.u === S.sel), it = inst && itemById(inst.id);
    tool.innerHTML = !S.edit ? '' : inst ? `<div class="cf-sel"><b>${ctx.esc(it.name)}</b><span class="row"><button class="btn ghost sm" data-rot="1"${it.kind === 'wall' ? ' disabled' : ''}>Girar ⟳</button><button class="btn ghost sm" data-box="1">Guardar en el baúl</button><button class="btn dark sm" data-done="1">Listo</button></span></div>` : '<p class="muted sm cf-hint">Toca un objeto y arrástralo donde quieras. Se encaja en el suelo para que quede recto.</p>';
    tool.querySelector('[data-rot]') && (tool.querySelector('[data-rot]').onclick = () => { store.update((st) => { const p = st.cafe.placed.find((q) => q.u === S.sel); if (p) { p.r = ((p.r || 0) + 1) % 4; clampInst(p, st.cafe.room); st.cafe.placed.forEach((k) => { if (k.on === p.u) { const [w, d] = footprint(itemById(k.id), k.r || 0), sf = surfaceAt(k.x + w / 2, k.y + d / 2, st.cafe.placed, k.u); if (!sf || sf.u !== p.u) delete k.on; } }); if (STACK.has(p.id)) { const [w, d] = footprint(itemById(p.id), p.r || 0), sf = surfaceAt(p.x + w / 2, p.y + d / 2, st.cafe.placed, p.u); if (sf) p.on = sf.u; else delete p.on; } } }); draw(); drawTool(); });
    tool.querySelector('[data-box]') && (tool.querySelector('[data-box]').onclick = () => { store.update((st) => { const p = st.cafe.placed.find((q) => q.u === S.sel); if (p) { p.s = 1; delete p.on; st.cafe.placed.forEach((k) => { if (k.on === p.u) delete k.on; }); } }); S.sel = null; draw(); drawTool(); });
    tool.querySelector('[data-done]') && (tool.querySelector('[data-done]').onclick = () => { S.sel = null; draw(); drawTool(); });
  };
  draw(); drawTool();
  const gp = (inst, placed) => { const it = itemById(inst.id); if (it.kind === 'wall') return `translate(${inst.x} ${inst.y})`; const [w, d] = footprint(it, inst.r || 0), q = it.kind === 'box' ? P(inst.x, inst.y) : P(inst.x + w / 2, inst.y + d / 2); return `translate(${q[0].toFixed(1)} ${(q[1] - liftOf(inst, placed || cf().placed)).toFixed(1)})`; };
  // ¿está encima de un mueble? (solo cafeteras y pan)
  const restOn = (c) => { if (!STACK.has(c.id)) { delete c.on; return; } const [w, d] = footprint(itemById(c.id), c.r || 0), s = surfaceAt(c.x + w / 2, c.y + d / 2, cf().placed, c.u); if (s) c.on = s.u; else delete c.on; };
  let drag = null;
  box.onpointerdown = (e) => {
    if (!S.edit) return;
    const g = e.target.closest && e.target.closest('[data-u]');
    if (!g) { if (S.sel) { S.sel = null; draw(); drawTool(); } return; }
    const svg = box.querySelector('svg'), inst = cf().placed.find((p) => p.u === g.dataset.u); if (!inst) return;
    e.preventDefault();
    const m = svg.getScreenCTM().inverse(), pt = (ev) => { const q = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m); return [q.x, q.y]; };
    const it = itemById(inst.id), [x, y] = pt(e);
    const base = it.kind === 'wall' ? toWall(x, y) : toGrid(x, y);
    drag = { u: inst.u, g: g.parentNode, pt, it, side: inst.wall || 'R', off: it.kind === 'wall' ? [inst.x - base.u, inst.y - base.v] : [inst.x - base[0], inst.y - base[1]], sx: e.clientX, sy: e.clientY, moved: false, cur: Object.assign({}, inst), base: [inst.x, inst.y] };
    try { box.setPointerCapture(e.pointerId); } catch (er) { /* nada */ }
    if (S.sel !== inst.u) { S.sel = inst.u; drag.reselect = true; }
    // lo que está encima de este mueble se mueve con él
    drag.kids = SURF[inst.id] ? cf().placed.filter((p) => p.on === inst.u && !p.s).map((k) => { const el = box.querySelector(`[data-u="${k.u}"]`); return { k: Object.assign({}, k), g: el && el.parentNode }; }) : [];
  };
  box.onpointermove = (e) => {
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 5) return;
    drag.moved = true;
    const [x, y] = drag.pt(e), room = cf().room, c = drag.cur;
    if (drag.it.kind === 'wall') { const u = drag.side === 'L' ? 450 - x : x - 450; c.x = u + drag.off[0]; c.y = (y - 40 - 0.5 * u) + drag.off[1]; }
    else { const q = toGrid(x, y); c.x = q[0] + drag.off[0]; c.y = q[1] + drag.off[1]; }
    clampInst(c, room);
    restOn(c);
    const tmp = cf().placed.map((p) => (p.u === c.u ? c : p));
    drag.g.setAttribute('transform', gp(c, tmp));
    const dx = c.x - drag.base[0], dy = c.y - drag.base[1];
    drag.kids.forEach((kd) => { if (!kd.g) return; const k = Object.assign({}, kd.k, { x: kd.k.x + dx, y: kd.k.y + dy }); kd.g.setAttribute('transform', gp(k, tmp)); });
  };
  const end = () => {
    if (!drag) return; const d = drag; drag = null;
    if (d.moved) store.update((st) => {
      const p = st.cafe.placed.find((q) => q.u === d.u); if (!p) return;
      const dx = d.cur.x - p.x, dy = d.cur.y - p.y;
      p.x = d.cur.x; p.y = d.cur.y; if (d.cur.on) p.on = d.cur.on; else delete p.on;
      st.cafe.placed.forEach((k) => { if (k.on === p.u) { k.x += dx; k.y += dy; clampInst(k, st.cafe.room); } });
    });
    if (d.moved || d.reselect) { draw(); drawTool(); }
  };
  box.onpointerup = end; box.onpointercancel = end;
}

export function render(host, tab, ctx) {
  const esc = ctx.esc;
  if (tab === 'cafe') migrate();
  host.innerHTML = tab === 'cartas' ? cardsTab(ctx, esc) : tab === 'insignias' ? ctx.badgesHtml() : cafeTab(esc);
  const again = () => render(host, tab, ctx);
  const resume = () => { if (store.settings().sound && !ambient.isOn()) ambient.start(); };
  if (tab === 'cafe') {
    bindScene(host, ctx);
    host.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => { S.cat = b.dataset.cat; again(); }));
    host.querySelectorAll('[data-buy]').forEach((b) => b.addEventListener('click', () => {
      const it = itemById(b.dataset.buy); if (!it || store.coins() < it.price) return;
      const before = cafeLevel().cur.n; let first = null;
      store.update((st) => {
        st.cafe.spent = (st.cafe.spent || 0) + it.price;
        for (let k = 0; k < (it.qty || 1); k++) { const sp = spot(it.id, st.cafe.placed, st.cafe.room), u = uid() + k; if (!k) first = u; st.cafe.placed.push(Object.assign({ u, id: it.id, r: 0 }, sp)); }
        store.markActive();
      });
      S.sel = first; S.just = first; S.edit = true;
      ctx.toast('Compraste: ' + it.name + (cafeLevel().cur.n > before ? ' · ¡Tu cafetería sube a «' + cafeLevel().cur.name + '»!' : ''));
      again();
      const sc = host.querySelector('.cf-scene'); if (sc) sc.scrollIntoView({ block: 'nearest', behavior: reduce() ? 'auto' : 'smooth' });
    }));
    host.querySelectorAll('[data-unbox]').forEach((b) => b.addEventListener('click', () => {
      let u = null;
      store.update((st) => { const p = st.cafe.placed.find((q) => q.id === b.dataset.unbox && q.s); if (p) { delete p.s; Object.assign(p, spot(p.id, st.cafe.placed.filter((q) => q !== p), st.cafe.room)); u = p.u; } });
      S.sel = u; S.just = u; S.edit = true; again();
    }));
    host.querySelectorAll('[data-grow]').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.grow, cost = roomCost(); if (store.coins() < cost || cf().room[k] >= 13) return;
      store.update((st) => { st.cafe.spent = (st.cafe.spent || 0) + cost; st.cafe.room[k] += 2; store.markActive(); });
      ctx.toast('Tu cafetería ahora es más grande'); again();
    }));
    const ed = host.querySelector('[data-edit]'); if (ed) ed.addEventListener('click', () => { S.edit = !S.edit; if (!S.edit) S.sel = null; again(); });
    const dn = host.querySelector('#cfdn');
    if (dn) {
      let tm = null;
      const live = () => {
        const v = dn.value / 100, svg = host.querySelector('.cf-svg');
        if (svg) svg.style.setProperty('--n', v);
        dn.parentNode.style.setProperty('--n', v); dn.parentNode.classList.toggle('moon', v > 0.5);
        dn.setAttribute('aria-valuetext', v > 0.5 ? 'Noche' : 'Tarde');
        clearTimeout(tm); tm = setTimeout(() => store.saveSettings({ night: v, mood: v > 0.5 ? 'noche' : 'tarde' }), 250);
      };
      dn.addEventListener('input', live);
      // soltar: se queda en tarde o noche con un pequeño deslizamiento
      dn.addEventListener('change', () => {
        const to = dn.value > 50 ? 100 : 0, from = +dn.value, t0 = performance.now();
        const step = (t) => { const k = Math.min(1, (t - t0) / 380); dn.value = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); live(); if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      });
    }
    const zoom = host.querySelector('[data-zoom]');
    if (zoom) zoom.addEventListener('click', () => { S.zoom = !S.zoom; again(); });
    const tipBtn = host.querySelector('[data-tip]');
    if (tipBtn) tipBtn.addEventListener('click', () => {
      const amt = 4 + 3 * cafeLevel().cur.n;
      store.update((st) => { st.cafe.bonus = (st.cafe.bonus || 0) + amt; st.cafe.tip = today(); });
      ctx.toast('+' + amt + ' monedas de propinas'); again();
    });
    const snd = host.querySelector('[data-snd]');
    if (snd) snd.addEventListener('click', () => {
      const on = !store.settings().sound; store.saveSettings({ sound: on });
      if (on) ambient.start(); else ambient.stop();
      again();
    });
    if (store.settings().sound && !ambient.isOn()) host.addEventListener('pointerdown', resume, { once: true });
  } else if (tab === 'cartas') {
    const op = host.querySelector('[data-open]');
    if (op) op.addEventListener('click', () => {
      const pool = allCards();
      const cost = price(); if (!pool.length || store.coins() < cost) return;
      const owned = store.get().cafe.cards || {}, taken = {};
      const picks = [drawPack(pool, owned, taken), drawPack(pool, owned, taken), drawPack(pool, owned, taken)];
      store.update((st) => {
        st.cafe.spent = (st.cafe.spent || 0) + cost; st.cafe.packs = (st.cafe.packs || 0) + 1;
        picks.forEach((c) => { const had = st.cafe.cards[c.id] || 0; st.cafe.cards[c.id] = had + 1; if (had) st.cafe.bonus = (st.cafe.bonus || 0) + 5; });
        store.markActive();
      });
      const seen = {};
      S.pack = picks.map((c) => { const f = !(store.get().cafe.cards[c.id] > 1) && !seen[c.id]; seen[c.id] = 1; return { card: c, fresh: f }; });
      S.open = [false, false, false]; S.idx = 0;
      again();
    });
    // sobre carta a carta: tocar gira; tocar otra vez la desliza y aparece la siguiente
    host.querySelectorAll('[data-flip]').forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.flip); if (i !== S.idx || b.dataset.busy) return;
      if (!S.open[i]) { S.open[i] = true; b.classList.add('on'); if (b.classList.contains('holo')) b.classList.add('boom'); return; }
      b.dataset.busy = '1'; b.classList.add('gone'); S.idx = i + 1;
      const cnt = host.querySelector('.pk-count'); if (cnt && S.idx < S.pack.length) cnt.textContent = (S.idx + 1) + ' / ' + S.pack.length;
      host.querySelectorAll('.pack-stack .flip').forEach((x) => { const j = Number(x.dataset.flip); x.style.setProperty('--k', j - S.idx); if (j === S.idx) { x.removeAttribute('tabindex'); x.focus({ preventScroll: true }); } });
      if (S.idx >= S.pack.length) setTimeout(again, 420);
    }));
    const cl = host.querySelector('[data-closepack]'); if (cl) cl.addEventListener('click', () => { S.pack = null; S.open = null; S.idx = 0; again(); });
    host.querySelectorAll('[data-cc]').forEach((b) => b.addEventListener('click', () => {
      const c = allCards().find((x) => x.id === b.dataset.cc); if (!c) return;
      const ov = document.createElement('div'); ov.className = 'op-zoom'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Carta en grande');
      ov.innerHTML = `<div class="op-zoom-in">${cardFace(c, esc)}</div><p class="muted sm">Toca para cerrar</p>`;
      ov.addEventListener('click', () => ov.remove()); document.body.appendChild(ov);
    }));
  }
}

export function leave() { ambient.stop(); }
export function pauseSound() { if (ambient.isOn()) ambient.stop(); }
