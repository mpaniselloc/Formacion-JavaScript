# NF4 · Parte 08 — Proyecto final: la agenda de actividades

Proyecto que junta **todo NF4**: carga de datos JSON con `fetch`, `async` / `await`, `try…catch…finally`, `Promise.all`, envío con POST, `localStorage`, temporizadores… en una aplicación **MVC** con los eventos y el DOM del NF3.

Código en la carpeta [`agenda/`](agenda). **Ábrelo con Live Server** (lee datos locales con `fetch`).

---

## 📋 Enunciado

La agenda de actividades del club para la semana.

1. Al abrir, se cargan **a la vez** dos archivos: `datos/actividades.json` y `datos/monitores.json` (con `Promise.all`). Mientras tanto se ve *"Cargando…"*; si falla alguno, un mensaje de error con un botón **Reintentar**.
2. Las actividades se muestran en tarjetas con el nombre, el día, la hora, el monitor (su nombre se busca en el otro archivo), las plazas libres y una barra de ocupación.
3. Filtros: por **día** (`select`) y un buscador de texto que filtra mientras se escribe.
4. Botón **Apuntarme** en cada tarjeta: envía un POST a `jsonplaceholder`. Mientras se envía, el botón se desactiva. Si va bien, la plaza se descuenta, la actividad queda marcada como *"Apuntado"* y se guarda en `localStorage`. **Desapuntarme** lo deshace (sin petición). Sin plazas, el botón no se puede pulsar.
5. Un panel *"Mis actividades"* con las actividades en las que está apuntado el usuario y el total de horas.
6. Un aviso arriba con la **cuenta atrás** hasta la próxima actividad apuntada (se actualiza cada segundo con `setInterval`).
7. El tiempo actual (temperatura de `open-meteo`) se muestra en la cabecera; si falla, simplemente no se muestra.

### Estructura
- `index.html`, `css/estilos.css`, `datos/actividades.json`, `datos/monitores.json`.
- `js/modelo.js`, `js/vista.js`, `js/controlador.js`.

---

## 🧭 Solución explicada paso a paso

### 1. El modelo (`modelo.js`)
- `async cargar()` lanza los dos `fetch` con `Promise.all` y usa una función auxiliar `#pedirJSON(url)` que comprueba `response.ok`.
- Guarda las actividades y un `Map` de monitores (`id → nombre`) para buscarlos rápido.
- `#apuntadas` es un `Set` con los ids, que se guarda en `localStorage`. Las plazas libres se calculan: `plazas - ocupadas - (apuntado ? 1 : 0)`.
- `async apuntar(id)` envía el POST y, solo si va bien, añade el id al `Set`.
- `proxima()` devuelve la actividad apuntada que empieza antes, calculando la fecha con el día de la semana y la hora.
- `async tiempo()` pide la temperatura; el controlador ignora su error.

### 2. La vista (`vista.js`)
- Pinta las tarjetas con `createElement`; los botones llevan `data-id` y `data-accion` y se escuchan con **un** manejador (delegación).
- `mostrarCargando`, `mostrarError`, `marcarEnviando(id, si)`, `pintarMias`, `pintarCuentaAtras`, `pintarTiempo`.

### 3. El controlador (`controlador.js`)
- `async iniciar()` con `try…catch…finally`.
- El tiempo se pide aparte, **sin `await`** delante del resto, para no retrasar la agenda.
- Un `setInterval` cada segundo actualiza la cuenta atrás; se crea una sola vez.

---

## 🧪 Experimentos

1. Cambia el nombre de `monitores.json` en el modelo: ¿qué muestra la página? ¿Funciona *Reintentar* al volver a ponerlo bien?
2. F12 → Red → *Sin conexión* y pulsa *Apuntarme*: ¿se descuenta la plaza?
3. F12 → Red: comprueba que los dos JSON se piden a la vez.
4. Mira `agenda_apuntadas` en Aplicación → Local Storage.

## 🚀 Para ampliar

- Ordenar por hora o por plazas libres.
- Un modo "lista de espera" cuando no hay plazas.
- Avisar con una notificación cuando falten 10 minutos para una actividad.
