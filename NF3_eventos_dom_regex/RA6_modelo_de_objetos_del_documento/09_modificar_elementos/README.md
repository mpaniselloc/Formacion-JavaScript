# NF3 · RA6 · Parte 09 — Modificar elementos

Una vez encontrado un elemento, puedes cambiarlo todo: su **contenido**, sus **atributos**, su **estilo** y sus **clases**. Cada cambio se ve al instante en la página.

- **09-A:** El contenido: `textContent`, `innerHTML`, `innerText`.
- **09-B:** Los atributos.
- **09-C:** Estilos y clases.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 09-A · El contenido

## 1. Tres propiedades para el contenido

```html
<p id="aviso">Pista <b>3</b> libre</p>
```

| Propiedad | Lee | Al escribir |
|---|---|---|
| `textContent` | Solo el texto: `"Pista 3 libre"` | Lo pone como **texto plano**: las etiquetas se ven tal cual |
| `innerHTML` | El HTML: `"Pista <b>3</b> libre"` | **Interpreta** las etiquetas |
| `innerText` | El texto **visible** (respeta CSS: no incluye lo oculto) | Como texto plano |

```js
const aviso = document.getElementById("aviso");

aviso.textContent = "Pista <b>4</b> libre";   // se ve: Pista <b>4</b> libre
aviso.innerHTML = "Pista <b>4</b> libre";     // se ve: Pista 4 libre (el 4 en negrita)
```

## 2. ¿Cuál usar?

| Para… | Usa |
|---|---|
| Poner o leer **solo texto** | **`textContent`**: más rápido y seguro |
| Poner HTML que escribes **tú** | `innerHTML` |
| Poner algo que ha escrito **el usuario** | `textContent` (nunca `innerHTML`) |

**El peligro de `innerHTML`:** si metes en `innerHTML` lo que escribe un usuario y escribe `<img src=x onerror="alert('hackeado')">`, el navegador **ejecuta** ese código. Se llama ataque **XSS**. Con `textContent` solo se vería como texto.

`innerHTML += "…"` vuelve a construir **todo** el contenido del elemento: los manejadores de eventos que tuvieran sus hijos se pierden. Para añadir elementos es mejor `createElement` (lección 10).

> ✍️ **Tu turno 1** — En `practica.html`, el campo `#comentario` y dos botones: uno muestra lo escrito en `#salida1` con `textContent` y otro con `innerHTML`. Escribe `Hola <b>Eva</b>` y prueba los dos. Después prueba con `<img src=x onerror="alert(1)">`.

---

# 09-B · Los atributos

## 3. Leer y cambiar atributos

| Método | Qué hace |
|---|---|
| `getAttribute("nombre")` | Lee el valor (o `null`) |
| `setAttribute("nombre", "valor")` | Lo crea o lo cambia |
| `removeAttribute("nombre")` | Lo quita |
| `hasAttribute("nombre")` | `true` / `false` |

```js
const foto = document.getElementById("foto");
foto.setAttribute("src", "img/pista2.jpg");
foto.setAttribute("alt", "Pista 2");
console.log(foto.getAttribute("alt"));     // Pista 2

const boton = document.getElementById("reservar");
boton.setAttribute("disabled", "");        // desactivado
boton.removeAttribute("disabled");         // activado otra vez
```

## 4. Atajo: muchos atributos son propiedades

```js
foto.src = "img/pista2.jpg";
enlace.href = "https://developer.mozilla.org";
boton.disabled = true;                     // booleano: true / false
campo.value = "Eva";
casilla.checked = true;
lista.id = "socios";
```

**Diferencia en los formularios:** `campo.value` es lo que hay escrito **ahora**; `campo.getAttribute("value")`, el valor **inicial** que venía en el HTML.

## 5. Datos propios: atributos `data-*` y `dataset`

Para guardar información en un elemento, se inventa un atributo que empiece por `data-`. Desde JavaScript se lee en **`dataset`**, con el nombre en *camelCase*:

```html
<button id="b" data-id="7" data-precio-hora="14">Reservar</button>
```
```js
const b = document.getElementById("b");
console.log(b.dataset.id);              // "7"  (siempre texto)
console.log(b.dataset.precioHora);      // "14" → data-precio-hora pasa a precioHora
b.dataset.estado = "pendiente";         // crea data-estado="pendiente"
```

> ✍️ **Tu turno 2** — En el hueco 2 hay una `<img id="pista">`, un botón `#cambiar` y un botón `#reservar` con `data-pista="1"`. Haz que `#cambiar` alterne la imagen entre `pista1.svg` y `pista2.svg` (cambiando también el `alt` y el `data-pista` del botón de reservar), y que `#reservar` muestre *"Reservada la pista 2"* (leyendo `dataset`) y se desactive.

---

# 09-C · Estilos y clases

## 6. `style`: CSS en línea

```js
const titulo = document.getElementById("titulo");
titulo.style.color = "white";
titulo.style.backgroundColor = "navy";   // background-color → backgroundColor (camelCase)
titulo.style.fontSize = "2rem";          // con unidad
titulo.style.display = "none";           // ocultar
titulo.style.display = "";               // volver al valor de la hoja de estilos
```

`elemento.style` solo lee los estilos **en línea**. Para saber el estilo que tiene **de verdad** (sumando las hojas CSS): `getComputedStyle(elemento).color`.

## 7. `classList`: mejor con clases

Cambiar estilos uno a uno mezcla diseño y código. Lo habitual es definir **clases en el CSS** y añadirlas o quitarlas:

```css
.oscuro { background: #111; color: #eee; }
.oculto { display: none; }
```

| Método | Qué hace |
|---|---|
| `classList.add("a", "b")` | Añade una o varias |
| `classList.remove("a")` | Quita |
| `classList.toggle("a")` | La pone si no está y la quita si está. Devuelve `true` si la deja puesta |
| `classList.toggle("a", condicion)` | La pone si la condición es `true`, la quita si es `false` |
| `classList.contains("a")` | `true` / `false` |
| `classList.replace("a", "b")` | Cambia una por otra |

```js
document.body.classList.toggle("oscuro");          // modo oscuro sí / no
aviso.classList.add("oculto");
console.log(aviso.classList.contains("oculto"));   // true
```

`className` es la versión antigua: un texto con todas las clases. `elemento.className = "oscuro"` **sustituye** todas las que hubiera; `classList.add` las respeta.

> 📒
>
> - Texto: `textContent`. HTML de confianza: `innerHTML`. Lo del usuario, **nunca** a `innerHTML`.
> - Atributos: `getAttribute` / `setAttribute` / `removeAttribute`, o la propiedad directa (`src`, `href`, `disabled`).
> - Datos propios: `data-*` → `dataset`.
> - Estilos: mejor **`classList`** que `style`.

> ✍️ **Tu turno 3** — En el hueco 3: un botón `#tema` que active y desactive el modo oscuro (clase `oscuro` en el `body`) y cambie su propio texto entre *"Modo oscuro"* y *"Modo claro"* usando lo que devuelve `toggle`.

---

## 🎯 Preguntas típicas

- *"¿Qué diferencia hay entre `textContent` e `innerHTML`? ¿Cuál es preferible para modificar solo texto?"* → `textContent`.
- *"Explica `setAttribute`, `getAttribute` y `removeAttribute` con un ejemplo."*
- *"¿Qué diferencia hay entre `style` y `classList`?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Carrusel de pistas — `ej1_carrusel.html`
Solo se ve una "foto" a la vez, con botones **Anterior** y **Siguiente** (circulares) y un contador *"2 / 4"*. Los datos (título, color, descripción) están en un array; se cambian el texto, el fondo (`style`) y un `data-indice`. Las flechas del teclado también funcionan.

### Ejercicio 2 · Panel de preferencias — `ej2_preferencias.html`
Tres casillas: *modo oscuro*, *letra grande* y *alto contraste*, que activan clases en el `body` con `classList.toggle(clase, casilla.checked)`. Las preferencias se guardan en `localStorage` y se aplican al volver a abrir la página.

### Ejercicio 3 · En papel
```html
<p id="p" class="aviso" data-pista="3">Pista <i>3</i></p>
```
¿Qué devuelve cada línea, en este orden?
```js
const p = document.getElementById("p");
p.textContent
p.innerHTML
p.dataset.pista + 1
p.classList.toggle("aviso")
p.className
p.getAttribute("data-pista")
```

---

## 🧪 Experimentos

1. Pon `display: none` a un elemento y compara su `textContent` con su `innerText`.
2. Haz `elemento.className = "nueva"` en un elemento con dos clases. ¿Qué queda?
3. Lee `campo.value` y `campo.getAttribute("value")` después de escribir en un campo que tenía `value="Eva"`.

---

## ❓ Preguntas

1. ¿Qué es un ataque XSS y cómo se evita al mostrar lo que escribe el usuario?
2. ¿Qué diferencia hay entre `campo.value` y `campo.getAttribute("value")`?
3. ¿Cómo se lee desde JavaScript el atributo `data-precio-hora`?
4. ¿Qué devuelve `classList.toggle`?
5. ¿Por qué es mejor usar clases que cambiar `style` propiedad a propiedad?

---

## ✅ Conclusiones

- Contenido: `textContent` (texto) e `innerHTML` (HTML de confianza).
- Atributos: métodos `…Attribute` o propiedades; datos propios con `dataset`.
- Aspecto: `classList` (`add`, `remove`, `toggle`, `contains`) mejor que `style`.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
const comentario = document.getElementById("comentario");
const salida1 = document.getElementById("salida1");
document.getElementById("comoTexto").addEventListener("click", () => salida1.textContent = comentario.value);
document.getElementById("comoHtml").addEventListener("click", () => salida1.innerHTML = comentario.value);
```

**Tu turno 2**
```js
const foto = document.getElementById("pista");
const reservar = document.getElementById("reservar");
document.getElementById("cambiar").addEventListener("click", () => {
    const n = reservar.dataset.pista === "1" ? "2" : "1";
    foto.src = "pista" + n + ".svg";
    foto.alt = "Pista " + n;
    reservar.dataset.pista = n;
});
reservar.addEventListener("click", () => {
    document.getElementById("salida2").textContent = "Reservada la pista " + reservar.dataset.pista;
    reservar.disabled = true;
});
```

**Tu turno 3**
```js
const tema = document.getElementById("tema");
tema.addEventListener("click", () => {
    const oscuro = document.body.classList.toggle("oscuro");
    tema.textContent = oscuro ? "Modo claro" : "Modo oscuro";
});
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Un índice y `mostrar()`, que pinta la posición actual. Siguiente: `(indice + 1) % total`; anterior: `(indice - 1 + total) % total`. Ver `ej1_carrusel.html`.

**Ejercicio 2.** Un manejador `change` en el formulario (delegación) que aplica `toggle(casilla.name, casilla.checked)` y guarda un objeto con las tres en `localStorage`. Al cargar, se lee y se marcan las casillas. Ver `ej2_preferencias.html`.

**Ejercicio 3.** `"Pista 3"` · `"Pista <i>3</i>"` · `"31"` (texto + número) · `false` (la tenía y la quita) · `""` · `"3"`.

**Preguntas.** 1) Inyectar código en la página a través de lo que escribe el usuario; se evita mostrándolo con `textContent`. 2) `value` es lo escrito ahora; el atributo, el valor inicial del HTML. 3) `elemento.dataset.precioHora`. 4) `true` si la clase queda puesta y `false` si queda quitada. 5) Separa el diseño (CSS) del comportamiento (JS) y se cambian muchos estilos de una vez.
