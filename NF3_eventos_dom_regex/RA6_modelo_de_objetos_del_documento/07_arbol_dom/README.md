# NF3 · RA6 · Parte 07 — El árbol DOM

El **DOM** (*Document Object Model*) es la representación del HTML que el navegador construye en memoria: un **árbol** en el que cada etiqueta, cada texto y cada comentario es un **nodo**, es decir, un objeto con propiedades y métodos que JavaScript puede leer y cambiar.

- **07-A:** Del HTML al árbol.
- **07-B:** Tipos de nodos y sus propiedades.
- **07-C:** Moverse por el árbol.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 07-A · Del HTML al árbol

## 1. El árbol

```html
<html>
  <head>
    <title>Club</title>
  </head>
  <body>
    <h1>Reservas</h1>
    <p>Hoy hay <b>3</b> pistas libres</p>
  </body>
</html>
```

```
document
└── html
    ├── head
    │   └── title
    │       └── "Club"
    └── body
        ├── h1
        │   └── "Reservas"
        └── p
            ├── "Hoy hay "
            ├── b
            │   └── "3"
            └── " pistas libres"
```

- `document` es la **raíz**: el punto de entrada a todo.
- Cada etiqueta es un nodo **elemento**; cada trozo de texto, un nodo **texto** que cuelga de su elemento.
- Las relaciones son de familia: `body` es el **padre** (*parent*) de `h1` y `p`; `h1` y `p` son **hermanos** (*siblings*); `b` es **hijo** (*child*) de `p`.

## 2. El DOM no es el HTML

El HTML es un archivo de texto; el DOM, un objeto vivo en memoria. Si JavaScript cambia el DOM, la página cambia al instante, pero el archivo `.html` sigue igual. En F12 → **Elementos** ves el DOM actual, no el archivo original.

> 📒
>
> - **DOM** = el HTML convertido en un **árbol de objetos** (nodos) que JavaScript puede manipular.
> - `document` es la raíz. Relaciones: padre, hijos, hermanos.
> - Cambiar el DOM cambia la página, no el archivo.

---

# 07-B · Tipos de nodos

## 3. Los tipos más importantes

| Tipo | `nodeType` | `nodeName` | `nodeValue` | Ejemplo |
|---|---|---|---|---|
| Elemento | `1` | El nombre de la etiqueta en **mayúsculas**: `"P"` | `null` | `<p>` |
| Texto | `3` | `"#text"` | El texto | `"Hoy hay "` |
| Comentario | `8` | `"#comment"` | El texto del comentario | `<!-- nota -->` |
| Documento | `9` | `"#document"` | `null` | `document` |

```html
<div id="contenedor">
    <p id="parrafo">Este es el texto original</p>
</div>
<script>
    const parrafo = document.getElementById("parrafo");
    const nodoTexto = parrafo.firstChild;          // el nodo texto que hay dentro del <p>

    console.log("Tipo de nodo:", nodoTexto.nodeType);     // Tipo de nodo: 3
    console.log("Nombre del nodo:", nodoTexto.nodeName);  // Nombre del nodo: #text

    nodoTexto.nodeValue = "¡Texto modificado con éxito!";
    console.log("Nuevo contenido del párrafo:", parrafo.textContent);
    // Nuevo contenido del párrafo: ¡Texto modificado con éxito!
</script>
```

## 4. Propiedades de un elemento

| Propiedad | Qué da | Ejemplo con `<div id="cabecera" class="principal">` |
|---|---|---|
| `tagName` | El nombre de la etiqueta, en **mayúsculas** | `"DIV"` |
| `id` | Su identificador | `"cabecera"` |
| `className` | Sus clases, en un texto | `"principal"` |
| `classList` | Sus clases, en una lista (lección 09) | `["principal"]` |

¿Por qué `tagName` va en mayúsculas? Por herencia de HTML: en los documentos HTML el DOM devuelve los nombres de etiqueta en mayúsculas, se escribieran como se escribieran. Para comparar: `elemento.tagName === "DIV"` o `elemento.tagName.toLowerCase() === "div"`.

| | `id` | `className` |
|---|---|---|
| Para qué | Identificar **un** elemento concreto | Agrupar elementos para darles estilo o tratarlos juntos |
| ¿Único? | **Sí**: no puede repetirse en el documento | No: muchos elementos pueden compartir clase, y uno puede tener varias |
| Se busca con | `getElementById("…")`, `#…` | `getElementsByClassName("…")`, `.…` |

> ✍️ **Tu turno 1** — En `practica.html` hay un `<ul id="lista">` con tres `<li>` y un comentario. Muestra en la consola el `nodeType`, el `nodeName` y el `nodeValue` de cada uno de sus `childNodes`. ¿Cuántos nodos hay? ¿Por qué más de tres?

---

# 07-C · Moverse por el árbol

## 5. `childNodes` frente a `children`

Los saltos de línea y espacios entre etiquetas **también son nodos de texto**. Por eso hay dos versiones de casi todo:

```html
<ul id="lista">
    <li>Eva</li>
    <li>Leo</li>
</ul>
```

```js
const lista = document.getElementById("lista");
console.log(lista.childNodes.length);   // 5 → texto, li, texto, li, texto
console.log(lista.children.length);     // 2 → solo los elementos
```

| Todos los nodos (también texto) | Solo elementos | Qué da |
|---|---|---|
| `parentNode` | `parentElement` | El padre |
| `childNodes` | `children` | Los hijos |
| `firstChild` | `firstElementChild` | El primer hijo |
| `lastChild` | `lastElementChild` | El último hijo |
| `nextSibling` | `nextElementSibling` | El hermano siguiente |
| `previousSibling` | `previousElementSibling` | El hermano anterior |

Casi siempre interesa la columna de **elementos**.

```js
const eva = lista.firstElementChild;
console.log(eva.textContent);                       // Eva
console.log(eva.nextElementSibling.textContent);    // Leo
console.log(eva.parentElement.id);                  // lista
console.log(lista.children[1].textContent);         // Leo
```

## 6. Recorrer todo un árbol

Como cada nodo tiene hijos, que tienen hijos… una función que se llama a sí misma (**recursiva**) puede recorrer el árbol entero:

```js
function recorrer(nodo, nivel = 0) {
    console.log(" ".repeat(nivel * 2) + nodo.tagName);
    for (const hijo of nodo.children) {
        recorrer(hijo, nivel + 1);
    }
}
recorrer(document.body);
```

> 📒
>
> - Tipos: elemento (`1`), texto (`3`), comentario (`8`), documento (`9`).
> - `tagName` y `nodeName` de un elemento van en **mayúsculas**.
> - `childNodes` incluye los textos (también los saltos de línea); `children`, solo elementos.

> ✍️ **Tu turno 2** — En el hueco 2, partiendo **solo** de `document.getElementById("leo")`, y moviéndote por el árbol: muestra el texto del `<li>` anterior, el del siguiente, el `id` de la lista y el `tagName` del elemento que contiene la lista.

> ✍️ **Tu turno 3** — Cambia el texto del primer `<li>` usando su **nodo de texto** (`firstChild.nodeValue`), y después añade al final del segundo la palabra *" (capitán)"* usando el mismo método.

---

## 🎯 Preguntas típicas

- *"¿Qué tipo de nodo representa la variable `nodoTexto` y cuál es el resultado en la consola?"* → nodo de texto: `3`, `#text`, y el texto nuevo.
- *"¿Qué valor se imprime para `nombreEtiqueta` (`tagName`) y por qué siempre va en mayúsculas?"*
- *"¿Qué diferencia hay entre `id` y `className`? ¿Cuál debe ser único?"*
- *"¿Qué es el DOM?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Explorador del árbol — `ej1_explorador.html`
Un botón dibuja en un `<pre>` el árbol de elementos de una zona de la página, con sangría según el nivel, el `tagName` en minúsculas, el `id` y las clases si los tiene, y cuántos hijos tiene cada uno. Usa una función recursiva.

### Ejercicio 2 · Navegar por la clasificación — `ej2_clasificacion.html`
Una tabla con la clasificación de una liga. Al hacer clic en una fila, se resalta y debajo se muestra: el equipo pulsado, el que va justo por delante y el que va justo por detrás (o *"ninguno"*), usando `previousElementSibling` y `nextElementSibling`.

### Ejercicio 3 · En papel
```html
<div id="caja"><h2>Pistas</h2><!-- libres --><p class="info activa">Quedan <b>2</b></p></div>
```
¿Qué devuelve cada línea?
```js
const caja = document.getElementById("caja");
caja.childNodes.length
caja.children.length
caja.childNodes[1].nodeType
caja.lastElementChild.className
caja.lastElementChild.firstChild.nodeValue
caja.querySelector("b").parentElement.tagName
```

---

## 🧪 Experimentos

1. En el Tu turno 1, quita los saltos de línea del HTML (todo el `<ul>` en una línea). ¿Cuántos `childNodes` hay ahora?
2. Escribe `document.getElementById("lista").firstChild.nodeValue` con el HTML sangrado. ¿Qué sale? (Un salto de línea y espacios.)
3. En F12 → Elementos, selecciona un nodo y escribe `$0` en la consola: es ese elemento del DOM.

---

## ❓ Preguntas

1. ¿Qué es el DOM y qué relación tiene con el archivo HTML?
2. Cita cuatro tipos de nodo con su `nodeType`.
3. ¿Por qué `childNodes.length` suele ser mayor que `children.length`?
4. ¿Qué diferencia hay entre `firstChild` y `firstElementChild`?
5. ¿Qué devuelve `nodeValue` en un nodo elemento?

---

## ✅ Conclusiones

- El DOM es un **árbol de nodos** con `document` como raíz.
- Cada nodo tiene `nodeType`, `nodeName` y `nodeValue`; los elementos, además, `tagName`, `id` y `className`.
- Para moverse: `parentElement`, `children`, `firstElementChild`, `nextElementSibling`… (sin "Element", incluyen los textos).

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
const lista = document.getElementById("lista");
lista.childNodes.forEach(nodo => console.log(nodo.nodeType, nodo.nodeName, nodo.nodeValue));
// 9 nodos: 3 <li> (tipo 1), 1 comentario (tipo 8) y 5 textos (tipo 3) que son los saltos de línea y espacios
```

**Tu turno 2**
```js
const leo = document.getElementById("leo");
console.log(leo.previousElementSibling.textContent);
console.log(leo.nextElementSibling.textContent);
console.log(leo.parentElement.id);
console.log(leo.parentElement.parentElement.tagName);
```

**Tu turno 3**
```js
const primero = document.getElementById("lista").firstElementChild;
primero.firstChild.nodeValue = "Eva Ruiz";
const segundo = primero.nextElementSibling;
segundo.firstChild.nodeValue += " (capitán)";
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** `dibujar(nodo, nivel)` añade una línea con `"  ".repeat(nivel)`, el nombre y los datos, y se llama a sí misma con cada uno de `nodo.children`. Ver `ej1_explorador.html`.

**Ejercicio 2.** Un manejador en el `<tbody>` (delegación) con `e.target.closest("tr")`; el anterior es `fila.previousElementSibling` y puede ser `null`. Ver `ej2_clasificacion.html`.

**Ejercicio 3.** `3` (h2, comentario, p) · `2` · `8` · `"info activa"` · `"Quedan "` · `"P"`.

**Preguntas.** 1) La representación del HTML en memoria, como árbol de objetos; cambiarlo cambia la página, no el archivo. 2) Elemento 1, texto 3, comentario 8, documento 9. 3) Porque `childNodes` cuenta también los nodos de texto, incluidos los saltos de línea entre etiquetas. 4) `firstChild` puede ser un nodo de texto; `firstElementChild` siempre es un elemento. 5) `null`.
