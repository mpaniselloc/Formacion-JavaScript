# Actividades propuestas · UF2 (arrays, funciones y objetos)

Actividades para practicar **NF2**. Cada actividad tiene su archivo de partida vacío (`actividadN.html`) y su solución comentada en [`soluciones/`](soluciones). **Hazla primero sin mirar** y luego compara.

Para probarlas: doble clic en el `.html` y **F12 → Consola**.

---

## Actividad 1 · Test

Responde sin mirar los apuntes. Las soluciones están al final de este documento.

1. ¿Qué método ejecuta una función por cada elemento **sin devolver** un array nuevo?
   a) `map()` · b) `filter()` · c) `forEach()` · d) `slice()`
2. ¿Qué método devuelve un array nuevo con los elementos que **cumplen una condición**?
   a) `find()` · b) `filter()` · c) `some()` · d) `forEach()`
3. Para **sumar** todos los elementos de un array usamos…
   a) `reduce()` · b) `map()` · c) `concat()` · d) `every()`
4. ¿Qué método devuelve **el primer** elemento que cumple una condición?
   a) `find()` · b) `filter()` · c) `includes()` · d) `indexOf()`
5. ¿Qué método añade un elemento **al final**?
   a) `unshift()` · b) `push()` · c) `pop()` · d) `shift()`
6. ¿Qué método devuelve `true` solo si **todos** cumplen la condición?
   a) `some()` · b) `every()` · c) `find()` · d) `filter()`
7. Con `let a = ["x", "y", "z"];`, ¿qué es `a[a.length]`?
   a) `"z"` · b) `3` · c) `undefined` · d) un error
8. ¿Cuál de estos métodos **modifica** el array original?
   a) `slice()` · b) `concat()` · c) `splice()` · d) `join()`
9. ¿Qué devuelve `[10, 9, 1].sort()`?
   a) `[1, 9, 10]` · b) `[1, 10, 9]` · c) `[10, 9, 1]` · d) un error
10. ¿Cómo se accede a la fila 2, columna 0 de una matriz `m`?
    a) `m[0][2]` · b) `m[2, 0]` · c) `m[2][0]` · d) `m(2)(0)`
11. ¿Qué colección **no admite** valores repetidos?
    a) Array · b) `Map` · c) `Set` · d) Objeto
12. `parseInt("x100")` devuelve…
    a) `100` · b) `0` · c) `NaN` · d) `"x100"`
13. ¿Cuál es la función flecha equivalente a `function f(a) { return a + 1; }`?
    a) `const f = a => { a + 1 };` · b) `const f = a => a + 1;` · c) `const f => a + 1;` · d) `f(a) => a + 1;`
14. Una propiedad `static` se lee…
    a) con el nombre de la clase · b) con cualquier instancia · c) solo dentro del constructor · d) con `this` desde fuera

---

## Actividad 2 · La semana — `actividad2.html`

Crea el array `semana` con los 7 días. Muestra en la página: a) el jueves; b) los elementos 5 y 6 (sábado y domingo), **usando `slice`**; c) los días que tienen más de 6 letras, con `filter`.

## Actividad 3 · Socios del club — `actividad3.html`

Con `["Eva", "Toni", "Antonio", "Cristina"]`:
1. Lista los nombres, cada uno en una línea.
2. Añade a *Sonia* y a *Juan*, ordénalos de la A a la Z y vuelve a listarlos.

Escribe **una sola función** `listar(socios, id)` y llámala las dos veces.

## Actividad 4 · ¿Es un número? — `actividad4.html`

Con un `input` y un botón, averigua si lo escrito es un **número correcto** o cualquier otra cosa, usando funciones predefinidas. Cuidado con el campo vacío y con los espacios. Si es un número, di también si es entero o decimal.

## Actividad 5 · Artículos y precios — `actividad5.html`

Un negocio guarda sus artículos en un array bidimensional de parejas `[artículo, precio]`. Escribe la función `precioDe(articulo)`, que **devuelva** el precio, o `null` si no existe. Con un `input` y un botón, muestra *"Pala: 90 €"* o *"No vendemos eso"*. No debe distinguir mayúsculas.

## Actividad 6 · Boletín de notas — `actividad6.html`

Con una matriz de notas (filas: alumnos; columnas: asignaturas), muestra una tabla con una columna más con la **media de cada alumno** y una fila más con la **media de cada asignatura**. Las notas suspendidas salen en rojo.

## Actividad 7 · Notas musicales — `actividad7.html`

En inglés, las notas se nombran con letras: A = la, B = si, C = do, D = re, E = mi, F = fa, G = sol. Guárdalas en un array asociativo, lista todas las parejas con `for…in` y traduce una melodía escrita en un `input` (`C C G G A A G` → `do do sol sol la la sol`). Las letras desconocidas se sustituyen por `?`.

## Actividad 8 · Cara o cruz — `actividad8.html`

Escribe la función flecha `lanzar()`, que devuelve `"Cara"` o `"Cruz"` al azar con un ternario. Lanza la moneda las veces que indique un `input`, cuenta los resultados en un objeto y muestra cuántas salieron de cada una, con su porcentaje.

## Actividad 9 · Contador de palabras — `actividad9.html`

Un `textarea` y un botón. Muestra cuántas palabras hay, cuántas son **distintas** (`Set`) y las **tres más repetidas** con sus veces (`Map` y `sort`). No distingue mayúsculas e ignora los signos `. , ; : ! ?`.

## Actividad 10 · Galería de destinos en MVC — carpeta `actividad10/`

Un pase de destinos de viaje, con una **clase para cada capa** en tres archivos:
- **Modelo:** array de objetos `{ nombre, precio, icono }` y un índice actual privado. `siguiente()` y `anterior()` son **circulares**: después del último viene el primero. `sortear()` elige un destino al azar y devuelve su precio con un 15 % de descuento. Cuenta las visitas en `localStorage`.
- **Vista:** muestra el destino, su precio y *"Destino 2 de 6"*.
- **Controlador:** métodos para los botones *Anterior*, *Siguiente* y *Sorteo*.

---

## ✅ Soluciones del test (actividad 1)

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| c | b | a | a | b | b | c | c | b | c | c | c | b | a |

**7:** el último índice es `length - 1`. **9:** `sort()` compara como textos. **12:** el primer carácter ya no es un número. **13:** en (a) falta el `return`.
