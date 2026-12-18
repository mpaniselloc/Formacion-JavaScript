# NF1 · RA3 · Parte 09 — Objetos predefinidos

JavaScript trae de serie un montón de **objetos ya hechos** con propiedades y métodos listos para usar: para hacer cálculos, trabajar con fechas, manipular textos o controlar la ventana del navegador. En esta parte verás *qué son*, *por qué son útiles* y *para qué sirve cada uno*, con ejemplos.

- **09-A:** Qué es un objeto predefinido. Propiedades y métodos.
- **09-B:** Objetos **nativos** del lenguaje: `Math`, `Date`, `String`, `Number`, `Array`, `JSON` y funciones globales.
- **09-C:** Objetos **asociados al navegador** (BOM): `window`, `document`, `navigator`, `screen`, `location`, `history`.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 09-A · Qué es un objeto predefinido

## 1. Objeto, propiedad, método

Un **objeto** agrupa **datos** (propiedades) y **acciones** (métodos):

```js
document.title          // PROPIEDAD: un dato (sin paréntesis)
document.write("Hola")  // MÉTODO: una acción (con paréntesis)
Math.PI                 // propiedad
Math.random()           // método
```

Los **objetos predefinidos** son los que **ya vienen con JavaScript o con el navegador**: no hay que crearlos ni programarlos, solo usarlos.

**Por qué son útiles:** ahorran tiempo (no hay que reinventar cálculos, fechas…), son **fiables** y están **optimizados**, y dan acceso al **navegador** (ventana, URL, historial, pantalla).

## 2. Dos grupos

| Grupo | Qué son | Ejemplos |
|---|---|---|
| **Nativos** (del lenguaje) | Forman parte de **JavaScript** (ECMAScript); existen en cualquier entorno (navegador o Node). | `Math`, `Date`, `String`, `Number`, `Array`, `Boolean`, `JSON`, `RegExp`, `Object` |
| **Asociados al navegador** (BOM y DOM) | Los proporciona el **navegador** para controlar la ventana y la página. | `window`, `document`, `navigator`, `screen`, `location`, `history` |

> 📒
>
> - **Propiedad** = dato, sin `()`. **Método** = acción, con `()`.
> - **Nativos** → del lenguaje. **Asociados** → del navegador (BOM = *Browser Object Model*).
> - `window` es el objeto **raíz**: todo lo demás cuelga de él (`window.document`, `window.alert`…), por eso se puede omitir.

---

# 09-B · Objetos nativos

## 3. `Math`: cálculos matemáticos

`Math` **no se crea con `new`**: se usa directamente.

| Uso | Ejemplo | Resultado |
|---|---|---|
| `Math.PI` | | 3.14159… |
| `Math.round(x)` | `Math.round(4.5)` | 5 (redondea al más cercano) |
| `Math.floor(x)` | `Math.floor(4.9)` | 4 (redondea **abajo**) |
| `Math.ceil(x)` | `Math.ceil(4.1)` | 5 (redondea **arriba**) |
| `Math.trunc(x)` | `Math.trunc(-4.7)` | -4 (quita decimales) |
| `Math.abs(x)` | `Math.abs(-7)` | 7 |
| `Math.pow(b, e)` | `Math.pow(2, 3)` | 8 (igual que `2 ** 3`) |
| `Math.sqrt(x)` | `Math.sqrt(81)` | 9 |
| `Math.max(...)` / `Math.min(...)` | `Math.max(3, 9, 1)` | 9 |
| `Math.random()` | | decimal aleatorio entre 0 (incluido) y 1 (excluido) |

**Fórmula para un entero aleatorio entre `min` y `max` (incluidos):**

```js
let dado = Math.floor(Math.random() * 6) + 1;                 // de 1 a 6
let n = Math.floor(Math.random() * (max - min + 1)) + min;    // general
let rgb = `rgb(${Math.floor(Math.random() * 256)}, ...)`;     // color aleatorio (0-255)
```

> ✍️ **Tu turno 1** — En el hueco 1, predice y comprueba: `Math.round(7.5)`, `Math.floor(7.9)`, `Math.ceil(7.1)`, `Math.max(4, 11, 2)`, `Math.sqrt(144)`, `Math.pow(3, 2)`. Después simula **10 tiradas de un dado** con un `for` y muestra cuántas veces ha salido un 6.

## 4. `Date`: fechas y horas

`Date` **sí se crea con `new`**:

```js
let ahora = new Date();               // fecha y hora actuales
let fin = new Date("2027-01-16");     // fecha concreta (texto AAAA-MM-DD)
let otra = new Date(2027, 0, 16);     // año, MES (0 = enero), día
```

| Método | Devuelve | Ojo |
|---|---|---|
| `getFullYear()` | Año (2026) | |
| `getMonth()` | Mes **0–11** | **enero = 0**, diciembre = 11 → suma 1 para mostrarlo |
| `getDate()` | Día del mes 1–31 | |
| `getDay()` | Día de la **semana 0–6** | **domingo = 0**, lunes = 1… |
| `getHours()`, `getMinutes()`, `getSeconds()` | Hora, min, seg | |
| `getTime()` | Milisegundos desde 1/1/1970 | Para restar fechas |
| `toLocaleDateString()` / `toLocaleTimeString()` | Fecha/hora en formato local | `"18/12/2026"` |
| `setFullYear()`, `setMonth()`, `setDate()`… | Cambian la fecha | |

```js
// Días que faltan para Año Nuevo
let hoy = new Date();
let anyoNuevo = new Date(hoy.getFullYear() + 1, 0, 1);
let dias = Math.ceil((anyoNuevo.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24));
```

> 📒 Las dos trampas de `Date`: **`getMonth()` empieza en 0** y **`getDay()` empieza en domingo = 0**.

> ✍️ **Tu turno 2** — En el hueco 2: crea la fecha de tu cumpleaños de este año con `new Date(año, mes, día)` (¡el mes empieza en 0!). Muestra qué **día de la semana** cae (en texto, con un array de días y `getDay()`) y cuántos **días faltan** (o hace que pasó).

## 5. `String`: métodos de los textos

Cualquier texto tiene estos métodos (los strings **no cambian**: los métodos **devuelven un texto nuevo**).

| Propiedad / método | Ejemplo con `s = "Club Pádel"` | Resultado |
|---|---|---|
| `length` (propiedad) | `s.length` | 10 |
| `toUpperCase()` / `toLowerCase()` | `s.toUpperCase()` | `"CLUB PÁDEL"` |
| `charAt(i)` / `s[i]` | `s.charAt(0)` | `"C"` |
| `indexOf(txt)` | `s.indexOf("P")` | 5 (−1 si no está) |
| `includes(txt)` | `s.includes("Pádel")` | `true` |
| `startsWith()` / `endsWith()` | `s.startsWith("Club")` | `true` |
| `slice(ini, fin)` | `s.slice(0, 4)` | `"Club"` (fin **no** incluido) |
| `substring(ini, fin)` | `s.substring(5)` | `"Pádel"` |
| `replace(a, b)` / `replaceAll(a, b)` | `s.replace("Club", "Centro")` | `"Centro Pádel"` |
| `trim()` | `"  hola ".trim()` | `"hola"` |
| `split(sep)` | `"a,b,c".split(",")` | `["a", "b", "c"]` |
| `repeat(n)` | `"a".repeat(4)` | `"aaaa"` |
| `padStart(n, c)` | `"7".padStart(2, "0")` | `"07"` |

> ✍️ **Tu turno 3** — En el hueco 3, con `let email = "  Ana.Lopez@ClubDelta.com  ";`: quítale los espacios, pásalo a minúsculas, comprueba si contiene `"@"`, saca el **usuario** (lo que hay antes de la `@`, con `indexOf` y `slice`) y el **dominio** (con `split("@")`).

## 6. `Number` y funciones globales

```js
(3.14159).toFixed(2)    // "3.14"  → string con n decimales
Number("42")            // 42
Number.isInteger(5.0)   // true
parseInt("42px")        // 42      → función global
parseFloat("3.5kg")     // 3.5
isNaN("hola")           // true
```

## 7. `Array` y `JSON` (adelanto)

```js
let pistas = ["P1", "P2"];
pistas.length;            // 2
pistas.push("P3");        // añade al final   → NF2 los ve todos
JSON.stringify({a: 1});   // '{"a":1}'  objeto → texto
JSON.parse('{"a":1}');    // {a: 1}     texto → objeto   → NF4
```

---

# 09-C · Objetos asociados al navegador (BOM)

## 8. El árbol del navegador

```
window                    ← la ventana/pestaña (objeto global)
 ├── document             ← la página HTML (DOM) → NF3
 ├── navigator            ← información del navegador
 ├── screen               ← la pantalla del dispositivo
 ├── location             ← la URL actual
 ├── history              ← el historial de la pestaña
 ├── localStorage / sessionStorage   ← almacenamiento → Parte 10
 └── alert(), prompt(), confirm(), setTimeout()…
```

| Objeto | Para qué sirve | Ejemplos |
|---|---|---|
| **`window`** | La ventana; objeto global. | `window.innerWidth`, `window.alert()`, `window.open(url)`, `setTimeout()` |
| **`document`** | La página cargada. | `document.title`, `document.write()`, `document.getElementById("id")` |
| **`navigator`** | Datos del navegador. | `navigator.userAgent`, `navigator.language`, `navigator.onLine` |
| **`screen`** | Datos de la pantalla. | `screen.width`, `screen.height` |
| **`location`** | La URL; permite redirigir. | `location.href`, `location.hostname`, `location.href = "otra.html"`, `location.reload()` |
| **`history`** | Navegar por el historial. | `history.back()`, `history.forward()`, `history.go(-2)`, `history.length` |

```js
console.log(`Ventana: ${window.innerWidth}x${window.innerHeight}`);
console.log(`Pantalla: ${screen.width}x${screen.height}`);
console.log(`Idioma: ${navigator.language}`);
console.log(`Estás en: ${location.href}`);
document.title = "Nuevo título";           // cambia el texto de la pestaña
```

> 📒
>
> - **`document`** = la **página**; **`window`** = la **ventana** que la contiene.
> - `location.href = "url"` **redirige**; `history.back()` = botón **atrás**.

## 9. `document`: acceder a elementos y cambiar su estilo

Dentro de `document` están los métodos para encontrar elementos de la página (se ven a fondo en NF3, RA6) y la propiedad **`style`** para cambiar su CSS desde JavaScript:

```js
document.title = "Nuevo título";                           // texto de la pestaña

let caja = document.getElementById("capita");              // UN elemento por su id
caja.innerHTML = "texto de prueba";
caja.style.backgroundColor = "rgb(255, 0, 0)";             // CSS background-color → backgroundColor
caja.style.color = "white";
caja.style.fontSize = "20px";                              // CSS font-size → fontSize

let parrafos = document.getElementsByTagName("p");         // TODOS los <p> (colección)
parrafos[0].style.color = "red";                           // el primero (índice 0)
console.log(parrafos.length);                              // cuántos hay
```

> 📒
>
> - `elemento.style.propiedad = "valor"` cambia el CSS **en línea** del elemento.
> - Las propiedades CSS con guion se escriben en **camelCase**: `background-color` → `backgroundColor`, `font-size` → `fontSize`.
> - `getElementById` devuelve **un** elemento (o `null`); `getElementsByTagName` devuelve una **colección** (se accede con `[índice]`).

> ✍️ **Tu turno 4** — En `practica.html` hay un `div` `#caja` y tres párrafos. En el hueco 4:
> 1. Cambia el título de la pestaña a *"Práctica objetos"*.
> 2. Muestra en la consola tu idioma (`navigator.language`), el ancho de tu pantalla (`screen.width`) y la URL (`location.href`).
> 3. Escribe la función `colorear()` (la llama el botón) que ponga en `#caja` un **color de fondo aleatorio** y escriba dentro el código `rgb(...)` usado.
> 4. Pon el **último** párrafo de la página en cursiva (`fontStyle = "italic"`) usando `getElementsByTagName` y `length`.

---

## 🎯 Preguntas típicas

- *"Explica qué son los objetos predefinidos (o nativos) y por qué resultan útiles. Cita y explica la finalidad de `Math`, `Date`, `String`, `Array` o `JSON` con un ejemplo de uso."*
- *"Diferencia entre objetos predefinidos nativos y asociados."*
- Código: `Math.floor(Math.random() * 6) + 1` → ¿qué valores puede dar?; `new Date().getMonth()` en diciembre → **11**.

---

## 📝 Ejercicios

### Ejercicio 1 · Saludo con fecha — `ej1_saludo_fecha.html`
Muestra: *"Buenos días/Buenas tardes/Buenas noches"* según la hora (6-12 días, 13-20 tardes, resto noches), el **día de la semana en texto** (con un array `["Domingo", "Lunes", …]` y `getDay()`), la fecha en formato `dd/mm/aaaa` (con `padStart`) y cuántos **días faltan para Año Nuevo** (1 de enero del año siguiente).

### Ejercicio 2 · Sorteo de pistas — `ej2_sorteo.html`
Un botón que, al pulsarlo, asigna una **pista aleatoria** del 1 al 6 y pinta el fondo de un `div` con un **color aleatorio**. Muestra también el número con `Math.max`/`Math.min` de tres tiradas.

### Ejercicio 3 · Analizar un nombre — `ej3_texto.html`
Pide el nombre completo de un jugador y muestra: número de letras (sin espacios), en mayúsculas, iniciales (con `split` y `charAt`), si contiene la letra "a" (`includes`) y el nombre con la primera letra de cada palabra en mayúscula.

### Ejercicio 4 · Info del navegador — `ej4_navegador.html`
Muestra en una lista: idioma, `userAgent`, tamaño de la ventana y de la pantalla, URL actual y número de entradas del historial. Añade un botón *"Volver"* (`history.back()`) y otro *"Recargar"* (`location.reload()`).

---

## 🧪 Experimentos

1. En la consola: `new Date().getMonth()`. ¿Coincide con el mes actual? ¿Por qué no?
2. `Math.round(2.5)`, `Math.round(-2.5)`, `Math.floor(-2.5)`. Compara.
3. `let s = "hola"; s.toUpperCase(); console.log(s);` → sigue en minúsculas. Los strings son **inmutables**: hay que guardar el resultado (`s = s.toUpperCase()`).
4. `window.document === document` → `true`.

---

## ❓ Preguntas

1. ¿Qué diferencia hay entre una propiedad y un método?
2. ¿Por qué `Math` no se usa con `new` y `Date` sí?
3. ¿Qué devuelve `getDay()` un domingo?
4. ¿Cómo generarías un número entero aleatorio entre 10 y 20?
5. ¿Para qué sirven los objetos `location` y `history`?

---

## ✅ Conclusiones

- **Nativos** (del lenguaje): `Math`, `Date`, `String`, `Number`, `Array`, `JSON`…
- **Asociados al navegador** (BOM): `window`, `document`, `navigator`, `screen`, `location`, `history`.
- `Math.floor(Math.random() * N) + 1` → aleatorio de 1 a N.
- `getMonth()` y `getDay()` **empiezan en 0**.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1.** `8`, `7`, `8`, `11`, `12`, `9`.
```js
let seises = 0;
for (let i = 1; i <= 10; i++) {
    let tirada = Math.floor(Math.random() * 6) + 1;
    console.log("Tirada " + i + ": " + tirada);
    if (tirada === 6) seises++;
}
console.log("Han salido " + seises + " seises");
```

**Tu turno 2.**
```js
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
let hoy = new Date();
let cumple = new Date(hoy.getFullYear(), 4, 23);          // 23 de MAYO (mes 4)
console.log("Cae en " + DIAS[cumple.getDay()]);
let dias = Math.ceil((cumple.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24));
console.log(dias >= 0 ? "Faltan " + dias + " días" : "Pasó hace " + (-dias) + " días");
```

**Tu turno 3.**
```js
let email = "  Ana.Lopez@ClubDelta.com  ";
let limpio = email.trim().toLowerCase();       // "ana.lopez@clubdelta.com"
console.log(limpio.includes("@"));             // true
console.log(limpio.slice(0, limpio.indexOf("@")));  // "ana.lopez"
console.log(limpio.split("@")[1]);             // "clubdelta.com"
```

**Tu turno 4.**
```js
document.title = "Práctica objetos";
console.log(navigator.language, screen.width, location.href);

function colorear() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    let color = `rgb(${r}, ${g}, ${b})`;
    let caja = document.getElementById("caja");
    caja.style.backgroundColor = color;
    caja.innerHTML = color;
}

let ps = document.getElementsByTagName("p");
ps[ps.length - 1].style.fontStyle = "italic";
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** `const DIAS = ["Domingo", "Lunes", …]; DIAS[hoy.getDay()]`. Fecha: `String(hoy.getDate()).padStart(2, "0") + "/" + String(hoy.getMonth() + 1).padStart(2, "0") + "/" + hoy.getFullYear()`. Días: diferencia en milisegundos entre `1000*60*60*24`, con `Math.ceil`.

**Ejercicio 2.** `Math.floor(Math.random() * 6) + 1` y `rgb(r, g, b)` con tres `Math.floor(Math.random() * 256)`.

**Ejercicio 3.** Letras: `nombre.replaceAll(" ", "").length`. Iniciales: `for (let p of nombre.split(" ")) iniciales += p.charAt(0).toUpperCase();`. Capitalizar: `p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()`.

**Ejercicio 4.** Ver `ej4_navegador.html`.

**Experimentos.** (1) Sale uno menos: enero es 0. (2) `3`, `-2`, `-3`: `round` redondea .5 hacia arriba (hacia +∞); `floor` siempre hacia abajo.

**Preguntas.** 1) La propiedad es un dato; el método, una acción que se invoca con `()`. 2) `Math` es un objeto único con utilidades; `Date` es un "molde" del que se crean fechas distintas. 3) `0`. 4) `Math.floor(Math.random() * 11) + 10`. 5) `location`: leer la URL y redirigir; `history`: moverse por el historial (atrás/adelante).
