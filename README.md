# MOVUK — Portfolio

Sitio estático (HTML/CSS/JS puro, sin build tools) para el portafolio de fotografía y videografía de Matías Marcin.

## Ver el sitio localmente

Como el sitio carga los datos de las galerías desde archivos `.json` con `fetch()`, abrir `index.html` directamente con doble clic **no funcionará** (los navegadores bloquean `fetch` sobre `file://`). Corre un servidor local simple:

```bash
cd movuk-portfolio
python3 -m http.server 8000
```

Y abre `http://localhost:8000` en tu navegador.

(Una vez publicado en GitHub Pages esto no es un problema — funciona directo.)

## Publicar gratis en GitHub Pages

Todos los archivos viven sueltos en la raíz del repo (sin subcarpetas), para que subirlos por drag-and-drop en github.com funcione sin complicaciones.

1. En tu repo `movuk-portfolio`, sube (o reemplaza) estos archivos arrastrándolos directo a la raíz con **Add file → Upload files**.
2. Ve a **Settings → Pages**. En "Build and deployment" → Source, elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`. Guarda.
3. En 1–2 minutos tu sitio va a estar en `https://movuk99.github.io/movuk-portfolio/`.

> Nota: como el repo se llama `movuk-portfolio` (no `movuk99.github.io`), tu URL incluye `/movuk-portfolio/` al final. Si prefieres el dominio limpio `https://movuk99.github.io`, tendrías que crear un repo nuevo con ese nombre exacto y subir los archivos ahí — es la única diferencia.

Cada vez que reemplaces un archivo desde la web de GitHub, el sitio se actualiza solo en 1–2 minutos.

## Agregar lugares nuevos (sección "Places I've worked at" en About)

Vive en `places.json`. Cada entrada es una foto + su ubicación:
```json
{ "src": "mi-foto.jpg", "location": "Ciudad, País" }
```
Sube la foto a la raíz del repo, agrega la entrada al arreglo, guarda. El mosaico se acomoda solo (masonry), y al pasar el mouse sobre cualquier foto se oscurece y muestra el nombre del lugar.

## Agregar fotos nuevas

No hace falta tocar HTML. Todo el contenido de las galerías vive en `photos.json`: cada categoría tiene series (`folders`), y cada serie su lista de fotos.

1. Sube la foto a la raíz del repo, más una versión ligera (máx. 1200 px) con el mismo nombre y `small-` delante. La ligera se ve en la cuadrícula; la grande, al abrir la foto.
2. En `photos.json`, agrégala a su serie con su ancho y alto en píxeles (`w`, `h`), para que se muestre sin recortes:
   ```json
   { "src": "foto-nueva.jpg", "alt": "Descripción corta de la foto", "w": 2200, "h": 1467 }
   ```
3. Para que también salga en Overview, agrega el nombre del archivo a una de las filas de `overview`.

Para agregar un video nuevo, edita `videos.json`. El slider agrupa automáticamente de a 3 por página. Cada video soporta tres orígenes:

**YouTube** (como los que ya tienes):
```json
{
  "provider": "youtube",
  "id": "dQw4w9WgXcQ",
  "title": "Título del video",
  "description": "Descripción corta.",
  "tag": "Julio 2026"
}
```
El `id` es lo que aparece después de `v=` en la URL del video.

**Vimeo** (recomendado para lo nuevo — gratis, sin anuncios, sin límite de tamaño real):
```json
{
  "provider": "vimeo",
  "id": "76979871",
  "thumbnail": "https://i.vimeocdn.com/video/xxxxxxx.jpg",
  "title": "Título del video",
  "description": "Descripción corta.",
  "tag": "Julio 2026"
}
```
- El `id` es el número que aparece en la URL de tu video: `vimeo.com/76979871` → `76979871`.
- Antes de subir un video a Vimeo, asegúrate de que su privacidad permita "embed" en cualquier sitio (Settings → Privacy → Where can this be embedded → Anywhere).
- Para el `thumbnail`: abre en el navegador `https://vimeo.com/api/oembed.json?url=https://vimeo.com/TU_ID` (reemplazando TU_ID), busca el campo `"thumbnail_url"` en el texto que aparece, y copia esa URL. Si no pones `thumbnail`, la casilla muestra un fondo simple con el botón de play (sigue funcionando, solo sin vista previa).

**Auto-hospedado** (solo para clips cortos y bien comprimidos — ten en cuenta que GitHub limita cada archivo a 100MB y recomienda que el repo completo no pase de ~1GB):
```json
{
  "provider": "self",
  "id": "mi-clip.mp4",
  "thumbnail": "mi-clip-portada.jpg",
  "title": "Título del video",
  "description": "Descripción corta.",
  "tag": "Julio 2026"
}
```
Sube el `.mp4` (y opcionalmente una imagen de portada) a la raíz del repo junto con los demás archivos, y usa esos nombres de archivo en `id` y `thumbnail`.

## Buscadores e IAs

Los buscadores y asistentes como ChatGPT, Claude o Gemini leen una versión en texto del contenido. Después de cambiar `photos.json`, `videos.json`, `places.json`, un texto de las páginas o una traducción, corre:

```bash
python3 seo.py
```

Actualiza títulos, datos estructurados, listas de texto, las páginas en español (`es.html` y `es-*.html`), `sitemap.xml`, `robots.txt` y `llms.txt`. No edites a mano las páginas `es`. Si no lo corres, el sitio funciona igual, pero los buscadores leen la versión anterior. En `photos.json`, `alt` es la descripción en inglés y `alt_es` en español.

## Formulario de contacto

Ya está conectado a tu formulario de Formspree (`mzdnbqbw`). Lo único que falta de tu lado:

1. Entra al dashboard de [formspree.io](https://formspree.io) → tu formulario → configuración de correos.
2. Confirma que **ambos** correos estén agregados y verificados:
   - `mmarcin.ieu2024@student.ie.edu`
   - `matiasmarcin@yahoo.com`
   
   Formspree manda un email de verificación a cada uno — si no lo confirmas, no te llegan los mensajes a esa cuenta.

Con el plan gratis tienes 50 envíos al mes, más que suficiente para un portafolio personal.

## Estructura del proyecto

```
movuk-portfolio/
├── index.html        → Home (slider a pantalla completa)
├── photography.html   → Works / Photography (índice + fotos)
├── videos.html        → Works / Video (video de entrada + lista de videos)
├── video.html         → Un video con su descripción
├── works.html         → Redirige a photography.html (enlaces antiguos)
├── about.html          → Bio + mosaico de lugares + posiciones actuales
├── contact.html          → Formulario de contacto
├── style.css               → Todos los estilos
├── main.js                  → Nav, sliders, fotos, videos, mosaico
├── photos.json                → Contenido de Works (editable)
├── videos.json                  → Lista de videos (editable)
├── places.json                    → Mosaico "Places I've worked at" (editable)
├── logo.png                        → Logo MOVUK usado en nav y footer
├── works-hero.mp4                    → Video de entrada de la página Video
├── works-hero-poster.jpg               → Imagen de portada mientras carga el video
├── about-portrait-02.jpg             → Foto principal de About
└── place-*.jpg                        → Fotos del mosaico de lugares
```

## Notas de diseño

- Las fotos y videos actuales usan las URLs del CDN de Webflow (`cdn.prod.website-files.com`) — siguen funcionando de forma independiente al sitio de Webflow activo.
- Tipografías: Josefin Sans SemiBold (títulos) y Regular (nav), Work Sans (texto) — vía Google Fonts.
- La página de fotos (click en cualquier foto para verla en grande), el slider del home, el slider de videos, y el menú móvil funcionan sin librerías externas.
