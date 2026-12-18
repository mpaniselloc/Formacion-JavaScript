# Resumen NF1 · Lo imprescindible (RA1, RA2, RA3)

Resumen para **repasar rápido** el módulo. Si dominas todo lo que hay aquí, tienes NF1 bien asentado.

---

## RA1 · Arquitectura y herramientas

### Cliente/servidor: 4 pasos
1. **Petición** (el navegador pide un recurso por HTTP).
2. **Procesamiento** (el servidor ejecuta su lógica y consulta la BD).
3. **Respuesta** (HTML/CSS/JS/JSON + código de estado: 200, 404, 500).
4. **Renderizado** (el navegador pinta la página y ejecuta el JS).

### Lenguajes de script
Interpretados (sin compilar) · tipado dinámico y débil · orientados a eventos · integrados en otra aplicación (navegador) · código visible.

### JavaScript
| Ventajas | Desventajas |
|---|---|
| Se ejecuta en el navegador sin compilar | Tipado dinámico: errores al ejecutar |
| Respuesta inmediata, menos carga al servidor | Código visible → no seguro para lógica crítica |
| Asíncrono (AJAX/fetch sin recargar) | Monohilo: tareas pesadas bloquean |
| Ecosistema enorme; full stack con Node | Puede estar desactivado; diferencias entre navegadores |

### Framework frente a biblioteca
- **Biblioteca:** tú la llamas (control tuyo). React, jQuery, Lodash.
- **Framework:** él te llama (**inversión de control**). Angular, Vue, Svelte.

### Front / Back / Full stack
- **Frontend:** lo que se ve (HTML, CSS, JS, React/Angular/Vue).
- **Backend:** lo que no se ve: lógica, BD, seguridad (PHP, Java, Python, Node; MySQL, MongoDB).
- **Full stack:** las dos capas.

### Integrar JS en HTML
- **Inline:** `<button onclick="alert('Hola')">`
- **Interno:** `<script> … </script>`
- **Externo (recomendado):** `<script src="app.js" defer></script>` → separa, reutiliza, cachea.

### IDEs
VS Code (extensiones, IntelliSense, Git) · WebStorm (todo integrado, refactorización, inspección) · Sublime Text (ligero, multicursor, Goto Anything).

---

## RA2 · Sintaxis

### var / let / const
| | var | let | const |
|---|---|---|---|
| Ámbito | **Función** | **Bloque** | **Bloque** |
| Reasignar | Sí | Sí | **No** |
| Redeclarar | **Sí** | No | No |
| Hoisting | sube como `undefined` | TDZ (error) | TDZ (error) |

`const` con objetos/arrays: el **contenido sí** se puede cambiar.

### Tipos
`string` · `number` · `boolean` · `undefined` · `null` · `bigint` · `symbol` · **`object`**.
Trampas: `typeof [] → "object"`, `typeof null → "object"`, `typeof NaN → "number"`.

### Conversiones
- `"5" + 3 = "53"` (concatena) · `"5" - 3 = 2` (convierte).
- `parseInt("15.9kg") = 15` · `Number("15.9kg") = NaN` · `(2.456).toFixed(2) = "2.46"` (string).
- `prompt` e `input.value` → **siempre string**.

### Ámbito
**Global** (todo) · **función** (dentro de la función) · **bloque** (`{}`, solo `let`/`const`). De dentro se ve lo de fuera; de fuera no se ve lo de dentro.

### Hoisting
Suben las **declaraciones**, no las asignaciones. `var` → `undefined`; `let`/`const` → TDZ; **función declarada → entera** (se puede llamar antes); función expresión → como su variable (`TypeError: … is not a function`).

### Operadores
- `%` resto → `n % 2 === 0` par.
- `x++` (usa y suma) · `++x` (suma y usa).
- `==` valor · `===` valor y tipo (**usar siempre**).
- `&&` todas · `||` alguna · `!` invierte. Orden: `()` → `!` → `&&` → `||`.
- Falsy: `false, 0, "", null, undefined, NaN`.

### Condicionales
`if` · `if…else` · `if…else if…else` (gana la **primera** cierta) · `switch` (`===`, **`break`** o cae al siguiente, `default`) · ternario `cond ? a : b`.

### Bucles
| Bucle | Cuándo |
|---|---|
| `for` | Nº de vueltas conocido |
| `while` | Mientras se cumpla (comprueba antes, 0+ vueltas) |
| `do…while` | Al menos 1 vez (comprueba después) → validar |
| `for…in` | **Claves** de un objeto |
| `for…of` | **Valores** de array/string |
| `forEach` | Arrays (sin `break`) |

`break` sale · `continue` salta a la siguiente vuelta.
**Bucle → traza en tabla**, vuelta a vuelta.

### Funciones (básico) y MVC
- `function nombre(param) { return valor; }` → se **declara** una vez y se **llama** con `nombre(arg)`. Sin `return` → `undefined`. Lo que va después de `return` no se ejecuta.
- Flecha: `const doble = n => n * 2;` (no se eleva).
- **MVC:** **Modelo** (datos y lógica) · **Vista** (mostrar) · **Controlador** (recibe la acción, pide al modelo, manda a la vista). Ventajas: separación, mantenimiento, reutilización, trabajo en equipo. Cargar los scripts en orden **modelo → vista → controlador**.

---

## RA3 · Objetos predefinidos y sesiones

### Nativos frente a asociados
- **Nativos (lenguaje):** `Math`, `Date`, `String`, `Number`, `Array`, `JSON`.
- **Asociados al navegador (BOM):** `window`, `document`, `navigator`, `screen`, `location`, `history`.

### Imprescindibles
- `Math.floor(Math.random() * N) + 1` → 1…N. `round`, `floor`, `ceil`, `max`, `min`, `pow`, `sqrt`.
- `new Date()`: `getFullYear()`, **`getMonth()` 0-11**, `getDate()`, **`getDay()` 0 = domingo**, `getHours()`.
- String: `length`, `toUpperCase()`, `indexOf()`, `includes()`, `slice()`, `split()`, `trim()`, `replace()`.
- `location.href = "url"` (redirigir) · `history.back()` · `navigator.language` · `document.title`.
- `document.getElementById("id").style.backgroundColor = "red"` (CSS en camelCase) · `document.getElementsByTagName("p")[0]`.

### Sesiones
Sesión = guardar información temporal del usuario mientras navega (login, preferencias, datos entre páginas).

| | sessionStorage | localStorage | Cookies |
|---|---|---|---|
| Dura | Hasta cerrar la **pestaña** | **Siempre** (hasta borrar) | Hasta **caducidad** |
| Tamaño | ~5 MB | ~5-10 MB | **~4 KB** |
| Al servidor | No | No | **Sí** |

API: `setItem(k, v)` · `getItem(k)` (→ `null` si no existe) · `removeItem(k)` · `clear()`.
Todo es texto → `parseInt` y `JSON.stringify` / `JSON.parse`.
Cookies: `document.cookie = "k=v; max-age=segundos; path=/"`.
