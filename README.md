# Formación JavaScript · Desarrollo web en entorno cliente

Curso práctico de **JavaScript para el entorno cliente**, organizado **por resultados de aprendizaje (RA)** en cuatro módulos progresivos: desde los fundamentos del lenguaje hasta los eventos, el DOM y la comunicación asíncrona con el servidor.

Cada lección combina **teoría explicada paso a paso**, **ejercicios resueltos**, **experimentos** para provocar y entender los errores más habituales y **preguntas**. Además, la carpeta [`repaso`](repaso) contiene **preguntas de repaso** por RA (teoría y código, resueltas) y un **resumen** por módulo.

| | |
|---|---|
| **Nivel** | Básico → intermedio |
| **Requisitos previos** | HTML y CSS básicos. |
| **Tecnologías** | JavaScript (ES6+) · HTML5 · DOM · JSON · AJAX · Fetch |
| **Herramientas** | Un navegador (Chrome/Edge/Firefox) con F12 · VS Code (recomendado con Live Server) |

---

## 📚 Contenido del curso

### Módulo 1 · Fundamentos de JavaScript — [`NF1_fundamentos_js`](NF1_fundamentos_js)

**[RA1 · Arquitectura, lenguajes de script y herramientas](NF1_fundamentos_js/RA1_arquitectura_y_herramientas)**

| # | Lección |
|---|---|
| 01 | Cliente/servidor, lenguajes de script, frameworks, front/back/full stack |
| 02 | Integrar JavaScript en HTML · entrada y salida |

**[RA2 · Sintaxis del lenguaje](NF1_fundamentos_js/RA2_sintaxis_del_lenguaje)**

| # | Lección |
|---|---|
| 03 | Sintaxis básica, variables (`var`, `let`, `const`), tipos de datos y objetos literales |
| 04 | Ámbito (scope) y hoisting |
| 05 | Operadores y tablas de verdad |
| 06 | Estructuras condicionales |
| 07 | Bucles y trazas |
| 08 | Funciones básicas y patrón MVC |

**[RA3 · Objetos predefinidos y sesiones](NF1_fundamentos_js/RA3_objetos_predefinidos_y_sesiones)**

| # | Lección |
|---|---|
| 09 | Objetos predefinidos (nativos y del navegador) · `document` y `style` |
| 10 | Sesiones: `sessionStorage`, `localStorage` y cookies |

| 🏁 | **Proyecto final:** reservas de un club de pádel en MVC con sesiones e historial — [`11_proyecto_final_nf1`](NF1_fundamentos_js/11_proyecto_final_nf1) |
|---|---|

### Módulo 2 · Arrays, funciones y POO — [`NF2_arrays_funciones_poo`](NF2_arrays_funciones_poo)

**[RA4 · Arrays, funciones y objetos definidos por el programador](NF2_arrays_funciones_poo/RA4_arrays_funciones_y_poo)**

| # | Lección |
|---|---|
| 01 | Arrays: crear, acceder y recorrer |
| 02 | Métodos de los arrays · copias y spread |
| 03 | `forEach`, `map`, `filter`, `reduce`, `find`… |
| 04 | Arrays asociativos y bidimensionales |
| 05 | Colecciones: `Set` y `Map` |
| 06 | Funciones: predefinidas, declaradas, flecha y callbacks |
| 07 | Objetos, `this`, constructores y `prototype` |
| 08 | Clases: `static`, privadas, `get`/`set` y herencia |
| 09 | MVC con clases |

| 🏁 | **Proyecto final:** tienda del club con catálogo y carrito, en MVC con clases — [`10_proyecto_final_nf2`](NF2_arrays_funciones_poo/10_proyecto_final_nf2) |
|---|---|

### Módulo 3 · Eventos, DOM y expresiones regulares — [`NF3_eventos_dom_regex`](NF3_eventos_dom_regex)

**[RA5 · Eventos y formularios](NF3_eventos_dom_regex/RA5_eventos_y_formularios)**

| # | Lección |
|---|---|
| 01 | Modelos de eventos: en el HTML, como propiedad y `addEventListener` |
| 02 | Tipos de eventos: ratón, teclado, formulario y ventana |
| 03 | Propagación (captura y burbujeo) y delegación |
| 04 | Formularios y validación HTML5 |
| 05 | Expresiones regulares |
| 06 | Validar formularios con expresiones regulares |

**[RA6 · El modelo de objetos del documento (DOM)](NF3_eventos_dom_regex/RA6_modelo_de_objetos_del_documento)**

| # | Lección |
|---|---|
| 07 | El árbol DOM: nodos, tipos y navegación |
| 08 | Seleccionar elementos: `getElementById`, `querySelector` y colecciones |
| 09 | Modificar elementos: contenido, atributos, estilos y clases |
| 10 | Crear, insertar, reemplazar y eliminar nodos |
| 11 | MVC con DOM y eventos |

| 🏁 | **Proyecto final:** inscripción de parejas en el torneo del club, en MVC con validación por expresiones regulares — [`12_proyecto_final_nf3`](NF3_eventos_dom_regex/12_proyecto_final_nf3) |
|---|---|

### Módulo 4 · Asincronía, AJAX y Fetch — [`NF4_asincronia_ajax`](NF4_asincronia_ajax)

**[RA7 · Comunicación asíncrona entre cliente y servidor](NF4_asincronia_ajax/RA7_comunicacion_asincrona)**

| # | Lección |
|---|---|
| 01 | Síncrono y asíncrono: callbacks, `setTimeout` y `setInterval` |
| 02 | JSON: `stringify` y `parse` |
| 03 | AJAX con `XMLHttpRequest`: `readyState`, GET y POST |
| 04 | Promesas: `then`, `catch`, `finally` y `Promise.all` |
| 05 | La API `fetch` |
| 06 | `async` / `await` |
| 07 | MVC con fetch |

| 🏁 | **Proyecto final:** agenda de actividades del club con datos JSON, inscripciones por POST y `localStorage` — [`08_proyecto_final_nf4`](NF4_asincronia_ajax/08_proyecto_final_nf4) |
|---|---|

### Actividades propuestas — [`actividades_propuestas`](actividades_propuestas)
Ejercicios por módulo, con archivo de partida y **solución comentada**.

### Repaso — [`repaso`](repaso)
Preguntas por RA (resueltas), con un PDF por RA; **más preguntas** por RA de todos los tipos (test, verdadero o falso, rellenar huecos, teoría, «¿qué muestra?», completar, buscar el error y escribir el código); scripts para comprobar las de código y un resumen por NF.

---

## 🧭 Cómo está organizada cada lección

Los módulos se dividen en carpetas **por RA**, y cada RA tiene un `README.md` con sus temas y su propio PDF. Cada carpeta de lección contiene un `README.md` con:

1. **Teoría**, explicada paso a paso, con ejemplos cortos.
   - **✍️ Tu turno**: después de cada concepto, un mini-ejercicio para hacerlo **tú** en el archivo `practica.html` de la lección, que tiene un hueco para cada uno (en la 01, que es teórica, es `practica.md`). Las soluciones están al final del README.
2. **📒 Notas clave**: lo esencial, resumido para repasar.
3. **🎯 Preguntas típicas**: cómo se suele preguntar ese tema.
4. **📝 Ejercicios**, con el enunciado completo. Los archivos `.html` resueltos están en la misma carpeta.
5. **🧪 Experimentos**: pequeños cambios para provocar errores reales y aprender a leerlos.
6. **❓ Preguntas** de comprensión.
7. **✅ Conclusiones** y **🧭 soluciones paso a paso**.

---

## 🚀 Puesta en marcha

1. Clona o descarga el repositorio.
2. Abre cualquier ejercicio `.html` con **doble clic** en el navegador.
3. Pulsa **F12 → Consola** para ver los `console.log` y los errores.

> Casi todo funciona con doble clic (`file://`). Las excepciones son las **cookies** (NF1) y las peticiones **AJAX/fetch** a archivos locales (NF4): para esas, abre la carpeta en VS Code y usa **Live Server**, o colócala en `C:\xampp\htdocs` y entra por `http://localhost/...`.

---

## 📄 Apuntes en PDF

Cada módulo incluye un PDF con todas sus lecciones, generado a partir de los `README.md` (requiere Node.js y Microsoft Edge o Google Chrome):

```bash
node herramientas/generar-pdf.js NF1_fundamentos_js          # un módulo entero
node herramientas/generar-pdf.js NF1_fundamentos_js/RA2_sintaxis_del_lenguaje   # un RA
node herramientas/generar-pdf.js repaso/resumenes/resumen_NF1.md   # un archivo suelto
node herramientas/generar-pdf.js todo                        # todos los PDF del curso
```

| PDF | Archivo |
|---|---|
| Módulo 1 (completo) | [`NF1_fundamentos_js_apuntes.pdf`](NF1_fundamentos_js/NF1_fundamentos_js_apuntes.pdf) |
| NF1 · RA1 | [`RA1_arquitectura_y_herramientas_apuntes.pdf`](NF1_fundamentos_js/RA1_arquitectura_y_herramientas/RA1_arquitectura_y_herramientas_apuntes.pdf) |
| NF1 · RA2 | [`RA2_sintaxis_del_lenguaje_apuntes.pdf`](NF1_fundamentos_js/RA2_sintaxis_del_lenguaje/RA2_sintaxis_del_lenguaje_apuntes.pdf) |
| NF1 · RA3 | [`RA3_objetos_predefinidos_y_sesiones_apuntes.pdf`](NF1_fundamentos_js/RA3_objetos_predefinidos_y_sesiones/RA3_objetos_predefinidos_y_sesiones_apuntes.pdf) |
| Módulo 2 (completo) | [`NF2_arrays_funciones_poo_apuntes.pdf`](NF2_arrays_funciones_poo/NF2_arrays_funciones_poo_apuntes.pdf) |
| NF2 · RA4 | [`RA4_arrays_funciones_y_poo_apuntes.pdf`](NF2_arrays_funciones_poo/RA4_arrays_funciones_y_poo/RA4_arrays_funciones_y_poo_apuntes.pdf) |
| Módulo 3 (completo) | [`NF3_eventos_dom_regex_apuntes.pdf`](NF3_eventos_dom_regex/NF3_eventos_dom_regex_apuntes.pdf) |
| NF3 · RA5 | [`RA5_eventos_y_formularios_apuntes.pdf`](NF3_eventos_dom_regex/RA5_eventos_y_formularios/RA5_eventos_y_formularios_apuntes.pdf) |
| NF3 · RA6 | [`RA6_modelo_de_objetos_del_documento_apuntes.pdf`](NF3_eventos_dom_regex/RA6_modelo_de_objetos_del_documento/RA6_modelo_de_objetos_del_documento_apuntes.pdf) |
| Módulo 4 (completo) | [`NF4_asincronia_ajax_apuntes.pdf`](NF4_asincronia_ajax/NF4_asincronia_ajax_apuntes.pdf) |
| NF4 · RA7 | [`RA7_comunicacion_asincrona_apuntes.pdf`](NF4_asincronia_ajax/RA7_comunicacion_asincrona/RA7_comunicacion_asincrona_apuntes.pdf) |
| Actividades | [`actividades_propuestas_apuntes.pdf`](actividades_propuestas/actividades_propuestas_apuntes.pdf) |
| Preguntas RA1 | [`RA1_preguntas.pdf`](repaso/preguntas/NF1/RA1_preguntas.pdf) · más preguntas: [`RA1_mas_preguntas.pdf`](repaso/mas_preguntas/NF1/RA1_mas_preguntas.pdf) |
| Preguntas RA2 | [`RA2_preguntas.pdf`](repaso/preguntas/NF1/RA2_preguntas.pdf) · más preguntas: [`RA2_mas_preguntas.pdf`](repaso/mas_preguntas/NF1/RA2_mas_preguntas.pdf) |
| Preguntas RA3 | [`RA3_preguntas.pdf`](repaso/preguntas/NF1/RA3_preguntas.pdf) · más preguntas: [`RA3_mas_preguntas.pdf`](repaso/mas_preguntas/NF1/RA3_mas_preguntas.pdf) |
| Preguntas RA4 | [`RA4_preguntas.pdf`](repaso/preguntas/NF2/RA4_preguntas.pdf) · más preguntas: [`RA4_mas_preguntas.pdf`](repaso/mas_preguntas/NF2/RA4_mas_preguntas.pdf) |
| Preguntas RA5 | [`RA5_preguntas.pdf`](repaso/preguntas/NF3/RA5_preguntas.pdf) · más preguntas: [`RA5_mas_preguntas.pdf`](repaso/mas_preguntas/NF3/RA5_mas_preguntas.pdf) |
| Preguntas RA6 | [`RA6_preguntas.pdf`](repaso/preguntas/NF3/RA6_preguntas.pdf) · más preguntas: [`RA6_mas_preguntas.pdf`](repaso/mas_preguntas/NF3/RA6_mas_preguntas.pdf) |
| Preguntas RA7 | [`RA7_preguntas.pdf`](repaso/preguntas/NF4/RA7_preguntas.pdf) · más preguntas: [`RA7_mas_preguntas.pdf`](repaso/mas_preguntas/NF4/RA7_mas_preguntas.pdf) |
| Resumen NF1 | [`resumen_NF1.pdf`](repaso/resumenes/resumen_NF1.pdf) |
| Resumen NF2 | [`resumen_NF2.pdf`](repaso/resumenes/resumen_NF2.pdf) |
| Resumen NF3 | [`resumen_NF3.pdf`](repaso/resumenes/resumen_NF3.pdf) |
| Resumen NF4 | [`resumen_NF4.pdf`](repaso/resumenes/resumen_NF4.pdf) |

---

## 📁 Estructura del repositorio

```
Formacion-JavaScript/
├── NF1_fundamentos_js/        Módulo 1 · RA1 (01–02), RA2 (03–08), RA3 (09–10) + proyecto final
├── NF2_arrays_funciones_poo/  Módulo 2 · RA4 (01–09) + proyecto final
├── NF3_eventos_dom_regex/     Módulo 3 · RA5 (01–06), RA6 (07–11) + proyecto final
├── NF4_asincronia_ajax/       Módulo 4 · RA7 (01–07) + proyecto final
├── actividades_propuestas/    Ejercicios por UF con soluciones
├── repaso/                    Preguntas y más preguntas por RA, scripts y resúmenes
└── herramientas/              Script de generación de los PDF
```
