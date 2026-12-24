// Motor de traducciones de DXZ Clipboard. Los textos viven en i18n/es.js e i18n/en.js.
(function (root) {
  const SUPPORTED = ['es', 'en'];
  const FALLBACK = 'en';
  const NAMES = { es: 'Español', en: 'English' };

  // Banderas en SVG (mismo viewBox para las dos). Las esquinas redondeadas se aplican por CSS.
  const FLAGS = {
    es:
      '<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect width="24" height="16" fill="#AA151B"/>' +
      '<rect y="4" width="24" height="8" fill="#F1BF00"/>' +
      '<rect x="6" y="6.2" width="3" height="3.6" rx="0.5" fill="#AA151B"/>' +
      '<rect x="6.6" y="5.7" width="1.8" height="1" rx="0.3" fill="#F1BF00"/>' +
      '</svg>',
    en:
      '<svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect width="24" height="16" fill="#012169"/>' +
      '<path d="M0 0l24 16M24 0L0 16" stroke="#fff" stroke-width="3.2"/>' +
      '<path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.2"/>' +
      '<path d="M12 0v16M0 8h24" stroke="#fff" stroke-width="5.4"/>' +
      '<path d="M12 0v16M0 8h24" stroke="#C8102E" stroke-width="3.2"/>' +
      '</svg>'
  };

  let current = FALLBACK;

  function normalize(value) {
    const v = String(value || '').trim().toLowerCase();
    if (!v) return '';
    if (v === 'es' || v.startsWith('es-') || v.startsWith('es_')) return 'es';
    if (v === 'en' || v.startsWith('en-') || v.startsWith('en_')) return 'en';
    return '';
  }

  function detectBrowserLanguage() {
    let raw = '';
    try {
      if (typeof chrome !== 'undefined' && chrome.i18n && chrome.i18n.getUILanguage) {
        raw = chrome.i18n.getUILanguage() || '';
      }
    } catch (_) {}
    if (!raw) {
      try {
        if (typeof navigator !== 'undefined') {
          raw = navigator.language || (navigator.languages && navigator.languages[0]) || '';
        }
      } catch (_) {}
    }
    return normalize(raw) || FALLBACK;
  }

  function setLanguage(value) {
    current = normalize(value) || detectBrowserLanguage();
    return current;
  }

  function getLanguage() {
    return current;
  }

  async function resolveLanguage() {
    let stored = '';
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        const data = await chrome.storage.local.get('language');
        stored = data ? data.language : '';
      }
    } catch (_) {}
    return setLanguage(stored || detectBrowserLanguage());
  }

  function dict(lang) {
    return (root.DXZ_LOCALES && root.DXZ_LOCALES[lang]) || {};
  }

  function has(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function lookup(lang, key, params) {
    const table = dict(lang);
    const hasCount = params && params.count !== undefined && params.count !== null;
    if (hasCount) {
      let form = 'other';
      try {
        form = new Intl.PluralRules(lang).select(Number(params.count));
      } catch (_) {}
      const variants = [key + '.' + form, key + '.other', key + '.one', key];
      for (const k of variants) if (has(table, k)) return table[k];
      return undefined;
    }
    return has(table, key) ? table[key] : undefined;
  }

  // t('clave', { count: 2, name: '...' }). Con count elige la variante .one / .other.
  function t(key, params) {
    const p = params || {};
    let value = lookup(current, key, p);
    if (value === undefined && current !== FALLBACK) value = lookup(FALLBACK, key, p);
    if (value === undefined && current !== 'es') value = lookup('es', key, p);
    if (value === undefined) return String(key);
    return String(value).replace(/\{(\w+)\}/g, (m, name) =>
      has(p, name) ? String(p[name]) : m
    );
  }

  function all(rootNode, selector) {
    const nodes = [...rootNode.querySelectorAll(selector)];
    if (rootNode.nodeType === 1 && rootNode.matches(selector)) nodes.unshift(rootNode);
    return nodes;
  }

  // Traduce el HTML estático mediante atributos data-i18n*.
  function apply(rootNode) {
    const scope = rootNode || document;
    all(scope, '[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    all(scope, '[data-i18n-html]').forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    all(scope, '[data-i18n-title]').forEach((el) => {
      el.title = t(el.dataset.i18nTitle);
    });
    all(scope, '[data-i18n-aria-label]').forEach((el) => {
      el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel));
    });
    all(scope, '[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    });
  }

  function flag(code) {
    return FLAGS[normalize(code)] || '';
  }

  function name(code) {
    return NAMES[normalize(code)] || NAMES[FALLBACK];
  }

  root.DXZ_I18N = {
    supported: SUPPORTED.slice(),
    normalize,
    detectBrowserLanguage,
    setLanguage,
    getLanguage,
    resolveLanguage,
    t,
    apply,
    flag,
    name
  };
})(typeof globalThis !== 'undefined' ? globalThis : self);
