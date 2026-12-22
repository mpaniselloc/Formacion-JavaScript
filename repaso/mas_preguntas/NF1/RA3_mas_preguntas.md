# Más preguntas · RA3 · Objetos predefinidos y sesiones

Preguntas nuevas para seguir practicando este RA. Continúan la numeración de las [preguntas del RA3](../../preguntas/NF1/RA3_preguntas.md) y las hay de todos los tipos: test, verdadero o falso, rellenar huecos, teoría, «¿qué muestra?», completar, buscar el error y escribir el código. Las **soluciones están al final**.

---

## Test

**3.12** Elige la respuesta correcta.
1. ¿Qué devuelve `Math.round(4.5)`?
   a) `4` · b) `5` · c) `4.5` · d) `"5"`
2. ¿Qué devuelve `Math.max(3, 9, 1)`?
   a) `3` · b) `1` · c) `9` · d) `[3, 9, 1]`
3. ¿Qué devuelve `"pádel".length`?
   a) `4` · b) `5` · c) `6` · d) `undefined`
4. ¿Qué método de `String` quita los espacios del principio y del final?
   a) `strip()` · b) `trim()` · c) `clean()` · d) `cut()`
5. ¿Qué devuelve `new Date(2026, 0, 31).getMonth()`?
   a) `1` · b) `0` · c) `12` · d) `31`
6. ¿Cuál de estos almacenes **se borra al cerrar la pestaña**?
   a) `localStorage` · b) `sessionStorage` · c) Una cookie con fecha de caducidad · d) Ninguno
7. ¿Qué tipo de dato guarda `localStorage`?
   a) Cualquiera · b) Solo **texto** · c) Solo números · d) Solo objetos
8. ¿Qué objeto del navegador permite cambiar de página: `______.href = "otra.html"`?
   a) `history` · b) `navigator` · c) `location` · d) `screen`
9. ¿Qué hace `history.back()`?
   a) Recarga · b) **Vuelve a la página anterior** · c) Borra el historial · d) Cierra la pestaña
10. ¿Qué devuelve `"Club de pádel".indexOf("pádel")`?
    a) `8` · b) `5` · c) `-1` · d) `true`
11. ¿Qué método convierte `"3.75"` en el número `3.75`?
    a) `parseInt` · b) `parseFloat` · c) `toFixed` · d) `Math.floor`
12. ¿Qué cookie se borra al cerrar el navegador?
    a) Una con `expires` · b) Una con `max-age` · c) Una **sin** fecha de caducidad · d) Ninguna se borra

## Verdadero o falso

**3.13** Indica si es verdadero (V) o falso (F) y corrige las falsas.
1. `Math` se usa sin `new`: `Math.sqrt(16)`.
2. `getDay()` devuelve el día del mes.
3. Los métodos de `String` cambian el texto original.
4. `localStorage` se comparte entre todas las pestañas del mismo sitio.
5. `sessionStorage` se comparte entre todas las pestañas del mismo sitio.
6. Las cookies se envían al servidor en cada petición.
7. `localStorage` tiene fecha de caducidad automática.
8. `window` es el objeto global: `alert()` es lo mismo que `window.alert()`.
9. `toFixed(2)` devuelve un número.
10. `Math.random()` puede devolver `1`.
11. Con `localStorage.clear()` se borran todas las claves del sitio.
12. `document.cookie = "a=1"` borra las demás cookies.

## Teoría

**3.14** Haz una tabla con diez métodos del objeto `String`, qué hacen y un ejemplo de cada uno.

**3.15** Haz una tabla con ocho métodos o propiedades del objeto `Math` y un ejemplo de cada uno.

**3.16** Explica cómo se crea una fecha con `Date` de cuatro formas distintas y cita seis métodos `get` del objeto `Date`.

**3.17** Compara en una tabla `localStorage`, `sessionStorage` y las cookies: duración, capacidad aproximada, si viajan al servidor y cómo se usan.

**3.18** Explica los métodos de `localStorage`: `setItem`, `getItem`, `removeItem`, `clear`, `key` y la propiedad `length`.

**3.19** ¿Cómo se crea, se lee y se borra una cookie desde JavaScript? ¿Qué significan `expires`, `max-age` y `path`?

**3.20** Explica los métodos `alert`, `confirm` y `prompt`: qué muestran y qué devuelven.

**3.21** ¿Qué son `setTimeout` y `setInterval` del objeto `window`? Pon un ejemplo de cada uno.

**3.22** Cita cuatro propiedades de `location` y explica qué contiene cada una con la dirección `https://club.es:8080/reservas/index.html?pista=2#horario`.

**3.23** ¿Qué riesgos de seguridad tiene guardar datos en el navegador? ¿Qué **no** se debe guardar nunca en `localStorage`?

## ¿Qué muestra?

**3.24** ¿Qué muestra cada línea?
```js
console.log(Math.floor(-2.5));
console.log(Math.ceil(2.1));
console.log(Math.abs(-7));
console.log(Math.pow(2, 5));
console.log(Math.sqrt(81));
console.log(Math.min());
```

**3.25** ¿Qué muestra cada línea?
```js
let t = "JavaScript";
console.log(t.charAt(4));
console.log(t.slice(0, 4));
console.log(t.slice(-6));
console.log(t.toUpperCase());
console.log(t.includes("script"));
console.log(t.replace("Java", "Type"));
console.log(t.split("a"));
```

**3.26** ¿Qué muestra cada línea?
```js
let precio = 12.456;
console.log(precio.toFixed(2));
console.log(typeof precio.toFixed(2));
console.log(parseInt("42.9 euros"));
console.log(parseFloat("3.14abc"));
console.log(Number(""));
console.log(isNaN("hola"));
```

**3.27** Si hoy es el **miércoles 16 de diciembre de 2026**, ¿qué muestra cada línea?
```js
let f = new Date(2026, 11, 16, 18, 30);
console.log(f.getFullYear());
console.log(f.getMonth() + 1);
console.log(f.getDate());
console.log(f.getDay());
console.log(f.getHours() + ":" + f.getMinutes());
f.setDate(f.getDate() + 20);
console.log(f.getDate() + "/" + (f.getMonth() + 1) + "/" + f.getFullYear());
```

**3.28** ¿Qué muestra?
```js
localStorage.clear();
localStorage.setItem("puntos", 10);
let p = localStorage.getItem("puntos");
console.log(p + 5);
console.log(typeof p);
console.log(Number(p) + 5);
console.log(localStorage.getItem("vidas"));
```

**3.29** ¿Qué muestra?
```js
sessionStorage.clear();
sessionStorage.setItem("a", "1");
sessionStorage.setItem("b", "2");
sessionStorage.setItem("a", "3");
console.log(sessionStorage.length);
console.log(sessionStorage.getItem("a"));
sessionStorage.removeItem("b");
console.log(sessionStorage.length);
```

**3.30** ¿Qué muestra?
```js
let frase = "  hola,  mundo  ";
console.log(frase.trim().split(",").map(p => p.trim()).join(" | "));
console.log("ab".repeat(3));
console.log("7".padStart(3, "0"));
console.log("Pádel".startsWith("P"));
console.log("a-b-c".replaceAll("-", "+"));
```

## Completa

**3.31** Completa para mostrar la fecha de hoy con el formato `16/12/2026`.
```js
const hoy = new Date();
const texto = hoy.______() + "/" + (hoy.______() + 1) + "/" + hoy.______();
```

**3.32** Completa para que la página redirija a `despedida.html` a los 3 segundos.
```js
______(() => {
    ______.href = "despedida.html";
}, ______);
```

**3.33** Completa para crear una cookie `tema=oscuro` que dure 7 días.
```js
document.______ = "tema=oscuro; max-age=" + (7 * ______ * 60 * 60) + "; path=/";
```

## Busca el error

**3.34** Este código guarda un objeto en `localStorage` pero al leerlo sale `"[object Object]"`. ¿Por qué? Corrígelo.
```js
const socio = { nombre: "Eva", nivel: 3 };
localStorage.setItem("socio", socio);
console.log(localStorage.getItem("socio"));
```

**3.35** Se quiere mostrar *"diciembre"* el 16/12/2026, pero sale *"enero"*. ¿Por qué?
```js
const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
               "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const f = new Date(2026, 12, 16);
console.log(meses[f.getMonth()]);
```

**3.36** El contador de visitas siempre muestra `"11111…"` en lugar de 1, 2, 3… ¿Por qué?
```js
let visitas = localStorage.getItem("visitas") || 0;
visitas = visitas + 1;
localStorage.setItem("visitas", visitas);
```

## Escribe el código

**3.37** Escribe una función `diasHasta(fecha)` que devuelva cuántos días faltan desde hoy hasta una fecha (`new Date(2027, 0, 16)`). Pista: restar dos fechas da milisegundos.

**3.38** Escribe una función `capitalizar(texto)` que ponga en mayúscula la primera letra de cada palabra: `"club de pádel"` → `"Club De Pádel"`.

**3.39** Escribe un script que genere una contraseña aleatoria de 8 caracteres con letras y números.

**3.40** Escribe un script que guarde en `sessionStorage` el nombre del usuario la primera vez (con `prompt`) y, si ya está guardado, lo salude sin volver a preguntar.

**3.41** Escribe un modo oscuro que se recuerde: un botón cambia la clase `oscuro` del `body` y la preferencia se guarda en `localStorage`, para aplicarla al volver a abrir la página.

**3.42** Escribe una función `edad(fechaNacimiento)` que calcule la edad exacta en años de una persona.


## Rellena los huecos

**3.43** `localStorage` guarda los datos ______ (hasta que se borren) y `sessionStorage`, hasta que se ______ la pestaña.

**3.44** Para guardar un objeto en `localStorage` hay que convertirlo con ______ y, al leerlo, devolverlo a objeto con ______.

**3.45** `getMonth()` devuelve un número del ______ al ______.

**3.46** `getDay()` devuelve `0` para el ______.

**3.47** `Math.random()` devuelve un número entre ______ (incluido) y ______ (no incluido).

**3.48** El objeto ______ representa la ventana y es el objeto global; ______ representa la página cargada.

**3.49** `prompt` devuelve siempre un ______, o ______ si el usuario pulsa *Cancelar*.

**3.50** Para ejecutar una función cada cierto tiempo se usa ______, y para pararla, ______.

## Más «¿qué muestra?»

**3.51** ¿Qué muestra?
```js
console.log(Math.round(-2.5), Math.round(2.49), Math.trunc(7.9), Math.sign(-3));
```

**3.52** ¿Qué muestra?
```js
const t = "Reserva-Pista-3";
console.log(t.split("-").length, t.lastIndexOf("-"), t.substring(8, 13), t.at(-1));
```

**3.53** ¿Qué muestra? ¿Por qué?
```js
const f = new Date(2026, 1, 30);
console.log(f.getDate(), f.getMonth());
```

**3.54** ¿Qué muestra?
```js
const a = new Date(2026, 11, 25);
const b = new Date(2026, 11, 22);
console.log((a - b) / (1000 * 60 * 60 * 24));
```

**3.55** ¿Qué muestra?
```js
localStorage.clear();
localStorage.setItem("lista", JSON.stringify(["Ana", "Leo"]));
const l = JSON.parse(localStorage.getItem("lista"));
l.push("Eva");
console.log(l.length, JSON.parse(localStorage.getItem("lista")).length);
```

**3.56** ¿Qué muestra?
```js
console.log(parseInt("08"), parseInt("0x1A"), parseInt("abc"), parseFloat(".5"), Number("  7  "));
```

**3.57** ¿Qué muestra?
```js
const t = "pádel";
let r = "";
for (let i = t.length - 1; i >= 0; i--) r += t[i];
console.log(r, t.toUpperCase().charAt(1), t.concat("!"));
```

**3.58** ¿En qué orden aparecen los mensajes?
```js
let n = 0;
const id = setInterval(() => {
    n++;
    console.log("Tic", n);
    if (n === 3) clearInterval(id);
}, 500);
console.log("¿Fin?");
```

**3.59** ¿Qué muestra?
```js
console.log((1234.5678).toFixed(1), (0.1 + 0.2).toFixed(2), Number("3.10"));
```

**3.60** ¿Qué día de la semana muestra?
```js
const fecha = new Date(2027, 0, 16);
const dias = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
console.log(dias[fecha.getDay()]);
```
(El 16 de diciembre de 2026 es miércoles.)

## Más para completar

**3.61** Completa para obtener un número entero aleatorio entre 1 y 100.
```js
const n = Math.______(Math.______() * ______) + 1;
```

**3.62** Completa para borrar solo la clave `carrito` y, después, todas.
```js
localStorage.______("carrito");
localStorage.______();
```

**3.63** Completa para leer el valor de la cookie `tema` (`document.cookie` vale `"usuario=Eva; tema=oscuro"`).
```js
const cookies = document.cookie.______("; ");
const tema = cookies.find(c => c.______("tema=")).split("=")[1];
```

**3.64** Completa para que pregunte antes de borrar.
```js
if (______("¿Seguro que quieres borrar la reserva?")) {
    borrarReserva();
}
```

**3.65** Completa para volver a la página anterior y, en otro botón, recargar la página.
```js
history.______();
location.______();
```

## Más errores

**3.66** Si el usuario pulsa *Cancelar*, sale un error. ¿Por qué? Corrígelo.
```js
const nombre = prompt("Nombre");
console.log(nombre.toUpperCase());
```

**3.67** Muestra `126` en lugar de `2026`. ¿Por qué?
```js
console.log(new Date().getYear());
```

**3.68** El saludo sale al momento y no al segundo. ¿Por qué?
```js
setTimeout(saludar(), 1000);
```

**3.69** Sale *"ahora.getHours is not a function"*. ¿Por qué?
```js
const ahora = Date();
console.log(ahora.getHours());
```

## Más código

**3.70** Escribe un reloj digital que actualice cada segundo un `<p id="reloj">` con el formato `HH:MM:SS` (usa `padStart`).

**3.71** Escribe las funciones `añadirFavorito(nombre)` (sin repetir) y `verFavoritos()` que guarden y lean una lista de favoritos en `localStorage`.

**3.72** Escribe una función `formatearFecha(fecha)` que devuelva, por ejemplo, *"miércoles, 16 de diciembre de 2026"*, usando arrays de días y meses.

---

# ✅ Soluciones

**3.12** 1-b · 2-c · 3-b · 4-b · 5-b · 6-b · 7-b · 8-c · 9-b · 10-a · 11-b · 12-c.

**3.13**
1. **V.**
2. **F.** Devuelve el día de la **semana** (0 = domingo); el del mes es `getDate()`.
3. **F.** Los textos son inmutables: los métodos devuelven un texto nuevo.
4. **V.**
5. **F.** Cada pestaña tiene su propio `sessionStorage`.
6. **V.**
7. **F.** Dura hasta que se borra (por código o por el usuario).
8. **V.**
9. **F.** Devuelve un **texto** (`"12.46"`).
10. **F.** Devuelve un número entre 0 (incluido) y 1 (**no** incluido).
11. **V.**
12. **F.** Añade o cambia solo la cookie `a`; las demás se mantienen.

**3.14**

| Método | Qué hace | Ejemplo |
|---|---|---|
| `length` | Número de caracteres | `"Eva".length` → `3` |
| `toUpperCase()` / `toLowerCase()` | Mayúsculas / minúsculas | `"eva".toUpperCase()` → `"EVA"` |
| `trim()` | Quita espacios de los extremos | `" a ".trim()` → `"a"` |
| `includes(x)` | ¿Contiene x? | `"pádel".includes("de")` → `true` |
| `indexOf(x)` | Posición de x o `-1` | `"hola".indexOf("l")` → `2` |
| `slice(i, f)` | Trozo de i a f (sin f) | `"pádel".slice(0, 3)` → `"pád"` |
| `split(sep)` | Corta en un array | `"a,b".split(",")` → `["a", "b"]` |
| `replace(a, b)` | Cambia la primera a por b | `"1-2-3".replace("-", "+")` → `"1+2-3"` |
| `charAt(i)` | Carácter de la posición i | `"Eva".charAt(0)` → `"E"` |
| `padStart(n, c)` | Rellena por la izquierda | `"5".padStart(2, "0")` → `"05"` |

**3.15**

| Método | Ejemplo |
|---|---|
| `Math.round(x)` | `Math.round(2.5)` → `3` |
| `Math.floor(x)` | `Math.floor(2.9)` → `2` |
| `Math.ceil(x)` | `Math.ceil(2.1)` → `3` |
| `Math.trunc(x)` | `Math.trunc(-2.7)` → `-2` |
| `Math.random()` | Decimal en [0, 1) |
| `Math.max(...)` / `Math.min(...)` | `Math.max(1, 5)` → `5` |
| `Math.pow(b, e)` / `Math.sqrt(x)` | `Math.pow(2, 3)` → `8` · `Math.sqrt(9)` → `3` |
| `Math.PI` / `Math.abs(x)` | `3.14159…` · `Math.abs(-4)` → `4` |

**3.16** `new Date()` (ahora), `new Date(2026, 11, 16)` (año, mes de 0 a 11, día…), `new Date("2026-12-16")` (texto) y `new Date(0)` (milisegundos desde el 1/1/1970). Métodos: `getFullYear()`, `getMonth()` (0-11), `getDate()` (día del mes), `getDay()` (0 = domingo), `getHours()`, `getMinutes()`, `getTime()` (milisegundos).

**3.17**

| | `localStorage` | `sessionStorage` | Cookies |
|---|---|---|---|
| Duración | Hasta que se borre | Hasta cerrar la pestaña | Hasta su fecha (o al cerrar el navegador si no tiene) |
| Capacidad | ~5 MB | ~5 MB | ~4 KB por cookie |
| ¿Viaja al servidor? | No | No | **Sí**, en cada petición |
| Uso | `setItem` / `getItem` | `setItem` / `getItem` | `document.cookie = "clave=valor; …"` |

**3.18** `setItem(clave, valor)` guarda (como texto) · `getItem(clave)` lee (o `null`) · `removeItem(clave)` borra una · `clear()` borra todas · `key(i)` da el nombre de la clave de la posición i · `length` dice cuántas claves hay.

**3.19** Crear: `document.cookie = "usuario=Eva; max-age=3600; path=/"`. Leer: `document.cookie` devuelve todas en un texto (`"usuario=Eva; tema=oscuro"`) que hay que separar con `split("; ")`. Borrar: volver a crearla con `max-age=0` (o una fecha pasada). `expires` es la fecha de caducidad; `max-age`, los segundos que vive; `path`, la parte del sitio donde está disponible.

**3.20** `alert(texto)` muestra un mensaje con *Aceptar* y devuelve `undefined`. `confirm(texto)` muestra *Aceptar* / *Cancelar* y devuelve `true` o `false`. `prompt(texto, valor)` pide un dato y devuelve el **texto** escrito o `null` si se cancela.

**3.21** `setTimeout(f, ms)` ejecuta la función una vez pasado el tiempo: `setTimeout(() => alert("¡Hola!"), 2000)`. `setInterval(f, ms)` la ejecuta cada intervalo hasta que se para con `clearInterval`: `const id = setInterval(() => console.log(new Date().toLocaleTimeString()), 1000)`.

**3.22** `location.protocol` → `"https:"` · `location.hostname` → `"club.es"` · `location.port` → `"8080"` · `location.pathname` → `"/reservas/index.html"` · `location.search` → `"?pista=2"` · `location.hash` → `"#horario"` · `location.href` → la dirección completa.

**3.23** Cualquier script de la página puede leer `localStorage` (si alguien consigue inyectar código, un ataque XSS, puede robarlo), y el usuario puede verlo y cambiarlo desde F12. Nunca se deben guardar contraseñas, números de tarjeta, datos personales sensibles ni datos de los que dependa la seguridad (como el precio de un pedido sin comprobar en el servidor).

**3.24** `-3` · `3` · `7` · `32` · `9` · `Infinity`.

**3.25** `"S"` · `"Java"` · `"Script"` · `"JAVASCRIPT"` · `false` (distingue mayúsculas) · `"TypeScript"` · `["J", "v", "Script"]`.

**3.26** `"12.46"` · `string` · `42` · `3.14` · `0` · `true`.

**3.27** `2026` · `12` · `16` · `3` (miércoles) · `18:30` · `5/1/2027` (el 16 + 20 días pasa al mes y año siguientes).

**3.28** `"105"` (texto + número) · `string` · `15` · `null`.

**3.29** `2` · `"3"` (la segunda vez sobrescribe la clave `a`) · `1`.

**3.30** `"hola | mundo"` · `"ababab"` · `"007"` · `true` · `"a+b+c"`.

**3.31** `getDate`, `getMonth` y `getFullYear`.

**3.32** `setTimeout`, `location` y `3000`.

**3.33** `cookie` y `24`.

**3.34** `localStorage` solo guarda texto y convierte el objeto con `toString()`, que da `"[object Object]"`. Hay que usar `localStorage.setItem("socio", JSON.stringify(socio))` y leerlo con `JSON.parse(localStorage.getItem("socio"))`.

**3.35** Los meses van de 0 a 11: el mes `12` es enero **del año siguiente**. Diciembre es `new Date(2026, 11, 16)`.

**3.36** `getItem` devuelve texto (`"1"`), y `"1" + 1` concatena. Hay que convertirlo: `let visitas = Number(localStorage.getItem("visitas")) || 0;`.

**3.37**
```js
function diasHasta(fecha) {
    const ms = fecha - new Date();
    return Math.ceil(ms / (1000 * 60 * 60 * 24));
}
console.log(diasHasta(new Date(2027, 0, 16)));
```

**3.38**
```js
function capitalizar(texto) {
    return texto.split(" ").map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");
}
console.log(capitalizar("club de pádel"));   // "Club De Pádel"
```

**3.39**
```js
const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
let clave = "";
for (let i = 0; i < 8; i++) {
    clave += caracteres.charAt(Math.floor(Math.random() * caracteres.length));
}
console.log(clave);
```

**3.40**
```js
let nombre = sessionStorage.getItem("nombre");
if (nombre === null) {
    nombre = prompt("¿Cómo te llamas?");
    sessionStorage.setItem("nombre", nombre);
}
alert("Hola, " + nombre);
```

**3.41**
```js
if (localStorage.getItem("tema") === "oscuro") document.body.classList.add("oscuro");

document.getElementById("tema").addEventListener("click", () => {
    const oscuro = document.body.classList.toggle("oscuro");
    localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
});
```

**3.42**
```js
function edad(nacimiento) {
    const hoy = new Date();
    let años = hoy.getFullYear() - nacimiento.getFullYear();
    const aunNoCumple = hoy.getMonth() < nacimiento.getMonth() ||
        (hoy.getMonth() === nacimiento.getMonth() && hoy.getDate() < nacimiento.getDate());
    if (aunNoCumple) años--;
    return años;
}
console.log(edad(new Date(2000, 11, 25)));
```

**3.43** sin fecha de caducidad · cierra.

**3.44** `JSON.stringify` · `JSON.parse`.

**3.45** 0 · 11.

**3.46** domingo.

**3.47** 0 · 1.

**3.48** `window` · `document`.

**3.49** texto · `null`.

**3.50** `setInterval` · `clearInterval`.

**3.51** `-2 2 7 -1` (`Math.round` redondea los .5 hacia arriba: -2,5 → -2).

**3.52** `3 13 Pista 3`.

**3.53** `2 2`: el 30 de febrero no existe y `Date` lo corrige solo, pasando al **2 de marzo** (mes 2).

**3.54** `3`.

**3.55** `3 2`. `l` es una copia en memoria: si no se vuelve a guardar con `setItem`, `localStorage` no cambia.

**3.56** `8 26 NaN 0.5 7`.

**3.57** `ledáp Á pádel!`.

**3.58** `¿Fin?`, `Tic 1`, `Tic 2`, `Tic 3` (uno cada medio segundo).

**3.59** `"1234.6"` · `"0.30"` · `3.1`.

**3.60** `sábado`.

**3.61** `floor` · `random` · `100`.

**3.62** `removeItem` · `clear`.

**3.63** `split` · `startsWith`.

**3.64** `confirm`.

**3.65** `back` · `reload`.

**3.66** Al cancelar, `prompt` devuelve `null`, y `null.toUpperCase()` da *TypeError*. Hay que comprobarlo: `if (nombre !== null) console.log(nombre.toUpperCase());`.

**3.67** `getYear()` está obsoleto y devuelve los años desde 1900. Se usa `getFullYear()`.

**3.68** `saludar()` se ejecuta al momento y se pasa su resultado. Hay que pasar la función: `setTimeout(saludar, 1000);`.

**3.69** Sin `new`, `Date()` devuelve un **texto** con la fecha, no un objeto. Debe ser `new Date()`.

**3.70**
```js
function actualizar() {
    const d = new Date();
    const dos = n => String(n).padStart(2, "0");
    document.getElementById("reloj").textContent =
        `${dos(d.getHours())}:${dos(d.getMinutes())}:${dos(d.getSeconds())}`;
}
actualizar();
setInterval(actualizar, 1000);
```

**3.71**
```js
function verFavoritos() {
    return JSON.parse(localStorage.getItem("favoritos")) || [];
}
function añadirFavorito(nombre) {
    const favoritos = verFavoritos();
    if (!favoritos.includes(nombre)) {
        favoritos.push(nombre);
        localStorage.setItem("favoritos", JSON.stringify(favoritos));
    }
}
```

**3.72**
```js
function formatearFecha(f) {
    const dias = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
    const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
                   "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    return `${dias[f.getDay()]}, ${f.getDate()} de ${meses[f.getMonth()]} de ${f.getFullYear()}`;
}
console.log(formatearFecha(new Date(2026, 11, 16)));   // "miércoles, 16 de diciembre de 2026"
```
