# NF1 · RA2 · Parte 06 — Estructuras condicionales

Un **condicional** permite que el programa **tome decisiones**: ejecutar un bloque u otro según se cumpla una condición. Pregunta típica: *"Cita y explica las estructuras condicionales de JavaScript con un ejemplo de cada una"* y, en código, el **`switch` sin `break`**.

- **06-A:** `if`, `if…else`, `if…else if…else`.
- **06-B:** `switch` (y la trampa del `break`).
- **06-C:** Operador ternario.
- **06-D:** `try…catch` para controlar errores de entrada.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador. Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 06-A · `if`, `else`, `else if`

## 1. `if`: "si pasa esto, haz esto"

```js
let edad = 20;
if (edad >= 18) {
    console.log("Eres mayor de edad.");
}
```

- La **condición** va entre `( )` y tiene que dar `true` o `false` (o un valor truthy/falsy).
- El **bloque** va entre `{ }`. Si la condición es `false`, se salta entero.

## 2. `if…else`: dos caminos

```js
if (edad >= 18) {
    console.log("Mayor de edad");
} else {
    console.log("Menor de edad");
}
```

Siempre se ejecuta **uno de los dos**, nunca los dos ni ninguno. `else` **no lleva condición**.

## 3. `if…else if…else`: varios caminos

```js
let nota = 7;
if (nota >= 9) {
    console.log("Sobresaliente");
} else if (nota >= 7) {
    console.log("Notable");
} else if (nota >= 5) {
    console.log("Aprobado");
} else {
    console.log("Suspenso");
}
```

Se comprueba **de arriba abajo** y **la primera que se cumple gana**; las demás ni se miran. Con `nota = 7`: ¿≥9? no → ¿≥7? **sí** → "Notable" → fin.

> 📒
>
> - **El orden importa**: pon primero las condiciones más restrictivas.
> - En un `else if` ya sabes que las de arriba fueron `false`: no hace falta repetirlas.
> - Termina con un `else` para recoger los casos no previstos (datos incorrectos).

### Trampa: el orden equivocado

```js
if (nota >= 5) { console.log("Aprobado"); }
else if (nota >= 9) { console.log("Sobresaliente"); }   // ❌ nunca llega: un 10 ya entró arriba
```

### Rangos con `&&` (actividad de la temperatura)

```js
if (temp >= -30 && temp <= -1)      texto = "muy baja";
else if (temp >= 0 && temp <= 12)   texto = "baja";
else if (temp >= 13 && temp <= 25)  texto = "templada";
else if (temp >= 26 && temp <= 40)  texto = "alta";
else if (temp >= 41 && temp <= 60)  texto = "muy alta";
else                                texto = "incorrecta";
```

(Si el bloque tiene **una sola instrucción**, las llaves son opcionales, pero ponerlas evita errores.)

> ✍️ **Tu turno 1** — En el hueco 1: pide con `prompt` las **horas de juego al mes** de un socio y muéstrale su nivel de actividad en el párrafo `#salida1`:
> - Dato no válido o negativo → *"Dato incorrecto"* · 0 → *"Inactivo"* · de 1 a 4 → *"Ocasional"* · de 5 a 12 → *"Regular"* · más de 12 → *"Intensivo"*.
>
> Pruébalo con 0, 3, 12, 13, -2 y "abc". ¿Has puesto las condiciones en el orden correcto?

---

# 06-B · `switch`

## 4. Para comparar **una variable** con **varios valores exactos**

```js
let grado = prompt("Siglas del ciclo").toUpperCase();
let texto;
switch (grado) {
    case "GM":
        texto = "Grado Medio";
        break;
    case "GS":
        texto = "Grado Superior";
        break;
    default:
        texto = "No es ningún tipo de grado";
}
```

- `switch` compara con **`===`** (estricto): `case 1` **no** coincide con `"1"`.
- `break` **sale** del `switch`.
- `default` se ejecuta si **ningún `case`** coincide (como el `else`).

## 5. Varios `case` con el mismo código

```js
switch (animal) {
    case "Lobo":
    case "León":
    case "Jabalí":
        texto = animal + " es un mamífero";
        break;
    case "Sardina":
    case "Tiburón":
        texto = animal + " es un pez";
        break;
    default:
        texto = "Animal desconocido";
}
```

## 6. ⚠️ La trampa: olvidar el `break`

Sin `break`, cuando un `case` coincide, JavaScript **sigue ejecutando los siguientes `case`** sin comprobarlos (*fall-through*) hasta encontrar un `break` o el final.

```js
let dia = "martes";
let mensaje = "";
switch (dia) {
    case "lunes":
        mensaje = "Inicio de semana";
        break;
    case "martes":
    case "miercoles":
        mensaje = "Mediados de semana";   // entra aquí... pero NO hay break
    case "jueves":
        mensaje = "Casi fin de semana";   // ...así que sigue y SOBRESCRIBE
        break;
    default:
        mensaje = "Fin de semana";
}
console.log(mensaje);   // "Casi fin de semana"
```

| `dia` | `mensaje` final | Por qué |
|---|---|---|
| lunes | Inicio de semana | entra en `lunes` y hay `break` |
| martes | **Casi fin de semana** | entra en `martes`, cae a `miercoles` y a `jueves` (falta `break`) |
| miercoles | **Casi fin de semana** | igual |
| jueves | Casi fin de semana | `case jueves` + `break` |
| viernes, sábado, domingo | Fin de semana | ningún `case` → `default` |

> 📒
>
> - `switch` = **una variable**, **valores exactos**, compara con `===`.
> - Cada `case` debe acabar con **`break`** salvo que quieras que "caiga" al siguiente.
> - Para **rangos** (`>`, `<`) usa `if…else if`, no `switch`.

> ✍️ **Tu turno 2** — En el hueco 2: pide un **mes en número** (1-12) y, con un `switch` **agrupando `case`**, muestra la estación en `#salida2`: 12, 1, 2 → Invierno · 3, 4, 5 → Primavera · 6, 7, 8 → Verano · 9, 10, 11 → Otoño · otro → *"Mes no válido"*. Ojo: `prompt` devuelve texto y `switch` compara con `===`.
>
> Después **quita un `break`** a propósito (el de Primavera), prueba con 4 y explica qué pasa.

---

# 06-C · Operador ternario

## 7. Un `if…else` en una línea, que **devuelve un valor**

```js
// condición ? valorSiTrue : valorSiFalse
let mensaje = (edad >= 18) ? "Puedes votar" : "No puedes votar";
let precio = socio ? 8 : 12;
document.getElementById("estado").innerHTML = pagado ? "✅ Pagado" : "❌ Pendiente";
```

Úsalo para **elegir un valor** entre dos. Para lógica larga, mejor `if`.

> ✍️ **Tu turno 3** — En el hueco 3, reescribe con **un solo ternario** este `if`:
> ```js
> let precio;
> if (socio) { precio = 6; } else { precio = 9; }
> ```
> Y con otro ternario muestra *"1 pista libre"* o *"N pistas libres"* según la variable `libres`.

---

# 06-D · `try…catch`

## 8. Capturar errores sin que el programa se rompa

```js
try {
    // código que puede fallar
    if (isNaN(nota)) throw "no es un número";      // throw LANZA un error a propósito
    if (nota < 0 || nota > 10) throw "está fuera de rango";
    mensaje = nota >= 5 ? "aprobado" : "suspendido";
} catch (error) {
    // se ejecuta solo si algo dentro del try ha fallado
    mensaje = "La entrada " + error;
} finally {
    // (opcional) se ejecuta SIEMPRE, haya error o no
}
```

> 📒 `try` = intenta; `throw` = lanza un error; `catch` = lo captura; `finally` = siempre. Lo volverás a ver con `fetch` en NF4.

> ✍️ **Tu turno 4** — En `practica.html` hay un `input` `#nota` y un botón que llama a `calificar()`. En el hueco 4 escribe esa función con `try…catch` (como el ejemplo de clase): lanza (`throw`) *"está vacía"*, *"no es un número"* o *"está fuera de rango (0-10)"* cuando toque; si todo va bien, muestra *"Aprobado"* o *"Suspendido"* en `#salida4`; en el `catch`, muestra *"La nota " + error*.

---

## 🎯 Preguntas típicas

- *"Cita y explica las diferentes estructuras condicionales de JavaScript. Realiza un script de ejemplo de cada una."* → `if`, `if…else`, `if…else if…else`, `switch`, ternario.
- *"¿Cuál es el valor final de mensaje? Explica qué pasaría si `dia` fuera cambiando a cada día de la semana."* → la tabla del `switch` sin `break`.
- Test: *"¿Qué estructura está diseñada para manejar múltiples condiciones sobre la misma variable?"* → `switch`. *"`else`…"* → ejecuta las instrucciones cuando la condición **no** se cumple.

---

## 📝 Ejercicios

### Ejercicio 1 · Categoría del torneo — `ej1_categoria.html`
Pide la edad del jugador y muestra su categoría: menos de 12 → *Benjamín*; 12-15 → *Infantil*; 16-17 → *Junior*; 18-34 → *Absoluta*; 35 o más → *Veteranos*. Si la edad no es un número o es negativa → *"Edad incorrecta"*.

### Ejercicio 2 · Tarifa por día — `ej2_tarifa_dia.html`
Pide el día de la semana (en cualquier mezcla de mayúsculas/minúsculas). Con un `switch`:
- lunes a jueves → 8 €/hora · viernes → 10 € · sábado y domingo → 12 € · otro texto → *"Día no válido"*.
Pide después las horas y muestra el total. Usa **un solo `case` con código** para lunes-jueves.

### Ejercicio 3 · Ternario — `ej3_ternario.html`
Un `input` para el número de partidos jugados y un botón. Muestra con **ternarios**: *"Jugador activo"* si ha jugado 5 o más, si no *"Jugador inactivo"*; y *"partido"* o *"partidos"* según sea 1 o no (*"Has jugado 1 partido"*, *"Has jugado 3 partidos"*).

### Ejercicio 4 · En papel
¿Qué muestra este código con `opcion = 2`? ¿Y con `opcion = "2"`? ¿Y con `opcion = 3`?
```js
let total = 0;
switch (opcion) {
    case 1: total += 10;
    case 2: total += 20;
    case 3: total += 30; break;
    default: total = -1;
}
console.log(total);
```

---

## 🧪 Experimentos

1. En `ej2_tarifa_dia.html` quita el `break` del viernes. Escribe "viernes": ¿qué tarifa sale ahora?
2. Quita el `.toLowerCase()` y escribe "Lunes". ¿Por qué cae en `default`?
3. En `ej1_categoria.html` invierte el orden y pon primero `edad >= 18`. Prueba con 40: ¿qué sale? ¿Por qué?

---

## ❓ Preguntas

1. ¿Cuándo usarías `switch` en lugar de `if…else if`?
2. ¿Qué pasa si se olvida un `break`?
3. ¿Qué tipo de comparación hace `switch`, `==` o `===`?
4. ¿Qué diferencia hay entre el ternario y un `if…else`?
5. ¿Para qué sirve `throw`?

---

## ✅ Conclusiones

- `if` / `else` / `else if`: de arriba abajo, **gana la primera** que se cumple.
- `switch`: una variable contra valores exactos (`===`); **no olvides `break`**.
- Ternario: elegir **un valor** entre dos en una línea.
- `try…catch`: controlar errores sin romper el programa.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1.**
```js
let horas = parseInt(prompt("Horas de juego este mes"));
let nivel;
if (isNaN(horas) || horas < 0) nivel = "Dato incorrecto";
else if (horas === 0) nivel = "Inactivo";
else if (horas <= 4) nivel = "Ocasional";
else if (horas <= 12) nivel = "Regular";
else nivel = "Intensivo";
document.getElementById("salida1").innerHTML = nivel;
```

**Tu turno 2.**
```js
let mes = parseInt(prompt("Mes (1-12)"));   // parseInt: si no, "4" !== 4 y caería en default
let estacion;
switch (mes) {
    case 12: case 1: case 2:  estacion = "Invierno"; break;
    case 3: case 4: case 5:   estacion = "Primavera"; break;
    case 6: case 7: case 8:   estacion = "Verano"; break;
    case 9: case 10: case 11: estacion = "Otoño"; break;
    default: estacion = "Mes no válido";
}
document.getElementById("salida2").innerHTML = estacion;
```
Sin el `break` de Primavera, con 4 entra en Primavera, **cae** a Verano (lo sobrescribe) y para en su `break`: sale **"Verano"**.

**Tu turno 3.**
```js
let socio = true, libres = 1;
let precio = socio ? 6 : 9;
console.log(libres === 1 ? "1 pista libre" : libres + " pistas libres");
```

**Tu turno 4.**
```js
function calificar() {
    let salida = document.getElementById("salida4");
    let nota = document.getElementById("nota").value;
    try {
        if (nota.trim() === "") throw "está vacía";
        if (isNaN(nota)) throw "no es un número";
        if (nota < 0 || nota > 10) throw "está fuera de rango (0-10)";
        salida.innerHTML = nota >= 5 ? "Aprobado" : "Suspendido";
    } catch (error) {
        salida.innerHTML = "La nota " + error;
    }
}
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Primero se descartan los incorrectos (`isNaN(edad) || edad < 0`) y después de menor a mayor: `< 12`, `<= 15`, `<= 17`, `<= 34`, `else`. Ver `ej1_categoria.html`.

**Ejercicio 2.** `dia = prompt(...).toLowerCase()` y `case "lunes": case "martes": case "miercoles": case "miércoles": case "jueves": precio = 8; break;`. Ver `ej2_tarifa_dia.html`.

**Ejercicio 3.** `partidos >= 5 ? "activo" : "inactivo"` y `partidos === 1 ? "partido" : "partidos"`.

**Ejercicio 4.**
- `opcion = 2` → entra en `case 2` (+20), cae a `case 3` (+30) y `break` → **50**.
- `opcion = "2"` → `switch` usa `===` y `"2" !== 2` → `default` → **-1**.
- `opcion = 3` → **30**.

**Experimentos.** (1) Cae en el `case` siguiente (sábado/domingo) y la tarifa sale 12. (2) Porque `"Lunes" !== "lunes"`: `switch` compara exactamente. (3) Sale "Absoluta" para 40 años porque `40 >= 18` se cumple antes de llegar a la de veteranos.

**Preguntas.** 1) Cuando comparas una sola variable con valores concretos. 2) Se ejecutan también los `case` siguientes hasta el próximo `break`. 3) `===`. 4) El ternario es una expresión que devuelve un valor; el `if` es una sentencia que ejecuta bloques. 5) Para lanzar un error a propósito que capturará el `catch`.
