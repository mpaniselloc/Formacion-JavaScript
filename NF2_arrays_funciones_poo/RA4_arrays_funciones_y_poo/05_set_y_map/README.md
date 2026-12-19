# NF2 · RA4 · Parte 05 — Colecciones: `Set` y `Map`

Una **colección** es una estructura que guarda y maneja **varios valores**. Ya conoces dos: los **arrays** y los **objetos**. ES6 añadió otras dos: `Set`, que no admite repetidos, y `Map`, un asociativo mejorado.

- **05-A:** `Set`: valores únicos.
- **05-B:** `Map`: clave → valor con cualquier tipo de clave.
- **05-C:** ¿Cuál elijo?

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 05-A · `Set`

## 1. Una lista de invitados sin repetidos

Si alguien ya está apuntado y vuelve a apuntarse, no pasa nada: sigue estando una sola vez. Eso es un `Set`.

```js
let nombres = new Set(["Ana", "Carlos", "Ana", "Lucía"]);

console.log(nombres.size);            // 3 → la segunda "Ana" se ignora
nombres.add("Pedro");                 // añadir
nombres.add("Pedro");                 // ya está: se ignora, sin error
console.log(nombres.has("Carlos"));   // true → ¿está?
nombres.delete("Lucía");              // borrar

for (let nombre of nombres) {
    console.log(nombre);              // Ana, Carlos, Pedro
}
```

| Para… | `Set` | Array |
|---|---|---|
| Saber cuántos hay | `.size` | `.length` |
| Añadir | `.add(x)` | `.push(x)` |
| ¿Está? | `.has(x)` | `.includes(x)` |
| Borrar un valor | `.delete(x)` | `splice` con su índice |
| Leer por posición | No se puede | `lista[0]` |

## 2. Quitar duplicados de un array

Es su uso más habitual, y cabe en una línea: array → `Set` → array.

```js
let lista = ["Ana", "Carlos", "Ana", "Tania", "Carlos"];
let unicos = [...new Set(lista)];
console.log(unicos);   // ["Ana", "Carlos", "Tania"]
```

> 📒 `new Set(array)` elimina los repetidos; `[...set]` lo vuelve a convertir en array.

> ✍️ **Tu turno 1** — En el hueco 1:
> 1. Con `let visitas = ["Eva", "Leo", "Eva", "Ana", "Leo", "Eva"];`, muestra cuántas visitas hubo y cuántas **personas distintas** vinieron.
> 2. Muestra los nombres sin repetir, ordenados y separados por comas.
> 3. Comprueba si vino `"Marta"`.

---

# 05-B · `Map`

## 3. Un asociativo mejorado

```js
let puntos = new Map();

puntos.set("Eva", 95);                // añadir (o cambiar, si la clave ya existe)
puntos.set("Leo", 80);
puntos.set(42, "clave numérica");     // la clave puede ser de CUALQUIER tipo

console.log(puntos.get("Eva"));       // 95
console.log(puntos.get("Ana"));       // undefined → no existe
console.log(puntos.has("Leo"));       // true
console.log(puntos.size);             // 3
puntos.delete(42);

for (let [clave, valor] of puntos) {
    console.log(`${clave} → ${valor}`);
}
// Eva → 95
// Leo → 80
```

También se puede crear ya relleno, con un array de parejas:

```js
let precios = new Map([["pala", 120], ["grip", 4]]);
```

**Error habitual:** `puntos["Eva"]` **no** funciona con un `Map`. Siempre `get` y `set`.

## 4. Objeto frente a `Map`

| | Objeto `{ }` | `new Map()` |
|---|---|---|
| Tipo de clave | Solo texto (o `symbol`) | **Cualquiera**: número, booleano, objeto… |
| Cuántos elementos | `Object.keys(obj).length` | `mapa.size` |
| Recorrer | `for…in` u `Object.entries` | `for…of` o `forEach` directamente |
| Orden | Las claves numéricas van primero | El de inserción, siempre |
| Añadir y borrar mucho | Menos eficiente | Más eficiente |
| JSON | Se convierte directamente | Hay que convertirlo antes |
| Úsalo para | **Representar una cosa**: un socio, un coche | **Una colección que cambia**: contador, caché, índice |

Con un objeto, las claves `1` y `"1"` son la misma; con un `Map`, son distintas.

> ✍️ **Tu turno 2** — En el hueco 2:
> 1. Crea un `Map` llamado `stock2` con `"pelotas" → 40` y `"grips" → 15`.
> 2. Se venden 5 pelotas: actualiza su valor usando `get` y `set`.
> 3. Añade `"palas" → 3` y borra `"grips"`.
> 4. Recórrelo mostrando *"pelotas: 35"* y di cuántos productos hay.

---

# 05-C · ¿Cuál elijo?

| Necesito… | Colección |
|---|---|
| Una lista ordenada, con repetidos, acceso por posición | **Array** |
| Describir una cosa con sus propiedades | **Objeto** |
| Valores sin repetir o saber rápido si algo está | **Set** |
| Parejas clave → valor que cambian, o claves que no son texto | **Map** |

---

## 🎯 Preguntas típicas

- *"¿Qué es una colección en JavaScript? Cita y explica las principales con un ejemplo de cada una."* → array, objeto, `Map`, `Set`.
- *"Explica la diferencia entre un objeto y un `Map`."*
- *"¿Cómo quitarías los duplicados de un array?"* → `[...new Set(lista)]`.

---

## 📝 Ejercicios

### Ejercicio 1 · Sorteo sin repetidos — `ej1_sorteo.html`
Al pulsar un botón, genera **6 números distintos** del 1 al 49 y muéstralos ordenados de menor a mayor. Usa un `Set` y un `while`.

### Ejercicio 2 · Marcador — `ej2_marcador.html`
Un `Map` guarda los puntos de tres equipos. Un botón **+3** por equipo suma puntos, y la clasificación se muestra siempre ordenada de mayor a menor.

### Ejercicio 3 · En papel
¿Qué muestra cada línea?
```js
let s = new Set([1, 2, 2, "2"]);
console.log(s.size);
let m = new Map([["a", 1], ["b", 2]]);
m.set("a", 10);
console.log(m.size, m.get("a"), m.get("c"));
console.log([...m.keys()].join("-"));
```

---

## 🧪 Experimentos

1. `new Set([NaN, NaN]).size` → `1`. Curioso: `NaN === NaN` es `false`, pero `Set` los trata como iguales.
2. `new Set([[1], [1]]).size` → `2`. Son dos arrays distintos, aunque tengan lo mismo dentro.
3. `JSON.stringify(new Map([["a", 1]]))` → `"{}"`. Para guardarlo en `localStorage`: `JSON.stringify([...mapa])`.

---

## ❓ Preguntas

1. ¿Qué pasa si añades a un `Set` un valor que ya tiene?
2. ¿Qué diferencia hay entre `size` y `length`?
3. ¿Cómo se lee un valor de un `Map`?
4. ¿Cuándo elegirías un `Map` en lugar de un objeto?

---

## ✅ Conclusiones

- **`Set`**: valores **únicos** → `add`, `has`, `delete`, `size`.
- **`Map`**: clave → valor con **cualquier clave** → `set`, `get`, `has`, `delete`, `size`.
- Las cuatro colecciones: **array, objeto, Set, Map**.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
let visitas = ["Eva", "Leo", "Eva", "Ana", "Leo", "Eva"];
let distintas = new Set(visitas);
console.log(visitas.length, distintas.size);      // 6 3
console.log([...distintas].sort().join(", "));    // Ana, Eva, Leo
console.log(distintas.has("Marta"));              // false
```

**Tu turno 2**
```js
let stock2 = new Map([["pelotas", 40], ["grips", 15]]);
stock2.set("pelotas", stock2.get("pelotas") - 5);
stock2.set("palas", 3);
stock2.delete("grips");
for (let [producto, cantidad] of stock2) {
    console.log(producto + ": " + cantidad);      // pelotas: 35 · palas: 3
}
console.log(stock2.size);                         // 2
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** `while (numeros.size < 6) { numeros.add(aleatorio); }`: si sale un número repetido, el tamaño no crece y el bucle da otra vuelta. Ver `ej1_sorteo.html`.

**Ejercicio 2.** `[...puntos].sort((a, b) => b[1] - a[1])`: al expandir un `Map` salen parejas `[equipo, puntos]`, así que se compara la posición 1.

**Ejercicio 3.** `3` (el número 2 y el texto `"2"` son distintos) · `2 10 undefined` · `a-b`.

**Preguntas.** 1) Se ignora, sin error. 2) `size` es de `Set` y `Map`; `length`, de arrays y textos. 3) Con `mapa.get(clave)`. 4) Cuando las claves no son textos, o se añaden y borran datos continuamente.
