# NF1 · RA1 · Parte 02 — Integrar JavaScript en HTML (entrada y salida)

El JavaScript del cliente **siempre vive dentro de una página HTML**. En esta parte verás **las tres maneras de meterlo** y las herramientas básicas para **mostrar datos** y **pedírselos** al usuario, que usarás en todos los ejercicios.

- **02-A:** Las tres formas de integrar JavaScript.
- **02-B:** Dónde colocar el `<script>`: `head`, `body`, `defer`.
- **02-C:** Salida: `console.log`, `alert`, `document.write`, `innerHTML`, `textContent`.
- **02-D:** Entrada: `prompt`, `confirm` e `input` de formulario.

> Para probar los ejercicios: abre el `.html` con **doble clic** en el navegador y pulsa **F12 → Consola** para ver los `console.log`.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador. Cada vez que veas **✍️ Tu turno**, para de leer, escribe el código en su hueco y recarga (F5). Las soluciones están al final.

---

# 02-A · Las tres formas de integrar JavaScript

## 1. En línea (*inline*): dentro de un atributo de evento

```html
<button onclick="alert('¡Hola!')">Haz clic</button>
```

El código va **dentro de un atributo** de la etiqueta (`onclick`, `onmouseover`, `onchange`…).

- ✅ Rápido para una prueba de una línea.
- ❌ **Mezcla** HTML y JavaScript, no se puede reutilizar y es difícil de mantener. **Mala práctica** en proyectos reales.

## 2. Interno: un bloque `<script>` en la propia página

```html
<body>
    <p id="mensaje"></p>

    <script>
        document.getElementById("mensaje").innerHTML = "Hola desde un script interno";
    </script>
</body>
```

- ✅ Cómodo para scripts pequeños de **una sola página**.
- ❌ Si otra página necesita el mismo código, hay que **copiarlo**.

## 3. Externo: un archivo `.js` enlazado con `src`

```html
<!-- index.html -->
<script src="js/app.js"></script>
```

```js
// js/app.js  (sin etiquetas <script>: solo JavaScript)
console.log("Este es un script externo");
```

- ✅ **Separa** estructura (HTML) y comportamiento (JS).
- ✅ **Reutilizable** en muchas páginas y el navegador lo guarda en **caché**.
- ✅ Es la **buena práctica profesional**.

> 📒
>
> - **Inline** → atributo de evento. **Interno** → `<script>…</script>`. **Externo** → `<script src="archivo.js"></script>`.
> - En el `.js` externo **no** se escriben las etiquetas `<script>`.
> - Un `<script src="...">` **no** puede llevar código dentro: si tiene `src`, lo de dentro se **ignora**.
> - La recomendada: **externo**.

> ✍️ **Tu turno 1** — En `practica.html`:
> 1. **Inline:** en el botón *"Inline"* añade un `onclick` que muestre `alert('Hola inline')`.
> 2. **Interno:** en el hueco 1 del `<script>`, escribe `console.log("Hola desde el script interno");`.
> 3. **Externo:** en [`practica.js`](practica.js) escribe `console.log("Hola desde practica.js");` y enlázalo con un `<script src="practica.js"></script>` en el hueco del `<head>`.
>
> Recarga: deberías ver los dos mensajes en la consola y el `alert` al pulsar el botón. ¿Cuál aparece primero en la consola y por qué?

---

# 02-B · Dónde colocar el `<script>`

## 4. El navegador lee la página de arriba abajo

Cuando el navegador encuentra un `<script>`, **se para**, lo descarga, lo **ejecuta** y luego sigue leyendo el HTML. Así que si el script intenta usar un elemento que **todavía no se ha leído**, falla:

```html
<head>
    <script>
        // ❌ ERROR: el <p> aún no existe cuando se ejecuta esto
        document.getElementById("mensaje").innerHTML = "Hola";
    </script>
</head>
<body>
    <p id="mensaje"></p>
</body>
```

En la consola verás: `Cannot set properties of null (setting 'innerHTML')` → `getElementById` devolvió `null` porque no encontró el elemento.

## 5. Tres soluciones

| Opción | Cómo | Cuándo |
|---|---|---|
| Al final del `body` | `<script>` justo antes de `</body>` | La clásica: cuando se ejecuta, todo el HTML ya existe. |
| `defer` | `<script src="app.js" defer></script>` en el `head` | **La moderna**: descarga en paralelo y ejecuta **cuando el HTML ha terminado de cargarse**, en orden. Solo para scripts **externos**. |
| `async` | `<script src="app.js" async></script>` | Descarga en paralelo y ejecuta **en cuanto llega**, sin orden. Para scripts independientes (analíticas…). |

> 📒 Si un script toca elementos de la página → ponlo **al final del `body`** o usa **`defer`**.
> Si usa `prompt` o `document.write` para escribir la página (como en muchos ejercicios de clase), puede ir en el `head`.

> ✍️ **Tu turno 2** — En `practica.js` añade esta línea: `document.getElementById("salida").innerHTML = "Escrito desde practica.js";`. Recarga y mira la consola: sale `Cannot set properties of null`. **Arréglalo sin mover la etiqueta del `<head>`**, solo añadiéndole un atributo.

---

# 02-C · Salida: cómo mostrar resultados

## 6. Las cinco formas

```js
console.log("Total:", 25);          // 1. En la consola (F12). Para depurar.
alert("Bienvenido");                // 2. Ventana emergente. Bloquea hasta pulsar Aceptar.
document.write("<h2>Hola</h2>");    // 3. Escribe directamente en el documento.
document.getElementById("salida").innerHTML = "<b>Hola</b>";   // 4. Inserta HTML dentro de un elemento.
document.getElementById("salida").textContent = "<b>Hola</b>"; // 5. Inserta TEXTO plano (las etiquetas se ven tal cual).
```

| Método | Dónde se ve | Interpreta etiquetas HTML | Nota |
|---|---|---|---|
| `console.log()` | Consola del navegador | — | Solo lo ve el programador. Acepta varios valores separados por comas. |
| `alert()` | Ventana emergente | No | Detiene el script hasta pulsar Aceptar. |
| `document.write()` | En la página, donde está el script | Sí | Si se usa **después** de cargar la página (por ejemplo en un clic), **borra toda la página**. Solo para pruebas. |
| `elemento.innerHTML` | Dentro de un elemento | **Sí** | La más usada en clase. |
| `elemento.textContent` | Dentro de un elemento | **No** | Más segura si el texto viene del usuario. |

> 📒
>
> - `innerHTML` → el navegador **interpreta** `<b>` y lo pone en negrita.
> - `textContent` → muestra literalmente `<b>Hola</b>`.
> - Para saltar de línea: en `alert` y consola usa `"\n"`; en la página (`innerHTML`, `document.write`) usa `"<br>"`.

> ✍️ **Tu turno 3** — En el hueco 3 de `practica.html` prueba las salidas, una cada vez:
> 1. `console.log("Pistas:", 6, "Abierto:", true);` → ¿cómo se ven los tipos en la consola?
> 2. Escribe `"<i>Club</i> de pádel"` en el párrafo `#texto1` con `innerHTML` y en `#texto2` con `textContent`. Compara.
> 3. Muestra un `alert` con dos líneas: *"Línea 1"* y *"Línea 2"*.

---

# 02-D · Entrada: cómo pedir datos

## 7. `prompt()` y `confirm()`

```js
let nombre = prompt("¿Cómo te llamas?", "p.ej. Ana");   // devuelve el texto escrito, o null si cancela
let seguir = confirm("¿Quieres continuar?");            // devuelve true (Aceptar) o false (Cancelar)
```

**MUY IMPORTANTE:** `prompt` **siempre devuelve un texto** (`string`), aunque el usuario escriba un número:

```js
let a = prompt("Número 1");   // el usuario escribe 5  → a = "5"
let b = prompt("Número 2");   // el usuario escribe 3  → b = "3"
console.log(a + b);           // "53"  ❌  (une textos)

let x = parseInt(prompt("Número 1"));   // 5   (número)
let y = parseInt(prompt("Número 2"));   // 3
console.log(x + y);                     // 8   ✅
```

## 8. Leer de un `<input>` con un botón

```html
<input type="text" id="edad">
<button onclick="comprobar()">Comprobar</button>
<p id="mensaje"></p>

<script>
    function comprobar() {
        let edad = parseInt(document.getElementById("edad").value);  // .value = lo escrito (string)
        document.getElementById("mensaje").innerHTML = edad >= 18 ? "Mayor de edad" : "Menor de edad";
    }
</script>
```

> 📒
>
> - `prompt()` y `input.value` devuelven **siempre `string`** → convierte con `parseInt()` / `parseFloat()` / `Number()` antes de operar.
> - `prompt` devuelve `null` si se pulsa **Cancelar**.

> ✍️ **Tu turno 4** — En el hueco 4: pide dos números con `prompt` **sin convertirlos** y muestra su suma en la consola (escribe 5 y 3). Sale `"53"`. Ahora corrígelo con `parseInt` para que salga `8`. Por último, pide confirmación con `confirm("¿Eres socio?")` y muestra en la consola qué valor devuelve al pulsar Aceptar y al pulsar Cancelar.

---

## 🎯 Preguntas típicas

- *"Cita, explica y pon un ejemplo de las diferentes maneras de integrar scripts de JavaScript en HTML."* → las **tres formas** con un ejemplo de código cada una y cuál es la recomendada.
- En preguntas de código: *"¿Qué se mostrará?"* con un `prompt` sin convertir → acuérdate de que `"5" + "3"` es `"53"`.
- Diferencia entre `innerHTML` y `textContent`.

---

## 📝 Ejercicios

Los archivos están en esta carpeta, ya resueltos. **Intenta hacerlos tú primero** en un archivo nuevo.

### Ejercicio 1 · Las tres formas — `ej1_tres_formas.html` + `js/ej1.js`
Una página con **tres botones**:
1. "Inline": muestra un `alert` con el código escrito directamente en `onclick`.
2. "Interno": llama a una función `saludoInterno()` definida en un `<script>` de la propia página que escribe *"Hola desde un script interno"* en un párrafo.
3. "Externo": llama a `saludoExterno()`, definida en `js/ej1.js`, que escribe *"Hola desde un archivo externo"* en el mismo párrafo.

### Ejercicio 2 · Bienvenida al club — `ej2_bienvenida.html`
Pide con `prompt` el **nombre** del socio y su **año de nacimiento**. Muestra en un párrafo (con `innerHTML`): *"Bienvenido/a, **Ana**. Este año cumples 30 años."* (calcula la edad con el año actual: `new Date().getFullYear()`). Muestra también los datos en la consola.

### Ejercicio 3 · innerHTML frente a textContent — `ej3_inner_vs_text.html`
Dos párrafos y un `input`. Al pulsar un botón, el texto escrito se coloca en el primer párrafo con `innerHTML` y en el segundo con `textContent`. Prueba a escribir `<b>Hola</b>` y explica la diferencia.

---

## 🧪 Experimentos

1. En `ej1_tres_formas.html`, mueve el `<script>` interno al `<head>` y añade al principio una línea que escriba en el párrafo **fuera de la función**. Abre la consola: ¿qué error sale y por qué?
2. Cambia `src="js/ej1.js"` por `src="js/ej1s.js"` (mal escrito). Pulsa el tercer botón. Error: `saludoExterno is not defined`. En la pestaña **Red** verás el **404** del archivo.
3. En `ej2_bienvenida.html`, quita el `parseInt` del año y haz `2026 - anio`. ¿Sigue funcionando? (Pista: la **resta** sí convierte texto en número; la **suma** no.)
4. En la consola, escribe `document.write("adiós")` cuando la página ya esté cargada. ¿Qué le pasa a la página?

---

## ❓ Preguntas

1. ¿Cuál es la forma de integrar JS más recomendada y por qué?
2. ¿Qué pasa si un `<script>` tiene `src` y además código dentro?
3. ¿Qué hace el atributo `defer`?
4. ¿Qué tipo de dato devuelve `prompt()`? ¿Y si el usuario pulsa Cancelar?
5. ¿Por qué no se recomienda `document.write()`?

---

## ✅ Conclusiones

- Tres formas: **inline**, **interno** y **externo** (la buena).
- El script debe ejecutarse **cuando los elementos ya existen**: final del `body` o `defer`.
- Salida: `console.log` (depurar), `alert`, `document.write` (pruebas), `innerHTML` (con HTML) y `textContent` (texto plano).
- Entrada: `prompt` / `input.value` devuelven **texto** → **convertir** antes de hacer cuentas.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1.**
```html
<head>
    <script src="practica.js"></script>
</head>
<body>
    <button onclick="alert('Hola inline')">Inline</button>
    <script>
        console.log("Hola desde el script interno");
    </script>
</body>
```
Primero sale el de `practica.js`: está en el `<head>`, y el navegador lee la página **de arriba abajo**.

**Tu turno 2.** Añadir `defer`: `<script src="practica.js" defer></script>`. Así el archivo se ejecuta cuando todo el HTML ya está cargado y `#salida` existe. (Ojo: con `defer`, el mensaje de `practica.js` pasa a salir **después** del interno.)

**Tu turno 3.**
```js
console.log("Pistas:", 6, "Abierto:", true);       // los números y booleanos salen en otro color
document.getElementById("texto1").innerHTML = "<i>Club</i> de pádel";    // Club en cursiva
document.getElementById("texto2").textContent = "<i>Club</i> de pádel";  // se ven las etiquetas
alert("Línea 1\nLínea 2");
```

**Tu turno 4.**
```js
let a = prompt("Número 1");
let b = prompt("Número 2");
console.log(a + b);                      // "53"
console.log(parseInt(a) + parseInt(b));  // 8
let socio = confirm("¿Eres socio?");
console.log(socio);                      // true (Aceptar) o false (Cancelar)
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Los tres botones escriben en el mismo `<p id="salida">`. El externo funciona porque `js/ej1.js` se carga con `<script src>` antes de pulsar el botón, así que la función `saludoExterno` ya existe cuando el `onclick` la llama.

**Ejercicio 2.**
1. `let nombre = prompt(...)` → texto.
2. `let anio = parseInt(prompt(...))` → número.
3. `let edad = new Date().getFullYear() - anio;`
4. Se construye el mensaje concatenando con `+` y se asigna a `innerHTML` (por eso `<b>` sale en negrita).

**Ejercicio 3.** Con `<b>Hola</b>`: el párrafo de `innerHTML` muestra **Hola** en negrita (interpreta la etiqueta); el de `textContent` muestra literalmente `<b>Hola</b>`. `textContent` es más seguro cuando el texto lo escribe el usuario, porque no ejecuta código HTML.

**Experimentos.** (1) `Cannot set properties of null`: en el `head` el párrafo aún no existe. (3) Sí funciona: `-`, `*` y `/` convierten texto a número; `+` concatena si uno de los dos es texto. (4) La página se borra entera y solo queda "adiós".

**Preguntas.** 1) Externo: separa HTML y JS, se reutiliza y se cachea. 2) El código interior se ignora. 3) Descarga el script en paralelo y lo ejecuta cuando el HTML está completamente cargado, respetando el orden. 4) `string`; `null`. 5) Porque si se ejecuta tras la carga de la página la borra, y mezcla la generación de contenido con el script.
