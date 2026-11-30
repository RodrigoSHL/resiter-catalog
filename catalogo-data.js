/**
 * ============================================================================
 * RESITER — Datos Estructurados del Catálogo de Puntos Limpios 2026
 * ============================================================================
 *
 * ¿CÓMO EDITAR O AGREGAR PRODUCTOS?
 * 1. Todos los productos comparten exactamente la misma estructura en `productos[]`.
 * 2. Para agregar uno nuevo, copia cualquier bloque de `productos[]`, pégalo al final
 *    y cambia sus valores. El diseño, índice y paginación PDF se actualizan solos.
 * 3. Para ocultar temporalmente un producto sin borrarlo, cambia `visible: false`.
 * 4. Para usar fotos reales, coloca el archivo en `assets/productos/` y escribe
 *    la ruta en `imagenes.principal` (o en `imagen` de cada modelo). Si se deja vacío
 *    o el archivo aún no existe, se muestra una ilustración vectorial limpia.
 */

window.CATALOGO_DATA = {
  // --------------------------------------------------------------------------
  // 1. METADATOS GENERALES DEL CATÁLOGO (Portada, Intro, Pie de página)
  // --------------------------------------------------------------------------
  meta: {
    empresa: 'Resiter Industrial S.A.',
    marca: 'RESITER',
    taglineMarca: 'Gestión y Valorización de Residuos',
    paises: ['CL', 'PE', 'UY', 'CO', 'MX', 'ES'],
    edicion: 'Edición 2026',
    tituloPortada: 'Catálogo de Herramientas para la Segregación de Residuos',
    subtituloPortada: 'Zona Centro Sur',
    etiquetaPortada: 'Economía Circular · Puntos Limpios',
    sloganLateral: 'Hacemos realidad la economía circular',
    sloganContraportadaTop: 'Hace realidad',
    sloganContraportadaBottom: 'la economía circular',
    piePagina: 'Resiter Industrial S.A. · Catálogo de Puntos Limpios 2026',
    correoPrincipal: 'zwcentrosur@resiter.cl'
  },

  // --------------------------------------------------------------------------
  // 2. PÁGINA DE INTRODUCCIÓN Y CONTACTOS COMERCIALES
  // --------------------------------------------------------------------------
  introduccion: {
    preguntaKicker: '¿En qué consiste el',
    tituloVertical: 'Catálogo de Puntos Limpios?',
    parrafos: [
      'El Catálogo de Puntos Limpios y Contenedores Resiter presenta distintas alternativas de infraestructura para la correcta segregación de residuos en origen, adaptadas a las necesidades operativas de cada cliente.',
      'Este catálogo tiene como objetivo facilitar la implementación de puntos limpios eficientes, ordenados y alineados con los principios de la gestión sustentable y el enfoque Zero Waste, apoyando el cumplimiento normativo y la valorización de residuos.',
      'A través de estas soluciones, los clientes pueden cotizar contenedores y puntos limpios diseñados para optimizar la segregación, mejorar la trazabilidad y fortalecer la cultura ambiental en sus instalaciones.',
      'Ante cualquier interés, el equipo de Resiter acompaña el proceso completo, desde el levantamiento de necesidades hasta la definición de la alternativa más adecuada para cada operación.'
    ],
    pilares: [
      { icono: 'recycle', titulo: 'Estructure su sistema de residuos' },
      { icono: 'layers', titulo: 'Ordene la segregación en origen' },
      { icono: 'sliders', titulo: 'Adapte sus puntos limpios a su operación' },
      { icono: 'check', titulo: 'Reduzca errores de segregación' },
      { icono: 'grid', titulo: 'Defina contenedores por residuo' },
      { icono: 'building', titulo: 'Habilite espacios para segregar' }
    ],
    contacto: {
      titulo: '¡Contáctanos!',
      subtitulo: 'Y haz realidad tu proyecto',
      personas: [
        { nombre: 'Cristian Catalán', email: 'zwcentrosur@resiter.cl' },
        { nombre: 'Paulina Martínez', email: 'pmartinez@resiter.cl' }
      ]
    }
  },

  // --------------------------------------------------------------------------
  // 3. CATEGORÍAS (Se usan en el Índice automático y en los filtros)
  // --------------------------------------------------------------------------
  categorias: [
    {
      id: 'interior',
      nombre: 'Puntos Limpios de Interior',
      descripcion: 'Oficinas, colegios, instituciones y áreas comunes'
    },
    {
      id: 'especializados',
      nombre: 'Soluciones Compactas y Especializadas',
      descripcion: 'Espacios reducidos, botellas, bolsas y recolección de pilas'
    },
    {
      id: 'gran-volumen',
      nombre: 'Gran Volumen y Reciclaje Municipal',
      descripcion: 'Alto tráfico, bodegas, industrias y vía pública'
    },
    {
      id: 'exterior',
      nombre: 'Espacios Públicos, Exterior y Temáticos',
      descripcion: 'Parques, áreas urbanas, mascotas, cigarrillos y educación'
    }
  ],

  // --------------------------------------------------------------------------
  // 4. DICCIONARIO CENTRALIZADO DE COLORES (Alineado a NCh 3322)
  // --------------------------------------------------------------------------
  colores: {
    amarillo: { nombre: 'Amarillo', residuo: 'Plásticos', hex: '#FACC15' },
    azul: { nombre: 'Azul', residuo: 'Papel y Cartón', hex: '#1D63C9' },
    verde: { nombre: 'Verde', residuo: 'Vidrios', hex: '#18A558' },
    gris: { nombre: 'Gris', residuo: 'Metales / Resto', hex: '#8A96A3' },
    cafe: { nombre: 'Café', residuo: 'Orgánicos', hex: '#8B5A2B' },
    negro: { nombre: 'Negro', residuo: 'No reciclables', hex: '#1E242B' },
    rojo: { nombre: 'Rojo', residuo: 'Peligrosos / Pilas', hex: '#DC2626' },
    beige: { nombre: 'Beige', residuo: 'Cartón / Bebidas', hex: '#D9CEB8' },
    naranja: { nombre: 'Naranja', residuo: 'Especiales', hex: '#F97316' },
    morado: { nombre: 'Morado', residuo: 'Electrónicos', hex: '#7C3AED' },
    blanco: { nombre: 'Blanco', residuo: 'Neutro', hex: '#F8FAFC' },
    plata: { nombre: 'Metalizado', residuo: 'Símil acero', hex: '#B8C4CE' },
    transparente: { nombre: 'Transparente', residuo: 'Visibilidad interna', hex: '#E0F2FE' }
  },

  // --------------------------------------------------------------------------
  // 5. CATÁLOGO DE PRODUCTOS (Estructura unificada para todos los productos)
  // --------------------------------------------------------------------------
  productos: [
    // ========================================================================
    // CATEGORÍA: INTERIOR
    // ========================================================================
    {
      id: 'ciclo-pro',
      categoria: 'interior',
      nombre: 'Contenedores Ciclo Pro',
      subtitulo: 'Línea moderna y estética, para reciclar en espacios interiores.',
      descripcion:
        'Contenedores modulares de diseño limpio y alta resistencia, pensados para integrarse armónicamente en oficinas, colegios e instituciones con gráfica diferenciada por residuo.',
      ambiente: ['Interior', 'Oficinas', 'Colegios', 'Instituciones'],
      etiqueta: 'Línea destacada',
      visualTipo: 'trio-interior',
      imagenes: {
        principal: 'assets/productos/ciclo-pro-hero.jpg'
      },
      beneficios: [
        {
          icono: 'palette',
          titulo: 'Diseño personalizable',
          texto: 'Colores y gráficos configurables según cada tipo de residuo.'
        },
        {
          icono: 'ruler',
          titulo: 'Variedad de capacidades',
          texto: 'Disponibles en formatos de 50, 100, 160 y 240 litros.'
        },
        {
          icono: 'building',
          titulo: 'Ideales para interiores',
          texto: 'Acabado estético para oficinas, pasillos y espacios institucionales.'
        }
      ],
      especificaciones: {
        material: 'Plástico (PP) de alta resistencia',
        capacidadResumen: '50, 100, 160 y 240 L',
        aperturas: 'Individual, triple o cuádruple según residuo'
      },
      colores: ['amarillo', 'azul', 'verde', 'gris', 'cafe', 'negro'],
      modelos: [
        {
          codigo: 'CICLO PRO 50',
          capacidad: '50 litros',
          medidas: '60 × 30 × 50 cm',
          material: 'Plástico (PP)',
          notas: [],
          imagen: ''
        },
        {
          codigo: 'CICLO PRO 100',
          capacidad: '100 litros',
          medidas: '77 × 38 × 65 cm',
          material: 'Plástico (PP)',
          notas: [],
          imagen: ''
        },
        {
          codigo: 'CICLO PRO 240',
          capacidad: '240 litros',
          medidas: '110 × 50 × 70 cm',
          material: 'Plástico (PP)',
          notas: [],
          imagen: ''
        },
        {
          codigo: 'CICLO PRO TRIPLE',
          capacidad: '3 × 80 litros (240 L)',
          medidas: '100 × 40 × 85 cm',
          material: 'Plástico (PP)',
          notas: ['Estación integrada 3 fracciones'],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'eco-flow',
      categoria: 'interior',
      nombre: 'Contenedores Eco Flow',
      subtitulo: 'Coloridos y resistentes, ideales para implementar puntos verdes.',
      descripcion:
        'Contenedores adaptables a cualquier ambiente: son livianos, durables y cuentan con estampado según concepto de reciclaje. Pueden usarse de forma individual o en soportes metálicos con letrero.',
      ambiente: ['Interior', 'Exterior techado', 'Puntos Verdes'],
      etiqueta: 'Modular',
      visualTipo: 'eco-flow',
      imagenes: {
        principal: 'assets/productos/eco-flow-hero.jpg'
      },
      beneficios: [
        {
          icono: 'sliders',
          titulo: 'Tapas configurables',
          texto: 'Tapa vaivén o con formato específico según tipo de residuo.'
        },
        {
          icono: 'layers',
          titulo: 'Soportes metálicos opcionales',
          texto: 'Agrupables en estaciones de 3 o 4 unidades con estructura metálica.'
        },
        {
          icono: 'shield',
          titulo: 'Livianos y durables',
          texto: 'Cuerpo en LDPE resistente al uso intensivo diario.'
        }
      ],
      especificaciones: {
        material: 'Cuerpo: LDPE · Tapa: PP',
        capacidadResumen: '53 litros por unidad',
        aperturas: 'Vaivén o boca diferenciada por residuo'
      },
      colores: ['verde', 'amarillo', 'azul', 'gris', 'rojo', 'negro', 'beige'],
      modelos: [
        {
          codigo: 'ECO FLOW 53 L',
          capacidad: '53 litros',
          medidas: 'Alto: 71 cm · Ancho: 29 cm · Prof.: 39 cm',
          material: 'Cuerpo LDPE / Tapa PP',
          notas: ['Estampado frontal incluido según residuo', 'Compatible con soporte metálico 3 o 4 cuerpos'],
          imagen: ''
        }
      ],
      destacadoExtra: {
        titulo: 'Arma tu propio Punto Limpio',
        items: [
          'Estructura metálica resistente',
          'Combinable de 3 a 4 contenedores según necesidad',
          'Letrero superior personalizable para facilitar la separación'
        ]
      },
      visible: true
    },

    {
      id: 'ciclo-one',
      categoria: 'interior',
      nombre: 'Contenedores Ciclo One',
      subtitulo: 'Prácticos y coloridos, adaptables a múltiples espacios.',
      descripcion:
        'Los contenedores de 60 L son ideales para una cómoda separación de residuos en oficinas, colegios e instituciones. Fabricados con plástico 100% reciclado, combinan sustentabilidad con alta visibilidad.',
      ambiente: ['Interior', 'Oficinas', 'Colegios'],
      etiqueta: '100% Reciclado',
      visualTipo: 'trio-interior',
      imagenes: {
        principal: 'assets/productos/ciclo-one-hero.jpg'
      },
      beneficios: [
        {
          icono: 'recycle',
          titulo: 'Cuerpo 100% plástico reciclado',
          texto: 'Alineado directamente con políticas de economía circular.'
        },
        {
          icono: 'palette',
          titulo: '10 combinaciones de color',
          texto: 'Tapas y gráficas diferenciadas para todo tipo de fracciones.'
        },
        {
          icono: 'check',
          titulo: 'Separación intuitiva',
          texto: 'Código cromático claro que minimiza errores de segregación.'
        }
      ],
      especificaciones: {
        material: 'Cuerpo: PP 100% reciclado · Tapa: PP',
        capacidadResumen: '60 litros',
        aperturas: 'Tapa superior con código de color y gráfica'
      },
      colores: ['verde', 'amarillo', 'azul', 'gris', 'beige', 'cafe', 'rojo', 'morado', 'negro', 'naranja'],
      modelos: [
        {
          codigo: 'CICLO ONE 60 L',
          capacidad: '60 litros',
          medidas: 'Alto: 81 cm · Ancho: 37 cm · Prof.: 41 cm',
          material: 'Cuerpo PP 100% reciclado / Tapa PP',
          notas: [
            'Disponible para Vidrios, Plásticos, Papel y Cartón, Latas, Tetrapak, Orgánicos, Pilas, Electrónicos y Basura'
          ],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'circularis',
      categoria: 'interior',
      nombre: 'Contenedores Circularis',
      subtitulo: 'Separación a medida con señalética y tapas personalizables.',
      descripcion:
        'Contenedores esbeltos de gran capacidad en polietileno de alta densidad (HDPE). Su diseño estrecho optimiza pasillos y muros, permitiendo elegir tapas por residuo y opción con o sin letrero superior.',
      ambiente: ['Interior', 'Pasillos', 'Instituciones', 'Comercios'],
      etiqueta: 'Personalizable',
      visualTipo: 'circularis',
      imagenes: {
        principal: 'assets/productos/circularis-hero.jpg'
      },
      beneficios: [
        {
          icono: 'palette',
          titulo: 'Colores y señalética a medida',
          texto: 'Tapas de colores y gráficas institucionales intercambiables.'
        },
        {
          icono: 'sliders',
          titulo: 'Aperturas según residuo',
          texto: 'Ranura para papel, circular para botellas o boca abierta.'
        },
        {
          icono: 'layers',
          titulo: 'Con o sin letrero superior',
          texto: 'Se adapta a espacios con gráfica en muro o señalética propia.'
        }
      ],
      especificaciones: {
        material: 'HDPE (Polietileno de Alta Densidad)',
        capacidadResumen: '87 L y 120 L',
        aperturas: 'Tapas diferenciadas · Con o sin marco letrero'
      },
      colores: ['verde', 'amarillo', 'azul', 'gris', 'rojo', 'negro'],
      modelos: [
        {
          codigo: '120 L / CON LETRERO',
          capacidad: '120 litros',
          medidas: 'Formato alto gran capacidad',
          material: 'HDPE',
          notas: ['Incluye letrero superior de señalética', 'Tapa a elección'],
          imagen: ''
        },
        {
          codigo: '87 L / CON LETRERO',
          capacidad: '87 litros',
          medidas: 'Formato esbelto estándar',
          material: 'HDPE',
          notas: ['Incluye letrero superior de señalética', 'Tapa a elección'],
          imagen: ''
        },
        {
          codigo: '87 L / SIN LETRERO',
          capacidad: '87 litros',
          medidas: 'Formato esbelto compacto',
          material: 'HDPE',
          notas: ['Ideal bajo mesones o con señalética mural'],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'linea-spectrum',
      categoria: 'interior',
      nombre: 'Línea Spectrum',
      subtitulo: 'Diseño moderno y estético en acero, especial para espacios interiores.',
      descripcion:
        'Contenedores metálicos de terminación premium para implementar programas de reciclaje atractivos en oficinas corporativas, hoteles y espacios cerrados. Su geometría modular permite agrupar módulos Cubo o Elipse.',
      ambiente: ['Interior', 'Corporativo', 'Hoteles'],
      etiqueta: 'Acero Premium',
      visualTipo: 'spectrum',
      imagenes: {
        principal: 'assets/productos/linea-spectrum-hero.jpg'
      },
      beneficios: [
        {
          icono: 'shield',
          titulo: 'Acero calibre 18',
          texto: 'Recubrimiento en pintura con polvo electrostático de alta durabilidad.'
        },
        {
          icono: 'grid',
          titulo: 'Agrupación modular',
          texto: 'Permite conformar islas estéticas en línea o formato circular.'
        },
        {
          icono: 'building',
          titulo: 'Estética arquitectónica',
          texto: 'Tapa superior con terminación metálica y abertura según residuo.'
        }
      ],
      especificaciones: {
        material: 'Acero calibre 18 · Pintura polvo electrostático',
        capacidadResumen: '83 L (Elipse) y 90 L (Cubo)',
        aperturas: 'Abertura superior según residuo'
      },
      colores: ['verde', 'azul', 'gris', 'negro', 'blanco', 'amarillo'],
      modelos: [
        {
          codigo: 'SPECTRUM CUBO',
          capacidad: '90 litros',
          medidas: '77 × 40 × 40 cm',
          material: 'Acero calibre 18',
          notas: ['Formato rectangular modular para islas lineales'],
          imagen: ''
        },
        {
          codigo: 'SPECTRUM ELIPSE',
          capacidad: '83 litros',
          medidas: '77 × 40 × 40 cm',
          material: 'Acero calibre 18',
          notas: ['Formato curvo ideal para remates o islas dobles/cuádruples'],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'metalizados',
      categoria: 'interior',
      nombre: 'Contenedores Metalizados',
      subtitulo: 'Funcionales y modernos, con tecnología IML símil acero inoxidable.',
      descripcion:
        'Contenedores plásticos de terminación metalizada que combinan el aspecto elegante del acero con las ventajas del polipropileno: no se oxidan, no se abollan y se limpian con facilidad.',
      ambiente: ['Interior', 'Oficinas', 'Cocinas', 'Clínicas'],
      etiqueta: 'No se oxidan',
      visualTipo: 'metalizados',
      imagenes: {
        principal: 'assets/productos/metalizados-hero.jpg'
      },
      beneficios: [
        {
          icono: 'shield',
          titulo: 'Tecnología IML símil acero',
          texto: 'Apariencia metálica elegante que no se oxida ni marca huellas.'
        },
        {
          icono: 'sliders',
          titulo: 'Dos sistemas de apertura',
          texto: 'Disponibles con pedal higiénico o tapa vaivén según uso.'
        },
        {
          icono: 'ruler',
          titulo: 'Múltiples tamaños',
          texto: 'Desde 10 L para estaciones individuales hasta 53 L para áreas comunes.'
        }
      ],
      especificaciones: {
        material: 'Polipropileno (PP) con tecnología IML',
        capacidadResumen: '10, 22, 26, 44 y 53 L',
        aperturas: 'Pedal (10/22/44 L) o Tapa Vaivén (10/26/53 L)'
      },
      colores: ['plata', 'negro'],
      modelos: [
        {
          codigo: 'PEDAL 10 L',
          capacidad: '10 litros',
          medidas: '37 × 20 × 32 cm',
          material: 'PP IML símil acero',
          notas: ['Apertura a pedal'],
          imagen: ''
        },
        {
          codigo: 'PEDAL 22 L',
          capacidad: '22 litros',
          medidas: '48 × 26 × 40 cm',
          material: 'PP IML símil acero',
          notas: ['Apertura a pedal'],
          imagen: ''
        },
        {
          codigo: 'PEDAL 44 L',
          capacidad: '44 litros',
          medidas: '61 × 32 × 50 cm',
          material: 'PP IML símil acero',
          notas: ['Apertura a pedal'],
          imagen: ''
        },
        {
          codigo: 'VAIVÉN 10 L',
          capacidad: '10 litros',
          medidas: '36 × 19 × 26 cm',
          material: 'PP IML símil acero',
          notas: ['Tapa vaivén'],
          imagen: ''
        },
        {
          codigo: 'VAIVÉN 26 L',
          capacidad: '26 litros',
          medidas: '50 × 26 × 35 cm',
          material: 'PP IML símil acero',
          notas: ['Tapa vaivén'],
          imagen: ''
        },
        {
          codigo: 'VAIVÉN 53 L',
          capacidad: '53 litros',
          medidas: '64 × 32 × 44 cm',
          material: 'PP IML símil acero',
          notas: ['Tapa vaivén'],
          imagen: ''
        }
      ],
      destacadoExtra: {
        titulo: 'Personalización disponible',
        items: [
          'Consulta por opción con estampado frontal de colores y residuos',
          'Ideal para conformar sets de 3 o 4 unidades coordinadas'
        ]
      },
      visible: true
    },

    {
      id: 'estacion-3-compartimientos',
      categoria: 'interior',
      nombre: 'Estación de Reciclaje 3 Compartimientos',
      subtitulo: 'Punto limpio móvil de alta robustez para oficinas y exteriores.',
      descripcion:
        'Estación metálica integral de 3 fracciones (Latas y Metales, Plásticos PET, Papel y Cartón) fabricada en plancha galvanizada con gráfica laminada y ruedas para fácil reubicación.',
      ambiente: ['Interior', 'Exterior techado', 'Áreas comunes'],
      etiqueta: 'Llave en mano',
      visualTipo: 'estacion-triple',
      imagenes: {
        principal: 'assets/productos/estacion-3-compartimientos-hero.jpg'
      },
      beneficios: [
        {
          icono: 'recycle',
          titulo: 'Ordena y facilita el reciclaje',
          texto: 'Tres compartimientos claramente identificados con gráfica superior y frontal.'
        },
        {
          icono: 'shield',
          titulo: 'Estructura galvanizada',
          texto: 'Plancha galvanizada de 1 mm y perfil cuadrado 20 × 20 × 2 mm.'
        },
        {
          icono: 'sliders',
          titulo: 'Movilidad y protección',
          texto: 'Equipada con 4 ruedas giratorias y burlete de goma en tapas.'
        }
      ],
      especificaciones: {
        material: 'Plancha galvanizada 1 mm · Perfil 20×20×2 mm',
        capacidadResumen: '3 compartimientos integrados',
        aperturas: '3 bocas superiores con burlete de goma'
      },
      colores: ['gris', 'amarillo', 'azul', 'blanco'],
      modelos: [
        {
          codigo: 'ESTACIÓN TRIPLE MÓVIL',
          capacidad: '3 fracciones independientes',
          medidas: '100 × 90 × 50 cm (1000 × 900 × 500 mm)',
          material: 'Plancha galvanizada 1 mm + Perfil 20 × 20 × 2 mm',
          notas: [
            'Gráfica adhesiva plastificada laminada de alta durabilidad',
            'Protección con burlete de goma en tapas',
            'Movilidad mediante 4 ruedas'
          ],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    // ========================================================================
    // CATEGORÍA: ESPECIALIZADOS
    // ========================================================================
    {
      id: 'contenedor-botella',
      categoria: 'especializados',
      nombre: 'Contenedor Botella',
      subtitulo: 'Estilo lúdico y colorido para separar botellas y tapas.',
      descripcion:
        'Diseñado especialmente para fomentar la educación ambiental en colegios, universidades y eventos. Cuenta con un compartimiento inferior de 145 L para botellas y uno superior independiente de 8 L para tapas.',
      ambiente: ['Colegios', 'Eventos', 'Interior / Exterior'],
      etiqueta: 'Botellas + Tapas',
      visualTipo: 'botella',
      imagenes: {
        principal: 'assets/productos/contenedor-botella-hero.jpg'
      },
      beneficios: [
        {
          icono: 'recycle',
          titulo: 'Doble separación integrada',
          texto: 'Depósito inferior de 145 L para botellas y superior de 8 L para tapas.'
        },
        {
          icono: 'palette',
          titulo: 'Espacio para branding',
          texto: 'Superficie frontal preparada para adhesivos publicitarios o institucionales.'
        },
        {
          icono: 'check',
          titulo: 'Educación ambiental',
          texto: 'Formato visual atractivo que incentiva la participación activa.'
        }
      ],
      especificaciones: {
        material: 'Polietileno (PE)',
        capacidadResumen: '153 L (145 L botellas + 8 L tapas)',
        aperturas: 'Boca superior tapas + ingreso lateral botellas'
      },
      colores: ['gris', 'rojo', 'verde', 'amarillo', 'azul'],
      modelos: [
        {
          codigo: 'CONTENEDOR BOTELLA 153 L',
          capacidad: '153 litros totales (145 L + 8 L)',
          medidas: 'Alto: 141 cm · Diámetro: 53 cm',
          material: 'Polietileno (PE) de alta durabilidad',
          notas: [
            'Cuerpo desmontable en 3 piezas para vaciado rápido',
            'Espacio dedicado para gráfica institucional'
          ],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'apilables',
      categoria: 'especializados',
      nombre: 'Contenedores Apilables',
      subtitulo: 'Especiales para separar los residuos ahorrando espacio.',
      descripcion:
        'Optimizan el espacio vertical gracias a sus aberturas frontales utilizables incluso estando apilados. Incorporan estampado según residuo y manilla ergonómica para un traslado rápido y cómodo.',
      ambiente: ['Interior', 'Espacios reducidos', 'Oficinas', 'Hogares'],
      etiqueta: 'Ahorra espacio',
      visualTipo: 'apilables',
      imagenes: {
        principal: 'assets/productos/apilables-hero.jpg'
      },
      beneficios: [
        {
          icono: 'layers',
          titulo: 'Uso apilado vertical',
          texto: 'Aberturas frontales diseñadas para reciclar sin desapilar módulos.'
        },
        {
          icono: 'recycle',
          titulo: 'Material reciclado',
          texto: 'Fabricados con 35% HDPE o 70% PP reciclado de origen certificado.'
        },
        {
          icono: 'sliders',
          titulo: 'Traslado ergonómico',
          texto: 'Manilla reforzada y versión Easy Trolley con ruedas en la base.'
        }
      ],
      especificaciones: {
        material: 'HDPE (35% rec.) / PP (70% rec.)',
        capacidadResumen: '20, 35 y 45 L',
        aperturas: 'Frontal apilable + manilla de carga'
      },
      colores: ['verde', 'amarillo', 'azul', 'gris', 'rojo'],
      modelos: [
        {
          codigo: 'APILABLE 20 L',
          capacidad: '20 litros',
          medidas: '32 × 24 × 33 cm',
          material: 'HDPE (35% reciclado)',
          notas: ['Origen: Canadá', 'Cuerpo completo en color'],
          imagen: ''
        },
        {
          codigo: 'EASYMAX 35 L',
          capacidad: '35 litros',
          medidas: '41 × 40 × 39 cm',
          material: 'PP (70% reciclado)',
          notas: ['Origen: Italia', 'Tapa en color diferenciador'],
          imagen: ''
        },
        {
          codigo: 'EASYMAX 45 L',
          capacidad: '45 litros',
          medidas: '50 × 40 × 39 cm',
          material: 'PP (70% reciclado)',
          notas: ['Origen: Italia', 'Tapa en color diferenciador'],
          imagen: ''
        },
        {
          codigo: 'EASY TROLLEY 45 L',
          capacidad: '45 litros',
          medidas: '48 × 40 × 49 cm',
          material: 'PP (70% reciclado)',
          notas: ['Origen: Italia', 'Con ruedas integradas en la base'],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'set-de-bolsas',
      categoria: 'especializados',
      nombre: 'Set de Bolsas de Reciclaje',
      subtitulo: 'Prácticas y livianas para separar los residuos reciclables.',
      descripcion:
        'Set de 4 bolsas resistentes con color y estampado educativo según residuo (Papeles y Cartones, Plásticos, Vidrios, Metales y Latas). Se unen entre sí mediante velcro lateral y permiten incorporar logos institucionales.',
      ambiente: ['Interior', 'Oficinas', 'Departamentos', 'Campañas'],
      etiqueta: 'Set × 4 unidades',
      visualTipo: 'bolsas',
      imagenes: {
        principal: 'assets/productos/set-bolsas-hero.jpg'
      },
      beneficios: [
        {
          icono: 'layers',
          titulo: 'Unión mediante velcro',
          texto: 'Velcro lateral de 30 × 3 cm que mantiene las 4 bolsas ordenadas.'
        },
        {
          icono: 'shield',
          titulo: 'Costura reforzada',
          texto: 'Grosor de 120 gr/m² con refuerzo en cruz en las manillas.'
        },
        {
          icono: 'palette',
          titulo: 'Logos institucionales',
          texto: 'Personalizables para campañas internas o regalos corporativos.'
        }
      ],
      especificaciones: {
        material: 'PP Laminado · Grosor 120 gr',
        capacidadResumen: 'Set de 4 bolsas (45 L c/u aprox.)',
        aperturas: 'Superior abierta con manillas 40 × 3 cm'
      },
      colores: ['azul', 'amarillo', 'verde', 'gris'],
      modelos: [
        {
          codigo: 'SET 4 BOLSAS RECICLAJE',
          capacidad: '4 fracciones (Papel, Plástico, Vidrio, Metales)',
          medidas: 'Alto: 50 cm · Ancho: 30 cm · Prof.: 30 cm',
          material: 'Polipropileno (PP) Laminado 120 gr',
          notas: [
            'Manilla de 40 × 3 cm con refuerzo en cruz en costura',
            'Velcro lateral de 30 × 3 cm para unir el set completo',
            'Opción de personalización con logo institucional'
          ],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'contenedores-pilas',
      categoria: 'especializados',
      nombre: 'Contenedores de Pilas',
      subtitulo: 'Especiales para una cómoda y segura separación de pilas.',
      descripcion:
        'Contenedores en color rojo de alta visibilidad con gráfica personalizable para acopio seguro de pilas usadas. Disponibles en tubos transparentes C-Thru (5, 10 y 15 L) o formato portátil de 8 L con manilla.',
      ambiente: ['Interior', 'Comercios', 'Oficinas', 'Colegios'],
      etiqueta: 'Residuo especial',
      visualTipo: 'pilas',
      imagenes: {
        principal: 'assets/productos/contenedores-pilas-hero.jpg'
      },
      beneficios: [
        {
          icono: 'check',
          titulo: 'Visibilidad del nivel de llenado',
          texto: 'Cuerpo transparente en policarbonato en la línea C-Thru.'
        },
        {
          icono: 'shield',
          titulo: 'Acopio seguro',
          texto: 'Extremos en Duratec de alta resistencia y boca controlada para pilas.'
        },
        {
          icono: 'sliders',
          titulo: 'Versatilidad de ubicación',
          texto: 'Formatos de mesón (5 L), piso (10 y 15 L) o traslado manual (8 L).'
        }
      ],
      especificaciones: {
        material: 'Policarbonato + Duratec / PEAD',
        capacidadResumen: '5, 8, 10 y 15 L',
        aperturas: 'Boca superior específica para pilas'
      },
      colores: ['rojo', 'transparente'],
      modelos: [
        {
          codigo: 'C-THRU 5 LITROS',
          capacidad: '5 litros',
          medidas: 'Alto: 40 cm · Diámetro: 24 cm',
          material: 'Policarbonato (extremos Duratec)',
          notas: ['Ideal para mesones y recepciones'],
          imagen: ''
        },
        {
          codigo: 'C-THRU 10 LITROS',
          capacidad: '10 litros',
          medidas: 'Alto: 65 cm · Diámetro: 24 cm',
          material: 'Policarbonato (extremos Duratec)',
          notas: ['Cuerpo transparente cilíndrico'],
          imagen: ''
        },
        {
          codigo: 'C-THRU 15 LITROS',
          capacidad: '15 litros',
          medidas: 'Alto: 90 cm · Diámetro: 24 cm',
          material: 'Policarbonato (extremos Duratec)',
          notas: ['Alta capacidad para puntos de alto tráfico'],
          imagen: ''
        },
        {
          codigo: 'CONTENEDOR 8 L',
          capacidad: '8 litros',
          medidas: 'Alto: 28 cm · Ancho: 23 cm · Prof.: 21 cm',
          material: 'PEAD',
          notas: ['Con manilla para fácil traslado'],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    // ========================================================================
    // CATEGORÍA: GRAN VOLUMEN
    // ========================================================================
    {
      id: 'mobicolor',
      categoria: 'gran-volumen',
      nombre: 'Mobicolor',
      subtitulo: 'Móviles y resistentes, en diferentes tamaños y colores.',
      descripcion:
        'Los contenedores con ruedas facilitan la separación y acopio de grandes volúmenes de residuos en espacios interiores y exteriores. Cuentan con tapa fija abatible y ruedas con eje de acero inoxidable.',
      ambiente: ['Industrial', 'Bodegas', 'Exterior', 'Grandes Volúmenes'],
      etiqueta: '120 L a 1100 L',
      visualTipo: 'mobicolor',
      imagenes: {
        principal: 'assets/productos/mobicolor-hero.jpg'
      },
      beneficios: [
        {
          icono: 'shield',
          titulo: 'Eje de acero inoxidable',
          texto: 'Ruedas de alta resistencia que permiten traslados seguros y sin esfuerzo.'
        },
        {
          icono: 'ruler',
          titulo: 'Amplio rango de volúmenes',
          texto: 'Cinco capacidades estándar desde 120 L hasta 1100 L.'
        },
        {
          icono: 'palette',
          titulo: 'Serigrafiado institucional',
          texto: 'Disponible en 8 colores con opción de logo y rotulación de residuo.'
        }
      ],
      especificaciones: {
        material: 'HDPE de alta resistencia',
        capacidadResumen: '120, 240, 360, 770 y 1100 L',
        aperturas: 'Tapa fija abatible · 2 o 4 ruedas'
      },
      colores: ['verde', 'rojo', 'amarillo', 'negro', 'azul', 'gris', 'cafe', 'naranja'],
      modelos: [
        {
          codigo: '120 L',
          capacidad: '120 litros',
          medidas: '93 × 50 × 55 cm',
          material: 'HDPE',
          notas: ['2 ruedas'],
          imagen: ''
        },
        {
          codigo: '240 L',
          capacidad: '240 litros',
          medidas: '106 × 58 × 74 cm',
          material: 'HDPE',
          notas: ['2 ruedas'],
          imagen: ''
        },
        {
          codigo: '360 L',
          capacidad: '360 litros',
          medidas: '111 × 59 × 88 cm',
          material: 'HDPE',
          notas: ['2 ruedas'],
          imagen: ''
        },
        {
          codigo: '770 L',
          capacidad: '770 litros',
          medidas: '137 × 135 × 77 cm',
          material: 'HDPE',
          notas: ['4 ruedas'],
          imagen: ''
        },
        {
          codigo: '1100 L',
          capacidad: '1100 litros',
          medidas: '136 × 138 × 109 cm',
          material: 'HDPE',
          notas: ['4 ruedas'],
          imagen: ''
        }
      ],
      destacadoExtra: {
        titulo: 'Personalización corporativa',
        items: [
          'Posibilidad de serigrafiado con logos institucionales',
          'Rotulación de fracciones según estándar NCh 3322'
        ]
      },
      visible: true
    },

    {
      id: 'rotoglobe-3000',
      categoria: 'gran-volumen',
      nombre: 'Rotoglobe 3000',
      subtitulo: 'Calidad y practicidad para potenciar el reciclaje municipal.',
      descripcion:
        'Contenedor exterior de gran capacidad para parques, calles y espacios abiertos. Su altura contenida disminuye el impacto visual mientras su doble compuerta inferior agiliza el vaciado y reduce la frecuencia de retiros.',
      ambiente: ['Municipal', 'Parques', 'Vía Pública', 'Exterior'],
      etiqueta: '3.000 Litros',
      visualTipo: 'rotoglobe',
      imagenes: {
        principal: 'assets/productos/rotoglobe-3000-hero.jpg'
      },
      beneficios: [
        {
          icono: 'shield',
          titulo: 'Máxima resistencia climática',
          texto: 'HDPE resistente a radiación UV, químicos, temperatura e impactos.'
        },
        {
          icono: 'sliders',
          titulo: 'Doble compuerta inferior',
          texto: 'Vaciado rápido y seguro que optimiza las rutas de recolección.'
        },
        {
          icono: 'check',
          titulo: 'Retención de lixiviados',
          texto: 'Amplia base fácil de limpiar con opción de pedal integrado.'
        }
      ],
      especificaciones: {
        material: 'HDPE alta resistencia térmica, química y UV',
        capacidadResumen: '3.000 litros',
        aperturas: 'Boca diferenciada por residuo (cuerpo gris)'
      },
      colores: ['verde', 'amarillo', 'azul', 'gris', 'cafe'],
      modelos: [
        {
          codigo: 'ROTOGLOBE 3000',
          capacidad: '3.000 litros',
          medidas: 'Alto: 163 cm · Ancho: 160 cm · Prof.: 165 cm',
          material: 'HDPE de alta resistencia con protección UV',
          notas: [
            'Fracciones disponibles: Vidrios, Plásticos, Papeles, Otros y Orgánicos',
            'Opción de incorporar pedal de apertura',
            'Base amplia diseñada para retención de lixiviados'
          ],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    // ========================================================================
    // CATEGORÍA: EXTERIOR Y TEMÁTICOS
    // ========================================================================
    {
      id: 'contenedores-mascotas',
      categoria: 'exterior',
      nombre: 'Contenedores para Mascotas',
      subtitulo: 'Diseñados para la recogida higiénica de desechos en espacios públicos.',
      descripcion:
        'Soluciones especializadas en Durapol de alta resistencia para parques, condominios y paseos peatonales. Facilitan la reposición de bolsas, promueven la tenencia responsable y mantienen los entornos limpios.',
      ambiente: ['Parques', 'Condominios', 'Espacios Públicos'],
      etiqueta: 'Higiene Urbana',
      visualTipo: 'mascotas',
      imagenes: {
        principal: 'assets/productos/contenedores-mascotas-hero.jpg'
      },
      beneficios: [
        {
          icono: 'check',
          titulo: 'Espacios más limpios',
          texto: 'Facilita la recogida higiénica de heces de perros en zonas públicas.'
        },
        {
          icono: 'shield',
          titulo: 'Material Durapol',
          texto: 'Alta resistencia a la intemperie, impactos y corrosión.'
        },
        {
          icono: 'sliders',
          titulo: 'Fácil mantención',
          texto: 'Reposición rápida de bolsas y vaciado higiénico.'
        }
      ],
      especificaciones: {
        material: 'Durapol + Poste de acero (según modelo)',
        capacidadResumen: 'Dispensador / 25 L / 35 L / 50 L',
        aperturas: 'Fijación en poste o pared con dispensador'
      },
      colores: ['verde', 'negro', 'rojo'],
      modelos: [
        {
          codigo: 'DISPENSADOR PRÁCTICO',
          capacidad: 'Solo dispensador de bolsas',
          medidas: '35 × 42 × 19 cm',
          material: 'Durapol',
          notas: ['Fijación en poste o pared'],
          imagen: ''
        },
        {
          codigo: 'CONTENEDOR 35 L',
          capacidad: '35 litros + dispensador',
          medidas: '114 × 44 × 35 cm (verificar ficha)',
          material: 'Durapol',
          notas: ['Colores: verde, rojo, negro'],
          imagen: ''
        },
        {
          codigo: 'SEÑALÉTICA COMPLETA',
          capacidad: '25 litros + dispensador',
          medidas: 'Con poste de acero incluido',
          material: 'Durapol + Acero',
          notas: ['Incluye señal reglamentaria'],
          imagen: ''
        },
        {
          codigo: 'SEÑALÉTICA II',
          capacidad: '50 litros + dispensador',
          medidas: 'Con poste de acero incluido',
          material: 'Durapol + Acero',
          notas: ['Incluye señal reglamentaria'],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'contenedores-animales',
      categoria: 'exterior',
      nombre: 'Contenedores Animales',
      subtitulo: 'Reciclar jugando, cuidar siempre: diversión que enseña hábitos.',
      descripcion:
        'Contenedores temáticos de gran atractivo visual para colegios, parques infantiles, hoteles y espacios familiares. Motivan el reciclaje desde temprana edad con estructura exterior resistente y tacho metálico interno.',
      ambiente: ['Colegios', 'Parques', 'Hoteles', 'Espacios Infantiles'],
      etiqueta: 'Educación Ambiental',
      visualTipo: 'animales',
      imagenes: {
        principal: 'assets/productos/contenedores-animales-hero.jpg'
      },
      beneficios: [
        {
          icono: 'recycle',
          titulo: 'Educan y concientizan',
          texto: 'Fomentan hábitos de reciclaje responsables desde temprana edad.'
        },
        {
          icono: 'shield',
          titulo: 'Durapol exterior',
          texto: 'Polietileno de alta durabilidad apto para uso continuo al aire libre.'
        },
        {
          icono: 'check',
          titulo: 'Fácil vaciado',
          texto: 'Incorporan contenedor interno metálico para una extracción simple.'
        }
      ],
      especificaciones: {
        material: 'Durapol / Polietileno + Interno metálico',
        capacidadResumen: '52 L y 85 L',
        aperturas: 'Boca frontal temática de fácil acceso'
      },
      colores: ['azul', 'cafe', 'verde'],
      modelos: [
        {
          codigo: 'DELFÍN',
          capacidad: '85 litros',
          medidas: 'Alto: 118 cm · Ancho: 75 cm · Prof.: 92 cm',
          material: 'Durapol',
          notas: ['Contenedor interno metálico'],
          imagen: ''
        },
        {
          codigo: 'OSO',
          capacidad: '52 litros',
          medidas: 'Alto: 94 cm · Ancho: 76 cm · Prof.: 74 cm',
          material: 'Durapol',
          notas: ['Contenedor interno metálico'],
          imagen: ''
        },
        {
          codigo: 'RANA',
          capacidad: '52 litros',
          medidas: 'Alto: 87 cm · Ancho: 74 cm · Prof.: 79 cm',
          material: 'Durapol',
          notas: ['Contenedor interno metálico'],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'papeleras-cigarros',
      categoria: 'exterior',
      nombre: 'Papeleras para Cigarros',
      subtitulo: 'Limpieza que se nota, espacios que se respetan.',
      descripcion:
        'Ceniceros y papeleras diseñadas específicamente para exteriores y zonas de fumadores. Evitan colillas en el suelo, reducen riesgos de incendio y cuentan con cerradura y puerta desmontable para un vaciado seguro.',
      ambiente: ['Exterior', 'Accesos', 'Terrazas', 'Edificios'],
      etiqueta: 'Anticorrosivo',
      visualTipo: 'cigarros',
      imagenes: {
        principal: 'assets/productos/papeleras-cigarros-hero.jpg'
      },
      beneficios: [
        {
          icono: 'shield',
          titulo: 'Seguros y resistentes',
          texto: 'Materiales anticorrosivos con cerradura y puerta desmontable.'
        },
        {
          icono: 'sliders',
          titulo: 'Instalación versátil',
          texto: 'Fijables a paredes, postes o instalados directamente sobre el suelo.'
        },
        {
          icono: 'building',
          titulo: 'Diseño sobrio y moderno',
          texto: 'Acabado elegante que se integra en accesos corporativos y terrazas.'
        }
      ],
      especificaciones: {
        material: 'Durapol + Acero inoxidable / Acero',
        capacidadResumen: '3, 4 y 10 L',
        aperturas: 'Rejilla apagacolillas + cerradura de seguridad'
      },
      colores: ['negro'],
      modelos: [
        {
          codigo: 'CIG-A1 · COMPACTO',
          capacidad: '3 litros',
          medidas: 'Alto: 53 cm · Ancho: 19 cm · Prof.: 12 cm',
          material: 'Durapol y revestimiento acero inox.',
          notas: ['Fijación en muro o poste'],
          imagen: ''
        },
        {
          codigo: 'CIG-B1 · ESTÁNDAR',
          capacidad: '10 litros',
          medidas: 'Alto: 103 cm · Ancho: 27 cm · Prof.: 21 cm',
          material: 'Durapol y revestimiento acero inox.',
          notas: ['Columna de piso de alta capacidad'],
          imagen: ''
        },
        {
          codigo: 'CIG-C1 · PREMIUM',
          capacidad: '4 litros',
          medidas: 'Alto: 94 cm · Ancho: 76 cm · Prof.: 74 cm',
          material: 'Cuerpo y revestimiento de acero',
          notas: ['Diseño arquitectónico de pie'],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'contenedores-exterior',
      categoria: 'exterior',
      nombre: 'Contenedores para Exterior',
      subtitulo: 'Soluciones urbanas para parques, patios y espacios públicos.',
      descripcion:
        'Línea de papeleras y contenedores urbanos de distintos formatos y materiales para facilitar la separación de residuos al aire libre en plazas, estaciones de transporte, campus e instituciones.',
      ambiente: ['Parques', 'Plazas', 'Estaciones', 'Exterior'],
      etiqueta: 'Mobiliario Urbano',
      visualTipo: 'exterior-urbano',
      imagenes: {
        principal: 'assets/productos/contenedores-exterior-hero.jpg'
      },
      beneficios: [
        {
          icono: 'shield',
          titulo: 'Alta resistencia urbana',
          texto: 'Opciones en HDPE, acero, Durapol con policarbonato y LDPE.'
        },
        {
          icono: 'grid',
          titulo: 'Múltiples formatos',
          texto: 'Modelos fijables a poste/muro, con arco metálico o cuerpo transparente.'
        },
        {
          icono: 'check',
          titulo: 'Vaciado práctico',
          texto: 'Puertas frontales y tambor basculante diseñados para alto tránsito.'
        }
      ],
      especificaciones: {
        material: 'HDPE · Acero · Durapol/Policarbonato · LDPE',
        capacidadResumen: '50, 136 y 180 L',
        aperturas: 'Abertura única o triple según modelo'
      },
      colores: ['verde', 'amarillo', 'azul', 'rojo', 'gris'],
      modelos: [
        {
          codigo: 'D-50 · DINCUA',
          capacidad: '50 litros',
          medidas: 'Alto: 81 cm · Ancho: 48 cm · Prof.: 36 cm',
          material: 'HDPE',
          notas: ['Fijable en poste o pared', 'Ideal para espacios reducidos'],
          imagen: ''
        },
        {
          codigo: 'S-50 · SANTIAGO',
          capacidad: '50 litros',
          medidas: 'Arco: 90 cm · Tambor: 64 cm · Diám.: 38 cm',
          material: 'Acero',
          notas: ['Ideal para punto verde y alto tránsito'],
          imagen: ''
        },
        {
          codigo: 'C-180 · C-THRU 180',
          capacidad: '180 litros',
          medidas: 'Alto: 98 cm · Diámetro: 58 cm',
          material: 'Durapol y policarbonato',
          notas: ['Cuerpo transparente', 'Abertura única o triple'],
          imagen: ''
        },
        {
          codigo: 'E-136 · EURO',
          capacidad: '136 litros',
          medidas: 'Arco: 115 cm · Tambor: 58 cm · Prof.: 40 cm',
          material: 'LDPE',
          notas: ['Puerta frontal para vaciado sencillo'],
          imagen: ''
        }
      ],
      destacadoExtra: null,
      visible: true
    }
  ]
};
