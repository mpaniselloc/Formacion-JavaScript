# NF3 · RA5 · Parte 03 — Propagación y delegación

Un clic en un botón que está dentro de un `div`, que está dentro del `body`… ¿es un clic en el botón, en el `div` o en el `body`? En los tres. El evento **viaja** por el árbol de elementos: es la **propagación**.

- **03-A:** Captura y burbujeo.
- **03-B:** `stopPropagation` y `preventDefault`.
- **03-C:** Delegación de eventos.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 03-A · Captura y burbujeo

## 1. Las tres fases

Cuando haces clic en un elemento, el evento recorre el árbol en tres fases:

| Fase | Recorrido |
|---|---|
| 1. **Captura** | Baja desde `window` hasta el elemento: `window` → `document` → `html` → `body` → … |
| 2. **Objetivo** | Llega al elemento donde ocurrió (`e.target`) |
| 3. **Burbujeo** | Sube de vuelta hasta `window`, como una burbuja |

Por defecto, `addEventListener` escucha en la fase de **burbujeo**: primero se ejecuta el manejador del elemento más interior y luego los de sus "padres".

```html
<div id="contenedor">
    <button id="boton">Click aquí</button>
</div>
<script>
    document.getElementById("boton").addEventListener("click", () => console.log("1. Botón"));
    document.getElementById("contenedor").addEventListener("click", () => console.log("2. Contenedor"));
    document.body.addEventListener("click", () => console.log("3. Body"));
</script>
```

Clic en el botón:
```
1. Botón
2. Contenedor
3. Body
```

Clic en el contenedor, fuera del botón: `2. Contenedor` y `3. Body`.

## 2. Escuchar en la fase de captura

El **tercer argumento** de `addEventListener` controla la fase: `true` (o `{ capture: true }`) escucha al **bajar**.

```js
contenedor.addEventListener("click", () => console.log("Contenedor (captura)"), true);
boton.addEventListener("click", () => console.log("Botón"));
// Clic en el botón:
// Contenedor (captura)
// Botón
```

| Tercer argumento | Fase | Orden |
|---|---|---|
| Nada o `false` | **Burbujeo** | De dentro hacia fuera |
| `true` o `{ capture: true }` | **Captura** | De fuera hacia dentro |

## 3. `target` frente a `currentTarget`

```js
contenedor.addEventListener("click", (e) => {
    console.log(e.target.id);          // "boton" → donde se hizo clic
    console.log(e.currentTarget.id);   // "contenedor" → quien tiene este manejador
});
```

> ✍️ **Tu turno 1** — En `practica.html` hay tres cajas anidadas: `#abuela` › `#madre` › `#hija`. Pon un manejador de `click` en cada una que escriba en la consola su `id` y el `id` de `e.target`. Haz clic en la hija y apunta el orden. Después cambia el de la abuela a fase de captura y vuelve a probar.

---

# 03-B · `stopPropagation` y `preventDefault`

## 4. Detener la propagación

`e.stopPropagation()` corta el viaje: los elementos de fuera ya no se enteran.

```js
boton.addEventListener("click", (e) => {
    console.log("1. Click en el botón");
    e.stopPropagation();                    // aquí se acaba el burbujeo
});
contenedor.addEventListener("click", () => {
    console.log("2. Click en el contenedor (burbujeo)");
});
// Clic en el botón → solo "1. Click en el botón"
```

Útil, por ejemplo, para que un clic dentro de una ventana emergente no la cierre (porque el fondo tiene un manejador que la cierra).

## 5. Cancelar la acción por defecto

Algunos elementos hacen algo por sí mismos: un enlace **navega**, un formulario **se envía y recarga la página**, el clic derecho abre el **menú contextual**. `e.preventDefault()` lo cancela, pero el evento **sigue propagándose**.

```js
// Un enlace que pide confirmación
enlace.addEventListener("click", (e) => {
    if (!confirm("¿Seguro que quieres salir?")) {
        e.preventDefault();             // no navega
    }
});

// Un formulario que se procesa con JavaScript
formulario.addEventListener("submit", (e) => {
    e.preventDefault();                 // no recarga la página
    console.log("Datos recibidos");
});
```

| Método | Qué detiene | ¿Sigue la propagación? | ¿Hace la acción por defecto? |
|---|---|---|---|
| `e.stopPropagation()` | El viaje a otros elementos | **No** | Sí |
| `e.preventDefault()` | La acción del navegador | Sí | **No** |

> 📒
>
> - **Captura** = de fuera hacia dentro; **burbujeo** = de dentro hacia fuera (el que se usa por defecto).
> - El tercer argumento de `addEventListener` elige la fase: `true` = captura.
> - `stopPropagation()` corta el viaje; `preventDefault()` cancela lo que haría el navegador.

> ✍️ **Tu turno 2** — En el hueco 2:
> 1. En las cajas del Tu turno 1, haz que un clic en la **hija** no llegue a la madre ni a la abuela.
> 2. El enlace `#salir` debe preguntar con `confirm` y no navegar si se cancela.
> 3. El formulario `#buscar` no debe recargar la página: muestra en `#salida2` *"Buscando: …"* con lo escrito.

---

# 03-C · Delegación de eventos

## 6. Un manejador para muchos elementos

Imagina una lista de 100 reservas, cada una con su botón **Borrar**. En lugar de 100 manejadores, se pone **uno solo en la lista** y, gracias al burbujeo, recibe los clics de todos sus botones. Con `e.target` sabe cuál fue.

```html
<ul id="reservas">
    <li>Eva · 18:00 <button class="borrar">Borrar</button></li>
    <li>Leo · 19:00 <button class="borrar">Borrar</button></li>
</ul>
<script>
    document.getElementById("reservas").addEventListener("click", (e) => {
        if (e.target.classList.contains("borrar")) {   // ¿el clic fue en un botón Borrar?
            e.target.parentElement.remove();           // borra su <li>
        }
    });
</script>
```

Ventajas de la **delegación**:
- Un solo manejador en lugar de cientos: menos memoria.
- Funciona con los elementos que se añadan **después**, porque el manejador está en la lista, no en cada botón.

## 7. Identificar el elemento: `dataset` y `closest`

Para saber **qué** reserva borrar, se guarda un dato en el propio botón con un atributo `data-*`:

```html
<button class="borrar" data-id="7">Borrar</button>
```
```js
lista.addEventListener("click", (e) => {
    const boton = e.target.closest(".borrar");    // el botón, aunque se pulse un icono que lleve dentro
    if (!boton) return;                           // el clic no fue en un botón Borrar
    console.log("Borrar la reserva", boton.dataset.id);   // "7"
});
```

`closest(selector)` busca hacia arriba, empezando por el propio elemento, el primero que cumpla el selector (o `null`).

> ✍️ **Tu turno 3** — En el hueco 3 hay una lista `#tareas` y un botón *Añadir*. Cada tarea añadida lleva un botón *Hecha* (la tacha) y otro *Borrar*. Usa **un solo manejador** en la lista para los dos botones, y comprueba que funciona también con las tareas nuevas.

---

## 🎯 Preguntas típicas

- *"¿Qué método utilizarías para detener la propagación del evento click y cuál sería el resultado en la consola?"* → `e.stopPropagation()`; solo sale el mensaje del botón.
- *"¿Qué diferencia hay entre la fase de captura y la de burbujeo, y qué argumento de `addEventListener()` lo controla?"* → el tercero.
- *"¿Qué es la delegación de eventos?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Lista de reservas con delegación — `ej1_reservas.html`
Un formulario añade reservas (nombre y hora) a una lista. Cada una tiene **Confirmar** (la marca en verde) y **Cancelar** (la borra). Un solo manejador en la lista. El formulario no recarga la página.

### Ejercicio 2 · Ventana emergente — `ej2_ventana.html`
Un botón abre una ventana sobre un fondo oscuro. Un clic en el **fondo** la cierra; un clic **dentro** de la ventana no (usa `stopPropagation`). También se cierra con la tecla `Escape`.

### Ejercicio 3 · En papel
¿Qué sale en la consola al hacer clic en el `<span>`?
```html
<div id="a"><p id="b"><span id="c">Clic</span></p></div>
<script>
    a.addEventListener("click", () => console.log("A"));
    b.addEventListener("click", (e) => { console.log("B"); e.stopPropagation(); });
    c.addEventListener("click", () => console.log("C"));
    a.addEventListener("click", () => console.log("A captura"), true);
</script>
```

---

## 🧪 Experimentos

1. Cambia `e.stopPropagation()` por `e.preventDefault()` en el Tu turno 2.1. ¿Llega ahora el clic a la madre?
2. En la delegación, pulsa en el texto del `<li>` en lugar del botón. ¿Qué es `e.target`?
3. Quita `e.preventDefault()` del formulario y escribe algo. Fíjate en la barra de direcciones.

---

## ❓ Preguntas

1. ¿En qué fase escucha `addEventListener` por defecto?
2. ¿Qué diferencia hay entre `e.target` y `e.currentTarget`?
3. ¿Qué diferencia hay entre `stopPropagation()` y `preventDefault()`?
4. ¿Por qué la delegación funciona con elementos añadidos después?
5. ¿Qué hace `closest()`?

---

## ✅ Conclusiones

- El evento baja (**captura**), llega al objetivo y sube (**burbujeo**). Por defecto se escucha al subir.
- `stopPropagation()` corta el viaje; `preventDefault()` cancela la acción del navegador.
- **Delegación:** un manejador en el contenedor y `e.target` / `closest` para saber qué se pulsó.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
["abuela", "madre", "hija"].forEach(id => {
    document.getElementById(id).addEventListener("click", (e) => {
        console.log(id + " (target: " + e.target.id + ")");
    });
});
// Clic en la hija: hija · madre · abuela (todas con target "hija")
// Con la abuela en captura (true): abuela · hija · madre
```

**Tu turno 2**
```js
document.getElementById("hija").addEventListener("click", (e) => e.stopPropagation());

document.getElementById("salir").addEventListener("click", (e) => {
    if (!confirm("¿Seguro que quieres salir?")) e.preventDefault();
});

document.getElementById("buscar").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("salida2").textContent = "Buscando: " + document.getElementById("texto").value;
});
```

**Tu turno 3**
```js
const tareas = document.getElementById("tareas");
document.getElementById("anadir").addEventListener("click", () => {
    const texto = document.getElementById("nueva").value.trim();
    if (texto === "") return;
    tareas.innerHTML += `<li><span>${texto}</span> <button class="hecha">Hecha</button> <button class="borrar">Borrar</button></li>`;
    document.getElementById("nueva").value = "";
});

tareas.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (e.target.classList.contains("hecha")) li.querySelector("span").style.textDecoration = "line-through";
    if (e.target.classList.contains("borrar")) li.remove();
});
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** El `submit` del formulario lleva `preventDefault()` y crea el `<li>` con dos botones con clase. La lista tiene un único manejador que mira `e.target.classList`. Ver `ej1_reservas.html`.

**Ejercicio 2.** El fondo tiene el manejador que cierra; la ventana, uno que solo hace `e.stopPropagation()`. Para `Escape`, un `keydown` en `document`. Ver `ej2_ventana.html`.

**Ejercicio 3.** `A captura` · `C` · `B`. La captura de A se ejecuta al bajar; después, en el burbujeo, C y B, y B corta la subida, así que el `A` normal no sale.

**Preguntas.** 1) En la de burbujeo. 2) `target` es donde ocurrió; `currentTarget`, quien tiene el manejador. 3) `stopPropagation` corta el viaje; `preventDefault` cancela la acción por defecto. 4) Porque el manejador está en el contenedor, que ya existía, y los clics de los hijos nuevos también suben hasta él. 5) Busca hacia arriba el primer elemento (empezando por él mismo) que cumpla el selector.
