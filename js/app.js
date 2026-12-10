import * as store from './store.js';
import * as sync from './sync.js';
import * as cafe from './cafe.js';
import { check, askClaude, localAnswer } from './check.js';
import { analyze } from './analyze.js';
import { renderAnnotated } from './annot.js';
import { renderChallenge, pickFormat, FORMATS } from './recplay.js';
import { poolFor, counts, pickDeck, makeQuestion, nextStat } from './recall.js';
import { anim } from './anims.js';
import { mountWheel } from './wheel.js';
import { mountPanels } from './panels.js';
import { mountBrain, mountMiniBrain, REGION_COLORS } from './brain.js';
import { mountDrawer } from './drawer.js';
import * as ADE from './content/ade.js';
import * as NEU from './content/neuro.js';
import * as vozui from './vozui.js';
import { dueReview, showCloud } from './repaso.js';
import { extra } from './content/extra.js';

// El test completo tiene 7 preguntas: las 5 de cada lección + 2 extra
[...ADE.lessons, ...NEU.lessons].forEach((l) => { if (l.quiz && extra[l.id]) l.quiz = l.quiz.concat(extra[l.id]); });

// ---------------- utilidades ----------------
const $ = (s, r) => (r || document).querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const app = $('#app');
const ui = { sel: 0, mod: null, brainSel: null, quick: false, deferredInstall: null, drawerI: 0, cal: null };
let wheel = null, brain = null, drawer = null, minis = [];

const ICON = {
  home: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
  sim: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  star: '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  back: '<path d="M15 6l-6 6 6 6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  play: '<path d="M8 5l11 7-11 7z"/>'
};
const ico = (n, s) => `<svg aria-hidden="true" width="${s || 16}" height="${s || 16}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[n]}</svg>`;

// Orden de opciones mezclado (cambia en cada intento para no memorizar la posición)
function order(n, key) {
  let h = 2166136261;
  for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  let x = (h >>> 0) % 2147483646 + 1;
  const rnd = () => { x = (x * 16807) % 2147483647; return x / 2147483647; };
  const a = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('out'), 2600);
  setTimeout(() => t.remove(), 3200);
}

// ---------------- estudios y progreso ----------------
const STUDIES = {
  ade: { key: 'ade', name: 'ADE y negocios', label: 'Estudio 1', lessons: ADE.lessons, sims: ADE.sims },
  neuro: { key: 'neuro', name: 'Neurociencia', label: 'Estudio 2', lessons: NEU.lessons, sims: NEU.sims }
};
const ALL = {};
Object.values(STUDIES).forEach((st) => st.lessons.forEach((l, i) => { ALL[l.id] = { lesson: l, study: st, idx: i }; }));
const SIMS = {};
Object.values(STUDIES).forEach((st) => st.sims.forEach((s) => { SIMS[s.id] = { sim: s, study: st }; }));
const simFor = (lessonId) => { const f = Object.values(SIMS).find((x) => x.sim.after === lessonId); return f ? f.sim : null; };

function prog(id) { return store.get().lessons[id] || { step: 0, quiz: { i: 0, answers: [] }, refo: '', done: false }; }
const isDone = (id) => !!(store.get().lessons[id] && store.get().lessons[id].done);
function stepsOf(l) { if (l.voice) return ['Aprende', 'Practica'].concat(l.sim ? ['Simulacro'] : []); const s = ['Aprende', 'Test', 'Reformula']; if (simFor(l.id)) s.push('Simulador'); return s; }
function unlocked(id) {
  const e = ALL[id]; if (!e || e.lesson.soon) return false;
  if (e.lesson.gate) return isDone(e.lesson.gate) && (e.lesson.sec !== 'esc' || e.lesson.id === 'ne01' || isDone(e.study.lessons[e.idx - 1].id));
  // las lecciones «en preparación» no bloquean: se salta a la anterior de verdad
  let j = e.idx - 1; while (j >= 0 && e.study.lessons[j].soon) j--;
  return j < 0 || isDone(e.study.lessons[j].id);
}
function current(st) { return st.lessons.find((l) => !l.soon && !isDone(l.id)) || st.lessons.find((l) => !isDone(l.id)) || null; }
function countDone(list) { return list.filter((l) => isDone(l.id)).length; }
function openRegions() {
  const out = [];
  NEU.lessons.forEach((l) => { if (isDone(l.id)) out.push(...(l.unlocks || [])); });
  return out;
}

// ---------------- perfil y ejemplos ----------------
const ONB = {
  now: ['Bachillerato', 'FP', 'Universidad', 'Trabajo a media jornada', 'Otra cosa'],
  tried: [
    ['Vender ropa de segunda mano (Vinted, Wallapop)', 'online'], ['Reventa: comprar barato y vender más caro', 'online'],
    ['Tienda online propia (Shopify)', 'online'], ['Vender en Etsy', 'online'], ['Dropshipping', 'online'],
    ['Crear contenido en redes', 'freelance'], ['Editar vídeo o diseñar para otros', 'freelance'],
    ['Clases particulares o cuidar niños', 'freelance'], ['Trabajo de verano (tienda, hostelería…)', 'empleo'],
    ['Ayudar en un negocio familiar', 'empleo'], ['Nada todavía', 'nada']
  ],
  tools: ['Shopify', 'Etsy', 'Vinted o Wallapop', 'Instagram o TikTok', 'Canva', 'CapCut o Premiere', 'Excel o Google Sheets', 'Ninguna'],
  outcome: ['Me fue bien', 'Regular', 'Falló y no sé bien por qué', 'Aún no he probado nada']
};

function profileGroups() {
  const p = store.get().profile, g = new Set();
  (p.tried || []).forEach((t) => { const f = ONB.tried.find((x) => x[0] === t); if (f) g.add(f[1]); });
  return g;
}
function plat() {
  const tools = store.get().profile.tools || [];
  if (tools.includes('Shopify')) return 'Shopify';
  if (tools.includes('Etsy')) return 'Etsy';
  if (tools.includes('Vinted o Wallapop')) return 'Vinted';
  return 'una tienda online';
}
const fill = (t) => String(t || '').replace(/\{plat\}/g, plat());
function examples(l) {
  const out = [{ tag: l.ex.tag || 'Del día a día', text: l.ex.est }];
  const g = profileGroups();
  if (g.has('online') && l.ex.online) out.push({ tag: 'Con tu experiencia vendiendo', text: fill(l.ex.online) });
  else if (g.has('freelance') && l.ex.freelance) out.push({ tag: 'Con tu experiencia', text: fill(l.ex.freelance) });
  return out;
}

// ---------------- XP, premios ----------------
// Dificultad que sube: cuantas más lecciones llevas hechas en un estudio, más se exige
function tierOf(id) {
  const e = ALL[id]; if (!e) return 0;
  const d = e.study.lessons.filter((l) => !l.soon && isDone(l.id)).length;
  return d < 4 ? 0 : d < 8 ? 1 : 2;
}
const MIN_WORDS = [8, 12, 16], MIN_TEST = [0, 5, 6];
function gain(n, why) {
  if (n <= 0) { toast(why); return; }
  store.update((s) => { store.addXp(n); });
  toast('+' + n + ' XP (monedas) · ' + why);
}
function badge(key, name) {
  let won = false;
  store.update(() => { won = store.award(key); });
  if (won) setTimeout(() => toast('Insignia: ' + name), 900);
}
const BADGES = [
  ['first', 'Primera lección'], ['firstsim', 'Primer simulador'], ['week', '7 días de racha'],
  ['month', 'Primer mes'], ['mod1', 'Módulo 1 de ADE completo'], ['brain4', 'Los cuatro lóbulos abiertos']
];

// ---------------- cabecera ----------------
function header(active) {
  const s = store.get(), st = sync.getStatus();
  const dot = { ok: 'Guardado en tu Google Drive', syncing: 'Guardando…', error: 'Guardado en este dispositivo (se subirá luego)', expired: 'Sesión de Google caducada: entra en Ajustes y pulsa Reconectar', out: 'Solo en este dispositivo', off: 'Guardado en este dispositivo' }[st.status];
  const link = (href, key, icon, txt) => `<a href="${href}" class="nav${active === key ? ' on' : ''}"${active === key ? ' aria-current="page"' : ''}>${ico(icon)}<span>${txt}</span></a>`;
  return `<header class="top">
    <a href="#/" class="logo">APRENDE<span>·</span></a>
    <nav aria-label="Principal">${link('#/', 'home', 'home', 'Inicio')}${link('#/simuladores', 'sims', 'sim', 'Simuladores')}${link('#/premios', 'prem', 'star', 'Premios')}${link('#/ajustes', 'aj', 'gear', 'Ajustes')}</nav>
    <div class="stats"><span><b class="mono">${store.streak()}</b> ${store.streak() === 1 ? 'día' : 'días'} de racha</span><span><b class="mono">${s.xp}</b> XP</span><span class="sync sync-${st.status}" title="${esc(dot)}"><i></i><span class="sr">${esc(dot)}</span></span></div>
  </header>${st.status === 'off' || st.status === 'out' ? `<a class="acc-banner" href="#/ajustes">${ico('lock', 13)} Tus datos solo están en este dispositivo. <b>Crea tu cuenta</b> para no perderlos y verlos en todos.</a>` : ''}`;
}

// ---------------- INICIO (rueda) ----------------
const WHEEL = [
  { n: '01', t: 'Lección', d: 'Tus dos estudios: ADE y Neurociencia' },
  { n: '02', t: 'Reformula', d: 'Lo explicas con tus palabras' },
  { n: '03', t: 'Índice ADE', d: 'Estudio 1: temas y subtemas' },
  { n: '04', t: 'Índice Neurociencia', d: 'Estudio 2: el cerebro parte a parte' },
  { n: '05', t: 'Racha y premios', d: 'Constancia y juego de recompensas' }
];

function viewHome() {
  app.innerHTML = header('home') + `<main class="home">
    <section class="wheel" aria-label="Rueda: elige qué ver" tabindex="0"></section>
    <section class="panel" id="panel" aria-live="polite"></section></main>`;
  const alt = store.settings().wheel === 'paneles';
  const el = $('.wheel'); if (alt) el.classList.add('pnl');
  wheel = (alt ? mountPanels : mountWheel)(el, WHEEL, { initial: ui.sel,
    onSelect: (i) => { ui.sel = i; renderPanel(); },
    onPick: () => { const p = $('#panel'); if (p && p.getBoundingClientRect().top > window.innerHeight * 0.6) p.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    onStyle: () => { store.saveSettings({ wheel: alt ? 'clasica' : 'paneles' }); route(); } });
  renderPanel();
}

function lessonButtonLabel(l) {
  const p = prog(l.id);
  if (!p.step && !(p.quiz && p.quiz.answers && p.quiz.answers.length)) return 'Empezar · ' + l.mins + ' min';
  return 'Seguir: ' + stepsOf(l)[p.step];
}

function studyBlock(st) {
  const l = current(st);
  const neuro = st.key === 'neuro', voz = !!(l && l.voice);
  let body;
  if (!l) body = `<h2 class="h1">¡Todo completado!</h2><p class="muted">Has terminado todas las lecciones disponibles.</p>`;
  else if (l.soon) body = `<h2 class="h1">${esc(l.title)}</h2><p class="${neuro ? 'soft' : 'muted'}">Siguiente lección en preparación. Mientras, repasa en el índice.</p>`;
  else {
    const modTxt = neuro ? (countDone(st.lessons) + ' de ' + st.lessons.length + ' temas') : ('Módulo ' + l.mod + ' · ' + ADE.modules.find((m) => m.num === l.mod).name);
    const inMod = neuro ? st.lessons : st.lessons.filter((x) => x.mod === l.mod);
    const pct = Math.round((countDone(inMod) / inMod.length) * 100);
    body = `<h2 class="h1">${esc(l.title)}${l.star ? ' <span class="star" aria-label="esencial">★</span>' : ''}</h2>
      <div class="bar-wrap"><div class="bar-lbl"><span>${esc(modTxt)}</span><span class="mono">${countDone(inMod)} / ${inMod.length}</span></div><div class="bar"><i style="width:${pct}%"></i></div></div>
      <div class="row">
        ${!voz && store.get().profile.minutes === 5 && l.mins > 5
          ? `<a class="btn ${neuro ? 'light' : 'dark'}" href="#/l/${l.id}?rapido">Hoy, 5 minutos</a><a class="btn ghost${neuro ? ' on-dark' : ''}" href="#/l/${l.id}">${esc(lessonButtonLabel(l))}</a>`
          : `<a class="btn ${neuro ? 'light' : 'dark'}" href="#/l/${l.id}">${esc(lessonButtonLabel(l))}</a>
        ${voz ? '' : `<a class="btn ghost${neuro ? ' on-dark' : ''}" href="#/l/${l.id}?rapido">Solo tengo 5 minutos</a>`}`}
        ${neuro ? '<a class="btn ghost on-dark" href="#/cerebro">Ver el cerebro</a>' : ''}
      </div>`;
  }
  return `<div class="card ${neuro ? 'neuro' : voz ? 'voz' : ''}"><span class="eyebrow">${st.label.toUpperCase()} · ${esc(st.name.toUpperCase())}</span>${body}${recallRow(st)}</div>`;
}

function renderPanel() {
  const el = $('#panel'); if (!el) return;
  const s = store.get();
  let html = '';
  if (ui.sel === 0) {
    const away = store.daysAway();
    html = (away >= 2 ? `<div class="note">Hola de nuevo. Llevabas ${away} días fuera y no pasa nada: tu progreso está intacto. Empieza con 5 minutos y ya.</div>` : '') +
      studyBlock(STUDIES.ade) + studyBlock(STUDIES.neuro);
  } else if (ui.sel === 1) {
    const rows = Object.values(STUDIES).map((st) => {
      const l = current(st);
      if (!l || l.soon || l.voice) return `<li><span><b>${esc(st.name)}</b><br><span class="muted sm">Nada pendiente ahora.</span></span></li>`;
      const p = prog(l.id);
      const ready = p.step >= 2;
      return `<li><span><b>${esc(st.name)}</b> · ${esc(l.title)}<br><span class="muted sm">${ready ? 'Toca explicarla con tus palabras.' : 'Primero termina Aprende y el test.'}</span></span>
        <a class="btn ${ready ? 'dark' : 'ghost'} sm" href="#/l/${l.id}">${ready ? 'Reformular' : 'Ir a la lección'}</a></li>`;
    }).join('');
    const done = Object.keys(s.lessons).filter((id) => s.lessons[id].done && ALL[id]);
    const rep = done.length ? done.sort((a, b) => (s.lessons[a].reviewedAt || s.lessons[a].doneAt || 0) - (s.lessons[b].reviewedAt || s.lessons[b].doneAt || 0))[0] : null;
    html = `<div class="card"><span class="eyebrow">02 REFORMULA</span><h1 class="h1">Explícalo con tus palabras</h1>
      <p class="muted">Es el paso que hace que lo aprendido se quede. No se avanza sin él.</p><ul class="list">${rows}</ul></div>` +
      (rep ? `<div class="card"><span class="eyebrow">REPASO</span><h2 class="h2">¿Te acuerdas de "${esc(ALL[rep].lesson.title)}"?</h2>
      <p class="muted">Vuelve a explicarla sin mirar. Repasar algo ya aprendido es lo que más ayuda a la memoria.</p>
      <a class="btn ghost" href="#/l/${rep}?paso=2">Repasar</a></div>` : '');
  } else if (ui.sel === 2) {
    const mods = ADE.modules;
    const cur = current(STUDIES.ade);
    if (ui.mod == null) ui.mod = cur && !cur.soon ? cur.mod : '1';
    const tabs = mods.map((m) => {
      const ls = ADE.lessons.filter((l) => l.mod === m.num);
      return `<li><button class="modtab${ui.mod === m.num ? ' on' : ''}" data-act="mod" data-v="${m.num}"><span class="mono b">${m.num}</span><span><b>${esc(m.name)}</b><br><span class="sm">${countDone(ls)} / ${ls.length} hechos</span></span></button></li>`;
    }).join('');
    html = `<div class="card"><div class="split"><span><span class="eyebrow">03 ÍNDICE · ESTUDIO 1</span><h1 class="h1">ADE y negocios</h1></span><span class="muted sm">★ esencial · se avanza en orden</span></div>
      <div class="index"><ol class="mods">${tabs}</ol><ol class="subs">${ADE.lessons.filter((l) => l.mod === ui.mod).map(subRow).join('')}</ol></div></div>`;
  } else if (ui.sel === 3) {
    html = `<div class="card neuro"><div class="split"><span><span class="eyebrow">04 ÍNDICE · ESTUDIO 2</span><h1 class="h1">Neurociencia</h1></span>
      <a class="btn light sm" href="#/cerebro">Abrir el cerebro →</a></div>
      <ol class="subs two">${[['', 'FUNDAMENTOS'], ['esc', 'LEER UN ESCÁNER · se abre al terminar la 8'], ['casos', 'CÓMO SE VE EN EL CEREBRO · tras el escáner, en el orden que quieras']].map(([k, t]) => {
        const ls = NEU.lessons.filter((l) => (l.sec || '') === k);
        return `<li class="idx-sec">${t}</li>` + ls.map((l, i) => subRow(l, i)).join('');
      }).join('')}</ol>
      <span class="soft sm">Recomendado: 1 lección a la semana, el fin de semana · ★ esencial</span></div>`;
  } else {
    const st = store.streak(), lv = store.level();
    const now = new Date(), mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
    const week = [...Array(7)].map((_, i) => new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i));
    const todayK = store.today(now);
    const days = week.map((d, i) => { const k = store.today(d); return `<li class="${k === todayK ? 'now' : ''}${k > todayK ? ' fut' : ''}"><i class="${s.days.includes(k) ? 'on' : ''}"></i>${'LMXJVSD'[i]}</li>`; }).join('');
    html = `<div class="card slim"><div class="streak"><span class="mono big">${st}</span><span class="muted sm">${st === 1 ? 'día' : 'días'} de racha<br>1 día de descanso por semana no la rompe</span></div>
      ${ui.cal ? '' : `<ol class="week">${days}</ol>`}<button class="btn ghost sm" data-act="${ui.cal ? 'calclose' : 'calopen'}" aria-expanded="${!!ui.cal}">${ui.cal ? 'Ocultar calendario' : 'Ver el mes'}</button></div>
      ${ui.cal ? calendarCard(s) : ''}
      <div class="card"><div class="split"><span><span class="eyebrow">05 TU CAFETERÍA</span><h1 class="h2">${store.coins()} monedas</h1></span><span class="mono sm">Nivel ${lv.lvl} · ${s.xp} XP</span></div>
      <p class="muted sm">Cada paso suma XP, y tus XP son monedas para decorar tu cafetería y abrir sobres de cartas.</p>
      <div class="row"><a class="btn ghost sm" href="#/premios">Ir a mi cafetería</a></div></div>`;
  }
  el.innerHTML = html;
}

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
function calendarCard(s) {
  const { y, m } = ui.cal, first = new Date(y, m, 1), lead = (first.getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate();
  const todayK = store.today(new Date());
  let cells = '<li class="e"></li>'.repeat(lead), count = 0;
  for (let d = 1; d <= n; d++) {
    const k = store.today(new Date(y, m, d)), on = s.days.includes(k); if (on) count++;
    cells += `<li class="${on ? 'on' : ''}${k === todayK ? ' now' : ''}${k > todayK ? ' fut' : ''}"><span>${d}</span></li>`;
  }
  const cur = new Date(); const isNow = y === cur.getFullYear() && m === cur.getMonth();
  return `<div class="card cal"><div class="split"><button class="btn ghost sm" data-act="calnav" data-v="-1" aria-label="Mes anterior">‹</button>
    <span class="cal-t"><b>${MESES[m]} ${y}</b><br><span class="muted sm">${count} ${count === 1 ? 'día' : 'días'} estudiados</span></span>
    <button class="btn ghost sm" data-act="calnav" data-v="1" aria-label="Mes siguiente"${isNow ? ' disabled' : ''}>›</button></div>
    <ol class="cal-h">${'LMXJVSD'.split('').map((c) => `<li>${c}</li>`).join('')}</ol><ol class="cal-g">${cells}</ol></div>`;
}

function subRow(l, i) {
  const done = isDone(l.id), un = unlocked(l.id), cur = un && !done;
  const num = l.id.startsWith('n') ? `<span class="mono n">${String(i + 1).padStart(2, '0')}</span>` : '';
  const mark = done ? `<span class="mk done">${ico('check', 11)}</span>` : cur ? '<span class="mk now"></span>' : `<span class="mk lock">${ico('lock', 11)}</span>`;
  const tag = l.soon ? '<span class="tag">en preparación</span>' : '';
  const inner = `${mark}${num}<span class="t${cur ? ' b' : ''}${done ? ' dim' : ''}">${esc(l.title)}</span>${l.star ? '<span class="star">★</span>' : ''}${tag}`;
  return (done || cur) ? `<li><a href="#/l/${l.id}">${inner}</a></li>` : `<li class="locked" title="Termina la anterior para abrirla">${inner}</li>`;
}

// ---------------- LECCIÓN ----------------
function viewLesson(id, query) {
  const e = ALL[id];
  if (!e || e.lesson.soon) { location.hash = '#/'; return; }
  if (!unlocked(id) && !isDone(id)) {
    app.innerHTML = header('home') + `<main class="page"><div class="card center"><span class="mk lock big">${ico('lock', 22)}</span><h1 class="h1">Aún bloqueada</h1><p class="muted">Termina la lección anterior para abrir esta. Así cada idea se apoya en la anterior.</p><a class="btn dark" href="#/">Volver</a></div></main>`;
    return;
  }
  const l = e.lesson, st = e.study, steps = stepsOf(l);
  const p = prog(id);
  ui.quick = /rapido/.test(query || '');
  let view = p.done ? (ui.reviewStep != null && ui.reviewId === id ? ui.reviewStep : 0) : p.step;
  const m = /paso=(\d)/.exec(query || '');
  if (m && p.done) { view = Number(m[1]); ui.reviewId = id; ui.reviewStep = view; }

  const stepper = steps.map((name, i) => {
    const state = p.done || i < p.step ? 'done' : i === p.step ? 'now' : 'todo';
    const can = p.done || i <= p.step;
    return `<li class="${state}${i === view ? ' view' : ''}">${can ? `<button data-act="goto" data-v="${i}">` : '<span>'}<span class="mono">${String(i + 1).padStart(2, '0')}</span> ${name}${can ? '</button>' : '</span>'}</li>`;
  }).join('');

  let body = '';
  if (l.voice) body = view === 0 ? vozui.learnHtml(l, l.ex.est) : view === 1 ? vozui.practiceHtml(l, p) : vozui.simHtml(l);
  else if (view === 0) body = stepLearn(l);
  else if (view === 1) body = stepQuiz(l, p);
  else if (view === 2) body = stepRefo(l, p);
  else if (view === 3) body = simBody(simFor(l.id), id);

  app.innerHTML = header('home') + `<main class="page lesson ${st.key === 'neuro' ? 'is-neuro' : ''}">
    <a class="back" href="#/">${ico('back')} Inicio</a>
    <div class="lhead"><span class="eyebrow">${st.label.toUpperCase()} · ${esc(st.name.toUpperCase())}${l.mod ? ' · MÓDULO ' + l.mod : ''}</span>
      <h1 class="h1">${esc(l.title)}${l.star ? ' <span class="star" aria-label="esencial">★</span>' : ''}</h1>
      <button class="chip favbtn${(store.get().lessons[id] || {}).fav ? ' on' : ''}" data-act="fav" data-v="${id}" aria-pressed="${!!((store.get().lessons[id] || {}).fav)}">${(store.get().lessons[id] || {}).fav ? '★ En mis favoritas' : '☆ No quiero olvidarla'}</button>
      <ol class="stepper">${stepper}</ol></div>
    <div id="lbody">${body}</div></main>`;
  if (view === 2 && !l.voice) bindRefo(l);
}

function stepLearn(l) {
  const ex = examples(l).map((x) => `<div class="ex"><span class="tag">${esc(x.tag)}</span><p>${esc(x.text)}</p></div>`).join('');
  return `<div class="grid2">
    <div class="card"><span class="eyebrow">IDEA CLAVE</span><p class="lead">${esc(l.idea)}</p>
      <ul class="points">${l.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="col">
      <div class="card">${l.anim && l.anim.type === 'scan' ? `<span class="eyebrow">VISOR · TOCA LOS BOTONES PARA COMPARAR</span><div class="anim-box scanbox" id="animbox">${anim(l.anim)}</div>` : `<div class="split"><span class="eyebrow">ANIMACIÓN</span><button class="btn ghost sm" data-act="replay">${ico('play', 14)} Repetir</button></div><div class="anim-box" id="animbox">${anim(l.anim)}</div>`}
        ${l.commons ? `<a class="btn ghost sm commons" target="_blank" rel="noopener" href="https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(l.commons)}&title=Special:MediaSearch&type=image">Ver imágenes reales en Wikimedia ↗</a>` : ''}</div>
      <div class="card"><span class="eyebrow">EJEMPLOS</span>${ex}</div>
    </div></div>
    ${askCard(l)}
    <div class="row end"><button class="btn dark" data-act="learned">Ya lo tengo · ir al test de ${l.quiz.length} preguntas</button></div>`;
}

// ---------- Dudas (debajo de Aprende): respuesta al momento ----------
function qaList(id) { return (prog(id).qa || []); }
function askCard(l) {
  const hasKey = !!store.settings().apiKey;
  const list = qaList(l.id).map((x, i) => `<li class="qa">
      <p class="qa-q"><span class="tag">Tu duda</span> ${esc(x.q)}</p>
      ${x.a ? `<div class="qa-a">${rich(x.a)}</div>` : '<p class="muted sm">Sin respuesta todavía.</p>'}
      <div class="row"><span class="tag by">${x.by === 'claude' ? 'Responde Claude' : 'Respuesta rápida de la lección'}</span>
        <button class="btn ghost sm" data-act="reask" data-v="${i}">Repreguntar</button>
        ${x.by === 'claude' ? '' : (hasKey ? `<button class="btn ghost sm" data-act="askagain" data-v="${i}">Preguntar a Claude</button>` : `<button class="btn ghost sm" data-act="askcopy" data-v="${i}">Copiar para Claude</button>`)}</div>
    </li>`).reverse().join('');
  return `<div class="card ask" id="askbox"><span class="eyebrow">¿TIENES ALGUNA DUDA?</span>
    <p class="muted sm">${hasKey ? 'Escríbela y Claude te responde aquí mismo, al momento, usando esta lección. Puedes seguir preguntando sobre su respuesta.' : 'Escríbela y te enseño al instante lo que dice la lección sobre eso. Para que te conteste Claude con una explicación a medida, pon tu clave en Ajustes (opcional).'}</p>
    <label for="askq" class="lbl">Tu pregunta sobre "${esc(l.title)}"</label>
    <textarea id="askq" rows="3" maxlength="600" placeholder="No entiendo por qué…"></textarea>
    <div class="row"><button class="btn dark sm" data-act="ask">${hasKey ? 'Preguntar a Claude' : 'Responder al momento'}</button><span class="muted sm" id="askst" role="status"></span></div>
    ${list ? `<ol class="qalist">${list}</ol>` : ''}</div>`;
}
// Texto de Claude en párrafos y negrita, siempre escapado
function rich(t) {
  return String(t).split(/\n{2,}|\n/).filter(Boolean).map((p) => '<p>' + esc(p).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>') + '</p>').join('');
}
function refreshAsk(id) {
  const old = $('#askbox'); if (!old) return;
  const keep = ($('#askq') || {}).value || '';
  const tmp = document.createElement('div'); tmp.innerHTML = askCard(ALL[id].lesson);
  old.replaceWith(tmp.firstElementChild);
  const ta = $('#askq'); if (ta) ta.value = keep;
}
// pendingIdx: pregunta ya guardada que se quiere mandar ahora a Claude
async function doAsk(id, pendingIdx) {
  const l = ALL[id].lesson;
  const ta = $('#askq');
  let q;
  if (pendingIdx != null) q = (qaList(id)[pendingIdx] || {}).q;
  else q = ta ? ta.value.trim() : '';
  if (!q) { if (ta) ta.focus(); return; }
  const hasKey = !!store.settings().apiKey;
  const put = (a, by) => store.update((s) => {
    const p = Object.assign({}, prog(id)); const qa = (p.qa || []).slice();
    const item = { q, a, by, t: Date.now() };
    if (pendingIdx != null) qa[pendingIdx] = item; else qa.push(item);
    s.lessons[id] = Object.assign(p, { qa });
  });
  const fallback = () => {
    const a = localAnswer(l, q) || 'No encuentro eso en la lección. Prueba a preguntarlo con otras palabras, o cópialo a Claude.';
    put(a, 'leccion');
  };
  if (!hasKey) { fallback(); if (ta && pendingIdx == null) ta.value = ''; refreshAsk(id); gain(1, 'duda resuelta'); return; }
  const st = $('#askst'); if (st) st.textContent = 'Claude está contestando…';
  document.querySelectorAll('#askbox button').forEach((b) => { b.disabled = true; });
  try {
    const hist = qaList(id).filter((x) => x.a && x.by === 'claude').slice(-4);
    const a = await askClaude(l, q, hist);
    put(a, 'claude'); if (ta && pendingIdx == null) ta.value = '';
    refreshAsk(id); gain(1, 'duda resuelta');
  } catch (e) {
    if (pendingIdx == null) { fallback(); if (ta) ta.value = ''; }
    refreshAsk(id);
    const s2 = $('#askst'); if (s2) s2.textContent = 'No he podido conectar con Claude. Te muestro lo que dice la lección.';
  }
}

// Test: las falladas vuelven al final de la cola hasta acertarlas.
// quiz = { queue:[índices], i: posición en la cola, first:{índice:true/false}, att:{índice:intentos}, pick, tries }
function quizOf(l, p) {
  const q = p.quiz;
  if (q && Array.isArray(q.queue)) return q;
  return { queue: l.quiz.map((_, i) => i), i: 0, first: {}, att: {}, tries: (q && q.tries) || 0 };
}
const firstOk = (q) => Object.values(q.first || {}).filter(Boolean).length;

function stepQuiz(l, p) {
  const q = quizOf(l, p);
  const total = l.quiz.length;
  if (q.i >= q.queue.length) {
    const ok = firstOk(q);
    const retried = total - ok;
    return `<div class="card center"><span class="mono huge">${total}/${total}</span>
      <h2 class="h2">¡Test completo!</h2>
      <p class="muted">${retried === 0 ? 'Las has acertado todas a la primera.' : (retried === 1 ? `A la primera acertaste ${ok}. La otra la repetiste hasta acertarla, y así es como se queda.` : `A la primera acertaste ${ok}. Las otras ${retried} las repetiste hasta acertarlas, y así es como se quedan.`)}</p>
      <div class="row center"><button class="btn ghost" data-act="quizreset">Repetir el test</button><button class="btn dark" data-act="quizpass">Ir a Reformula</button></div></div>`;
  }
  const qi = q.queue[q.i];
  const item = l.quiz[qi];
  const picked = q.pick;
  const again = (q.att[qi] || 0) > 0 && picked == null;
  const opts = item.num ? '' : order(item.o.length, l.id + ':' + qi + ':' + (q.att[qi] || 0) + ':' + (q.tries || 0)).map((i) => {
    const o = item.o[i];
    let cls = '';
    if (picked != null) cls = i === item.a ? ' right' : i === picked ? ' wrong' : ' dim';
    return `<li><button class="opt${cls}" data-act="pick" data-v="${i}"${picked != null ? ' disabled' : ''}>${esc(o)}</button></li>`;
  }).join('');
  const good = item.num ? (picked != null && Math.abs(Number(picked) - item.a) <= (item.tol || 0)) : picked === item.a;
  const last = q.i + 1 >= q.queue.length;
  const fb = picked != null ? `<div class="fb ${good ? 'ok' : 'ko'}"><b>${good ? '¡Bien!' : 'No exactamente.'}</b> ${esc(item.why)}${good ? '' : ' <b>Esta volverá a salir al final hasta que la aciertes.</b>'}</div>
    <div class="row end"><button class="btn dark" data-act="nextq">${last && good ? 'Ver resultado' : 'Siguiente pregunta'}</button></div>` : '';
  const right = q.right || [];
  const dots = l.quiz.map((_, i) => `<i class="${right.includes(i) ? 'on' : i === qi ? 'cur' : ''}"></i>`).join('');
  return `<div class="card narrow"><div class="split"><span class="eyebrow">MINI TEST${again ? ' · REPETICIÓN' : ''}</span><span class="mono sm">${right.length} de ${total} acertadas</span></div>
    <div class="dots">${dots}</div>
    <h2 class="h2">${item.num ? '<span class="tag">Ejercicio de cálculo</span> ' : ''}${esc(item.q)}</h2>${item.fig ? `<div class="qfig">${anim(item.fig)}</div>` : ''}${item.num
      ? `<label class="lbl" for="qnum">Tu respuesta${/en %/.test(item.q) ? ' (en %)' : /en €|, en €/.test(item.q) ? ' (en €)' : /años/.test(item.q) ? ' (en años)' : ''}</label><div class="row"><input id="qnum" type="number" step="any" inputmode="decimal" ${picked != null ? 'disabled value="' + esc(picked) + '"' : ''}>${picked == null ? '<button class="btn dark" data-act="pick">Comprobar</button>' : ''}</div>`
      : `<ol class="opts">${opts}</ol>`}${fb}</div>`;
}

function stepRefo(l, p) {
  return `<div class="card narrow"><span class="eyebrow">REFORMULA</span><h2 class="h2">Explícalo con tus palabras</h2>
    <p class="muted">Sin mirar la lección. Dos o tres frases (mínimo ${MIN_WORDS[tierOf(l.id)]} palabras). Una arañita leerá cada frase: subraya lo que dices bien y rodea en rojo lo que está mal o mal escrito.</p>
    <label for="refo" class="lbl">Qué he aprendido</label>
    <textarea id="refo" rows="7" placeholder="Con mis palabras…">${esc(p.refo || '')}</textarea>
    <div class="row"><button class="btn dark" data-act="refocheck">Comprobar</button><span class="muted sm" id="refoby"></span></div>
    <div id="refofb"></div></div>`;
}

let refoTimer = 0;
function bindRefo(l) {
  const ta = $('#refo'); if (!ta) return;
  ta.addEventListener('input', () => {
    clearTimeout(refoTimer);
    refoTimer = setTimeout(() => store.update((s) => { s.lessons[l.id] = Object.assign(prog(l.id), { refo: ta.value, refoAt: Date.now() }); }), 600);
  });
}

function setProg(id, patch) {
  store.update((s) => { s.lessons[id] = Object.assign({}, prog(id), patch); });
}

function advance(id) {
  const l = ALL[id].lesson, p = prog(id), steps = stepsOf(l);
  if (p.done) { location.hash = '#/'; return; }
  if (p.step + 1 >= steps.length) return completeLesson(id);
  setProg(id, { step: p.step + 1 });
  if (ui.quick) { quickDone(id); return; }
  route();
}

function quickDone(id) {
  app.querySelector('#lbody').innerHTML = `<div class="card center"><h2 class="h2">Hecho por hoy</h2>
    <p class="muted">Guardado. La próxima vez sigues justo desde aquí. Tu racha cuenta igual.</p>
    <div class="row center"><a class="btn ghost" href="#/">Volver al inicio</a><a class="btn dark" href="#/l/${id}">Seguir un poco más</a></div></div>`;
}

function completeLesson(id) {
  const e = ALL[id];
  setProg(id, { done: true, doneAt: Date.now(), step: stepsOf(e.lesson).length - 1 });
  gain(8, 'lección completada');
  badge('first', 'Primera lección');
  if (ADE.lessons.filter((l) => l.mod === '1').every((l) => isDone(l.id))) badge('mod1', 'Módulo 1 de ADE completo');
  if (['frontal', 'parietal', 'temporal', 'occipital'].every((r) => openRegions().includes(r))) badge('brain4', 'Los cuatro lóbulos abiertos');
  if (store.streak() >= 7) badge('week', '7 días de racha');
  if (store.get().days.length >= 30) badge('month', 'Primer mes');
  const next = e.study.lessons[e.idx + 1];
  const unlockTxt = (e.lesson.unlocks || []).length ? `<p class="muted">Se ha abierto en el cerebro: ${e.lesson.unlocks.map((r) => NEU.regions[r].name).join(', ')}.</p>` : '';
  app.querySelector('#lbody').innerHTML = `<div class="card center"><span class="mk done big">${ico('check', 22)}</span><h2 class="h1">¡Lección completada!</h2>${unlockTxt}
    <div class="row center"><a class="btn ghost" href="#/">Volver a la rueda</a>
    ${next && !next.soon ? `<a class="btn dark" href="#/l/${next.id}">Siguiente: ${esc(next.title)}</a>` : ''}
    ${e.study.key === 'neuro' ? '<a class="btn ghost" href="#/cerebro">Ver el cerebro</a>' : ''}</div></div>`;
}

// ---------------- SIMULADOR ----------------
function simState(id) { return store.get().sims[id] || { i: 0, answers: [], done: false }; }
function setSim(id, patch) { store.update((s) => { s.sims[id] = Object.assign({}, simState(id), patch); }); }

function simBody(sim, fromLesson) {
  const s = simState(sim.id), total = sim.tasks.length;
  const study = SIMS[sim.id].study;
  const upto = study.lessons.findIndex((l) => l.id === sim.after) + 1;
  const anyOrder = (study.lessons[upto - 1] || {}).sec === 'casos';
  const head = `<div class="card sim-head"><span class="eyebrow">SIMULADOR DE TRABAJO REAL · ${anyOrder ? 'USA LO QUE HAS APRENDIDO' : 'USA LAS LECCIONES 1 A ' + upto}</span>
    <h2 class="h2">${esc(sim.title)}</h2><p><b>Tu puesto:</b> ${esc(sim.role)}</p><div class="brief">${esc(fill(sim.brief))}</div></div>`;
  if (s.i >= total) {
    const ok = s.answers.filter((a, i) => isRight(sim.tasks[i], a)).length;
    const int = s.interest;
    return head + `<div class="card"><div class="split"><h2 class="h2">Resultado: <span class="mono">${ok}/${total}</span></h2></div>
      <span class="eyebrow">ASÍ ES ESTE TRABAJO</span><p class="lead sm2">${esc(sim.adult)}</p>
      <p class="b">¿Te ves en este tipo de trabajo?</p>
      <div class="row">${['Me interesa', 'Quizá', 'No es para mí'].map((t) => `<button class="chip${int === t ? ' on' : ''}" data-act="interest" data-v="${esc(t)}" data-sim="${sim.id}">${t}</button>`).join('')}</div>
      <div class="row end">${s.done ? `<button class="btn ghost" data-act="simagain" data-sim="${sim.id}">Repetir</button>` : ''}
      <button class="btn dark" data-act="simfinish" data-sim="${sim.id}" data-l="${fromLesson || ''}">${fromLesson && !isDone(fromLesson) ? 'Terminar la lección' : 'Terminar'}</button></div></div>`;
  }
  const t = sim.tasks[s.i];
  const picked = s.pick;
  let field;
  if (t.num) {
    field = `<label class="lbl" for="simnum">Tu respuesta</label><div class="row"><input id="simnum" type="number" step="any" inputmode="decimal" ${picked != null ? 'disabled value="' + esc(picked) + '"' : ''}>
      ${picked == null ? `<button class="btn dark" data-act="simnum" data-sim="${sim.id}">Comprobar</button>` : ''}</div>`;
  } else {
    field = '<ol class="opts">' + order(t.o.length, sim.id + ':' + s.i + ':' + (s.tries || 0)).map((i) => {
      const o = t.o[i];
      let cls = '';
      if (picked != null) cls = i === t.a ? ' right' : i === picked ? ' wrong' : ' dim';
      return `<li><button class="opt${cls}" data-act="simpick" data-sim="${sim.id}" data-v="${i}"${picked != null ? ' disabled' : ''}>${esc(o)}</button></li>`;
    }).join('') + '</ol>';
  }
  const right = picked != null && isRight(t, picked);
  const fb = picked != null ? `<div class="fb ${right ? 'ok' : 'ko'}"><b>${right ? 'Correcto.' : 'No es eso.'}</b> ${esc(t.why)}</div>
    <div class="row end"><button class="btn dark" data-act="simnext" data-sim="${sim.id}">${s.i + 1 < total ? 'Siguiente encargo' : 'Ver cómo te ha ido'}</button></div>` : '';
  return head + `<div class="card narrow"><div class="split"><span class="eyebrow">ENCARGO ${s.i + 1} DE ${total}</span></div>
    <div class="dots">${sim.tasks.map((_, i) => `<i class="${i < s.i ? 'on' : i === s.i ? 'cur' : ''}"></i>`).join('')}</div>
    <h3 class="h2">${esc(fill(t.q))}</h3>${t.fig ? `<div class="qfig">${anim(t.fig)}</div>` : ''}${field}${fb}</div>`;
}
function isRight(t, a) { return t.num ? Math.abs(Number(a) - t.a) <= (t.tol || 0) : a === t.a; }

function simAvailable(sim) {
  const p = store.get().lessons[sim.after];
  return !!p && (p.done || p.step >= 3);
}

function viewSim(id) {
  const e = SIMS[id];
  if (!e) { location.hash = '#/simuladores'; return; }
  if (!simAvailable(e.sim)) {
    app.innerHTML = header('sims') + `<main class="page"><div class="card center"><span class="mk lock big">${ico('lock', 22)}</span><h1 class="h1">Simulador bloqueado</h1>
      <p class="muted">Se abre al final de la lección "${esc(ALL[e.sim.after].lesson.title)}".</p><a class="btn dark" href="#/simuladores">Volver</a></div></main>`;
    return;
  }
  const lp = store.get().lessons[e.sim.after];
  const fromLesson = lp && !lp.done ? e.sim.after : '';
  app.innerHTML = header('sims') + `<main class="page lesson ${e.study.key === 'neuro' ? 'is-neuro' : ''}"><a class="back" href="#/simuladores">${ico('back')} Simuladores</a><div id="lbody">${simBody(e.sim, fromLesson)}</div></main>`;
}

function viewSims() {
  const block = (st) => `<section class="card ${st.key === 'neuro' ? 'neuro' : ''}"><span class="eyebrow">${st.label.toUpperCase()} · ${esc(st.name.toUpperCase())}</span>
    <p class="${st.key === 'neuro' ? 'soft' : 'muted'} sm">Cada simulador aparece al terminar una lección ★ y junta todo lo aprendido hasta ella.</p>
    <ol class="simlist">${st.sims.map((sim) => {
      const av = simAvailable(sim), s = simState(sim.id);
      const upto = st.lessons.findIndex((l) => l.id === sim.after) + 1;
      const score = s.done ? s.answers.filter((a, i) => isRight(sim.tasks[i], a)).length + '/' + sim.tasks.length : '';
      const inner = `<span class="mk ${s.done ? 'done' : av ? 'now' : 'lock'}">${s.done ? ico('check', 11) : av ? '' : ico('lock', 11)}</span>
        <span class="t"><b>${esc(sim.title)}</b><br><span class="sm">${esc(sim.role)} · ${(st.lessons[upto - 1] || {}).sec === 'casos' ? 'tras ' + esc((st.lessons[upto - 1] || {}).title || '') : 'lecciones 1 a ' + upto}</span></span>
        <span class="sm mono">${score}${s.interest ? ' · ' + esc(s.interest) : ''}</span>`;
      return av ? `<li><a href="#/s/${sim.id}">${inner}</a></li>` : `<li class="locked">${inner}</li>`;
    }).join('')}</ol></section>`;
  app.innerHTML = header('sims') + `<main class="page"><h1 class="h1 pagetitle">Simuladores de trabajo real</h1>
    <p class="muted">Encargos como los que te pedirían en un trabajo de verdad. Al final ves cómo es ese trabajo y si te ves en él.</p>
    <div class="grid2">${block(STUDIES.ade)}${block(STUDIES.neuro)}</div>${drawerHtml()}</main>`;
  if (drawer) drawer.destroy();
  drawer = mountDrawer($('#drstage'), { initial: ui.drawerI, dots: $('#drdots'), onChange: (i) => { ui.drawerI = i; } });
}

// ---------- Mi cajón: carpetas con lo que has escrito y hecho ----------
const fmtDate = (t) => t ? new Date(t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }) : '';
function folderRefo(st) {
  const s = store.get();
  const items = st.lessons.filter((l) => s.lessons[l.id] && (s.lessons[l.id].refo || '').trim()).map((l) => {
    const p = s.lessons[l.id];
    const href = p.done ? `#/l/${l.id}?paso=2` : `#/l/${l.id}`;
    return `<details class="fitem"><summary><b>${esc(l.title)}</b><span class="sm">${p.refoOk ? 'aprobada · ' : ''}${esc(fmtDate(p.refoAt || p.doneAt))}</span></summary>
      <p class="ftxt">${esc(p.refo)}</p><a class="btn ghost sm" href="${href}">Abrir la lección</a></details>`;
  });
  return items.join('') || '<p class="muted sm">Aún no hay nada. Cada vez que explicas una lección con tus palabras, se guarda aquí.</p>';
}
function folderSims(st) {
  const items = st.sims.filter((sim) => simState(sim.id).done).map((sim) => {
    const s = simState(sim.id), ok = s.answers.filter((a, i) => isRight(sim.tasks[i], a)).length;
    return `<details class="fitem"><summary><b>${esc(sim.title)}</b><span class="sm">${ok}/${sim.tasks.length}${s.interest ? ' · ' + esc(s.interest) : ''}</span></summary>
      <p class="sm"><b>Tu puesto:</b> ${esc(sim.role)}</p><p class="ftxt">${esc(sim.adult)}</p>
      <p class="sm"><b>¿Te ves en este trabajo?</b> ${esc(s.interest || 'Aún no has contestado')}</p>
      <a class="btn ghost sm" href="#/s/${sim.id}">Abrir el simulador</a></details>`;
  });
  return items.join('') || '<p class="muted sm">Aún no hay nada. Al terminar un simulador, queda aquí con tu resultado y si te ves en ese trabajo.</p>';
}
function folderQA() {
  const s = store.get(), out = [];
  Object.keys(s.lessons).forEach((id) => {
    if (!ALL[id]) return;
    (s.lessons[id].qa || []).forEach((x) => out.push(`<details class="fitem"><summary><b>${esc(x.q)}</b><span class="sm">${esc(ALL[id].lesson.title)}${x.a ? '' : ' · pendiente'}</span></summary>
      ${x.a ? `<div class="ftxt">${rich(x.a)}</div>` : '<p class="muted sm">Sin respuesta todavía.</p>'}<a class="btn ghost sm" href="#/l/${id}">Ir a la lección</a></details>`));
  });
  return out.join('') || '<p class="muted sm">Aún no hay nada. Las dudas que escribas bajo cada lección quedan guardadas aquí con la respuesta de Claude.</p>';
}
function drawerHtml() {
  const F = [
    { tab: 'Reformula ADE', title: 'Reformulaciones · ADE y negocios', cls: 'f-ade', body: folderRefo(STUDIES.ade) },
    { tab: 'Reformula Neuro', title: 'Reformulaciones · Neurociencia', cls: 'f-neu', body: folderRefo(STUDIES.neuro) },
    { tab: 'Simulador ADE', title: 'Simulaciones · ADE y negocios', cls: 'f-ade2', body: folderSims(STUDIES.ade) },
    { tab: 'Simulador Neuro', title: 'Simulaciones · Neurociencia', cls: 'f-neu2', body: folderSims(STUDIES.neuro) },
    { tab: 'Mis dudas', title: 'Mis dudas a Claude', cls: 'f-qa', body: folderQA() }
  ];
  return `<section class="drawer" aria-label="Mi cajón"><div class="dr-head"><span class="eyebrow">MI CAJÓN</span><h2 class="h2">Lo que has escrito y hecho</h2>
    <p class="muted sm">Agarra la pestaña o el título y tira hacia abajo para pasar a la siguiente carpeta; hacia arriba, para volver.</p></div>
    <div class="dr-stage" id="drstage" tabindex="0" aria-roledescription="pila de carpetas">${F.map((f, i) => `<div class="folder ${f.cls}" style="--ti:${i % 3}" role="group" aria-label="${esc(f.title)}">
      <span class="f-tab">${esc(f.tab)}</span><div class="f-body"><span class="f-grip" aria-hidden="true"></span><h3 class="f-title">${esc(f.title)}</h3>${f.body}</div></div>`).join('')}</div>
    <div class="dr-dots" id="drdots">${F.map((f, i) => `<button aria-label="${esc(f.title)}"></button>`).join('')}</div></section>`;
}

// ---------------- PREMIOS ----------------
function viewPrizes() {
  const s = store.get(), lv = store.level();
  const tab = ['cafe', 'cartas', 'insignias'].includes(ui.pz) ? ui.pz : 'cafe';
  const tabs = [['cafe', 'Cafetería'], ['cartas', 'Cartas'], ['insignias', 'Insignias']].map(([k, n]) => `<button class="chip${tab === k ? ' on' : ''}" data-act="pztab" data-v="${k}" aria-pressed="${tab === k}">${n}</button>`).join('');
  app.innerHTML = header('prem') + `<main class="page"><h1 class="h1 pagetitle">Tu cafetería</h1><div class="row pz-tabs">${tabs}</div><div id="cfhost" class="cf"></div></main>`;
  const badgesHtml = () => `<div class="card"><div class="split"><span class="eyebrow">INSIGNIAS</span><span class="mono sm">Nivel ${lv.lvl} · ${s.xp} XP</span></div>
    <ul class="badges">${BADGES.map(([k, n]) => `<li class="badge${s.badges[k] ? ' on' : ''}">${s.badges[k] ? ico('check', 12) : ico('lock', 12)} ${esc(n)}</li>`).join('')}</ul>
    <p class="muted sm">XP: Aprende +5 · cada acierto del test +2 · Reformula +10 · cada encargo del simulador +5 · lección completada +8. Cada estudio exige más a medida que avanzas: Reformula pide 8, luego 12 y al final 16 palabras como mínimo.</p></div>`;
  cafe.render($('#cfhost'), tab, { esc, toast, badgesHtml, lessonInfo: (lid) => (ALL[lid] ? { title: ALL[lid].lesson.title, done: isDone(lid) } : null) });
}

// ---------------- AJUSTES ----------------
function viewSettings() {
  const set = store.settings(), st = sync.getStatus(), p = store.get().profile;
  const statusTxt = { off: 'Sin conectar: todo se guarda solo en este dispositivo.', out: 'Lista para entrar con tu cuenta de Google.', expired: 'La sesión de Google ha caducado (pasa cada hora por seguridad). Tu progreso está a salvo: pulsa «Reconectar» y se junta todo.', syncing: 'Guardando en tu Google Drive…', ok: 'Guardado en tu Google Drive' + (st.email ? ' (' + st.email + ')' : '') + '.', error: 'Aviso: ' + st.lastError }[st.status];
  app.innerHTML = header('aj') + `<main class="page"><h1 class="h1 pagetitle">Ajustes</h1><div class="grid2">
    <div class="col">
      <a class="card folder-card" href="#/ajustes/notas" aria-label="Abrir la carpeta de notas"><svg width="44" height="36" viewBox="0 0 44 36" aria-hidden="true"><path d="M2 8a4 4 0 0 1 4-4h10l4 4h18a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill="#C9BFDA"/><path d="M2 14a4 4 0 0 1 4-4h32a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill="#8A7FA0"/></svg>
        <span><b>Notas</b><br><span class="muted sm">${liveNotes().length} ${liveNotes().length === 1 ? 'nota' : 'notas'} · toca para abrir</span></span><span class="chev">${ico('back', 16)}</span></a>
      <section class="card"><span class="eyebrow">TU PERFIL</span><p class="muted sm">Lo usamos para elegir los ejemplos.</p>
        <p class="sm"><b>Has probado:</b> ${esc((p.tried || []).join(', ') || 'nada todavía')}<br><b>Herramientas:</b> ${esc((p.tools || []).join(', ') || 'ninguna')}</p>
        <div class="row"><a class="btn ghost sm" href="#/bienvenida">Cambiar mis respuestas</a></div>
        <span class="lbl">Tiempo al día</span><div class="row">${[5, 10, 15].map((m) => `<button class="chip${p.minutes === m ? ' on' : ''}" data-act="minutes" data-v="${m}">${m} min</button>`).join('')}</div></section>
      <section class="card"><span class="eyebrow">RUEDA DE INICIO</span><p class="muted sm">Elige cómo se ve la rueda. Puedes cambiarlo cuando quieras, también desde la propia rueda.</p>
        <div class="row">${[['clasica', 'Clásica'], ['paneles', 'Paneles']].map(([k, t]) => `<button class="chip${(set.wheel || 'clasica') === k ? ' on' : ''}" data-act="wheel" data-v="${k}">${t}</button>`).join('')}</div></section>
      <section class="card"><span class="eyebrow">COPIA DE SEGURIDAD</span><p class="muted sm">Descarga todo tu progreso en un archivo. Si algún día cambias de móvil o falla la nube, lo restauras aquí.</p>
        <div class="row"><button class="btn dark sm" data-act="export">Descargar copia</button><label class="btn ghost sm file">Restaurar copia<input type="file" accept="application/json,.json" id="importf"></label></div></section>
      ${ui.deferredInstall ? '<section class="card"><span class="eyebrow">INSTALAR</span><p class="muted sm">Instala la app en este dispositivo para abrirla como una app normal.</p><button class="btn dark sm" data-act="install">Instalar</button></section>' : ''}
    </div>
    <div class="col">
      <section class="card" id="acct"><span class="eyebrow">TU CUENTA</span>
        <p class="sm">${esc(statusTxt)}</p>
        ${st.status === 'off' ? `<p class="muted sm">Para guardar tu progreso en tu Google Drive falta el <b>ID de cliente de Google</b>. Se pone una sola vez en el archivo <b>js/config.js</b> (mira LEEME.md, apartado 4) y vale para todos tus dispositivos. Mientras, puedes pegarlo aquí solo para este dispositivo.</p>
        <form id="gform" class="form"><label class="lbl" for="gcid">ID de cliente de Google</label><input id="gcid" type="text" autocomplete="off" placeholder="1234-abc.apps.googleusercontent.com" value="${esc(set.gClient)}">
        <div class="row"><button class="btn ghost sm" type="submit">Guardar</button></div></form>` :
        st.status === 'out' ? `<p class="muted sm">Entra con tu Gmail y tu progreso se guardará en tu Google Drive, en una carpeta oculta que solo usa la app. En el móvil o en el ordenador, entra con el mismo Gmail y verás lo mismo.</p>
        <div class="row"><button class="btn dark sm gbtn" data-act="glogin"><span class="g" aria-hidden="true">G</span> Entrar con Google</button></div>` :
        `<p class="muted sm">Lo que hagas en cualquier dispositivo se junta con lo de los demás, sin borrar nada. Sin internet se guarda aquí y se sube al volver la conexión.</p>
        <div class="row">${st.status === 'expired' ? '<button class="btn dark sm gbtn" data-act="greconnect"><span class="g" aria-hidden="true">G</span> Reconectar</button>' : '<button class="btn ghost sm" data-act="syncnow">Guardar ahora</button>'}<button class="btn ghost sm" data-act="logout">Cerrar sesión</button></div>`}
      </section>
      <section class="card"><span class="eyebrow">CORRECCIÓN CON IA (OPCIONAL)</span><p class="muted sm">Sin clave, la app revisa tu reformulación buscando las ideas clave. Con una clave de la API de Anthropic, la corrige Claude. Se guarda solo en este dispositivo.</p>
        <form id="aiform" class="form"><label class="lbl" for="apikey">Clave de API</label><input id="apikey" type="password" autocomplete="off" placeholder="sk-ant-…" value="${esc(set.apiKey)}">
        <div class="row"><button class="btn ghost sm" type="submit">Guardar</button>${set.apiKey ? '<button class="btn ghost sm" type="button" data-act="delkey">Quitar clave</button>' : ''}</div></form></section>
    </div></div></main>`;
  const gf = $('#gform');
  if (gf) gf.addEventListener('submit', async (e) => {
    e.preventDefault();
    store.saveSettings({ gClient: $('#gcid').value.trim() });
    toast('ID de cliente guardado'); await sync.init(); route();
  });
  $('#aiform').addEventListener('submit', (e) => { e.preventDefault(); store.saveSettings({ apiKey: $('#apikey').value.trim() }); toast('Clave guardada en este dispositivo'); route(); });
  $('#importf').addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { try { store.importJson(r.result); toast('Copia restaurada'); route(); } catch (err) { toast(err.message); } };
    r.readAsText(f);
  });
}

// ---------------- BIENVENIDA ----------------
const OB_STEPS = ['intro', 'now', 'tried', 'tools', 'outcome', 'minutes', 'note', 'done'];
function viewWelcome() {
  if (ui.ob == null) ui.ob = { step: 0, data: JSON.parse(JSON.stringify(store.get().profile)) };
  const o = ui.ob, d = o.data, k = OB_STEPS[o.step];
  const chips = (key, list, multi) => '<div class="chips">' + list.map((t) => {
    const on = multi ? (d[key] || []).includes(t) : d[key] === t;
    return `<button class="chip${on ? ' on' : ''}" aria-pressed="${on}" data-act="ob" data-k="${key}" data-v="${esc(t)}" data-m="${multi ? 1 : 0}">${esc(t)}</button>`;
  }).join('') + '</div>';
  let body = '';
  if (k === 'intro') body = `<h1 class="h1">Hola. Antes de empezar, unas preguntas rápidas</h1><p class="muted">Sirven para que los ejemplos salgan de tu vida de estudiante y de lo que ya has probado. No hay respuestas buenas ni malas.</p>`;
  if (k === 'now') body = `<h1 class="h1">¿En qué momento estás?</h1><p class="muted">Puedes marcar varias.</p>${chips('now', ONB.now, true)}`;
  if (k === 'tried') body = `<h1 class="h1">¿Qué has probado alguna vez?</h1><p class="muted">Aunque saliera mal o lo dejaras. Marca todas las que quieras.</p>${chips('tried', ONB.tried.map((x) => x[0]), true)}`;
  if (k === 'tools') body = `<h1 class="h1">¿Qué herramientas sabes usar?</h1><p class="muted">Marca todas las que quieras.</p>${chips('tools', ONB.tools, true)}`;
  if (k === 'outcome') body = `<h1 class="h1">Si probaste algo, ¿cómo te fue?</h1><p class="muted">Si falló, los simuladores te ayudarán a ver por qué.</p>${chips('outcome', ONB.outcome, false)}`;
  if (k === 'minutes') body = `<h1 class="h1">¿Cuánto tiempo tienes al día?</h1><p class="muted">Lo puedes cambiar en Ajustes. Si un día solo tienes 5 minutos, también vale.</p>
    <div class="mins">${[5, 10, 15].map((m) => `<button class="minbtn${d.minutes === m ? ' on' : ''}" data-act="obmin" data-v="${m}"><span class="mono">${m}</span><span class="sm">min</span></button>`).join('')}</div>`;
  if (k === 'note') body = `<h1 class="h1">¿Algo más que quieras contarme?</h1><p class="muted">Opcional. Por ejemplo: "Tuve una tienda en Shopify pero no vendía y no sé por qué".</p>
    <label class="lbl" for="obnote">En una o dos frases</label><textarea id="obnote" rows="4">${esc(d.note || '')}</textarea>`;
  if (k === 'done') {
    const g = new Set((d.tried || []).map((t) => (ONB.tried.find((x) => x[0] === t) || [])[1]));
    const extra = g.has('online') ? 'tus ventas online' : g.has('freelance') ? 'tus trabajos para otros' : '';
    body = `<h1 class="h1">Listo, ya te conozco un poco</h1><p class="lead sm2">Verás ejemplos de tu día a día de estudiante${extra ? ' y de ' + extra : ''}, siempre con números pequeños y explicados.</p><p class="muted">Empiezas por la primera lección de cada estudio. Cada una se abre al terminar la anterior.</p>`;
  }
  const last = k === 'done';
  app.innerHTML = `<main class="welcome"><div class="logo center">APRENDE<span>·</span></div>
    <div class="card wcard"><div class="split"><span class="mono eyebrow">${last ? 'HECHO' : o.step === 0 ? 'BIENVENIDA' : 'PREGUNTA ' + o.step + ' DE 6'}</span>
      <div class="obdots" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map((i) => `<i class="${i <= o.step ? 'on' : ''}"></i>`).join('')}</div></div>
      ${body}
      <div class="row between">${o.step > 0 && !last ? '<button class="btn ghost" data-act="obback">Atrás</button>' : '<span></span>'}
      <button class="btn dark" data-act="${last ? 'obfinish' : 'obnext'}">${last ? 'Empezar' : o.step === 0 ? 'Vamos' : 'Siguiente'}</button></div></div></main>`;
}


// ---------- RECORDAR: mini juego para no olvidar lo estudiado ----------
function recLessons(st) { return st.lessons.filter((l) => !l.soon && isDone(l.id)); }
function recPool(st, scope) {
  let ls = recLessons(st);
  if (scope === 'fav') ls = ls.filter((l) => (store.get().lessons[l.id] || {}).fav);
  return poolFor(ls.map((l) => l.id));
}
function recallRow(st) {
  const neuro = st.key === 'neuro', ls = recLessons(st);
  if (!ls.length) return `<p class="${neuro ? 'soft' : 'muted'} sm rec-hint">Al terminar tu primera lección se abre aquí el juego <b>Recordar</b>.</p>`;
  const pool = poolFor(ls.map((l) => l.id)), c = counts(pool, store.get().recall || {}), todo = c.due + c.new;
  return `<div class="rec-row"><a class="btn ghost${neuro ? ' on-dark' : ''}" href="#/recordar/${st.key}">Recordar lo estudiado</a>
    <span class="${neuro ? 'soft' : 'muted'} sm">${pool.length} tarjetas · ${todo ? todo + ' por repasar' : 'todo al día'}</span></div>`;
}
function recStart(key, scope, lock) {
  const st = STUDIES[key], pool = recPool(st, scope);
  if (!pool.length) return false;
  const deck = pickDeck(pool, store.get().recall || {}, 6, Math.random);
  ui.rec = { study: key, scope, lock: !!lock, phase: 'play', pool, deck, queue: deck.map((c) => c.key), i: 0, first: {}, right: [], res: null, xp: false, lastFmt: null };
  recSetup(deck[0]);
  return true;
}
function recSetup(card) {
  const r = ui.rec;
  r.fmt = pickFormat(card, r.pool, r.lastFmt, Math.random); r.lastFmt = r.fmt;
  r.q = makeQuestion(card, r.pool, Math.random, 'def'); r.res = null;
}
function viewRecall(key) {
  const st = STUDIES[key]; if (!st) { location.hash = '#/'; return; }
  if (!ui.rec || ui.rec.study !== key) ui.rec = { study: key, phase: 'start', scope: 'all' };
  const r = ui.rec, neuro = key === 'neuro';
  let body = '';
  if (r.phase === 'start') {
    const all = recPool(st, 'all'), fav = recPool(st, 'fav'), c = counts(all, store.get().recall || {});
    const rows = recLessons(st).map((l) => {
      const f = (store.get().lessons[l.id] || {}).fav;
      return `<li><span class="t">${esc(l.title)}<br><span class="sm muted">${(poolFor([l.id])).length} tarjetas</span></span>
        <button class="chip favbtn${f ? ' on' : ''}" data-act="fav" data-v="${l.id}" aria-pressed="${!!f}">${f ? '★ Favorita' : '☆ Favorita'}</button></li>`;
    }).join('');
    body = `<div class="card ${neuro ? 'neuro' : ''}"><span class="eyebrow">RECORDAR · ${st.label.toUpperCase()} · ${esc(st.name.toUpperCase())}</span>
      <h1 class="h1">¿Te acuerdas de lo que has estudiado?</h1>
      ${all.length ? `<p class="${neuro ? 'soft' : 'muted'}">Rondas de 6 retos: enfoca una pista borrosa, desliza verdadero o falso y ordena letras. Las que fallas vuelven hasta que las aciertas, y las que más se te olvidan salen antes.</p>
      <div class="rec-stats"><span><b class="mono">${c.mastered}</b> dominadas</span><span><b class="mono">${c.learning}</b> aprendiendo</span><span><b class="mono">${c.due + c.new}</b> por repasar</span></div>
      <div class="chips"><button class="chip${r.scope === 'all' ? ' on' : ''}" data-act="rscope" data-v="all">Todo lo estudiado (${all.length})</button>
        <button class="chip${r.scope === 'fav' ? ' on' : ''}" data-act="rscope" data-v="fav"${fav.length ? '' : ' disabled'}>★ Mis favoritas (${fav.length})</button></div>
      <div class="row"><button class="btn ${neuro ? 'light' : 'dark'}" data-act="rstart">Empezar una ronda</button></div>` :
      '<p class="muted">Todavía no has terminado ninguna lección de este estudio. Cuando termines la primera, aquí aparecerán sus tarjetas.</p>'}</div>
      ${rows ? `<div class="card"><span class="eyebrow">LO QUE NO QUIERO OLVIDAR</span><p class="muted sm">Marca como favoritas las lecciones que más te han gustado: podrás jugar solo con ellas.</p><ul class="rec-list">${rows}</ul></div>` : ''}`;
  } else if (r.phase === 'play') {
    const q = r.q, total = r.deck.length;
    const lesson = ALL[q.card.lid].lesson;
    const again = r.first[q.card.key] === false && r.res == null;
    body = `<div class="card narrow rc-card"><div class="split"><span class="eyebrow">RECORDAR · ${esc(FORMATS[r.fmt].name.toUpperCase())}${again ? ' · OTRA VEZ' : ''}</span><span class="mono sm">${r.right.length} de ${total}</span></div>
      <div class="dots">${r.deck.map((c) => `<i class="${r.right.includes(c.key) ? 'on' : c.key === q.card.key ? 'cur' : ''}"></i>`).join('')}</div>
      <span class="tag rq-tag">${esc(lesson.title)}</span>
      <div id="rcHost"></div><div id="rcFb"></div></div>`;
  } else {
    const ok = r.deck.filter((c) => r.first[c.key]).length, missed = r.deck.filter((c) => !r.first[c.key]);
    body = `<div class="card center ${neuro ? 'neuro' : ''}"><span class="mono huge">${ok}/${r.deck.length}</span>
      <h2 class="h2">${missed.length ? 'Ronda terminada' : '¡Todas a la primera!'}</h2>
      ${missed.length ? `<p class="${neuro ? 'soft' : 'muted'}">Estas son las que se te escaparon. Volverán pronto:</p>
        <ul class="rec-miss">${missed.map((c) => `<li><b>${esc(c.term)}</b><span>${esc(c.def)}</span></li>`).join('')}</ul>` : '<p class="muted">Eso es que lo tienes fresco. Vuelve mañana y comprobamos si sigue ahí.</p>'}
      <div class="row center">${r.lock ? `<a class="btn ${neuro ? 'light' : 'dark'}" href="#/repaso">Volver al repaso</a>` : `<a class="btn ghost${neuro ? ' on-dark' : ''}" href="#/">Volver al inicio</a><button class="btn ${neuro ? 'light' : 'dark'}" data-act="rstart">Otra ronda</button>`}</div></div>`;
  }
  app.innerHTML = (r.lock ? lockHeader() : header('home')) + `<main class="page lesson ${neuro ? 'is-neuro' : ''}">${r.lock ? '' : `<a class="back" href="#/">${ico('back')} Inicio</a>`}${body}</main>`;
  if (r.phase === 'play') {
    const host = $('#rcHost');
    renderChallenge(host, r, (good) => recAnswer(good));
  }
}
function recAnswer(good) {
  const r = ui.rec; if (!r || r.res != null) return;
  const k = r.q.card.key;
  r.res = good;
  if (r.first[k] == null) { r.first[k] = good; store.update((s) => { s.recall = s.recall || {}; s.recall[k] = nextStat(s.recall[k], good); }); }
  if (good) { if (!r.right.includes(k)) r.right.push(k); } else r.queue.push(k);
  const last = r.i + 1 >= r.queue.length;
  const fb = $('#rcFb'); if (!fb) return;
  fb.innerHTML = `<div class="fb ${good ? 'ok' : 'ko'}"><b>${good ? '¡Eso es!' : 'Casi.'}</b> <b>${esc(r.q.card.term)}</b>: ${esc(r.q.card.def)}.${good ? '' : ' <b>Volverá a salir al final.</b>'}</div>
    <div class="row end"><button class="btn dark" data-act="rnext">${last && good ? 'Ver resultado' : 'Siguiente'}</button></div>`;
  const dots = document.querySelectorAll('.rc-card .dots i');
  r.deck.forEach((c, i) => { if (dots[i]) dots[i].className = r.right.includes(c.key) ? 'on' : c.key === r.q.card.key ? 'cur' : ''; });
  const n = document.querySelector('.rc-card .split .mono'); if (n) n.textContent = r.right.length + ' de ' + r.deck.length;
}

// ---------------- CEREBRO ----------------
const SHORT = { prefrontal: 'Prefrontal', frontal: 'Frontal', parietal: 'Parietal', temporal: 'Temporal', occipital: 'Occipital', cerebelo: 'Cerebelo', tronco: 'Tronco', limbico: 'Límbico' };
function viewBrain() {
  const open = openRegions();
  const sel = ui.brainSel;
  const reg = sel ? NEU.regions[sel] : null;
  const list = Object.entries(NEU.regions).map(([k, r]) => {
    const on = open.includes(k);
    return `<li><button class="regbtn${sel === k ? ' on' : ''}" data-act="reg" data-v="${k}"><span>${esc(r.name)}</span><span class="sm">${on ? 'abierta' : 'bloqueada'}</span></button></li>`;
  }).join('');
  let card;
  if (!reg) card = `<span class="eyebrow">TU CEREBRO</span><h1 class="h1">${open.length ? 'Toca una zona' : 'Aún todo por descubrir'}</h1>
    <p class="soft">${open.length ? 'Arrastra para girarlo. Las zonas que brillan ya las has aprendido.' : 'Las primeras lecciones son de células (neurona, glía, neurotransmisores). Las zonas del cerebro se abren a partir de la lección 5.'}</p>`;
  else if (open.includes(sel)) card = `<span class="eyebrow">${esc(reg.name.toUpperCase())} · ABIERTA</span><h1 class="h1">${esc(reg.name)}</h1><p class="soft">${esc(reg.text)}</p>
    <ul class="pills">${reg.terms.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><a class="btn light sm" href="#/l/${reg.lesson}">Repasar lección</a>`;
  else card = `<span class="eyebrow">BLOQUEADA</span><h1 class="h1">${esc(reg.name)}</h1><p class="soft">Se abre al terminar la lección "${esc(ALL[reg.lesson].lesson.title)}".</p>`;
  app.innerHTML = `<main class="brainpage"><header class="btop"><a class="back light" href="#/">${ico('back')} Volver a la rueda</a>
    <span class="eyebrow">ESTUDIO 2 · NEUROCIENCIA · ${open.length} / ${Object.keys(NEU.regions).length} ZONAS ABIERTAS</span></header>
    <div class="bwrap"><div class="bcanvas"><canvas id="brain" aria-label="Cerebro en 3D. Arrastra para girarlo y toca una zona"></canvas><span class="soft sm">Arrastra para girar · toca una zona</span></div>
    <aside class="bside"><div class="card glass">${card}</div><ol class="reglist">${list}</ol></aside></div>
    <section class="minis" aria-label="Guía rápida del cerebro">
      <figure class="mini"><canvas id="mini1" aria-label="Cerebro de lado: delante a la izquierda, detrás a la derecha"></canvas>
        <figcaption><span class="mini-lbl"><b>◀ FRENTE</b><b>ATRÁS ▶</b></span><span class="soft sm">De lado: la frente está a la izquierda y la nuca, a la derecha.</span></figcaption></figure>
      <figure class="mini"><canvas id="mini2" aria-label="Cerebro de lado con cada parte en un color"></canvas>
        <figcaption><ul class="legend">${Object.entries(REGION_COLORS).map(([k, c]) => `<li><i style="background:${c}"></i>${esc(SHORT[k])}</li>`).join('')}</ul></figcaption></figure>
    </section></main>`;
  minis.forEach((m) => m.destroy());
  minis = [mountMiniBrain($('#mini1'), { mode: 'side' }), mountMiniBrain($('#mini2'), { mode: 'color' })];
  if (brain) brain.destroy();
  brain = mountBrain($('#brain'), { open, selected: sel, onPick: (r) => { ui.brainSel = r; viewBrain(); } });
}

// ---------------- acciones ----------------
const VOZ_ACTS = new Set(['vrec', 'vstop', 'vtype', 'vagain', 'vnext', 'vcalc', 'sspeak', 'srec', 'sstop', 'stype', 'sretry', 'snext', 'sagain', 'sfinish']);
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, v = b.dataset.v;
  const id = (location.hash.match(/#\/l\/([a-z0-9]+)/) || [])[1];
  if (VOZ_ACTS.has(act) && id) { await vozui.handle(act, id); return; }
  if (act === 'pztab') { ui.pz = v; route(); }
  if (act === 'calopen') { const d = new Date(); ui.cal = { y: d.getFullYear(), m: d.getMonth() }; renderPanel(); }
  if (act === 'calclose') { ui.cal = null; renderPanel(); }
  if (act === 'calnav') { const d = new Date(ui.cal.y, ui.cal.m + Number(v), 1); ui.cal = { y: d.getFullYear(), m: d.getMonth() }; renderPanel(); }
  if (act === 'mod') { ui.mod = v; renderPanel(); }
  if (act === 'goto') { const p = prog(id); if (p.done) { ui.reviewId = id; ui.reviewStep = Number(v); route(); } else if (Number(v) <= p.step) { ui.reviewId = id; ui.reviewStep = Number(v); viewLessonAt(id, Number(v)); } }
  if (act === 'replay') { const box = $('#animbox'); box.innerHTML = anim(ALL[id].lesson.anim); }
  if (act === 'learned') {
    const p = prog(id);
    if (p.done) { viewLessonAt(id, 1); return; }
    if (p.step > 0) { viewLessonAt(id, p.step); return; }
    gain(5, 'Aprende'); advance(id);
  }
  if (act === 'pick') {
    const l = ALL[id].lesson, p = prog(id), q0 = quizOf(l, p);
    if (q0.pick != null || q0.i >= q0.queue.length) return;
    const q = JSON.parse(JSON.stringify(q0));
    const qi = q.queue[q.i], it = l.quiz[qi];
    let pv = Number(v);
    if (it.num) { const inp = $('#qnum'); pv = inp ? parseFloat(String(inp.value).replace(',', '.')) : NaN; if (!isFinite(pv)) { if (inp) inp.focus(); return; } }
    const good = it.num ? Math.abs(pv - it.a) <= (it.tol || 0) : pv === it.a;
    q.pick = pv;
    if (q.first[qi] == null) q.first[qi] = good;
    q.right = q.right || [];
    if (good) { if (!q.right.includes(qi)) q.right.push(qi); }
    else { q.att[qi] = (q.att[qi] || 0) + 1; q.queue.push(qi); } // vuelve al final hasta acertarla
    setProg(id, { quiz: q }); rerenderLessonStep(id, 1);
  }
  if (act === 'nextq') { const l = ALL[id].lesson, q = JSON.parse(JSON.stringify(quizOf(l, prog(id)))); q.i++; delete q.pick; setProg(id, { quiz: q }); rerenderLessonStep(id, 1); }
  if (act === 'quizreset') { const l = ALL[id].lesson, t = (quizOf(l, prog(id)).tries || 0) + 1; setProg(id, { quiz: { queue: l.quiz.map((_, i) => i), i: 0, first: {}, att: {}, right: [], tries: t } }); rerenderLessonStep(id, 1); }
  if (act === 'quizpass') {
    const p = prog(id), l = ALL[id].lesson;
    if (p.done || p.step !== 1) { viewLessonAt(id, Math.max(2, p.step)); return; }
    const ok = firstOk(quizOf(l, p));
    const need = MIN_TEST[tierOf(id)];
    if (ok >= need) gain(ok * 2, 'test ' + ok + '/' + l.quiz.length);
    else gain(0, 'Test pasado, pero sin XP: a estas alturas hacen falta ' + need + ' aciertos a la primera.');
    advance(id);
  }
  if (act === 'fav') {
    store.update((s) => { const p = Object.assign({}, prog(v)); p.fav = !p.fav; s.lessons[v] = p; });
    if (/#\/recordar/.test(location.hash)) viewRecall(ui.rec.study); else route();
  }
  if (act === 'rscope') { ui.rec.scope = v; viewRecall(ui.rec.study); }
  if (act === 'rstart') { if (recStart(ui.rec.study, ui.rec.scope || 'all')) viewRecall(ui.rec.study); else toast('Aún no hay tarjetas en esta selección.'); }
  if (act === 'rnext') {
    const r = ui.rec; if (!r || r.res == null) return;
    r.i++;
    if (r.i >= r.queue.length) {
      r.phase = 'end';
      if (!r.xp) { r.xp = true; store.update(() => store.logRecall()); gain(3, 'ronda de recordar'); if (r.lock) countRound(r.study); }
    } else {
      const c = r.deck.find((x) => x.key === r.queue[r.i]);
      recSetup(c);
    }
    viewRecall(r.study);
  }
  if (act === 'nnew') {
    const nid = 'n' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
    store.update((s) => { s.notes = s.notes || []; s.notes.push({ id: nid, t: '', x: '', at: Date.now(), ua: Date.now() }); });
    viewNotes(); const ta = document.querySelector('.n-x[data-id="' + nid + '"]'); if (ta) ta.focus();
  }
  if (act === 'ndel') {
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = '¿Seguro? Pulsa otra vez'; setTimeout(() => { if (b.isConnected) { b.dataset.sure = ''; b.textContent = 'Borrar'; } }, 3000); }
    else { store.update((s) => { const n = (s.notes || []).find((x) => x.id === v); if (n) { n.del = true; n.ua = Date.now(); n.t = ''; n.x = ''; } }); viewNotes(); }
  }
  if (act === 'ask') doAsk(id, null);
  if (act === 'askagain') doAsk(id, Number(v));
  if (act === 'reask') {
    const x = qaList(id)[Number(v)], ta = $('#askq'); if (!x || !ta) return;
    ta.value = 'Sobre lo que me has explicado de "' + x.q.slice(0, 60) + '": '; ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
  }
  if (act === 'askcopy') {
    const l = ALL[id].lesson, x = qaList(id)[Number(v)];
    const txt = 'Soy estudiante y estoy aprendiendo la lección "' + l.title + '". Idea clave: ' + l.idea + '\nMi duda: ' + x.q + '\nExplícamelo de forma sencilla, con un ejemplo de la vida diaria.';
    try { await navigator.clipboard.writeText(txt); toast('Copiado. Pégalo en Claude.'); } catch (err) { toast('No he podido copiar. Selecciona el texto a mano.'); }
  }
  if (act === 'refocheck') {
    const l = ALL[id].lesson, txt = $('#refo').value;
    setProg(id, { refo: txt, refoAt: Date.now() });
    b.disabled = true; b.textContent = 'La arañita está leyendo…';
    const r = await analyze(txt, l, { minWords: MIN_WORDS[tierOf(id)] });
    b.disabled = false; b.textContent = 'Comprobar';
    const p0 = prog(id);
    const canGo = r.ok && !p0.done && p0.step === 2;
    $('#refofb').innerHTML = `<div class="fb ${r.ok ? 'ok' : 'ko'}">${esc(r.hint)}</div><div id="anhost"></div>${canGo ? '<div class="row end"><button class="btn dark" data-act="refonext">Seguir</button></div>' : ''}`;
    renderAnnotated($('#anhost'), r);
    $('#refoby').textContent = 'Revisado con ' + r.by;
    if (r.ok) {
      setProg(id, { refoOk: true });
      const p = prog(id);
      if (p.done) { setProg(id, { reviewedAt: Date.now() }); gain(2, 'repaso'); return; }
      if (p.step !== 2) return;
      if (!p.refoXp) { setProg(id, { refoXp: true }); gain(10, 'Reformula'); }
    }
  }
  if (act === 'refonext') { const p = prog(id); if (p.step === 2 && !p.done) advance(id); }
  if (act === 'simpick' || act === 'simnum') {
    const sid = b.dataset.sim, s = simState(sid);
    let val;
    if (act === 'simnum') { const inp = $('#simnum'); if (!inp.value.trim()) { inp.focus(); return; } val = Number(String(inp.value).replace(',', '.')); } else val = Number(v);
    const ans = s.answers.slice(); ans[s.i] = val;
    setSim(sid, { pick: val, answers: ans });
    if (isRight(SIMS[sid].sim.tasks[s.i], val) && !s.done) gain(5, 'encargo resuelto');
    rerenderSim(sid);
  }
  if (act === 'simnext') { const sid = b.dataset.sim, s = simState(sid); setSim(sid, { i: s.i + 1, pick: null }); rerenderSim(sid); }
  if (act === 'interest') { setSim(b.dataset.sim, { interest: v }); rerenderSim(b.dataset.sim); }
  if (act === 'simagain') { setSim(b.dataset.sim, { i: 0, answers: [], pick: null, tries: (simState(b.dataset.sim).tries || 0) + 1 }); rerenderSim(b.dataset.sim); }
  if (act === 'simfinish') {
    const sid = b.dataset.sim, s = simState(sid), first = !s.done;
    setSim(sid, { done: true, doneAt: Date.now() });
    if (first) { gain(10, 'simulador terminado'); badge('firstsim', 'Primer simulador'); }
    const lid = b.dataset.l || SIMS[sid].sim.after;
    const lp = store.get().lessons[lid];
    if (lp && !lp.done && lp.step >= 3) { location.hash = '#/l/' + lid; setTimeout(() => completeLesson(lid), 30); }
    else location.hash = '#/simuladores';
  }
  if (act === 'ob') {
    const k = b.dataset.k, multi = b.dataset.m === '1', d = ui.ob.data;
    if (multi) {
      const set = new Set(d[k] || []);
      if (set.has(v)) set.delete(v); else {
        if (v === 'Nada todavía' || v === 'Ninguna') set.clear();
        else { set.delete('Nada todavía'); set.delete('Ninguna'); }
        set.add(v);
      }
      d[k] = [...set];
    } else d[k] = v;
    viewWelcome();
  }
  if (act === 'obmin') { ui.ob.data.minutes = Number(v); viewWelcome(); }
  if (act === 'obnext') { const n = $('#obnote'); if (n) ui.ob.data.note = n.value; ui.ob.step = Math.min(OB_STEPS.length - 1, ui.ob.step + 1); viewWelcome(); }
  if (act === 'obback') { ui.ob.step = Math.max(0, ui.ob.step - 1); viewWelcome(); }
  if (act === 'obfinish') { const d = ui.ob.data; d.done = true; store.update((s) => { s.profile = d; }); ui.ob = null; location.hash = '#/'; }
  if (act === 'wheel') { store.saveSettings({ wheel: v }); route(); }
  if (act === 'minutes') { store.update((s) => { s.profile.minutes = Number(v); }); route(); }
  if (act === 'export') {
    const blob = new Blob([store.exportJson()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'aprende-copia-' + store.today() + '.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  if (act === 'install' && ui.deferredInstall) { ui.deferredInstall.prompt(); ui.deferredInstall = null; route(); }
  if (act === 'syncnow') { await sync.pull(); toast(sync.getStatus().status === 'ok' ? 'Guardado en tu Google Drive' : sync.getStatus().lastError || 'No se pudo guardar'); route(); }
  if (act === 'glogin' || act === 'greconnect') {
    try { await sync.signIn(act === 'greconnect'); toast('Conectada: tu progreso está en tu Google Drive'); } catch (err) { toast(err.message); }
    route();
  }
  if (act === 'logout') { await sync.signOut(); route(); }
  if (act === 'delkey') { store.saveSettings({ apiKey: '' }); route(); }
  if (act === 'reg') { ui.brainSel = v; viewBrain(); }
});


function viewLessonAt(id, step) { ui.reviewId = id; ui.reviewStep = step; rerenderLessonStep(id, step); }
function rerenderLessonStep(id, step) {
  const l = ALL[id].lesson, p = prog(id);
  const body = l.voice ? (step === 0 ? vozui.learnHtml(l, l.ex.est) : step === 1 ? vozui.practiceHtml(l, p) : vozui.simHtml(l))
    : step === 0 ? stepLearn(l) : step === 1 ? stepQuiz(l, p) : step === 2 ? stepRefo(l, p) : simBody(simFor(id), id);
  const el = $('#lbody'); if (!el) return route();
  el.innerHTML = body;
  document.querySelectorAll('.stepper li').forEach((li, i) => li.classList.toggle('view', i === step));
  if (step === 2 && !l.voice) bindRefo(l);
}
function rerenderSim(sid) {
  const el = $('#lbody'); if (!el) return;
  const inLesson = /#\/l\//.test(location.hash);
  const lid = SIMS[sid].sim.after, lp = store.get().lessons[lid];
  el.innerHTML = simBody(SIMS[sid].sim, inLesson || (lp && !lp.done) ? lid : '');
}

// ---------------- router ----------------
// ---------------- REPASO OBLIGATORIO ----------------
function currentDue() {
  const el = {};
  ['ade', 'neuro'].forEach((k) => { el[k] = recLessons(STUDIES[k]).length > 0 && recPool(STUDIES[k], 'all').length > 0; });
  return dueReview(store.get(), new Date(), el);
}
function lockHeader() {
  return `<header class="top lock-top"><a href="#/repaso" class="logo" id="lockLogo">APRENDE<span>·</span></a><span class="muted sm">Repaso obligatorio</span></header>`;
}
function countRound(study) {
  const due = currentDue(); if (!due || !due.studies.includes(study)) return;
  store.update((s) => {
    s.review = s.review || {};
    const r = Object.assign({ ade: 0, neuro: 0, done: false }, s.review[due.key] || {});
    r[study] = Math.min(due.need, (r[study] || 0) + 1);
    if (due.studies.every((k) => (r[k] || 0) >= due.need)) { r.done = true; r.at = Date.now(); }
    s.review[due.key] = r;
  });
  const after = store.get().review[due.key];
  if (after && after.done) { ui.celebrating = true; setTimeout(() => showCloud(() => { ui.celebrating = false; location.hash = '#/'; route(); }), 400); }
}
function viewLock(due) {
  const names = { ade: ['ADE y negocios', 'Estudio 1', ''], neuro: ['Neurociencia', 'Estudio 2', 'neuro'] };
  const blocks = due.studies.map((k) => {
    const n = due.counts[k], done = n >= due.need, cls = names[k][2];
    const dots = [...Array(due.need)].map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
    return `<div class="card lock-block ${cls}"><span class="eyebrow">${names[k][1].toUpperCase()}</span><h2 class="h1">${names[k][0]}</h2>
      <div class="dots lock-dots">${dots}</div>
      <p class="${cls ? 'soft' : 'muted'} sm">${done ? 'Repaso completado ✓' : `Ronda ${n + 1} de ${due.need}`}</p>
      ${done ? '' : `<a class="btn ${cls ? 'light' : 'dark'}" href="#/repaso/${k}">${n ? 'Seguir repasando' : 'Empezar repaso'}</a>`}</div>`;
  }).join('');
  const monthTxt = due.kind === 'c' ? `Toca el repaso de 4 meses (${due.month}). Es más largo: ${due.need} rondas por estudio.` : `Toca el repaso de fin de mes (${due.month}). ${due.need} rondas por estudio.`;
  app.innerHTML = lockHeader() + `<main class="page lock"><div class="lock-head"><span class="mk lock big">${ico('lock', 22)}</span>
    <h1 class="h1">${due.label}</h1><p class="muted">${monthTxt} Elige un estudio: no se mezclan. Hasta que completes ${due.studies.length > 1 ? 'los dos' : 'el repaso'}, la app y sus lecciones están bloqueadas.</p></div>
    <div class="lock-grid">${blocks}</div></main>`;
  const logo = $('#lockLogo'); let taps = 0, tt = 0;
  if (logo) logo.addEventListener('click', (e) => {
    taps = Date.now() - tt < 1500 ? taps + 1 : 1; tt = Date.now(); e.preventDefault();
    if (taps >= 5) { ui.skipLock = true; toast('Bloqueo saltado hasta que recargues la app'); location.hash = '#/'; route(); }
  });
}

// ---------------- NOTAS (carpeta en Ajustes) ----------------
const liveNotes = () => (store.get().notes || []).filter((n) => !n.del).sort((a, b) => (b.ua || 0) - (a.ua || 0));
function viewNotes() {
  const list = liveNotes();
  const fdate = (t) => new Date(t).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  app.innerHTML = header('aj') + `<main class="page notes"><a class="back" href="#/ajustes">${ico('back')} Ajustes</a>
    <div class="split"><h1 class="h1 pagetitle">Notas</h1><button class="btn dark" data-act="nnew">+ Nueva nota</button></div>
    <p class="muted sm">Para apuntar lo que quieras: cosas por decir, por cambiar o por no olvidar. No dependen de ningún estudio y se guardan con tu cuenta.</p>
    ${list.length ? list.map((n) => `<section class="card note" data-id="${n.id}">
      <input class="n-t" data-id="${n.id}" maxlength="80" placeholder="Título (opcional)" value="${esc(n.t || '')}" aria-label="Título de la nota">
      <textarea class="n-x" data-id="${n.id}" rows="5" placeholder="Escribe aquí…" aria-label="Texto de la nota">${esc(n.x || '')}</textarea>
      <div class="split"><span class="muted sm">${fdate(n.ua || n.at)}</span><button class="btn ghost sm" data-act="ndel" data-v="${n.id}">Borrar</button></div></section>`).join('')
      : '<div class="card center"><p class="muted">Todavía no hay notas. Crea la primera.</p></div>'}</main>`;
  document.querySelectorAll('.n-t, .n-x').forEach((el) => el.addEventListener('input', () => {
    clearTimeout(el._t);
    el._t = setTimeout(() => {
      const id = el.dataset.id;
      store.update((s) => { const n = (s.notes || []).find((x) => x.id === id); if (!n) return; if (el.classList.contains('n-t')) n.t = el.value; else n.x = el.value; n.ua = Date.now(); });
    }, 500);
  }));
}

function route() {
  if (brain && !/cerebro/.test(location.hash)) { brain.destroy(); brain = null; }
  if (!/cerebro/.test(location.hash)) { minis.forEach((m) => m.destroy()); minis = []; }
  if (drawer && !/simuladores/.test(location.hash)) { drawer.destroy(); drawer = null; }
  if (!/premios/.test(location.hash)) cafe.leave();
  // Guarda lo último escrito en las notas antes de salir (aunque no hayan pasado los 500 ms)
  const pend = [...document.querySelectorAll('.n-t, .n-x')].filter((el) => el._t);
  if (pend.length) store.update((s) => { pend.forEach((el) => { clearTimeout(el._t); el._t = 0; const n = (s.notes || []).find((x) => x.id === el.dataset.id); if (!n) return; if (el.classList.contains('n-t')) n.t = el.value; else n.x = el.value; n.ua = Date.now(); }); });
  // Las notas nuevas que se dejan vacías no se quedan en la lista
  if (!/ajustes\/notas/.test(location.hash) && (store.get().notes || []).some((n) => !n.del && !(n.t || '').trim() && !(n.x || '').trim())) {
    store.update((s) => { (s.notes || []).forEach((n) => { if (!n.del && !(n.t || '').trim() && !(n.x || '').trim()) { n.del = true; n.ua = Date.now(); } }); });
  }
  const h = location.hash || '#/';
  const [path, query] = h.slice(1).split('?');
  if (!store.get().profile.done && path !== '/bienvenida') { location.hash = '#/bienvenida'; return; }
  const parts = path.split('/').filter(Boolean);
  if (parts[0] !== 'recordar' && parts[0] !== 'repaso') ui.rec = null;
  // Bloqueo: mientras haya un repaso obligatorio pendiente, solo existe la pantalla de repaso
  const due = ui.skipLock || ui.celebrating || path === '/bienvenida' ? null : currentDue();
  if (due) {
    if (parts[0] !== 'repaso') { location.hash = '#/repaso'; return; }
    window.scrollTo(0, 0);
    if (parts[1] && due.studies.includes(parts[1]) && due.counts[parts[1]] < due.need) {
      if (!ui.rec || ui.rec.study !== parts[1] || !ui.rec.lock || ui.rec.phase === 'end') { if (!recStart(parts[1], 'all', true)) { location.hash = '#/repaso'; return; } }
      return viewRecall(parts[1]);
    }
    ui.rec = null;
    return viewLock(due);
  }
  if (parts[0] === 'repaso') { location.hash = '#/'; return; }
  window.scrollTo(0, 0);
  if (!parts.length) return viewHome();
  if (parts[0] === 'l') {
    if (ui.reviewId !== parts[1]) { ui.reviewId = null; ui.reviewStep = null; }
    return viewLesson(parts[1], query);
  }
  if (parts[0] === 's') return viewSim(parts[1]);
  if (parts[0] === 'simuladores') return viewSims();
  if (parts[0] === 'premios') return viewPrizes();
  if (parts[0] === 'ajustes') return parts[1] === 'notas' ? viewNotes() : viewSettings();
  if (parts[0] === 'bienvenida') return viewWelcome();
  if (parts[0] === 'recordar') return viewRecall(parts[1]);
  if (parts[0] === 'cerebro') return viewBrain();
  location.hash = '#/';
}

window.addEventListener('hashchange', route);
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ui.deferredInstall = e; });
let lastSync = '';
sync.onStatus(() => {
  const st = sync.getStatus().status;
  const el = $('.sync'); if (el) el.className = 'sync sync-' + st;
  // En Ajustes, redibuja la tarjeta de cuenta cuando cambia el estado (sin molestar si estás escribiendo)
  if (st !== lastSync && st !== 'syncing' && location.hash.startsWith('#/ajustes') && !location.hash.includes('notas') && !(document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName))) { lastSync = st; route(); }
});
store.onChange((src) => { if (src === 'cloud' || src === 'import') route(); });

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

vozui.initVoz({ prog, gain, advance, lesson: (id) => ALL[id].lesson, rerender: (id, step) => rerenderLessonStep(id, step) });
route();
sync.init();
