# NF2 · RA4 · Parte 03 — `forEach`, `map`, `filter`, `reduce` y compañía

Estos métodos **recorren el array por ti**. Tú solo les das una **función** que dice qué hacer con cada elemento. Son los más usados en JavaScript moderno.

- **03-A:** La idea: pasar una función. `forEach`.
- **03-B:** `map`: transformar.
- **03-C:** `filter`: quedarse con algunos.
- **03-D:** `reduce`: reducir a un solo valor.
- **03-E:** `find`, `findIndex`, `some`, `every`. Arrays de objetos.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 03-A · Pasar una función: `forEach`

## 1. La idea

Con `for` escribes **cómo** recorrer. Con estos métodos solo dices **qué hacer** con cada elemento:

```js
const socios = ["Eva", "Toni", "Ana"];

// Con for: tú controlas el índice
for (let i = 0; i < socios.length; i++) {
    console.log(socios[i]);
}

// Con forEach: le das una función y él la llama una vez por elemento
socios.forEach(socio => console.log(socio));
```

La función que pasas como dato se llama **callback** («llámala tú cuando toque»). Recuerda la función flecha: `socio => console.log(socio)` es lo mismo que `function (socio) { console.log(socio); }`.

La función puede recibir **tres datos**: el elemento, su índice y el array completo.

```js
socios.forEach((socio, i) => console.log((i + 1) + ". " + socio));
// 1. Eva
// 2. Toni
// 3. Ana
```

`forEach` **no devuelve nada** (`undefined`) y **no se puede parar** con `break`.

> 📒 `array.forEach((elemento, indice) => { … })` ejecuta la función con cada elemento. No devuelve nada.

---

# 03-B · `map`: transformar

## 2. Un array nuevo del mismo tamaño

`map` pasa cada elemento por la función y **guarda lo que devuelve** en un array nuevo.

```js
const preciosSinIVA = [100, 250, 500];
const preciosConIVA = preciosSinIVA.map(precio => precio * 1.21);

console.log(preciosConIVA);    // [121, 302.5, 605]
console.log(preciosSinIVA);    // [100, 250, 500] → el original no cambia
```

| Vuelta | `precio` | Devuelve |
|---|---|---|
| 1 | 100 | 121 |
| 2 | 250 | 302.5 |
| 3 | 500 | 605 |

**Si usas llaves, necesitas `return`.** Es el error más común:

```js
[1, 2].map(n => n * 2);              // [2, 4]                  ✅
[1, 2].map(n => { return n * 2; });  // [2, 4]                  ✅
[1, 2].map(n => { n * 2; });         // [undefined, undefined]  ❌ falta return
```

> ✍️ **Tu turno 1** — En el hueco 1, con `const socios1 = ["eva", "toni", "ana"];`:
> 1. Muestra con `forEach` cada nombre numerado desde 1.
> 2. Crea con `map` un array con los nombres en mayúsculas.
> 3. Crea con `map` y `join` el texto `<li>eva</li><li>toni</li><li>ana</li>` y ponlo en la lista `#socios`.

---

# 03-C · `filter`: quedarse con algunos

## 3. La función responde sí o no

`filter` devuelve un array nuevo con los elementos para los que la función da `true`.

```js
const edades = [17, 35, 12, 68, 24];

const mayores = edades.filter(edad => edad >= 18);
console.log(mayores);                             // [35, 68, 24]
console.log(edades.filter(e => e > 100));         // [] → si ninguno cumple, array vacío
```

## 4. Encadenar

Como `map` y `filter` devuelven arrays, se pueden poner uno detrás de otro. Se lee de izquierda a derecha:

```js
const importes = [1200, 100, 900, 2000];

const conIVA = importes
    .filter(i => i < 1000)        // [100, 900]
    .map(i => i * 1.21);          // [121, 1089]
console.log(conIVA);
```

> 📒
>
> - **`map`** → mismo número de elementos, **transformados**.
> - **`filter`** → **los mismos** elementos, pero **solo algunos**.

> ✍️ **Tu turno 2** — En el hueco 2, con `const horas = [8, 9, 12, 17, 19, 21];`:
> 1. Guarda en `tarde` las horas a partir de las 17.
> 2. Guarda en `pares` las horas pares.
> 3. Encadena: las horas de mañana (antes de las 14) convertidas en textos como `"8:00"`.

---

# 03-D · `reduce`: un solo valor

## 5. El acumulador

`reduce` recorre el array arrastrando un **acumulador** y devuelve un único valor: una suma, un máximo, un texto…

```
array.reduce((acumulador, elemento) => nuevoAcumulador, valorInicial)
```

```js
const cuotas = [10, 20, 30];
const total = cuotas.reduce((acc, cuota) => acc + cuota, 0);
console.log(total);   // 60
```

| Vuelta | `acc` | `cuota` | Devuelve |
|---|---|---|---|
| 1 | 0 (inicial) | 10 | 10 |
| 2 | 10 | 20 | 30 |
| 3 | 30 | 30 | **60** |

Lo que devuelve cada vuelta es el `acc` de la siguiente. Es el mismo patrón que `let total = 0` y `total += cuota` en un bucle.

```js
const mayor = cuotas.reduce((acc, c) => c > acc ? c : acc, cuotas[0]);   // 30
const media = cuotas.reduce((acc, c) => acc + c, 0) / cuotas.length;     // 20
```

**Pon siempre el valor inicial.** Sin él, `reduce` empieza con el primer elemento y, si el array está vacío, da `TypeError`.

> ✍️ **Tu turno 3** — En el hueco 3, con `const compras = [12, 30, 8, 50];`:
> 1. Suma todas con `reduce`.
> 2. Encadena `filter` y `reduce` para sumar solo las de **más de 10**.
> 3. Haz en un comentario la tabla de vueltas del punto 1.

---

# 03-E · Buscar y comprobar. Arrays de objetos

## 6. `find`, `findIndex`, `some`, `every`

| Método | Pregunta | Devuelve |
|---|---|---|
| `find` | ¿Cuál es el **primero** que cumple? | El elemento, o `undefined` |
| `findIndex` | ¿En qué posición está? | El índice, o `-1` |
| `some` | ¿Cumple **alguno**? | `true` / `false` |
| `every` | ¿Cumplen **todos**? | `true` / `false` |

```js
const notas = [4, 7, 9];
console.log(notas.find(n => n >= 5));        // 7      → solo el primero
console.log(notas.filter(n => n >= 5));      // [7, 9] → todos
console.log(notas.findIndex(n => n >= 5));   // 1
console.log(notas.some(n => n < 5));         // true
console.log(notas.every(n => n >= 5));       // false
```

## 7. Arrays de objetos: lo que usarás de verdad

Cada elemento es un objeto con sus propiedades:

```js
const jugadores = [
    { nombre: "Ana", edad: 17 },
    { nombre: "Toni", edad: 35 },
    { nombre: "Eva", edad: 24 }
];

console.log(jugadores[1].nombre);                               // "Toni"
console.log(jugadores.map(j => j.nombre));                      // ["Ana", "Toni", "Eva"]
console.log(jugadores.filter(j => j.edad >= 18).length);        // 2
console.log(jugadores.find(j => j.nombre === "Eva").edad);      // 24
console.log(jugadores.reduce((acc, j) => acc + j.edad, 0));     // 76

jugadores.sort((a, b) => a.edad - b.edad);                      // por número
jugadores.sort((a, b) => a.nombre.localeCompare(b.nombre));     // por texto
```

## 8. ¿Cuál uso?

| Quiero… | Método |
|---|---|
| Hacer algo con cada uno | `forEach` |
| Transformar todos | `map` |
| Quedarme con algunos | `filter` |
| Un solo resultado (suma, máximo…) | `reduce` |
| El primero que cumpla | `find` |
| Saber si alguno / todos cumplen | `some` / `every` |

> ✍️ **Tu turno 4** — En el hueco 4 tienes el array `productos` (nombre, precio, stock):
> 1. Muestra los nombres de los que tienen stock (`filter` + `map`).
> 2. Busca `"Pala"` con `find` y muestra su precio.
> 3. Comprueba si **alguno** está agotado.
> 4. Calcula el **valor total** del almacén: suma de `precio * stock`.
> 5. Ordénalos del más barato al más caro.

---

## 🎯 Preguntas típicas

- *"Cita y explica `map`, `filter` y `reduce` con un ejemplo de cada uno."*
- *"¿Cuál es el resultado de `preciosConIVA` y por qué? Explica la función de `map`."*
- *"¿Qué método ejecuta una función por cada elemento sin devolver un array?"* → `forEach`.
- *"¿Qué diferencia hay entre `find` y `filter`?"* → el primero que cumple / todos los que cumplen.

---

## 📝 Ejercicios

### Ejercicio 1 · Listado de socios — `ej1_socios.html`
Con un array de 8 socios (`nombre`, `edad`, `cuota`), muestra una tabla ordenada por nombre y debajo: cuántos son mayores de edad, la edad media y la cuota total. Usa los métodos de esta lección, sin `for`.

### Ejercicio 2 · Buscador — `ej2_buscador.html`
Un `input` y un botón **Buscar**. Muestra los socios cuyo nombre **contenga** el texto escrito, sin distinguir mayúsculas. Si no hay ninguno: *"Sin resultados"*.

### Ejercicio 3 · En papel
```js
const n = [3, 8, 1, 6];
const a = n.filter(x => x > 2);
const b = a.map(x => x * 10);
const c = b.reduce((acc, x) => acc + x, 0);
const d = n.find(x => x > 5);
const e = n.every(x => x > 0);
```
¿Cuánto valen `a`, `b`, `c`, `d` y `e`? ¿Ha cambiado `n`?

---

## 🧪 Experimentos

1. `const r = [1, 2].forEach(n => n * 2); console.log(r);` → `undefined`. Para guardar el resultado se usa `map`.
2. `["1", "2", "3"].map(parseInt)` → `[1, NaN, NaN]`. `map` pasa también el **índice**, y `parseInt` lo toma como base. Solución: `.map(t => parseInt(t))`.
3. `[].reduce((a, b) => a + b)` → `TypeError: Reduce of empty array with no initial value`. Añade el `0` final.

---

## ❓ Preguntas

1. ¿Qué es un callback?
2. ¿Qué devuelve `forEach`? ¿Y `map`?
3. Si un array tiene 10 elementos, ¿cuántos tendrá el resultado de `map`? ¿Y el de `filter`?
4. ¿Para qué sirve el segundo parámetro de `reduce`?
5. ¿Qué devuelve `find` si no encuentra nada?

---

## ✅ Conclusiones

- `forEach` **hace**, `map` **transforma**, `filter` **selecciona**, `reduce` **resume**.
- Ninguno de ellos modifica el array original (`sort`, en cambio, sí).
- Con llaves en la función flecha, no olvides el `return`.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
const socios1 = ["eva", "toni", "ana"];
socios1.forEach((s, i) => console.log((i + 1) + ". " + s));
console.log(socios1.map(s => s.toUpperCase()));              // ["EVA", "TONI", "ANA"]
document.getElementById("socios").innerHTML = socios1.map(s => "<li>" + s + "</li>").join("");
```
Sin `join("")`, al meter el array en `innerHTML` aparecerían comas entre los `<li>`.

**Tu turno 2**
```js
const horas = [8, 9, 12, 17, 19, 21];
const tarde = horas.filter(h => h >= 17);                       // [17, 19, 21]
const pares = horas.filter(h => h % 2 === 0);                   // [8, 12]
console.log(tarde, pares);
console.log(horas.filter(h => h < 14).map(h => h + ":00"));     // ["8:00", "9:00", "12:00"]
```

**Tu turno 3**
```js
const compras = [12, 30, 8, 50];
console.log(compras.reduce((acc, c) => acc + c, 0));                      // 100
console.log(compras.filter(c => c > 10).reduce((acc, c) => acc + c, 0));  // 92
// acc: 0 → 12 → 42 → 50 → 100
```

**Tu turno 4**
```js
const productos = [
    { nombre: "Pala", precio: 120, stock: 3 },
    { nombre: "Pelotas", precio: 6, stock: 40 },
    { nombre: "Grip", precio: 4, stock: 0 },
    { nombre: "Mochila", precio: 55, stock: 5 }
];
console.log(productos.filter(p => p.stock > 0).map(p => p.nombre));       // ["Pala", "Pelotas", "Mochila"]
console.log(productos.find(p => p.nombre === "Pala").precio);             // 120
console.log(productos.some(p => p.stock === 0));                          // true
console.log(productos.reduce((acc, p) => acc + p.precio * p.stock, 0));   // 875
productos.sort((a, b) => a.precio - b.precio);
console.log(productos.map(p => p.nombre));                                // ["Grip", "Pelotas", "Mochila", "Pala"]
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** `[...socios].sort(…)` para no cambiar el original, `map` + `join("")` para las filas y `filter`/`reduce` para los totales. Ver `ej1_socios.html`.

**Ejercicio 2.** `socios.filter(s => s.toLowerCase().includes(texto.toLowerCase()))`: se pasan los dos textos a minúsculas antes de comparar.

**Ejercicio 3.** `a = [3, 8, 6]`, `b = [30, 80, 60]`, `c = 170`, `d = 8`, `e = true`. `n` no cambia.

**Preguntas.** 1) Una función que se pasa como dato a otra para que la ejecute. 2) `forEach`, `undefined`; `map`, un array nuevo. 3) `map`, siempre 10; `filter`, entre 0 y 10. 4) Es el valor inicial del acumulador. 5) `undefined`.
