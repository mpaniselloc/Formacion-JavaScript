# NF4 · RA7 · Parte 01 — Síncrono y asíncrono

JavaScript ejecuta **una sola cosa a la vez**. Si una tarea tarda (pedir datos a un servidor, esperar unos segundos), no puede quedarse parado esperando: la página se congelaría. La solución es la **asincronía**: se lanza la tarea, se sigue con lo demás y, cuando termina, se ejecuta una función que habíamos dejado preparada.

- **01-A:** Código síncrono y código asíncrono.
- **01-B:** `setTimeout` y `setInterval`.
- **01-C:** Callbacks y el *callback hell*.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 01-A · Síncrono y asíncrono

## 1. Síncrono: en orden y esperando

En el código **síncrono** cada línea espera a que termine la anterior:

```js
console.log("1. Pido un café");
console.log("2. Me lo sirven");
console.log("3. Me lo tomo");
```

Si una línea tarda mucho (un bucle enorme, una petición síncrona), **todo se bloquea**: no se puede pulsar ningún botón ni hacer scroll.

## 2. Asíncrono: lanzar y seguir

```js
console.log("1. Pido una pizza a domicilio");
setTimeout(() => console.log("3. Llega la pizza"), 2000);
console.log("2. Mientras, pongo la mesa");
```

Salida: `1`, `2` y, dos segundos después, `3`. `setTimeout` **no espera**: deja la función apuntada y el programa sigue.

## 3. ¿Cómo lo hace? El bucle de eventos

| Pieza | Qué hace |
|---|---|
| **Pila de llamadas** | Ejecuta el código, una función tras otra |
| **APIs del navegador** | Se encargan de lo que tarda: temporizadores, peticiones, eventos |
| **Cola de tareas** | Las funciones que ya pueden ejecutarse esperan aquí su turno |
| **Bucle de eventos** | Cuando la pila queda **vacía**, pasa la primera función de la cola a la pila |

Por eso un `setTimeout(f, 0)` se ejecuta **después** de todo el código que hay a continuación: tiene que esperar a que la pila se vacíe.

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");
// A, C, B
```

> 📒
>
> - **Síncrono:** en orden, cada línea espera a la anterior. Lo lento bloquea la página.
> - **Asíncrono:** se lanza la tarea, el programa sigue y una función se ejecuta al terminar.
> - El **bucle de eventos** pasa las funciones de la cola a la pila cuando esta queda vacía.

> ✍️ **Tu turno 1** — En `practica.html`, sin ejecutarlo, escribe en un comentario en qué orden saldrán los mensajes del hueco 1. Después recarga y comprueba.

---

# 01-B · `setTimeout` y `setInterval`

## 4. Los dos temporizadores

| Función | Qué hace | Para pararlo |
|---|---|---|
| `setTimeout(funcion, ms)` | Ejecuta la función **una vez**, pasados `ms` milisegundos | `clearTimeout(id)` |
| `setInterval(funcion, ms)` | La ejecuta **cada** `ms` milisegundos, sin fin | `clearInterval(id)` |

Las dos devuelven un **identificador** (un número) que sirve para cancelarlas.

```js
// Mensaje que se cancela si el usuario pulsa antes de 5 segundos
const aviso = setTimeout(() => alert("¿Sigues ahí?"), 5000);
document.getElementById("aqui").addEventListener("click", () => clearTimeout(aviso));
```

## 5. Una cuenta atrás con `setInterval`

```js
let segundos = 5;
const id = setInterval(() => {
    console.log(segundos);
    segundos--;
    if (segundos < 0) {
        clearInterval(id);              // sin esto, seguiría para siempre
        console.log("¡Despegue!");
    }
}, 1000);
```

**Errores típicos:**
- `setTimeout(saludar(), 1000)` ejecuta `saludar` **ya** y pasa su resultado. Se escribe sin paréntesis: `setTimeout(saludar, 1000)`, o con una flecha: `setTimeout(() => saludar("Eva"), 1000)`.
- Olvidar el `clearInterval`: el intervalo sigue para siempre.
- Pensar que el tiempo es exacto: es el **mínimo**; si la pila está ocupada, se retrasa.

> ✍️ **Tu turno 2** — En el hueco 2, un reloj: al cargar, muestra la hora en `#reloj` cada segundo (`new Date().toLocaleTimeString()`). El botón *Parar* detiene el reloj y el botón *Seguir* lo vuelve a poner en marcha (sin crear dos intervalos a la vez).

---

# 01-C · Callbacks

## 6. Una función que se pasa para "luego"

Un **callback** es una función que se pasa como argumento a otra para que la ejecute **cuando acabe**. Ya los usas: en `addEventListener`, en `setTimeout`, en `forEach`…

```js
function prepararPedido(plato, callback) {
    console.log("Preparando " + plato + "…");
    setTimeout(() => {
        callback(plato + " listo");     // cuando termina, avisa con el resultado
    }, 1500);
}

prepararPedido("paella", resultado => console.log(resultado));
console.log("Mientras, sirvo las bebidas");
// Preparando paella… · Mientras, sirvo las bebidas · (1,5 s) paella listo
```

## 7. Errores con callbacks

Por convenio, muchas funciones pasan al callback **primero el error** y después el resultado:

```js
function leerSocio(id, callback) {
    setTimeout(() => {
        if (id <= 0) callback("Id no válido", null);
        else callback(null, { id, nombre: "Socio " + id });
    }, 500);
}

leerSocio(3, (error, socio) => {
    if (error) console.log("Error: " + error);
    else console.log(socio.nombre);
});
```

## 8. El *callback hell*

Si cada paso necesita el resultado del anterior, los callbacks se anidan unos dentro de otros:

```js
leerSocio(1, (e1, socio) => {
    leerReservas(socio.id, (e2, reservas) => {
        leerPista(reservas[0].pista, (e3, pista) => {
            leerTarifa(pista.tipo, (e4, tarifa) => {
                console.log(tarifa);    // cada vez más a la derecha y con un if de error en cada nivel
            });
        });
    });
});
```

Se lee mal, cuesta tratar los errores y es difícil de cambiar. Las **promesas** (lección 04) y **`async`/`await`** (lección 06) resuelven exactamente esto.

> 📒
>
> - **Callback** = función que se pasa a otra para que la ejecute al terminar.
> - Convenio: `callback(error, resultado)`.
> - Muchos callbacks encadenados = *callback hell* → promesas y `async`/`await`.

> ✍️ **Tu turno 3** — En el hueco 3, escribe `tirarDado(callback)`: espera un segundo y llama al callback con un número del 1 al 6. Úsala para mostrar el resultado en `#dado`. Después, tira **dos** dados uno detrás de otro (el segundo cuando acabe el primero) y muestra la suma.

---

## 🎯 Preguntas típicas

- *"¿Qué diferencia hay entre código síncrono y asíncrono? Pon un ejemplo."*
- *"¿Qué es un callback?"*
- *"¿En qué orden se muestran estos mensajes?"* (con `setTimeout(…, 0)`).
- *"¿Qué diferencia hay entre `setTimeout` y `setInterval`? ¿Cómo se paran?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Cuenta atrás — `ej1_cuenta_atras.html`
El usuario escribe los segundos y pulsa *Empezar*. Se muestra la cuenta atrás en grande, con botones *Pausa* / *Seguir* y *Reiniciar*. Al llegar a 0, el fondo cambia de color y aparece *"¡Tiempo!"*. No se puede empezar dos veces a la vez.

### Ejercicio 2 · Pedido con callbacks — `ej2_pedido.html`
Tres pasos asíncronos con tiempos distintos: *tomar nota* (1 s), *cocinar* (2 s) y *servir* (1 s). Cada uno es una función con callback y escribe su paso en una lista con la hora. Si el plato está agotado, el paso de cocinar devuelve un error y el pedido se para con un mensaje en rojo.

### Ejercicio 3 · En papel
¿En qué orden salen los mensajes?
```js
console.log(1);
setTimeout(() => console.log(2), 100);
setTimeout(() => console.log(3), 0);
console.log(4);
setTimeout(() => console.log(5), 50);
console.log(6);
```

---

## 🧪 Experimentos

1. Pon un bucle que tarde 3 segundos (`while (Date.now() < inicio + 3000) {}`) después de un `setTimeout(…, 0)`. ¿Cuándo sale el mensaje del temporizador?
2. Escribe `setTimeout(console.log("hola"), 2000)`. ¿Cuándo sale "hola"?
3. Crea dos `setInterval` sin guardar su id. ¿Cómo los paras ahora?

---

## ❓ Preguntas

1. ¿Por qué JavaScript necesita la asincronía si solo hace una cosa a la vez?
2. ¿Qué devuelven `setTimeout` y `setInterval` y para qué sirve?
3. ¿Por qué `setTimeout(f, 0)` no se ejecuta inmediatamente?
4. ¿Qué es el *callback hell* y qué lo soluciona?

---

## ✅ Conclusiones

- Lo que tarda se hace de forma **asíncrona**: se lanza y se sigue.
- `setTimeout` (una vez) y `setInterval` (repetido), y se paran con su id.
- Los **callbacks** avisan de que algo ha terminado, pero anidados se vuelven ilegibles.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1** — El orden es: `Inicio`, `Fin`, `Timeout 0`, `Timeout 1000`. Los dos `setTimeout` esperan a que acabe todo el código síncrono.

**Tu turno 2**
```js
let idReloj = null;
const mostrarHora = () => document.getElementById("reloj").textContent = new Date().toLocaleTimeString();
function arrancar() {
    if (idReloj !== null) return;           // ya está en marcha: no se crea otro
    mostrarHora();
    idReloj = setInterval(mostrarHora, 1000);
}
document.getElementById("parar").addEventListener("click", () => { clearInterval(idReloj); idReloj = null; });
document.getElementById("seguir").addEventListener("click", arrancar);
arrancar();
```

**Tu turno 3**
```js
function tirarDado(callback) {
    setTimeout(() => callback(Math.floor(Math.random() * 6) + 1), 1000);
}
tirarDado(n => document.getElementById("dado").textContent = n);

tirarDado(a => {
    tirarDado(b => {
        document.getElementById("dado").textContent = `${a} + ${b} = ${a + b}`;
    });
});
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Variables `restantes` e `id`. `empezar` comprueba que no haya un intervalo activo; cada segundo resta 1 y pinta; al llegar a 0, `clearInterval` y la clase `fin`. *Pausa* hace `clearInterval` sin poner a cero los segundos, y *Seguir* crea otra vez el intervalo. Ver `ej1_cuenta_atras.html`.

**Ejercicio 2.** `tomarNota(plato, cb)`, `cocinar(plato, cb)` y `servir(plato, cb)`, todas con `setTimeout` y `cb(error, resultado)`. Se encadenan anidadas y en cada nivel se comprueba el error. Ver `ej2_pedido.html`.

**Ejercicio 3.** `1 4 6 3 5 2`: primero todo lo síncrono; después los temporizadores por orden de tiempo.

**Preguntas.** 1) Para no bloquear la página mientras espera algo lento. 2) Un identificador numérico para cancelarlos con `clearTimeout` / `clearInterval`. 3) Porque va a la cola y espera a que la pila quede vacía. 4) Callbacks anidados unos en otros; lo solucionan las promesas y `async`/`await`.
