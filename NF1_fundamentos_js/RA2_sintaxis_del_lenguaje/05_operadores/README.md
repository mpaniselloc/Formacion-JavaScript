# NF1 · RA2 · Parte 05 — Operadores

Los **operadores** sirven para calcular, comparar y combinar condiciones. Los más importantes son los **lógicos** (`&&`, `||`, `!`) con **tablas de verdad**, y la diferencia entre `==` y `===`.

- **05-A:** Aritméticos y de asignación.
- **05-B:** De comparación (`==` frente a `===`).
- **05-C:** Lógicos y tablas de verdad.
- **05-D:** Precedencia (qué se calcula primero).

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco (con tu predicción en un comentario) y recarga. Las soluciones están al final.

---

# 05-A · Aritméticos y de asignación

## 1. Aritméticos

| Operador | Significado | Ejemplo | Resultado |
|---|---|---|---|
| `+` | Suma (o **concatena** si hay texto) | `7 + 2` | `9` |
| `-` | Resta | `7 - 2` | `5` |
| `*` | Multiplicación | `7 * 2` | `14` |
| `/` | División (siempre decimal) | `7 / 2` | `3.5` |
| `%` | **Módulo**: el **resto** de la división | `7 % 2` | `1` |
| `**` | Potencia | `2 ** 3` | `8` |
| `++` | Incremento (suma 1) | `x++` | |
| `--` | Decremento (resta 1) | `x--` | |

**El `%` sale muchísimo:** `n % 2 === 0` → `n` es **par**; `n % 2 !== 0` → **impar**. `n % 5 === 0` → múltiplo de 5.

### `x++` frente a `++x`

```js
let a = 5;
let b = a++;   // b = 5, a = 6   → POSTincremento: primero usa el valor, luego suma
let c = ++a;   // c = 7, a = 7   → PREincremento: primero suma, luego usa el valor
```

## 2. Asignación

| Operador | Equivale a |
|---|---|
| `x = 5` | asigna 5 |
| `x += 3` | `x = x + 3` |
| `x -= 3` | `x = x - 3` |
| `x *= 3` | `x = x * 3` |
| `x /= 3` | `x = x / 3` |
| `x %= 3` | `x = x % 3` |

```js
let texto = "";
texto += "Hola ";     // "Hola "
texto += "Ana";       // "Hola Ana"  → += con textos va AÑADIENDO (lo usarás en todos los bucles)
```

> ✍️ **Tu turno 1** — En el hueco 1:
> 1. Con `let minutos = 135;` calcula y muestra las **horas completas** (`Math.floor(minutos / 60)`) y los **minutos sobrantes** (con `%`): *"2 h y 15 min"*.
> 2. Muestra si 135 es par o impar usando `%`.
> 3. Con `let puntos = 10;` aplica en orden `puntos += 5`, `puntos *= 2`, `puntos -= 4`, `puntos %= 7` y predice el valor final antes de mostrarlo.
> 4. Con `let a = 3;` predice qué muestran `console.log(a++)`, `console.log(a)`, `console.log(++a)`.

---

# 05-B · Comparación

## 3. Tabla

| Operador | Significado | Ejemplo | Resultado |
|---|---|---|---|
| `==` | Igual en **valor** (convierte tipos) | `5 == "5"` | `true` |
| `===` | Igual en **valor y tipo** (estricto) | `5 === "5"` | `false` |
| `!=` | Distinto en valor | `5 != "5"` | `false` |
| `!==` | Distinto en valor **o** tipo | `5 !== "5"` | `true` |
| `>` `<` `>=` `<=` | Mayor, menor, mayor o igual, menor o igual | `8 >= 8` | `true` |

## 4. `==` frente a `===`

```js
0 == false        // true   (false se convierte en 0)
"" == 0           // true
null == undefined // true
0 === false       // false  (number vs boolean)
"5" === 5         // false
```

> 📒
>
> - `==` compara **solo el valor** (convierte tipos por su cuenta → resultados raros).
> - `===` compara **valor y tipo** → **úsalo siempre**.
> - Comparar textos: `"a" < "b"` es `true` (orden alfabético). Cuidado: `"10" < "9"` es `true` (compara carácter a carácter).

> ✍️ **Tu turno 2** — En el hueco 2, predice `true`/`false` y luego comprueba: `7 == "7"`, `7 === "7"`, `7 != "7"`, `7 !== "7"`, `0 == ""`, `null == undefined`, `null === undefined`, `"10" < "9"`, `10 < 9`.

---

# 05-C · Lógicos y tablas de verdad

## 5. Los tres operadores lógicos

| Operador | Nombre | Es `true` cuando… |
|---|---|---|
| `&&` | **Y** (AND) | **las dos** condiciones son `true` |
| `\|\|` | **O** (OR) | **al menos una** es `true` |
| `!` | **NO** (NOT) | invierte: `!true` → `false` |

## 6. Tablas de verdad (apréndetelas)

| A | B | A `&&` B | A `\|\|` B | `!A` |
|---|---|---|---|---|
| true | true | **true** | true | false |
| true | false | false | **true** | false |
| false | true | false | **true** | true |
| false | false | false | false | **true** |

Truco: **`&&` solo es `true` si TODO es `true`. `||` solo es `false` si TODO es `false`.**

```js
let edad = 25, socio = true;
if (edad >= 18 && socio) { }     // mayor de edad Y socio
if (edad < 16 || edad > 65) { }  // niño O jubilado → descuento
if (!socio) { }                  // NO es socio
```

## 7. Resolver una expresión paso a paso

```js
let a = false;
let b = true;
if (a || (b && !a)) { resultado = "Verdadero"; } else { resultado = "Falso"; }
```

1. Primero el paréntesis y el `!`: `!a` → `!false` → `true`.
2. `b && !a` → `true && true` → `true`.
3. `a || true` → `false || true` → **`true`** → `resultado = "Verdadero"`.

Tabla de verdad completa de `a || (b && !a)`:

| a | b | !a | b && !a | a \|\| (b && !a) |
|---|---|---|---|---|
| true | true | false | false | **true** |
| true | false | false | false | **true** |
| false | true | true | true | **true** |
| false | false | true | false | **false** |

(Fíjate: equivale a `a || b`.)

> ✍️ **Tu turno 3** — En tu cuaderno, haz la tabla de verdad de `!a && (b || a)` (4 filas). Luego compruébala en el hueco 3 con este bucle, que imprime las 4 combinaciones:
> ```js
> for (let a of [true, false]) {
>     for (let b of [true, false]) {
>         console.log(a, b, "→", !a && (b || a));
>     }
> }
> ```

## 8. Cortocircuito y valores *truthy* / *falsy*

JavaScript **deja de evaluar** en cuanto sabe el resultado:
- `false && loQueSea` → ni mira lo segundo.
- `true || loQueSea` → ni mira lo segundo.

Además, en una condición cualquier valor se convierte en booleano:
- **Falsy** (cuentan como `false`): `false`, `0`, `""` (texto vacío), `null`, `undefined`, `NaN`.
- **Truthy:** todo lo demás (`"0"`, `"false"`, `[]`, `{}`… ¡también!).

```js
let nombre = prompt("Nombre");
if (nombre) { /* ha escrito algo (ni vacío ni Cancelar) */ }

let usuario = nombre || "Invitado";   // si nombre es falsy, usa "Invitado"
```

> 📒
>
> - `&&` = **todas**; `||` = **alguna**; `!` = **al revés**.
> - Resuelve primero **paréntesis**, luego `!`, luego `&&` y por último `||`.
> - Falsy: `false, 0, "", null, undefined, NaN`. El resto es truthy.

> ✍️ **Tu turno 4** — En el hueco 4: pide la edad y si tiene carnet de socio (`confirm`). Muestra *"Entrada gratis"* si es **menor de 12 o mayor de 65**, *"Entrada socio: 5 €"* si es socio (y no es gratis) y *"Entrada general: 8 €"* en el resto de casos. Después pide el nombre con `prompt` y guarda en `usuario` el nombre o, si lo deja vacío o cancela, `"Invitado"`, usando `||`.

---

# 05-D · Precedencia

## 9. Orden (de más a menos prioridad)

1. `( )` paréntesis
2. `!`, `++`, `--`, `typeof`
3. `**`
4. `*`, `/`, `%`
5. `+`, `-`
6. `<`, `>`, `<=`, `>=`
7. `==`, `===`, `!=`, `!==`
8. `&&`
9. `||`
10. `? :` (ternario)
11. `=`, `+=`, `-=`…

```js
2 + 3 * 4          // 14   (primero *)
(2 + 3) * 4        // 20
true || false && false   // true  (primero &&: false && false = false; luego true || false)
"Total: " + 2 + 3  // "Total: 23"  (de izquierda a derecha: texto + 2 = texto, + 3 = texto)
"Total: " + (2 + 3) // "Total: 5"
```

---

## 🎯 Preguntas típicas

- *"¿Cuál es el valor final de la variable resultado y por qué? Realiza las tablas de verdad de la expresión lógica."*
- *"¿Cuál es el valor final de total?"* con `%` para pares/impares dentro de un bucle.
- Diferencia entre `==` y `===`.
- Test tipo: *"Para la función lógica Y escribiremos…"* → `&&`; *"O"* → `||`.

---

## 📝 Ejercicios

### Ejercicio 1 · Calculadora de pista — `ej1_calculadora.html`
Dos `input` numéricos y un botón. Muestra en una lista: suma, resta, multiplicación, división (2 decimales), resto (`%`), potencia (`**`) y si el primero es **par o impar**.

### Ejercicio 2 · ¿Puede reservar? — `ej2_puede_reservar.html`
Pide con `prompt`: edad, si es socio (`confirm`) y si tiene la cuota pagada (`confirm`). Puede reservar si:
- es **mayor de 16** **y** (**es socio y tiene la cuota pagada**), **o**
- es **mayor de 65** (los jubilados siempre pueden).

Muestra *"Puede reservar"* o *"No puede reservar"* y, en la consola, el valor de cada parte de la condición.

### Ejercicio 3 · En papel: valor final y tabla de verdad
```js
let x = true, y = false, z = true;
let r1 = x && y || z;
let r2 = !(x || y) && z;
let r3 = (x !== y) && !z;
let n = 10;
let r4 = n % 3 === 1 && n > 5;
```
Calcula `r1`, `r2`, `r3`, `r4` y haz la tabla de verdad completa de `!(x || y) && z` (8 filas).

---

## 🧪 Experimentos

1. En la consola: `0.1 + 0.2`. Resultado: `0.30000000000000004`. Los decimales en informática no son exactos; por eso usamos `toFixed(2)` al mostrar dinero.
2. `"5" == 5` y `"5" === 5`. Después `[] == false` (→ `true`) y `[] ? "sí" : "no"` (→ `"sí"`). Por eso `===` es más seguro.
3. `let a = 5; console.log(a++); console.log(a);` y luego con `++a`.

---

## ❓ Preguntas

1. ¿Qué hace el operador `%` y para qué se usa habitualmente?
2. ¿Por qué `5 == "5"` es `true` pero `5 === "5"` es `false`?
3. ¿Cuándo es `true` una expresión con `&&`? ¿Y con `||`?
4. ¿Qué valores son *falsy* en JavaScript?
5. ¿Qué diferencia hay entre `x++` y `++x`?

---

## ✅ Conclusiones

- `%` (resto) → pares, impares y múltiplos.
- `+=` para **acumular** números o **ir construyendo** textos.
- Compara con **`===`** y **`!==`**.
- Lógicos: `&&` todas, `||` alguna, `!` invierte; orden: `()` → `!` → `&&` → `||`.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1.**
```js
let minutos = 135;
console.log(Math.floor(minutos / 60) + " h y " + (minutos % 60) + " min");   // 2 h y 15 min
console.log(minutos % 2 === 0 ? "par" : "impar");                           // impar
let puntos = 10;
puntos += 5;  // 15
puntos *= 2;  // 30
puntos -= 4;  // 26
puntos %= 7;  // 5   (26 = 3·7 + 5)
console.log(puntos);
let a = 3;
console.log(a++);   // 3 (muestra y luego suma)
console.log(a);     // 4
console.log(++a);   // 5 (suma y luego muestra)
```

**Tu turno 2.** `true`, `false`, `false`, `true`, `true`, `true`, `false`, `true` (compara textos carácter a carácter: "1" < "9"), `false`.

**Tu turno 3.**

| a | b | !a | b \|\| a | !a && (b \|\| a) |
|---|---|---|---|---|
| true | true | false | true | false |
| true | false | false | true | false |
| false | true | true | true | **true** |
| false | false | true | false | false |

**Tu turno 4.**
```js
let edad = parseInt(prompt("Edad"));
let socio = confirm("¿Tienes carnet de socio?");
if (edad < 12 || edad > 65) {
    console.log("Entrada gratis");
} else if (socio) {
    console.log("Entrada socio: 5 €");
} else {
    console.log("Entrada general: 8 €");
}
let usuario = prompt("Nombre") || "Invitado";   // "" y null son falsy
console.log(usuario);
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Leer con `parseFloat(input.value)`; `(a / b).toFixed(2)`; `a % 2 === 0 ? "par" : "impar"`. Ver `ej1_calculadora.html`.

**Ejercicio 2.** La condición es `(edad > 16 && socio && pagada) || edad > 65`. Los paréntesis no son obligatorios (el `&&` va antes que el `||`), pero dejan clara la intención. Ver `ej2_puede_reservar.html`.

**Ejercicio 3.**
- `r1 = x && y || z` → `(true && false) || true` → `false || true` → **true**.
- `r2 = !(x || y) && z` → `!(true) && true` → `false && true` → **false**.
- `r3 = (x !== y) && !z` → `true && false` → **false**.
- `r4`: `10 % 3` = 1 → `1 === 1` true; `10 > 5` true → **true**.

Tabla de `!(x || y) && z`:

| x | y | z | x \|\| y | !(x \|\| y) | resultado |
|---|---|---|---|---|---|
| T | T | T | T | F | F |
| T | T | F | T | F | F |
| T | F | T | T | F | F |
| T | F | F | T | F | F |
| F | T | T | T | F | F |
| F | T | F | T | F | F |
| F | F | T | F | T | **T** |
| F | F | F | F | T | F |

**Preguntas.** 1) Devuelve el resto de una división; para saber si un número es par/impar o múltiplo de otro. 2) `==` convierte el texto a número antes de comparar; `===` también compara el tipo. 3) `&&`: cuando todas son true; `||`: cuando al menos una lo es. 4) `false`, `0`, `""`, `null`, `undefined`, `NaN`. 5) `x++` devuelve el valor y luego suma; `++x` suma y luego devuelve.
