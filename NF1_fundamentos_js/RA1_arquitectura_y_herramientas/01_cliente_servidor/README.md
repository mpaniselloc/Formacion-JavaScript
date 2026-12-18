# NF1 · RA1 · Parte 01 — Cliente/servidor y lenguajes de script

Antes de escribir una sola línea de JavaScript hay que saber **dónde se ejecuta** y **qué papel juega** dentro de una aplicación web. Esta parte es **100 % teoría (RA1)** y lo importante es saber explicarlo con tus palabras, con un esquema si hace falta.

- **01-A:** El modelo cliente/servidor.
- **01-B:** Lenguajes de script y lenguajes del entorno cliente.
- **01-C:** JavaScript: características, ventajas y desventajas.
- **01-D:** Tecnologías y herramientas asociadas (IDEs, navegador, Node…).
- **01-E:** Frameworks y bibliotecas.
- **01-F:** Frontend, Backend y Full stack.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.md`](practica.md) en tu editor. Es teoría, así que cada **Tu turno** se contesta ahí por escrito (algunos necesitan la consola del navegador, F12). No pases al siguiente apartado sin hacerlo. Las soluciones están al final.

---

# 01-A · El modelo cliente/servidor

## 1. La idea: alguien pide, alguien responde

La web funciona con un modelo de **petición y respuesta** (*request / response*):

- El **cliente** es el programa que **pide** algo. En la web, el cliente es el **navegador** (Chrome, Firefox, Edge…).
- El **servidor** es el ordenador/programa que **recibe** la petición, la **procesa** y **devuelve** una respuesta (Apache, Nginx, Node.js…).

![Esquema cliente/servidor: 1. petición, 2. procesamiento, 3. respuesta, 4. renderizado](esquema_cliente_servidor.svg)

## 2. Los 4 pasos (apréndetelos con nombre)

1. **Petición (request):** el navegador envía una solicitud HTTP al servidor (por ejemplo, al escribir una URL o enviar un formulario).
2. **Procesamiento:** el servidor interpreta la petición, ejecuta la lógica necesaria (código de servidor, consultas a la base de datos…) y prepara la respuesta.
3. **Respuesta (response):** el servidor devuelve los datos (HTML, CSS, JS, JSON, imágenes…) junto con un **código de estado** (200 OK, 404 Not Found, 500 Error…).
4. **Renderizado:** el navegador recibe la respuesta, **pinta** la página y **ejecuta el JavaScript**.

> 📒
>
> - **Cliente** = quien pide (el navegador). **Servidor** = quien procesa y responde.
> - El código de **servidor** (PHP, Java, Python, Node) se ejecuta **antes** de enviar la página.
> - El código de **cliente** (JavaScript) se ejecuta **en el navegador del usuario**, cuando la página ya ha llegado.
> - El servidor puede atender a **muchos clientes** a la vez.

> ✍️ **Tu turno 1** — Cierra los apuntes y **dibuja en tu cuaderno** el esquema cliente/servidor con los 4 pasos numerados y con su nombre. Después abre cualquier web, pulsa **F12 → Red (Network)** y recarga: apunta el **código de estado** de la primera petición y el **tipo** de tres archivos que haya descargado el cliente. Por último: ¿en qué paso se ejecuta una **consulta SQL**? ¿Y un `alert()` de JavaScript?

## 3. ¿Y qué gana el entorno cliente?

Si una tarea se puede hacer en el navegador (validar un formulario, mostrar u ocultar un menú, calcular un total…), **no hace falta preguntar al servidor**:

- La página responde **al instante** (no hay viaje por la red).
- El servidor recibe **menos carga**.
- La experiencia del usuario es más **fluida e interactiva**.

Pero ojo: **lo que se ejecuta en el cliente lo puede ver y modificar el usuario** (F12). Por eso las validaciones importantes (precios, permisos, contraseñas) **siempre se repiten en el servidor**.

> 📒 Las validaciones de JavaScript dan **comodidad** al usuario; las del servidor dan **seguridad**.

---

# 01-B · Lenguajes de script y lenguajes del entorno cliente

## 4. Lenguaje compilado frente a lenguaje interpretado (de script)

| | Compilado (C, C++, Java*) | De script / interpretado (JavaScript, PHP, Python) |
|---|---|---|
| Cómo se ejecuta | Se traduce **antes** a código máquina (un ejecutable) | Un **intérprete** lo lee y ejecuta **línea a línea** en el momento |
| Errores | Muchos se detectan **al compilar** | Aparecen **al ejecutar** (en tiempo de ejecución) |
| Tipado | Normalmente **estático** (declaras el tipo) | Normalmente **dinámico** (el tipo lo decide el valor) |
| Velocidad de desarrollo | Más lenta (compilar, enlazar…) | Muy rápida: escribes y pruebas |

*Java se compila a *bytecode* que luego interpreta la máquina virtual.

## 5. Características de los lenguajes tipo script

- **Interpretados:** no necesitan compilación previa; el intérprete (en el cliente, **el navegador**) los ejecuta directamente.
- **Tipado dinámico y débil:** una variable puede guardar un número y después un texto; el lenguaje hace conversiones automáticas.
- **Integrados en otro entorno:** viven dentro de una aplicación anfitriona (el navegador, el servidor web…).
- **Orientados a eventos:** reaccionan a lo que hace el usuario (clic, teclear, enviar…).
- **Fáciles de aprender** y rápidos para prototipar.
- **Código visible:** en el cliente, el código fuente se descarga y cualquiera puede leerlo.

## 6. Lenguajes de programación en el entorno cliente

| Lenguaje / tecnología | Para qué sirve |
|---|---|
| **HTML** | Lenguaje de **marcado**: la **estructura** y el contenido de la página. No es de programación. |
| **CSS** | Lenguaje de **estilos**: colores, tamaños, diseño, *responsive*. |
| **JavaScript** | El **único lenguaje de programación** que todos los navegadores entienden de forma nativa. Da **interactividad**. |
| **TypeScript** | Superconjunto de JS con **tipos**. Se *transpila* (traduce) a JavaScript antes de llegar al navegador. |
| **WebAssembly** | Código binario de alto rendimiento (escrito en C, C++, Rust…) que el navegador ejecuta junto a JS. |
| *Históricos* | **VBScript** (solo Internet Explorer), **Java Applets**, **Flash/ActionScript**: hoy **obsoletos**. |

> 📒
>
> - En el cliente **solo hay un lenguaje de programación nativo: JavaScript**.
> - HTML = estructura · CSS = presentación · JS = comportamiento.
> - TypeScript **no** lo entiende el navegador: se convierte antes a JavaScript.

> ✍️ **Tu turno 2** — Demuestra en la **consola** (F12) dos características de los lenguajes de script:
> 1. **Interpretado:** escribe `2 + 3` y pulsa Intro. ¿Has tenido que compilar algo?
> 2. **Tipado dinámico:** escribe, línea a línea, `let dato = 5;`, `typeof dato`, `dato = "cinco";`, `typeof dato`.
> Después, en tu cuaderno, escribe **sin mirar** cuatro características de los lenguajes tipo script.

---

# 01-C · JavaScript

## 7. Qué es y un poco de historia

- Creado en **1995** por **Brendan Eich** en Netscape, en solo 10 días. Se llamó Mocha, luego LiveScript y finalmente JavaScript (por marketing, **no tiene nada que ver con Java**).
- Se estandarizó como **ECMAScript** (ECMA-262). **ES6 / ES2015** fue la gran actualización: `let`, `const`, funciones flecha, clases, *template literals*, promesas…
- Hoy se ejecuta en el **navegador** (cliente) y también en el **servidor** con **Node.js**.

## 8. Características de JavaScript

- **Interpretado** (en realidad, los motores modernos como V8 lo compilan "al vuelo", *JIT*).
- **Tipado dinámico y débil.**
- **Multiparadigma:** imperativo, orientado a objetos (prototipos y clases) y funcional.
- **Orientado a eventos.**
- **Monohilo** (*single-thread*) pero **asíncrono y no bloqueante** (lo verás en NF4).
- **Sensible a mayúsculas/minúsculas:** `nombre` y `Nombre` son variables distintas.
- Se ejecuta en un **entorno seguro** (*sandbox*): desde el navegador no puede, por ejemplo, leer los archivos del disco del usuario.

## 9. Ventajas y desventajas (pregunta típica: "haz una tabla")

| Ventajas | Desventajas |
|---|---|
| Se ejecuta **en el navegador**, sin instalar nada ni compilar. | **Tipado dinámico:** los errores de tipo salen al ejecutar, no al escribir. |
| Reduce la carga del servidor y da **respuesta inmediata** al usuario. | **Código visible:** el usuario puede leerlo y modificarlo → **no es seguro** para lógica crítica. |
| **Ecosistema enorme** (npm, frameworks, comunidad). | **Monohilo:** una tarea muy pesada puede bloquear la página. |
| **Asíncrono:** puede pedir datos sin recargar la página (AJAX/fetch). | Puede estar **desactivado** en el navegador del usuario. |
| **Versátil:** front (navegador) y back (Node.js) → *full stack* con un solo lenguaje. | Pequeñas **diferencias entre navegadores** (sobre todo en versiones antiguas). |

> ✍️ **Tu turno 3** — En cualquier web:
> 1. F12 → **Fuentes (Sources)** y abre un archivo `.js`. ¿Puedes leer su código?
> 2. En la consola, escribe `document.body.style.background = "pink"` y después recarga con **F5**. ¿Sigue rosa? ¿Por qué?
> 3. Una tienda calcula el precio final **solo con JavaScript** y el servidor se lo cree. ¿Qué problema hay y cómo lo arreglarías?
> 4. Sin mirar, escribe **tres ventajas y tres desventajas** de JavaScript.

---

# 01-D · Tecnologías y programas asociados a JavaScript

## 10. ¿Qué necesito para programar en el cliente?

1. **Un editor de código o IDE.**
2. **Un navegador** con sus **herramientas de desarrollo** (F12): consola, inspector de elementos, depurador, red…
3. Opcionalmente, un **servidor local** (Live Server, XAMPP) para las partes que lo necesitan (por ejemplo, `fetch` en NF4).

## 11. Editores e IDEs (pregunta típica: "cita tres y tres características")

| Herramienta | Características que la hacen singular |
|---|---|
| **Visual Studio Code** | Gratuito; **miles de extensiones** (Live Server, Prettier, ESLint); **IntelliSense** (autocompletado inteligente); **Git integrado**; terminal integrado. |
| **WebStorm** (JetBrains) | IDE "todo en uno" de pago; **refactorización** inteligente; **inspección de código** que detecta errores mientras escribes; depurador integrado. |
| **Sublime Text** | Muy **ligero y rápido**; **edición multicursor**; "Goto Anything" para saltar a cualquier archivo o función. |
| **Notepad++** | Gratuito, ligero, resaltado de sintaxis; ideal para cambios rápidos (solo Windows). |

## 12. Otras tecnologías del ecosistema JavaScript

- **Motores de JavaScript:** el "intérprete" que lleva cada navegador: **V8** (Chrome, Edge, Node.js), **SpiderMonkey** (Firefox), **JavaScriptCore** (Safari).
- **Node.js:** entorno para ejecutar JavaScript **fuera del navegador** (en el servidor).
- **npm:** gestor de paquetes de Node; permite instalar bibliotecas con un comando.
- **AJAX / Fetch:** técnicas para comunicarse con el servidor **sin recargar** la página (NF4).
- **JSON:** formato de texto para intercambiar datos, basado en la sintaxis de los objetos de JS.
- **DOM:** la representación de la página que JavaScript puede leer y modificar (NF3).

---

# 01-E · Frameworks y bibliotecas

## 13. La diferencia clave: quién manda

- **Biblioteca (library):** conjunto de funciones ya hechas que **tú llamas cuando quieres**. **Tú tienes el control.**
  Ejemplo: usas jQuery para seleccionar un elemento cuando lo necesitas.
- **Framework:** una **estructura base** con reglas que **debes seguir**. **El framework tiene el control** y es él quien llama a tu código cuando hace falta. Esto se llama **inversión de control**.

| | Biblioteca | Framework |
|---|---|---|
| Quién manda | **Tú llamas** a su código | **Él llama** a tu código |
| Libertad | Mucha: tú organizas el proyecto | Menos: sigues sus normas |
| Se parece a… | Una caja de herramientas | Una casa con la estructura ya hecha |

> 📒 Frase para recordar: *"Con una biblioteca, **tú llamas** al código; con un framework, **el framework llama** a tu código (inversión de control)."*

> ✍️ **Tu turno 4** — Sin mirar la tabla de abajo, escribe en tu cuaderno si cada uno es **framework** o **biblioteca**: React, Angular, jQuery, Vue.js, Lodash, Svelte. Luego compruébalo con la tabla. Explica también la diferencia **con tus palabras** y cita **tres editores** con **tres características** de uno bueno.

## 14. Los más conocidos del entorno cliente

| Nombre | Tipo | Ventajas | Desventajas |
|---|---|---|---|
| **React** (Meta) | Biblioteca (de interfaces) | Ecosistema enorme, componentes reutilizables, JSX, muy demandado. | Necesita librerías extra para rutas o estado global. |
| **jQuery** | Biblioteca | Simplifica el DOM, eventos y AJAX; compatibilidad con navegadores antiguos. | Hoy casi innecesaria: JS moderno ya hace lo mismo; añade peso. |
| **Lodash** | Biblioteca | Utilidades para arrays, objetos y strings. | Muchas funciones ya existen de forma nativa. |
| **Angular** (Google) | Framework completo | Muy estructurado, incluye rutas, formularios, HTTP; usa TypeScript. | Curva de aprendizaje alta; pesado para proyectos pequeños. |
| **Vue.js** | Framework progresivo | Fácil de aprender, buena documentación, se adopta poco a poco. | Menos presencia en grandes empresas que React. |
| **Svelte** | Framework (compilador) | Sin DOM virtual, muy rápido, código limpio. | Comunidad más pequeña. |

---

# 01-F · Frontend, Backend y Full stack

## 15. Las tres palabras que tienes que saber definir

| | Frontend (cliente) | Backend (servidor) |
|---|---|---|
| Qué es | La parte **visible**, con la que el usuario **interactúa**. | La parte **invisible**: lógica, datos, seguridad. |
| Responsabilidad | Interfaz atractiva, usable, **responsive** y accesible. | Recibir peticiones, procesarlas, acceder a la **BD** y devolver respuestas. |
| Tecnologías | HTML, CSS, JavaScript, React, Angular, Vue… | PHP (Laravel), Java (Spring), Python (Django), Node.js, Ruby on Rails… |
| Bases de datos | — | MySQL, PostgreSQL (relacionales), MongoDB (NoSQL)… |

- **Full stack:** perfil que trabaja **en las dos capas**. Puede construir una aplicación completa de principio a fin. Con JavaScript es muy habitual (*front* con React/Vue + *back* con Node.js): stacks como **MERN** (MongoDB, Express, React, Node).

> 📒
>
> - Frontend = **lo que se ve** (cliente). Backend = **lo que no se ve** (servidor). Full stack = **los dos**.
> - El frontend **pide** datos; el backend los **procesa y devuelve**.

> ✍️ **Tu turno 5** — Piensa en una tienda online. Escribe en tu cuaderno **tres tareas de frontend** y **tres de backend** de esa tienda, y qué tecnología usarías para cada una.

---

## 🎯 Preguntas típicas

Las preguntas de RA1 son de **redacción breve** (un par de párrafos). Patrones que se repiten:

- *"¿Cuál es el esquema de funcionamiento de un sistema cliente/servidor? Haz un pequeño gráfico y nombra los pasos."*
- *"Explica la diferencia entre un framework y una biblioteca. Cita tres de cada."*
- *"Explica las características de JavaScript creando una tabla de ventajas y desventajas."*
- *"Explica los conceptos Frontend, Backend y Full stack."*
- *"Indica tres IDEs/editores y tres características de cada uno."*

**Truco:** responde siempre con **definición + 2-3 características + ejemplo**. Un esquema con flechas suma mucho en la de cliente/servidor.

---

## 📝 Ejercicios

### Ejercicio 1 · El esquema
Sin mirar los apuntes, dibuja en papel el esquema cliente/servidor con los **4 pasos numerados y con nombre**. Añade dónde se ejecutaría: (a) PHP, (b) JavaScript, (c) una consulta SQL.

### Ejercicio 2 · Clasifica
Indica si cada elemento es **frontend**, **backend**, **biblioteca**, **framework** o **herramienta**:
`React` · `MySQL` · `Angular` · `VS Code` · `PHP` · `jQuery` · `Node.js` · `CSS` · `Vue.js` · `Chrome DevTools` · `Lodash` · `Django`.

### Ejercicio 3 · ¿Cliente o servidor?
Para cada tarea, decide si debe hacerse en el **cliente**, en el **servidor** o en **los dos**, y por qué:
1. Comprobar que el campo email de un formulario no está vacío.
2. Comprobar que la contraseña de un usuario es correcta.
3. Mostrar u ocultar un menú desplegable.
4. Calcular el precio final de un carrito antes de cobrar.
5. Guardar un pedido en la base de datos.

### Ejercicio 4 · Redacción (5 minutos)
Contesta en **un par de párrafos**: *"¿Qué es un framework? Explica la diferencia entre un framework y una biblioteca."*

---

## 🧪 Experimentos

1. Abre cualquier web, pulsa **F12** y ve a la pestaña **Red (Network)**. Recarga (F5). Cada línea es una **petición** del cliente; mira la columna **Estado** (200, 304, 404…). Acabas de ver el modelo cliente/servidor en directo.
2. En la misma web, pestaña **Fuentes (Sources)**: puedes leer **todo el JavaScript** de la página. Esto demuestra por qué el JS del cliente **no es seguro** para guardar secretos.
3. Escribe en la consola: `navigator.userAgent`. Te dice qué navegador (cliente) eres.

---

## ❓ Preguntas

1. ¿Por qué se dice que JavaScript es un lenguaje "de script"?
2. ¿Qué significa que JavaScript tenga **tipado dinámico**? ¿Es una ventaja o un inconveniente?
3. ¿Por qué hay que validar los datos también en el servidor si ya se validan con JavaScript?
4. ¿Qué es la **inversión de control**?
5. ¿TypeScript se ejecuta directamente en el navegador?
6. ¿Qué es un motor de JavaScript? Nombra dos.

---

## ✅ Conclusiones

- La web funciona con **petición → procesamiento → respuesta → renderizado**.
- JavaScript es **el** lenguaje del cliente: interpretado, dinámico, orientado a eventos, monohilo y asíncrono.
- **Biblioteca:** tú llamas. **Framework:** te llama a ti.
- **Frontend** (lo que se ve), **backend** (lo que no se ve), **full stack** (los dos).

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1.** Petición → Procesamiento → Respuesta → Renderizado. La consulta SQL se ejecuta en el **procesamiento** (servidor) y el `alert()` en el **renderizado** (navegador). La primera petición (el HTML) suele dar **200** (o 304 si viene de caché). Tipos habituales: `document` (HTML), `stylesheet` (CSS), `script` (JS), `png`/`webp` (imágenes), `fetch`/`xhr` (datos).

**Tu turno 2.** `2 + 3` da `5` al instante: el navegador **interpreta** sin compilar. `typeof dato` da `"number"` y luego `"string"`: la misma variable cambia de tipo (**tipado dinámico**). Características: interpretado · tipado dinámico y débil · orientado a eventos · integrado en otra aplicación · fácil de aprender · código visible.

**Tu turno 3.** (1) Sí: el JS del cliente es visible. (2) No: solo cambiaste la **copia de tu navegador**; con F5 haces una petición nueva y el servidor devuelve la página original. (3) El usuario puede **cambiar el precio que se envía**: JavaScript puede mostrar el total, pero el servidor debe **recalcularlo** con los datos de su base de datos. (4) Ver la tabla del apartado 9.

**Tu turno 4.** Bibliotecas: React, jQuery, Lodash. Frameworks: Angular, Vue.js, Svelte. Con una biblioteca tú llamas al código; con un framework, él llama al tuyo. Editores: VS Code, WebStorm y Sublime Text; uno bueno tiene resaltado de sintaxis, autocompletado y extensiones o depurador.

**Tu turno 5 (ejemplo).** Frontend: catálogo con filtros (HTML, CSS, JS/React), carrito que se actualiza sin recargar (JS), validación del formulario de compra (JS). Backend: guardar pedidos (PHP/Node + MySQL), comprobar el pago y el stock (PHP/Java), login seguro de usuarios (PHP/Node con contraseñas cifradas).

## 🧭 Soluciones paso a paso

**Ejercicio 1.** PHP y la consulta SQL se ejecutan en el **paso 2 (procesamiento)**, en el servidor. JavaScript se ejecuta en el **paso 4 (renderizado)**, en el navegador.

**Ejercicio 2.**

| Elemento | Clasificación |
|---|---|
| React | Biblioteca (frontend) |
| MySQL | Backend (base de datos) |
| Angular | Framework (frontend) |
| VS Code | Herramienta (editor) |
| PHP | Backend (lenguaje de servidor) |
| jQuery | Biblioteca (frontend) |
| Node.js | Backend (entorno de ejecución de JS en el servidor) |
| CSS | Frontend (estilos) |
| Vue.js | Framework (frontend) |
| Chrome DevTools | Herramienta (depuración) |
| Lodash | Biblioteca (utilidades) |
| Django | Framework (backend, Python) |

**Ejercicio 3.**
1. **Los dos:** en el cliente para avisar al momento; en el servidor porque el cliente se puede saltar.
2. **Servidor:** la contraseña real nunca debe estar en el código del cliente.
3. **Cliente:** es solo presentación; no hace falta molestar al servidor.
4. **Los dos:** el cliente lo muestra, pero el precio que se cobra se calcula en el servidor (el usuario podría manipularlo).
5. **Servidor:** solo el servidor accede a la base de datos.

**Ejercicio 4 (respuesta modelo).**
> Un **framework** es una estructura base de código, con reglas y una arquitectura definida, sobre la que se construye una aplicación. Proporciona herramientas ya hechas (rutas, plantillas, gestión de estado…) y marca el flujo del programa: es el framework quien llama a nuestro código cuando lo necesita (**inversión de control**). Ejemplos: Angular o Vue.js.
>
> Una **biblioteca** es un conjunto de funciones reutilizables que resuelven tareas concretas, pero el control lo mantiene el programador: **nosotros decidimos cuándo y cómo llamarla**. Ejemplos: jQuery o Lodash. En resumen: con una biblioteca tú llamas al código; con un framework, el framework te llama a ti.

**Preguntas.**
1. Porque no se compila: un intérprete (el navegador) lo ejecuta directamente, y vive integrado dentro de otro entorno (la página web).
2. Que el tipo de una variable lo decide el valor que guarda y puede cambiar. Ventaja: rapidez y flexibilidad. Inconveniente: los errores de tipo no se detectan hasta ejecutar.
3. Porque el código del cliente lo puede modificar o desactivar el usuario.
4. Que no es tu código el que controla el flujo, sino el framework, que llama a tu código cuando le toca.
5. No. Se transpila antes a JavaScript.
6. El programa que ejecuta el JS dentro del navegador: V8 (Chrome/Edge/Node), SpiderMonkey (Firefox), JavaScriptCore (Safari).
