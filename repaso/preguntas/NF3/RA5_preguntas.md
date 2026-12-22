# Repaso · RA5 · Eventos y formularios

Preguntas de **teoría** y de **código** de este RA, con las **soluciones al final**.

**Cómo usarlo:** contesta en papel y sin mirar, y después corrige con las **soluciones del final**. Las preguntas de código puedes comprobarlas en [`NF3_scripts.html`](../../scripts/NF3_scripts.html) (F12 → Consola). Cuando las domines, sigue con [**más preguntas de este RA**](../../mas_preguntas/NF3/RA5_mas_preguntas.md).

---

## RA5 · Eventos

**5.1** Responde a las siguientes cuestiones sobre los manejadores de eventos:
a) Explica qué es un evento y qué es un manejador de eventos.
b) Cita los tres modelos para asignar manejadores (en el HTML, como propiedad del elemento y con `addEventListener`), con un ejemplo de cada uno.

**5.2** ¿Qué ventaja tiene `addEventListener` frente a asignar `elemento.onclick`? Demuéstralo con un ejemplo en el que el mismo botón tenga dos manejadores.

**5.3** Completa el código para que, al pulsar el botón, se muestre *"Reserva hecha"* en el párrafo, y para que el botón solo funcione **una vez**.
```html
<button id="reservar">Reservar</button>
<p id="mensaje"></p>
<script>
    document.getElementById("reservar").______("click", () => {
        document.getElementById("mensaje").textContent = "Reserva hecha";
    }, ______);
</script>
```

**5.4** Cita y explica tres eventos de ratón, tres de teclado, tres de formulario y dos de la ventana o el documento.

**5.5** Explica la diferencia entre `focus` / `blur`, `input` / `change` y `mouseover` / `mouseenter`.

**5.6** ¿Qué se muestra en la consola al hacer clic en el botón? Explica las fases de **captura** y **burbujeo** y el papel del tercer argumento de `addEventListener`.
```html
<div id="exterior"><button id="boton">Púlsame</button></div>
<script>
    document.getElementById("exterior").addEventListener("click", () => console.log("exterior (burbujeo)"));
    document.getElementById("exterior").addEventListener("click", () => console.log("exterior (captura)"), true);
    document.getElementById("boton").addEventListener("click", () => console.log("botón"));
</script>
```

**5.7** ¿Qué cambia en la pregunta anterior si el manejador del botón es `e => { console.log("botón"); e.stopPropagation(); }`? ¿Para qué sirve `stopPropagation` y en qué se diferencia de `preventDefault`?

**5.8** ¿Qué es la **delegación de eventos**? Escribe el código de una lista `#tareas` en la que, con un solo manejador, al pulsar cualquier `<li>` (también los que se añadan después) se tache. ¿Qué diferencia hay entre `e.target` y `e.currentTarget`?

## RA5 · Formularios y expresiones regulares

**5.9** Cita cinco atributos de validación de HTML5 y explica qué hace cada uno. ¿Por qué hay que validar también con JavaScript (y en el servidor)?

**5.10** ¿Qué es una expresión regular? Explica el significado de `^`, `$`, `\d`, `\w`, `\s`, `[A-Z]`, `{2,4}`, `+`, `*`, `?` y los flags `g` e `i`.

**5.11** ¿Qué devuelve cada línea?
```js
/^\d{5}$/.test("08025")
/^\d{5}$/.test("8025")
"Pista 3 y pista 12".match(/\d+/g)
"eva@club.es".replace(/@.*/, "@***")
/^[A-Z]{3}\d{3}$/i.test("abc123")
"2026-01-16".split(/-/)
```

**5.12** Escribe una expresión regular para cada caso y explica cada parte:
a) Un código de curso como `DAW001/25` (tres letras mayúsculas, tres cifras, una barra y dos cifras).
b) Un nombre de 5 a 100 caracteres con solo letras (también con tilde) y espacios.
c) Un teléfono español de 9 cifras que empiece por 6, 7, 8 o 9.

**5.13** Escribe un formulario con un campo *matrícula* (`1234 ABC`: cuatro cifras, espacio y tres consonantes mayúsculas) que se valide al enviarlo con JavaScript: si no es válida, se cancela el envío y aparece un mensaje bajo el campo.

---

# ✅ Soluciones

## RA5 · Eventos

**5.1** a) Un **evento** es algo que ocurre en la página (un clic, una tecla, que termine de cargar, que cambie un campo) y que el navegador comunica a JavaScript. Un **manejador** es la función que se ejecuta cuando ocurre. b)

| Modelo | Ejemplo | Comentario |
|---|---|---|
| En el HTML | `<button onclick="saludar()">` | Mezcla HTML y JS; desaconsejado |
| Propiedad del elemento | `boton.onclick = saludar;` | Solo **uno** por evento |
| `addEventListener` | `boton.addEventListener("click", saludar);` | **Varios**, se pueden quitar, opciones. El recomendado |

**5.2** Permite **varios manejadores** para el mismo evento, y además quitarlos con `removeEventListener` y elegir fase u opciones. Con `onclick`, el segundo sustituye al primero.
```js
boton.addEventListener("click", () => console.log("Primero"));
boton.addEventListener("click", () => console.log("Segundo"));   // salen los dos
boton.onclick = () => console.log("A");
boton.onclick = () => console.log("B");                           // solo sale B
```

**5.3** `addEventListener` y `{ once: true }`.

**5.4** Ratón: `click`, `dblclick`, `mouseover`/`mouseout`, `mousemove`, `contextmenu`. Teclado: `keydown`, `keyup` (y `e.key` para saber la tecla). Formulario: `submit`, `input`, `change`, `focus`, `blur`, `reset`. Ventana/documento: `DOMContentLoaded`, `load`, `resize`, `scroll`.

**5.5** `focus` cuando un campo **recibe** el foco y `blur` cuando lo **pierde**. `input` salta con **cada** cambio mientras se escribe; `change`, cuando el cambio se **confirma** (al salir del campo o al elegir en un `select`/casilla). `mouseover` burbujea y vuelve a saltar al pasar por los hijos; `mouseenter` no burbujea y salta una sola vez al entrar.

**5.6** `exterior (captura)`, `botón`, `exterior (burbujeo)`. Un evento baja desde `document` hasta el elemento pulsado (**captura**) y después sube hasta `document` (**burbujeo**). Por defecto los manejadores escuchan en el burbujeo; con `true` (o `{ capture: true }`) como tercer argumento, en la captura.

**5.7** Sale `exterior (captura)` y `botón`: `stopPropagation` corta el camino de subida, así que el manejador de burbujeo del `div` no se ejecuta (el de captura ya había pasado). `stopPropagation` **para la propagación** a otros elementos; `preventDefault` **cancela la acción por defecto** del navegador (enviar el formulario, seguir el enlace). Son independientes.

**5.8** Consiste en poner **un solo manejador en el padre** y averiguar con `e.target` qué hijo se pulsó. Funciona con los elementos que se añaden después y ahorra manejadores.
```js
document.getElementById("tareas").addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (li) li.style.textDecoration = "line-through";
});
```
`e.target` es el elemento **exacto** donde ocurrió el evento; `e.currentTarget`, el elemento que **tiene el manejador** (aquí, la lista).

## RA5 · Formularios y expresiones regulares

**5.9** `required` (obligatorio), `minlength`/`maxlength` (longitud), `min`/`max`/`step` (números y fechas), `pattern` (expresión regular), `type="email"`, `"number"`, `"url"`… (formato). La validación HTML5 se puede saltar (con `novalidate`, desde F12 o enviando la petición a mano) y no permite reglas complejas ni mensajes a medida; JavaScript da mejor experiencia y el servidor es el único control seguro.

**5.10** Un **patrón** que describe la forma de un texto, para comprobarlo, buscarlo o reemplazarlo. `^` inicio, `$` final, `\d` una cifra, `\w` letra, cifra o `_`, `\s` espacio, `[A-Z]` una mayúscula del rango, `{2,4}` entre 2 y 4 veces, `+` una o más, `*` cero o más, `?` cero o una. Flag `g`: todas las coincidencias; `i`: sin distinguir mayúsculas.

**5.11** `true` · `false` · `["3", "12"]` · `"eva@***"` · `true` (por el flag `i`) · `["2026", "01", "16"]`.

**5.12** a) `/^[A-Z]{3}\d{3}\/\d{2}$/`: tres mayúsculas, tres cifras, una barra escapada y dos cifras, sin nada antes ni después. b) `/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]{5,100}$/` (o `/^[\p{L} ]{5,100}$/u`). c) `/^[6789]\d{8}$/`: el primer carácter de la lista y ocho cifras más.

**5.13**
```html
<form id="formulario" novalidate>
    <input id="matricula" placeholder="1234 BCD"> <button>Enviar</button>
    <span id="error"></span>
</form>
<script>
    document.getElementById("formulario").addEventListener("submit", (e) => {
        const valor = document.getElementById("matricula").value.trim();
        const valida = /^\d{4} [BCDFGHJKLMNPRSTVWXYZ]{3}$/.test(valor);
        document.getElementById("error").textContent = valida ? "" : "Formato: 1234 BCD";
        if (!valida) e.preventDefault();          // cancela el envío
    });
</script>
```
