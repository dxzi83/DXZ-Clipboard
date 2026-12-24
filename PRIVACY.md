# Privacy — DXZ Clipboard / Privacidad — DXZ Clipboard

Last updated / Última actualización: **24/12/2026**

---

## English

### Summary

DXZ Clipboard stores your history **inside your own browser**. There are no accounts, author-operated servers, analytics, ads or data selling. The extension does not download or execute remote code: all code ships inside the installed package.

### What data is stored and where

| Data | Where it is stored | When |
| --- | --- | --- |
| Copied text, code and links, source title and URL, notes, tags, favorites, pinned and sensitive flags | `chrome.storage.local` (extension local storage) | When you copy or edit an item |
| Copied images (full version and thumbnail) | Extension IndexedDB | When you copy an image |
| Settings (language, theme, size, privacy, tools, retention, etc.) | `chrome.storage.local` | When you change a setting |
| Temporary clipboard signature, popup-copy mark and failed-preview cache | `chrome.storage.session` (cleared when the browser closes) | While you use the extension |
| Backups named `dxzc-save-YYYY-MM-DD.json` | Your computer's **Downloads** folder | Only if you enable automatic backup or click Export |
| Manually downloaded images | Your computer's **Downloads** folder | Only if you use “Download image” |

`storage.sync` and any author cloud service are not used. Data stays in your browser profile and in your Downloads folder. Browser local storage is not encrypted by itself: anyone with access to your computer or browser profile may be able to read it. Items marked **sensitive** are only visually blurred in the interface.

### Permissions and why they are needed

| Permission | Purpose |
| --- | --- |
| `storage` | Store history, settings and session state. |
| `unlimitedStorage` | Allow large histories and IndexedDB images beyond the usual quota. |
| `clipboardRead` | Read what you copy so it can be saved to history. |
| `clipboardWrite` | Copy an item back to the clipboard. |
| `offscreen` | Read and watch the clipboard from a hidden document while the popup is closed. |
| `scripting` | Re-inject the copy detector into open tabs after installing or updating the extension. |
| `favicon` | Show the source website's icon for each item. |
| `downloads` | Export backups and download images. |
| `alarms` | Periodically check automatic retention and scheduled backups. |
| `<all_urls>` (host permissions and content scripts) | Detect copies and page metadata (title, URL, icon, preview image) on any website, show the copy notice and look up link previews. |

### External requests

The extension only contacts third parties for visible features that depend on a copied link:

- **Link previews**. When you copy a link, or when the popup opens with pending links, the extension asks the relevant service for a public image:
  - YouTube: `i.ytimg.com` (video thumbnail).
  - X / Twitter and compatible domains: `api.fxtwitter.com` (public FxTwitter API).
  - TikTok: `www.tiktok.com` (oEmbed and public post/embed pages).
  - Instagram: `www.instagram.com` (public or embed page).
  - Reddit: `www.reddit.com` (public post JSON).
  - Spotify: `open.spotify.com` (oEmbed and public page).
- **Preview images and thumbnails**: when the popup or copy notice displays a stored image, the browser loads that URL from the matching image server (for example, `pbs.twimg.com`, `cdninstagram.com` or `i.ytimg.com`).
- **Website icons**: these come from the browser's `_favicon` API, which may use its local cache or download the icon from the source website.
- **Source pages**: content scripts read metadata from the page you are viewing (such as `og:image` and the site icon) to attach it to what you copy. They do not send page content to the extension author.

These requests go directly from your browser to the relevant service and include the requested URL plus ordinary technical data (such as your IP address or user agent). The extension does not attach cookies or credentials to those requests. Each third party's handling of data is governed by its own privacy policy.

There is no analytics, tracking, advertising, crash reporting or DXZ Clipboard server.

### Control and deletion

- You can **pause** history or **turn off** the extension from the header. While off, it captures nothing and runs no automatic tasks; history and settings are kept.
- Under **Settings → Privacy & security** you can disable outside-browser detection, image detection or password-field detection, and add excluded sites.
- Under **Settings → Storage** you can set a storage limit, configure retention and clear history. You can also delete individual items, undo deletions and export or import backups.
- When you **uninstall** the extension, the browser removes its local storage and IndexedDB. Backup or image files already saved to **Downloads** are not deleted automatically: remove them yourself if you wish.
- When you **disable** the extension in the browser, its local data remains until you re-enable or uninstall it.

### Data-use commitments

- Data is used only to provide the extension's features.
- It is not sold, rented or shared with third parties for commercial or advertising purposes.
- It is not used for creditworthiness or personalized advertising.
- No information is collected for the purpose of tracking browsing activity.
- The use of information received from Google APIs will adhere to the Chrome Web Store User Data Policy, including the Limited Use requirements.

### Contact

Privacy questions: open an issue at [github.com/dxzi83/DXZ-Clipboard/issues](https://github.com/dxzi83/DXZ-Clipboard/issues).

---

## Español

### Resumen

DXZ Clipboard guarda tu historial **en tu propio navegador**. No hay cuentas, servidores del autor, analítica, publicidad ni venta de datos. La extensión no descarga ni ejecuta código remoto: todo el código viaja dentro del paquete instalado.

### Qué datos guarda y dónde

| Dato | Dónde se guarda | Cuándo |
| --- | --- | --- |
| Texto, código y enlaces copiados, título y URL de origen, notas, etiquetas, favoritos, fijados y elementos marcados como sensibles | `chrome.storage.local` (almacenamiento local de la extensión) | Al copiar o al editar un elemento |
| Imágenes copiadas (versión completa y miniatura) | IndexedDB de la extensión | Al copiar una imagen |
| Ajustes (idioma, tema, tamaño, privacidad, herramientas, retención, etc.) | `chrome.storage.local` | Al cambiar un ajuste |
| Firma temporal del portapapeles, marca de copia desde el popup y caché de vistas previas fallidas | `chrome.storage.session` (se borra al cerrar el navegador) | Mientras usas la extensión |
| Copias de seguridad `dxzc-save-AAAA-MM-DD.json` | Carpeta de **Descargas** de tu equipo | Solo si activas la copia automática o pulsas Exportar |
| Imágenes descargadas manualmente | Carpeta de **Descargas** de tu equipo | Solo si usas «Descargar imagen» |

No se usa `storage.sync` ni ningún servicio en la nube del autor. Los datos permanecen en el perfil del navegador y en tu carpeta de Descargas. El almacenamiento local del navegador no cifra estos datos por sí mismo: cualquier persona con acceso a tu equipo o a tu perfil de navegador podría leerlos. Los elementos marcados como **sensibles** solo se difuminan visualmente en la interfaz.

### Permisos y para qué se usan

| Permiso | Uso |
| --- | --- |
| `storage` | Guardar el historial, los ajustes y el estado de la sesión. |
| `unlimitedStorage` | Permitir historiales grandes e imágenes en IndexedDB sin el límite habitual. |
| `clipboardRead` | Leer lo que copias para guardarlo en el historial. |
| `clipboardWrite` | Volver a copiar un elemento al portapapeles. |
| `offscreen` | Leer y vigilar el portapapeles desde un documento oculto cuando el popup está cerrado. |
| `scripting` | Volver a inyectar el detector de copias en pestañas abiertas antes de instalar o actualizar la extensión. |
| `favicon` | Mostrar el icono del sitio de origen de cada elemento. |
| `downloads` | Exportar copias de seguridad y descargar imágenes. |
| `alarms` | Comprobar periódicamente la retención automática y las copias de seguridad programadas. |
| `<all_urls>` (permisos de host y scripts de contenido) | Detectar copias y metadatos de la página (título, URL, icono, imagen de vista previa) en cualquier sitio, mostrar el aviso de copia y consultar vistas previas de enlaces. |

### Peticiones externas

La extensión solo hace peticiones a terceros para funciones visibles que dependen de un enlace copiado:

- **Vistas previas de enlaces**. Al copiar un enlace, o al abrir el popup con enlaces pendientes, la extensión consulta el servicio correspondiente para obtener una imagen pública:
  - YouTube: `i.ytimg.com` (miniatura del vídeo).
  - X / Twitter y dominios compatibles: `api.fxtwitter.com` (API pública de FxTwitter).
  - TikTok: `www.tiktok.com` (oEmbed y páginas públicas de la publicación/inserción).
  - Instagram: `www.instagram.com` (página pública o de inserción).
  - Reddit: `www.reddit.com` (JSON público de la publicación).
  - Spotify: `open.spotify.com` (oEmbed y página pública).
- **Imágenes de vista previa y miniaturas**: cuando el popup o el aviso de copia muestra una imagen guardada, el navegador carga esa URL desde el servidor de imágenes correspondiente (por ejemplo, `pbs.twimg.com`, `cdninstagram.com` o `i.ytimg.com`).
- **Iconos de sitio**: se obtienen con la API `_favicon` del navegador, que puede usar su caché local o descargar el icono desde la web de origen.
- **Páginas de origen**: los scripts de contenido leen los metadatos de la página que estás viendo (como `og:image` y el icono) para asociarlos a lo que copias. No envían el contenido de la página al autor de la extensión.

Estas peticiones van directamente del navegador al servicio correspondiente e incluyen la URL consultada y datos técnicos habituales (como la IP o el agente de usuario). La extensión no añade cookies ni credenciales a esas consultas. El tratamiento que haga cada tercero se rige por sus propias políticas de privacidad.

No hay analítica, rastreo, anuncios, informes de errores ni servidores propios de DXZ Clipboard.

### Control y eliminación

- Puedes **pausar** el historial o **apagar** la extensión desde la cabecera. Apagada no captura nada ni ejecuta tareas automáticas; conserva el historial y los ajustes.
- En **Ajustes → Privacidad y seguridad** puedes desactivar la detección fuera del navegador, la detección de imágenes o la de campos de contraseña, y añadir sitios excluidos.
- En **Ajustes → Almacenamiento** puedes limitar el espacio, configurar la retención y borrar el historial. También puedes eliminar elementos concretos, deshacer borrados y exportar o importar copias.
- Al **desinstalar** la extensión, el navegador elimina su almacenamiento local e IndexedDB. Los archivos de copia de seguridad o imágenes que ya estén en **Descargas** no se borran solos: elimínalos tú si lo deseas.
- Al **desactivar** la extensión en el navegador se conservan sus datos locales hasta que la vuelvas a activar o la desinstales.

### Compromisos de uso de datos

- Los datos solo se usan para prestar las funciones de la extensión.
- No se venden, alquilan ni ceden a terceros con fines comerciales o publicitarios.
- No se usan para evaluar solvencia ni para publicidad personalizada.
- No se recopila información con el propósito de rastrear la navegación.
- El uso de la información recibida de las API de Google cumplirá la Política de datos de usuario de Chrome Web Store, incluidos los requisitos de uso limitado.

### Contacto

Consultas de privacidad: abre una incidencia en [github.com/dxzi83/DXZ-Clipboard/issues](https://github.com/dxzi83/DXZ-Clipboard/issues).
