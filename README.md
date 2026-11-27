# NovaStore · Progressive Web App (PWA)

Proyecto académico basado en NovaStore. Incluye catálogo, búsqueda y filtros, carrito persistente, modo oscuro, formulario local y navegación entre varias páginas.

## Características PWA
- `manifest.json` con íconos PNG de 192 y 512 píxeles.
- `sw.js` con precaché de las páginas, estilos, imágenes y productos.
- Rutas relativas que funcionan tanto en Live Server como en GitHub Pages (`usuario.github.io/repositorio/`).
- Posibilidad de instalar en el dispositivo desde un sitio publicado por HTTPS.
- Consultas y navegación disponibles sin conexión tras la instalación y la primera carga completa.

## Probar
1. Abre esta carpeta en VS Code y ejecuta **Open with Live Server** sobre `index.html`. No abras con `file://`.
2. En Chrome, F12 > Application > Manifest y Service Workers: verifica los íconos y el estado activo.
3. En Application > Service Workers, selecciona **Offline** y recarga la página.
4. Comprueba la navegación, el carrito y el catálogo. En modo Offline no se envía ninguna información de contacto a servidores.

## Publicar en GitHub
1. Crea un repositorio público vacío en GitHub.
2. Sube **el contenido de esta carpeta** a la raíz del repositorio, de modo que `index.html` quede arriba y no dentro de otra carpeta.
3. En Settings > Pages elige Deploy from a branch, `main`, `/ (root)`.
4. Abre la URL HTTPS indicada por GitHub Pages. Espera el despliegue y recarga.
5. Abre el enlace en el móvil y elige Instalar aplicación o Añadir a la pantalla de inicio.

## Evidencias para la entrega
- Captura 1: aplicación abierta desde el ícono instalado en el móvil.
- Captura 2: catálogo de productos en pantalla del móvil.
- Captura 3: carrito o modo oscuro en la aplicación instalada.

**Nota:** No se proporciona backend de pagos ni envío de mensajes reales. El catálogo se mantiene en el navegador. El modo sin conexión debe probarse después de instalar/cargar el contenido al menos una vez con red.
