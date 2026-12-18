# NF1 · Parte 11 — Proyecto final: reservas del club de pádel

Proyecto que junta **todo NF1**: integrar JS externo, variables y tipos, operadores, condicionales (`if`, `switch`, ternario), bucles, objetos predefinidos (`Date`, `Math`, `String`), `sessionStorage`/`localStorage` y una primera organización del código en **Modelo-Vista-Controlador** (como en las actividades RA2 y RA3 del curso).

Código en la carpeta [`reservas/`](reservas). Ábrelo con doble clic en `reservas/index.html`.

---

## 📋 Enunciado

Una aplicación de dos páginas para reservar pista.

### Página 1 · `index.html` (registro)
1. Pide con `prompt` el **nombre** y el **apellido** del jugador. Si alguno está vacío o se cancela, vuelve a pedirlo (`do…while`).
2. Pregunta con `confirm` si es **socio**.
3. Guarda en **`sessionStorage`** el nombre completo **en mayúsculas** y si es socio.
4. Muestra *"¡Bienvenido/a, NOMBRE APELLIDO!"* y un enlace a la página de reserva.

### Página 2 · `reserva.html` (reserva)
1. Si no hay jugador en `sessionStorage`, muestra un aviso con enlace al registro y no hace nada más.
2. Pide el **día** de la semana, la **hora de inicio** (9 a 20) y el número de **horas** (1 a 3), validando cada dato.
3. Calcula el precio:
   - Tarifa por hora según el día (`switch`): lunes–jueves 8 €, viernes 10 €, sábado y domingo 12 €.
   - **Hora punta** (inicio a las 18 o más): +2 €/hora.
   - Los **socios** tienen un **20 %** de descuento sobre el total.
4. Asigna una **pista aleatoria** (1–6).
5. Muestra un **resumen** y una **tabla con el desglose** hora a hora (bucle).
6. Guarda la reserva en un **historial en `localStorage`** (array de objetos en JSON) y muestra el **número total** de reservas hechas en este navegador.

### Estructura MVC
- `js/modelo.js` → datos y cálculos (no toca la página).
- `js/vista.js` → todo lo que se pinta (no calcula).
- `js/controlador_registro.js` / `js/controlador_reserva.js` → piden datos, llaman al modelo y a la vista.

---

## 🧭 Solución explicada paso a paso

### 1. El modelo (`modelo.js`)
- Constantes con las tarifas: `const SUPLEMENTO_PUNTA = 2; const DESCUENTO_SOCIO = 0.20;`.
- `guardarJugador(nombre, apellido, socio)` → concatena, `toUpperCase()`, `sessionStorage.setItem` (el booleano se guarda como texto `"true"`/`"false"`).
- `obtenerJugador()` → devuelve `{ nombre, socio }` o `null`. Ojo: `sessionStorage.getItem("socio") === "true"` para volver a tener un booleano.
- `tarifaDia(dia)` → `switch` con varios `case` agrupados; devuelve `0` si el día no existe.
- `calcularReserva(dia, inicio, horas, socio)` → bucle `for` desde `inicio` hasta `inicio + horas - 1`; en cada hora suma la tarifa y, si `h >= 18`, el suplemento. Guarda cada línea en un array `desglose`. Al final aplica el descuento con un ternario.
- `guardarEnHistorial(reserva)` → `JSON.parse(localStorage.getItem("historial")) || []`, `push`, y vuelta a guardar con `JSON.stringify`.

### 2. La vista (`vista.js`)
- `mostrarBienvenida(nombre)`, `mostrarAviso(texto)`, `mostrarResumen(reserva, total)`: construyen HTML con template literals y lo meten con `innerHTML`.
- La tabla del desglose se genera recorriendo `reserva.desglose` con `for…of`.

### 3. Los controladores
- **Registro:** `do { nombre = prompt(...) } while (!nombre || nombre.trim() === "")` → `!nombre` cubre `null` (Cancelar) y `""`.
- **Reserva:** primero comprueba la sesión (`if (!jugador) { vista.mostrarAviso(...) }`); luego valida día (`tarifaDia(dia) === 0`), hora (`isNaN`, rango 9–20) y horas (1–3), y que la reserva no pase de las 22:00 (`inicio + horas <= 22`).

### 4. Por qué el orden de los `<script>` importa
```html
<script src="js/modelo.js"></script>
<script src="js/vista.js"></script>
<script src="js/controlador_reserva.js"></script>
```
El controlador usa funciones del modelo y de la vista, así que esos archivos tienen que cargarse **antes**. Van al final del `body` porque la vista escribe en elementos que ya deben existir.

---

## 🧪 Experimentos

1. Abre `reserva.html` directamente sin pasar por el registro: debe salir el aviso.
2. F12 → Aplicación → Local Storage → mira la clave `historial`: es texto JSON con un array de objetos.
3. Cambia el orden de los `<script>` (controlador primero). Error: `tarifaDia is not defined`.
4. Haz una reserva el sábado a las 19 h durante 2 horas siendo socio. Comprueba a mano: (12+2)·2 = 28 € → −20 % = **22,40 €**.
