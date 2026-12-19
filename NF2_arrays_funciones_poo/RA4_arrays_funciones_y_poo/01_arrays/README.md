# NF2 · RA4 · Parte 01 — Arrays: crear, acceder y recorrer

Hasta ahora, cada dato iba en su propia variable. Con **un array** guardas **muchos valores en una sola variable** y los tratas a todos con un bucle.

- **01-A:** Qué es un array y cómo se crea.
- **01-B:** Leer, modificar y `length`.
- **01-C:** Recorrer un array.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para de leer, escribe el código en el hueco que le corresponde y recarga. Las soluciones están al final.

---

# 01-A · Qué es un array

## 1. La idea

Imagina las taquillas del vestuario del club: una fila de casillas **numeradas**, y en cada una se guarda algo. Un **array** es eso: una **lista ordenada de valores** dentro de una sola variable.

```js
// Sin array: una variable por socio
let socio1 = "Eva";
let socio2 = "Toni";
let socio3 = "Cristina";

// Con array: una sola variable para todos
let socios = ["Eva", "Toni", "Cristina"];
```

**¿Para qué se usan?** Para **organizar y manipular datos relacionados**: una lista de socios, las notas de un alumno, los productos de una tienda… Se pueden recorrer, ordenar, filtrar y sumar con muy poco código.

## 2. Formas de crear un array

```js
let pistas = ["Central", "Norte", "Sur"];       // ✅ literal con corchetes: la recomendada
let vacio = [];                                 // array vacío, para rellenarlo después
let horas = new Array("9:00", "10:00");         // con el constructor Array
let mezcla = ["Ana", 30, true, null];           // puede mezclar tipos (aunque no es lo habitual)
```

**Cuidado con `new Array(3)`:** con un solo número no crea el array `[3]`, sino un array de **3 huecos vacíos**. Otro motivo para usar corchetes.

Un array es un **objeto**, así que `typeof` no lo distingue. Para saber si algo es un array:

```js
console.log(typeof pistas);          // "object"
console.log(Array.isArray(pistas));  // true
```

> 📒
>
> - **Array** = lista **ordenada** de valores en una sola variable.
> - Se crea con corchetes: `let lista = ["a", "b"];`
> - `typeof []` → `"object"`; para comprobarlo, `Array.isArray(lista)`.

---

# 01-B · Leer, modificar y `length`

## 3. El índice empieza en 0

Cada elemento tiene una posición, el **índice**, y el primero es el **0**.

| Índice | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Valor | `"Eva"` | `"Toni"` | `"Antonio"` | `"Cristina"` |

```js
let socios = ["Eva", "Toni", "Antonio", "Cristina"];

console.log(socios[0]);       // "Eva"        → el primero
console.log(socios[2]);       // "Antonio"    → el TERCERO
console.log(socios[9]);       // undefined    → no existe, pero NO da error
console.log(socios.length);   // 4            → cuántos elementos hay
```

## 4. El último elemento

Como se empieza a contar en 0, el último índice es siempre **`length - 1`**:

```js
console.log(socios[socios.length - 1]);   // "Cristina"
console.log(socios[socios.length]);       // undefined: te has pasado por uno
```

## 5. Modificar y añadir por índice

```js
socios[1] = "Antonia";               // cambia el valor de la posición 1
socios[socios.length] = "Sonia";     // añade al final (lo normal es usar push, en la Parte 02)
console.log(socios);                 // ["Eva", "Antonia", "Antonio", "Cristina", "Sonia"]
```

## 6. `const` y los arrays

`const` impide **asignar otro array** a la variable, pero el **contenido sí** se puede cambiar:

```js
const precios = [8, 10, 12];
precios[0] = 9;         // ✅ cambia el contenido
// precios = [1, 2];    // ❌ TypeError: Assignment to constant variable
```

> 📒
>
> - El primer índice es **0** y el último, **`length - 1`**.
> - Un índice que no existe devuelve `undefined`, no un error.
> - `const` protege la variable, no el contenido del array.

> ✍️ **Tu turno 1** — En el hueco 1:
> 1. Crea el array `semana` con los 7 días, de lunes a domingo.
> 2. Muestra el **jueves** y el **último** día (este, usando `length`).
> 3. Muestra los días de los **índices 5 y 6**.
> 4. Cambia `"lunes"` por `"LUNES"` y muestra el array completo.
> 5. Predice qué sale con `semana[7]`.

---

# 01-C · Recorrer un array

## 7. Con `for`: el clásico

Recorrer es **visitar los elementos uno a uno**.

```js
let socios = ["Eva", "Toni", "Antonio", "Cristina"];

for (let i = 0; i < socios.length; i++) {
    console.log(i + " - " + socios[i]);
}
// 0 - Eva
// 1 - Toni
// 2 - Antonio
// 3 - Cristina
```

| Parte | Qué hace |
|---|---|
| `let i = 0` | **Inicialización:** empieza en el primer elemento |
| `i < socios.length` | **Condición:** sigue mientras queden elementos |
| `i++` | **Incremento:** pasa al siguiente |
| `socios[i]` | El elemento de la vuelta actual |

**La trampa:** con `i <= socios.length` daría una vuelta de más y mostraría `undefined`.

## 8. Las cuatro formas de recorrer

```js
for (let i = 0; i < socios.length; i++) { console.log(socios[i]); }   // for: tienes el índice

for (let socio of socios) { console.log(socio); }                     // for...of: directamente el valor

socios.forEach((socio, i) => console.log(i, socio));                  // forEach: valor e índice

for (let i in socios) { console.log(i, socios[i]); }                  // for...in: ojo, i es TEXTO ("0", "1"…)
```

| Forma | Te da | Cuándo usarla |
|---|---|---|
| `for` | El índice | Necesitas la posición, ir al revés o de dos en dos |
| `for…of` | El valor | Solo necesitas los valores (la más cómoda) |
| `forEach` | Valor e índice | Ejecutar algo con cada elemento; no admite `break` |
| `for…in` | La clave, como texto | Para **objetos** y arrays asociativos, no para arrays normales |

## 9. Patrones que se repiten siempre

```js
let importes = [20, 35, 10, 45];

// Acumular: empieza en 0 y suma
let total = 0;
for (let importe of importes) { total += importe; }
console.log(total);                      // 110
console.log(total / importes.length);    // 27.5 → la media

// Buscar el mayor: empieza por el primero y compara
let mayor = importes[0];
for (let importe of importes) {
    if (importe > mayor) { mayor = importe; }
}
console.log(mayor);                      // 45

// Construir HTML y mostrarlo de una vez
let html = "";
for (let importe of importes) { html += "<li>" + importe + " €</li>"; }
```

> 📒
>
> - Recorrer con `for`: **de `0` a `< length`**.
> - Solo los valores → `for…of`.
> - Acumular → variable a 0 antes del bucle. Mayor → variable con el primer elemento.

> ✍️ **Tu turno 2** — En el hueco 2, con `let socios = ["Eva", "Toni", "Antonio", "Cristina"];`:
> 1. Muestra los nombres en el párrafo `#lista`, **uno por línea y numerados desde 1**, con un `for`.
> 2. Recórrelo con `for…of` y muestra cada nombre en **mayúsculas** por la consola.
> 3. Recórrelo **al revés** con un `for` y muéstralo por la consola.

> ✍️ **Tu turno 3** — En el hueco 3, con `let notas = [7, 4, 9, 5, 3, 8];`: calcula con un bucle la **media**, la nota **más alta** y **cuántas** están aprobadas (5 o más).

---

## 🎯 Preguntas típicas

- *"Explica qué es un array y para qué se utiliza dentro de un programa."* → lista ordenada de valores en una variable + ejemplo.
- *"¿Cómo se recorre un array? Escribe un ejemplo con `for`."*
- *"Completa la instrucción que falta en el bucle y explica su función."* → `i++`, `i < lista.length`…
- *"¿Qué muestra `lista[lista.length]`?"* → `undefined`.

---

## 📝 Ejercicios

### Ejercicio 1 · Lista de socios — `ej1_lista_socios.html`
Con el array `["Eva", "Toni", "Antonio", "Cristina"]`, muestra en la página una lista `<ul>` con un `<li>` por socio y, debajo, *"Total: 4 socios"*. El total tiene que salir de `length`.

### Ejercicio 2 · Estadísticas — `ej2_estadisticas.html`
Con las horas jugadas cada día de la semana, `[1, 0, 2, 1.5, 0, 3, 2]`, muestra el total, la media con 2 decimales, el máximo y cuántos días no se jugó. Hazlo con **un solo bucle**.

### Ejercicio 3 · Lanzar el dado — `ej3_dado.html`
Guarda en un array las seis caras `["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"]`. Al pulsar un botón, elige una **posición al azar** y muestra la cara y su número.

---

## 🧪 Experimentos

1. En el Tu turno 2, cambia `<` por `<=`. ¿Qué línea aparece de más?
2. Ejecuta `let a = [1, 2]; a[5] = 9; console.log(a, a.length);`. El array pasa a medir 6 y deja huecos vacíos en medio.
3. Ejecuta `let a = [1, 2, 3]; a.length = 1; console.log(a);`. `length` también se puede escribir: recorta el array a `[1]`.
4. Compara `console.log([1, 2] === [1, 2])`. Sale `false`: son dos arrays distintos, aunque tengan lo mismo dentro.

---

## ❓ Preguntas

1. ¿Qué índice tiene el último elemento de un array de 10 elementos?
2. ¿Qué devuelve leer una posición que no existe?
3. ¿Por qué se puede hacer `lista[0] = "x"` si `lista` es `const`?
4. ¿Qué diferencia hay entre `for…of` y `for…in` con un array?
5. ¿Cómo compruebas si una variable es un array?

---

## ✅ Conclusiones

- Un array guarda **varios valores ordenados** en una variable; los índices van de **0** a **`length - 1`**.
- `for` cuando importa la posición; `for…of` cuando solo importan los valores.
- Acumular, contar y buscar el mayor son el mismo patrón: **una variable antes del bucle que se actualiza dentro**.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
let semana = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];
console.log(semana[3]);                   // jueves
console.log(semana[semana.length - 1]);   // domingo
console.log(semana[5], semana[6]);        // sábado domingo
semana[0] = "LUNES";
console.log(semana);
console.log(semana[7]);                   // undefined: el último índice es 6
```

**Tu turno 2**
```js
let socios = ["Eva", "Toni", "Antonio", "Cristina"];
let html = "";
for (let i = 0; i < socios.length; i++) {
    html += (i + 1) + ". " + socios[i] + "<br>";
}
document.getElementById("lista").innerHTML = html;

for (let socio of socios) {
    console.log(socio.toUpperCase());
}

for (let i = socios.length - 1; i >= 0; i--) {
    console.log(socios[i]);               // Cristina, Antonio, Toni, Eva
}
```

**Tu turno 3**
```js
let notas = [7, 4, 9, 5, 3, 8];
let suma = 0;
let alta = notas[0];
let aprobadas = 0;
for (let nota of notas) {
    suma += nota;
    if (nota > alta) { alta = nota; }
    if (nota >= 5) { aprobadas++; }
}
console.log(suma / notas.length, alta, aprobadas);   // 6 9 4
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Se construye el HTML con `+=` dentro del bucle y se asigna a `innerHTML` **una sola vez**, al final. Ver `ej1_lista_socios.html`.

**Ejercicio 2.** Cuatro variables antes del bucle (`total`, `maximo`, `sinJugar` y, al final, la media). Total 9.5, media 1.36, máximo 3 y 2 días sin jugar.

**Ejercicio 3.** `Math.floor(Math.random() * caras.length)` da un índice de 0 a 5; el número de la cara es **índice + 1**.

**Preguntas.** 1) El 9. 2) `undefined`. 3) Porque `const` solo impide reasignar la variable; el contenido se puede modificar. 4) `for…of` da los valores; `for…in`, las claves como texto. 5) `Array.isArray(variable)`.
