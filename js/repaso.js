// Repaso obligatorio: los últimos 3 días de cada mes (y hasta hacerlo), la app se bloquea y solo deja
// repasar. En abril, agosto y diciembre el repaso es el de 4 meses (más largo) y sustituye al mensual.
// Cada estudio (ADE, Neurociencia) se repasa por separado, con rondas del juego Recordar.

export const NEED = { m: 2, c: 5 };         // rondas por estudio: mensual y de 4 meses
const C_MONTHS = [3, 7, 11];                // abril, agosto, diciembre (mes 0-indexado)
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const pad = (n) => String(n).padStart(2, '0');

// state: estado de la app. eligible: { ade: bool, neuro: bool } (estudios con algo que repasar).
// Devuelve null si no hay nada pendiente, o { key, kind, need, label, studies, counts }.
export function dueReview(state, now, eligible) {
  const studies = ['ade', 'neuro'].filter((k) => eligible[k]);
  if (!studies.length) return null;
  const days = state.days || [];
  if (!days.length) return null;
  const first = days[0];                                         // 'YYYY-MM-DD'
  const rv = state.review || {};
  const cands = [];
  for (const back of [1, 0]) {                                    // mes pasado (si quedó sin hacer) y este
    const d = new Date(now.getFullYear(), now.getMonth() - back, 1);
    const y = d.getFullYear(), mo = d.getMonth();
    const last = new Date(y, mo + 1, 0).getDate();
    const start = new Date(y, mo, last - 2);
    if (now < start) continue;
    const startKey = y + '-' + pad(mo + 1) + '-' + pad(last - 2);
    if (first >= startKey) continue;                              // no te bloquea el mes en que empiezas
    const kind = C_MONTHS.includes(mo) ? 'c' : 'm';
    cands.push({ key: y + '-' + pad(mo + 1) + kind, kind, need: NEED[kind], mo, y });
  }
  for (const c of cands) {
    const r = rv[c.key] || {};
    if (r.done) continue;
    const counts = {}; studies.forEach((k) => { counts[k] = r[k] || 0; });
    if (studies.every((k) => counts[k] >= c.need)) continue;
    return Object.assign(c, { studies, counts, label: c.kind === 'c' ? 'Repaso de 4 meses' : 'Repaso de fin de mes', month: MESES[c.mo] });
  }
  return null;
}

export const PHRASES = [
  'Lo que repasas hoy es lo que sabrás mañana.',
  'Cada repaso es un ladrillo más en lo que estás construyendo.',
  'Aprender no es acumular: es volver y que se quede.',
  'Hoy has cuidado lo que sabes. Eso es constancia de verdad.',
  'Lo difícil no era repasar: era empezar. Y ya lo has hecho.',
  'Un paso pequeño cada día llega más lejos que un gran salto.',
  'Tu yo de dentro de un año te lo agradecerá.',
  'Has vuelto a lo aprendido. Ahora es de verdad tuyo.'
];

// Animación a pantalla completa: fondo azul claro degradado y una nube que sube de abajo arriba con una frase.
export function showCloud(onClose) {
  const old = document.getElementById('cloudfx'); if (old) old.remove();
  const phrase = PHRASES[Math.floor(Math.random() * PHRASES.length)];
  const puffs = [[8, 38, 46, 56], [22, 18, 48, 62], [42, 6, 52, 70], [62, 14, 46, 64], [74, 34, 44, 54], [30, 44, 44, 50], [56, 46, 46, 52], [46, 30, 44, 60]];
  const el = document.createElement('div');
  el.id = 'cloudfx'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Repaso completado');
  el.innerHTML = `<div class="cl-sun"></div>
    <div class="cl-wisp w1"></div><div class="cl-wisp w2"></div><div class="cl-wisp w3"></div>
    <div class="cl-big"><div class="cl-body">${puffs.map(([l, t, w, h]) => `<i style="left:${l}%;top:${t}%;width:${w}%;height:${h}%"></i>`).join('')}</div>
      <div class="cl-text"><span class="cl-ok">✓ Repaso completado</span><p>${phrase}</p></div></div>
    <button class="cl-go" type="button">Continuar</button>`;
  document.body.appendChild(el);
  const close = () => { el.classList.add('out'); setTimeout(() => { el.remove(); if (onClose) onClose(); }, 500); };
  el.querySelector('.cl-go').addEventListener('click', close);
  return el;
}
