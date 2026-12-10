// Entrenador de voz: graba, mide (duración, ritmo, pausas, volumen), transcribe si el navegador puede
// (Web Speech API: Chrome y Edge, Windows y Android) y cuenta muletillas. Todo ocurre en tu dispositivo;
// el audio no se guarda ni se sube. Solo se guardan los números del último intento.
import { flat } from './analyze.js';

export const FILLERS = ['eh', 'ehh', 'em', 'mm', 'mmm', 'o sea', 'vale', 'pues', 'bueno', 'tipo', 'en plan', 'basicamente', 'digamos', 'a ver', 'sabes', 'la verdad', 'mas o menos'];
const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function support() {
  return {
    mic: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder),
    sr: !!(window.SpeechRecognition || window.webkitSpeechRecognition)
  };
}

// ---- texto: palabras, muletillas y el texto marcado
export function analyzeText(text) {
  const t = String(text || '');
  const f = flat(t);
  const words = (f.match(/[a-zñ0-9]+/g) || []).length;
  const found = {}; const spans = [];
  FILLERS.forEach((w) => {
    const re = new RegExp('(^|[^a-zñ])(' + w.replace(/ /g, '\\s+') + ')(?![a-zñ])', 'g');
    let m;
    while ((m = re.exec(f))) {
      const s = m.index + m[1].length, e = s + m[2].length;
      if (spans.some((x) => s < x[1] && e > x[0])) continue;
      spans.push([s, e]); const k = w === 'ehh' ? 'eh' : w === 'mmm' ? 'mm' : w; found[k] = (found[k] || 0) + 1;
    }
  });
  spans.sort((a, b) => a[0] - b[0]);
  let html = '', pos = 0;
  spans.forEach(([s, e]) => { html += escH(t.slice(pos, s)) + '<mark>' + escH(t.slice(s, e)) + '</mark>'; pos = e; });
  html += escH(t.slice(pos));
  return { words, fillers: found, fillerTotal: spans.length, html };
}

// ---- audio: pausas y volumen a partir de los niveles medidos cada 50 ms
export function measure(levels) {
  const n = levels.length; if (!n) return { speech: 0, pauses: 0, longest: 0, vol: 0 };
  const sorted = levels.slice().sort((a, b) => a - b);
  const p80 = sorted[Math.floor(n * 0.8)] || 0;
  const thr = Math.max(0.012, p80 * 0.3);
  const voiced = levels.map((v) => v > thr);
  let a = 0, b = n - 1; while (a < n && !voiced[a]) a++; while (b > a && !voiced[b]) b--;
  if (a >= b) return { speech: 0, pauses: 0, longest: 0, vol: 0 };
  let run = 0, pauses = 0, longest = 0, sum = 0, cnt = 0;
  for (let i = a; i <= b; i++) {
    if (voiced[i]) { if (run * 0.05 >= 1) pauses++; longest = Math.max(longest, run * 0.05); run = 0; sum += levels[i]; cnt++; } else run++;
  }
  return { speech: (b - a + 1) * 0.05, pauses, longest: +longest.toFixed(1), vol: cnt ? sum / cnt : 0 };
}

// ---- grabación
export async function startRec(cb) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
  const AC = window.AudioContext || window.webkitAudioContext;
  const ac = new AC(); const src = ac.createMediaStreamSource(stream); const an = ac.createAnalyser(); an.fftSize = 1024; src.connect(an);
  const buf = new Float32Array(an.fftSize), levels = [], t0 = performance.now();
  const iv = setInterval(() => {
    an.getFloatTimeDomainData(buf); let s = 0; for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
    const r = Math.sqrt(s / buf.length); levels.push(r);
    if (cb.onTick) cb.onTick(r, (performance.now() - t0) / 1000);
  }, 50);
  const chunks = []; const mr = new MediaRecorder(stream);
  mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
  mr.start();
  let finalTxt = '', live = true, rec = null;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) {
    rec = new SR(); rec.lang = 'es-ES'; rec.continuous = true; rec.interimResults = true;
    rec.onresult = (e) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalTxt += (finalTxt ? ' ' : '') + r[0].transcript.trim(); else interim += r[0].transcript;
      }
      if (cb.onText) cb.onText((finalTxt + ' ' + interim).trim());
    };
    rec.onend = () => { if (live) { try { rec.start(); } catch (e) { /* ya activo */ } } };
    rec.onerror = () => { /* no-speech y similares: seguimos */ };
    try { rec.start(); } catch (e) { rec = null; }
  }
  return {
    stop: () => new Promise((resolve) => {
      live = false; clearInterval(iv);
      const dur = (performance.now() - t0) / 1000;
      try { if (rec) rec.stop(); } catch (e) { /* nada */ }
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop()); try { ac.close(); } catch (e) { /* nada */ }
        setTimeout(() => resolve({ dur, levels, text: finalTxt.trim(), sr: !!rec, url: URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' })) }), 500);
      };
      try { mr.stop(); } catch (e) { resolve({ dur, levels, text: finalTxt, sr: !!rec, url: '' }); }
    })
  };
}

// ---- resultado e indicaciones
// goal: { sec:[min,max], wpm:[min,max] }
export function evaluate(res, goal, typed) {
  const g = goal || {};
  const m = measure(res.levels);
  const text = (typed != null ? typed : res.text) || '';
  const a = analyzeText(text);
  const hasText = a.words > 0;
  const dur = m.speech > 1 ? m.speech : res.dur;
  const wpm = hasText && dur > 3 ? Math.round(a.words / dur * 60) : 0;
  const out = [];
  const add = (ok, t) => out.push({ ok, t });
  if (res.dur < 2 || m.speech < 1) { add(false, 'Casi no se oye nada. Acércate al micrófono, habla un poco más alto y prueba otra vez.'); return { m, a, wpm, dur: res.dur, out, text, hasText }; }
  if (g.sec) {
    const d = Math.round(res.dur);
    if (d < g.sec[0]) add('warn', `Has durado ${d} s y la meta es de ${g.sec[0]} a ${g.sec[1]} s. Añade una idea más o un ejemplo.`);
    else if (d > g.sec[1]) add('warn', `Has durado ${d} s y la meta es de ${g.sec[0]} a ${g.sec[1]} s. Recorta: quédate con lo más importante.`);
    else add(true, `Duración perfecta: ${d} s (meta ${g.sec[0]}–${g.sec[1]} s).`);
  }
  if (hasText) {
    const lo = (g.wpm || [110, 165])[0], hi = (g.wpm || [110, 165])[1];
    if (wpm < lo) add('warn', `Vas a ${wpm} palabras por minuto, algo despacio (ideal ${lo}–${hi}). Si es por pensar, vale; si es por nervios, respira y sigue.`);
    else if (wpm > hi) add('warn', `Vas a ${wpm} palabras por minuto, rápido (ideal ${lo}–${hi}). Haz una pausa corta tras cada idea.`);
    else add(true, `Buen ritmo: ${wpm} palabras por minuto.`);
    if (a.fillerTotal === 0) add(true, 'Sin muletillas detectadas. Ojo: el reconocimiento suele omitir los "eh" y "mm" muy cortos.');
    else {
      const list = Object.entries(a.fillers).map(([k, v]) => `"${k}" ×${v}`).join(', ');
      add(a.fillerTotal <= 2 ? 'warn' : false, `Muletillas: ${a.fillerTotal} (${list}). Sustitúyelas por una pausa de medio segundo.`);
    }
  } else add('warn', res.sr ? 'No he reconocido palabras, así que no puedo contar muletillas ni ritmo. Habla más claro o escribe lo que dijiste.' : 'Este navegador no transcribe la voz (usa Chrome o Edge para eso). Te mido igualmente pausas y volumen.');
  if (m.longest >= 2.5 || m.pauses > 3) add('warn', `Silencios largos: ${m.pauses} pausas de más de 1 s (la mayor, ${m.longest} s). Una pausa corta enfatiza; las largas hacen perder el hilo.`);
  else add(true, m.pauses ? `Pausas bien dosificadas (${m.pauses} de más de 1 s).` : 'Sin silencios largos: fluyes.');
  if (m.vol < 0.02) add('warn', 'Volumen bajo: proyecta más la voz, como si hablaras a alguien al otro lado de la mesa.');
  else if (m.vol > 0.25) add('warn', 'Volumen muy alto o muy pegado al micro. Aléjate un palmo.');
  else add(true, 'Volumen adecuado (es una medida aproximada).');
  return { m, a, wpm, dur: res.dur, out, text, hasText };
}

export function speak(text) {
  try {
    const u = new SpeechSynthesisUtterance(text); u.lang = 'es-ES'; u.rate = 1;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch (e) { /* sin voz sintética */ }
}
export const canSpeak = () => typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined';
