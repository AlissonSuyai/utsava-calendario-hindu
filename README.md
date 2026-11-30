# Utsava · Calendario Hindú 2026–2027

Prototipo para la materia **Ética y Trascendencia**: un calendario interactivo con las festividades del hinduismo,
de **noviembre 2026 a diciembre 2027** (14 meses). Al hacer clic en un día con festividad se abre su página de detalle.

## Cómo abrirlo

Con doble clic en `index.html` basta. No necesita instalar nada.
Sin internet funciona igual: solo se reemplazan las tipografías de Google Fonts por las del sistema.

Para servirlo localmente (opcional):

```bash
python3 -m http.server 5173
```

## Estructura

```
index.html                 Página principal (portada, ¿Cómo leer?, festivales, calendario, referencias)
dia.html                   Página de detalle de un día: dia.html?fecha=AAAA-MM-DD
css/styles.css             Paleta, tipografía, patrones y estilos generales
css/dia.css                Estilos de la página de detalle y animaciones de las ilustraciones
js/data/festividades.js    DATOS: fechas de festividades, lunas y meses del periodo
js/data/detalles.js        CONTENIDO: historia, celebración, datos curiosos y reflexión ética de cada fiesta
js/data/ampliado.js        CONTENIDO AMPLIADO: leyenda, origen, símbolos, rituales, comida y vestimenta
js/data/fotos.js           FOTOS: ruta, pie de foto, autor y licencia de cada fotografía
img/fotos/                 184 fotografías reales (Wikimedia Commons, licencias libres)
js/icons.js                Iconos de línea
js/art.js                  Arte SVG: mandalas, arcos, escena de portada, rueda lunar
js/escenas.js              Ilustraciones animadas de cada festividad (41 escenas)
js/calendar.js             Calendario: meses, filtros, línea del tiempo, tooltip y clic en los días
js/app.js                  Arranque de la portada, el instructivo, los destacados y los créditos
js/dia.js                  Arma la página de detalle
```

## Agregar o editar una festividad

En `js/data/festividades.js`, añade un objeto a `U.FESTIVIDADES`:

```js
{ id: 'mi-fiesta', fecha: '2027-05-01', nombre: 'Nombre', devanagari: 'नाम',
  categoria: 'mayor', icono: 'loto', deidad: 'Opcional', resumen: 'Una línea.' }
```

Categorías: `mayor`, `deidad`, `regional`, `vrata`. Los iconos disponibles están en `js/icons.js`.

Después agrega su ficha en `js/data/detalles.js` con la misma clave (`id`), eligiendo una escena de
`js/escenas.js`. Si la fiesta se repite en otro año, usa el campo `base` para reutilizar la misma ficha
(por ejemplo, `diwali-2026` tiene `base: 'diwali'`).

## Fase 2: página de detalle

- Solo los días con festividad abren `dia.html`. Los días con solo luna llena o nueva no abren nada:
  únicamente muestran su nombre al pasar el cursor.
- Si un día tiene dos festividades (por ejemplo, Makar Sankranti y Pongal), la página muestra ambas.
- Cada página incluye: ilustración animada, historia, cómo se celebra, datos curiosos, una ficha del día
  y una reflexión ética con una pregunta para comentar en clase.

## Fase 3: fotos, más contenido, instructivo y créditos

- Cada festividad tiene una galería de 2 a 4 **fotografías reales** de cómo se celebra. Al tocar una foto se abre
  en grande, con su autor, su licencia y un enlace al original.
- La página de cada día ahora incluye: **la leyenda** completa, **¿de dónde viene?**, **símbolos y su significado**,
  **los rituales paso a paso**, **comida típica** y **vestimenta**, además de un índice para saltar entre secciones.
- Nueva sección **¿Cómo leer?** (antes de Festivales): un instructivo en 4 pasos, un ejemplo resuelto, por qué
  cambian las fechas (con la rueda del Panchang) y un pequeño glosario. Reemplaza a la antigua sección Panchang.
- Nueva sección **Referencias y créditos** (al final): equipo, fuentes de las fechas, textos clásicos, obras de
  consulta, diseño y la lista completa de créditos de las 184 fotografías.

Para cambiar una foto, edita su entrada en `js/data/fotos.js` y reemplaza el archivo en `img/fotos/`.

## Equipo

Alisson Suyai Mendoza Pérez · Bayron Raúl Rodas Hernández · Asael Camilo Sanchez Martínez · Diego Matías Lara

## Tipografía

La referencia usa **Amisha** (fuente de pago). El proyecto ya la tiene configurada: si la instalas en tu
computadora, se usa automáticamente. Mientras tanto se usa *Cormorant Garamond*, con *Rozha One* y
*Tiro Devanagari Hindi* para el texto en devanagari.

## Fuentes de las fechas

Drik Panchang y HinduPad (2027). El calendario hindú es lunisolar: algunas fechas varían ±1 día según la región.
