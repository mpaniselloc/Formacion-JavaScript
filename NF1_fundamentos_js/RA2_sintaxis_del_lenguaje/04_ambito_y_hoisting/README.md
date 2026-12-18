# NF1 · RA2 · Parte 04 — Ámbito (scope) y hoisting

Dos conceptos clave para entender cómo se comporta JavaScript, tanto en teoría (*"¿Qué es el scope?"*, *"¿Qué es el hoisting?"*) como en código (*"¿Qué se imprime fuera del bloque y por qué?"*). Si entiendes esta parte, entiendes de verdad la diferencia entre `var`, `let` y `const`.

- **04-A:** Ámbito global, de función y de bloque.
- **04-B:** Hoisting (elevación) de variables y funciones.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). En esta lección los **Tu turno** son casi siempre **predecir antes de ejecutar**: escribe tu predicción en un comentario, ejecuta y compara. Así se entrena a leer código como lo lee JavaScript.

---

# 04-A · Ámbito (scope)

## 1. Qué es

El **ámbito** de una variable es la **zona del código donde esa variable existe** y se puede usar. Fuera de su ámbito, la variable "no existe" (`ReferenceError: x is not defined`).

¿Por qué importa?
- Evita que una parte del programa **pise** sin querer las variables de otra.
- Libera memoria: las variables locales desaparecen al terminar su bloque o función.
- Hace el código más **predecible** y fácil de mantener.

## 2. Los tres ámbitos

```js
let club = "Delta";              // ÁMBITO GLOBAL: fuera de todo; se ve en todas partes

function reservar() {
    let pista = 3;               // ÁMBITO DE FUNCIÓN (local): solo dentro de reservar()
    console.log(club, pista);    // ✅ "Delta 3"  (desde dentro se ve lo global)

    if (pista > 0) {
        let hora = "18:00";      // ÁMBITO DE BLOQUE: solo dentro de estas { }
        var precio = 12;         // var IGNORA el bloque: es de toda la función
        console.log(hora);       // ✅
    }
    console.log(precio);         // ✅ 12  (var escapa del bloque)
    // console.log(hora);        // ❌ ReferenceError: hora is not defined
}

reservar();
// console.log(pista);           // ❌ ReferenceError: pista no existe fuera de la función
```

| Ámbito | Dónde se declara | Dónde se ve | Quién lo respeta |
|---|---|---|---|
| **Global** | Fuera de toda función y bloque | En **todo** el programa | `var`, `let`, `const` |
| **De función** (local) | Dentro de una función | Solo **dentro de esa función** | `var`, `let`, `const` |
| **De bloque** | Dentro de unas llaves `{ }` (`if`, `for`, `while`…) | Solo **dentro de ese bloque** | Solo **`let` y `const`**. `var` **lo ignora** |

> 📒
>
> - **De dentro hacia fuera sí, de fuera hacia dentro no:** un bloque ve las variables de fuera; fuera no se ven las de dentro.
> - `var` → ámbito de **función** (se "escapa" de `if` y `for`).
> - `let` / `const` → ámbito de **bloque**.
> - Una variable de dentro con el **mismo nombre** que una de fuera la **tapa** (*shadowing*) solo dentro del bloque.

> ✍️ **Tu turno 1** — En el hueco 1 de `practica.html` escribe una función `pagar()` que declare dentro `let importe = 12;` y un `if (true) { const iva = 0.21; var total = importe * (1 + iva); }`. Dentro de la función, **después** del `if`, haz `console.log(total)` y `console.log(iva)`. Llama a la función. Antes de recargar, predice: ¿cuál de los dos funciona y cuál da error? ¿Por qué? (Para que la segunda línea no pare el script, envuélvela así: `try { console.log(iva); } catch (e) { console.log(e.message); }`.)

## 3. Ejemplo completo

```js
var globalVar = "A";
let bloqueVar = "B";

if (true) {
    var globalVar = "C";       // var: NO crea otra variable; es la MISMA de fuera → la cambia a "C"
    let bloqueVar = "D";       // let: crea una variable NUEVA, solo para este bloque
    console.log("Dentro - bloqueVar:", bloqueVar);   // D
}

console.log("Fuera - globalVar:", globalVar);   // C  ← var se ha "escapado" y ha pisado la A
console.log("Fuera - bloqueVar:", bloqueVar);   // B  ← la D murió al cerrar el bloque
```

**Resultado:** `D`, `C`, `B`. Esta es *la* pregunta: explica **por qué** cambia `globalVar` y no `bloqueVar`.

> ✍️ **Tu turno 2** — Copia en el hueco 2 el ejemplo anterior pero **cambiando los nombres y los valores** (por ejemplo `var pista = 1; let turno = "mañana";` y dentro del `if`: `var pista = 5; let turno = "tarde";`). Predice en un comentario las tres salidas, ejecuta y comprueba. Después cambia el `var` de dentro por `let`: ¿qué cambia?

## 4. La trampa clásica del bucle con `var`

```js
for (var i = 0; i < 3; i++) { }
console.log(i);   // 3  ← var: i sigue viva fuera del for

for (let j = 0; j < 3; j++) { }
console.log(j);   // ❌ ReferenceError: j no existe fuera del for
```

---

# 04-B · Hoisting (elevación)

## 5. Qué es

Antes de ejecutar el código, JavaScript hace una primera pasada y **"sube" (eleva) las declaraciones** al principio de su ámbito. **Solo se eleva la declaración, no la asignación.**

```js
console.log(x);   // undefined   (no da error)
var x = 10;
console.log(x);   // 10
```

JavaScript lo interpreta como si fuera:

```js
var x;            // la DECLARACIÓN sube y vale undefined
console.log(x);   // undefined
x = 10;           // la ASIGNACIÓN se queda en su sitio
console.log(x);   // 10
```

## 6. Hoisting según cómo declares

| Qué | ¿Se eleva? | Si lo usas **antes** de su línea… |
|---|---|---|
| `var x = 10` | Sí, con valor `undefined` | Vale `undefined` |
| `let x = 10` / `const x = 10` | Sí, pero **sin inicializar** (zona muerta temporal, **TDZ**) | `ReferenceError: Cannot access 'x' before initialization` |
| `function saludar() {…}` (declarada) | Sí, **entera** (nombre + cuerpo) | ✅ **Funciona** |
| `var saludar = function() {…}` (expresión) | Solo la variable (`undefined`) | `TypeError: saludar is not a function` |
| `const saludar = () => {…}` (flecha) | Como `const` (TDZ) | `ReferenceError` |

```js
saludar();                          // ✅ "Hola" — la función declarada sube entera
function saludar() { console.log("Hola"); }

despedir();                         // ❌ TypeError: despedir is not a function
var despedir = function() { console.log("Adiós"); };
```

> 📒
>
> - Hoisting = **las declaraciones suben** al principio de su ámbito; **las asignaciones no**.
> - `var` → sube como `undefined`.
> - `let`/`const` → suben pero quedan en la **TDZ** (*Temporal Dead Zone*) → error si se usan antes.
> - **Funciones declaradas** → suben **completas**: se pueden llamar antes de escribirlas.
> - **Funciones expresión** → se comportan como la variable que las guarda.

> ✍️ **Tu turno 3** — En el hueco 3, predice y luego comprueba (cada caso dentro de su `try { … } catch (e) { console.log(e.name, e.message); }` para que un error no pare los demás):
> 1. `console.log(a); var a = 1;`
> 2. `console.log(b); let b = 2;`
> 3. `saludo(); function saludo() { console.log("hola"); }`
> 4. `despedida(); var despedida = function () { console.log("adiós"); };`
>
> Apunta para cada uno: valor que sale **o** tipo de error (`ReferenceError` / `TypeError`).

## 7. Ejemplo completo

```js
console.log("Resultado 1:", numero);     // Línea 1
var numero = 10;                          // Línea 2
console.log("Resultado 2:", numero);     // Línea 3
funcionDeclarada();                       // Línea 4
function funcionDeclarada() {             // Línea 5
    console.log("Resultado 3: Función declarada ejecutada");
}
var funcionExpresion = function() {       // Línea 6
    console.log("Resultado 4: Función expresión ejecutada");
};
// funcionExpresion();                    // Línea 7
```

- **Línea 1** → `Resultado 1: undefined`: `var numero` se ha elevado, pero su valor (10) aún no.
- **Línea 3** → `Resultado 2: 10`: ya se ha ejecutado la asignación.
- **Línea 4** → `Resultado 3: Función declarada ejecutada`: las funciones declaradas se elevan enteras.
- Si se descomentara la línea 7 **antes** de la línea 6 → `TypeError: funcionExpresion is not a function` (vale `undefined`). En su sitio (después) funciona.

---

## 🎯 Preguntas típicas

- *"Explica qué es el ámbito (scope) y por qué es importante. Cita los tipos (global, de función y de bloque) indicando cómo afectan `var`, `let` y `const`."*
- *"¿Qué es el hoisting?"* + script con `console.log` antes de la declaración.
- *"¿Qué valores se imprimen fuera del bloque `if` y por qué?"* (el ejemplo A/B/C/D).
- *"Explica cada línea del script."* → comenta línea a línea qué variable se crea, en qué ámbito y qué vale.

---

## 📝 Ejercicios

### Ejercicio 1 · Predice y comprueba — `ej1_predice_ambito.html`
Antes de abrir el archivo, apunta en papel qué imprime cada `console.log`. Luego ábrelo con la consola (F12) y comprueba.

```js
let socio = "Ana";
var pistas = 4;

function abrirClub() {
    let socio = "Luis";
    pistas = 6;
    if (true) {
        var turno = "tarde";
        const precio = 10;
        console.log("1:", socio, pistas, turno, precio);
    }
    console.log("2:", socio, turno);
    console.log("3:", typeof precio);
}

abrirClub();
console.log("4:", socio, pistas);
console.log("5:", typeof turno);
```

### Ejercicio 2 · Arregla el bucle — `ej2_arregla_bucle.html`
Este código debería mostrar en la página *"Reserva 1, Reserva 2, Reserva 3"* y luego *"Total: 3 reservas"*, pero además deja `i` "colgando" fuera del bucle. Cámbialo para que `i` no exista fuera del `for` y el total salga de otra variable.
```js
for (var i = 1; i <= 3; i++) {
    document.write("Reserva " + i + "<br>");
}
document.write("Total: " + (i - 1) + " reservas");
```

### Ejercicio 3 · Hoisting en papel
¿Qué imprime cada línea? Si da error, di cuál y por qué.
```js
console.log(a);
var a = 1;
console.log(b);
let b = 2;
```
```js
mostrar();
function mostrar() { console.log("hola"); }
ocultar();
const ocultar = () => console.log("adiós");
```

---

## 🧪 Experimentos

1. En `ej1_predice_ambito.html` cambia `var turno` por `let turno`. ¿Qué pasa con la línea "2:"?
2. Quita la palabra `let` de `let socio = "Luis"` (deja solo `socio = "Luis"`). ¿Qué imprime ahora la línea "4:"? Acabas de modificar una global desde una función.
3. Escribe en un script `console.log(z); let z = 5;` y lee el error: `Cannot access 'z' before initialization` (TDZ).

---

## ❓ Preguntas

1. ¿Qué es el ámbito de una variable?
2. ¿Qué ámbito tiene una variable `var` declarada dentro de un `if`?
3. ¿Qué es la *Temporal Dead Zone*?
4. ¿Por qué se puede llamar a una función declarada antes de escribirla y a una función expresión no?
5. Si dentro de una función declaro `let x` con el mismo nombre que una `x` global, ¿qué pasa con la global?

---

## ✅ Conclusiones

- **Global** (todo el programa), **función** (dentro de la función), **bloque** (dentro de `{}`: solo `let`/`const`).
- `var` **se escapa de los bloques**; `let`/`const` no.
- **Hoisting:** suben las **declaraciones**, no las asignaciones. `var` → `undefined`; `let`/`const` → TDZ; funciones declaradas → enteras.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1.**
```js
function pagar() {
    let importe = 12;
    if (true) {
        const iva = 0.21;
        var total = importe * (1 + iva);
    }
    console.log(total);                                       // 14.52 → var: ámbito de función
    try { console.log(iva); } catch (e) { console.log(e.message); }   // "iva is not defined" → const: ámbito de bloque
}
pagar();
```

**Tu turno 2.** Salidas: dentro `tarde`; fuera `pista` = **5** (el `var` de dentro es la misma variable) y `turno` = **mañana** (el `let` de dentro es otra variable). Si el `var pista` de dentro pasa a `let pista`, fuera `pista` vale **1**: ahora es una variable nueva del bloque.

**Tu turno 3.**
1. `undefined` → `var` sube con valor `undefined`.
2. `ReferenceError: Cannot access 'b' before initialization` → `let` en TDZ.
3. `hola` → la función declarada sube entera.
4. `TypeError: despedida is not a function` → sube la variable con `undefined`, no la función.

## 🧭 Soluciones paso a paso

**Ejercicio 1.**
```
1: Luis 6 tarde 10   → socio local (Luis) tapa a la global; pistas global cambiada a 6
2: Luis tarde        → turno es var: vive en toda la función aunque se creó en el if
3: undefined         → precio es const de bloque: fuera del if no existe (typeof no da error)
4: Ana 6             → el socio global sigue siendo Ana; pistas se cambió dentro de la función
5: undefined         → turno era local de abrirClub: fuera no existe
```

**Ejercicio 2.** Usar `let i` en el `for` y contar en una variable aparte:
```js
let total = 0;
for (let i = 1; i <= 3; i++) {
    document.write("Reserva " + i + "<br>");
    total++;
}
document.write("Total: " + total + " reservas");
```

**Ejercicio 3.**
- `undefined` (var elevada) y después `ReferenceError` en `b` (let en TDZ).
- `"hola"` (función declarada elevada entera) y después `ReferenceError: Cannot access 'ocultar' before initialization` (const en TDZ).

**Experimentos.** (1) La línea 2 da `ReferenceError: turno is not defined`, porque con `let` el ámbito es el bloque `if`. (2) Imprime `4: Luis 6`: sin `let`, `socio = "Luis"` asigna a la variable global.

**Preguntas.** 1) La zona del código en la que existe y se puede usar. 2) De función (o global si está fuera de toda función). 3) El tramo entre el inicio del bloque y la línea donde se declara un `let`/`const`: la variable existe pero no se puede usar. 4) Porque la función declarada se eleva entera; la expresión solo eleva la variable (con `undefined` o en TDZ). 5) Nada: dentro de la función se usa la local (la tapa) y la global queda intacta.
