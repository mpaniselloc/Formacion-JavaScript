# NF3 · RA5 · Parte 02 — Tipos de eventos y el objeto `event`

Hay eventos para casi todo: el ratón, el teclado, los campos de un formulario, la ventana… Y cada vez que ocurre uno, el manejador recibe un **objeto `event`** con los detalles: qué tecla, en qué elemento, en qué posición.

- **02-A:** Los tipos de eventos.
- **02-B:** El objeto `event`.
- **02-C:** Efectos clásicos: *rollover* y foco.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 02-A · Los tipos de eventos

## 1. Tabla de eventos

Con `addEventListener` se escribe el nombre **sin** `on`; como atributo o propiedad, **con** `on` (`click` → `onclick`).

| Tipo | Evento | Cuándo se dispara |
|---|---|---|
| **Ratón** | `click` | Al pulsar y soltar el botón principal |
| | `dblclick` | Doble clic |
| | `mousedown` / `mouseup` | Al apretar / al soltar el botón |
| | `mouseover` / `mouseout` | El puntero **entra** / **sale** del elemento |
| | `mousemove` | El puntero se mueve dentro del elemento |
| | `contextmenu` | Clic derecho |
| **Teclado** | `keydown` | Al apretar una tecla (se repite si la mantienes) |
| | `keyup` | Al soltarla |
| | `keypress` | *Obsoleto*: usa `keydown` |
| **Foco** | `focus` | El campo **gana** el foco (el cursor entra) |
| | `blur` | El campo **pierde** el foco (el cursor sale) |
| **Formulario** | `input` | Cada vez que cambia el contenido de un campo |
| | `change` | Cuando el valor cambia y se **confirma** (al salir del campo, al elegir en un `select`…) |
| | `submit` | Al enviar el formulario (lo recibe el `<form>`, no el botón) |
| | `reset` | Al vaciar el formulario |
| **Ventana y documento** | `DOMContentLoaded` | El HTML está construido |
| | `load` | La página y sus imágenes han terminado de cargar |
| | `resize` | Cambia el tamaño de la ventana |
| | `scroll` | Se desplaza la página o el elemento |

> 📒
>
> - **Ratón:** `click`, `dblclick`, `mousedown`, `mouseup`, `mouseover`, `mouseout`, `mousemove`.
> - **Teclado:** `keydown`, `keyup`. **Foco:** `focus`, `blur`.
> - **Formulario:** `input` (en cada cambio), `change` (al confirmar), `submit`.
> - `onblur`, `onfocus` y `onload` **no** son eventos de ratón.

## 2. `input` frente a `change`

```html
<input id="nombre">
<script>
    const campo = document.getElementById("nombre");
    campo.addEventListener("input", () => console.log("input:", campo.value));
    campo.addEventListener("change", () => console.log("change:", campo.value));
</script>
```

Si escribes `Eva` y sales del campo: `input` se dispara **3 veces** (`E`, `Ev`, `Eva`) y `change` **una**, al salir.

> ✍️ **Tu turno 1** — En el hueco 1 hay una caja `#caja`. Muestra en `#salida1`:
> - *"Dentro"* cuando el ratón entra y *"Fuera"* cuando sale.
> - Las coordenadas del ratón mientras se mueve dentro (las verás en la parte B: de momento, solo *"Moviendo…"*).
> - *"Doble clic"* con un doble clic.

---

# 02-B · El objeto `event`

## 3. El manejador recibe información

El navegador llama al manejador pasándole un **objeto con los detalles** del evento. Se suele llamar `e`, `ev` o `evento`:

```js
boton.addEventListener("click", (e) => {
    console.log(e.type);      // "click"
    console.log(e.target);    // el elemento donde se hizo clic
});
```

| Propiedad / método | Qué da | Eventos |
|---|---|---|
| `e.type` | El nombre del evento: `"click"`, `"keydown"`… | Todos |
| `e.target` | El elemento **donde ocurrió** | Todos |
| `e.currentTarget` | El elemento que **tiene el manejador** (lección 03) | Todos |
| `e.key` | La tecla como texto: `"a"`, `"A"`, `"Enter"`, `"ArrowUp"` | Teclado |
| `e.code` | La tecla física: `"KeyA"`, `"Space"` | Teclado |
| `e.clientX`, `e.clientY` | Posición del ratón en la ventana | Ratón |
| `e.offsetX`, `e.offsetY` | Posición dentro del elemento | Ratón |
| `e.preventDefault()` | Cancela la acción por defecto (lección 03) | Todos |

## 4. Teclado

```js
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        console.log("Has pulsado Intro");
    } else if (e.key === "Escape") {
        console.log("Has pulsado Esc");
    }
});
```

Con `e.key`, una letra en mayúscula y en minúscula son distintas (`"a"` y `"A"`); con `e.code` las dos son `"KeyA"`.

## 5. `this` en un manejador

Con una función **normal**, `this` es el elemento que tiene el manejador. Con una **flecha**, no: hereda el `this` de fuera.

```js
boton.addEventListener("click", function () {
    console.log(this);          // el botón
});
boton.addEventListener("click", () => {
    console.log(this);          // NO es el botón (es window)
});
```

Para no liarse, usa `e.currentTarget`, que funciona igual en los dos casos.

> ✍️ **Tu turno 2** — En el hueco 2:
> 1. Completa el Tu turno 1: muestra *"x: 34 · y: 80"* con `e.offsetX` y `e.offsetY` mientras el ratón se mueve por la caja.
> 2. Con `keydown` en todo el documento, muestra en `#salida2` la tecla pulsada (`e.key`) y su código (`e.code`). Si es `Escape`, borra el texto.

---

# 02-C · Efectos clásicos

## 6. *Rollover*: `mouseover` y `mouseout`

El efecto de cambiar algo **al pasar el ratón por encima** y volver a dejarlo igual al salir usa la pareja `mouseover` / `mouseout`:

```js
const foto = document.getElementById("foto");
const descripcion = document.getElementById("descripcion");

foto.addEventListener("mouseover", () => descripcion.textContent = "Pista central, cubierta");
foto.addEventListener("mouseout", () => descripcion.textContent = "");
```

(`mouseenter` / `mouseleave` son parecidos, pero no se disparan al pasar por los hijos del elemento.)

## 7. Foco: `focus` y `blur`

Resaltar el campo activo y transformar lo escrito al salir es un ejercicio clásico:

```js
const campo = document.getElementById("apellido");

campo.addEventListener("focus", () => {
    campo.style.backgroundColor = "lightyellow";     // al entrar: resaltar
});

campo.addEventListener("blur", () => {
    campo.style.backgroundColor = "";                 // al salir: quitar el color
    campo.value = campo.value.toUpperCase();          // y pasar a mayúsculas
});
```

Si hay varios campos, se recorren todos y se asigna el mismo manejador, usando `e.target` para saber cuál es:

```js
document.querySelectorAll("input").forEach(campo => {
    campo.addEventListener("focus", (e) => e.target.style.backgroundColor = "lightyellow");
    campo.addEventListener("blur", (e) => e.target.style.backgroundColor = "");
});
```

> ✍️ **Tu turno 3** — En el hueco 3 hay un formulario con nombre, apellido y población. Haz que el campo activo tenga fondo amarillo claro y que, al salir de cada campo, su texto pase a **mayúsculas**. Usa un solo bucle y `e.target`.

---

## 🎯 Preguntas típicas

- *"Marca los eventos de ratón: `onclick`, `onblur`, `onfocus`, `onload`, `onkeypress`, `onmouseover`."* → `onclick` y `onmouseover`.
- *"¿Qué pareja de eventos se utiliza para el efecto *rollover*?"* → `onmouseover` / `onmouseout`.
- *"Define cada evento: qué tipo es y cuándo se dispara."* → la tabla del punto 1.
- *"¿Qué es `e.target`?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Galería con descripciones — `ej1_galeria.html`
Tres "fotos" de pistas, todas visibles. Al pasar el ratón por encima de una aparece su descripción en **una zona separada**, compartida por las tres; al salir, desaparece. Un solo manejador para las tres, usando un atributo `data-descripcion`.

### Ejercicio 2 · Mensaje con límite — `ej2_limite.html`
Un `textarea` para dejar un mensaje al club, con un máximo de 120 caracteres. Debajo, *"87 caracteres restantes"*, que se actualiza **mientras escribes** (`input`) y se pone en rojo cuando quedan menos de 20. Con `Ctrl + Intro` se "envía": se muestra el mensaje y se vacía el campo.

### Ejercicio 3 · En papel
Entras en un campo, escribes `leo` (en minúsculas) y pulsas el tabulador para salir. ¿Cuántas veces se dispara cada evento: `focus`, `keydown`, `input`, `change`, `blur`?

---

## 🧪 Experimentos

1. Pon `mouseover` en un `div` con un `<span>` dentro y cuenta las veces que se dispara al pasar por el `span`. Cambia a `mouseenter`.
2. En el Tu turno 2, mantén pulsada una tecla. ¿Cuántos `keydown` salen? ¿Y `keyup`?
3. Cambia `function` por una flecha en un manejador que use `this`. ¿Qué sale ahora?

---

## ❓ Preguntas

1. ¿Qué diferencia hay entre `input` y `change`?
2. ¿Qué diferencia hay entre `focus` y `blur`?
3. ¿Qué contiene `e.target`?
4. ¿Qué diferencia hay entre `e.key` y `e.code`?
5. ¿Por qué el evento `submit` se pone en el `<form>` y no en el botón?

---

## ✅ Conclusiones

- Eventos de **ratón**, **teclado**, **foco**, **formulario** y **ventana**.
- El manejador recibe el objeto **`event`**: `type`, `target`, `key`, `clientX`…
- *Rollover*: `mouseover` + `mouseout`. Campo activo: `focus` + `blur`.
- Un mismo manejador sirve para muchos elementos gracias a `e.target`.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
const caja = document.getElementById("caja");
const salida1 = document.getElementById("salida1");
caja.addEventListener("mouseover", () => salida1.textContent = "Dentro");
caja.addEventListener("mouseout", () => salida1.textContent = "Fuera");
caja.addEventListener("mousemove", () => salida1.textContent = "Moviendo…");
caja.addEventListener("dblclick", () => salida1.textContent = "Doble clic");
```

**Tu turno 2**
```js
caja.addEventListener("mousemove", (e) => {
    salida1.textContent = "x: " + e.offsetX + " · y: " + e.offsetY;
});

const salida2 = document.getElementById("salida2");
document.addEventListener("keydown", (e) => {
    salida2.textContent = e.key === "Escape" ? "" : "Tecla: " + e.key + " · Código: " + e.code;
});
```

**Tu turno 3**
```js
document.querySelectorAll("#datos input").forEach(campo => {
    campo.addEventListener("focus", (e) => e.target.style.backgroundColor = "lightyellow");
    campo.addEventListener("blur", (e) => {
        e.target.style.backgroundColor = "";
        e.target.value = e.target.value.toUpperCase();
    });
});
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Cada foto tiene `data-descripcion="…"`. En un bucle, a cada una se le añaden `mouseover` (escribe `e.currentTarget.dataset.descripcion` en la zona común) y `mouseout` (la vacía). Ver `ej1_galeria.html`.

**Ejercicio 2.** `restantes = 120 - campo.value.length`. El atributo `maxlength="120"` impide escribir más. En `keydown`: `if (e.key === "Enter" && e.ctrlKey)`. Ver `ej2_limite.html`.

**Ejercicio 3.** `focus` 1 · `keydown` 4 (l, e, o y el tabulador) · `input` 3 · `change` 1 · `blur` 1.

**Preguntas.** 1) `input` salta con cada cambio; `change`, cuando se confirma el valor. 2) `focus`, al entrar en el campo; `blur`, al salir. 3) El elemento donde ocurrió el evento. 4) `key` es el carácter (`"a"`/`"A"`); `code`, la tecla física (`"KeyA"`). 5) Porque se puede enviar sin el botón (pulsando Intro) y es el formulario el que se envía.
