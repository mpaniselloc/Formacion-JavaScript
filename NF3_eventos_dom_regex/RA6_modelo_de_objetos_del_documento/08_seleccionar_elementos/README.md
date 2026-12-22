# NF3 · RA6 · Parte 08 — Seleccionar elementos

Antes de cambiar un elemento hay que **encontrarlo**. El DOM ofrece varios métodos de búsqueda: por `id`, por clase, por etiqueta o con cualquier **selector CSS**. Algunos devuelven un solo elemento y otros una **colección**.

- **08-A:** Los métodos `getElement…`.
- **08-B:** `querySelector` y `querySelectorAll`.
- **08-C:** Colecciones: vivas, estáticas y las del propio `document`.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 08-A · Los métodos `getElement…`

## 1. Tabla de métodos

| Método | Busca por | Devuelve | Si no hay ninguno |
|---|---|---|---|
| `document.getElementById("id")` | `id` | **Un** elemento | `null` |
| `document.getElementsByClassName("clase")` | Clase | `HTMLCollection` (viva) | Colección vacía |
| `document.getElementsByTagName("p")` | Etiqueta | `HTMLCollection` (viva) | Colección vacía |
| `document.getElementsByName("nivel")` | Atributo `name` | `NodeList` (viva) | Colección vacía |

```html
<p class="pista">Central</p>
<p class="pista libre">Norte</p>
<p class="pista">Sur</p>
<script>
    const pistas = document.getElementsByClassName("pista");
    console.log(pistas.length);            // 3
    console.log(pistas[1].textContent);    // Norte

    for (let i = 0; i < pistas.length; i++) {
        pistas[i].style.color = "navy";
    }
</script>
```

Fíjate: `getElementById` va en **singular** (Element) y los demás en **plural** (Elements). Un `id` no lleva `#` aquí: `getElementById("titulo")`.

Estos métodos también funcionan sobre un elemento, para buscar **solo dentro** de él:

```js
const menu = document.getElementById("menu");
const enlacesDelMenu = menu.getElementsByTagName("a");
```

---

# 08-B · `querySelector` y `querySelectorAll`

## 2. Cualquier selector CSS

| Método | Devuelve |
|---|---|
| `querySelector(selector)` | El **primer** elemento que cumple el selector, o `null` |
| `querySelectorAll(selector)` | **Todos**, en una `NodeList` (estática) |

```js
document.querySelector("#titulo");                  // por id (con #)
document.querySelector(".pista");                   // el PRIMERO con clase pista
document.querySelectorAll(".pista");                // todos
document.querySelectorAll("ul li");                 // los li dentro de un ul
document.querySelector("input[name='nivel']");      // por atributo
document.querySelectorAll(".pista.libre");          // con las dos clases
document.querySelector("#lista > li:first-child");  // el primer li hijo directo de #lista
document.querySelectorAll("input:checked");         // los marcados
```

| Selector | Significado |
|---|---|
| `#id` · `.clase` · `etiqueta` | Por id, clase o etiqueta |
| `a b` | `b` en cualquier nivel dentro de `a` |
| `a > b` | `b` hijo **directo** de `a` |
| `.a.b` | Con las dos clases a la vez |
| `[atributo]`, `[atributo="valor"]` | Por atributo |
| `:first-child`, `:last-child`, `:nth-child(2)` | Por posición |
| `:checked`, `:disabled` | Por estado |

## 3. Recorrer una `NodeList`

`querySelectorAll` devuelve una `NodeList`, que tiene **`forEach`**:

```js
document.querySelectorAll(".pista").forEach(p => {
    p.style.fontWeight = "bold";
});
```

Una `HTMLCollection` (la de `getElementsByClassName`) **no** tiene `forEach`: se recorre con `for`, `for…of` o convirtiéndola en array con `Array.from(coleccion)` o `[...coleccion]`.

| | `getElementById` | `getElementsBy…` | `querySelector` | `querySelectorAll` |
|---|---|---|---|---|
| Resultado | Un elemento | `HTMLCollection` | Un elemento | `NodeList` |
| Selector | Solo un id | Una clase, etiqueta o name | Cualquier CSS | Cualquier CSS |
| `forEach` | — | No | — | **Sí** |
| ¿Se actualiza sola? | — | **Sí (viva)** | — | No (estática) |

> ✍️ **Tu turno 1** — En `practica.html` hay una lista de pistas con clases. Con `querySelector` / `querySelectorAll`:
> 1. Muestra el texto de la primera pista con la clase `libre`.
> 2. Pon en verde todas las pistas `libre` y en rojo las `ocupada`.
> 3. Muestra cuántas pistas cubiertas libres hay (clases `cubierta` y `libre` a la vez).

---

# 08-C · Colecciones

## 4. Viva o estática

Una colección **viva** se actualiza sola si cambia el DOM; una **estática** es una foto del momento en que se pidió.

```js
const vivas = document.getElementsByClassName("pista");     // viva
const fotos = document.querySelectorAll(".pista");          // estática
console.log(vivas.length, fotos.length);                    // 3 3

const nueva = document.createElement("p");
nueva.className = "pista";
document.body.appendChild(nueva);

console.log(vivas.length, fotos.length);                    // 4 3
```

**Trampa:** si recorres una colección viva y vas quitando la clase por la que se buscó, los elementos **desaparecen de la colección mientras la recorres** y te saltas la mitad. Con `querySelectorAll` no pasa.

## 5. Las colecciones del propio `document`

| Colección | Contiene |
|---|---|
| `document.forms` | Los formularios |
| `document.images` | Las imágenes |
| `document.links` | Los enlaces con `href` |
| `document.anchors` | Las anclas con `name` (obsoleta) |
| `document.body`, `document.head`, `document.documentElement` | El `body`, el `head` y el `html` |
| `document.title` | El título de la página (se puede cambiar) |

```js
console.log(document.forms.length);
document.forms[0].elements["nombre"].value = "Eva";
document.title = "3 pistas libres";
for (const img of document.images) img.alt ||= "Imagen del club";
```

> 📒
>
> - `getElementById` → uno (o `null`). `querySelector` → el primero (o `null`).
> - `getElementsByClassName` / `TagName` → `HTMLCollection` **viva**, sin `forEach`.
> - `querySelectorAll` → `NodeList` **estática**, con `forEach`.
> - Si sale `Cannot read properties of null`, el selector no encontró nada.

> ✍️ **Tu turno 2** — En el hueco 2 hay tres títulos `<h3 class="capitulo">`. Al pulsar *Formato capítulos*, recórrelos con `getElementsByClassName` y dales color, tamaño y fondo. Después muestra en `#salida2` cuántas imágenes y cuántos enlaces tiene la página (`document.images`, `document.links`).

> ✍️ **Tu turno 3** — Comprueba la diferencia entre colección viva y estática: guarda las pistas con los dos métodos, añade una pista nueva y muestra las dos longitudes.

---

## 🎯 Preguntas típicas

- *"Explica los métodos para acceder a los elementos del DOM con un ejemplo de cada uno."*
- *"¿Qué diferencia hay entre `querySelector` y `querySelectorAll`?"*
- *"¿Qué devuelve `getElementsByClassName`? ¿Se puede usar `forEach`?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Buscador de normas — `ej1_buscador.html`
Una lista de normas del club en párrafos. Un campo de búsqueda resalta (`<mark>`) los párrafos que contienen la palabra escrita, sin distinguir mayúsculas, oculta los demás y muestra *"3 normas encontradas"*. Si el campo está vacío, se ve todo.

### Ejercicio 2 · Índice automático — `ej2_indice.html`
Una página con varios `<h2>`. Al cargar, se genera arriba un índice: un enlace por cada `<h2>` que lleve a él. Si un `<h2>` no tiene `id`, se le asigna uno (`seccion-1`, `seccion-2`…).

### Ejercicio 3 · En papel
```html
<ul id="menu"><li class="op">Inicio</li><li class="op activa">Pistas</li><li class="op">Contacto</li></ul>
```
¿Qué devuelve cada línea?
```js
document.querySelector(".op").textContent
document.querySelectorAll(".op").length
document.querySelector(".activa").previousElementSibling.textContent
document.getElementsByClassName("op")[2].textContent
document.querySelector("#menu li:last-child").className
document.querySelector(".inexistente")
```

---

## 🧪 Experimentos

1. Escribe `document.getElementById("#titulo")` (con `#`). ¿Qué devuelve?
2. Prueba `document.getElementsByClassName("pista").forEach(…)`. Lee el error.
3. Recorre `getElementsByClassName("libre")` quitando a cada una la clase `libre`. ¿Cuántas se quedan sin tocar?

---

## ❓ Preguntas

1. ¿Qué devuelve `getElementById` si no encuentra el elemento?
2. ¿Qué diferencia hay entre una colección viva y una estática?
3. ¿Qué selector usarías para el primer `li` hijo directo de `#lista`?
4. ¿Cómo recorres una `HTMLCollection` si no tiene `forEach`?
5. Cita tres colecciones del objeto `document`.

---

## ✅ Conclusiones

- Para uno: `getElementById` o `querySelector`. Para muchos: `querySelectorAll` (o `getElementsBy…`).
- `querySelector` admite cualquier selector CSS.
- Colecciones vivas (`getElementsBy…`) frente a estáticas (`querySelectorAll`).

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
console.log(document.querySelector(".libre").textContent);
document.querySelectorAll(".libre").forEach(p => p.style.color = "green");
document.querySelectorAll(".ocupada").forEach(p => p.style.color = "red");
console.log(document.querySelectorAll(".cubierta.libre").length);
```

**Tu turno 2**
```js
document.getElementById("formato").addEventListener("click", () => {
    const capitulos = document.getElementsByClassName("capitulo");
    for (let i = 0; i < capitulos.length; i++) {
        capitulos[i].style.color = "darkred";
        capitulos[i].style.fontSize = "1.4rem";
        capitulos[i].style.backgroundColor = "pink";
    }
    document.getElementById("salida2").textContent =
        document.images.length + " imágenes · " + document.links.length + " enlaces";
});
```

**Tu turno 3**
```js
const vivas = document.getElementsByClassName("pista");
const fotos = document.querySelectorAll(".pista");
const nueva = document.createElement("li");
nueva.className = "pista";
nueva.textContent = "Pista 5";
document.getElementById("pistas").appendChild(nueva);
console.log(vivas.length, fotos.length);   // una más en la viva
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Con `input` en el campo, se recorren los párrafos con `querySelectorAll`. Para cada uno: `includes` en minúsculas; si contiene la palabra, se muestra y se resalta con `replace` y una `RegExp` construida con la palabra y el flag `gi`; si no, `style.display = "none"`. Ver `ej1_buscador.html`.

**Ejercicio 2.** `document.querySelectorAll("h2").forEach((h, i) => …)`: si `!h.id`, `h.id = "seccion-" + (i + 1)`, y se añade `<li><a href="#${h.id}">${h.textContent}</a></li>`. Ver `ej2_indice.html`.

**Ejercicio 3.** `"Inicio"` · `3` · `"Inicio"` · `"Contacto"` · `"op"` · `null`.

**Preguntas.** 1) `null`. 2) La viva se actualiza sola al cambiar el DOM; la estática es una foto del momento. 3) `#lista > li:first-child`. 4) Con `for`, `for…of` o convirtiéndola: `Array.from(c)` / `[...c]`. 5) `forms`, `images`, `links` (y `anchors`, `body`…).
