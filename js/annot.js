// Dibuja el análisis de lo que escribes sobre un panel oscuro: una araña mecánica blanca (patas articuladas,
// nodos rojos) recorre tus frases y va marcando: círculo rojo + tachado = error, elipse lila = mal escrito,
// caja azul = frase bien dicha, subrayado cian = término de la lección.

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const NS = 'http://www.w3.org/2000/svg';
const ICON = {
  ok: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
  wrong: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  vague: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M8 12h8"/></svg>'
};

// Texto de una frase con sus marcas (por caracteres, para que se puedan solapar)
function sentHtml(s) {
  const t = s.text, f = Array.from({ length: t.length }, () => '');
  s.marks.forEach((k) => {
    const set = (a, b, c) => { for (let i = Math.max(0, a); i < Math.min(t.length, b); i++) if (!f[i].includes(c)) f[i] += c; };
    if (k.kind === 'bad') { set(k.span[0], k.span[1], 'c'); set(k.s, k.e, 'b'); }
    else if (k.kind === 'typo') set(k.s, k.e, 'y');
    else if (k.kind === 'good') set(k.s, k.e, 'g');
    else set(k.s, k.e, 't');
  });
  const nAt = {};
  s.marks.forEach((k) => { if (k.n) nAt[k.e - 1] = k.n; });
  let out = '', i = 0;
  while (i < t.length) {
    let j = i + 1;
    while (j < t.length && f[j] === f[i]) j++;
    for (let q = i; q < j - 1; q++) if (nAt[q] != null) { j = q + 1; break; }
    const seg = esc(t.slice(i, j)), flags = f[i];
    if (!flags) out += seg;
    else {
      const cls = ['an-x'];
      let draw = '';
      if (flags.includes('b')) { cls.push('an-b'); draw = 'circle strike'; }
      else if (flags.includes('y')) { cls.push('an-y'); draw = 'ellipse'; }
      else if (flags.includes('g')) { cls.push('an-g'); draw = 'box'; }
      else if (flags.includes('t')) { cls.push('an-t'); draw = 'under'; }
      if (flags.includes('c')) cls.push('an-c');
      out += `<span class="${cls.join(' ')}"${draw ? ` data-draw="${draw}"` : ''}>${seg}</span>`;
    }
    if (nAt[j - 1] != null) out += `<sup class="an-n">${nAt[j - 1]}</sup>`;
    i = j;
  }
  return out;
}

function box(rects, wrap, px, py) {
  const r = rects[0], x1 = r.left - wrap.left - px, x2 = r.right - wrap.left + px, y1 = r.top - wrap.top + 3 - py, y2 = r.bottom - wrap.top - 3 + py;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} L${x1.toFixed(1)} ${y2.toFixed(1)} Z`;
}

function path(kind, rects, wrap) {
  const out = [];
  if (kind === 'circle') out.push(box(rects, wrap, 5, 1));
  else if (kind === 'ellipse') out.push(box(rects, wrap, 4, 0));
  else if (kind === 'box') {
    rects.forEach((r) => {
      const x1 = r.left - wrap.left - 3, x2 = r.right - wrap.left + 3, y1 = r.top - wrap.top + 3, y2 = r.bottom - wrap.top - 3;
      out.push(`M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} L${x1.toFixed(1)} ${y2.toFixed(1)} Z`);
    });
  } else if (kind === 'strike') {
    rects.forEach((r) => {
      const x1 = r.left - wrap.left - 2, x2 = r.right - wrap.left + 2, y = r.top - wrap.top + r.height / 2 + 1;
      out.push(`M${x1.toFixed(1)} ${y.toFixed(1)} L${x2.toFixed(1)} ${y.toFixed(1)}`);
    });
  } else {
    rects.forEach((r) => {
      const x1 = r.left - wrap.left, x2 = r.right - wrap.left, y = r.bottom - wrap.top - 3;
      out.push(`M${x1.toFixed(1)} ${y.toFixed(1)} L${x2.toFixed(1)} ${y.toFixed(1)}`);
    });
  }
  return out;
}

// ---------- La araña: cuerpo blanco, 8 patas de dos tramos con cinemática inversa, nodos rojos ----------
const L1 = 50, L2 = 58;
const RX = [38, 8, -24, -54], RY = [54, 66, 66, 52];   // dónde apoya cada pata respecto al cuerpo

function mkSpider(svg) {
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('class', 'sp');
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k])); (parent || g).appendChild(e); return e; };
  const legs = [];
  [-1, 1].forEach((s) => RX.forEach((x, i) => {
    const shadow = el('polyline', { class: 'sp-lg-o' });
    const line = el('polyline', { class: 'sp-lg' });
    legs.push({ s, hip: [-12 + i * 8, s * 8], rest: [x, s * RY[i]], shadow, line, fx: 0, fy: 0, from: null, to: null, t: 1 });
  }));
  const knees = legs.map(() => el('rect', { class: 'sp-kn', width: 7, height: 7 }));
  const feet = legs.map(() => el('rect', { class: 'sp-ft', width: 6, height: 6 }));
  const body = el('g', { class: 'sp-b' });
  el('ellipse', { class: 'sp-body', cx: 0, cy: 0, rx: 25, ry: 19 }, body);
  el('ellipse', { class: 'sp-ring-p', cx: -3, cy: 0, rx: 15, ry: 10, transform: 'rotate(-18 -3 0)' }, body);
  el('ellipse', { class: 'sp-ring-b', cx: 2, cy: 1, rx: 9, ry: 6, transform: 'rotate(24 2 1)' }, body);
  el('ellipse', { class: 'sp-body', cx: 25, cy: 0, rx: 12, ry: 10 }, body);
  el('circle', { class: 'sp-eye', cx: 30, cy: -3, r: 3.6 }, body);
  el('circle', { class: 'sp-eye2', cx: 30, cy: 4, r: 2 }, body);
  const tag = el('g', { class: 'sp-tag' }, body);
  el('path', { d: 'M20 -22 L26 -34', class: 'sp-tag-l' }, tag);
  el('rect', { x: 14, y: -68, width: 100, height: 34, rx: 3, class: 'sp-tag-bg' }, tag);
  const t1 = el('text', { x: 22, y: -53, class: 'sp-t1' }, tag); t1.textContent = 'ARAÑA/01';
  const t2 = el('text', { x: 22, y: -40, class: 'sp-t2' }, tag); t2.textContent = '92 w/s';
  svg.appendChild(g);

  const S = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, raf: 0, last: 0, alive: true };
  let clock = 0;

  function ik(l, n) {
    const hx = S.x + l.hip[0], hy = S.y + l.hip[1];
    const dx = l.fx - hx, dy = l.fy - hy;
    const real = Math.hypot(dx, dy) || 1;
    const d = Math.min(real, L1 + L2 - 1);
    const ux = dx / real, uy = dy / real;
    const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    const c1 = [hx + ux * a - uy * h, hy + uy * a + ux * h], c2 = [hx + ux * a + uy * h, hy + uy * a - ux * h];
    const far = (c) => Math.hypot(c[0] - S.x, c[1] - S.y);
    const k = far(c1) > far(c2) ? c1 : c2;
    const fx = hx + ux * d, fy = hy + uy * d;
    const pts = hx.toFixed(1) + ',' + hy.toFixed(1) + ' ' + k[0].toFixed(1) + ',' + k[1].toFixed(1) + ' ' + fx.toFixed(1) + ',' + fy.toFixed(1);
    l.shadow.setAttribute('points', pts); l.line.setAttribute('points', pts);
    knees[n].setAttribute('x', (k[0] - 3.5).toFixed(1)); knees[n].setAttribute('y', (k[1] - 3.5).toFixed(1));
    feet[n].setAttribute('x', (fx - 3).toFixed(1)); feet[n].setAttribute('y', (fy - 3).toFixed(1));
  }

  function step(now) {
    if (!S.alive) return;
    const dt = Math.min(0.04, S.last ? (now - S.last) / 1000 : 0.016); S.last = now; clock += dt;
    const k = 55, c = 2 * Math.sqrt(k) * 0.92;
    S.vx += (k * (S.tx - S.x) - c * S.vx) * dt; S.vy += (k * (S.ty - S.y) - c * S.vy) * dt;
    S.x += S.vx * dt; S.y += S.vy * dt;
    const sp = Math.hypot(S.vx, S.vy);
    legs.forEach((l, n) => {
      const rx = S.x + l.rest[0], ry = S.y + l.rest[1];
      // las patas se mueven en dos fases alternas (como al andar)
      if (l.t >= 1 && Math.hypot(l.fx - rx, l.fy - ry) > 30 && ((Math.floor(clock * 9) + n + (n > 3 ? 1 : 0)) % 2 === 0)) {
        const lead = Math.min(24, sp * 0.1);
        l.from = [l.fx, l.fy]; l.to = [rx + (S.vx / (sp || 1)) * lead, ry + (S.vy / (sp || 1)) * lead]; l.t = 0;
      }
      if (l.t < 1) {
        l.t = Math.min(1, l.t + dt / 0.12);
        const e = 1 - Math.pow(1 - l.t, 2);
        l.fx = l.from[0] + (l.to[0] - l.from[0]) * e; l.fy = l.from[1] + (l.to[1] - l.from[1]) * e - Math.sin(l.t * Math.PI) * 6;
      }
      ik(l, n);
    });
    const bob = Math.sin(clock * 10) * Math.min(1.6, sp / 80);
    body.setAttribute('transform', 'translate(' + S.x.toFixed(1) + ' ' + (S.y + bob).toFixed(1) + ')');
    S.raf = requestAnimationFrame(step);
  }
  function start(x, y) {
    S.x = S.tx = x; S.y = S.ty = y; S.last = 0;
    legs.forEach((l) => { l.fx = S.x + l.rest[0]; l.fy = S.y + l.rest[1]; });
    S.raf = requestAnimationFrame(step);
  }
  return { g, S, t2, start, destroy() { S.alive = false; cancelAnimationFrame(S.raf); g.remove(); } };
}

export function renderAnnotated(host, res, opts) {
  if (host._spider) { host._spider.destroy(); host._spider = null; }
  const instant = !!(opts && opts.instant) || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const token = (host._tok = (host._tok || 0) + 1);
  const okNote = (s) => {
    if (s.status !== 'ok') return '';
    const seen = [];
    s.marks.forEach((k) => { if (k.kind === 'good' || k.kind === 'term') { const w = s.text.slice(k.s, k.e).trim(); if (w && w.length < 44 && !seen.some((x) => x.toLowerCase() === w.toLowerCase())) seen.push(w); } });
    return seen.length ? `<span class="an-okn">Bien dicho: ${seen.slice(0, 3).map((w) => '<b>' + esc(w) + '</b>').join(', ')}</span>` : '';
  };
  const items = res.sentences.map((s, i) => `<li class="an-s st-${s.status}" data-i="${i}"><span class="an-ic" aria-hidden="true">${ICON[s.status]}</span>
    <p class="an-p">${sentHtml(s)}${okNote(s)}${s.status === 'vague' && s.text.length > 25 ? '<span class="an-hint">Aquí no veo ningún término de la lección. ¿Puedes concretar?</span>' : ''}</p></li>`).join('');
  const notes = res.notes.length
    ? `<ol class="an-notes">${res.notes.map((n) => `<li><span class="an-n2">${n.n}</span><span><b>«${esc(n.claim)}»</b><br>${esc(n.text)}</span></li>`).join('')}</ol>` : '';
  const missing = (res.missing && res.missing.length) ? `<div class="an-miss"><b>Te falta decir:</b> ${res.missing.map((m) => `<span class="an-chip">${esc(m)}</span>`).join(' ')}</div>` : '';
  host.innerHTML = `<div class="an-wrap${instant ? ' instant' : ''}"><svg class="an-svg" aria-hidden="true"></svg><ol class="an-list">${items}</ol></div>
    <div class="an-after${instant ? ' on' : ''}">${notes}${missing}</div>`;
  const wrap = host.querySelector('.an-wrap'), svg = host.querySelector('.an-svg');
  const after = host.querySelector('.an-after');

  const size = () => { const w = wrap.getBoundingClientRect(); svg.setAttribute('width', w.width); svg.setAttribute('height', w.height); return w; };
  function drawMark(el) {
    const w = size(), rects = [...el.getClientRects()].filter((r) => r.width > 1);
    if (!rects.length) return;
    el.dataset.draw.split(' ').forEach((kind) => {
      path(kind, rects, w).forEach((d) => {
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', d); p.setAttribute('pathLength', '1'); p.setAttribute('class', 'an-d an-d-' + kind);
        svg.insertBefore(p, svg.querySelector('.sp'));
        if (!instant) requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('go')));
        else p.classList.add('go');
      });
    });
  }

  let sp = null;
  async function run() {
    const w0 = size();
    sp = mkSpider(svg);
    host._spider = sp;
    const S = sp.S;
    sp.start(w0.width / 2, -60);
    const goTo = async (x, y, ms) => {
      S.tx = x; S.ty = y;
      const t0 = performance.now();
      while (host._tok === token && performance.now() - t0 < (ms || 1300)) {
        if (Math.hypot(S.x - x, S.y - y) < 10 && Math.hypot(S.vx, S.vy) < 40) break;
        await sleep(30);
      }
    };
    const lis = [...host.querySelectorAll('.an-s')];
    for (const li of lis) {
      if (host._tok !== token) return;
      const marks = [...li.querySelectorAll('[data-draw]')];
      const targets = marks.length ? marks : [li.querySelector('.an-p')];
      for (const el of targets) {
        if (host._tok !== token) return;
        const r = el.getBoundingClientRect(), w = wrap.getBoundingClientRect();
        const x = marks.length ? r.left - w.left + r.width / 2 : r.left - w.left + 80;
        const y = r.top - w.top + r.height / 2;
        sp.t2.textContent = (86 + Math.floor(Math.random() * 12)) + ' w/s';
        await goTo(x, y);
        if (marks.length) { drawMark(el); await sleep(240); }
      }
      li.classList.add('seen');
    }
    if (host._tok !== token) return;
    await goTo(wrap.getBoundingClientRect().width + 140, -90, 1500);
    sp.destroy(); host._spider = null;
    after.classList.add('on');
  }

  if (instant) {
    [...host.querySelectorAll('.an-s')].forEach((li) => li.classList.add('seen'));
    requestAnimationFrame(() => host.querySelectorAll('[data-draw]').forEach(drawMark));
  } else {
    requestAnimationFrame(() => run());
  }
  const onResize = () => { svg.querySelectorAll('.an-d').forEach((p) => p.remove()); host.querySelectorAll('[data-draw]').forEach(drawMark); };
  window.addEventListener('resize', onResize, { once: true });
  return { cancel() { host._tok++; if (host._spider) host._spider.destroy(); } };
}
