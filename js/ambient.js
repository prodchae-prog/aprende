// Sonido ambiente generado en el propio dispositivo (sin archivos): lluvia suave, murmullo de cafetería y
// alguna taza de vez en cuando. Hay que activarlo con un toque (los navegadores no dejan sonar solos).
let ctx = null, master = null, timers = [], on = false;

function noiseBuffer(c, sec) {
  const b = c.createBuffer(1, c.sampleRate * sec, c.sampleRate), d = b.getChannelData(0);
  let last = 0;
  for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }   // ruido marrón suave
  return b;
}
function noiseSrc(c, buf) { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; return s; }

export function isOn() { return on; }

export function start() {
  if (on) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  if (ctx.state === 'suspended') ctx.resume();
  master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
  master.gain.linearRampToValueAtTime(0.8, ctx.currentTime + 2.5);
  const buf = noiseBuffer(ctx, 4);
  // lluvia: ruido filtrado con un vaivén lento
  const rain = noiseSrc(ctx, buf), rh = ctx.createBiquadFilter(), rl = ctx.createBiquadFilter(), rg = ctx.createGain();
  rh.type = 'highpass'; rh.frequency.value = 900; rl.type = 'lowpass'; rl.frequency.value = 5200; rg.gain.value = 0.16;
  rain.connect(rh); rh.connect(rl); rl.connect(rg); rg.connect(master); rain.start();
  const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.12; lg.gain.value = 0.04; lfo.connect(lg); lg.connect(rg.gain); lfo.start();
  // murmullo grave de gente charlando
  const mur = noiseSrc(ctx, buf), mb = ctx.createBiquadFilter(), mg = ctx.createGain();
  mur.playbackRate.value = 0.7; mb.type = 'bandpass'; mb.frequency.value = 420; mb.Q.value = 0.8; mg.gain.value = 0.05;
  mur.connect(mb); mb.connect(mg); mg.connect(master); mur.start();
  const wob = () => { if (!ctx) return; mg.gain.linearRampToValueAtTime(0.025 + Math.random() * 0.06, ctx.currentTime + 1.5 + Math.random() * 2); mb.frequency.linearRampToValueAtTime(320 + Math.random() * 260, ctx.currentTime + 2); timers.push(setTimeout(wob, 2200 + Math.random() * 2500)); };
  wob();
  // taza o cucharilla muy de vez en cuando
  const clink = () => {
    if (!ctx) return;
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = 'sine'; o.frequency.value = 2100 + Math.random() * 900;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.035, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.6);
    timers.push(setTimeout(clink, 7000 + Math.random() * 9000));
  };
  timers.push(setTimeout(clink, 4000));
  on = true;
}

export function stop() {
  if (!on) return;
  on = false;
  timers.forEach(clearTimeout); timers = [];
  const c = ctx, m = master; ctx = null; master = null;
  try { m.gain.cancelScheduledValues(c.currentTime); m.gain.linearRampToValueAtTime(0, c.currentTime + 0.6); } catch (e) { /* nada */ }
  setTimeout(() => { try { c.close(); } catch (e) { /* nada */ } }, 800);
}
