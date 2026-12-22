# Repaso · RA7 · Comunicación asíncrona entre cliente y servidor

Preguntas de **teoría** y de **código** de este RA, con las **soluciones al final**.

**Cómo usarlo:** contesta en papel y sin mirar, y después corrige con las **soluciones del final**. Las preguntas de código puedes comprobarlas en [`NF4_scripts.html`](../../scripts/NF4_scripts.html) (F12 → Consola). Cuando las domines, sigue con [**más preguntas de este RA**](../../mas_preguntas/NF4/RA7_mas_preguntas.md).

---

## RA7 · Asincronía y JSON

**7.1** Explica la diferencia entre código síncrono y asíncrono, con un ejemplo de cada uno. ¿Por qué JavaScript necesita la asincronía?

**7.2** ¿En qué orden se muestran los mensajes? Explica el papel del bucle de eventos.
```js
console.log("A");
setTimeout(() => console.log("B"), 0);
setTimeout(() => console.log("C"), 100);
console.log("D");
setTimeout(() => console.log("E"), 50);
```

**7.3** ¿Qué es un callback? ¿Qué es el *callback hell* y cómo se soluciona?

**7.4** Escribe una cuenta atrás de 10 a 0 que muestre un número por segundo en `#cuenta` y, al terminar, *"¡Fin!"*. Explica la diferencia entre `setTimeout` y `setInterval` y cómo se paran.

**7.5** ¿Qué hacen `JSON.stringify` y `JSON.parse`? ¿Qué se imprime en cada línea?
```js
const socio = { nombre: "Eva", nivel: 3, activo: true, saludar() {} };
const texto = JSON.stringify(socio);
console.log(texto);
console.log(typeof texto);
console.log(JSON.parse(texto).nivel + 1);
try { JSON.parse("{nombre: 'Eva'}"); } catch (e) { console.log(e.name); }
```

## RA7 · AJAX con XMLHttpRequest

**7.6** ¿Qué es AJAX? ¿Qué ventajas tiene?

**7.7** Explica qué hace cada línea. ¿Qué significa el `true` de `open`? ¿Qué diferencia hay entre una petición síncrona y una asíncrona?
```js
const xhr = new XMLHttpRequest();
xhr.open("GET", "datos/pistas.json", true);
xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
        const pistas = JSON.parse(xhr.responseText);
        console.log(pistas.length + " pistas");
    }
};
xhr.send();
```

**7.8** ¿Qué es `readyState`? Explica sus cinco valores. ¿Por qué se comprueba `readyState === 4` **y** `status === 200`?

**7.9** Escribe el código para enviar `{ title: "Hola", body: "Mensaje", userId: 1 }` por POST a `https://jsonplaceholder.typicode.com/posts` con `XMLHttpRequest` y mostrar el `id` que devuelve el servidor.

## RA7 · Promesas, fetch y async/await

**7.10** ¿Qué es una promesa? ¿Qué estados tiene? Explica `resolve`, `reject`, `then`, `catch` y `finally`.

**7.11** Explica el papel de `.catch` en una cadena de promesas. ¿Qué se imprime?
```js
Promise.resolve(5)
    .then(n => { console.log("A", n); return n * 2; })
    .then(n => { console.log("B", n); throw new Error("fallo"); })
    .then(n => console.log("C", n))
    .catch(e => console.log("D", e.message))
    .finally(() => console.log("E"));
```

**7.12** Explica paso a paso qué hace esta cadena. ¿Por qué hay dos `then`? ¿Se ejecuta el `catch` si el servidor responde 404? ¿Cómo lo corregirías?
```js
fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => response.json())
    .then(usuario => console.log(usuario.name))
    .catch(error => console.log("Error:", error))
    .finally(() => console.log("Petición terminada"));
```

**7.13** Escribe el código para enviar un objeto por POST con `fetch` y mostrar la respuesta, controlando los errores.

**7.14** Escribe una función asíncrona que obtenga el post 1 de `https://jsonplaceholder.typicode.com/posts/1` con `await`, muestre su título y controle los errores con `try…catch`. ¿Qué devuelve siempre una función `async`?

**7.15** Reescribe la cadena de la 7.12 con `async` / `await`, comprobando `response.ok`.

**7.16** ¿Qué hace `Promise.all`? ¿Cuándo conviene usarlo con `await`? Escribe un ejemplo que cargue a la vez los usuarios y los posts de `jsonplaceholder`.

**7.17** En una aplicación MVC que carga datos del servidor, ¿en qué capa va `fetch`? ¿Qué tres estados debe contemplar la pantalla? ¿Por qué no se puede usar `await` directamente en el constructor del controlador?

---

# ✅ Soluciones

## RA7 · Asincronía y JSON

**7.1** **Síncrono:** cada instrucción espera a que termine la anterior (`console.log(1); console.log(2);`); si algo tarda, la página se bloquea. **Asíncrono:** se lanza una tarea que tarda y el programa sigue; cuando termina, se ejecuta una función (`setTimeout(() => console.log("luego"), 1000); console.log("antes");`). Sin asincronía, cada petición congelaría la página, porque JS hace una sola cosa a la vez.

**7.2** `A`, `D`, `B`, `E`, `C`. Primero se ejecuta todo el código síncrono. Los temporizadores esperan en la **cola** y el **bucle de eventos** pasa cada función a la pila cuando esta queda vacía, por orden de tiempo cumplido.

**7.3** Un **callback** es una función que se pasa como argumento a otra para que la ejecute cuando termine (`setTimeout(f, 1000)`, `addEventListener("click", f)`). El *callback hell* es anidarlos cuando cada paso depende del anterior: se lee mal y hay que tratar el error en cada nivel. Se soluciona con **promesas** (cadena plana con un `catch`) y con **`async` / `await`**.

**7.4**
```js
let n = 10;
const id = setInterval(() => {
    document.getElementById("cuenta").textContent = n;
    n--;
    if (n < 0) {
        clearInterval(id);
        document.getElementById("cuenta").textContent = "¡Fin!";
    }
}, 1000);
```
`setTimeout` ejecuta la función **una vez** tras el tiempo indicado; `setInterval`, **cada** intervalo hasta que se para. Se paran con `clearTimeout(id)` y `clearInterval(id)`, usando el identificador que devuelven.

**7.5** `stringify` convierte un valor de JS en un **texto JSON** (para enviarlo o guardarlo); `parse` convierte un texto JSON en un **valor de JS**. Salida: `{"nombre":"Eva","nivel":3,"activo":true}` (la función desaparece) · `string` · `4` · `SyntaxError` (claves sin comillas y comillas simples).

## RA7 · AJAX con XMLHttpRequest

**7.6** AJAX es pedir datos al servidor **en segundo plano, sin recargar la página**, y actualizar solo la parte que cambia: el usuario sigue trabajando y viajan menos datos.

**7.7** Se crea el objeto; `open` prepara una petición GET a esa dirección, **asíncrona** (`true`); `onreadystatechange` se ejecuta en cada cambio de estado, y cuando la petición ha terminado (`4`) y ha ido bien (`200`), se convierte el texto con `JSON.parse` y se usa; `send` la envía. **Asíncrona:** el navegador sigue respondiendo y el resultado llega en el manejador. **Síncrona** (`false`): la página se congela hasta que llega la respuesta; está desaconsejada.

**7.8** La fase en que está la petición: `0` UNSENT (creada), `1` OPENED (`open` hecho), `2` HEADERS_RECEIVED (enviada, llegan las cabeceras), `3` LOADING (llegando el cuerpo), `4` DONE (terminada). Se comprueban los dos porque **terminar no es ir bien**: un 404 o un 500 también llegan con `readyState` 4.

**7.9**
```js
const xhr = new XMLHttpRequest();
xhr.open("POST", "https://jsonplaceholder.typicode.com/posts", true);
xhr.setRequestHeader("Content-Type", "application/json");
xhr.onload = () => {
    if (xhr.status === 201) console.log("Creado con id " + JSON.parse(xhr.responseText).id);
    else console.log("Error " + xhr.status);
};
xhr.onerror = () => console.log("Sin conexión");
xhr.send(JSON.stringify({ title: "Hola", body: "Mensaje", userId: 1 }));
```

## RA7 · Promesas, fetch y async/await

**7.10** Un objeto que representa un resultado futuro. Estados: **pendiente**, **cumplida** y **rechazada** (solo cambia una vez). En `new Promise((resolve, reject) => …)`, `resolve(valor)` la cumple y `reject(error)` la rechaza. `.then` recibe el valor si se cumple, `.catch` recibe el error si se rechaza (o si falla algo de la cadena) y `.finally` se ejecuta siempre.

**7.11** `.catch` recoge **cualquier error de toda la cadena** que tiene encima: un rechazo, un fallo de red o un `throw` en un `then`; sin él, el error queda sin tratar. Salida: `A 5`, `B 10`, `D fallo`, `E` (la `C` se salta).

**7.12** 1) `fetch` lanza la petición y devuelve una promesa que se cumple con un `Response` cuando llegan las cabeceras. 2) El primer `then` llama a `response.json()`, que lee el cuerpo y lo convierte; como tarda, devuelve **otra promesa**: por eso hay dos `then`. 3) El segundo recibe el objeto y muestra el nombre. 4) `catch` recoge los errores. 5) `finally` se ejecuta siempre. Con un 404 **no** se ejecuta el `catch`, porque hubo respuesta. Se corrige comprobando `ok`:
```js
.then(response => {
    if (!response.ok) throw new Error("Error " + response.status);
    return response.json();
})
```

**7.13**
```js
fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "Reserva", body: "Central 18:00", userId: 1 })
})
    .then(r => { if (!r.ok) throw new Error("Error " + r.status); return r.json(); })
    .then(creado => console.log("Creado:", creado))
    .catch(e => console.log("No se pudo enviar:", e.message));
```

**7.14** Una función `async` devuelve **siempre una promesa**.
```js
async function obtenerPost() {
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        if (!respuesta.ok) throw new Error("Error " + respuesta.status);
        const post = await respuesta.json();
        console.log("Título:", post.title);
    } catch (error) {
        console.log("Ha fallado:", error.message);
    }
}
```

**7.15**
```js
async function mostrarUsuario() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
        if (!response.ok) throw new Error("Error " + response.status);
        const usuario = await response.json();
        console.log(usuario.name);
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        console.log("Petición terminada");
    }
}
```

**7.16** Recibe varias promesas y devuelve una que se cumple cuando se cumplen **todas** (con un array de valores, en orden) o se rechaza en cuanto falla una. Con `await` conviene cuando las peticiones **no dependen** unas de otras: van a la vez y se tarda lo que la más lenta. Ejemplo, con `const API = "https://jsonplaceholder.typicode.com"`: `const [usuarios, posts] = await Promise.all([fetch(API + "/users").then(r => r.json()), fetch(API + "/posts").then(r => r.json())]);`

**7.17** En el **modelo**, en métodos `async` que lanzan los errores. Estados: **cargando**, **datos** y **error**. El constructor no puede ser `async`: llama a un método `async iniciar()` con `try…catch…finally`.
