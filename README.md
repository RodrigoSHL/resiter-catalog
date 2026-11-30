# Catálogo de Puntos Limpios Resiter 2026 (Versión HTML → PDF)

Plantilla modular y mantenible diseñada para reemplazar la edición manual de PDFs. Todos los productos comparten una única estructura de datos, el diseño corporativo es uniforme en todas las páginas y el catálogo se exporta directamente a PDF en formato A4 exacto.

## Estructura del proyecto

- `index.html`: Archivo principal. Puedes abrirlo con **doble clic** en Chrome, Safari o Edge (no requiere servidor).
- `catalogo-data.js`: **Único archivo que necesitas editar** para agregar productos, corregir textos, cambiar medidas o actualizar contactos.
- `styles.css`: Estilos corporativos (colores, tipografía y reglas `@media print` para exportación a PDF).
- `app.js`: Motor que genera automáticamente la portada, introducción, índice paginado, fichas de producto y contraportada.
- `assets/productos/`: Carpeta para guardar las fotografías reales de cada producto.

---

## Cómo exportar a PDF para clientes

1. Abre `index.html` en Google Chrome (recomendado) o Edge.
2. *(Opcional)* Usa el botón **"Personalizar PDF"** o los filtros de categoría si quieres generar una propuesta a medida solo con ciertos productos. El índice y la numeración se actualizan automáticamente.
3. Haz clic en **"Descargar / Guardar PDF"** (o presiona `Cmd + P`).
4. En el diálogo de impresión asegúrate de activar:
   - **Destino:** Guardar como PDF
   - **Tamaño de papel:** A4
   - **Márgenes:** Ninguno
   - **Gráficos de fondo:** Activado

---

## Cómo agregar un nuevo producto

Abre `catalogo-data.js`, baja hasta el final del arreglo `productos: [...]` y pega esta plantilla:

```js
{
  id: 'nuevo-contenedor',
  categoria: 'interior', // 'interior' | 'especializados' | 'gran-volumen' | 'exterior'
  nombre: 'Nombre del Producto',
  subtitulo: 'Frase comercial corta que resume su beneficio.',
  descripcion: 'Descripción de 2 a 3 líneas sobre usos, materiales y ventajas.',
  ambiente: ['Interior', 'Oficinas'],
  etiqueta: 'Nuevo', // opcional (o null)
  visualTipo: 'trio-interior', // ilustración de respaldo si aún no hay foto
  imagenes: {
    principal: 'assets/productos/nuevo-contenedor-hero.jpg'
  },
  beneficios: [
    { icono: 'recycle', titulo: 'Beneficio 1', texto: 'Explicación breve.' },
    { icono: 'shield', titulo: 'Beneficio 2', texto: 'Explicación breve.' },
    { icono: 'palette', titulo: 'Beneficio 3', texto: 'Explicación breve.' }
  ],
  especificaciones: {
    material: 'Polipropileno (PP) de alta resistencia',
    capacidadResumen: '60 y 100 L',
    aperturas: 'Según tipo de residuo'
  },
  colores: ['verde', 'amarillo', 'azul', 'gris'],
  modelos: [
    {
      codigo: 'MODELO 60 L',
      capacidad: '60 litros',
      medidas: '80 × 35 × 40 cm',
      material: 'PP',
      notas: ['Gráfica personalizable'],
      imagen: '' // opcional: ruta a foto individual del modelo
    }
  ],
  destacadoExtra: null, // o { titulo: '...', items: ['...', '...'] }
  visible: true
}
```

## Cómo cambiar colores o estilos globales

Abre `styles.css` y edita las variables al inicio del archivo (`:root`):

- `--brand-primary`: Azul principal Resiter (`#0077c0`)
- `--brand-green`: Verde acento economía circular (`#18a558`)
- `--brand-navy`: Azul oscuro para títulos y contrastes (`#0d233a`)

Al guardar y recargar `index.html`, el cambio se aplica a todas las páginas a la vez.
