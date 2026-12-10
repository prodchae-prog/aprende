// La cafetería en vista isométrica (se ve el local entero, cortado como una maqueta) y las ilustraciones de cada objeto.
// Todo es dibujo vectorial: degradados, sombras suaves, luz dorada y polvo en el aire.

const CX = 450, CY = 230, WH = 190;               // esquina del fondo y altura de las paredes
const P = (gx, gy) => [CX + (gx - gy) * 50, CY + (gx + gy) * 25];
const f1 = (n) => Math.round(n * 10) / 10;
const pts = (a) => a.map((p) => f1(p[0]) + ',' + f1(p[1])).join(' ');

// ---------- piezas de dibujo ----------
const shadow = (rx, ry, x, y) => `<ellipse cx="${x || 0}" cy="${y || 0}" rx="${rx}" ry="${ry}" fill="rgba(70,40,15,.30)" filter="url(#bl2)"/>`;
const leaf = (x, y, w, h, rot, fill) => `<path d="M0 0C${w * 0.25} ${-h * 0.7} ${w * 0.85} ${-h * 0.6} ${w} 0C${w * 0.85} ${h * 0.5} ${w * 0.25} ${h * 0.55} 0 0Z" transform="translate(${x} ${y}) rotate(${rot})" fill="${fill}"/><path d="M0 0L${w * 0.9} 0" transform="translate(${x} ${y}) rotate(${rot})" stroke="rgba(255,255,255,.28)" stroke-width="1.2"/>`;
const BCOL = ['#b5523b', '#3d6a8a', '#d6a441', '#5a7d5a', '#7d5a8a', '#c98b6b', '#8a3f4c', '#4a7a7a'];
const books = (x, y, w, seed) => { let o = '', cx = x, i = seed; while (cx < x + w - 6) { const bw = 6 + ((i * 5) % 5), bh = 20 + ((i * 7) % 13), tilt = i % 7 === 0 && cx + 18 < x + w; o += `<g${tilt ? ` transform="rotate(-12 ${cx + bw} ${y})"` : ''}><rect x="${cx}" y="${y - bh}" width="${bw}" height="${bh}" rx="1" fill="${BCOL[i % BCOL.length]}"/><rect x="${cx + 1}" y="${y - bh + 3}" width="${bw - 2}" height="2" fill="rgba(255,255,255,.28)"/></g>`; cx += bw + 1; i++; } return o; };
const baguette = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r || 0})"><rect x="-6" y="-44" width="12" height="46" rx="6" fill="url(#breadG)" stroke="#8a5424" stroke-width=".8"/><path d="M-4 -34l8 4M-4 -24l8 4M-4 -14l8 4" stroke="#8a5424" stroke-width="1.3" stroke-linecap="round" opacity=".75"/></g>`;
const loaf = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><ellipse cx="0" cy="-8" rx="16" ry="10" fill="url(#breadG)" stroke="#8a5424" stroke-width=".8"/><path d="M-8 -14q8 -4 16 0M-10 -8q10 -4 20 0" stroke="#e8c486" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
const croissant = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-14 0Q-12 -12 0 -12Q12 -12 14 0Q8 -3 0 -3Q-8 -3 -14 0Z" fill="#d9964a" stroke="#9a5f24" stroke-width=".8"/><path d="M-7 -11l2 8M0 -12v9M7 -11l-2 8" stroke="#9a5f24" stroke-width=".9"/></g>`;
const cupS = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="1" rx="9" ry="2.6" fill="#f3ece0"/><path d="M-6 -9h12v7a6 5 0 0 1-12 0z" fill="#fff"/><path d="M6 -7q5 0 5 3t-5 3" fill="none" stroke="#fff" stroke-width="1.6"/><ellipse cx="0" cy="-9" rx="6" ry="1.6" fill="#7a4a26"/></g>`;
const steam = (x, y, d) => `<path class="steam" style="animation-delay:${d || 0}s" d="M${x} ${y}q-5 -8 0 -15q5 -7 0 -14" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`;
const pot = (w, h) => `<path d="M${-w / 2} ${-h}h${w}l${-w * 0.12} ${h}h${-w * 0.76}z" fill="url(#potG)"/><rect x="${-w / 2 - 2}" y="${-h - 3}" width="${w + 4}" height="6" rx="2" fill="#c47a4c"/>`;
function box(gx, gy, w, d, h, top, left, right, at) {
  const a = P(gx, gy), b = P(gx + w, gy), c = P(gx + w, gy + d), e = P(gx, gy + d);
  const up = (p) => [p[0], p[1] - h];
  const ox = at ? at[0] : 0, oy = at ? at[1] : 0;
  const mv = (arr) => arr.map((p) => [p[0] - ox, p[1] - oy]);
  return `<polygon points="${pts(mv([e, c, up(c), up(e)]))}" fill="${left}"/><polygon points="${pts(mv([b, c, up(c), up(b)]))}" fill="${right}"/><polygon points="${pts(mv([up(a), up(b), up(c), up(e)]))}" fill="${top}"/>`;
}

// ---------- objetos ----------
// kind: floor (origen abajo en el centro) · wall (origen arriba a la izquierda, dibujo plano que se pega a la pared) · hang (cuelga del techo)
export const ITEMS = [
  { id: 'espresso', name: 'Máquina de espresso', cat: 'Comida', desc: 'Brillante y ruidosa: el corazón del mostrador.', price: 120, kind: 'top', top: 2.2, vb: [-34, -66, 68, 70],
    draw: () => `${shadow(24, 5, 0, 1)}<rect x="-24" y="-44" width="48" height="42" rx="5" fill="url(#metalG)" stroke="#6b6e76" stroke-width="1"/><rect x="-24" y="-52" width="48" height="12" rx="4" fill="#3b3f48"/><rect x="-18" y="-34" width="36" height="14" rx="2" fill="#23262d"/><circle cx="-10" cy="-42" r="3" fill="#d6a441"/><circle cx="2" cy="-42" r="3" fill="#8e3b3b"/><rect x="-6" y="-26" width="12" height="7" rx="1" fill="#555a63"/><rect x="-15" y="-12" width="30" height="6" rx="2" fill="#2b2e35"/>${cupS(0, -2)}<path d="M-20 -50h40" stroke="rgba(255,255,255,.45)" stroke-width="1.5"/>${steam(2, -54, 0)}${steam(-6, -54, 1.4)}` },
  { id: 'bread', name: 'Cesta de pan recién hecho', cat: 'Comida', desc: 'Barras crujientes y olor a mantequilla.', price: 45, kind: 'top', top: 3.2, vb: [-34, -62, 68, 66],
    draw: () => `${shadow(26, 5, 0, 1)}${baguette(-10, -14, -8)}${baguette(2, -14, 4)}${baguette(13, -12, 14)}${loaf(-14, -2, .8)}<path d="M-28 -12h56l-5 14h-46z" fill="url(#wickG)"/><path d="M-26 -6h52M-24 0h48" stroke="rgba(90,55,20,.45)" stroke-width="1.2"/><path d="M-28 -12q28 -8 56 0" fill="none" stroke="#c9a064" stroke-width="3" stroke-linecap="round"/>` },
  { id: 'stools', name: 'Taburetes de barra', cat: 'Muebles', desc: 'Tres taburetes para tomar el café a la vista de la barista.', price: 90, kind: 'floor', pos: [3.3, 1.9], vb: [-92, -60, 184, 80],
    draw: () => [-66, 0, 66].map((dx) => `<g transform="translate(${dx} ${dx * 0.5})">${shadow(18, 5, 0, 2)}<path d="M-9 -28L-13 0M9 -28L13 0" stroke="#5d3c20" stroke-width="3" stroke-linecap="round"/><path d="M-11 -12h22" stroke="#5d3c20" stroke-width="2"/><ellipse cx="0" cy="-30" rx="17" ry="7" fill="#7a4f2b"/><ellipse cx="0" cy="-33" rx="16" ry="6.2" fill="url(#cushG)"/><path d="M-9 -34q5 -2 11 0" stroke="rgba(255,255,255,.35)" stroke-width="1.5" fill="none"/></g>`).join('') },
  { id: 'table1', name: 'Mesa con dos sillas', cat: 'Muebles', desc: 'Mesa de madera con dos sillas y un cafecito a medias.', price: 110, kind: 'floor', pos: [3.0, 3.7], vb: [-84, -92, 168, 106],
    draw: () => `${shadow(60, 14, 0, 4)}<g><path d="M-52 -32v32M-42 -32v32" stroke="#5d3c20" stroke-width="3" stroke-linecap="round"/><path d="M-56 -58v26h16v-26" fill="none" stroke="#7a4f2b" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="-48" cy="-33" rx="14" ry="6" fill="#8a5a36"/></g>
      <path d="M0 -44v42" stroke="#6b4426" stroke-width="5"/><ellipse cx="0" cy="-1" rx="18" ry="5" fill="#5d3c20"/><ellipse cx="0" cy="-50" rx="40" ry="17" fill="#6b4426"/><ellipse cx="0" cy="-53" rx="40" ry="17" fill="url(#woodTop)"/><path d="M-26 -58q14 -6 30 -2" stroke="rgba(255,255,255,.3)" stroke-width="1.5" fill="none"/>${cupS(-10, -53)}${steam(-10, -62, 0.3)}<g transform="translate(14 -54)"><ellipse cx="0" cy="2" rx="9" ry="3" fill="#fff"/><path d="M-6 0l6 -9l6 9z" fill="#f4d9a0" stroke="#c9904a" stroke-width=".8"/><circle cx="0" cy="-10" r="2.2" fill="#c0392b"/></g>
      <g><path d="M46 -26v26M56 -26v26" stroke="#5d3c20" stroke-width="3" stroke-linecap="round"/><path d="M44 -52v26h16v-26" fill="none" stroke="#7a4f2b" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="52" cy="-27" rx="14" ry="6" fill="#8a5a36"/></g>` },
  { id: 'table2', name: 'Mesita baja con cojines', cat: 'Muebles', desc: 'Estilo kissaten: té y cojines en el suelo, muy tranquilo.', price: 95, kind: 'floor', pos: [5.0, 4.3], vb: [-80, -50, 160, 66],
    draw: () => `${shadow(56, 12, 0, 4)}<ellipse cx="-42" cy="-6" rx="22" ry="9" fill="#b5523b"/><ellipse cx="-42" cy="-9" rx="20" ry="7.5" fill="#cc6a4c"/><ellipse cx="44" cy="-4" rx="22" ry="9" fill="#d6a441"/><ellipse cx="44" cy="-7" rx="20" ry="7.5" fill="#e6bc5c"/><path d="M-22 -20v18M22 -20v18" stroke="#5d3c20" stroke-width="4"/><ellipse cx="0" cy="-24" rx="34" ry="13" fill="#6b4426"/><ellipse cx="0" cy="-27" rx="34" ry="13" fill="url(#woodTop)"/><path d="M-10 -34l6 -9h10l6 9z" fill="#e8e1d3" stroke="#b8ac96" stroke-width=".8"/><circle cx="-14" cy="-28" r="5" fill="#fff"/>${cupS(14, -27)}${steam(14, -36, 0.8)}` },
  { id: 'reading', name: 'Rincón de lectura', cat: 'Muebles', desc: 'Sillón granate, lámpara de pie y una pila de libros.', price: 200, kind: 'floor', pos: [1.2, 4.6], vb: [-92, -128, 184, 138],
    draw: () => `${shadow(52, 13, 0, 4)}<g transform="translate(-14 0)"><rect x="-34" y="-78" width="68" height="62" rx="16" fill="#7e2f3a"/><rect x="-34" y="-78" width="68" height="20" rx="14" fill="#93414d"/><rect x="-44" y="-56" width="22" height="44" rx="10" fill="#8e3b46"/><rect x="22" y="-56" width="22" height="44" rx="10" fill="#6f2832"/><rect x="-30" y="-36" width="60" height="26" rx="10" fill="#a24b56"/><path d="M-22 -30q22 -6 44 0" stroke="rgba(255,255,255,.22)" stroke-width="2" fill="none"/><path d="M-30 -8v8M30 -8v8" stroke="#4a2c18" stroke-width="5" stroke-linecap="round"/></g>
      <g transform="translate(58 0)"><path d="M0 -112v110" stroke="#3b3f48" stroke-width="3"/><ellipse cx="0" cy="-2" rx="14" ry="4" fill="#2b2e35"/><circle class="lamp-g" cx="0" cy="-104" r="40" fill="url(#glowG)"/><path d="M-14 -96l5 -20h18l5 20z" fill="#ffd9a0" stroke="#c9904a" stroke-width="1.4"/></g>
      <g transform="translate(-66 0)"><rect x="-12" y="-16" width="24" height="16" rx="2" fill="#3d6a8a"/><rect x="-14" y="-24" width="26" height="9" rx="2" fill="#d6a441"/><rect x="-11" y="-31" width="22" height="8" rx="2" fill="#8a3f4c"/>${cupS(0, -31)}</g>` },
  { id: 'breadcase', name: 'Vitrina de pan y bollería', cat: 'Comida', desc: 'Cristal, madera y croissants calentitos.', price: 180, kind: 'floor', pos: [1.0, 2.5], vb: [-62, -130, 124, 138],
    draw: () => `${shadow(46, 11, 0, 4)}<rect x="-44" y="-114" width="88" height="112" rx="4" fill="#7a4f2b"/><rect x="-40" y="-110" width="80" height="104" rx="2" fill="#f2e4c8"/>${[0, 1, 2].map((r) => `<rect x="-40" y="${-80 + r * 36}" width="80" height="4" fill="#8a5a36"/>`).join('')}
      ${baguette(-22, -82, -70)}${baguette(-6, -84, -78)}${loaf(20, -82, 1)}${loaf(32, -82, .8)}${croissant(-24, -46)}${croissant(-4, -46)}${croissant(18, -46)}${loaf(-18, -10, 1.1)}${loaf(8, -10, 1)}${loaf(30, -10, .9)}
      <rect x="-40" y="-110" width="80" height="104" fill="url(#glassG)"/><path d="M-30 -104l-10 60" stroke="rgba(255,255,255,.55)" stroke-width="3"/><rect x="-44" y="-122" width="88" height="10" rx="3" fill="#6b4426"/><rect x="-18" y="-120" width="36" height="6" rx="1" fill="#f3ead8"/><text x="0" y="-115.5" font-size="4.6" text-anchor="middle" fill="#6b4426" font-family="Inter,sans-serif" font-weight="700" letter-spacing=".3">FRESH BREAD</text>` },
  { id: 'monstera', name: 'Monstera grande', cat: 'Plantas', desc: 'Hojas enormes que atrapan la luz de la ventana.', price: 70, kind: 'floor', pos: [0.8, 6.0], vb: [-70, -132, 140, 138],
    draw: () => `${shadow(34, 8, 0, 3)}${[[-2, -50, -70, 54, 'url(#leafG)'], [4, -52, -35, 58, '#4f8f55'], [6, -50, -5, 62, 'url(#leafG)'], [0, -48, 30, 56, '#5ca262'], [-4, -48, 62, 50, 'url(#leafG)'], [-6, -46, -105, 48, '#4a8450'], [2, -48, -142, 44, 'url(#leafG)']].map(([x, y, r, w, f]) => leaf(x, y - 4, w, 36, r, f)).join('')}${[[-70, -62], [-35, -78], [0, -88], [30, -74], [55, -56]].map(([r, h]) => `<path d="M0 -50Q${Math.sin(r / 40) * 18} ${h / 2 - 30} ${Math.sin(r / 40) * 32} ${h}" fill="none" stroke="#3f7a47" stroke-width="2"/>`).join('')}${pot(46, 40)}` },
  { id: 'cat', name: 'Gato blanco', cat: 'Compañía', desc: 'Se sienta mirando la calle. Muy buen cliente.', price: 130, kind: 'floor', pos: [5.4, 2.6], vb: [-34, -64, 68, 70],
    draw: () => `${shadow(24, 6, 0, 3)}<path d="M18 -4q22 2 18 -22q-2 -8 -9 -6" fill="none" stroke="#f1ece4" stroke-width="7" stroke-linecap="round"/><path d="M-20 0Q-24 -30 -4 -40Q18 -38 20 0Z" fill="#fbf8f2" stroke="#dcd3c3" stroke-width="1.2"/><ellipse cx="-2" cy="-44" rx="17" ry="15" fill="#fbf8f2" stroke="#dcd3c3" stroke-width="1.2"/><path d="M-17 -52l-1 -17l12 8zM13 -52l1 -17l-12 8z" fill="#fbf8f2" stroke="#dcd3c3" stroke-width="1.2"/><path d="M-16 -56l0 -9l7 5z" fill="#e9a35a"/><circle cx="-8" cy="-44" r="2" fill="#2d2a33"/><circle cx="5" cy="-44" r="2" fill="#2d2a33"/><path d="M-3 -40l2 2l2 -2" fill="none" stroke="#e08a8a" stroke-width="1.3" stroke-linecap="round"/><path d="M-10 -34q8 6 16 0" fill="none" stroke="#b9aa94" stroke-width=".9"/><rect x="-13" y="-33" width="22" height="4" rx="2" fill="#d63a40"/><circle cx="-2" cy="-27" r="2.6" fill="#f1c24b"/><ellipse cx="-12" cy="-2" rx="7" ry="3.5" fill="#fff"/><ellipse cx="6" cy="-2" rx="7" ry="3.5" fill="#fff"/>` },
  { id: 'rug', name: 'Alfombra tejida', cat: 'Decoración', desc: 'Calienta el suelo y reúne las mesas.', price: 100, kind: 'rug', pos: [3.3, 3.2], vb: [-132, -70, 264, 140],
    draw: () => `<polygon points="-25,-62 125,12 25,62 -125,-12" transform="translate(0 0)" fill="#8e3b3b"/><polygon points="-22,-50 105,13 22,50 -105,-13" fill="#e8c89a" opacity=".9"/><polygon points="-18,-40 86,12 18,40 -86,-12" fill="#a24b4b"/><polygon points="-14,-30 66,10 14,30 -66,-10" fill="none" stroke="#e8c89a" stroke-width="2.2" stroke-dasharray="7 5"/><path d="M-30 -2h60M0 -16v32" stroke="#e8c89a" stroke-width="2" opacity=".6"/><ellipse cx="0" cy="0" rx="14" ry="7" fill="#d6a441" opacity=".85"/>` },
  { id: 'produce', name: 'Puesto de fruta y verdura', cat: 'Comida', desc: 'Repollos, manzanas y naranjas en cajas de madera.', price: 120, kind: 'floor', pos: [5.2, 1.2], vb: [-60, -112, 120, 118],
    draw: () => `${shadow(46, 10, 0, 4)}<rect x="-40" y="-96" width="80" height="94" rx="3" fill="#7a4f2b"/><rect x="-36" y="-92" width="72" height="86" fill="#5d3c20"/><rect x="-40" y="-52" width="80" height="5" fill="#8a5a36"/><rect x="-40" y="-8" width="80" height="6" fill="#8a5a36"/>${[-26, -8, 12, 28].map((x, i) => `<circle cx="${x}" cy="${-62 + (i % 2) * 2}" r="9" fill="${i % 2 ? '#e0953a' : '#c0392b'}"/><path d="M${x - 4} ${-68}q4 -4 8 0" stroke="rgba(255,255,255,.4)" stroke-width="1.6" fill="none"/>`).join('')}${[-24, -4, 18, 34].map((x, i) => `<circle cx="${x}" cy="${-20 + (i % 2) * 3}" r="11" fill="${i % 2 ? '#6aab70' : '#8bbf6a'}"/><path d="M${x - 7} ${-20}q6 -6 12 0M${x - 5} ${-14}q5 -4 10 0" stroke="#4f8f55" stroke-width="1.3" fill="none"/>`).join('')}<rect x="-40" y="-104" width="80" height="10" rx="2" fill="#6b4426"/><rect x="-24" y="-103" width="48" height="8" fill="#23262d"/><text x="0" y="-97.5" font-size="5.5" text-anchor="middle" fill="#f3ead8" font-family="Inter,sans-serif" font-weight="700" letter-spacing=".6">FRESH &amp; LOCAL</text>` },
  { id: 'bookwall', name: 'Estantería de libros', cat: 'Libros', desc: 'Tres baldas de libros, una planta y una taza.', price: 140, kind: 'wall', wall: 'L', x: 222, y: 70, vb: [0, 0, 120, 118],
    draw: () => `<rect x="0" y="0" width="120" height="116" rx="3" fill="#7a4f2b"/><rect x="5" y="5" width="110" height="106" fill="#5d3c20"/>${[0, 1, 2].map((r) => `<rect x="5" y="${33 + r * 36}" width="110" height="5" fill="#8a5a36"/>${books(9, 31 + r * 36, 90, r * 3 + 1)}`).join('')}<g transform="translate(100 34)">${pot(14, 11).replace(/<path/, '<path')}${leaf(0, -11, 14, 8, -60, '#5c9a62')}${leaf(0, -11, 14, 8, -110, '#6aab70')}</g>${cupS(98, 70)}<rect x="-2" y="-3" width="124" height="7" rx="2" fill="#6b4426"/>` },
  { id: 'loft', name: 'Expansión: altillo-librería', cat: 'Libros', desc: 'Una galería de madera con más estanterías y una escalera.', price: 600, kind: 'wall', wall: 'L', x: 205, y: 4, vb: [0, 0, 150, 78],
    draw: () => `<rect x="0" y="0" width="150" height="66" fill="#5d3c20"/><rect x="0" y="0" width="150" height="66" fill="rgba(0,0,0,.15)"/>${[0, 1].map((r) => `${books(8, 28 + r * 0, 0, 0)}`).join('')}${books(8, 30, 120, 5)}<rect x="0" y="32" width="150" height="5" fill="#8a5a36"/>${books(8, 62, 120, 9)}<rect x="0" y="62" width="150" height="5" fill="#8a5a36"/><g stroke="#8a5a36" stroke-width="3">${Array.from({ length: 13 }, (_, i) => `<path d="M${6 + i * 11.5} 66v10"/>`).join('')}</g><rect x="-2" y="64" width="154" height="6" rx="2" fill="#7a4f2b"/><rect x="-2" y="74" width="154" height="4" fill="#6b4426"/><path d="M136 66l12 60M148 66l12 60" stroke="#a97444" stroke-width="3" opacity="0"/>` },
  { id: 'ferns', name: 'Helechos colgantes', cat: 'Plantas', desc: 'Macetas colgantes con hojas que caen como cascada.', price: 60, kind: 'wall', wall: 'R', x: 58, y: 8, vb: [-6, 0, 150, 92],
    draw: () => [0, 90].map((dx, k) => `<g transform="translate(${dx + 10} 0)"><path d="M12 0v26M26 0v26M0 0l12 26" stroke="#8a5a36" stroke-width="1.5" fill="none"/><path d="M-2 26h32l-4 16h-24z" fill="url(#potG)"/>${[-40, -20, 5, 25, 45].map((r, i) => `<path d="M14 28Q${14 + r * 0.9} ${44 + (i % 2) * 10} ${14 + r * 1.4} ${60 + i * 5}" fill="none" stroke="${i % 2 ? '#5ca262' : '#4f8f55'}" stroke-width="5" stroke-linecap="round"/>${leaf(14 + r * 1.2, 52 + i * 5, 12, 6, r + 70, '#6aab70')}`).join('')}</g>`).join('') },
  { id: 'lanterns', name: 'Farolillos colgantes', cat: 'Luz', desc: 'Papel cálido que parece flotar en el aire.', price: 50, kind: 'hang', at: [[300, 210], [470, 180], [600, 235]], vb: [-30, 0, 60, 120],
    draw: () => `<line x1="0" y1="0" x2="0" y2="38" stroke="#6b4426" stroke-width="1.5"/><circle class="lamp-g" cx="0" cy="66" r="46" fill="url(#glowG)"/><rect x="-7" y="36" width="14" height="6" rx="2" fill="#6b4426"/><ellipse cx="0" cy="62" rx="19" ry="25" fill="#ffd9a0" stroke="#c9904a" stroke-width="2"/><path d="M-19 56h38M-18 68h36" stroke="#c9904a" stroke-width="1.3"/><ellipse cx="-6" cy="56" rx="5" ry="12" fill="rgba(255,255,255,.4)"/><rect x="-7" y="84" width="14" height="5" rx="2" fill="#6b4426"/>` },
  { id: 'lights', name: 'Guirnalda de luces', cat: 'Luz', desc: 'Lucecitas cálidas bajo la viga.', price: 80, kind: 'wall', wall: 'R', x: 6, y: 14, vb: [0, 0, 340, 60],
    draw: () => `<path d="M0 6Q85 44 170 14T340 8" fill="none" stroke="#5d3c20" stroke-width="1.6"/>${Array.from({ length: 15 }, (_, i) => { const x = 8 + i * 22.5, y = 12 + 22 * Math.sin((i / 14) * Math.PI * 2 - 0.3) * (i % 2 ? 0.6 : 0.62) + 14; return `<circle class="tw" style="animation-delay:${(i % 4) * 0.5}s" cx="${x}" cy="${f1(y)}" r="12" fill="url(#glowG)"/><circle cx="${x}" cy="${f1(y)}" r="3.6" fill="#ffe2a0"/>`; }).join('')}` },
  { id: 'menu', name: 'Pizarra del menú', cat: 'Decoración', desc: 'Escrito a tiza con el pan y el café del día.', price: 40, kind: 'wall', wall: 'R', x: 120, y: 34, vb: [0, 0, 72, 96],
    draw: () => `<rect x="0" y="0" width="72" height="94" rx="4" fill="#7a4f2b"/><rect x="4" y="4" width="64" height="86" rx="2" fill="#2b3430"/><text x="36" y="20" font-size="9" text-anchor="middle" fill="#f3ead8" font-family="Space Grotesk,sans-serif" font-weight="700" letter-spacing="1">MENÚ</text><path d="M12 25h48" stroke="#f3ead8" stroke-width=".8" opacity=".7"/>${['Café  2,00', 'Té matcha  3,20', 'Croissant  1,80', 'Pan  1,20'].map((t, i) => `<text x="10" y="${38 + i * 12}" font-size="6.3" fill="#d9d2c0" font-family="Inter,sans-serif">${t}</text>`).join('')}<path d="M44 72q5 -7 10 0t10 0" stroke="#f1c24b" stroke-width="1.2" fill="none"/><circle cx="14" cy="82" r="3" fill="none" stroke="#d9d2c0" stroke-width=".8"/>` },
  { id: 'frames', name: 'Cuadros de pan y café', cat: 'Decoración', desc: 'Tres marcos de madera con dibujos sencillos.', price: 45, kind: 'wall', wall: 'R', x: 12, y: 38, vb: [0, 0, 42, 134],
    draw: () => `${[0, 1, 2].map((i) => `<rect x="0" y="${i * 44}" width="40" height="38" rx="2" fill="#6b4426"/><rect x="4" y="${i * 44 + 4}" width="32" height="30" fill="#f1e2c4"/>${i === 0 ? loaf(20, 30, .9) : i === 1 ? croissant(20, 80).replace('translate(20 80)', 'translate(20 100) scale(1.1)') : cupS(20, 150).replace('translate(20 150)', 'translate(20 122) scale(1.3)')}`).join('')}` },
  { id: 'cards', name: 'Vitrina de cartas', cat: 'Libros', desc: 'Expones tus cartas coleccionables favoritas.', price: 180, kind: 'wall', wall: 'R', x: 214, y: 56, vb: [0, 0, 70, 78],
    draw: () => `<rect x="0" y="0" width="70" height="76" rx="4" fill="#6b4426"/><rect x="4" y="4" width="62" height="68" fill="#2b2e45"/>${[[7, 8, '#f3ead8', '#c9904a'], [27, 8, '#dbe7ff', '#2F6BFF'], [47, 8, '#efe0ff', '#7C5CFF'], [12, 42, '#fff1c9', '#d6a441'], [36, 42, '#f3ead8', '#c9904a']].map(([x, y, a, b]) => `<rect x="${x}" y="${y}" width="16" height="24" rx="2" fill="${a}" stroke="${b}" stroke-width="1.2"/><circle cx="${x + 8}" cy="${y + 10}" r="4" fill="${b}" opacity=".55"/>`).join('')}<rect x="4" y="4" width="62" height="68" fill="url(#glassG)"/><path d="M12 6l-8 40" stroke="rgba(255,255,255,.4)" stroke-width="3"/>` },
  { id: 'noren', name: 'Cortina noren', cat: 'Decoración', desc: 'Tela azul con un círculo blanco, a la entrada.', price: 40, kind: 'wall', wall: 'R', x: 286, y: 64, vb: [0, 0, 60, 70],
    draw: () => `<g class="sway"><rect x="3" y="4" width="54" height="60" fill="#2b3a67"/><path d="M21 4v60M39 4v60" stroke="#1d2850" stroke-width="2"/><circle cx="30" cy="26" r="9" fill="none" stroke="#f3ead8" stroke-width="2.4"/><path d="M3 64h54" stroke="#1d2850" stroke-width="3"/><rect x="0" y="0" width="60" height="6" rx="2" fill="#6b4426"/></g>` }
];
const byId = (id) => ITEMS.find((i) => i.id === id);
export const itemById = byId;
export const CATS = ['Todo', 'Muebles', 'Comida', 'Plantas', 'Libros', 'Luz', 'Decoración', 'Compañía'];

// Defs compartidos (degradados, filtros): se ponen una vez en la página
export function defsSvg() {
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <linearGradient id="breadG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c27a"/><stop offset=".6" stop-color="#d9964a"/><stop offset="1" stop-color="#b87430"/></linearGradient>
    <linearGradient id="wickG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcb878"/><stop offset="1" stop-color="#a97b3e"/></linearGradient>
    <linearGradient id="potG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d98a5c"/><stop offset=".5" stop-color="#c2693f"/><stop offset="1" stop-color="#9a4e2c"/></linearGradient>
    <linearGradient id="leafG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7dc17d"/><stop offset="1" stop-color="#3f7a47"/></linearGradient>
    <linearGradient id="metalG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9dce2"/><stop offset=".45" stop-color="#9aa0aa"/><stop offset="1" stop-color="#6b707a"/></linearGradient>
    <linearGradient id="woodTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c99a62"/><stop offset="1" stop-color="#8a5a36"/></linearGradient>
    <linearGradient id="cushG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8664c"/><stop offset="1" stop-color="#a8402e"/></linearGradient>
    <linearGradient id="glassG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset=".5" stop-color="#cfe6f2" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient>
    <radialGradient id="glowG"><stop offset="0" stop-color="#ffd27a" stop-opacity=".62"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
    <filter id="bl2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4"/></filter>
    <filter id="bl6" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .5 0"/></filter>
  </defs></svg>`;
}

// Miniatura de un objeto (para la tienda)
export function thumb(it) {
  const [x, y, w, h] = it.vb;
  return `<svg class="th" viewBox="${x} ${y} ${w} ${h}" aria-hidden="true">${it.draw()}</svg>`;
}

// ---------- la escena ----------
export function sceneSvg(opts) {
  const owned = opts.owned, night = opts.mood === 'noche';
  const has = (id) => owned.includes(id);
  const T = P(0, 0), L = P(0, 7), R = P(7, 0), F = P(7, 7);
  const Tt = [T[0], T[1] - WH], Lt = [L[0], L[1] - WH], Rt = [R[0], R[1] - WH];
  const wallL = 'matrix(-1 .5 0 1 450 40)', wallR = 'matrix(1 .5 0 1 450 40)';

  // suelo con tablones y luz
  let floor = `<polygon points="${pts([T, R, F, L])}" fill="url(#floorG)"/>`;
  for (let k = 0; k < 7; k++) {
    const a = P(0, k), b = P(7, k), c = P(7, k + 1), d = P(0, k + 1);
    floor += `<polygon points="${pts([a, b, c, d])}" fill="${k % 2 ? 'rgba(90,55,25,.10)' : 'rgba(255,230,170,.06)'}"/><line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="rgba(80,45,20,.28)" stroke-width="1.2"/>`;
  }
  for (let k = 1; k < 7; k++) { const a = P(k, 0), b = P(k, 7); floor += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="rgba(80,45,20,.10)" stroke-width="1"/>`; }
  const slab = `<polygon points="${pts([L, F, [F[0], F[1] + 16], [L[0], L[1] + 16]])}" fill="#8a5a36"/><polygon points="${pts([F, R, [R[0], R[1] + 16], [F[0], F[1] + 16]])}" fill="#6b4426"/>`;

  // ventana (paisaje dorado o noche de lluvia)
  const outside = night
    ? `<rect x="0" y="0" width="200" height="110" fill="url(#nightG)"/>${Array.from({ length: 9 }, (_, i) => `<circle cx="${14 + i * 22}" cy="${70 + (i * 17) % 26}" r="${5 + (i % 3) * 2}" fill="${['#ffd27a', '#ff9a6a', '#9ad0ff'][i % 3]}" opacity=".55" filter="url(#bl2)"/>`).join('')}<g class="rain" stroke="#bcd3f0" stroke-width="1.4" stroke-linecap="round">${Array.from({ length: 22 }, (_, i) => `<line x1="${6 + i * 9}" y1="${(i * 11) % 40}" x2="${3 + i * 9}" y2="${16 + (i * 11) % 40}" style="animation-delay:${(i % 6) * 0.15}s"/>`).join('')}</g>`
    : `<rect x="0" y="0" width="200" height="110" fill="url(#dayG)"/>${Array.from({ length: 6 }, (_, i) => `<ellipse cx="${20 + i * 34}" cy="${78 + (i * 9) % 16}" rx="${22 + (i % 3) * 6}" ry="${34 + (i % 2) * 8}" fill="${['#8fbf6a', '#6aa05a', '#a5cc78'][i % 3]}" opacity=".7" filter="url(#bl2)"/>`).join('')}${Array.from({ length: 7 }, (_, i) => `<circle cx="${12 + i * 28}" cy="${30 + (i * 23) % 50}" r="${4 + (i % 3) * 3}" fill="#fff6d0" opacity=".6" filter="url(#bl2)"/>`).join('')}`;
  const win = `<g transform="translate(62 28)"><rect x="-6" y="-6" width="212" height="122" rx="3" fill="#6b4426"/><g clip-path="url(#winClip)">${outside}</g><rect x="0" y="0" width="200" height="110" fill="url(#glassG)"/><path d="M67 0v110M133 0v110M0 55h200" stroke="#7a4f2b" stroke-width="4"/><rect x="-6" y="110" width="212" height="8" rx="2" fill="#8a5a36"/>${night ? '' : '<rect x="0" y="0" width="200" height="110" fill="rgba(255,235,170,.22)"/>'}</g>`;

  const wainscot = (c1, c2) => `<rect x="0" y="130" width="350" height="60" fill="${c1}"/>${Array.from({ length: 29 }, (_, i) => `<rect x="${i * 12 + 2}" y="136" width="1.5" height="48" fill="rgba(0,0,0,.12)"/>`).join('')}<rect x="0" y="128" width="350" height="6" fill="${c2}"/><rect x="0" y="184" width="350" height="6" fill="rgba(60,35,15,.45)"/>`;
  const wL = `<g transform="${wallL}"><rect width="350" height="190" fill="url(#wallLG)"/>${Array.from({ length: 35 }, (_, i) => `<rect x="${i * 10}" y="12" width="1" height="116" fill="rgba(120,90,50,.07)"/>`).join('')}${wainscot('#9a6a40', '#7a4f2b')}${win}<rect x="0" y="0" width="350" height="12" fill="#6b4426"/>${itemsOn('L')}</g>`;
  const wR = `<g transform="${wallR}"><rect width="350" height="190" fill="url(#wallRG)"/>${Array.from({ length: 35 }, (_, i) => `<rect x="${i * 10}" y="12" width="1" height="116" fill="rgba(120,90,50,.07)"/>`).join('')}${wainscot('#8a5a36', '#6b4426')}
    <g transform="translate(280 66)"><rect x="-4" y="0" width="68" height="124" rx="3" fill="#6b4426"/><rect x="2" y="6" width="56" height="116" fill="#8a5a36"/><rect x="8" y="12" width="44" height="52" fill="#cfe3ee"/><rect x="8" y="12" width="44" height="52" fill="url(#glassG)"/><path d="M30 12v52M8 38h44" stroke="#6b4426" stroke-width="2.5"/><rect x="8" y="72" width="44" height="42" fill="#7a4f2b" stroke="#5d3c20"/><circle cx="46" cy="94" r="3" fill="#e8c89a"/><rect x="12" y="-18" width="38" height="14" rx="2" fill="#f3ead8" stroke="#6b4426" stroke-width="1.5"/><text x="31" y="-8" font-size="7" text-anchor="middle" fill="#6b4426" font-family="Inter,sans-serif" font-weight="700" letter-spacing="1.2">ABIERTO</text></g>
    <rect x="0" y="0" width="350" height="12" fill="#6b4426"/>${itemsOn('R')}</g>`;
  function itemsOn(side) {
    return ITEMS.filter((i) => i.kind === 'wall' && i.wall === side && has(i.id)).sort((a, b) => (a.id === 'noren') - (b.id === 'noren'))
      .map((i) => `<g transform="translate(${i.x} ${i.y})"><g class="ci${opts.just === i.id ? ' new' : ''}">${i.draw()}</g></g>`).join('');
  }
  const ends = `<polygon points="${pts([L, Lt, [Lt[0] - 12, Lt[1] - 6], [L[0] - 12, L[1] - 6]])}" fill="#d8c29a"/><polygon points="${pts([R, Rt, [Rt[0] + 12, Rt[1] - 6], [R[0] + 12, R[1] - 6]])}" fill="#b8a07a"/>`;

  // mostrador (base) con la caja registradora
  const [c0, c1] = [1.0, 4.4];
  const ctr = box(c0, 0.1, c1 - c0, 1.15, 38, '#c99a62', '#a97444', '#8a5a36') +
    Array.from({ length: 8 }, (_, i) => { const a = P(c0 + 0.2 + i * 0.4, 1.25), b = [a[0], a[1] - 38]; return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="rgba(60,35,12,.3)" stroke-width="1.5"/>`; }).join('') +
    `<polygon points="${pts([P(c0 - 0.05, 0.05), P(c1 + 0.05, 0.05), P(c1 + 0.05, 1.3), P(c0 - 0.05, 1.3)].map((p) => [p[0], p[1] - 40]))}" fill="rgba(255,235,190,.15)"/>`;
  const reg = (() => { const p = P(1.45, 0.65); return `<g transform="translate(${p[0]} ${p[1] - 39})"><rect x="-13" y="-16" width="26" height="14" rx="2" fill="#4a4f5a"/><rect x="-9" y="-26" width="18" height="10" rx="1.5" fill="#cfd4dc"/><rect x="-11" y="-3" width="22" height="3" fill="#2b2e35"/></g>`; })();
  const topItems = ITEMS.filter((i) => i.kind === 'top' && has(i.id)).map((i) => { const p = P(i.top, 0.7); return `<g transform="translate(${p[0]} ${p[1] - 39})"><g class="ci${opts.just === i.id ? ' new' : ''}">${i.draw()}</g></g>`; }).join('');

  // objetos del suelo, ordenados por profundidad
  const floorItems = ITEMS.filter((i) => (i.kind === 'floor') && has(i.id)).sort((a, b) => a.pos[0] + a.pos[1] - (b.pos[0] + b.pos[1]))
    .map((i) => { const p = P(i.pos[0], i.pos[1]); return `<g transform="translate(${f1(p[0])} ${f1(p[1])})"><g class="ci${opts.just === i.id ? ' new' : ''}">${i.draw()}</g></g>`; }).join('');
  const rug = ITEMS.filter((i) => i.kind === 'rug' && has(i.id)).map((i) => { const p = P(i.pos[0], i.pos[1]); return `<g class="ci" transform="translate(${f1(p[0])} ${f1(p[1])})">${i.draw()}</g>`; }).join('');
  const hang = ITEMS.filter((i) => i.kind === 'hang' && has(i.id)).map((i) => i.at.map(([x, y], k) => `<g transform="translate(${x} ${y})"><g class="sway" style="animation-delay:${k * 0.7}s"><line x1="0" y1="-30" x2="0" y2="0" stroke="#5d3c20" stroke-width="1.4"/>${i.draw()}</g></g>`).join('')).join('');

  // luz de la ventana (solo de tarde): haces dorados que caen sobre el suelo + polvo
  const shafts = night ? '' : `<g class="shafts" filter="url(#bl6)" style="mix-blend-mode:screen"><polygon points="370,134 244,200 470,420 640,330" fill="url(#shaftG)"/><polygon points="296,168 244,200 330,392 400,360" fill="url(#shaftG)" opacity=".7"/>${Array.from({ length: 16 }, (_, i) => `<circle class="dust" style="animation-delay:${-i * 0.7}s;animation-duration:${9 + (i % 5)}s" cx="${300 + (i * 29) % 240}" cy="${230 + (i * 41) % 150}" r="${1 + (i % 3) * 0.6}" fill="#fff3c8"/>`).join('')}</g>`;
  const tint = night ? '<rect x="0" y="0" width="900" height="640" fill="url(#nightTint)"/>' : '<rect x="0" y="0" width="900" height="640" fill="url(#dayTint)"/>';

  return `<svg class="cf-svg ${night ? 'night' : 'day'}" style="min-width:${opts.zoom ? 900 : 0}px" viewBox="60 20 780 590" role="img" aria-label="Tu cafetería vista en 3D">
    <defs>
      <linearGradient id="floorG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9ab72"/><stop offset="1" stop-color="#b98450"/></linearGradient>
      <linearGradient id="wallLG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3e3c0"/><stop offset="1" stop-color="#e3cb9a"/></linearGradient>
      <linearGradient id="wallRG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9bf8c"/><stop offset="1" stop-color="#c7a974"/></linearGradient>
      <linearGradient id="dayG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#f7c978"/></linearGradient>
      <linearGradient id="nightG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c2540"/><stop offset="1" stop-color="#34456e"/></linearGradient>
      <linearGradient id="shaftG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></linearGradient>
      <radialGradient id="dayTint" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#ffb347" stop-opacity="0"/><stop offset="1" stop-color="#7a3d10" stop-opacity=".45"/></radialGradient>
      <radialGradient id="nightTint" cx=".5" cy=".55" r=".8"><stop offset=".3" stop-color="#1c2a5a" stop-opacity=".18"/><stop offset="1" stop-color="#0b1230" stop-opacity=".7"/></radialGradient>
      <clipPath id="winClip"><rect x="0" y="0" width="200" height="110"/></clipPath>
    </defs>
    <rect x="0" y="0" width="900" height="640" fill="${night ? '#10162c' : '#f4e2b8'}"/>
    ${floor}${slab}${wL}${wR}${ends}${rug}${ctr}${reg}${topItems}${floorItems}${hang}${shafts}${tint}
    <rect x="0" y="0" width="900" height="640" filter="url(#grain)" opacity=".16" style="mix-blend-mode:multiply"/>
  </svg>`;
}

export { shadow, leaf, books, cupS, steam, pot };
