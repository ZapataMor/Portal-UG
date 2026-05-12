# Portal de Aplicaciones Uniguajira

Sitio estatico para centralizar accesos a aplicaciones institucionales de la Universidad de La Guajira.

**Estructura**
- `index.html`: plantilla principal del portal.
- `src/index.css`: entrypoint de estilos (importa los modulos).
- `src/css/`: estilos modularizados (base, background, header, grid, card, footer).
- `src/config.js`: datos del portal (apps y enlaces).
- `assets/`: imagenes y recursos (logo, fondos, favicon).

**Uso rapido**
1. Abre `index.html` en tu navegador.
2. (Opcional) Sirve la carpeta con un servidor estatico para evitar restricciones de archivos locales.

**Personalizacion**
- Cambia `PORTAL_CONFIG` en `config.js` para actualizar aplicaciones y enlaces.
- El encabezado y el footer se editan en `index.html`.
- Agrega o elimina aplicaciones en el arreglo `apps`.

**Favicon**
- El favicon actual esta en `assets/favicon-uniguajira-32x32.webp` y se carga desde `index.html`.
