# Repaso · JavaScript en el entorno cliente

Carpeta para **comprobar lo aprendido** al terminar cada módulo: preguntas de teoría y de código, scripts para comprobar las respuestas de código y un resumen por módulo.

## 🗺️ Qué trata cada RA

| NF | RA | Temas |
|---|---|---|
| NF1 | RA1 | Cliente/servidor, lenguajes de script, tecnologías, frameworks y bibliotecas, integrar JS, front/back/full stack |
| NF1 | RA2 | Sintaxis, variables, tipos, ámbito, operadores, condicionales, bucles, funciones básicas y MVC |
| NF1 | RA3 | Objetos predefinidos (nativos y asociados al navegador), sesiones |
| NF2 | RA4 | Arrays y sus métodos, recorrer, asociativos, bidimensionales, funciones (predefinidas, declarar, llamar, flecha), objetos y clases |
| NF3 | RA5 | Manejadores de eventos (XHTML, externos, semánticos), expresiones regulares, validación HTML5, eventos |
| NF3 | RA6 | DOM, acceso a elementos, propiedades y métodos, programación de eventos |
| NF4 | RA7 | Comunicación asíncrona, AJAX, XMLHttpRequest (4 fases), GET y POST, Promise, async/await, fetch |

## 📁 Contenido

| Carpeta | Qué hay | PDF |
|---|---|---|
| [`preguntas/`](preguntas) | Preguntas de teoría y de código, una carpeta por NF y un archivo por RA, con **soluciones al final** de cada archivo. | Un PDF por RA |
| [`mas_preguntas/`](mas_preguntas) | **Más preguntas** por RA, de todos los tipos: test, verdadero o falso, rellenar huecos, teoría, «¿qué muestra?», completar, buscar el error y escribir el código. Continúan la numeración de las de `preguntas/`. | Un PDF por RA |
| [`scripts/`](scripts) | Las preguntas de código listas para ejecutar (F12 → Consola). | — |
| [`resumenes/`](resumenes) | Un resumen por NF con lo imprescindible. | Un PDF por resumen |

## 📝 Preguntas por RA

| NF | RA | Preguntas | Más preguntas |
|---|---|---|---|
| NF1 | RA1 | [`RA1_preguntas.md`](preguntas/NF1/RA1_preguntas.md) · [PDF](preguntas/NF1/RA1_preguntas.pdf) | [`RA1_mas_preguntas.md`](mas_preguntas/NF1/RA1_mas_preguntas.md) · [PDF](mas_preguntas/NF1/RA1_mas_preguntas.pdf) |
| NF1 | RA2 | [`RA2_preguntas.md`](preguntas/NF1/RA2_preguntas.md) · [PDF](preguntas/NF1/RA2_preguntas.pdf) | [`RA2_mas_preguntas.md`](mas_preguntas/NF1/RA2_mas_preguntas.md) · [PDF](mas_preguntas/NF1/RA2_mas_preguntas.pdf) |
| NF1 | RA3 | [`RA3_preguntas.md`](preguntas/NF1/RA3_preguntas.md) · [PDF](preguntas/NF1/RA3_preguntas.pdf) | [`RA3_mas_preguntas.md`](mas_preguntas/NF1/RA3_mas_preguntas.md) · [PDF](mas_preguntas/NF1/RA3_mas_preguntas.pdf) |
| NF2 | RA4 | [`RA4_preguntas.md`](preguntas/NF2/RA4_preguntas.md) · [PDF](preguntas/NF2/RA4_preguntas.pdf) | [`RA4_mas_preguntas.md`](mas_preguntas/NF2/RA4_mas_preguntas.md) · [PDF](mas_preguntas/NF2/RA4_mas_preguntas.pdf) |
| NF3 | RA5 | [`RA5_preguntas.md`](preguntas/NF3/RA5_preguntas.md) · [PDF](preguntas/NF3/RA5_preguntas.pdf) | [`RA5_mas_preguntas.md`](mas_preguntas/NF3/RA5_mas_preguntas.md) · [PDF](mas_preguntas/NF3/RA5_mas_preguntas.pdf) |
| NF3 | RA6 | [`RA6_preguntas.md`](preguntas/NF3/RA6_preguntas.md) · [PDF](preguntas/NF3/RA6_preguntas.pdf) | [`RA6_mas_preguntas.md`](mas_preguntas/NF3/RA6_mas_preguntas.md) · [PDF](mas_preguntas/NF3/RA6_mas_preguntas.pdf) |
| NF4 | RA7 | [`RA7_preguntas.md`](preguntas/NF4/RA7_preguntas.md) · [PDF](preguntas/NF4/RA7_preguntas.pdf) | [`RA7_mas_preguntas.md`](mas_preguntas/NF4/RA7_mas_preguntas.md) · [PDF](mas_preguntas/NF4/RA7_mas_preguntas.pdf) |

## 🧭 Cómo usar esta carpeta

1. Estudia las lecciones del NF (teoría + ✍️ Tu turno + ejercicios).
2. Contesta las preguntas de cada RA **sin mirar** y corrige con las soluciones. Cuando las domines, sigue con las de `mas_preguntas/`.
3. Las de código: compruébalas ejecutando el script correspondiente.
4. Para repasar rápido, lee el **resumen** del NF.

**Para las respuestas de teoría:** definición + 2-3 características + un ejemplo de código corto. Si piden "cita y explica", haz una **lista** o una **tabla**.

**Para las de código:** haz una **traza** en tabla (una columna por variable, una fila por vuelta) y fíjate en las trampas habituales: `var` frente a `let`, `switch` sin `break`, `"5" + 3`, `getMonth()` empieza en 0, hoisting.

## 📄 Generar los PDF

```bash
node herramientas/generar-pdf.js repaso/preguntas/NF1/RA1_preguntas.md         # un PDF por archivo de preguntas
node herramientas/generar-pdf.js repaso/mas_preguntas/NF1/RA1_mas_preguntas.md
node herramientas/generar-pdf.js repaso/resumenes/resumen_NF1.md
node herramientas/generar-pdf.js repaso/resumenes/resumen_NF2.md
node herramientas/generar-pdf.js repaso/resumenes/resumen_NF3.md
node herramientas/generar-pdf.js repaso/resumenes/resumen_NF4.md
```
