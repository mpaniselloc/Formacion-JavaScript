# NF3 · RA5 · Parte 05 — Expresiones regulares

Una **expresión regular** (*regex*) es un **patrón** que describe cómo tiene que ser un texto: "cinco cifras", "tres letras, una barra y dos números", "algo que parezca un correo". Sirve para **validar**, **buscar** y **reemplazar** texto.

- **05-A:** Crear una expresión regular. Los *flags*.
- **05-B:** El lenguaje de los patrones.
- **05-C:** Los métodos: `test`, `match`, `search`, `replace`…

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 05-A · Crear una expresión regular

## 1. Para qué sirven

| Uso | Ejemplo |
|---|---|
| **Validar** que un dato tiene el formato correcto | Un DNI, un código postal, un correo |
| **Buscar** coincidencias en un texto | Todos los números de una frase |
| **Reemplazar** partes de un texto | Quitar espacios repetidos, ocultar cifras |
| **Separar** un texto | Partir por comas o espacios |

## 2. Literal o constructor

```js
// Literal: entre barras. La forma habitual
const cp = /^\d{5}$/;

// Constructor: con un texto. Útil si el patrón se construye a partir de una variable
const cp2 = new RegExp("^\\d{5}$");     // ¡ojo! dentro de un texto, la barra invertida se escribe doble

const palabra = "pala";
const buscar = new RegExp(palabra, "i"); // el patrón sale de una variable
console.log(buscar.test("PALA de carbono"));   // true
```

| | Literal `/…/` | Constructor `new RegExp("…")` |
|---|---|---|
| Cuándo se crea | Al cargar el script | Al ejecutar esa línea |
| Barras invertidas | Una: `\d` | Dobles: `"\\d"` |
| Patrón variable | No | **Sí** |

## 3. Los *flags* (modificadores)

Van detrás de la segunda barra (`/patron/gi`) o como segundo argumento del constructor (`new RegExp("a", "gi")`).

| Flag | Nombre | Qué hace | Ejemplo |
|---|---|---|---|
| `g` | *global* | Busca **todas** las coincidencias, no solo la primera | `"a-a-a".match(/a/g)` → 3 |
| `i` | *ignore case* | No distingue mayúsculas de minúsculas | `/hola/i.test("HOLA")` → `true` |
| `m` | *multiline* | `^` y `$` valen para cada línea | |
| `u` | *unicode* | Trata bien los caracteres Unicode (tildes, emojis, `\p{L}`) | `/\p{L}+/u` |
| `s` | *dotall* | El punto `.` también coincide con el salto de línea | |

```js
console.log("Hola hola HOLA".match(/hola/g));    // ["hola"]
console.log("Hola hola HOLA".match(/hola/gi));   // ["Hola", "hola", "HOLA"]
```

---

# 05-B · El lenguaje de los patrones

## 4. Caracteres y clases

| Patrón | Coincide con | Ejemplo |
|---|---|---|
| `abc` | Ese texto tal cual | `/pala/` |
| `.` | **Cualquier** carácter (menos el salto de línea) | `/p.la/` → `pala`, `pela`, `p9la` |
| `\d` / `\D` | Una cifra 0-9 / cualquier cosa que no sea cifra | `/\d/` |
| `\w` / `\W` | Letra (sin tildes), cifra o `_` / lo contrario | `/\w+/` |
| `\s` / `\S` | Espacio, tabulador o salto de línea / lo contrario | `/\s+/` |
| `[abc]` | Uno de esos caracteres | `/[aeiou]/` |
| `[^abc]` | Cualquiera **menos** esos | `/[^0-9]/` |
| `[a-z]`, `[A-Z]`, `[0-9]` | Un rango | `/[A-Za-z]/` |
| `\.` `\/` `\$` … | El carácter especial tal cual (escapado) | `/\d+\.\d+/` → `3.5` |
| `\p{L}` (con `u`) | Cualquier letra, **también con tilde** y la ñ | `/^\p{L}+$/u` |

`\w` **no** incluye la `ñ` ni las vocales con tilde. Para nombres en español: `[A-Za-zÁÉÍÓÚáéíóúÑñ]` o `\p{L}` con el flag `u`.

## 5. Cuantificadores: cuántas veces

| Cuantificador | Veces | Ejemplo |
|---|---|---|
| `*` | 0 o más | `/ab*/` → `a`, `ab`, `abbb` |
| `+` | 1 o más | `/\d+/` → `7`, `2026` |
| `?` | 0 o 1 (opcional) | `/gatos?/` → `gato`, `gatos` |
| `{n}` | Exactamente n | `/\d{5}/` |
| `{n,}` | n o más | `/\w{8,}/` |
| `{n,m}` | Entre n y m | `/\d{2,4}/` |

## 6. Anclas, grupos y alternativas

| Patrón | Significado | Ejemplo |
|---|---|---|
| `^` | **Inicio** del texto | `/^Hola/` → empieza por "Hola" |
| `$` | **Final** del texto | `/\.js$/` → acaba en ".js" |
| `a\|b` | Una cosa **o** la otra | `/(gato\|perro)s?/` |
| `( )` | Agrupa (y **captura** lo que coincide) | `/(\d{2})\/(\d{2})/` |
| `(?=…)` | Va seguido de… (sin incluirlo) | `/\d+(?=€)/` |
| `(?<=…)` | Va precedido de… (sin incluirlo) | `/(?<=\$)\d+/` → el número detrás de `$` |

**Las anclas son la clave para validar.** Sin `^` y `$`, el patrón solo busca que **aparezca** en algún sitio:

```js
console.log(/\d{5}/.test("abc123456xyz"));     // true  → contiene 5 cifras seguidas
console.log(/^\d{5}$/.test("abc123456xyz"));   // false → el texto entero no son 5 cifras
console.log(/^\d{5}$/.test("08013"));          // true
```

## 7. Leer un patrón paso a paso

```
/^[A-Z]{3}\d{3}\/\d{2}$/
 ^            inicio
  [A-Z]{3}    tres letras mayúsculas
         \d{3} tres cifras
              \/   una barra (escapada)
                \d{2} dos cifras
                     $ final
```

Coincide con `DAW001/25` y `PAD123/26`, pero no con `daw001/25` ni con `DAW001/2025`.

> ✍️ **Tu turno 1** — En el hueco 1, escribe estos patrones y pruébalos con `test` en la consola (dos textos válidos y dos no válidos cada uno):
> 1. Código postal: exactamente 5 cifras.
> 2. DNI: 8 cifras y una letra mayúscula.
> 3. Hora en formato `HH:MM` (no hace falta comprobar que la hora exista).
> 4. Palabra que empiece por "pala" sin distinguir mayúsculas (`Pala`, `PALAS`, `palabra`).

---

# 05-C · Los métodos

## 8. Tabla de métodos

| Método | De quién | Devuelve | Para qué |
|---|---|---|---|
| `regex.test(texto)` | La expresión | `true` / `false` | **Validar** |
| `texto.match(regex)` | El texto | Sin `g`: la primera coincidencia con sus grupos. Con `g`: un array con **todas**. Si no hay: `null` | **Buscar** |
| `texto.matchAll(regex)` | El texto | Un iterador con todas las coincidencias y sus grupos (requiere `g`) | Buscar con grupos |
| `texto.search(regex)` | El texto | La **posición** de la primera coincidencia, o `-1` | Localizar |
| `texto.replace(regex, nuevo)` | El texto | Un texto nuevo con los cambios | **Reemplazar** |
| `texto.split(regex)` | El texto | Un array con los trozos | Separar |
| `regex.exec(texto)` | La expresión | La siguiente coincidencia con sus grupos, o `null` | Recorrer coincidencias |

## 9. Ejemplos

```js
// test → validar
console.log(/^\d{5}$/.test("08013"));                  // true

// match con g → todas las coincidencias
const frase = "Tengo 2 palas y 3 pelotas";
console.log(frase.match(/\d+/g));                      // ["2", "3"]
console.log("sin números".match(/\d+/g));              // null

// contar apariciones (cuidado con el null)
const aes = "Hola mundo, esto es JavaScript".match(/a/gi);
console.log(aes ? aes.length : 0);                     // 3

// match sin g → la primera, con los grupos
const fecha = "Partido el 21/12/2026".match(/(\d{2})\/(\d{2})\/(\d{4})/);
console.log(fecha[0]);                                 // 21/12/2026
console.log(fecha[1], fecha[2], fecha[3]);             // 21 12 2026

// search → posición
console.log("Hola mundo JavaScript".search(/JavaScript/));   // 11

// replace → reemplazar (con g, todas)
console.log("Hola mundo JavaScript".replace(/a/gi, "e"));    // Hole mundo JeveScript
console.log("Eva    y     Leo".replace(/\s+/g, " "));        // Eva y Leo

// replace con grupos: $1, $2…
console.log("2026-12-21".replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1"));   // 21/12/2026

// split
console.log("Eva, Leo ,Ana".split(/\s*,\s*/));         // ["Eva", "Leo", "Ana"]
```

## 10. Reemplazar con una función

El segundo argumento de `replace` puede ser una **función**, que recibe cada coincidencia y devuelve el texto nuevo:

```js
// Primera letra de cada palabra en mayúscula
const titulo = "desarrollo web en entorno cliente".replace(/\b\w/g, letra => letra.toUpperCase());
console.log(titulo);   // Desarrollo Web En Entorno Cliente
```

(`\b` es un "borde de palabra": el punto entre una letra y un espacio.)

> 📒
>
> - Literal `/patron/flags` o constructor `new RegExp("patron", "flags")`.
> - Flags: `g` (todas), `i` (sin mayúsculas), `m` (multilínea), `u` (unicode).
> - Para **validar**, `^…$` y `test`. Para **buscar**, `match` (con `g`, todas). Para **cambiar**, `replace`.
> - `match` devuelve `null` si no encuentra nada: compruébalo antes de usar `.length`.

> ✍️ **Tu turno 2** — En el hueco 2, con `const texto = "Reservas: Eva 18:00, Leo 19:30 y Ana 21:00. Tel. 600 123 456";`:
> 1. Saca todas las horas con `match` y muestra cuántas hay.
> 2. Muestra la posición donde empieza `"Tel"` con `search`.
> 3. Oculta las cifras del teléfono: que quede `Tel. *** *** ***` (reemplaza solo las cifras que van después de `Tel.`; pista: primero quédate con ese trozo, o usa `(?<=…)`).
> 4. Cuenta cuántas vocales tiene el texto, sin distinguir mayúsculas.

> ✍️ **Tu turno 3** — En el hueco 3, escribe el patrón para un código de licencia del club: **dos letras mayúsculas, un guion, cuatro cifras y, opcionalmente, una letra final** (`PA-2026`, `PA-2026B`). Pruébalo con `test` y, con `replace` y grupos, convierte `PA-2026B` en `2026 (PA, B)`.

---

## 🎯 Preguntas típicas

- *"¿Qué es una expresión regular y cuáles son sus usos más comunes?"*
- *"Explica la diferencia entre crearla de forma literal o con el constructor. Escribe un ejemplo de cada una."*
- *"¿Qué son los flags? Cita los más importantes con un ejemplo."*
- *"Cita los métodos de las expresiones regulares, explica para qué sirven y pon un ejemplo."*
- Test: *"¿Qué valida `/^\d+$/`?"* · *"¿Qué hace `/\s+/g`?"* · *"¿Qué buscará `/(?<=\$)\d+/`?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Probador de expresiones regulares — `ej1_probador.html`
Tres campos: patrón, *flags* y texto. Mientras se escribe, muestra si el texto **cumple** el patrón (`test`), cuántas coincidencias hay y cuáles son (`match` con `g`), y el texto con las coincidencias **resaltadas** (`replace` con `<mark>$&</mark>`). Si el patrón está mal escrito, muestra el error sin romper la página (`try…catch`).

### Ejercicio 2 · Limpiar los datos de un socio — `ej2_limpiar.html`
Un `textarea` con datos mal escritos y un botón **Limpiar** que, con `replace`: quite los espacios del principio y del final de cada línea, cambie varios espacios seguidos por uno, ponga en mayúscula la primera letra de cada palabra del nombre y deje los teléfonos como `600 123 456`.

### Ejercicio 3 · En papel
Marca las expresiones que devuelven `true`:
```js
/^\d+$/.test("2026");
/^\d+$/.test("20 26");
/^[A-Za-z]+$/.test("Toni");
/^\w+@\w+\.\w+$/.test("eva@club.es");
/^Hola.*/.test("hola mundo");
/(gato|perro)s?/.test("tres perros");
/^\d{2,4}$/.test("12345");
```

---

## 🧪 Experimentos

1. Quita la `g` de `frase.match(/\d+/g)`. ¿Qué devuelve ahora?
2. Prueba `/^\w+$/.test("Muñoz")`. ¿Por qué es `false`? Cámbialo por `/^\p{L}+$/u`.
3. Escribe `new RegExp("^\d{5}$").test("08013")` (con una sola barra). ¿Por qué falla?

---

## ❓ Preguntas

1. ¿Qué diferencia hay entre `/\d{5}/` y `/^\d{5}$/` al validar?
2. ¿Qué devuelve `match` si no encuentra nada? ¿Y con el flag `g`?
3. ¿Qué hace el flag `i`?
4. ¿Cómo se escribe un punto literal en un patrón?
5. ¿Para qué sirven los paréntesis en una expresión regular?

---

## ✅ Conclusiones

- Una regex es un **patrón**: clases (`\d`, `[a-z]`), cuantificadores (`+`, `{n,m}`), anclas (`^`, `$`), grupos y alternativas.
- Literal (`/…/`) o constructor (`new RegExp`), con flags `g`, `i`, `m`, `u`.
- `test` valida, `match` busca, `search` localiza, `replace` cambia, `split` separa.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
const cp = /^\d{5}$/;
console.log(cp.test("08013"), cp.test("43500"), cp.test("8013"), cp.test("08O13"));   // true true false false

const dni = /^\d{8}[A-Z]$/;
console.log(dni.test("12345678Z"), dni.test("00000001R"), dni.test("1234567Z"), dni.test("12345678z"));   // true true false false

const hora = /^\d{2}:\d{2}$/;
console.log(hora.test("18:30"), hora.test("09:00"), hora.test("9:00"), hora.test("18.30"));   // true true false false

const pala = /^pala/i;
console.log(pala.test("Pala"), pala.test("PALAS"), pala.test("palabra"), pala.test("una pala"));   // true true true false
```

**Tu turno 2**
```js
const texto = "Reservas: Eva 18:00, Leo 19:30 y Ana 21:00. Tel. 600 123 456";
const horas = texto.match(/\d{2}:\d{2}/g);
console.log(horas, horas.length);                     // ["18:00", "19:30", "21:00"] 3
console.log(texto.search(/Tel/));                     // 44
console.log(texto.replace(/(?<=Tel\..*)\d/g, "*"));   // … Tel. *** *** ***
console.log(texto.match(/[aeiou]/gi).length);         // 10
```

**Tu turno 3**
```js
const licencia = /^([A-Z]{2})-(\d{4})([A-Z])?$/;
console.log(licencia.test("PA-2026"), licencia.test("PA-2026B"), licencia.test("pa-2026"));   // true true false
console.log("PA-2026B".replace(licencia, "$2 ($1, $3)"));   // 2026 (PA, B)
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Dentro de un `try`, `new RegExp(patron, flags)`: si el patrón está mal, salta al `catch` y se muestra el mensaje. El resaltado usa `$&`, que en `replace` significa "lo que ha coincidido". Para el recuento hace falta el flag `g`: si el usuario no lo pone, se añade. Ver `ej1_probador.html`.

**Ejercicio 2.** Por líneas (`split("\n")`): `trim()`, `replace(/\s+/g, " ")`, `replace(/\b\p{L}/gu, …)` para las mayúsculas, y para el teléfono `replace(/(\d{3})\s*(\d{3})\s*(\d{3})/, "$1 $2 $3")`. Ver `ej2_limpiar.html`.

**Ejercicio 3.** `true` · `false` (el espacio no es cifra) · `true` · `true` · `false` (distingue mayúsculas: falta `i`) · `true` (no tiene anclas: basta con que aparezca) · `false` (5 cifras, máximo 4).

**Preguntas.** 1) La primera acepta cualquier texto que **contenga** 5 cifras seguidas; la segunda exige que el texto **entero** sean 5 cifras. 2) `null` en los dos casos. 3) No distinguir mayúsculas y minúsculas. 4) Escapado: `\.`. 5) Para agrupar (aplicar un cuantificador o una alternativa a varios caracteres) y para capturar lo que coincide (`$1`, `match[1]`).
