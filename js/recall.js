// Juego "Recordar": tarjetas de término y definición de lo que ya has estudiado.
// Repaso espaciado sencillo: lo que aciertas vuelve más tarde; lo que fallas, enseguida.
import { cards } from './content/recall.js';

const DAY = 86400000;
export const INTERVALS = [0, 1, 3, 7, 14]; // días hasta volver a verla, según cuántas veces seguidas la has acertado

// Tarjetas de las lecciones indicadas
export function poolFor(lessonIds) {
  const out = [];
  lessonIds.forEach((lid) => (cards[lid] || []).forEach((c, i) => out.push({ key: lid + ':' + i, lid, term: c[0], def: c[1] })));
  return out;
}

export function status(card, stats) {
  const s = stats[card.key];
  if (!s) return 'new';
  if (s.due <= Date.now()) return 'due';
  return s.b >= 3 ? 'mastered' : 'learning';
}
export function counts(pool, stats) {
  const c = { new: 0, due: 0, learning: 0, mastered: 0 };
  pool.forEach((card) => { c[status(card, stats)]++; });
  return c;
}

function shuffle(a, rnd) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// Las que más falta hacen primero: falladas o vencidas, luego nuevas, luego el resto
export function pickDeck(pool, stats, n, rnd) {
  const rank = (c) => ({ due: 0, new: 1, learning: 2, mastered: 3 }[status(c, stats)]);
  return shuffle(pool, rnd).sort((a, b) => rank(a) - rank(b)).slice(0, n);
}

// Pregunta de cuatro opciones; los despistes salen de la misma lección y del mismo estudio
export function makeQuestion(card, pool, rnd, force) {
  const type = force || (rnd() < 0.5 ? 'def' : 'term');          // def: te doy la definición y eliges el término
  const field = type === 'def' ? 'term' : 'def';
  const others = pool.filter((c) => c.key !== card.key && c[field] !== card[field]);
  const same = shuffle(others.filter((c) => c.lid === card.lid), rnd);
  const rest = shuffle(others.filter((c) => c.lid !== card.lid), rnd);
  const wrong = same.concat(rest).slice(0, 3).map((c) => c[field]);
  const options = shuffle([card[field]].concat(wrong), rnd);
  return { type, prompt: type === 'def' ? card.def : card.term, options, a: options.indexOf(card[field]), card };
}

export function nextStat(prev, right) {
  const b = right ? Math.min(4, ((prev && prev.b) || 0) + 1) : 0;
  return { b, due: Date.now() + INTERVALS[b] * DAY, seen: ((prev && prev.seen) || 0) + 1 };
}
