# Repaso · RA1 · Arquitectura, lenguajes de script y herramientas

Preguntas de **teoría** y de **código** de este RA, con las **soluciones al final**.

**Cómo usarlo:** contesta en papel y sin mirar, y después corrige con las **soluciones del final**. Las preguntas de código puedes comprobarlas en [`NF1_scripts.html`](../../scripts/NF1_scripts.html) (F12 → Consola). Cuando las domines, sigue con [**más preguntas de este RA**](../../mas_preguntas/NF1/RA1_mas_preguntas.md).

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
