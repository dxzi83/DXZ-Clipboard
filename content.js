// Detecta cuando copias o cortas texto en una página y se lo envía al service worker.
(() => {
  const MAX_CHARS = 20000;
  const t = (key, params) => DXZ_I18N.t(key, params);

  // Idioma de los avisos en página: primero el guardado en Ajustes y, si no hay, el del navegador.
  try {
    DXZ_I18N.setLanguage(null);
    DXZ_I18N.resolveLanguage().catch(() => {});
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === 'local' && changes.language) {
        DXZ_I18N.setLanguage(changes.language.newValue || null);
      }
    });
  } catch (_) {}

  // El ajuste "Animaciones" de la extensión manda: no se usa prefers-reduced-motion del sistema.
  let animationsOn = true;
  try {
    chrome.storage.local
      .get({ animations: true })
      .then((d) => {
        animationsOn = d.animations !== false;
      })
      .catch(() => {});
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === 'local' && changes.animations) {
        animationsOn = changes.animations.newValue !== false;
      }
    });
  } catch (_) {}

  const isPasswordField = (el) => !!el && el.tagName === 'INPUT' && el.type === 'password';

  function selectedText() {
    const el = document.activeElement;

    if (el && (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT')) {
      try {
        if (el.selectionStart != null && el.selectionEnd > el.selectionStart) {
          return el.value.slice(el.selectionStart, el.selectionEnd);
        }
      } catch (_) {
        /* algunos tipos de input no permiten leer la selección */
      }
    }
    return String(window.getSelection() || '');
  }

  function previewImage() {
    if (window !== window.top) return '';
    const meta = document.querySelector(
      'meta[property="og:image"], meta[name="twitter:image"]'
    );
    if (!meta || !meta.content) return '';
    try {
      return new URL(meta.content, location.href).href;
    } catch (_) {
      return '';
    }
  }

  // Google Docs mantiene el texto seleccionado en un iframe oculto y lanza eventos de copia
  // por su cuenta, sin que el usuario copie nada. Allí no se captura desde la página:
  // las copias reales las detecta el vigilante del portapapeles.
  const IGNORE_HOSTS = ['docs.google.com'];

  // Copias en curso: se espera a que termine el evento para leer el texto definitivo que la web
  // haya podido escribir en el portapapeles (por ejemplo, una respuesta convertida a Markdown).
  const copyEvents = new WeakMap();

  function onCopyCapture(e) {
    if (e && e.isTrusted === false) return; // evento sintético lanzado por la web
    if (IGNORE_HOSTS.includes(location.hostname)) return;
    const rec = {
      text: selectedText(),
      password: isPasswordField(document.activeElement)
    };
    copyEvents.set(e, rec);
    setTimeout(() => finishCopy(rec), 0);
  }

  // En fase de burbuja y registrado tras la carga: así se lee el texto que la propia web haya
  // dejado en el portapapeles, y no solo la selección original. Si la web no lo cambia, getData
  // devuelve vacío y se usa la selección.
  function onCopyBubble(e) {
    const rec = copyEvents.get(e);
    if (!rec || !e.clipboardData) return;
    try {
      const finalText = e.clipboardData.getData('text/plain');
      if (finalText && finalText.trim()) rec.text = finalText;
    } catch (_) {}
  }

  function listenCopyBubble() {
    window.addEventListener('copy', onCopyBubble);
    window.addEventListener('cut', onCopyBubble);
  }
  if (document.readyState === 'complete') setTimeout(listenCopyBubble, 0);
  else window.addEventListener('load', () => setTimeout(listenCopyBubble, 0), { once: true });

  async function finishCopy(rec) {
    const text = rec.text;
    if (!text.trim()) return;
    try {
      // "Detectar campos de contraseñas": si está desactivado, lo copiado de un campo de
      // contraseña no se guarda (ni aquí ni cuando lo detecte el vigilante del portapapeles).
      if (rec.password) {
        const { capturePasswords = false } = await chrome.storage.local.get('capturePasswords');
        if (!capturePasswords) {
          chrome.runtime.sendMessage({ type: 'pw-block', text: text.slice(0, MAX_CHARS) }).catch(() => {});
          return;
        }
      }
      const singleLink = /^https?:\/\/\S+$/i.test(text.trim());
      chrome.runtime
        .sendMessage({
          type: 'clip',
          text: text.slice(0, MAX_CHARS),
          // La imagen de la página solo acompaña a un enlace copiado, no a texto suelto.
          image: singleLink ? previewImage() : ''
        })
        .catch(() => {});
    } catch (_) {
      /* la extensión se recargó; ignorar */
    }
  }

  // En window y en fase de captura: llegamos antes que los scripts de la propia web.
  // Un clic derecho reciente ayuda a saber de qué pestaña viene un "Copiar imagen"
  // o "Copiar dirección del enlace", que el navegador hace sin avisar a la página.
  window.addEventListener(
    'contextmenu',
    () => {
      try {
        chrome.runtime.sendMessage({ type: 'ctx' }).catch(() => {});
      } catch (_) {
        /* la extensión se recargó; ignorar */
      }
    },
    true
  );

  // "Notificaciones": el service worker pide mostrar lo copiado. Dentro de un shadow DOM para que
  // los estilos de la web no le afecten. Solo en el marco principal.
  function showNotice(d) {
    if (window !== window.top || !document.documentElement) return;
    const old = document.getElementById('dxz-clipboard-notice');
    if (old) old.remove();
    const host = document.createElement('div');
    host.id = 'dxz-clipboard-notice';
    host.style.cssText = 'all:initial;position:fixed;top:16px;left:16px;z-index:2147483647;pointer-events:none;';
    const root = host.attachShadow({ mode: 'closed' });
    const style = document.createElement('style');
    style.textContent =
      '*{box-sizing:border-box}' +
      '.n{position:relative;width:340px;display:grid;grid-template-columns:34px 1fr auto;gap:10px;padding:10px;border-radius:10px;' +
      'background:#1b1e26;color:#e7e9ee;border:1px solid #2a2e39;box-shadow:0 10px 28px rgba(0,0,0,.4);' +
      'font:13px/1.45 system-ui,"Segoe UI",Roboto,sans-serif;opacity:0;transform:translateY(-6px);' +
      (animationsOn ? 'transition:opacity .15s,transform .15s}' : '}') +
      '.n.show{opacity:1;transform:none}' +
      '.n.mark{border-left:2px solid var(--c)}' +
      '.f{width:34px;height:34px;display:grid;place-items:center;border-radius:9px;background:#2a2f3b;overflow:hidden;font-weight:600;color:#8a91a1}' +
      '.f svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
      '.f img{width:20px;height:20px;border-radius:4px}' +
      '.c{min-width:0}' +
      '.m{display:flex;align-items:center;gap:6px;color:#8a91a1;font-size:11.5px;white-space:nowrap}' +
      '.m .h{overflow:hidden;text-overflow:ellipsis;color:#b9bfcc}' +
      '.ok{margin-left:auto;display:inline-flex;align-items:center;gap:3px;color:#3ecf8e;font-weight:600}' +
      '.ok svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}' +
      '.chip{max-width:90px;padding:0 7px;border:1px solid var(--c);border-radius:99px;color:var(--c);font-size:10.5px;line-height:16px;overflow:hidden;text-overflow:ellipsis}' +
      '.pt{color:#8a91a1;font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.t{margin-top:4px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;white-space:pre-wrap}' +
      '.l{margin-top:4px;display:flex;align-items:center;gap:6px;min-width:0;color:#8fb4ff}' +
      '.l img{width:16px;height:16px;border-radius:3px;flex:none}' +
      '.l span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '.s{display:block;margin-top:6px;width:100%;height:140px;object-fit:contain;border-radius:8px;background:#2a2f3b}' +
      '.d{margin-top:4px;color:#8a91a1;font-size:11.5px}' +
      '.th{width:72px;height:56px;object-fit:cover;border-radius:8px;background:#2a2f3b}' +
      '.nt{margin-top:6px;padding:6px 8px;border-radius:8px;background:#2a2f3b;color:#b9bfcc;font-size:12px;white-space:pre-wrap;overflow-wrap:anywhere}';
    const el = (tag, cls, txt) => {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (txt != null) n.textContent = txt;
      return n;
    };
    const img = (src, cls) => {
      const i = new Image();
      i.alt = '';
      if (cls) i.className = cls;
      i.src = src;
      i.addEventListener('error', () => i.remove());
      return i;
    };
    const color = (c) => (/^#[0-9a-f]{3,8}$/i.test(c || '') ? c : '#8a91a1');
    const box = el('div', 'n');
    const bar = d.tags && d.tags.length ? color(d.tags[0].color) : d.favorite ? '#e3b10c' : '';
    if (bar) {
      box.classList.add('mark');
      box.style.setProperty('--c', bar);
    }
    // Icono de la web de origen (o monitor si se copió fuera del navegador)
    const fav = el('div', 'f');
    if (d.fav) fav.replaceChildren(img(d.fav));
    else if (!d.host) {
      fav.innerHTML =
        '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';
    } else fav.textContent = (d.host[0] || '?').toUpperCase();
    // Contenido
    const c = el('div', 'c');
    const m = el('div', 'm');
    m.append(el('span', 'h', d.host || t('filters.outside')), el('span', null, '·'), el('span', null, t('notice.now')));
    (d.tags || []).forEach((t) => {
      const chip = el('span', 'chip', t.name);
      chip.style.setProperty('--c', color(t.color));
      m.append(chip);
    });
    const ok = el('span', 'ok');
    ok.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    ok.append(t('notice.copied'));
    m.append(ok);
    c.append(m);
    if (d.title) c.append(el('div', 'pt', d.title));
    if (d.shot) {
      c.append(img(d.shot, 's'), el('div', 'd', d.dim));
    } else if (d.dim) {
      c.append(el('div', 'd', t('notice.imageDim', { dim: d.dim })));
    } else if (d.isLink) {
      const row = el('div', 'l');
      if (d.linkIcon) row.append(img(d.linkIcon));
      row.append(el('span', null, d.text.trim()));
      c.append(row);
    } else {
      c.append(el('div', 't', d.text));
    }
    if (d.note) c.append(el('div', 'nt', d.note));
    box.append(fav, c);
    // Vista previa de la página
    if (d.thumb) box.append(img(d.thumb, 'th'));
    root.append(style, box);
    document.documentElement.appendChild(host);
    requestAnimationFrame(() => box.classList.add('show'));
    setTimeout(() => {
      box.classList.remove('show');
      setTimeout(() => host.remove(), 200);
    }, 3500);
  }

  // Aviso del atajo "Borrar historial": píldora roja (como «Eliminado») en el centro, algo abajo,
  // con "Deshacer" cuando hay algo que recuperar.
  function showClearNotice(key, canUndo) {
    if (window !== window.top || !document.documentElement) return;
    const old = document.getElementById('dxz-clipboard-clear');
    if (old) old.remove();
    const host = document.createElement('div');
    host.id = 'dxz-clipboard-clear';
    host.style.cssText = 'all:initial;position:fixed;left:50%;bottom:18%;transform:translateX(-50%);z-index:2147483647;pointer-events:none;';
    const root = host.attachShadow({ mode: 'closed' });
    const style = document.createElement('style');
    style.textContent =
      '.u{display:flex;align-items:center;gap:6px;padding:8px 16px;border-radius:99px;background:#a93230;color:#fff1f0;' +
      'font:500 13px/1.4 system-ui,"Segoe UI",Roboto,sans-serif;white-space:nowrap;box-shadow:0 6px 20px rgba(0,0,0,.35);' +
      'opacity:0;transform:translateY(8px);' +
      (animationsOn ? 'transition:opacity .15s,transform .15s}' : '}') +
      '.u.show{opacity:1;transform:none}' +
      '.u.undo{padding:4px 4px 4px 14px;pointer-events:auto}' +
      'svg{width:15px;height:15px;flex:none;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}' +
      'button{height:28px;margin-left:6px;padding:0 14px;border:0;border-radius:99px;background:#6b7280;color:#fff;font:inherit;font-weight:600;cursor:pointer}' +
      'button:hover{filter:brightness(1.1)}';
    const box = document.createElement('div');
    box.className = 'u';
    box.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>';
    const label = document.createElement('span');
    label.textContent = t(key || 'clear.deleted');
    box.append(label);
    let hideTimer;
    const hide = () => {
      box.classList.remove('show');
      setTimeout(() => host.remove(), 200);
    };
    if (canUndo) {
      box.classList.add('undo');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = t('undo.restore');
      btn.addEventListener('click', () => {
        try {
          chrome.runtime.sendMessage({ type: 'undo-clear' }).catch(() => {});
        } catch (_) {}
        btn.remove();
        box.classList.remove('undo');
        // Misma estética que el aviso «Restaurado» del popup: verde, con el icono de restaurar.
        box.style.cssText = 'padding:6px 14px;background:#1f7a4a;color:#eafff3';
        box.querySelector('svg').innerHTML = '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>';
        label.textContent = t('clear.restored');
        clearTimeout(hideTimer);
        hideTimer = setTimeout(hide, 1500);
      });
      box.append(btn);
    }
    root.append(style, box);
    document.documentElement.appendChild(host);
    requestAnimationFrame(() => box.classList.add('show'));
    hideTimer = setTimeout(hide, canUndo ? 6000 : 1800);
  }

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg && msg.lang) DXZ_I18N.setLanguage(msg.lang);
    if (msg && msg.type === 'copy-notice') showNotice(msg);
    if (msg && msg.type === 'clear-notice') showClearNotice(msg.key, !!msg.undo);
  });

  window.addEventListener('copy', onCopyCapture, true);
  window.addEventListener('cut', onCopyCapture, true);
})();
