# Más preguntas · RA2 · Sintaxis del lenguaje

Preguntas nuevas para seguir practicando este RA. Continúan la numeración de las [preguntas del RA2](../../preguntas/NF1/RA2_preguntas.md) y las hay de todos los tipos: test, verdadero o falso, rellenar huecos, teoría, «¿qué muestra?», completar, buscar el error y escribir el código. Las **soluciones están al final**.

---

## Test

**2.21** Elige la respuesta correcta.
1. ¿Cuál de estos nombres de variable **no** es válido?
   a) `_total` · b) `$precio` · c) `2socios` · d) `nombreSocio`
2. ¿Qué devuelve `typeof null`?
   a) `"null"` · b) `"undefined"` · c) `"object"` · d) `"number"`
3. ¿Qué vale `"5" * "2"`?
   a) `"52"` · b) `10` · c) `"10"` · d) `NaN`
4. ¿Qué vale `10 % 3`?
   a) `3` · b) `3.33` · c) `1` · d) `0`
5. ¿Qué palabra declara una variable que **no** se puede reasignar?
   a) `var` · b) `let` · c) `const` · d) `static`
6. ¿Cuál de estos valores es **falsy**?
   a) `"0"` · b) `[]` · c) `0` · d) `"false"`
7. ¿Cuántas veces se ejecuta un `do…while` cuya condición es falsa desde el principio?
   a) 0 · b) **1** · c) Infinitas · d) Da error
8. ¿Qué hace `continue` dentro de un bucle?
   a) Sale del bucle · b) **Salta a la siguiente vuelta** · c) Repite la vuelta · d) Para el programa
9. ¿Qué vale `2 ** 3`?
   a) `6` · b) `8` · c) `9` · d) `5`
10. ¿Qué devuelve `Number("12px")`?
    a) `12` · b) `"12"` · c) `NaN` · d) `0`
11. ¿Qué vale `true + 1`?
    a) `"true1"` · b) `2` · c) `NaN` · d) `1`
12. En `let x = a ?? 5;`, `x` vale 5 si `a` es…
    a) `0` · b) `""` · c) `null` o `undefined` · d) `false`
13. ¿Qué operador devuelve un valor u otro según una condición en una sola línea?
    a) `??` · b) `? :` · c) `&&=` · d) `=>`
14. ¿Qué imprime `console.log(0.1 + 0.2 === 0.3)`?
    a) `true` · b) `false` · c) Error · d) `undefined`

## Verdadero o falso

**2.22** Indica si es verdadero (V) o falso (F) y corrige las falsas.
1. JavaScript distingue mayúsculas de minúsculas: `nombre` y `Nombre` son variables distintas.
2. Una variable declarada con `let` dentro de un `if` existe fuera del `if`.
3. Con `const` se puede cambiar el contenido de un array, pero no asignarle otro array.
4. `null == undefined` es `true`, pero `null === undefined` es `false`.
5. `NaN === NaN` es `true`.
6. El `default` de un `switch` es obligatorio.
7. En un `for`, las tres partes (inicio; condición; incremento) son opcionales.
8. `"10" > "9"` es `true`.
9. El punto y coma al final de cada instrucción es obligatorio siempre.
10. `let` permite declarar dos veces la misma variable en el mismo bloque.
11. Las variables declaradas con `var` fuera de una función son globales.
12. `!!"hola"` vale `true`.

## Teoría

**2.23** Explica qué es una **variable**, qué es un **literal** y qué es una **constante**. Indica las reglas para nombrar variables y la convención *camelCase*.

**2.24** Cita los tipos **primitivos** de JavaScript y explica la diferencia entre un tipo primitivo y un objeto.

**2.25** ¿Qué es la **conversión implícita** de tipos (coerción)? Pon tres ejemplos en los que JavaScript convierta solo un valor, y tres formas de convertir de forma **explícita**.

**2.26** Explica qué son los valores **truthy** y **falsy** y cita todos los valores falsy.

**2.27** Haz una tabla con los operadores lógicos `&&`, `||`, `!` y `??`, qué devuelve cada uno y un ejemplo. ¿Qué es la **evaluación en cortocircuito**?

**2.28** Explica la diferencia entre `while`, `do…while` y `for`. ¿Cuándo usarías cada uno?

**2.29** ¿Qué es la **zona muerta temporal** (TDZ) de `let` y `const`?

**2.30** Explica la diferencia entre `break` y `continue` con un ejemplo de cada uno.

**2.31** ¿Qué son las **plantillas de texto** (*template literals*)? Escribe la misma frase con concatenación y con plantilla.

**2.32** Explica qué es una **función**, sus partes (nombre, parámetros, cuerpo, `return`) y la diferencia entre **declaración** y **expresión** de función.

**2.33** ¿Qué es un **parámetro por defecto**? ¿Qué devuelve una función que no tiene `return`?

## ¿Qué muestra?

**2.34** ¿Qué muestra cada línea?
```js
console.log(3 + 4 + "5");
console.log("3" + 4 + 5);
console.log("8" - 3);
console.log("a" * 2);
console.log(typeof NaN);
console.log(Boolean(""));
```

**2.35** ¿Qué muestra?
```js
let a = 10;
let b = a;
b += 5;
a *= 2;
console.log(a, b);
```

**2.36** ¿Qué muestra?
```js
let edad = 17;
let mensaje = edad >= 18 ? "Adulto" : edad >= 13 ? "Adolescente" : "Niño";
console.log(mensaje);
```

**2.37** ¿Qué muestra? Haz la traza.
```js
let resultado = "";
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;
    if (i > 7) break;
    resultado += i + " ";
}
console.log(resultado);
```

**2.38** ¿Qué muestra?
```js
let n = 1;
while (n < 50) {
    n *= 3;
}
console.log(n);
```

**2.39** ¿Qué muestra?
```js
let nota = 7;
switch (true) {
    case nota >= 9: console.log("Sobresaliente"); break;
    case nota >= 7: console.log("Notable"); break;
    case nota >= 5: console.log("Aprobado"); break;
    default: console.log("Suspenso");
}
```

**2.40** ¿Qué muestra?
```js
let x = 0;
let y = "";
let z = null;
console.log(x || "por defecto");
console.log(x ?? "por defecto");
console.log(y || "vacío");
console.log(z ?? "sin dato");
console.log(5 && "cinco");
```

**2.41** ¿Qué muestra? Explica el ámbito.
```js
let color = "rojo";
function pintar() {
    let color = "azul";
    if (true) {
        let color = "verde";
        console.log("1:", color);
    }
    console.log("2:", color);
}
pintar();
console.log("3:", color);
```

**2.42** ¿Qué muestra?
```js
function sumar(a, b = 10) {
    return a + b;
}
console.log(sumar(5));
console.log(sumar(5, 2));
console.log(sumar(5, undefined));
console.log(sumar());
```

**2.43** ¿Qué muestra? ¿Cuántas veces se ejecuta el cuerpo del bucle?
```js
let i = 10;
do {
    console.log("Vuelta", i);
    i++;
} while (i < 5);
```

**2.44** ¿Qué muestra?
```js
for (let fila = 1; fila <= 3; fila++) {
    let linea = "";
    for (let col = 1; col <= fila; col++) {
        linea += "*";
    }
    console.log(linea);
}
```

**2.45** ¿Qué muestra?
```js
let total = 0;
for (let i = 10; i > 0; i -= 3) {
    total += i;
}
console.log(total);
```

## Completa

**2.46** Completa para que muestre los múltiplos de 5 entre 5 y 50.
```js
for (let i = ______; i <= ______; ______) {
    console.log(i);
}
```

**2.47** Completa la función para que devuelva `"Par"` o `"Impar"` usando el operador ternario.
```js
function parOImpar(n) {
    return ______ ? "Par" : "Impar";
}
```

**2.48** Completa para que el bucle pida números con `prompt` hasta que el usuario escriba `0`, y al final muestre la suma.
```js
let suma = 0;
let numero;
______ {
    numero = Number(prompt("Número (0 para terminar):"));
    suma += numero;
} ______ (numero !== 0);
console.log("Suma:", suma);
```

## Busca el error

**2.49** Encuentra y corrige los errores.
```js
const precio = 10;
precio = precio * 1.21;
if (precio > 12)
    console.log("Caro");
    console.log("Revisa el precio");
```

**2.50** Este bucle no termina nunca. ¿Por qué?
```js
let i = 0;
while (i < 5) {
    console.log(i);
}
```

**2.51** El resultado sale `"510"` en lugar de `15`. ¿Por qué? Corrígelo.
```js
let a = prompt("Primer número");    // el usuario escribe 5
let b = prompt("Segundo número");   // el usuario escribe 10
console.log(a + b);
```

**2.52** Este `switch` siempre muestra *"Fin de semana"* para el sábado, pero para el lunes muestra *"Laborable"* y *"Fin de semana"*. Corrígelo.
```js
switch (dia) {
    case "lunes":
    case "martes":
        console.log("Laborable");
    case "sabado":
    case "domingo":
        console.log("Fin de semana");
}
```

## Escribe el código

**2.53** Escribe una función `esBisiesto(año)` que devuelva `true` si el año es bisiesto (divisible entre 4 y no entre 100, o divisible entre 400). Pruébala con 2024, 1900 y 2000.

**2.54** Escribe un script que muestre la tabla de multiplicar de un número pedido con `prompt`, con el formato `7 x 1 = 7`.

**2.55** Escribe una función `calcularPrecio(horas, socio)` para el alquiler de una pista: 12 € la hora; los socios tienen un 20 % de descuento; si se alquilan 3 horas o más, otro 10 % sobre el resultado. Devuelve el precio con dos decimales.

**2.56** Escribe un script que cuente cuántas vocales tiene un texto pedido con `prompt` (sin distinguir mayúsculas).

**2.57** Escribe un juego de adivinar un número del 1 al 10: el programa elige uno al azar y pide números hasta que se acierta, diciendo *"mayor"* o *"menor"*. Al final muestra los intentos.

**2.58** Escribe un script que muestre los números del 1 al 30, pero escriba *"Fizz"* en los múltiplos de 3, *"Buzz"* en los de 5 y *"FizzBuzz"* en los de los dos.


## Rellena los huecos

**2.59** `let` y `const` tienen ámbito de ______; `var` tiene ámbito de ______.

**2.60** El operador ______ compara el valor y el tipo; el operador ______ compara solo el valor.

**2.61** Un bucle ______ se ejecuta al menos una vez, porque comprueba la condición al ______.

**2.62** La instrucción ______ sale del bucle y ______ salta a la siguiente vuelta.

**2.63** `typeof` de un array devuelve ______ y de una función, ______.

**2.64** El operador `%` devuelve el ______ de la división. Un número es par si `n % 2` vale ______.

**2.65** Si una función no tiene `return`, devuelve ______.

**2.66** En el patrón MVC, el ______ guarda los datos, la ______ muestra la información y el ______ coordina a los dos.

## Más «¿qué muestra?»

**2.67** ¿Qué valor final tiene `a`? Haz la traza.
```js
let a = 5;
a += 2;
a *= 3;
a -= 1;
a /= 4;
a %= 3;
console.log(a);
```

**2.68** ¿Qué muestra?
```js
let x = 3;
let y = x++ + ++x;
console.log(x, y);
```

**2.69** ¿Qué muestra?
```js
console.log(typeof undefined, typeof null, typeof [], typeof function () {}, typeof 5n);
```

**2.70** ¿Qué muestra cada línea? Explica la segunda.
```js
console.log(1 < 2 < 3);
console.log(3 > 2 > 1);
```

**2.71** ¿Qué muestra?
```js
let s = "";
for (let i = 5; i >= 1; i--) {
    if (i === 3) continue;
    s += i;
}
console.log(s);
```

**2.72** ¿Qué muestra?
```js
let i = 0;
while (true) {
    i += 2;
    if (i > 7) break;
}
console.log(i);
```

**2.73** ¿Qué muestra cada línea?
```js
console.log(x);
var x = 1;
console.log(y);
let y = 2;
```

**2.74** ¿Qué muestra? ¿Cómo se llama esta técnica?
```js
function f(n) {
    if (n <= 1) return 1;
    return n * f(n - 1);
}
console.log(f(5));
```

**2.75** ¿Qué muestra?
```js
const nota = "7";
switch (nota) {
    case 7: console.log("número"); break;
    case "7": console.log("texto"); break;
    default: console.log("nada");
}
```

**2.76** ¿Qué muestra?
```js
for (var i = 0; i < 3; i++) {}
console.log(i);
for (let j = 0; j < 3; j++) {}
console.log(typeof j);
```

## Más para completar

**2.77** Completa para sumar los múltiplos de 7 entre 1 y 100.
```js
let suma = 0;
for (let i = 1; i ______ 100; i++) {
    if (i % ______ === 0) suma += i;
}
console.log(suma);   // 735
```

**2.78** Completa la función flecha equivalente.
```js
function cuadrado(n) { return n * n; }
const cuadrado2 = ______ => ______;
```

**2.79** Completa el `switch` para que sábado y domingo muestren *"Festivo"* y el resto de días *"Laborable"*.
```js
switch (dia) {
    case "sabado":
    ______ "domingo":
        console.log("Festivo");
        ______;
    ______:
        console.log("Laborable");
}
```

## Más errores

**2.80** Siempre muestra *"Tiene 18"*, tenga la edad que tenga. ¿Por qué?
```js
if (edad = 18) console.log("Tiene 18");
```

**2.81** ¿Qué le pasa a este bucle?
```js
for (let i = 0; i < 5; i--) console.log(i);
```

## Más código

**2.82** Escribe una función `mayor(a, b, c)` que devuelva el mayor de tres números **sin** usar `Math.max`.

---

# ✅ Soluciones

**2.21** 1-c · 2-c · 3-b · 4-c · 5-c · 6-c · 7-b · 8-b · 9-b · 10-c · 11-b · 12-c · 13-b · 14-b.

**2.22**
1. **V.**
2. **F.** `let` tiene ámbito de bloque: solo existe dentro de las llaves del `if`.
3. **V.**
4. **V.**
5. **F.** `NaN` no es igual a nada, ni a sí mismo. Se comprueba con `Number.isNaN(x)`.
6. **F.** Es opcional.
7. **V.** `for (;;)` es un bucle infinito.
8. **F.** Entre textos se compara carácter a carácter: `"1"` es menor que `"9"`, así que da `false`.
9. **F.** JavaScript los añade solo en la mayoría de casos (ASI), aunque es buena práctica ponerlos.
10. **F.** Da *SyntaxError: Identifier has already been declared*.
11. **V.**
12. **V.** Un texto no vacío es truthy; `!!` lo convierte en booleano.

**2.23** Una **variable** es un espacio con nombre donde se guarda un valor que puede cambiar (`let puntos = 0`). Un **literal** es un valor escrito directamente en el código (`0`, `"Eva"`, `true`). Una **constante** es una variable que no se puede reasignar (`const IVA = 0.21`). Reglas: empezar por letra, `_` o `$`; sin espacios ni guiones; no usar palabras reservadas; se distinguen mayúsculas. *camelCase*: la primera palabra en minúscula y las siguientes empezando en mayúscula (`precioConIva`).

**2.24** `string`, `number`, `boolean`, `undefined`, `null`, `bigint` y `symbol`. Un **primitivo** es un valor simple e inmutable que se copia por valor (`let b = a` copia el número). Un **objeto** (objetos, arrays, funciones) agrupa varios valores y se copia **por referencia**: dos variables pueden apuntar al mismo objeto.

**2.25** Es cuando JavaScript convierte un valor de tipo por su cuenta para poder operar. Implícita: `"5" + 1` → `"51"`; `"5" * 2` → `10`; `if ("hola")` → `true`. Explícita: `Number("5")`, `parseInt("12px")` / `parseFloat("3.5")`, `String(5)` o `(5).toString()`, `Boolean(0)`.

**2.26** Un valor **truthy** se comporta como `true` en una condición; uno **falsy**, como `false`. Falsy: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` y `NaN`. Todo lo demás es truthy (también `"0"`, `"false"`, `[]` y `{}`).

**2.27**

| Operador | Devuelve | Ejemplo |
|---|---|---|
| `a && b` | `a` si es falsy; si no, `b` | `5 && "sí"` → `"sí"` |
| `a \|\| b` | `a` si es truthy; si no, `b` | `"" \|\| "anónimo"` → `"anónimo"` |
| `!a` | El booleano contrario | `!0` → `true` |
| `a ?? b` | `a` si no es `null`/`undefined`; si no, `b` | `0 ?? 5` → `0` |

**Cortocircuito:** si con el primer operando ya se sabe el resultado, el segundo no se evalúa (`false && f()` no llama a `f`).

**2.28** `while` comprueba la condición **antes** de cada vuelta (puede no ejecutarse nunca): para repetir mientras pase algo sin saber cuántas veces. `do…while` la comprueba **después** (se ejecuta al menos una vez): para pedir un dato hasta que sea válido. `for` agrupa inicio, condición e incremento: para un número de vueltas conocido o recorrer por índice.

**2.29** Es el tramo entre el inicio del bloque y la línea donde se declara una variable con `let` o `const`. La variable existe (se eleva), pero si se usa en ese tramo da *ReferenceError: Cannot access before initialization*. Con `var`, en cambio, valdría `undefined`.

**2.30** `break` **sale** del bucle del todo: `for (let i = 1; i <= 10; i++) { if (i === 4) break; console.log(i); }` → 1 2 3. `continue` **salta** el resto de esa vuelta y sigue con la siguiente: `if (i === 4) continue;` → 1 2 3 5 6 … 10.

**2.31** Son textos entre comillas invertidas (`` ` ``) que admiten variables y expresiones con `${}` y saltos de línea. Concatenación: `"Hola " + nombre + ", tienes " + edad + " años"`. Plantilla: `` `Hola ${nombre}, tienes ${edad} años` ``.

**2.32** Una **función** es un bloque de código con nombre que se puede ejecutar cuando se quiera, las veces que haga falta. Partes: el **nombre**, los **parámetros** (datos de entrada), el **cuerpo** (las instrucciones) y `return` (el valor de salida). **Declaración:** `function sumar(a, b) { return a + b; }` (se eleva: se puede llamar antes). **Expresión:** `const sumar = function (a, b) { return a + b; };` (no se puede usar antes de la línea donde se define).

**2.33** Es el valor que toma un parámetro si no se le pasa argumento (o se pasa `undefined`): `function saludar(nombre = "socio")`. Una función sin `return` devuelve `undefined`.

**2.34** `"75"` (3 + 4 = 7, y después se concatena) · `"345"` (de izquierda a derecha: texto desde el principio) · `5` · `NaN` · `number` · `false`.

**2.35** `20 15`. Los números se copian por valor: cambiar `b` no afecta a `a`.

**2.36** `Adolescente`.

**2.37** `1 3 5 7 `. Los pares se saltan con `continue`; al llegar a `i = 9` (mayor que 7), `break` sale del bucle.

**2.38** `81` (1 → 3 → 9 → 27 → 81; 81 no es menor que 50).

**2.39** `Notable`. `switch (true)` compara `true` con cada condición: entra en la primera que vale `true`.

**2.40** `por defecto` (0 es falsy) · `0` (`??` solo reemplaza `null`/`undefined`) · `vacío` · `sin dato` · `cinco`.

**2.41** `1: verde`, `2: azul`, `3: rojo`. Cada `let` crea una variable nueva en su bloque, que tapa a la de fuera solo dentro de ese bloque.

**2.42** `15` · `7` · `15` (`undefined` activa el valor por defecto) · `NaN` (`undefined + 10`).

**2.43** `Vuelta 10`. El cuerpo se ejecuta **una vez**: `do…while` comprueba la condición al final.

**2.44**
```
*
**
***
```

**2.45** `22` (10 + 7 + 4 + 1).

**2.46** `5`, `50` e `i += 5`.

**2.47** `n % 2 === 0`.

**2.48** `do` y `while`.

**2.49** 1) No se puede reasignar una `const`: usar `let precio`. 2) Sin llaves, el `if` solo afecta a la primera línea: el segundo `console.log` se ejecuta siempre. Hay que poner llaves `{ }`.

**2.50** `i` nunca cambia: siempre vale 0 y la condición siempre se cumple. Falta `i++` dentro del bucle.

**2.51** `prompt` devuelve siempre **texto**, y `+` entre textos concatena. Corrección: `Number(a) + Number(b)` (o `parseInt`).

**2.52** Falta `break` después de *"Laborable"*: sin él, la ejecución sigue en los `case` siguientes. Se añade `break;` tras cada grupo.

**2.53**
```js
function esBisiesto(año) {
    return (año % 4 === 0 && año % 100 !== 0) || año % 400 === 0;
}
console.log(esBisiesto(2024), esBisiesto(1900), esBisiesto(2000));   // true false true
```

**2.54**
```js
const n = Number(prompt("¿Qué tabla quieres?"));
for (let i = 1; i <= 10; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
}
```

**2.55**
```js
function calcularPrecio(horas, socio) {
    let precio = horas * 12;
    if (socio) precio *= 0.8;
    if (horas >= 3) precio *= 0.9;
    return precio.toFixed(2);
}
console.log(calcularPrecio(2, false));   // "24.00"
console.log(calcularPrecio(3, true));    // "25.92"
```

**2.56**
```js
const texto = prompt("Escribe un texto").toLowerCase();
let vocales = 0;
for (const letra of texto) {
    if ("aeiouáéíóú".includes(letra)) vocales++;
}
console.log("Vocales:", vocales);
```

**2.57**
```js
const secreto = Math.floor(Math.random() * 10) + 1;
let intentos = 0;
let numero;
do {
    numero = Number(prompt("Adivina el número (1-10)"));
    intentos++;
    if (numero < secreto) alert("Mayor");
    else if (numero > secreto) alert("Menor");
} while (numero !== secreto);
alert(`¡Acertaste en ${intentos} intentos!`);
```

**2.58**
```js
for (let i = 1; i <= 30; i++) {
    if (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
}
```

**2.59** bloque · función.

**2.60** `===` · `==`.

**2.61** `do…while` · final.

**2.62** `break` · `continue`.

**2.63** `"object"` · `"function"`.

**2.64** resto · `0`.

**2.65** `undefined`.

**2.66** modelo · vista · controlador.

**2.67** `2` (5 → 7 → 21 → 20 → 5 → 2).

**2.68** `5 8`. `x++` vale 3 (y `x` pasa a 4); `++x` sube `x` a 5 y vale 5; 3 + 5 = 8.

**2.69** `undefined object object function bigint`.

**2.70** `true` · `false`. Se evalúa de izquierda a derecha: `3 > 2` es `true`, y `true > 1` compara `1 > 1`, que es `false`.

**2.71** `"5421"`.

**2.72** `8`.

**2.73** `undefined` (la `var` se eleva sin valor) y después *ReferenceError: Cannot access 'y' before initialization* (zona muerta temporal de `let`).

**2.74** `120` (5 · 4 · 3 · 2 · 1). Es **recursividad**: la función se llama a sí misma hasta llegar al caso base (`n <= 1`).

**2.75** `texto`. El `switch` compara con `===`: `"7"` no es igual a `7`.

**2.76** `3` · `"undefined"` (la `j` de `let` solo existe dentro del bucle).

**2.77** `<=` · `7`.

**2.78** `n` · `n * n`.

**2.79** `case` · `break` · `default`.

**2.80** Usa `=` (asignación) en lugar de `===`: guarda 18 en `edad`, y 18 es truthy, así que la condición siempre se cumple. Debe ser `if (edad === 18)`.

**2.81** `i--` hace que `i` baje (0, -1, -2…) y siempre sea menor que 5: es un bucle **infinito**. Debe ser `i++`.

**2.82**
```js
function mayor(a, b, c) {
    let m = a;
    if (b > m) m = b;
    if (c > m) m = c;
    return m;
}
console.log(mayor(4, 9, 2));   // 9
```
