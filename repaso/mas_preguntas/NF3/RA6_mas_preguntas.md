# Más preguntas · RA6 · El modelo de objetos del documento (DOM)

Preguntas nuevas para seguir practicando este RA. Continúan la numeración de las [preguntas del RA6](../../preguntas/NF3/RA6_preguntas.md) y las hay de todos los tipos: test, verdadero o falso, rellenar huecos, teoría, «¿qué muestra?», completar, buscar el error y escribir el código. Las **soluciones están al final**.

---

## Test

**6.14** Elige la respuesta correcta.
1. ¿Qué devuelve `document.querySelector(".socio")`?
   a) Todos los elementos con esa clase · b) **El primero** con esa clase · c) Un array · d) El último
2. ¿Qué devuelve `querySelectorAll` si no encuentra nada?
   a) `null` · b) `undefined` · c) Una **NodeList vacía** · d) Un error
3. ¿Qué devuelve `getElementById` si no existe el id?
   a) `undefined` · b) `null` · c) `[]` · d) `false`
4. ¿Qué método crea un elemento nuevo?
   a) `document.newElement("p")` · b) `document.createElement("p")` · c) `new Element("p")` · d) `document.add("p")`
5. ¿Qué método añade un nodo **al final** de un elemento?
   a) `prepend` · b) `appendChild` · c) `before` · d) `insertFirst`
6. ¿Qué método borra un elemento directamente?
   a) `elemento.delete()` · b) `elemento.remove()` · c) `elemento.clear()` · d) `elemento.hide()`
7. ¿Qué propiedad cambia el texto sin interpretar etiquetas?
   a) `innerHTML` · b) `textContent` · c) `outerHTML` · d) `value`
8. ¿Qué método de `classList` pone la clase si no está y la quita si está?
   a) `switch` · b) `toggle` · c) `change` · d) `flip`
9. ¿Cómo se lee el atributo `data-precio="12"`?
   a) `el.data.precio` · b) `el.dataset.precio` · c) `el.precio` · d) `el.getData("precio")`
10. ¿Qué propiedad da el elemento padre?
    a) `parent` · b) `parentElement` · c) `father` · d) `up`
11. ¿Qué propiedad da el siguiente hermano que sea **elemento**?
    a) `nextSibling` · b) `nextElementSibling` · c) `next` · d) `sibling`
12. ¿Qué escribe `el.style.backgroundColor = "red"` en el HTML?
    a) Una clase · b) Un atributo **`style`** en línea · c) Una regla en el CSS · d) Nada
13. ¿Qué método busca el ancestro más cercano que cumple un selector?
    a) `parent(selector)` · b) `closest(selector)` · c) `find(selector)` · d) `up(selector)`
14. ¿Qué método copia un nodo con todo su contenido?
    a) `copy()` · b) `cloneNode(true)` · c) `duplicate()` · d) `clone(false)`

## Verdadero o falso

**6.15** Indica si es verdadero (V) o falso (F) y corrige las falsas.
1. `querySelectorAll` devuelve un array con todos sus métodos (`map`, `filter`…).
2. Una `HTMLCollection` de `getElementsByClassName` se actualiza sola si cambia la página.
3. `innerHTML` con datos escritos por el usuario puede ser peligroso.
4. `createElement` añade el elemento a la página.
5. Un mismo nodo puede estar en dos sitios de la página a la vez.
6. Los espacios y saltos de línea entre etiquetas son nodos de texto.
7. `el.className = "a"` añade la clase `a` a las que ya tiene.
8. `el.style.color` lee también el color que viene de una hoja CSS.
9. `insertBefore` necesita el nodo nuevo y el nodo de referencia.
10. `replaceChild(nuevo, viejo)` se llama desde el padre.
11. `el.hidden = true` oculta el elemento.
12. `document.body` es el elemento `<body>`.

## Teoría

**6.16** Haz una tabla con los métodos para **seleccionar** elementos: qué devuelven (un elemento, `HTMLCollection` o `NodeList`) y si la lista es viva o estática.

**6.17** Explica cómo se **recorre el árbol** del DOM: padres, hijos y hermanos, con las propiedades que incluyen todos los nodos y las que incluyen solo elementos.

**6.18** Compara `textContent`, `innerText`, `innerHTML` y `outerHTML`.

**6.19** Explica tres formas de cambiar el aspecto de un elemento (`style`, `className`, `classList`) y cuál es la más recomendable y por qué.

**6.20** Explica los métodos para insertar nodos: `appendChild`, `append`, `prepend`, `insertBefore`, `before`, `after` e `insertAdjacentHTML`.

**6.21** Explica los métodos para eliminar y reemplazar: `remove`, `removeChild`, `replaceChild` y `replaceWith`.

**6.22** ¿Qué diferencia hay entre los **atributos** del HTML y las **propiedades** del objeto DOM? Pon el ejemplo de `value` en un `<input>`.

**6.23** ¿Qué es un `DocumentFragment` y para qué sirve?

**6.24** Explica por qué al pintar una lista con MVC es habitual **vaciar** el contenedor y volver a crearlo todo a partir de los datos del modelo.

**6.25** ¿Qué riesgo tiene `innerHTML` con datos del usuario (XSS)? ¿Cómo se evita?

## ¿Qué muestra?

**6.26** ¿Qué muestra?
```html
<ul id="lista">
    <li>Ana</li>
    <li class="activo">Leo</li>
    <li>Eva</li>
</ul>
<script>
    const lista = document.getElementById("lista");
    console.log(lista.children.length);
    console.log(lista.childNodes.length);
    console.log(lista.firstElementChild.textContent);
    console.log(lista.querySelector(".activo").nextElementSibling.textContent);
    console.log(lista.lastElementChild.previousElementSibling.className);
</script>
```

**6.27** Con la misma lista, ¿cómo queda después del script?
```js
const nuevo = document.createElement("li");
nuevo.textContent = "Toni";
lista.prepend(nuevo);
lista.children[2].remove();
lista.append("Mar");
```

**6.28** ¿Qué muestra?
```js
const p = document.createElement("p");
p.innerHTML = "Hola <b>Eva</b>";
console.log(p.textContent);
console.log(p.innerHTML);
console.log(p.children.length);
p.textContent = "Hola <b>Leo</b>";
console.log(p.innerHTML);
console.log(p.children.length);
```

**6.29** ¿Qué muestra?
```js
const caja = document.createElement("div");
caja.className = "tarjeta";
caja.classList.add("activa", "grande");
caja.classList.remove("tarjeta");
caja.classList.toggle("grande");
caja.classList.toggle("oscura");
console.log(caja.className);
console.log(caja.classList.contains("activa"));
```

**6.30** ¿Qué muestra?
```html
<button id="b" data-pista="3" data-precio-hora="12" title="Reservar">Reservar</button>
<script>
    const b = document.getElementById("b");
    console.log(b.dataset.pista);
    console.log(b.dataset.precioHora * 2);
    console.log(b.getAttribute("title"));
    b.setAttribute("title", "Reservado");
    b.disabled = true;
    console.log(b.title, b.hasAttribute("disabled"));
</script>
```

**6.31** ¿Cuántos elementos tiene cada lista después de añadir un párrafo con clase `nota`?
```js
const viva = document.getElementsByClassName("nota");          // había 2
const estatica = document.querySelectorAll(".nota");           // había 2
const p = document.createElement("p");
p.className = "nota";
document.body.appendChild(p);
console.log(viva.length, estatica.length);
```

**6.32** ¿Qué pasa con el párrafo `#a`?
```html
<div id="uno"><p id="a">Texto</p></div>
<div id="dos"></div>
<script>
    document.getElementById("dos").appendChild(document.getElementById("a"));
    console.log(document.getElementById("uno").children.length);
    console.log(document.getElementById("dos").children.length);
</script>
```

## Completa

**6.33** Completa para crear un enlace a `reservas.html` con el texto *"Reservar"* y añadirlo al `<nav>`.
```js
const enlace = document.______("a");
enlace.______ = "reservas.html";
enlace.______ = "Reservar";
document.querySelector("nav").______(enlace);
```

**6.34** Completa para marcar en rojo todos los precios mayores de 20 (`<span class="precio">25</span>`…).
```js
document.______(".precio").forEach(span => {
    if (Number(span.______) > 20) span.classList.______("caro");
});
```

**6.35** Completa para pintar la lista de socios a partir del array.
```js
const socios = ["Ana", "Leo", "Eva"];
const ul = document.getElementById("socios");
ul.______ = "";
for (const nombre of socios) {
    const li = document.createElement("______");
    li.textContent = ______;
    ul.______(li);
}
```

## Busca el error

**6.36** Sale *"Cannot read properties of null (reading 'textContent')"*. Busca el error.
```html
<p class="mensaje">Hola</p>
<script>
    console.log(document.getElementById("mensaje").textContent);
</script>
```

**6.37** `forEach` no funciona y da error. ¿Por qué?
```js
document.getElementsByClassName("socio").forEach(el => el.remove());
```

**6.38** Al pulsar *Añadir* varias veces solo aparece **un** elemento. ¿Por qué?
```js
const li = document.createElement("li");
boton.addEventListener("click", () => {
    li.textContent = campo.value;
    lista.appendChild(li);
});
```

**6.39** Los botones *Borrar* de los `<li>` añadidos después no funcionan. ¿Por qué? ¿Cómo se arregla?
```js
document.querySelectorAll(".borrar").forEach(b =>
    b.addEventListener("click", () => b.parentElement.remove())
);
// … más tarde se añaden nuevos <li> con su botón .borrar
```

## Escribe el código

**6.40** Escribe una función `crearTarjeta(socio)` que devuelva un `<article class="tarjeta">` con un `<h3>` con el nombre, un `<p>` con el nivel y un botón *Eliminar* que borre la tarjeta. Créalo **sin** `innerHTML`.

**6.41** Escribe un script que convierta este array en una tabla HTML con cabecera: `[{ pista: "Central", hora: "10:00", precio: 12 }, …]`.

**6.42** Escribe una lista de tareas: un campo y un botón añaden tareas; al hacer clic en una tarea se tacha (clase `hecha`) y un botón *Borrar hechas* quita las tachadas. Usa delegación.

**6.43** Escribe un filtro en vivo: al escribir en un campo, se ocultan los `<li>` de la lista que no contienen ese texto (sin distinguir mayúsculas).

**6.44** Escribe unas pestañas: tres botones con `data-panel="1"`, `"2"` y `"3"` muestran su panel `#panel1`… y ocultan los demás, marcando el botón activo con la clase `activo`.

**6.45** Escribe un script que ordene alfabéticamente los `<li>` de una lista ya existente en la página al pulsar un botón.


## Rellena los huecos

**6.46** El DOM representa la página como un ______ de nodos, cuya raíz es el objeto ______.

**6.47** `nodeType` vale ______ para los elementos y ______ para los nodos de texto.

**6.48** `querySelector` devuelve el ______ elemento que cumple el selector, o ______ si no hay ninguno.

**6.49** Para crear un elemento se usa ______ y para crear un nodo de texto, ______.

**6.50** `classList.______` añade una clase, `classList.______` la quita y `classList.______` comprueba si la tiene.

**6.51** Los atributos `data-*` se leen con la propiedad ______.

**6.52** `el.______` borra el propio elemento y `padre.______(hijo)` lo borra desde el padre.

**6.53** Una colección ______ se actualiza sola al cambiar la página; la `NodeList` de `querySelectorAll` es ______.

## Más «¿qué muestra?»

**6.54** ¿Qué muestra?
```html
<div id="menu"><a href="#">Inicio</a><a href="#" class="actual">Pistas</a><a href="#">Socios</a></div>
<script>
    const menu = document.getElementById("menu");
    console.log(menu.childElementCount, menu.children[1].className, menu.lastElementChild.textContent);
    console.log(menu.querySelectorAll("a:not(.actual)").length);
</script>
```

**6.55** ¿Qué muestra?
```js
const ul = document.createElement("ul");
["a", "b", "c"].forEach(t => ul.insertAdjacentHTML("afterbegin", `<li>${t}</li>`));
console.log(ul.textContent, ul.children.length);
```

**6.56** ¿Qué muestra?
```js
const p = document.createElement("p");
p.textContent = "Uno";
const copia = p.cloneNode(true);
copia.textContent += " y dos";
console.log(p.textContent, "|", copia.textContent, p === copia);
```

**6.57** ¿Qué muestra?
```js
const div = document.createElement("div");
div.innerHTML = "<span>1</span><span>2</span>";
div.firstElementChild.replaceWith("cero");
console.log(div.innerHTML, div.children.length, div.childNodes.length);
```

**6.58** ¿Qué muestra?
```js
const campo = document.createElement("input");
campo.setAttribute("value", "Ana");
campo.value = "Eva";
console.log(campo.value, campo.getAttribute("value"));
```

**6.59** ¿Qué muestra?
```js
const b = document.createElement("button");
b.style.backgroundColor = "red";
b.style.fontSize = "20px";
console.log(b.getAttribute("style"));
b.style.backgroundColor = "";
console.log(b.style.cssText);
```

**6.60** ¿Qué muestra?
```html
<ul id="l"><li>1</li><li>2</li><li>3</li></ul>
<script>
    const l = document.getElementById("l");
    l.insertBefore(l.lastElementChild, l.firstElementChild);
    l.appendChild(l.children[1]);
    console.log(l.textContent);
</script>
```

**6.61** ¿Qué muestra?
```js
const div = document.createElement("div");
div.innerHTML = "<p>a</p> <p>b</p>";
console.log(div.childNodes.length, div.children.length, div.firstChild.nodeName, div.childNodes[1].nodeName);
```

## Más para completar

**6.62** Completa para cambiar la imagen y su texto alternativo.
```js
const img = document.querySelector("#foto");
img.______ = "img/pista2.jpg";
img.______ = "Pista 2";
```

**6.63** Completa para insertar `nuevo` antes del primer `<li>` de la lista.
```js
lista.______(nuevo, lista.______);
```

**6.64** Completa para crear cinco casillas numeradas y añadirlas de una vez.
```js
const frag = document.______();
for (let i = 1; i <= 5; i++) {
    const casilla = document.createElement("div");
    casilla.______ = i;
    frag.appendChild(casilla);
}
tablero.______(frag);
```

**6.65** Completa para marcar como activo el `<li>` pulsado y desmarcar los demás.
```js
lista.addEventListener("click", e => {
    const li = e.target.______("li");
    if (!li) return;
    lista.querySelectorAll("li").forEach(x => x.classList.______("activo"));
    li.classList.______("activo");
});
```

## Más errores

**6.66** Solo se borra la mitad de los `<li>`. ¿Por qué? Da dos soluciones.
```js
const items = document.getElementsByTagName("li");
for (let i = 0; i < items.length; i++) items[i].remove();
```

**6.67** Después de añadir un socio así, los botones de los socios anteriores dejan de funcionar. ¿Por qué? ¿Qué otro riesgo tiene?
```js
lista.innerHTML += "<li>" + nombre + "</li>";
```

**6.68** Da *SyntaxError*. Corrígelo.
```js
caja.style.background-color = "red";
```

**6.69** Sale *"parameter 1 is not of type 'Node'"*. ¿Por qué?
```js
const p = document.createElement("p");
p.textContent = "Nuevo";
document.getElementById("contenedor").appendChild("p");
```

## Más código

**6.70** Escribe unas tarjetas con un botón *Me gusta* y un `<span>` con el número de *me gusta*: cada clic suma uno en **su** tarjeta. Usa delegación.

**6.71** Escribe el código que genere un tablero de ajedrez de 8 × 8 con `div`, alternando las clases `blanca` y `negra`.

**6.72** Escribe un acordeón: al pulsar un `<h3>`, se muestra u oculta el párrafo que tiene justo debajo (`nextElementSibling` y `hidden`).

**6.73** Escribe dos listas con un botón *Pasar →*: al hacer clic en un `<li>` de la primera lista se selecciona (clase `elegido`) y el botón lo mueve a la segunda.

**6.74** Escribe una función `pintarSocios(socios, filtro)` que vacíe la lista y pinte solo los socios cuyo nombre contenga el filtro, o *"Sin resultados"* si no hay ninguno.

---

# ✅ Soluciones

**6.14** 1-b · 2-c · 3-b · 4-b · 5-b · 6-b · 7-b · 8-b · 9-b · 10-b · 11-b · 12-b · 13-b · 14-b.

**6.15**
1. **F.** Devuelve una `NodeList`: tiene `forEach`, pero no `map` ni `filter` (se convierte con `[...lista]` o `Array.from`).
2. **V.** Es una lista **viva**.
3. **V.** Puede inyectar código (XSS).
4. **F.** Solo lo crea en memoria; hay que insertarlo con `appendChild`, `append`…
5. **F.** Si se inserta en otro sitio, se **mueve**. Para tener dos, hay que clonarlo.
6. **V.**
7. **F.** **Sustituye** todas las clases por `a`. Para añadir: `classList.add("a")`.
8. **F.** Solo lee el estilo en línea; el estilo final se lee con `getComputedStyle(el).color`.
9. **V.** `padre.insertBefore(nuevo, referencia)`.
10. **V.**
11. **V.**
12. **V.**

**6.16**

| Método | Devuelve | ¿Viva? |
|---|---|---|
| `getElementById("id")` | Un elemento o `null` | — |
| `getElementsByClassName("c")` | `HTMLCollection` | Sí |
| `getElementsByTagName("p")` | `HTMLCollection` | Sí |
| `getElementsByName("n")` | `NodeList` | Sí |
| `querySelector("css")` | El primer elemento o `null` | — |
| `querySelectorAll("css")` | `NodeList` | No (estática) |

**6.17** Todos los nodos: `parentNode`, `childNodes`, `firstChild`, `lastChild`, `nextSibling`, `previousSibling` (incluyen textos y comentarios). Solo elementos: `parentElement`, `children`, `firstElementChild`, `lastElementChild`, `nextElementSibling`, `previousElementSibling`, `childElementCount`.

**6.18** `textContent`: todo el texto, también el oculto, sin etiquetas. `innerText`: el texto **visible**, como se ve en pantalla. `innerHTML`: el HTML de **dentro** del elemento (al asignar, interpreta las etiquetas). `outerHTML`: el HTML incluido el **propio** elemento.

**6.19** `el.style.color = "red"` cambia una propiedad en línea; `el.className = "a b"` sustituye todas las clases; `el.classList.add/remove/toggle` cambia una clase sin tocar las demás. Lo recomendable es `classList` con clases definidas en el CSS: el aspecto queda en el CSS y el JavaScript solo dice el **estado**.

**6.20** `padre.appendChild(nodo)`: al final (un nodo). `padre.append(a, "texto")`: al final, varios nodos o textos. `padre.prepend(…)`: al principio. `padre.insertBefore(nuevo, ref)`: antes de `ref`. `ref.before(…)` / `ref.after(…)`: como hermano antes / después. `el.insertAdjacentHTML("beforeend", "<li>…</li>")`: inserta HTML en `beforebegin`, `afterbegin`, `beforeend` o `afterend`.

**6.21** `el.remove()` borra el elemento. `padre.removeChild(hijo)` lo borra desde el padre (y lo devuelve). `padre.replaceChild(nuevo, viejo)` cambia un hijo por otro. `viejo.replaceWith(nuevo)` hace lo mismo desde el propio elemento.

**6.22** El **atributo** es lo que está escrito en el HTML; la **propiedad** es el valor actual del objeto. En `<input value="Ana">`, si el usuario escribe "Eva": `input.value` → `"Eva"` (propiedad, valor actual) y `input.getAttribute("value")` → `"Ana"` (atributo, valor inicial).

**6.23** Es un contenedor de nodos que **no está en la página**. Se añaden a él muchos elementos y después se inserta el fragmento de una vez, de modo que el navegador solo vuelve a pintar una vez: `const frag = document.createDocumentFragment(); … ul.appendChild(frag);`.

**6.24** Porque la página siempre refleja exactamente el estado del modelo: no hay que buscar qué `<li>` cambiar, añadir o quitar en cada operación, y se evitan desajustes entre los datos y lo que se ve. Para listas pequeñas, rehacerla entera es rápido y mucho más simple.

**6.25** Si se mete con `innerHTML` un texto escrito por el usuario como `<img src=x onerror="robar()">`, el navegador lo interpreta y ejecuta su código (*Cross-Site Scripting*). Se evita usando `textContent` para los datos y `createElement` para la estructura (o escapando los caracteres `<`, `>`, `&`).

**6.26** `3` · `7` (3 `<li>` y 4 nodos de texto con los saltos de línea) · `Ana` · `Eva` · `activo`.

**6.27** `Toni`, `Ana`, `Eva`, y el texto `Mar` al final (como nodo de texto, no como `<li>`). Se borra `children[2]`, que tras el `prepend` es `Leo`.

**6.28** `Hola Eva` · `Hola <b>Eva</b>` · `1` · `Hola &lt;b&gt;Leo&lt;/b&gt;` · `0`.

**6.29** `activa oscura` · `true`.

**6.30** `"3"` · `24` · `Reservar` · `Reservado true`.

**6.31** `3 2`. La `HTMLCollection` es viva; la `NodeList` de `querySelectorAll` es estática.

**6.32** El párrafo se **mueve** de `#uno` a `#dos`: muestra `0` y `1`.

**6.33** `createElement`, `href`, `textContent` y `appendChild` (o `append`).

**6.34** `querySelectorAll`, `textContent` y `add`.

**6.35** `innerHTML` (o `textContent`), `li`, `nombre` y `appendChild`.

**6.36** El párrafo tiene una **clase**, no un id. Debe ser `document.querySelector(".mensaje")` (o poner `id="mensaje"`).

**6.37** `getElementsByClassName` devuelve una `HTMLCollection`, que no tiene `forEach`. Se arregla con `document.querySelectorAll(".socio").forEach(…)` o `[...colección].forEach(…)`.

**6.38** Se crea un único `<li>` fuera del manejador y se vuelve a insertar (se mueve) cada vez. El `createElement` tiene que ir **dentro** del manejador.

**6.39** Los manejadores se pusieron solo a los botones que existían en ese momento. Solución: **delegación** en la lista: `lista.addEventListener("click", e => { if (e.target.classList.contains("borrar")) e.target.closest("li").remove(); });`.

**6.40**
```js
function crearTarjeta(socio) {
    const art = document.createElement("article");
    art.className = "tarjeta";
    const h3 = document.createElement("h3");
    h3.textContent = socio.nombre;
    const p = document.createElement("p");
    p.textContent = "Nivel " + socio.nivel;
    const boton = document.createElement("button");
    boton.textContent = "Eliminar";
    boton.addEventListener("click", () => art.remove());
    art.append(h3, p, boton);
    return art;
}
document.body.appendChild(crearTarjeta({ nombre: "Eva", nivel: 3 }));
```

**6.41**
```js
const reservas = [{ pista: "Central", hora: "10:00", precio: 12 }, { pista: "Norte", hora: "11:00", precio: 10 }];
const tabla = document.createElement("table");
const cabecera = tabla.insertRow();
for (const clave of Object.keys(reservas[0])) {
    const th = document.createElement("th");
    th.textContent = clave;
    cabecera.appendChild(th);
}
for (const r of reservas) {
    const fila = tabla.insertRow();
    for (const valor of Object.values(r)) fila.insertCell().textContent = valor;
}
document.body.appendChild(tabla);
```

**6.42**
```js
const lista = document.getElementById("tareas");
document.getElementById("añadir").addEventListener("click", () => {
    const texto = campo.value.trim();
    if (texto === "") return;
    const li = document.createElement("li");
    li.textContent = texto;
    lista.appendChild(li);
    campo.value = "";
});
lista.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") e.target.classList.toggle("hecha");
});
document.getElementById("borrarHechas").addEventListener("click", () => {
    lista.querySelectorAll(".hecha").forEach(li => li.remove());
});
```

**6.43**
```js
filtro.addEventListener("input", () => {
    const buscado = filtro.value.toLowerCase();
    document.querySelectorAll("#lista li").forEach(li => {
        li.hidden = !li.textContent.toLowerCase().includes(buscado);
    });
});
```

**6.44**
```js
const botones = document.querySelectorAll("[data-panel]");
botones.forEach(boton => {
    boton.addEventListener("click", () => {
        botones.forEach(b => {
            b.classList.toggle("activo", b === boton);
            document.getElementById("panel" + b.dataset.panel).hidden = b !== boton;
        });
    });
});
```

**6.45**
```js
document.getElementById("ordenar").addEventListener("click", () => {
    const ul = document.getElementById("lista");
    const items = [...ul.children].sort((a, b) => a.textContent.localeCompare(b.textContent));
    ul.append(...items);   // append mueve cada <li> al final, en el nuevo orden
});
```

**6.46** árbol · `document`.

**6.47** 1 · 3.

**6.48** primer · `null`.

**6.49** `document.createElement` · `document.createTextNode`.

**6.50** `add` · `remove` · `contains`.

**6.51** `dataset`.

**6.52** `remove()` · `removeChild`.

**6.53** viva · estática.

**6.54** `3 actual Socios` · `2`.

**6.55** `"cba" 3` (`afterbegin` inserta cada uno **al principio**).

**6.56** `Uno | Uno y dos false`.

**6.57** `cero<span>2</span> 1 2` (el texto `cero` es un nodo pero no un elemento).

**6.58** `Eva Ana`: la propiedad tiene el valor actual; el atributo, el inicial.

**6.59** `background-color: red; font-size: 20px;` · `font-size: 20px;`.

**6.60** `"321"` (1 2 3 → 3 1 2 → 3 2 1).

**6.61** `3 2 P #text` (el espacio entre los párrafos es un nodo de texto).

**6.62** `src` · `alt`.

**6.63** `insertBefore` · `firstElementChild` (o `firstChild`).

**6.64** `createDocumentFragment` · `textContent` · `appendChild`.

**6.65** `closest` · `remove` · `add`.

**6.66** `getElementsByTagName` es una colección **viva**: al borrar un `<li>`, los demás se recolocan y `length` baja, así que el bucle se salta uno de cada dos. Soluciones: recorrer de atrás adelante (`for (let i = items.length - 1; i >= 0; i--)`) o usar `document.querySelectorAll("li").forEach(li => li.remove())`.

**6.67** `innerHTML +=` vuelve a crear **todo** el contenido de la lista a partir del texto, así que los elementos antiguos (con sus manejadores) se sustituyen por copias sin manejadores. Además, si `nombre` lo escribe el usuario, puede inyectar HTML o código (XSS). Mejor `createElement` + `textContent` + `appendChild`.

**6.68** En JavaScript las propiedades CSS con guion se escriben en *camelCase*: `caja.style.backgroundColor = "red";`.

**6.69** Se pasa el texto `"p"` en lugar de la variable: `appendChild(p)`.

**6.70**
```js
document.getElementById("tarjetas").addEventListener("click", e => {
    if (!e.target.classList.contains("megusta")) return;
    const contador = e.target.closest(".tarjeta").querySelector(".numero");
    contador.textContent = Number(contador.textContent) + 1;
});
```

**6.71**
```js
const tablero = document.getElementById("tablero");
for (let fila = 0; fila < 8; fila++) {
    for (let col = 0; col < 8; col++) {
        const casilla = document.createElement("div");
        casilla.className = (fila + col) % 2 === 0 ? "blanca" : "negra";
        tablero.appendChild(casilla);
    }
}
```
(con `#tablero { display: grid; grid-template-columns: repeat(8, 40px); }` en el CSS).

**6.72**
```js
document.querySelectorAll(".acordeon h3").forEach(h3 => {
    h3.addEventListener("click", () => {
        const p = h3.nextElementSibling;
        p.hidden = !p.hidden;
    });
});
```

**6.73**
```js
const origen = document.getElementById("origen");
const destino = document.getElementById("destino");
origen.addEventListener("click", e => {
    if (e.target.tagName !== "LI") return;
    origen.querySelectorAll("li").forEach(li => li.classList.remove("elegido"));
    e.target.classList.add("elegido");
});
document.getElementById("pasar").addEventListener("click", () => {
    const elegido = origen.querySelector(".elegido");
    if (elegido) {
        elegido.classList.remove("elegido");
        destino.appendChild(elegido);   // appendChild lo mueve
    }
});
```

**6.74**
```js
function pintarSocios(socios, filtro) {
    const ul = document.getElementById("socios");
    ul.textContent = "";
    const visibles = socios.filter(s => s.toLowerCase().includes(filtro.toLowerCase()));
    if (visibles.length === 0) {
        ul.textContent = "Sin resultados";
        return;
    }
    for (const nombre of visibles) {
        const li = document.createElement("li");
        li.textContent = nombre;
        ul.appendChild(li);
    }
}
pintarSocios(["Ana", "Leo", "Eva"], "e");   // Leo, Eva
```
