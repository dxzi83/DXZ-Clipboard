// Utilidades de imágenes compartidas por el service worker, el popup y el documento oculto.
// Las imágenes se guardan en IndexedDB (no en chrome.storage) para no llenar la cuota.

const IMG_DB = 'dxz-clipboard';
const IMG_STORE = 'images';
const MAX_FULL_BYTES = 4 * 1024 * 1024; // por encima se reduce y se recomprime
const MAX_FULL_SIDE = 2400;

// Cómo se guardan las imágenes (Ajustes → Datos → Tamaño de las imágenes):
// 'save' (predeterminado) reduce las de más de 4 MB; 'original' las guarda tal como se copian.
const normalizeImageMode = (v) => (v === 'original' ? 'original' : 'save');
const THUMB_SIDE = 480;
const MAX_HASH_PIXELS = 25e6;

function openImgDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IMG_DB, 1);
    req.onupgradeneeded = () => {
      const store = req.result.createObjectStore(IMG_STORE, { keyPath: 'id' });
      store.createIndex('hash', 'hash', { unique: false });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function imgStore(mode, run) {
  const db = await openImgDb();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IMG_STORE, mode);
      let result;
      const req = run(tx.objectStore(IMG_STORE));
      if (req) req.onsuccess = () => { result = req.result; };
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

const putImage = (rec) => imgStore('readwrite', (s) => s.put(rec));
const getImage = (id) => imgStore('readonly', (s) => s.get(id));
const findImageByHash = (hash) => imgStore('readonly', (s) => s.index('hash').get(hash));
const allImages = () => imgStore('readonly', (s) => s.getAll());
const deleteImages = (ids) =>
  imgStore('readwrite', (s) => {
    ids.forEach((id) => s.delete(id));
  });

async function scaledBlob(bitmap, maxSide, type, quality) {
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = new OffscreenCanvas(w, h);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, w, h);
  return canvas.convertToBlob({ type, quality });
}

async function sha256Hex(buffer) {
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

// Hash de los píxeles: sigue igual aunque el navegador recodifique el PNG al copiar de nuevo.
async function pixelHash(bitmap) {
  const { width, height } = bitmap;
  if (width * height > MAX_HASH_PIXELS) return null;
  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(bitmap, 0, 0);
  const data = ctx.getImageData(0, 0, width, height).data;
  return `p${width}x${height}:` + (await sha256Hex(data.buffer));
}

function imageMeta(rec) {
  return {
    imageId: rec.id,
    hash: rec.hash,
    width: rec.width,
    height: rec.height,
    bytes: rec.bytes,
    srcBytes: rec.srcBytes
  };
}

// Guarda la imagen (o reutiliza una idéntica ya guardada) y devuelve sus datos.
async function ingestImage(blob, mode) {
  const bitmap = await createImageBitmap(blob);
  try {
    const hash =
      (await pixelHash(bitmap)) || 'b:' + (await sha256Hex(await blob.arrayBuffer()));

    const found = await findImageByHash(hash);
    if (found) {
      // Conservar originales: si la imagen ya estaba guardada reducida, se sustituye por el original
      // que se acaba de copiar (mismo contenido, así que el resto del registro no cambia).
      if (normalizeImageMode(mode) === 'original' && blob.size > found.bytes) {
        found.full = blob;
        found.bytes = blob.size;
        found.srcBytes = blob.size;
      }
      found.touched = Date.now();
      await putImage(found);
      return imageMeta(found);
    }

    const thumb = await scaledBlob(bitmap, THUMB_SIDE, 'image/webp', 0.8);
    const reduce = normalizeImageMode(mode) === 'save' && blob.size > MAX_FULL_BYTES;
    const full = reduce ? await scaledBlob(bitmap, MAX_FULL_SIDE, 'image/webp', 0.92) : blob;

    const rec = {
      id: `img_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      hash,
      width: bitmap.width,
      height: bitmap.height,
      bytes: full.size, // lo que ocupa lo guardado
      srcBytes: blob.size, // lo que pesaba la imagen al copiarla (puede ser más si se redujo)
      touched: Date.now(),
      full,
      thumb
    };
    await putImage(rec);
    return imageMeta(rec);
  } finally {
    bitmap.close();
  }
}

// El portapapeles solo acepta PNG de forma fiable.
async function toPngBlob(blob) {
  if (blob.type === 'image/png') return blob;
  const bitmap = await createImageBitmap(blob);
  try {
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    canvas.getContext('2d').drawImage(bitmap, 0, 0);
    return await canvas.convertToBlob({ type: 'image/png' });
  } finally {
    bitmap.close();
  }
}

// Convierte la etiqueta única antigua (tag) en la lista nueva (tags). "pinned" (fijado) se deja como está.
function migrateItems(list) {
  return (list || []).map((i) => {
    if (!('tag' in i)) return i;
    const { tag, ...rest } = i;
    return tag && tag.name && !(rest.tags && rest.tags.length) ? { ...rest, tags: [tag] } : rest;
  });
}

// Brave/Chromium, al hacer "Copiar imagen", guarda la imagen junto con la URL (texto) y/o un
// HTML con <img>. Esto decide si el portapapeles debe tratarse como imagen y no como texto.
// Una hoja de cálculo (texto + captura + <table>) o una selección con texto real sigue siendo texto.
function isImageClipboard(text, html) {
  if (!text || !text.trim()) return true;
  html = html || '';
  if (/<(table|tr|td)\b/i.test(html)) return false; // hoja de cálculo: manda el texto
  // El texto es solo una URL (la de la imagen): es "Copiar imagen", aunque falte el HTML.
  if (/^https?:\/\/\S+$/i.test(text.trim())) return true;
  if (!/<img\b/i.test(html)) return false;
  let visible = '';
  try {
    visible = (new DOMParser().parseFromString(html, 'text/html').body.textContent || '').trim();
  } catch (_) {
    return false;
  }
  return !visible; // solo hay una imagen, sin texto real
}

// Tamaño aproximado de un elemento del historial (imagen + miniatura + textos).
function itemSize(i) {
  const chars = (i.text || '').length + (i.url || '').length + (i.title || '').length;
  const inline = i.image && i.image.startsWith('data:') ? i.image.length : 0; // vista previa guardada
  return (i.bytes || 0) + (i.imageId ? 30 * 1024 : 0) + chars * 2 + inline + 300;
}

// Aplica el borrado automático (días) y el límite de almacenamiento (MB). 0 = desactivado.
// Los favoritos nunca se borran. La lista va de más nuevo a más antiguo.
function retainItems(list, limitMB, days) {
  let out = list;
  if (days > 0) {
    const cutoff = Date.now() - days * 86400000;
    out = out.filter((i) => i.favorite || i.pinned || i.time >= cutoff);
  }
  if (limitMB > 0) {
    const max = limitMB * 1024 * 1024;
    let total = out.reduce((n, i) => n + itemSize(i), 0);
    if (total > max) {
      const drop = new Set();
      const oldest = out.filter((i) => !i.favorite && !i.pinned).sort((a, b) => a.time - b.time);
      for (const i of oldest) {
        if (total <= max) break;
        total -= itemSize(i);
        drop.add(i.id);
      }
      out = out.filter((i) => !drop.has(i.id));
    }
  }
  return out;
}

// Parámetros de seguimiento que se quitan de los enlaces ("Limpiar enlaces").
const TRACKING_PARAMS = new Set([
  'fbclid', 'gclid', 'gclsrc', 'dclid', 'msclkid', 'yclid', 'twclid', 'ttclid', 'li_fat_id',
  'mc_cid', 'mc_eid', 'igshid', 'igsh', '_ga', '_gl', 'mkt_tok', 'ocid', 'spm', 'vero_id',
  'wt_mc', 'oly_enc_id', 'oly_anon_id', 'rb_clickid', 'si', 'ref_src', 'ref_url'
]);
const TIKTOK_TRACKING = ['_r', '_t', 'is_from_webapp', 'sender_device', 'sender_web_id', 'web_id', 'share_app_id', 'share_link_id', 'share_item_id', 'social_sharing', 'tt_from', 'u_code', 'user_id', 'timestamp'];
// Parámetros que solo son de seguimiento en ciertas webs (en otras pueden ser importantes).
const TRACKING_BY_HOST = [
  ['youtube.com', ['feature', 'pp']],
  ['youtu.be', ['feature', 'pp']],
  ['x.com', ['s', 't']],
  ['twitter.com', ['s', 't']],
  ['fxtwitter.com', ['s', 't']],
  ['fixupx.com', ['s', 't']],
  ['vxtwitter.com', ['s', 't']],
  ['fixvx.com', ['s', 't']],
  ['tiktok.com', TIKTOK_TRACKING],
  ['tiktokfix.com', TIKTOK_TRACKING],
  ['oginstagram.com', ['igshid', 'igsh']],
  ['reddit.com', ['share_id', 'ref', 'ref_source', 'rdt']]
];

// X y los dominios que arreglan sus vista previas (embeds): se tratan igual.
const X_HOSTS = ['x.com', 'twitter.com', 'fxtwitter.com', 'fixupx.com', 'vxtwitter.com', 'fixvx.com'];
// TikTok e Instagram, con sus respectivos dominios reparados.
const TIKTOK_HOSTS = ['tiktok.com', 'tiktokfix.com'];
const INSTAGRAM_HOSTS = ['instagram.com', 'oginstagram.com'];

// YouTube: en un vídeo solo importan estos parámetros (v = vídeo, t/start/end = momento,
// list/index = lista de reproducción). Todo lo demás (si, feature, ab_channel, pp...) sobra.
const YOUTUBE_KEEP = new Set(['v', 't', 'start', 'end', 'list', 'index']);

// Si el texto es un único enlace, devuelve el enlace sin parámetros de seguimiento.
// Si no lo es, o no hay nada que quitar, devuelve el texto tal cual.
function cleanUrl(text) {
  const t = String(text || '').trim();
  if (!/^https?:\/\/\S+$/i.test(t)) return text;
  let u;
  try {
    u = new URL(t);
  } catch (_) {
    return text;
  }
  const host = u.hostname.toLowerCase().replace(/^www\./, '');
  const is = (d) => host === d || host.endsWith('.' + d);
  const hashAt = t.indexOf('#');
  const main = hashAt < 0 ? t : t.slice(0, hashAt);
  const hash = hashAt < 0 ? '' : t.slice(hashAt);
  const qAt = main.indexOf('?');
  if (qAt < 0) return text;

  let cleaned;
  if (X_HOSTS.some(is) && /\/status(?:es)?\/\d+/.test(u.pathname)) {
    // Una publicación de X (o de fxtwitter, fixupx, vxtwitter...) no necesita ningún parámetro (?s=20, ?t=..., ref_src...).
    cleaned = main.slice(0, qAt) + hash;
  } else {
    const ytVideo =
      is('youtu.be') ||
      (is('youtube.com') && (u.pathname === '/watch' || /^\/(shorts|live|embed|v)\//.test(u.pathname)));
    const extra = new Set();
    TRACKING_BY_HOST.forEach(([d, names]) => {
      if (is(d)) names.forEach((n) => extra.add(n));
    });
    const kept = main
      .slice(qAt + 1)
      .split('&')
      .filter((pair) => {
        if (!pair) return false;
        let key = pair.split('=')[0];
        try {
          key = decodeURIComponent(key);
        } catch (_) {}
        key = key.toLowerCase();
        if (ytVideo) return YOUTUBE_KEEP.has(key);
        return !(key.startsWith('utm_') || TRACKING_PARAMS.has(key) || extra.has(key));
      });
    cleaned = main.slice(0, qAt) + (kept.length ? '?' + kept.join('&') : '') + hash;
  }
  return cleaned === t ? text : cleaned;
}

// "Reparar embeds": cambia el dominio de las publicaciones compatibles por el servicio que
// arregla su vista previa. Solo se sustituye el dominio; la ruta, los parámetros y el # se
// conservan tal cual. Los dominios ya reparados no se vuelven a tocar (sin conversiones dobles).
// "Limpiar enlaces" va antes en el proceso (si está activado), así nada deshace la limpieza.

// X / Twitter: solo publicaciones (/usuario/status/<id>). Perfiles, búsquedas, etc. no se tocan.
const X_POST_PATH = /^\/[^/]+(?:\/web)?\/status\/\d+(?:\/|$)/;
function convertXUrl(text) {
  const t = String(text || '').trim();
  if (!/^https?:\/\/\S+$/i.test(t)) return text;
  let u;
  try {
    u = new URL(t);
  } catch (_) {
    return text;
  }
  if (!['x.com', 'www.x.com', 'mobile.x.com', 'twitter.com', 'www.twitter.com', 'mobile.twitter.com'].includes(u.hostname.toLowerCase())) return text;
  if (!X_POST_PATH.test(u.pathname)) return text;
  const converted = t.replace(/^(https?:\/\/)(?:(?:www|mobile)\.)?(?:x|twitter)\.com(?=[/?#:]|$)/i, '$1fxtwitter.com');
  return converted === t ? text : converted;
}

// TikTok: publicaciones canónicas (/@usuario/video|photo/<id>), enlaces móviles cortos
// (vm./vt.tiktok.com/...) y enlaces cortos (/t/..., /v/...html, /embed/..., /share/video/...).
// En vm./vt. se conserva el subdominio: vm.tiktok.com/XXX -> vm.tiktokfix.com/XXX.
const TIKTOK_POST_PATH = /^\/@[^/]+\/(?:video|photo)\/\d+(?:\/|$)/;
const TIKTOK_EXTRA_PATH = /^\/(?:t\/[A-Za-z0-9_-]+|v\/\d+\.html|embed\/|share\/video\/\d+)/;
function convertTikTokUrl(text) {
  const t = String(text || '').trim();
  if (!/^https?:\/\/\S+$/i.test(t)) return text;
  let u;
  try {
    u = new URL(t);
  } catch (_) {
    return text;
  }
  const host = u.hostname.toLowerCase();
  const shortHost = host === 'vm.tiktok.com' || host === 'vt.tiktok.com';
  if (!['tiktok.com', 'www.tiktok.com', 'm.tiktok.com', 'vm.tiktok.com', 'vt.tiktok.com'].includes(host)) return text;
  if (!TIKTOK_POST_PATH.test(u.pathname) && !TIKTOK_EXTRA_PATH.test(u.pathname) && !(shortHost && u.pathname.length > 1)) return text;
  const converted = t.replace(
    /^(https?:\/\/)(?:(vm|vt)\.|(?:www|m)\.)?tiktok\.com(?=[/?#:]|$)/i,
    (_, proto, sub) => proto + (sub ? sub.toLowerCase() + '.' : '') + 'tiktokfix.com'
  );
  return converted === t ? text : converted;
}

// Instagram: solo publicaciones (/p/...), Reels (/reel/...) y vídeos (/tv/...). Perfiles,
// historias, explorar, etc. se devuelven tal cual.
const INSTAGRAM_POST_PATH = /^\/(?:[\w.]+\/)?(?:p|reel|tv)\/[A-Za-z0-9_-]+(?:\/|$)/;
function convertInstagramUrl(text) {
  const t = String(text || '').trim();
  if (!/^https?:\/\/\S+$/i.test(t)) return text;
  let u;
  try {
    u = new URL(t);
  } catch (_) {
    return text;
  }
  if (!['instagram.com', 'www.instagram.com', 'm.instagram.com', 'instagr.am', 'www.instagr.am'].includes(u.hostname.toLowerCase())) return text;
  if (!INSTAGRAM_POST_PATH.test(u.pathname)) return text;
  const converted = t.replace(/^(https?:\/\/)(?:(?:www|m)\.)?(?:instagram\.com|instagr\.am)(?=[/?#:]|$)/i, '$1oginstagram.com');
  return converted === t ? text : converted;
}

// Aplica las plataformas activas de "Reparar embeds". Cada enlace solo puede coincidir con una.
function repairEmbedUrl(text, enabled) {
  let out = text;
  if (enabled && enabled.x) out = convertXUrl(out);
  if (enabled && enabled.tiktok) out = convertTikTokUrl(out);
  if (enabled && enabled.instagram) out = convertInstagramUrl(out);
  return out;
}
