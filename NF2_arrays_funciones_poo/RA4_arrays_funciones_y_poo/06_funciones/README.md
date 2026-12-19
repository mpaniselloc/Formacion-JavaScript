# NF2 · RA4 · Parte 06 — Funciones a fondo

En el NF1 aprendiste lo básico: declarar, llamar y devolver. Aquí completas el tema: las funciones **que ya trae JavaScript**, todas las formas de **escribir las tuyas** y qué es un **callback**.

- **06-A:** Funciones predefinidas.
- **06-B:** Declarar y llamar: parámetros, valores por defecto, rest y expresiones.
- **06-C:** Funciones flecha.
- **06-D:** Callbacks y `setTimeout`.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 06-A · Funciones predefinidas

## 1. Qué son

Las funciones **predefinidas** (o **nativas**) ya vienen hechas en JavaScript: solo hay que llamarlas. Son útiles porque **ahorran código**, están **probadas** y funcionan igual en todos los navegadores.

| Función | Para qué sirve | Ejemplo | Resultado |
|---|---|---|---|
| `parseInt(t)` | Texto → entero | `parseInt("100px")` | `100` |
| `parseFloat(t)` | Texto → decimal | `parseFloat("3.5kg")` | `3.5` |
| `Number(x)` | Convierte **todo** el valor a número | `Number("100px")` | `NaN` |
| `isNaN(x)` | ¿**No** es un número? | `isNaN("abc")` | `true` |
| `String(x)` | Cualquier valor → texto | `String(25)` | `"25"` |
| `setTimeout(f, ms)` | Ejecuta `f` **una vez** pasado un tiempo | `setTimeout(avisar, 2000)` | |
| `setInterval(f, ms)` | Ejecuta `f` **cada** cierto tiempo | `setInterval(tic, 1000)` | |
| `encodeURIComponent(t)` | Prepara un texto para una URL | `encodeURIComponent("a b")` | `"a%20b"` |

También son predefinidas `alert`, `prompt` y `confirm`, que aporta el navegador.

## 2. `parseInt`: cómo lee

`parseInt` lee **de izquierda a derecha** y se para en el primer carácter que no es un dígito. Se salta los espacios del principio:

```js
console.log(parseInt("100px"));      // 100 → se para en la "p"
console.log(parseInt("   34.56"));   // 34  → ignora los espacios y se para en el punto
console.log(parseInt("x100"));       // NaN → el PRIMER carácter ya no es un número
```

## 3. Comprobar si un dato es un número

`isNaN` tiene una trampa: el texto vacío y los espacios se convierten en `0`, así que **parecen** números.

```js
console.log(isNaN("12"));     // false → es un número
console.log(isNaN("hola"));   // true
console.log(isNaN(""));       // false ❌ ¡pero está vacío!

function esNumero(dato) {
    return dato.trim() !== "" && !isNaN(dato);   // ni vacío ni "no número"
}
```

> ✍️ **Tu turno 1** — En el hueco 1:
> 1. Predice y comprueba: `parseInt("7.9 kg")`, `Number("7.9 kg")`, `parseFloat("7.9 kg")`, `parseInt("kg 7")`, `Number("")`.
> 2. Escribe la función `comprobar()` para el `input` y el botón de la página: muestra en `#salida1` *"Es un número"* o *"No es un número"*. Pruébala con `12`, `-3.5`, `hola`, vacío y un espacio.

---

# 06-B · Declarar y llamar

## 4. Repaso rápido

```js
function precioPista(horas, tarifa) {   // DECLARAR, con 2 parámetros
    return horas * tarifa;              // devuelve el resultado y termina
}

const total = precioPista(2, 8);        // LLAMAR, con 2 argumentos
console.log(total);                     // 16
```

Si falta un argumento, su parámetro vale `undefined`. Si sobran, se ignoran.

## 5. Valores por defecto

```js
function saludar(nombre = "invitado") {
    return "Hola, " + nombre;
}
console.log(saludar("Eva"));   // Hola, Eva
console.log(saludar());        // Hola, invitado
```

## 6. Parámetros rest: un número cualquiera de argumentos

Con `...` delante del **último** parámetro, todos los argumentos que queden se juntan en un **array**:

```js
function sumar(...numeros) {
    return numeros.reduce((acc, n) => acc + n, 0);
}
console.log(sumar(1, 2));          // 3
console.log(sumar(1, 2, 3, 4));    // 10
```

Son los mismos tres puntos que el **spread**, pero al revés: **rest junta** (en la declaración) y **spread separa** (en la llamada: `sumar(...[1, 2, 3])`).

## 7. Devolver varios valores

`return` devuelve **un** valor, pero puede ser un array o un objeto:

```js
function analizar(notas) {
    const suma = notas.reduce((acc, n) => acc + n, 0);
    return { media: suma / notas.length, maxima: Math.max(...notas) };
}
const { media, maxima } = analizar([6, 9, 3]);   // desestructurar: saca las dos propiedades
console.log(media, maxima);                       // 6 9
```

## 8. Declarada, expresión y flecha

```js
function doble1(n) { return n * 2; }              // 1. Declarada: se eleva, se puede llamar antes
const doble2 = function (n) { return n * 2; };    // 2. Expresión: función anónima en una variable
const doble3 = n => n * 2;                        // 3. Flecha
```

> 📒
>
> - **Parámetro** = en la declaración; **argumento** = en la llamada.
> - `(x = 0)` valor por defecto · `(...lista)` todos los que lleguen.
> - Solo la **declarada** se puede llamar antes de su línea (hoisting).

> ✍️ **Tu turno 2** — En el hueco 2:
> 1. `precioFinal(precio, descuento = 0)`: aplica el descuento en %. Pruébala con `(100)` y con `(100, 20)`.
> 2. `media(...numeros)`: devuelve la media, o `0` si no recibe ninguno.
> 3. `estadisticas(numeros)`: recibe un array y devuelve un **objeto** con `minimo` y `maximo`.

---

# 06-C · Funciones flecha

## 9. De larga a corta

```js
function potencia(base, exponente) {
    return base ** exponente;
}

const potencia2 = (base, exponente) => { return base ** exponente; };   // sin "function"
const potencia3 = (base, exponente) => base ** exponente;               // una sola expresión: sin llaves ni return
```

| Caso | Escritura |
|---|---|
| Sin parámetros | `() => 5` |
| Un parámetro | `n => n * 2` |
| Varios | `(a, b) => a + b` |
| Varias líneas | `(a, b) => { const s = a + b; return s; }` |
| Devolver un **objeto** | `n => ({ valor: n })` → con paréntesis |

## 10. Diferencias con las normales

| | `function` | Flecha |
|---|---|---|
| Se eleva (hoisting) | Sí, la declarada | No |
| Tiene su propio `this` | Sí | **No**: usa el de fuera |
| Se puede usar con `new` | Sí | No |
| Ideal para | Métodos de objetos, funciones principales | **Callbacks** cortos: `map`, `filter`… |

Verás qué significa `this` en la Parte 07.

> ✍️ **Tu turno 3** — En el hueco 3, reescribe como flecha, lo más corto posible:
> ```js
> function esPar(n) { return n % 2 === 0; }
> function areaPista(largo, ancho) { return largo * ancho; }
> function crearSocio(nombre) { return { nombre: nombre, activo: true }; }
> ```

---

# 06-D · Callbacks y `setTimeout`

## 11. Una función como dato

En JavaScript una función es un **valor**: se puede guardar, pasar y devolver. La que se pasa a otra para que la ejecute es un **callback**. Es como dejar tu teléfono en la recepción: «cuando se quede libre la pista, **llámame**».

```js
function operar(a, b, operacion) {     // operacion es una función
    return operacion(a, b);            // aquí se ejecuta
}

console.log(operar(5, 3, (x, y) => x + y));   // 8
console.log(operar(5, 3, (x, y) => x * y));   // 15
```

**Se pasa sin paréntesis:** `avisar` es la función; `avisar()` es **ejecutarla ya**.

```js
setTimeout(avisar, 2000);     // ✅ la ejecuta dentro de 2 segundos
setTimeout(avisar(), 2000);   // ❌ la ejecuta ahora mismo
```

## 12. `setTimeout` con 0 milisegundos

```js
console.log("1. Inicio");
setTimeout(() => console.log("3. Callback"), 0);
console.log("2. Fin");
// 1. Inicio
// 2. Fin
// 3. Callback
```

¿Por qué sale el último, si espera **0 ms**? Porque JavaScript hace **una sola cosa a la vez**. `setTimeout` deja el callback en una **cola de espera**, y esa cola no se atiende hasta que **termina todo el código** que se está ejecutando.

## 13. Parar un temporizador

```js
let segundos = 3;
const id = setInterval(() => {
    console.log(segundos);
    segundos--;
    if (segundos === 0) { clearInterval(id); }   // se para con el id que devolvió
}, 1000);
// 3, 2, 1
```

> 📒
>
> - **Callback** = función que se pasa a otra para que la llame. **Sin paréntesis.**
> - `setTimeout` → una vez. `setInterval` → repetido, hasta `clearInterval(id)`.
> - Primero todo el código normal; **después**, los callbacks en espera.

> ✍️ **Tu turno 4** — En el hueco 4:
> 1. Predice el orden: `console.log("A"); setTimeout(() => console.log("B"), 100); setTimeout(() => console.log("C"), 0); console.log("D");`
> 2. Escribe `aplicar(lista, funcion)`, que devuelva un array nuevo con la función aplicada a cada elemento (tu propio `map`, con un bucle). Pruébala con `[1, 2, 3]` y `n => n * 10`.

---

## 🎯 Preguntas típicas

- *"¿Qué son las funciones predefinidas y por qué son útiles? Cita y explica cinco."*
- *"¿Qué valores imprime `parseInt("100px")`, `parseInt("   34.56")` y `parseInt("x100")`? ¿Por qué el último es distinto?"*
- *"¿En qué orden salen los tres mensajes y por qué el de `setTimeout` es el último con 0 ms?"*
- *"Convierte esta función en una función flecha."*

---

## 📝 Ejercicios

### Ejercicio 1 · Calculadora con funciones — `ej1_calculadora.html`
Dos `input` y cuatro botones (+, −, ×, ÷). Guarda las cuatro operaciones como **funciones flecha dentro de un objeto** y usa una sola función `calcular(op)`. Valida con `esNumero` y evita dividir entre 0.

### Ejercicio 2 · Cuenta atrás — `ej2_cuenta_atras.html`
Un botón inicia una cuenta atrás de 5 segundos en la página y al terminar muestra *"¡A jugar!"*. Si se pulsa otra vez mientras cuenta, vuelve a empezar (sin dos cuentas a la vez).

### Ejercicio 3 · En papel
```js
const f = (a, b = 2) => a * b;
const g = (...n) => n.length;
console.log(f(5));
console.log(f(5, 3));
console.log(g(1, 2, 3));
console.log(g([1, 2, 3]));
console.log([1, 2, 3].map(n => { n + 1 }));
```

---

## 🧪 Experimentos

1. Llama a `precioPista(2)` sin el segundo argumento → `NaN`: `2 * undefined`.
2. `const crear = n => { valor: n }; console.log(crear(1));` → `undefined`. Las llaves se toman como el cuerpo de la función; faltan los paréntesis.
3. En la cuenta atrás, quita el `clearInterval`. ¿Qué número aparece después del 0?

---

## ❓ Preguntas

1. ¿Qué diferencia hay entre `parseInt("12abc")` y `Number("12abc")`?
2. ¿Por qué `isNaN("")` devuelve `false`?
3. ¿Qué diferencia hay entre rest y spread?
4. ¿Qué es un callback? Pon un ejemplo.
5. ¿Por qué una función flecha no se puede llamar antes de su línea?

---

## ✅ Conclusiones

- **Predefinidas:** `parseInt`, `parseFloat`, `Number`, `isNaN`, `setTimeout`…
- Parámetros por defecto, rest (`...`) y `return` de objetos hacen las funciones más flexibles.
- Flecha de una expresión: `(a, b) => a + b`, sin llaves ni `return`.
- Un **callback** se pasa **sin paréntesis** y se ejecuta cuando le toca.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
console.log(parseInt("7.9 kg"), Number("7.9 kg"), parseFloat("7.9 kg"), parseInt("kg 7"), Number(""));
// 7 NaN 7.9 NaN 0

function comprobar() {
    const dato = document.getElementById("dato").value;
    const esNumero = dato.trim() !== "" && !isNaN(dato);
    document.getElementById("salida1").innerHTML = esNumero ? "Es un número" : "No es un número";
}
```

**Tu turno 2**
```js
function precioFinal(precio, descuento = 0) {
    return precio - precio * descuento / 100;
}
console.log(precioFinal(100), precioFinal(100, 20));   // 100 80

function media(...numeros) {
    if (numeros.length === 0) { return 0; }
    return numeros.reduce((acc, n) => acc + n, 0) / numeros.length;
}
console.log(media(4, 8), media());                     // 6 0

function estadisticas(numeros) {
    return { minimo: Math.min(...numeros), maximo: Math.max(...numeros) };
}
console.log(estadisticas([5, 2, 9]));                  // { minimo: 2, maximo: 9 }
```

**Tu turno 3**
```js
const esPar = n => n % 2 === 0;
const areaPista = (largo, ancho) => largo * ancho;
const crearSocio = nombre => ({ nombre: nombre, activo: true });
console.log(esPar(4), areaPista(20, 10), crearSocio("Eva"));
```

**Tu turno 4** — Orden: **A, D, C, B**. Primero el código normal (A, D) y después los callbacks, el de 0 ms antes que el de 100.
```js
function aplicar(lista, funcion) {
    const resultado = [];
    for (let elemento of lista) {
        resultado.push(funcion(elemento));
    }
    return resultado;
}
console.log(aplicar([1, 2, 3], n => n * 10));          // [10, 20, 30]
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** `const operaciones = { "+": (a, b) => a + b, … }` y luego `operaciones[op](a, b)`: los corchetes eligen la función y los paréntesis la ejecutan. Ver `ej1_calculadora.html`.

**Ejercicio 2.** El id del intervalo se guarda fuera de la función y se hace `clearInterval(id)` **antes** de empezar otra cuenta.

**Ejercicio 3.** `10` · `15` · `3` · `1` (recibe **un** argumento: el array) · `[undefined, undefined, undefined]` (llaves sin `return`).

**Preguntas.** 1) `parseInt` lee hasta donde puede → 12; `Number` exige que todo sea número → `NaN`. 2) Porque `""` se convierte en 0. 3) Rest junta argumentos en un array; spread separa un array en elementos. 4) Una función que se pasa a otra para que la ejecute: `setTimeout(avisar, 1000)`. 5) Porque está en una `const`, que no se puede usar hasta su línea (zona muerta).
