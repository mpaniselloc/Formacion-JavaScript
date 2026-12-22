# Actividades propuestas · UF4 (asincronía, AJAX y fetch)

Actividades para practicar **NF4**. Cada actividad tiene su archivo de partida (`actividadN.html`) y su solución comentada en [`soluciones/`](soluciones). **Hazla primero sin mirar** y luego compara.

La actividad 4 lee un archivo local (`datos/libros.json`): ábrela con **Live Server**. Las demás piden datos a servicios de Internet y funcionan también con doble clic.

---

## Actividad 1 · Test

Responde sin mirar los apuntes. Las soluciones están al final de este documento.

1. ¿Qué hace `setTimeout(f, 0)`?
   a) Ejecuta `f` al instante · b) Ejecuta `f` cuando termine el código síncrono · c) No hace nada · d) Ejecuta `f` sin parar
2. ¿Cómo se para un `setInterval`?
   a) `stopInterval(id)` · b) `clearTimeout()` · c) `clearInterval(id)` · d) `break`
3. ¿Qué convierte un objeto de JavaScript en un texto JSON?
   a) `JSON.parse()` · b) `JSON.stringify()` · c) `toString()` · d) `JSON.text()`
4. ¿Cuál de estos textos es JSON válido?
   a) `{nombre: "Eva"}` · b) `{'nombre': 'Eva'}` · c) `{"nombre": "Eva"}` · d) `{"nombre": "Eva",}`
5. En `xhr.open("GET", url, true)`, el `true` indica que la petición…
   a) Es segura · b) Es **asíncrona** · c) Lleva cuerpo · d) Se repite
6. ¿Qué valor de `readyState` indica que la petición ha **terminado**?
   a) `1` · b) `2` · c) `3` · d) `4`
7. ¿Qué código de estado HTTP significa *"no encontrado"*?
   a) `200` · b) `201` · c) `404` · d) `500`
8. Una promesa rechazada se recoge con…
   a) `.then()` · b) `.catch()` · c) `.finally()` · d) `.resolve()`
9. ¿Qué devuelve `fetch(url)`?
   a) Los datos · b) Un texto JSON · c) Una **promesa** de un `Response` · d) Un `XMLHttpRequest`
10. Si el servidor responde `404`, la promesa de `fetch`…
    a) Se rechaza · b) **Se cumple**: hay que comprobar `response.ok` · c) Se queda pendiente · d) Lanza un `SyntaxError`
11. ¿Qué devuelve una función `async`?
    a) Siempre una promesa · b) `undefined` · c) Lo mismo que sin `async` · d) Un callback
12. ¿Dónde se puede usar `await`?
    a) En cualquier sitio · b) Dentro de una función `async` (o en un módulo) · c) Solo con `XMLHttpRequest` · d) Solo dentro de un `then`
13. `Promise.all([p1, p2])`…
    a) Las ejecuta una detrás de otra · b) Se cumple cuando se cumplen **todas** · c) Se cumple con la primera · d) Nunca se rechaza
14. ¿Qué cabecera se envía al mandar JSON en un POST?
    a) `Accept: text/html` · b) `Content-Type: application/json` · c) `Body: json` · d) `Method: POST`

---

## Actividad 2 · Semáforo — `actividad2.html`

Un semáforo con tres luces que cambia solo: verde 3 s → ámbar 1 s → rojo 3 s → verde… con `setTimeout` encadenados (cada uno programa el siguiente). Un botón *Parar* / *Arrancar* lo detiene y lo reanuda.

## Actividad 3 · Formulario a JSON y vuelta — `actividad3.html`

Un formulario de socio (nombre, edad, nivel y una casilla *federado*). El botón *A JSON* muestra en un `textarea` el objeto convertido con `JSON.stringify` y sangría de 2. El botón *Desde JSON* lee el `textarea` con `JSON.parse` y rellena el formulario; si el JSON es incorrecto, muestra el error.

## Actividad 4 · Libros con XMLHttpRequest — `actividad4.html`

Con `XMLHttpRequest`, carga `datos/libros.json` y pinta una tabla. Muestra en una lista cada `readyState` por el que pasa la petición, con su nombre (`OPENED`, `LOADING`…). Si el archivo no existe, muestra el código de error.

## Actividad 5 · Cargar una imagen con una promesa — `actividad5.html`

Escribe `cargarImagen(url)`, que **devuelva una promesa**: se cumple con la imagen cuando se carga (`onload`) y se rechaza si falla (`onerror`). Úsala con `then` / `catch` / `finally` para mostrar la imagen de una dirección escrita en un campo, con *"Cargando…"* mientras tanto.

## Actividad 6 · Buscador de usuarios con fetch — `actividad6.html`

Al abrir, carga con `fetch` los usuarios de `https://jsonplaceholder.typicode.com/users`. Un campo filtra **mientras se escribe** por nombre o ciudad, sin volver a pedirlos. Al hacer clic en un usuario se muestra su ficha.

## Actividad 7 · Formulario de contacto con POST — `actividad7.html`

Un formulario (asunto y mensaje) que se envía por POST con `fetch` a `https://jsonplaceholder.typicode.com/posts`. Mientras se envía, el botón se desactiva y muestra *"Enviando…"*; si va bien, aparece *"Mensaje nº 101 enviado"*; si falla, el error. Comprueba `response.ok`.

## Actividad 8 · Post y comentarios con async/await — `actividad8.html`

Un campo con el número de post (1-100). Con `async` / `await` y `Promise.all`, carga **a la vez** el post (`/posts/N`) y sus comentarios (`/posts/N/comments`), y muestra el título, el texto y los comentarios. Controla los errores con `try…catch…finally`.

## Actividad 9 · Cuenta atrás hasta una fecha — `actividad9.html`

Un campo `datetime-local`. Al pulsar *Empezar*, se muestra cada segundo cuánto falta en días, horas, minutos y segundos (`01 d 05:12:09`). Al llegar, se para y aparece *"¡Ya es la hora!"*. Si la fecha ya ha pasado, se avisa.

## Actividad 10 · Galería de fotos en MVC con fetch — carpeta `actividad10/`

Una galería con las 12 primeras fotos de `https://jsonplaceholder.typicode.com/photos?_limit=12`, en MVC:
- **Modelo:** `async cargar()` con `fetch` y `response.ok`; favoritos en un `Set` guardado en `localStorage`.
- **Vista:** miniaturas con un botón ☆/★, una casilla *"Solo favoritas"*, *"Cargando…"* y un mensaje de error con *Reintentar*.
- **Controlador:** `async iniciar()` con `try…catch…finally`.

---

## ✅ Soluciones del test (actividad 1)

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| b | c | b | c | b | d | c | b | c | b | a | b | b | b |

**1:** el temporizador espera a que la pila quede vacía. **4:** claves y textos con comillas dobles y sin coma final. **10:** `fetch` solo rechaza si no hay respuesta.
