# NF2 · RA4 · Parte 04 — Arrays asociativos y bidimensionales

A veces un número no es la mejor forma de identificar un dato (arrays **asociativos**) y a veces una sola fila se queda corta (arrays **bidimensionales**, o matrices).

- **04-A:** Arrays asociativos: claves en lugar de números.
- **04-B:** Arrays bidimensionales: filas y columnas.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 04-A · Arrays asociativos

## 1. La idea

En un array normal preguntas «¿qué hay en la posición 2?». En uno **asociativo** preguntas por un **nombre**: «¿quién es el monitor del grupo B?».

Un array asociativo guarda parejas **clave → valor** y se accede por la **clave** (*key*).

```js
// Con objeto literal: la forma recomendada en JavaScript
let monitores = {
    A: "Eva",
    B: "Juan",
    C: "Toni"
};

console.log(monitores["A"]);    // "Eva"   → con corchetes y la clave entre comillas
console.log(monitores.A);       // "Eva"   → con punto
```

**En JavaScript los arrays asociativos son, en realidad, objetos.** En código antiguo verás esta otra forma:

```js
let notas = new Array();
notas["A"] = "la";
notas["B"] = "si";
console.log(notas["A"]);      // "la"
console.log(notas.length);    // 0  ❌ ¡no los cuenta!
```

Funciona porque un array también es un objeto, pero `length`, `push`, `forEach`… **ignoran** esas claves. Por eso se recomienda `{ }`.

## 2. Leer, añadir, cambiar, borrar

```js
let stock = { pala: 3, grip: 20 };

stock["pelotas"] = 40;             // añade una clave nueva
stock.pala = 2;                    // cambia el valor
delete stock.grip;                 // borra la pareja
console.log(stock);                // { pala: 2, pelotas: 40 }
console.log(stock["red"]);         // undefined → esa clave no existe
console.log("pala" in stock);      // true      → ¿existe la clave?
```

**¿Punto o corchetes?** Si la clave está en una **variable**, solo valen los corchetes:

```js
let buscado = "pala";
console.log(stock[buscado]);   // 2          ✅ usa el valor de la variable
console.log(stock.buscado);    // undefined  ❌ busca una clave llamada "buscado"
```

## 3. Recorrer con `for…in`

```js
for (let grupo in monitores) {
    console.log("El grupo " + grupo + " es de " + monitores[grupo]);
}
// El grupo A es de Eva
// El grupo B es de Juan
// El grupo C es de Toni
```

`grupo` es la **clave** y `monitores[grupo]`, el **valor**. También puedes convertirlo en arrays normales:

| Método | Devuelve |
|---|---|
| `Object.keys(monitores)` | `["A", "B", "C"]` |
| `Object.values(monitores)` | `["Eva", "Juan", "Toni"]` |
| `Object.entries(monitores)` | `[["A", "Eva"], ["B", "Juan"], ["C", "Toni"]]` |

Para saber **cuántos** elementos tiene: `Object.keys(monitores).length` → 3.

## 4. Array normal frente a asociativo

| | Array normal | Array asociativo (objeto) |
|---|---|---|
| Se accede por | Índice numérico (0, 1, 2…) | Clave (texto) |
| Orden | Es lo importante: es una lista | No es lo importante |
| `length` y métodos (`push`, `map`…) | Sí | No |
| Se recorre con | `for`, `for…of`, `forEach` | `for…in`, `Object.keys` |
| Úsalo para | Listas de elementos del mismo tipo | Datos con nombre: fichas, precios por producto, configuración |

> 📒
>
> - Asociativo = parejas **clave → valor**; en JavaScript, un **objeto**.
> - Clave en una variable → **corchetes**.
> - Se recorre con **`for…in`**.

> ✍️ **Tu turno 1** — En el hueco 1:
> 1. Crea `tarifas` con estas claves: `lunes: 8`, `viernes: 10`, `domingo: 12`.
> 2. Añade `sábado` con 12 y sube el viernes a 11.
> 3. Recórrelo con `for…in` mostrando *"lunes: 8 €"*, etc.
> 4. Muestra cuántas tarifas hay y la suma de todas.
> 5. Con `let dia = "domingo";`, muestra su tarifa usando la variable.

## 5. Contar repeticiones: el uso estrella

```js
let votos = ["Norte", "Sur", "Norte", "Central", "Norte"];
let recuento = {};

for (let pista of votos) {
    recuento[pista] = (recuento[pista] || 0) + 1;   // si aún no existe, empieza en 0
}
console.log(recuento);   // { Norte: 3, Sur: 1, Central: 1 }
```

---

# 04-B · Arrays bidimensionales

## 6. Un array de arrays

Un array **bidimensional** (o **matriz**) es un array cuyos elementos son, a su vez, arrays. Piensa en una hoja de cálculo: **filas** y **columnas**.

```js
let matriz = [
    ["A", "B", "C"],    // fila 0
    ["D", "E", "F"],    // fila 1
    ["G", "H", "I"]     // fila 2
];
```

| | Columna 0 | Columna 1 | Columna 2 |
|---|---|---|---|
| **Fila 0** | A | B | C |
| **Fila 1** | D | E | F |
| **Fila 2** | G | H | I |

Se usan **dos índices: primero la fila y luego la columna**.

```js
console.log(matriz[1][2]);        // "F"               → fila 1, columna 2
console.log(matriz[0]);           // ["A", "B", "C"]   → la fila entera
console.log(matriz.length);       // 3                 → número de FILAS
console.log(matriz[0].length);    // 3                 → columnas de la fila 0
```

Los métodos actúan sobre el array **principal**: `matriz.pop()` quita la **última fila entera**. Para quitar un elemento de una fila: `matriz[0].pop()`.

## 7. Recorrerla: un bucle dentro de otro

```js
let notasAlumno = [
    [8, 7, 9],
    [6, 5, 7]
];

for (let i = 0; i < notasAlumno.length; i++) {              // filas
    console.log("Alumno " + (i + 1) + ":");
    for (let j = 0; j < notasAlumno[i].length; j++) {       // columnas de ESA fila
        console.log("  Nota " + (j + 1) + ": " + notasAlumno[i][j]);
    }
}
```

Por cada vuelta del bucle de fuera, el de dentro da **todas** las suyas:

| `i` | `j` | `notasAlumno[i][j]` |
|---|---|---|
| 0 | 0, 1, 2 | 8, 7, 9 |
| 1 | 0, 1, 2 | 6, 5, 7 |

Con `for…of` queda más corto: `for (let fila of notasAlumno) { for (let nota of fila) { … } }`.

## 8. Filas con datos distintos: `[cliente, importe]`

Cuando cada columna significa una cosa, basta un bucle y los índices de columna:

```js
let facturas = [["Olga", 1200], ["Paco", 100], ["Sara", 900]];

for (let i = 0; i < facturas.length; i++) {
    console.log((i + 1) + ": " + facturas[i][0] + " - " + facturas[i][1] + " €");
}

// Desestructurar: da nombre a cada columna
for (let [cliente, importe] of facturas) {
    if (importe < 1000) { console.log(cliente, importe); }   // Paco 100 · Sara 900
}
```

> 📒
>
> - `matriz[fila][columna]`.
> - `matriz.length` = filas; `matriz[i].length` = columnas de la fila `i`.
> - Recorrer = **bucle de filas** con un **bucle de columnas** dentro.

> ✍️ **Tu turno 2** — En el hueco 2 tienes `sala`, un plano de asientos de 3 filas donde `0` es libre y `1`, ocupado:
> 1. Muestra el estado del asiento de la **fila 2, columna 0**.
> 2. Ocupa el de la fila 0, columna 3.
> 3. Cuenta con dos bucles cuántos quedan **libres**.
> 4. Dibuja el plano en `#sala`: una línea por fila, con `□` para los libres y `■` para los ocupados.

---

## 🎯 Preguntas típicas

- *"¿Cuál es la diferencia fundamental entre un array normal y uno asociativo, y cómo afecta a su uso?"*
- *"¿Qué valor tiene `matriz[1][2]`? ¿Y qué quita `matriz.pop()`?"*
- *"Completa los dos `for` que recorren la matriz y explica qué mide cada `length`."*

---

## 📝 Ejercicios

### Ejercicio 1 · Facturas — `ej1_facturas.html`
Declara el array bidimensional `facturas` con al menos 5 parejas `[cliente, importe]`, con importes por encima y por debajo de 1000. Muestra: a) todas, numeradas desde 1; b) solo las de menos de 1000 €; c) el total facturado.

### Ejercicio 2 · Diccionario — `ej2_diccionario.html`
Un array asociativo con 6 palabras en español y su traducción al inglés. Con un `input` y un botón, muestra la traducción o *"No está en el diccionario"*. Debajo, lista todas las parejas con `for…in`.

### Ejercicio 3 · Cuadro de partidos — `ej3_cuadro.html`
Con una matriz de pistas (filas) y horas (columnas) que contiene nombres o `""`, dibuja una **tabla HTML** con dos bucles: verde con *"Libre"* si está vacía, roja con el nombre si está ocupada.

---

## 🧪 Experimentos

1. `matriz[5][0]` → `TypeError: Cannot read properties of undefined (reading '0')`. La fila 5 no existe, y a `undefined` no se le puede pedir `[0]`. En cambio, `matriz[0][5]` da solo `undefined`.
2. En el bucle interior, pon `i++` en lugar de `j++`. `j` se queda en 0 e `i` se sale de la matriz → `TypeError: Cannot read properties of undefined (reading 'length')`.
3. `let t = { 2: "b", 1: "a", x: "c" }; for (let k in t) console.log(k);` → `1, 2, x`. Las claves numéricas salen primero y ordenadas.

---

## ❓ Preguntas

1. ¿Por qué `length` vale 0 en un `new Array()` al que solo le has puesto claves de texto?
2. ¿Cuándo es obligatorio usar corchetes para leer una clave?
3. ¿Cómo se sabe el número de filas de una matriz? ¿Y el de columnas?
4. ¿Qué hace `matriz[0].push("Z")`?
5. ¿Con qué bucle recorres un array asociativo?

---

## ✅ Conclusiones

- **Asociativo:** clave → valor, se recorre con `for…in`; en JavaScript es un objeto.
- **Bidimensional:** `matriz[fila][columna]`, se recorre con dos bucles anidados.
- `length` cuenta **filas**; `length` de una fila cuenta sus **columnas**.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
let tarifas = { lunes: 8, viernes: 10, domingo: 12 };
tarifas["sábado"] = 12;
tarifas.viernes = 11;

let suma = 0;
for (let d in tarifas) {
    console.log(d + ": " + tarifas[d] + " €");
    suma += tarifas[d];
}
console.log(Object.keys(tarifas).length, suma);   // 4 43

let dia = "domingo";
console.log(tarifas[dia]);                        // 12
```

**Tu turno 2**
```js
let sala = [
    [0, 1, 1, 0],
    [0, 0, 1, 0],
    [1, 1, 0, 0]
];
console.log(sala[2][0]);      // 1: ocupado
sala[0][3] = 1;

let libres = 0;
let plano = "";
for (let i = 0; i < sala.length; i++) {
    for (let j = 0; j < sala[i].length; j++) {
        if (sala[i][j] === 0) {
            libres++;
            plano += "□";
        } else {
            plano += "■";
        }
    }
    plano += "<br>";          // al terminar cada fila
}
console.log(libres);          // 6
document.getElementById("sala").innerHTML = plano;
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Un solo recorrido sirve para las tres cosas: va construyendo dos textos y acumulando el total. Ver `ej1_facturas.html`.

**Ejercicio 2.** Se pasa la palabra a minúsculas y se comprueba con `Object.hasOwn(diccionario, palabra)` antes de leerla.

**Ejercicio 3.** El bucle de fuera abre y cierra `<tr>`; el de dentro añade un `<td>` por columna.

**Preguntas.** 1) Porque `length` solo cuenta los índices numéricos. 2) Cuando la clave está en una variable o no es un nombre válido (espacios, guiones…). 3) `matriz.length` y `matriz[0].length`. 4) Añade una columna más solo a la fila 0. 5) `for…in`.
