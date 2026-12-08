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
    logo: 'assets/logos/logo-resiter-gvdr.jpeg',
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
      nombreCorto: 'Interior',
      descripcion: 'Oficinas, colegios, instituciones y áreas comunes'
    },
    {
      id: 'metalicos',
      nombre: 'Puntos Limpios Metálicos',
      nombreCorto: 'Metálicos',
      descripcion: 'Estaciones en acero galvanizado, techos, revestimientos y accesorios'
    },
    {
      id: 'jaulas-estructuras',
      nombre: 'Jaulas y Estructuras Metálicas',
      nombreCorto: 'Jaulas / Estruct.',
      descripcion: 'Jaulas reforzadas, portacontenedores, plegables, carros y estantes'
    },
    {
      id: 'especializados',
      nombre: 'Soluciones Compactas y Especializadas',
      nombreCorto: 'Especializados',
      descripcion: 'Espacios reducidos, botellas, bolsas y recolección de pilas'
    },
    {
      id: 'exterior',
      nombre: 'Espacios Públicos, Exterior y Temáticos',
      nombreCorto: 'Exterior',
      descripcion: 'Parques, áreas urbanas, mascotas, cigarrillos y educación'
    },
    {
      id: 'gran-volumen',
      nombre: 'Gran Volumen y Reciclaje Municipal',
      nombreCorto: 'Gran Volumen',
      descripcion: 'Alto tráfico, bodegas, industrias y vía pública'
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
    grisOscuro: { nombre: 'Gris oscuro', residuo: 'Neutro', hex: '#3F454B' },
    grisClaro: { nombre: 'Gris claro', residuo: 'Neutro', hex: '#D1D5DB' },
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
          imagen: 'assets/productos/ciclo-pro-50.jpg'
        },
        {
          codigo: 'CICLO PRO 100',
          capacidad: '100 litros',
          medidas: '77 × 38 × 65 cm',
          material: 'Plástico (PP)',
          notas: [],
          imagen: 'assets/productos/ciclo-pro-100.jpg'
        },
        {
          codigo: 'CICLO PRO 240',
          capacidad: '240 litros',
          medidas: '110 × 50 × 70 cm',
          material: 'Plástico (PP)',
          notas: [],
          imagen: 'assets/productos/ciclo-pro-240.jpg'
        },
        {
          codigo: 'CICLO PRO TRIPLE',
          capacidad: '3 × 80 litros (240 L)',
          medidas: '100 × 40 × 85 cm',
          material: 'Plástico (PP)',
          notas: ['Estación integrada 3 fracciones'],
          imagen: 'assets/productos/ciclo-pro-triple.jpg'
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
          imagen: 'assets/productos/eco-flow-53.jpg'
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
          imagen: 'assets/productos/ciclo-one-60.jpg'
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
          imagen: 'assets/productos/circularis-120.jpg'
        },
        {
          codigo: '87 L / CON LETRERO',
          capacidad: '87 litros',
          medidas: 'Formato esbelto estándar',
          material: 'HDPE',
          notas: ['Incluye letrero superior de señalética', 'Tapa a elección'],
          imagen: 'assets/productos/circularis-87-letrero.jpg'
        },
        {
          codigo: '87 L / SIN LETRERO',
          capacidad: '87 litros',
          medidas: 'Formato esbelto compacto',
          material: 'HDPE',
          notas: ['Ideal bajo mesones o con señalética mural'],
          imagen: 'assets/productos/circularis-87-sin.jpg'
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
          imagen: 'assets/productos/spectrum-cubo.jpg'
        },
        {
          codigo: 'SPECTRUM ELIPSE',
          capacidad: '83 litros',
          medidas: '77 × 40 × 40 cm',
          material: 'Acero calibre 18',
          notas: ['Formato curvo ideal para remates o islas dobles/cuádruples'],
          imagen: 'assets/productos/spectrum-elipse.jpg'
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
          imagen: 'assets/productos/metalizado-pedal.jpg'
        },
        {
          codigo: 'PEDAL 22 L',
          capacidad: '22 litros',
          medidas: '48 × 26 × 40 cm',
          material: 'PP IML símil acero',
          notas: ['Apertura a pedal'],
          imagen: 'assets/productos/metalizado-pedal.jpg'
        },
        {
          codigo: 'PEDAL 44 L',
          capacidad: '44 litros',
          medidas: '61 × 32 × 50 cm',
          material: 'PP IML símil acero',
          notas: ['Apertura a pedal'],
          imagen: 'assets/productos/metalizado-pedal.jpg'
        },
        {
          codigo: 'VAIVÉN 10 L',
          capacidad: '10 litros',
          medidas: '36 × 19 × 26 cm',
          material: 'PP IML símil acero',
          notas: ['Tapa vaivén'],
          imagen: 'assets/productos/metalizado-vaiven.jpg'
        },
        {
          codigo: 'VAIVÉN 26 L',
          capacidad: '26 litros',
          medidas: '50 × 26 × 35 cm',
          material: 'PP IML símil acero',
          notas: ['Tapa vaivén'],
          imagen: 'assets/productos/metalizado-vaiven.jpg'
        },
        {
          codigo: 'VAIVÉN 53 L',
          capacidad: '53 litros',
          medidas: '64 × 32 × 44 cm',
          material: 'PP IML símil acero',
          notas: ['Tapa vaivén'],
          imagen: 'assets/productos/metalizado-vaiven.jpg'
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
          imagen: 'assets/productos/estacion-3-iso.jpg'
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
          imagen: 'assets/productos/botella-despiece.jpg'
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
          imagen: 'assets/productos/apilable-20.jpg'
        },
        {
          codigo: 'EASYMAX 35 L',
          capacidad: '35 litros',
          medidas: '41 × 40 × 39 cm',
          material: 'PP (70% reciclado)',
          notas: ['Origen: Italia', 'Tapa en color diferenciador'],
          imagen: 'assets/productos/easymax-35.jpg'
        },
        {
          codigo: 'EASYMAX 45 L',
          capacidad: '45 litros',
          medidas: '50 × 40 × 39 cm',
          material: 'PP (70% reciclado)',
          notas: ['Origen: Italia', 'Tapa en color diferenciador'],
          imagen: 'assets/productos/easymax-45.jpg'
        },
        {
          codigo: 'EASY TROLLEY 45 L',
          capacidad: '45 litros',
          medidas: '48 × 40 × 49 cm',
          material: 'PP (70% reciclado)',
          notas: ['Origen: Italia', 'Con ruedas integradas en la base'],
          imagen: 'assets/productos/easy-trolley-45.jpg'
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
          imagen: 'assets/productos/set-bolsas-detalle.jpg'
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
          imagen: 'assets/productos/cthru-5.jpg'
        },
        {
          codigo: 'C-THRU 10 LITROS',
          capacidad: '10 litros',
          medidas: 'Alto: 65 cm · Diámetro: 24 cm',
          material: 'Policarbonato (extremos Duratec)',
          notas: ['Cuerpo transparente cilíndrico'],
          imagen: 'assets/productos/cthru-10.jpg'
        },
        {
          codigo: 'C-THRU 15 LITROS',
          capacidad: '15 litros',
          medidas: 'Alto: 90 cm · Diámetro: 24 cm',
          material: 'Policarbonato (extremos Duratec)',
          notas: ['Alta capacidad para puntos de alto tráfico'],
          imagen: 'assets/productos/cthru-15.jpg'
        },
        {
          codigo: 'CONTENEDOR 8 L',
          capacidad: '8 litros',
          medidas: 'Alto: 28 cm · Ancho: 23 cm · Prof.: 21 cm',
          material: 'PEAD',
          notas: ['Con manilla para fácil traslado'],
          imagen: 'assets/productos/pilas-8l.jpg'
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
          imagen: 'assets/productos/mobicolor-120.jpg'
        },
        {
          codigo: '240 L',
          capacidad: '240 litros',
          medidas: '106 × 58 × 74 cm',
          material: 'HDPE',
          notas: ['2 ruedas'],
          imagen: 'assets/productos/mobicolor-240.jpg'
        },
        {
          codigo: '360 L',
          capacidad: '360 litros',
          medidas: '111 × 59 × 88 cm',
          material: 'HDPE',
          notas: ['2 ruedas'],
          imagen: 'assets/productos/mobicolor-360.jpg'
        },
        {
          codigo: '770 L',
          capacidad: '770 litros',
          medidas: '137 × 135 × 77 cm',
          material: 'HDPE',
          notas: ['4 ruedas'],
          imagen: 'assets/productos/mobicolor-770.jpg'
        },
        {
          codigo: '1100 L',
          capacidad: '1100 litros',
          medidas: '136 × 138 × 109 cm',
          material: 'HDPE',
          notas: ['4 ruedas'],
          imagen: 'assets/productos/mobicolor-1100.jpg'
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
          imagen: 'assets/productos/rotoglobe-fracciones.jpg'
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
          imagen: 'assets/productos/mascotas-dispensador.jpg'
        },
        {
          codigo: 'CONTENEDOR 35 L',
          capacidad: '35 litros + dispensador',
          medidas: '114 × 44 × 35 cm (verificar ficha)',
          material: 'Durapol',
          notas: ['Colores: verde, rojo, negro'],
          imagen: 'assets/productos/mascotas-35l.jpg'
        },
        {
          codigo: 'SEÑALÉTICA COMPLETA',
          capacidad: '25 litros + dispensador',
          medidas: 'Con poste de acero incluido',
          material: 'Durapol + Acero',
          notas: ['Incluye señal reglamentaria'],
          imagen: 'assets/productos/mascotas-senal1.jpg'
        },
        {
          codigo: 'SEÑALÉTICA II',
          capacidad: '50 litros + dispensador',
          medidas: 'Con poste de acero incluido',
          material: 'Durapol + Acero',
          notas: ['Incluye señal reglamentaria'],
          imagen: 'assets/productos/mascotas-senal2.jpg'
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
          imagen: 'assets/productos/animal-delfin.jpg'
        },
        {
          codigo: 'OSO',
          capacidad: '52 litros',
          medidas: 'Alto: 94 cm · Ancho: 76 cm · Prof.: 74 cm',
          material: 'Durapol',
          notas: ['Contenedor interno metálico'],
          imagen: 'assets/productos/animal-oso.jpg'
        },
        {
          codigo: 'RANA',
          capacidad: '52 litros',
          medidas: 'Alto: 87 cm · Ancho: 74 cm · Prof.: 79 cm',
          material: 'Durapol',
          notas: ['Contenedor interno metálico'],
          imagen: 'assets/productos/animal-rana.jpg'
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
          imagen: 'assets/productos/cig-a1.jpg'
        },
        {
          codigo: 'CIG-B1 · ESTÁNDAR',
          capacidad: '10 litros',
          medidas: 'Alto: 103 cm · Ancho: 27 cm · Prof.: 21 cm',
          material: 'Durapol y revestimiento acero inox.',
          notas: ['Columna de piso de alta capacidad'],
          imagen: 'assets/productos/cig-b1.jpg'
        },
        {
          codigo: 'CIG-C1 · PREMIUM',
          capacidad: '4 litros',
          medidas: 'Alto: 94 cm · Ancho: 76 cm · Prof.: 74 cm',
          material: 'Cuerpo y revestimiento de acero',
          notas: ['Diseño arquitectónico de pie'],
          imagen: 'assets/productos/cig-c1.jpg'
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
          imagen: 'assets/productos/ext-d50.jpg'
        },
        {
          codigo: 'S-50 · SANTIAGO',
          capacidad: '50 litros',
          medidas: 'Arco: 90 cm · Tambor: 64 cm · Diám.: 38 cm',
          material: 'Acero',
          notas: ['Ideal para punto verde y alto tránsito'],
          imagen: 'assets/productos/ext-s50.jpg'
        },
        {
          codigo: 'C-180 · C-THRU 180',
          capacidad: '180 litros',
          medidas: 'Alto: 98 cm · Diámetro: 58 cm',
          material: 'Durapol y policarbonato',
          notas: ['Cuerpo transparente', 'Abertura única o triple'],
          imagen: 'assets/productos/ext-c180.jpg'
        },
        {
          codigo: 'E-136 · EURO',
          capacidad: '136 litros',
          medidas: 'Arco: 115 cm · Tambor: 58 cm · Prof.: 40 cm',
          material: 'LDPE',
          notas: ['Puerta frontal para vaciado sencillo'],
          imagen: 'assets/productos/ext-e136.jpg'
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    // ========================================================================
    // CATEGORÍA: PUNTOS LIMPIOS METÁLICOS
    // ========================================================================
    {
      id: 'metalico-tipo-a',
      categoria: 'metalicos',
      nombre: 'Puntos Limpios Metálicos Tipo A',
      subtitulo: 'Tapa plana en acero galvanizado, ideal para interiores y espacios sobrios.',
      descripcion:
        'Estaciones metálicas modulares de 1 a 5 cuerpos para oficinas, recepciones, hall central, colegios, casinos, pasillos, bodegas y áreas de producción. Pueden adaptarse a exteriores incorporando tapa acrílica.',
      ambiente: ['Interior', 'Oficinas', 'Casinos', 'Bodegas'],
      etiqueta: 'Destacado · CRA003',
      visualTipo: 'metalico-tapa-plana',
      imagenes: {
        principal: 'assets/productos/metalico-tipo-a-hero.jpg'
      },
      beneficios: [
        {
          icono: 'shield',
          titulo: 'Acero galvanizado robusto',
          texto: 'Estructura metálica de larga vida útil con gráfica adhesiva laminada.'
        },
        {
          icono: 'sliders',
          titulo: 'Tapa abatible y movilidad',
          texto: 'Acceso rápido de vaciado con ruedas giratorias con y sin freno.'
        },
        {
          icono: 'palette',
          titulo: 'Todas las categorías de reciclaje',
          texto: 'Personalizable en colores y gráfica bajo normativa vigente (NCh 3322).'
        }
      ],
      especificaciones: {
        material: 'Acero galvanizado · Gráfica laminada',
        capacidadResumen: '180 a 720 L (1 a 5 cuerpos)',
        aperturas: 'Tapa plana abatible · Boca 20 × 20 cm'
      },
      colores: ['azul', 'amarillo', 'gris', 'verde', 'cafe', 'beige', 'negro', 'rojo', 'morado'],
      modelos: [
        {
          codigo: 'CRA001 · 1 CUERPO',
          capacidad: '180 litros',
          medidas: 'Ancho 50 × Alto 90 × Prof. 45 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/cra001.jpg'
        },
        {
          codigo: 'CRA002 · 2 CUERPOS',
          capacidad: '270 litros',
          medidas: 'Ancho 75 × Alto 90 × Prof. 45 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/cra002.jpg'
        },
        {
          codigo: 'CRA003 · 3 CUERPOS',
          capacidad: '360 litros',
          medidas: 'Ancho 100 × Alto 90 × Prof. 45 cm',
          material: 'Acero galvanizado',
          notas: ['Producto destacado', 'Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/metalico-tipo-a-hero.jpg'
        },
        {
          codigo: 'CRA004 · 4 CUERPOS',
          capacidad: '540 litros',
          medidas: 'Ancho 150 × Alto 90 × Prof. 45 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/cra004.jpg'
        },
        {
          codigo: 'CRA005 · 5 CUERPOS',
          capacidad: '720 litros',
          medidas: 'Ancho 200 × Alto 90 × Prof. 45 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/cra005.jpg'
        }
      ],
      destacadoExtra: {
        titulo: 'Accesorios compatibles (CRA001–005)',
        items: [
          'Buzón lateral de reciclaje (pilas, tabs, tapas PET)',
          'Cenefa superior identificadora',
          'Tapas acrílicas para uso exterior y control de olores'
        ]
      },
      visible: true
    },

    {
      id: 'metalico-tipo-b',
      categoria: 'metalicos',
      nombre: 'Puntos Limpios Metálicos Tipo B',
      subtitulo: 'Tapa diagonal de alta visibilidad para interiores y espacios corporativos.',
      descripcion:
        'Contenedores metálicos de 1 a 5 cuerpos con tapa inclinada que resalta la gráfica y facilita la identificación de cada fracción tanto de lejos como de cerca. Ideales para recepciones, colegios, casinos, pasillos y producción.',
      ambiente: ['Interior', 'Recepciones', 'Colegios', 'Producción'],
      etiqueta: 'Destacado · CRB003',
      visualTipo: 'metalico-tapa-plana',
      imagenes: {
        principal: 'assets/productos/metalico-tipo-b-hero.jpg'
      },
      beneficios: [
        {
          icono: 'check',
          titulo: 'Tapa diagonal ergonómica',
          texto: 'Mejora la visibilidad frontal de las bocas y evita apoyar objetos encima.'
        },
        {
          icono: 'shield',
          titulo: 'Acero galvanizado y gráfica laminada',
          texto: 'Resistente al uso continuo con vinilo adhesivo protegido.'
        },
        {
          icono: 'sliders',
          titulo: 'Fácil mantención y traslado',
          texto: 'Tapa abatible para retiro limpio y ruedas con y sin freno.'
        }
      ],
      especificaciones: {
        material: 'Acero galvanizado · Gráfica laminada',
        capacidadResumen: '180 a 720 L (1 a 5 cuerpos)',
        aperturas: 'Tapa diagonal abatible · Boca 20 × 20 cm'
      },
      colores: ['azul', 'amarillo', 'gris', 'verde', 'cafe', 'beige', 'negro', 'rojo', 'morado'],
      modelos: [
        {
          codigo: 'CRB001 · 1 CUERPO',
          capacidad: '180 litros',
          medidas: 'Ancho 50 × Alto 90/100 × Prof. 45 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crb001.jpg'
        },
        {
          codigo: 'CRB002 · 2 CUERPOS',
          capacidad: '270 litros',
          medidas: 'Ancho 75 × Alto 90/100 × Prof. 45 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crb002.jpg'
        },
        {
          codigo: 'CRB003 · 3 CUERPOS',
          capacidad: '360 litros',
          medidas: 'Ancho 100 × Alto 90/100 × Prof. 45 cm',
          material: 'Acero galvanizado',
          notas: ['Producto destacado', 'Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/metalico-tipo-b-hero.jpg'
        },
        {
          codigo: 'CRB004 · 4 CUERPOS',
          capacidad: '540 litros',
          medidas: 'Ancho 150 × Alto 90/100 × Prof. 45 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crb004.jpg'
        },
        {
          codigo: 'CRB005 · 5 CUERPOS',
          capacidad: '720 litros',
          medidas: 'Ancho 200 × Alto 90/100 × Prof. 45 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crb005.jpg'
        }
      ],
      destacadoExtra: {
        titulo: 'Accesorios compatibles (CRB001–005)',
        items: [
          'Buzón lateral de reciclaje',
          'Cenefas superiores personalizables',
          'Tapas acrílicas para protección exterior'
        ]
      },
      visible: true
    },

    {
      id: 'metalico-tipo-c',
      categoria: 'metalicos',
      nombre: 'Puntos Limpios Metálicos Tipo C',
      subtitulo: 'Con techo de dos aguas en teja asfáltica para interiores y exteriores.',
      descripcion:
        'Estaciones metálicas de 1 a 5 cuerpos diseñadas para operar tanto en interior como a la intemperie. Su techo a dos aguas con teja asfáltica protege los residuos de la lluvia y el sol aportando un diseño distintivo.',
      ambiente: ['Exterior', 'Interior', 'Colegios', 'Patios'],
      etiqueta: 'Teja Asfáltica',
      visualTipo: 'metalico-techo',
      imagenes: {
        principal: 'assets/productos/metalico-tipo-c-hero.jpg'
      },
      beneficios: [
        {
          icono: 'shield',
          titulo: 'Techo a dos aguas en teja asfáltica',
          texto: 'Alta durabilidad frente a lluvia y sol para instalación exterior.'
        },
        {
          icono: 'sliders',
          titulo: 'Movilidad integrada',
          texto: 'Incluye ruedas con y sin freno para reubicar la estación según demanda.'
        },
        {
          icono: 'palette',
          titulo: 'Gráfica laminada personalizable',
          texto: 'Colores por fracción según normativa vigente y marca institucional.'
        }
      ],
      especificaciones: {
        material: 'Acero galvanizado · Teja asfáltica',
        capacidadResumen: '180 a 720 L (1 a 5 cuerpos)',
        aperturas: 'Boca 20 × 20 cm · Altura total 200 cm'
      },
      colores: ['azul', 'amarillo', 'gris', 'verde', 'cafe', 'beige', 'negro', 'rojo', 'morado'],
      modelos: [
        {
          codigo: 'CRC001 · 1 CUERPO',
          capacidad: '180 litros',
          medidas: 'Ancho 45 × Alto 90/200 × Prof. 45 cm',
          material: 'Acero galv. + Teja asfáltica',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crc001.jpg'
        },
        {
          codigo: 'CRC002 · 2 CUERPOS',
          capacidad: '270 litros',
          medidas: 'Ancho 75 × Alto 90/200 × Prof. 45 cm',
          material: 'Acero galv. + Teja asfáltica',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crc002.jpg'
        },
        {
          codigo: 'CRC003 · 3 CUERPOS',
          capacidad: '360 litros',
          medidas: 'Ancho 100 × Alto 90/200 × Prof. 45 cm',
          material: 'Acero galv. + Teja asfáltica',
          notas: ['Producto destacado', 'Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/metalico-tipo-c-hero.jpg'
        },
        {
          codigo: 'CRC004 · 4 CUERPOS',
          capacidad: '540 litros',
          medidas: 'Ancho 150 × Alto 90/200 × Prof. 45 cm',
          material: 'Acero galv. + Teja asfáltica',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crc004.jpg'
        },
        {
          codigo: 'CRC005 · 5 CUERPOS',
          capacidad: '720 litros',
          medidas: 'Ancho 200 × Alto 90/200 × Prof. 45 cm',
          material: 'Acero galv. + Teja asfáltica',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crc005.jpg'
        }
      ],
      destacadoExtra: {
        titulo: 'Accesorios compatibles (CRC001–005)',
        items: ['Buzón lateral de reciclaje', 'Tapas acrílicas protectoras']
      },
      visible: true
    },

    {
      id: 'metalico-tipo-d',
      categoria: 'metalicos',
      nombre: 'Puntos Limpios Metálicos Tipo D',
      subtitulo: 'Techo EcoFriendly con cenefa preparada para vegetación y estética verde.',
      descripcion:
        'Puntos limpios metálicos de 1 a 5 cuerpos aptos para interiores y exteriores. Su techo y cenefa superior están diseñados para incorporar decoraciones orgánicas, proyectando una imagen amigable y ecológica.',
      ambiente: ['Interior', 'Exterior', 'Parques', 'Instituciones'],
      etiqueta: 'Techo EcoFriendly',
      visualTipo: 'metalico-techo',
      imagenes: {
        principal: 'assets/productos/metalico-tipo-d-hero.jpg'
      },
      beneficios: [
        {
          icono: 'recycle',
          titulo: 'Cenefa EcoFriendly',
          texto: 'Techo superior diseñado para decoración orgánica y mensaje sustentable.'
        },
        {
          icono: 'shield',
          titulo: 'Construcción en acero galvanizado',
          texto: 'Incluye teja asfáltica y gráfica adhesiva laminada de alta resistencia.'
        },
        {
          icono: 'sliders',
          titulo: 'Ruedas con y sin freno',
          texto: 'Permite desplazar y fijar con seguridad la estación en cualquier espacio.'
        }
      ],
      especificaciones: {
        material: 'Acero galvanizado · Teja asfáltica · Gráfica',
        capacidadResumen: '180 a 720 L (1 a 5 cuerpos)',
        aperturas: 'Boca 20 × 20 cm · Altura total 200 cm'
      },
      colores: ['azul', 'amarillo', 'gris', 'verde', 'cafe', 'beige', 'negro', 'rojo', 'morado'],
      modelos: [
        {
          codigo: 'CRD001 · 1 CUERPO',
          capacidad: '180 litros',
          medidas: 'Ancho 45 × Alto 90/200 × Prof. 45 cm',
          material: 'Acero galv. + Techo Eco',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crd001.jpg'
        },
        {
          codigo: 'CRD002 · 2 CUERPOS',
          capacidad: '270 litros',
          medidas: 'Ancho 75 × Alto 90/200 × Prof. 45 cm',
          material: 'Acero galv. + Techo Eco',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crd002.jpg'
        },
        {
          codigo: 'CRD003 · 3 CUERPOS',
          capacidad: '360 litros',
          medidas: 'Ancho 100 × Alto 90/200 × Prof. 45 cm',
          material: 'Acero galv. + Techo Eco',
          notas: ['Producto destacado', 'Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crd004.jpg'
        },
        {
          codigo: 'CRD004 · 4 CUERPOS',
          capacidad: '540 litros',
          medidas: 'Ancho 150 × Alto 90/200 × Prof. 45 cm',
          material: 'Acero galv. + Techo Eco',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crd004.jpg'
        },
        {
          codigo: 'CRD005 · 5 CUERPOS',
          capacidad: '720 litros',
          medidas: 'Ancho 200 × Alto 90/200 × Prof. 45 cm',
          material: 'Acero galv. + Techo Eco',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crd005.jpg'
        }
      ],
      destacadoExtra: {
        titulo: 'Accesorios compatibles (CRD001–005)',
        items: ['Buzón lateral de reciclaje', 'Tapas acrílicas protectoras']
      },
      visible: true
    },

    {
      id: 'revestimiento-contenedores-crm',
      categoria: 'metalicos',
      nombre: 'Punto Limpio para Contenedores (Serie CRM)',
      subtitulo: 'Revestimiento metálico de tamaño mediano para organizar contenedores plásticos.',
      descripcion:
        'Estructura metálica con puertas frontales y cenefa superior que permite almacenar, proteger y presentar de forma ordenada los contenedores plásticos comunes según residuo. Adecuado para plazas, parques, colegios, galpones y estacionamientos.',
      ambiente: ['Exterior', 'Interior', 'Plazas', 'Estacionamientos'],
      etiqueta: 'Destacado · CRM005',
      visualTipo: 'metalico-tapa-plana',
      imagenes: {
        principal: 'assets/productos/revestimiento-crm-hero.jpg'
      },
      beneficios: [
        {
          icono: 'grid',
          titulo: 'De 1 a 6 cuerpos modulares',
          texto: 'Cubre capacidades combinadas desde 360 L hasta 2.160 L.'
        },
        {
          icono: 'sliders',
          titulo: 'Puertas frontales de acceso',
          texto: 'Facilitan el retiro y reemplazo de los contenedores plásticos internos.'
        },
        {
          icono: 'palette',
          titulo: 'Cenefa de 25 cm incluida',
          texto: 'Gráfica adhesiva laminada con señalética educativa por residuo.'
        }
      ],
      especificaciones: {
        material: 'Acero galvanizado · Gráfica laminada',
        capacidadResumen: '360 a 2.160 L (1 a 6 cuerpos)',
        aperturas: 'Boca 20 × 20 cm · Puertas frontales + Cenefa 25 cm'
      },
      colores: ['azul', 'amarillo', 'gris', 'verde', 'cafe', 'beige', 'negro', 'rojo', 'morado'],
      modelos: [
        {
          codigo: 'CRM001 · 1 CUERPO',
          capacidad: '360 litros',
          medidas: '100 × 120 × 80 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crm001.jpg'
        },
        {
          codigo: 'CRM002 · 2 CUERPOS',
          capacidad: '720 litros',
          medidas: '200 × 120 × 80 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crm002.jpg'
        },
        {
          codigo: 'CRM003 · 3 CUERPOS',
          capacidad: '1.080 litros',
          medidas: '300 × 120 × 80 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crm003.jpg'
        },
        {
          codigo: 'CRM004 · 4 CUERPOS',
          capacidad: '1.440 litros',
          medidas: '400 × 120 × 80 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crm004.jpg'
        },
        {
          codigo: 'CRM005 · 5 CUERPOS',
          capacidad: '1.800 litros',
          medidas: '500 × 120 × 80 cm',
          material: 'Acero galvanizado',
          notas: ['Producto destacado · 20 × 20 cm'],
          imagen: 'assets/productos/revestimiento-crm-hero.jpg'
        },
        {
          codigo: 'CRM006 · 6 CUERPOS',
          capacidad: '2.160 litros',
          medidas: '600 × 120 × 80 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 20 × 20 cm'],
          imagen: 'assets/productos/crm006.jpg'
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'punto-limpio-alfa',
      categoria: 'metalicos',
      nombre: 'Puntos Limpios Modelo Alfa',
      subtitulo: 'Estación metálica de gran volumen con techo en teja asfáltica.',
      descripcion:
        'Pensados para albergar grandes volúmenes de residuos (1.000 a 6.000 L) en espacios amplios interiores o exteriores como bodegas, galpones, ingresos a plantas, patios, estacionamientos, parques y colegios. Permite gráfica personalizada en cara posterior.',
      ambiente: ['Exterior', 'Plantas', 'Galpones', 'Parques'],
      etiqueta: 'Hasta 6.000 L',
      visualTipo: 'metalico-techo',
      imagenes: {
        principal: 'assets/productos/modelo-alfa-hero.jpg'
      },
      beneficios: [
        {
          icono: 'ruler',
          titulo: 'Gran capacidad modular',
          texto: '1.000 L por cuerpo, escalable de 1 hasta 6 cuerpos (6.000 L).'
        },
        {
          icono: 'shield',
          titulo: 'Techo de teja asfáltica',
          texto: 'Acero galvanizado con cubierta resistente a condiciones climáticas.'
        },
        {
          icono: 'palette',
          titulo: 'Gráfica frontal y posterior',
          texto: 'Adhesivo laminado personalizable incluso en la cara trasera.'
        }
      ],
      especificaciones: {
        material: 'Acero galvanizado · Techo teja asfáltica',
        capacidadResumen: '1.000 a 6.000 L (1 a 6 cuerpos)',
        aperturas: 'Boca amplia 30 × 30 cm · Alto 200 cm'
      },
      colores: ['azul', 'amarillo', 'gris', 'verde', 'cafe', 'beige', 'negro', 'rojo', 'morado'],
      modelos: [
        {
          codigo: 'CRGA001 · 1 CUERPO',
          capacidad: '1.000 litros',
          medidas: '100 × 200 × 100 cm',
          material: 'Acero galv. + Teja',
          notas: ['Abertura: 30 × 30 cm'],
          imagen: 'assets/productos/alfa-1.jpg'
        },
        {
          codigo: 'CRGA002 · 2 CUERPOS',
          capacidad: '2.000 litros',
          medidas: '200 × 200 × 100 cm',
          material: 'Acero galv. + Teja',
          notas: ['Abertura: 30 × 30 cm'],
          imagen: 'assets/productos/alfa-2.jpg'
        },
        {
          codigo: 'CRGA003 · 3 CUERPOS',
          capacidad: '3.000 litros',
          medidas: '300 × 200 × 100 cm',
          material: 'Acero galv. + Teja',
          notas: ['Abertura: 30 × 30 cm'],
          imagen: 'assets/productos/alfa-3.jpg'
        },
        {
          codigo: 'CRGA004 · 4 CUERPOS',
          capacidad: '4.000 litros',
          medidas: '400 × 200 × 100 cm',
          material: 'Acero galv. + Teja',
          notas: ['Abertura: 30 × 30 cm'],
          imagen: 'assets/productos/alfa-4.jpg'
        },
        {
          codigo: 'CRGA005 · 5 CUERPOS',
          capacidad: '5.000 litros',
          medidas: '500 × 200 × 100 cm',
          material: 'Acero galv. + Teja',
          notas: ['Producto destacado · 30 × 30 cm'],
          imagen: 'assets/productos/modelo-alfa-hero.jpg'
        },
        {
          codigo: 'CRGA006 · 6 CUERPOS',
          capacidad: '6.000 litros',
          medidas: '600 × 200 × 100 cm',
          material: 'Acero galv. + Teja',
          notas: ['Abertura: 30 × 30 cm'],
          imagen: 'assets/productos/alfa-6.jpg'
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'punto-limpio-beta',
      categoria: 'metalicos',
      nombre: 'Puntos Limpios Modelo Beta',
      subtitulo: 'Estación metálica de gran volumen con cenefa superior de 30 cm.',
      descripcion:
        'Versión de gran capacidad (1.000 a 6.000 L) con remate en cenefa institucional de 30 cm de alto, ideal para bodegas, galpones, ingresos a plantas, estacionamientos, patios, colegios y plazas. Permite gráfica personalizada posterior.',
      ambiente: ['Interior', 'Exterior', 'Bodegas', 'Plantas'],
      etiqueta: 'Cenefa 30 cm',
      visualTipo: 'metalico-tapa-plana',
      imagenes: {
        principal: 'assets/productos/modelo-beta-hero.jpg'
      },
      beneficios: [
        {
          icono: 'ruler',
          titulo: 'Hasta 6.000 litros de acopio',
          texto: 'Formatos de 1 a 6 cuerpos con 1.000 L por módulo.'
        },
        {
          icono: 'palette',
          titulo: 'Cenefa institucional de 30 cm',
          texto: 'Espacio destacado para logotipo, señalética y mensaje ambiental.'
        },
        {
          icono: 'shield',
          titulo: 'Acero galvanizado + laminado',
          texto: 'Diseñado para operación intensiva con gráfica posterior opcional.'
        }
      ],
      especificaciones: {
        material: 'Acero galvanizado · Gráfica laminada',
        capacidadResumen: '1.000 a 6.000 L (1 a 6 cuerpos)',
        aperturas: 'Boca 30 × 30 cm · Cenefa 30 cm incluida'
      },
      colores: ['azul', 'amarillo', 'gris', 'verde', 'cafe', 'beige', 'negro', 'rojo', 'morado'],
      modelos: [
        {
          codigo: 'BETA 1 CUERPO (CRGA001)',
          capacidad: '1.000 litros',
          medidas: '100 × 200 × 100 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 30 × 30 cm'],
          imagen: 'assets/productos/beta-1.jpg'
        },
        {
          codigo: 'BETA 2 CUERPOS (CRGA002)',
          capacidad: '2.000 litros',
          medidas: '200 × 200 × 100 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 30 × 30 cm'],
          imagen: 'assets/productos/beta-2.jpg'
        },
        {
          codigo: 'BETA 3 CUERPOS (CRGA003)',
          capacidad: '3.000 litros',
          medidas: '300 × 200 × 100 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 30 × 30 cm'],
          imagen: 'assets/productos/beta-3.jpg'
        },
        {
          codigo: 'BETA 4 CUERPOS (CRGA004)',
          capacidad: '4.000 litros',
          medidas: '400 × 200 × 100 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 30 × 30 cm'],
          imagen: 'assets/productos/beta-4.jpg'
        },
        {
          codigo: 'BETA 5 CUERPOS (CRGA005)',
          capacidad: '5.000 litros',
          medidas: '500 × 200 × 100 cm',
          material: 'Acero galvanizado',
          notas: ['Producto destacado · 30 × 30 cm'],
          imagen: 'assets/productos/modelo-beta-hero.jpg'
        },
        {
          codigo: 'BETA 6 CUERPOS (CRGA006)',
          capacidad: '6.000 litros',
          medidas: '600 × 200 × 100 cm',
          material: 'Acero galvanizado',
          notas: ['Abertura: 30 × 30 cm'],
          imagen: 'assets/productos/beta-6.jpg'
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'accesorios-estructuras',
      categoria: 'metalicos',
      nombre: 'Accesorios para Estructuras Metálicas',
      subtitulo: 'Complementos modulares para ampliar funcionalidad en interiores y exteriores.',
      descripcion:
        'Línea de accesorios intercambiables diseñados para potenciar los puntos limpios metálicos de forma rápida: buzones para residuos pequeños, cenefas de señalética y tapas acrílicas de control de olores y protección exterior.',
      ambiente: ['Interior', 'Exterior', 'Complementos'],
      etiqueta: 'Modular',
      visualTipo: 'accesorios',
      imagenes: {
        principal: 'assets/productos/accesorios-estructuras-hero.jpg'
      },
      beneficios: [
        {
          icono: 'sliders',
          titulo: 'Instalación rápida',
          texto: 'Se acoplan directamente a las series metálicas CRA, CRB, CRC y CRD.'
        },
        {
          icono: 'recycle',
          titulo: 'Residuos de menor volumen',
          texto: 'El buzón lateral permite segregar pilas, tabs de latas y tapas PET.'
        },
        {
          icono: 'shield',
          titulo: 'Protección y control de olores',
          texto: 'Las tapas acrílicas evitan dispersión de olores y adaptan a exterior.'
        }
      ],
      especificaciones: {
        material: 'Acero galvanizado · Acrílico · Gráfica laminada',
        capacidadResumen: '3 accesorios compatibles',
        aperturas: 'Compatibles con series CRA, CRB, CRC y CRD'
      },
      colores: ['rojo', 'cafe', 'amarillo', 'azul', 'transparente'],
      modelos: [
        {
          codigo: 'BUZÓN DE RECICLAJE',
          capacidad: 'Residuos de menor volumen',
          medidas: 'Accesorio lateral intercambiable',
          material: 'Acero galvanizado + gráfica',
          notas: [
            'Producto destacado · Útil para pilas, tabs de latas y tapas plásticas',
            'Compatible: CRA001–005, CRB001–005, CRC001–005, CRD001–005'
          ],
          imagen: 'assets/productos/accesorios-estructuras-hero.jpg'
        },
        {
          codigo: 'CENEFAS DE RECICLAJE',
          capacidad: 'Señalética superior',
          medidas: 'Ajustada al ancho de la estación',
          material: 'Acero galvanizado + vinilo laminado',
          notas: [
            'Destaca la zona de reciclaje y suma información o logo corporativo',
            'Compatible: CRA001–005 y CRB001–005'
          ],
          imagen: 'assets/productos/acc-cenefa.jpg'
        },
        {
          codigo: 'TAPAS ACRÍLICAS',
          capacidad: 'Bloqueo de olores / exterior',
          medidas: 'Ajustada a bocas superiores',
          material: 'Acrílico resistente transparente',
          notas: [
            'Bloquea olores, evita dispersión e impide deposición de desechos no deseados',
            'Compatible: CRA001–005, CRB001–005, CRC001–005, CRD001–005'
          ],
          imagen: 'assets/productos/acc-tapa.jpg'
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    // ========================================================================
    // CATEGORÍA: JAULAS Y ESTRUCTURAS METÁLICAS
    // ========================================================================
    {
      id: 'portacontenedores-reciclaje',
      categoria: 'jaulas-estructuras',
      nombre: 'Portacontenedores de Reciclaje',
      subtitulo: 'Estructura metálica para delimitar contenedores plásticos y kits antiderrames.',
      descripcion:
        'Marco metálico con cenefa superior de 40 cm y puerta frontal diseñado para delimitar contenedores plásticos de 110, 240, 660 o 1.100 L asignados a residuos específicos o equipos de emergencia antiderrames en áreas industriales.',
      ambiente: ['Industrial', 'Bodegas', 'Exterior', 'Emergencias'],
      etiqueta: 'Para 110 a 1.100 L',
      visualTipo: 'jaula-metalica',
      imagenes: {
        principal: 'assets/productos/portacontenedores-hero.jpg'
      },
      beneficios: [
        {
          icono: 'shield',
          titulo: 'Orden industrial y seguridad',
          texto: 'Delimita puestos fijos para contenedores o kits antiderrames.'
        },
        {
          icono: 'palette',
          titulo: 'Cenefa de 40 cm de alto',
          texto: 'Amplia señalética laminada visible a larga distancia en planta.'
        },
        {
          icono: 'sliders',
          titulo: 'Puerta frontal operativa',
          texto: 'Permite retirar y reponer contenedores con ruedas sin esfuerzo.'
        }
      ],
      especificaciones: {
        material: 'Acero galvanizado · Gráfica laminada',
        capacidadResumen: 'Para 110, 240, 660 y 1.100 L',
        aperturas: 'Puerta frontal · Cenefa 40 cm de alto'
      },
      colores: ['amarillo', 'azul', 'verde', 'gris', 'rojo', 'negro'],
      modelos: [
        {
          codigo: 'CRK001 · 1 RESIDUO',
          capacidad: 'Contenedor 110 o 240 L',
          medidas: 'Ancho 80 × Alto 150 × Prof. 80 cm',
          material: 'Acero galvanizado',
          notas: ['Puerta frontal'],
          imagen: 'assets/productos/portacontenedores-hero.jpg'
        },
        {
          codigo: 'CRK002 · 2 RESIDUOS',
          capacidad: 'Contenedores 110 o 240 L',
          medidas: 'Ancho 150 × Alto 150 × Prof. 80 cm',
          material: 'Acero galvanizado',
          notas: ['Puerta frontal'],
          imagen: 'assets/productos/crk002.jpg'
        },
        {
          codigo: 'CRK003 · 3 RESIDUOS',
          capacidad: 'Contenedores 110 o 240 L',
          medidas: 'Ancho 220 × Alto 150 × Prof. 80 cm',
          material: 'Acero galvanizado',
          notas: ['Puerta frontal'],
          imagen: 'assets/productos/crk002.jpg'
        },
        {
          codigo: 'CRK004 · 1.100 LITROS',
          capacidad: 'Contenedor 660 o 1.100 L',
          medidas: 'Ancho 150 × Alto 180 × Prof. 110 cm',
          material: 'Acero galvanizado',
          notas: ['Puerta frontal gran volumen'],
          imagen: 'assets/productos/crk004.jpg'
        }
      ],
      destacadoExtra: {
        titulo: 'Nota importante',
        items: [
          'La estructura portacontenedor NO incluye los contenedores plásticos',
          'Compatible con nuestra línea Mobicolor de 120, 240, 770 y 1.100 L'
        ]
      },
      visible: true
    },

    {
      id: 'jaulas-metalicas',
      categoria: 'jaulas-estructuras',
      nombre: 'Modelo Jaulas Metálicas',
      subtitulo: 'Puntos limpios reforzados para residuos apilables y de gran tamaño.',
      descripcion:
        'Jaulas metálicas pintadas con rejas reforzadas y piso en terciado de 15 mm, concebidas para almacenar cartón, papel, botellas plásticas y materiales voluminosos en áreas industriales, producción, estacionamientos y galpones.',
      ambiente: ['Industrial', 'Galpones', 'Estacionamientos', 'Exterior'],
      etiqueta: '1.000 a 2.000 L',
      visualTipo: 'jaula-metalica',
      imagenes: {
        principal: 'assets/productos/jaulas-metalicas-hero.jpg'
      },
      beneficios: [
        {
          icono: 'shield',
          titulo: 'Rejas reforzadas + piso 15 mm',
          texto: 'Estructura metálica pintada con base de terciado gris de 15 mm.'
        },
        {
          icono: 'sliders',
          titulo: 'Abertura frontal amplia',
          texto: 'Facilita la carga y descarga de cartón prensado, sacas y bultos.'
        },
        {
          icono: 'palette',
          titulo: 'Cenefa de 25 cm incluida',
          texto: 'Identificación clara del residuo apilable asignado.'
        }
      ],
      especificaciones: {
        material: 'Metálica pintada · Rejas reforzadas · Piso 15 mm',
        capacidadResumen: '1.000, 1.500 y 2.000 L',
        aperturas: 'Abertura frontal · Cenefa 25 cm incluida'
      },
      colores: ['negro', 'gris', 'amarillo', 'azul'],
      modelos: [
        {
          codigo: 'CRJ001 · JAULA 1 RESIDUO',
          capacidad: '1.000 litros',
          medidas: 'Ancho 100 × Alto 110 × Prof. 100 cm',
          material: 'Metálica reforzada',
          notas: ['Abertura frontal', 'Piso terciado 15 mm gris'],
          imagen: 'assets/productos/crj001.jpg'
        },
        {
          codigo: 'CRJ002 · JAULA 1,5 M',
          capacidad: '1.500 litros',
          medidas: 'Ancho 150 × Alto 110 × Prof. 100 cm',
          material: 'Metálica reforzada',
          notas: ['Abertura frontal', 'Piso terciado 15 mm gris'],
          imagen: 'assets/productos/crj002.jpg'
        },
        {
          codigo: 'CRJ003 · JAULA 2 SACAS',
          capacidad: '2.000 litros',
          medidas: 'Ancho 200 × Alto 110 × Prof. 100 cm',
          material: 'Metálica reforzada',
          notas: ['Doble compartimiento', 'Abertura frontal'],
          imagen: 'assets/productos/jaulas-metalicas-hero.jpg'
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'jaula-exterior-techo',
      categoria: 'jaulas-estructuras',
      nombre: 'Jaula Exterior con Techo Metálico',
      subtitulo: 'Estructura metálica de gran formato para acopio protegido a la intemperie.',
      descripcion:
        'Jaula exterior reforzada de 280 cm de ancho con techo metálico superior (300 × 150 cm) para resguardar materiales apilables como cartón, papel y botellas en áreas industriales, estacionamientos y galpones. Incluye cenefa con gráfica de 280 × 60 cm.',
      ambiente: ['Exterior', 'Industrial', 'Estacionamientos', 'Galpones'],
      etiqueta: 'Techo Metálico',
      visualTipo: 'jaula-metalica',
      imagenes: {
        principal: 'assets/productos/jaula-exterior-hero.jpg'
      },
      beneficios: [
        {
          icono: 'shield',
          titulo: 'Protección climática total',
          texto: 'Techo metálico de 300 × 150 cm con altura de 200 a 220 cm.'
        },
        {
          icono: 'ruler',
          titulo: 'Gran capacidad de acopio',
          texto: 'Cuerpo de 280 × 120 × 100 cm en rejas reforzadas con puertas.'
        },
        {
          icono: 'palette',
          titulo: 'Cenefa gráfica de gran tamaño',
          texto: 'Incluye cenefa frontal personalizable de 280 × 60 cm.'
        }
      ],
      especificaciones: {
        material: 'Estructura metálica pintada · Rejas reforzadas',
        capacidadResumen: 'Acopio gran volumen (280 cm ancho)',
        aperturas: 'Puertas frontales + Techo metálico 200–220 cm'
      },
      colores: ['negro', 'amarillo', 'azul', 'gris'],
      modelos: [
        {
          codigo: 'JAU001 · JAULA EXTERIOR',
          capacidad: 'Acopio apilable gran formato',
          medidas: 'Ancho 280 × Alto 120 × Prof. 100 cm',
          material: 'Metálica pintada y rejas reforzadas',
          notas: ['Incluye cenefa con gráfica de 280 × 60 cm'],
          imagen: 'assets/productos/jau001-estructura.jpg'
        },
        {
          codigo: 'TECHO METÁLICO',
          capacidad: 'Cubierta protectora exterior',
          medidas: 'Ancho 300 × Alto 200–220 × Prof. 150 cm',
          material: 'Estructura y cubierta metálica',
          notas: ['Protege cartón y reciclables de lluvia y sol'],
          imagen: 'assets/productos/jau001-techo.jpg'
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'porta-sacas-plegable',
      categoria: 'jaulas-estructuras',
      nombre: 'Porta Sacas Plegable',
      subtitulo: 'Estructura metálica plegable y apilable con gancho para sacas de 1.000 L.',
      descripcion:
        'Adaptado para eventos, colegios, centros de acopio, galpones y estacionamientos. Incorpora ganchos para fijar maxisacas y sistema plegable que ahorra espacio en bodega y reduce drásticamente los costos de transporte.',
      ambiente: ['Eventos', 'Centros de Acopio', 'Galpones', 'Colegios'],
      etiqueta: 'Plegable · 1.000 L',
      visualTipo: 'porta-sacas',
      imagenes: {
        principal: 'assets/productos/porta-sacas-hero.jpg'
      },
      beneficios: [
        {
          icono: 'layers',
          titulo: 'Plegable y apilable',
          texto: 'Se pliega plano para apilar múltiples unidades y ahorrar flete.'
        },
        {
          icono: 'sliders',
          titulo: 'Gancho integrado para sacas',
          texto: 'Sujeción firme para bolsas y sacas de gran capacidad (1.000 L).'
        },
        {
          icono: 'palette',
          titulo: 'Cenefa superior 50 × 30 cm',
          texto: 'Identificación rápida del residuo en eventos o campañas.'
        }
      ],
      especificaciones: {
        material: 'Estructura metálica plegable',
        capacidadResumen: '1.000 litros',
        aperturas: 'Superior abierta con gancho · Cenefa 50 × 30 cm'
      },
      colores: ['negro', 'gris'],
      modelos: [
        {
          codigo: 'SC001 · PORTA SACAS',
          capacidad: '1.000 litros',
          medidas: 'Ancho 100 × Alto 160 × Prof. 100 cm',
          material: 'Estructura metálica',
          notas: [
            'Sistema de plegado rápido y almacenamiento apilable',
            'Incluye ganchos para sacas y cenefa de 50 × 30 cm'
          ],
          imagen: 'assets/productos/sc001-plegado.jpg'
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'contenedor-plegable',
      categoria: 'jaulas-estructuras',
      nombre: 'Contenedor Plegable (4 Caras)',
      subtitulo: 'Contenedor metálico plegable de 1.000 L con gráfica en sus cuatro caras.',
      descripcion:
        'Contenedor metálico en acero galvanizado con sistema plegable mediante pomeles: fácil de armar, transportar y apilar. Cuenta con revestimiento de vinilo autoadhesivo laminado en sus 4 caras, gancho para sacas y diseño corporativo personalizado.',
      ambiente: ['Eventos', 'Activaciones', 'Colegios', 'Interior / Exterior'],
      etiqueta: '4 Caras · Plegable',
      visualTipo: 'porta-sacas',
      imagenes: {
        principal: 'assets/productos/contenedor-plegable-hero.jpg'
      },
      beneficios: [
        {
          icono: 'layers',
          titulo: 'Sistema plegable con pomeles',
          texto: 'Armado rápido sin herramientas y almacenamiento compacto apilable.'
        },
        {
          icono: 'palette',
          titulo: 'Branding 360° en 4 caras',
          texto: 'Confección y diseño personalizado con colores y logos corporativos.'
        },
        {
          icono: 'sliders',
          titulo: 'Gancho para sacas + cenefa',
          texto: 'Cenefa identificadora de 100 × 20 cm y soporte interior de saca.'
        }
      ],
      especificaciones: {
        material: 'Acero galvanizado · Gráfica laminada 4 caras',
        capacidadResumen: '1.000 litros',
        aperturas: 'Superior con gancho · Cenefa 100 × 20 cm'
      },
      colores: ['amarillo', 'azul', 'verde', 'gris', 'negro'],
      modelos: [
        {
          codigo: 'CPL001 · 4 CARAS',
          capacidad: '1.000 litros',
          medidas: 'Ancho 100 × Alto 130 × Prof. 100 cm',
          material: 'Acero galvanizado + vinilo laminado',
          notas: [
            'Sistema plegable con pomeles y capacidad de apilamiento',
            'Revestimiento gráfico en las 4 caras y cenefa 100 × 20 cm',
            'Servicio de diseño personalizado con colores y logotipos'
          ],
          imagen: 'assets/productos/cpl001-plegado.jpg'
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'contenedor-carro-movil',
      categoria: 'jaulas-estructuras',
      nombre: 'Contenedor Carro Móvil',
      subtitulo: 'Carro metálico de 3 compartimientos con ruedas y manilla de transporte.',
      descripcion:
        'Estructura híbrida dividida en dos compartimientos cerrados para residuos y un compartimiento lateral tipo jaula (ideal para cartón o voluminosos). Adaptado para oficinas, casinos, pasillos, bodegas y áreas de producción.',
      ambiente: ['Interior', 'Exterior', 'Bodegas', 'Producción'],
      etiqueta: '3 Residuos · 750 L',
      visualTipo: 'carro-movil',
      imagenes: {
        principal: 'assets/productos/carro-movil-hero.jpg'
      },
      beneficios: [
        {
          icono: 'grid',
          titulo: 'Configuración mixta 2 + 1 jaula',
          texto: 'Dos espacios cerrados más un compartimiento enrejado para cartón.'
        },
        {
          icono: 'sliders',
          titulo: 'Transporte sin esfuerzo',
          texto: 'Incluye manilla ergonómica lateral y ruedas de alto tráfico.'
        },
        {
          icono: 'shield',
          titulo: 'Acero galvanizado + gráfica',
          texto: 'Acabado industrial con gráfica adhesiva laminada personalizable.'
        }
      ],
      especificaciones: {
        material: 'Acero galvanizado · Gráfica laminada',
        capacidadResumen: '750 litros (3 compartimientos)',
        aperturas: 'Bocas 20 × 20 cm + compartimiento jaula'
      },
      colores: ['amarillo', 'azul', 'gris', 'verde', 'negro'],
      modelos: [
        {
          codigo: 'MV001 · 3 RESIDUOS',
          capacidad: '750 litros',
          medidas: 'Ancho 100 × Alto 100 × Prof. 75 cm',
          material: 'Acero galvanizado',
          notas: [
            'Abertura superior: 20 × 20 cm',
            '2 compartimientos cerrados + 1 compartimiento tipo jaula',
            'Incluye manilla y ruedas para fácil traslado'
          ],
          imagen: 'assets/productos/mv001-vista2.jpg'
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    {
      id: 'estante-4-compartimientos',
      categoria: 'jaulas-estructuras',
      nombre: 'Estante de Reciclaje 4 Compartimientos',
      subtitulo: 'Torre metálica vertical compacta con 4 cajones galvanizados extraíbles.',
      descripcion:
        'Estructura vertical de solo 45 cm de ancho, ideal para oficinas, recepciones, pasillos, colegios, casinos y entornos de trabajo con espacios reducidos. Sus 4 cajones extraíbles en lata galvanizada permiten mantener el orden y vaciar con facilidad.',
      ambiente: ['Interior', 'Oficinas', 'Espacios reducidos', 'Casinos'],
      etiqueta: 'Ultra compacto · 45 cm',
      visualTipo: 'estante-vertical',
      imagenes: {
        principal: 'assets/productos/estante-4-compartimientos-hero.jpg'
      },
      beneficios: [
        {
          icono: 'layers',
          titulo: 'Aprovechamiento vertical',
          texto: '4 fracciones completas ocupando solo 45 × 50 cm de superficie.'
        },
        {
          icono: 'sliders',
          titulo: 'Cajones metálicos extraíbles',
          texto: 'Fabricados en lata galvanizada de 0,8 mm (48 L cada uno).'
        },
        {
          icono: 'palette',
          titulo: 'Gráfica frontal y lateral',
          texto: 'Vinilo impreso y laminado con información educativa por residuo.'
        }
      ],
      especificaciones: {
        material: 'Acero galvanizado · Cajones lata 0,8 mm',
        capacidadResumen: '192 litros totales (4 × 48 L)',
        aperturas: '4 cajones frontales extraíbles'
      },
      colores: ['amarillo', 'azul', 'gris', 'morado', 'verde', 'negro'],
      modelos: [
        {
          codigo: 'EM001 · ESTANTE COMPLETO',
          capacidad: '192 litros totales',
          medidas: 'Ancho 45 × Alto 180 × Prof. 50 cm',
          material: 'Acero galvanizado + gráfica laminada',
          notas: ['Estructura vertical de 4 niveles para espacios reducidos'],
          imagen: 'assets/productos/estante-4-compartimientos-hero.jpg'
        },
        {
          codigo: 'EM001 · CAJÓN METÁLICO',
          capacidad: '48 litros c/u (4 unidades)',
          medidas: 'Ancho 37 × Alto 29 × Prof. 45 cm',
          material: 'Lata galvanizada 0,8 mm',
          notas: ['Incluye gráfica frontal impresa y laminada'],
          imagen: 'assets/productos/em001-cajon.jpg'
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    // ========================================================================
    // CATEGORÍA: ESPECIALIZADOS (ADICIÓN SERIE CRP)
    // ========================================================================
    {
      id: 'contenedores-pilas-crp',
      categoria: 'especializados',
      nombre: 'Contenedores para Pilas Serie CRP',
      subtitulo: 'Tubos en policarbonato resistente con tapa abatible y base firme.',
      descripcion:
        'Puntos limpios tubulares diseñados exclusivamente para la recolección segura de pilas usadas. Su cuerpo transparente de policarbonato permite monitorear el nivel de llenado y personalizar con gráfica adhesiva laminada y logotipo.',
      ambiente: ['Interior', 'Oficinas', 'Recepciones', 'Comercios'],
      etiqueta: '9 L · 15 L · 30 L',
      visualTipo: 'pilas',
      imagenes: {
        principal: 'assets/productos/pilas-crp-hero.jpg'
      },
      beneficios: [
        {
          icono: 'shield',
          titulo: 'Policarbonato de alta resistencia',
          texto: 'Cuerpo transparente duradero con base firme antivuelco.'
        },
        {
          icono: 'sliders',
          titulo: 'Tapa abatible práctica',
          texto: 'Facilita el vaciado controlado y seguro del contenido.'
        },
        {
          icono: 'palette',
          titulo: 'Gráfica personalizable',
          texto: 'Adhesivo laminado con espacio dedicado para logo institucional.'
        }
      ],
      especificaciones: {
        material: 'Policarbonato resistente · Base firme',
        capacidadResumen: '9, 15 y 30 L',
        aperturas: 'Tapa abatible superior · Diámetro 20 cm'
      },
      colores: ['transparente', 'rojo', 'negro'],
      modelos: [
        {
          codigo: 'CRP001 · 1er MODELO',
          capacidad: '9 litros',
          medidas: 'Ancho 20 × Alto 30 × Prof. 20 cm',
          material: 'Policarbonato resistente',
          notas: ['Formato compacto de mesón'],
          imagen: 'assets/productos/crp001.jpg'
        },
        {
          codigo: 'CRP002 · 2do MODELO',
          capacidad: '15 litros',
          medidas: 'Ancho 20 × Alto 50 × Prof. 20 cm',
          material: 'Policarbonato resistente',
          notas: ['Formato intermedio'],
          imagen: 'assets/productos/crp002.jpg'
        },
        {
          codigo: 'CRP003 · 3er MODELO',
          capacidad: '30 litros',
          medidas: 'Ancho 20 × Alto 100 × Prof. 20 cm',
          material: 'Policarbonato resistente',
          notas: ['Columna de piso alta capacidad'],
          imagen: 'assets/productos/pilas-crp-hero.jpg'
        }
      ],
      destacadoExtra: null,
      visible: true
    },

    // ========================================================================
    // LANZAMIENTO: ESTACIÓN METÁLICA MODULAR
    // ========================================================================
    {
      id: 'estacion-metalica-modular',
      categoria: 'metalicos',
      nombre: 'Estación Metálica Modular con Ruedas',
      subtitulo: 'Una estación móvil que se adapta a cada espacio y necesidad.',
      descripcion:
        'Sistema configurable desde un módulo individual hasta una estación de seis compartimientos. Su gráfica intuitiva facilita la segregación en origen y sus ruedas permiten moverla durante el retiro de residuos y las tareas de limpieza.',
      ambiente: ['Oficinas', 'Edificios', 'Áreas comunes', 'Interior'],
      etiqueta: 'Nuevo lanzamiento',
      visualTipo: 'metalico-modular',
      imagenes: {
        principal: 'assets/productos/estacion-metalica-modular-hero.png'
      },
      beneficios: [
        {
          icono: 'layers',
          titulo: 'Configuración de 1 a 6 fracciones',
          texto: 'Combine módulos para aluminio, plástico, papel y cartón, vidrio, orgánicos y otros.'
        },
        {
          icono: 'palette',
          titulo: 'Seis acabados disponibles',
          texto: 'Blanco, negro, gris oscuro, gris claro, café oscuro y beige para integrarse al entorno.'
        },
        {
          icono: 'sliders',
          titulo: 'Movilidad para la operación diaria',
          texto: 'Ruedas de alto tráfico para facilitar el traslado, el retiro de residuos y la limpieza.'
        }
      ],
      especificaciones: {
        material: 'Estructura metálica',
        capacidadResumen: 'Configurable de 1 a 6 compartimientos',
        aperturas: '<span class="pending-data">Tipo de apertura: por confirmar</span>'
      },
      colores: ['blanco', 'negro', 'grisOscuro', 'grisClaro', 'cafe', 'beige'],
      modelos: [
        {
          codigo: 'ESTACIÓN MODULAR · 1 A 6 COMPARTIMIENTOS',
          capacidad: '<span class="pending-data">Capacidad por módulo: por confirmar</span>',
          medidas: '<span class="pending-data">Medidas según configuración: por confirmar</span>',
          material: 'Estructura metálica',
          notas: [
            'Ruedas de alto tráfico',
            '<span class="pending-data">Espesor, terminación y carga máxima: por confirmar</span>'
          ],
          imagen: 'assets/productos/estacion-metalica-modular-colores.png'
        }
      ],
      destacadoExtra: {
        titulo: 'Fracciones que puede incluir',
        items: [
          'Aluminio · Plástico · Papel y Cartón',
          'Vidrio · Orgánicos · Otros',
          'Solicita un fotomontaje gratuito con el logo de tu organización.'
        ]
      },
      visible: true
    }
  ]
};
