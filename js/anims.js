// Mini animaciones de 10-20 s, hechas con SVG y CSS (ligeras, sin librerías).
import { scan } from './scan.js';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const T = (x, y, s, cls) => `<text x="${x}" y="${y}" text-anchor="middle" class="${cls || 'al'}">${esc(s)}</text>`;
const wrap = (inner, label) => `<svg viewBox="0 0 480 200" role="img" aria-label="${esc(label)}" class="anim">${inner}</svg>`;

const R = {
  factors(l) {
    const ins = l.slice(0, 3).map((t, i) => {
      const y = 40 + i * 60;
      return `<g class="a-in" style="--d:${i * 0.6}s"><rect x="10" y="${y - 18}" width="110" height="36" rx="10" class="ab"/>${T(65, y + 5, t)}</g>
      <path d="M124 ${y} C170 ${y} 180 100 210 100" class="aw"/><circle r="5" class="adot" opacity="0"><set attributeName="opacity" to="1" begin="${i * 0.6}s"/><animateMotion dur="2.4s" repeatCount="indefinite" begin="${i * 0.6}s" path="M124 ${y} C170 ${y} 180 100 210 100"/></circle>`;
    }).join('');
    return wrap(`${ins}<rect x="210" y="70" width="90" height="60" rx="12" class="af"/>${T(255, 105, 'Empresa', 'al inv')}
      <path d="M300 100 H350" class="aw"/><g class="a-pop"><rect x="350" y="76" width="120" height="48" rx="12" class="acc"/>${T(410, 105, l[3] || 'Resultado', 'al inv')}</g>`, 'Los factores entran en la empresa y sale un producto');
  },
  ring(l) {
    const n = l.length, cx = 240, cy = 100;
    const items = l.map((t, i) => {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(a) * 170, y = cy + Math.sin(a) * 72;
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" class="aw"/><g class="a-blink" style="--d:${i * 0.8}s"><rect x="${x - 52}" y="${y - 15}" width="104" height="30" rx="15" class="ab"/>${T(x, y + 5, t)}</g>`;
    }).join('');
    return wrap(`${items}<circle cx="${cx}" cy="${cy}" r="26" class="af a-pulse"/>`, 'Elementos alrededor del centro: ' + l.join(', '));
  },
  cycle(l) {
    const pos = [[240, 30], [400, 100], [240, 170], [80, 100]];
    const items = l.map((t, i) => `<g class="a-blink" style="--d:${i * 1}s"><rect x="${pos[i][0] - 60}" y="${pos[i][1] - 17}" width="120" height="34" rx="17" class="ab"/>${T(pos[i][0], pos[i][1] + 5, t)}</g>`).join('');
    return wrap(`<ellipse cx="240" cy="100" rx="160" ry="70" class="aw"/><circle r="6" class="adot"><animateMotion dur="4s" repeatCount="indefinite" path="M240 30 A160 70 0 1 1 239.9 30"/></circle>${items}`, 'Ciclo: ' + l.join(', '));
  },
  org(l) {
    const kids = l.slice(1).map((t, i, a) => {
      const x = 80 + i * (320 / Math.max(1, a.length - 1));
      return `<path d="M240 62 V90 H${x} V120" class="aw"/><g class="a-in" style="--d:${0.6 + i * 0.5}s"><rect x="${x - 55}" y="120" width="110" height="36" rx="10" class="ab"/>${T(x, 143, t)}</g>`;
    }).join('');
    return wrap(`<g class="a-in"><rect x="175" y="26" width="130" height="36" rx="10" class="af"/>${T(240, 49, l[0], 'al inv')}</g>${kids}`, 'Organigrama: ' + l.join(', '));
  },
  areas(l) {
    const items = l.map((t, i) => {
      const x = 50 + i * 95;
      return `<g class="a-blink" style="--d:${i * 0.7}s"><rect x="${x - 42}" y="80" width="84" height="40" rx="10" class="ab"/>${T(x, 105, t)}</g>`;
    }).join('');
    return wrap(`<path d="M50 100 H430" class="aw"/>${items}<circle r="6" class="adot"><animateMotion dur="3.5s" repeatCount="indefinite" path="M50 60 H430"/></circle>${T(240, 175, 'Todas conectadas: si una cambia, afecta a las demás', 'al sm')}`, 'Áreas conectadas: ' + l.join(', '));
  },
  breakeven(l) {
    return wrap(`<path d="M40 170 H460 M40 170 V20" class="aw"/>
      <path d="M40 110 L460 110" class="aline gray a-draw"/>${T(440, 104, 'Fijo', 'al sm')}
      <path d="M40 110 L460 40" class="aline mid a-draw" style="--d:.8s"/>${T(420, 36, l[0], 'al sm')}
      <path d="M40 170 L460 20" class="aline acc2 a-draw" style="--d:1.6s"/>${T(440, 14, l[1], 'al sm')}
      <g class="a-pop" style="--d:2.6s"><circle cx="292" cy="68" r="8" class="af"/>${T(292, 96, l[2], 'al sm b')}</g>`, 'Costes fijos planos, coste total que sube e ingresos que lo cruzan en el punto de equilibrio');
  },
  stock() {
    return wrap(`<path d="M40 170 H460 M40 170 V20" class="aw"/><path d="M40 140 H460" class="aline gray dash"/>${T(420, 134, 'Seguridad', 'al sm')}
      <path d="M40 100 H460" class="aline mid dash"/>${T(420, 94, 'Punto de pedido', 'al sm')}
      <path d="M40 40 L160 100 L160 40 L280 100 L280 40 L400 100 L400 40" class="aline acc2 a-draw"/>`, 'El stock baja hasta el punto de pedido y se repone');
  },
  funnel(l) {
    const items = l.map((t, i) => {
      const w = 380 - i * 80, x = 240 - w / 2;
      return `<g class="a-in" style="--d:${i * 0.6}s"><rect x="${x}" y="${20 + i * 44}" width="${w}" height="36" rx="10" class="${i === l.length - 1 ? 'acc' : 'ab'}"/>${T(240, 43 + i * 44, t, i === l.length - 1 ? 'al inv' : 'al')}</g>`;
    }).join('');
    return wrap(items, 'Embudo de selección: ' + l.join(', '));
  },
  dafo(l) {
    const pos = [[130, 55], [350, 55], [130, 145], [350, 145]];
    const items = l.map((t, i) => `<g class="a-in" style="--d:${i * 0.7}s"><rect x="${pos[i][0] - 100}" y="${pos[i][1] - 38}" width="200" height="76" rx="12" class="${i < 2 ? 'ab' : 'abl'}"/>${T(pos[i][0], pos[i][1] + 6, t, 'al b')}</g>`).join('');
    return wrap(`${items}${T(20, 104, '', '')}`, 'Matriz DAFO: ' + l.join(', '));
  },
  grow(l) {
    return wrap(`<circle cx="90" cy="100" r="30" class="ab a-grow"/>${T(90, 105, l[0])}
      <circle cx="230" cy="100" r="22" class="ab"/><circle cx="262" cy="100" r="22" class="ab a-merge"/>${T(246, 150, l[1])}
      <g class="a-in" style="--d:1.2s"><circle cx="390" cy="100" r="44" class="aw"/><circle cx="370" cy="88" r="8" class="af"/><circle cx="410" cy="96" r="8" class="af"/><circle cx="388" cy="118" r="8" class="af"/></g>${T(390, 170, l[2])}`, 'Crecer por dentro, por fuera y en otros países');
  },
  shield(l) {
    const items = l.map((t, i) => {
      const x = 90 + i * 150;
      const cov = [0, 0.75, 0.75][i];
      return `${T(x, 30, t, 'al b')}<rect x="${x - 45}" y="45" width="90" height="70" rx="10" class="ab"/>${T(x, 85, 'Empresa', 'al sm')}
        <rect x="${x - 45}" y="125" width="90" height="50" rx="10" class="abl"/>${T(x, 155, 'Tu dinero', 'al sm')}
        ${cov ? `<path d="M${x - 55} 120 H${x + 55}" class="ashield a-draw" style="--d:${i * 0.6}s"/>` : `<path d="M${x} 115 V125" class="aline acc2"/><circle r="5" class="adot"><animateMotion dur="1.8s" repeatCount="indefinite" path="M${x} 90 V160"/></circle>`}`;
    }).join('');
    return wrap(items, 'En el autónomo las deudas alcanzan tu dinero; en SL y SA hay una protección');
  },
  neuron(l) {
    return wrap(`<g class="aneu"><path d="M30 60 L80 90 M30 140 L80 110 M50 40 L85 85 M50 160 L85 115" /><circle cx="100" cy="100" r="24" class="af"/>
      <path d="M124 100 H410" /><rect x="150" y="92" width="50" height="16" rx="8" class="abl"/><rect x="215" y="92" width="50" height="16" rx="8" class="abl"/><rect x="280" y="92" width="50" height="16" rx="8" class="abl"/>
      <path d="M410 100 L440 80 M410 100 L440 120" /></g>
      <circle r="7" class="adot glow"><animateMotion dur="2.6s" repeatCount="indefinite" path="M30 60 L100 100 L440 100"/></circle>
      ${T(55, 185, l[0], 'al sm')}${T(100, 145, l[1], 'al sm')}${T(240, 135, l[2] + ' con mielina', 'al sm')}${T(440, 150, l[3], 'al sm')}`, 'Una señal entra por las dendritas, pasa por el soma y recorre el axón');
  },
  synapse(l) {
    const dots = [0, 1, 2, 3, 4].map((i) => `<circle r="5" class="adot" opacity="0"><set attributeName="opacity" to="1" begin="${i * 0.4}s"/><animateMotion dur="2.2s" begin="${i * 0.4}s" repeatCount="indefinite" path="M205 ${80 + i * 10} H275"/></circle>`).join('');
    return wrap(`<path d="M40 60 C150 60 190 70 200 100 C190 130 150 140 40 140" class="ab"/><path d="M440 60 C330 60 290 70 280 100 C290 130 330 140 440 140" class="abl"/>
      <circle cx="160" cy="90" r="9" class="af"/><circle cx="175" cy="112" r="9" class="af"/>${dots}
      <rect x="282" y="80" width="8" height="12" class="acc"/><rect x="282" y="108" width="8" height="12" class="acc"/>
      ${T(100, 175, l[0], 'al sm')}${T(168, 50, l[1], 'al sm')}${T(240, 175, l[2], 'al sm')}${T(360, 175, l[3], 'al sm')}`, 'Las vesículas sueltan neurotransmisores que cruzan la hendidura hasta los receptores');
  },
  lobes(l) {
    const shapes = [
      'M70 120 C50 60 110 20 200 22 L215 120 Z', 'M215 120 L200 22 C270 20 330 40 350 80 L300 120 Z',
      'M70 120 L300 120 C280 160 180 175 110 160 C85 150 72 138 70 120 Z', 'M300 120 L350 80 C385 100 390 140 360 160 Z'
    ];
    const items = l.slice(0, 4).map((t, i) => `<path d="${shapes[i] || shapes[0]}" class="alobe a-blink" style="--d:${i * 0.9}s"/>`).join('');
    const labs = [[140, 80], [270, 70], [190, 145], [350, 125]];
    return wrap(`<g transform="translate(40 10)">${items}${l.slice(0, 4).map((t, i) => T(labs[i][0], labs[i][1], t, 'al sm b')).join('')}</g>`, 'Zonas del cerebro: ' + l.join(', '));
  },
  balance(l) {
    return wrap(`<g class="a-tilt" style="transform-origin:240px 80px"><path d="M100 80 H380" class="aline acc2"/><rect x="60" y="80" width="80" height="40" rx="10" class="abl"/>${T(100, 105, l[0], 'al sm')}
      <rect x="340" y="80" width="80" height="40" rx="10" class="ab"/>${T(380, 105, l[1], 'al sm')}</g>
      <path d="M240 80 L215 170 H265 Z" class="af"/>${T(240, 195, l[2], 'al sm b')}`, 'La corteza prefrontal equilibra el impulso con el freno');
  }
};

const ALIAS = { glia: 'ring', tree: 'org', brainparts: 'lobes', limbic: 'ring', prefrontal: 'balance' };

export function anim(a) {
  if (!a) return '';
  if (a.type === 'scan') return scan(a);
  const fn = R[a.type] || R[ALIAS[a.type]] || R.ring;
  return fn(a.labels || []);
}
