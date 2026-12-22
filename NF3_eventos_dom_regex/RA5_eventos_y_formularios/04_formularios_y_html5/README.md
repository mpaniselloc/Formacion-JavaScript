# NF3 · RA5 · Parte 04 — Formularios y validación HTML5

Los formularios son la forma principal de **pedir datos** al usuario en una web. Aquí aprendes a leer cada tipo de campo desde JavaScript, a reaccionar a sus eventos y a dejar que el propio HTML5 haga gran parte de la validación.

- **04-A:** Leer los campos de un formulario.
- **04-B:** Los eventos del formulario.
- **04-C:** Validación con atributos HTML5.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 04-A · Leer los campos

## 1. Acceder al formulario y a sus campos

```html
<form id="inscripcion">
    <input name="nombre" id="nombre">
    <select name="nivel" id="nivel">
        <option value="ini">Iniciación</option>
        <option value="med">Medio</option>
    </select>
    <input type="checkbox" name="socio" id="socio">
</form>
```

```js
const form = document.getElementById("inscripcion");   // por id (lo habitual)
document.forms["inscripcion"];                          // colección de formularios
form.elements["nombre"];                                // campo por su atributo name
form.elements.length;                                   // 3
```

## 2. Cada campo tiene su forma de leerse

| Campo | Cómo se lee | Ejemplo de valor |
|---|---|---|
| `input` de texto, `textarea` | `.value` | `"Eva"` (siempre **texto**) |
| `input type="number"` | `.value` (texto) o `.valueAsNumber` | `"7"` / `7` |
| `checkbox` | `.checked` | `true` / `false` |
| `radio` (grupo) | El marcado: `form.querySelector('input[name="pista"]:checked').value` | `"central"` |
| `select` | `.value` (el `value` de la opción elegida) | `"med"` |
| | `.selectedIndex` y `.options[i].text` | `1` / `"Medio"` |

```js
const nombre = document.getElementById("nombre").value.trim();   // trim: quita espacios
const nivel = document.getElementById("nivel").value;            // "med"
const socio = document.getElementById("socio").checked;          // true / false
```

**Cuidado:** `.value` es **siempre texto**, también en `type="number"`. Para operar: `Number(campo.value)`.

> ✍️ **Tu turno 1** — En `practica.html` hay un formulario de inscripción (nombre, nivel, pista preferida en radio, socio). Al pulsar *Ver datos* (un botón normal, `type="button"`), muestra en `#salida1` algo como *"Eva · Medio · pista central · socia: sí"*. Para el nivel, muestra el **texto** de la opción, no su `value`.

---

# 04-B · Los eventos del formulario

## 3. `submit`: enviar sin recargar

Al enviar un formulario, el navegador **recarga la página** (o va a la dirección de `action`). Si lo procesas con JavaScript, hay que cancelarlo:

```js
form.addEventListener("submit", (e) => {
    e.preventDefault();                        // ¡que no recargue!
    const nombre = form.elements["nombre"].value;
    console.log("Inscrito: " + nombre);
    form.reset();                              // vacía todos los campos
});
```

- El evento se pone en el **`<form>`**, no en el botón: así también funciona al pulsar **Intro** en un campo.
- Un `<button>` dentro de un formulario es de tipo `submit` por defecto. Para que no envíe: `type="button"`.

## 4. Reaccionar mientras se rellena

| Evento | Uso típico |
|---|---|
| `input` | Contador de caracteres, búsqueda en vivo, pasar a mayúsculas mientras escribe |
| `change` | Recalcular un precio al cambiar un `select`, un `checkbox` o un `radio` |
| `focus` / `blur` | Resaltar el campo activo, validar al salir |
| `reset` | Hacer algo cuando se vacía el formulario |

```js
// El código siempre en mayúsculas, mientras se escribe
codigo.addEventListener("input", () => {
    codigo.value = codigo.value.toUpperCase();
});

// Recalcular al cambiar el nivel o el checkbox de socio
form.addEventListener("change", calcularPrecio);   // change también burbujea: un manejador para todo
```

> ✍️ **Tu turno 2** — En el hueco 2, el formulario de inscripción:
> 1. Al enviarlo (`submit`), no debe recargar la página: añade el nombre a la lista `#inscritos` y vacía el formulario.
> 2. Muestra en `#precio` el precio en vivo: 30 € (iniciación) o 40 € (medio), con un 20 % de descuento si es socio. Que se actualice con `change`.

---

# 04-C · Validación con atributos HTML5

## 5. El navegador valida por ti

HTML5 añadió atributos que el navegador comprueba **antes** de enviar. Si algo falla, no se dispara `submit` y aparece un mensaje junto al campo.

| Atributo | Qué exige | Ejemplo |
|---|---|---|
| `required` | Que no esté vacío | `<input required>` |
| `type="email"` | Formato de correo | `<input type="email">` |
| `type="number"` | Un número | `<input type="number">` |
| `type="url"`, `"tel"`, `"date"` | URL, teléfono (sin formato), fecha | `<input type="date">` |
| `min`, `max`, `step` | Rango y saltos en números y fechas | `min="0" max="10" step="0.1"` |
| `minlength`, `maxlength` | Longitud del texto | `minlength="3" maxlength="50"` |
| `pattern` | Que cumpla una **expresión regular** (lección 05) | `pattern="[0-9]{8}[A-Z]"` |
| `title` | El texto de ayuda que se muestra si no cumple el `pattern` | `title="8 números y una letra"` |
| `placeholder` | Ejemplo de lo que hay que escribir (no valida) | `placeholder="12345678Z"` |
| `novalidate` (en el `<form>`) | Desactiva toda la validación HTML5 | `<form novalidate>` |

```html
<form>
    <input name="nombre" required minlength="3" maxlength="50">
    <input name="dni" required pattern="[0-9]{8}[A-Z]" title="8 números y 1 letra mayúscula" placeholder="12345678Z">
    <input name="email" type="email" required>
    <input name="nota" type="number" required min="0" max="10" step="0.1">
    <button>Enviar</button>
</form>
```

`maxlength` no deja escribir más; los demás dejan escribir y avisan al enviar.

## 6. Estilos y validación desde JavaScript

Las pseudoclases `:valid` e `:invalid` permiten colorear los campos según cumplan o no:

```css
input:invalid { border-color: red; }
input:valid { border-color: green; }
```

Y desde JavaScript:

```js
campo.checkValidity();          // true o false
campo.validity.valueMissing;    // true si es required y está vacío
campo.validity.patternMismatch; // true si no cumple el pattern
campo.setCustomValidity("Ese nombre ya está inscrito");   // mensaje propio: el campo pasa a inválido
campo.setCustomValidity("");    // lo vuelve a dar por válido
```

> 📒
>
> - Leer: `.value` (texto), `.checked` (checkbox), radio con `:checked`, `select.value`.
> - `submit` va en el `<form>` y casi siempre con `e.preventDefault()`.
> - HTML5 valida solo: `required`, `type`, `min`/`max`, `minlength`/`maxlength`, `pattern` (+ `title`).
> - La validación HTML5 se puede saltar (F12, `novalidate`): **el servidor siempre debe volver a validar**.

> ✍️ **Tu turno 3** — En el formulario `#socio` del hueco 3, añade los atributos HTML5 (sin JavaScript) para que: el nombre sea obligatorio y tenga entre 3 y 40 caracteres; el correo sea obligatorio y válido; la edad sea un número entre 16 y 99; el teléfono tenga 9 cifras con `pattern` y un `title` de ayuda. Después prueba a enviarlo con datos incorrectos.

---

## 🎯 Preguntas típicas

- *"El límite máximo de caracteres en un campo de texto puede indicarse con el atributo `maxlength`."* → Verdadero.
- *"Explica qué atributos de HTML5 permiten validar un formulario sin JavaScript."*
- *"¿Por qué se usa `e.preventDefault()` en el evento `submit`?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Inscripción al torneo — `ej1_inscripcion.html`
Formulario con nombre (obligatorio, 3-40 caracteres), correo, categoría (`select`), fecha de nacimiento (`date`) y aceptación de las normas (`checkbox` obligatorio). Validación solo con HTML5. Al enviarlo, sin recargar, muestra un resumen con todos los datos.

### Ejercicio 2 · Presupuesto de una reserva — `ej2_presupuesto.html`
Elige pista (radio: cristal 14 €/h, muro 10 €/h), horas (`number` de 1 a 3, de 0,5 en 0,5), luz (`checkbox`, +3 €) y alquiler de palas (`select`: 0, 1, 2, 3 o 4 a 2 € cada una). El total se recalcula **en cuanto cambia cualquier campo**, con un solo manejador en el formulario.

### Ejercicio 3 · En papel
¿Qué muestra la consola si el campo `#edad` (de tipo `number`) contiene `17`?
```js
const edad = document.getElementById("edad");
console.log(edad.value + 1);
console.log(Number(edad.value) + 1);
console.log(typeof edad.value);
console.log(edad.valueAsNumber > 16);
```

---

## 🧪 Experimentos

1. Quita `e.preventDefault()` del `submit` y fíjate en la barra de direcciones: aparecen los datos (`?nombre=Eva&nivel=med`).
2. Añade `novalidate` al `<form>` del Tu turno 3: ¿qué pasa con la validación?
3. En F12 → Elementos, borra el atributo `required` de un campo y envía: la validación HTML5 se salta en un segundo.

---

## ❓ Preguntas

1. ¿Qué tipo de dato devuelve `.value`, aunque el campo sea `type="number"`?
2. ¿Cómo se sabe qué opción de un grupo de radio está marcada?
3. ¿Por qué el evento `submit` se escucha en el `<form>`?
4. ¿Para qué sirve el atributo `title` junto a `pattern`?
5. ¿Por qué no basta con validar en el navegador?

---

## ✅ Conclusiones

- Cada campo se lee a su manera: `value`, `checked`, `:checked`, `selectedIndex`.
- `submit` + `preventDefault()` para procesar el formulario sin recargar.
- `input` mientras se escribe, `change` al confirmar.
- HTML5 valida con atributos; JavaScript puede consultar y personalizar esa validación.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
document.getElementById("ver").addEventListener("click", () => {
    const form = document.getElementById("inscripcion");
    const nombre = form.elements["nombre"].value.trim();
    const select = form.elements["nivel"];
    const nivel = select.options[select.selectedIndex].text;
    const marcada = form.querySelector('input[name="pista"]:checked');
    const pista = marcada ? marcada.value : "sin preferencia";
    const socio = form.elements["socio"].checked ? "sí" : "no";
    document.getElementById("salida1").textContent = `${nombre} · ${nivel} · pista ${pista} · socia: ${socio}`;
});
```

**Tu turno 2**
```js
const form = document.getElementById("inscripcion");

function calcularPrecio() {
    let precio = form.elements["nivel"].value === "med" ? 40 : 30;
    if (form.elements["socio"].checked) precio *= 0.8;
    document.getElementById("precio").textContent = "Precio: " + precio.toFixed(2) + " €";
}

form.addEventListener("change", calcularPrecio);
form.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("inscritos").innerHTML += "<li>" + form.elements["nombre"].value + "</li>";
    form.reset();
    calcularPrecio();
});
calcularPrecio();
```

**Tu turno 3**
```html
<input name="nombre" required minlength="3" maxlength="40">
<input name="correo" type="email" required>
<input name="edad" type="number" min="16" max="99">
<input name="telefono" pattern="[0-9]{9}" title="9 cifras, sin espacios">
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** El `checkbox` de las normas lleva `required`: sin marcarlo no se envía. En el `submit`, con `preventDefault()`, se leen los campos y se construye el resumen. Ver `ej1_inscripcion.html`.

**Ejercicio 2.** Una función `calcular()` lee los cuatro campos y se asigna al evento `input` del formulario (cubre también el número mientras se escribe). Fórmula: `precioHora * horas + (luz ? 3 : 0) + palas * 2`. Ver `ej2_presupuesto.html`.

**Ejercicio 3.** `171` (texto + número concatena) · `18` · `string` · `true`.

**Preguntas.** 1) Texto (`string`). 2) Con `querySelector('input[name="…"]:checked')`. 3) Porque el formulario se puede enviar también con Intro, y el que se envía es el formulario. 4) Es el mensaje de ayuda que se muestra si no se cumple el patrón. 5) Porque el usuario puede saltársela (F12, desactivar JavaScript…): el servidor debe validar siempre.
