# Actividades propuestas · UF1 (sintaxis y objetos predefinidos)

Actividades para practicar **NF1**. Cada actividad tiene su archivo de partida vacío (`actividadN.html`) y su solución comentada en [`soluciones/`](soluciones). **Hazla primero sin mirar** y luego compara.

Para probarlas: doble clic en el `.html` y **F12 → Consola**.

---

## Actividad 1 · Test

Responde sin mirar los apuntes. Las soluciones están al final de este documento.

1. ¿Cuál es una forma correcta de declarar una variable?
   a) `var importe final;` · b) `var "importeFinal";` · c) `var importeFinal;` · d) `var importeFinal()`
2. ¿Qué instrucción se utiliza para realizar un bucle?
   a) `for` · b) `return` · c) `if` · d) `try`
3. Para la función lógica "Y" (AND) escribiremos…
   a) `!!` · b) `&&` · c) `||` · d) `!=`
4. ¿Qué método muestra un cuadro de diálogo que pide información al usuario?
   a) `output` · b) `alert` · c) `prompt` · d) `message`
5. Para la función lógica "O" (OR) escribiremos…
   a) `!!` · b) `&&` · c) `||` · d) `!=`
6. Dentro de un condicional, la declaración `else`…
   a) ejecuta instrucciones cuando **no** se cumple la condición · b) añade una nueva condición · c) repite instrucciones · d) ejecuta instrucciones cuando se cumple la condición principal
7. ¿Qué instrucción repite un código 10 veces?
   a) `for(i=0; i<9; i++)` · b) `for(i=0; i<10; i++)` · c) `for(i=1 i<10; i++)` · d) `for(i=1 i<10; i--)`
8. ¿Qué estructura está diseñada para manejar múltiples condiciones sobre la misma variable?
   a) `for` · b) `switch` · c) `if…else` · d) `do…while`
9. ¿Qué devuelve `typeof [1, 2, 3]`?
   a) `"array"` · b) `"object"` · c) `"list"` · d) `"number"`
10. ¿Qué palabra declara una variable de ámbito de **función** que ignora los bloques?
    a) `let` · b) `const` · c) `var` · d) `static`
11. ¿Qué devuelve `new Date().getDay()` un domingo?
    a) `7` · b) `1` · c) `0` · d) `"domingo"`
12. ¿Qué objeto guarda datos **solo mientras la pestaña está abierta**?
    a) `localStorage` · b) `sessionStorage` · c) `document.cookie` · d) `navigator`
13. `"5" + 3` da…
    a) `8` · b) `"53"` · c) `NaN` · d) error
14. ¿Qué bucle se ejecuta **siempre al menos una vez**?
    a) `for` · b) `while` · c) `do…while` · d) `for…in`

---

## Actividad 2 · Temperatura — `actividad2.html`

El JavaScript va en el `<head>`. Pide con `prompt` un número entre **-30 y 60** (temperatura en °C) y muestra en la página un mensaje según el baremo:

| Temperatura | Texto |
|---|---|
| -30 a -1 | Muy baja |
| 0 a 12 | Baja |
| 13 a 25 | Templada |
| 26 a 40 | Alta |
| 41 a 60 | Muy alta |

Ejemplo: con 15 → *"15º es una temperatura templada."* Si no está entre -30 y 60 (o no es un número) → *"La cifra no es correcta."*

## Actividad 3 · Impares decrecientes — `actividad3.html`

Pide un número y muestra en **un único `alert`**, cada uno en una línea, todos los **números impares positivos inferiores** a él, de mayor a menor. (Con 10 → 9, 7, 5, 3, 1. Con 9 → 7, 5, 3, 1.)

## Actividad 4 · Media de tres números — `actividad4.html`

Pide **tres números** con `prompt` usando **un bucle** y muestra la media aritmética **en el cuerpo de la página** con 2 decimales. Si alguno no es un número, vuelve a pedirlo.

## Actividad 5 · Repetir letra — `actividad5.html`

Pide un **número entero positivo** y una **letra**. Muestra la letra **en minúsculas** repetida tantas veces como indique el número (con "A" y 4 → `aaaa`). Si el número es cero o negativo → *"El número no es correcto"*. Si se escribe más de un carácter → *"Escribe solo una letra"*. Hazlo **con un bucle** (no con `repeat`).

## Actividad 6 · Descuento por importe — `actividad6.html`

Pide un importe y calcula el descuento y el precio final: menos de 1000 € → 5 %; de 1000 a 2000 € → 10 %; más de 2000 € → 15 %. Muestra importe, porcentaje, descuento y total con 2 decimales. Valida que el importe sea un número positivo.

## Actividad 7 · Tiendecilla en MVC (actividad RA2) — carpeta `actividad7/`

Crea `index.html` y tres archivos: `modelo.js`, `vista.js` y `controlador.js`.
- **Modelo:** `const nombreTienda`, `let producto`, `let precioUnitario`, `let cantidad`, `let hayStock` (booleano) y dos funciones: `calcularSubtotal(precio, cant)` y `calcularPrecioFinal(subtotal)` (añade un 21 % de IVA).
- **Vista:** funciones que muestran en la **consola** la bienvenida, el subtotal y el precio final, y el **tipo** (`typeof`) de `precioFinal` y `hayStock`.
- **Controlador:** una función `ejecutarAplicacion()` que llama al modelo y a la vista.

Explica en un comentario por qué los `<script>` deben cargarse en el orden modelo → vista → controlador.

## Actividad 8 · Liguilla de pádel (actividad RA3) — carpeta `actividad8/`

Dos páginas en MVC:
- `usuario.html`: pide nombre y apellido con `prompt`, los guarda **en mayúsculas** en `sessionStorage` y saluda.
- `padel.html`: recupera el nombre (si no existe, lo pide), pide **edad**, **sexo** (M/F) y **puesto en el ranking**, y muestra en qué liguilla juega:
  - Más de 30 años → *Veteranos masculino/femenino*.
  - 30 o menos → *Senior masculino/femenino* + categoría: ranking 1-50 → 1ª, 51-100 → 2ª, más de 100 → 3ª.
  - Ejemplo: *"ANA LÓPEZ jugará en la liguilla Senior femenino en 2ª categoría."*

## Actividad 9 · Adivina el número — `actividad9.html`

El programa elige un número aleatorio del 1 al 100. El usuario lo intenta adivinar con `prompt` y el programa responde *"Mayor"* o *"Menor"* hasta acertar (`do…while`). Al final muestra cuántos intentos ha necesitado. Si pulsa Cancelar, el juego termina mostrando el número secreto.

## Actividad 10 · Calendario del mes — `actividad10.html`

Con `Date` y bucles, genera una **tabla** con el calendario del mes actual (lunes a domingo), marcando el día de hoy. Pistas: `new Date(año, mes, 1).getDay()` da el día de la semana del día 1; `new Date(año, mes + 1, 0).getDate()` da el número de días del mes.

---

## ✅ Soluciones del test (actividad 1)

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| c | a | b | c | c | a | b | b | b | c | c | b | b | c |

- 1: los nombres no llevan espacios, comillas ni paréntesis.
- 7: `i` toma los valores 0…9 → 10 vueltas. (a) da 9; (c) y (d) tienen errores de sintaxis (falta `;`).
- 9: los arrays son objetos.
- 13: con `+` y un texto, concatena.
