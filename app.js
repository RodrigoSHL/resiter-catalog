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
  // 2. BANDERAS VECTORIALES Y LOGO CORPORATIVO RESITER
  // ==========================================================================
  const COUNTRY_FLAGS = {
    CL: {
      name: 'Chile',
      svg: `<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="8" fill="#FFFFFF"/><rect y="8" width="24" height="8" fill="#D52B1E"/><rect width="8" height="8" fill="#0039A6"/><polygon points="4,1.7 4.65,3.6 6.65,3.6 5.05,4.75 5.65,6.65 4,5.5 2.35,6.65 2.95,4.75 1.35,3.6 3.35,3.6" fill="#FFFFFF"/></svg>`
    },
    PE: {
      name: 'Perú',
      svg: `<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="8" height="16" fill="#D91023"/><rect x="8" width="8" height="16" fill="#FFFFFF"/><rect x="16" width="8" height="16" fill="#D91023"/></svg>`
    },
    UY: {
      name: 'Uruguay',
      svg: `<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" fill="#FFFFFF"/><rect y="1.78" width="24" height="1.78" fill="#0038A8"/><rect y="5.33" width="24" height="1.78" fill="#0038A8"/><rect y="8.89" width="24" height="1.78" fill="#0038A8"/><rect y="12.44" width="24" height="1.78" fill="#0038A8"/><rect width="8.9" height="8.9" fill="#FFFFFF"/><g transform="translate(4.45 4.45)"><circle r="1.8" fill="#FCD116" stroke="#9B6B00" stroke-width="0.25"/><path d="M0,-3.1 L0,-2.1 M0,2.1 L0,3.1 M-3.1,0 L-2.1,0 M2.1,0 L3.1,0 M-2.2,-2.2 L-1.5,-1.5 M1.5,1.5 L2.2,2.2 M2.2,-2.2 L1.5,-1.5 M-1.5,1.5 L-2.2,2.2" stroke="#FCD116" stroke-width="0.65" stroke-linecap="round"/></g></svg>`
    },
    CO: {
      name: 'Colombia',
      svg: `<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="8" fill="#FCD116"/><rect y="8" width="24" height="4" fill="#003893"/><rect y="12" width="24" height="4" fill="#CE1126"/></svg>`
    },
    MX: {
      name: 'México',
      svg: `<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="8" height="16" fill="#006847"/><rect x="8" width="8" height="16" fill="#FFFFFF"/><rect x="16" width="8" height="16" fill="#CE1126"/><circle cx="12" cy="8" r="1.6" fill="#8C5A2B"/><path d="M10.1,8.6 A2.1,2.1 0 0,0 13.9,8.6" fill="none" stroke="#1E7F43" stroke-width="0.6" stroke-linecap="round"/><circle cx="12" cy="7.4" r="0.6" fill="#C99A2E"/></svg>`
    },
    ES: {
      name: 'España',
      svg: `<svg viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="4" fill="#AA151B"/><rect y="4" width="24" height="8" fill="#F1BF00"/><rect y="12" width="24" height="4" fill="#AA151B"/><rect x="6.3" y="6.3" width="2.4" height="3.2" rx="0.6" fill="#AA151B" stroke="#C89B1B" stroke-width="0.4"/><rect x="6.7" y="5.4" width="1.6" height="0.8" rx="0.2" fill="#C89B1B"/></svg>`
    }
  };

  function renderCountryFlag(code) {
    const flag = COUNTRY_FLAGS[code];
    if (!flag) {
      return `<span class="flag-pill">${code}</span>`;
    }
    return `<span class="flag-icon" title="${flag.name}" role="img" aria-label="${flag.name}">${flag.svg}</span>`;
  }

  function renderResiterLogoFallback(size = 'sm') {
    const scales = {
      sm: { arcW: 56, arcH: 13, wordSize: '13pt', tagSize: '4.4pt' },
      md: { arcW: 86, arcH: 20, wordSize: '20pt', tagSize: '6pt' },
      lg: { arcW: 112, arcH: 26, wordSize: '26pt', tagSize: '7.4pt' }
    };
    const s = scales[size] || scales.sm;
    return `
      <svg width="${s.arcW}" height="${s.arcH}" viewBox="0 0 120 28" aria-hidden="true">
        <path d="M6 26 C 34 2, 86 2, 114 26 C 84 17, 36 17, 6 26 Z" fill="#0077C0"/>
      </svg>
      <div class="logo-word" style="font-size:${s.wordSize};">${DATA.meta.marca}</div>
      <div class="logo-tagline" style="font-size:${s.tagSize};">${DATA.meta.taglineMarca}</div>
    `;
  }

  function renderResiterLogo(size = 'sm', showFlags = false) {
    const sizeKey = ['sm', 'md', 'lg'].includes(size) ? size : 'sm';
    const logoSrc = DATA.meta.logo || 'assets/logos/logo-resiter-gvdr.jpeg';
    const altText = `${DATA.meta.marca} — ${DATA.meta.taglineMarca}`;
    const flagsHtml = showFlags
      ? `<div class="flags-strip">${DATA.meta.paises.map(renderCountryFlag).join('')}</div>`
      : '';

    return `
      <div class="resiter-logo resiter-logo--${sizeKey}">
        <div class="resiter-logo-frame">
          <img
            class="resiter-logo-img"
            src="${logoSrc}"
            alt="${altText}"
            onerror="this.parentElement.style.display='none';this.parentElement.nextElementSibling.style.display='flex';"
          />
        </div>
        <div class="resiter-logo-fallback" style="display:none;">
          ${renderResiterLogoFallback(sizeKey)}
        </div>
        ${flagsHtml}
      </div>
    `;
  }

  // ==========================================================================
  // 3. RESPALDO MINIMALISTA (solo si un producto nuevo aún no tiene foto)
  //    *Los modelos vectoriales completos están respaldados en la rama `version-vectores`.
  // ==========================================================================
  function renderPhotoPlaceholder(label = 'Imagen pendiente') {
    return `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#94a3b8;font-size:8pt;text-align:center;padding:8px;">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <polyline points="21 15 16 10 5 21"/>
        </svg>
        <span>${label}</span>
      </div>`;
  }

  function renderModelThumb(modelo) {
    if (modelo.imagen) {
      return `<img src="${modelo.imagen}" alt="${modelo.codigo}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
              <div style="display:none;width:100%;height:100%;align-items:center;justify-content:center;">${renderPhotoPlaceholder(modelo.codigo)}</div>`;
    }
    return renderPhotoPlaceholder(modelo.codigo);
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
    const fallbackPlaceholder = renderPhotoPlaceholder(producto.nombre);

    const heroVisualHtml = heroImgPath
      ? `
        <img
          src="${heroImgPath}"
          alt="${producto.nombre}"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex';this.nextElementSibling.nextElementSibling.style.display='block';"
        />
        <div style="display:none;width:100%;height:100%;align-items:center;justify-content:center;">${fallbackPlaceholder}</div>
        <span class="photo-slot-hint no-print" style="display:none;">Foto: ${heroImgPath}</span>
      `
      : `
        <div style="display:flex;width:100%;height:100%;align-items:center;justify-content:center;">${fallbackPlaceholder}</div>
      `;

    const modelCount = Math.min(producto.modelos.length, 6);
    const modelsHtml = producto.modelos
      .map(
        (m) => `
        <article class="model-card">
          <div class="model-thumb">
            ${renderModelThumb(m)}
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
