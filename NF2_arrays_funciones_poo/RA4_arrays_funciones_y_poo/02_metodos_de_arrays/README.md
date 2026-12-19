# NF2 · RA4 · Parte 02 — Métodos de los arrays

Los arrays traen **funciones ya hechas** para añadir, quitar, buscar, cortar y ordenar. La clave está en saber **cuáles cambian el array original** y cuáles devuelven uno nuevo.

- **02-A:** Añadir y quitar: `push`, `pop`, `unshift`, `shift`.
- **02-B:** Cortar y unir: `splice`, `slice`, `concat`.
- **02-C:** Buscar, convertir y ordenar: `indexOf`, `includes`, `join`, `sort`, `reverse`.
- **02-D:** Referencias, copias y el operador spread `...`.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe primero tu **predicción** y después el código. Las soluciones están al final.

---

# 02-A · Añadir y quitar

## 1. Los cuatro básicos

Piensa en la cola de la recepción del club: se puede entrar o salir por el final o por el principio.

| Método | Qué hace | Dónde | Devuelve |
|---|---|---|---|
| `push(x)` | Añade | Al **final** | La nueva longitud |
| `pop()` | Quita | Del **final** | El elemento quitado |
| `unshift(x)` | Añade | Al **principio** | La nueva longitud |
| `shift()` | Quita | Del **principio** | El elemento quitado |

```js
let cola = ["Eva", "Toni"];

cola.push("Ana");              // ["Eva", "Toni", "Ana"]
cola.unshift("Leo");           // ["Leo", "Eva", "Toni", "Ana"]
let ultimo = cola.pop();       // quita y devuelve "Ana"
let primero = cola.shift();    // quita y devuelve "Leo"
console.log(cola);             // ["Eva", "Toni"]
```

Los cuatro **modifican el array original**. `push` y `unshift` admiten varios valores: `cola.push("Ana", "Luis")`.

> 📒 **push/pop** trabajan por el **final**; **unshift/shift**, por el **principio**. `pop` y `shift` **devuelven** lo que quitan.

> ✍️ **Tu turno 1** — En el hueco 1, con `let espera = ["Marta", "Pol"];`:
> 1. Añade a `"Sara"` al final y a `"Iván"` al principio.
> 2. Atiende al primero: quítalo, guárdalo en `atendido` y muéstralo.
> 3. El último se cansa y se va: quítalo.
> 4. Predice cómo queda `espera` y qué devuelve `espera.push("Noa")`.

---

# 02-B · Cortar y unir

## 2. `splice`: quitar, insertar o sustituir

Es la navaja suiza de los arrays:

```
array.splice(inicio, cuántosQuitar, nuevo1, nuevo2…)
```

```js
let numeros = [10, 20, 30, 40, 50];
let quitados = numeros.splice(1, 2, 99);

console.log(quitados);   // [20, 30]           → devuelve lo que ha quitado
console.log(numeros);    // [10, 99, 40, 50]   → el original HA CAMBIADO
```

Paso a paso: se coloca en el **índice 1** (el 20), quita **2** elementos (20 y 30) e inserta el **99** en su lugar.

| Para… | Código | Con `["a", "b", "c"]` queda |
|---|---|---|
| Solo quitar | `splice(1, 1)` | `["a", "c"]` |
| Solo insertar | `splice(1, 0, "x")` | `["a", "x", "b", "c"]` |
| Sustituir | `splice(1, 1, "x")` | `["a", "x", "c"]` |
| Quitar hasta el final | `splice(1)` | `["a"]` |

## 3. `slice`: copiar un trozo

```js
let dias = ["L", "M", "X", "J", "V"];

console.log(dias.slice(1, 3));   // ["M", "X"]  → del índice 1 al 3, SIN incluir el 3
console.log(dias.slice(-2));     // ["J", "V"]  → los dos últimos
console.log(dias);               // ["L", "M", "X", "J", "V"] → el original NO cambia
```

## 4. `splice` frente a `slice`

| | `splice` | `slice` |
|---|---|---|
| ¿Cambia el original? | **Sí** | **No** |
| Segundo parámetro | **Cuántos** quitar | **Hasta qué índice** (sin incluirlo) |
| Devuelve | Los elementos quitados | La copia del trozo |

**Truco:** s**p**lice lleva una **p** de *peligroso*: cambia el original.

## 5. `concat`: unir arrays

```js
let manana = ["9:00", "10:00"];
let tarde = ["17:00", "18:00"];
let horario = manana.concat(tarde);

console.log(horario);   // ["9:00", "10:00", "17:00", "18:00"]
console.log(manana);    // ["9:00", "10:00"] → no cambia
```

**`concat` frente a `push`:** `concat` **devuelve un array nuevo** y no toca el original; `push` **modifica** el original. Además, `lista.push([3, 4])` mete el array entero como **un solo elemento**: `[1, 2, [3, 4]]`.

> ✍️ **Tu turno 2** — En el hueco 2, con `let pistas = ["P1", "P2", "P3", "P4", "P5"];`, predice y comprueba en este orden:
> 1. `pistas.slice(1, 3)` y cómo queda `pistas`.
> 2. `pistas.splice(1, 3)` y cómo queda `pistas`.
> 3. Inserta `"P9"` entre las dos que quedan.
> 4. Une `pistas` con `["VIP"]` en un array nuevo llamado `todas`.

---

# 02-C · Buscar, convertir y ordenar

## 6. Buscar

```js
let socios = ["Eva", "Toni", "Ana", "Toni"];

console.log(socios.indexOf("Toni"));       // 1   → índice de la primera aparición
console.log(socios.lastIndexOf("Toni"));   // 3   → índice de la última
console.log(socios.indexOf("Leo"));        // -1  → no está
console.log(socios.includes("Ana"));       // true
```

**Trampa:** `if (socios.indexOf("Eva"))` es **falso**, porque Eva está en el índice `0` y `0` es falsy. Usa `includes` o compara con `!== -1`.

## 7. Convertir entre array y texto

```js
let frutas = ["pera", "kiwi"];

console.log(frutas.join(" - "));           // "pera - kiwi"   → tú eliges el separador
console.log(frutas.toString());            // "pera,kiwi"     → siempre con comas
console.log("9:30".split(":"));            // ["9", "30"]     → de texto a array
```

## 8. Ordenar: `sort` y `reverse`

```js
let nombres = ["Toni", "Ana", "Eva"];
nombres.sort();         // ["Ana", "Eva", "Toni"]  → alfabético
nombres.reverse();      // ["Toni", "Eva", "Ana"]  → le da la vuelta
```

Los dos **modifican el original**. `reverse` no ordena: solo invierte lo que haya.

### La trampa de los números

Por defecto, `sort` compara los elementos **como si fueran textos**:

```js
let precios = [40, 100, 1, 5, 25, 10];
precios.sort();                       // [1, 10, 100, 25, 40, 5]  ❌
precios.sort((a, b) => a - b);        // [1, 5, 10, 25, 40, 100]  ✅ de menor a mayor
precios.sort((a, b) => b - a);        // [100, 40, 25, 10, 5, 1]  ✅ de mayor a menor
```

La función `(a, b) => a - b` se llama **función de comparación** y le dice a `sort` cómo colocar cada pareja:

| `a - b` | Significa |
|---|---|
| Negativo | `a` va **antes** que `b` |
| Positivo | `a` va **después** que `b` |
| 0 | Se quedan como están |

**Con tildes y eñes** usa `localeCompare`, porque `sort()` pone `"Álex"` detrás de `"Zoe"`:

```js
["Zoe", "Álex", "Noa"].sort((a, b) => a.localeCompare(b));   // ["Álex", "Noa", "Zoe"]
```

> ✍️ **Tu turno 3** — En el hueco 3:
> 1. Con `["Eva", "Toni", "Antonio", "Cristina"]`, añade a `"Sonia"` y `"Juan"`, ordénalo de la A a la Z y muéstralo en una sola línea separado por `" | "`.
> 2. Ordena `[12, 8, 100, 9]` primero con `sort()` y luego de **menor a mayor** de verdad. Explica la diferencia.
> 3. Comprueba con `includes` si está `"Marta"` y con `indexOf` en qué posición está `"Juan"`.

---

# 02-D · Referencias, copias y spread

## 9. Copiar con `=` NO copia

Una variable no guarda el array, sino una **referencia**: la dirección donde está. Con `=` copias la dirección, así que las dos variables apuntan **al mismo array**.

```js
let base = [1, 2];
let copia = base;        // ❌ no es una copia: es el MISMO array
copia.push(5);

console.log(base);       // [1, 2, 5]  → ¡también ha cambiado!
```

Es como dar dos llaves de la misma taquilla: lo que mete uno, lo ve el otro.

## 10. El operador spread `...`

Los tres puntos **sacan** los elementos del array, uno a uno. Sirve para copiar, unir e insertar:

```js
let frutas = ["manzana", "pera"];

let copia = [...frutas];                          // ✅ copia de verdad
let mas = ["plátano", ...frutas, "naranja"];      // ["plátano", "manzana", "pera", "naranja"]
let precios = [8, 12, 10];
console.log(Math.max(...precios));                // 12 → Math.max quiere números sueltos, no un array
```

**Ordenar sin estropear el original:** `let ordenados = [...precios].sort((a, b) => a - b);`

> 📒 Métodos que **cambian** el original: `push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`. Métodos que **no** lo cambian: `slice`, `concat`, `join`, `indexOf`, `includes`.

> ✍️ **Tu turno 4** — En el hueco 4, predice los tres arrays y compruébalos:
> ```js
> let arrayBase = [1, 2];
> let arrayA = arrayBase.concat([3, 4]);
> let arrayB = arrayBase;
> arrayB.push(5);
> console.log(arrayBase, arrayA, arrayB);
> ```
> Después cambia **una sola línea** para que `arrayB` sea una copia independiente.

---

## 🎯 Preguntas típicas

- *"Cita y explica los métodos `push`, `pop`, `shift` y `unshift` con un ejemplo."*
- *"¿Cuál es el resultado final de `arrayOriginal` después de `splice(1, 2, 99)`, y por qué?"*
- *"¿Cuál es la diferencia clave entre `concat()` y `push()`?"*
- *"¿Por qué `[40, 100, 1, 5].sort()` no ordena bien los números?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Lista de espera — `ej1_lista_espera.html`
Un `input` y tres botones: **Añadir** (al final; no admite nombres vacíos ni repetidos), **Atender** (saca al primero y muestra *"Pasa, Eva"*) y **Ordenar A-Z**. La lista se actualiza en la página después de cada acción. Si se atiende con la lista vacía: *"No hay nadie esperando"*.

### Ejercicio 2 · Podio — `ej2_podio.html`
Con las puntuaciones `[85, 120, 9, 47, 101]`, muestra los **tres mejores** de mayor a menor, separados por `" > "`, y debajo el array **original sin modificar**.

### Ejercicio 3 · En papel
¿Cómo queda `a` después de cada línea, y qué vale `x`?
```js
let a = [5, 1, 10];
a.sort();
let x = a.pop();
a.unshift(7);
a.splice(1, 1);
let b = a;
b.push(3);
```

---

## 🧪 Experimentos

1. `let a = [1, 2]; a = a.push(3); console.log(a);` → `a` vale **3**. `push` devuelve la longitud, no el array: no lo reasignes.
2. `console.log([1, 2] + [3, 4]);` → `"1,23,4"`. Con `+` los arrays se convierten en texto; para unirlos, `concat` o spread.
3. `let m = [[1], [2]]; let c = [...m]; c[0].push(9); console.log(m);` → cambia también `m`. Spread copia **un solo nivel**.

---

## ❓ Preguntas

1. ¿Qué diferencia hay entre `pop` y `shift`?
2. ¿Qué devuelve `splice`? ¿Y `slice`?
3. ¿Cómo insertas un elemento en la posición 2 sin borrar nada?
4. ¿Por qué `let b = a;` no copia el array?
5. ¿Qué cuatro métodos de esta lección usarías si no quieres modificar el original?

---

## ✅ Conclusiones

- **Final:** `push`/`pop`. **Principio:** `unshift`/`shift`.
- `splice` **cambia** el original; `slice` y `concat` devuelven uno **nuevo**.
- Números: `sort((a, b) => a - b)`.
- `=` comparte la referencia; `[...array]` hace una **copia**.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
let espera = ["Marta", "Pol"];
espera.push("Sara");
espera.unshift("Iván");
let atendido = espera.shift();
console.log(atendido);              // Iván
espera.pop();                       // se va Sara
console.log(espera);                // ["Marta", "Pol"]
console.log(espera.push("Noa"));    // 3: la nueva longitud
```

**Tu turno 2**
```js
let pistas = ["P1", "P2", "P3", "P4", "P5"];
console.log(pistas.slice(1, 3));    // ["P2", "P3"]        · pistas no cambia
console.log(pistas.splice(1, 3));   // ["P2", "P3", "P4"]  · pistas queda ["P1", "P5"]
pistas.splice(1, 0, "P9");          // ["P1", "P9", "P5"]
let todas = pistas.concat(["VIP"]);
console.log(todas);                 // ["P1", "P9", "P5", "VIP"]
```

**Tu turno 3**
```js
let socios = ["Eva", "Toni", "Antonio", "Cristina"];
socios.push("Sonia", "Juan");
socios.sort();
console.log(socios.join(" | "));          // Antonio | Cristina | Eva | Juan | Sonia | Toni

let n = [12, 8, 100, 9];
console.log([...n].sort());               // [100, 12, 8, 9]: los compara como textos
console.log([...n].sort((a, b) => a - b)); // [8, 9, 12, 100]

console.log(socios.includes("Marta"));    // false
console.log(socios.indexOf("Juan"));      // 3
```

**Tu turno 4** — `[1, 2, 5]`, `[1, 2, 3, 4]` y `[1, 2, 5]`. `concat` creó un array nuevo **antes** del `push`; `arrayB` es el mismo array que `arrayBase`. Para que sea independiente: `let arrayB = [...arrayBase];`.

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Un array global `espera` y una función `pintar()` que se llama al final de cada acción. Ver `ej1_lista_espera.html`.

**Ejercicio 2.** `[...puntos].sort((a, b) => b - a).slice(0, 3).join(" > ")` → `120 > 101 > 85`.

**Ejercicio 3.** `sort()` → `[1, 10, 5]` (como textos) · `pop()` → `x = 5`, `a = [1, 10]` · `unshift(7)` → `[7, 1, 10]` · `splice(1, 1)` → `[7, 10]` · `b` es el mismo array, así que `a` termina en `[7, 10, 3]`.

**Preguntas.** 1) `pop` quita el último; `shift`, el primero. 2) `splice`, los elementos quitados; `slice`, una copia del trozo. 3) `lista.splice(2, 0, valor)`. 4) Porque copia la referencia: las dos variables apuntan al mismo array. 5) `slice`, `concat`, `join`, `indexOf` o `includes`.
