/**
 * ============================================================================
 * RESITER — Motor de Renderizado del Catálogo HTML / PDF
 * ============================================================================
 * Sin dependencias externas. Funciona abriendo index.html directamente desde el PC.
 */

(function () {
  'use strict';

  const DATA = window.CATALOGO_DATA;
  if (!DATA) {
    console.error('No se encontró window.CATALOGO_DATA. Revisa catalogo-data.js.');
    return;
  }

  // Estado interactivo de la vista (para filtrar o armar propuestas a medida)
  const state = {
    activeCategory: 'all',
    selectedIds: new Set(DATA.productos.filter((p) => p.visible !== false).map((p) => p.id)),
    drawerOpen: false
  };

  // Mapa rápido de categorías
  const categoryMap = Object.fromEntries(DATA.categorias.map((c) => [c.id, c]));

  // ==========================================================================
  // 1. ICONOS SVG LIMPIOS Y CONSISTENTES
  // ==========================================================================
  const ICONS = {
    recycle: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.2a1.8 1.8 0 0 0 1.55-.89 1.78 1.78 0 0 0 0-1.78l-1.2-2.08"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/></svg>`,
    palette: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
    ruler: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>`,
    building: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>`,
    shield: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    sliders: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/></svg>`,
    layers: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
    grid: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
    mail: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`
  };

  function getIcon(name) {
    return ICONS[name] || ICONS.recycle;
  }

  // ==========================================================================
  // 2. LOGO VECTORIAL RESITER
  // ==========================================================================
  function renderResiterLogo(size = 'sm', showFlags = false) {
    const scales = {
      sm: { arcW: 56, arcH: 13, wordSize: '13pt', tagSize: '4.4pt' },
      md: { arcW: 86, arcH: 20, wordSize: '20pt', tagSize: '6pt' },
      lg: { arcW: 112, arcH: 26, wordSize: '26pt', tagSize: '7.4pt' }
    };
    const s = scales[size] || scales.sm;
    const flagsHtml = showFlags
      ? `<div class="flags-strip">${DATA.meta.paises
          .map((code) => `<span class="flag-pill">${code}</span>`)
          .join('')}</div>`
      : '';

    return `
      <div class="resiter-logo">
        <svg width="${s.arcW}" height="${s.arcH}" viewBox="0 0 120 28" aria-hidden="true">
          <path d="M6 26 C 34 2, 86 2, 114 26 C 84 17, 36 17, 6 26 Z" fill="#0077C0"/>
        </svg>
        <div class="logo-word" style="font-size:${s.wordSize};">${DATA.meta.marca}</div>
        <div class="logo-tagline" style="font-size:${s.tagSize};">${DATA.meta.taglineMarca}</div>
        ${flagsHtml}
      </div>
    `;
  }

  // ==========================================================================
  // 3. ILUSTRACIONES VECTORIALES DE RESPALDO (cuando no hay foto cargada aún)
  // ==========================================================================
  function getColorHex(key) {
    return (DATA.colores[key] && DATA.colores[key].hex) || '#0077C0';
  }

  function renderProductIllustration(visualTipo, colores = ['azul', 'amarillo', 'verde']) {
    const c1 = getColorHex(colores[0] || 'azul');
    const c2 = getColorHex(colores[1] || colores[0] || 'amarillo');
    const c3 = getColorHex(colores[2] || colores[0] || 'verde');

    switch (visualTipo) {
      case 'botella':
        return `
          <svg viewBox="0 0 260 175" width="100%" height="150" aria-hidden="true">
            ${[
              { x: 52, fill: c1 },
              { x: 112, fill: c2 },
              { x: 172, fill: c3 }
            ]
              .map(
                (b) => `
              <g transform="translate(${b.x},14)">
                <rect x="11" y="0" width="18" height="14" rx="3" fill="${b.fill}" opacity="0.9"/>
                <path d="M10 14 L30 14 L40 44 L40 132 C40 140 34 146 20 146 C6 146 0 140 0 132 L0 44 Z" fill="${b.fill}"/>
                <circle cx="20" cy="54" r="9" fill="#0D233A" opacity="0.72"/>
                <rect x="7" y="76" width="26" height="22" rx="4" fill="#FFFFFF" opacity="0.88"/>
              </g>
            `
              )
              .join('')}
          </svg>`;

      case 'mobicolor':
        return `
          <svg viewBox="0 0 280 170" width="100%" height="150" aria-hidden="true">
            ${[
              { x: 24, w: 50, h: 108, y: 40, fill: c1 },
              { x: 86, w: 56, h: 118, y: 30, fill: c2 },
              { x: 154, w: 94, h: 102, y: 46, fill: c3 }
            ]
              .map(
                (b) => `
              <g>
                <rect x="${b.x - 3}" y="${b.y - 10}" width="${b.w + 6}" height="12" rx="4" fill="${b.fill}" filter="brightness(0.88)"/>
                <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="5" fill="${b.fill}"/>
                <circle cx="${b.x + 12}" cy="${b.y + b.h + 4}" r="9" fill="#1E242B"/>
                <circle cx="${b.x + b.w - 12}" cy="${b.y + b.h + 4}" r="9" fill="#1E242B"/>
                <circle cx="${b.x + 12}" cy="${b.y + b.h + 4}" r="3.5" fill="#94A3B8"/>
                <circle cx="${b.x + b.w - 12}" cy="${b.y + b.h + 4}" r="3.5" fill="#94A3B8"/>
              </g>
            `
              )
              .join('')}
          </svg>`;

      case 'rotoglobe':
        return `
          <svg viewBox="0 0 280 170" width="100%" height="150" aria-hidden="true">
            ${[
              { x: 18, mouth: c1 },
              { x: 102, mouth: c2 },
              { x: 186, mouth: c3 }
            ]
              .map(
                (b) => `
              <g transform="translate(${b.x},26)">
                <rect x="33" y="-8" width="10" height="10" rx="2" fill="#64748B"/>
                <path d="M12 0 L64 0 C72 0 76 12 76 34 L76 112 C76 120 70 124 62 124 L14 124 C6 124 0 120 0 112 L0 34 C0 12 4 0 12 0 Z" fill="#8D99A6"/>
                <rect x="18" y="18" width="40" height="22" rx="4" fill="${b.mouth}"/>
                <rect x="26" y="25" width="24" height="8" rx="3" fill="#0D233A" opacity="0.75"/>
                <rect x="20" y="54" width="36" height="22" rx="3" fill="#FFFFFF" opacity="0.85"/>
              </g>
            `
              )
              .join('')}
          </svg>`;

      case 'pilas':
        return `
          <svg viewBox="0 0 260 170" width="100%" height="148" aria-hidden="true">
            <g transform="translate(54,18)">
              <rect x="4" y="0" width="34" height="14" rx="5" fill="#DC2626"/>
              <rect x="8" y="14" width="26" height="106" fill="#E0F2FE" stroke="#94A3B8" stroke-width="2"/>
              <rect x="12" y="78" width="18" height="40" rx="2" fill="#475569" opacity="0.5"/>
              <rect x="2" y="120" width="38" height="12" rx="4" fill="#DC2626"/>
            </g>
            <g transform="translate(114,42)">
              <rect x="4" y="0" width="34" height="14" rx="5" fill="#DC2626"/>
              <rect x="8" y="14" width="26" height="82" fill="#E0F2FE" stroke="#94A3B8" stroke-width="2"/>
              <rect x="12" y="64" width="18" height="30" rx="2" fill="#475569" opacity="0.5"/>
              <rect x="2" y="96" width="38" height="12" rx="4" fill="#DC2626"/>
            </g>
            <g transform="translate(174,64)">
              <path d="M8 10 C8 -4 44 -4 44 10" fill="none" stroke="#991B1B" stroke-width="4"/>
              <rect x="2" y="10" width="48" height="74" rx="6" fill="#DC2626"/>
              <rect x="14" y="34" width="24" height="24" rx="4" fill="#FFFFFF" opacity="0.9"/>
            </g>
          </svg>`;

      case 'bolsas':
        return `
          <svg viewBox="0 0 280 170" width="100%" height="148" aria-hidden="true">
            ${[
              { x: 22, fill: c1 },
              { x: 82, fill: c2 },
              { x: 142, fill: c3 },
              { x: 202, fill: getColorHex(colores[3] || 'gris') }
            ]
              .map(
                (b) => `
              <g transform="translate(${b.x},28)">
                <path d="M14 14 C14 -2 40 -2 40 14" fill="none" stroke="${b.fill}" stroke-width="4.5"/>
                <rect x="0" y="14" width="54" height="106" rx="4" fill="${b.fill}"/>
                <rect x="8" y="68" width="38" height="16" rx="2" fill="#FFFFFF" opacity="0.9"/>
              </g>
            `
              )
              .join('')}
          </svg>`;

      case 'apilables':
        return `
          <svg viewBox="0 0 260 170" width="100%" height="150" aria-hidden="true">
            ${[
              { y: 12, lid: c1 },
              { y: 60, lid: c2 },
              { y: 108, lid: c3 }
            ]
              .map(
                (b) => `
              <g transform="translate(88,${b.y})">
                <polygon points="8,0 76,0 84,12 0,12" fill="${b.lid}"/>
                <rect x="4" y="12" width="76" height="36" rx="4" fill="#475569"/>
                <rect x="18" y="16" width="48" height="12" rx="3" fill="#0F172A" opacity="0.7"/>
              </g>
            `
              )
              .join('')}
          </svg>`;

      case 'estacion-triple':
      case 'metalico-tapa-plana':
        return `
          <svg viewBox="0 0 280 170" width="100%" height="150" aria-hidden="true">
            <rect x="26" y="14" width="228" height="24" rx="4" fill="#FFFFFF" stroke="#0077C0" stroke-width="2"/>
            <text x="140" y="30" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0D233A" font-family="sans-serif">PUNTO DE RECICLAJE · METÁLICO</text>
            <rect x="26" y="38" width="228" height="14" fill="#1E293B"/>
            <rect x="26" y="52" width="76" height="94" fill="${c1}"/>
            <rect x="102" y="52" width="76" height="94" fill="${c2}"/>
            <rect x="178" y="52" width="76" height="94" fill="${c3}"/>
            <rect x="44" y="42" width="40" height="7" rx="2" fill="#0F172A"/>
            <rect x="120" y="42" width="40" height="7" rx="2" fill="#0F172A"/>
            <rect x="196" y="42" width="40" height="7" rx="2" fill="#0F172A"/>
            <circle cx="44" cy="154" r="6.5" fill="#1E242B"/>
            <circle cx="236" cy="154" r="6.5" fill="#1E242B"/>
          </svg>`;

      case 'metalico-techo':
        return `
          <svg viewBox="0 0 280 170" width="100%" height="150" aria-hidden="true">
            <polygon points="16,38 140,8 264,38 256,45 140,18 24,45" fill="#6B3A2A"/>
            <rect x="34" y="44" width="6" height="44" fill="#1E293B"/>
            <rect x="240" y="44" width="6" height="44" fill="#1E293B"/>
            <rect x="34" y="76" width="212" height="10" fill="#1E293B"/>
            <rect x="34" y="86" width="70" height="62" fill="${c1}"/>
            <rect x="104" y="86" width="72" height="62" fill="${c2}"/>
            <rect x="176" y="86" width="70" height="62" fill="${c3}"/>
            <circle cx="48" cy="155" r="6" fill="#1E242B"/>
            <circle cx="232" cy="155" r="6" fill="#1E242B"/>
          </svg>`;

      case 'jaula-metalica':
        return `
          <svg viewBox="0 0 280 170" width="100%" height="150" aria-hidden="true">
            <rect x="36" y="14" width="208" height="22" rx="3" fill="#0D233A"/>
            <text x="140" y="29" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFFFFF" font-family="sans-serif">JAULA DE RECICLAJE · ACOPIO</text>
            <rect x="36" y="36" width="208" height="114" fill="#F1F5F9" stroke="#1E293B" stroke-width="3.5"/>
            <line x1="70" y1="36" x2="70" y2="150" stroke="#64748B" stroke-width="1.5"/>
            <line x1="105" y1="36" x2="105" y2="150" stroke="#64748B" stroke-width="1.5"/>
            <line x1="140" y1="36" x2="140" y2="150" stroke="#1E293B" stroke-width="2.5"/>
            <line x1="175" y1="36" x2="175" y2="150" stroke="#64748B" stroke-width="1.5"/>
            <line x1="210" y1="36" x2="210" y2="150" stroke="#64748B" stroke-width="1.5"/>
            <line x1="36" y1="74" x2="244" y2="74" stroke="#64748B" stroke-width="1.5"/>
            <line x1="36" y1="112" x2="244" y2="112" stroke="#64748B" stroke-width="1.5"/>
            <rect x="36" y="144" width="208" height="8" fill="#475569"/>
          </svg>`;

      case 'porta-sacas':
        return `
          <svg viewBox="0 0 260 170" width="100%" height="150" aria-hidden="true">
            <rect x="82" y="10" width="96" height="20" rx="3" fill="${c1}"/>
            <rect x="64" y="34" width="132" height="118" fill="none" stroke="#1E293B" stroke-width="4.5"/>
            <rect x="76" y="46" width="108" height="96" rx="4" fill="#CBD5E1" stroke="#64748B" stroke-dasharray="5 3" stroke-width="1.8"/>
            <rect x="92" y="72" width="76" height="44" rx="4" fill="${c2}" opacity="0.9"/>
          </svg>`;

      case 'carro-movil':
        return `
          <svg viewBox="0 0 280 170" width="100%" height="150" aria-hidden="true">
            <path d="M22 52 L42 52 L42 64" fill="none" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>
            <rect x="42" y="34" width="194" height="12" fill="#1E293B"/>
            <rect x="42" y="46" width="66" height="96" fill="${c1}"/>
            <rect x="108" y="46" width="66" height="96" fill="${c2}"/>
            <rect x="174" y="46" width="62" height="96" fill="#E2E8F0" stroke="#1E293B" stroke-width="3"/>
            <line x1="194" y1="46" x2="194" y2="142" stroke="#64748B" stroke-width="1.5"/>
            <line x1="215" y1="46" x2="215" y2="142" stroke="#64748B" stroke-width="1.5"/>
            <line x1="174" y1="78" x2="236" y2="78" stroke="#64748B" stroke-width="1.5"/>
            <line x1="174" y1="110" x2="236" y2="110" stroke="#64748B" stroke-width="1.5"/>
            <circle cx="60" cy="150" r="8" fill="#1E242B"/>
            <circle cx="218" cy="150" r="8" fill="#1E242B"/>
          </svg>`;

      case 'estante-vertical':
        return `
          <svg viewBox="0 0 260 170" width="100%" height="150" aria-hidden="true">
            <rect x="92" y="10" width="76" height="148" rx="4" fill="#1E293B"/>
            <rect x="100" y="18" width="60" height="28" rx="3" fill="${c1}"/>
            <rect x="100" y="52" width="60" height="28" rx="3" fill="${c2}"/>
            <rect x="100" y="86" width="60" height="28" rx="3" fill="${c3}"/>
            <rect x="100" y="120" width="60" height="28" rx="3" fill="#7C3AED"/>
          </svg>`;

      case 'accesorios':
        return `
          <svg viewBox="0 0 280 170" width="100%" height="150" aria-hidden="true">
            <rect x="26" y="34" width="52" height="104" rx="5" fill="#DC2626"/>
            <circle cx="52" cy="52" r="8" fill="#1E293B"/>
            <rect x="92" y="34" width="52" height="104" rx="5" fill="#FACC15"/>
            <circle cx="118" cy="52" r="8" fill="#1E293B"/>
            <rect x="164" y="34" width="90" height="28" rx="4" fill="#0D233A"/>
            <text x="209" y="52" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF" font-family="sans-serif">CENEFA</text>
            <polygon points="166,118 252,118 242,84 176,84" fill="#BAE6FD" stroke="#0077C0" stroke-width="2" opacity="0.85"/>
          </svg>`;

      case 'cigarros':
        return `
          <svg viewBox="0 0 260 170" width="100%" height="150" aria-hidden="true">
            <g transform="translate(58,48)">
              <rect x="0" y="0" width="32" height="72" rx="6" fill="#1E242B"/>
              <rect x="6" y="12" width="20" height="10" rx="2" fill="#94A3B8"/>
            </g>
            <g transform="translate(116,18)">
              <rect x="0" y="0" width="34" height="128" rx="14" fill="#1E242B"/>
              <rect x="7" y="16" width="20" height="12" rx="3" fill="#CBD5E1"/>
            </g>
            <g transform="translate(174,28)">
              <polygon points="4,0 38,14 38,118 4,118" fill="#334155"/>
              <rect x="10" y="20" width="20" height="14" rx="2" fill="#E2E8F0"/>
            </g>
          </svg>`;

      case 'animales':
        return `
          <svg viewBox="0 0 270 170" width="100%" height="150" aria-hidden="true">
            <g transform="translate(30,22)">
              <ellipse cx="32" cy="76" rx="28" ry="52" fill="#2563EB"/>
              <circle cx="32" cy="54" r="14" fill="#0F172A"/>
              <circle cx="22" cy="34" r="4" fill="#FFFFFF"/>
            </g>
            <g transform="translate(106,30)">
              <circle cx="14" cy="14" r="10" fill="#8B5A2B"/>
              <circle cx="50" cy="14" r="10" fill="#8B5A2B"/>
              <rect x="4" y="14" width="56" height="104" rx="24" fill="#8B5A2B"/>
              <ellipse cx="32" cy="62" rx="16" ry="12" fill="#0F172A"/>
            </g>
            <g transform="translate(184,36)">
              <circle cx="16" cy="14" r="9" fill="#18A558"/>
              <circle cx="48" cy="14" r="9" fill="#18A558"/>
              <circle cx="16" cy="14" r="4" fill="#FFFFFF"/>
              <circle cx="48" cy="14" r="4" fill="#FFFFFF"/>
              <rect x="2" y="16" width="60" height="96" rx="26" fill="#18A558"/>
              <ellipse cx="32" cy="58" rx="18" ry="11" fill="#0F172A"/>
            </g>
          </svg>`;

      default:
        // Estación de 3 contenedores modernos de reciclaje (Ciclo Pro, Eco Flow, Spectrum, etc.)
        return `
          <svg viewBox="0 0 280 170" width="100%" height="150" aria-hidden="true">
            ${[
              { x: 28, lid: c1 },
              { x: 104, lid: c2 },
              { x: 180, lid: c3 }
            ]
              .map(
                (b) => `
              <g transform="translate(${b.x},18)">
                <rect x="8" y="0" width="52" height="22" rx="4" fill="${b.lid}" opacity="0.92"/>
                <rect x="0" y="28" width="68" height="16" rx="5" fill="${b.lid}"/>
                <rect x="4" y="42" width="60" height="96" rx="6" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="1.5"/>
                <rect x="16" y="64" width="36" height="36" rx="6" fill="${b.lid}"/>
                <circle cx="34" cy="82" r="9" fill="#FFFFFF" opacity="0.9"/>
              </g>
            `
              )
              .join('')}
          </svg>`;
    }
  }

  function renderModelThumb(modelo, visualTipo, colores) {
    if (modelo.imagen) {
      return `<img src="${modelo.imagen}" alt="${modelo.codigo}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
              <div style="display:none;width:100%;height:100%;align-items:center;justify-content:center;">${renderProductIllustration(visualTipo, colores)}</div>`;
    }
    return renderProductIllustration(visualTipo, colores);
  }

  // ==========================================================================
  // 4. RENDERIZADORES DE CADA TIPO DE HOJA A4
  // ==========================================================================
  function renderCoverSheet() {
    const m = DATA.meta;
    return `
      <section class="sheet sheet-cover" id="page-cover">
        <div class="cover-main">
          <div class="cover-logo-badge">
            ${renderResiterLogo('md', true)}
          </div>

          <svg class="cover-bg-illustration" viewBox="0 0 220 220" aria-hidden="true">
            <rect x="15" y="40" width="55" height="145" rx="10" fill="#ffffff"/>
            <rect x="82" y="25" width="55" height="160" rx="10" fill="#ffffff"/>
            <rect x="149" y="55" width="55" height="130" rx="10" fill="#ffffff"/>
          </svg>

          <div class="cover-headline-wrap">
            <div class="cover-kicker">${m.etiquetaPortada}</div>
            <h1 class="cover-title">${m.tituloPortada}</h1>
            <div class="cover-zone">${m.subtituloPortada}</div>
          </div>

          <div class="cover-footer-company">
            <span><strong>${m.empresa}</strong></span>
            <span>${m.edicion}</span>
          </div>
        </div>

        <aside class="cover-side">
          <div class="cover-vertical-slogan">${m.sloganLateral}</div>
        </aside>
      </section>
    `;
  }

  function renderIntroSheet() {
    const intro = DATA.introduccion;
    return `
      <section class="sheet sheet-intro" id="page-intro">
        <div class="intro-left">
          <div class="intro-vertical-wrap">
            <h2 class="intro-vertical-title">
              <span>${intro.preguntaKicker}</span>
              ${intro.tituloVertical}
            </h2>
          </div>

          <div class="intro-copy">
            <svg class="intro-recycle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/>
              <path d="M11 19h8.2a1.8 1.8 0 0 0 1.55-.89 1.78 1.78 0 0 0 0-1.78l-1.2-2.08"/>
              <path d="m14 16-3 3 3 3"/>
              <path d="M8.293 13.596 7.196 9.5 3.1 10.598"/>
              <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/>
              <path d="m13.378 9.633 4.096 1.098 1.097-4.096"/>
            </svg>
            ${intro.parrafos.map((p) => `<p>${p}</p>`).join('')}
          </div>
        </div>

        <div class="intro-right">
          <div class="intro-top-logo">
            ${renderResiterLogo('sm', false)}
          </div>

          <div class="pillars-grid">
            ${intro.pilares
              .map(
                (pilar) => `
              <div class="pillar-card">
                <div class="pillar-icon">${getIcon(pilar.icono)}</div>
                <div class="pillar-title">${pilar.titulo}</div>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="contact-box">
            <div class="contact-heading">${intro.contacto.titulo}</div>
            <div class="contact-sub">${intro.contacto.subtitulo}</div>
            <div class="contact-list">
              ${intro.contacto.personas
                .map(
                  (c) => `
                <div class="contact-item">
                  <span class="contact-mail-icon">${getIcon('mail')}</span>
                  <span><strong>${c.nombre}</strong> — ${c.email}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderTocSheet(activeProducts, pageNumberMap, totalPages) {
    // Agrupar productos visibles por categoría
    const groupsHtml = DATA.categorias
      .map((cat) => {
        const items = activeProducts.filter((p) => p.categoria === cat.id);
        if (items.length === 0) return '';
        return `
          <div class="toc-category">
            <div class="toc-cat-header">
              <span class="toc-cat-dot"></span>
              <h3 class="toc-cat-title">${cat.nombre}</h3>
            </div>
            <ul class="toc-list">
              ${items
                .map(
                  (p) => `
                <li class="toc-item">
                  <a href="#prod-${p.id}" class="toc-item-name">
                    ${p.nombre}
                    <span class="toc-item-meta">(${p.especificaciones.capacidadResumen})</span>
                  </a>
                  <span class="toc-dots"></span>
                  <span class="toc-page">p. ${pageNumberMap[p.id]}</span>
                </li>
              `
                )
                .join('')}
            </ul>
          </div>
        `;
      })
      .join('');

    const legendKeys = ['azul', 'amarillo', 'gris', 'verde', 'cafe', 'beige', 'negro', 'rojo', 'morado'];
    const legendHtml = legendKeys
      .map((k) => {
        const col = DATA.colores[k];
        return `
          <span class="legend-chip">
            <span class="swatch swatch-sm" style="background:${col.hex};"></span>
            ${col.nombre}: ${col.residuo}
          </span>
        `;
      })
      .join('');

    return `
      <section class="sheet sheet-toc" id="page-toc">
        <div class="toc-header">
          <div>
            <div class="toc-eyebrow">Contenido del Catálogo · ${DATA.meta.edicion}</div>
            <h2 class="toc-title">Índice de Soluciones</h2>
          </div>
          ${renderResiterLogo('sm', false)}
        </div>

        <div class="toc-grid">${groupsHtml}</div>

        <div class="toc-legend">
          <div class="toc-legend-title">Referencia cromática de segregación (NCh 3322)</div>
          <div class="toc-legend-items">${legendHtml}</div>
        </div>

        <footer class="sheet-footer">
          <span><strong>${DATA.meta.marca}</strong> · ${DATA.meta.piePagina}</span>
          <span>${DATA.meta.correoPrincipal}</span>
          <span class="sheet-page-num">Página 3 de ${totalPages}</span>
        </footer>
      </section>
    `;
  }

  function renderProductSheet(producto, pageNum, totalPages) {
    const cat = categoryMap[producto.categoria] || { nombre: 'Catálogo' };
    const swatchesHtml = (producto.colores || [])
      .map((cKey) => {
        const c = DATA.colores[cKey];
        if (!c) return '';
        return `<span class="swatch" style="background:${c.hex};" title="${c.nombre} (${c.residuo})"></span>`;
      })
      .join('');

    const heroImgPath = producto.imagenes && producto.imagenes.principal;
    const fallbackSvg = renderProductIllustration(producto.visualTipo, producto.colores);

    const heroVisualHtml = heroImgPath
      ? `
        <img
          src="${heroImgPath}"
          alt="${producto.nombre}"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex';this.nextElementSibling.nextElementSibling.style.display='block';"
        />
        <div style="display:none;width:100%;height:100%;align-items:center;justify-content:center;">${fallbackSvg}</div>
        <span class="photo-slot-hint no-print" style="display:none;">Foto: ${heroImgPath}</span>
      `
      : `
        <div style="display:flex;width:100%;height:100%;align-items:center;justify-content:center;">${fallbackSvg}</div>
      `;

    const modelCount = Math.min(producto.modelos.length, 6);
    const modelsHtml = producto.modelos
      .map(
        (m) => `
        <article class="model-card">
          <div class="model-thumb">
            ${renderModelThumb(m, producto.visualTipo, producto.colores)}
          </div>
          <div class="model-body">
            <div class="model-code-pill">${m.codigo}</div>
            <ul class="model-specs">
              ${m.capacidad ? `<li><span><strong>Capacidad:</strong> ${m.capacidad}</span></li>` : ''}
              ${m.medidas ? `<li><span><strong>Medidas:</strong> ${m.medidas}</span></li>` : ''}
              ${m.material ? `<li><span><strong>Material:</strong> ${m.material}</span></li>` : ''}
              ${(m.notas || []).map((n) => `<li><span>${n}</span></li>`).join('')}
            </ul>
          </div>
        </article>
      `
      )
      .join('');

    const extraHtml = producto.destacadoExtra
      ? `
        <div class="extra-callout">
          <div>
            <div class="extra-callout-title">${producto.destacadoExtra.titulo}</div>
            <ul class="extra-callout-list">
              ${producto.destacadoExtra.items.map((item) => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        </div>
      `
      : '';

    return `
      <section class="sheet sheet-product" id="prod-${producto.id}">
        <header class="product-header">
          <div class="product-banner">
            <div class="product-cat-pill">${cat.nombre}</div>
            <h2 class="product-title">${producto.nombre}</h2>
          </div>
          <div class="product-header-logo">
            ${renderResiterLogo('sm', false)}
          </div>
        </header>

        <div class="product-hero">
          <div class="hero-visual-box">
            ${producto.etiqueta ? `<span class="hero-tag-badge">${producto.etiqueta}</span>` : ''}
            ${heroVisualHtml}
          </div>

          <div class="hero-info">
            <div>
              <h3 class="product-subtitle">${producto.subtitulo}</h3>
              <p class="product-desc">${producto.descripcion}</p>
            </div>

            <div class="env-tags">
              ${(producto.ambiente || []).map((tag) => `<span class="env-tag">${tag}</span>`).join('')}
            </div>

            <div class="benefits-list">
              ${(producto.beneficios || [])
                .slice(0, 3)
                .map(
                  (b) => `
                <div class="benefit-row">
                  <span class="benefit-icon">${getIcon(b.icono)}</span>
                  <div class="benefit-text">
                    <strong>${b.titulo}</strong>
                    ${b.texto}
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="specs-strip">
          <div class="spec-cell">
            <span class="spec-label">Material</span>
            <span class="spec-value">${producto.especificaciones.material}</span>
          </div>
          <div class="spec-cell">
            <span class="spec-label">Capacidades</span>
            <span class="spec-value">${producto.especificaciones.capacidadResumen}</span>
          </div>
          <div class="spec-cell">
            <span class="spec-label">Colores</span>
            <div class="swatches-wrap">${swatchesHtml}</div>
          </div>
          <div class="spec-cell">
            <span class="spec-label">Aperturas / Sistema</span>
            <span class="spec-value">${producto.especificaciones.aperturas}</span>
          </div>
        </div>

        <div class="models-section">
          <div class="section-divider">
            <span>${producto.modelos.length > 1 ? 'Modelos y Configuraciones Disponibles' : 'Ficha Técnica del Modelo'}</span>
          </div>
          <div class="models-grid" data-count="${modelCount}">
            ${modelsHtml}
          </div>
          ${extraHtml}
        </div>

        <footer class="sheet-footer">
          <span><strong>${DATA.meta.marca}</strong> · ${cat.nombre}</span>
          <span>${DATA.meta.correoPrincipal}</span>
          <span class="sheet-page-num">Página ${pageNum} de ${totalPages}</span>
        </footer>
      </section>
    `;
  }

  function renderBackCoverSheet() {
    const m = DATA.meta;
    const contacts = DATA.introduccion.contacto.personas;
    return `
      <section class="sheet sheet-backcover" id="page-backcover">
        <div class="backcover-card">
          ${renderResiterLogo('lg', true)}
        </div>
        <div class="backcover-slogan-top">${m.sloganContraportadaTop}</div>
        <div class="backcover-slogan-bottom">${m.sloganContraportadaBottom}</div>
        <div class="backcover-contacts">
          ${contacts.map((c) => `<span><strong>${c.nombre}</strong> · ${c.email}</span>`).join('')}
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // 5. CONTROLADORES DE INTERFAZ Y RENDER PRINCIPAL
  // ==========================================================================
  function getActiveProducts() {
    return DATA.productos.filter((p) => {
      const matchesCat = state.activeCategory === 'all' || p.categoria === state.activeCategory;
      const isSelected = state.selectedIds.has(p.id);
      return matchesCat && isSelected;
    });
  }

  function renderToolbarFilters() {
    const container = document.getElementById('category-filters');
    const buttons = [
      { id: 'all', label: 'Todos' },
      ...DATA.categorias.map((c) => ({
        id: c.id,
        label: c.nombreCorto || c.nombre
      }))
    ];

    container.innerHTML = buttons
      .map(
        (b) => `
      <button type="button" class="filter-btn ${state.activeCategory === b.id ? 'active' : ''}" data-cat="${b.id}">
        ${b.label}
      </button>
    `
      )
      .join('');

    container.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.dataset.cat;
        renderToolbarFilters();
        renderCatalog();
      });
    });
  }

  function renderSelectorDrawer() {
    const grid = document.getElementById('selector-grid');
    grid.innerHTML = DATA.productos
      .map(
        (p) => `
      <label class="selector-item">
        <input type="checkbox" value="${p.id}" ${state.selectedIds.has(p.id) ? 'checked' : ''} />
        <span>${p.nombre}</span>
      </label>
    `
      )
      .join('');

    grid.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        if (cb.checked) {
          state.selectedIds.add(cb.value);
        } else {
          state.selectedIds.delete(cb.value);
        }
        renderCatalog();
      });
    });
  }

  function renderCatalog() {
    const stage = document.getElementById('catalog-stage');
    const activeProducts = getActiveProducts();

    // Páginas fijas: Portada (1) + Intro (2) + Índice (3) + Productos (N) + Contraportada (1)
    const totalPages = 3 + activeProducts.length + 1;
    const pageNumberMap = {};
    activeProducts.forEach((p, idx) => {
      pageNumberMap[p.id] = 4 + idx;
    });

    const pagesHtml = [
      renderCoverSheet(),
      renderIntroSheet(),
      renderTocSheet(activeProducts, pageNumberMap, totalPages),
      ...activeProducts.map((p) => renderProductSheet(p, pageNumberMap[p.id], totalPages)),
      renderBackCoverSheet()
    ];

    stage.innerHTML = pagesHtml.join('');

    const counter = document.getElementById('toolbar-counter');
    counter.textContent = `${activeProducts.length} de ${DATA.productos.length} líneas activas · ${totalPages} páginas A4 listas para PDF`;
  }

  function init() {
    renderToolbarFilters();
    renderSelectorDrawer();
    renderCatalog();

    const drawer = document.getElementById('selector-drawer');
    const btnToggle = document.getElementById('btn-toggle-selector');
    btnToggle.addEventListener('click', () => {
      state.drawerOpen = !state.drawerOpen;
      drawer.classList.toggle('open', state.drawerOpen);
      btnToggle.classList.toggle('active', state.drawerOpen);
    });

    document.getElementById('btn-select-all').addEventListener('click', () => {
      DATA.productos.forEach((p) => state.selectedIds.add(p.id));
      renderSelectorDrawer();
      renderCatalog();
    });

    document.getElementById('btn-select-none').addEventListener('click', () => {
      state.selectedIds.clear();
      renderSelectorDrawer();
      renderCatalog();
    });

    document.getElementById('btn-print-pdf').addEventListener('click', () => {
      window.print();
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
