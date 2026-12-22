# NF3 · RA6 · Parte 10 — Crear y eliminar nodos

Hasta ahora cambiabas elementos que ya existían. Ahora vas a **construir** elementos nuevos desde JavaScript, colocarlos donde quieras, sustituirlos y borrarlos. Así funcionan las listas que crecen, las tablas que se rellenan y los mensajes que aparecen y desaparecen.

- **10-A:** Crear y añadir.
- **10-B:** Insertar en una posición y reemplazar.
- **10-C:** Eliminar, mover y clonar.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 10-A · Crear y añadir

## 1. Los tres pasos

```html
<div id="lista">
    Elemento existente.
</div>
<script>
    const lista = document.getElementById("lista");

    // 1. Crear el nodo (todavía no está en la página)
    const nuevoElemento = document.createElement("span");

    // 2. Darle contenido, atributos, clases…
    nuevoElemento.textContent = "Nuevo elemento añadido.";
    nuevoElemento.className = "nuevo";

    // 3. Colgarlo del árbol: aquí aparece en la página
    lista.appendChild(nuevoElemento);

    console.log("Contenido del DIV:", lista.innerHTML);
    // Contenido del DIV:
    //     Elemento existente.
    // <span class="nuevo">Nuevo elemento añadido.</span>
</script>
```

Hasta el paso 3, el elemento existe solo en memoria. Se ve en la página cuando se **inserta** en el árbol.

## 2. Métodos para crear y añadir

| Método | Qué hace |
|---|---|
| `document.createElement("li")` | Crea un elemento |
| `document.createTextNode("texto")` | Crea un nodo de texto |
| `padre.appendChild(nodo)` | Lo añade **al final** de los hijos. Devuelve el nodo |
| `padre.append(nodo1, "texto", …)` | Como `appendChild`, pero admite varios y también textos |
| `padre.prepend(nodo)` | Lo añade **al principio** |

```js
const li = document.createElement("li");
li.append("Eva ", document.createElement("b"));   // texto y un <b> de una vez
li.querySelector("b").textContent = "(capitana)";
document.getElementById("equipo").prepend(li);    // al principio de la lista
```

## 3. `createElement` frente a `innerHTML`

```js
// Con innerHTML: rápido de escribir
lista.innerHTML += `<li>${nombre}</li>`;

// Con createElement: más líneas, pero más seguro y sin reconstruir la lista
const li = document.createElement("li");
li.textContent = nombre;
lista.appendChild(li);
```

| | `innerHTML +=` | `createElement` + `appendChild` |
|---|---|---|
| Código | Corto | Más largo |
| Seguridad con datos del usuario | Riesgo de XSS | **Seguro** con `textContent` |
| Lo que ya había | Lo vuelve a crear: pierde manejadores y lo escrito en campos | Lo deja intacto |
| Añadir un manejador al nuevo elemento | Hay que buscarlo después | Directamente: `li.addEventListener(…)` |

> ✍️ **Tu turno 1** — En `practica.html`, el botón *Añadir* crea un `<li>` con el texto del campo `#nombre` y lo añade al final de `#lista` con `createElement` y `appendChild`. Si el campo está vacío, no hace nada. El botón *Al principio* hace lo mismo con `prepend`.

---

# 10-B · Insertar en una posición y reemplazar

## 4. `insertBefore`: delante de otro

```js
padre.insertBefore(nuevo, referencia);   // inserta "nuevo" justo ANTES de "referencia"
```

```js
const lista = document.getElementById("lista");
const segundo = lista.children[1];
const nuevo = document.createElement("li");
nuevo.textContent = "Colado";
lista.insertBefore(nuevo, segundo);      // ahora es el segundo
lista.insertBefore(otro, null);          // con null, al final (como appendChild)
```

| | `appendChild(nuevo)` | `insertBefore(nuevo, referencia)` |
|---|---|---|
| Dónde | Siempre al final | Delante del nodo de referencia |
| Argumentos | Uno | Dos |

Versiones modernas, que se llaman desde el elemento de referencia: `referencia.before(nuevo)` y `referencia.after(nuevo)`.

## 5. Reemplazar: `replaceChild`

```html
<ul id="lista">
    <li>Item 1</li>
    <li>Item Antiguo 2</li>
    <li>Item 3</li>
</ul>
<script>
    const lista = document.getElementById("lista");
    const itemAntiguo = lista.children[1];

    const itemNuevo = document.createElement("li");
    itemNuevo.textContent = "Item Nuevo";

    lista.replaceChild(itemNuevo, itemAntiguo);    // ¡ojo al orden: primero el NUEVO, luego el viejo!
    // La lista queda: Item 1 · Item Nuevo · Item 3
</script>
```

`replaceChild` **conserva la posición**. Hacerlo con `removeChild` + `appendChild` pondría el nuevo **al final**: habría que usar `insertBefore` para dejarlo en su sitio. La versión moderna es `itemAntiguo.replaceWith(itemNuevo)`.

> ✍️ **Tu turno 2** — En el hueco 2: el botón *Colar* inserta un `<li>` con el texto *"Invitado"* delante del **segundo** elemento de `#lista`; el botón *Sustituir primero* reemplaza el primer `<li>` por uno nuevo con el texto del campo `#nombre`.

---

# 10-C · Eliminar, mover y clonar

## 6. `removeChild` frente a `remove`

```js
// Forma clásica: desde el PADRE
const contenedor = document.getElementById("contenedor");
const parrafo = document.getElementById("remover");
contenedor.removeChild(parrafo);

// Forma moderna: el propio elemento
parrafo.remove();
```

| | `padre.removeChild(hijo)` | `elemento.remove()` |
|---|---|---|
| Quién lo llama | El padre | El propio elemento |
| Necesitas | El padre **y** el hijo | Solo el elemento |
| Devuelve | El nodo quitado (se puede volver a insertar) | Nada |
| Conveniente hoy | Código antiguo | **Sí**: más corto |

```js
// Quitar el último de una lista (sin error si está vacía)
const ultimo = lista.lastElementChild;
if (ultimo) ultimo.remove();

// Vaciar un elemento entero
lista.innerHTML = "";            // o: lista.replaceChildren();
```

## 7. Mover: un nodo solo puede estar en un sitio

Si haces `appendChild` de un nodo que **ya está** en la página, no se copia: **se mueve**.

```js
const pendientes = document.getElementById("pendientes");
const hechas = document.getElementById("hechas");
hechas.appendChild(pendientes.firstElementChild);   // pasa de una lista a la otra
```

## 8. Clonar: `cloneNode`

```js
const plantilla = document.getElementById("tarjeta");
const copia = plantilla.cloneNode(true);    // true: con todos sus hijos; false: solo la etiqueta
copia.id = "tarjeta-2";                     // ¡cambia el id, que no se puede repetir!
document.body.appendChild(copia);
```

Los manejadores añadidos con `addEventListener` **no** se copian al clonar.

> 📒
>
> - Crear: `createElement` → rellenar → **insertar** (`appendChild`, `append`, `prepend`, `insertBefore`).
> - Reemplazar: `padre.replaceChild(nuevo, viejo)`: mantiene la posición.
> - Borrar: `padre.removeChild(hijo)` o, mejor, `elemento.remove()`.
> - Insertar un nodo que ya existe lo **mueve**; para copiarlo, `cloneNode(true)`.

> ✍️ **Tu turno 3** — En el hueco 3: *Quitar último* borra el último `<li>` de `#lista` (sin error si está vacía); y cada `<li>` nuevo que crees en el Tu turno 1 debe llevar un botón `×` que lo borre a él solo, con un manejador añadido al crear el botón.

---

## 🎯 Preguntas típicas

- *"¿Qué método se utiliza para añadir el nuevo elemento al final del `div` y cuál será el contenido final?"* → `appendChild`.
- *"Explica la diferencia entre `appendChild()` e `insertBefore()`."*
- *"¿Qué método se utiliza para eliminar el párrafo y cuál es el contenido final? ¿Qué diferencia hay entre `removeChild()` y `remove()`?"*
- *"¿Qué método se usa para reemplazar el segundo elemento? ¿Qué diferencia hay entre `replaceChild()` y `removeChild()` + `appendChild()`?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Lista de la compra del club — `ej1_compra.html`
Un campo y un botón añaden artículos con `createElement`. Cada artículo lleva `↑` (lo sube un puesto con `insertBefore`), `✓` (lo mueve a una segunda lista de *"Comprado"*) y `×` (lo borra con `remove`). Un contador muestra cuántos quedan por comprar.

### Ejercicio 2 · Tabla de reservas — `ej2_tabla.html`
Un formulario (socio, pista, horas) añade filas a una tabla con `insertRow` / `insertCell` o con `createElement("tr")`. Cada fila tiene un botón para borrarla. Al pie, una fila con el **total de horas** que se recalcula al añadir y al borrar.

### Ejercicio 3 · En papel
```html
<ul id="l"><li>A</li><li>B</li><li>C</li></ul>
```
¿Cómo queda la lista después de **cada** paso, en orden?
```js
const l = document.getElementById("l");
const d = document.createElement("li");
d.textContent = "D";
l.insertBefore(d, l.children[1]);       // 1
l.appendChild(l.firstElementChild);     // 2
l.replaceChild(l.lastElementChild, l.firstElementChild);   // 3
l.children[0].remove();                 // 4
```

---

## 🧪 Experimentos

1. Crea un elemento con `createElement` y no lo insertes. ¿Aparece en la página? ¿Y en `document.querySelectorAll`?
2. Escribe `lista.replaceChild(viejo, nuevo)` (al revés). Lee el error.
3. Añade un manejador a un `<li>`, clónalo con `cloneNode(true)` y pulsa la copia. ¿Funciona?

---

## ❓ Preguntas

1. ¿En qué momento aparece en la página un elemento creado con `createElement`?
2. ¿Qué diferencia hay entre `append` y `appendChild`?
3. ¿Por qué `replaceChild` es mejor que `removeChild` + `appendChild` para sustituir un elemento?
4. ¿Qué pasa si haces `appendChild` de un nodo que ya está en la página?
5. ¿Por qué hay que cambiar el `id` de un nodo clonado?

---

## ✅ Conclusiones

- `createElement` + `textContent` + `appendChild` es la forma segura de añadir contenido.
- `insertBefore`, `prepend`, `before` y `after` colocan donde quieras; `replaceChild` sustituye en el sitio.
- `remove()` borra; insertar un nodo existente lo mueve; `cloneNode(true)` lo copia.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1** (con el botón × del Tu turno 3 ya incluido)
```js
const lista = document.getElementById("lista");
const campo = document.getElementById("nombre");

function crearItem(texto) {
    const li = document.createElement("li");
    li.textContent = texto + " ";
    const borrar = document.createElement("button");
    borrar.textContent = "×";
    borrar.addEventListener("click", () => li.remove());   // Tu turno 3
    li.appendChild(borrar);
    return li;
}

document.getElementById("anadir").addEventListener("click", () => {
    if (campo.value.trim() === "") return;
    lista.appendChild(crearItem(campo.value.trim()));
    campo.value = "";
});
document.getElementById("principio").addEventListener("click", () => {
    if (campo.value.trim() === "") return;
    lista.prepend(crearItem(campo.value.trim()));
    campo.value = "";
});
```

**Tu turno 2**
```js
document.getElementById("colar").addEventListener("click", () => {
    const nuevo = document.createElement("li");
    nuevo.textContent = "Invitado";
    lista.insertBefore(nuevo, lista.children[1]);
});
document.getElementById("sustituir").addEventListener("click", () => {
    if (!lista.firstElementChild || campo.value.trim() === "") return;
    lista.replaceChild(crearItem(campo.value.trim()), lista.firstElementChild);
});
```

**Tu turno 3**
```js
document.getElementById("quitar").addEventListener("click", () => {
    const ultimo = lista.lastElementChild;
    if (ultimo) ultimo.remove();
});
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Cada `<li>` se crea con sus tres botones y sus manejadores. Subir: `li.parentElement.insertBefore(li, li.previousElementSibling)` (si hay anterior). Comprado: `comprados.appendChild(li)` lo mueve. El contador se actualiza con `pendientes.children.length`. Ver `ej1_compra.html`.

**Ejercicio 2.** `tbody.insertRow()` devuelve la fila nueva y `fila.insertCell()` cada celda. El botón de borrar hace `fila.remove()` y llama a `actualizarTotal()`, que suma las celdas de horas. Ver `ej2_tabla.html`.

**Ejercicio 3.** 1) A D B C · 2) D B C A (la A se mueve al final) · 3) A B C (la A sustituye a la D) · 4) B C.

**Preguntas.** 1) Al insertarlo en el árbol (`appendChild`, `append`…). 2) `append` admite varios nodos y textos y no devuelve nada; `appendChild`, un solo nodo y lo devuelve. 3) Porque mantiene la posición; la otra forma lo deja al final. 4) Que se mueve: un nodo solo puede estar en un sitio. 5) Porque un `id` no se puede repetir en el documento.
