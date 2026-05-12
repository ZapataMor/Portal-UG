# AGENTS.md

## Resumen del sistema
Proyecto estatico para el "Portal de Aplicaciones" de la Universidad de La Guajira. No requiere build ni dependencias. El sitio se compone de HTML, CSS modular y un JS simple que renderiza las tarjetas desde una configuracion.

## Entrypoints
- HTML principal: `index.html`
- CSS principal: `src/index.css` (importa los modulos CSS)
- JS principal: `src/config.js`

## Estructura
- `index.html`: estructura del layout (header, grid, footer) y fondos.
- `src/index.css`: entrypoint de estilos y @import de modulos.
- `src/css/base.css`: resets, variables, tipografias y reglas base.
- `src/css/background.css`: fondo, overlay y hojas animadas.
- `src/css/header.css`: estilos del encabezado y animacion del logo.
- `src/css/grid.css`: layout del grid de aplicaciones.
- `src/css/card.css`: tarjetas de aplicaciones (BEM).
- `src/css/footer.css`: estilos del footer.
- `src/config.js`: configuracion de apps y render dinamico de tarjetas.
- `assets/`: imagenes (logo, fondo, favicon).

## Convenciones de estilos
- BEM en todas las clases (bloque__elemento--modificador).
- Evitar estilos inline.
- Los colores base viven en `:root` en `src/css/base.css`.
- Tipografias importadas en `src/index.css` desde Google Fonts.

## Animaciones
- Logo: oscilacion suave de 20 grados (no giro completo), definido en `src/css/header.css`.
- Hojas: caida translucida en `src/css/background.css`. Se ajusta con `opacity`, `size` y `duration`.

## Datos del portal
- `PORTAL_CONFIG` en `src/config.js` define apps (name, description, url, icon, color, active).
- El render inserta tarjetas en `.app-grid`.

## Como ejecutar
- Abrir `index.html` en el navegador.
- Opcional: servir con un servidor estatico local para evitar restricciones de archivos.

## Notas de mantenimiento
- Si se agregan mas modulos CSS, incluirlos en `src/index.css`.
- Mantener nombres de clases y selectores sincronizados con BEM.
