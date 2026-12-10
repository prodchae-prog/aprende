// Visor de escáneres ESQUEMÁTICO (no son imágenes reales ni sirven para diagnosticar).
// Dibuja cortes del cerebro (axial, sagital, coronal) con el aspecto de cada técnica:
// TAC (ct), resonancia T1/T2 (t1, t2), resonancia funcional (fmri), PET (pet) y EEG (eeg).
// cfg = { type:'scan', mod, views:['axial',...], states:[{ name, mod?, atrophy?, shift?, note, marks:[{ r, k, t?, v? }] }], fixed?, view? }
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let uid = 0;

const PAL = {
  ct: { bg: '#000', skull: '#f0f0f0', scalp: '#4a4a4a', gm: '#8e8e8e', wm: '#7c7c7c', csf: '#2a2a2a', deep: '#8a8a8a' },
  t1: { bg: '#000', skull: '#262626', scalp: '#b8b8b8', gm: '#7e7e7e', wm: '#d4d4d4', csf: '#121212', deep: '#9a9a9a' },
  t2: { bg: '#000', skull: '#181818', scalp: '#8e8e8e', gm: '#a8a8a8', wm: '#5c5c5c', csf: '#f2f2f2', deep: '#7a7a7a' },
  fmri: { bg: '#000', skull: '#222', scalp: '#8a8a8a', gm: '#6a6a6a', wm: '#ababab', csf: '#101010', deep: '#848484' },
  pet: { bg: '#000', skull: '#06102a', scalp: '#06102a', gm: '#f0621c', wm: '#1c5f9e', csf: '#0a1636', deep: '#ffc93a' }
};
const MODNAME = { ct: 'TAC', t1: 'RM · T1', t2: 'RM · T2', fmri: 'RM funcional', pet: 'PET · FDG', eeg: 'EEG' };
const VIEWNAME = { axial: 'axial', sagital: 'sagital', coronal: 'coronal' };

// Zonas por corte: [cx, cy, rx, ry]. Convención radiológica: la izquierda del paciente (L) sale a la DERECHA de la imagen.
const REG = {
  axial: {
    pfc: [150, 66, 44, 18], dlpfcL: [196, 82, 20, 15], dlpfcR: [104, 82, 20, 15], acc: [150, 100, 9, 18],
    motorL: [200, 120, 20, 12], motorR: [100, 120, 20, 12], insulaL: [210, 150, 7, 20], insulaR: [90, 150, 7, 20],
    striatumL: [176, 142, 11, 16], striatumR: [124, 142, 11, 16], thalamus: [150, 168, 22, 12], pcc: [150, 206, 14, 13],
    parietalL: [196, 216, 26, 19], parietalR: [104, 216, 26, 19], occipital: [150, 256, 34, 13],
    temporalL: [226, 178, 13, 24], temporalR: [74, 178, 13, 24], frontalL: [190, 100, 22, 14]
  },
  sagital: {
    pfc: [76, 112, 30, 26], mpfc: [86, 146, 18, 15], sgacc: [104, 168, 9, 8], acc: [114, 120, 13, 13], cingulate: [160, 100, 46, 8],
    hypothal: [134, 190, 10, 7], accumbens: [114, 180, 9, 7], vta: [170, 202, 8, 7], thalamus: [162, 158, 17, 11],
    pcc: [208, 120, 16, 14], precuneus: [222, 98, 18, 14], occipital: [256, 148, 14, 26], cerebellum: [226, 220, 32, 19],
    brainstem: [174, 245, 11, 30], motor: [160, 52, 24, 11], hippo: [190, 192, 16, 7], amygdala: [152, 200, 10, 8], ofc: [98, 172, 18, 8]
  },
  coronal: {
    cingulate: [150, 102, 24, 8], dacc: [150, 102, 24, 8], insulaL: [212, 160, 6, 18], insulaR: [88, 160, 6, 18],
    striatumL: [178, 146, 11, 15], striatumR: [122, 146, 11, 15], accumbensL: [164, 174, 8, 6], accumbensR: [136, 174, 8, 6],
    amygdalaL: [196, 200, 11, 9], amygdalaR: [104, 200, 11, 9], hippoL: [206, 214, 14, 8], hippoR: [94, 214, 14, 8],
    hypothal: [150, 190, 9, 8], thalamus: [150, 160, 18, 11], dlpfcL: [204, 84, 22, 16], dlpfcR: [96, 84, 22, 16],
    temporalL: [222, 204, 16, 14], temporalR: [78, 204, 16, 14], motorL: [186, 64, 20, 11], motorR: [114, 64, 20, 11]
  }
};

// Contorno con circunvoluciones: elipse cuyo radio ondula (n crestas), con fondo plano opcional.
function gyri(cx, cy, rx, ry, amp, n, maxY, k = 1) {
  const pts = [];
  for (let i = 0; i < 180; i++) {
    const a = (i / 180) * Math.PI * 2, r = k * (1 + amp * Math.sin(n * a));
    let x = cx + Math.cos(a) * rx * r, y = cy + Math.sin(a) * ry * r;
    if (maxY && y > maxY) y = maxY;
    pts.push(x.toFixed(1) + ',' + y.toFixed(1));
  }
  return 'M' + pts.join('L') + 'Z';
}
function sulci(cx, cy, rx, ry, n, w, color, atro, maxY, skip) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.75) / n) * Math.PI * 2;                     // en los valles de la onda
    if (skip && skip(a)) continue;
    const o = 1.02, inn = atro ? 0.83 : 0.88;
    const x1 = cx + Math.cos(a) * rx * o, y1 = cy + Math.sin(a) * ry * o, x2 = cx + Math.cos(a) * rx * inn, y2 = cy + Math.sin(a) * ry * inn;
    if (maxY && (y1 > maxY || y2 > maxY - 2)) continue;
    s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${atro ? 4 : 1.8}" stroke-linecap="round"/>`;
  }
  return s;
}
const around = (cx, cy, k, inner) => `<g transform="translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})">${inner}</g>`;

function anatomy(view, P, st) {
  const at = !!st.atrophy, kb = at ? 0.93 : 1, vk = at ? 1.7 : 1;
  const csf = P.csf;
  if (view === 'axial') {
    const brain = gyri(150, 150, 96, 118, 0.035, 22, 0, kb), wm = gyri(150, 150, 96, 118, 0.05, 22, 0, kb * 0.78);
    const vent = 'M153,108 C166,108 172,124 168,145 C166,160 172,178 180,198 C176,202 170,200 166,192 C158,176 156,160 156,145 C156,128 152,118 153,108Z';
    const midY = st.shift ? 'M150,32 Q132,150 150,268' : 'M150,32 L150,268';
    return `<ellipse cx="150" cy="150" rx="112" ry="135" fill="${P.scalp}"/><ellipse cx="150" cy="150" rx="108" ry="131" fill="${P.skull}"/>
      <ellipse cx="150" cy="150" rx="100" ry="123" fill="${csf}"/>
      <path d="${brain}" fill="${P.gm}"/><path d="${wm}" fill="${P.wm}"/>
      ${sulci(150, 150, 96 * kb, 118 * kb, 22, 2, csf, at)}
      <path d="${midY}" stroke="${csf}" stroke-width="${at ? 4 : 2.5}" fill="none"/>
      ${around(160, 150, vk, `<path d="${vent}" fill="${csf}"/><path d="${vent}" fill="${csf}" transform="matrix(-1 0 0 1 300 0)"/>`)}
      <ellipse cx="150" cy="168" rx="20" ry="11" fill="${P.deep}" opacity=".55"/>`;
  }
  if (view === 'sagital') {
    const brain = gyri(160, 124, 112, 90, 0.035, 20, 200, kb), wm = gyri(160, 124, 112, 90, 0.05, 20, 186, kb * 0.76);
    const cere = gyri(226, 220, 34, 21, 0.06, 14, 0, at ? 0.9 : 1);
    return `<ellipse cx="160" cy="146" rx="132" ry="120" fill="${P.scalp}"/><ellipse cx="160" cy="146" rx="128" ry="116" fill="${P.skull}"/>
      <ellipse cx="160" cy="146" rx="122" ry="110" fill="${csf}"/>
      <path d="M163,196 C160,226 164,262 168,300 L184,300 C182,262 186,226 184,196Z" fill="${P.wm}"/>
      <path d="${cere}" fill="${P.gm}"/><path d="${gyri(226, 220, 20, 11, 0.1, 8, 0)}" fill="${P.wm}"/>
      <path d="${brain}" fill="${P.gm}"/><path d="${wm}" fill="${P.wm}"/>
      ${sulci(160, 124, 112 * kb, 90 * kb, 20, 2, csf, at, 196)}
      <path d="M104,140 C116,108 202,100 218,134" stroke="${P.wm === '#5c5c5c' ? '#4a4a4a' : P.wm}" stroke-width="7" fill="none" stroke-linecap="round"/>
      ${around(160, 140, vk, `<path d="M120,146 C134,130 186,124 204,138 C192,145 182,141 160,141 C140,141 130,150 120,146Z" fill="${csf}"/>`)}
      <ellipse cx="162" cy="158" rx="16" ry="10" fill="${P.deep}" opacity=".55"/>`;
  }
  // coronal
  const brain = gyri(150, 130, 98, 92, 0.035, 22, 196, kb), wm = gyri(150, 130, 98, 92, 0.05, 22, 186, kb * 0.76);
  const tl = gyri(84, 200, 30, 22, 0.05, 10, 0, kb), tr = gyri(216, 200, 30, 22, 0.05, 10, 0, kb);
  const v = 'M147,112 C140,116 130,128 126,142 C133,145 142,138 148,128Z';
  return `<ellipse cx="150" cy="148" rx="122" ry="122" fill="${P.scalp}"/><ellipse cx="150" cy="148" rx="118" ry="118" fill="${P.skull}"/>
    <ellipse cx="150" cy="148" rx="112" ry="112" fill="${csf}"/>
    <path d="M139,190 C138,220 140,250 142,280 L158,280 C160,250 162,220 161,190Z" fill="${P.wm}"/>
    <path d="${tl}" fill="${P.gm}"/><path d="${tr}" fill="${P.gm}"/>
    <path d="${gyri(86, 200, 18, 12, 0.1, 6, 0)}" fill="${P.wm}"/><path d="${gyri(214, 200, 18, 12, 0.1, 6, 0)}" fill="${P.wm}"/>
    <path d="${brain}" fill="${P.gm}"/><path d="${wm}" fill="${P.wm}"/>
    ${sulci(150, 130, 98 * kb, 92 * kb, 22, 2, csf, at, 190, (a) => Math.abs(Math.cos(a)) < 0.12 && Math.sin(a) < 0)}
    <path d="M150,38 L150,104" stroke="${csf}" stroke-width="${at ? 4 : 2.5}"/>
    <path d="M70,168 C92,160 110,170 122,166 M230,168 C208,160 190,170 178,166" stroke="${csf}" stroke-width="${at ? 4 : 2}" fill="none"/>
    ${around(150, 130, vk, `<path d="${v}" fill="${csf}"/><path d="${v}" fill="${csf}" transform="matrix(-1 0 0 1 300 0)"/>`)}
    <ellipse cx="150" cy="160" rx="16" ry="10" fill="${P.deep}" opacity=".5"/>`;
}

// Marcas: hot (activación), cold (desactivación), hypo (PET bajo), blood (sangrado en TAC), mass (tumor), small (zona encogida), immature (poca mielina)
function mark(m, view, mod, P, id) {
  const r = REG[view][m.r]; if (!r) return '';
  const [cx, cy, rx, ry] = r;
  const k = m.k || 'hot';
  let g = '';
  if (k === 'hot') g = `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 1.15}" ry="${ry * 1.15}" fill="url(#hot${id})"${m.o ? ` opacity="${m.o}"` : ''}/>`;
  else if (k === 'cold') g = `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 1.15}" ry="${ry * 1.15}" fill="url(#cold${id})"${m.o ? ` opacity="${m.o}"` : ''}/>`;
  else if (k === 'hypo') g = `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 1.3}" ry="${ry * 1.3}" fill="#1aa39a" filter="url(#bl${id})" opacity=".95"/>`;
  else if (k === 'blood') g = `<path d="M${cx - rx},${cy} C${cx - rx},${cy - ry * 1.3} ${cx + rx * 0.6},${cy - ry * 1.2} ${cx + rx},${cy - ry * 0.2} C${cx + rx * 1.1},${cy + ry} ${cx - rx * 0.4},${cy + ry * 1.2} ${cx - rx},${cy}Z" fill="#f4f4f4"/>`;
  else if (k === 'mass') {
    if (mod === 't2' || mod === 'ct') g = `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 2.1}" ry="${ry * 2}" fill="${mod === 't2' ? '#e6e6e6' : '#5e5e5e'}" filter="url(#bl${id})"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${mod === 't2' ? '#c4c4c4' : '#8a8a8a'}"/>`;
    else g = `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 1.9}" ry="${ry * 1.8}" fill="#5a5a5a" filter="url(#bl${id})"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#3c3c3c" stroke="#fafafa" stroke-width="3.5"/>`;
  } else if (k === 'small') g = `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 1.2}" ry="${ry * 1.25}" fill="${P.csf}"/><ellipse cx="${cx}" cy="${cy}" rx="${rx * 0.6}" ry="${ry * 0.6}" fill="${P.gm}"/>`;
  else if (k === 'immature') g = `<ellipse cx="${cx}" cy="${cy}" rx="${rx * 1.05}" ry="${ry * 1.1}" fill="${P.gm}" filter="url(#bl${id})"/>`;
  if (m.t) {
    const lx = cx > 160 ? cx + rx + 4 : cx < 140 ? cx - rx - 4 : cx, ly = cx >= 140 && cx <= 160 ? cy - ry - 6 : cy + 4;
    const anchor = cx > 160 ? 'start' : cx < 140 ? 'end' : 'middle';
    const w = m.t.length * 5.8;
    const x = anchor === 'start' ? Math.min(lx, 296 - w) : anchor === 'end' ? Math.max(lx, 4 + w) : Math.min(Math.max(lx, 4 + w / 2), 296 - w / 2);
    g += `<text x="${x.toFixed(0)}" y="${ly}" text-anchor="${anchor}" class="scan-lab">${esc(m.t)}</text>`;
  }
  return g;
}

function defs(id) {
  return `<defs><radialGradient id="hot${id}"><stop offset="0" stop-color="#fff7a8"/><stop offset=".35" stop-color="#ffd23a"/><stop offset=".7" stop-color="#ff5a1f" stop-opacity=".85"/><stop offset="1" stop-color="#ff2a00" stop-opacity="0"/></radialGradient>
    <radialGradient id="cold${id}"><stop offset="0" stop-color="#c8f1ff"/><stop offset=".4" stop-color="#3fb4ff"/><stop offset=".75" stop-color="#2052ff" stop-opacity=".8"/><stop offset="1" stop-color="#2052ff" stop-opacity="0"/></radialGradient>
    <filter id="bl${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="pb${id}"><feGaussianBlur stdDeviation="2.2"/></filter></defs>`;
}

function petExtras(view) {
  // en PET, la corteza y los núcleos profundos captan mucha glucosa: puntos amarillos
  const pts = view === 'axial' ? [[150, 62], [104, 100], [196, 100], [92, 150], [208, 150], [124, 142], [176, 142], [150, 168], [150, 254], [104, 222], [196, 222]]
    : view === 'sagital' ? [[80, 110], [150, 50], [220, 96], [256, 150], [162, 158], [226, 220]]
      : [[96, 84], [204, 84], [122, 146], [178, 146], [150, 160], [84, 200], [216, 200]];
  return pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#ffd84a" opacity=".85"/>`).join('');
}

function orient(view) {
  if (view === 'sagital') return '<text x="10" y="150" class="scan-o">A</text><text x="290" y="150" class="scan-o" text-anchor="end">P</text>';
  return '<text x="10" y="150" class="scan-o">D</text><text x="290" y="150" class="scan-o" text-anchor="end">I</text>' + (view === 'axial' ? '<text x="150" y="14" class="scan-o" text-anchor="middle">A</text>' : '');
}

function slice(view, st, baseMod, id) {
  const mod = st.mod || baseMod, P = PAL[mod] || PAL.t1;
  const marks = (st.marks || []).filter((m) => !m.v || m.v === view);
  const body = anatomy(view, P, st);
  const petx = mod === 'pet' ? `<g filter="url(#pb${id})">${petExtras(view)}</g>` : '';
  const ms = marks.map((m) => mark(m, view, mod, P, id)).join('');
  return `<g${mod === 'pet' ? ` filter="url(#pb${id})"` : ''}>${body}</g>${petx}${ms}
    <text x="290" y="290" class="scan-m" text-anchor="end">${esc(MODNAME[mod])} · ${VIEWNAME[view]}</text>`;
}

// ---- EEG: cabeza vista desde arriba con electrodos y 4 trazados que se desplazan
const WAVES = { delta: [2, 18], theta: [6, 14], alfa: [10, 13], beta: [22, 6], gamma: [40, 4] };
function eegPath(y, wave, seed, W) {
  const [cyc, amp] = WAVES[wave] || WAVES.alfa;
  const N = 2 * W, pts = [];
  for (let x = 0; x <= N; x += 1.5) {
    const t = x / W;
    const v = amp * Math.sin(2 * Math.PI * cyc * t + seed) + 3 * Math.sin(2 * Math.PI * 37 * t + seed * 2) + 2 * Math.sin(2 * Math.PI * 53 * t + seed * 3);
    pts.push((x).toFixed(1) + ',' + (y + v).toFixed(1));
  }
  return 'M' + pts.join('L');
}
function eegState(st, id) {
  const W = 170, chans = ['Fp', 'C', 'P', 'O'];
  const wave = (i) => (st.chans && st.chans[i]) || st.wave;
  const tr = chans.map((c, i) => `<text x="126" y="${48 + i * 44}" class="scan-m" text-anchor="end">${c}</text>
    <g clip-path="url(#ec${id})"><g class="eeg-run"><path d="${eegPath(44 + i * 44, wave(i), i * 1.3, W)}" transform="translate(130 0)" fill="none" stroke="${st.color || '#7fe3a8'}" stroke-width="1.4"/></g></g>`).join('');
  const el = [[60, 52], [84, 60], [36, 60], [60, 100], [94, 100], [26, 100], [60, 146], [84, 140], [36, 140]];
  return `<circle cx="60" cy="100" r="54" fill="#141a22" stroke="#7d8796" stroke-width="2"/><path d="M52,47 L60,36 L68,47" fill="none" stroke="#7d8796" stroke-width="2"/>
    <path d="M6,92 q-5,8 0,16 M114,92 q5,8 0,16" stroke="#7d8796" stroke-width="2" fill="none"/>
    ${el.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${st.color || '#7fe3a8'}" stroke="#0b0f14"/>`).join('')}
    ${tr}<text x="296" y="210" class="scan-m" text-anchor="end">EEG · ${esc(st.hz || '')}</text>`;
}

export function scan(cfg) {
  const id = 's' + (++uid);
  const mod = cfg.mod || 't1';
  const states = cfg.states && cfg.states.length ? cfg.states : [{ name: 'Sano' }];
  const fixed = cfg.fixed != null;
  const views = mod === 'eeg' ? ['eeg'] : (cfg.view ? [cfg.view] : (cfg.views || ['axial']));
  const sIdx = fixed ? [cfg.fixed] : states.map((_, i) => i);
  let svgs;
  if (mod === 'eeg') {
    svgs = `<svg viewBox="0 0 300 216" class="scan-svg sv sv0" role="img" aria-label="Esquema de un EEG">${defs(id)}<defs><clipPath id="ec${id}"><rect x="130" y="10" width="166" height="190"/></clipPath></defs>
      <rect width="300" height="216" fill="#05080c"/>${sIdx.map((i) => `<g class="ss ss${fixed ? 0 : i}">${eegState(states[i], id)}</g>`).join('')}</svg>`;
  } else {
    svgs = views.map((v, vi) => `<svg viewBox="0 0 300 300" class="scan-svg sv sv${vi}" role="img" aria-label="Esquema de un corte ${VIEWNAME[v]} del cerebro">${defs(id + 'v' + vi)}<rect width="300" height="300" fill="#000"/>
      ${sIdx.map((i) => `<g class="ss ss${fixed ? 0 : i}">${slice(v, states[i], mod, id + 'v' + vi)}</g>`).join('')}${orient(v)}</svg>`).join('');
  }
  const vbtn = !fixed && views.length > 1 ? `<div class="scan-tabs" role="group" aria-label="Corte">${views.map((v, i) => `<button type="button" data-scanv="${i}" class="${i === 0 ? 'on' : ''}">${VIEWNAME[v]}</button>`).join('')}</div>` : '';
  const sbtn = !fixed && states.length > 1 ? `<div class="scan-tabs st" role="group" aria-label="Estado">${states.map((s, i) => `<button type="button" data-scans="${i}" class="${i === 0 ? 'on' : ''}">${esc(s.name)}</button>`).join('')}</div>` : '';
  const notes = fixed ? '' : states.map((s, i) => s.note ? `<p class="scan-note sn sn${i}">${esc(s.note)}</p>` : '').join('');
  return `<figure class="scanfig${fixed ? ' fixed' : ''}" data-v="0" data-s="0">${vbtn}<div class="scan-screen">${svgs}</div>${sbtn}${notes}
    ${fixed ? '' : '<figcaption>Esquema didáctico, no es una imagen real ni sirve para diagnosticar. D = derecha del paciente, I = izquierda (en los escáneres se ve al revés, como si lo miraras de frente).</figcaption>'}</figure>`;
}

if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-scanv],[data-scans]'); if (!b) return;
    const f = b.closest('.scanfig'); if (!f) return;
    const isV = b.hasAttribute('data-scanv');
    f.setAttribute(isV ? 'data-v' : 'data-s', b.getAttribute(isV ? 'data-scanv' : 'data-scans'));
    b.parentElement.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
  });
}
