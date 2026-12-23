importScripts('shared.js', 'i18n/es.js', 'i18n/en.js', 'i18n/i18n.js');

// Archivos que necesita content.js, en orden (también se usan al inyectarlo en pestañas abiertas).
const CONTENT_FILES = ['i18n/es.js', 'i18n/en.js', 'i18n/i18n.js', 'content.js'];

const MAX_CHARS = 20000;
const CONTEXT_WINDOW_MS = 15000; // un clic derecho cuenta como pista durante 15 s
const UNFOCUSED_CTX_MS = 5000; // con el navegador sin foco, solo cuenta si fue hace menos de 5 s
const FOCUS_RETURN_MS = 500; // margen para que el navegador recupere el foco tras una captura
const NO_SOURCE = { url: '', title: '', favicon: '' };

let queue = Promise.resolve();
const enqueue = (fn) => {
  queue = queue.then(fn).catch((e) => console.warn('DXZ Clipboard:', e));
};

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg) return;
  if (msg.type === 'get-settings') {
    Promise.all([
      chrome.storage.local.get(['captureImages', 'imageMode', 'captureOff']),
      // Última firma del portapapeles ya vista por el vigilante: así, si el documento oculto
      // se recarga (p. ej. al volver del modo reposo), no vuelve a guardar lo que ya había.
      chrome.storage.session.get('lastClipSig').catch(() => ({}))
    ]).then(([d, s]) =>
      sendResponse({
        captureImages: d.captureImages !== false,
        imageMode: normalizeImageMode(d.imageMode),
        captureOff: d.captureOff === true,
        lastClipSig: typeof s.lastClipSig === 'string' ? s.lastClipSig : null
      })
    );
    return true; // respuesta asíncrona
  }
  if (msg.type === 'clip-sig') {
    if (msg.sig === null) chrome.storage.session.remove('lastClipSig').catch(() => {});
    else if (typeof msg.sig === 'string') chrome.storage.session.set({ lastClipSig: msg.sig }).catch(() => {});
    return;
  }
  if (msg.type === 'pw-block') {
    try {
      chrome.storage.session.set({ pwBlock: { text: msg.text, time: Date.now() } }).catch(() => {});
    } catch (_) {}
  } else if (msg.type === 'retain') {
    enqueue(applyRetention);
  } else if (msg.type === 'previews') {
    backfillPreviews();
  } else if (msg.type === 'clip' && sender.tab) {
    enqueue(() => saveFromPage(msg, sender.tab));
  } else if (msg.type === 'ctx' && sender.tab) {
    rememberContext(sender.tab);
  } else if (msg.type === 'clipboard-poll') {
    enqueue(() => saveFromClipboard(msg.text, msg.fromPopup, msg.since));
  } else if (msg.type === 'bump-item') {
    enqueue(() => bumpItem(msg));
  } else if (msg.type === 'clipboard-image') {
    enqueue(() => saveImage(msg));
  } else if (msg.type === 'undo-clear' && sender.tab) {
    enqueue(undoClearHistory);
  } else if (msg.type === 'toggle-power') {
    // Mismo camino para el botón del popup y para el atajo de teclado.
    enqueue(togglePower);
  }
});

// Con la detección fuera del navegador activa, el vigilante ya guarda lo que copias.
// Entonces el popup no debe crear elementos nuevos con lo que haya en el portapapeles
// (podría ser algo copiado hace tiempo), solo completar el origen de los ya guardados.
// Con la detección desactivada, el popup solo crea si el vigilante vio ese mismo contenido
// con el navegador enfocado (ver lastClipSeen); así no se cuela lo copiado fuera.
async function popupMayCreate(fromPopup) {
  if (!fromPopup) return true;
  const { watchClipboard = true } = await chrome.storage.local.get('watchClipboard');
  return !watchClipboard;
}

// "Detectar fuera del navegador" desactivado: el vigilante sigue activo, pero solo se aceptan
// copias hechas dentro del navegador; las capturas de pantalla no se detectan.
async function watchEnabled() {
  const { watchClipboard = true } = await chrome.storage.local.get('watchClipboard');
  return watchClipboard !== false;
}

async function browserFocused() {
  try {
    return (await chrome.windows.getLastFocused()).focused === true;
  } catch (_) {
    return false;
  }
}

async function readFocusGain() {
  try {
    const { lastFocusGain } = await chrome.storage.session.get('lastFocusGain');
    return lastFocusGain && typeof lastFocusGain.time === 'number' ? lastFocusGain : null;
  } catch (_) {
    return null;
  }
}

// Espera hasta ms a que el navegador recupere el foco (retorno automático tras una captura).
async function waitForFocusGain(baseline, ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    await new Promise((r) => setTimeout(r, 40));
    const gain = await readFocusGain();
    if (gain && gain.time > baseline) return gain;
  }
  return null;
}

// ¿El portapapeles cambió con el navegador enfocado durante todo el intervalo desde la lectura
// anterior del vigilante? Si acaba de recuperar el foco, pudo cambiar en otra aplicación.
async function copySeenInBrowser(since) {
  try {
    if (!(await browserFocused())) return false;
    if (typeof since === 'number') {
      const gain = await readFocusGain();
      if (gain && gain.time >= since) return false;
    }
    return true;
  } catch (_) {
    return false;
  }
}

// "Limpiar enlaces": quita los parámetros de seguimiento de un enlace antes de guardarlo.
// Con announce, además se pide al vigilante que deje el enlace limpio en el portapapeles
// (así lo que pegues después también es el enlace limpio).
// "Reparar embeds" (X, TikTok e Instagram) va después de la limpieza, así nada la deshace;
// las dos opciones son independientes (cada una actúa solo si está activada).
async function applyCleanLinks(text, announce = false) {
  const {
    cleanLinks = false,
    convertXLinks = false,
    repairEmbedsX,
    repairEmbedsTikTok,
    repairEmbedsInstagram
  } = await chrome.storage.local.get([
    'cleanLinks',
    'convertXLinks',
    'repairEmbedsX',
    'repairEmbedsTikTok',
    'repairEmbedsInstagram'
  ]);
  let cleaned = text;
  if (cleanLinks === true) cleaned = cleanUrl(cleaned);
  // Compatibilidad: si aún no existen las claves nuevas, se respeta la antigua de X.
  cleaned = repairEmbedUrl(cleaned, {
    x: repairEmbedsX === undefined ? convertXLinks === true : repairEmbedsX === true,
    tiktok: repairEmbedsTikTok === true,
    instagram: repairEmbedsInstagram === true
  });
  if (announce && cleaned !== text) {
    // expect: solo se reescribe si el portapapeles sigue teniendo lo que se copió (si otra cosa
    // lo cambió, por ejemplo a fxtwitter, no se pisa).
    chrome.runtime.sendMessage({ type: 'write-clipboard', text: cleaned, expect: text }).catch(() => {});
  }
  return cleaned;
}

// Con "Detectar campos de contraseñas" desactivado, el script de la página avisa de lo copiado
// de un campo de contraseña y aquí se descarta si el vigilante lo detecta en el portapapeles.
const PW_BLOCK_MS = 15000;

async function blockedAsPassword(text) {
  try {
    const { capturePasswords = false } = await chrome.storage.local.get('capturePasswords');
    if (capturePasswords) return false;
    const { pwBlock } = await chrome.storage.session.get('pwBlock');
    return !!pwBlock && pwBlock.text === text && Date.now() - pwBlock.time <= PW_BLOCK_MS;
  } catch (_) {
    return false;
  }
}

async function isPaused() {
  const { paused = false, captureOff = false } = await chrome.storage.local.get(['paused', 'captureOff']);
  return paused || captureOff;
}

// Botón de encendido: apagada no se captura nada ni se ejecutan tareas automáticas.
async function isOff() {
  const { captureOff = false } = await chrome.storage.local.get('captureOff');
  return captureOff === true;
}

async function retentionSettings() {
  const { storageLimitMB = 0, autoDeleteDays = 0 } = await chrome.storage.local.get([
    'storageLimitMB',
    'autoDeleteDays'
  ]);
  return { limitMB: Number(storageLimitMB) || 0, days: Number(autoDeleteDays) || 0 };
}

// Borra lo que ya supera el límite de almacenamiento o la antigüedad elegida.
async function applyRetention() {
  if (await isOff()) return; // apagada: no se borra nada automáticamente
  const { limitMB, days } = await retentionSettings();
  if (!limitMB && !days) return;
  const items = migrateItems((await chrome.storage.local.get('items')).items);
  const kept = retainItems(items, limitMB, days);
  if (kept.length !== items.length) await chrome.storage.local.set({ items: kept });
}

// Sitios excluidos: no se guarda nada copiado en ellos.
async function excludedSites() {
  const { excludedSites: list = [] } = await chrome.storage.local.get('excludedSites');
  return list;
}

function isExcludedUrl(url, list) {
  if (!url || !list.length) return false;
  try {
    const h = new URL(url).hostname.toLowerCase().replace(/^www\./, '');
    return list.some((d) => h === d || h.endsWith('.' + d));
  } catch (_) {
    return false;
  }
}

// Dos elementos son el mismo si tienen el mismo hash de imagen o el mismo texto.
// Los textos se comparan sin tener en cuenta espacios ni saltos de línea de más: lo que lee la página
// (selección) y lo que hay en el portapapeles pueden diferir en ellos y se guardaría dos veces.
const normText = (t) => String(t || '').replace(/\s+/g, ' ').trim();
const sameText = (a, b) => a === b || normText(a) === normText(b);
const same = (a, b) => (a.hash || b.hash ? a.hash === b.hash : sameText(a.text, b.text));

// Clave aproximada para reconocer la misma copia cuando la página y el portapapeles solo
// difieren en formato (guiones de lista, markdown, espacios, signos...). Se usa únicamente para
// conciliar una copia recién detectada por ambas vías, no para comparar todo el historial.
const looseCopy = (t) =>
  String(t || '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[\u200B-\u200D\uFEFF\u2060\u00AD]/g, '')
    .replace(/[\p{P}\p{Z}\s`~|<>+=^*_#\\]+/gu, '');

// Últimas copias detectadas por el script de la página: si el vigilante lee el portapapeles
// justo después con la misma copia algo reformateada, se actualiza la ya guardada.
const RECENT_PAGE_COPY_MS = 3000;
const recentPageCopies = [];

function rememberPageCopy(id, rawText) {
  const now = Date.now();
  while (recentPageCopies.length && now - recentPageCopies[0].time > RECENT_PAGE_COPY_MS) recentPageCopies.shift();
  recentPageCopies.push({ id, raw: String(rawText || ''), time: now });
  if (recentPageCopies.length > 8) recentPageCopies.shift();
}

function findRecentPageCopy(rawText) {
  const key = looseCopy(rawText);
  if (!key) return null;
  const now = Date.now();
  for (let i = recentPageCopies.length - 1; i >= 0; i--) {
    const rec = recentPageCopies[i];
    if (now - rec.time > RECENT_PAGE_COPY_MS) continue;
    if (looseCopy(rec.raw) === key) return rec;
  }
  return null;
}

const blobToDataUrl = (blob) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });

// Imagen como data URL para la notificación (el script de la página no puede pedirla por su cuenta).
async function dataUrlOf(src, maxBytes = 600000) {
  if (!src) return '';
  if (/^data:/i.test(src)) return src.length <= maxBytes * 1.4 ? src : '';
  try {
    const res = await fetchTimeout(src, { referrerPolicy: 'no-referrer' });
    if (!res.ok) return '';
    let blob = await res.blob();
    // El servicio de favicons de la extensión responde sin tipo: se trata como PNG.
    if (!blob.type) blob = new Blob([blob], { type: 'image/png' });
    return blob.size <= maxBytes && /^image\//.test(blob.type) ? await blobToDataUrl(blob) : '';
  } catch (_) {
    return '';
  }
}

// Mismo icono que ve el popup en la tarjeta (servicio de favicons del navegador).
const noticeFavicon = (pageUrl) =>
  pageUrl ? dataUrlOf(chrome.runtime.getURL('/_favicon/') + '?pageUrl=' + encodeURIComponent(pageUrl) + '&size=32', 60000) : '';

// Idioma activo de la extensión (guardado en Ajustes o, si no hay, el del navegador).
async function currentLanguage() {
  try {
    const { language } = await chrome.storage.local.get('language');
    return DXZ_I18N.normalize(language) || DXZ_I18N.detectBrowserLanguage();
  } catch (_) {
    return DXZ_I18N.detectBrowserLanguage();
  }
}

// Lo que se enseña en la notificación: la tarjeta del elemento (origen, icono, contenido y vista previa).
async function noticeData(entry) {
  const text = String(entry.text || '');
  const link = singleUrl(text);
  const msg = {
    type: 'copy-notice',
    url: entry.url || '',
    title: entry.title || '',
    host: (() => { try { return new URL(entry.url).hostname.replace(/^www\./, ''); } catch (_) { return ''; } })(),
    text: entry.imageId ? '' : text.slice(0, 300),
    isLink: !!link,
    note: entry.note || '',
    favorite: !!entry.favorite,
    tags: (entry.tags || []).map((t) => ({ name: t.name, color: t.color })),
    fav: '',
    linkIcon: '',
    thumb: '',
    shot: '',
    dim: ''
  };
  msg.fav = (await noticeFavicon(entry.url)) || (await dataUrlOf(entry.favicon, 60000));
  if (link) msg.linkIcon = await noticeFavicon(link.href);
  if (entry.imageId) {
    try {
      const rec = await getImage(entry.imageId);
      if (rec) msg.shot = await blobToDataUrl(rec.thumb);
    } catch (_) {}
    msg.dim = `${entry.width} × ${entry.height}`;
  } else if (link) {
    // Solo los enlaces llevan vista previa (los elementos antiguos de texto pueden conservar una).
    msg.thumb = await dataUrlOf(entry.image);
  }
  return msg;
}

// "Notificaciones": muestra en la pestaña activa lo que se acaba de copiar (esquina superior izquierda).
// No se muestra al copiar desde el propio historial (el popup deja una marca) ni con contenido sensible.
let lastNotice = { key: null, time: 0 };
async function notifyCopied(entry) {
  const { notifyCopy = true } = await chrome.storage.local.get('notifyCopy'); // activado por defecto
  if (notifyCopy === false || entry.sensitive) return;
  const { popupCopy } = await chrome.storage.session.get('popupCopy');
  if (popupCopy && popupCopy.key === (entry.hash || entry.text) && Date.now() - popupCopy.time < 10000) return;
  const tab = await activeTab();
  if (!tab || !tab.id) return;
  // Una misma copia puede llegar por dos vías (la página y el vigilante del portapapeles): se avisa una sola vez.
  const key = entry.hash || entry.text;
  if (lastNotice.key === key && Date.now() - lastNotice.time < 4000) return;
  lastNotice = { key, time: Date.now() };
  const msg = await noticeData(entry);
  msg.lang = await currentLanguage();
  try {
    await chrome.tabs.sendMessage(tab.id, msg, { frameId: 0 });
  } catch (_) {
    // La pestaña se abrió antes de instalar o actualizar la extensión: se inyecta el script y se reintenta.
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: CONTENT_FILES });
    await chrome.tabs.sendMessage(tab.id, msg, { frameId: 0 });
  }
}

// Guarda (o sube al principio) una entrada, sin duplicados.
async function insert(entry) {
  const stored = await chrome.storage.local.get('items');
  const items = migrateItems(stored.items);
  const previous = items.find((i) => same(i, entry));
  entry.favorite = previous ? !!previous.favorite : false;
  if (!entry.image && previous) entry.image = previous.image;
  // Si ya se obtuvo la imagen real del enlace, no se pisa con la de la página donde se copió.
  if (previous && previous.linkImage && previous.image) {
    entry.image = previous.image;
    entry.linkImage = true;
  }
  // Spotify y TikTok: solo vale la imagen del propio enlace; la de la página donde se copió no es la suya.
  if (!entry.imageId && !entry.linkImage && OWN_IMAGE_KINDS.has(previewKind(singleUrl(entry.text)))) entry.image = '';
  // La vista previa de la página (og:image) solo tiene sentido si lo copiado es un enlace:
  // al copiar texto suelto no se guarda ni se muestra la foto de la página donde se copió.
  if (!entry.imageId && !singleUrl(entry.text)) {
    entry.image = '';
    entry.linkImage = false;
  }
  // Al volver a copiar algo ya guardado se conservan su nota, sus etiquetas, si está fijado y si es sensible.
  if (previous && previous.pinned) entry.pinned = true;
  if (previous && previous.sensitive) entry.sensitive = true;
  if (previous && previous.note && !entry.note) entry.note = previous.note;
  if (previous && previous.tags && previous.tags.length && !entry.tags) entry.tags = previous.tags;

  let next = [entry, ...items.filter((i) => !same(i, entry))];
  const { limitMB, days } = await retentionSettings();
  next = retainItems(next, limitMB, days);
  await chrome.storage.local.set({ items: next });
  notifyCopied(entry).catch(() => {});
  // Enlaces de YouTube, X, TikTok, Instagram, Reddit o Spotify: se busca su imagen real (sin bloquear).
  if (!entry.imageId && !entry.linkImage) attachLinkPreview(entry);
}

// ---------- imagen real de los enlaces ----------
// Amplía la vista previa que ya existía (item.image): para enlaces de YouTube, X, TikTok,
// Instagram y Reddit se busca la imagen del propio enlace en vez de la de la página donde se copió.
// Si no se consigue, se deja lo que hubiera. linkImage = true marca que ya es la imagen real.

const PREVIEW_TIMEOUT_MS = 8000;
const PREVIEW_RETRY_MS = 10 * 60 * 1000; // tras un fallo, no se reintenta el mismo enlace en 10 min
const previewBusy = new Set();
let backfilling = false;

function singleUrl(text) {
  const t = String(text || '').trim();
  if (!/^https?:\/\/\S+$/i.test(t)) return null;
  try {
    return new URL(t);
  } catch (_) {
    return null;
  }
}

// Plataformas donde solo vale la imagen del propio enlace: la de la página donde se copió no se usa,
// y si no hay imagen real no se muestra ninguna (así no queda una imagen genérica).
const OWN_IMAGE_KINDS = new Set(['spotify', 'tiktok']);

function previewKind(u) {
  if (!u) return '';
  const h = u.hostname.toLowerCase().replace(/^www\./, '');
  const is = (d) => h === d || h.endsWith('.' + d);
  if (is('youtube.com') || h === 'youtu.be' || is('youtube-nocookie.com')) return 'youtube';
  if (X_HOSTS.some((d) => is(d))) return 'x'; // X y fxtwitter, fixupx, vxtwitter... (lista en shared.js)
  if (TIKTOK_HOSTS.some((d) => is(d))) return 'tiktok'; // TikTok y tiktokfix
  if (INSTAGRAM_HOSTS.some((d) => is(d)) || h === 'instagr.am') return 'instagram'; // Instagram y oginstagram
  if (is('reddit.com') || h === 'redd.it' || h === 'i.redd.it') return 'reddit';
  if (h === 'open.spotify.com' && spotifyRef(u)) return 'spotify'; // canciones, playlists y álbumes
  return '';
}

// Spotify: enlaces a una canción, a una playlist o a un álbum (con o sin /intl-xx/, /embed/ o ?si=...).
function spotifyRef(u) {
  const m = u.pathname.match(/^\/(?:intl-[a-z-]+\/)?(?:embed\/)?(track|playlist|album)\/([A-Za-z0-9]{10,})/);
  return m ? { type: m[1], id: m[2] } : null;
}

async function fetchTimeout(url, opts = {}) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), PREVIEW_TIMEOUT_MS);
  try {
    return await fetch(url, { ...opts, signal: ctl.signal, credentials: 'omit', cache: 'no-store' });
  } finally {
    clearTimeout(timer);
  }
}

const decodeHtml = (s) =>
  String(s || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0*39;|&#x27;/g, "'");
const httpsOnly = (s) => (/^https:\/\//i.test(s || '') ? s : '');

// YouTube: la miniatura se construye con el id del vídeo, sin descargar nada.
function youtubeImage(u) {
  let id = '';
  if (u.hostname.toLowerCase() === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
  else if (u.pathname === '/watch') id = u.searchParams.get('v') || '';
  else id = (u.pathname.match(/^\/(?:shorts|embed|live|v)\/([\w-]{11})/) || [])[1] || '';
  return /^[\w-]{11}$/.test(id) ? `https://i.ytimg.com/vi/${id}/mqdefault.jpg` : '';
}

// X: foto adjunta (o portada del vídeo) usando la API pública de FxTwitter, que es la misma que
// da servicio a fxtwitter.com, fixupx.com, vxtwitter.com... (el antiguo syndication de X da 403).
async function xApiStatus(id, path) {
  const res = await fetchTimeout(`https://api.fxtwitter.com${path}`, { headers: { Accept: 'application/json' } });
  if (!res.ok) return null;
  const data = await res.json();
  return (data && (data.status || data.tweet)) || null;
}

async function xImage(u) {
  const id = (u.pathname.match(/\/status(?:es)?\/(\d{5,25})/) || [])[1];
  if (!id) return '';
  let status = null;
  try {
    status = await xApiStatus(id, `/2/status/${id}`);
  } catch (_) {}
  if (!status) {
    try {
      status = await xApiStatus(id, `/status/${id}`);
    } catch (_) {}
  }
  if (!status) return '';
  const media = status.media || {};
  const photos = Array.isArray(media.photos) ? media.photos : [];
  const videos = Array.isArray(media.videos) ? media.videos : [];
  const all = Array.isArray(media.all) ? media.all : [];
  const first =
    photos[0] ||
    videos[0] ||
    (media.external && media.external.thumbnail_url ? media.external : null) ||
    all.find((m) => m && (m.thumbnail_url || m.url));
  const img = httpsOnly(first && (first.thumbnail_url || first.url));
  if (!img) return '';
  const base = img.split('?')[0];
  const m = base.match(/^(https:\/\/pbs\.twimg\.com\/media\/[\w-]+)\.(?:jpg|jpeg|png|webp)$/i);
  return m ? `${m[1]}?format=jpg&name=small` : img;
}

// TikTok: imagen de un vídeo (su portada) o de una publicación de fotos (su primera imagen).
//  1) Enlaces cortos (vm./vt.tiktok.com, tiktok.com/t/...) y formatos sin usuario (/v/ID.html): se sigue la
//     redirección hasta la publicación. Se consulta siempre el enlace canónico, sin parámetros.
//  2) Se prueban estas fuentes en orden y gana la primera que da imagen. La ruta del enlace (/video/ o /photo/)
//     no se usa para decidir: TikTok sirve las dos indistintamente, así que decide lo que trae cada fuente.
//       a) oEmbed oficial: ya casi nunca trae imagen (solo datos del reproductor), pero es barato.
//       b) Página de inserción /embed/v2/ID: pública, la sirve a peticiones anónimas y trae tanto la portada de
//          los vídeos como las diapositivas de las fotos (imagePostInfo.displayImages).
//       c) Página de la publicación: datos incrustados (__UNIVERSAL_DATA_FOR_REHYDRATION__). TikTok la protege
//          más, pero es la que dice con claridad si la publicación no existe.
// Devuelve la lista de direcciones candidatas (la mejor primero; un mismo dato suele traer varios formatos).
// [] = no hay imagen (la publicación no existe, es privada o no trae). Un fallo temporal (red, 429, 5xx, páginas
// sin datos por bloqueo...) lanza error, para no confundirlo con la ausencia real de imagen.
const TIKTOK_POST = /^\/@([^/]+)\/(video|photo)\/(\d{6,25})/;
const TIKTOK_IMAGE_OPTS = { strict: true, accept: 'image/webp,image/jpeg,image/png,image/*;q=0.8,*/*;q=0.5' };
const TIKTOK_MAX_CANDIDATES = 4;

function tiktokPostRef(u) {
  const m = u.pathname.match(TIKTOK_POST);
  return m ? { user: m[1], type: m[2], id: m[3], canonical: `https://www.tiktok.com/@${m[1]}/${m[2]}/${m[3]}` } : null;
}

async function tiktokResolve(u) {
  const direct = tiktokPostRef(u);
  if (direct) return direct;
  const res = await fetchTimeout(u.href); // sigue las redirecciones
  try {
    if (res.body) res.body.cancel();
  } catch (_) {}
  if (res.status === 404 || res.status === 410) return null;
  if (res.status === 429 || res.status >= 500) throw new Error('TikTok ' + res.status);
  try {
    return tiktokPostRef(new URL(res.url));
  } catch (_) {
    return null; // no acabó en una publicación (por ejemplo, una página de inicio de sesión)
  }
}

// Direcciones https de una lista (sin repetir).
const tiktokUrls = (list) => (Array.isArray(list) ? [...new Set(list.map(httpsOnly).filter(Boolean))] : []);

// Busca la primera lista de direcciones («urlList») dentro de un dato de imagen, sea cual sea su anidación.
function tiktokFirstUrlList(node, depth = 0) {
  if (!node || typeof node !== 'object' || depth > 4) return [];
  if (Array.isArray(node.urlList)) {
    const urls = tiktokUrls(node.urlList);
    if (urls.length) return urls;
  }
  for (const v of Object.values(node)) {
    const urls = tiktokFirstUrlList(v, depth + 1);
    if (urls.length) return urls;
  }
  return [];
}

// Imágenes de una publicación a partir de sus datos (la misma forma sirve para la página y para la inserción):
// la primera foto si es de fotos; si no, la portada del vídeo (nunca la animada).
function tiktokItemImages({ photos, covers }) {
  const first = Array.isArray(photos) && photos.length ? tiktokFirstUrlList(photos[0]) : [];
  return [...new Set([...first, ...covers])].slice(0, TIKTOK_MAX_CANDIDATES);
}

function scriptJson(html, id) {
  const m = html.match(new RegExp(`<script\\b[^>]*\\bid=["']${id}["'][^>]*>([\\s\\S]*?)<\\/script>`, 'i'));
  if (!m) return null;
  try {
    return JSON.parse(m[1]);
  } catch (_) {
    return null;
  }
}

// Página de la publicación. Devuelve { state, images }: 'image' (hay), 'none' (TikTok dice que no hay
// publicación o que no trae imagen) o 'unknown' (la página no trae datos utilizables: bloqueo, formato nuevo...).
function tiktokPageImage(html, id) {
  const data = scriptJson(html, '__UNIVERSAL_DATA_FOR_REHYDRATION__');
  const scope = data && data.__DEFAULT_SCOPE__;
  if (!scope || typeof scope !== 'object') return { state: 'unknown', images: [] };
  // TikTok renombra estas claves de vez en cuando: si la habitual no está, se busca por la forma de los datos.
  const detail =
    scope['webapp.video-detail'] || Object.values(scope).find((v) => v && v.itemInfo && v.itemInfo.itemStruct);
  if (!detail) return { state: 'unknown', images: [] };
  if (detail.statusCode && detail.statusCode !== 0) return { state: 'none', images: [] }; // p. ej. 10204: borrada
  const item = detail.itemInfo && detail.itemInfo.itemStruct;
  if (!item || String(item.id) !== String(id)) return { state: 'unknown', images: [] };

  const video = item.video || {};
  const photos = item.imagePost && item.imagePost.images;
  const covers = [
    ...(item.imagePost && item.imagePost.cover ? tiktokFirstUrlList(item.imagePost.cover) : []),
    ...tiktokUrls([video.cover, video.originCover]) // dynamicCover es animada: no
  ];
  const images = tiktokItemImages({ photos, covers });
  return images.length ? { state: 'image', images, image: images[0] } : { state: 'none', images: [] };
}

// Página de inserción: <script id="__FRONTITY_CONNECT_STATE__"> con un «videoData» que, según el caso, trae las
// diapositivas (imagePostInfo.displayImages) o la portada (itemInfos.covers...).
function tiktokEmbedImage(html, id) {
  const data = scriptJson(html, '__FRONTITY_CONNECT_STATE__');
  if (!data) return { state: 'unknown', images: [] };
  const find = (node, depth = 0) => {
    if (!node || typeof node !== 'object' || depth > 8) return null;
    if (node.videoData && typeof node.videoData === 'object') return node.videoData;
    for (const v of Object.values(node)) {
      const found = find(v, depth + 1);
      if (found) return found;
    }
    return null;
  };
  const vd = find(data);
  if (!vd) return { state: 'unknown', images: [] };
  const info = vd.itemInfos || {};
  if (info.id && String(info.id) !== String(id)) return { state: 'unknown', images: [] };
  const photos = vd.imagePostInfo && vd.imagePostInfo.displayImages;
  const covers = [...tiktokUrls(info.covers), ...tiktokUrls([info.coverUrl, info.cover])];
  const images = tiktokItemImages({ photos, covers });
  return images.length ? { state: 'image', images, image: images[0] } : { state: 'none', images: [] };
}

async function tiktokFetchPage(url, label) {
  const res = await fetchTimeout(url, { headers: { Accept: 'text/html,application/xhtml+xml' } });
  if (res.status === 404 || res.status === 410) return null; // la fuente no tiene la publicación
  if (!res.ok) throw new Error(`TikTok ${label} ${res.status}`);
  return res.text();
}

async function tiktokImages(u) {
  const ref = await tiktokResolve(u);
  if (!ref) return [];

  const sources = [
    // a) oEmbed: cualquier fallo suyo no concluye nada
    async () => {
      const res = await fetchTimeout('https://www.tiktok.com/oembed?url=' + encodeURIComponent(ref.canonical));
      if (!res.ok) return { state: 'unknown', images: [] };
      const thumb = httpsOnly((await res.json()).thumbnail_url);
      return thumb ? { state: 'image', images: [thumb] } : { state: 'unknown', images: [] };
    },
    // b) página de inserción
    async () => {
      const html = await tiktokFetchPage(`https://www.tiktok.com/embed/v2/${ref.id}`, 'inserción');
      return html ? tiktokEmbedImage(html, ref.id) : { state: 'unknown', images: [] };
    },
    // c) página de la publicación
    async () => {
      const html = await tiktokFetchPage(ref.canonical, 'página');
      return html === null ? { state: 'none', images: [] } : tiktokPageImage(html, ref.id);
    }
  ];

  // Registro de diagnóstico (nivel «Verbose» de la consola del service worker): qué dijo cada fuente.
  const names = ['oEmbed', 'inserción', 'página'];
  let none = false;
  for (let i = 0; i < sources.length; i++) {
    let r;
    try {
      r = await sources[i]();
    } catch (e) {
      console.debug?.('[DXZ TikTok]', ref.id, names[i], 'fallo temporal:', e.message);
      continue; // fallo temporal de esta fuente: se prueba la siguiente
    }
    console.debug?.('[DXZ TikTok]', ref.id, names[i], r.state, r.images.length + ' imágenes');
    if (r.images.length) return r.images;
    if (r.state === 'none') none = true;
  }
  if (none) return []; // alguna fuente dice con claridad que no hay imagen
  throw new Error('TikTok: ninguna fuente dio datos'); // no se pudo concluir: temporal
}

// Instagram: imagen de la publicación o portada del Reel, desde su página de inserción
// (y, si no sirve, desde las etiquetas og:image de la propia página).
async function instagramImage(u) {
  const m = u.pathname.match(/^\/(?:[\w.]+\/)?(p|reel|tv)\/([\w-]+)/);
  if (!m) return '';
  const base = `https://www.instagram.com/${m[1]}/${m[2]}/`;
  try {
    const html = await (await fetchTimeout(base + 'embed/')).text();
    for (const tag of html.match(/<img\b[^>]*>/gi) || []) {
      if (!/EmbeddedMediaImage/.test(tag)) continue;
      const src = (tag.match(/\bsrc="([^"]+)"/i) || [])[1];
      if (src) return httpsOnly(decodeHtml(src));
    }
  } catch (_) {}
  try {
    const html = await (await fetchTimeout(base)).text();
    for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
      if (!/(?:property|name)=["'](?:og|twitter):image["']/i.test(tag)) continue;
      const src = (tag.match(/\bcontent=["']([^"']+)["']/i) || [])[1];
      if (src) return httpsOnly(decodeHtml(src));
    }
  } catch (_) {}
  return '';
}

// Reddit: imagen de la publicación (vista previa, galería o enlace directo a imagen).
function redditPostImage(p) {
  const prev = p.preview && p.preview.images && p.preview.images[0];
  if (prev) {
    const r = (prev.resolutions || []).find((x) => x.width >= 320) || prev.source;
    if (r && r.url) return r.url;
  }
  if (p.is_gallery && p.gallery_data && p.media_metadata) {
    const first = (p.gallery_data.items || [])[0];
    const meta = first && p.media_metadata[first.media_id];
    if (meta && meta.p && meta.p.length) return (meta.p.find((x) => x.x >= 320) || meta.p[meta.p.length - 1]).u;
  }
  if (/^https:\/\/i\.redd\.it\//.test(p.url_overridden_by_dest || '')) return p.url_overridden_by_dest;
  if (/^https:\/\//.test(p.thumbnail || '')) return p.thumbnail;
  return '';
}

async function redditImage(u) {
  const h = u.hostname.toLowerCase();
  if (h === 'i.redd.it') return u.href;
  let id = (u.pathname.match(/\/comments\/([a-z0-9]+)/i) || [])[1];
  if (!id && h === 'redd.it') id = (u.pathname.slice(1).split('/')[0].match(/^[a-z0-9]+$/i) || [])[0];
  if (!id) {
    // Enlace compartido (/r/sub/s/xxxx): se sigue la redirección hasta la publicación.
    const res = await fetchTimeout(u.href);
    try {
      if (res.body) res.body.cancel();
    } catch (_) {}
    id = (new URL(res.url).pathname.match(/\/comments\/([a-z0-9]+)/i) || [])[1];
  }
  if (!id) return '';
  const res = await fetchTimeout(`https://www.reddit.com/comments/${id}.json?raw_json=1&limit=1`);
  if (!res.ok) return '';
  const data = await res.json();
  const post = data && data[0] && data[0].data && data[0].data.children && data[0].data.children[0] && data[0].data.children[0].data;
  if (!post) return '';
  return httpsOnly(redditPostImage((post.crosspost_parent_list && post.crosspost_parent_list[0]) || post));
}

// Las imágenes de TikTok e Instagram caducan: se guardan reducidas dentro del propio elemento.
// opts.accept: formatos que se piden al servidor de imágenes.
// opts.strict: un fallo temporal (red, error 5xx...) lanza error en vez de darse por «sin imagen»,
// y una imagen que no se puede decodificar se da por «sin imagen utilizable».
async function toSmallDataUrl(src, opts = {}) {
  const res = await fetchTimeout(src, opts.accept ? { headers: { Accept: opts.accept } } : {});
  if (!res.ok) {
    if (opts.strict && res.status !== 404 && res.status !== 410) throw new Error('Imagen ' + res.status);
    return '';
  }
  let bmp;
  try {
    bmp = await createImageBitmap(await res.blob());
  } catch (e) {
    if (opts.strict) return '';
    throw e;
  }
  const scale = Math.min(1, 220 / bmp.width);
  const w = Math.max(1, Math.round(bmp.width * scale));
  const h = Math.max(1, Math.round(bmp.height * scale));
  const canvas = new OffscreenCanvas(w, h);
  canvas.getContext('2d').drawImage(bmp, 0, 0, w, h);
  bmp.close();
  let out = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.72 });
  if (out.size > 30000) out = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.5 });
  const bytes = new Uint8Array(await out.arrayBuffer());
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return 'data:image/jpeg;base64,' + btoa(bin);
}

// Spotify: imagen de un enlace de canción, playlist o álbum.
//  - Playlist: la imagen de la playlist. Álbum: la portada del álbum.
//  - Canción: primero la imagen que Spotify asocia a la propia canción y, si no hay, la portada de su álbum.
//    (Spotify no tiene una imagen distinta por canción: la que da para una canción es la de su álbum;
//    por eso la alternativa solo cambia algo cuando la primera vía no devuelve nada.)
// Para cada enlace: 1) oEmbed oficial, cuya imagen es opcional y a veces no viene; 2) si no hay, la
// etiqueta og:image de la página, solo si es una portada real (no el logo ni imágenes genéricas).
// '' = Spotify no tiene imagen para ese enlace (no existe, es privado o no trae portada).
// Un fallo temporal (red, error 5xx) lanza error, para no confundirlo con «sin imagen».
const SPOTIFY_COVER = /^https:\/\/(?:[a-z0-9-]+\.)*(?:scdn\.co|spotifycdn\.com)\/image\//i;
const SPOTIFY_ALBUM_URL = /^https:\/\/open\.spotify\.com\/album\/[A-Za-z0-9]+/;

// Una sola entidad de Spotify: { image, album, gone }. album = enlace de su álbum (solo se lee de la
// página de una canción); gone = el enlace no existe o es privado.
async function spotifyEntity(canonical) {
  const res = await fetchTimeout('https://open.spotify.com/oembed?url=' + encodeURIComponent(canonical));
  if (res.status === 400 || res.status === 404) return { image: '', album: '', gone: true };
  if (!res.ok) throw new Error('Spotify ' + res.status);
  const data = await res.json();
  const thumb = httpsOnly(data && data.thumbnail_url);
  if (thumb) return { image: thumb, album: '' };

  const page = await fetchTimeout(canonical);
  if (page.status === 404) return { image: '', album: '', gone: true };
  if (!page.ok) throw new Error('Spotify ' + page.status);
  const html = await page.text();
  let image = '';
  let album = '';
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    const key = (tag.match(/(?:property|name)=["']([^"']+)["']/i) || [])[1];
    const value = decodeHtml((tag.match(/\bcontent=["']([^"']+)["']/i) || [])[1] || '');
    if (key === 'og:image' && !image && SPOTIFY_COVER.test(value)) image = value;
    if (key === 'music:album' && !album && SPOTIFY_ALBUM_URL.test(value)) album = value.match(SPOTIFY_ALBUM_URL)[0];
  }
  return { image, album };
}

async function spotifyImage(u) {
  const ref = spotifyRef(u);
  if (!ref) return '';
  const own = await spotifyEntity(`https://open.spotify.com/${ref.type}/${ref.id}`);
  if (own.image || own.gone || ref.type !== 'track' || !own.album) return own.image;
  return (await spotifyEntity(own.album)).image; // alternativa de las canciones: la portada de su álbum
}

async function resolveLinkImage(u) {
  switch (previewKind(u)) {
    case 'youtube':
      return youtubeImage(u);
    case 'x':
      return xImage(u);
    case 'reddit':
      return redditImage(u);
    case 'spotify':
      return spotifyImage(u);
    case 'tiktok': {
      // Se prueba cada candidata (un mismo dato trae varios formatos) hasta que una se pueda leer.
      let tempError = null;
      for (const src of await tiktokImages(u)) {
        try {
          const small = await toSmallDataUrl(src, TIKTOK_IMAGE_OPTS);
          if (small) return small;
        } catch (e) {
          tempError = e;
        }
      }
      if (tempError) throw tempError; // alguna falló por un error temporal y ninguna funcionó
      return '';
    }
    case 'instagram': {
      const src = await instagramImage(u);
      return src ? toSmallDataUrl(src) : '';
    }
    default:
      return '';
  }
}

async function previewFailed(url) {
  try {
    const { previewFail = {} } = await chrome.storage.session.get('previewFail');
    return Date.now() - (previewFail[url] || 0) < PREVIEW_RETRY_MS;
  } catch (_) {
    return false;
  }
}

async function markPreviewFailed(url) {
  try {
    const { previewFail = {} } = await chrome.storage.session.get('previewFail');
    previewFail[url] = Date.now();
    const recent = Object.entries(previewFail).sort((a, b) => b[1] - a[1]).slice(0, 100);
    await chrome.storage.session.set({ previewFail: Object.fromEntries(recent) });
  } catch (_) {}
}

function clearPreview(item) {
  enqueue(async () => {
    const { items = [] } = await chrome.storage.local.get('items');
    if (!items.some((i) => i.id === item.id && i.text === item.text && i.image && !i.linkImage)) return;
    await chrome.storage.local.set({
      items: items.map((i) => (i.id === item.id ? { ...i, image: '' } : i))
    });
  });
}

async function attachLinkPreview(item) {
  if (await isOff()) return; // apagada: no se buscan vistas previas
  const u = singleUrl(item.text);
  const kind = previewKind(u);
  if (!kind || previewBusy.has(item.id)) return;
  previewBusy.add(item.id);
  // Los fallos antiguos de X (cuando syndication devolvía 403) no deben impedir probar la API nueva.
  const failKey = kind === 'x' ? 'fx:' + item.text : item.text;
  try {
    if (await previewFailed(failKey)) return;
    const image = await resolveLinkImage(u);
    if (!image) {
      // Sin imagen real: no se deja la de la página donde se copió, para no mostrar una vista previa que no es.
      if (OWN_IMAGE_KINDS.has(kind)) clearPreview(item);
      return markPreviewFailed(failKey);
    }
    enqueue(async () => {
      const { items = [] } = await chrome.storage.local.get('items');
      if (!items.some((i) => i.id === item.id && i.text === item.text)) return;
      await chrome.storage.local.set({
        items: items.map((i) => (i.id === item.id ? { ...i, image, linkImage: true } : i))
      });
    });
  } catch (_) {
    await markPreviewFailed(failKey);
  } finally {
    previewBusy.delete(item.id);
  }
}

// Al abrir el popup: completa los enlaces ya guardados que aún no tienen su imagen real.
async function backfillPreviews() {
  if (await isOff()) return; // apagada: ni red ni cambios en el historial
  if (backfilling) return;
  backfilling = true;
  try {
    const { items = [] } = await chrome.storage.local.get('items');
    const todo = items
      .filter((i) => !i.imageId && !i.linkImage && previewKind(singleUrl(i.text)))
      .slice(0, 12);
    for (const i of todo) await attachLinkPreview(i);
  } finally {
    backfilling = false;
  }
}

// ---------- copia de seguridad automática ----------
// Se guarda directamente en la carpeta de Descargas, como "dxzc-save-AAAA-MM-DD.json". Se comprueba cada hora y se hace cuando pasan los días elegidos.

function backupFileName() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `dxzc-save-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}.json`;
}

async function runBackupIfDue() {
  if (await isOff()) return; // apagada: no se descargan copias automáticas
  const { autoBackupDays = 0, lastBackup = 0 } = await chrome.storage.local.get([
    'autoBackupDays',
    'lastBackup'
  ]);
  const days = Number(autoBackupDays) || 0;
  if (!days || Date.now() - lastBackup < days * 86400000) return;
  const stored = await chrome.storage.local.get(['items', 'tagList', 'imageMode']);
  const items = migrateItems(stored.items);
  if (!items.length) return;
  try {
    await syncOffscreen();
    const res = await chrome.runtime.sendMessage({
      type: 'make-backup',
      items,
      tagList: stored.tagList || [],
      settings: { imageMode: normalizeImageMode(stored.imageMode) }
    });
    if (!res || !res.url) return;
    await chrome.downloads.download({
      url: res.url,
      filename: backupFileName(),
      conflictAction: 'uniquify',
      saveAs: false
    });
    await chrome.storage.local.set({ lastBackup: Date.now() });
  } catch (e) {
    console.warn('DXZ Clipboard (copia de seguridad):', e);
  }
}

try {
  chrome.alarms.create('backup-check', { periodInMinutes: 60 });
  chrome.alarms.onAlarm.addListener((a) => {
    if (a.name === 'backup-check') enqueue(runBackupIfDue);
  });
} catch (_) {}

// Completa el origen de un elemento sin cambiar su posición en el historial.
async function fillSource(existing, better) {
  if (!better) return;
  const { items = [] } = await chrome.storage.local.get('items');
  await chrome.storage.local.set({
    items: items.map((i) => (i.id === existing.id ? { ...i, ...better } : i))
  });
}

// ---------- origen de lo copiado ----------

function rememberContext(tab) {
  try {
    chrome.storage.session
      .set({
        lastContext: {
          tabId: tab.id,
          time: Date.now(),
          source: { url: tab.url || '', title: tab.title || '', favicon: tab.favIconUrl || '' }
        }
      })
      .catch(() => {});
  } catch (_) {}
}

async function recentContextTab(maxAge = CONTEXT_WINDOW_MS) {
  try {
    const { lastContext } = await chrome.storage.session.get('lastContext');
    if (!lastContext || Date.now() - lastContext.time > maxAge) return null;
    try {
      const tab = await chrome.tabs.get(lastContext.tabId);
      if (tab && tab.url) return tab;
    } catch (_) {}
    // La pestaña ya no existe o no tiene URL: se usa lo guardado en el clic derecho.
    const s = lastContext.source;
    return s && s.url ? { url: s.url, title: s.title, favIconUrl: s.favicon } : null;
  } catch (_) {
    return null;
  }
}

// Al recuperar el foco se guarda la hora y la pestaña activa de esa ventana: si justo antes
// se hizo una captura de pantalla, el retorno del foco permite asociarla a esa página.
chrome.windows.onFocusChanged.addListener(async (windowId) => {
  try {
    if (windowId !== chrome.windows.WINDOW_ID_NONE) {
      // Solo cuenta como recuperación de foco si antes se había perdido (otra aplicación).
      const { wasUnfocused } = await chrome.storage.session.get('wasUnfocused');
      if (wasUnfocused) {
        const tab = await activeTabIn(windowId);
        await chrome.storage.session.set({
          lastFocusGain: { time: Date.now(), source: tab && tab.url ? toSource(tab) : null },
          wasUnfocused: false
        });
      }
      return;
    }
    await chrome.storage.session.set({ wasUnfocused: true });
  } catch (_) {}
});

async function activeTab() {
  try {
    const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
    return tab || null;
  } catch (_) {
    return null;
  }
}

async function activeTabIn(windowId) {
  try {
    const [tab] = await chrome.tabs.query({ active: true, windowId });
    return tab || null;
  } catch (_) {
    return null;
  }
}

const toSource = (tab) => ({
  url: tab.url || '',
  title: tab.title || '',
  favicon: tab.favIconUrl || ''
});

function sameUrl(text, url) {
  try {
    const norm = (s) => {
      const u = new URL(s.trim());
      u.hash = '';
      return u.href.replace(/\/$/, '');
    };
    return norm(text) === norm(url);
  } catch (_) {
    return false;
  }
}

// Decide de qué web viene algo copiado que la página no nos ha avisado (menú del
// navegador, barra de direcciones, otras aplicaciones...).
//  - fromPopup: lo detectó el popup al abrirse; no se sabe cuándo se copió.
//  - fromWeb: era una imagen con HTML de una web.
async function resolveSource({ text, fromWeb, fromPopup, image, seenInBrowser }) {
  const [tab, ctxTab] = await Promise.all([activeTab(), recentContextTab()]);

  // Copiar la URL de la barra de direcciones: coincide con la pestaña activa.
  if (text && tab && sameUrl(text, tab.url || '')) return toSource(tab);

  let focused = false;
  if (!fromPopup) focused = await browserFocused();

  // Vigilante en segundo plano: si el navegador tenía el foco, vino de la pestaña.
  if (focused) {
    const pick = ctxTab || tab;
    return pick ? toSource(pick) : NO_SOURCE;
  }

  // Imagen copiada desde una web (trae HTML con <img>): el clic derecho reciente manda aunque
  // ya hayas cambiado de ventana antes de que se leyera el portapapeles.
  // Sin foco no se usa la pestaña activa: con dos navegadores, la imagen puede haberse copiado
  // en el otro. Solo vale un clic derecho muy reciente en este.
  if (!fromPopup && (fromWeb || image)) {
    const hinted = await recentContextTab(UNFOCUSED_CTX_MS);
    if (hinted) return toSource(hinted);
  }

  // Popup: se usan pistas, porque no sabemos si se copió dentro o fuera.
  if (fromPopup) {
    if (ctxTab) return toSource(ctxTab);
    if (fromWeb && tab) return toSource(tab);
    // Copia hecha dentro del navegador (barra de direcciones, PDF, páginas internas...):
    // si hay una pestaña web activa, se usa como origen.
    if (seenInBrowser && tab && /^https?:\/\//i.test(tab.url || '')) return toSource(tab);
  }
  return NO_SOURCE;
}

// ---------- guardado ----------

// Copiado detectado por el script de la página (conoce la web exacta).
async function saveFromPage(msg, tab) {
  if (await isPaused()) return;
  if (isExcludedUrl(tab.url, await excludedSites())) return;
  const entry = {
    id: crypto.randomUUID(),
    text: await applyCleanLinks(msg.text, true),
    ...toSource(tab),
    image: msg.image || '',
    time: Date.now(),
    favorite: false
  };
  await insert(entry);
  rememberPageCopy(entry.id, msg.text);
}

// Copiar desde el propio historial: el elemento vuelve al principio aunque "Detectar fuera del
// navegador" esté desactivado. Con la detección activa el vigilante también lo hace; si ya está
// arriba, no se toca.
async function bumpItem(msg) {
  const items = migrateItems((await chrome.storage.local.get('items')).items);
  const existing = items.find((i) => i.id === msg.id);
  if (!existing || items[0] === existing) return;
  await insert({ ...existing, time: Date.now() });
}

// Texto detectado leyendo el portapapeles (menú del navegador, otras apps...).
async function saveFromClipboard(rawText, fromPopup, since) {
  let text = String(rawText || '').slice(0, MAX_CHARS);
  if (!text.trim()) return;
  if (await isPaused()) return;
  const rawKey = 't:' + String(rawText || '');
  if (!fromPopup && !(await watchEnabled())) {
    // No se guarda (detección externa desactivada), pero se anota si el cambio se vio con el
    // navegador enfocado para que el popup no cuele luego algo copiado en otra aplicación.
    const active = await copySeenInBrowser(since);
    try {
      await chrome.storage.session.set({
        lastClipSeen: { key: rawKey, active, time: Date.now() }
      });
    } catch (_) {}
    return;
  }
  if (await blockedAsPassword(text)) return;
  const original = text; // el origen se deduce con el texto tal como estaba copiado

  const items = migrateItems((await chrome.storage.local.get('items')).items);
  const originalExisting = items.find((i) => !i.hash && sameText(i.text, original));
  // La limpieza y la conversión se aplican siempre, aunque el texto ya estuviera guardado:
  // si no, un enlace antiguo (por ejemplo x.com guardado antes de activar la conversión) nunca
  // se actualizaría ni se reescribiría en el portapapeles.
  text = await applyCleanLinks(text, !fromPopup);
  let existing = items.find((i) => !i.hash && sameText(i.text, text));
  if (!existing && originalExisting) {
    // Es el mismo elemento guardado con el texto original: se actualiza en vez de duplicarlo.
    if (originalExisting.text !== text) {
      originalExisting.text = text;
      await chrome.storage.local.set({ items });
    }
    existing = originalExisting;
  }
  // La página y el vigilante pueden ver la misma copia con formatos distintos (guiones de
  // lista, markdown, espacios...). Si el vigilante lee justo después lo copiado por la página,
  // se actualiza ese mismo elemento con el texto real del portapapeles en vez de crear otro.
  if (!fromPopup) {
    const rec = findRecentPageCopy(original);
    const target = rec && items.find((i) => i.id === rec.id);
    if (target) {
      const idx = recentPageCopies.indexOf(rec);
      if (idx >= 0) recentPageCopies.splice(idx, 1);
      if (existing && existing !== target) {
        // Ya existía con el texto del portapapeles: se conserva ese y se quita el de la página.
        const now = Date.now();
        const bumped = { ...existing, time: now };
        const next = [bumped, ...items.filter((i) => i !== existing && i !== target && !same(i, bumped))];
        await chrome.storage.local.set({ items: next });
        lastNotice.key = bumped.text;
        lastNotice.time = now;
      } else if (!sameText(target.text, text)) {
        target.text = text;
        target.time = Date.now();
        const next = [target, ...items.filter((i) => i !== target && !same(i, target))];
        await chrome.storage.local.set({ items: next });
        lastNotice.key = target.text;
        lastNotice.time = Date.now();
      }
      return;
    }
  }
  if (existing) {
    // Si se guardó sin origen y ahora se puede deducir, se completa.
    const found = existing.url ? null : await resolveSource({ text: original, fromPopup });
    const better = found && found.url ? found : null;
    // Al abrir el popup no se sabe cuándo se copió: no se reordena nada, solo se completa el origen.
    if (fromPopup) return fillSource(existing, better);
    if (items[0] === existing && !better) return notifyCopied(existing);
    await insert({ ...existing, ...(better || {}), time: Date.now() });
    return;
  }

  if (!(await popupMayCreate(fromPopup))) return;
  let seenInBrowser = false;
  if (fromPopup) {
    // "Detectar fuera del navegador" está desactivado: el popup solo crea el elemento si el
    // vigilante vio ese mismo texto mientras el navegador tenía el foco.
    let seen = null;
    try {
      ({ lastClipSeen: seen } = await chrome.storage.session.get('lastClipSeen'));
    } catch (_) {}
    if (!seen || !seen.active || seen.key !== rawKey) return;
    seenInBrowser = true;
  }
  const source = await resolveSource({ text: original, fromPopup, seenInBrowser });
  if (isExcludedUrl(source.url, await excludedSites())) return;
  await insert({
    id: crypto.randomUUID(),
    text,
    ...source,
    image: '',
    time: Date.now(),
    favorite: false
  });
}

// Origen de una imagen detectada en el portapapeles.
// - Si el navegador está enfocado y acaba de recuperar el foco (p. ej. tras una captura de
//   pantalla), se asigna a la pestaña que quedó activa al volver.
// - Si se lee sin foco, se espera un instante por si el foco vuelve solo. Si no vuelve dentro
//   de FOCUS_RETURN_MS, es una copia externa y queda como «Fuera del navegador».
async function resolveImageSource(ctx, since, watchOn) {
  if (ctx.fromPopup || !watchOn) return resolveSource(ctx);
  const [focused, gain] = await Promise.all([browserFocused(), readFocusGain()]);
  if (focused) {
    if (gain && typeof since === 'number' && gain.time >= since) return gain.source || NO_SOURCE;
    return resolveSource(ctx);
  }
  const returned = await waitForFocusGain(gain ? gain.time : 0, FOCUS_RETURN_MS);
  if (returned) return returned.source || NO_SOURCE;
  // No volvió dentro del margen: copia externa. Solo vale la pista de un clic derecho reciente.
  const hinted = await recentContextTab(UNFOCUSED_CTX_MS);
  return hinted ? toSource(hinted) : NO_SOURCE;
}

// Si se apagó o pausó mientras la imagen se estaba preparando, se descarta su registro
// siempre que ningún elemento del historial lo esté usando.
async function dropUnusedImage(imageId) {
  try {
    const { items = [] } = await chrome.storage.local.get('items');
    if (items.some((i) => i.imageId === imageId)) return;
    await deleteImages([imageId]);
  } catch (_) {}
}

// Imagen detectada en el portapapeles (ya guardada en IndexedDB por quien la envía).
async function saveImage(msg) {
  if (!msg.imageId || !msg.hash) return;
  if (await isPaused()) {
    await dropUnusedImage(msg.imageId);
    return;
  }
  const { captureImages = true } = await chrome.storage.local.get('captureImages');
  if (!captureImages) return;
  const watchOn = await watchEnabled();
  if (!msg.fromPopup && !watchOn) {
    // Sin detección externa: solo imágenes copiadas con el navegador enfocado durante todo el
    // intervalo (p. ej. «Copiar imagen» en una web). Las capturas de pantalla no se guardan.
    if (!(await copySeenInBrowser(msg.since))) return;
  }

  const ctx = { fromWeb: msg.fromWeb, fromPopup: msg.fromPopup, image: true };
  const items = migrateItems((await chrome.storage.local.get('items')).items);
  const existing = items.find((i) => i.hash === msg.hash);
  if (existing) {
    // El registro de la imagen manda: si su peso cambió (p. ej. se guardó el original), el elemento se actualiza.
    if (msg.bytes && msg.bytes !== existing.bytes) {
      existing.bytes = msg.bytes;
      existing.srcBytes = msg.srcBytes;
      await chrome.storage.local.set({ items });
    }
    const found = existing.url ? null : await resolveImageSource(ctx, msg.since, watchOn);
    const better = found && found.url ? found : null;
    if (msg.fromPopup) return fillSource(existing, better);
    if (items[0] === existing && !better) return notifyCopied(existing);
    await insert({ ...existing, ...(better || {}), time: Date.now() });
    return;
  }

  // El popup no crea imágenes nuevas: si se copió una dentro del navegador ya la detecta el
  // vigilante; si no, podría colarse una copiada fuera con la detección externa desactivada.
  if (msg.fromPopup) return;
  const source = await resolveImageSource(ctx, msg.since, watchOn);
  if (isExcludedUrl(source.url, await excludedSites())) return;
  await insert({
    id: crypto.randomUUID(),
    text: '',
    imageId: msg.imageId,
    hash: msg.hash,
    width: msg.width,
    height: msg.height,
    bytes: msg.bytes,
    srcBytes: msg.srcBytes,
    ...source,
    image: '',
    time: Date.now(),
    favorite: false
  });
}

// Borra de IndexedDB las imágenes que ya no usa ningún elemento del historial.
async function gcImages() {
  try {
    const { items = [] } = await chrome.storage.local.get('items');
    const used = new Set(items.map((i) => i.imageId).filter(Boolean));
    const cutoff = Date.now() - 60000; // margen para imágenes recién guardadas
    const stale = (await allImages())
      .filter((r) => !used.has(r.id) && (r.touched || 0) < cutoff)
      .map((r) => r.id);
    if (stale.length) await deleteImages(stale);
  } catch (e) {
    console.warn('DXZ Clipboard (limpieza):', e);
  }
}

// ---------- documento oculto que vigila el portapapeles ----------

async function syncOffscreen() {
  try {
    const contexts = await chrome.runtime.getContexts({
      contextTypes: ['OFFSCREEN_DOCUMENT']
    });
    if (!contexts.length) {
      await chrome.offscreen.createDocument({
        url: 'offscreen.html',
        reasons: ['CLIPBOARD'],
        justification: 'Detectar cambios en el portapapeles para guardar el historial'
      });
    }
  } catch (e) {
    console.warn('DXZ Clipboard (offscreen):', e);
  }
}

// ---------- inyectar en pestañas que ya estaban abiertas ----------

async function injectIntoOpenTabs() {
  const tabs = await chrome.tabs.query({ url: ['http://*/*', 'https://*/*'] });
  for (const tab of tabs) {
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id, allFrames: true },
        files: CONTENT_FILES
      });
    } catch (_) {
      /* pestaña descartada o protegida */
    }
  }
}

// Convierte la etiqueta única antigua (tag) en la lista nueva (tags), una sola vez.
async function migrateStored() {
  try {
    const { items } = await chrome.storage.local.get('items');
    if (Array.isArray(items) && items.some((i) => 'tag' in i)) {
      await chrome.storage.local.set({ items: migrateItems(items) });
    }
  } catch (e) {
    console.warn('DXZ Clipboard (migración):', e);
  }
  // "Convertir enlaces de X a fxtwitter" pasa a ser la plataforma X de "Reparar embeds".
  try {
    const d = await chrome.storage.local.get([
      'repairEmbedsX',
      'repairEmbedsTikTok',
      'repairEmbedsInstagram',
      'convertXLinks'
    ]);
    const hasNew = 'repairEmbedsX' in d || 'repairEmbedsTikTok' in d || 'repairEmbedsInstagram' in d;
    if (!hasNew) {
      const x = d.convertXLinks === true;
      await chrome.storage.local.set({
        repairEmbeds: x,
        repairEmbedsX: x,
        repairEmbedsTikTok: false,
        repairEmbedsInstagram: false
      });
    }
  } catch (e) {
    console.warn('DXZ Clipboard (migración):', e);
  }
}

// ---------- pausar / reanudar con el atajo (sin asignar por defecto) ----------

function syncBadge(paused, off) {
  try {
    chrome.action.setBadgeBackgroundColor({ color: off ? '#dc2626' : '#fb6a3c' });
    // Desactivado: símbolo de encendido (⏻) compacto, como la pausa (II), en rojo.
    chrome.action.setBadgeText({ text: off ? '\u23FB' : paused ? 'II' : '' });
  } catch (_) {}
}

// Atajo "Borrar historial": hace lo mismo que el botón de Ajustes → Datos (se conservan los
// favoritos y fijados). Si el popup está cerrado, avisa en la pestaña activa.
async function clearHistoryShortcut() {
  const items = migrateItems((await chrome.storage.local.get('items')).items);
  const kept = items.filter((i) => i.favorite || i.pinned);
  const removedItems = items.filter((i) => !(i.favorite || i.pinned));
  const removed = removedItems.length;
  let canUndo = false;
  if (removed) {
    // Se guardan unos segundos para poder deshacer; las imágenes se "tocan" para que la
    // limpieza no las borre antes.
    try {
      await chrome.storage.session.set({ clearUndo: { items: removedItems, time: Date.now() } });
      canUndo = true;
    } catch (_) {}
    await Promise.all(
      removedItems
        .filter((i) => i.imageId)
        .map(async (i) => {
          try {
            const rec = await getImage(i.imageId);
            if (rec) await putImage({ ...rec, touched: Date.now() });
          } catch (_) {}
        })
    );
    await chrome.storage.local.set({ items: kept });
  }
  try {
    const popups = await chrome.runtime.getContexts({ contextTypes: ['POPUP'] });
    if (popups.length) return;
    const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
    if (tab && tab.id != null) {
      await chrome.tabs.sendMessage(
        tab.id,
        {
          type: 'clear-notice',
          key: removed ? 'clear.deleted' : 'clear.nothing',
          undo: canUndo,
          lang: await currentLanguage()
        },
        { frameId: 0 }
      );
    }
  } catch (_) {
    /* pestaña sin script (páginas del navegador): sin aviso */
  }
}

async function undoClearHistory() {
  const { clearUndo } = await chrome.storage.session.get('clearUndo');
  if (!clearUndo || Date.now() - clearUndo.time > 60000) return;
  await chrome.storage.session.remove('clearUndo');
  const current = migrateItems((await chrome.storage.local.get('items')).items);
  const have = new Set(current.map((i) => i.id));
  const back = clearUndo.items.filter((i) => !have.has(i.id));
  await chrome.storage.local.set({ items: [...current, ...back].sort((a, b) => b.time - a.time) });
}

// Único sitio que enciende o apaga la extensión (botón del popup y atajo). Se ejecuta dentro
// de la cola para ordenarse con los guardados: o la copia entra antes de apagar o se descarta.
async function togglePower() {
  const { paused = false, captureOff = false, pausedBeforeOff = false } = await chrome.storage.local.get([
    'paused',
    'captureOff',
    'pausedBeforeOff'
  ]);
  if (captureOff) {
    // Al reactivar se recupera la pausa que había antes de apagar.
    await chrome.storage.local.set({ captureOff: false, paused: pausedBeforeOff === true });
    await chrome.storage.local.remove('pausedBeforeOff');
    return;
  }
  await chrome.storage.local.set({ captureOff: true, paused: true, pausedBeforeOff: paused === true });
}

chrome.commands.onCommand.addListener(async (command) => {
  if (command === 'clear-history') {
    enqueue(clearHistoryShortcut);
    return;
  }
  if (command === 'toggle-power') {
    enqueue(togglePower);
    return;
  }
  if (command !== 'toggle-pause') return;
  const { paused = false, captureOff = false } = await chrome.storage.local.get(['paused', 'captureOff']);
  if (captureOff) return; // desactivado: la pausa no se toca
  await chrome.storage.local.set({ paused: !paused });
});

chrome.runtime.onInstalled.addListener(() => {
  migrateStored();
  injectIntoOpenTabs();
  syncOffscreen();
});
chrome.runtime.onStartup.addListener(() => {
  syncOffscreen();
  enqueue(applyRetention);
});
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  if (changes.watchClipboard) syncOffscreen();
  if (changes.paused || changes.captureOff) {
    chrome.storage.local
      .get(['paused', 'captureOff'])
      .then((d) => syncBadge(!!d.paused, !!d.captureOff))
      .catch(() => {});
  }
  if (changes.captureOff) {
    const off = changes.captureOff.newValue === true;
    chrome.runtime
      .sendMessage({ type: 'settings', captureOff: off })
      .catch(() => {});
    if (!off) {
      // Al reactivar se reanudan los automatismos que se saltaron estando apagada.
      enqueue(applyRetention);
      enqueue(runBackupIfDue);
      backfillPreviews();
    }
  }
  if (changes.items) gcImages();
  if (changes.storageLimitMB || changes.autoDeleteDays) enqueue(applyRetention);
  if (changes.autoBackupDays) enqueue(runBackupIfDue);
  if (changes.captureImages) {
    chrome.runtime
      .sendMessage({ type: 'settings', captureImages: changes.captureImages.newValue !== false })
      .catch(() => {});
  }
  if (changes.imageMode) {
    chrome.runtime
      .sendMessage({ type: 'settings', imageMode: normalizeImageMode(changes.imageMode.newValue) })
      .catch(() => {});
  }
});

migrateStored();
chrome.storage.local.get(['paused', 'captureOff']).then((d) => syncBadge(!!d.paused, !!d.captureOff)).catch(() => {});
syncOffscreen();
gcImages();
enqueue(applyRetention);
enqueue(runBackupIfDue);
