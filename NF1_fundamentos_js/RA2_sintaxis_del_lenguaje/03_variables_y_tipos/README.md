# NF1 · RA2 · Parte 03 — Variables y tipos de datos

Una **variable** es una "caja con nombre" donde guardamos un valor para usarlo después. En JavaScript hay **tres formas de declararlas** (`var`, `let`, `const`) y hay que saber **explicar sus diferencias**.

- **03-A:** Declarar variables: `var`, `let` y `const`.
- **03-B:** Tipos de datos (primitivos y objetos) y `typeof`.
- **03-C:** Conversión de tipos: `parseInt`, `parseFloat`, `Number`, `String`, `NaN`.

> El **ámbito** (dónde "vive" cada variable) y el **hoisting** van en la Parte 04: son la otra mitad de la pregunta sobre `var`/`let`/`const`.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para de leer, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 03-A · `var`, `let` y `const`

## 0. Reglas básicas de sintaxis

```js
// Comentario de una línea
/* Comentario
   de varias líneas */

let precio = 10;            // cada instrucción termina en ; (opcional, pero recomendado)
let Precio = 20;            // ¡otra variable distinta! JS distingue mayúsculas y minúsculas
console.log(precio, Precio);   // 10 20
```

- **Comentarios:** `//` una línea, `/* … */` varias. El navegador los ignora.
- **Punto y coma `;`:** marca el final de cada instrucción. JavaScript lo pone solo si lo olvidas (*ASI*), pero mejor ponerlo siempre.
- **Mayúsculas y minúsculas:** `nombre`, `Nombre` y `NOMBRE` son tres variables diferentes. `Console.log` da error; es `console.log`.
- **Bloques:** las llaves `{ }` agrupan instrucciones (en `if`, bucles, funciones).

## 1. Declarar, asignar, inicializar

```js
let precio;          // DECLARAR: creo la caja (vale undefined)
precio = 12;         // ASIGNAR: meto un valor
let socio = "Ana";   // INICIALIZAR: declarar y asignar a la vez
```

## 2. Las tres palabras

```js
var nombre = "Ana";     // la antigua (antes de 2015). Evítala.
let edad = 30;          // variable que puede cambiar
const IVA = 0.21;       // constante: no se puede reasignar
```

| | `var` | `let` | `const` |
|---|---|---|---|
| Año | Original (1995) | ES6 (2015) | ES6 (2015) |
| Ámbito | **De función** (ignora los bloques `{}`) | **De bloque** | **De bloque** |
| ¿Se puede **reasignar**? | Sí | Sí | **No** |
| ¿Se puede **redeclarar** en el mismo ámbito? | **Sí** (peligroso) | No → `SyntaxError` | No → `SyntaxError` |
| ¿Hay que inicializarla al declararla? | No | No | **Sí, obligatorio** |
| Hoisting | Se eleva y vale `undefined` | Se eleva pero queda en la **TDZ** (error si se usa antes) | Igual que `let` |

```js
let puntos = 10;
puntos = 20;           // ✅ let se puede reasignar
// let puntos = 30;    // ❌ SyntaxError: Identifier 'puntos' has already been declared

var nivel = 1;
var nivel = 2;         // ✅ var deja redeclarar (y eso puede pisar variables sin querer)

const PISTAS = 6;
// PISTAS = 8;         // ❌ TypeError: Assignment to constant variable.
// const MAX;          // ❌ SyntaxError: Missing initializer in const declaration
```

## 3. Trampa típica: `const` con objetos y arrays

`const` impide **reasignar la variable**, pero **no** impide cambiar el **contenido** de un objeto o array:

```js
const socio = { nombre: "Ana", edad: 30 };
socio.edad = 31;              // ✅ cambio una propiedad: permitido
// socio = { nombre: "Luis" }; // ❌ reasignar la variable entera: error

const pistas = ["Pista 1", "Pista 2"];
pistas.push("Pista 3");       // ✅ permitido
// pistas = [];               // ❌ error
```

> 📒
>
> - Por defecto usa **`const`**; si el valor va a cambiar, **`let`**. **`var`, nunca** (solo hay que conocerla para entender código antiguo).
> - `const` = la variable no se puede **reasignar**, pero si es un objeto/array **su contenido sí cambia**.
> - JavaScript distingue **mayúsculas y minúsculas**: `edad` ≠ `Edad`.

> ✍️ **Tu turno 1** — En el hueco 1 de `practica.html`:
> 1. Declara con la palabra adecuada: el nombre del club `"Delta"` (no cambia), las pistas libres (`4`) y una lista `const reservas = ["Ana", "Luis"]`.
> 2. Cambia las pistas libres a `3` y añade `"Marta"` a `reservas` con `reservas.push("Marta")`. Muéstralo todo en la consola.
> 3. Ahora intenta reasignar el nombre del club. Lee el error de la consola, cópialo en un comentario y **borra la línea** para que el resto funcione.

## 4. Reglas para nombrar variables

- Pueden contener **letras, números, `_` y `$`**, pero **no empezar por número**.
- **Sin espacios** ni guiones: `importe final` ❌, `importe-final` ❌, `importeFinal` ✅.
- No pueden ser **palabras reservadas**: `let`, `if`, `for`, `class`, `return`…
- Convenio: **camelCase** (`precioFinal`, `numeroDeSocios`). Constantes "fijas" en MAYÚSCULAS (`IVA`, `MAX_PISTAS`).

---

# 03-B · Tipos de datos

## 5. Tipos primitivos (7) y objetos

JavaScript tiene **tipado dinámico**: no se declara el tipo, lo decide el **valor** y **puede cambiar**.

| Tipo | Ejemplo | Nota |
|---|---|---|
| `string` | `"Ana"`, `'pádel'`, `` `Hola ${nombre}` `` | Texto. Comillas dobles, simples o **backticks** (plantillas). |
| `number` | `42`, `3.14`, `-7`, `NaN`, `Infinity` | Enteros y decimales son el **mismo** tipo. |
| `boolean` | `true`, `false` | Verdadero / falso. |
| `undefined` | `let x;` | Variable **declarada sin valor**. |
| `null` | `let x = null;` | "Vacío a propósito": lo pone el programador. |
| `bigint` | `123n` | Enteros enormes. |
| `symbol` | `Symbol("id")` | Identificadores únicos (avanzado). |
| **`object`** | `{nombre: "Ana"}`, `[1, 2, 3]`, `new Date()` | Todo lo que **no** es primitivo: objetos, arrays, fechas… |

## 6. `typeof`: ¿de qué tipo es?

```js
typeof "hola"        // "string"
typeof 42            // "number"
typeof 3.5           // "number"
typeof true          // "boolean"
typeof undefined     // "undefined"
typeof {edad: 3}     // "object"
typeof [1, 2, 3]     // "object"   ← ¡los arrays son objetos!
typeof null          // "object"   ← famoso error histórico del lenguaje
typeof function(){}  // "function"
typeof NaN           // "number"   ← "Not a Number" es... un number
```

> 📒
>
> - `typeof` devuelve un **texto** con el tipo.
> - Trampas típicas: `typeof [] → "object"`, `typeof null → "object"`, `typeof NaN → "number"`.
> - Para saber si algo es un array: `Array.isArray(valor)`.
> - `undefined` = no tiene valor todavía. `null` = vacío **intencionado**.

> ✍️ **Tu turno 2** — En el hueco 2, **antes de ejecutar**, escribe en un comentario qué crees que dará cada `typeof`; luego muéstralos en la consola y comprueba: `typeof 7`, `typeof "7"`, `typeof 7.5`, `typeof false`, `typeof undefined`, `typeof null`, `typeof [7]`, `typeof {pista: 7}`, `typeof NaN`.

## 7. Objetos literales: varias propiedades en una variable

Un **objeto** agrupa datos relacionados en pares **propiedad: valor** (lo usaste en clase con `alumno`):

```js
const alumno = { nombre: "Eva", apellido: "Díaz", edad: 37 };

console.log(alumno.apellido);      // "Díaz"  → notación de PUNTO
console.log(alumno["edad"]);       // 37      → notación de CORCHETES (útil si la propiedad está en una variable)
alumno.edad = 38;                  // modificar
alumno.ciudad = "Tarragona";       // añadir una propiedad nueva
console.log(typeof alumno);        // "object"
```

> 📒 `objeto.propiedad` o `objeto["propiedad"]`. Los objetos se ven a fondo en NF2.

## 8. Template literals (plantillas con backticks)

```js
let nombre = "Ana", pista = 3;
let msg1 = "Hola " + nombre + ", tienes la pista " + pista + ".";   // concatenando
let msg2 = `Hola ${nombre}, tienes la pista ${pista}.`;             // plantilla (ES6)
```

Con backticks `` ` `` puedes meter variables y expresiones con `${ }` y escribir en **varias líneas**.

> ✍️ **Tu turno 3** — En el hueco 3: crea un objeto `socio` con `nombre`, `nivel` (número) y `cuotaPagada` (booleano). Muestra con un **template literal** la frase *"Ana tiene nivel 3.5 y la cuota está pagada"* (o *"pendiente"*, según el booleano; usa `socio.cuotaPagada ? "pagada" : "pendiente"` dentro de `${ }`). Después súbele el nivel en 0.5 y añádele una propiedad `pista` con valor 2.

---

# 03-C · Conversión de tipos

## 9. Conversión explícita (la haces tú)

```js
parseInt("42")         // 42       → entero
parseInt("42.9")       // 42       → corta los decimales (no redondea)
parseInt("15 años")    // 15       → lee números hasta que encuentra algo raro
parseInt("años 15")    // NaN      → empieza por letra
parseFloat("3.75")     // 3.75     → decimal
Number("42")           // 42
Number("15 años")      // NaN      → Number es estricto: todo o nada
Number("")             // 0
String(42)             // "42"
(3.14159).toFixed(2)   // "3.14"   → redondea a 2 decimales y devuelve STRING
```

## 10. Conversión implícita (la hace JavaScript solo)

```js
"5" + 3      // "53"   → con + y un texto, CONCATENA
"5" - 3      // 2      → -, *, / convierten a número
"5" * "2"    // 10
"hola" * 2   // NaN
true + 1     // 2      → true vale 1, false vale 0
```

## 11. `NaN` e `isNaN()`

`NaN` (*Not a Number*) es el resultado de una operación numérica **imposible**. Lo raro: **`NaN` no es igual a nada, ni a sí mismo** (`NaN === NaN` es `false`). Para comprobarlo:

```js
let edad = parseInt(prompt("Edad"));
if (isNaN(edad)) {
    alert("Eso no es un número");
}
```

> 📒
>
> - `+` con un texto **concatena**; `- * /` **convierten** a número.
> - `parseInt` → entero (corta), `parseFloat` → decimal, `Number` → estricto.
> - `toFixed(n)` redondea pero devuelve **string**.
> - Comprueba entradas con `isNaN()`.

> ✍️ **Tu turno 4** — En el hueco 4:
> 1. Pide con `prompt` el precio de una raqueta y el número de unidades. Muestra en la consola `precio + unidades` **sin convertir** y luego `precio * unidades`. ¿Por qué una "funciona" y la otra no?
> 2. Conviértelos con `parseFloat`/`parseInt` y muestra el total con 2 decimales.
> 3. Si alguno no es un número (pruébalo escribiendo "abc"), muestra *"Dato incorrecto"* usando `isNaN`.

---

## 🎯 Preguntas típicas

- *"¿Qué son VAR, LET y CONST? Enuncia sus características y diferencias. Escribe un script de ejemplo de cada una."* → usa la **tabla** de arriba + un ejemplo corto de cada una.
- *"Cita los tipos de datos de JavaScript."* → los primitivos + `object`, con ejemplo.
- Código: *"¿Qué muestra `console.log(typeof x)`?"* o *"¿Cuál es el valor final de total?"* con un `"5" + 3` escondido.

---

## 📝 Ejercicios

### Ejercicio 1 · Ficha de socio — `ej1_ficha_socio.html`
Declara con la palabra adecuada (`const` o `let`):
- El **nombre del club** (no cambia), el **nombre** del socio, su **edad**, si tiene la **cuota pagada** (booleano), su **nivel** (número decimal, ej. 3.5) y un **objeto** `socio` con nombre y edad.

Muestra en una **tabla HTML** (con `document.write`) cada variable, su **valor** y su **tipo** con `typeof`. Después, cumple años: suma 1 a la edad y muéstralo con un template literal.

### Ejercicio 2 · Calculadora de cuota — `ej2_cuota.html`
Pide con `prompt` la **cuota mensual** y el número de **meses**. Calcula el total y muéstralo con 2 decimales. Si alguno de los datos no es un número, muestra *"Datos incorrectos"*. Haz la prueba primero **sin** convertir con `parseFloat` y apunta qué sale.

### Ejercicio 3 · ¿Qué sale? (en papel, luego compruébalo en la consola)
```js
console.log("10" + 5);
console.log("10" - 5);
console.log(parseInt("7.9 kg"));
console.log(Number("7.9 kg"));
console.log(typeof [10, 20]);
console.log(typeof null);
console.log((2.456).toFixed(1));
console.log(typeof (2.456).toFixed(1));
```

---

## 🧪 Experimentos

1. En la consola escribe `const a = 1;` y luego `a = 2;`. Lee el error: `TypeError: Assignment to constant variable.`
2. Escribe `let b = 1;` y luego otra vez `let b = 2;` (en el mismo script). Error: `Identifier 'b' has already been declared`. Repite con `var`: no protesta.
3. `const obj = {x: 1}; obj.x = 99; console.log(obj);` → funciona. ¿Por qué no da error si es `const`?
4. `console.log(NaN === NaN)` → `false`. ¿Cómo comprobarías entonces si algo es `NaN`?

---

## ❓ Preguntas

1. ¿Qué diferencia hay entre **declarar** e **inicializar** una variable?
2. ¿Por qué se recomienda no usar `var`?
3. Si `const` no se puede cambiar, ¿por qué funciona `const lista = []; lista.push(1);`?
4. ¿Qué diferencia hay entre `undefined` y `null`?
5. ¿Qué devuelve `typeof [1, 2]`? ¿Cómo sabrías que es un array?
6. ¿Qué diferencia hay entre `parseInt("12px")` y `Number("12px")`?

---

## ✅ Conclusiones

- **`const`** por defecto, **`let`** si cambia, **`var`** nunca (pero sabérsela).
- Tipado **dinámico**: 7 primitivos (`string`, `number`, `boolean`, `undefined`, `null`, `bigint`, `symbol`) + **`object`**.
- `typeof` y sus trampas (`[]`, `null`, `NaN`).
- Lo que viene de `prompt`/`input` es **texto**: **convertir** siempre.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1.**
```js
const CLUB = "Delta";
let pistasLibres = 4;
const reservas = ["Ana", "Luis"];
pistasLibres = 3;
reservas.push("Marta");                         // permitido: cambia el contenido, no la variable
console.log(CLUB, pistasLibres, reservas);      // Delta 3 ["Ana", "Luis", "Marta"]
// CLUB = "Omega";  → TypeError: Assignment to constant variable.
```

**Tu turno 2.** `"number"`, `"string"`, `"number"`, `"boolean"`, `"undefined"`, `"object"` (error histórico), `"object"` (los arrays son objetos), `"object"`, `"number"`.

**Tu turno 3.**
```js
const socio = { nombre: "Ana", nivel: 3.5, cuotaPagada: true };
console.log(`${socio.nombre} tiene nivel ${socio.nivel} y la cuota está ${socio.cuotaPagada ? "pagada" : "pendiente"}`);
socio.nivel += 0.5;     // 4
socio.pista = 2;        // propiedad nueva
console.log(socio);
```

**Tu turno 4.**
```js
let precio = prompt("Precio");          // "25"
let unidades = prompt("Unidades");      // "2"
console.log(precio + unidades);         // "252"  → + con textos concatena
console.log(precio * unidades);         // 50     → * convierte a número

let p = parseFloat(precio), u = parseInt(unidades);
if (isNaN(p) || isNaN(u)) {
    console.log("Dato incorrecto");
} else {
    console.log("Total: " + (p * u).toFixed(2));
}
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** `const CLUB`, `const socio = {...}` (el objeto no se reasigna aunque cambie dentro); `let` para nombre, edad, cuota y nivel porque pueden cambiar. Ver `ej1_ficha_socio.html`: cada fila de la tabla se construye concatenando `valor` y `typeof valor`.

**Ejercicio 2.** Sin `parseFloat`, `cuota * meses` funciona (el `*` convierte), pero si sumaras (`cuota + meses`) concatenaría. Con `parseFloat` y `isNaN` controlamos los datos erróneos. `total.toFixed(2)` para los 2 decimales.

**Ejercicio 3.**
```
"105"       → + con texto concatena
5           → - convierte a número
7           → parseInt lee hasta el punto
NaN         → Number exige que TODO sea número
"object"    → los arrays son objetos
"object"    → error histórico de JS
"2.5"       → redondea a 1 decimal
"string"    → toFixed devuelve texto
```

**Experimentos.** (3) Porque `const` protege la **variable** (no puedes apuntarla a otro objeto), no el **contenido** del objeto. (4) Con `isNaN(valor)` o `Number.isNaN(valor)`.

**Preguntas.** 1) Declarar crea la variable; inicializar es declararla dándole ya un valor. 2) Porque ignora el ámbito de bloque y deja redeclarar, lo que provoca errores difíciles de ver. 3) Porque `const` impide reasignar la variable, no modificar el array. 4) `undefined`: no se le ha dado valor; `null`: vacío puesto a propósito. 5) `"object"`; con `Array.isArray()`. 6) `parseInt` → 12 (lee lo que puede); `Number` → `NaN` (si sobra algo, falla).
