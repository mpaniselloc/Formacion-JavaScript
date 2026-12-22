# Más preguntas · RA4 · Arrays, funciones y objetos definidos por el programador

Preguntas nuevas para seguir practicando este RA. Continúan la numeración de las [preguntas del RA4](../../preguntas/NF2/RA4_preguntas.md) y las hay de todos los tipos: test, verdadero o falso, rellenar huecos, teoría, «¿qué muestra?», completar, buscar el error y escribir el código. Las **soluciones están al final**.

---

## Test

**4.33** Elige la respuesta correcta.
1. ¿Qué devuelve `[10, 20, 30].length`?
   a) `2` · b) `3` · c) `30` · d) `undefined`
2. ¿Qué método añade un elemento **al principio** de un array?
   a) `push` · b) `pop` · c) `unshift` · d) `shift`
3. ¿Qué devuelve `pop()`?
   a) El array nuevo · b) La nueva longitud · c) **El elemento quitado** · d) `undefined`
4. ¿Qué método devuelve un **array nuevo** con los elementos que cumplen una condición?
   a) `map` · b) `filter` · c) `find` · d) `forEach`
5. ¿Qué devuelve `find` si ningún elemento cumple la condición?
   a) `-1` · b) `null` · c) `undefined` · d) `[]`
6. ¿Qué devuelve `forEach`?
   a) Un array nuevo · b) `undefined` · c) El primer elemento · d) La longitud
7. ¿Qué devuelve `[1, 2, 3].includes(2)`?
   a) `1` · b) `true` · c) `2` · d) `[2]`
8. ¿Cómo se accede a la nota de Eva en `const notas = { Eva: 8 }` si la clave está en la variable `nombre`?
   a) `notas.nombre` · b) `notas[nombre]` · c) `notas."nombre"` · d) `notas(nombre)`
9. ¿Qué colección **no admite valores repetidos**?
   a) Array · b) Map · c) **Set** · d) Object
10. ¿Qué palabra crea un objeto a partir de una clase?
    a) `class` · b) `this` · c) `new` · d) `create`
11. ¿Cómo se llama el método que se ejecuta al crear el objeto?
    a) `init` · b) `constructor` · c) `start` · d) `create`
12. ¿Qué palabra se usa para que una clase **herede** de otra?
    a) `inherits` · b) `implements` · c) `extends` · d) `super`
13. ¿Qué devuelve `typeof []`?
    a) `"array"` · b) `"object"` · c) `"list"` · d) `"undefined"`
14. ¿Qué método comprueba si algo es un array?
    a) `typeof x === "array"` · b) `Array.isArray(x)` · c) `x.isArray()` · d) `x instanceof Object`

## Verdadero o falso

**4.34** Indica si es verdadero (V) o falso (F) y corrige las falsas.
1. Un array puede guardar valores de distintos tipos.
2. `map` modifica el array original.
3. `sort()` sin función ordena los números de menor a mayor correctamente.
4. `const lista = []; lista.push(1);` da error porque `lista` es constante.
5. `slice` no modifica el array original y `splice` sí.
6. `indexOf` devuelve `-1` si no encuentra el elemento.
7. Dos arrays con los mismos valores son iguales con `===`.
8. Una función puede devolver otra función.
9. Una función flecha con una sola expresión puede omitir `return` y las llaves.
10. Las propiedades privadas `#` se pueden leer desde fuera de la clase.
11. Un método `static` se llama desde la clase, no desde un objeto.
12. En una clase hija hay que llamar a `super()` antes de usar `this` en el constructor.

## Teoría

**4.35** Haz una tabla con los métodos que **modifican** el array original y los que **no** lo modifican.

**4.36** Explica qué es una **función callback** y pon un ejemplo con `filter`.

**4.37** Explica la **desestructuración** de arrays y de objetos con un ejemplo de cada una.

**4.38** ¿Qué hace el **operador de propagación** (`...`) con arrays y objetos? ¿Y los **parámetros rest**?

**4.39** Explica la diferencia entre copiar un array **por referencia** y hacer una **copia**. Pon un ejemplo en el que cambiar la copia cambie el original.

**4.40** ¿Qué es la **herencia**? Explica `extends`, `super` y la sobrescritura de métodos con un ejemplo.

**4.41** ¿Qué es el **encapsulamiento**? ¿Cómo se consigue en las clases de JavaScript?

**4.42** Explica qué es un **array bidimensional**, cómo se crea y cómo se recorre. Pon como ejemplo un tablero de 3 × 3.

**4.43** ¿Qué es un **objeto literal**? ¿Cómo se añade, se modifica y se borra una propiedad? ¿Cómo se recorren sus claves y valores?

**4.44** Explica los métodos `some`, `every`, `findIndex` y `reduce` con un ejemplo de cada uno.

**4.45** ¿Qué es una **función anónima**? ¿Y una función de **orden superior**?

## ¿Qué muestra?

**4.46** ¿Qué muestra cada línea?
```js
const pistas = ["Central", "Norte", "Sur"];
pistas.push("Este");
console.log(pistas.length);
console.log(pistas.shift());
pistas.unshift("Oeste");
console.log(pistas);
console.log(pistas.indexOf("Sur"));
console.log(pistas.join(" - "));
```

**4.47** ¿Qué muestra?
```js
const precios = [12, 8, 25, 4, 15];
console.log(precios.filter(p => p > 10));
console.log(precios.map(p => p * 2));
console.log(precios.find(p => p > 10));
console.log(precios.findIndex(p => p > 100));
console.log(precios.some(p => p < 5));
console.log(precios.every(p => p < 30));
console.log(precios.reduce((acc, p) => acc + p, 0));
```

**4.48** ¿Qué muestra? Explica por qué.
```js
const a = [1, 2, 3];
const b = a;
const c = [...a];
b.push(4);
console.log(a);
console.log(c);
console.log(a === b, a === c);
```

**4.49** ¿Qué muestra?
```js
const numeros = [40, 100, 1, 5, 25];
console.log([...numeros].sort());
console.log([...numeros].sort((x, y) => x - y));
console.log([...numeros].sort((x, y) => y - x));
```

**4.50** ¿Qué muestra?
```js
const letras = ["a", "b", "c", "d", "e"];
console.log(letras.slice(1, 3));
console.log(letras.slice(-2));
const quitadas = letras.splice(1, 2, "X");
console.log(quitadas);
console.log(letras);
```

**4.51** ¿Qué muestra?
```js
const [primero, , tercero = "nadie", ...resto] = ["Ana", "Leo", "Eva", "Toni", "Mar"];
console.log(primero, tercero, resto);
const { nombre, nivel: n, club = "Delta" } = { nombre: "Eva", nivel: 3 };
console.log(nombre, n, club);
```

**4.52** ¿Qué muestra?
```js
function sumarTodo(...numeros) {
    return numeros.reduce((a, b) => a + b, 0);
}
console.log(sumarTodo(1, 2, 3));
console.log(sumarTodo());
console.log(Math.max(...[4, 9, 2]));
```

**4.53** ¿Qué muestra?
```js
const tablero = [
    ["X", "O", "X"],
    ["O", "X", "O"],
    ["", "", "X"]
];
console.log(tablero[1][2]);
console.log(tablero[2].length);
console.log(tablero.map(fila => fila.join("|")).join("\n"));
```

**4.54** ¿Qué muestra?
```js
const socio = { nombre: "Leo", edad: 30 };
socio.nivel = 2;
socio.edad++;
delete socio.nombre;
console.log(socio);
console.log(Object.keys(socio));
console.log("nombre" in socio);
for (const [clave, valor] of Object.entries(socio)) console.log(clave, valor);
```

**4.55** ¿Qué muestra?
```js
const m = new Map();
m.set("Ana", 3).set("Leo", 5).set("Ana", 4);
console.log(m.size, m.get("Ana"), m.has("Eva"));
const s = new Set([3, 1, 3, 2, 1]);
s.add(5);
console.log(s.size, [...s]);
```

**4.56** ¿Qué muestra?
```js
function crearContador() {
    let cuenta = 0;
    return () => ++cuenta;
}
const c1 = crearContador();
const c2 = crearContador();
c1(); c1();
console.log(c1(), c2());
```

**4.57** ¿Qué muestra?
```js
class Pista {
    static total = 0;
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
        Pista.total++;
    }
    descripcion() {
        return `${this.nombre} (${this.precio} €)`;
    }
}
class PistaCubierta extends Pista {
    constructor(nombre, precio) {
        super(nombre, precio + 4);
    }
    descripcion() {
        return super.descripcion() + " · cubierta";
    }
}
const p1 = new Pista("Norte", 10);
const p2 = new PistaCubierta("Central", 10);
console.log(p1.descripcion());
console.log(p2.descripcion());
console.log(Pista.total, p2 instanceof Pista);
```

**4.58** ¿Qué muestra?
```js
class Cuenta {
    #saldo = 0;
    ingresar(x) { if (x > 0) this.#saldo += x; return this; }
    get saldo() { return this.#saldo + " €"; }
}
const c = new Cuenta();
c.ingresar(50).ingresar(-10).ingresar(25);
console.log(c.saldo);
console.log(c.saldo.length);
```

## Completa

**4.59** Completa para obtener un array con los nombres en mayúsculas de los socios mayores de edad.
```js
const socios = [{ nombre: "ana", edad: 17 }, { nombre: "toni", edad: 35 }, { nombre: "eva", edad: 24 }];
const nombres = socios.______(s => s.edad >= 18).______(s => s.nombre.______());
// ["TONI", "EVA"]
```

**4.60** Completa la clase.
```js
class Producto {
    ______(nombre, precio) {
        ______.nombre = nombre;
        ______.precio = precio;
    }
    precioConIva() {
        return ______.precio * 1.21;
    }
}
const pala = ______ Producto("Pala", 100);
```

**4.61** Completa para contar cuántas veces aparece cada palabra.
```js
const palabras = ["pádel", "tenis", "pádel", "golf", "pádel"];
const cuenta = {};
for (const p of palabras) {
    cuenta[p] = (______ || 0) + 1;
}
console.log(cuenta);   // { pádel: 3, tenis: 1, golf: 1 }
```

## Busca el error

**4.62** Se quiere el total de los precios, pero sale `"0128254"`. ¿Por qué?
```js
const precios = ["12", "8", "25", "4"];
const total = precios.reduce((acc, p) => acc + p, 0);
```

**4.63** El array `dobles` sale lleno de `undefined`. ¿Por qué?
```js
const dobles = [1, 2, 3].map(n => { n * 2 });
```

**4.64** Corrige los errores de la clase.
```js
class Socio {
    constructor(nombre) {
        nombre = this.nombre;
    }
    saludar() {
        return "Hola, " + nombre;
    }
}
const s = Socio("Eva");
```

**4.65** La clase hija da *"Must call super constructor before accessing this"*. Corrígela.
```js
class Persona {
    constructor(nombre) { this.nombre = nombre; }
}
class Monitor extends Persona {
    constructor(nombre, deporte) {
        this.deporte = deporte;
        super(nombre);
    }
}
```

## Escribe el código

**4.66** Escribe una función `estadisticas(notas)` que devuelva un objeto con la media (con un decimal), la nota máxima, la mínima y cuántos aprobados hay.

**4.67** Escribe una función `agruparPorNivel(socios)` que reciba `[{ nombre: "Ana", nivel: 2 }, { nombre: "Leo", nivel: 3 }, { nombre: "Eva", nivel: 2 }]` y devuelva `{ 2: ["Ana", "Eva"], 3: ["Leo"] }`.

**4.68** Escribe la clase `Carrito` con un array de productos (`{ nombre, precio, cantidad }`) y los métodos `añadir(producto)`, `quitar(nombre)`, `total()` y `vaciar()`.

**4.69** Escribe la clase `Reserva` con pista, fecha y horas, y una clase `ReservaSocio` que herede de ella y aplique un 20 % de descuento al método `precio()` (12 € la hora).

**4.70** Escribe una función que reciba un array bidimensional de números y devuelva la suma de cada fila en un array: `[[1, 2], [3, 4, 5]]` → `[3, 12]`.

**4.71** Escribe una función `invertir(texto)` que dé la vuelta a un texto usando métodos de array, y otra `esPalindromo(texto)` que diga si se lee igual al revés (sin espacios ni mayúsculas).


## Rellena los huecos

**4.72** `push` añade al ______ y `unshift` al ______; `pop` quita el ______ elemento y `shift` el ______.

**4.73** `map` devuelve un array con la ______ longitud que el original; `filter` puede devolver uno más ______.

**4.74** Para ordenar números de mayor a menor se escribe `sort((a, b) => ______)`.

**4.75** En una clase, el método ______ se ejecuta al crear el objeto con ______.

**4.76** Las propiedades privadas de una clase se escriben con ______ delante del nombre.

**4.77** Un `Set` no admite valores ______ y un `Map` guarda pares ______-______.

**4.78** `reduce` recibe una función con dos parámetros principales, el ______ y el elemento ______, y un valor ______.

## Más «¿qué muestra?»

**4.79** ¿Qué muestra?
```js
const a = [3, 1, 2];
const b = a.sort();
b.push(9);
console.log(a, a === b);
```

**4.80** ¿Qué muestra?
```js
console.log([1, [2, [3, [4]]]].flat());
console.log([1, [2, [3]]].flat(Infinity));
```

**4.81** ¿Qué muestra?
```js
const nums = [5, 10, 15];
nums.forEach((n, i, arr) => arr[i] = n / 5);
console.log(nums, nums.indexOf(2), nums.lastIndexOf(9));
```

**4.82** ¿Qué muestra?
```js
console.log(Array.from("hola"));
console.log(Array.from({ length: 3 }, (_, i) => i * 2));
console.log(new Array(3).fill(0));
```

**4.83** ¿Qué muestra?
```js
const socios = [{ n: "Ana", p: 30 }, { n: "Leo", p: 50 }, { n: "Eva", p: 40 }];
const ranking = [...socios].sort((a, b) => b.p - a.p).map(s => s.n);
console.log(ranking, socios[0].n);
```

**4.84** ¿Qué muestra? Explica por qué.
```js
const o1 = { a: 1, b: { c: 2 } };
const o2 = { ...o1 };
o2.a = 10;
o2.b.c = 20;
console.log(o1.a, o1.b.c);
```

**4.85** ¿Qué muestra?
```js
const multiplicar = a => b => a * b;
const doble = multiplicar(2);
console.log(doble(7), multiplicar(3)(4));
```

**4.86** ¿Qué muestra?
```js
class Contador {
    static instancias = 0;
    #valor;
    constructor(inicio = 0) { this.#valor = inicio; Contador.instancias++; }
    sumar() { this.#valor++; return this; }
    get valor() { return this.#valor; }
}
const c = new Contador(5).sumar().sumar();
new Contador();
console.log(c.valor, Contador.instancias, c.instancias);
```

**4.87** ¿Qué muestra? ¿Qué vale `this` en cada llamada?
```js
const persona = { nombre: "Eva", saludar() { return "Hola, " + this.nombre; } };
const otra = { nombre: "Leo", saludar: persona.saludar };
console.log(persona.saludar(), otra.saludar());
```

## Más para completar

**4.88** Completa para obtener la media de las notas.
```js
const media = notas.______((a, n) => a + n, ______) / notas.______;
```

**4.89** Completa la clase hija.
```js
class Socio extends Persona {
    constructor(nombre, numero) {
        ______(nombre);
        this.numero = numero;
    }
    presentarse() {
        return ______.presentarse() + " · socio nº " + this.numero;
    }
}
```

**4.90** Completa para recorrer el `Map` `precios` y mostrar *"pala: 90 €"*…
```js
for (const [______, ______] of precios) {
    console.log(`${producto}: ${precio} €`);
}
```

## Más errores

**4.91** Sale *"Cannot read properties of undefined (reading 'toUpperCase')"*. ¿Por qué?
```js
const lista = ["a", "b", "c"];
for (let i = 0; i <= lista.length; i++) console.log(lista[i].toUpperCase());
```

**4.92** Sale `undefined`. ¿Por qué? ¿Qué método habría que usar?
```js
const encontrado = socios.filter(s => s.id === 3);
console.log(encontrado.nombre);
```

## Más código

**4.93** Escribe una función `paginar(array, pagina, tamaño)` que devuelva los elementos de esa página (la primera es la 1): `paginar([1,2,3,4,5], 2, 2)` → `[3, 4]`.

**4.94** Escribe la clase `Biblioteca` con un array de libros (`{ titulo, autor, prestado }`) y los métodos `añadir(titulo, autor)`, `prestar(titulo)`, `devolver(titulo)` y `disponibles()`.

---

# ✅ Soluciones

**4.33** 1-b · 2-c · 3-c · 4-b · 5-c · 6-b · 7-b · 8-b · 9-c · 10-c · 11-b · 12-c · 13-b · 14-b.

**4.34**
1. **V.**
2. **F.** Devuelve un array **nuevo**; el original no cambia.
3. **F.** Los convierte en texto y los ordena alfabéticamente (`[10, 9]` → `[10, 9]`). Hay que pasar `(a, b) => a - b`.
4. **F.** `const` impide **reasignar** la variable, no cambiar el contenido del array.
5. **V.**
6. **V.**
7. **F.** `===` compara si son el **mismo** array (la misma referencia), no su contenido.
8. **V.**
9. **V.**
10. **F.** Solo se pueden usar dentro de la clase; desde fuera da error.
11. **V.**
12. **V.**

**4.35**

| Modifican el original | No lo modifican (devuelven algo nuevo) |
|---|---|
| `push`, `pop`, `shift`, `unshift` | `map`, `filter`, `slice`, `concat` |
| `splice`, `sort`, `reverse` | `find`, `findIndex`, `indexOf`, `includes` |
| `fill` | `join`, `reduce`, `some`, `every` |

**4.36** Es una función que se pasa como argumento a otra para que esta la llame cuando lo necesite. `const aprobados = notas.filter(function (n) { return n >= 5; });` → `filter` llama a la función con cada nota y se queda con las que devuelven `true`.

**4.37** Es sacar valores de un array o de un objeto y guardarlos en variables en una sola línea. Array (por **posición**): `const [a, b] = [10, 20];` → `a = 10`, `b = 20`. Objeto (por **nombre** de la propiedad): `const { nombre, edad } = socio;`.

**4.38** La **propagación** "desparrama" los elementos: `[...a, ...b]` une arrays, `[...a]` copia un array, `{ ...obj, nivel: 3 }` copia un objeto cambiando una propiedad, `Math.max(...nums)` pasa los elementos como argumentos. Los **parámetros rest** hacen lo contrario: juntan en un array los argumentos que sobran (`function f(primero, ...resto)`).

**4.39** `const b = a` **no copia**: las dos variables apuntan al mismo array, así que `b.push(4)` también cambia `a`. Una copia crea un array nuevo: `const c = [...a]` o `a.slice()`; cambiar `c` no afecta a `a`.

**4.40** Es crear una clase a partir de otra para **reutilizar** sus propiedades y métodos y añadir o cambiar lo que haga falta. `extends` indica de qué clase hereda; `super(…)` llama al constructor de la clase padre y `super.metodo()`, a un método del padre. Sobrescribir es volver a definir un método en la hija:
```js
class Animal { hablar() { return "…"; } }
class Perro extends Animal { hablar() { return "Guau"; } }
```

**4.41** Es **ocultar** los datos internos de un objeto y permitir cambiarlos solo a través de sus métodos, para que no se puedan poner valores incorrectos. En JavaScript se consigue con propiedades **privadas** `#saldo` y métodos públicos, *getters* y *setters* que las controlan.

**4.42** Es un array cuyos elementos son también arrays (filas y columnas). Se accede con dos índices `tabla[fila][columna]` y se recorre con dos bucles anidados:
```js
const tablero = [["", "", ""], ["", "", ""], ["", "", ""]];
for (let f = 0; f < tablero.length; f++) {
    for (let c = 0; c < tablero[f].length; c++) {
        console.log(f, c, tablero[f][c]);
    }
}
```

**4.43** Es un objeto escrito directamente con llaves: `const socio = { nombre: "Eva", nivel: 3 };`. Añadir o modificar: `socio.club = "Delta"` o `socio["nivel"] = 4`. Borrar: `delete socio.club`. Recorrer: `for (const clave in socio)`, `Object.keys(socio)`, `Object.values(socio)` y `Object.entries(socio)` (pares `[clave, valor]`).

**4.44** `some` → ¿alguno cumple? (`[3, 8].some(n => n > 5)` → `true`). `every` → ¿todos cumplen? (`[3, 8].every(n => n > 5)` → `false`). `findIndex` → posición del primero que cumple o `-1` (`[3, 8].findIndex(n => n > 5)` → `1`). `reduce` → reduce el array a un solo valor con un acumulador (`[3, 8].reduce((a, n) => a + n, 0)` → `11`).

**4.45** Una función **anónima** no tiene nombre; se usa sobre todo como callback: `setTimeout(function () { … }, 1000)`. Una función de **orden superior** recibe otras funciones como argumento o devuelve una función: `map`, `filter`, `addEventListener` o una función que devuelve un contador.

**4.46** `4` · `"Central"` · `["Oeste", "Norte", "Sur", "Este"]` · `2` · `"Oeste - Norte - Sur - Este"`.

**4.47** `[12, 25, 15]` · `[24, 16, 50, 8, 30]` · `12` · `-1` · `true` · `true` · `64`.

**4.48** `[1, 2, 3, 4]` · `[1, 2, 3]` · `true false`. `b` es el mismo array que `a`; `c` es una copia.

**4.49** `[1, 100, 25, 40, 5]` (orden de texto) · `[1, 5, 25, 40, 100]` · `[100, 40, 25, 5, 1]`.

**4.50** `["b", "c"]` · `["d", "e"]` · `["b", "c"]` · `["a", "X", "d", "e"]`.

**4.51** `Ana Eva ["Toni", "Mar"]` (el valor por defecto solo se usa si falta) · `Eva 3 Delta`.

**4.52** `6` · `0` · `9`.

**4.53** `"O"` · `3` ·
```
X|O|X
O|X|O
||X
```

**4.54** `{ edad: 31, nivel: 2 }` · `["edad", "nivel"]` · `false` · `edad 31` y `nivel 2`.

**4.55** `2 4 false` (la segunda vez que se guarda "Ana" sobrescribe el valor) · `4 [3, 1, 2, 5]`.

**4.56** `3 1`. Cada llamada a `crearContador` crea su propia variable `cuenta`, que la función flecha recuerda (es un *closure*).

**4.57** `Norte (10 €)` · `Central (14 €) · cubierta` · `2 true`.

**4.58** `75 €` (el ingreso negativo no se suma) · `4`.

**4.59** `filter`, `map` y `toUpperCase`.

**4.60** `constructor`, `this` (tres veces) y `new`.

**4.61** `cuenta[p]`.

**4.62** Los precios son **textos**: `0 + "12"` → `"012"`, y se van concatenando. Hay que convertirlos: `acc + Number(p)`.

**4.63** Con llaves, la flecha necesita `return`; sin él devuelve `undefined`. Solución: `n => n * 2` o `n => { return n * 2; }`.

**4.64** 1) La asignación está al revés: `this.nombre = nombre;`. 2) En el método falta `this`: `"Hola, " + this.nombre`. 3) Falta `new`: `new Socio("Eva")`.

**4.65** `super(nombre)` tiene que ir **antes** de usar `this`: primero `super(nombre);` y después `this.deporte = deporte;`.

**4.66**
```js
function estadisticas(notas) {
    const media = notas.reduce((a, n) => a + n, 0) / notas.length;
    return {
        media: Number(media.toFixed(1)),
        maxima: Math.max(...notas),
        minima: Math.min(...notas),
        aprobados: notas.filter(n => n >= 5).length
    };
}
console.log(estadisticas([4, 7, 9, 5]));   // { media: 6.3, maxima: 9, minima: 4, aprobados: 3 }
```

**4.67**
```js
function agruparPorNivel(socios) {
    const grupos = {};
    for (const s of socios) {
        if (!grupos[s.nivel]) grupos[s.nivel] = [];
        grupos[s.nivel].push(s.nombre);
    }
    return grupos;
}
```

**4.68**
```js
class Carrito {
    constructor() { this.productos = []; }
    añadir(producto) { this.productos.push(producto); }
    quitar(nombre) { this.productos = this.productos.filter(p => p.nombre !== nombre); }
    total() { return this.productos.reduce((t, p) => t + p.precio * p.cantidad, 0); }
    vaciar() { this.productos = []; }
}
const carrito = new Carrito();
carrito.añadir({ nombre: "Pelotas", precio: 6, cantidad: 2 });
carrito.añadir({ nombre: "Grip", precio: 3, cantidad: 1 });
console.log(carrito.total());   // 15
```

**4.69**
```js
class Reserva {
    constructor(pista, fecha, horas) {
        this.pista = pista;
        this.fecha = fecha;
        this.horas = horas;
    }
    precio() { return this.horas * 12; }
}
class ReservaSocio extends Reserva {
    precio() { return super.precio() * 0.8; }
}
console.log(new ReservaSocio("Central", "2026-12-28", 5).precio());   // 48
```

**4.70**
```js
function sumarFilas(tabla) {
    return tabla.map(fila => fila.reduce((a, n) => a + n, 0));
}
console.log(sumarFilas([[1, 2], [3, 4, 5]]));   // [3, 12]
```

**4.71**
```js
function invertir(texto) {
    return texto.split("").reverse().join("");
}
function esPalindromo(texto) {
    const limpio = texto.toLowerCase().replaceAll(" ", "");
    return limpio === invertir(limpio);
}
console.log(invertir("pádel"));                      // "ledáp"
console.log(esPalindromo("Anita lava la tina"));     // true
```

**4.72** final · principio · último · primero.

**4.73** misma · corto.

**4.74** `b - a`.

**4.75** `constructor` · `new`.

**4.76** `#`.

**4.77** repetidos · clave-valor.

**4.78** acumulador · actual · inicial.

**4.79** `[1, 2, 3, 9] true`. `sort` ordena el **mismo** array y lo devuelve: `a` y `b` son el mismo.

**4.80** `[1, 2, [3, [4]]]` (un solo nivel) · `[1, 2, 3]`.

**4.81** `[1, 2, 3] 1 -1`.

**4.82** `["h", "o", "l", "a"]` · `[0, 2, 4]` · `[0, 0, 0]`.

**4.83** `["Leo", "Eva", "Ana"] Ana` (se ordena la copia, no el original).

**4.84** `1 20`. La propagación hace una copia **superficial**: `a` se copia, pero `b` es el mismo objeto en los dos.

**4.85** `14 12`.

**4.86** `7 2 undefined` (`instancias` es de la clase, no de cada objeto).

**4.87** `Hola, Eva` y `Hola, Leo`. `this` es el objeto **que llama** al método: `persona` en la primera y `otra` en la segunda.

**4.88** `reduce` · `0` · `length`.

**4.89** `super` · `super`.

**4.90** `producto` · `precio`.

**4.91** Con `<=`, la última vuelta usa `lista[3]`, que no existe (`undefined`). Debe ser `i < lista.length`.

**4.92** `filter` devuelve un **array** (aunque tenga un solo elemento), y un array no tiene `nombre`. Hay que usar `find`, que devuelve el elemento.

**4.93**
```js
function paginar(array, pagina, tamaño) {
    const inicio = (pagina - 1) * tamaño;
    return array.slice(inicio, inicio + tamaño);
}
console.log(paginar([1, 2, 3, 4, 5], 2, 2));   // [3, 4]
```

**4.94**
```js
class Biblioteca {
    constructor() { this.libros = []; }
    añadir(titulo, autor) { this.libros.push({ titulo, autor, prestado: false }); }
    #buscar(titulo) { return this.libros.find(l => l.titulo === titulo); }
    prestar(titulo) {
        const libro = this.#buscar(titulo);
        if (!libro || libro.prestado) return false;
        libro.prestado = true;
        return true;
    }
    devolver(titulo) {
        const libro = this.#buscar(titulo);
        if (libro) libro.prestado = false;
    }
    disponibles() { return this.libros.filter(l => !l.prestado); }
}
```
