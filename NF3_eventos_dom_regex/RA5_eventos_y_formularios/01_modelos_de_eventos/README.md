# NF3 · RA5 · Parte 01 — Modelos de eventos

Un **evento** es algo que pasa en la página: el usuario hace clic, pulsa una tecla, escribe en un campo, la página termina de cargar… Un **manejador** (*handler*) es la función que se ejecuta cuando ocurre.

- **01-A:** Qué es un evento y las tres formas de manejarlo.
- **01-B:** `addEventListener` a fondo.
- **01-C:** Cuándo está lista la página.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 01-A · Las tres formas de manejar un evento

## 1. Evento, manejador y elemento

Piensa en el timbre de la puerta del club: el **elemento** es el timbre, el **evento** es "alguien lo pulsa" y el **manejador** es lo que haces tú: abrir la puerta.

| Pieza | Ejemplo |
|---|---|
| Elemento | Un `<button>` |
| Evento | `click` |
| Manejador | La función `saludar` |

## 2. Forma 1 · Como atributo HTML (modelo en línea o XHTML)

El código va **dentro de la etiqueta**, en un atributo que empieza por `on`:

```html
<button onclick="alert('Hola')">Pulsa</button>

<!-- O llamando a una función definida en el <script> (manejador externo) -->
<button onclick="saludar()">Pulsa</button>
<script>
    function saludar() { alert("Hola"); }
</script>
```

- **Ventaja:** es lo más rápido de escribir.
- **Inconvenientes:** mezcla HTML y JavaScript, y si hay 20 botones hay que repetirlo 20 veces. Es la forma que **no** se recomienda hoy.

## 3. Forma 2 · Manejador semántico (propiedad del elemento)

El HTML queda limpio y el evento se asigna desde el `<script>`, con una **propiedad** del elemento:

```html
<button id="boton">Pulsa</button>
<script>
    function saludar() { alert("Hola"); }

    const boton = document.getElementById("boton");
    boton.onclick = saludar;       // SIN paréntesis: se pasa la función, no se ejecuta
</script>
```

**La trampa de los paréntesis:** `boton.onclick = saludar();` ejecuta `saludar` **ya**, al cargar la página, y guarda en `onclick` lo que devuelve (`undefined`).

**El límite:** solo cabe **un manejador** por evento. Si asignas otro, **sobrescribe** al anterior:

```js
boton.onclick = () => console.log("A");
boton.onclick = () => console.log("B");   // al hacer clic solo sale "B"
```

## 4. Forma 3 · `addEventListener` (la práctica estándar)

```js
const boton = document.getElementById("boton");
boton.addEventListener("click", saludar);    // evento SIN "on", función SIN paréntesis
```

| | Atributo HTML | Propiedad `onclick` | `addEventListener` |
|---|---|---|---|
| Dónde va | En la etiqueta | En el script | En el script |
| Separa HTML y JS | No | Sí | Sí |
| Varios manejadores por evento | No | **No**: se sobrescriben | **Sí** |
| Quitar el manejador | Borrando el atributo | `boton.onclick = null` | `removeEventListener` |
| Control de la propagación | No | No | Sí (tercer argumento) |

> 📒
>
> - Las tres formas: **atributo HTML** (`onclick="…"`), **manejador semántico** (`elemento.onclick = funcion`) y **`addEventListener`**.
> - La **estándar** es `addEventListener`: separa el HTML del JavaScript y permite **varios manejadores** para el mismo evento sin que se sobrescriban.
> - El nombre del evento **sin** `on`: `"click"`, no `"onclick"`.

> ✍️ **Tu turno 1** — En `practica.html` hay tres botones. Haz que cada uno muestre en `#salida1` un texto distinto, cada uno de una forma: el **A** con atributo `onclick`, el **B** con `botonB.onclick = …` y el **C** con `addEventListener`.

---

# 01-B · `addEventListener` a fondo

## 5. Sintaxis

```js
elemento.addEventListener(evento, funcion, opciones);
```

| Argumento | Ejemplo | Qué es |
|---|---|---|
| `evento` | `"click"` | El nombre del evento, en texto y sin `on` |
| `funcion` | `saludar` o `() => { … }` | El manejador. Recibe el objeto `event` (lección 02) |
| `opciones` | `true` o `{ once: true }` | Opcional: fase de captura, ejecutar una sola vez… |

La función puede ser **con nombre** o **anónima** (flecha):

```js
boton.addEventListener("click", saludar);                    // con nombre
boton.addEventListener("click", () => console.log("Hola"));  // anónima
```

## 6. Varios manejadores para el mismo evento

Se ejecutan **todos**, en el orden en que se añadieron:

```js
boton.addEventListener("click", () => console.log("1. Sumo un punto"));
boton.addEventListener("click", () => console.log("2. Guardo el marcador"));
// Al hacer clic:
// 1. Sumo un punto
// 2. Guardo el marcador
```

Esa es la **principal ventaja** de `addEventListener`: cada parte del programa añade lo suyo sin pisar a las demás.

## 7. Quitar un manejador: `removeEventListener`

Hay que pasarle **la misma función**, así que tiene que tener **nombre**:

```js
function sumar() { console.log("+1"); }

boton.addEventListener("click", sumar);
boton.removeEventListener("click", sumar);     // ✓ lo quita

boton.addEventListener("click", () => console.log("+1"));
boton.removeEventListener("click", () => console.log("+1"));   // ✗ no quita nada: es OTRA función
```

Si solo debe funcionar **una vez**, hay una opción para eso:

```js
boton.addEventListener("click", sumar, { once: true });   // tras el primer clic se quita solo
```

> ✍️ **Tu turno 2** — En el hueco 2:
> 1. Añade al botón `#doble` **dos** manejadores con `addEventListener`: uno muestra *"Clic registrado"* en la consola y otro suma 1 a un contador visible en `#salida2`.
> 2. Al botón `#unaVez` ponle un manejador que muestre *"Solo una vez"* y que funcione **solo la primera vez**.

---

# 01-C · Cuándo está lista la página

## 8. El script no encuentra el botón

Si el `<script>` va en el `<head>`, se ejecuta **antes** de que exista el `<body>`:

```html
<head>
    <script>
        document.getElementById("boton").addEventListener("click", saludar);
        // TypeError: Cannot read properties of null (reading 'addEventListener')
    </script>
</head>
<body>
    <button id="boton">Pulsa</button>
</body>
```

`getElementById` devuelve `null` porque el botón todavía no existe. Tres soluciones:

| Solución | Cómo |
|---|---|
| Script al final del `<body>` | La más sencilla: cuando se ejecuta, todo el HTML ya está |
| Esperar a `DOMContentLoaded` | `document.addEventListener("DOMContentLoaded", iniciar);` |
| Atributo `defer` | `<script src="app.js" defer></script>`: se descarga en paralelo y se ejecuta al acabar el HTML |

```js
document.addEventListener("DOMContentLoaded", () => {
    // aquí el HTML ya está construido
    document.getElementById("boton").addEventListener("click", saludar);
});
```

**`DOMContentLoaded` frente a `load`:** el primero se dispara en cuanto el HTML está construido; `load` (`window.onload`) espera además a que se descarguen **imágenes**, hojas de estilo, etc.

> 📒 Si sale `Cannot read properties of null (reading 'addEventListener')`, el elemento no existe **todavía** o el `id` está mal escrito.

> ✍️ **Tu turno 3** — En el hueco 3 (está en el `<head>`, a propósito): añade al botón `#tarde` un manejador que muestre *"Ya existo"* en `#salida3`. Primero compruébalo sin más y lee el error; después arréglalo esperando a `DOMContentLoaded`.

---

## 🎯 Preguntas típicas

- *"Explica la principal ventaja de utilizar `addEventListener()`."* → asignar **varios manejadores** al mismo evento sin que se sobrescriban (y separar HTML y JavaScript).
- *"¿Cuáles son las maneras de trabajar con eventos en JavaScript y cuál es la práctica estándar? Comenta la sintaxis y las limitaciones de cada una."* → la tabla del punto 4.
- *"¿Por qué no funciona este código?"* → el script se ejecuta antes de que exista el elemento.

---

## 📝 Ejercicios

### Ejercicio 1 · Contador de visitas a la pista — `ej1_contador.html`
Tres botones: **+1**, **−1** (nunca baja de 0) y **Reiniciar**. Un párrafo muestra *"Personas en la pista: 3"*. Todos los eventos con `addEventListener`.

### Ejercicio 2 · Interruptor — `ej2_interruptor.html`
Un botón enciende y apaga una "luz" (un `div` que cambia de color y de texto). Un segundo botón, **Bloquear**, quita el manejador con `removeEventListener`; a partir de ahí la luz ya no cambia.

### Ejercicio 3 · En papel
¿Qué sale en la consola al hacer **un** clic en el botón?
```js
const b = document.getElementById("b");
function uno() { console.log("uno"); }
b.onclick = () => console.log("A");
b.onclick = () => console.log("B");
b.addEventListener("click", uno);
b.addEventListener("click", () => console.log("dos"));
b.removeEventListener("click", uno);
```

---

## 🧪 Experimentos

1. Escribe `boton.onclick = saludar();` (con paréntesis). ¿Cuándo aparece el `alert`? ¿Qué pasa al hacer clic?
2. Escribe `boton.addEventListener("onclick", saludar);`. No da error… pero no funciona nunca. ¿Por qué?
3. Mueve un `<script>` al `<head>` y mira el error de la consola.

---

## ❓ Preguntas

1. ¿Qué es un manejador de eventos?
2. ¿Por qué se escribe `boton.onclick = saludar` y no `saludar()`?
3. ¿Qué ventaja tiene `addEventListener` sobre la propiedad `onclick`?
4. ¿Por qué no se puede quitar con `removeEventListener` un manejador que era una función flecha anónima?
5. ¿Qué diferencia hay entre `DOMContentLoaded` y `load`?

---

## ✅ Conclusiones

- Tres modelos: **atributo HTML**, **manejador semántico** (`onclick =`) y **`addEventListener`**, que es el estándar.
- `addEventListener(evento, funcion, opciones)`: evento **sin** `on`, función **sin** paréntesis.
- Varios manejadores por evento; se quitan con `removeEventListener` y la **misma** función.
- El elemento tiene que existir: script al final, `defer` o `DOMContentLoaded`.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```html
<button onclick="document.getElementById('salida1').textContent = 'A: atributo HTML'">A</button>
```
```js
const salida1 = document.getElementById("salida1");
document.getElementById("botonB").onclick = () => salida1.textContent = "B: propiedad onclick";
document.getElementById("botonC").addEventListener("click", () => salida1.textContent = "C: addEventListener");
```

**Tu turno 2**
```js
let clics = 0;
const doble = document.getElementById("doble");
doble.addEventListener("click", () => console.log("Clic registrado"));
doble.addEventListener("click", () => {
    clics++;
    document.getElementById("salida2").textContent = "Clics: " + clics;
});
document.getElementById("unaVez").addEventListener("click", () => console.log("Solo una vez"), { once: true });
```

**Tu turno 3**
```js
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("tarde").addEventListener("click", () => {
        document.getElementById("salida3").textContent = "Ya existo";
    });
});
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Una variable `personas` y una función `mostrar()` que la escribe. Cada botón cambia la variable y llama a `mostrar()`. En el −1: `if (personas > 0) personas--;`. Ver `ej1_contador.html`.

**Ejercicio 2.** El manejador tiene que ser una función **con nombre** (`cambiar`) para poder quitarla después con `removeEventListener("click", cambiar)`. Ver `ej2_interruptor.html`.

**Ejercicio 3.** `B` · `dos`. El segundo `onclick` sobrescribe al primero; `uno` se añade y se quita; la flecha `dos` se queda. La propiedad `onclick` y los `addEventListener` conviven, y el `onclick` se registró antes.

**Preguntas.** 1) La función que se ejecuta cuando ocurre el evento. 2) Porque con paréntesis se **ejecuta** en ese momento y se asigna lo que devuelve. 3) Admite varios manejadores, separa HTML y JS y controla la propagación. 4) Porque cada flecha es una función distinta: no hay forma de pasar "la misma". 5) `DOMContentLoaded` espera solo al HTML; `load`, también a imágenes y estilos.
