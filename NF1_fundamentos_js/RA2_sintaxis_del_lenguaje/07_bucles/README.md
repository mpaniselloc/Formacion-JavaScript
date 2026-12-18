# NF1 · RA2 · Parte 07 — Bucles

Un **bucle** repite un bloque de código mientras se cumpla una condición o para cada elemento de una colección. Es el tema estrella de los ejercicios de código: *"¿Cuál es el valor final de total/suma y por qué? Explica cada línea."* La clave es saber **hacer una traza** (seguir el bucle vuelta a vuelta en papel).

- **07-A:** `for`.
- **07-B:** `while` y `do…while`.
- **07-C:** `for…in`, `for…of` y `forEach`.
- **07-D:** `break` y `continue`.
- **07-E:** Cómo hacer una traza.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 07-A · `for`

## 1. Cuando sabes **cuántas veces** repetir

```js
for (let i = 1; i <= 5; i++) {
    console.log("Número: " + i);
}
```

```
for ( INICIO ; CONDICIÓN ; ACTUALIZACIÓN ) { CUERPO }
```

1. **Inicio** (`let i = 1`): se ejecuta **una sola vez**, al principio.
2. **Condición** (`i <= 5`): se comprueba **antes de cada vuelta**. Si es `false`, el bucle termina.
3. **Cuerpo**: lo que se repite.
4. **Actualización** (`i++`): se ejecuta **al final de cada vuelta**; luego vuelve al paso 2.

> 📒
>
> - `for (let i = 0; i < 10; i++)` → **10 vueltas** (0 a 9). `for (let i = 1; i <= 10; i++)` → también 10 (1 a 10).
> - Se puede contar hacia atrás (`i--`) o de 2 en 2 (`i += 2`).
> - Patrón **acumulador**: `let total = 0;` **fuera** del bucle y `total += …` **dentro**.

```js
// Impares positivos menores que max, de mayor a menor
let max = 10, mensaje = "";
if (max % 2 === 0) max = max - 1;        // si es par, empezamos en el impar anterior
for (let n = max; n > 0; n -= 2) {
    mensaje += n + "\n";
}
alert(mensaje);   // 9 7 5 3 1 (uno por línea)
```

> ✍️ **Tu turno 1** — En el hueco 1, con bucles `for`:
> 1. Muestra en la consola la **tabla de multiplicar del 7** (*"7 x 1 = 7"* … *"7 x 10 = 70"*).
> 2. Calcula la **suma de los números del 1 al 100** con un acumulador (debe dar 5050).
> 3. Construye un texto con la **cuenta atrás de 10 a 0 de 2 en 2** (*"10 8 6 4 2 0"*) y muéstralo con un único `console.log`.

---

# 07-B · `while` y `do…while`

## 2. `while`: mientras se cumpla

Cuando **no sabes cuántas vueltas** dará (depende de lo que pase dentro):

```js
let saldo = 50;
let partidos = 0;
while (saldo >= 12) {       // se comprueba ANTES de cada vuelta
    saldo -= 12;
    partidos++;
}
console.log(partidos, saldo);   // 4 2
```

⚠️ Si la condición **nunca** se vuelve `false` → **bucle infinito** (la pestaña se cuelga). Asegúrate de que algo dentro del bucle la acerque a `false`.

## 3. `do…while`: al menos una vez

La condición se comprueba **al final**, así que el cuerpo se ejecuta **siempre al menos una vez**:

```js
let i = 42;
do {
    console.log("Número: " + i);   // se imprime "Número: 42" aunque 42 < 40 sea false
    i++;
} while (i < 40);
```

Uso típico: **pedir un dato hasta que sea válido**.

```js
let edad;
do {
    edad = parseInt(prompt("Edad (número positivo)"));
} while (isNaN(edad) || edad < 0);
```

| | `while` | `do…while` |
|---|---|---|
| Comprueba la condición | **Antes** de cada vuelta | **Después** de cada vuelta |
| Vueltas mínimas | **0** | **1** |

> ✍️ **Tu turno 2** — En el hueco 2:
> 1. Con un `while`: un jugador tiene 1000 puntos de ranking y pierde un **10 %** cada mes que no juega. ¿Cuántos meses tarda en bajar de 500 puntos? Muestra cada mes (*"Mes 1: 900 puntos"*) y el resultado final.
> 2. Con un `do…while`: pide con `prompt` una contraseña hasta que tenga **al menos 6 caracteres** (`.length`), y al final muestra *"Contraseña aceptada"*.
> 3. Escribe un `while` cuya condición sea falsa desde el principio y un `do…while` con la misma condición. ¿Cuántas veces se ejecuta cada uno?

---

# 07-C · `for…in`, `for…of` y `forEach`

## 4. `for…in`: recorre las **claves** (propiedades) de un objeto

```js
const alumno = { nombre: "Eva", apellido: "Díaz", edad: 25 };
for (let clave in alumno) {
    console.log(clave + ": " + alumno[clave]);   // nombre: Eva / apellido: Díaz / edad: 25
}
```

Con un array, `for…in` da los **índices** (`"0"`, `"1"`…, como texto), no los valores.

## 5. `for…of`: recorre los **valores** de un iterable (array, string, Set, Map)

```js
const semana = ["Lunes", "Martes", "Miércoles"];
for (let dia of semana) {
    console.log(dia);            // Lunes / Martes / Miércoles
}
for (let letra of "pádel") {
    console.log(letra);          // p / á / d / e / l
}
```

`for…of` **no** funciona con objetos normales (`{}`) → `TypeError: alumno is not iterable`.

## 6. `forEach`: método de los arrays

```js
const numeros = [1, 2, 3];
numeros.forEach(function (num, indice) {
    console.log(indice + ": " + num);
});
```

| | `for…in` | `for…of` | `forEach` |
|---|---|---|---|
| Recorre | **Claves / índices** | **Valores** | **Valores** (y el índice) |
| Para | **Objetos** | **Arrays, strings**, Set, Map | Solo **arrays** |
| ¿Admite `break`? | Sí | Sí | **No** |

> 📒 Truco para no confundirlos: **in** → **í**ndices/claves (**in**dex); **of** → valores (**of** = "de lo que contiene").

> ✍️ **Tu turno 3** — En el hueco 3 tienes `const pista = { numero: 4, tipo: "cristal", cubierta: true, precio: 12 };` y `const horas = ["9:00", "10:00", "11:00"];`.
> 1. Muestra cada propiedad de `pista` como *"numero → 4"* con `for…in`.
> 2. Muestra cada hora con `for…of`.
> 3. Muestra *"1. 9:00"*, *"2. 10:00"*… con `forEach` (usando el índice).
> 4. Cuenta las **vocales** de la palabra `"murciélago"` con `for…of` e `includes` (`"aeiouáéíóú".includes(letra)`).

---

# 07-D · `break` y `continue`

```js
for (let i = 1; i <= 10; i++) {
    if (i === 3) continue;   // salta ESTA vuelta y pasa a la siguiente
    if (i === 6) break;      // SALE del bucle del todo
    console.log(i);          // 1 2 4 5
}
```

---

# 07-E · Cómo hacer una traza

Haz una **tabla** con una columna por variable y una fila por vuelta. Ejemplo:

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

| Vuelta | `i` | `i <= 3` | `i % 2 !== 0` (impar) | `total` |
|---|---|---|---|---|
| inicio | — | — | — | 0 |
| 1 | 1 | true | true | 0 + 1 = **1** |
| 2 | 2 | true | false | 1 |
| 3 | 3 | true | true | 1 + 3 = **4** |
| fin | 4 | **false** → sale | | **4** |

**Resultado: `4`** (suma de los impares entre 1 y 3).

Otro, con `do…while`:

```js
let contador = 0, suma = 0;
do {
    suma += contador;
    contador++;
} while (contador <= 3);
console.log(suma);
```

| Vuelta | `suma += contador` | `contador++` | `contador <= 3` |
|---|---|---|---|
| 1 | 0 + 0 = 0 | 1 | true |
| 2 | 0 + 1 = 1 | 2 | true |
| 3 | 1 + 2 = 3 | 3 | true |
| 4 | 3 + 3 = **6** | 4 | false → sale |

**Resultado: `6`.**

> ✍️ **Tu turno 4** — Haz la **traza en tu cuaderno** (tabla con una fila por vuelta) de este código y escribe el valor final de `r` y de `i`. Después cópialo en el hueco 4 y comprueba.
> ```js
> let r = 0;
> let i = 1;
> while (i < 20) {
>     if (i % 3 === 0) r += i;
>     i *= 2;
> }
> console.log(r, i);
> ```

---

## 🎯 Preguntas típicas

- *"Explica qué es un bucle y para qué se utiliza. Cita y explica los tipos (`for`, `while`, `do…while`, `for…of`, `for…in`) indicando cuándo es más adecuado cada uno."*
- *"Explica la diferencia entre `for…in` y `for…of`."*
- *"¿Cuál es el valor final de la variable X y por qué? Explica cada línea del script."* → **traza**.
- Test: *"¿Qué instrucción repite un código 10 veces?"* → `for (i = 0; i < 10; i++)`.

---

## 📝 Ejercicios

### Ejercicio 1 · Horario de pistas — `ej1_horario.html`
Con un `for`, genera una **tabla HTML** con las franjas de 9:00 a 21:00, de hora en hora (*"9:00 - 10:00"*…). Marca las franjas de 18:00 en adelante como *"Hora punta"* (12 €) y el resto como *"Normal"* (8 €).

### Ejercicio 2 · Bono de partidos — `ej2_bono.html`
Pide un saldo inicial. Con un `while`, descuenta 12 € por partido mientras quede saldo suficiente y muestra cada partido (*"Partido 1: quedan 38 €"*). Al final: total de partidos y saldo sobrante.

### Ejercicio 3 · Validar con `do…while` — `ej3_validar.html`
Pide un nivel de juego entre 1 y 7 y **repite la pregunta** hasta que el usuario escriba un número válido. Después muestra *"Nivel X registrado"*.

### Ejercicio 4 · Recorrer — `ej4_recorrer.html`
Con el objeto `const reserva = { socio: "Ana", pista: 3, hora: "18:00", pagada: true };` muestra todas sus propiedades con `for…in`. Con el array `const jugadores = ["Ana", "Luis", "Marta", "Pau"];` muestra una lista numerada con `for…of` y otra con `forEach` (usando el índice).

### Ejercicio 5 · Trazas en papel
```js
// a)
let r = 1;
for (let i = 1; i <= 4; i++) { r *= i; }
console.log(r);

// b)
let x = 10, veces = 0;
while (x > 1) { x = Math.floor(x / 2); veces++; }
console.log(x, veces);

// c)
let texto = "";
for (let i = 5; i > 0; i -= 2) { texto += i + "-"; }
console.log(texto);

// d)
let cuenta = 0;
for (let i = 0; i < 10; i++) {
    if (i % 3 === 0) continue;
    if (i === 8) break;
    cuenta++;
}
console.log(cuenta);
```

---

## 🧪 Experimentos

1. En `ej2_bono.html`, cambia `saldo -= 12` por `saldo - 12` (sin el `=`). **No lo ejecutes sin guardar todo**: es un bucle infinito. ¿Por qué?
2. Usa `for…of` con el objeto `reserva`. Lee el error: `reserva is not iterable`.
3. Usa `for…in` con el array `jugadores`. ¿Qué imprime? ¿De qué tipo es cada índice (`typeof`)?

---

## ❓ Preguntas

1. ¿Cuándo es mejor un `for` y cuándo un `while`?
2. ¿Cuál es la diferencia entre `while` y `do…while`?
3. ¿Qué diferencia hay entre `for…in` y `for…of`?
4. ¿Qué hacen `break` y `continue`?
5. ¿Cuántas veces se ejecuta `for (let i = 0; i < 9; i++)`?

---

## ✅ Conclusiones

- `for`: número de vueltas conocido. `while`: depende de una condición. `do…while`: **al menos una vez**.
- `for…in` → **claves** de objetos; `for…of` → **valores** de arrays/strings; `forEach` → arrays.
- Acumuladores (`total += …`, `texto += …`) declarados **fuera** del bucle.
- Para predecir un bucle: **traza en tabla**, vuelta a vuelta.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1.**
```js
for (let i = 1; i <= 10; i++) console.log(`7 x ${i} = ${7 * i}`);

let suma = 0;
for (let i = 1; i <= 100; i++) suma += i;
console.log(suma);                       // 5050

let cuenta = "";
for (let i = 10; i >= 0; i -= 2) cuenta += i + " ";
console.log(cuenta.trim());              // "10 8 6 4 2 0"
```

**Tu turno 2.**
```js
let puntos = 1000, meses = 0;
while (puntos >= 500) {
    puntos *= 0.9;
    meses++;
    console.log(`Mes ${meses}: ${puntos.toFixed(0)} puntos`);
}
console.log(`Tarda ${meses} meses`);     // 7 meses (478 puntos)

let clave;
do {
    clave = prompt("Contraseña (mínimo 6 caracteres)") || "";
} while (clave.length < 6);
console.log("Contraseña aceptada");

let x = 10;
while (x < 5) { console.log("while"); }        // 0 veces
do { console.log("do...while"); } while (x < 5); // 1 vez
```

**Tu turno 3.**
```js
for (let clave in pista) console.log(clave + " → " + pista[clave]);
for (let h of horas) console.log(h);
horas.forEach((h, i) => console.log(`${i + 1}. ${h}`));
let vocales = 0;
for (let letra of "murciélago") {
    if ("aeiouáéíóú".includes(letra)) vocales++;
}
console.log(vocales);   // 5
```

**Tu turno 4.**

| Vuelta | `i` al entrar | `i < 20` | `i % 3 === 0` | `r` | `i *= 2` |
|---|---|---|---|---|---|
| 1 | 1 | true | no | 0 | 2 |
| 2 | 2 | true | no | 0 | 4 |
| 3 | 4 | true | no | 0 | 8 |
| 4 | 8 | true | no | 0 | 16 |
| 5 | 16 | true | no | 0 | 32 |
| fin | 32 | **false** | | | |

Resultado: `0 32`. (Trampa: `i` vale 1, 2, 4, 8, 16: **ninguno** es múltiplo de 3.)

## 🧭 Soluciones paso a paso

**Ejercicio 1.** `for (let h = 9; h < 21; h++)`: cada vuelta añade una fila `h + ":00 - " + (h + 1) + ":00"` y con un ternario `h >= 18 ? "Hora punta" : "Normal"`.

**Ejercicio 2.** `while (saldo >= 12) { saldo -= 12; partidos++; ... }`. Con 50 € → 4 partidos y sobran 2 €.

**Ejercicio 3.** `do { nivel = parseInt(prompt(...)); } while (isNaN(nivel) || nivel < 1 || nivel > 7);`.

**Ejercicio 4.** Ver `ej4_recorrer.html`.

**Ejercicio 5.**
- a) `r` = 1·1·2·3·4 = **24** (factorial de 4).
- b) x: 10 → 5 → 2 → 1; **`1 3`**.
- c) i = 5, 3, 1 → **`"5-3-1-"`**.
- d) i=0 continue · 1 ✓ · 2 ✓ · 3 continue · 4 ✓ · 5 ✓ · 6 continue · 7 ✓ · 8 break → **5**.

**Experimentos.** (1) `saldo - 12` calcula pero no guarda: `saldo` nunca baja y la condición siempre es `true`. (3) Imprime `"0"`, `"1"`, `"2"`, `"3"`: índices en forma de `string`.

**Preguntas.** 1) `for` si sabes cuántas vueltas; `while` si depende de algo que cambia dentro. 2) `do…while` comprueba al final y se ejecuta al menos una vez. 3) `in` da claves/índices (objetos); `of` da valores (iterables). 4) `break` sale del bucle; `continue` salta a la siguiente vuelta. 5) 9 veces (0 a 8).
