// Estado de la app: se guarda al momento en el dispositivo (localStorage)
// y, si entras con Google, se guarda también en tu Google Drive (ver sync.js).

import { GOOGLE_CLIENT_ID } from './config.js';

const KEY = 'aprende:v1';
const SKEY = 'aprende:ajustes'; // ajustes solo de este dispositivo (no se suben)

export const CHESTS = [250, 700, 1300, 2100, 3100];

function blank() {
  return {
    v: 1,
    updatedAt: 0,
    profile: { done: false, now: [], tried: [], tools: [], outcome: '', minutes: 10, note: '' },
    lessons: {},      // id -> { step, quiz:{}, refo:'', done, doneAt }
    sims: {},         // id -> { done, best, interest }
    xp: 0,
    days: [],         // 'YYYY-MM-DD' con actividad
    recalls: [],      // rondas de Recordar terminadas: 'YYYY-MM-DD#ms'
    prizes: ['', '', '', '', ''],
    opened: [false, false, false, false, false],
    badges: {},
    notes: [],        // notas libres: { id, t, x, at, ua, del }
    review: {},       // repasos obligatorios: '2026-11m' -> { ade, neuro, done }
    recall: {},       // 'a01:0' -> { b, due, seen } (repaso espaciado del juego Recordar)
    cafe: { spent: 0, bonus: 0, items: {}, cards: {}, packs: 0, tip: '', hidden: {}, placed: [], room: { w: 7, d: 7 }, v: 0 }   // cafetería: monedas gastadas, extras, mejoras compradas y cartas
  };
}

function safeParse(txt) {
  try { return JSON.parse(txt); } catch (e) { return null; }
}

function load() {
  let s = null;
  try { s = safeParse(localStorage.getItem(KEY)); } catch (e) { s = null; }
  return merge(blank(), s || {});
}

function merge(base, extra) {
  const out = Object.assign(base, extra);
  out.profile = Object.assign(blank().profile, extra.profile || {});
  out.cafe = Object.assign(blank().cafe, extra.cafe || {});
  return out;
}

let state = load();
const listeners = new Set();

export function get() { return state; }
export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* almacenamiento lleno o bloqueado */ }
}

export function update(fn) {
  fn(state);
  state.updatedAt = Date.now();
  save();
  listeners.forEach((l) => l('local'));
}

// Sustituye todo el estado (al bajar de la nube o al importar una copia)
export function replace(data, source) {
  state = merge(blank(), data || {});
  save();
  listeners.forEach((l) => l(source || 'replace'));
}

export function reset() { replace(blank(), 'reset'); }

// ---------- Ajustes locales ----------
export function settings() {
  let s = null;
  try { s = safeParse(localStorage.getItem(SKEY)); } catch (e) { s = null; }
  const r = Object.assign({ apiKey: '', gClient: '', sound: false, mood: 'tarde', wheel: 'clasica' }, s || {});
  delete r.sbUrl; delete r.sbKey;
  if (GOOGLE_CLIENT_ID) { r.gClient = GOOGLE_CLIENT_ID; r.fixed = true; }
  return r;
}
export function saveSettings(patch) {
  const s = Object.assign(settings(), patch);
  try { localStorage.setItem(SKEY, JSON.stringify(s)); } catch (e) { /* nada */ }
  return s;
}

// ---------- Fechas y racha ----------
export function today(d) {
  const x = d || new Date();
  return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
}

function weekKey(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = t.getUTCFullYear();
  const w = Math.ceil(((t - Date.UTC(y, 0, 1)) / 86400000 + 1) / 7);
  return y + '-' + w;
}

// Racha: días seguidos con actividad. Un día de descanso por semana no la rompe.
export function streak() { return streakInfo().count; }
export function streakInfo() {
  const set = new Set(state.days);
  let start = null;
  const d = new Date();
  if (!set.has(today(d))) d.setDate(d.getDate() - 1); // hoy aún no cuenta en contra
  const rest = {};
  let count = 0;
  for (let i = 0; i < 400; i++) {
    const k = today(d);
    if (set.has(k)) { count++; start = k; }
    else {
      const w = weekKey(d);
      if (rest[w]) break;
      // si el día anterior tampoco tiene actividad, se acabó la racha
      const prev = new Date(d); prev.setDate(prev.getDate() - 1);
      if (!set.has(today(prev))) break;
      rest[w] = true;
    }
    d.setDate(d.getDate() - 1);
  }
  return { count, start };
}

// ---------- Racha de oro: 26 días seguidos + 4 rondas de Recordar en esa racha → sobres a 35 ----------
export const GOLD_DAYS = 26, GOLD_ROUNDS = 4, PACK_PRICE = 60, PACK_GOLD = 35;
export function logRecall() { state.recalls = state.recalls || []; state.recalls.push(today() + '#' + Date.now()); }
export function gold() {
  const { count, start } = streakInfo();
  const rounds = start ? (state.recalls || []).filter((r) => r.slice(0, 10) >= start).length : 0;
  const on = count >= GOLD_DAYS && rounds >= GOLD_ROUNDS;
  return { on, days: count, rounds, price: on ? PACK_GOLD : PACK_PRICE };
}

export function daysAway() {
  if (!state.days.length) return 0;
  const last = state.days[state.days.length - 1];
  const [y, m, dd] = last.split('-').map(Number);
  const diff = Math.round((new Date(today()) - new Date(y, m - 1, dd)) / 86400000);
  return Math.max(0, diff);
}

export function markActive() {
  const k = today();
  if (state.days[state.days.length - 1] !== k && !state.days.includes(k)) state.days.push(k);
}

// Monedas = XP ganados + extras (propinas, bonos) - lo gastado en la cafetería
export function coins() { return Math.max(0, state.xp + (state.cafe.bonus || 0) - (state.cafe.spent || 0)); }

// ---------- Mezcla de dos copias (móvil + ordenador): nunca se pierde lo mejor de cada una ----------
export function mergeStates(a, b) {
  a = merge(blank(), a || {}); b = merge(blank(), b || {});
  const newer = (a.updatedAt || 0) >= (b.updatedAt || 0) ? a : b, older = newer === a ? b : a;
  const o = merge(blank(), JSON.parse(JSON.stringify(newer)));
  o.xp = Math.max(a.xp, b.xp);
  o.days = [...new Set([...(a.days || []), ...(b.days || [])])].sort();
  o.recalls = [...new Set([...(a.recalls || []), ...(b.recalls || [])])].sort();
  o.badges = Object.assign({}, older.badges, newer.badges);
  const lids = new Set([...Object.keys(a.lessons || {}), ...Object.keys(b.lessons || {})]);
  o.lessons = {};
  lids.forEach((id) => {
    const x = (a.lessons || {})[id], y = (b.lessons || {})[id];
    if (!x || !y) { o.lessons[id] = x || y; return; }
    const pick = x.done && !y.done ? x : y.done && !x.done ? y : (x.step || 0) > (y.step || 0) ? x : (x.step || 0) < (y.step || 0) ? y : ((x.doneAt || '') >= (y.doneAt || '') ? x : y);
    o.lessons[id] = JSON.parse(JSON.stringify(pick));
    if (!o.lessons[id].refo) o.lessons[id].refo = (x.refo || y.refo || '');
  });
  const sids = new Set([...Object.keys(a.sims || {}), ...Object.keys(b.sims || {})]);
  o.sims = {};
  sids.forEach((id) => {
    const x = (a.sims || {})[id], y = (b.sims || {})[id];
    if (!x || !y) { o.sims[id] = x || y; return; }
    o.sims[id] = Object.assign({}, x, y, { done: !!(x.done || y.done), best: Math.max(x.best || 0, y.best || 0) });
  });
  o.prizes = (a.prizes || []).map((p, i) => newer.prizes[i] || older.prizes[i] || '');
  o.opened = (a.opened || []).map((v, i) => !!(a.opened[i] || b.opened[i]));
  const rk = new Set([...Object.keys(a.recall || {}), ...Object.keys(b.recall || {})]);
  o.recall = {};
  rk.forEach((k) => {
    const x = (a.recall || {})[k], y = (b.recall || {})[k];
    o.recall[k] = !x ? y : !y ? x : ((x.seen || 0) >= (y.seen || 0) ? x : y);
  });
  const ca = a.cafe, cb = b.cafe;
  o.cafe = { spent: Math.max(ca.spent || 0, cb.spent || 0), bonus: Math.max(ca.bonus || 0, cb.bonus || 0), packs: Math.max(ca.packs || 0, cb.packs || 0), tip: (ca.tip || '') > (cb.tip || '') ? ca.tip : cb.tip, items: {}, cards: {}, hidden: Object.assign({}, (a.updatedAt || 0) > (b.updatedAt || 0) ? cb.hidden : ca.hidden, (a.updatedAt || 0) > (b.updatedAt || 0) ? ca.hidden : cb.hidden) };
  const cNew = (a.updatedAt || 0) >= (b.updatedAt || 0) ? ca : cb, cOld = cNew === ca ? cb : ca;
  const pm = {}; (cOld.placed || []).concat(cNew.placed || []).forEach((p) => { pm[p.u] = p; });
  o.cafe.placed = Object.values(pm);
  o.cafe.room = { w: Math.max((ca.room || {}).w || 7, (cb.room || {}).w || 7), d: Math.max((ca.room || {}).d || 7, (cb.room || {}).d || 7) };
  o.cafe.v = Math.max(ca.v || 0, cb.v || 0);
  [...Object.keys(ca.items || {}), ...Object.keys(cb.items || {})].forEach((k) => { o.cafe.items[k] = 1; });
  [...Object.keys(ca.cards || {}), ...Object.keys(cb.cards || {})].forEach((k) => { o.cafe.cards[k] = Math.max((ca.cards || {})[k] || 0, (cb.cards || {})[k] || 0); });
  const nm = {};
  (a.notes || []).concat(b.notes || []).forEach((n) => { const x = nm[n.id]; if (!x || (n.ua || 0) > (x.ua || 0)) nm[n.id] = n; });
  o.notes = Object.values(nm);
  const rv = {};
  [a.review || {}, b.review || {}].forEach((r) => Object.keys(r).forEach((k) => {
    const x = rv[k] || {}, y = r[k] || {};
    rv[k] = { ade: Math.max(x.ade || 0, y.ade || 0), neuro: Math.max(x.neuro || 0, y.neuro || 0), done: !!(x.done || y.done), at: Math.max(x.at || 0, y.at || 0) };
  }));
  o.review = rv;
  o.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
  return o;
}

// ---------- XP, nivel e insignias ----------
export function addXp(n) {
  state.xp += n;
  markActive();
}

export function level(xp) {
  const v = xp == null ? state.xp : xp;
  let lvl = 1, need = 200, acc = 0;
  while (v >= acc + need) { acc += need; lvl++; need = Math.round(need * 1.4); }
  return { lvl, from: acc, to: acc + need };
}

export function award(key) {
  if (!state.badges[key]) { state.badges[key] = today(); return true; }
  return false;
}

// ---------- Copia de seguridad ----------
export function exportJson() {
  return JSON.stringify(state, null, 2);
}
export function importJson(txt) {
  const data = safeParse(txt);
  if (!data || typeof data !== 'object' || !data.lessons) throw new Error('El archivo no es una copia de esta app.');
  data.updatedAt = Date.now();
  replace(data, 'import');
}
