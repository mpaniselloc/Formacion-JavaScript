# Práctica · Cliente/servidor y lenguajes de script

Escribe tus respuestas debajo de cada pregunta, **sin mirar los apuntes**. Las soluciones están al final del [README](README.md).

## ✍️ Tu turno 1 · El modelo cliente/servidor

**1.** Los 4 pasos, en orden y con su nombre:

1. 
2. 
3. 
4. 

**2.** En F12 → Red (Network), al recargar una web:

- Código de estado de la primera petición: 
- Tipo de tres archivos descargados: 

**3.** ¿En qué paso se ejecuta una consulta SQL? ¿Y un `alert()` de JavaScript? ¿Por qué?

> 

## ✍️ Tu turno 2 · Lenguajes de script

**1.** ¿Qué devuelve `typeof dato` antes y después de cambiar `dato` a `"cinco"`?

> Primero `"number"` y, al cambiar `dato` a `"cinco"`, pasa a `"string"`.

**2.** ¿Qué característica lo demuestra? ¿Y cuál demuestra que `2 + 3` funcione al instante?

> El tipado dinámico. Que `2 + 3` funcione al instante demuestra que es interpretado.

**3.** Cuatro características de los lenguajes de script:

> Tipado dinámico, orientado a eventos, código visible e integrado en otro programa (el navegador).

## ✍️ Tu turno 3 · JavaScript

**1.** ¿Puedes leer el código de un archivo `.js` desde F12 → Fuentes (Sources)?

> Sí, podemos ver su código.

**2.** Pones el fondo rosa desde la consola y recargas con F5. ¿Sigue rosa? ¿Por qué?

> No. Solo cambió la copia de la página que tiene mi navegador; al recargar, el servidor devuelve la original.

**3.** Una tienda calcula el precio final solo con JavaScript y el servidor se lo cree. ¿Qué problema hay y cómo lo arreglarías?

> El usuario podría modificar el precio. Hay que calcularlo en el servidor, por ejemplo con PHP.

**4.** Tres ventajas y tres desventajas de JavaScript:

| Ventajas | Desventajas |
|---|---|
| Se ejecuta en el navegador | El código es visible |
| Respuesta inmediata | Los errores salen al ejecutar |
| Ecosistema enorme | Una tarea muy grande puede bloquear la página |

## ✍️ Tu turno 4 · Herramientas, frameworks y bibliotecas

**1.** ¿Framework o biblioteca?

| Nombre | Tipo |
|---|---|
| React | Biblioteca |
| Angular | Framework |
| jQuery | Biblioteca |
| Vue.js | Framework |
| Lodash | Biblioteca |
| Svelte | Framework |

**2.** La diferencia entre biblioteca y framework, con tus palabras:

> Una biblioteca son funciones o componentes ya hechos que llamamos desde nuestro código. Un framework nos da la estructura para crear la aplicación, y es él quien llama a nuestro código.

**3.** Tres editores y tres características de uno bueno:

> Cursor, VS Code y Eclipse. El más utilizado es VS Code: tiene una gran comunidad, es gratuito (con muchas extensiones, algunas de pago) y sirve para muchos lenguajes.

## ✍️ Tu turno 5 · Frontend, backend y full stack

Piensa en una tienda online:

| | Tarea | Tecnología |
|---|---|---|
| Frontend | Diseño web | HTML y CSS |
| Frontend | Página responsiva (se adapta al móvil) | CSS |
| Frontend | Multiplataforma (funciona en distintos navegadores y dispositivos) | HTML, CSS y JavaScript |
| Backend | Seguridad (comprobar el inicio de sesión) | PHP y MySQL |
| Backend | Lógica del comercio (precios, stock, pedidos) | PHP y MySQL |
| Backend | Controlar los permisos | PHP |
