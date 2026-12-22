# Más preguntas · RA7 · Comunicación asíncrona entre cliente y servidor

Preguntas nuevas para seguir practicando este RA. Continúan la numeración de las [preguntas del RA7](../../preguntas/NF4/RA7_preguntas.md) y las hay de todos los tipos: test, verdadero o falso, rellenar huecos, teoría, «¿qué muestra?», completar, buscar el error y escribir el código. Las **soluciones están al final**.

---

## Test

**7.18** Elige la respuesta correcta.
1. ¿Qué significa AJAX?
   a) *Advanced JavaScript And XHTML* · b) *Asynchronous JavaScript And XML* · c) *Async Java Application eXchange* · d) *Automatic JSON And XML*
2. ¿Qué devuelve `fetch`?
   a) Los datos · b) Una **promesa** · c) Un texto · d) Un objeto XHR
3. ¿Qué método convierte la respuesta de `fetch` en un objeto JavaScript?
   a) `JSON.parse(res)` · b) `res.json()` · c) `res.text()` · d) `res.object()`
4. ¿Qué devuelve `res.json()`?
   a) El objeto · b) Una **promesa** con el objeto · c) Un texto JSON · d) `undefined`
5. ¿Cuándo **rechaza** la promesa de `fetch`?
   a) Si el servidor responde 404 · b) Si responde 500 · c) Si **no hay conexión** o falla la red · d) Nunca
6. ¿Qué propiedad de la respuesta vale `true` si el estado está entre 200 y 299?
   a) `res.status` · b) `res.ok` · c) `res.done` · d) `res.success`
7. ¿Qué código HTTP significa *No encontrado*?
   a) 200 · b) 301 · c) 404 · d) 500
8. ¿Qué valor de `readyState` indica que la petición XHR ha terminado?
   a) 1 · b) 2 · c) 3 · d) **4**
9. ¿Qué evento de `XMLHttpRequest` salta cuando llega la respuesta completa?
   a) `ready` · b) `load` · c) `finish` · d) `done`
10. ¿Qué palabra se pone delante de una promesa para esperar su resultado?
    a) `async` · b) `await` · c) `then` · d) `wait`
11. ¿Qué devuelve siempre una función `async`?
    a) `undefined` · b) Una **promesa** · c) El valor del `return` tal cual · d) Un objeto
12. ¿Qué método de promesas espera a **varias** y falla si falla una?
    a) `Promise.any` · b) `Promise.all` · c) `Promise.race` · d) `Promise.allSettled`
13. ¿Qué método HTTP se usa para **crear** un recurso nuevo?
    a) GET · b) POST · c) DELETE · d) HEAD
14. ¿Qué cabecera indica que el cuerpo enviado es JSON?
    a) `Accept: text/html` · b) `Content-Type: application/json` · c) `Body: json` · d) `Type: JSON`

## Verdadero o falso

**7.19** Indica si es verdadero (V) o falso (F) y corrige las falsas.
1. JavaScript ejecuta el código en un solo hilo.
2. `setTimeout(f, 0)` ejecuta `f` inmediatamente, antes que la línea siguiente.
3. En JSON las claves deben ir entre comillas dobles.
4. `JSON.stringify` puede guardar funciones.
5. Una promesa puede pasar de *rechazada* a *cumplida*.
6. `.catch()` captura los errores de cualquier `.then()` anterior de la cadena.
7. `await` solo se puede usar dentro de funciones `async` (o en el nivel superior de un módulo).
8. Con `async/await` los errores se capturan con `try…catch`.
9. Abrir un `.html` con doble clic (`file://`) permite hacer `fetch` a archivos locales sin problemas.
10. `fetch` hace GET por defecto.
11. Para enviar un objeto por POST hay que convertirlo con `JSON.stringify`.
12. `Promise.all` devuelve los resultados en el orden en que terminan.

## Teoría

**7.20** Explica qué son la **pila de llamadas**, la **cola de tareas** y el **bucle de eventos** (*event loop*), y cómo permiten la asincronía con un solo hilo.

**7.21** Explica los tres estados de una promesa y cómo se crea una con `new Promise((resolve, reject) => …)`.

**7.22** Compara callbacks, promesas y `async/await`. ¿Qué es el *callback hell*?

**7.23** Explica las reglas del formato **JSON** y sus tipos de datos. ¿Qué diferencias tiene con un objeto literal de JavaScript?

**7.24** Explica los métodos HTTP GET, POST, PUT, PATCH y DELETE, y los grupos de códigos de estado (1xx, 2xx, 3xx, 4xx, 5xx).

**7.25** Explica los pasos para hacer una petición con `XMLHttpRequest`: `new`, `open`, `onload` (o `onreadystatechange`), `send`, `status` y `responseText`.

**7.26** ¿Qué es **CORS** (política del mismo origen)? ¿Por qué a veces `fetch` da error de CORS?

**7.27** Explica el objeto `Response` de `fetch`: `ok`, `status`, `statusText`, `headers`, `json()` y `text()`.

**7.28** Compara `Promise.all`, `Promise.allSettled`, `Promise.race` y `Promise.any`.

**7.29** ¿Qué es una **API REST**? ¿Qué es un *endpoint*? Pon ejemplos con `https://jsonplaceholder.typicode.com`.

**7.30** ¿Qué hay que mostrar al usuario mientras se cargan datos y cuando falla la petición? ¿Por qué es importante?

## ¿Qué muestra?

**7.31** ¿En qué orden se muestran los mensajes?
```js
console.log("1");
setTimeout(() => console.log("2"), 100);
setTimeout(() => console.log("3"), 0);
Promise.resolve().then(() => console.log("4"));
console.log("5");
```

**7.32** ¿Qué muestra?
```js
const texto = '{"nombre":"Eva","nivel":3,"activa":true,"pistas":[1,4]}';
const socia = JSON.parse(texto);
console.log(socia.pistas[1]);
console.log(typeof socia.nivel);
console.log(JSON.stringify({ a: 1, b: undefined, c: () => 1, d: null }));
console.log(JSON.stringify([1, "dos"]));
```

**7.33** ¿Qué muestra?
```js
const p = new Promise((resolve, reject) => {
    resolve("primero");
    reject("error");
    resolve("segundo");
});
p.then(v => console.log("then:", v)).catch(e => console.log("catch:", e));
```

**7.34** ¿Qué muestra?
```js
Promise.resolve(2)
    .then(n => n * 3)
    .then(n => { throw new Error("Demasiado: " + n); })
    .then(n => console.log("No llega", n))
    .catch(e => { console.log(e.message); return 10; })
    .then(n => console.log("Sigue con", n))
    .finally(() => console.log("Fin"));
```

**7.35** ¿Qué muestra y en qué orden?
```js
async function cargar() {
    console.log("A");
    const x = await Promise.resolve("B");
    console.log(x);
    return "C";
}
cargar().then(r => console.log(r));
console.log("D");
```

**7.36** ¿Qué muestra?
```js
const esperar = (ms, valor) => new Promise(res => setTimeout(() => res(valor), ms));
Promise.all([esperar(300, "uno"), esperar(100, "dos"), esperar(200, "tres")])
    .then(r => console.log(r));
Promise.race([esperar(300, "uno"), esperar(100, "dos")])
    .then(r => console.log("Gana", r));
```

**7.37** ¿Qué muestra?
```js
async function probar() {
    try {
        await Promise.reject(new Error("Sin conexión"));
        console.log("No llega");
    } catch (e) {
        console.log("Error:", e.message);
    } finally {
        console.log("Siempre");
    }
}
probar();
```

**7.38** ¿Qué muestra en la consola? (El servidor responde `404` porque el post 9999 no existe.)
```js
fetch("https://jsonplaceholder.typicode.com/posts/9999")
    .then(res => {
        console.log(res.ok, res.status);
        if (!res.ok) throw new Error("Error " + res.status);
        return res.json();
    })
    .then(post => console.log(post.title))
    .catch(e => console.log(e.message));
```

## Completa

**7.39** Completa para cargar `datos/pistas.json` con `fetch` y mostrar cuántas pistas hay.
```js
fetch("datos/pistas.json")
    .then(res => res.______())
    .______(pistas => console.log(pistas.______))
    .______(error => console.log("Error:", error));
```

**7.40** Completa la versión con `async/await`.
```js
______ function cargarPistas() {
    try {
        const res = ______ fetch("datos/pistas.json");
        if (!res.______) throw new Error("Estado " + res.status);
        const pistas = ______ res.json();
        console.log(pistas.length);
    } ______ (e) {
        console.log("Error:", e.message);
    }
}
```

**7.41** Completa el POST.
```js
fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "______",
    headers: { "Content-Type": "______" },
    body: JSON.______({ title: "Torneo", userId: 1 })
});
```

**7.42** Completa la petición con `XMLHttpRequest`.
```js
const xhr = new ______();
xhr.______("GET", "datos/socios.json");
xhr.onload = () => {
    if (xhr.______ === 200) {
        const socios = JSON.parse(xhr.______);
        console.log(socios);
    }
};
xhr.______();
```

## Busca el error

**7.43** `console.log` muestra `Promise { <pending> }` en lugar de los datos. ¿Por qué?
```js
const datos = fetch("datos/pistas.json").then(res => res.json());
console.log(datos);
```

**7.44** Sale *"await is only valid in async functions"*. Corrígelo.
```js
function cargar() {
    const res = await fetch("datos/pistas.json");
    return res.json();
}
```

**7.45** El segundo `then` recibe `undefined`. ¿Por qué?
```js
fetch("datos/pistas.json")
    .then(res => { res.json(); })
    .then(pistas => console.log(pistas));
```

**7.46** La lista sale vacía aunque el archivo tiene datos. ¿Por qué?
```js
let socios = [];
fetch("datos/socios.json").then(r => r.json()).then(d => socios = d);
console.log(socios.length);   // 0
```

**7.47** El servidor no entiende los datos que llegan por POST. ¿Qué falta?
```js
fetch("/api/reservas", { method: "POST", body: { pista: 2, hora: "10:00" } });
```

## Escribe el código

**7.48** Escribe una función `esperar(ms)` que devuelva una promesa que se cumpla pasados `ms` milisegundos, y úsala con `await` para mostrar *"3"*, *"2"*, *"1"*, *"¡Ya!"* con un segundo entre cada uno.

**7.49** Escribe una función `async` que cargue los usuarios de `https://jsonplaceholder.typicode.com/users` y pinte en una `<ul>` el nombre y la ciudad de cada uno. Muestra *"Cargando…"* mientras tanto y un mensaje si falla.

**7.50** Escribe un buscador: al escribir un número del 1 al 100 y pulsar *Buscar*, carga el post con ese id de jsonplaceholder y muestra su título y su texto, o *"No existe"* si responde 404.

**7.51** Escribe el código que cargue a la vez `datos/pistas.json` y `datos/socios.json` con `Promise.all` y `async/await`, y muestre cuántos elementos tiene cada uno.

**7.52** Escribe una función `conTiempoLimite(promesa, ms)` que rechace con *"Tiempo agotado"* si la promesa tarda más de `ms`. Pista: `Promise.race`.

**7.53** Escribe una función que guarde en `localStorage` los datos descargados de una URL y, si ya están guardados, los use sin volver a pedirlos (una caché sencilla).


## Rellena los huecos

**7.54** Una promesa puede estar ______, ______ o ______.

**7.55** Con `fetch`, el método ______ de la respuesta convierte el cuerpo JSON en un objeto y devuelve una ______.

**7.56** `fetch` solo rechaza la promesa si falla la ______; un error 404 hay que detectarlo con `res.______`.

**7.57** Dentro de una función ______ se puede usar ______ para esperar el resultado de una promesa.

**7.58** Para convertir un objeto en texto JSON se usa ______, y para el proceso contrario, ______.

**7.59** En `XMLHttpRequest`, `readyState` vale ______ cuando la respuesta ha llegado completa, y `status` vale ______ si todo ha ido bien.

**7.60** Para enviar datos JSON por POST hay que poner la cabecera ______ con el valor ______.

**7.61** ______ espera a que terminen todas las promesas; ______ se queda con la primera que termina.

## Más «¿qué muestra?»

**7.62** ¿En qué orden aparecen los mensajes?
```js
setTimeout(() => console.log("A"), 0);
console.log("B");
(async () => {
    console.log("C");
    await null;
    console.log("D");
})();
console.log("E");
```

**7.63** ¿Qué muestra?
```js
async function uno() { return 1; }
console.log(uno());
uno().then(v => console.log(v + 1));
```

**7.64** ¿Qué muestra?
```js
Promise.allSettled([Promise.resolve("ok"), Promise.reject(new Error("mal"))])
    .then(r => console.log(r.map(x => x.status)));
```

**7.65** ¿Qué muestra?
```js
Promise.any([
    Promise.reject(1),
    new Promise(res => setTimeout(() => res("lenta"), 100)),
    Promise.resolve("rápida")
]).then(v => console.log(v));
```

**7.66** ¿En qué orden aparecen los mensajes?
```js
const p = new Promise(res => {
    console.log("1");
    res("2");
    console.log("3");
});
p.then(v => console.log(v));
console.log("4");
```

**7.67** ¿Qué muestra?
```js
Promise.reject(new Error("fallo"))
    .then(() => console.log("A"))
    .catch(e => console.log("B", e.message))
    .then(() => console.log("C"));
```

**7.68** ¿Qué muestra?
```js
const datos = JSON.parse('[{"id":1,"hecha":true},{"id":2,"hecha":false},{"id":3,"hecha":true}]');
console.log(datos.filter(t => t.hecha).map(t => t.id));
console.log(JSON.stringify(datos[1]));
```

**7.69** ¿Cuánto tarda, aproximadamente, cada función? ¿Por qué?
```js
const esperar = ms => new Promise(r => setTimeout(r, ms));
async function seguidas() {
    await esperar(200);
    await esperar(300);
}
async function aLaVez() {
    await Promise.all([esperar(200), esperar(300)]);
}
```

## Más para completar

**7.70** Completa la versión con `onreadystatechange`.
```js
xhr.______ = () => {
    if (xhr.readyState === ______ && xhr.status === 200) {
        console.log(JSON.parse(xhr.responseText));
    }
};
```

**7.71** Completa una promesa que se cumpla con *"Hecho"* a los dos segundos.
```js
const tarea = new ______((______, reject) => {
    setTimeout(() => resolve("Hecho"), ______);
});
```

**7.72** Completa para borrar el post 1.
```js
fetch("https://jsonplaceholder.typicode.com/posts/1", { method: "______" });
```

**7.73** Completa para pedir solo los posts del usuario 2 (con un parámetro en la URL).
```js
fetch("https://jsonplaceholder.typicode.com/posts______userId=______");
```

## Más errores

**7.74** Sale *"res.json is not a function"*. ¿Por qué?
```js
async function cargar() {
    const res = fetch("datos/pistas.json");
    const pistas = await res.json();
}
```

**7.75** ¿Qué le falta a esta cadena? ¿Qué pasa si no hay conexión?
```js
fetch(url).then(res => res.json()).then(datos => console.log(datos));
```

**7.76** `JSON.parse` falla con este texto. Encuentra los tres errores y escríbelo bien.
```js
const texto = "{'nombre': 'Eva', edad: 30,}";
```

## Más código

**7.77** Escribe un botón *Cargar más* que pida los posts de jsonplaceholder de 10 en 10 (`?_start=0&_limit=10`, `?_start=10&_limit=10`…) y los añada al final de la lista.

**7.78** Escribe un formulario que envíe un comentario por POST con `fetch` a `https://jsonplaceholder.typicode.com/comments`, desactive el botón mientras se envía y muestre el `id` que devuelve el servidor.

---

# ✅ Soluciones

**7.18** 1-b · 2-b · 3-b · 4-b · 5-c · 6-b · 7-c · 8-d · 9-b · 10-b · 11-b · 12-b · 13-b · 14-b.

**7.19**
1. **V.** La asincronía la gestiona el navegador con el bucle de eventos.
2. **F.** Lo pone en la cola: se ejecuta cuando termine todo el código síncrono.
3. **V.**
4. **F.** Las funciones (y `undefined`) se ignoran.
5. **F.** Una promesa solo cambia de estado una vez: de pendiente a cumplida o a rechazada.
6. **V.**
7. **V.**
8. **V.**
9. **F.** Los navegadores bloquean las peticiones desde `file://`: hay que usar un servidor (Live Server).
10. **V.**
11. **V.**
12. **F.** Los devuelve en el **orden del array**, aunque terminen en otro orden.

**7.20** La **pila de llamadas** guarda las funciones que se están ejecutando. Cuando se pide algo lento (un temporizador, una petición), el navegador lo hace aparte y, al terminar, pone su callback en la **cola de tareas** (las promesas van a una cola de *microtareas* con prioridad). El **bucle de eventos** mira continuamente: cuando la pila está vacía, saca la siguiente tarea de la cola y la ejecuta. Así un solo hilo no se bloquea esperando.

**7.21** **Pendiente** (*pending*, aún sin resultado), **cumplida** (*fulfilled*, con un valor) y **rechazada** (*rejected*, con un error).
```js
const tirada = new Promise((resolve, reject) => {
    const n = Math.floor(Math.random() * 6) + 1;
    if (n > 1) resolve(n);
    else reject(new Error("Ha salido 1"));
});
tirada.then(n => console.log(n)).catch(e => console.log(e.message));
```

**7.22** **Callbacks:** se pasa una función que se llamará al terminar; si una tarea depende de otra, se anidan y se forma el *callback hell* (una pirámide de funciones dentro de funciones, difícil de leer y de controlar errores). **Promesas:** un objeto que representa el resultado futuro; se encadenan con `.then()` y los errores se tratan en un solo `.catch()`. **`async/await`:** escribe el código de promesas como si fuera síncrono, línea a línea, con `try…catch`; es lo más legible.

**7.23** JSON es un formato de **texto** para intercambiar datos. Reglas: claves siempre entre **comillas dobles**; textos con comillas dobles; sin comas al final; sin comentarios. Tipos: texto, número, booleano, `null`, objeto y array. Diferencias con un objeto de JavaScript: es texto (no un objeto), no admite funciones, `undefined`, fechas ni comillas simples.

**7.24** **GET** pide datos; **POST** crea un recurso; **PUT** lo sustituye entero; **PATCH** cambia una parte; **DELETE** lo borra. Códigos: **1xx** información; **2xx** éxito (200 OK, 201 Creado); **3xx** redirección (301, 304); **4xx** error del cliente (400 petición mal hecha, 401 sin autenticar, 403 prohibido, 404 no encontrado); **5xx** error del servidor (500).

**7.25** 1) `const xhr = new XMLHttpRequest();` crea el objeto. 2) `xhr.open("GET", url)` prepara la petición (método y dirección). 3) `xhr.onload = () => { … }` (o `onreadystatechange` comprobando `readyState === 4`) define qué hacer con la respuesta. 4) `xhr.send()` la envía (con el cuerpo si es POST). 5) Dentro, `xhr.status` da el código (200…) y `xhr.responseText` el texto de la respuesta, que se convierte con `JSON.parse`.

**7.26** Por seguridad, el navegador solo deja leer respuestas del **mismo origen** (protocolo, dominio y puerto) que la página. Un servidor de otro origen tiene que permitirlo expresamente con la cabecera `Access-Control-Allow-Origin`. Si no la envía, `fetch` falla con un error de CORS (y no es un fallo del código JavaScript, sino de la configuración del servidor).

**7.27** `ok`: `true` si el estado es 200-299. `status` / `statusText`: el código y su texto (`404`, `"Not Found"`). `headers`: las cabeceras (`res.headers.get("Content-Type")`). `json()`: lee el cuerpo y lo convierte en objeto (devuelve una promesa). `text()`: lo lee como texto (también una promesa). El cuerpo solo se puede leer una vez.

**7.28** `Promise.all`: espera a **todas**; da un array con los resultados o rechaza con el **primer** error. `Promise.allSettled`: espera a todas y da el estado de cada una (`fulfilled`/`rejected`), sin rechazar nunca. `Promise.race`: se queda con la **primera que termine**, bien o mal. `Promise.any`: se queda con la **primera que se cumpla**; solo rechaza si fallan todas.

**7.29** Una API REST es un servicio web que ofrece **recursos** (usuarios, posts…) en direcciones fijas y se maneja con los métodos HTTP, normalmente con JSON. Un *endpoint* es cada una de esas direcciones: `GET /users` (todos los usuarios), `GET /users/1` (uno), `GET /posts?userId=1` (filtrados), `POST /posts` (crear), `DELETE /posts/1` (borrar).

**7.30** Mientras carga, un aviso (*"Cargando…"*, una animación) y, si hace falta, desactivar el botón para que no se pulse dos veces. Si falla, un mensaje claro (*"No se han podido cargar los datos. Inténtalo más tarde"*) en lugar de una página vacía o rota. Es importante porque la red puede tardar o fallar, y el usuario tiene que saber qué está pasando.

**7.31** `1`, `5`, `4`, `3`, `2`. Primero todo el código síncrono; después las microtareas (la promesa); después los temporizadores por orden de tiempo.

**7.32** `4` · `number` · `{"a":1,"d":null}` · `[1,"dos"]`.

**7.33** `then: primero`. Una promesa solo se resuelve una vez: las llamadas siguientes se ignoran.

**7.34** `Demasiado: 6` · `Sigue con 10` · `Fin`.

**7.35** `A`, `D`, `B`, `C`. Hasta el primer `await` la función se ejecuta de forma síncrona; después sigue el código de fuera.

**7.36** `Gana dos` (a los 100 ms) y después `["uno", "dos", "tres"]` (a los 300 ms, en el orden del array).

**7.37** `Error: Sin conexión` y `Siempre`.

**7.38** `false 404` y `Error 404`.

**7.39** `json`, `then`, `length` y `catch`.

**7.40** `async`, `await`, `ok`, `await` y `catch`.

**7.41** `POST`, `application/json` y `stringify`.

**7.42** `XMLHttpRequest`, `open`, `status`, `responseText` y `send`.

**7.43** `datos` es la **promesa**, no el resultado: la petición todavía no ha terminado. Hay que usar los datos dentro del `then` (`.then(d => console.log(d))`) o con `await`.

**7.44** Falta `async`: `async function cargar() { … }`.

**7.45** Con llaves, la flecha necesita `return`: `.then(res => res.json())` o `.then(res => { return res.json(); })`.

**7.46** El `console.log` se ejecuta **antes** de que llegue la respuesta. Todo lo que use los datos debe ir dentro del último `then` (o después de un `await`).

**7.47** El cuerpo tiene que ser **texto** JSON y hay que decir su tipo: `headers: { "Content-Type": "application/json" }` y `body: JSON.stringify({ pista: 2, hora: "10:00" })`.

**7.48**
```js
const esperar = ms => new Promise(resolve => setTimeout(resolve, ms));

async function cuentaAtras() {
    for (const texto of ["3", "2", "1", "¡Ya!"]) {
        console.log(texto);
        if (texto !== "¡Ya!") await esperar(1000);
    }
}
cuentaAtras();
```

**7.49**
```js
async function cargarUsuarios() {
    const ul = document.getElementById("usuarios");
    ul.textContent = "Cargando…";
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Error " + res.status);
        const usuarios = await res.json();
        ul.textContent = "";
        for (const u of usuarios) {
            const li = document.createElement("li");
            li.textContent = `${u.name} · ${u.address.city}`;
            ul.appendChild(li);
        }
    } catch (e) {
        ul.textContent = "No se han podido cargar los usuarios (" + e.message + ")";
    }
}
cargarUsuarios();
```

**7.50**
```js
document.getElementById("buscar").addEventListener("click", async () => {
    const id = document.getElementById("id").value;
    const salida = document.getElementById("post");
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts/" + id);
        if (res.status === 404) { salida.textContent = "No existe"; return; }
        if (!res.ok) throw new Error("Error " + res.status);
        const post = await res.json();
        salida.innerHTML = "";
        const h2 = document.createElement("h2");
        h2.textContent = post.title;
        const p = document.createElement("p");
        p.textContent = post.body;
        salida.append(h2, p);
    } catch (e) {
        salida.textContent = e.message;
    }
});
```

**7.51**
```js
async function cargarTodo() {
    try {
        const [pistas, socios] = await Promise.all([
            fetch("datos/pistas.json").then(r => r.json()),
            fetch("datos/socios.json").then(r => r.json())
        ]);
        console.log(`${pistas.length} pistas y ${socios.length} socios`);
    } catch (e) {
        console.log("Error:", e.message);
    }
}
cargarTodo();
```

**7.52**
```js
function conTiempoLimite(promesa, ms) {
    const limite = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Tiempo agotado")), ms)
    );
    return Promise.race([promesa, limite]);
}
conTiempoLimite(fetch("https://jsonplaceholder.typicode.com/users"), 2000)
    .then(r => console.log("A tiempo", r.status))
    .catch(e => console.log(e.message));
```

**7.53**
```js
async function cargarConCache(url) {
    const guardado = localStorage.getItem(url);
    if (guardado !== null) return JSON.parse(guardado);
    const res = await fetch(url);
    if (!res.ok) throw new Error("Error " + res.status);
    const datos = await res.json();
    localStorage.setItem(url, JSON.stringify(datos));
    return datos;
}
cargarConCache("https://jsonplaceholder.typicode.com/users").then(u => console.log(u.length));
```

**7.54** pendiente · cumplida · rechazada.

**7.55** `json()` · promesa.

**7.56** red · `ok`.

**7.57** `async` · `await`.

**7.58** `JSON.stringify` · `JSON.parse`.

**7.59** 4 · 200.

**7.60** `Content-Type` · `application/json`.

**7.61** `Promise.all` · `Promise.race`.

**7.62** `B`, `C`, `E`, `D`, `A`. La función `async` se ejecuta hasta el `await`; lo que va después es una microtarea (antes que el temporizador).

**7.63** `Promise { 1 }` (una función `async` siempre devuelve una promesa) y después `2`.

**7.64** `["fulfilled", "rejected"]`.

**7.65** `rápida` (la primera que **se cumple**; los rechazos se ignoran).

**7.66** `1`, `3`, `4`, `2`. El cuerpo de la promesa se ejecuta al momento; el `then`, después del código síncrono.

**7.67** `B fallo` y `C` (el primer `then` se salta; después del `catch`, la cadena sigue).

**7.68** `[1, 3]` · `{"id":2,"hecha":false}`.

**7.69** `seguidas`: unos **500 ms**, porque la segunda espera empieza cuando acaba la primera. `aLaVez`: unos **300 ms**, porque las dos esperas corren al mismo tiempo y se espera a la más larga.

**7.70** `onreadystatechange` · `4`.

**7.71** `Promise` · `resolve` · `2000`.

**7.72** `DELETE`.

**7.73** `?` · `2`.

**7.74** Falta `await` delante de `fetch`: `res` es la promesa, no la respuesta. Debe ser `const res = await fetch(…)`.

**7.75** Le falta `.catch(…)`. Sin conexión, la promesa se rechaza, nadie trata el error y el usuario no ve ningún aviso (en la consola sale *Uncaught (in promise)*).

**7.76** Comillas simples, una clave sin comillas y una coma final. Bien: `'{"nombre": "Eva", "edad": 30}'`.

**7.77**
```js
let inicio = 0;
document.getElementById("mas").addEventListener("click", async () => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_start=${inicio}&_limit=10`);
    const posts = await res.json();
    for (const p of posts) {
        const li = document.createElement("li");
        li.textContent = p.title;
        document.getElementById("posts").appendChild(li);
    }
    inicio += 10;
});
```

**7.78**
```js
document.getElementById("comentario").addEventListener("submit", async e => {
    e.preventDefault();
    const boton = e.target.querySelector("button");
    boton.disabled = true;
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/comments", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ body: document.getElementById("texto").value, postId: 1 })
        });
        const creado = await res.json();
        document.getElementById("resultado").textContent = "Comentario enviado con el id " + creado.id;
    } catch (err) {
        document.getElementById("resultado").textContent = "No se ha podido enviar";
    } finally {
        boton.disabled = false;
    }
});
```
