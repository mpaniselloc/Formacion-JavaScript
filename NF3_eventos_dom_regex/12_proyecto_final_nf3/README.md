# NF3 · Parte 12 — Proyecto final: el torneo del club

Proyecto que junta **todo NF3**: `addEventListener` y tipos de eventos (foco, teclado, `submit`, `input`, `change`), delegación, `preventDefault`, validación con **expresiones regulares**, creación y eliminación de nodos, `classList`, `dataset`… todo organizado en **MVC**.

Código en la carpeta [`torneo/`](torneo). Ábrelo con doble clic en `torneo/index.html`.

---

## 📋 Enunciado

Una página para gestionar las **parejas inscritas** en el torneo de invierno.

### Formulario de inscripción (arriba)
1. Campos: **licencia** (`PA-1234`, dos letras, guion y cuatro cifras), **jugador 1**, **jugador 2** (solo letras y espacios, de 3 a 40) y **categoría** (`select`).
2. El campo con el foco cambia de color de fondo; al perderlo, vuelve al normal.
3. La licencia se pasa a **mayúsculas mientras se escribe**; los nombres se guardan con la primera letra de cada palabra en mayúscula.
4. Cada campo tiene un texto de ayuda y, si es incorrecto, un mensaje de error concreto debajo.
5. No se admiten licencias repetidas.

### Listado (debajo)
1. Barra superior con tres botones: **Mostrar todas**, **Ocultar todas** y **Mostrar por licencia** (con un campo para escribirla), un filtro de categoría y el contador *"Visibles: 3 · Inscritas: 5"*.
2. Cada pareja aparece en una tarjeta con su licencia, los dos jugadores, la categoría y dos botones: **Ocultar** (sigue inscrita) y **Eliminar** (se borra del array, previa confirmación).
3. Las parejas se guardan en `localStorage`: al recargar, siguen ahí.

### Estructura
- `index.html`, `css/estilos.css`.
- `js/modelo.js`, `js/vista.js`, `js/controlador.js`. Todos los eventos con `addEventListener`.

---

## 🧭 Solución explicada paso a paso

### 1. El modelo (`modelo.js`)
- `#parejas` es un **array** de objetos `{ licencia, jugador1, jugador2, categoria, visible }`. La licencia hace de `id`, porque es única.
- `static PATRONES` guarda las expresiones regulares en un único sitio.
- `validar(datos)` devuelve un **objeto de errores** (`{ licencia: "…", jugador2: "…" }`): vacío si todo está bien. Así la vista puede poner cada mensaje bajo su campo.
- `capitalizar(texto)` → `replace(/(^|\s)(\p{L})/gu, …)`.
- `ocultar`, `mostrar`, `mostrarTodas`, `ocultarTodas`, `eliminar` cambian el array y llaman a `#guardar()`.
- `listar(categoria)` → las visibles, filtradas por categoría si se ha elegido una.

### 2. La vista (`vista.js`)
- En el constructor, el foco: un `focus` y un `blur` para cada campo, que añaden y quitan la clase `activo`.
- La licencia se transforma en el evento `input`.
- Métodos `alInscribir`, `alPulsarTarjeta`, `alMostrarTodas`, `alOcultarTodas`, `alMostrarLicencia` y `alFiltrar`, que reciben la función del controlador.
- `pintar(parejas)` crea cada tarjeta con `createElement`, y los botones llevan `data-accion` y `data-licencia`. Un único manejador en el contenedor (delegación).
- `mostrarErrores(errores)` recorre los campos y escribe (o borra) cada mensaje.

### 3. El controlador (`controlador.js`)
- Pasa flechas a la vista y, después de cada cambio, llama a `refrescar()`: pintar la lista según el filtro y actualizar el contador.
- Al eliminar, pregunta con `confirm`.

---

## 🧪 Experimentos

1. Inscribe una pareja con la licencia `pa-1234`: ¿se guarda en mayúsculas?
2. F12 → Aplicación → Local Storage → `torneo_parejas`. Oculta una pareja y mira cómo cambia su `visible`.
3. Escribe `app.modelo.validar({ licencia: "X", jugador1: "Ana", jugador2: "", categoria: "" })` en la consola.
4. Añade una categoría nueva solo en el `<select>` del HTML: ¿funciona el filtro sin tocar el JavaScript?

## 🚀 Para ampliar

- Ordenar las tarjetas por licencia o por categoría.
- Editar una pareja: al pulsar **Editar**, sus datos pasan al formulario.
- Un sorteo que forme los partidos de la primera ronda con las parejas visibles.
