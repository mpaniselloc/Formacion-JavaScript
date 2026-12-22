# NF4 · RA7 · Parte 04 — Promesas

Una **promesa** es un objeto que representa un resultado que **todavía no tienes**, pero que llegará más adelante (o fallará). En lugar de pasar un callback a la función, la función **devuelve** la promesa y tú decides qué hacer con ella con `.then()` y `.catch()`. Así se acaba el *callback hell*.

- **04-A:** Qué es una promesa y cómo se crea.
- **04-B:** `then`, `catch` y `finally`.
- **04-C:** Encadenar y combinar promesas.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 04-A · Qué es una promesa

## 1. Los tres estados

| Estado | Significa | Pasa a… |
|---|---|---|
| **pending** (pendiente) | Todavía no ha terminado | Cumplida o rechazada |
| **fulfilled** (cumplida) | Ha ido bien: tiene un **valor** | — (ya no cambia) |
| **rejected** (rechazada) | Ha fallado: tiene un **motivo** (error) | — (ya no cambia) |

Una promesa solo cambia de estado **una vez**.

## 2. Crear una promesa

```js
const promesa = new Promise((resolve, reject) => {
    // aquí va la tarea que tarda
    setTimeout(() => {
        const pistaLibre = Math.random() > 0.3;
        if (pistaLibre) resolve("Reserva confirmada");     // → cumplida, con este valor
        else reject(new Error("No quedan pistas"));         // → rechazada, con este error
    }, 1000);
});
```

- `new Promise` recibe una función con dos parámetros: **`resolve`** (llámala si va bien, con el resultado) y **`reject`** (llámala si falla, con el error).
- Lo habitual es escribir una **función que devuelve** la promesa:

```js
function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
esperar(2000).then(() => console.log("Han pasado 2 segundos"));
```

---

# 04-B · `then`, `catch` y `finally`

## 3. Recoger el resultado

```js
reservar("Central")
    .then(mensaje => console.log("Bien: " + mensaje))     // si se cumple: recibe el valor
    .catch(error => console.log("Mal: " + error.message)) // si se rechaza: recibe el error
    .finally(() => console.log("Petición terminada"));    // siempre, al final
```

| Método | Se ejecuta… | Recibe |
|---|---|---|
| `.then(funcion)` | Si la promesa se **cumple** | El valor del `resolve` |
| `.catch(funcion)` | Si se **rechaza**, o si salta un error en algún `then` anterior | El error |
| `.finally(funcion)` | **Siempre**, vaya bien o mal | Nada |

**El papel de `.catch`:** recoge **cualquier** error de la cadena que haya por encima: un `reject`, un fallo de red, un `throw` o un error de programación dentro de un `then`. Sin `catch`, el error queda como *"Uncaught (in promise)"* en la consola y el usuario no ve nada.

`finally` sirve para lo que hay que hacer en los dos casos: quitar el *"Cargando…"*, volver a activar un botón…

## 4. Promesas frente a callbacks

| | Callbacks | Promesas |
|---|---|---|
| Cómo se recibe el resultado | Se pasa una función **a** la tarea | La tarea **devuelve** un objeto |
| Varios pasos seguidos | Anidados (*callback hell*) | En cadena, uno debajo de otro |
| Errores | Un `if (error)` en cada nivel | **Un** `catch` para toda la cadena |

> ✍️ **Tu turno 1** — En `practica.html`, escribe `tirarDado()` que **devuelva una promesa**: espera un segundo y, si sale 1, la rechaza con *"¡Has sacado un 1!"*; si no, la cumple con el número. Úsala con `then`, `catch` y `finally` (este último vuelve a activar el botón).

---

# 04-C · Encadenar y combinar

## 5. Encadenar `then`

Lo que **devuelve** un `then` le llega al `then` siguiente. Si devuelve una **promesa**, el siguiente espera a que se cumpla:

```js
leerSocio(1)
    .then(socio => leerReservas(socio.id))       // devuelve otra promesa
    .then(reservas => leerPista(reservas[0].pista))
    .then(pista => console.log(pista.nombre))
    .catch(error => console.log("Algo falló: " + error.message));
```

El mismo *callback hell* de la lección 01, pero plano y con **un solo** `catch`.

**Error típico:** olvidar el `return` dentro de un `then` con llaves. Entonces el siguiente `then` recibe `undefined` y no espera:

```js
.then(socio => { leerReservas(socio.id); })          // ✗ no devuelve nada
.then(socio => { return leerReservas(socio.id); })   // ✓
.then(socio => leerReservas(socio.id))               // ✓ flecha sin llaves: devuelve sola
```

## 6. Varias promesas a la vez

| Método | Se cumple cuando… | Se rechaza cuando… |
|---|---|---|
| `Promise.all([p1, p2, p3])` | **Todas** se cumplen → array con los valores, en orden | **Una** se rechaza |
| `Promise.allSettled([…])` | Todas terminan, bien o mal → array con el estado de cada una | Nunca |
| `Promise.race([…])` | La **primera** que termine, con su resultado | La primera que termine es un fallo |
| `Promise.any([…])` | La primera que se **cumpla** | Todas fallan |

```js
Promise.all([esperar(1000).then(() => "A"), esperar(500).then(() => "B")])
    .then(valores => console.log(valores));      // ["A", "B"] al cabo de 1 s (no 1,5 s)
```

`Promise.all` lanza las tareas **a la vez**: tarda lo que la más lenta, no la suma.

> 📒
>
> - Promesa: pendiente → cumplida (`resolve`) o rechazada (`reject`).
> - `.then` (bien), `.catch` (cualquier error de la cadena), `.finally` (siempre).
> - Encadenar: cada `then` **devuelve** lo que recibe el siguiente.
> - `Promise.all` = varias a la vez; falla si falla una.

> ✍️ **Tu turno 2** — En el hueco 2: tira **tres** dados a la vez con `Promise.all` y muestra los tres valores y la suma. Si alguno saca un 1, muestra el error. Después cambia a `Promise.allSettled` y muestra cuántos salieron bien.

---

## 🎯 Preguntas típicas

- *"Explica el papel de `.catch` en una cadena de promesas."*
- *"¿Qué estados puede tener una promesa?"*
- *"¿Qué diferencia hay entre usar callbacks y usar promesas?"*
- *"¿Qué hace `Promise.all`?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Sorteo de pistas — `ej1_sorteo.html`
Una función `sortear(pareja)` devuelve una promesa que tarda entre 0,5 y 2 segundos y se cumple con una pista al azar, o se rechaza si la pareja está sancionada. Un botón sortea para una pareja (`then`/`catch`/`finally`) y otro para todas a la vez con `Promise.allSettled`, mostrando quién tiene pista y quién no.

### Ejercicio 2 · Carrera — `ej2_carrera.html`
Cuatro "corredores" son promesas con tiempos al azar. Una barra de cada uno avanza con CSS mientras tanto; `Promise.race` anuncia el ganador y `Promise.all` muestra la clasificación completa cuando llegan todos.

### Ejercicio 3 · En papel
¿Qué sale y en qué orden?
```js
console.log("A");
Promise.resolve(1)
    .then(n => { console.log("B", n); return n * 2; })
    .then(n => { console.log("C", n); throw new Error("fallo"); })
    .then(n => console.log("D", n))
    .catch(e => console.log("E", e.message))
    .finally(() => console.log("F"));
console.log("G");
```

---

## 🧪 Experimentos

1. Escribe `const p = esperar(3000); console.log(p);` y mira el estado en la consola. Vuelve a escribir `p` pasados 3 segundos.
2. Quita el `.catch` del Tu turno 1 y saca un 1. Lee el mensaje de la consola.
3. Pon un `return` delante de una promesa dentro de un `then`, y quítalo. ¿Qué recibe el siguiente `then`?

---

## ❓ Preguntas

1. ¿Qué significan `resolve` y `reject`?
2. ¿Cuándo se ejecuta `finally`? Pon un uso típico.
3. ¿Por qué con promesas basta un solo `catch` para varios pasos?
4. ¿Qué diferencia hay entre `Promise.all` y `Promise.allSettled`?

---

## ✅ Conclusiones

- Una promesa es un resultado futuro: se cumple o se rechaza, una sola vez.
- `then` / `catch` / `finally`, en cadena y con un solo `catch` al final.
- `Promise.all`, `allSettled`, `race` y `any` combinan varias.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
function tirarDado() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const n = Math.floor(Math.random() * 6) + 1;
            if (n === 1) reject(new Error("¡Has sacado un 1!"));
            else resolve(n);
        }, 1000);
    });
}

const boton = document.getElementById("tirar");
boton.addEventListener("click", () => {
    boton.disabled = true;
    tirarDado()
        .then(n => document.getElementById("salida1").textContent = "Has sacado un " + n)
        .catch(e => document.getElementById("salida1").textContent = e.message)
        .finally(() => boton.disabled = false);
});
```

**Tu turno 2**
```js
document.getElementById("tres").addEventListener("click", () => {
    Promise.all([tirarDado(), tirarDado(), tirarDado()])
        .then(v => document.getElementById("salida2").textContent = v.join(" + ") + " = " + (v[0] + v[1] + v[2]))
        .catch(e => document.getElementById("salida2").textContent = e.message);

    Promise.allSettled([tirarDado(), tirarDado(), tirarDado()])
        .then(r => console.log(r.filter(x => x.status === "fulfilled").length + " salieron bien"));
});
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** `sortear` crea la promesa con un `setTimeout` de tiempo aleatorio y llama a `reject` si la pareja está en la lista de sancionadas. `Promise.allSettled(parejas.map(sortear))` devuelve `{ status, value }` o `{ status, reason }` para cada una. Ver `ej1_sorteo.html`.

**Ejercicio 2.** Cada corredor es `esperar(tiempo).then(() => nombre)`; las barras usan una transición CSS de esa misma duración. Ver `ej2_carrera.html`.

**Ejercicio 3.** `A`, `G`, `B 1`, `C 2`, `E fallo`, `F`. La `D` no sale porque el error salta directamente al `catch`, y todo lo de las promesas va después del código síncrono.

**Preguntas.** 1) Las funciones para cumplir la promesa con un valor o rechazarla con un error. 2) Siempre, vaya bien o mal; por ejemplo, para quitar el "Cargando…". 3) Porque un error en cualquier paso salta los `then` que quedan hasta el primer `catch`. 4) `all` falla en cuanto falla una; `allSettled` espera a todas y da el estado de cada una.
