# Repaso · RA6 · El modelo de objetos del documento (DOM)

Preguntas de **teoría** y de **código** de este RA, con las **soluciones al final**.

**Cómo usarlo:** contesta en papel y sin mirar, y después corrige con las **soluciones del final**. Las preguntas de código puedes comprobarlas en [`NF3_scripts.html`](../../scripts/NF3_scripts.html) (F12 → Consola). Cuando las domines, sigue con [**más preguntas de este RA**](../../mas_preguntas/NF3/RA6_mas_preguntas.md).

---

## RA6 · El DOM

**6.1** Explica qué es el DOM, qué es un nodo y qué tipos de nodos hay (con su `nodeType`).

**6.2** ¿Qué tipo de nodo representa `nodoTexto` y qué se imprime? Explica `nodeType`, `nodeName` y `nodeValue`.
```html
<div id="contenedor"><p id="parrafo">Este es el texto original</p></div>
<script>
    const parrafo = document.getElementById("parrafo");
    const nodoTexto = parrafo.firstChild;
    console.log("Tipo de nodo:", nodoTexto.nodeType);
    console.log("Nombre del nodo:", nodoTexto.nodeName);
    nodoTexto.nodeValue = "¡Texto modificado con éxito!";
    console.log("Nuevo contenido del párrafo:", parrafo.textContent);
</script>
```

**6.3** ¿Qué valores se imprimen? ¿Por qué `tagName` va siempre en mayúsculas? ¿Qué diferencia hay entre `id` y `className`, y cuál debe ser único?
```html
<div id="cabecera" class="principal destacado">Bienvenido</div>
<script>
    const elemento = document.getElementById("cabecera");
    console.log("Etiqueta:", elemento.tagName);
    console.log("ID:", elemento.id);
    console.log("Clases:", elemento.className);
</script>
```

**6.4** ¿Qué diferencia hay entre `childNodes` y `children`, entre `firstChild` y `firstElementChild` y entre `parentNode` y `parentElement`? ¿Por qué `childNodes.length` suele ser mayor de lo esperado?

**6.5** Explica los métodos para acceder a los elementos del DOM (`getElementById`, `getElementsByClassName`, `getElementsByTagName`, `querySelector` y `querySelectorAll`) con un ejemplo de cada uno. ¿Cuáles devuelven una colección viva?

**6.6** ¿Qué diferencia hay entre `textContent` e `innerHTML`? ¿Cuál es preferible para cambiar solo el texto y por qué?

**6.7** Explica `getAttribute`, `setAttribute`, `removeAttribute`, `dataset` y `classList` (`add`, `remove`, `toggle`, `contains`) con un ejemplo de cada uno.

## RA6 · Crear y eliminar nodos

**6.8** ¿Qué método se usa para añadir el elemento al final del `div` y cuál es el contenido final? Explica la diferencia entre `appendChild()` e `insertBefore()`.
```html
<div id="lista">Elemento existente.</div>
<script>
    const lista = document.getElementById("lista");
    const nuevoElemento = document.createElement("span");
    nuevoElemento.textContent = " Nuevo elemento añadido.";
    lista.appendChild(nuevoElemento);
    console.log("Contenido del DIV:", lista.innerHTML);
</script>
```

**6.9** ¿Qué método elimina el párrafo y cuál es el contenido final? ¿Qué diferencia hay entre `removeChild()` y `remove()`?
```html
<div id="contenedor"><h1>Título</h1><p id="remover">Párrafo a eliminar.</p></div>
<script>
    const contenedor = document.getElementById("contenedor");
    const parrafo = document.getElementById("remover");
    contenedor.removeChild(parrafo);
    console.log("Contenido final:", contenedor.innerHTML);
</script>
```

**6.10** ¿Qué método reemplaza el segundo elemento y cómo queda la lista? ¿Qué diferencia hay entre `replaceChild()` y hacer `removeChild()` + `appendChild()`?
```html
<ul id="lista"><li>Item 1</li><li>Item Antiguo 2</li><li>Item 3</li></ul>
<script>
    const lista = document.getElementById("lista");
    const itemNuevo = document.createElement("li");
    itemNuevo.textContent = "Item Nuevo";
    lista.replaceChild(itemNuevo, lista.children[1]);
    console.log(lista.innerHTML);
</script>
```

**6.11** ¿Cómo queda la lista después de cada paso?
```html
<ul id="l"><li>A</li><li>B</li><li>C</li></ul>
<script>
    const l = document.getElementById("l");
    const d = document.createElement("li");
    d.textContent = "D";
    l.prepend(d);                              // 1
    l.appendChild(l.children[1]);              // 2
    l.insertBefore(l.lastElementChild, l.firstElementChild);   // 3
    l.children[2].remove();                    // 4
</script>
```

**6.12** Escribe el código de un botón que añada a `#socios` un `<li>` con el texto del campo `#nombre` y un botón **×** que borre ese `<li>`. Usa `createElement`, no `innerHTML`.

**6.13** En una aplicación MVC con DOM y eventos, ¿qué hace cada capa? ¿Por qué el controlador pasa funciones flecha a la vista? ¿Qué diferencia hay entre **ocultar** un elemento de la lista y **eliminarlo**?

---

# ✅ Soluciones

## RA6 · El DOM

**6.1** El **DOM** es la representación del documento HTML en memoria como un **árbol de objetos** que JavaScript puede leer y modificar; cambiarlo cambia la página al instante. Cada pieza del árbol es un **nodo**: elemento (`1`), texto (`3`), comentario (`8`) y documento (`9`), entre otros.

**6.2** Es un nodo de **texto**. Se imprime `Tipo de nodo: 3`, `Nombre del nodo: #text` y `Nuevo contenido del párrafo: ¡Texto modificado con éxito!`. `nodeType` es el número del tipo, `nodeName` el nombre (la etiqueta en mayúsculas para los elementos, `#text` para los textos) y `nodeValue` el contenido de un nodo de texto o comentario (`null` en los elementos).

**6.3** `Etiqueta: DIV`, `ID: cabecera`, `Clases: principal destacado`. En los documentos HTML, el DOM devuelve los nombres de etiqueta en mayúsculas por compatibilidad histórica, se escriban como se escriban. El `id` identifica **un único** elemento y no se puede repetir; `className` contiene una o varias clases, que comparten muchos elementos para darles estilo o tratarlos juntos.

**6.4** La primera versión de cada pareja incluye **todos** los nodos (también los de texto y comentarios); la segunda, **solo elementos**. Los saltos de línea y espacios entre etiquetas son nodos de texto, y por eso `childNodes` cuenta más de lo esperado.

**6.5**

| Método | Ejemplo | Devuelve |
|---|---|---|
| `getElementById` | `document.getElementById("menu")` | Un elemento o `null` |
| `getElementsByClassName` | `document.getElementsByClassName("pista")` | `HTMLCollection` **viva** |
| `getElementsByTagName` | `document.getElementsByTagName("li")` | `HTMLCollection` **viva** |
| `querySelector` | `document.querySelector("#menu .activo")` | El primero o `null` |
| `querySelectorAll` | `document.querySelectorAll("ul > li")` | `NodeList` estática, con `forEach` |

**6.6** `textContent` lee y escribe **solo texto**: lo que se le asigna se muestra tal cual, aunque contenga etiquetas. `innerHTML` lee y escribe **HTML** y lo interpreta. Para cambiar solo el texto, `textContent`: es más rápido y **seguro**, porque si el texto viene del usuario, con `innerHTML` podría ejecutar código (XSS).

**6.7** `img.getAttribute("src")` lee un atributo; `img.setAttribute("alt", "Pista")` lo crea o cambia; `boton.removeAttribute("disabled")` lo quita. `dataset` da los atributos `data-*`: `<li data-id="7">` → `li.dataset.id` es `"7"`. `classList.add("activo")` añade una clase, `remove` la quita, `toggle` la pone o la quita (y devuelve si queda puesta) y `contains` dice si la tiene.

## RA6 · Crear y eliminar nodos

**6.8** `appendChild`. Contenido: `Elemento existente.<span> Nuevo elemento añadido.</span>`. `appendChild(nuevo)` añade siempre **al final** de los hijos; `insertBefore(nuevo, referencia)` inserta **delante** del nodo de referencia, así que permite cualquier posición (con `null` de referencia, equivale a `appendChild`).

**6.9** `removeChild`. Contenido final: `<h1>Título</h1>`. `padre.removeChild(hijo)` se llama desde el **padre** y devuelve el nodo quitado; `elemento.remove()` se llama desde el **propio elemento**, sin necesidad del padre. Hoy se usa más `remove()`.

**6.10** `replaceChild(nuevo, viejo)` (primero el nuevo). Queda `<li>Item 1</li><li>Item Nuevo</li><li>Item 3</li>`. `replaceChild` mantiene la **posición**; con `removeChild` + `appendChild`, el nuevo quedaría **al final**.

**6.11** 1) D A B C · 2) D B C A (la A se mueve al final) · 3) A D B C (la A pasa delante de la D) · 4) A D C.

**6.12**
```js
document.getElementById("anadir").addEventListener("click", () => {
    const nombre = document.getElementById("nombre").value.trim();
    if (nombre === "") return;
    const li = document.createElement("li");
    li.textContent = nombre + " ";
    const borrar = document.createElement("button");
    borrar.textContent = "×";
    borrar.addEventListener("click", () => li.remove());
    li.appendChild(borrar);
    document.getElementById("socios").appendChild(li);
});
```

**6.13** El **modelo** guarda los datos en un array y aplica las reglas (validaciones con expresiones regulares), sin tocar el DOM. La **vista** busca los elementos, crea y borra nodos y escucha los eventos con `addEventListener`. El **controlador** recibe los avisos de la vista, cambia el modelo y pide a la vista que pinte. Las flechas conservan el `this` del controlador cuando la vista ejecuta la función desde un manejador. **Ocultar** deja el dato en el array con `visible: false` (sigue contando en el total); **eliminar** lo quita del array.
