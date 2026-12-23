// Lee el portapapeles cada segundo (texto o imagen) y avisa al service worker cuando cambia.
const box = document.getElementById('box');

let lastSig = null; // null = primera lectura: lo que ya había al arrancar no se guarda
let lastReadAt = Date.now(); // momento de la lectura anterior (para saber si el foco cambió entretanto)
let snapshot = null;
let busy = false;
let captureImages = true;
let imageMode = 'save'; // Ajustes → Datos → Tamaño de las imágenes
let captureOff = false; // botón de encendido: desactivado no se lee el portapapeles

// Guarda la última firma vista y la comparte con el service worker (chrome.storage.session)
// para conservarla si este documento se recarga mientras el equipo está en reposo.
function rememberSig(sig) {
  lastSig = sig;
  chrome.runtime.sendMessage({ type: 'clip-sig', sig }).catch(() => {});
}

// El ajuste "Copiar imágenes" lo gestiona el service worker (aquí solo existe chrome.runtime).
const ready = chrome.runtime
  .sendMessage({ type: 'get-settings' })
  .then((r) => {
    if (!r) return;
    captureImages = r.captureImages !== false;
    imageMode = normalizeImageMode(r.imageMode);
    captureOff = r.captureOff === true;
    if (typeof r.lastClipSig === 'string') lastSig = r.lastClipSig;
  })
  .catch(() => {});

chrome.runtime.onMessage.addListener((msg) => {
  if (!msg || msg.type !== 'settings') return;
  if ('captureImages' in msg) {
    const next = msg.captureImages !== false;
    if (next && !captureImages) rememberSig(null); // al reactivarlo no se guarda lo que ya había
    captureImages = next;
  }
  if ('imageMode' in msg) imageMode = normalizeImageMode(msg.imageMode);
  if ('captureOff' in msg) {
    const next = msg.captureOff === true;
    if (captureOff && !next) rememberSig(null); // al reactivar no se guarda lo que ya había
    captureOff = next;
  }
});

// "Limpiar enlaces": deja en el portapapeles el enlace sin parámetros de seguimiento.
chrome.runtime.onMessage.addListener((msg) => {
  if (msg && msg.type === 'write-clipboard' && typeof msg.text === 'string') writeClipboard(msg.text, msg.expect);
});

async function writeClipboard(text, expect) {
  await new Promise((r) => setTimeout(r, 300)); // deja que el navegador (y otras extensiones) terminen su copia
  while (busy) await new Promise((r) => setTimeout(r, 50)); // no pisar una lectura en curso
  busy = true;
  try {
    // Si el portapapeles ya no tiene lo que se copió, otra cosa lo cambió: no se pisa.
    if (typeof expect === 'string') {
      snapshot = null;
      box.value = '';
      box.focus();
      document.execCommand('paste');
      if (!snapshot || (snapshot.text || '').trim() !== expect.trim()) return;
    }
    box.value = text;
    box.focus();
    box.select();
    if (document.execCommand('copy')) rememberSig('t:' + text); // no se vuelve a detectar como copia nueva
  } catch (e) {
    console.warn('DXZ Clipboard (escritura):', e);
  } finally {
    box.value = '';
    busy = false;
  }
}

// execCommand('paste') lanza este evento de forma síncrona con el contenido del portapapeles.
document.addEventListener(
  'paste',
  (e) => {
    e.preventDefault();
    const cd = e.clipboardData;
    if (!cd) return;
    const text = cd.getData('text/plain') || '';
    const html = cd.getData('text/html') || '';
    const hasFile = Array.from(cd.types || []).includes('Files');
    // El texto manda (así copiar celdas de una hoja guarda texto y no una captura),
    // salvo que sea una imagen copiada desde una web: Brave añade entonces su URL como texto.
    const asImage = hasFile && isImageClipboard(text, html);
    let file = null;
    if (asImage) {
      file = Array.from(cd.files || []).find((f) => f.type.startsWith('image/')) || null;
    }
    snapshot = { text, hasFile, asImage, file, fromWeb: /<img\b/i.test(html) };
  },
  true
);

async function tick() {
  if (captureOff) return; // desactivado: no se lee el portapapeles
  if (busy) return;
  busy = true;
  try {
    await ready; // espera a conocer la última firma guardada antes de leer
    const since = lastReadAt;
    lastReadAt = Date.now();

    snapshot = null;
    box.value = '';
    box.focus();
    document.execCommand('paste');
    const s = snapshot;
    if (!s) return;
    if (captureOff) return; // se apagó mientras se leía

    let sig = '';
    if (s.asImage) {
      if (!captureImages) return; // «Detectar imágenes» desactivado
      if (s.file) sig = 'i:' + (await sha256Hex(await s.file.arrayBuffer()));
    } else if (s.text) {
      sig = 't:' + s.text;
    }

    if (captureOff) return; // se apagó durante la lectura de la imagen
    // Portapapeles vacío o ilegible. Solo fija la base si aún no había ninguna copia conocida
    // (arranque o reactivación con el portapapeles vacío). Si ya había una, una lectura vacía
    // pasajera (p. ej. al volver del modo reposo o con la sesión bloqueada) no la borra, para
    // no volver a detectar como nueva la copia que ya estaba.
    if (!sig) {
      if (lastSig === null) rememberSig('');
      return;
    }
    if (lastSig === null) {
      rememberSig(sig);
      return;
    }
    if (sig === lastSig) return;
    rememberSig(sig);

    if (s.file) {
      // El modo se vuelve a pedir justo antes de guardar, para no depender de que llegara el último aviso.
      try {
        const r = await chrome.runtime.sendMessage({ type: 'get-settings' });
        if (r) imageMode = normalizeImageMode(r.imageMode);
      } catch (_) {}
      if (captureOff) return; // se apagó mientras se consultaban los ajustes
      const meta = await ingestImage(s.file, imageMode);
      chrome.runtime.sendMessage({ type: 'clipboard-image', ...meta, fromWeb: s.fromWeb, since }).catch(() => {});
    } else {
      chrome.runtime.sendMessage({ type: 'clipboard-poll', text: s.text, since }).catch(() => {});
    }
  } catch (e) {
    console.warn('DXZ Clipboard (lectura):', e);
  } finally {
    busy = false;
  }
}

setInterval(tick, 1000);

// Copia de seguridad automática: el service worker no puede crear archivos Blob, así que se
// construye aquí (mismo formato que "Exportar") y se le devuelve una URL para descargarla.
const blobToDataUrl = (blob) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });

async function buildBackup(items, tagList, settings) {
  const out = [];
  for (const item of items) {
    const copy = { ...item };
    if (item.imageId) {
      const rec = await getImage(item.imageId);
      if (!rec) continue; // imagen perdida: no se incluye
      copy.imageData = await blobToDataUrl(rec.full);
    }
    out.push(copy);
  }
  const data = { app: 'dxz-clipboard', format: 1, exported: Date.now(), tags: tagList || [], settings: settings || {}, items: out };
  const url = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
  setTimeout(() => URL.revokeObjectURL(url), 5 * 60 * 1000);
  return url;
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || msg.type !== 'make-backup' || !Array.isArray(msg.items)) return;
  buildBackup(msg.items, msg.tagList, msg.settings).then(
    (url) => sendResponse({ url }),
    () => sendResponse({})
  );
  return true; // respuesta asíncrona
});
