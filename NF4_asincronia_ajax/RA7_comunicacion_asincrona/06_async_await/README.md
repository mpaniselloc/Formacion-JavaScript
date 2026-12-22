# NF4 · RA7 · Parte 06 — async / await

`async` y `await` son una forma de escribir código con promesas que **parece síncrono**: se lee de arriba abajo, sin cadenas de `then`. Por debajo siguen siendo promesas.

- **06-A:** `async` y `await`.
- **06-B:** Errores con `try…catch…finally`.
- **06-C:** En serie o en paralelo.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 06-A · `async` y `await`

## 1. La misma petición, de dos formas

```js
// Con then
function cargarUsuario() {
    fetch("https://jsonplaceholder.typicode.com/users/1")
        .then(r => r.json())
        .then(usuario => console.log(usuario.name));
}

// Con async / await
async function cargarUsuario() {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const usuario = await respuesta.json();
    console.log(usuario.name);
}
```

| Palabra | Qué hace |
|---|---|
| **`async`** delante de una función | La función **siempre devuelve una promesa**. Lo que haga `return` es el valor con el que se cumple |
| **`await`** delante de una promesa | **Pausa la función** hasta que la promesa se cumple y da su valor. Si se rechaza, lanza el error |

## 2. `await` pausa la función, no la página

```js
async function pedir() {
    console.log("2. Empiezo a pedir");
    const r = await fetch("https://jsonplaceholder.typicode.com/users/1");
    console.log("4. Ha llegado la respuesta");
}

console.log("1. Antes");
pedir();
console.log("3. Después: la página sigue");
```

Solo se pausa **la función `async`**; el resto del programa sigue. Por eso sale el 3 antes que el 4.

## 3. Reglas

- `await` solo se puede usar **dentro de una función `async`** (o en el nivel superior de un `<script type="module">`).
- Una función `async` devuelve una promesa: para usar su resultado, hace falta `await` o `.then`.

```js
async function contarUsuarios() {
    const r = await fetch("https://jsonplaceholder.typicode.com/users");
    const usuarios = await r.json();
    return usuarios.length;
}

const n = contarUsuarios();
console.log(n);                                  // Promise {<pending>}  ← no es el número
contarUsuarios().then(n => console.log(n));      // 10
```

Funciona igual con funciones flecha y métodos: `const cargar = async () => { … }`, `async cargar() { … }` en una clase.

> ✍️ **Tu turno 1** — En `practica.html`, escribe `async function cargarUsuario(id)` que pida `https://jsonplaceholder.typicode.com/users/ID` con `await` y pinte en `#ficha` el nombre, el correo y la ciudad (`usuario.address.city`). Llámala al pulsar *Ver* con el número del campo.

---

# 06-B · Errores con `try…catch…finally`

## 4. El mismo `try…catch` de siempre

Si la promesa de un `await` se rechaza, se **lanza** un error, como un `throw`. Se recoge con `try…catch`, y `finally` se ejecuta siempre:

```js
async function cargarUsuario(id) {
    estado.textContent = "Cargando…";
    try {
        const r = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!r.ok) throw new Error("No existe el usuario " + id);   // un 404 no lanza solo
        const usuario = await r.json();
        pintar(usuario);
    } catch (error) {
        estado.textContent = error.message;
    } finally {
        boton.disabled = false;
    }
}
```

| Con promesas | Con `async` / `await` |
|---|---|
| `.then(valor => …)` | `const valor = await …` |
| `.catch(error => …)` | `try { … } catch (error) { … }` |
| `.finally(() => …)` | `finally { … }` |

Lo de `response.ok` **no cambia**: un 404 tampoco lanza error con `await`.

## 5. Ejemplo: usar `await` con `jsonplaceholder`

```js
async function obtenerDatos() {
    try {
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        if (!respuesta.ok) throw new Error("Error " + respuesta.status);
        const datos = await respuesta.json();
        console.log("Título: " + datos.title);
    } catch (error) {
        console.error("Ha fallado: " + error.message);
    }
}
obtenerDatos();
```

> ✍️ **Tu turno 2** — Añade al Tu turno 1 el control de errores: `response.ok`, *"Cargando…"* y `try…catch…finally`. Prueba con el usuario 50, que no existe.

---

# 06-C · En serie o en paralelo

## 6. Uno detrás de otro

Si el segundo paso **necesita** el resultado del primero, van en serie:

```js
async function postsDeUsuario(id) {
    const usuario = await (await fetch(`${API}/users/${id}`)).json();
    const posts = await (await fetch(`${API}/posts?userId=${usuario.id}`)).json();
    return { usuario, posts };
}
```

## 7. A la vez con `Promise.all`

Si las peticiones **no dependen** unas de otras, ponerlas en serie es perder tiempo. Se lanzan a la vez y se espera a todas:

```js
// ✗ En serie: tarda la suma de las tres
const usuarios = await (await fetch(API + "/users")).json();
const posts = await (await fetch(API + "/posts")).json();
const comentarios = await (await fetch(API + "/comments")).json();

// ✓ En paralelo: tarda lo que la más lenta
const [usuarios2, posts2, comentarios2] = await Promise.all([
    fetch(API + "/users").then(r => r.json()),
    fetch(API + "/posts").then(r => r.json()),
    fetch(API + "/comments").then(r => r.json())
]);
```

**Trampa:** `await` dentro de un `forEach` **no espera**: `forEach` no sabe nada de promesas. Para ir en serie, usa `for…of`; para ir en paralelo, `Promise.all(array.map(async x => …))`.

> 📒
>
> - `async` → la función devuelve una promesa. `await` → espera el valor de una promesa.
> - Errores: `try…catch…finally`, y `response.ok` como siempre.
> - Pasos dependientes: en serie. Independientes: `Promise.all`.

> ✍️ **Tu turno 3** — En el hueco 3: al elegir un usuario, carga **a la vez** (`Promise.all`) sus posts (`/posts?userId=N`) y sus tareas (`/todos?userId=N`) y muestra cuántos posts tiene y cuántas tareas pendientes.

---

## 🎯 Preguntas típicas

- *"Reescribe esta cadena de `then` con `async` / `await`."*
- *"Escribe una función asíncrona que obtenga datos de `jsonplaceholder` con `await` y controle los errores."*
- *"¿Qué devuelve una función `async`?"*
- *"¿Dónde se puede usar `await`?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Perfil de un usuario — `ej1_perfil.html`
Un `select` con los usuarios de `jsonplaceholder` (se cargan al abrir). Al elegir uno, se muestran su ficha, sus 5 últimos posts y su álbum de fotos (las 6 primeras miniaturas del primer álbum), todo con `async`/`await`, `Promise.all` donde se pueda, *"Cargando…"* y control de errores.

### Ejercicio 2 · De `then` a `await` — `ej2_reescribir.html`
La página tiene una función escrita con `then` que carga un post y después los comentarios de ese post. Hay que escribir al lado la versión con `async` / `await` y comprobar que las dos muestran lo mismo.

### Ejercicio 3 · En papel
¿Qué sale y en qué orden?
```js
async function f() {
    console.log("B");
    await null;
    console.log("D");
    return "E";
}
console.log("A");
f().then(v => console.log(v));
console.log("C");
```

---

## 🧪 Experimentos

1. Usa `await` fuera de una función `async` en un `<script>` normal. Lee el error. Pon `type="module"` y prueba otra vez.
2. Llama a una función `async` sin `await` y haz `console.log` del resultado.
3. Mide con `console.time` / `console.timeEnd` las tres peticiones en serie y con `Promise.all`.

---

## ❓ Preguntas

1. ¿Qué devuelve siempre una función `async`?
2. ¿Qué hace exactamente `await`? ¿Bloquea la página?
3. ¿Cómo se tratan los errores con `async` / `await`?
4. ¿Por qué no funciona `await` dentro de un `forEach`?
5. ¿Cuándo conviene usar `Promise.all` con `await`?

---

## ✅ Conclusiones

- `async` / `await` es otra forma de escribir promesas, más fácil de leer.
- Errores con `try…catch…finally`; `response.ok` sigue siendo necesario.
- En serie si dependen unas de otras; en paralelo (`Promise.all`) si no.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1** (con el Tu turno 2 ya incluido)
```js
const ficha = document.getElementById("ficha");
const boton = document.getElementById("ver");

async function cargarUsuario(id) {
    ficha.textContent = "Cargando…";
    boton.disabled = true;
    try {
        const r = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!r.ok) throw new Error("No existe el usuario " + id);
        const u = await r.json();
        ficha.innerHTML = `<b>${u.name}</b><br>${u.email}<br>${u.address.city}`;
    } catch (error) {
        ficha.textContent = error.message;
    } finally {
        boton.disabled = false;
    }
}

boton.addEventListener("click", () => cargarUsuario(document.getElementById("id").value));
```

**Tu turno 3**
```js
const API = "https://jsonplaceholder.typicode.com";
document.getElementById("usuario").addEventListener("change", async (e) => {
    const id = e.target.value;
    const salida = document.getElementById("salida3");
    salida.textContent = "Cargando…";
    try {
        const [posts, tareas] = await Promise.all([
            fetch(`${API}/posts?userId=${id}`).then(r => r.json()),
            fetch(`${API}/todos?userId=${id}`).then(r => r.json())
        ]);
        salida.textContent = `${posts.length} posts · ${tareas.filter(t => !t.completed).length} tareas pendientes`;
    } catch (error) {
        salida.textContent = "Error: " + error.message;
    }
});
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Una función `pedir(ruta)` con `await fetch`, `ok` y `json`. Al elegir: `Promise.all([pedir("/users/N"), pedir("/posts?userId=N"), pedir("/albums?userId=N")])` y después, en serie porque necesita el álbum, `pedir("/photos?albumId=" + albumes[0].id)`. Ver `ej1_perfil.html`.

**Ejercicio 2.** Cada `then` pasa a ser una línea con `await`, y el `catch`, un `try…catch`. Ver `ej2_reescribir.html`.

**Ejercicio 3.** `A`, `B`, `C`, `D`, `E`. La función se ejecuta en el acto hasta el primer `await`, y el resto espera a que termine el código síncrono.

**Preguntas.** 1) Una promesa. 2) Pausa la función `async` hasta que la promesa se cumple y devuelve su valor; la página no se bloquea. 3) Con `try…catch…finally`. 4) Porque `forEach` no espera a las promesas que devuelve su función. 5) Cuando hay varias peticiones que no dependen unas de otras.
