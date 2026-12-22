# Repaso · RA2 · Sintaxis del lenguaje

Preguntas de **teoría** y de **código** de este RA, con las **soluciones al final**.

**Cómo usarlo:** contesta en papel y sin mirar, y después corrige con las **soluciones del final**. Las preguntas de código puedes comprobarlas en [`NF1_scripts.html`](../../scripts/NF1_scripts.html) (F12 → Consola). Cuando las domines, sigue con [**más preguntas de este RA**](../../mas_preguntas/NF1/RA2_mas_preguntas.md).

---

## RA2 · Variables, tipos, ámbito, operadores, condicionales y bucles

**2.1** Responde a las siguientes cuestiones relacionadas con los bucles:
a) Explica qué es un bucle en programación y para qué se utiliza.
b) Cita y explica los tipos de bucles de JavaScript (`for`, `while`, `do…while`, `for…of` y `for…in`), indicando cuándo es más adecuado utilizar cada uno.

**2.2** Responde a las siguientes cuestiones relacionadas con el ámbito de las variables:
a) Explica qué se entiende por ámbito (scope) de una variable y por qué es importante.
b) Cita y explica los tipos de ámbito (global, de función y de bloque), indicando cómo afectan `var`, `let` y `const`.

**2.3**
a) ¿Cuál es el valor final de la variable `resultado` y por qué?
```js
let resultado = "";
let a = false;
let b = true;
if (a || (b && !a)) {
    resultado = "Verdadero";
} else {
    resultado = "Falso";
}
console.log(resultado);
```
b) Realiza la tabla de verdad de la expresión lógica.

**2.4**
a) ¿Cuál es el valor final de la variable `total` y por qué?
```js
let total = 0;
let limite = 3;
for (let i = 1; i <= limite; i++) {
    if (i % 2 !== 0) {
        total += i;
    }
}
console.log(total);
```
b) Explica cada línea del script.

**2.5**
a) ¿Cuál es el valor final de la variable `mensaje` y por qué?
```js
let dia = "martes";
let mensaje = "";
switch (dia) {
    case "lunes":
        mensaje = "Inicio de semana";
        break;
    case "martes":
    case "miercoles":
        mensaje = "Mediados de semana";
    case "jueves":
        mensaje = "Casi fin de semana";
        break;
    default:
        mensaje = "Fin de semana";
}
console.log(mensaje);
```
b) Explica qué pasaría si la variable `dia` fuera cambiando a cada uno de los días de la semana.

**2.6**
a) ¿Cuál es el valor final de la variable `suma` y por qué?
```js
let contador = 0;
let suma = 0;
do {
    suma += contador;
    contador++;
} while (contador <= 3);
console.log(suma);
```
b) Explica cada línea del script.

**2.7**
a) ¿Qué valores se imprimen en la consola para `globalVar` y `bloqueVar` fuera del bloque `if`, y por qué?
```js
var globalVar = "A";
let bloqueVar = "B";
if (true) {
    var globalVar = "C";
    let bloqueVar = "D";
    console.log("Dentro del bloque - bloqueVar:", bloqueVar);
}
console.log("Fuera del bloque - globalVar:", globalVar);
console.log("Fuera del bloque - bloqueVar:", bloqueVar);
```
b) Explica cada línea del script.

**2.8** ¿Cuáles son los resultados exactos que se imprimen en las líneas 1, 3 y 4, y cómo explica el hoisting estos resultados? ¿Qué es el hoisting?
```js
// Línea 1
console.log("Resultado 1:", numero);
// Línea 2
var numero = 10;
// Línea 3
console.log("Resultado 2:", numero);
// Línea 4
funcionDeclarada();
// Línea 5
function funcionDeclarada() {
    console.log("Resultado 3: Función declarada ejecutada");
}
// Línea 6
var funcionExpresion = function() {
    console.log("Resultado 4: Función expresión ejecutada");
};
// Línea 7
// funcionExpresion();
```

**2.9** ¿Qué son `var`, `let` y `const`? Enuncia sus características y sus diferencias más significativas. Escribe un script de ejemplo de cada una.

**2.10** Cita y explica las estructuras condicionales de JavaScript. Escribe un script de ejemplo de cada una.

**2.11** Responde a las siguientes cuestiones:
a) Cita los tipos de datos de JavaScript con un ejemplo de cada uno.
b) ¿Qué muestra cada línea y por qué?
```js
console.log(typeof "15");
console.log(typeof 15.5);
console.log(typeof [1, 2]);
console.log(typeof null);
console.log("15" + 5);
console.log("15" - 5);
console.log(parseInt("15.9 kg"));
console.log(Number("15.9 kg"));
```

**2.12** Explica la diferencia entre `for…in` y `for…of`. ¿En qué casos se debe utilizar cada uno? Escribe un ejemplo de cada uno.

**2.13**
a) ¿Qué se muestra en la consola?
```js
let texto = "";
for (let i = 10; i > 0; i -= 3) {
    if (i === 4) continue;
    texto += i + " ";
}
console.log(texto);
```
b) ¿Qué pasaría si cambiáramos `let i` por `var i` y añadiéramos `console.log(i)` después del bucle?

**2.14** Completa la línea que falta para que el bucle muestre el número de partidos que se pueden pagar con el saldo y explica qué pasaría si se olvidara esa línea.
```js
let saldo = 50;
let partidos = 0;
while (saldo >= 12) {
    // Línea que falta
    partidos++;
}
console.log(partidos, saldo);
```

**2.15** Escribe un script que pida una nota con `prompt` y muestre *Suspenso* (0-4,99), *Aprobado* (5-6,99), *Notable* (7-8,99) o *Sobresaliente* (9-10). Si la nota no es válida debe mostrar *"Nota incorrecta"*.

**2.16** ¿Cuál es el valor final de `x`, `y` y `z`?
```js
let x = 5;
let y = x++;
let z = ++x + y;
x += 2;
```

**2.17** Explica la diferencia entre los operadores `==` y `===` y pon dos ejemplos en los que den resultados distintos.

**2.18** ¿Qué es el patrón MVC? Explica sus ventajas y su funcionamiento.

**2.19**
a) ¿Qué se muestra en la consola? Explica cada línea.
```js
function calcularPrecio(precio, socio) {
    if (socio) {
        return precio * 0.8;
    }
    return precio;
    console.log("Fin");
}
const conIVA = p => p * 1.21;
console.log(calcularPrecio(10, true));
console.log(calcularPrecio(10, false));
console.log(conIVA(calcularPrecio(100, true)));
```
b) ¿Se llega a ejecutar `console.log("Fin")`? ¿Por qué?

**2.20** Una aplicación tiene `modelo.js`, `vista.js` y `controlador.js`. ¿En qué orden deben cargarse con `<script>` y por qué? ¿Qué error aparecería si el controlador se cargara el primero y ejecutara código nada más cargar?

---

# ✅ Soluciones

## RA2

**2.1** a) Un bucle es una estructura que **repite** un bloque de instrucciones mientras se cumple una condición o para cada elemento de una colección. Evita repetir código y permite procesar datos de forma automática (recorrer listas, acumular, pedir datos hasta que sean válidos). b) **`for`**: cuando se sabe cuántas vueltas dar (contador con inicio, condición e incremento). **`while`**: repite mientras la condición sea cierta, se comprueba antes; cuando no se sabe cuántas vueltas habrá. **`do…while`**: comprueba la condición al final, se ejecuta al menos una vez; ideal para validar entradas. **`for…of`**: recorre los **valores** de un iterable (arrays, strings). **`for…in`**: recorre las **claves** de un objeto.

**2.2** a) El ámbito es la zona del código donde una variable existe y puede usarse. Es importante porque evita conflictos de nombres, libera memoria y hace el código predecible. b) **Global:** declarada fuera de todo, accesible en todo el programa. **De función:** declarada dentro de una función, solo existe en ella. **De bloque:** declarada dentro de `{}` con `let` o `const`, solo existe en ese bloque. `var` tiene ámbito de **función** e ignora los bloques; `let` y `const` tienen ámbito de **bloque**; `const` además no se puede reasignar.

**2.3** a) **"Verdadero"**. `!a` = `true`; `b && !a` = `true && true` = `true`; `a || true` = `false || true` = `true` → entra en el `if`. b)

| a | b | !a | b && !a | a \|\| (b && !a) |
|---|---|---|---|---|
| true | true | false | false | true |
| true | false | false | false | true |
| false | true | true | true | true |
| false | false | true | false | false |

**2.4** a) **4**. Suma los impares entre 1 y 3: i=1 (impar, total 1), i=2 (par, sigue 1), i=3 (impar, total 4), i=4 sale. b) `let total = 0` acumulador inicializado a 0; `let limite = 3` tope del bucle; `for (let i = 1; i <= limite; i++)` recorre 1, 2, 3; `if (i % 2 !== 0)` el resto entre 2 no es 0 → impar; `total += i` suma el impar al acumulador; `console.log(total)` muestra 4.

**2.5** a) **"Casi fin de semana"**. Entra en `case "martes"`, no hay `break` y cae a `case "miercoles"` (asigna "Mediados de semana") y a `case "jueves"`, que sobrescribe con "Casi fin de semana" y hace `break`. b) lunes → "Inicio de semana"; martes, miércoles y jueves → "Casi fin de semana" (por el `break` que falta); viernes, sábado, domingo → "Fin de semana" (`default`).

**2.6** a) **6** (0+1+2+3). b) `contador` y `suma` empiezan en 0; `do { … }` se ejecuta al menos una vez; `suma += contador` acumula; `contador++` incrementa; `while (contador <= 3)` repite mientras contador sea ≤ 3. Vueltas: suma 0, 1, 3, 6; contador termina en 4.

**2.7** a) `Dentro - bloqueVar: D`; `Fuera - globalVar: C`; `Fuera - bloqueVar: B`. `var` tiene ámbito de función: el `var globalVar` del bloque **no crea otra variable**, reasigna la misma, que pasa a valer "C". `let` tiene ámbito de bloque: el `let bloqueVar` interior es una variable **nueva** que solo existe dentro del `if`; fuera sigue valiendo "B". b) Línea a línea: global var "A"; global let "B"; `if (true)` siempre entra; redeclara/reasigna la misma var → "C"; crea let local "D"; imprime D; imprime C; imprime B.

**2.8** Línea 1: `Resultado 1: undefined`. Línea 3: `Resultado 2: 10`. Línea 4: `Resultado 3: Función declarada ejecutada`. El **hoisting** es el comportamiento por el que JavaScript, antes de ejecutar, "eleva" las **declaraciones** al principio de su ámbito (no las asignaciones). `var numero` sube con valor `undefined` y la asignación (10) se queda en la línea 2. Las funciones declaradas suben completas, por eso se pueden llamar antes. Una función expresión (`var funcionExpresion = function…`) solo eleva la variable (`undefined`): si se llamara antes de la línea 6 daría `TypeError: funcionExpresion is not a function`.

**2.9** `var`: ámbito de función, se puede redeclarar y reasignar, se eleva como `undefined`. `let`: ámbito de bloque, se reasigna pero no se redeclara, se eleva en TDZ (error si se usa antes). `const`: ámbito de bloque, no se reasigna ni se redeclara, hay que inicializarla; si es objeto/array, su contenido sí se puede modificar.
```js
var a = 1; var a = 2;            // permitido
let b = 1; b = 2;                // reasignar sí; let b = 3 → error
const c = { n: 1 }; c.n = 2;     // contenido sí; c = {} → error
```

**2.10** `if` (ejecuta si se cumple), `if…else` (dos caminos), `if…else if…else` (varios caminos, gana la primera que se cumple), `switch` (una variable comparada con valores exactos con `===`, cada `case` con `break`, `default`) y operador ternario (`cond ? a : b`, elige un valor). Ejemplos: ver NF1 · RA2 · Parte 06 de los apuntes.

**2.11** a) `string` ("hola"), `number` (3.5), `boolean` (true), `undefined`, `null`, `bigint` (10n), `symbol` y `object` ({}, [], Date). b) `"string"`, `"number"`, `"object"` (los arrays son objetos), `"object"` (error histórico), `"155"` (concatena), `10` (la resta convierte), `15` (parseInt lee hasta lo que no es dígito), `NaN` (Number exige que todo sea numérico).

**2.12** `for…in` recorre las **claves** (propiedades) de un objeto; en un array da los índices como texto. `for…of` recorre los **valores** de un iterable (array, string, Set, Map); no funciona con objetos `{}`. `for…in` para objetos, `for…of` para arrays y strings.
```js
for (let k in {a: 1, b: 2}) console.log(k);   // a b
for (let v of [10, 20]) console.log(v);       // 10 20
```

**2.13** a) `"10 7 1 "` (i = 10, 7, 4 → se salta con `continue`, 1). b) Con `var`, `i` sigue existiendo fuera del bucle y valdría **-2** (último valor que hizo falsa la condición).

**2.14** `saldo -= 12;`. Si se olvida, `saldo` nunca baja, la condición siempre es cierta y se produce un **bucle infinito**. Con la línea: muestra `4 2`.

**2.15**
```js
let nota = parseFloat(prompt("Nota"));
let texto;
if (isNaN(nota) || nota < 0 || nota > 10) texto = "Nota incorrecta";
else if (nota < 5) texto = "Suspenso";
else if (nota < 7) texto = "Aprobado";
else if (nota < 9) texto = "Notable";
else texto = "Sobresaliente";
document.write(texto);
```

**2.16** `y = x++` → y = 5, x = 6. `z = ++x + y` → x = 7, z = 7 + 5 = 12. `x += 2` → x = 9. Final: **x = 9, y = 5, z = 12**.

**2.17** `==` compara solo el valor (convierte tipos); `===` compara valor y tipo. `5 == "5"` → true pero `5 === "5"` → false; `0 == false` → true pero `0 === false` → false.

**2.18** MVC (Modelo-Vista-Controlador) es un patrón de arquitectura que organiza la aplicación en **tres capas independientes** para separar la lógica de la presentación. **Modelo:** datos y lógica de negocio (cálculos, reglas, acceso a datos); no sabe cómo se muestran. **Vista:** presenta los datos al usuario (HTML, consola); no calcula. **Controlador:** intermediario; recibe las acciones del usuario, pide los datos al modelo y se los pasa a la vista. **Funcionamiento:** el usuario actúa → el controlador llama al modelo → el modelo devuelve los datos → el controlador actualiza la vista → el usuario ve el resultado. **Ventajas:** separación de responsabilidades, mantenimiento y escalabilidad más fáciles (se cambia la vista sin tocar el modelo), reutilización del código, trabajo en equipo más eficiente y mejor organización.

**2.19** a) `8` (es socio: 10 · 0.8), `10` (no es socio: devuelve el precio tal cual) y `96.8` (100 · 0.8 = 80; 80 · 1.21 = 96.8). `calcularPrecio` es una función declarada con dos parámetros; `conIVA` es una función flecha de una línea que devuelve `p * 1.21`; en la última línea el resultado de una función se pasa como argumento a la otra. b) No: `return` termina la función, así que lo que hay después nunca se ejecuta (código muerto).

**2.20** Modelo → vista → controlador, porque el controlador **usa** las variables y funciones del modelo y de la vista, que deben existir antes. Si el controlador se cargara primero y ejecutara algo al cargar, aparecería `ReferenceError: calcularX is not defined`.
