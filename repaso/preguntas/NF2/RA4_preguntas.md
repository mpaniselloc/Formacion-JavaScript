# Repaso · RA4 · Arrays, funciones y objetos definidos por el programador

Preguntas de **teoría** y de **código** de este RA, con las **soluciones al final**.

**Cómo usarlo:** contesta en papel y sin mirar, y después corrige con las **soluciones del final**. Las preguntas de código puedes comprobarlas en [`NF2_scripts.html`](../../scripts/NF2_scripts.html) (F12 → Consola). Cuando las domines, sigue con [**más preguntas de este RA**](../../mas_preguntas/NF2/RA4_mas_preguntas.md).

---

## RA4 · Arrays

**4.1** Responde a las siguientes cuestiones relacionadas con los arrays:
a) Explica qué es un array en JavaScript y para qué se utiliza dentro de un programa.
b) Cita y explica los métodos `push`, `pop`, `shift`, `unshift`, `map`, `filter` y `reduce`, con un ejemplo de cada uno.

**4.2** Responde a las siguientes cuestiones:
a) ¿Cómo se recorre un array? Cita tres formas.
b) Escribe un ejemplo con `for` que muestre todos los elementos en la consola y explica cada parte del bucle.

**4.3** Completa la instrucción que falta para que aparezca un listado con los elementos del array. Explica su función y el funcionamiento del bucle.
```js
let socios = ["Eva", "Toni", "Antonio"];
for (let i = 0; i < socios.length; ______) {
    document.write(socios[i] + "<br>");
}
```

**4.4**
a) ¿Cuál es el resultado final de `arrayOriginal` y por qué?
```js
let arrayOriginal = [10, 20, 30, 40, 50];
let resultado = arrayOriginal.splice(1, 2, 99);
console.log("Resultado de splice:", resultado);
console.log("Array original después de splice:", arrayOriginal);
```
b) Comenta cada línea y explica la función del método `splice`.

**4.5**
a) ¿Qué valores se imprimen para `arrayA` y `arrayB`?
```js
let arrayBase = [1, 2];
let arrayA = arrayBase.concat([3, 4]);
let arrayB = arrayBase;
arrayB.push(5);
console.log("Array base:", arrayBase);
console.log("Array A (concat):", arrayA);
console.log("Array B (push):", arrayB);
```
b) ¿Cuál es la diferencia clave entre `concat()` y `push()`?

**4.6**
a) ¿Cuál es el resultado de `preciosConIVA` y por qué?
```js
const preciosSinIVA = [100, 250, 500];
const preciosConIVA = preciosSinIVA.map(precio => precio * 1.21);
console.log("Precios originales:", preciosSinIVA);
console.log("Precios con IVA:", preciosConIVA);
```
b) Comenta cada línea y explica la función del método `map()`.

**4.7** ¿Qué imprime este código? ¿Por qué los números no quedan bien ordenados la primera vez?
```js
let n = [40, 100, 1, 5, 25];
n.sort();
console.log(n.join(", "));
n.sort((a, b) => a - b);
console.log(n.join(", "));
```

**4.8** Haz la tabla de vueltas de este `reduce` e indica el resultado:
```js
const total = [5, 10, 20].reduce((acc, n) => acc + n, 100);
console.log(total);
```

**4.9** Dado `const notas = [4, 7, 9, 5];`, indica qué devuelve cada línea:
```js
notas.find(n => n > 6);
notas.filter(n => n > 6);
notas.some(n => n < 5);
notas.every(n => n >= 5);
notas.indexOf(9);
notas.includes(10);
```

**4.10** Escribe un script que, a partir de `const socios = [{ nombre: "Ana", edad: 17 }, { nombre: "Toni", edad: 35 }, { nombre: "Eva", edad: 24 }];`, muestre en la consola los **nombres** de los mayores de edad separados por comas.

**4.11** Explica la diferencia entre `slice` y `splice` con un ejemplo de cada uno.

## RA4 · Asociativos, bidimensionales y colecciones

**4.12** Responde a las siguientes cuestiones:
a) ¿Cuál es la diferencia fundamental entre un array normal y un array asociativo, y cómo afecta a su uso?
b) Comenta las características principales de cada estructura.

**4.13**
a) ¿Qué valores se imprimen para `valorA` y `valorB`?
```js
let matriz = [
    ["A", "B", "C"],
    ["D", "E", "F"],
    ["G", "H", "I"]
];
let valorA = matriz[1][2];
let arrayFila = matriz.pop();
let valorB = matriz[1];
console.log("Valor A:", valorA);
console.log("Valor B:", valorB);
```
b) ¿Cómo se relaciona el método `pop()` con la dimensión del array?

**4.14** Completa las dos condiciones que faltan y explica qué realiza cada una:
```js
let notasAlumno = [
    [8, 7, 9],
    [6, 5, 7],
    [9, 8, 10]
];
for (let i = 0; i < ____________; i++) {
    console.log("Alumno " + (i + 1) + ":");
    for (let j = 0; j < ____________; j++) {
        console.log("  Nota " + (j + 1) + ": " + notasAlumno[i][j]);
    }
}
```

**4.15** Escribe un script con un array asociativo de tres productos y sus precios que los recorra y muestre *"pala: 90 €"*, etc.

**4.16** ¿Qué es una colección en JavaScript? Cita y explica las cuatro principales, con un ejemplo de cada una.

**4.17** Explica la diferencia entre un objeto y un `Map`.

**4.18** Escribe una línea que quite los elementos repetidos de `let lista = ["Ana", "Leo", "Ana"];` y explica cómo funciona.

## RA4 · Funciones

**4.19** Responde a las siguientes cuestiones:
a) Explica qué son las funciones predefinidas (o nativas) y por qué son útiles.
b) Cita y explica cinco, indicando cómo se aplican.

**4.20**
a) ¿Qué valores se imprimen?
```js
let valor1 = parseInt("100px");
let valor2 = parseInt("   34.56");
let valor3 = parseInt("x100");
console.log("Valor 1:", valor1);
console.log("Valor 2:", valor2);
console.log("Valor 3:", valor3);
```
b) ¿Por qué `valor3` es distinto de los demás?

**4.21** Explica cómo se declara y cómo se llama a una función. ¿Qué diferencia hay entre parámetro y argumento?

**4.22** ¿Qué es una función flecha? Reescribe como flecha `function potencia(base, exponente) { return base ** exponente; }` y cita dos diferencias con las funciones normales.

**4.23**
a) ¿En qué orden se imprimen los tres mensajes?
```js
console.log("1. Inicio");
setTimeout(function () {
    console.log("3. Mensaje de callback");
}, 0);
console.log("2. Fin");
```
b) ¿Por qué el mensaje de `setTimeout` sale el último, incluso con 0 milisegundos?

**4.24** ¿Qué imprime este código y por qué?
```js
const doble = n => { n * 2 };
const triple = (n = 1) => n * 3;
console.log(doble(4), triple(4), triple());
```

**4.25** Escribe un script que simule el lanzamiento de una moneda y muestre *"Cara"* o *"Cruz"*.

## RA4 · Objetos y clases

**4.26** Responde a las siguientes cuestiones:
a) Explica qué es un objeto definido por el usuario y para qué se utiliza.
b) Cita y explica las formas de crear objetos (literales, funciones constructoras y clases), indicando cómo se inicializan y se usan.

**4.27**
a) ¿Qué valor se imprime para `p1.pais` y para `p2.saludar()`?
```js
function Persona(nombre, pais) {
    this.nombre = nombre;
    this.pais = pais;
}
Persona.prototype.saludar = function () {
    return `Hola, mi nombre es ${this.nombre}.`;
};
const p1 = new Persona("Ana", "España");
const p2 = new Persona("Leo", "México");
console.log("p1.pais:", p1.pais);
console.log("p2.saludar():", p2.saludar());
```
b) ¿Cuál es la ventaja de definir `saludar` en el `prototype` en lugar de dentro de la función constructora?

**4.28** ¿Qué se imprime? Explica qué significa `static`.
```js
class PistaPadel {
    static totalPistas = 0;
    constructor(nombre) {
        this.nombre = nombre;
        PistaPadel.totalPistas++;
    }
}
const pista1 = new PistaPadel("Central");
const pista2 = new PistaPadel("Norte");
console.log(PistaPadel.totalPistas);
console.log(pista1.totalPistas);
console.log(pista2.nombre);
```

**4.29** ¿Qué se imprime? Explica para qué sirven `#`, `get` y `set`.
```js
class Cuenta {
    #saldo = 100;
    get saldo() { return this.#saldo + " €"; }
    set ingreso(cantidad) {
        if (cantidad > 0) { this.#saldo += cantidad; }
    }
}
const c = new Cuenta();
c.ingreso = 50;
c.ingreso = -20;
console.log(c.saldo);
```

**4.30** Escribe la clase `Alumno` con las propiedades `nombre` y `nota` y un método `calificacion()` que devuelva *"Aprobado"* o *"Suspendido"*. Crea una instancia y muestra el resultado.

**4.31** ¿Qué es `this`? ¿Qué diferencia hay entre una clase, una instancia y un método?

**4.32** Explica qué responsabilidad tiene cada clase en una aplicación MVC y por qué el controlador recibe el modelo y la vista en su constructor.

---

# ✅ Soluciones

## Arrays

**4.1** a) Un array es una estructura que almacena **varios valores ordenados en una sola variable**, cada uno con un índice que empieza en 0. Se usa para organizar y manipular datos relacionados: listas de socios, precios, notas… b) Con `let a = [1, 2, 3];`:

| Método | Qué hace | Ejemplo |
|---|---|---|
| `push()` | Añade al final | `a.push(4)` → `[1, 2, 3, 4]` |
| `pop()` | Quita el último y lo devuelve | `a.pop()` → `4` |
| `unshift()` | Añade al principio | `a.unshift(0)` → `[0, 1, 2, 3]` |
| `shift()` | Quita el primero y lo devuelve | `a.shift()` → `0` |
| `map()` | Array nuevo con cada elemento transformado | `a.map(n => n * 2)` → `[2, 4, 6]` |
| `filter()` | Array nuevo con los que cumplen la condición | `a.filter(n => n > 1)` → `[2, 3]` |
| `reduce()` | Reduce el array a un único valor | `a.reduce((acc, n) => acc + n, 0)` → `6` |

**4.2** a) Con un `for` y el índice; con `for…of`, que da los valores; con `forEach`, que ejecuta una función por elemento. b)
```js
let animales = ["Gato", "Perro", "Oso"];
for (let i = 0; i < animales.length; i++) {
    console.log(animales[i]);
}
```
`let i = 0`: empieza en el primer índice. `i < animales.length`: sigue mientras queden elementos. `i++`: pasa al siguiente. `animales[i]`: elemento de esa vuelta.

**4.3** `i++`. Aumenta `i` en 1 en cada vuelta para pasar al siguiente elemento; sin él, el bucle sería infinito. `let i = 0` inicia el contador en el primer elemento y `i < socios.length` mantiene el bucle mientras `i` sea menor que el número de elementos, que da la propiedad `length`.

**4.4** a) `[10, 99, 40, 50]`, y `resultado` vale `[20, 30]`. Desde el índice 1 se quitan 2 elementos (20 y 30) y en su lugar se inserta 99. b) Línea 1: crea el array. Línea 2: `splice(inicio, cuántosQuitar, nuevos…)` modifica el original y **devuelve los eliminados**, que se guardan en `resultado`. Líneas 3 y 4: muestran los dos arrays. `splice` sirve para eliminar, insertar o sustituir elementos en cualquier posición.

**4.5** a) `arrayBase` → `[1, 2, 5]`; `arrayA` → `[1, 2, 3, 4]`; `arrayB` → `[1, 2, 5]`. `arrayB = arrayBase` copia la **referencia**: son el mismo array. `concat` creó uno nuevo antes del `push`. b) `concat()` **no modifica** el original y devuelve un array nuevo; `push()` **modifica** el original y devuelve la nueva longitud.

**4.6** a) `[121, 302.5, 605]`: cada precio multiplicado por 1.21. `preciosSinIVA` no cambia. b) Línea 1: array con los precios. Línea 2: `map` pasa cada elemento por la función flecha y guarda lo que devuelve en un **array nuevo del mismo tamaño**. Líneas 3 y 4: muestran los dos.

**4.7** `1, 100, 25, 40, 5` y después `1, 5, 25, 40, 100`. Por defecto, `sort()` compara los elementos **como textos**, y `"100"` va antes que `"25"`. Con la función de comparación `a - b` se ordenan como números: si es negativo, `a` va antes; si es positivo, después.

**4.8** **135**.

| Vuelta | `acc` | `n` | Devuelve |
|---|---|---|---|
| 1 | 100 | 5 | 105 |
| 2 | 105 | 10 | 115 |
| 3 | 115 | 20 | **135** |

**4.9** `7` (solo el primero) · `[7, 9]` · `true` (el 4) · `false` (el 4 no cumple) · `2` · `false`.

**4.10**
```js
const socios = [{ nombre: "Ana", edad: 17 }, { nombre: "Toni", edad: 35 }, { nombre: "Eva", edad: 24 }];
const mayores = socios.filter(s => s.edad >= 18).map(s => s.nombre);
console.log(mayores.join(", "));   // Toni, Eva
```

**4.11** `slice(inicio, fin)` devuelve una **copia** del trozo, sin incluir `fin`, y no cambia el original: `[1, 2, 3, 4].slice(1, 3)` → `[2, 3]`. `splice(inicio, cantidad, …)` **modifica** el original quitando o insertando: con `a = [1, 2, 3, 4]`, `a.splice(1, 3)` devuelve `[2, 3, 4]` y `a` queda `[1]`.

## Asociativos, bidimensionales y colecciones

**4.12** a) En un array normal se accede por un **índice numérico** (0, 1, 2…) y en uno asociativo, por una **clave** de texto. El normal es una lista ordenada, con `length` y métodos como `push` o `map`; el asociativo es en realidad un **objeto**: no tiene `length` ni esos métodos y se recorre con `for…in`. b) **Array:** orden garantizado, índices automáticos, ideal para listas del mismo tipo: `let a = ["Eva", "Toni"]; a[0]`. **Asociativo:** cada valor tiene un nombre descriptivo, ideal para fichas o buscar por clave: `let g = { A: "Eva", B: "Juan" }; g["A"]`.

**4.13** a) `valorA` → `"F"` (fila 1, columna 2); `valorB` → `["D", "E", "F"]`, la fila 1 completa, que sigue en su sitio. b) `pop()` actúa sobre el array principal, así que quita **una fila entera** (`["G", "H", "I"]`): la matriz pasa de 3 filas a 2. Para quitar un solo elemento: `matriz[0].pop()`.

**4.14** `notasAlumno.length`: número de **filas** (alumnos). `notasAlumno[i].length`: número de **columnas** de la fila actual (notas de ese alumno). El bucle exterior recorre los alumnos y, para cada uno, el interior recorre sus notas. `notasAlumno[i][j]` accede a la nota `j` del alumno `i`.

**4.15**
```js
let precios = { pala: 90, pelotas: 6, grip: 4 };
for (let producto in precios) {
    console.log(producto + ": " + precios[producto] + " €");
}
```

**4.16** Una colección es una estructura que permite almacenar y manipular **varios valores**. **Array:** lista ordenada con índices, `let n = [10, 20]; n[0]`. **Objeto:** parejas clave-valor que describen algo, `let p = { nombre: "Toni" }; p.nombre`. **Map:** parejas clave-valor con claves de cualquier tipo, `let m = new Map(); m.set("edad", 30); m.get("edad")`. **Set:** valores únicos, `let s = new Set([1, 1, 2]); s.size` → 2.

**4.17** En un objeto las claves solo pueden ser textos (o símbolos); en un `Map`, de cualquier tipo. `Map` tiene `size`, se recorre directamente con `for…of`, mantiene el orden de inserción y es más eficiente si se añaden y borran datos a menudo. El objeto se usa para **representar una entidad** (un socio); el `Map`, para **una colección dinámica** de parejas.

**4.18** `let unicos = [...new Set(lista)];` → `["Ana", "Leo"]`. `new Set(lista)` crea una colección que ignora los repetidos, y el operador spread `...` saca sus valores dentro de un array nuevo.

## Funciones

**4.19** a) Son funciones que **ya vienen incorporadas** en JavaScript (o en el navegador), listas para llamarlas. Son útiles porque ahorran código, están probadas y optimizadas, y funcionan igual en todos los navegadores. b) `parseInt("25px")` → 25, convierte texto en entero. `parseFloat("3.5")` → 3.5, en decimal. `isNaN("hola")` → `true`, indica si **no** es un número. `Number("12")` → 12, convierte el valor completo. `setTimeout(f, 1000)` ejecuta `f` pasado un segundo. (También valen `String`, `alert`, `prompt`, `setInterval`…)

**4.20** a) `100`, `34` y `NaN`. b) `parseInt` lee de izquierda a derecha y se detiene en el primer carácter que no es un dígito. En `"100px"` ya ha leído 100; en `"   34.56"` ignora los espacios y se para en el punto. En `"x100"` el **primer** carácter no es numérico: no puede leer nada y devuelve `NaN`.

**4.21** Se **declara** con `function nombre(parámetros) { … return valor; }`, y se **llama** con `nombre(argumentos)`. Declararla no la ejecuta. El **parámetro** es la variable de la declaración; el **argumento**, el valor que se pasa al llamar: en `function doble(n) { return n * 2; } doble(5);`, `n` es el parámetro y `5`, el argumento.

**4.22** Es una forma más corta de escribir funciones (ES6), sin la palabra `function`: `const potencia = (base, exponente) => base ** exponente;`. Diferencias: no se eleva (hay que declararla antes de usarla), no tiene `this` propio y no se puede usar con `new`.

**4.23** a) `1. Inicio`, `2. Fin`, `3. Mensaje de callback`. b) JavaScript ejecuta **una sola cosa a la vez**. `setTimeout` deja el callback en una cola de espera, que no se atiende hasta que termina todo el código en ejecución. Los 0 ms son el tiempo **mínimo**, no el exacto.

**4.24** `undefined 12 3`. `doble` tiene llaves pero no `return`, así que no devuelve nada. `triple(4)` → 12. `triple()` usa el valor por defecto, `1` → 3.

**4.25**
```js
const resultado = Math.random() < 0.5 ? "Cara" : "Cruz";
console.log(`Resultado: ${resultado}`);
```

## Objetos y clases

**4.26** a) Es una estructura creada por el programador que agrupa **propiedades** (datos) y **métodos** (acciones) de algo real: un socio, un producto, una reserva. Sirve para organizar el código y reutilizarlo. b) **Literal:** `const s = { nombre: "Eva", edad: 24 };`, para un objeto único. **Función constructora:** `function Socio(nombre) { this.nombre = nombre; }` y `const s = new Socio("Eva");`, un molde para crear varios. **Clase:** `class Socio { constructor(nombre) { this.nombre = nombre; } }` y `new Socio("Eva")`, la forma moderna, más clara y con los métodos dentro. En los tres casos se usan con el punto: `s.nombre`.

**4.27** a) `España` y `Hola, mi nombre es Leo.`. En `p2.saludar()`, `this` es `p2`. b) En el `prototype` hay **una sola copia** de la función, compartida por todas las instancias; dentro del constructor se crearía una por objeto, gastando más memoria.

**4.28** `2`, `undefined` y `Norte`. `static` indica que la propiedad pertenece a la **clase** y no a cada objeto: hay una sola copia compartida y se lee con `PistaPadel.totalPistas`. Las instancias no la tienen.

**4.29** `150 €`. El ingreso de 50 se suma y el de −20 se ignora por la validación. `#saldo` es **privada**: solo se usa dentro de la clase. `get` permite **leer** un valor como si fuera una propiedad, y `set`, **asignarlo** controlando si es válido; los dos se usan sin paréntesis.

**4.30**
```js
class Alumno {
    constructor(nombre, nota) {
        this.nombre = nombre;
        this.nota = nota;
    }
    calificacion() {
        return this.nota >= 5 ? "Aprobado" : "Suspendido";
    }
}
const alumno1 = new Alumno("Toni", 6);
console.log(alumno1.nombre + ": " + alumno1.calificacion());   // Toni: Aprobado
```

**4.31** `this` es el objeto que ejecuta el método. Una **clase** es el molde; una **instancia**, un objeto concreto creado con `new`; un **método**, una función que pertenece al objeto.

**4.32** **Modelo:** guarda los datos y hace los cálculos y validaciones; no toca la página. **Vista:** lee y muestra; no calcula. **Controlador:** recibe las acciones, pide los datos al modelo y se los pasa a la vista. Los recibe en el constructor para poder **cambiar una pieza sin tocar las demás**.
