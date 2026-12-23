const $ = (s) => document.querySelector(s);
const t = (key, params) => DXZ_I18N.t(key, params);
const list = $('#list');
const pager = $('#pager');
let lastTotal = 0;
const search = $('#q');
const pauseBtn = $('#pause');
const powerBtn = $('#power');
const favsBtn = $('#favs');
const filterBtn = $('#filter-btn');
const filterPanel = $('#filters');
const filterBadge = $('#filter-badge');
const siteSel = $('#f-site');
const daySel = $('#f-day');
const dayModeSel = $('#f-daymode');
const orderSel = $('#f-order');
const favSel = $('#f-fav');
const resetBtn = $('#f-reset');
const selectBtn = $('#select-btn');
const settingsBtn = $('#settings');
const panel = $('#panel');
const panelGearBtn = $('#panel-gear');
const themeBtns = document.querySelectorAll('[data-theme-choice]');
const imagesOpt = $('#opt-images');
const languageSel = $('#opt-language');
const sizeSel = $('#opt-size');
const clearAllBtn = $('#clear-all');
const watchOpt = $('#opt-watch');
const passOpt = $('#opt-pass');
const excludeBox = $('#opt-exclude');
const limitSel = $('#opt-limit');
const purgeSel = $('#opt-purge');
const usageEl = $('#usage');
const exportBtn = $('#export-btn');
const importBtn = $('#import-btn');
const importFile = $('#import-file');
const stateChip = $('#state');
const cleanOpt = $('#opt-clean');
const embedOpt = $('#opt-embeds');
const embedXOpt = $('#opt-embed-x');
const embedTikTokOpt = $('#opt-embed-tiktok');
const embedInstagramOpt = $('#opt-embed-instagram');
const embedList = $('#embed-list');
const embedToggleBtn = $('#embed-toggle');
const embedXIcon = $('#embed-ic-x');
const embedTikTokIcon = $('#embed-ic-tiktok');
const embedInstagramIcon = $('#embed-ic-instagram');
const notifyOpt = $('#opt-notify');
const animationsOpt = $('#opt-animations');
const animUiOpt = $('#opt-anim-ui');
const animItemsOpt = $('#opt-anim-items');
const animList = $('#anim-list');
const animToggleBtn = $('#anim-toggle');
const middleSel = $('#opt-middle');
const imageModeSel = $('#opt-image-mode');
const tagsGroup = $('#f-tags-group');
const tagsChips = $('#f-tags');
const tagsManageBtn = $('#f-tags-manage');
const tagsManager = $('#f-tags-manager');
const aboutVersion = $('#about-version');
const aboutLinks = document.querySelectorAll('.about-link');
const toastEl = $('#toast');
const undoBar = $('#undo');
const undoMsg = $('#undo-msg');
const undoBtn = $('#undo-btn');
const backupSel = $('#opt-backup');
const backupInfo = $('#backup-info');
const selbar = $('#selbar');
const selCount = $('#sel-count');
const selAllBtn = $('#sel-all');
const selFavBtn = $('#sel-fav');
const selTagBtn = $('#sel-tag');
const selDelBtn = $('#sel-del');
const selCancelBtn = $('#sel-cancel');
const selTags = $('#sel-tags');
const tagNewBtn = $('#tag-new');
const tagFormBox = $('#tag-form');
const tagListBox = $('#tag-list');
const tagEmpty = $('#tag-empty');
// Interruptores de Privacidad y Herramientas: se bloquean al desactivar la extensión.
const privacyToolsSwitches = [
  ...document.querySelectorAll('#panel .pane[data-pane="privacy"] .switch, #panel .pane[data-pane="tools"] .switch')
];

const svg = (inner) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
  inner +
  '</svg>';
const brandSvg = (inner) =>
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + inner + '</svg>';
const STAR = '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>';
const EYE = '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';

const GEAR = '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>';

// Iconos constantes: no contienen datos de páginas.
const ICONS = {
  zoom: svg('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/>'),
  gear: svg(GEAR),
  x: brandSvg('<path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>'),
  github: brandSvg('<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>'),
  tiktok: brandSvg('<path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>'),
  instagram: brandSvg('<path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.050-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/>'),
  arrowRight: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  pause: svg('<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>'),
  play: svg('<path d="M7 5l12 7-12 7z"/>'),
  power: svg('<path d="M12 3v9"/><path d="M6.34 6.34a8 8 0 1 0 11.32 0"/>'),
  trash: svg('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
  eye: svg(EYE),
  eyeOff: svg(EYE + '<path d="M3 3l18 18"/>'),
  star: svg(STAR),
  starFill: svg(STAR).replace('fill="none"', 'fill="currentColor"'),
  moon: svg('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>'),
  filter: svg('<path d="M3 5h18l-7 8v6l-4 2v-8z"/>'),
  ui: svg('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
  privacy: svg('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
  storage: svg('<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>'),
  dots: svg('<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>'),
  wrench: svg('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
  edit: svg('<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>'),
  tagOff: svg('<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><path d="M3 3l18 18"/>'),
  note: svg('<path d="M5 3h10l4 4v14H5z"/><path d="M15 3v4h4M8 12h8M8 16h5"/>'),
  noteOff: svg('<path d="M5 3h10l4 4v14H5z"/><path d="M3 3l18 18"/>'),
  tag: svg('<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><path d="M7 7h.01"/>'),
  download: svg('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  restore: svg('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>'),
  checkAll: svg('<path d="M9 11l3 3 8-8M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h11"/>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  pin: svg('<path d="M9 3h6l-1 6 3 4H7l3-4z"/><path d="M12 13v8"/>'),
  pinOff: svg('<path d="M9 3h6l-1 6 3 4H7l3-4z"/><path d="M12 13v8"/><path d="M3 3l18 18"/>'),
  arrowDown: svg('<path d="M12 5v14M6 13l6 6 6-6"/>'),
  arrowUp: svg('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  chevD: svg('<path d="M6 9l6 6 6-6"/>'),
  chevU: svg('<path d="M6 15l6-6 6 6"/>'),
  external: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>')
};

ICONS.chevL = svg('<path d="M15 6l-6 6 6 6"/>'); // paginación
ICONS.chevR = svg('<path d="M9 6l6 6-6 6"/>');
ICONS.about = ICONS.info; // pestaña Acerca de los ajustes
ICONS.tools = ICONS.wrench; // pestaña Herramientas de los ajustes
ICONS.outside = ICONS.ui; // elementos copiados fuera del navegador (monitor)

aboutVersion.textContent = chrome.runtime.getManifest().version;
aboutLinks.forEach((link) => {
  const icon = ICONS[link.dataset.icon];
  if (icon) link.querySelector('.about-link-ic').innerHTML = icon;
  link.querySelector('.about-link-out').innerHTML = ICONS.external;
  link.addEventListener('click', (e) => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    chrome.tabs.create({ url: link.href });
  });
});

const NO_SITE = '__none__';
let items = [];
let paused = false;
let captureOff = false;
let watching = true;
let language = DXZ_I18N.setLanguage(null);
// Traduce ya el HTML estático con el idioma del navegador; init() aplicará el guardado.
document.documentElement.lang = language;
DXZ_I18N.apply(document);
let theme = 'dark';
let size = 'medium';
let passwords = false;
let cleanLinks = false;
// "Reparar embeds" (interruptor principal) y una plataforma por cada conversión.
let repairEmbeds = false;
let repairEmbedsX = false;
let repairEmbedsTikTok = false;
let repairEmbedsInstagram = false;
let embedListOpen = false; // sección desplegable visible en Ajustes → Herramientas
let notifyCopy = true; // Notificaciones al copiar
let animations = true; // interruptor principal de animaciones (activo si alguna categoría lo está)
let animUi = true; // animaciones de la interfaz (paneles, menús, avisos, botones…)
let animItems = true; // animaciones de los elementos del historial (tarjetas)
let animListOpen = false; // sublista de animaciones desplegada en Ajustes → Interfaz
let imageMode = 'save'; // Ajustes → Datos → Tamaño de las imágenes
let middleAction = 'delete'; // 'delete' = borrar elemento (predeterminado), 'open' = abrir enlace en pestaña nueva
let excluded = [];
let tagList = []; // etiquetas creadas en el gestor (existan o no en algún elemento)
let tagEdit = null; // formulario de etiqueta abierto: { key, name, color }
let tagsManagerOpen = false; // gestor de etiquetas desplegado en el filtro de etiquetas
let storageLimit = 0;
let autoDelete = 0;
let autoBackup = 0;
let lastBackup = 0;
let captureImages = true;
let toastTimer;
const thumbUrls = new Map(); // imageId -> URL de objeto de la miniatura ya cargada (se reutiliza entre dibujados)
const expanded = new Set(); // ids de tarjetas con "Ver todo" abierto
const filters = { date: 'any', day: '', dayMode: 'during', type: [], site: '', fav: 'all', tag: [], order: 'desc' };
const TAG_COLORS = ['#ef4444', '#f97316', '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#94a3b8'];
let editing = null; // { id, kind: 'text' | 'note' | 'tag', draft } mientras hay un editor abierto
let renderPending = false;
let openMenu = null;
let openSelect = null; // desplegable animado abierto ({ sel, btn, menu, options, active })
let shiftHeld = false; // tecla Shift mantenida
let shiftCard = null; // tarjeta cuya barra muestra ahora mismo las acciones de "Más opciones"
const MAX_TAGS = 6;
let selecting = false;
const selected = new Set(); // ids seleccionados en la selección múltiple
let shownIds = []; // ids visibles ahora mismo, es decir, los de la página actual (para "seleccionar todo")
const PAGE_SIZE = 100; // elementos por página
let page = 1; // página actual del historial (ya filtrado y ordenado)
let pageCount = 1;
let queryKey = null; // búsqueda + filtros de la última vez que se dibujó: si cambian, se vuelve a la página 1
let lastFiltersKey = null; // solo los filtros: si cambian, los elementos entran animados
let drawnPage = 1;
let pagerEdit = null; // { draft } mientras el número de página se está escribiendo
let selTagsOpen = false;
const bulkDraft = { name: '', color: TAG_COLORS[3] };

// ---------- utilidades ----------

function host(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch (_) {
    return '';
  }
}

function faviconUrl(pageUrl) {
  return (
    chrome.runtime.getURL('/_favicon/') +
    '?pageUrl=' + encodeURIComponent(pageUrl) +
    '&size=32'
  );
}

function isUrl(text) {
  return /^https?:\/\/\S+$/i.test(text.trim());
}

// Heurística: ¿el texto parece código? (con una pista clara basta; el texto normal no las tiene)
function isCode(text) {
  const t = String(text || '').trim();
  if (t.length < 8 || isUrl(t)) return false;
  if (/^```/.test(t)) return true;
  const strong = [
    /=>/, /[!=]==/, /<\/[a-z][\w-]*>/i, /<[a-z][\w-]*(\s+[\w:-]+=["'{][^>]*)>/i, /#include\s*[<"]/,
    /\bconsole\.(log|error|warn)\(/, /\bfunction\s*\w*\s*\(/, /\bdef\s+\w+\s*\(.*\)\s*:/,
    /\b(import|from)\s+[\w.{}*, ]+\s+(from\s+)?['"][^'"]+['"]/, /^\s*(import|from)\s+[\w.]+(\s+import\s+[\w., *]+)?\s*$/m,
    /\b(const|let|var)\s+[\w$]+\s*=/, /\b(public|private|protected|static)\s+(static\s+)?[\w<>[\]]+\s+\w+\s*[(=;]/,
    /\bSELECT\s+[\s\S]+\s+FROM\s+\w+/i, /\b(INSERT\s+INTO|CREATE\s+TABLE|DELETE\s+FROM)\b/i,
    /^\s*(if|for|while)\s*\(.*\)\s*\{?\s*$/m, /\bnpm\s+(i|install|run)\b|\bgit\s+(clone|commit|push|pull)\b|\bpip3?\s+install\b/,
    /^\s*[.#]?[\w-]+(\s+[.#]?[\w-]+)*\s*\{\s*[\w-]+\s*:\s*[^;]+;/m
  ];
  if (strong.some((re) => re.test(t))) return true;
  const lines = t.split('\n');
  const semi = lines.filter((l) => /[;{}]\s*$/.test(l)).length;
  const indented = lines.filter((l) => /^(\s{2,}|\t)\S/.test(l) && /[(){}[\];=]/.test(l)).length;
  return semi >= 2 || (lines.length >= 3 && indented >= 2 && semi >= 1);
}

// Tipo de contenido (excluyentes): image | link | code | text
function kindOf(item) {
  if (item.imageId) return 'image';
  if (isUrl(item.text || '')) return 'link';
  if (isCode(item.text)) return 'code';
  return 'text';
}

function formatBytes(n) {
  if (!n) return '';
  if (n < 1024 * 1024) return Math.max(1, Math.round(n / 1024)) + ' KB';
  return (n / 1024 / 1024).toFixed(1) + ' MB';
}

let rtf = new Intl.RelativeTimeFormat(language, { numeric: 'auto' });
function timeAgo(ts) {
  const s = Math.round((ts - Date.now()) / 1000);
  const abs = Math.abs(s);
  if (abs < 45) return t('time.now');
  if (abs < 3600) return rtf.format(Math.round(s / 60), 'minute');
  if (abs < 86400) return rtf.format(Math.round(s / 3600), 'hour');
  return rtf.format(Math.round(s / 86400), 'day');
}

function toast(msg, ok = false, icon = 'check', dark = false) {
  if (ok) {
    toastEl.innerHTML = ICONS[icon] || ICONS.check;
    toastEl.append(msg);
  } else {
    toastEl.textContent = msg;
  }
  toastEl.classList.toggle('ok', ok);
  toastEl.classList.toggle('dark', dark);
  // Reinicia la animación aunque ya hubiera un mensaje visible.
  toastEl.classList.remove('show');
  void toastEl.offsetWidth;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1400);
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function iconButton(svgMarkup, label, onClick) {
  const b = el('button', 'icon-btn');
  b.innerHTML = svgMarkup;
  b.title = label;
  b.setAttribute('aria-label', label);
  b.addEventListener('click', (e) => {
    e.stopPropagation();
    onClick();
  });
  return b;
}

// ---------- desplegables animados ----------
// Los <select> nativos no permiten animar su lista. Se conserva el <select> original (oculto)
// como fuente de verdad y se muestra un botón propio que abre una lista animada. El ajuste
// "Animaciones" desactiva el movimiento mediante html[data-anim="off"].

const SELECT_MENU_ID = 'select-menu';

function syncSelectTrigger(sel) {
  const wrap = sel.closest('.select-wrap');
  if (!wrap) return;
  const btn = wrap.querySelector('.select-trigger');
  const label = wrap.querySelector('.select-label');
  const sizer = wrap.querySelector('.select-sizer');
  const opt = sel.options[sel.selectedIndex];
  const text = opt ? opt.textContent : '';
  const flagMarkup = opt && opt.dataset.flag ? DXZ_I18N.flag(opt.dataset.flag) : '';
  const flagEl = wrap.querySelector('.select-flag');
  if (flagEl) {
    flagEl.innerHTML = flagMarkup;
    flagEl.hidden = !flagMarkup;
    btn.classList.toggle('has-flag', !!flagMarkup);
  }
  if (label.textContent !== text) label.textContent = text;
  const texts = [...sel.options].map((o) => o.textContent);
  const sig = texts.join('\u0001');
  if (sizer.dataset.sig !== sig) {
    sizer.dataset.sig = sig;
    sizer.replaceChildren(
      ...texts.map((t) => {
        const s = document.createElement('span');
        s.textContent = t;
        return s;
      })
    );
  }
  const aria = sel.getAttribute('aria-label');
  if (aria) btn.setAttribute('aria-label', aria);
}

function setSelectActive(index, scroll = false) {
  const cur = openSelect;
  if (!cur || !cur.options.length) return;
  cur.active = Math.max(0, Math.min(index, cur.options.length - 1));
  cur.options.forEach((o, i) => o.classList.toggle('active', i === cur.active));
  const active = cur.options[cur.active];
  cur.btn.setAttribute('aria-activedescendant', active.id);
  if (!scroll) return;
  const ar = active.getBoundingClientRect();
  const mr = cur.menu.getBoundingClientRect();
  if (ar.top < mr.top) cur.menu.scrollTop -= mr.top - ar.top;
  else if (ar.bottom > mr.bottom) cur.menu.scrollTop += ar.bottom - mr.bottom;
}

function closeSelectMenu(immediate = false) {
  const cur = openSelect;
  if (!cur) return;
  openSelect = null;
  cur.btn.setAttribute('aria-expanded', 'false');
  cur.btn.removeAttribute('aria-activedescendant');
  const menu = cur.menu;
  if (immediate || !animUi) {
    menu.remove();
    return;
  }
  menu.classList.add('closing');
  let timer;
  let done = false;
  const end = () => {
    if (done) return;
    done = true;
    menu.removeEventListener('animationend', onEnd);
    clearTimeout(timer);
    menu.remove();
  };
  const onEnd = (e) => {
    if (e.target === menu) end();
  };
  menu.addEventListener('animationend', onEnd);
  timer = setTimeout(end, 240);
}

function chooseSelectOption(sel, value) {
  const wrap = sel.closest('.select-wrap');
  const btn = wrap && wrap.querySelector('.select-trigger');
  const changed = sel.value !== value;
  sel.value = value;
  syncSelectTrigger(sel);
  closeSelectMenu();
  if (btn && document.activeElement !== btn) btn.focus({ preventScroll: true });
  if (changed) sel.dispatchEvent(new Event('change', { bubbles: true }));
}

function openSelectMenu(sel) {
  closeSelectMenu(true);
  // Por si quedara algún menú cerrándose con animación.
  document.querySelectorAll('.select-menu').forEach((m) => m.remove());
  const wrap = sel.closest('.select-wrap');
  const btn = wrap && wrap.querySelector('.select-trigger');
  if (!btn) return;

  const menu = el('div', 'select-menu');
  menu.id = SELECT_MENU_ID;
  menu.setAttribute('role', 'listbox');
  const aria = sel.getAttribute('aria-label');
  if (aria) menu.setAttribute('aria-label', aria);
  menu.addEventListener('click', (e) => e.stopPropagation());
  menu.addEventListener('mousedown', (e) => {
    if (e.target.closest('.select-option')) e.preventDefault(); // el foco sigue en el botón
  });

  const options = [...sel.options].map((opt, i) => {
    const b = el('button', 'select-option');
    b.type = 'button';
    b.id = 'select-opt-' + i;
    b.setAttribute('role', 'option');
    b.setAttribute('aria-selected', String(opt.selected));
    b.style.setProperty('--i', String(Math.min(i, 8)));
    const main = el('span', 'select-opt-main');
    const flagMarkup = opt.dataset.flag ? DXZ_I18N.flag(opt.dataset.flag) : '';
    if (flagMarkup) {
      const flag = el('span', 'select-flag');
      flag.setAttribute('aria-hidden', 'true');
      flag.innerHTML = flagMarkup;
      main.append(flag);
    }
    main.append(el('span', 'select-opt-label', opt.textContent));
    b.append(main);
    const check = el('span', 'select-opt-check');
    check.setAttribute('aria-hidden', 'true');
    check.innerHTML = ICONS.check;
    b.append(check);
    b.addEventListener('mouseenter', () => {
      if (openSelect && openSelect.sel === sel) setSelectActive(i);
    });
    b.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      chooseSelectOption(sel, opt.value);
    });
    menu.append(b);
    return b;
  });
  if (!options.length) return;

  document.body.append(menu);

  const rect = btn.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const gap = 4;
  const margin = 6;
  menu.style.minWidth = rect.width + 'px';
  menu.style.maxWidth = Math.max(120, vw - margin * 2) + 'px';
  const menuW = menu.offsetWidth;
  const menuH = menu.offsetHeight;

  let left = rect.right - menuW;
  if (left < margin) left = Math.min(rect.left, vw - margin - menuW);
  left = Math.max(margin, Math.min(left, vw - margin - menuW));

  const below = rect.bottom + gap;
  const above = rect.top - gap - menuH;
  let top;
  let up = false;
  if (below + menuH <= vh - margin) {
    top = below;
  } else if (above >= margin) {
    up = true;
    top = above;
  } else if (rect.top - margin > vh - rect.bottom - margin) {
    up = true;
    const maxH = Math.max(80, rect.top - gap - margin);
    menu.style.maxHeight = maxH + 'px';
    top = rect.top - gap - menu.offsetHeight;
  } else {
    const maxH = Math.max(80, vh - rect.bottom - gap - margin);
    menu.style.maxHeight = maxH + 'px';
    top = below;
  }
  top = Math.max(margin, Math.min(top, vh - margin - menu.offsetHeight));
  menu.classList.toggle('up', up);
  menu.style.left = Math.round(left) + 'px';
  menu.style.top = Math.round(top) + 'px';

  openSelect = { sel, btn, menu, options, active: -1 };
  btn.setAttribute('aria-expanded', 'true');
  btn.setAttribute('aria-controls', SELECT_MENU_ID);
  setSelectActive(Math.max(0, sel.selectedIndex), true);
}

function enhanceSelect(sel) {
  if (sel.dataset.enhanced) return;
  sel.dataset.enhanced = '1';
  const wrap = el('span', 'select-wrap');
  const btn = el('button', 'select-trigger');
  btn.type = 'button';
  btn.setAttribute('role', 'combobox');
  btn.setAttribute('aria-haspopup', 'listbox');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', SELECT_MENU_ID);
  const flag = el('span', 'select-flag');
  flag.setAttribute('aria-hidden', 'true');
  flag.hidden = true;
  const label = el('span', 'select-label');
  const sizer = el('span', 'select-sizer');
  sizer.setAttribute('aria-hidden', 'true');
  const chev = el('span', 'select-chev');
  chev.setAttribute('aria-hidden', 'true');
  chev.innerHTML = ICONS.chevD;
  btn.append(flag, label, sizer, chev);

  sel.parentNode.insertBefore(wrap, sel);
  wrap.append(btn, sel);
  sel.classList.add('select-native');
  sel.tabIndex = -1;
  sel.setAttribute('aria-hidden', 'true');
  syncSelectTrigger(sel);

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (openSelect && openSelect.sel === sel) closeSelectMenu();
    else openSelectMenu(sel);
  });

  btn.addEventListener('keydown', (e) => {
    const cur = openSelect && openSelect.sel === sel ? openSelect : null;
    if (e.key === 'Escape') {
      if (!cur) return;
      e.preventDefault();
      e.stopPropagation();
      closeSelectMenu();
      return;
    }
    if (e.key === 'Tab') {
      if (cur) closeSelectMenu();
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    if (!cur) {
      openSelectMenu(sel);
      const next = openSelect;
      if (!next) return;
      if (e.key === 'Home') setSelectActive(0, true);
      else if (e.key === 'End') setSelectActive(next.options.length - 1, true);
      return;
    }
    if (e.key === 'ArrowDown') setSelectActive(cur.active + 1, true);
    else if (e.key === 'ArrowUp') setSelectActive(cur.active - 1, true);
    else if (e.key === 'Home') setSelectActive(0, true);
    else if (e.key === 'End') setSelectActive(cur.options.length - 1, true);
    else if (e.key === 'Enter' || e.key === ' ') {
      const opt = sel.options[cur.active];
      if (opt) chooseSelectOption(sel, opt.value);
    }
  });

  sel.addEventListener('change', () => syncSelectTrigger(sel));
}

[languageSel, sizeSel, limitSel, imageModeSel, purgeSel, backupSel, middleSel, siteSel, dayModeSel, orderSel, favSel].forEach(
  enhanceSelect
);

document.addEventListener('click', (e) => {
  if (!openSelect) return;
  if (openSelect.menu.contains(e.target) || openSelect.btn.contains(e.target)) return;
  closeSelectMenu();
});
window.addEventListener('resize', () => closeSelectMenu(true));
document.addEventListener(
  'scroll',
  (e) => {
    if (openSelect && !openSelect.menu.contains(e.target)) closeSelectMenu(true);
  },
  true
);

// ---------- datos ----------

async function persist() {
  await chrome.storage.local.set({ items });
}

// Al cambiar el historial en storage se conservan los mismos objetos de `items` para los
// elementos que siguen existiendo: las tarjetas reutilizadas guardan referencia a ellos y así
// sus botones siguen modificando el elemento actual.
function adoptItems(raw) {
  const next = migrateItems(raw);
  const prev = new Map(items.map((i) => [i.id, i]));
  return next.map((fresh) => {
    const old = prev.get(fresh.id);
    if (!old) return fresh;
    for (const k of Object.keys(old)) if (!(k in fresh)) delete old[k];
    Object.assign(old, fresh);
    return old;
  });
}

// Copiar desde el historial sube el elemento al principio, esté o no activada la detección
// fuera del navegador (la copia es una acción del popup, no del vigilante).
function bumpCopied(item) {
  chrome.runtime.sendMessage({ type: 'bump-item', id: item.id }).catch(() => {});
}

async function copyItem(item) {
  try {
    // Avisa al service worker: esta copia viene del historial y no debe mostrar la notificación.
    await chrome.storage.session.set({ popupCopy: { key: item.hash || item.text, time: Date.now() } }).catch(() => {});
    if (item.imageId) {
      const rec = await getImage(item.imageId);
      if (!rec) return toast(t('copy.imageMissing'));
      const png = await toPngBlob(rec.full);
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
      bumpCopied(item);
      return toast(t('copy.imageCopied'), true);
    }
    await navigator.clipboard.writeText(item.text);
    bumpCopied(item);
    toast(t('copy.done'), true);
  } catch (_) {
    toast(t('copy.failed'));
  }
}

// Ampliar imagen: la imagen guardada, a pantalla completa dentro del popup. Se cierra con clic o Escape.
async function zoomImage(item) {
  try {
    const rec = await getImage(item.imageId);
    if (!rec) return toast(t('copy.imageMissing'));
    const url = URL.createObjectURL(rec.full);
    const view = el('div', 'zoomview');
    view.setAttribute('role', 'dialog');
    view.setAttribute('aria-label', t('image.zoomAria'));
    const img = document.createElement('img');
    img.alt = t('image.zoomAria');
    img.src = url;
    view.append(img);
    const close = () => {
      document.removeEventListener('keydown', onKey, true);
      view.remove();
      URL.revokeObjectURL(url);
    };
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      e.stopImmediatePropagation();
      close();
    };
    view.addEventListener('click', close);
    document.addEventListener('keydown', onKey, true);
    document.body.append(view);
  } catch (_) {
    toast(t('image.zoomFailed'));
  }
}

async function downloadImage(item) {
  try {
    const rec = await getImage(item.imageId);
    if (!rec) return toast(t('copy.imageMissing'));
    const blob = rec.full;
    const ext = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' }[blob.type] || 'png';
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const name = `dxz-imagen-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}.${ext}`;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    toast(t('image.downloading'));
  } catch (_) {
    toast(t('image.downloadFailed'));
  }
}

function openSource(item) {
  if (!/^https?:\/\//i.test(item.url || '')) return;
  chrome.tabs.create({ url: item.url });
}

async function togglePinned(item) {
  if (item.pinned) delete item.pinned;
  else item.pinned = true;
  await persist();
}

async function toggleSensitive(item) {
  if (item.sensitive) delete item.sensitive;
  else item.sensitive = true;
  await persist();
}

async function toggleFavorite(item) {
  item.favorite = !item.favorite;
  await persist();
}

const tagKey = (t) => (t && t.name ? t.name.trim().toLowerCase() : '');
const validColor = (c) => (typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c) ? c : TAG_COLORS[7]);

const itemTags = (i) => (Array.isArray(i.tags) ? i.tags.filter((t) => tagKey(t)) : []);
const tagKeys = (i) => itemTags(i).map(tagKey);

// Une etiquetas sin repetir nombres (hasta MAX_TAGS).
function mergeTags(base, extra) {
  const out = (base || []).map((t) => ({ name: t.name, color: validColor(t.color) }));
  (extra || []).forEach((t) => {
    const k = tagKey(t);
    if (!k || out.length >= MAX_TAGS || out.some((o) => tagKey(o) === k)) return;
    out.push({ name: t.name.trim().slice(0, 24), color: validColor(t.color) });
  });
  return out;
}

// Lista de etiquetas válida (sin repetir nombres) para guardar en el registro.
function sanitizeTagList(list) {
  const out = [];
  (Array.isArray(list) ? list : []).forEach((t) => {
    const name = t && typeof t.name === 'string' ? t.name.trim().slice(0, 24) : '';
    const k = name.toLowerCase();
    if (k && out.length < 200 && !out.some((o) => tagKey(o) === k)) out.push({ name, color: validColor(t.color) });
  });
  return out;
}

async function persistTags() {
  await chrome.storage.local.set({ tagList });
}

// Etiquetas conocidas (una por nombre): las creadas en el gestor y las usadas en elementos.
// Con usedOnly solo salen las que alguna tarjeta tiene puestas (para el filtro).
function knownTags(usedOnly = false) {
  const map = new Map();
  if (!usedOnly) {
    tagList.forEach((t) => {
      const k = tagKey(t);
      if (k && !map.has(k)) map.set(k, { name: t.name, color: validColor(t.color) });
    });
  }
  items.forEach((i) =>
    itemTags(i).forEach((t) => {
      const k = tagKey(t);
      if (!map.has(k)) map.set(k, { name: t.name, color: validColor(t.color) });
    })
  );
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, language));
}

function closeMenu() {
  if (openMenu) openMenu.remove();
  openMenu = null;
  document.querySelectorAll('.more-trigger.open').forEach((b) => {
    b.classList.remove('open');
    b.setAttribute('aria-expanded', 'false');
  });
}

function startEdit(item, kind) {
  closeMenu();
  let draft;
  if (kind === 'text') draft = { value: item.text };
  else if (kind === 'note') draft = { value: item.note || '' };
  else draft = { tags: mergeTags([], itemTags(item)), name: '', color: TAG_COLORS[3] };
  editing = { id: item.id, kind, draft };
  render();
}

function stopEdit() {
  editing = null;
  renderPending = false;
  render();
}

async function saveEdit(item, patch) {
  Object.keys(patch).forEach((k) => {
    if (patch[k] === undefined) delete item[k];
    else item[k] = patch[k];
  });
  editing = null;
  renderPending = false;
  await persist();
}

// Eliminar con "Deshacer": lo eliminado se guarda en memoria unos segundos.
const UNDO_MS = 7000;
let undoPending = [];
let undoTimer;
let undoHideTimer;

// Animación de salida al eliminar: las tarjetas se desvanecen y se pliegan antes de quitarse.
const leaveResolvers = new Set();
function animateCardsOut(ids) {
  if (!animItems) return Promise.resolve();
  const cards = [...list.querySelectorAll(':scope > .card')].filter(
    (c) => ids.has(c.dataset.id) && !c.classList.contains('leaving')
  );
  if (!cards.length) return Promise.resolve();
  const step = 7;
  const maxStagger = 3;
  const total = 160 + step * Math.min(cards.length - 1, maxStagger);
  return new Promise((resolve) => {
    let timer;
    let pending = cards.length;
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      leaveResolvers.delete(finish);
      resolve();
    };
    leaveResolvers.add(finish);
    const oneDone = () => {
      pending -= 1;
      if (pending <= 0) finish();
    };
    cards.forEach((card, i) => {
      card.style.setProperty('--leave-h', `${card.getBoundingClientRect().height}px`);
      card.style.setProperty('--leave-i', String(Math.min(i, maxStagger)));
      const onEnd = (e) => {
        if (e.animationName !== 'card-out') return;
        card.removeEventListener('animationend', onEnd);
        oneDone();
      };
      card.addEventListener('animationend', onEnd);
      card.classList.add('leaving');
    });
    timer = setTimeout(finish, total + 80); // respaldo por si la animación no termina
  });
}

async function deleteItems(list) {
  const ids = new Set(list.map((i) => i.id));
  const out = animateCardsOut(ids); // empieza al instante, mientras se preparan las imágenes
  ids.forEach((id) => expanded.delete(id));
  // Las imágenes se "tocan" para que la limpieza del segundo plano no las borre antes de poder deshacer.
  await Promise.all(
    list
      .filter((i) => i.imageId)
      .map(async (i) => {
        try {
          const rec = await getImage(i.imageId);
          if (rec) await putImage({ ...rec, touched: Date.now() });
        } catch (_) {}
      })
  );
  await out;
  items = items.filter((i) => !ids.has(i.id));
  undoPending.push(...list);
  await persist();
  showUndo();
}

function showUndo() {
  const n = undoPending.length;
  undoMsg.textContent = t('undo', { count: n });
  clearTimeout(undoHideTimer);
  undoBar.hidden = false;
  document.body.classList.add('has-undo');
  // Reinicia la animación de entrada si ya estaba visible o terminando de ocultarse.
  undoBar.classList.remove('show');
  void undoBar.offsetWidth;
  undoBar.classList.add('show');
  restartUndoTimer(UNDO_MS);
}

function restartUndoTimer(ms) {
  clearTimeout(undoTimer);
  undoTimer = setTimeout(hideUndo, ms);
}

function hideUndo() {
  clearTimeout(undoTimer);
  undoPending = [];
  if (undoBar.hidden) {
    document.body.classList.remove('has-undo');
    pruneThumbUrls();
    return;
  }
  undoBar.classList.remove('show');
  clearTimeout(undoHideTimer);
  if (!animUi) {
    undoBar.hidden = true;
    document.body.classList.remove('has-undo');
    pruneThumbUrls();
    return;
  }
  // Espera a que termine la animación de salida antes de ocultar la barra.
  undoHideTimer = setTimeout(() => {
    undoBar.hidden = true;
    document.body.classList.remove('has-undo');
    pruneThumbUrls();
  }, 200);
}

async function undoDelete() {
  if (!undoPending.length) return;
  const back = undoPending;
  const have = new Set(items.map((i) => i.id));
  items = [...items, ...back.filter((i) => !have.has(i.id))].sort((a, b) => b.time - a.time);
  // Se restaura antes de limpiar "deshacer" para que las miniaturas sigan en la caché.
  hideUndo();
  await persist();
  toast(t('undo.restored', { count: back.length }), true, 'restore');
}

$('#undo-ic').innerHTML = ICONS.trash;
undoBtn.addEventListener('click', undoDelete);
undoBar.addEventListener('mouseenter', () => clearTimeout(undoTimer)); // no desaparece mientras lo miras
undoBar.addEventListener('mouseleave', () => restartUndoTimer(2500));
document.addEventListener('keydown', (e) => {
  if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z' || undoBar.hidden) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '')) return;
  e.preventDefault();
  undoDelete();
});

async function removeItem(item) {
  await deleteItems([item]);
}

// ---------- interfaz ----------

// Revoca las miniaturas de imágenes que ya no están en el historial ni pendientes de deshacer.
function pruneThumbUrls() {
  const alive = new Set();
  items.forEach((i) => {
    if (i.imageId) alive.add(i.imageId);
  });
  undoPending.forEach((i) => {
    if (i.imageId) alive.add(i.imageId);
  });
  for (const [id, url] of thumbUrls) {
    if (alive.has(id)) continue;
    URL.revokeObjectURL(url);
    thumbUrls.delete(id);
  }
}

async function loadThumb(img, imageId) {
  try {
    let url = thumbUrls.get(imageId);
    if (url) {
      // La URL ya está en caché: se asigna aunque la tarjeta aún no esté en el documento.
      img.src = url;
      return;
    }
    const rec = await getImage(imageId);
    if (!rec) {
      if (img.isConnected) img.replaceWith(el('div', 'dim', t('image.unavailable')));
      return;
    }
    url = thumbUrls.get(imageId);
    if (!url) {
      url = URL.createObjectURL(rec.thumb);
      thumbUrls.set(imageId, url);
    }
    // Si la tarjeta se reconstruyó mientras se leía la imagen, la nueva ya la pedirá de la caché.
    if (img.isConnected) img.src = url;
  } catch (_) {
    img.remove();
  }
}

// "Ver todo": solo aparece si el contenido queda recortado (tres puntos).
function addMore(content, target, id) {
  const btn = el('button', 'more', t('card.viewAll'));
  btn.type = 'button';
  btn.hidden = true;
  const isOpen = expanded.has(id);
  if (isOpen) {
    target.classList.add('expanded');
    btn.textContent = t('card.viewLess');
    btn.hidden = false;
  }
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = target.classList.toggle('expanded');
    if (open) expanded.add(id);
    else expanded.delete(id);
    btn.textContent = open ? t('card.viewLess') : t('card.viewAll');
  });
  content.append(btn);
  // Se mide cuando la tarjeta ya está en el documento.
  requestAnimationFrame(() => {
    if (isOpen || target.scrollHeight > target.clientHeight + 1 || target.scrollWidth > target.clientWidth + 1 ||
        (target.lastElementChild && target.lastElementChild.scrollWidth > target.clientWidth + 1)) {
      btn.hidden = false;
    }
  });
}

// Acciones del menú de "Más opciones" (las comparten el menú y la barra ampliada de Shift).
function itemMenuActions(item) {
  const actions = [];
  if (!item.imageId) actions.push({ label: t('card.editText'), icon: ICONS.edit, run: () => startEdit(item, 'text') });
  const hasTags = itemTags(item).length > 0;
  actions.push({
    label: hasTags ? t('card.editTags') : t('card.addTags'),
    icon: ICONS.tag,
    run: () => startEdit(item, 'tag')
  });
  actions.push({ label: item.note ? t('card.editNote') : t('card.addNote'), icon: ICONS.note, run: () => startEdit(item, 'note') });
  actions.push({
    label: item.pinned ? t('card.unpin') : t('card.pin'),
    icon: item.pinned ? ICONS.pinOff : ICONS.pin,
    run: () => {
      closeMenu();
      togglePinned(item);
    }
  });
  actions.push({
    label: item.sensitive ? t('card.unmarkSensitive') : t('card.markSensitive'),
    icon: item.sensitive ? ICONS.eye : ICONS.eyeOff,
    run: () => {
      closeMenu();
      toggleSensitive(item);
    },
    title: t('card.sensitiveTitle')
  });
  return actions;
}

// Menú de tres puntos de cada tarjeta.
function toggleMenu(tools, item) {
  const wasOpen = openMenu && openMenu.parentNode === tools;
  closeMenu();
  if (wasOpen) return;
  const menu = el('div', 'menu');
  menu.setAttribute('role', 'menu');
  menu.addEventListener('click', (e) => e.stopPropagation());
  const trigger = tools.querySelector('.more-trigger');
  if (trigger) {
    trigger.classList.add('open');
    trigger.setAttribute('aria-expanded', 'true');
  }
  itemMenuActions(item).forEach((action) => {
    const b = el('button');
    b.type = 'button';
    b.setAttribute('role', 'menuitem');
    b.innerHTML = action.icon;
    b.append(el('span', null, action.label));
    if (action.title) b.title = action.title;
    b.addEventListener('click', action.run);
    menu.append(b);
  });
  tools.append(menu);
  openMenu = menu;
  // Si no cabe debajo, se abre hacia arriba.
  if (menu.getBoundingClientRect().bottom > window.innerHeight - 4) menu.classList.add('up');
}

// Barra ampliada con Shift: muestra directamente en la barra las acciones de "Más opciones"
// y oculta el botón de los tres puntos mientras tanto.
function restoreShiftTools(card = shiftCard) {
  if (!card) return;
  if (card.classList.contains('shift-tools-open')) {
    card.querySelectorAll('.tools .shift-tool').forEach((b) => b.remove());
    card.classList.remove('shift-tools-open');
    const more = card.querySelector('.tools .more-trigger');
    if (more) more.hidden = false;
  }
  if (shiftCard === card) shiftCard = null;
}

function showShiftTools(card) {
  if (!card || !card.isConnected || selecting) return;
  if (shiftCard === card && card.classList.contains('shift-tools-open')) return;
  if (shiftCard) restoreShiftTools(shiftCard);
  const item = items.find((i) => i.id === card.dataset.id);
  const tools = card.querySelector('.tools');
  if (!item || !tools) return;
  closeMenu();
  const dots = tools.querySelector('.more-trigger');
  tools.querySelectorAll('.shift-tool').forEach((b) => b.remove());
  const frag = document.createDocumentFragment();
  itemMenuActions(item).forEach((action) => {
    const b = iconButton(action.icon, action.label, action.run);
    if (action.title) b.title = action.title;
    b.classList.add('shift-tool');
    frag.append(b);
  });
  if (dots) {
    tools.insertBefore(frag, dots);
    dots.hidden = true;
  } else {
    tools.append(frag);
  }
  card.classList.add('shift-tools-open');
  shiftCard = card;
}

function syncShiftHover() {
  if (!shiftHeld || selecting) {
    if (shiftCard) restoreShiftTools(shiftCard);
    return;
  }
  const card = list.querySelector('.card:hover');
  if (card) showShiftTools(card);
  else if (shiftCard) restoreShiftTools(shiftCard);
}

function editorButtons(onSave, canSave) {
  const row = el('div', 'editor-btns');
  const cancel = el('button', 'ghost', t('common.cancel'));
  cancel.type = 'button';
  cancel.addEventListener('click', stopEdit);
  const save = el('button', 'ghost primary', t('common.save'));
  save.type = 'button';
  save.addEventListener('click', onSave);
  save.disabled = !canSave;
  row.append(cancel, save);
  return { row, save };
}

function buildEditor(item, ed) {
  const box = el('div', 'editor');
  box.addEventListener('click', (e) => e.stopPropagation());
  box.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Escape') {
      e.preventDefault();
      stopEdit();
    }
  });

  if (ed.kind === 'tag') {
    const draft = ed.draft;
    const current = el('div', 'chips tagpick');
    const known = el('div', 'chips tagpick');
    const nameInput = el('input', 'editor-input');
    nameInput.type = 'text';
    nameInput.maxLength = 24;
    nameInput.placeholder = t('common.newTag');
    nameInput.setAttribute('aria-label', t('common.tagName'));
    const addBtn = el('button', 'ghost', t('common.add'));
    addBtn.type = 'button';
    const inputRow = el('div', 'taginput');
    inputRow.append(nameInput, addBtn);

    const swatches = el('div', 'swatches');
    swatches.setAttribute('role', 'group');
    swatches.setAttribute('aria-label', t('common.color'));
    const sw = TAG_COLORS.map((c) => {
      const b = el('button', 'swatch');
      b.type = 'button';
      b.style.background = c;
      b.title = c;
      b.setAttribute('aria-label', t('common.colorAria', { hex: c }));
      b.addEventListener('click', () => {
        draft.color = c;
        syncSwatches();
      });
      swatches.append(b);
      return [b, c];
    });
    function syncSwatches() {
      sw.forEach(([b, c]) => b.setAttribute('aria-pressed', String(c === draft.color)));
    }

    const chipBtn = (t, label, onClick) => {
      const b = el('button', null, label);
      b.type = 'button';
      b.style.setProperty('--tag', validColor(t.color));
      b.addEventListener('click', onClick);
      return b;
    };
    function refresh() {
      current.replaceChildren(
        ...draft.tags.map((t) =>
          chipBtn(t, t.name + ' ×', () => {
            draft.tags = draft.tags.filter((o) => tagKey(o) !== tagKey(t));
            refresh();
          })
        )
      );
      current.hidden = !draft.tags.length;
      known.replaceChildren(
        ...knownTags()
          .filter((t) => !draft.tags.some((o) => tagKey(o) === tagKey(t)))
          .map((t) =>
            chipBtn(t, '+ ' + t.name, () => {
              draft.tags = mergeTags(draft.tags, [t]);
              refresh();
            })
          )
      );
      known.hidden = !known.childElementCount;
      addBtn.disabled = !nameInput.value.trim() || draft.tags.length >= MAX_TAGS;
    }
    function addTag() {
      const name = nameInput.value.trim().slice(0, 24);
      if (!name) return;
      const k = name.toLowerCase();
      const same = draft.tags.find((t) => tagKey(t) === k);
      if (same) same.color = draft.color;
      else draft.tags = mergeTags(draft.tags, [{ name, color: draft.color }]);
      nameInput.value = '';
      refresh();
    }
    const doSave = () => {
      if (nameInput.value.trim()) addTag();
      saveEdit(item, { tags: draft.tags.length ? draft.tags : undefined });
    };
    const { row } = editorButtons(doSave, true);
    addBtn.addEventListener('click', addTag);
    nameInput.addEventListener('input', refresh);
    nameInput.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      if (nameInput.value.trim()) addTag();
      else doSave();
    });
    syncSwatches();
    refresh();
    box.append(current, known, inputRow, swatches, row);
    requestAnimationFrame(() => nameInput.focus());
    return box;
  }

  const area = el('textarea', 'editor-input');
  area.rows = ed.kind === 'text' ? 6 : 3;
  area.spellcheck = ed.kind === 'note';
  area.maxLength = ed.kind === 'text' ? 20000 : 2000;
  area.placeholder = ed.kind === 'note' ? t('card.notePlaceholder') : '';
  area.setAttribute('aria-label', ed.kind === 'note' ? t('card.noteAria') : t('card.textAria'));
  area.value = ed.draft.value;
  const doSave = () => {
    const v = ed.kind === 'text' ? area.value : area.value.trim();
    if (ed.kind === 'text') {
      if (v.trim()) saveEdit(item, { text: v });
    } else {
      saveEdit(item, { note: v || undefined });
    }
  };
  const { row, save } = editorButtons(doSave, ed.kind === 'note' || !!ed.draft.value.trim());
  if (ed.kind === 'note' && item.note) {
    const del = el('button', 'ghost del-note', t('card.deleteNote'));
    del.type = 'button';
    del.addEventListener('click', () => saveEdit(item, { note: undefined }));
    row.prepend(del);
  }
  area.addEventListener('input', () => {
    ed.draft.value = area.value;
    if (ed.kind === 'text') save.disabled = !area.value.trim();
  });
  area.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      doSave();
    }
  });
  box.append(area, row);
  requestAnimationFrame(() => {
    area.focus();
    area.setSelectionRange(area.value.length, area.value.length);
  });
  return box;
}

// Clases y color de etiqueta de la tarjeta según el elemento y el modo de selección actuales.
function applyTagStyle(card, item) {
  const tags = itemTags(item);
  card.style.removeProperty('--tag');
  card.style.removeProperty('--tag-bar');
  if (!tags.length) return;
  card.style.setProperty('--tag', validColor(tags[0].color));
  if (tags.length > 1) {
    const step = 100 / tags.length;
    const stops = tags.map((t, n) => `${validColor(t.color)} ${n * step}% ${(n + 1) * step}%`);
    card.style.setProperty('--tag-bar', `linear-gradient(to bottom, ${stops.join(', ')})`);
  }
}

function syncCardClasses(card, item) {
  const tags = itemTags(item);
  card.classList.toggle('favorite', !!item.favorite);
  card.classList.toggle('pinned', !!item.pinned);
  card.classList.toggle('sensitive', !!item.sensitive);
  card.classList.toggle('tagged', tags.length > 0);
  card.classList.toggle('multitag', tags.length > 1);
  card.classList.toggle('selmode', selecting);
  card.classList.toggle('selected', selecting && selected.has(item.id));
  applyTagStyle(card, item);
}

// Cabecera de la tarjeta: web de origen, hora, etiquetas y marcas (fijado, sensible, favorito).
function buildMeta(item) {
  const meta = el('div', 'meta');
  meta.append(el('span', 'host', host(item.url) || t('filters.outside')));
  meta.append(el('span', null, '·'));
  meta.append(el('span', null, timeAgo(item.time)));
  itemTags(item).forEach((tag) => {
    const chip = el('span', 'tag-chip', tag.name);
    chip.title = t('card.tagTitle', { name: tag.name });
    chip.style.setProperty('--tag', validColor(tag.color));
    meta.append(chip);
  });
  if (item.pinned || item.sensitive || item.favorite) {
    const marks = el('span', 'marks');
    if (item.pinned) {
      const pin = el('span', 'pin-mark');
      pin.innerHTML = ICONS.pin;
      pin.title = t('card.pinned');
      marks.append(pin);
    }
    if (item.sensitive) {
      const sens = el('span', 'sens-mark');
      sens.innerHTML = ICONS.eyeOff;
      sens.title = t('card.sensitive');
      marks.append(sens);
    }
    if (item.favorite) {
      const mark = el('span', 'fav-mark');
      mark.innerHTML = ICONS.starFill;
      mark.title = t('card.favorite');
      marks.append(mark);
    }
    meta.append(marks);
  }
  return meta;
}

function syncStar(card, item) {
  const star = card.querySelector(':scope > .tools .star-btn');
  if (!star) return;
  star.innerHTML = item.favorite ? ICONS.starFill : ICONS.star;
  const label = item.favorite ? t('card.favRemove') : t('card.favAdd');
  star.title = label;
  star.setAttribute('aria-label', label);
  star.classList.toggle('fav-on', !!item.favorite);
}

function buildCard(item) {
  const card = el('article', 'card');
  syncCardClasses(card, item);
  card.dataset.id = item.id;
  const editingHere = editing && editing.id === item.id ? editing : null;
  card.tabIndex = 0;
  card.title = item.title || item.url;

  // Icono de la web de origen (o monitor si se copió fuera del navegador)
  const fav = el('div', 'fav');
  if (!item.url) {
    fav.innerHTML = ICONS.outside;
  } else {
    fav.textContent = (host(item.url)[0] || '?').toUpperCase();
    const img = new Image();
    img.alt = '';
    img.src = faviconUrl(item.url);
    img.addEventListener('load', () => fav.replaceChildren(img));
    img.addEventListener('error', () => {
      if (!item.favicon) return;
      const fallback = new Image();
      fallback.alt = '';
      fallback.referrerPolicy = 'no-referrer';
      fallback.src = item.favicon;
      fallback.addEventListener('load', () => fav.replaceChildren(fallback));
    });
  }

  // Contenido
  const content = el('div', 'content');
  content.append(buildMeta(item));

  if (item.title) content.append(el('div', 'page-title', item.title));

  if (item.imageId) {
    const shot = document.createElement('img');
    shot.className = 'shot';
    shot.alt = t('image.copiedAlt');
    // Lupa para ampliar: aparece al pasar el ratón por la tarjeta, aparte de las demás opciones.
    const shotWrap = el('div', 'shotwrap');
    const zoomBtn = iconButton(ICONS.zoom, t('image.zoom'), () => zoomImage(item));
    zoomBtn.classList.add('zoom-btn');
    shotWrap.append(shot, zoomBtn);
    content.append(shotWrap);
    // Las imágenes de más de 4 MB se guardan reducidas: se muestra lo que pesaba al copiarla
    // y, entre paréntesis, lo que ocupa lo guardado.
    const size = formatBytes(item.bytes);
    const orig = item.srcBytes && item.srcBytes > item.bytes * 1.05 ? formatBytes(item.srcBytes) : '';
    const sizeText = orig ? t('image.dimOriginalSaved', { orig, size }) : size ? t('image.dimSize', { size }) : '';
    content.append(el('div', 'dim', `${item.width} × ${item.height}${sizeText}`));
    loadThumb(shot, item.imageId);
  } else if (editingHere && editingHere.kind === 'text') {
    /* el texto se muestra en el editor */
  } else if (isUrl(item.text)) {
    const row = el('div', 'linkrow');
    const icon = new Image();
    icon.alt = '';
    icon.src = faviconUrl(item.text.trim());
    icon.addEventListener('error', () => icon.remove());
    row.append(icon, el('span', null, item.text.trim()));
    content.append(row);
    addMore(content, row, item.id);
  } else {
    const text = el('div', 'text', item.text);
    content.append(text);
    addMore(content, text, item.id);
  }

  if (item.note && !(editingHere && editingHere.kind === 'note')) {
    content.append(el('div', 'note', item.note));
  }

  if (selecting) {
    const box = el('div', 'sel-box');
    box.innerHTML = ICONS.check;
    box.setAttribute('role', 'checkbox');
    box.setAttribute('aria-checked', String(selected.has(item.id)));
    card.append(box);
  }
  card.append(fav, content);

  // Vista previa del enlace (og:image): solo para elementos que son un enlace.
  if (item.image && isUrl(item.text || '')) {
    const thumb = new Image();
    thumb.className = 'thumb';
    thumb.alt = '';
    thumb.loading = 'lazy';
    thumb.referrerPolicy = 'no-referrer';
    thumb.src = item.image;
    thumb.addEventListener('error', () => thumb.remove());
    card.append(thumb);
  }

  // Herramientas
  const tools = el('div', 'tools');
  const star = iconButton(
    item.favorite ? ICONS.starFill : ICONS.star,
    item.favorite ? t('card.favRemove') : t('card.favAdd'),
    () => toggleFavorite(item)
  );
  star.classList.add('star-btn');
  if (item.favorite) star.classList.add('fav-on');
  star.addEventListener('click', () => playIconAnim(star));
  star.addEventListener('animationend', () => star.classList.remove('pop'));
  if (/^https?:\/\//i.test(item.url || '')) {
    tools.append(iconButton(ICONS.external, t('card.openSource'), () => openSource(item)));
  }
  tools.append(star);
  if (item.imageId) tools.append(iconButton(ICONS.download, t('image.download'), () => downloadImage(item)));
  tools.append(iconButton(ICONS.trash, t('card.delete'), () => removeItem(item)));
  const moreBtn = iconButton(ICONS.dots, t('card.more'), () => toggleMenu(tools, item));
  moreBtn.classList.add('more-trigger');
  tools.append(moreBtn);
  card.append(tools);
  card.addEventListener('mouseenter', () => {
    if (shiftHeld) showShiftTools(card);
  });
  card.addEventListener('mouseleave', () => {
    if (shiftCard === card) restoreShiftTools(card);
    closeMenu();
  });

  if (editingHere) card.append(buildEditor(item, editingHere));

  // Clic central: abrir el enlace en una pestaña nueva o borrar el elemento (ver Ajustes → Interfaz).
  const isLink = !item.imageId && isUrl(item.text);
  const middleApplies = () => !selecting && (middleAction === 'delete' || isLink);
  card.addEventListener('mousedown', (e) => {
    if (e.button === 1 && middleApplies()) e.preventDefault(); // evita el cursor de desplazamiento
  });
  card.addEventListener('auxclick', (e) => {
    if (e.button !== 1 || !middleApplies()) return;
    e.preventDefault();
    if (middleAction === 'delete') removeItem(item);
    else chrome.tabs.create({ url: item.text.trim(), active: false });
  });

  const activate = () => (selecting ? toggleSelected(item) : copyItem(item));
  card.addEventListener('click', activate);
  card.addEventListener('keydown', (e) => {
    if (e.target === card && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      activate();
    }
  });

  return card;
}

// Estado de captura en la cabecera: pausa y botón de encendido.
function syncCaptureUi() {
  const off = captureOff;
  stateChip.textContent = off ? t('state.off') : t('state.paused');
  stateChip.hidden = !(off || paused);
  stateChip.classList.toggle('power-off', off);

  powerBtn.innerHTML = ICONS.power;
  powerBtn.title = off ? t('power.turnOn') : t('power.turnOff');
  powerBtn.setAttribute('aria-label', powerBtn.title);
  powerBtn.setAttribute('aria-pressed', String(off));
  powerBtn.classList.toggle('power-off', off);

  pauseBtn.innerHTML = paused ? ICONS.play : ICONS.pause;
  pauseBtn.title = off ? t('state.off') : paused ? t('header.resume') : t('header.pause');
  pauseBtn.setAttribute('aria-label', pauseBtn.title);
  pauseBtn.classList.toggle('on', paused && !off);
  pauseBtn.disabled = off;

  // Con la extensión desactivada no se pueden cambiar los interruptores de Privacidad ni Herramientas.
  privacyToolsSwitches.forEach((sw) => (sw.disabled = off));
}

// Lo que obliga a reconstruir la tarjeta (contenido y medios). El resto de cambios se aplican
// en sitio con patchCard para no recrear imágenes ni favicons.
function cardStructSig(item) {
  const textEditing = editing && editing.id === item.id && editing.kind === 'text';
  return JSON.stringify([
    item.id,
    item.text,
    item.title,
    item.url,
    item.favicon,
    item.image,
    item.imageId,
    item.width,
    item.height,
    item.bytes,
    item.srcBytes,
    textEditing ? 'text' : ''
  ]);
}

function cardStateSig(item) {
  const editingHere = editing && editing.id === item.id ? editing : null;
  return JSON.stringify([
    !!item.favorite,
    !!item.pinned,
    !!item.sensitive,
    itemTags(item),
    item.note || '',
    item.time,
    selecting,
    selected.has(item.id),
    editingHere ? editingHere.id + ':' + editingHere.kind : ''
  ]);
}

// Actualiza en sitio una tarjeta cuyo contenido y medios no han cambiado: favoritos, fijado,
// sensible, etiquetas, nota, hora, selección y editores de nota/etiquetas.
function patchCard(card, item) {
  if (shiftCard === card) restoreShiftTools(card);
  syncCardClasses(card, item);
  card.title = item.title || item.url;

  const content = card.querySelector(':scope > .content');
  const oldMeta = content && content.querySelector(':scope > .meta');
  if (content && oldMeta) content.replaceChild(buildMeta(item), oldMeta);

  let box = card.querySelector(':scope > .sel-box');
  if (selecting) {
    if (!box) {
      box = el('div', 'sel-box');
      box.innerHTML = ICONS.check;
      box.setAttribute('role', 'checkbox');
      card.prepend(box);
    }
    box.setAttribute('aria-checked', String(selected.has(item.id)));
  } else if (box) {
    box.remove();
  }

  const editingHere = editing && editing.id === item.id ? editing : null;
  const oldNote = content && content.querySelector(':scope > .note');
  if (oldNote) oldNote.remove();
  if (item.note && !(editingHere && editingHere.kind === 'note')) {
    content.append(el('div', 'note', item.note));
  }

  // El editor de texto forma parte de la estructura (cardStructSig); aquí solo se gestionan
  // los de nota y etiquetas, que se añaden y quitan sin tocar el resto de la tarjeta.
  if (!(editingHere && editingHere.kind === 'text')) {
    const oldEditor = card.querySelector(':scope > .editor');
    const oldKind = oldEditor ? oldEditor.dataset.kind || '' : '';
    const editorKind = editingHere ? editingHere.kind : '';
    if (oldEditor && oldKind !== editorKind) oldEditor.remove();
    if (editorKind && oldKind !== editorKind) {
      const editor = buildEditor(item, editingHere);
      editor.dataset.kind = editorKind;
      card.append(editor);
    }
  }

  syncStar(card, item);
}

// Entrada escalonada de las tarjetas al aplicar o quitar filtros.
function playCardsIn(cards) {
  if (!animItems || !cards.length) return;
  cards.forEach((card, i) => {
    card.classList.remove('enter');
    card.style.setProperty('--enter-i', String(Math.min(i, 12)));
  });
  void list.offsetWidth; // reinicia la animación también en las tarjetas reutilizadas
  cards.forEach((card) => card.classList.add('enter'));
}

function render() {
  pruneThumbUrls();
  closeMenu();
  closeSelectMenu();
  // Si algún elemento seleccionado ya no existe, se quita de la selección.
  for (const id of [...selected]) if (!items.some((i) => i.id === id)) selected.delete(id);

  const term = search.value.trim().toLowerCase();
  const anyFilter = activeFilterCount() > 0;
  const filtersSig = JSON.stringify(filters);
  const filtersChanged = lastFiltersKey !== null && filtersSig !== lastFiltersKey;

  const shown = items
    .filter(
      (i) =>
        (!term ||
          (i.text || '').toLowerCase().includes(term) ||
          (i.title || '').toLowerCase().includes(term) ||
          (i.note || '').toLowerCase().includes(term) ||
          tagKeys(i).some((k) => k.includes(term)) ||
          host(i.url).includes(term)) &&
        matchesFilters(i)
    )
    .sort(
      (a, b) =>
        (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || // los fijados siempre arriba
        (filters.order === 'asc' ? a.time - b.time : b.time - a.time)
    );

  // Paginación: se aplica después de la búsqueda y los filtros. Si estos cambian se vuelve a la
  // primera página; si se añaden o borran elementos, la página se ajusta al nuevo total.
  const key = JSON.stringify([term, filters]);
  if (queryKey !== null && key !== queryKey) page = 1;
  queryKey = key;
  pageCount = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  page = Math.min(Math.max(1, page), pageCount);
  const pageItems = shown.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  shownIds = pageItems.map((i) => i.id);

  // Reutiliza las tarjetas que siguen en la página (mismo nodo e imágenes ya cargadas): solo se
  // reconstruyen las que cambian de contenido o medios, y las demás se actualizan en sitio.
  const oldCards = [...list.querySelectorAll(':scope > .card')];
  const byId = new Map(oldCards.map((c) => [c.dataset.id, c]));
  const reused = new Set();
  const desired = [];
  for (const item of pageItems) {
    const structSig = cardStructSig(item);
    const stateSig = cardStateSig(item);
    const old = byId.get(item.id);
    if (old && old.__struct === structSig) {
      reused.add(old);
      if (old.__state !== stateSig) {
        patchCard(old, item);
        old.__state = stateSig;
      }
      desired.push(old);
    } else {
      const card = buildCard(item);
      card.__struct = structSig;
      card.__state = stateSig;
      desired.push(card);
    }
  }
  for (const c of oldCards) if (!reused.has(c)) c.remove();
  const placeholder = list.querySelector(':scope > .empty');
  if (placeholder) placeholder.remove();

  if (!shown.length) {
    const empty = el('div', 'empty');
    if (term || anyFilter) {
      empty.append(el('strong', null, t('empty.noResults')), t('empty.noResultsHint'));
      if (anyFilter) {
        const clear = el('button', 'ghost', t('filters.reset'));
        clear.type = 'button';
        clear.addEventListener('click', resetFilters);
        empty.append(clear);
      }
    } else {
      empty.append(
        el('strong', null, t('empty.nothing')),
        t('empty.nothingHint')
      );
    }
    list.append(empty);
  } else {
    // Coloca las tarjetas en su orden moviendo los nodos existentes (sin recrearlos).
    desired.forEach((node, i) => {
      const cur = list.children[i];
      if (cur !== node) list.insertBefore(node, cur || null);
    });
    while (list.children.length > desired.length) list.lastElementChild.remove();
  }
  if (page !== drawnPage) list.scrollTop = 0;
  drawnPage = page;
  renderPager(shown.length);

  syncCaptureUi();

  selectBtn.innerHTML = ICONS.checkAll;
  selectBtn.title = selecting ? t('sel.exit') : t('header.select');
  selectBtn.setAttribute('aria-label', selectBtn.title);
  selectBtn.setAttribute('aria-pressed', String(selecting));
  selectBtn.classList.toggle('on', selecting);

  settingsBtn.innerHTML = ICONS.gear;
  syncSelbar();
  syncFilterUi();
  syncSettingsUi();
  renderTagManager();
  syncTagManager();
  lastFiltersKey = JSON.stringify(filters);
  if (filtersChanged && shown.length) playCardsIn(desired);
  if (shiftCard && !shiftCard.isConnected) shiftCard = null;
  if (shiftHeld) requestAnimationFrame(syncShiftHover); // mantener la barra ampliada si se reconstruye la tarjeta
}

// ---------- paginación ----------

function goToPage(n) {
  const target = Math.min(Math.max(1, Math.floor(Number(n)) || 1), pageCount);
  pagerEdit = null;
  if (target === page) return renderPager();
  page = target;
  render();
}

function confirmPageJump() {
  const raw = parseInt(pagerEdit && pagerEdit.draft, 10);
  if (Number.isNaN(raw)) {
    // Campo vacío o sin número: se cancela sin cambiar de página.
    pagerEdit = null;
    return renderPager();
  }
  goToPage(raw); // por debajo de 1 o por encima del total se ajusta al límite
}

function renderPager(total = lastTotal) {
  lastTotal = total;
  const needed = total > PAGE_SIZE;
  pager.hidden = !needed;
  document.body.classList.toggle('has-pager', needed);
  if (!needed) {
    pagerEdit = null;
    pager.replaceChildren();
    return;
  }
  const hadFocus = pager.contains(document.activeElement);
  const btn = (cls, label, content, onClick) => {
    const b = document.createElement('button');
    b.type = 'button';
    if (cls) b.className = cls;
    b.title = label;
    b.setAttribute('aria-label', label);
    if (typeof content === 'string' && content.startsWith('<svg')) b.innerHTML = content;
    else b.textContent = content;
    b.addEventListener('click', onClick);
    return b;
  };
  const gap = () => el('span', 'gap', '…');
  const nodes = [];

  const prev = btn('arrow', t('pager.prev'), ICONS.chevL, () => goToPage(page - 1));
  prev.disabled = page <= 1;
  nodes.push(prev);

  if (page > 1) nodes.push(btn('', t('pager.first'), '1', () => goToPage(1)), gap());

  if (pagerEdit) {
    const wrap = el('span', 'jump');
    const input = document.createElement('input');
    input.type = 'number';
    input.min = '1';
    input.max = String(pageCount);
    input.step = '1';
    input.value = pagerEdit.draft;
    input.setAttribute('aria-label', t('pager.gotoAria', { count: pageCount }));
    input.addEventListener('input', () => {
      if (pagerEdit) pagerEdit.draft = input.value;
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        confirmPageJump();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        pagerEdit = null;
        renderPager();
      }
    });
    const go = btn('go', t('pager.go'), ICONS.check, confirmPageJump);
    wrap.append(input, go);
    // Si el foco sale de la barra sin confirmar, se cancela.
    wrap.addEventListener('focusout', (e) => {
      if (e.relatedTarget && wrap.contains(e.relatedTarget)) return;
      setTimeout(() => {
        if (pagerEdit && !wrap.contains(document.activeElement) && wrap.isConnected) {
          pagerEdit = null;
          renderPager();
        }
      }, 0);
    });
    nodes.push(wrap);
    setTimeout(() => {
      if (!input.isConnected) return;
      input.focus();
      input.select();
    }, 0);
  } else {
    const cur = btn('current', t('pager.goto'), String(page), () => {
      pagerEdit = { draft: String(page) };
      renderPager();
    });
    cur.setAttribute('aria-current', 'page');
    nodes.push(cur);
  }

  if (page < pageCount) nodes.push(gap(), btn('', t('pager.last'), String(pageCount), () => goToPage(pageCount)));

  const next = btn('arrow', t('pager.next'), ICONS.chevR, () => goToPage(page + 1));
  next.disabled = page >= pageCount;
  nodes.push(next);

  pager.replaceChildren(...nodes);
  if (hadFocus && !pagerEdit) {
    // Un botón enfocado se ha reconstruido: el foco no se pierde en el documento.
    const again = pager.querySelector('.current') || pager.querySelector('button:not(:disabled)');
    if (again) again.focus();
  }
}

// ---------- filtros ----------

function dayStart(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

// Periodo [inicio, fin) de la fecha elegida: día concreto, hoy, últimos 7 o 30 días.
function dateFilterRange(f) {
  const now = Date.now();
  if (f.day) {
    const [y, m, d] = f.day.split('-').map(Number);
    const start = new Date(y, m - 1, d).getTime();
    return [start, start + 86400000];
  }
  if (f.date === 'today') {
    const start = dayStart(now);
    return [start, start + 86400000];
  }
  if (f.date === '7d') return [now - 7 * 86400000, now];
  if (f.date === '30d') return [now - 30 * 86400000, now];
  return null;
}

function matchesFilters(i) {
  const f = filters;
  if (f.type.length && !f.type.includes(kindOf(i))) return false;
  if (f.fav === 'yes' && !i.favorite) return false;
  if (f.fav === 'no' && i.favorite) return false;
  // Varias etiquetas: coincide con cualquiera de las elegidas (o sin etiqueta si está marcada).
  if (f.tag.length) {
    const tk = tagKeys(i);
    const anyTag = f.tag.some((k) => k !== NO_SITE && tk.includes(k));
    const noTag = f.tag.includes(NO_SITE) && !tk.length;
    if (!anyTag && !noTag) return false;
  }
  if (f.site) {
    const h = host(i.url);
    if (f.site === NO_SITE ? h : h !== f.site) return false;
  }
  const range = dateFilterRange(f);
  if (range) {
    const [start, end] = range;
    if (f.dayMode === 'before') {
      if (i.time >= start) return false; // antes del periodo
    } else if (f.dayMode === 'after') {
      if (i.time < end) return false; // después del periodo
    } else if (i.time < start || i.time >= end) {
      return false; // durante el periodo
    }
  }
  return true;
}

function activeFilterCount() {
  return (
    (filters.date !== 'any' || filters.day ? 1 : 0) +
    (filters.type.length ? 1 : 0) +
    (filters.site ? 1 : 0) +
    (filters.fav !== 'all' ? 1 : 0) +
    (filters.tag.length ? 1 : 0) +
    (filters.order !== 'desc' ? 1 : 0)
  );
}

function syncFilterUi() {
  // Lista de sitios: los de los elementos guardados (más el elegido, por si ya no existe).
  const hosts = [...new Set(items.map((i) => host(i.url)).filter(Boolean))].sort();
  const hasNone = items.some((i) => !host(i.url));
  if (filters.site && filters.site !== NO_SITE && !hosts.includes(filters.site)) filters.site = '';
  if (filters.site === NO_SITE && !hasNone) filters.site = '';
  const opts = [new Option(t('filters.allSites'), '')];
  hosts.forEach((h) => opts.push(new Option(h, h)));
  if (hasNone) opts.push(new Option(t('filters.outside'), NO_SITE));
  siteSel.replaceChildren(...opts);
  siteSel.value = filters.site;
  syncSelectTrigger(siteSel);

  // Etiquetas: se reconstruyen con las que existan. El grupo sigue visible aunque no haya
  // etiquetas para poder crearlas desde «Gestionar etiquetas».
  const tags = knownTags(true);
  if (!tags.length) filters.tag = [];
  else filters.tag = filters.tag.filter((k) => k === NO_SITE || tags.some((t) => tagKey(t) === k));
  tagsGroup.hidden = false;
  tagsChips.hidden = !tags.length;
  const tagBtns = [['all', t('filters.tagsAll'), null], [NO_SITE, t('filters.tagsNone'), null]].concat(
    tags.map((t) => [tagKey(t), t.name, t.color])
  );
  tagsChips.replaceChildren(
    ...tagBtns.map(([value, label, color]) => {
      const b = el('button', color ? 'tagchip' : null, label);
      b.type = 'button';
      b.dataset.value = value;
      if (color) b.style.setProperty('--tag', color);
      return b;
    })
  );

  document.querySelectorAll('.chips').forEach((group) => {
    const key = group.dataset.filter;
    if (!key) return;
    group.querySelectorAll('button').forEach((b) => {
      const v = b.dataset.value;
      let on;
      if (key === 'date') on = !filters.day && filters.date === v;
      else if (key === 'type' || key === 'tag') on = v === 'all' ? !filters[key].length : filters[key].includes(v);
      else on = filters[key] === v;
      b.setAttribute('aria-pressed', String(on));
    });
  });
  daySel.value = filters.day;
  dayModeSel.value = filters.dayMode;
  orderSel.value = filters.order;
  favSel.value = filters.fav;
  [dayModeSel, orderSel, favSel].forEach(syncSelectTrigger);
  const dayModeBtn = dayModeSel.closest('.select-wrap').querySelector('.select-trigger');
  // «Durante / Antes / Después» vale para el día concreto y también para Hoy / 7 / 30 días.
  dayModeBtn.disabled = !filters.day && filters.date === 'any';

  const n = activeFilterCount();
  filterBadge.textContent = String(n);
  filterBadge.hidden = n === 0;
  filterBtn.classList.toggle('on', n > 0);
  resetBtn.disabled = n === 0;

  const favOnly = filters.fav === 'yes';
  favsBtn.innerHTML = favOnly ? ICONS.starFill : ICONS.star;
  favsBtn.classList.toggle('fav-on', favOnly);
  favsBtn.setAttribute('aria-pressed', String(favOnly));
  favsBtn.title = favOnly ? t('header.showAll') : t('header.favs');
  favsBtn.setAttribute('aria-label', favsBtn.title);
}

function resetFilters() {
  Object.assign(filters, { date: 'any', day: '', dayMode: 'during', type: [], site: '', fav: 'all', tag: [], order: 'desc' });
  render();
}

function setFilterPanel(open) {
  if (!open) {
    closeSelectMenu();
    // Al cerrar los filtros se pliega el gestor de etiquetas y se descarta el formulario abierto.
    if (tagsManagerOpen || tagEdit) {
      tagsManagerOpen = false;
      closeTagForm();
      syncTagManager();
    }
  }
  filterPanel.classList.toggle('open', open);
  filterBtn.setAttribute('aria-expanded', String(open));
}

// ---------- ajustes ----------

function syncSettingsUi() {
  imagesOpt.checked = captureImages;
  themeBtns.forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.themeChoice === theme))
  );
  if (languageSel) languageSel.value = language;
  sizeSel.value = size;
  watchOpt.checked = watching;
  passOpt.checked = passwords;
  cleanOpt.checked = cleanLinks;
  embedOpt.checked = repairEmbeds;
  embedXOpt.checked = repairEmbedsX;
  embedTikTokOpt.checked = repairEmbedsTikTok;
  embedInstagramOpt.checked = repairEmbedsInstagram;
  embedList.hidden = !embedListOpen;
  const embedToggleLabel = embedListOpen ? t('common.hideOptions') : t('common.showOptions');
  embedToggleBtn.title = embedToggleLabel;
  embedToggleBtn.setAttribute('aria-label', embedToggleLabel);
  embedToggleBtn.setAttribute('aria-expanded', String(embedListOpen));
  notifyOpt.checked = notifyCopy;
  animationsOpt.checked = animations;
  animUiOpt.checked = animUi;
  animItemsOpt.checked = animItems;
  animList.hidden = !animListOpen;
  const animToggleLabel = animListOpen ? t('common.hideOptions') : t('common.showOptions');
  animToggleBtn.title = animToggleLabel;
  animToggleBtn.setAttribute('aria-label', animToggleLabel);
  animToggleBtn.setAttribute('aria-expanded', String(animListOpen));
  middleSel.value = middleAction;
  imageModeSel.value = imageMode;
  limitSel.value = String(storageLimit);
  purgeSel.value = String(autoDelete);
  backupSel.value = String(autoBackup);
  backupInfo.textContent =
    t('storage.backupInfo') +
    (autoBackup && lastBackup
      ? ' ' + t('storage.backupLast', { date: new Date(lastBackup).toLocaleString(language) })
      : '');
  if (document.activeElement !== excludeBox) excludeBox.value = excluded.join('\n');
  [languageSel, sizeSel, limitSel, imageModeSel, purgeSel, backupSel, middleSel].forEach(syncSelectTrigger);
  const used = items.reduce((n, i) => n + itemSize(i), 0);
  const usedText = formatBytes(used) || '0 KB';
  usageEl.textContent =
    storageLimit && limitSel.selectedOptions[0]
      ? t('storage.usageOf', { used: usedText, limit: limitSel.selectedOptions[0].textContent })
      : usedText;
}

// Iguala el ancho de los desplegables/selectores de Interfaz y Almacenamiento al del mayor de su sección.
function syncControlWidths(pane) {
  if (!pane || !panel.classList.contains('open') || !pane.classList.contains('active')) return;
  const name = pane.dataset.pane;
  if (name !== 'ui' && name !== 'storage') return;
  const controls = [...pane.querySelectorAll('.row .select-wrap, .theme-choice')];
  if (!controls.length) return;
  pane.style.removeProperty('--control-w');
  // offsetWidth mide el ancho de maquetación: getBoundingClientRect incluiría el scale(.97)
  // de la animación de entrada del panel y dejaría los desplegables un poco estrechos.
  const max = Math.ceil(Math.max(...controls.map((c) => c.offsetWidth)));
  if (max > 0) pane.style.setProperty('--control-w', max + 'px');
}

function syncActiveControlWidths() {
  syncControlWidths(panel.querySelector('.pane.active'));
  syncTabIndicator();
}

// Coloca el indicador deslizante de la barra de secciones bajo la pestaña activa.
function syncTabIndicator() {
  const tabs = panel.querySelector('.tabs');
  const active = tabs && tabs.querySelector('button[aria-selected="true"]');
  if (!tabs || !active || !panel.classList.contains('open')) return;
  const w = active.offsetWidth;
  if (!w) return;
  tabs.style.setProperty('--tab-x', active.offsetLeft + 'px');
  tabs.style.setProperty('--tab-w', w + 'px');
}

function applySize(next) {
  size = ['small', 'medium', 'large'].includes(next) ? next : 'medium';
  document.documentElement.dataset.size = size;
  try {
    localStorage.setItem('dxz-size', size);
  } catch (_) {}
  syncActiveControlWidths();
}

function applyTheme(next) {
  theme = next === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('dxz-theme', theme);
  } catch (_) {}
}

function applyLanguage(next, rerender = true) {
  const target = next ? DXZ_I18N.normalize(next) || DXZ_I18N.detectBrowserLanguage() : DXZ_I18N.detectBrowserLanguage();
  if (rerender && target === language && document.documentElement.lang === language) return language;
  language = DXZ_I18N.setLanguage(next || null);
  rtf = new Intl.RelativeTimeFormat(language, { numeric: 'auto' });
  document.documentElement.lang = language;
  DXZ_I18N.apply(document);
  if (languageSel) {
    languageSel.value = language;
    syncSelectTrigger(languageSel);
  }
  if (rerender) {
    if (editing) editing = null;
    if (tagEdit) closeTagForm();
    closeMenu();
    closeSelectMenu(true);
    // Las tarjetas guardan textos (títulos, aria-label, «ahora», etc.): se reconstruyen con el idioma nuevo.
    const scroll = list.scrollTop;
    list.replaceChildren();
    render();
    list.scrollTop = scroll;
    if (!undoBar.hidden && undoPending.length) {
      undoMsg.textContent = t('undo', { count: undoPending.length });
    }
    syncActiveControlWidths();
  }
  return language;
}

function applyAnimations() {
  // Como en "Reparar embeds": el interruptor principal está activo si queda alguna categoría activa.
  const root = document.documentElement;
  const prevUi = root.dataset.animUi;
  animations = animUi || animItems;
  root.dataset.anim = animations ? 'on' : 'off';
  root.dataset.animUi = animUi ? 'on' : 'off';
  root.dataset.animItems = animItems ? 'on' : 'off';
  if (animUi && prevUi === 'off') {
    // Al reactivar las animaciones de interfaz, las de entrada de lo que ya está visible
    // (Ajustes, listas desplegadas, avisos…) se dan por terminadas para que no se repitan.
    document.getAnimations().forEach((a) => {
      const target = a.effect && a.effect.target;
      if (target && target.closest && target.closest('#list')) return; // las tarjetas tienen su propio ajuste
      try {
        a.finish();
      } catch (_) {}
    });
  }
  try {
    localStorage.setItem('dxz-anim', animations ? 'on' : 'off');
    localStorage.setItem('dxz-anim-ui', animUi ? 'on' : 'off');
    localStorage.setItem('dxz-anim-items', animItems ? 'on' : 'off');
  } catch (_) {}
  if (!animUi) {
    closeSelectMenu(true);
    settingsBtn.classList.remove('spin');
    panelGearBtn.classList.remove('spin');
    [favsBtn, selectBtn, pauseBtn, filterBtn, selFavBtn].forEach((b) => b.classList.remove('pop'));
    powerBtn.classList.remove('press');
    themeBtns.forEach((b) => b.classList.remove('pop'));
    document
      .querySelectorAll('.tabs button.bump, .info-btn.pop')
      .forEach((b) => b.classList.remove('bump', 'pop'));
  }
  if (!animItems) {
    list.querySelectorAll('.card.enter, .card .pop').forEach((c) => c.classList.remove('enter', 'pop'));
    [...leaveResolvers].forEach((finish) => finish()); // termina ya las salidas pendientes
  }
}

let panelCloseFinish = null;
function setPanel(open) {
  if (!open) closeSelectMenu();
  // Si había un cierre animado en curso, se cancela antes de abrir o volver a cerrar.
  if (panelCloseFinish) {
    panelCloseFinish();
    panelCloseFinish = null;
  }
  if (open) {
    setFilterPanel(false);
    // Si se cerró el panel mientras saltaba un icono, no repetir el salto al reabrirlo.
    document.querySelectorAll('.tabs button.bump').forEach((b) => b.classList.remove('bump'));
  }
  const isOpen = panel.classList.contains('open');
  if (!open && isOpen && animUi) {
    // Cierre animado: se oculta al terminar la animación.
    panel.classList.remove('open');
    settingsBtn.setAttribute('aria-expanded', 'false');
    panel.classList.add('closing');
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      panel.removeEventListener('animationend', onEnd);
      clearTimeout(timer);
      panel.classList.remove('closing');
      if (panelCloseFinish === finish) panelCloseFinish = null;
    };
    const onEnd = (e) => {
      if (e.target === panel) finish();
    };
    panelCloseFinish = finish;
    panel.addEventListener('animationend', onEnd);
    const timer = setTimeout(finish, 320);
    return;
  }
  panel.classList.toggle('open', open);
  settingsBtn.setAttribute('aria-expanded', String(open));
  if (open) syncActiveControlWidths();
}

// ---------- selección múltiple ----------

function startSelect(item) {
  closeMenu();
  editing = null;
  renderPending = false;
  selecting = true;
  selected.clear();
  if (item) selected.add(item.id);
  render();
}

function stopSelect() {
  selecting = false;
  selTagsOpen = false;
  selected.clear();
  render();
}

function toggleSelected(item) {
  if (selected.has(item.id)) selected.delete(item.id);
  else selected.add(item.id);
  const card = list.querySelector(`.card[data-id="${CSS.escape(item.id)}"]`);
  if (card) {
    card.classList.toggle('selected', selected.has(item.id));
    const box = card.querySelector('.sel-box');
    if (box) box.setAttribute('aria-checked', String(selected.has(item.id)));
  }
  syncSelbar();
}

const selectedItems = () => items.filter((i) => selected.has(i.id));

function syncSelbar() {
  document.body.classList.toggle('selmode', selecting);
  selbar.hidden = !selecting;
  if (!selecting) return;
  const n = selected.size;
  selCount.textContent = n === 0 ? t('sel.none') : n === 1 ? t('sel.one') : t('sel.many', { count: n });
  const allOn = shownIds.length > 0 && shownIds.every((id) => selected.has(id));
  selAllBtn.title = allOn ? t('sel.deselectAll') : t('sel.selectAll');
  const sel = selectedItems();
  const allFav = sel.length > 0 && sel.every((i) => i.favorite);
  selFavBtn.innerHTML = allFav ? ICONS.starFill : ICONS.star;
  selFavBtn.title = allFav ? t('sel.removeFav') : t('sel.addFav');
  selTagBtn.title = t('sel.tags');
  selDelBtn.title = t('sel.delete');
  selCancelBtn.title = t('sel.exit');
  [selAllBtn, selFavBtn, selTagBtn, selDelBtn, selCancelBtn].forEach((b) => b.setAttribute('aria-label', b.title));
  [selFavBtn, selTagBtn, selDelBtn].forEach((b) => (b.disabled = n === 0));
  selTagBtn.classList.toggle('on', selTagsOpen);
  selTags.hidden = !selTagsOpen;
  if (selTagsOpen) buildBulkTags();
}

async function addTagToSelected(tag) {
  const sel = selectedItems();
  if (!sel.length) return;
  sel.forEach((i) => (i.tags = mergeTags(itemTags(i), [tag])));
  await persist();
  toast(t('sel.tagAdded', { count: sel.length }));
}

function buildBulkTags() {
  const known = knownTags();
  const chips = el('div', 'chips tagpick');
  known.forEach((t) => {
    const b = el('button', null, '+ ' + t.name);
    b.type = 'button';
    b.style.setProperty('--tag', t.color);
    b.addEventListener('click', () => addTagToSelected(t));
    chips.append(b);
  });
  chips.hidden = !known.length;

  const nameInput = el('input', 'editor-input');
  nameInput.type = 'text';
  nameInput.maxLength = 24;
  nameInput.placeholder = t('common.newTag');
  nameInput.setAttribute('aria-label', t('common.tagName'));
  nameInput.value = bulkDraft.name;
  const addBtn = el('button', 'ghost', t('common.add'));
  addBtn.type = 'button';
  addBtn.disabled = !bulkDraft.name.trim();
  const inputRow = el('div', 'taginput');
  inputRow.append(nameInput, addBtn);

  const swatches = el('div', 'swatches');
  const sw = TAG_COLORS.map((c) => {
    const b = el('button', 'swatch');
    b.type = 'button';
    b.style.background = c;
    b.title = c;
    b.setAttribute('aria-label', t('common.colorAria', { hex: c }));
    b.addEventListener('click', () => {
      bulkDraft.color = c;
      syncSw();
    });
    swatches.append(b);
    return [b, c];
  });
  const syncSw = () => sw.forEach(([b, c]) => b.setAttribute('aria-pressed', String(c === bulkDraft.color)));
  syncSw();

  const doAdd = async () => {
    const name = nameInput.value.trim().slice(0, 24);
    if (!name) return;
    bulkDraft.name = '';
    await addTagToSelected({ name, color: bulkDraft.color });
  };
  nameInput.addEventListener('input', () => {
    bulkDraft.name = nameInput.value;
    addBtn.disabled = !nameInput.value.trim();
  });
  nameInput.addEventListener('keydown', (e) => {
    e.stopPropagation();
    if (e.key === 'Enter') {
      e.preventDefault();
      doAdd();
    }
  });
  addBtn.addEventListener('click', doAdd);

  const clear = el('button', 'ghost', t('sel.clearTags'));
  clear.type = 'button';
  clear.addEventListener('click', async () => {
    const sel = selectedItems();
    sel.forEach((i) => delete i.tags);
    await persist();
    toast(t('sel.tagsCleared', { count: sel.length }));
  });
  selTags.replaceChildren(chips, inputRow, swatches, clear);
}

selAllBtn.innerHTML = ICONS.checkAll;
selTagBtn.innerHTML = ICONS.tag;
selDelBtn.innerHTML = ICONS.trash;
selCancelBtn.innerHTML = ICONS.close;

selAllBtn.addEventListener('click', () => {
  const allOn = shownIds.length > 0 && shownIds.every((id) => selected.has(id));
  shownIds.forEach((id) => (allOn ? selected.delete(id) : selected.add(id)));
  render();
});
selFavBtn.addEventListener('click', async () => {
  const sel = selectedItems();
  if (!sel.length) return;
  playIconAnim(selFavBtn);
  const makeFav = !sel.every((i) => i.favorite);
  sel.forEach((i) => (i.favorite = makeFav));
  await persist();
  toast(t(makeFav ? 'sel.addedFav' : 'sel.removedFav', { count: sel.length }));
});
selTagBtn.addEventListener('click', () => {
  selTagsOpen = !selTagsOpen;
  syncSelbar();
});
selDelBtn.addEventListener('click', async () => {
  const sel = selectedItems();
  if (!sel.length) return;
  const favs = sel.filter((i) => i.favorite).length;
  const msg =
    t('sel.confirmDelete', { count: sel.length }) +
    (favs ? ' ' + t('sel.confirmDeleteFav', { count: favs }) : '');
  if (!confirm(msg)) return;
  selecting = false;
  selTagsOpen = false;
  selected.clear();
  await deleteItems(sel);
  render();
});
selCancelBtn.addEventListener('click', stopSelect);

// Flechas arriba/abajo: moverse entre las tarjetas (desde el buscador o entre ellas).
// Enter copia la tarjeta enfocada (o la marca, en la selección múltiple).
// Shift mantenido sobre una tarjeta: muestra en su barra las acciones de "Más opciones".
// Se escucha en fase de captura para que funcione también con el buscador o un editor activos,
// sin detener ni modificar la escritura (no se llama a preventDefault ni a stopPropagation).
document.addEventListener(
  'keydown',
  (e) => {
    if (e.key !== 'Shift' || e.repeat) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    shiftHeld = true;
    syncShiftHover();
  },
  true
);
document.addEventListener(
  'keyup',
  (e) => {
    if (e.key !== 'Shift') return;
    shiftHeld = false;
    if (shiftCard) restoreShiftTools(shiftCard);
  },
  true
);
window.addEventListener('blur', () => {
  shiftHeld = false;
  if (shiftCard) restoreShiftTools(shiftCard);
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const cards = [...list.querySelectorAll('.card')];
  if (!cards.length) return;
  if (e.target === search) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cards[0].focus();
    }
    return;
  }
  const idx = cards.indexOf(e.target);
  if (idx === -1) return;
  e.preventDefault();
  if (e.key === 'ArrowDown') cards[Math.min(idx + 1, cards.length - 1)].focus();
  else if (idx === 0) search.focus();
  else cards[idx - 1].focus();
});

// ---------- eventos ----------

search.addEventListener('input', render);
list.addEventListener('animationend', (e) => {
  if (e.animationName === 'card-in') e.target.classList.remove('enter');
});

filterBtn.insertAdjacentHTML('afterbegin', ICONS.filter);
filterBtn.addEventListener('click', () => {
  playIconAnim(filterBtn);
  const open = !filterPanel.classList.contains('open');
  if (open) setPanel(false);
  setFilterPanel(open);
});

document.querySelectorAll('.chips').forEach((group) =>
  group.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const key = group.dataset.filter;
    if (!key) return;
    const v = b.dataset.value;
    if (key === 'type' || key === 'tag') {
      // Selección múltiple: «Todos/Todas» limpia; el resto se marca y desmarca por separado.
      if (v === 'all') filters[key] = [];
      else if (filters[key].includes(v)) filters[key] = filters[key].filter((x) => x !== v);
      else filters[key] = [...filters[key], v];
    } else {
      filters[key] = v;
      if (key === 'date') filters.day = '';
    }
    render();
  })
);
orderSel.addEventListener('change', () => {
  filters.order = orderSel.value;
  render();
});
favSel.addEventListener('change', () => {
  filters.fav = favSel.value;
  render();
});
dayModeSel.addEventListener('change', () => {
  filters.dayMode = dayModeSel.value;
  render();
});
siteSel.addEventListener('change', () => {
  filters.site = siteSel.value;
  render();
});
daySel.addEventListener('change', () => {
  filters.day = daySel.value;
  if (filters.day) filters.date = 'any';
  render();
});
resetBtn.addEventListener('click', resetFilters);
favsBtn.addEventListener('click', () => {
  playIconAnim(favsBtn);
  filters.fav = filters.fav === 'yes' ? 'all' : 'yes';
  render();
});

async function setPasswords(value) {
  passwords = value;
  await chrome.storage.local.set({ capturePasswords: passwords });
  toast(passwords ? t('toast.passOn') : t('toast.passOff'), false, 'check', true);
}
selectBtn.addEventListener('click', () => {
  playIconAnim(selectBtn);
  if (selecting) stopSelect();
  else startSelect(null);
});
passOpt.addEventListener('change', () => setPasswords(passOpt.checked));

pauseBtn.addEventListener('click', async () => {
  if (captureOff) return;
  playIconAnim(pauseBtn);
  paused = !paused;
  syncCaptureUi();
  await chrome.storage.local.set({ paused });
});

powerBtn.addEventListener('click', () => {
  if (animUi) {
    // Reinicia la pulsación aunque se pulse varias veces seguidas.
    powerBtn.classList.remove('press');
    void powerBtn.offsetWidth;
    powerBtn.classList.add('press');
  }
  // El estado lo cambia el service worker (igual que el atajo) y la interfaz se actualiza
  // sola con storage.onChanged; así no hay dos copias de la lógica ni carreras con guardados.
  chrome.runtime.sendMessage({ type: 'toggle-power' }).catch(() => {});
});
powerBtn.addEventListener('animationend', () => powerBtn.classList.remove('press'));

function spinGear(btn) {
  if (!animUi) {
    btn.classList.remove('spin');
    return;
  }
  // Reinicia el giro para que también se anime si se pulsa varias veces seguidas.
  btn.classList.remove('spin');
  void btn.offsetWidth;
  btn.classList.add('spin');
}

function playIconAnim(btn) {
  // Las estrellas de las tarjetas son animaciones de "Elementos"; el resto, de "Interfaz".
  const on = btn.closest('#list') ? animItems : animUi;
  if (!on) {
    btn.classList.remove('pop');
    return;
  }
  // Reinicia la animación aunque se pulse varias veces seguidas.
  btn.classList.remove('pop');
  void btn.offsetWidth;
  btn.classList.add('pop');
}

[favsBtn, selectBtn, pauseBtn, filterBtn, selFavBtn].forEach((btn) =>
  btn.addEventListener('animationend', (e) => {
    if (e.target === btn || e.target.closest('svg') === e.target) btn.classList.remove('pop');
  })
);

settingsBtn.addEventListener('click', () => {
  const open = !panel.classList.contains('open');
  setPanel(open);
  spinGear(settingsBtn);
  // El engranaje del propio panel también gira al abrirlo, para que se vea la animación.
  if (open) spinGear(panelGearBtn);
});
settingsBtn.addEventListener('animationend', () => settingsBtn.classList.remove('spin'));

panelGearBtn.innerHTML = ICONS.gear;
panelGearBtn.addEventListener('click', () => {
  if (!panel.classList.contains('open')) return;
  // Igual que al abrir: la animación de salida empieza al instante y el engranaje gira a la vez
  // que el panel se va (en el panel y en la cabecera, para que el giro se siga viendo al salir).
  setPanel(false);
  spinGear(panelGearBtn);
  spinGear(settingsBtn);
  settingsBtn.focus();
});
panelGearBtn.addEventListener('animationend', () => panelGearBtn.classList.remove('spin'));

document.addEventListener('click', () => closeMenu());

document.addEventListener('click', (e) => {
  if (!e.target.isConnected) return; // el botón pulsado ya se reconstruyó (filtros de etiquetas)
  if (
    panel.classList.contains('open') &&
    !panel.contains(e.target) &&
    !settingsBtn.contains(e.target)
  ) {
    setPanel(false);
  }
  if (
    filterPanel.classList.contains('open') &&
    !filterPanel.contains(e.target) &&
    !filterBtn.contains(e.target)
  ) {
    setFilterPanel(false);
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (openSelect) return closeSelectMenu();
  if (openMenu) return closeMenu();
  if (panel.classList.contains('open')) {
    setPanel(false);
    settingsBtn.focus();
  } else if (filterPanel.classList.contains('open')) {
    setFilterPanel(false);
    filterBtn.focus();
  } else if (selecting) {
    stopSelect();
  }
});

themeBtns.forEach((b) => {
  b.innerHTML = b.dataset.themeChoice === 'light' ? ICONS.sun : ICONS.moon;
  b.addEventListener('animationend', () => b.classList.remove('pop'));
  b.addEventListener('click', async () => {
    applyTheme(b.dataset.themeChoice);
    syncSettingsUi();
    if (animUi) {
      themeBtns.forEach((x) => x.classList.remove('pop'));
      void b.offsetWidth;
      b.classList.add('pop');
    }
    await chrome.storage.local.set({ theme });
  });
});

sizeSel.addEventListener('change', async () => {
  applySize(sizeSel.value);
  syncSettingsUi();
  await chrome.storage.local.set({ size });
});

languageSel.addEventListener('change', async () => {
  const next = applyLanguage(languageSel.value);
  await chrome.storage.local.set({ language: next });
});

imagesOpt.addEventListener('change', async () => {
  captureImages = imagesOpt.checked;
  await chrome.storage.local.set({ captureImages });
  toast(captureImages ? t('toast.imagesOn') : t('toast.imagesOff'), false, 'check', true);
});

// ---------- secciones de ajustes ----------

const tabBtns = document.querySelectorAll('[data-tab]');
const panes = document.querySelectorAll('[data-pane]');
tabBtns.forEach((b) => {
  b.insertAdjacentHTML('afterbegin', ICONS[b.dataset.tab]);
  b.addEventListener('animationend', () => b.classList.remove('bump'));
  b.addEventListener('click', () => {
    tabBtns.forEach((t) => t.setAttribute('aria-selected', String(t === b)));
    panes.forEach((p) => p.classList.toggle('active', p.dataset.pane === b.dataset.tab));
    syncActiveControlWidths();
    if (animUi) {
      // Reinicia el salto del icono aunque se pulse la misma pestaña varias veces.
      b.classList.remove('bump');
      void b.offsetWidth;
      b.classList.add('bump');
    }
  });
});

// ---------- gestor de etiquetas (filtro de etiquetas) ----------

const tagUsage = (key) => items.filter((i) => tagKeys(i).includes(key)).length;

function syncTagManager() {
  tagsManager.hidden = !tagsManagerOpen;
  tagsManageBtn.setAttribute('aria-expanded', String(tagsManagerOpen));
  tagsManageBtn.textContent = tagsManagerOpen ? t('filters.hideManageTags') : t('filters.manageTags');
}

function renderTagManager() {
  const tags = knownTags();
  tagListBox.replaceChildren(
    ...tags.map((tag) => {
      const n = tagUsage(tagKey(tag));
      const chip = el('span', 'tagitem');
      chip.style.setProperty('--tag', tag.color);
      chip.title = t('tags.usage', { count: n });
      chip.append(
        el('span', 'tagname', tag.name),
        iconButton(ICONS.edit, t('tags.edit'), () => openTagForm(tag)),
        iconButton(ICONS.trash, t('tags.delete'), () => deleteTag(tag))
      );
      return chip;
    })
  );
  tagEmpty.hidden = tags.length > 0;
}

function closeTagForm() {
  tagEdit = null;
  tagFormBox.hidden = true;
  tagFormBox.replaceChildren();
}

function openTagForm(tag) {
  if (!tagsManagerOpen) {
    tagsManagerOpen = true;
    syncTagManager();
  }
  tagEdit = tag
    ? { key: tagKey(tag), name: tag.name, color: validColor(tag.color) }
    : { key: null, name: '', color: TAG_COLORS[3] };
  tagFormBox.hidden = false;
  tagFormBox.replaceChildren();

  const input = el('input', 'editor-input');
  input.type = 'text';
  input.maxLength = 24;
  input.placeholder = t('common.tagName');
  input.setAttribute('aria-label', t('common.tagName'));
  input.value = tagEdit.name;

  const swatches = el('div', 'swatches');
  swatches.setAttribute('role', 'group');
  swatches.setAttribute('aria-label', t('common.color'));
  const sw = TAG_COLORS.map((c) => {
    const b = el('button', 'swatch');
    b.type = 'button';
    b.style.background = c;
    b.title = c;
    b.setAttribute('aria-label', t('common.colorAria', { hex: c }));
    b.addEventListener('click', () => {
      tagEdit.color = c;
      syncSw();
    });
    swatches.append(b);
    return [b, c];
  });
  const syncSw = () => sw.forEach(([b, c]) => b.setAttribute('aria-pressed', String(c === tagEdit.color)));
  syncSw();

  const row = el('div', 'editor-btns');
  const cancel = el('button', 'ghost', t('common.cancel'));
  cancel.type = 'button';
  cancel.addEventListener('click', closeTagForm);
  const save = el('button', 'ghost primary', t('common.save'));
  save.type = 'button';
  save.disabled = !input.value.trim();
  save.addEventListener('click', saveTagForm);
  row.append(cancel, save);

  input.addEventListener('input', () => {
    tagEdit.name = input.value;
    save.disabled = !input.value.trim();
  });

  tagFormBox.append(el('div', 'tag-form-title', tagEdit.key ? t('tags.editTitle') : t('tags.newTitle')), input, swatches, row);
  input.focus({ preventScroll: true });
  tagFormBox.scrollIntoView({ block: 'nearest' });
}

async function saveTagForm() {
  if (!tagEdit) return;
  const name = tagEdit.name.trim().slice(0, 24);
  if (!name) return;
  const color = validColor(tagEdit.color);
  const newKey = name.toLowerCase();
  const oldKey = tagEdit.key;
  if (newKey !== oldKey && knownTags().some((t) => tagKey(t) === newKey)) {
    return toast(t('tags.exists'));
  }
  if (!oldKey) {
    tagList = sanitizeTagList([...tagList, { name, color }]);
    await persistTags();
    toast(t('tags.created'), false, 'check', true);
  } else {
    // Cambiar nombre o color afecta al registro y a todos los elementos que la tengan.
    tagList = sanitizeTagList([...tagList.filter((t) => tagKey(t) !== oldKey), { name, color }]);
    items.forEach((i) => {
      if (tagKeys(i).includes(oldKey)) {
        i.tags = itemTags(i).map((t) => (tagKey(t) === oldKey ? { name, color } : t));
      }
    });
    if (filters.tag.includes(oldKey)) filters.tag = [...new Set(filters.tag.map((k) => (k === oldKey ? newKey : k)))];
    await Promise.all([persist(), persistTags()]);
    toast(t('tags.updated'), false, 'check', true);
  }
  closeTagForm();
  render();
}

async function deleteTag(tag) {
  const key = tagKey(tag);
  const n = tagUsage(key);
  const msg = n ? t('tags.confirmUsed', { name: tag.name, count: n }) : t('tags.confirm', { name: tag.name });
  if (!confirm(msg)) return;
  tagList = tagList.filter((x) => tagKey(x) !== key);
  items.forEach((i) => {
    if (!tagKeys(i).includes(key)) return;
    const rest = itemTags(i).filter((x) => tagKey(x) !== key);
    if (rest.length) i.tags = rest;
    else delete i.tags;
  });
  if (filters.tag.includes(key)) filters.tag = filters.tag.filter((k) => k !== key);
  if (tagEdit && tagEdit.key === key) closeTagForm();
  await Promise.all([persist(), persistTags()]);
  toast(t('tags.deleted'), false, 'check', true);
  render();
}

tagsManageBtn.addEventListener('click', () => {
  tagsManagerOpen = !tagsManagerOpen;
  if (!tagsManagerOpen) closeTagForm();
  syncTagManager();
});

tagNewBtn.addEventListener('click', () => openTagForm(null));

// Teclado dentro del formulario de etiquetas: Escape lo cierra (sin cerrar el filtro) y Enter guarda.
tagFormBox.addEventListener('keydown', (e) => {
  e.stopPropagation();
  if (e.key === 'Escape') {
    e.preventDefault();
    closeTagForm();
  } else if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
    e.preventDefault();
    saveTagForm();
  }
});

// ---------- privacidad y almacenamiento ----------

document.querySelectorAll('.info-btn').forEach((btn) => {
  btn.innerHTML = ICONS.info;
  const text = document.getElementById(btn.getAttribute('aria-controls'));
  btn.addEventListener('animationend', () => btn.classList.remove('pop'));
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    text.hidden = !text.hidden;
    btn.setAttribute('aria-expanded', String(!text.hidden));
    if (animUi) {
      btn.classList.remove('pop');
      void btn.offsetWidth;
      btn.classList.add('pop');
    }
  });
});

imageModeSel.addEventListener('change', async () => {
  imageMode = normalizeImageMode(imageModeSel.value);
  syncSettingsUi();
  await chrome.storage.local.set({ imageMode });
  toast(t('common.saved'), false, 'check', true);
});

middleSel.addEventListener('change', async () => {
  middleAction = middleSel.value === 'open' ? 'open' : 'delete';
  await chrome.storage.local.set({ middleClick: middleAction });
  toast(t('common.saved'), false, 'check', true);
});

cleanOpt.addEventListener('change', async () => {
  cleanLinks = cleanOpt.checked;
  await chrome.storage.local.set({ cleanLinks });
  toast(cleanLinks ? t('toast.cleanOn') : t('toast.cleanOff'), false, 'check', true);
});

notifyOpt.addEventListener('change', async () => {
  notifyCopy = notifyOpt.checked;
  await chrome.storage.local.set({ notifyCopy });
  toast(notifyCopy ? t('toast.notifyOn') : t('toast.notifyOff'), false, 'check', true);
});

animToggleBtn.innerHTML = ICONS.chevD;
animToggleBtn.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  animListOpen = !animListOpen;
  syncSettingsUi();
});

async function saveAnimationSettings() {
  // Como en "Reparar embeds": el interruptor principal refleja si queda alguna categoría activa.
  animations = animUi || animItems;
  applyAnimations();
  syncSettingsUi();
  await chrome.storage.local.set({ animations, animUi, animItems });
}

animationsOpt.addEventListener('change', async () => {
  const on = animationsOpt.checked;
  animUi = on;
  animItems = on;
  await saveAnimationSettings();
  toast(on ? t('toast.animOn') : t('toast.animOff'), false, 'check', true);
});

[
  [animUiOpt, 'ui'],
  [animItemsOpt, 'items']
].forEach(([opt, key]) => {
  opt.addEventListener('change', async () => {
    const value = opt.checked;
    if (key === 'ui') animUi = value;
    else animItems = value;
    await saveAnimationSettings();
    const msg = key === 'ui' ? (value ? 'toast.animUiOn' : 'toast.animUiOff') : value ? 'toast.animItemsOn' : 'toast.animItemsOff';
    toast(t(msg), false, 'check', true);
  });
});

// ---------- Reparar embeds ----------

embedToggleBtn.innerHTML = ICONS.chevD;
embedXIcon.innerHTML = ICONS.x;
embedTikTokIcon.innerHTML = ICONS.tiktok;
embedInstagramIcon.innerHTML = ICONS.instagram;
document.querySelectorAll('.embed-arrow').forEach((el) => (el.innerHTML = ICONS.arrowRight));

async function saveEmbedSettings() {
  // El interruptor principal refleja si queda alguna conversión activa.
  repairEmbeds = repairEmbedsX || repairEmbedsTikTok || repairEmbedsInstagram;
  syncSettingsUi();
  await chrome.storage.local.set({
    repairEmbeds,
    repairEmbedsX,
    repairEmbedsTikTok,
    repairEmbedsInstagram
  });
}

embedToggleBtn.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  embedListOpen = !embedListOpen;
  syncSettingsUi();
});

embedOpt.addEventListener('change', async () => {
  const on = embedOpt.checked;
  repairEmbeds = on;
  repairEmbedsX = on;
  repairEmbedsTikTok = on;
  repairEmbedsInstagram = on;
  await saveEmbedSettings();
  toast(on ? t('toast.embedOn') : t('toast.embedOff'), false, 'check', true);
});

const embedPlatformOpts = [
  [embedXOpt, 'x', 'X / Twitter'],
  [embedTikTokOpt, 'tiktok', 'TikTok'],
  [embedInstagramOpt, 'instagram', 'Instagram']
];
embedPlatformOpts.forEach(([opt, platform, label]) => {
  opt.addEventListener('change', async () => {
    const value = opt.checked;
    if (platform === 'x') repairEmbedsX = value;
    else if (platform === 'tiktok') repairEmbedsTikTok = value;
    else repairEmbedsInstagram = value;
    await saveEmbedSettings();
    toast(t(value ? 'toast.embedPlatformOn' : 'toast.embedPlatformOff', { platform: label }), false, 'check', true);
  });
});

watchOpt.addEventListener('change', async () => {
  watching = watchOpt.checked;
  await chrome.storage.local.set({ watchClipboard: watching });
  toast(watching ? t('toast.watchOn') : t('toast.watchOff'), false, 'check', true);
});

// "https://www.Banco.com/ruta" -> "banco.com"
function parseSites(text) {
  const hosts = text
    .split(/[\n,]+/)
    .map((s) =>
      s.trim().toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/^www\./, '').split(/[/?#:]/)[0]
    )
    .filter(Boolean);
  return [...new Set(hosts)];
}

excludeBox.addEventListener('input', () => {
  excluded = parseSites(excludeBox.value);
  chrome.storage.local.set({ excludedSites: excluded });
});

// Cambiar el límite o el borrado automático puede borrar elementos: se avisa antes.
async function changeRetention(key, value, revert) {
  const next = { limit: storageLimit, days: autoDelete };
  if (key === 'storageLimitMB') next.limit = value;
  else next.days = value;
  const removed = items.length - retainItems(items, next.limit, next.days).length;
  if (removed && !confirm(t('confirm.retention', { count: removed }))) {
    return revert();
  }
  if (key === 'storageLimitMB') storageLimit = value;
  else autoDelete = value;
  await chrome.storage.local.set({ [key]: value });
  toast(t('common.saved'), false, 'check', true);
}
limitSel.addEventListener('change', () =>
  changeRetention('storageLimitMB', Number(limitSel.value), () => {
    limitSel.value = String(storageLimit);
    syncSelectTrigger(limitSel);
  })
);
backupSel.addEventListener('change', async () => {
  autoBackup = Number(backupSel.value) || 0;
  await chrome.storage.local.set({ autoBackupDays: autoBackup });
  toast(autoBackup ? t('toast.backupOn', { days: autoBackup }) : t('toast.backupOff'), false, 'check', true);
});
purgeSel.addEventListener('change', () =>
  changeRetention('autoDeleteDays', Number(purgeSel.value), () => {
    purgeSel.value = String(autoDelete);
    syncSelectTrigger(purgeSel);
  })
);

// ---------- exportar / importar ----------

const blobToDataUrl = (blob) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });

exportBtn.addEventListener('click', async () => {
  if (!items.length) return toast(t('export.nothing'), false, 'check', true);
  exportBtn.disabled = true;
  toast(t('export.exporting'), false, 'check', true);
  try {
    const out = [];
    for (const item of items) {
      const copy = { ...item };
      if (item.imageId) {
        const rec = await getImage(item.imageId);
        if (!rec) continue; // imagen perdida: no se exporta
        copy.imageData = await blobToDataUrl(rec.full);
      }
      out.push(copy);
    }
    const data = { app: 'dxz-clipboard', format: 1, exported: Date.now(), tags: tagList, settings: { imageMode }, items: out };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dxz-clipboard-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    toast(t('export.done', { count: out.length }), false, 'check', true);
  } catch (_) {
    toast(t('export.failed'), false, 'check', true);
  } finally {
    exportBtn.disabled = false;
  }
});

const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
// Vista previa: URL web o la miniatura reducida (data:) que guardan TikTok e Instagram.
const previewImg = (v) =>
  typeof v === 'string' && v.length < 60000 && /^(https?:\/\/|data:image\/jpeg;base64,)/i.test(v) ? v : '';
const webUrl = (v) => (typeof v === 'string' && /^https?:\/\//i.test(v) ? v.slice(0, 2000) : '');

importBtn.addEventListener('click', () => importFile.click());

importFile.addEventListener('change', async () => {
  const file = importFile.files[0];
  importFile.value = '';
  if (!file) return;
  importBtn.disabled = true;
  toast(t('import.importing'), false, 'check', true);
  try {
    const data = JSON.parse(await file.text());
    if (!data || data.app !== 'dxz-clipboard' || !Array.isArray(data.items)) {
      return toast(t('import.invalid'), false, 'check', true);
    }
    // El archivo puede traer el modo de guardado de imágenes con el que se hizo la copia.
    const fileMode = data.settings && data.settings.imageMode ? normalizeImageMode(data.settings.imageMode) : null;
    const importMode = fileMode || imageMode;
    const modeChanged = !!fileMode && fileMode !== imageMode;
    const current = (await chrome.storage.local.get('items')).items;
    const merged = migrateItems(current);
    const same = (a, b) => (a.hash || b.hash ? a.hash === b.hash : a.text === b.text);
    let added = 0;
    const addedIds = new Set();
    let updated = 0;

    for (const raw of data.items) {
      if (!raw || typeof raw !== 'object') continue;
      const entry = {
        id: crypto.randomUUID(),
        text: str(raw.text, 20000),
        url: webUrl(raw.url),
        title: str(raw.title, 500),
        favicon: str(raw.favicon, 2000),
        image: previewImg(raw.image),
        ...(raw.linkImage && previewImg(raw.image) ? { linkImage: true } : {}),
        time: Number.isFinite(raw.time) ? raw.time : Date.now(),
        favorite: !!raw.favorite,
        ...(raw.pinned ? { pinned: true } : {}),
        ...(raw.sensitive ? { sensitive: true } : {})
      };
      const note = str(raw.note, 2000).trim();
      if (note) entry.note = note;
      // Etiquetas: lista nueva (tags) o la etiqueta única de copias antiguas (tag).
      const rawTags = Array.isArray(raw.tags) ? raw.tags : raw.tag ? [raw.tag] : [];
      const tags = mergeTags(
        [],
        rawTags
          .filter((t) => t && typeof t === 'object' && str(t.name, 24).trim())
          .map((t) => ({ name: str(t.name, 24).trim(), color: t.color }))
      );
      if (tags.length) entry.tags = tags;
      if (typeof raw.imageData === 'string' && raw.imageData.startsWith('data:image/')) {
        const blob = await (await fetch(raw.imageData)).blob();
        Object.assign(entry, await ingestImage(blob, importMode), { text: '' });
        // Si en el archivo constaba un peso original mayor (imagen reducida al guardarla), se conserva.
        if (Number.isFinite(raw.srcBytes) && raw.srcBytes > entry.bytes) entry.srcBytes = raw.srcBytes;
      } else if (!entry.text.trim()) {
        continue;
      }
      const dup = merged.find((i) => same(i, entry));
      if (dup) {
        // El elemento ya existe: se completa con lo que traiga el archivo, sin pisar lo que ya tenga.
        const snap = () => JSON.stringify([dup.favorite, dup.pinned, dup.sensitive, dup.note, dup.tags]);
        const before = snap();
        if (entry.favorite && !dup.favorite) dup.favorite = true;
        if (entry.pinned && !dup.pinned) dup.pinned = true;
        if (entry.sensitive && !dup.sensitive) dup.sensitive = true;
        if (entry.note && !dup.note) dup.note = entry.note;
        if (entry.tags) {
          const union = mergeTags(itemTags(dup), entry.tags);
          if (union.length) dup.tags = union;
        }
        if (snap() !== before) updated++;
        continue;
      }
      merged.push(entry);
      addedIds.add(entry.id);
      added++;
    }

    merged.sort((a, b) => b.time - a.time);
    // Las etiquetas del archivo se suman a las que ya existen (sin cambiar el color de las actuales).
    if (Array.isArray(data.tags)) tagList = sanitizeTagList([...tagList, ...data.tags]);
    // Se aplican los ajustes de Datos (límite de almacenamiento y borrado automático) al resultado:
    // si lo importado hace superar el límite, se borran los más antiguos que no sean favoritos ni fijados.
    const kept = retainItems(merged, storageLimit, autoDelete);
    const dropped = merged.length - kept.length;
    const addedKept = kept.filter((i) => addedIds.has(i.id)).length;
    await chrome.storage.local.set({ items: kept, tagList, ...(modeChanged ? { imageMode: fileMode } : {}) });
    if (modeChanged) imageMode = fileMode;
    const base =
      added || updated
        ? t('import.added', { count: addedKept }) +
          (updated ? t('import.updatedSuffix', { count: updated }) : '')
        : t('import.nothingNew');
    const notes = [];
    if (dropped) notes.push(t('import.dropped', { count: dropped }));
    if (modeChanged) notes.push(t(fileMode === 'original' ? 'import.imagesOriginal' : 'import.imagesSave'));
    toast(notes.length ? `${base}. ${notes.join('; ')}` : base, false, 'check', true);
  } catch (_) {
    toast(t('import.failed'), false, 'check', true);
  } finally {
    importBtn.disabled = false;
  }
});

const shortcutsBtn = $('#open-shortcuts');
shortcutsBtn.innerHTML = ICONS.external;
shortcutsBtn.addEventListener('click', () => {
  chrome.tabs.create({ url: 'chrome://extensions/shortcuts' });
});

clearAllBtn.addEventListener('click', async () => {
  const removable = items.filter((i) => !i.favorite && !i.pinned);
  if (!removable.length) return toast(t('clear.nothing'));
  if (!confirm(t('confirm.deleteKept', { count: removable.length }))) return;
  setPanel(false);
  // Reutiliza el borrado con "Deshacer" de las tarjetas (misma barra y Ctrl+Z).
  await deleteItems(removable);
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  if (changes.items) items = adoptItems(changes.items.newValue);
  if (changes.tagList) tagList = sanitizeTagList(changes.tagList.newValue);
  if (changes.paused) paused = !!changes.paused.newValue;
  if (changes.captureOff) captureOff = changes.captureOff.newValue === true;
  if (changes.watchClipboard) watching = changes.watchClipboard.newValue !== false;
  if (changes.captureImages) captureImages = changes.captureImages.newValue !== false;
  if (changes.imageMode) imageMode = normalizeImageMode(changes.imageMode.newValue);
  if (changes.middleClick) middleAction = changes.middleClick.newValue === 'open' ? 'open' : 'delete';
  if (changes.cleanLinks) cleanLinks = changes.cleanLinks.newValue === true;
  if (changes.repairEmbeds) repairEmbeds = changes.repairEmbeds.newValue === true;
  if (changes.repairEmbedsX) repairEmbedsX = changes.repairEmbedsX.newValue === true;
  if (changes.repairEmbedsTikTok) repairEmbedsTikTok = changes.repairEmbedsTikTok.newValue === true;
  if (changes.repairEmbedsInstagram) repairEmbedsInstagram = changes.repairEmbedsInstagram.newValue === true;
  if (changes.repairEmbedsX || changes.repairEmbedsTikTok || changes.repairEmbedsInstagram) {
    // El principal siempre refleja si queda alguna plataforma activa.
    repairEmbeds = repairEmbedsX || repairEmbedsTikTok || repairEmbedsInstagram;
  }
  if (changes.notifyCopy) notifyCopy = changes.notifyCopy.newValue !== false;
  if (changes.capturePasswords) passwords = changes.capturePasswords.newValue === true;
  if (changes.excludedSites) excluded = changes.excludedSites.newValue || [];
  if (changes.storageLimitMB) storageLimit = Number(changes.storageLimitMB.newValue) || 0;
  if (changes.autoDeleteDays) autoDelete = Number(changes.autoDeleteDays.newValue) || 0;
  if (changes.autoBackupDays) autoBackup = Number(changes.autoBackupDays.newValue) || 0;
  if (changes.lastBackup) lastBackup = Number(changes.lastBackup.newValue) || 0;
  if (changes.theme) applyTheme(changes.theme.newValue);
  if (changes.size) applySize(changes.size.newValue);
  if (changes.language) applyLanguage(changes.language.newValue || null);
  if (changes.animations || changes.animUi || changes.animItems) {
    if (changes.animUi) animUi = changes.animUi.newValue !== false;
    if (changes.animItems) animItems = changes.animItems.newValue !== false;
    // Si solo cambia el principal (por ejemplo desde otra ventana), se aplica a ambas categorías.
    if (changes.animations && !changes.animUi && !changes.animItems) {
      animUi = animItems = changes.animations.newValue !== false;
    }
    applyAnimations();
  }
  // Solo se redibuja el historial si cambió algo que lo afecta; los ajustes, la pausa o el
  // apagado no lo tocan (evita el parpadeo y que las miniaturas se recarguen).
  if (!(changes.items || changes.tagList)) {
    syncSettingsUi();
    if (changes.paused || changes.captureOff) syncCaptureUi();
    return;
  }
  if (editing) {
    renderPending = true; // no se pierde lo que se está escribiendo
    return;
  }
  render();
});

(async function init() {
  const data = await chrome.storage.local.get([
    'items',
    'tagList',
    'paused',
    'captureOff',
    'watchClipboard',
    'language',
    'theme',
    'size',
    'captureImages',
    'excludedSites',
    'capturePasswords',
    'cleanLinks',
    'convertXLinks',
    'repairEmbeds',
    'repairEmbedsX',
    'repairEmbedsTikTok',
    'repairEmbedsInstagram',
    'notifyCopy',
    'animations',
    'animUi',
    'animItems',
    'middleClick',
    'imageMode',
    'storageLimitMB',
    'autoDeleteDays',
    'autoBackupDays',
    'lastBackup'
  ]);
  items = migrateItems(data.items);
  tagList = sanitizeTagList(data.tagList);
  paused = !!data.paused;
  captureOff = data.captureOff === true;
  watching = data.watchClipboard !== false;
  captureImages = data.captureImages !== false;
  passwords = data.capturePasswords === true;
  cleanLinks = data.cleanLinks === true;
  const hasEmbedSettings =
    'repairEmbedsX' in data || 'repairEmbedsTikTok' in data || 'repairEmbedsInstagram' in data;
  if (hasEmbedSettings) {
    repairEmbedsX = data.repairEmbedsX === true;
    repairEmbedsTikTok = data.repairEmbedsTikTok === true;
    repairEmbedsInstagram = data.repairEmbedsInstagram === true;
  } else {
    // Migración desde la antigua opción "Convertir enlaces de X a fxtwitter".
    repairEmbedsX = data.convertXLinks === true;
    repairEmbedsTikTok = false;
    repairEmbedsInstagram = false;
  }
  repairEmbeds = repairEmbedsX || repairEmbedsTikTok || repairEmbedsInstagram;
  embedListOpen = false;
  notifyCopy = data.notifyCopy !== false;
  const hasAnimCategories = 'animUi' in data || 'animItems' in data;
  if (hasAnimCategories) {
    animUi = data.animUi !== false;
    animItems = data.animItems !== false;
    animations = animUi || animItems;
  } else {
    // Compatibilidad: antes solo existía el interruptor principal.
    animUi = animItems = data.animations !== false;
    animations = animUi;
  }
  animListOpen = false;
  middleAction = data.middleClick === 'open' ? 'open' : 'delete';
  imageMode = normalizeImageMode(data.imageMode);
  excluded = data.excludedSites || [];
  storageLimit = Number(data.storageLimitMB) || 0;
  autoDelete = Number(data.autoDeleteDays) || 0;
  autoBackup = Number(data.autoBackupDays) || 0;
  lastBackup = Number(data.lastBackup) || 0;
  chrome.runtime.sendMessage({ type: 'retain' }).catch(() => {});
  chrome.runtime.sendMessage({ type: 'previews' }).catch(() => {});
  applyLanguage(data.language || null, false);
  applyTheme(data.theme);
  applySize(data.size);
  applyAnimations();
  render();
  checkClipboard();
})();

// Al abrir el popup, guarda lo que haya en el portapapeles si aún no está en el historial.
// Aquí no se sabe cuándo ni dónde se copió, así que el origen se deduce con pistas
// (último clic derecho, HTML con imagen, o texto igual a la URL de la pestaña).
// Con «Detectar fuera del navegador» desactivado, el fondo solo crea el elemento si el
// vigilante vio ese mismo texto con el navegador enfocado. Como el vigilante lee cada
// segundo, si el popup se abre justo después de copiar se reintenta una vez.
let clipRetry = 0;

function scheduleClipRetry() {
  if (watching || clipRetry) return;
  clipRetry = setTimeout(() => {
    clipRetry = 0;
    if (!watching && !captureOff) checkClipboard(true);
  }, 1300);
}

async function checkClipboard(isRetry = false) {
  if (captureOff) return; // desactivado: no se lee el portapapeles
  try {
    const clipItems = await navigator.clipboard.read();
    for (const it of clipItems) {
      let html = '';
      if (it.types.includes('text/html')) {
        try {
          html = await (await it.getType('text/html')).text();
        } catch (_) {}
      }
      const hasImg = captureImages && it.types.some((t) => t.startsWith('image/'));
      let text = '';
      if (it.types.includes('text/plain')) {
        text = await (await it.getType('text/plain')).text();
      }
      if (text.trim() && !(hasImg && isImageClipboard(text, html))) {
        chrome.runtime.sendMessage({ type: 'clipboard-poll', text, fromPopup: true }).catch(() => {});
        if (!isRetry) scheduleClipRetry();
        return;
      }
      const imgType = captureImages ? it.types.find((t) => t.startsWith('image/')) : null;
      if (imgType) {
        // Una imagen copiada desde una web trae también HTML con una etiqueta <img>.
        const fromWeb = /<img\b/i.test(html);
        const meta = await ingestImage(await it.getType(imgType), imageMode);
        chrome.runtime
          .sendMessage({ type: 'clipboard-image', ...meta, fromPopup: true, fromWeb })
          .catch(() => {});
        return;
      }
    }
  } catch (_) {
    try {
      const text = await navigator.clipboard.readText();
      if (text && text.trim()) {
        chrome.runtime.sendMessage({ type: 'clipboard-poll', text, fromPopup: true }).catch(() => {});
        if (!isRetry) scheduleClipRetry();
      }
    } catch (_) {
      /* sin permiso o portapapeles vacío */
    }
  }
}
