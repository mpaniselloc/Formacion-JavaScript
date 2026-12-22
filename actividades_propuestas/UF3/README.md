# Actividades propuestas · UF3 (eventos, DOM y expresiones regulares)

Actividades para practicar **NF3**. Cada actividad tiene su archivo de partida (`actividadN.html`) y su solución comentada en [`soluciones/`](soluciones). **Hazla primero sin mirar** y luego compara.

Para probarlas: doble clic en el `.html` y **F12 → Consola**. Usa siempre `addEventListener`.

---

## Actividad 1 · Test

Responde sin mirar los apuntes. Las soluciones están al final de este documento.

1. ¿Qué ventaja tiene `addEventListener` frente a `elemento.onclick = …`?
   a) Es más rápido · b) Permite **varios** manejadores para el mismo evento · c) Funciona sin JavaScript · d) No necesita una función
2. ¿Qué evento se produce cuando un campo **pierde** el foco?
   a) `focus` · b) `change` · c) `blur` · d) `input`
3. ¿Qué diferencia hay entre `mouseover` y `mouseenter`?
   a) Ninguna · b) `mouseenter` no burbujea ni se repite al pasar por los hijos · c) `mouseover` solo funciona en imágenes · d) `mouseenter` es el antiguo
4. En `addEventListener("click", f, true)`, el `true` significa…
   a) Que se ejecuta una vez · b) Fase de **captura** · c) Que cancela el evento · d) Que es pasivo
5. ¿Qué hace `e.preventDefault()` en el `submit` de un formulario?
   a) Para la propagación · b) Borra los campos · c) **Evita que se envíe** y se recargue la página · d) Valida el formulario
6. ¿Qué propiedad indica el elemento **exacto** en el que se hizo clic, aunque el manejador esté en el padre?
   a) `e.currentTarget` · b) `this` · c) `e.target` · d) `e.type`
7. ¿Qué expresión regular comprueba que un texto sea **exactamente** cinco cifras?
   a) `/\d{5}/` · b) `/^\d{5}$/` · c) `/[0-9]+/` · d) `/^\d*$/`
8. ¿Qué devuelve `"a1b2c3".match(/\d/g)`?
   a) `"1"` · b) `["1", "2", "3"]` · c) `true` · d) `3`
9. ¿Qué devuelve `nodo.nodeType` en un nodo de texto?
   a) `1` · b) `3` · c) `8` · d) `9`
10. `document.querySelectorAll(".pista")` devuelve…
    a) Un elemento · b) Una `HTMLCollection` viva · c) Una `NodeList` estática · d) Un array
11. Para **modificar solo el texto** de un elemento conviene usar…
    a) `innerHTML` · b) `textContent` · c) `outerHTML` · d) `value`
12. `padre.insertBefore(nuevo, ref)`…
    a) Inserta `nuevo` delante de `ref` · b) Inserta `ref` delante de `nuevo` · c) Sustituye `ref` · d) Añade al final
13. ¿Qué método quita un elemento llamándolo desde **el propio elemento**?
    a) `removeChild()` · b) `delete()` · c) `remove()` · d) `replaceChild()`
14. ¿Qué atributo HTML5 obliga a rellenar un campo?
    a) `pattern` · b) `required` · c) `novalidate` · d) `placeholder`

---

## Actividad 2 · Rollover de pistas — `actividad2.html`

Tres tarjetas de pistas. Al **pasar el ratón** por encima (`mouseover`), cada tarjeta cambia de color y muestra su precio (guardado en `data-precio`); al **salir** (`mouseout`), vuelve a como estaba. Al hacer **doble clic**, queda seleccionada con un borde, y solo puede haber una seleccionada.

## Actividad 3 · Formulario con foco — `actividad3.html`

Un formulario con nombre, apellidos y ciudad. El campo que tiene el **foco** se pone con fondo amarillo; al **perder el foco**, vuelve al blanco y su texto se convierte a **mayúsculas**. Un párrafo indica en todo momento qué campo se está editando.

## Actividad 4 · Teclado — `actividad4.html`

Un campo *Nombre* que **no deja escribir cifras** (`keydown` + `preventDefault`) y un `textarea` *Comentario* con un contador *"23 / 140"* que se actualiza con `input`: en naranja a partir de 120 y en rojo al llegar a 140, cuando ya no se puede escribir más. Con `Escape` se vacía el campo que tiene el foco.

## Actividad 5 · Lista de tareas con delegación — `actividad5.html`

Un campo y un botón añaden tareas. Cada tarea tiene un botón `✓` (la marca como hecha, tachada) y `×` (la borra). Usa **un solo** manejador en la lista para todos los botones, también los de las tareas nuevas. Debajo, *"2 de 5 hechas"*.

## Actividad 6 · Validar un DNI — `actividad6.html`

Un campo DNI. Al pulsar *Comprobar*: con una expresión regular, comprueba que tenga 8 cifras y una letra (admite la letra en minúscula); después, que la letra sea la correcta: es la posición `número % 23` de `"TRWAGMYFPDXBNJZSQVHLCKE"`. Muestra *"DNI correcto"*, *"Formato incorrecto"* o *"La letra debería ser X"*.

## Actividad 7 · Extraer datos de un texto — `actividad7.html`

Un `textarea` con un texto libre. Al pulsar *Analizar*, extrae con `match` y el flag `g` todos los **correos**, los **teléfonos** de 9 cifras y los **códigos postales** (5 cifras que no formen parte de un número más largo) y los muestra en tres listas. Después, con `replace`, muestra el texto con los teléfonos ocultos: `600******`.

## Actividad 8 · Tabla de multiplicar con el DOM — `actividad8.html`

Un `select` del 1 al 10. Al cambiarlo, construye **con `createElement`** (sin `innerHTML`) la tabla de multiplicar elegida en una `<table>`. Las filas pares tienen otro color (`classList`). Al hacer clic en una celda del resultado, se resalta y aparece debajo la operación completa (`7 × 8 = 56`).

## Actividad 9 · Carrusel con contador — `actividad9.html`

Un carrusel de cinco "fotos" (bloques de color con un título). Botones **Anterior** y **Siguiente** circulares, un contador *"3 / 5"* y unos **puntos** debajo, uno por foto, que se crean con el DOM: el de la foto actual está relleno y al pulsar un punto se va a esa foto.

## Actividad 10 · Biblioteca del club en MVC — carpeta `actividad10/`

Un registro de libros prestados en MVC, con `index.html`, `modelo.js`, `vista.js` y `controlador.js`:
- **Formulario:** código (`LIB-0001`: `LIB`, guion y cuatro cifras), título (de 2 a 60 caracteres) y socio (solo letras y espacios). Cada error sale debajo de su campo. No se admiten códigos repetidos.
- **Lista:** cada préstamo con **Ocultar** (sigue en el array) y **Devolver** (se elimina). Botones *Mostrar todos* y *Ocultar todos*.
- **Contadores:** *"Visibles: 3 · Prestados: 5"*.
- Todos los eventos con `addEventListener` desde la vista; los datos, en `localStorage`.

---

## ✅ Soluciones del test (actividad 1)

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| b | c | b | b | c | c | b | b | b | c | b | a | c | b |

**3:** `mouseover` salta otra vez al pasar sobre cada hijo. **7:** sin `^` y `$`, `/\d{5}/` acepta `"abc123456"`. **10:** `NodeList` estática, que sí tiene `forEach`.
