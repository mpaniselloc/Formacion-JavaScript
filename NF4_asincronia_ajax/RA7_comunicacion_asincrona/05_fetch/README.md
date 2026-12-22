# NF4 · RA7 · Parte 05 — La API fetch

`fetch` es la forma moderna de hacer peticiones: hace lo mismo que `XMLHttpRequest`, pero **devuelve una promesa**. Así se escribe mucho menos y los errores se tratan con un solo `catch`.

- **05-A:** Una petición GET con `fetch`.
- **05-B:** Los errores: `response.ok` y `catch`.
- **05-C:** Enviar datos: POST, PUT y DELETE.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 05-A · GET con `fetch`

## 1. La cadena completa, línea a línea

```js
fetch("https://jsonplaceholder.typicode.com/users/1")   // 1
    .then(response => response.json())                   // 2
    .then(usuario => {                                   // 3
        console.log(usuario.name);                       // Leanne Graham
    })
    .catch(error => console.log("Error: " + error))     // 4
    .finally(() => console.log("Terminado"));            // 5
```

| Paso | Qué hace |
|---|---|
| **1** | `fetch(url)` lanza la petición GET y devuelve **una promesa** que se cumple cuando llegan las **cabeceras** de la respuesta |
| **2** | El primer `then` recibe un objeto **`Response`**. Su cuerpo todavía no está leído: `response.json()` lo lee y lo convierte de JSON a objeto. Como tarda, **devuelve otra promesa** |
| **3** | El segundo `then` recibe ya **los datos** como objeto de JavaScript |
| **4** | `catch` recoge cualquier error de los pasos anteriores |
| **5** | `finally` se ejecuta siempre |

¿Por qué **dos** `then`? Porque hay dos esperas: primero a que el servidor responda y después a que se lea todo el cuerpo.

## 2. El objeto `Response`

| Propiedad / método | Qué da |
|---|---|
| `response.ok` | `true` si el código está entre 200 y 299 |
| `response.status` | El código: `200`, `404`… |
| `response.statusText` | El texto del código: `"OK"`, `"Not Found"` |
| `response.json()` | Promesa con el cuerpo convertido de JSON |
| `response.text()` | Promesa con el cuerpo como texto |

## 3. `fetch` frente a `XMLHttpRequest`

| | `XMLHttpRequest` | `fetch` |
|---|---|---|
| Resultado | Eventos (`onload`, `onreadystatechange`) | **Promesa** |
| Leer JSON | `JSON.parse(xhr.responseText)` | `response.json()` |
| Errores | `onerror` + comprobar `status` | `catch` + comprobar `response.ok` |
| Código | Más largo | Más corto, y encadenable |

> ✍️ **Tu turno 1** — En `practica.html`, al pulsar *Ver tiempo*, pide a `open-meteo` la temperatura actual de la ciudad elegida en el `select` (sus coordenadas están en `data-lat` y `data-lon`) y muéstrala en `#tiempo`. La dirección es:
> `https://api.open-meteo.com/v1/forecast?latitude=LAT&longitude=LON&current=temperature_2m,wind_speed_10m`
> La temperatura llega en `datos.current.temperature_2m`, y el viento, en `datos.current.wind_speed_10m`.

---

# 05-B · Los errores

## 4. La gran trampa: un 404 no va al `catch`

`fetch` **solo rechaza** la promesa si **no hay respuesta** (sin conexión, dirección imposible, CORS). Si el servidor responde con un `404` o un `500`, para `fetch` la petición **ha ido bien**: hay respuesta. Hay que comprobarlo a mano con `response.ok` y **lanzar** el error para que llegue al `catch`:

```js
fetch("https://jsonplaceholder.typicode.com/users/999")
    .then(response => {
        if (!response.ok) {
            throw new Error("Error " + response.status);    // salta directamente al catch
        }
        return response.json();
    })
    .then(usuario => console.log(usuario.name))
    .catch(error => console.log(error.message))            // Error 404
    .finally(() => console.log("Terminado"));
```

| Situación | ¿Va al `catch` sin hacer nada? |
|---|---|
| Sin conexión, dominio que no existe, CORS | **Sí** (`TypeError: Failed to fetch`) |
| El servidor responde 404, 500… | **No** → hay que comprobar `response.ok` |
| El cuerpo no es JSON válido | **Sí** (`response.json()` rechaza) |
| Un error de programación dentro de un `then` | **Sí** |

## 5. Mostrar el estado al usuario

```js
boton.disabled = true;
estado.textContent = "Cargando…";
fetch(url)
    .then(r => { if (!r.ok) throw new Error("Error " + r.status); return r.json(); })
    .then(datos => pintar(datos))
    .catch(e => estado.textContent = "No se pudo cargar: " + e.message)
    .finally(() => boton.disabled = false);
```

> ✍️ **Tu turno 2** — Mejora el Tu turno 1: comprueba `response.ok`, muestra *"Cargando…"* mientras espera, desactiva el botón y vuelve a activarlo en `finally`. Pruébalo con una dirección mal escrita (`forecastt`) para ver el error.

---

# 05-C · Enviar datos

## 6. El segundo argumento de `fetch`

```js
const nueva = { title: "Reserva", body: "Central, 18:00", userId: 1 };

fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",                                       // por defecto es GET
    headers: { "Content-Type": "application/json" },      // aviso: envío JSON
    body: JSON.stringify(nueva)                           // el cuerpo, como texto
})
    .then(r => { if (!r.ok) throw new Error("Error " + r.status); return r.json(); })
    .then(creada => console.log("Creada con id", creada.id))   // Creada con id 101
    .catch(e => console.log(e.message));
```

| Opción | Para qué |
|---|---|
| `method` | `"GET"` (por defecto), `"POST"`, `"PUT"`, `"PATCH"`, `"DELETE"` |
| `headers` | Cabeceras, como `Content-Type` |
| `body` | Lo que se envía: `JSON.stringify(objeto)` o un `FormData` |

```js
// Modificar (PUT) y borrar (DELETE)
fetch(url + "/posts/1", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cambios) });
fetch(url + "/posts/1", { method: "DELETE" });
```

> 📒
>
> - `fetch(url)` → `then(r => r.json())` → `then(datos => …)` → `catch` → `finally`.
> - Un 404 **no** rechaza: comprueba `response.ok` y haz `throw`.
> - POST: `{ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) }`.

> ✍️ **Tu turno 3** — En el hueco 3: el formulario de sugerencias envía `{ title, body, userId: 1 }` por POST con `fetch` y muestra *"Sugerencia 101 recibida"* con el `id` que devuelve el servidor.

---

## 🎯 Preguntas típicas

- *"Explica paso a paso qué hace esta cadena de `fetch`."* (como la del apartado 1).
- *"¿Por qué hay dos `then`? ¿Qué devuelve `response.json()`?"*
- *"Si el servidor responde 404, ¿se ejecuta el `catch`? ¿Cómo lo controlas?"*
- *"¿Cómo envías datos por POST con `fetch`?"*

---

## 📝 Ejercicios

### Ejercicio 1 · El tiempo en el club — `ej1_tiempo.html`
Con `open-meteo`, muestra la temperatura y el viento actuales de la ciudad elegida y la previsión de máximas y mínimas de los próximos 5 días en una tabla. Si el viento supera 30 km/h, aparece el aviso *"Hoy no se recomienda jugar en pistas exteriores"*. Con estado de carga y control de errores.

### Ejercicio 2 · Tablón de mensajes — `ej2_tablon.html`
Carga los 10 primeros mensajes de `jsonplaceholder` (`/posts?_limit=10`). Un formulario publica uno nuevo con POST y lo añade arriba; cada mensaje tiene un botón **Borrar** que hace un DELETE y, si responde bien, lo quita de la lista.

### Ejercicio 3 · En papel
```js
fetch("https://jsonplaceholder.typicode.com/no-existe")
    .then(r => { console.log(r.ok, r.status); return r.json(); })
    .then(d => console.log("datos", d))
    .catch(e => console.log("catch"));
```
El servidor responde `404` con el cuerpo `{}`. ¿Qué sale en la consola? ¿Cómo cambiarías el código para que un 404 acabe en el `catch`?

---

## 🧪 Experimentos

1. Escribe `fetch("https://jsonplaceholder.typicode.com/users/1")` en la consola sin `then`. ¿Qué devuelve?
2. Haz `.then(r => console.log(r))` y mira las propiedades del `Response`.
3. Desconecta la red (F12 → Red → *Sin conexión*) y ejecuta un `fetch`. ¿Qué error llega al `catch`?

---

## ❓ Preguntas

1. ¿Qué devuelve `fetch`?
2. ¿Qué diferencia hay entre `response.json()` y `JSON.parse`?
3. ¿En qué casos se ejecuta el `catch` de una cadena de `fetch`?
4. ¿Qué tres opciones se pasan a `fetch` para enviar JSON por POST?

---

## ✅ Conclusiones

- `fetch` hace peticiones y devuelve una promesa con un `Response`.
- `response.json()` lee el cuerpo y también es una promesa.
- Los errores HTTP se detectan con `response.ok`; los de red, en el `catch`.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
document.getElementById("verTiempo").addEventListener("click", () => {
    const opcion = document.getElementById("ciudad").selectedOptions[0];
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${opcion.dataset.lat}&longitude=${opcion.dataset.lon}&current=temperature_2m,wind_speed_10m`;
    fetch(url)
        .then(r => r.json())
        .then(datos => document.getElementById("tiempo").textContent =
            `${opcion.textContent}: ${datos.current.temperature_2m} °C · viento ${datos.current.wind_speed_10m} km/h`)
        .catch(e => document.getElementById("tiempo").textContent = "Error: " + e.message);
});
```

**Tu turno 2**
```js
const boton = document.getElementById("verTiempo");
const salida = document.getElementById("tiempo");
boton.addEventListener("click", () => {
    const opcion = document.getElementById("ciudad").selectedOptions[0];
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${opcion.dataset.lat}&longitude=${opcion.dataset.lon}&current=temperature_2m,wind_speed_10m`;
    boton.disabled = true;
    salida.textContent = "Cargando…";
    fetch(url)
        .then(r => { if (!r.ok) throw new Error("Error " + r.status); return r.json(); })
        .then(datos => salida.textContent = `${opcion.textContent}: ${datos.current.temperature_2m} °C`)
        .catch(e => salida.textContent = "No se pudo cargar: " + e.message)
        .finally(() => boton.disabled = false);
});
```

**Tu turno 3**
```js
document.getElementById("formSugerencia").addEventListener("submit", (e) => {
    e.preventDefault();
    const datos = { title: document.getElementById("asunto").value, body: document.getElementById("texto").value, userId: 1 };
    fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos)
    })
        .then(r => { if (!r.ok) throw new Error("Error " + r.status); return r.json(); })
        .then(creada => document.getElementById("salida3").textContent = `Sugerencia ${creada.id} recibida`)
        .catch(err => document.getElementById("salida3").textContent = err.message);
});
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** La URL añade `&daily=temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto`; los arrays `daily.time`, `daily.temperature_2m_max` y `daily.temperature_2m_min` van en paralelo, así que se recorren con el mismo índice. Ver `ej1_tiempo.html`.

**Ejercicio 2.** Al cargar, GET y pintar. El POST devuelve el mensaje con `id` 101, que se añade con `prepend`. El DELETE responde `200` con `{}`; si `r.ok`, `li.remove()`. Ver `ej2_tablon.html`.

**Ejercicio 3.** Sale `false 404` y después `datos {}`: el `catch` **no** se ejecuta, porque hubo respuesta. Para que vaya al `catch`: `if (!r.ok) throw new Error("Error " + r.status);` en el primer `then`.

**Preguntas.** 1) Una promesa que se cumple con un objeto `Response`. 2) `response.json()` lee el cuerpo de la respuesta y devuelve una promesa; `JSON.parse` convierte un texto que ya tienes, al momento. 3) Fallo de red o CORS, cuerpo que no es JSON, un `throw` (por ejemplo, al comprobar `ok`) o un error de programación en un `then`. 4) `method`, `headers` con `Content-Type: application/json` y `body` con `JSON.stringify`.
