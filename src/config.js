// Portal Configuration
const PORTAL_CONFIG = {
  apps: [
    {
      key: 'aura',
      name: 'Aura',
      eyebrow: 'Aura · Asistencia',
      description: 'Aplicativo Unificado de Registro de Asistencia. Control y registro de asistencia del personal universitario.',
      url: 'https://asistencia.desarrollougmaicao.com',
      icon: 'user-group',
      logo: 'assets/logo-aura.png',
      version: 'v3.4.0',
      active: true,
    },
    {
      key: 'sofia',
      name: 'Inventario Uniguajira',
      eyebrow: 'Inventario · Activos',
      description: 'Gestión y control de activos e inventario institucional.',
      url: 'https://maicao-inventario.desarrollougmaicao.com/login',
      icon: 'archive-box',
      logo: 'assets/logo-sofia.png',
      version: 'v1.9.2',
      active: true,
    },
    {
      key: 'elisa',
      name: 'Medición de Servicios',
      eyebrow: 'Medición · KPI',
      description: 'Seguimiento y evaluación de indicadores de calidad en los servicios prestados.',
      url: 'https://medicion.desarrollougmaicao.com',
      icon: 'chart-bar',
      logo: 'assets/logo-elisa.png',
      version: 'v2.1.0',
      active: true,
    },
    {
      key: 'services',
      name: 'Servicios Tecnológicos',
      eyebrow: 'Infraestructura · Soporte',
      description: 'Plataforma de gestión y soporte de infraestructura tecnológica universitaria.',
      url: 'https://sertech.desarrollougmaicao.com',
      icon: 'computer-desktop',
      logo: '',
      version: 'ETA · próx. semana',
      active: false,
    },
  ],
};

// Heroicons v2 outline (bundled)
const ICONS = {
  'arrow-right': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.7" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/></svg>`,

  'user-group': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.6" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.25a7.5 7.5 0 0 1 15 0M19.5 10.5a2.25 2.25 0 0 1 0 4.5M4.5 10.5a2.25 2.25 0 0 0 0 4.5"/></svg>`,

  'archive-box': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.6" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 8.25 12 4.5l7.5 3.75M4.5 8.25 12 12l7.5-3.75M4.5 8.25v7.5L12 19.5l7.5-3.75v-7.5M12 12v7.5"/></svg>`,

  'chart-bar': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.6" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 19.5v-7.25M10 19.5V8.25M15.5 19.5v-5.75M21 19.5V4.5M3 19.5h19.5"/></svg>`,

  'computer-desktop': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.6" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 5.25h15a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-15a1.5 1.5 0 0 1-1.5-1.5v-9a1.5 1.5 0 0 1 1.5-1.5ZM9 20.25h6M12 17.25v3"/></svg>`,
};

const _cache = { ...ICONS };

async function icon(name) {
  return _cache[name] || '';
}

function cardTemplate(app, iconSvg, arrowSvg) {
  const statusText = app.active ? 'Activo' : 'Inactivo';
  const actionText = app.active ? 'Abrir aplicaci&oacute;n' : 'En mantenimiento';
  const logoMarkup = app.logo
    ? `<img class="app-card__logo" src="${app.logo}" alt="${app.name}" loading="lazy">`
    : `<div class="app-card__logo app-card__logo--fallback" aria-hidden="true">${iconSvg}</div>`;
  const inner = `
    <div class="app-card__content">
      <div class="app-card__face app-card__face--front">
        <div class="app-card__orb app-card__orb--one" aria-hidden="true"></div>
        <div class="app-card__orb app-card__orb--two" aria-hidden="true"></div>
        <div class="app-card__brand">
          ${logoMarkup}
        </div>
      </div>
      <div class="app-card__face app-card__face--back">
        <div class="app-card__back-content">
          <div>
            <div class="app-card__eyebrow">${app.eyebrow}</div>
            <h3 class="app-card__title">${app.name}</h3>
            <p class="app-card__desc">${app.description}</p>
          </div>
          <div class="app-card__foot">
            <span class="app-card__action">
              ${actionText}
              <span class="app-card__action-icon">${arrowSvg}</span>
            </span>
            <span class="app-card__version">${app.version}</span>
          </div>
        </div>
      </div>
    </div>`;

  if (!app.active) {
    return `<div class="app-card app-card--${app.key} app-card--inactive" aria-label="${app.name}, inactivo">${inner}</div>`;
  }

  return `<a class="app-card app-card--${app.key}" href="${app.url}" target="_blank" rel="noopener" aria-label="${app.name}, activo">${inner}</a>`;
}
function bindPortalInteractions() {
  document.querySelectorAll('.app-card').forEach((card) => {
    card.addEventListener('pointerleave', () => card.blur());
  });
}

async function renderPortal() {
  const grid = document.querySelector('.app-grid');
  const arrowSvg = await icon('arrow-right');
  const cards = await Promise.all(PORTAL_CONFIG.apps.map(async (app) => {
    const iconSvg = await icon(app.icon);
    return cardTemplate(app, iconSvg, arrowSvg);
  }));

  grid.innerHTML = cards.join('');
  bindPortalInteractions();
}

document.addEventListener('DOMContentLoaded', renderPortal);
