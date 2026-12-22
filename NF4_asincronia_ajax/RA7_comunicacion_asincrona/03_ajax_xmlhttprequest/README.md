# NF4 · RA7 · Parte 03 — AJAX con XMLHttpRequest

**AJAX** (*Asynchronous JavaScript And XML*) es la técnica de pedir datos al servidor **sin recargar la página**: se hace la petición en segundo plano y, cuando llega la respuesta, se cambia solo una parte del DOM. El nombre menciona XML, pero hoy casi siempre se usa JSON. La herramienta clásica para hacerlo es el objeto **`XMLHttpRequest`** (XHR).

- **03-A:** Cómo funciona una petición.
- **03-B:** GET con `XMLHttpRequest`.
- **03-C:** POST, errores y peticiones síncronas.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) **con Live Server** (lee la portada del RA). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 03-A · Cómo funciona una petición

## 1. Pedir y recibir

| Paso | Qué ocurre |
|---|---|
| 1 | El usuario hace algo (pulsa *Cargar*) |
| 2 | JavaScript crea una petición HTTP y la envía, **sin recargar** |
| 3 | La página sigue funcionando mientras tanto |
| 4 | El servidor responde con datos (JSON) y un **código de estado** |
| 5 | JavaScript lee la respuesta y actualiza **solo** la parte del DOM que cambia |

## 2. Métodos HTTP y códigos de estado

| Método | Para | | Código | Significa |
|---|---|---|---|---|
| `GET` | **Pedir** datos | | `200` | OK |
| `POST` | **Enviar** datos nuevos | | `201` | Creado |
| `PUT` / `PATCH` | Modificar | | `404` | No encontrado |
| `DELETE` | Borrar | | `500` | Error del servidor |

Los códigos `2xx` son éxito; `4xx`, error del cliente (la dirección o los datos están mal); `5xx`, error del servidor.

---

# 03-B · GET con `XMLHttpRequest`

## 3. Los pasos

```js
const xhr = new XMLHttpRequest();                 // 1. crear el objeto

xhr.open("GET", "datos/pistas.json", true);       // 2. configurar: método, dirección, ¿asíncrona?

xhr.onreadystatechange = function () {            // 3. qué hacer cuando cambie el estado
    if (xhr.readyState === 4 && xhr.status === 200) {
        const pistas = JSON.parse(xhr.responseText);   // la respuesta llega como TEXTO
        console.log(pistas);
    }
};

xhr.send();                                       // 4. enviar
```

| Pieza | Qué es |
|---|---|
| `open(método, url, async)` | Prepara la petición. El tercer argumento **`true`** la hace **asíncrona** (el valor por defecto) |
| `send(cuerpo)` | La envía. En GET, sin cuerpo |
| `readyState` | En qué fase está (de 0 a 4) |
| `status` | El código HTTP de la respuesta (`200`, `404`…) |
| `responseText` | La respuesta, como texto |
| `onreadystatechange` | Se ejecuta **cada vez** que cambia `readyState` |
| `onload` | Se ejecuta solo al **terminar** (equivale a `readyState === 4`) |

## 4. Los valores de `readyState`

| Valor | Nombre | Significa |
|---|---|---|
| `0` | `UNSENT` | Creado, todavía sin `open` |
| `1` | `OPENED` | Se ha llamado a `open` |
| `2` | `HEADERS_RECEIVED` | Se ha enviado y han llegado las cabeceras |
| `3` | `LOADING` | Llegando el cuerpo de la respuesta |
| `4` | `DONE` | **Terminado**: ya se puede leer la respuesta |

Por eso se comprueban **las dos** cosas: `readyState === 4` (ha terminado) **y** `status === 200` (ha ido bien). Terminar no significa haber ido bien: un `404` también llega con `readyState` 4.

## 5. La versión con `onload` y `onerror`

```js
const xhr = new XMLHttpRequest();
xhr.open("GET", "datos/pistas.json");
xhr.onload = () => {
    if (xhr.status === 200) pintar(JSON.parse(xhr.responseText));
    else mostrarError("Error " + xhr.status);       // 404, 500…
};
xhr.onerror = () => mostrarError("Sin conexión");    // no se pudo ni conectar
xhr.send();
```

> ✍️ **Tu turno 1** — En `practica.html`, al pulsar *Cargar pistas*, pide `datos/pistas.json` con `XMLHttpRequest` y `onreadystatechange`; muestra en la consola cada `readyState` por el que pasa y, al terminar bien, pinta las pistas en `#lista`. Después cambia la dirección por `datos/no_existe.json` y muestra *"Error 404"*.

---

# 03-C · POST, errores y peticiones síncronas

## 6. Enviar datos con POST

```js
const nuevo = { title: "Reserva", body: "Pista Central a las 18:00", userId: 1 };

const xhr = new XMLHttpRequest();
xhr.open("POST", "https://jsonplaceholder.typicode.com/posts");
xhr.setRequestHeader("Content-Type", "application/json");   // aviso: envío JSON
xhr.onload = () => {
    if (xhr.status === 201) {
        const creado = JSON.parse(xhr.responseText);
        console.log("Creado con id " + creado.id);          // Creado con id 101
    }
};
xhr.send(JSON.stringify(nuevo));                             // el cuerpo, como texto
```

`jsonplaceholder.typicode.com` es un servicio de pruebas: responde como un servidor de verdad, pero no guarda nada.

## 7. Síncrona o asíncrona

| | `open(..., true)` · asíncrona | `open(..., false)` · síncrona |
|---|---|---|
| Mientras espera | La página **sigue respondiendo** | La página se **congela** |
| Resultado | En `onload` / `onreadystatechange` | En la línea siguiente al `send` |
| ¿Se usa? | **Sí**, siempre | No: está desaconsejada (el navegador avisa en la consola) |

## 8. Política del mismo origen y CORS

Por seguridad, una página solo puede pedir datos a **su mismo origen** (protocolo + dominio + puerto), salvo que el otro servidor lo permita con cabeceras **CORS**. Los servicios públicos como `jsonplaceholder` lo permiten. Una página abierta con `file://` no tiene origen, y por eso hace falta Live Server para pedir archivos locales.

> 📒
>
> - `new XMLHttpRequest()` → `open(método, url, true)` → `onload` / `onreadystatechange` → `send()`.
> - `readyState` 4 = terminado; `status` 200 = ha ido bien. Hay que comprobar las dos cosas.
> - La respuesta llega como texto: `JSON.parse(xhr.responseText)`.
> - POST: `setRequestHeader("Content-Type", "application/json")` y `send(JSON.stringify(datos))`.

> ✍️ **Tu turno 2** — En el hueco 2: el formulario de comentario envía `{ title, body, userId: 1 }` por POST a `https://jsonplaceholder.typicode.com/posts` y muestra en `#salida2` el `id` que devuelve el servidor y el código de estado.

---

## 🎯 Preguntas típicas

- *"Explica qué hace `xhr.open('GET', url, true)`. ¿Qué significa el `true`?"*
- *"¿Qué es `readyState`? ¿Qué valores puede tomar? ¿Por qué se comprueba `readyState === 4` y `status === 200`?"*
- *"¿Qué diferencia hay entre una petición síncrona y una asíncrona?"*
- *"¿Qué es AJAX?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Socios con AJAX — `ej1_socios_xhr.html`
Un botón carga `datos/socios.json` con `XMLHttpRequest` y pinta una tabla. Mientras carga, se muestra *"Cargando…"* y el botón se desactiva. Un `select` filtra por nivel sin volver a pedir los datos. Si falla, se muestra el código de error.

### Ejercicio 2 · Usuarios y sus tareas — `ej2_tareas_xhr.html`
Carga la lista de usuarios de `https://jsonplaceholder.typicode.com/users` en un `select`. Al elegir uno, pide sus tareas (`/todos?userId=N`) y las pinta marcando las completadas, con el número de pendientes.

### Ejercicio 3 · En papel
Una petición termina con `readyState` 4 y `status` 404.
1. ¿Se ejecuta `onload`?
2. ¿Se ejecuta `onerror`?
3. ¿Qué mostraría este código? `if (xhr.readyState === 4 && xhr.status === 200) pintar(); else if (xhr.readyState === 4) error();`

---

## 🧪 Experimentos

1. Abre la práctica con doble clic (`file://`) y pulsa *Cargar pistas*. Lee el error de la consola.
2. F12 → Red: mira la petición, su código, sus cabeceras y su respuesta.
3. Cambia `true` por `false` en `open` y lee el aviso de la consola.

---

## ❓ Preguntas

1. ¿Qué ventaja tiene AJAX frente a recargar la página entera?
2. ¿Qué diferencia hay entre `onreadystatechange` y `onload`?
3. ¿Por qué hay que hacer `JSON.parse` de `responseText`?
4. ¿Qué cabecera se envía cuando el cuerpo es JSON?
5. ¿Qué es CORS?

---

## ✅ Conclusiones

- AJAX pide datos en segundo plano y cambia solo una parte de la página.
- Con `XMLHttpRequest`: `open`, `send`, y comprobar `readyState` 4 y `status` 200.
- Siempre asíncrono. Las promesas y `fetch` (lecciones 04 y 05) lo hacen todo más corto.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
document.getElementById("cargar").addEventListener("click", () => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "datos/pistas.json", true);
    xhr.onreadystatechange = () => {
        console.log("readyState:", xhr.readyState);
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                const pistas = JSON.parse(xhr.responseText);
                document.getElementById("lista").innerHTML = pistas.map(p => `<li>${p.nombre} (${p.tipo})</li>`).join("");
            } else {
                document.getElementById("lista").textContent = "Error " + xhr.status;
            }
        }
    };
    xhr.send();
});
```

**Tu turno 2**
```js
document.getElementById("formComentario").addEventListener("submit", (e) => {
    e.preventDefault();
    const datos = { title: document.getElementById("titulo").value, body: document.getElementById("cuerpo").value, userId: 1 };
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "https://jsonplaceholder.typicode.com/posts");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.onload = () => {
        const respuesta = JSON.parse(xhr.responseText);
        document.getElementById("salida2").textContent = `Estado ${xhr.status} · id ${respuesta.id}`;
    };
    xhr.onerror = () => document.getElementById("salida2").textContent = "Sin conexión";
    xhr.send(JSON.stringify(datos));
});
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Los socios se guardan en una variable al llegar; el filtro solo vuelve a pintar a partir de ella. El botón se desactiva antes de `send` y se activa en `onload` y en `onerror`. Ver `ej1_socios_xhr.html`.

**Ejercicio 2.** Una función `pedir(url, callback)` que envuelve el XHR, porque se usa dos veces. Las pendientes: `tareas.filter(t => !t.completed).length`. Ver `ej2_tareas_xhr.html`.

**Ejercicio 3.** 1) **Sí**: `onload` se ejecuta siempre que llega una respuesta, aunque sea un 404. 2) No: `onerror` es solo para fallos de red. 3) Llamaría a `error()`.

**Preguntas.** 1) Solo viajan los datos que hacen falta y el usuario no pierde lo que estaba haciendo. 2) `onreadystatechange` salta en cada cambio de estado; `onload`, solo al terminar. 3) Porque la respuesta llega como texto. 4) `Content-Type: application/json`. 5) El mecanismo por el que un servidor permite que páginas de otro origen le pidan datos.
