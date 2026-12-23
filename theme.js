// Aplica el tema guardado antes de pintar el popup, para evitar un parpadeo.
try {
  if (localStorage.getItem('dxz-theme') === 'light') {
    document.documentElement.dataset.theme = 'light';
  }
} catch (_) {}
// Tamaño de ventana guardado (pequeña / mediana / grande).
try {
  const size = localStorage.getItem('dxz-size');
  if (size === 'small' || size === 'large') document.documentElement.dataset.size = size;
} catch (_) {}
// Animaciones: ajuste propio de la extensión (ignora el movimiento reducido del sistema).
try {
  if (localStorage.getItem('dxz-anim') === 'off') {
    document.documentElement.dataset.anim = 'off';
  }
  if (localStorage.getItem('dxz-anim-ui') === 'off') {
    document.documentElement.dataset.animUi = 'off';
  }
  if (localStorage.getItem('dxz-anim-items') === 'off') {
    document.documentElement.dataset.animItems = 'off';
  }
} catch (_) {}
