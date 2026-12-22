# NF1 · RA3 · Parte 10 — Sesiones y almacenamiento en el navegador

HTTP **no tiene memoria**: cada vez que cambias de página, el servidor y el navegador "se olvidan" de ti. Para **recordar datos** entre páginas (quién eres, qué hay en el carrito, qué tema prefieres) el navegador ofrece tres mecanismos: **`sessionStorage`**, **`localStorage`** y **cookies**. Es la primera pregunta del repaso de NF1.

- **10-A:** Qué es una sesión.
- **10-B:** `sessionStorage` y `localStorage`.
- **10-C:** Cookies.
- **10-D:** Comparativa.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola y F12 → **Aplicación**, donde verás lo que guardas). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

> ⚠️ Las **cookies no funcionan** abriendo el archivo con doble clic (`file://`) en Chrome/Edge. Para el ejercicio de cookies usa **Live Server** (VS Code) o XAMPP (`http://localhost/...`). `sessionStorage` y `localStorage` sí funcionan con doble clic.

---

# 10-A · Qué es una sesión

## 1. Definición

Una **sesión** es el periodo de interacción de un usuario con una web, y el **mecanismo para almacenar información temporal** sobre él mientras navega. Sirve para:

- Mantener al usuario **identificado** (login) sin pedirle los datos en cada página.
- Recordar **preferencias** (idioma, tema oscuro).
- Guardar datos **entre páginas** (carrito, formulario en varios pasos).
- Controlar la interacción sin volver a pedir datos continuamente.

En el cliente, la información se guarda como pares **clave → valor**, siempre como **texto**.

---

# 10-B · Web Storage: `sessionStorage` y `localStorage`

## 2. La misma API para los dos

```js
sessionStorage.setItem("nombre", "Toni");      // GUARDAR (clave, valor)
let n = sessionStorage.getItem("nombre");      // LEER → "Toni" (o null si no existe)
sessionStorage.removeItem("nombre");           // BORRAR una clave
sessionStorage.clear();                        // BORRAR TODO
sessionStorage.length;                         // número de claves guardadas
```

Cambia `sessionStorage` por `localStorage` y funciona igual. **La única diferencia es cuánto duran los datos.**

| | `sessionStorage` | `localStorage` |
|---|---|---|
| Duración | Mientras la **pestaña** esté abierta. Al cerrarla, se borra. | **Permanente** hasta que se borre por código o el usuario limpie el navegador. |
| Compartido entre pestañas | **No** (cada pestaña tiene el suyo) | **Sí** (todas las pestañas del mismo sitio) |
| Capacidad | ~5 MB | ~5–10 MB |
| ¿Se envía al servidor? | **No** | **No** |

## 3. Ejemplo de clase: pasar un dato a otra página

```js
// pagina1.html
sessionStorage.setItem("Nombre", "Toni");
// <a href="pagina2.html">Ir a la página 2</a>

// pagina2.html
document.getElementById("mensaje").innerHTML = sessionStorage.getItem("Nombre");  // Toni
sessionStorage.removeItem("Nombre");

// pagina3.html
sessionStorage.getItem("Nombre");   // null → se borró en la página 2
```

> ✍️ **Tu turno 1** — Reproduce el ejemplo de clase con **dos páginas**: [`practica.html`](practica.html) y [`practica_pagina2.html`](practica_pagina2.html).
> 1. En el hueco 1 de `practica.html`: guarda en `sessionStorage` la clave `"jugador"` con tu nombre y en `localStorage` la clave `"club"` con `"Delta"`.
> 2. En `practica_pagina2.html`: muestra los dos valores en el párrafo `#datos`.
> 3. Abre la página 2 con el enlace. Después **cierra la pestaña**, abre `practica_pagina2.html` directamente: ¿qué valor ha desaparecido y por qué?

## 4. Guardar números y objetos

Todo se guarda como **texto**:

```js
localStorage.setItem("visitas", 5);
let v = localStorage.getItem("visitas");    // "5"  (string)
v = parseInt(v) + 1;                         // hay que convertir

// Objetos: convertir a texto JSON al guardar y volver a objeto al leer
const socio = { nombre: "Ana", nivel: 3 };
localStorage.setItem("socio", JSON.stringify(socio));            // '{"nombre":"Ana","nivel":3}'
const recuperado = JSON.parse(localStorage.getItem("socio"));    // objeto otra vez
```

> 📒
>
> - `setItem(clave, valor)` · `getItem(clave)` · `removeItem(clave)` · `clear()`.
> - `getItem` devuelve **`null`** si la clave no existe.
> - Todo se guarda como **string** → `parseInt` para números, `JSON.stringify` / `JSON.parse` para objetos.
> - **session** = la pestaña; **local** = para siempre.

> ✍️ **Tu turno 2** — En el hueco 2:
> 1. Guarda en `localStorage` la clave `"partidos"` con el valor `3`. Léela, súmale 1 **sin convertir** y muestra el resultado (`"31"`). Corrígelo con `parseInt`.
> 2. Guarda el objeto `{ nombre: "Ana", nivel: 3.5, pistas: [1, 4] }` con `JSON.stringify`, recupéralo con `JSON.parse` y muestra `recuperado.pistas[1]`.
> 3. Muestra cuántas claves tienes en `localStorage` (`length`), borra `"partidos"` con `removeItem` y vuelve a mostrar `length`.

---

# 10-C · Cookies

## 5. Qué son

Pequeños archivos de texto (**máx. ~4 KB**) que el navegador guarda y **envía al servidor en cada petición**. Por eso se usan para identificar al usuario en el servidor (sesión de login, analíticas, publicidad). Tienen **fecha de caducidad**.

```js
// Crear (o modificar) una cookie: "clave=valor; opciones"
document.cookie = "usuario=Ana; max-age=" + 60 * 60 * 24 * 7 + "; path=/";   // 7 días
document.cookie = "tema=oscuro; expires=Fri, 31 Dec 2027 23:59:59 GMT; path=/";

// Leer: document.cookie devuelve TODAS juntas en un texto
console.log(document.cookie);   // "usuario=Ana; tema=oscuro"

// Borrar: ponerle una caducidad pasada
document.cookie = "usuario=; max-age=0; path=/";
```

Para leer una cookie concreta hay que **trocear** el texto:

```js
function leerCookie(nombre) {
    for (let par of document.cookie.split("; ")) {
        let [clave, valor] = par.split("=");
        if (clave === nombre) return decodeURIComponent(valor);
    }
    return null;
}
```

- Sin `expires` ni `max-age` → **cookie de sesión** (se borra al cerrar el navegador).
- Con caducidad → **cookie persistente**.

> ✍️ **Tu turno 3** *(abre `practica.html` con Live Server o XAMPP)* — En el hueco 3: crea una cookie `idioma=es` que dure **1 hora** y otra `tema=oscuro` **sin caducidad**. Muestra `document.cookie` en la consola. Después usa la función `leerCookie` de arriba para leer solo `tema`, y borra `idioma`.

---

# 10-D · Comparativa

| | **sessionStorage** | **localStorage** | **Cookies** |
|---|---|---|---|
| Duración | Hasta cerrar la **pestaña** | **Indefinida** (hasta borrarla) | Hasta su **fecha de caducidad** (o cerrar el navegador si no tiene) |
| Capacidad | ~5 MB | ~5–10 MB | **~4 KB** |
| ¿Viaja al servidor? | No | No | **Sí, en cada petición** |
| Ámbito | Una pestaña | Todas las pestañas del sitio | Todo el sitio (según `path`/`domain`) |
| API | `setItem` / `getItem` | `setItem` / `getItem` | `document.cookie` (texto) |
| Uso típico | Datos de un proceso (formulario por pasos, carrito temporal) | Preferencias (tema, idioma), datos offline | Login / sesión en servidor, seguimiento |

> 📒 Frase resumen: *"`sessionStorage` dura mientras la pestaña está abierta, `localStorage` permanece hasta que se borra, y las cookies son pequeñas, tienen fecha de caducidad y se envían al servidor."*

**Seguridad:** nunca guardes contraseñas ni datos sensibles en el almacenamiento del navegador: el usuario (y cualquier script de la página) puede leerlos con F12.

> ✍️ **Tu turno 4** — Sin mirar, reproduce la tabla comparativa en tu cuaderno (duración, tamaño, ¿viaja al servidor?, uso típico) y escribe la **respuesta modelo** a: *"Explica qué es una sesión y cita las maneras de almacenar información temporal y sus diferencias de duración"*. Compárala con la frase resumen.

---

## 🎯 Preguntas típicas

- *"a) Explica qué es una sesión en el contexto del desarrollo web y para qué se utiliza. b) Cita las diferentes maneras de almacenar información temporal y explica sus diferencias en cuanto a duración."*
- Código: completar un `setItem`/`getItem` o decir qué muestra la página 3 si la 2 hizo `removeItem`.

---

## 📝 Ejercicios

### Ejercicio 1 · Login en dos páginas — `ej1_login.html` y `ej1_area.html`
`ej1_login.html`: un `input` para el nombre y un botón *"Entrar"*. Al pulsarlo, guarda el nombre en `sessionStorage` y redirige a `ej1_area.html` (`location.href`).
`ej1_area.html`: si hay nombre guardado, muestra *"Bienvenido/a, NOMBRE"* y un botón *"Cerrar sesión"* (borra la clave y vuelve al login). Si no hay nadie, muestra *"No has iniciado sesión"* con un enlace al login.

### Ejercicio 2 · Contador de visitas — `ej2_visitas.html`
Cuenta cuántas veces has abierto la página: con `localStorage` (total histórico) y con `sessionStorage` (en esta pestaña). Botón para **reiniciar** los contadores. Cierra la pestaña, vuelve a abrir la página y compara.

### Ejercicio 3 · Preferencias con objeto JSON — `ej3_preferencias.html`
Un formulario con nombre, tema (claro/oscuro) y pista favorita (1–6). Al guardar, almacena **un objeto** en `localStorage` con `JSON.stringify`. Al cargar la página, si hay preferencias, rellénalas y aplica el tema (`document.body.style.background`).

### Ejercicio 4 · Cookie de aviso — `ej4_cookie.html` *(con Live Server)*
Muestra un aviso *"Usamos cookies"* con un botón *"Aceptar"*. Al aceptar, crea la cookie `aviso=aceptado` durante 30 días y oculta el aviso. Si la cookie existe al cargar, el aviso no se muestra.

---

## 🧪 Experimentos

1. F12 → pestaña **Aplicación** (*Application*) → **Almacenamiento local** / **de sesión** / **Cookies**. Ahí ves y puedes borrar a mano todo lo que guardan los ejercicios.
2. Abre `ej2_visitas.html` en **dos pestañas**: el contador de `localStorage` es compartido, el de `sessionStorage` no.
3. Guarda un objeto **sin** `JSON.stringify`: `localStorage.setItem("x", {a: 1})` y léelo. Sale `"[object Object]"`.

---

## ❓ Preguntas

1. ¿Por qué hacen falta las sesiones si ya existe HTTP?
2. ¿Qué diferencia hay entre `sessionStorage` y `localStorage`?
3. ¿Qué devuelve `getItem` si la clave no existe?
4. ¿Cuál de los tres mecanismos se envía al servidor?
5. ¿Cómo guardarías un objeto en `localStorage`?

---

## ✅ Conclusiones

- **Sesión** = recordar datos del usuario mientras navega.
- `sessionStorage` (pestaña) y `localStorage` (permanente): `setItem`, `getItem`, `removeItem`, `clear`.
- Cookies: 4 KB, caducidad, **viajan al servidor**.
- Todo es **texto**: `parseInt` y `JSON.stringify`/`JSON.parse`.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1.**
```js
// practica.html
sessionStorage.setItem("jugador", "Ana");
localStorage.setItem("club", "Delta");

// practica_pagina2.html
document.getElementById("datos").innerHTML =
    "Jugador: " + sessionStorage.getItem("jugador") + " · Club: " + localStorage.getItem("club");
```
Al cerrar la pestaña desaparece `jugador` (sale `null`): `sessionStorage` vive solo mientras la pestaña está abierta. `club` sigue ahí porque `localStorage` es permanente.

**Tu turno 2.**
```js
localStorage.setItem("partidos", 3);
let p = localStorage.getItem("partidos");
console.log(p + 1);              // "31" → es un string
console.log(parseInt(p) + 1);    // 4

localStorage.setItem("socio", JSON.stringify({ nombre: "Ana", nivel: 3.5, pistas: [1, 4] }));
const recuperado = JSON.parse(localStorage.getItem("socio"));
console.log(recuperado.pistas[1]);   // 4

console.log(localStorage.length);
localStorage.removeItem("partidos");
console.log(localStorage.length);    // una menos
```

**Tu turno 3.**
```js
document.cookie = "idioma=es; max-age=3600; path=/";
document.cookie = "tema=oscuro; path=/";          // sin caducidad → cookie de sesión
console.log(document.cookie);                    // "idioma=es; tema=oscuro"
console.log(leerCookie("tema"));                 // "oscuro"
document.cookie = "idioma=; max-age=0; path=/";  // borrar
```

**Tu turno 4.** Ver la tabla de 10-D y la respuesta de la pregunta 3.1 en `repaso/preguntas/NF1/RA3_preguntas.md`.

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Login: `sessionStorage.setItem("usuario", nombre); location.href = "ej1_area.html";`. Área: `let u = sessionStorage.getItem("usuario"); if (u) {...} else {...}`. Cerrar sesión: `removeItem` + `location.href = "ej1_login.html"`.

**Ejercicio 2.** `let total = parseInt(localStorage.getItem("visitas")) || 0;` (si no existe, `parseInt(null)` es `NaN`, que es falsy → 0). Sumar 1 y volver a guardar.

**Ejercicio 3.** Guardar: `localStorage.setItem("prefs", JSON.stringify({ nombre, tema, pista }))`. Cargar: `const prefs = JSON.parse(localStorage.getItem("prefs"))` y, si no es `null`, rellenar los `input`.

**Ejercicio 4.** `document.cookie = "aviso=aceptado; max-age=" + 60*60*24*30 + "; path=/"`. Al cargar: `if (document.cookie.includes("aviso=aceptado")) ocultar`.

**Preguntas.** 1) Porque HTTP no guarda estado entre peticiones. 2) `sessionStorage` se borra al cerrar la pestaña y no se comparte; `localStorage` persiste y se comparte entre pestañas del mismo sitio. 3) `null`. 4) Las cookies. 5) `localStorage.setItem("clave", JSON.stringify(objeto))`.
