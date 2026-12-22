# Más preguntas · RA1 · Arquitectura, lenguajes de script y herramientas

Preguntas nuevas para seguir practicando este RA. Continúan la numeración de las [preguntas del RA1](../../preguntas/NF1/RA1_preguntas.md) y las hay de todos los tipos: test, verdadero o falso, rellenar huecos, teoría, «¿qué muestra?», completar, buscar el error y escribir el código. Las **soluciones están al final**.

---

## Test

**1.10** Elige la respuesta correcta.
1. ¿Dónde se ejecuta JavaScript en una página web normal?
   a) En el servidor · b) En el **navegador** del usuario · c) En la base de datos · d) En el servidor DNS
2. ¿Qué tecnología se encarga de la **estructura** de una página?
   a) CSS · b) JavaScript · c) HTML · d) JSON
3. ¿Qué es ECMAScript?
   a) Un framework · b) El **estándar** en el que se basa JavaScript · c) Un navegador · d) Una biblioteca de Java
4. ¿Qué motor de JavaScript usan Chrome y Edge?
   a) SpiderMonkey · b) JavaScriptCore · c) **V8** · d) Chakra
5. Un lenguaje **interpretado**…
   a) Se traduce entero antes de ejecutarse y genera un `.exe` · b) Se traduce y ejecuta **mientras** se lee · c) No necesita traducción · d) Solo funciona en servidores
6. ¿Cuál de estos es un lenguaje de **servidor**?
   a) CSS · b) HTML · c) PHP · d) SVG
7. ¿Qué atributo de `<script>` descarga el archivo en paralelo y lo ejecuta **al terminar de leer el HTML**, respetando el orden?
   a) `async` · b) `defer` · c) `type` · d) `lazy`
8. ¿Qué etiqueta muestra un contenido **solo si** el navegador tiene JavaScript desactivado?
   a) `<nojs>` · b) `<noscript>` · c) `<fallback>` · d) `<script hidden>`
9. React es…
   a) Un lenguaje · b) Una **biblioteca** para crear interfaces · c) Un servidor · d) Un navegador
10. ¿Qué herramienta del navegador muestra los `console.log` y los errores?
    a) La barra de direcciones · b) Las **herramientas de desarrollo** (F12) → Consola · c) El historial · d) Los marcadores
11. ¿Qué protocolo usan el navegador y el servidor web para comunicarse?
    a) FTP · b) SMTP · c) **HTTP/HTTPS** · d) SSH
12. ¿Qué parte del trabajo hace el **frontend**?
    a) Guardar los datos en la base de datos · b) Lo que el usuario **ve y usa** en el navegador · c) Configurar el servidor · d) Las copias de seguridad

## Verdadero o falso

**1.11** Indica si es verdadero (V) o falso (F) y corrige las falsas.
1. JavaScript y Java son el mismo lenguaje con distinto nombre.
2. Con JavaScript del cliente se puede leer directamente la base de datos del servidor.
3. Un mismo archivo `.js` externo puede usarse en varias páginas.
4. El código JavaScript del cliente puede verlo cualquier usuario.
5. Una validación hecha solo con JavaScript es suficiente para proteger el servidor.
6. `async` respeta siempre el orden en que aparecen los scripts.
7. Un framework impone una estructura a la aplicación; una biblioteca la usas cuando quieres.
8. Node.js permite ejecutar JavaScript fuera del navegador.
9. HTML es un lenguaje de programación.
10. Si un script del `<head>` busca un elemento del `<body>` sin `defer`, el elemento todavía no existe.
11. Un usuario puede desactivar JavaScript en su navegador.
12. Full stack es quien trabaja tanto en el frontend como en el backend.

## Teoría

**1.12** Explica qué ocurre, paso a paso, desde que escribes una dirección en el navegador hasta que ves la página (DNS, petición HTTP, respuesta, interpretación del HTML, CSS y JavaScript).

**1.13** ¿Qué diferencia hay entre una **página estática** y una **página dinámica**? ¿Y entre el dinamismo del cliente y el del servidor? Pon un ejemplo de cada uno.

**1.14** Explica la diferencia entre un lenguaje **compilado** y uno **interpretado**. ¿Qué es la compilación *JIT* (*just in time*) que hacen los motores modernos de JavaScript?

**1.15** Haz una tabla con tres lenguajes del lado del **cliente** y tres del lado del **servidor**, indicando para qué sirve cada uno.

**1.16** Resume la historia de JavaScript: quién lo creó, en qué navegador apareció, por qué se llama así y qué es ECMAScript 6 (ES6). Cita tres novedades de ES6.

**1.17** Explica qué es el **DOM** y qué es el **BOM**, y qué relación tienen con JavaScript.

**1.18** Compara los atributos `async` y `defer` en una tabla: cuándo se descarga el script, cuándo se ejecuta y si respeta el orden. ¿Cuál usarías para el código principal de una aplicación?

**1.19** ¿Por qué se recomienda separar el HTML, el CSS y el JavaScript en archivos distintos? Cita cuatro ventajas.

**1.20** Explica qué es un **navegador** y cita sus principales componentes (motor de renderizado, motor de JavaScript, interfaz). Nombra tres navegadores con sus motores.

**1.21** ¿Qué es la **compatibilidad entre navegadores**? ¿Cómo puede comprobar un programador que una función de JavaScript funciona en todos ellos?

**1.22** Cita cinco usos típicos de JavaScript en el lado del cliente y cinco cosas que **no** puede hacer por seguridad.

**1.23** ¿Qué es `npm`? ¿Y Git? ¿Para qué sirven en el trabajo de un programador de entorno cliente?

## ¿Qué muestra?

**1.24** ¿En qué orden aparecen los mensajes en la consola?
```html
<head>
    <script>console.log("A");</script>
</head>
<body>
    <script>console.log("B");</script>
    <p>Hola</p>
    <script>console.log("C");</script>
</body>
```

**1.25** ¿Qué se muestra en la consola? ¿Por qué?
```html
<head>
    <script>
        console.log(document.getElementById("titulo"));
    </script>
</head>
<body>
    <h1 id="titulo">Club</h1>
</body>
```

**1.26** El archivo `app.js` contiene `console.log(document.getElementById("titulo").textContent);`. ¿Qué se muestra con cada versión?
```html
<!-- Versión 1 -->
<head><script src="app.js"></script></head>
<body><h1 id="titulo">Club</h1></body>

<!-- Versión 2 -->
<head><script src="app.js" defer></script></head>
<body><h1 id="titulo">Club</h1></body>
```

**1.27** ¿Qué ocurre con este código? ¿Para qué sirve `"use strict"`?
```js
"use strict";
contador = 5;
console.log(contador);
```

**1.28** ¿Qué muestra cada línea en la consola?
```js
console.log("2" + 2);
console.log(typeof "JavaScript");
console.log(10 / 4);
console.log("Hola" + " " + "mundo");
```

## Completa

**1.29** Completa el HTML para que cargue `estilos.css` y `js/app.js` (este, después de leer el HTML) y muestre un aviso si JavaScript está desactivado.
```html
<head>
    <link rel="______" href="estilos.css">
    <script src="js/app.js" ______></script>
</head>
<body>
    <______>Esta página necesita JavaScript.</______>
</body>
```

**1.30** Completa para que, al pulsar el botón, se ejecute la función `saludar` (sin escribir JavaScript en el HTML).
```html
<button id="saludo">Saludar</button>
<script>
    function saludar() { alert("¡Hola!"); }
    document.getElementById("saludo").______("click", ______);
</script>
```

## Busca el error

**1.31** Este código no hace nada al cargar la página. Encuentra los **dos** errores.
```html
<script src="js/app.js">
    console.log("Inicio");
</script>
```

**1.32** La consola dice *"Uncaught TypeError: Cannot set properties of null"*. ¿Por qué? Da dos formas de arreglarlo.
```html
<head>
    <script>
        document.getElementById("mensaje").textContent = "Bienvenido";
    </script>
</head>
<body>
    <p id="mensaje"></p>
</body>
```

## Escribe el código

**1.33** Escribe una página con un archivo externo `js/saludo.js` que, al cargar, escriba en un párrafo `#hoy` el texto *"Hoy es 22/12/2026"* con la fecha del día (`new Date().toLocaleDateString()`).

**1.34** Escribe un script que muestre en la consola el nombre del navegador del usuario (`navigator.userAgent`), el idioma (`navigator.language`) y el ancho de la ventana (`window.innerWidth`).


## Rellena los huecos

**1.35** En la arquitectura cliente/servidor, el ______ hace las peticiones y el ______ las atiende y devuelve una respuesta.

**1.36** JavaScript es un lenguaje ______ (no hace falta compilarlo antes), de tipado ______ (una variable puede cambiar de tipo) y que normalmente se ejecuta en el ______.

**1.37** El estándar en el que se basa JavaScript se llama ______, y la gran versión de 2015 se conoce como ______.

**1.38** Para enlazar un archivo JavaScript externo se usa la etiqueta ______ con el atributo ______.

**1.39** El atributo ______ ejecuta el script cuando se ha leído todo el HTML, respetando el orden; ______ lo ejecuta en cuanto se descarga.

**1.40** El ______ es la parte que ve y usa el usuario; el ______ es la parte que se ejecuta en el servidor y accede a la base de datos.

**1.41** Una ______ es un conjunto de funciones que usas cuando quieres; un ______ marca la estructura de toda la aplicación.

**1.42** El código de estado HTTP ______ significa que todo ha ido bien y el ______ que la página no existe.

**1.43** Los mensajes de `console.log` se ven en las herramientas de desarrollo, que se abren con la tecla ______, en la pestaña ______.

**1.44** El motor de JavaScript de Firefox se llama ______ y el de Chrome y Edge, ______.

## Más teoría

**1.45** ¿Qué es una URL? Señala sus partes (protocolo, dominio, ruta y parámetros) en `https://www.club.es/reservas/index.html?pista=2`.

**1.46** ¿Qué es HTTPS y en qué se diferencia de HTTP? ¿Por qué es importante en un formulario de inicio de sesión?

**1.47** ¿Qué es una API? Pon un ejemplo de una página que use una API desde el cliente.

**1.48** Explica qué es una **SPA** (aplicación de una sola página) y cita dos frameworks o bibliotecas con los que se hacen.

**1.49** ¿Qué es TypeScript y qué relación tiene con JavaScript?

**1.50** ¿Cómo se escriben los comentarios de una línea y de varias líneas en JavaScript? ¿Para qué sirven?

**1.51** Cita cuatro formas de mostrar información desde JavaScript (`alert`, `console.log`, `document.write` y `textContent`) e indica cuándo usar cada una.

**1.52** ¿Qué es un servidor local como Live Server y por qué es útil al programar en el entorno cliente?

**1.53** ¿Qué es el **modo estricto** (`"use strict"`)? Cita dos errores que convierte en errores visibles.

**1.54** ¿Qué es la accesibilidad web? ¿Qué debe tener en cuenta un programador de JavaScript para no romperla?

## Más «¿qué muestra?»

**1.55** El archivo `b.js` contiene `console.log("B");`. ¿En qué orden aparecen los mensajes?
```html
<head>
    <script src="b.js" defer></script>
    <script>console.log("A");</script>
</head>
<body>
    <script>console.log("C");</script>
</body>
```

**1.56** ¿Qué muestra?
```js
console.log(typeof console);
console.log(typeof alert);
console.log(typeof document);
```

**1.57** ¿Qué muestra cada línea?
```js
let nombre = "Club";
console.log(`Bienvenido a ${nombre}`);
console.log('Bienvenido a ${nombre}');
```

**1.58** ¿Qué muestra cada línea?
```js
console.log(1 + 2 + "3");
console.log("1" + 2 * 3);
```

**1.59** ¿Qué aparece en la consola?
```html
<script>
    console.log("uno");
    console.log(saludo);
    console.log("dos");
</script>
<script>
    console.log("tres");
</script>
```

**1.60** ¿Qué muestra?
```js
// console.log("A");
console.log("B"); // console.log("C");
/* console.log("D");
console.log("E"); */
console.log("F");
```

## Más para completar

**1.61** Completa para que el script principal se ejecute al terminar de leer el HTML y el de estadísticas en cuanto llegue, sin orden.
```html
<script src="js/app.js" ______></script>
<script src="js/estadisticas.js" ______></script>
```

**1.62** Completa para mostrar el texto en la consola y en una ventana de aviso.
```js
______.log("Hola");
______("Hola");
```

**1.63** Completa la estructura mínima de una página HTML5 que cargue `app.js`.
```html
<!______ html>
<html lang="es">
<head>
    <meta ______="UTF-8">
    <title>Club</title>
    <script src="app.js" defer></______>
</head>
<body></body>
</html>
```

**1.64** El script está en el `<head>` y **sin** `defer`. Completa para que espere a que el HTML esté listo.
```js
document.addEventListener("______", () => {
    document.getElementById("info").______ = "Página cargada";
});
```

## Más errores

**1.65** ¿Qué falla en esta línea?
```html
<script src="js/app.js" />
```

**1.66** No se ejecuta nada de este bloque. ¿Por qué?
```html
<script>
    console.log("Hola);
</script>
```

**1.67** Sale *"Console is not defined"*. ¿Por qué?
```js
Console.log("Hola");
```

**1.68** El archivo está en `js/app.js` y la página en la carpeta raíz, pero no se carga. ¿Por qué? ¿Cómo lo verías en las herramientas de desarrollo?
```html
<script src="app.js" defer></script>
```

## Más código

**1.69** Escribe una página con un botón que, al pulsarlo, muestre en un párrafo la hora actual (`new Date().toLocaleTimeString()`), con el JavaScript en un archivo externo cargado con `defer`.

**1.70** Escribe un script que muestre en la consola la dirección de la página (`location.href`), su título (`document.title`) y si hay conexión (`navigator.onLine`).

---

# ✅ Soluciones

**1.10** 1-b · 2-c · 3-b · 4-c · 5-b · 6-c · 7-b · 8-b · 9-b · 10-b · 11-c · 12-b.

**1.11**
1. **F.** Solo comparten parte del nombre (fue una decisión comercial); son lenguajes distintos.
2. **F.** El cliente pide los datos al servidor (AJAX/fetch) y es el servidor el que accede a la base de datos.
3. **V.**
4. **V.** Se descarga en el navegador; se puede ver con F12 o con *Ver código fuente*.
5. **F.** Se puede saltar desactivando JavaScript o enviando la petición a mano: hay que validar también en el servidor.
6. **F.** `async` ejecuta cada script en cuanto se descarga, sin orden; el que respeta el orden es `defer`.
7. **V.**
8. **V.**
9. **F.** Es un lenguaje de **marcado**: describe la estructura, no tiene variables ni bucles.
10. **V.**
11. **V.**
12. **V.**

**1.12** 1) El navegador pregunta al **DNS** qué dirección IP tiene el dominio. 2) Envía una **petición HTTP** (GET) al servidor con esa IP. 3) El servidor procesa la petición (si es dinámica, ejecuta PHP, Node… y consulta la base de datos) y devuelve una **respuesta** con un código (200, 404…) y el HTML. 4) El navegador lee el HTML y construye el **DOM**; pide los recursos enlazados (CSS, JS, imágenes). 5) Aplica el **CSS** y pinta la página. 6) Ejecuta el **JavaScript**, que puede cambiar la página y responder a lo que haga el usuario.

**1.13** Una página **estática** se envía siempre igual (un `.html` fijo); una **dinámica** cambia según el usuario, la hora o los datos. **Dinamismo en el servidor:** el servidor genera un HTML distinto para cada petición (una tienda que muestra tus pedidos con PHP). **Dinamismo en el cliente:** JavaScript cambia la página ya cargada sin pedir otra (un carrusel, un formulario que se valida mientras escribes).

**1.14** Un lenguaje **compilado** (C, Java) se traduce entero a código máquina **antes** de ejecutarse, lo que da un programa rápido pero obliga a recompilar en cada cambio. Uno **interpretado** (JavaScript, PHP, Python) se traduce y ejecuta **mientras** se lee, sin paso previo. Los motores modernos usan **JIT**: empiezan interpretando y compilan a código máquina, al vuelo, las partes que más se ejecutan, para que vayan más rápidas.

**1.15**

| Cliente | Para qué | Servidor | Para qué |
|---|---|---|---|
| HTML | Estructura y contenido | PHP | Generar páginas y acceder a bases de datos |
| CSS | Aspecto y diseño | Node.js (JavaScript) | Servidores y API |
| JavaScript | Comportamiento e interactividad | Java / Python / C# | Aplicaciones de servidor y lógica de negocio |

**1.16** Lo creó **Brendan Eich** en **1995**, en Netscape, en unos diez días, para el navegador **Netscape Navigator**. Se llamó primero Mocha y LiveScript, y se rebautizó JavaScript para aprovechar la fama de Java. Para que no dependiera de una empresa, se estandarizó como **ECMAScript**. **ES6** (2015) fue la gran actualización: `let` y `const`, funciones flecha, clases, plantillas de texto con `` ` ``, desestructuración, módulos, promesas…

**1.17** El **DOM** (*Document Object Model*) es la representación de la página como un árbol de objetos que JavaScript puede leer y cambiar (`document.getElementById`). El **BOM** (*Browser Object Model*) son los objetos del navegador que no son la página: `window`, `navigator`, `location`, `history`, `screen`. JavaScript usa los dos para manejar la página y el navegador.

**1.18**

| | Sin atributo | `async` | `defer` |
|---|---|---|---|
| Descarga | Para la lectura del HTML | En paralelo | En paralelo |
| Ejecución | En cuanto se descarga | En cuanto se descarga | Al terminar de leer el HTML |
| Orden | Sí | **No** | **Sí** |

Para el código principal, **`defer`**: el HTML ya existe cuando se ejecuta y se respeta el orden de los archivos. `async` es para scripts independientes (estadísticas, anuncios).

**1.19** Código más **ordenado** y legible; se puede **reutilizar** el mismo archivo en varias páginas; el navegador lo guarda en **caché** (carga más rápida); se puede **trabajar en equipo** (cada uno en su archivo); es más fácil de **mantener** y de encontrar errores.

**1.20** Un navegador es el programa que pide las páginas al servidor y las muestra. Componentes: la **interfaz** (barra de direcciones, pestañas), el **motor de renderizado** (lee HTML y CSS y pinta la página) y el **motor de JavaScript** (ejecuta los scripts). Chrome: Blink + V8. Firefox: Gecko + SpiderMonkey. Safari: WebKit + JavaScriptCore. Edge: Blink + V8.

**1.21** Es que una página funcione igual en todos los navegadores y versiones. Se comprueba **probando** en varios navegadores, consultando tablas de compatibilidad (MDN, *Can I use*) y usando herramientas que traducen el código moderno a versiones antiguas (*transpiladores* como Babel).

**1.22** Puede: validar formularios, cambiar el contenido y el estilo de la página, responder a clics y teclas, pedir datos al servidor sin recargar (AJAX), guardar datos en el navegador (`localStorage`), hacer animaciones y juegos. No puede (por seguridad): leer o escribir archivos del ordenador sin que el usuario los elija, acceder a la base de datos del servidor, leer otras pestañas o sitios (política del mismo origen), ejecutar programas del sistema, leer las contraseñas guardadas.

**1.23** **npm** es el gestor de paquetes de Node.js: instala bibliotecas y herramientas (`npm install`) y ejecuta tareas del proyecto. **Git** es un sistema de control de versiones: guarda el historial de cambios del código, permite volver atrás, trabajar en ramas y colaborar (por ejemplo, con GitHub).

**1.24** `A`, `B`, `C`. Los scripts normales se ejecutan en el orden en que el navegador los encuentra al leer el HTML.

**1.25** `null`. El script del `<head>` se ejecuta antes de que el navegador haya leído el `<body>`, así que el `<h1>` todavía no existe.

**1.26** Versión 1: error *Cannot read properties of null (reading 'textContent')*, porque el `<h1>` aún no existe. Versión 2: `Club`, porque `defer` espera a que se haya leído todo el HTML.

**1.27** Error: *ReferenceError: contador is not defined*. En modo estricto no se puede usar una variable sin declararla. `"use strict"` activa un modo más exigente que convierte en errores los descuidos que antes pasaban sin avisar.

**1.28** `22` (texto + número = texto) · `string` · `2.5` · `Hola mundo`.

**1.29** `stylesheet`, `defer` y `noscript` (en la apertura y en el cierre).

**1.30** `addEventListener` y `saludar` (sin paréntesis: se pasa la función, no su resultado).

**1.31** 1) Un `<script>` con `src` **ignora** el código que tenga dentro: el `console.log` nunca se ejecuta (hay que ponerlo en otro `<script>` o en el archivo). 2) Si `js/app.js` no existe en esa ruta, sale un error 404 en la consola: hay que comprobar la ruta.

**1.32** El script se ejecuta antes de que exista el `<p>`, y `getElementById` devuelve `null`. Soluciones: mover el `<script>` al final del `<body>`, o ponerlo en un archivo externo con `defer` (o esperar al evento `DOMContentLoaded`).

**1.33**
```html
<!-- index.html -->
<head>
    <script src="js/saludo.js" defer></script>
</head>
<body>
    <p id="hoy"></p>
</body>
```
```js
// js/saludo.js
document.getElementById("hoy").textContent = "Hoy es " + new Date().toLocaleDateString();
```

**1.34**
```js
console.log("Navegador:", navigator.userAgent);
console.log("Idioma:", navigator.language);
console.log("Ancho de la ventana:", window.innerWidth + " px");
```

**1.35** cliente · servidor.

**1.36** interpretado · dinámico · navegador.

**1.37** ECMAScript · ES6 (o ES2015).

**1.38** `<script>` · `src`.

**1.39** `defer` · `async`.

**1.40** frontend · backend.

**1.41** biblioteca · framework.

**1.42** 200 · 404.

**1.43** F12 · Consola.

**1.44** SpiderMonkey · V8.

**1.45** Una URL es la dirección única de un recurso en Internet. Protocolo: `https`; dominio: `www.club.es`; ruta: `/reservas/index.html`; parámetros (*query string*): `?pista=2`.

**1.46** HTTPS es HTTP con **cifrado** (TLS): nadie que esté en medio puede leer ni cambiar los datos, y el certificado garantiza que el servidor es quien dice ser. En un inicio de sesión es imprescindible, porque la contraseña viaja por la red.

**1.47** Una API (*interfaz de programación de aplicaciones*) es un conjunto de direcciones y reglas para que un programa pida datos o acciones a otro. Ejemplo: una página del tiempo que pide con `fetch` la previsión a una API meteorológica y la pinta sin recargar.

**1.48** Una SPA carga una sola página HTML y, a partir de ahí, JavaScript cambia el contenido y pide los datos al servidor sin recargar (Gmail, por ejemplo). Se hacen con React, Angular o Vue.

**1.49** TypeScript es un lenguaje creado por Microsoft que **añade tipos** a JavaScript (`let edad: number`). Se traduce (*transpila*) a JavaScript para que lo entienda el navegador. Ayuda a detectar errores antes de ejecutar.

**1.50** Una línea: `// comentario`. Varias: `/* comentario */`. Sirven para explicar el código y para desactivar líneas mientras se prueba; el navegador los ignora.

**1.51** `alert`: avisos rápidos al usuario (bloquea la página). `console.log`: mensajes para el programador al depurar. `document.write`: escribe en el documento mientras se carga (desaconsejado: si se usa después, borra la página). `textContent`: cambia el texto de un elemento; es la forma correcta de mostrar resultados en la página.

**1.52** Es un pequeño servidor web en tu ordenador que sirve la carpeta del proyecto por `http://localhost`. Permite usar `fetch` con archivos locales (que con `file://` se bloquean), simula un servidor real y recarga la página sola al guardar.

**1.53** Es un modo más exigente que se activa con `"use strict";` al principio del archivo o de una función. Convierte en errores, por ejemplo, usar una variable sin declararla o repetir el nombre de un parámetro.

**1.54** Es que la web la puedan usar todas las personas, también con lectores de pantalla o solo con el teclado. En JavaScript: usar `<button>` para las acciones (no `div` con clic), que todo funcione con el teclado, no depender solo del color para mostrar un error y avisar con `<noscript>` si la página necesita JavaScript.

**1.55** `A`, `C`, `B`. Los scripts en línea se ejecutan al llegar a ellos; el de `defer`, al terminar de leer el HTML.

**1.56** `object` · `function` · `object`.

**1.57** `Bienvenido a Club` · `Bienvenido a ${nombre}` (con comillas simples no se sustituye la variable).

**1.58** `"33"` (1 + 2 = 3, y después se concatena "3") · `"16"` (primero 2 · 3 = 6).

**1.59** `uno`, el error *ReferenceError: saludo is not defined* y `tres`. Un error detiene **ese** bloque `<script>`, pero los siguientes se ejecutan.

**1.60** `B` y `F`.

**1.61** `defer` · `async`.

**1.62** `console` · `alert`.

**1.63** `DOCTYPE` · `charset` · `script`.

**1.64** `DOMContentLoaded` · `textContent`.

**1.65** `<script>` no es una etiqueta vacía: necesita su cierre `</script>`. Si no, el navegador toma el resto de la página como parte del script.

**1.66** Las comillas del texto no están cerradas: es un *SyntaxError* y el navegador no ejecuta nada de ese bloque. Debe ser `console.log("Hola");`.

**1.67** JavaScript distingue mayúsculas y minúsculas: el objeto es `console`.

**1.68** La ruta es relativa a la página: hay que escribir `src="js/app.js"`. En F12, la consola muestra un error **404** y la pestaña *Red* (*Network*) muestra la petición fallida a `app.js`.

**1.69**
```html
<!-- index.html -->
<head>
    <script src="js/hora.js" defer></script>
</head>
<body>
    <button id="ver">Ver la hora</button>
    <p id="hora"></p>
</body>
```
```js
// js/hora.js
document.getElementById("ver").addEventListener("click", () => {
    document.getElementById("hora").textContent = new Date().toLocaleTimeString();
});
```

**1.70**
```js
console.log("Dirección:", location.href);
console.log("Título:", document.title);
console.log("Conectado:", navigator.onLine ? "sí" : "no");
```
