# DXZ Clipboard

**Guarda lo que copias. Encuéntralo cuando lo necesites.**

DXZ Clipboard es una extensión para navegadores basados en Chromium (Brave, Chrome, Edge…) que recopila en un historial local los textos, códigos, enlaces e imágenes que copias. Sin cuentas, sin nube y sin telemetría: todo se guarda en tu navegador.

**Versión 1.0** · Manifest V3 · [English](README.md) / **Español** · [GPL-3.0](LICENSE) + [aviso de marca](TRADEMARK.md)

[**Instalar DXZ Clipboard**](https://chromewebstore.google.com/detail/oolcpekdondnkbnojhdhgidcijjelnmn)

<img src="docs/images/history-es.png" width="390" alt="Historial de DXZ Clipboard en español, con tarjetas de texto, enlaces e imágenes, etiquetas y búsqueda">

## Características

### Historial y organización

- Guarda **texto, código, enlaces e imágenes** del portapapeles, con la web de origen, su icono y la fecha.
- **Búsqueda** por texto, título, nota, etiqueta o sitio.
- **Filtros combinables** por fecha (hoy, 7 o 30 días, día concreto con modo durante/antes/después), tipo (texto, código, enlace, imagen), sitio, elementos (favoritos o no favoritos) y etiquetas, además de orden por antigüedad.
- **Favoritos**, **fijar arriba**, **etiquetas con color** (con gestor para crearlas, editarlas y eliminarlas), **notas** y **elementos sensibles** que se difuminan cuando el ratón no está encima.
- Copiar de nuevo al portapapeles (el elemento vuelve a la primera posición), abrir el enlace o la web de origen, descargar imágenes, ampliarlas y editar su texto.
- **Selección múltiple** para añadir o quitar favoritos y etiquetas, o eliminar en bloque, con **Deshacer**.
- **Exportar e importar** copias de seguridad en JSON.

### Captura y portapapeles

- Detecta lo que copias dentro del navegador y, si activas **Detectar fuera del navegador**, también lo copiado en otras aplicaciones y las capturas de pantalla. El portapapeles se revisa cada segundo.
- Con **Detectar fuera del navegador** desactivado solo se guarda lo copiado dentro del navegador (páginas, barra de direcciones o páginas internas).
- **Detectar imágenes** (activado por defecto) guarda las imágenes copiadas; puedes elegir entre **Ahorrar espacio** (recomprime las mayores de 4 MB) o **Conservar originales**.
- **Protección de contraseñas**: con «Detectar campos de contraseñas» desactivado (por defecto) no se guarda lo copiado desde un campo de contraseña.
- **Limpiar enlaces**: elimina parámetros de seguimiento (`utm_*`, `fbclid`, `gclid`, `igsh`…) al copiar un enlace y deja la versión limpia en el portapapeles.
- **Reparar embeds**: convierte enlaces de X/Twitter a FxTwitter, de TikTok a TikTokFix y de Instagram a ogInstagram para mejorar las vistas previas en Discord, WhatsApp, Telegram y otras aplicaciones.

### Vistas previas de enlaces

- Obtiene la imagen real de enlaces de **YouTube, X/Twitter, TikTok, Instagram, Reddit y Spotify**.
- Las vistas previas solo se asocian a enlaces copiados, no a texto suelto.

### Control y privacidad

- **Pausar historial**: deja de guardar sin perder nada; la cabecera muestra «Historial en pausa».
- **Apagar extensión**: desactiva la captura y detiene todas las tareas automáticas (retención, vistas previas y copias de seguridad). Conserva el historial, las etiquetas, los favoritos, las notas y los ajustes, y permite seguir consultando y gestionando todo manualmente. Al reactivar se recupera el estado de pausa anterior.
- **Excluir sitios**: no se guarda nada de los dominios que añadas (uno por línea).
- **Retención automática**: límite de almacenamiento y borrado opcional tras 7, 30 o 90 días; los favoritos y fijados siempre se conservan.
- **Copia de seguridad automática** cada 7 o 30 días en tu carpeta de Descargas.
- Sin analítica, publicidad, cuentas ni servidores del autor. Consulta [PRIVACY.md](PRIVACY.md).

### Interfaz

- **Español e inglés** con cambio instantáneo desde Ajustes → Interfaz; por defecto sigue el idioma del navegador.
- **Tema oscuro o claro** y **tres tamaños de ventana**: Pequeña (400 × 540), Media (480 × 570) y Grande (540 × 600).
- **Animaciones propias** de la extensión, con interruptor general y controles separados para **Interfaz** y **Elementos**.
- **Notificaciones de copia** en la página (opcionales).
- **Botón central del ratón** configurable: borrar el elemento o abrir el enlace copiado.
- Selectores y paneles animados, avisos de estado y ayudas integradas.

## Capturas

| Filtros | Ajustes → Interfaz |
| --- | --- |
| <img src="docs/images/filters-es.png" width="390" alt="Panel de filtros por fecha, tipo, sitio, elementos y etiquetas"> | <img src="docs/images/settings-ui-es.png" width="390" alt="Ajustes de interfaz: idioma con banderas, tema, tamaño de ventana, notificaciones y animaciones"> |

| Ajustes → Herramientas |
| --- |
| <img src="docs/images/settings-tools-es.png" width="390" alt="Herramientas: botón central, limpiar enlaces, reparar embeds y accesos directos"> |

## Instalación

### Chrome Web Store (recomendado)

1. Abre la [página de DXZ Clipboard en Chrome Web Store](https://chromewebstore.google.com/detail/oolcpekdondnkbnojhdhgidcijjelnmn).
2. Pulsa **Añadir a Chrome** y confirma.

Las actualizaciones se instalan automáticamente. Funciona en Chrome, Brave, Edge, Opera y otros navegadores basados en Chromium compatibles con las extensiones de Chrome Web Store.

### Instalación manual desde GitHub

La extensión no necesita compilación ni dependencias: los archivos del repositorio son la extensión lista para cargar.

1. Descarga la última versión desde [Releases](https://github.com/dxzi83/DXZ-Clipboard/releases) (o descarga el repositorio en ZIP y descomprímelo).
2. Abre `brave://extensions` o `chrome://extensions` en tu navegador.
3. Activa el **modo de desarrollador**.
4. Pulsa **Cargar descomprimida** (o **Load unpacked**) y selecciona la carpeta que contiene `manifest.json`.
5. Fija el icono de DXZ Clipboard en la barra de herramientas si quieres abrirlo con un clic.

Para actualizar desde el repositorio, sustituye los archivos y pulsa el botón **Recargar** de la tarjeta de la extensión.

## Uso

- Copia texto o una imagen como de costumbre: aparecerá en el historial y, si las notificaciones están activas, verás un aviso en la página.
- Abre el popup con **Ctrl + .** (o **⌘ + .** en Mac) o pulsando el icono de la extensión.
- Pasa el ratón por una tarjeta para ver sus acciones: copiar, abrir origen, favorito, descargar imagen, eliminar y **Más opciones** (tres puntos) para editar texto, etiquetas, nota, fijar o marcar como sensible.
- Usa la barra de búsqueda y el botón de filtros para acotar el historial.
- En la cabecera tienes favoritos, selección múltiple, pausa y ajustes. El botón de encendido está dentro de Ajustes, a la derecha de las pestañas.
- **Apagar** detiene la captura y los automatismos sin borrar nada; **Pausar** solo detiene la captura.

## Atajos de teclado

| Acción | Atajo por defecto | Dónde se cambia |
| --- | --- | --- |
| Abrir DXZ Clipboard | `Ctrl + .` (`⌘ + .` en Mac) | Accesos directos del navegador |
| Pausar / reanudar historial | Sin asignar | Accesos directos del navegador |
| Desactivar / activar extensión | Sin asignar | Accesos directos del navegador |
| Borrar historial | Sin asignar | Accesos directos del navegador |

Puedes configurar los atajos en `brave://extensions/shortcuts` o `chrome://extensions/shortcuts`, o desde **Ajustes → Herramientas → Accesos directos**. Algunas combinaciones están reservadas por el navegador.

## Permisos

| Permiso | Para qué se usa |
| --- | --- |
| `storage` y `unlimitedStorage` | Guardar historial, ajustes e imágenes en IndexedDB sin el límite habitual. |
| `clipboardRead` y `clipboardWrite` | Leer lo que copias y volver a copiar elementos del historial. |
| `offscreen` | Vigilar el portapapeles cuando el popup está cerrado. |
| `scripting` | Volver a inyectar el detector de copias en pestañas ya abiertas tras instalar o actualizar. |
| `favicon` | Mostrar el icono de la web de origen. |
| `downloads` | Guardar copias de seguridad e imágenes descargadas. |
| `alarms` | Revisar la retención y las copias de seguridad programadas. |
| `<all_urls>` (permisos de host y scripts de contenido) | Detectar copias y metadatos de la página en cualquier sitio, mostrar avisos y obtener vistas previas de enlaces. |

El detalle de cada permiso y de las peticiones externas está en [PRIVACY.md](PRIVACY.md).

## Privacidad

Tu historial se guarda en `chrome.storage.local` y las imágenes en IndexedDB, dentro de tu perfil del navegador. Las copias de seguridad y las imágenes que descargues van a tu carpeta de Descargas.

La extensión solo contacta con servicios externos para obtener **vistas previas de enlaces copiados** (YouTube, FxTwitter, TikTok, Instagram, Reddit y Spotify) y para que el navegador cargue las imágenes o iconos asociados. No hay analítica, anuncios, cuentas ni servidores del autor, y todo el código viaja dentro del paquete.

Puedes borrar el historial, elementos concretos o todos los datos desinstalando la extensión. Más información en [PRIVACY.md](PRIVACY.md).

## Estructura del proyecto

```text
DXZ-Clipboard/
├─ manifest.json          Manifiesto MV3 y atajos
├─ background.js          Service worker: historial, cola de guardado, vistas previas, retención y copias
├─ offscreen.html/.js     Vigilante del portapapeles fuera del popup
├─ content.js             Detección de copias, avisos y metadatos en páginas
├─ popup.html/.css/.js    Interfaz: historial, filtros, ajustes y gestor de etiquetas
├─ shared.js              Utilidades comunes e IndexedDB de imágenes
├─ theme.js               Aplicación temprana de tema, tamaño y animaciones
├─ i18n/                  Textos de la interfaz (es.js, en.js, i18n.js)
├─ _locales/              Descripción y atajos del manifiesto (es, en)
├─ icons/                 Iconos de la extensión
├─ docs/images/           Capturas de documentación
├─ docs/store/            Capturas y promocionales para Chrome Web Store
├─ PRIVACY.md
├─ TRADEMARK.md
└─ LICENSE                GPL-3.0
```

### Notas de desarrollo

- No hay paso de compilación ni dependencias: edita los archivos y recarga la extensión en el navegador.
- Al añadir textos a la interfaz, añade la misma clave a `i18n/es.js` y `i18n/en.js`. Los textos del manifiesto van en `_locales/es` y `_locales/en`.
- Las animaciones deben respetar el ajuste propio **Animaciones** de la extensión (`data-anim`, `data-anim-ui`, `data-anim-items`), no la preferencia del sistema `prefers-reduced-motion`.
- Si cambias qué datos se guardan o qué peticiones se hacen, documéntalo en [PRIVACY.md](PRIVACY.md).

## Licencia y marca

El código se distribuye bajo **GNU GPL v3.0**; consulta [LICENSE](LICENSE). Puedes usar, modificar y redistribuir el código cumpliendo la licencia, incluida la obligación de publicar el código de las versiones modificadas que distribuyas.

El nombre **DXZ Clipboard**, su logotipo y los iconos de `icons/` no se ceden para identificar versiones modificadas. Si publicas un fork o una versión modificada, usa otro nombre y otro icono, indica que está basado en DXZ Clipboard y no sugieras respaldo oficial. Consulta [TRADEMARK.md](TRADEMARK.md).

## Enlaces

- [Chrome Web Store](https://chromewebstore.google.com/detail/oolcpekdondnkbnojhdhgidcijjelnmn)
- [Política de privacidad](PRIVACY.md)
- [Aviso de marca](TRADEMARK.md)
- [Releases y descargas](https://github.com/dxzi83/DXZ-Clipboard/releases)
- [Issues](https://github.com/dxzi83/DXZ-Clipboard/issues)
