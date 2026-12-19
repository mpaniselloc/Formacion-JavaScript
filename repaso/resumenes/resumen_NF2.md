# Resumen NF2 · Lo imprescindible (RA4)

Resumen para **repasar rápido** el módulo. Si dominas todo lo que hay aquí, tienes NF2 bien asentado.

---

## RA4 · Arrays

### Básico
- **Array** = lista **ordenada** de valores en una sola variable. Primer índice **0**, último **`length - 1`**.
- `let a = ["x", "y"];` · `a[0]` · `a.length` · índice inexistente → `undefined`.
- `typeof []` → `"object"`; comprobar con `Array.isArray(a)`.
- `const` protege la variable, no el contenido.

### Recorrer
```js
for (let i = 0; i < a.length; i++) { console.log(a[i]); }   // índice
for (let x of a) { console.log(x); }                        // valor
a.forEach((x, i) => console.log(i, x));                     // función
```

### Métodos

| Método | Qué hace | ¿Cambia el original? |
|---|---|---|
| `push` / `pop` | Añade / quita al **final** | **Sí** |
| `unshift` / `shift` | Añade / quita al **principio** | **Sí** |
| `splice(i, n, x…)` | Desde `i`, quita `n` e inserta | **Sí** |
| `sort` / `reverse` | Ordena / invierte | **Sí** |
| `slice(i, fin)` | Copia un trozo, sin incluir `fin` | No |
| `concat` | Une en un array nuevo | No |
| `join(sep)` | Array → texto | No |
| `indexOf` / `includes` | Posición (`-1` si no está) / `true` o `false` | No |
| `forEach` | Ejecuta algo con cada uno; no devuelve nada | No |
| `map` | Array nuevo, **transformado**, del mismo tamaño | No |
| `filter` | Array nuevo con los que **cumplen** | No |
| `reduce((acc, x) => …, ini)` | **Un solo valor** | No |
| `find` / `findIndex` | El **primero** que cumple / su índice | No |
| `some` / `every` | ¿Alguno? / ¿Todos? | No |

**Trampas:** `sort()` ordena como **texto** → números con `sort((a, b) => a - b)`. `let b = a;` **no copia**: es el mismo array → `[...a]`. En una flecha con llaves hace falta `return`.

### Spread `...`
`[...a]` copia · `[...a, ...b]` une · `Math.max(...a)` · `[...new Set(a)]` quita repetidos.

### Asociativo y bidimensional
- **Asociativo** = clave → valor (en JavaScript, un **objeto**): `g["A"]` · se recorre con **`for…in`** · sin `length`. Clave en una variable → corchetes.
- **Bidimensional** = array de arrays: **`m[fila][columna]`** · `m.length` = filas · `m[i].length` = columnas · dos bucles anidados · `m.pop()` quita **una fila entera**.

### Colecciones

| | Para qué | Métodos |
|---|---|---|
| Array | Lista ordenada | `push`, `map`… |
| Objeto | Describir una cosa | `obj.clave` |
| `Set` | Valores **únicos** | `add`, `has`, `delete`, `size` |
| `Map` | Clave → valor, **cualquier clave** | `set`, `get`, `has`, `delete`, `size` |

---

## RA4 · Funciones

- **Predefinidas:** `parseInt`, `parseFloat`, `Number`, `isNaN`, `String`, `setTimeout`, `setInterval`.
- `parseInt("100px")` → 100 · `parseInt("x100")` → `NaN` · `isNaN("")` → `false` (¡cuidado!).
- **Declarar:** `function suma(a, b) { return a + b; }` · **Llamar:** `suma(2, 3)`. Parámetro = en la declaración; argumento = en la llamada.
- Por defecto `(x = 0)` · rest `(...lista)` junta los argumentos en un array.
- **Flecha:** `(a, b) => a + b`. No se eleva, sin `this` propio, sin `new`. Objeto: `n => ({ valor: n })`.
- **Callback** = función que se pasa a otra, **sin paréntesis**: `setTimeout(avisar, 1000)`.
- `setTimeout(f, 0)` sale **el último**: primero todo el código normal y después la cola de espera.

---

## RA4 · Objetos y clases

### Tres formas de crear objetos

| Forma | Ejemplo |
|---|---|
| Literal | `const s = { nombre: "Eva", saludar() { return this.nombre; } };` |
| Constructora | `function Socio(n) { this.nombre = n; }` + `new Socio("Eva")` |
| Clase | `class Socio { constructor(n) { this.nombre = n; } }` + `new Socio("Eva")` |

- **`this`** = el objeto que llama al método.
- **`new`**: crea un objeto vacío, apunta `this` a él, ejecuta el constructor y lo devuelve.
- **`prototype`**: el método se guarda **una sola vez** y lo comparten todas las instancias → ahorra memoria.

### Clases

```js
class Bono {
    static creados = 0;                    // de la clase: Bono.creados
    #clases;                               // privada
    constructor(titular, clases) {
        this.titular = titular;
        this.#clases = clases;
        Bono.creados++;
    }
    get clases() { return this.#clases; }  // leer, sin paréntesis: bono.clases
    set clases(n) { if (n >= 0) { this.#clases = n; } }   // escribir con control
}

class BonoVIP extends Bono {               // herencia
    constructor(titular, clases, regalo) {
        super(titular, clases);            // primero, el constructor de la madre
        this.regalo = regalo;
    }
}
```

### MVC con clases
**Modelo** (datos y cálculos) · **Vista** (leer y mostrar) · **Controlador** (coordina; recibe los otros dos en el constructor).
`const app = new Controlador(new Modelo(), new Vista());` → en el **último** `<script>`.
