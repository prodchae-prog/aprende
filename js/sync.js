// Sincronización con tu cuenta de Google (v17): el progreso se guarda en TU Google Drive,
// en una carpeta oculta de la app (appDataFolder): no se ve entre tus archivos ni la puede leer nadie más.
// Sin internet la app sigue guardando en el dispositivo y sube los cambios cuando vuelve la conexión.
import * as store from './store.js';

const SCOPE = 'https://www.googleapis.com/auth/drive.appdata email';
const FILE = 'aprende-progreso.json';
const TKEY = 'aprende:gtoken';
const API = 'https://www.googleapis.com/drive/v3/files';
const UP = 'https://www.googleapis.com/upload/drive/v3/files';

let tokenClient = null;
let tok = null;        // { access, exp, email }
let fileId = null;
let timer = null;
let dirty = false;
let status = 'off';    // off (sin ID de cliente) | out (sin entrar) | expired | syncing | ok | error
let lastError = '';
let pending = null;    // promesa del popup de Google
const watchers = new Set();

export function onStatus(fn) { watchers.add(fn); return () => watchers.delete(fn); }
function setStatus(s, err) { status = s; lastError = err || ''; watchers.forEach((w) => w(status, lastError)); }
export function getStatus() { return { status, lastError, email: tok ? tok.email || '' : '' }; }

function loadTok() { try { tok = JSON.parse(localStorage.getItem(TKEY)) || null; } catch (e) { tok = null; } }
function saveTok() { try { tok ? localStorage.setItem(TKEY, JSON.stringify(tok)) : localStorage.removeItem(TKEY); } catch (e) { /* nada */ } }
const valid = () => tok && tok.access && Date.now() < tok.exp - 60000;

function loadGis() {
  if (window.google && google.accounts && google.accounts.oauth2) return Promise.resolve();
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
    s.onload = () => res(); s.onerror = () => rej(new Error('No se pudo cargar Google. ¿Hay internet?'));
    document.head.appendChild(s);
  });
}

export async function init() {
  const cid = store.settings().gClient;
  loadTok();
  if (!cid) { setStatus('off'); return; }
  loadGis().catch(() => {}); // se precarga para que la ventana de Google no la bloquee el navegador
  if (!tok) { setStatus('out'); return; }
  if (!valid()) { setStatus('expired'); return; }
  await pull();
}

// Abre la ventana de Google. Hay que llamarla desde un toque (botón), si no el navegador la bloquea.
export async function signIn(again) {
  const cid = store.settings().gClient;
  if (!cid) throw new Error('Falta el ID de cliente de Google (mira Ajustes o LEEME.md).');
  await loadGis();
  if (pending) return pending;
  pending = new Promise((resolve, reject) => {
    tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: cid, scope: SCOPE,
      callback: async (r) => {
        pending = null;
        if (r.error) { reject(new Error(r.error === 'access_denied' ? 'Has cancelado el permiso de Google.' : 'Google ha dado un error: ' + r.error)); return; }
        tok = { access: r.access_token, exp: Date.now() + (Number(r.expires_in) || 3600) * 1000, email: tok && tok.email };
        try {
          const u = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: 'Bearer ' + tok.access } });
          if (u.ok) tok.email = (await u.json()).email || tok.email;
        } catch (e) { /* sin correo, no pasa nada */ }
        saveTok();
        try { await pull(); resolve(); } catch (e) { reject(e); }
      },
      error_callback: (e) => { pending = null; reject(new Error(e && e.type === 'popup_closed' ? 'Has cerrado la ventana de Google.' : 'El navegador bloqueó la ventana de Google. Permite las ventanas emergentes y vuelve a pulsar.')); }
    });
    tokenClient.requestAccessToken({ prompt: again && tok && tok.email ? '' : 'select_account', login_hint: tok && tok.email ? tok.email : undefined });
  });
  return pending;
}

export async function signOut() {
  if (tok && tok.access && window.google && google.accounts && google.accounts.oauth2) {
    try { google.accounts.oauth2.revoke(tok.access, () => {}); } catch (e) { /* nada */ }
  }
  tok = null; fileId = null; saveTok();
  setStatus(store.settings().gClient ? 'out' : 'off');
}

async function api(url, opts) {
  if (!valid()) { setStatus('expired'); throw new Error('La sesión de Google ha caducado: pulsa «Reconectar».'); }
  const r = await fetch(url, Object.assign({}, opts, { headers: Object.assign({ Authorization: 'Bearer ' + tok.access }, (opts && opts.headers) || {}) }));
  if (r.status === 401) { tok.exp = 0; saveTok(); setStatus('expired'); throw new Error('La sesión de Google ha caducado: pulsa «Reconectar».'); }
  if (!r.ok) throw new Error('Google Drive: error ' + r.status);
  return r;
}

async function findFile() {
  if (fileId) return fileId;
  const q = encodeURIComponent("name='" + FILE + "'");
  const r = await api(API + '?spaces=appDataFolder&fields=files(id)&q=' + q);
  const j = await r.json();
  fileId = j.files && j.files[0] ? j.files[0].id : null;
  return fileId;
}

export async function pull() {
  if (!valid()) { setStatus(tok ? 'expired' : 'out'); return; }
  if (!navigator.onLine) { dirty = true; setStatus('error', 'Sin internet: se subirá al volver la conexión.'); return; }
  setStatus('syncing');
  try {
    const id = await findFile();
    const local = store.get();
    if (id) {
      const remote = await (await api(API + '/' + id + '?alt=media')).json();
      // se mezclan las dos copias: lo mejor de cada dispositivo se queda, no se borra nada
      const merged = store.mergeStates(local, remote);
      if (JSON.stringify(merged) !== JSON.stringify(local)) store.replace(merged, 'cloud');
      if (JSON.stringify(merged) !== JSON.stringify(remote)) await push(); else { dirty = false; setStatus('ok'); }
    } else {
      await push();
    }
  } catch (e) {
    if (status !== 'expired') setStatus('error', e.message);
  }
}

export async function push() {
  if (!valid()) { dirty = true; setStatus(tok ? 'expired' : 'out'); return; }
  if (!navigator.onLine) { dirty = true; setStatus('error', 'Sin internet: se subirá al volver la conexión.'); return; }
  setStatus('syncing');
  try {
    const body = JSON.stringify(store.get());
    const id = await findFile();
    if (id) {
      await api(UP + '/' + id + '?uploadType=media', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body });
    } else {
      const meta = { name: FILE, parents: ['appDataFolder'], mimeType: 'application/json' };
      const b = 'aprende' + Date.now();
      const multi = '--' + b + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + JSON.stringify(meta) +
        '\r\n--' + b + '\r\nContent-Type: application/json\r\n\r\n' + body + '\r\n--' + b + '--';
      const r = await api(UP + '?uploadType=multipart&fields=id', { method: 'POST', headers: { 'Content-Type': 'multipart/related; boundary=' + b }, body: multi });
      fileId = (await r.json()).id;
    }
    dirty = false; setStatus('ok');
  } catch (e) {
    dirty = true;
    if (status !== 'expired') setStatus('error', e.message);
  }
}

// Cada cambio local programa una subida
store.onChange((source) => {
  if (source === 'cloud' || !tok) return;
  dirty = true;
  clearTimeout(timer);
  timer = setTimeout(push, 2000);
});

window.addEventListener('online', () => { if (tok) pull(); });
document.addEventListener('visibilitychange', () => {
  if (!tok) return;
  if (document.visibilityState === 'visible') pull();
  else if (dirty && valid()) push();
});
