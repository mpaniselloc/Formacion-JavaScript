# Resumen NF4 · Lo imprescindible (RA7)

Resumen para **repasar rápido** el módulo. Si dominas todo lo que hay aquí, tienes NF4 bien asentado.

---

## Síncrono y asíncrono

- **Síncrono:** cada línea espera a la anterior; lo lento bloquea la página.
- **Asíncrono:** se lanza la tarea, el programa sigue y una función se ejecuta al terminar.
- **Bucle de eventos:** cuando la pila queda vacía, pasa a ella la siguiente función de la cola. Por eso `setTimeout(f, 0)` va **después** de todo el código síncrono.

| Temporizador | Hace | Se para con |
|---|---|---|
| `setTimeout(f, ms)` | Una vez | `clearTimeout(id)` |
| `setInterval(f, ms)` | Cada `ms` | `clearInterval(id)` |

- `setTimeout(f, 1000)`, **no** `setTimeout(f(), 1000)`.
- **Callback:** función que se pasa a otra para "luego". Convenio: `callback(error, resultado)`. Anidados = *callback hell*.

## JSON

- Texto con forma de objeto: claves y textos con **comillas dobles**, sin comas finales, sin comentarios, sin funciones ni `undefined`.
- `JSON.stringify(obj)` → texto (enviar/guardar). `JSON.stringify(obj, null, 2)` → con sangría.
- `JSON.parse(texto)` → objeto (recibir/leer). Si el texto está mal → `SyntaxError` → `try…catch`.
- `localStorage`: `setItem(clave, JSON.stringify(x))` y `JSON.parse(getItem(clave)) || []`.

## AJAX con XMLHttpRequest

```js
const xhr = new XMLHttpRequest();
xhr.open("GET", "datos/pistas.json", true);     // true = asíncrona
xhr.onreadystatechange = () => {
    if (xhr.readyState === 4 && xhr.status === 200) {
        const datos = JSON.parse(xhr.responseText);
    }
};
xhr.send();
```

| `readyState` | | Código | |
|---|---|---|---|
| 0 UNSENT | Creado | 200 | OK |
| 1 OPENED | `open` hecho | 201 | Creado |
| 2 HEADERS_RECEIVED | Llegan cabeceras | 404 | No encontrado |
| 3 LOADING | Llega el cuerpo | 500 | Error del servidor |
| 4 DONE | **Terminado** | | |

- Comprobar `readyState === 4` **y** `status === 200`: un 404 también termina.
- `onload` = solo al terminar; `onerror` = fallo de red.
- POST: `setRequestHeader("Content-Type", "application/json")` y `send(JSON.stringify(datos))`.
- Síncrona (`false`) congela la página: no se usa.
- Archivos locales → abrir con un servidor (Live Server); `file://` no tiene origen (CORS).

## Promesas

- Estados: **pendiente** → **cumplida** (`resolve`) o **rechazada** (`reject`). Solo cambia una vez.
- `.then(valor => …)` · `.catch(error => …)` (cualquier error de la cadena) · `.finally(() => …)` (siempre).
- Lo que **devuelve** un `then` le llega al siguiente; si es una promesa, la espera. ¡No olvides el `return`!

| Combinar | Se cumple cuando… |
|---|---|
| `Promise.all` | Todas (falla si falla una) |
| `Promise.allSettled` | Todas terminan (nunca falla) |
| `Promise.race` | La primera termina |
| `Promise.any` | La primera se cumple |

```js
const esperar = ms => new Promise(resolve => setTimeout(resolve, ms));
```

## fetch

```js
fetch(url)
    .then(r => { if (!r.ok) throw new Error("Error " + r.status); return r.json(); })
    .then(datos => pintar(datos))
    .catch(e => mostrarError(e.message))
    .finally(() => boton.disabled = false);
```

- `fetch` devuelve una promesa de un **`Response`**; `r.json()` es **otra** promesa (por eso, dos `then`).
- Un **404 no rechaza**: comprobar `r.ok`. El `catch` salta solo con un fallo de red/CORS, JSON inválido o un `throw`.
- Enviar: `fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) })`.

## async / await

```js
async function cargar() {
    try {
        const r = await fetch(url);
        if (!r.ok) throw new Error("Error " + r.status);
        const datos = await r.json();
        pintar(datos);
    } catch (error) {
        mostrarError(error.message);
    } finally {
        ocultarCargando();
    }
}
```

- `async` → la función **siempre devuelve una promesa**. `await` → pausa **la función** (no la página) hasta tener el valor.
- `await` solo dentro de `async` (o en `<script type="module">`).
- Independientes → `await Promise.all([...])`. `await` dentro de `forEach` **no espera**: usa `for…of`.

## MVC con datos del servidor

- **Modelo:** métodos `async` con `fetch`, lanza los errores. Lo que cambia el usuario, en `localStorage`.
- **Controlador:** `async iniciar()` (el constructor no puede ser `async`) con `try…catch…finally`.
- **Vista:** pinta los tres estados: **cargando**, **datos** y **error** (con *Reintentar*).
