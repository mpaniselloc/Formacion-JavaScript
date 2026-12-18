# Repaso · NF1 (RA1, RA2 y RA3)

Preguntas de **teoría** y de **código** para comprobar que dominas cada RA del módulo, con las **soluciones al final**.

**Cómo usarlo:** contesta en papel y sin mirar, y después corrige con las **soluciones del final**. Las preguntas de código puedes comprobarlas en [`../scripts/NF1_scripts.html`](../scripts/NF1_scripts.html) (F12 → Consola).

---

## RA1 · Arquitectura, lenguajes de script y herramientas

**1.1** Responde a las siguientes cuestiones sobre la arquitectura cliente/servidor:
a) ¿Cuál es el esquema principal de funcionamiento de un sistema cliente/servidor? Haz un pequeño gráfico.
b) Nombra y explica los pasos de su funcionamiento.

**1.2** Responde a las siguientes cuestiones:
a) Explica qué es un lenguaje de script.
b) Cita y explica cuatro características de los lenguajes tipo script.

**1.3** Explica las características del lenguaje JavaScript creando una tabla de sus ventajas y desventajas.

**1.4** Responde a las siguientes cuestiones:
a) Explica la diferencia entre un framework y una biblioteca (library).
b) Cita tres frameworks y tres bibliotecas del entorno cliente e indica una ventaja y un inconveniente de cada uno.

**1.5** Explica los conceptos Frontend, Backend y Full stack. Cita las tecnologías más significativas de cada uno.

**1.6** Cita, explica y pon un ejemplo de las diferentes maneras de integrar scripts de JavaScript en HTML. ¿Cuál es la recomendada y por qué?

**1.7** ¿Qué herramientas o entornos de desarrollo (IDE/editores) se utilizan para programar en el entorno cliente? Indica tres y explica tres características que los hagan singulares.

**1.8** Responde a las siguientes cuestiones:
a) ¿Qué lenguajes y tecnologías se utilizan en el entorno cliente? Explica la función de cada uno.
b) ¿Por qué una validación hecha con JavaScript debe repetirse en el servidor?

**1.9** Completa el siguiente HTML para que cargue el archivo `js/app.js` **después** de que se haya leído todo el documento, sin mover la etiqueta del `<head>`. Explica qué hace la palabra que has añadido.
```html
<head>
    <script src="js/app.js" ______></script>
</head>
```

---

## RA2 · Variables, tipos, ámbito, operadores, condicionales y bucles

**2.1** Responde a las siguientes cuestiones relacionadas con los bucles:
a) Explica qué es un bucle en programación y para qué se utiliza.
b) Cita y explica los tipos de bucles de JavaScript (`for`, `while`, `do…while`, `for…of` y `for…in`), indicando cuándo es más adecuado utilizar cada uno.

**2.2** Responde a las siguientes cuestiones relacionadas con el ámbito de las variables:
a) Explica qué se entiende por ámbito (scope) de una variable y por qué es importante.
b) Cita y explica los tipos de ámbito (global, de función y de bloque), indicando cómo afectan `var`, `let` y `const`.

**2.3**
a) ¿Cuál es el valor final de la variable `resultado` y por qué?
```js
let resultado = "";
let a = false;
let b = true;
if (a || (b && !a)) {
    resultado = "Verdadero";
} else {
    resultado = "Falso";
}
console.log(resultado);
```
b) Realiza la tabla de verdad de la expresión lógica.

**2.4**
a) ¿Cuál es el valor final de la variable `total` y por qué?
```js
let total = 0;
let limite = 3;
for (let i = 1; i <= limite; i++) {
    if (i % 2 !== 0) {
        total += i;
    }
}
console.log(total);
```
b) Explica cada línea del script.

**2.5**
a) ¿Cuál es el valor final de la variable `mensaje` y por qué?
```js
let dia = "martes";
let mensaje = "";
switch (dia) {
    case "lunes":
        mensaje = "Inicio de semana";
        break;
    case "martes":
    case "miercoles":
        mensaje = "Mediados de semana";
    case "jueves":
        mensaje = "Casi fin de semana";
        break;
    default:
        mensaje = "Fin de semana";
}
console.log(mensaje);
```
b) Explica qué pasaría si la variable `dia` fuera cambiando a cada uno de los días de la semana.

**2.6**
a) ¿Cuál es el valor final de la variable `suma` y por qué?
```js
let contador = 0;
let suma = 0;
do {
    suma += contador;
    contador++;
} while (contador <= 3);
console.log(suma);
```
b) Explica cada línea del script.

**2.7**
a) ¿Qué valores se imprimen en la consola para `globalVar` y `bloqueVar` fuera del bloque `if`, y por qué?
```js
var globalVar = "A";
let bloqueVar = "B";
if (true) {
    var globalVar = "C";
    let bloqueVar = "D";
    console.log("Dentro del bloque - bloqueVar:", bloqueVar);
}
console.log("Fuera del bloque - globalVar:", globalVar);
console.log("Fuera del bloque - bloqueVar:", bloqueVar);
```
b) Explica cada línea del script.

**2.8** ¿Cuáles son los resultados exactos que se imprimen en las líneas 1, 3 y 4, y cómo explica el hoisting estos resultados? ¿Qué es el hoisting?
```js
// Línea 1
console.log("Resultado 1:", numero);
// Línea 2
var numero = 10;
// Línea 3
console.log("Resultado 2:", numero);
// Línea 4
funcionDeclarada();
// Línea 5
function funcionDeclarada() {
    console.log("Resultado 3: Función declarada ejecutada");
}
// Línea 6
var funcionExpresion = function() {
    console.log("Resultado 4: Función expresión ejecutada");
};
// Línea 7
// funcionExpresion();
```

**2.9** ¿Qué son `var`, `let` y `const`? Enuncia sus características y sus diferencias más significativas. Escribe un script de ejemplo de cada una.

**2.10** Cita y explica las estructuras condicionales de JavaScript. Escribe un script de ejemplo de cada una.

**2.11** Responde a las siguientes cuestiones:
a) Cita los tipos de datos de JavaScript con un ejemplo de cada uno.
b) ¿Qué muestra cada línea y por qué?
```js
console.log(typeof "15");
console.log(typeof 15.5);
console.log(typeof [1, 2]);
console.log(typeof null);
console.log("15" + 5);
console.log("15" - 5);
console.log(parseInt("15.9 kg"));
console.log(Number("15.9 kg"));
```

**2.12** Explica la diferencia entre `for…in` y `for…of`. ¿En qué casos se debe utilizar cada uno? Escribe un ejemplo de cada uno.

**2.13**
a) ¿Qué se muestra en la consola?
```js
let texto = "";
for (let i = 10; i > 0; i -= 3) {
    if (i === 4) continue;
    texto += i + " ";
}
console.log(texto);
```
b) ¿Qué pasaría si cambiáramos `let i` por `var i` y añadiéramos `console.log(i)` después del bucle?

**2.14** Completa la línea que falta para que el bucle muestre el número de partidos que se pueden pagar con el saldo y explica qué pasaría si se olvidara esa línea.
```js
let saldo = 50;
let partidos = 0;
while (saldo >= 12) {
    // Línea que falta
    partidos++;
}
console.log(partidos, saldo);
```

**2.15** Escribe un script que pida una nota con `prompt` y muestre *Suspenso* (0-4,99), *Aprobado* (5-6,99), *Notable* (7-8,99) o *Sobresaliente* (9-10). Si la nota no es válida debe mostrar *"Nota incorrecta"*.

**2.16** ¿Cuál es el valor final de `x`, `y` y `z`?
```js
let x = 5;
let y = x++;
let z = ++x + y;
x += 2;
```

**2.17** Explica la diferencia entre los operadores `==` y `===` y pon dos ejemplos en los que den resultados distintos.

**2.18** ¿Qué es el patrón MVC? Explica sus ventajas y su funcionamiento.

**2.19**
a) ¿Qué se muestra en la consola? Explica cada línea.
```js
function calcularPrecio(precio, socio) {
    if (socio) {
        return precio * 0.8;
    }
    return precio;
    console.log("Fin");
}
const conIVA = p => p * 1.21;
console.log(calcularPrecio(10, true));
console.log(calcularPrecio(10, false));
console.log(conIVA(calcularPrecio(100, true)));
```
b) ¿Se llega a ejecutar `console.log("Fin")`? ¿Por qué?

**2.20** Una aplicación tiene `modelo.js`, `vista.js` y `controlador.js`. ¿En qué orden deben cargarse con `<script>` y por qué? ¿Qué error aparecería si el controlador se cargara el primero y ejecutara código nada más cargar?

---

## RA3 · Objetos predefinidos y sesiones

**3.1** Responde a las siguientes cuestiones relacionadas con la gestión de sesiones:
a) Explica qué es una sesión en el contexto del desarrollo web y para qué se utiliza.
b) Cita las diferentes maneras de almacenar información temporal y explica las diferencias entre ellas en cuanto a su duración.

**3.2** Responde a las siguientes cuestiones relacionadas con los objetos predefinidos:
a) Explica qué son los objetos predefinidos (o nativos) y por qué resultan útiles en el desarrollo web.
b) Cita y explica la finalidad de algunos de los principales (`Math`, `Date`, `String`, `Array` o `JSON`), indicando para qué se utiliza cada uno y dando un ejemplo de uso.

**3.3** Explica la diferencia entre objetos predefinidos **nativos** y objetos predefinidos **asociados al navegador**. Cita tres de cada tipo con un ejemplo de uso.

**3.4**
a) ¿Qué valores puede mostrar el siguiente script? Explica cada parte de la expresión.
```js
let n = Math.floor(Math.random() * 6) + 1;
console.log(n);
```
b) Modifícalo para que muestre un número entero aleatorio entre 10 y 20 (ambos incluidos).

**3.5** Si hoy es **domingo 20 de diciembre de 2026**, ¿qué muestra cada línea? Explica las dos "trampas" del objeto `Date`.
```js
let hoy = new Date(2026, 11, 20);
console.log(hoy.getDate());
console.log(hoy.getMonth());
console.log(hoy.getDay());
console.log(hoy.getFullYear());
```

**3.6** Tenemos tres páginas. ¿Qué se muestra en `pagina3.html`? Explica cada línea.
```js
// pagina1.html
sessionStorage.setItem("Nombre", "Toni");
localStorage.setItem("Club", "Delta");

// pagina2.html
document.getElementById("msg").innerHTML = sessionStorage.getItem("Nombre");
sessionStorage.removeItem("Nombre");

// pagina3.html
console.log(sessionStorage.getItem("Nombre"));
console.log(localStorage.getItem("Club"));
console.log(sessionStorage.length);
```

**3.7** Completa el script para que guarde el objeto `socio` en `localStorage` y después lo recupere como objeto. Explica por qué hacen falta esas dos funciones.
```js
const socio = { nombre: "Ana", nivel: 3 };
localStorage.setItem("socio", ____________________);
const recuperado = ____________________;
console.log(recuperado.nombre);
```

**3.8** ¿Qué muestra cada línea?
```js
let s = "  Club de Pádel  ";
console.log(s.trim().length);
console.log(s.trim().toUpperCase());
console.log(s.indexOf("Pádel"));
console.log(s.trim().split(" "));
console.log(s.includes("club"));
console.log("7".padStart(3, "0"));
```

**3.9** Cita y explica la finalidad de los objetos `window`, `document`, `navigator`, `location` e `history`, con un ejemplo de propiedad o método de cada uno.

**3.10** Escribe un script que cuente cuántas veces ha visitado el usuario la página (aunque cierre el navegador) y lo muestre en un párrafo. Explica qué tipo de almacenamiento has elegido y por qué.

**3.11** Completa las líneas que faltan para que, al pulsar el botón, el `div` tenga un color de fondo aleatorio y muestre dentro el código del color. Explica qué hace `Math.floor(Math.random() * 256)`.
```html
<div id="capita"></div>
<button onclick="pintar()">Pintar</button>
<script>
    function pintar() {
        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);
        let color = "rgb(" + r + "," + g + "," + b + ")";
        // Línea que falta 1: poner el color de fondo
        // Línea que falta 2: escribir el color dentro del div
    }
</script>
```

---
---

# ✅ Soluciones

## RA1

**1.1**
a)
```
CLIENTE (navegador) ──1. Petición HTTP──▶ SERVIDOR
                                          2. Procesa (código servidor, BD)
CLIENTE ◀──3. Respuesta (HTML/CSS/JS/JSON + código estado)── SERVIDOR
4. El navegador renderiza la página y ejecuta el JavaScript
```
b) **Petición:** el cliente (navegador) envía una solicitud HTTP al servidor pidiendo un recurso. **Procesamiento:** el servidor interpreta la petición, ejecuta su lógica (PHP, Node, consultas a la BD) y prepara la respuesta. **Respuesta:** el servidor devuelve los datos (HTML, JSON…) con un código de estado (200, 404…). **Renderizado:** el navegador muestra la información y ejecuta el JavaScript del cliente.

**1.2** a) Es un lenguaje **interpretado**: no se compila antes, sino que un intérprete (en el cliente, el navegador) lo lee y ejecuta en el momento; además vive integrado dentro de otra aplicación (la página web). b) Interpretado (sin compilación previa); tipado dinámico y débil (el tipo lo decide el valor); orientado a eventos (reacciona a clics, teclas…); fácil de aprender y rápido de prototipar; el código es visible para el usuario.

**1.3**

| Ventajas | Desventajas |
|---|---|
| Se ejecuta en el navegador sin compilar ni instalar nada | Tipado dinámico: los errores de tipo aparecen al ejecutar |
| Respuesta inmediata y menos carga para el servidor | Código visible y modificable: no sirve para lógica crítica |
| Asíncrono: pide datos sin recargar (AJAX/fetch) | Monohilo: tareas pesadas pueden bloquear la página |
| Ecosistema enorme (npm, frameworks) | Puede estar desactivado; diferencias entre navegadores |
| Full stack con un solo lenguaje (Node.js) | |

**1.4** a) Una **biblioteca** es un conjunto de funciones reutilizables que **el programador llama cuando quiere**: el control es suyo. Un **framework** es una estructura base con reglas que se deben seguir; **es el framework quien llama a nuestro código** (inversión de control). b) Frameworks: **Angular** (muy completo / curva de aprendizaje alta), **Vue.js** (fácil de aprender / menos implantado en grandes empresas), **Svelte** (muy rápido, sin DOM virtual / comunidad pequeña). Bibliotecas: **React** (enorme comunidad, componentes / necesita librerías extra para rutas o estado), **jQuery** (simplifica DOM y AJAX / hoy innecesaria y pesada), **Lodash** (utilidades para arrays y objetos / muchas ya son nativas).

**1.5** **Frontend:** parte visible con la que interactúa el usuario; se encarga de una interfaz atractiva, usable y responsive. Tecnologías: HTML, CSS, JavaScript, React, Angular, Vue. **Backend:** parte que no se ve; recibe las peticiones del frontend, aplica la lógica, accede a la base de datos y devuelve respuestas. Tecnologías: PHP (Laravel), Java (Spring), Python (Django), Node.js, Ruby on Rails; bases de datos MySQL, PostgreSQL, MongoDB. **Full stack:** perfil que domina las dos capas y puede construir una aplicación completa (por ejemplo, stack MERN).

**1.6** **Inline:** en un atributo de evento → `<button onclick="alert('Hola')">`. **Interno:** bloque `<script>` en la página → `<script> console.log("hola"); </script>`. **Externo:** archivo `.js` enlazado → `<script src="js/app.js"></script>`. La recomendada es la **externa**: separa HTML y JS, se reutiliza en varias páginas, el navegador la cachea y el código es más fácil de mantener.

**1.7** **VS Code:** extensiones (Live Server, ESLint), IntelliSense, Git integrado. **WebStorm:** todo integrado sin plugins, refactorización inteligente, inspección de código en tiempo real. **Sublime Text:** muy ligero y rápido, edición multicursor, *Goto Anything*.

**1.8** a) **HTML** (estructura), **CSS** (presentación), **JavaScript** (comportamiento e interactividad; único lenguaje de programación nativo del navegador), **TypeScript** (JS con tipos, se transpila a JS), **WebAssembly** (código binario de alto rendimiento). b) Porque el código del cliente lo puede ver, modificar o desactivar el usuario; solo el servidor es de confianza.

**1.9** `defer`. Hace que el script se descargue en paralelo mientras se lee el HTML y se ejecute cuando el documento está completamente cargado, respetando el orden de los scripts. Así el código puede acceder a los elementos del `body`.

## RA2

**2.1** a) Un bucle es una estructura que **repite** un bloque de instrucciones mientras se cumple una condición o para cada elemento de una colección. Evita repetir código y permite procesar datos de forma automática (recorrer listas, acumular, pedir datos hasta que sean válidos). b) **`for`**: cuando se sabe cuántas vueltas dar (contador con inicio, condición e incremento). **`while`**: repite mientras la condición sea cierta, se comprueba antes; cuando no se sabe cuántas vueltas habrá. **`do…while`**: comprueba la condición al final, se ejecuta al menos una vez; ideal para validar entradas. **`for…of`**: recorre los **valores** de un iterable (arrays, strings). **`for…in`**: recorre las **claves** de un objeto.

**2.2** a) El ámbito es la zona del código donde una variable existe y puede usarse. Es importante porque evita conflictos de nombres, libera memoria y hace el código predecible. b) **Global:** declarada fuera de todo, accesible en todo el programa. **De función:** declarada dentro de una función, solo existe en ella. **De bloque:** declarada dentro de `{}` con `let` o `const`, solo existe en ese bloque. `var` tiene ámbito de **función** e ignora los bloques; `let` y `const` tienen ámbito de **bloque**; `const` además no se puede reasignar.

**2.3** a) **"Verdadero"**. `!a` = `true`; `b && !a` = `true && true` = `true`; `a || true` = `false || true` = `true` → entra en el `if`. b)

| a | b | !a | b && !a | a \|\| (b && !a) |
|---|---|---|---|---|
| true | true | false | false | true |
| true | false | false | false | true |
| false | true | true | true | true |
| false | false | true | false | false |

**2.4** a) **4**. Suma los impares entre 1 y 3: i=1 (impar, total 1), i=2 (par, sigue 1), i=3 (impar, total 4), i=4 sale. b) `let total = 0` acumulador inicializado a 0; `let limite = 3` tope del bucle; `for (let i = 1; i <= limite; i++)` recorre 1, 2, 3; `if (i % 2 !== 0)` el resto entre 2 no es 0 → impar; `total += i` suma el impar al acumulador; `console.log(total)` muestra 4.

**2.5** a) **"Casi fin de semana"**. Entra en `case "martes"`, no hay `break` y cae a `case "miercoles"` (asigna "Mediados de semana") y a `case "jueves"`, que sobrescribe con "Casi fin de semana" y hace `break`. b) lunes → "Inicio de semana"; martes, miércoles y jueves → "Casi fin de semana" (por el `break` que falta); viernes, sábado, domingo → "Fin de semana" (`default`).

**2.6** a) **6** (0+1+2+3). b) `contador` y `suma` empiezan en 0; `do { … }` se ejecuta al menos una vez; `suma += contador` acumula; `contador++` incrementa; `while (contador <= 3)` repite mientras contador sea ≤ 3. Vueltas: suma 0, 1, 3, 6; contador termina en 4.

**2.7** a) `Dentro - bloqueVar: D`; `Fuera - globalVar: C`; `Fuera - bloqueVar: B`. `var` tiene ámbito de función: el `var globalVar` del bloque **no crea otra variable**, reasigna la misma, que pasa a valer "C". `let` tiene ámbito de bloque: el `let bloqueVar` interior es una variable **nueva** que solo existe dentro del `if`; fuera sigue valiendo "B". b) Línea a línea: global var "A"; global let "B"; `if (true)` siempre entra; redeclara/reasigna la misma var → "C"; crea let local "D"; imprime D; imprime C; imprime B.

**2.8** Línea 1: `Resultado 1: undefined`. Línea 3: `Resultado 2: 10`. Línea 4: `Resultado 3: Función declarada ejecutada`. El **hoisting** es el comportamiento por el que JavaScript, antes de ejecutar, "eleva" las **declaraciones** al principio de su ámbito (no las asignaciones). `var numero` sube con valor `undefined` y la asignación (10) se queda en la línea 2. Las funciones declaradas suben completas, por eso se pueden llamar antes. Una función expresión (`var funcionExpresion = function…`) solo eleva la variable (`undefined`): si se llamara antes de la línea 6 daría `TypeError: funcionExpresion is not a function`.

**2.9** `var`: ámbito de función, se puede redeclarar y reasignar, se eleva como `undefined`. `let`: ámbito de bloque, se reasigna pero no se redeclara, se eleva en TDZ (error si se usa antes). `const`: ámbito de bloque, no se reasigna ni se redeclara, hay que inicializarla; si es objeto/array, su contenido sí se puede modificar.
```js
var a = 1; var a = 2;            // permitido
let b = 1; b = 2;                // reasignar sí; let b = 3 → error
const c = { n: 1 }; c.n = 2;     // contenido sí; c = {} → error
```

**2.10** `if` (ejecuta si se cumple), `if…else` (dos caminos), `if…else if…else` (varios caminos, gana la primera que se cumple), `switch` (una variable comparada con valores exactos con `===`, cada `case` con `break`, `default`) y operador ternario (`cond ? a : b`, elige un valor). Ejemplos: ver NF1 · RA2 · Parte 06 de los apuntes.

**2.11** a) `string` ("hola"), `number` (3.5), `boolean` (true), `undefined`, `null`, `bigint` (10n), `symbol` y `object` ({}, [], Date). b) `"string"`, `"number"`, `"object"` (los arrays son objetos), `"object"` (error histórico), `"155"` (concatena), `10` (la resta convierte), `15` (parseInt lee hasta lo que no es dígito), `NaN` (Number exige que todo sea numérico).

**2.12** `for…in` recorre las **claves** (propiedades) de un objeto; en un array da los índices como texto. `for…of` recorre los **valores** de un iterable (array, string, Set, Map); no funciona con objetos `{}`. `for…in` para objetos, `for…of` para arrays y strings.
```js
for (let k in {a: 1, b: 2}) console.log(k);   // a b
for (let v of [10, 20]) console.log(v);       // 10 20
```

**2.13** a) `"10 7 1 "` (i = 10, 7, 4 → se salta con `continue`, 1). b) Con `var`, `i` sigue existiendo fuera del bucle y valdría **-2** (último valor que hizo falsa la condición).

**2.14** `saldo -= 12;`. Si se olvida, `saldo` nunca baja, la condición siempre es cierta y se produce un **bucle infinito**. Con la línea: muestra `4 2`.

**2.15**
```js
let nota = parseFloat(prompt("Nota"));
let texto;
if (isNaN(nota) || nota < 0 || nota > 10) texto = "Nota incorrecta";
else if (nota < 5) texto = "Suspenso";
else if (nota < 7) texto = "Aprobado";
else if (nota < 9) texto = "Notable";
else texto = "Sobresaliente";
document.write(texto);
```

**2.16** `y = x++` → y = 5, x = 6. `z = ++x + y` → x = 7, z = 7 + 5 = 12. `x += 2` → x = 9. Final: **x = 9, y = 5, z = 12**.

**2.17** `==` compara solo el valor (convierte tipos); `===` compara valor y tipo. `5 == "5"` → true pero `5 === "5"` → false; `0 == false` → true pero `0 === false` → false.

**2.18** MVC (Modelo-Vista-Controlador) es un patrón de arquitectura que organiza la aplicación en **tres capas independientes** para separar la lógica de la presentación. **Modelo:** datos y lógica de negocio (cálculos, reglas, acceso a datos); no sabe cómo se muestran. **Vista:** presenta los datos al usuario (HTML, consola); no calcula. **Controlador:** intermediario; recibe las acciones del usuario, pide los datos al modelo y se los pasa a la vista. **Funcionamiento:** el usuario actúa → el controlador llama al modelo → el modelo devuelve los datos → el controlador actualiza la vista → el usuario ve el resultado. **Ventajas:** separación de responsabilidades, mantenimiento y escalabilidad más fáciles (se cambia la vista sin tocar el modelo), reutilización del código, trabajo en equipo más eficiente y mejor organización.

**2.19** a) `8` (es socio: 10 · 0.8), `10` (no es socio: devuelve el precio tal cual) y `96.8` (100 · 0.8 = 80; 80 · 1.21 = 96.8). `calcularPrecio` es una función declarada con dos parámetros; `conIVA` es una función flecha de una línea que devuelve `p * 1.21`; en la última línea el resultado de una función se pasa como argumento a la otra. b) No: `return` termina la función, así que lo que hay después nunca se ejecuta (código muerto).

**2.20** Modelo → vista → controlador, porque el controlador **usa** las variables y funciones del modelo y de la vista, que deben existir antes. Si el controlador se cargara primero y ejecutara algo al cargar, aparecería `ReferenceError: calcularX is not defined`.

## RA3

**3.1** a) Una sesión es el mecanismo que permite **almacenar información temporal** sobre un usuario mientras navega por un sitio web. Permite mantenerlo identificado, guardar preferencias, recordar información entre páginas y controlar la interacción sin pedir los datos continuamente. b) **sessionStorage**: dura mientras la pestaña está abierta. **localStorage**: permanece hasta que se borra por código o desde el navegador. **Cookies**: pequeñas (~4 KB), tienen fecha de caducidad (o duran hasta cerrar el navegador si no la tienen) y se envían al servidor en cada petición.

**3.2** a) Son objetos que **ya vienen incorporados** en JavaScript o en el navegador, con propiedades y métodos listos para usar. Son útiles porque ahorran tiempo, son fiables y optimizados, y dan acceso a funcionalidades del navegador. b) **Math**: cálculos (`Math.round(4.6)` → 5, `Math.random()`). **Date**: fechas y horas (`new Date().getFullYear()`). **String**: manipular textos (`"hola".toUpperCase()`). **Array**: listas de valores (`lista.push(5)`, `lista.length`). **JSON**: convertir objetos a texto y al revés (`JSON.stringify(obj)`, `JSON.parse(txt)`).

**3.3** Los **nativos** pertenecen al lenguaje (ECMAScript) y existen en cualquier entorno: `Math` (`Math.sqrt(9)`), `Date` (`new Date()`), `String` (`s.length`). Los **asociados al navegador** (BOM) los proporciona el navegador para controlar la ventana y la página: `window` (`window.innerWidth`), `document` (`document.getElementById()`), `location` (`location.href`).

**3.4** a) Enteros del **1 al 6**. `Math.random()` da un decimal en [0, 1); `* 6` → [0, 6); `Math.floor` redondea abajo → 0…5; `+ 1` → 1…6. b) `Math.floor(Math.random() * 11) + 10`.

**3.5** `20`, `11`, `0`, `2026`. Trampas: `getMonth()` empieza en **0** (diciembre = 11) y `getDay()` empieza en **domingo = 0**. (El constructor `new Date(2026, 11, 20)` también usa el mes 0-11.)

**3.6** `null` (se borró en la página 2 con `removeItem`), `"Delta"` (localStorage persiste), `0` (no quedan claves en sessionStorage). Página 1 guarda un dato de sesión y uno permanente; página 2 lo muestra y lo borra; página 3 ya no lo encuentra.

**3.7** `JSON.stringify(socio)` y `JSON.parse(localStorage.getItem("socio"))`. El almacenamiento solo guarda **texto**: `stringify` convierte el objeto en texto JSON al guardar y `parse` lo vuelve a convertir en objeto al leer. Sin ellas se guardaría `"[object Object]"`.

**3.8** `13`, `"CLUB DE PÁDEL"`, `10`, `["Club", "de", "Pádel"]`, `false` (distingue mayúsculas), `"007"`.

**3.9** `window`: la ventana, objeto global (`window.alert()`, `innerWidth`). `document`: la página cargada (`document.title`, `getElementById`). `navigator`: información del navegador (`navigator.language`). `location`: la URL; permite redirigir (`location.href = "otra.html"`, `reload()`). `history`: historial de la pestaña (`history.back()`).

**3.10**
```js
let visitas = parseInt(localStorage.getItem("visitas")) || 0;
visitas++;
localStorage.setItem("visitas", visitas);
document.getElementById("msg").innerHTML = "Has visitado esta página " + visitas + " veces";
```
`localStorage`, porque los datos deben **persistir** aunque se cierre el navegador (sessionStorage se borraría al cerrar la pestaña).

**3.11**
```js
document.getElementById("capita").style.backgroundColor = color;   // 1
document.getElementById("capita").innerHTML = color;               // 2
```
`Math.random()` da un decimal en [0, 1); multiplicado por 256 → [0, 256); `Math.floor` lo redondea hacia abajo → un entero de **0 a 255**, el rango de cada canal RGB. La propiedad CSS `background-color` se escribe en camelCase: `backgroundColor`.
