# NF3 · RA5 · Parte 06 — Validar formularios con expresiones regulares

Ya sabes leer formularios y escribir patrones. Ahora los juntas: comprobar cada campo con una expresión regular, **ayudar al usuario** a escribir bien los datos y no dejar enviar el formulario hasta que todo sea correcto.

- **06-A:** `pattern` frente a JavaScript.
- **06-B:** Una función para validar cualquier campo.
- **06-C:** Ayudar al usuario y transformar lo que escribe.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 06-A · `pattern` frente a JavaScript

## 1. Dos formas de usar el mismo patrón

```html
<!-- 1. Con el atributo pattern: lo comprueba el navegador al enviar -->
<input id="cp" pattern="\d{5}" title="5 cifras" required>
```

```js
// 2. Con JavaScript: lo compruebas tú, cuando quieras
const cp = document.getElementById("cp");
if (/^\d{5}$/.test(cp.value)) {
    console.log("Código postal correcto");
}
```

| | Atributo `pattern` | JavaScript (`test`) |
|---|---|---|
| Cuándo comprueba | Al enviar | Cuando tú digas: al escribir, al salir, al enviar |
| Anclas `^` `$` | Implícitas: siempre el valor entero | **Hay que ponerlas** |
| Mensajes | El del navegador + `title` | Los que tú escribas, donde quieras |
| Lógica extra | No | Sí: comparar dos campos, transformar el texto… |

**Ojo:** en `pattern` se escribe solo el patrón, **sin barras ni flags**.

## 2. Patrones habituales

| Dato | Patrón | Válido |
|---|---|---|
| Código postal | `^\d{5}$` | `08013` |
| DNI | `^\d{8}[A-Z]$` | `12345678Z` |
| NIE | `^[XYZ]\d{7}[A-Z]$` | `X1234567L` |
| Teléfono móvil | `^[67]\d{8}$` | `600123456` |
| Correo (básico) | `^[\w.-]+@[\w-]+\.[a-z]{2,}$` | `eva.ruiz@club.es` |
| Fecha `dd/mm/aaaa` | `^\d{2}\/\d{2}\/\d{4}$` | `21/12/2026` |
| Nombre (letras y espacios, 5-100) | `^[\p{L} ]{5,100}$` con flag `u` | `Desarrollo web` |
| Código de curso | `^[A-Z]{3}\d{3}\/\d{2}$` | `DAW001/25` |
| Contraseña segura | `^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$` | `Pala2026` |

La contraseña usa `(?=.*X)`: "en algún sitio hay una X". Cada uno es una condición; el `.{8,}` final exige la longitud.

---

# 06-B · Una función para validar cualquier campo

## 3. Validar al salir del campo

En lugar de repetir el mismo código para cada campo, una función recibe el campo, el patrón y el mensaje:

```js
function validar(campo, patron, mensaje) {
    const error = document.getElementById("error-" + campo.id);   // <span id="error-cp">
    const correcto = patron.test(campo.value.trim());
    error.textContent = correcto ? "" : mensaje;
    campo.classList.toggle("incorrecto", !correcto);              // clase CSS en rojo
    return correcto;
}

const cp = document.getElementById("cp");
cp.addEventListener("blur", () => validar(cp, /^\d{5}$/, "El código postal son 5 cifras"));
```

`classList.toggle(clase, condicion)` añade la clase si la condición es `true` y la quita si es `false`.

## 4. Guardar las reglas en un objeto

Si hay muchos campos, se guardan las reglas juntas y se recorren:

```js
const reglas = {
    nombre: { patron: /^[\p{L} ]{3,40}$/u, mensaje: "Solo letras, de 3 a 40" },
    cp:     { patron: /^\d{5}$/,           mensaje: "5 cifras" },
    movil:  { patron: /^[67]\d{8}$/,       mensaje: "9 cifras, empieza por 6 o 7" }
};

for (const id in reglas) {
    const campo = document.getElementById(id);
    campo.addEventListener("blur", () => validar(campo, reglas[id].patron, reglas[id].mensaje));
}
```

## 5. Al enviar: todo o nada

```js
form.addEventListener("submit", (e) => {
    e.preventDefault();
    let todoBien = true;
    for (const id in reglas) {
        const ok = validar(document.getElementById(id), reglas[id].patron, reglas[id].mensaje);
        if (!ok) todoBien = false;            // NO se sale del bucle: así se marcan todos los errores
    }
    if (todoBien) {
        console.log("Formulario correcto");
    }
});
```

> 📒
>
> - Para validar con JavaScript: `^…$` + `test` + un mensaje junto al campo.
> - Valida al **salir** (`blur`) o **mientras escribe** (`input`), y otra vez al **enviar**.
> - Una función `validar(campo, patron, mensaje)` y un objeto de reglas evitan repetir código.

> ✍️ **Tu turno 1** — En el hueco 1 hay un formulario con nombre, móvil y código postal, cada uno con un `<span id="error-…">`. Escribe la función `validar` y úsala en el `blur` de los tres campos.

> ✍️ **Tu turno 2** — Completa el hueco 2: al enviar, valida los tres campos (que se marquen **todos** los errores) y, solo si están bien, muestra *"Datos correctos"* en `#salida2`.

---

# 06-C · Ayudar al usuario y transformar el texto

## 6. Que el usuario sepa qué escribir

| Recurso | Ejemplo |
|---|---|
| `placeholder` con un ejemplo | `placeholder="DAW001/25"` |
| `title` (sale al pasar el ratón y en el error de `pattern`) | `title="3 letras, 3 cifras, / y el año"` |
| Un texto de ayuda bajo el campo | `<small>Ejemplo: DAW001/25</small>` |
| Mensaje de error concreto | *"Faltan las dos cifras del año"* mejor que *"Error"* |
| Indicador visual | Borde verde o rojo, un ✓ al lado |
| `maxlength` | No deja escribir de más |

## 7. Transformar mientras escribe o al salir

```js
// Código siempre en mayúsculas, mientras escribe
codigo.addEventListener("input", () => {
    codigo.value = codigo.value.toUpperCase();
});

// Nombre: primera letra en mayúscula y el resto como esté, al salir
nombre.addEventListener("blur", () => {
    const limpio = nombre.value.trim().replace(/\s+/g, " ");
    nombre.value = limpio.charAt(0).toUpperCase() + limpio.slice(1);
});
// "  desarrollo   web entorno cliente" → "Desarrollo web entorno cliente"
```

## 8. Requisitos de una contraseña en vivo

Mostrar cada condición y marcarla según se cumple ayuda mucho más que un único "contraseña no válida":

```js
const requisitos = [
    { id: "r-largo", patron: /.{8,}/ },
    { id: "r-mayus", patron: /[A-Z]/ },
    { id: "r-cifra", patron: /\d/ }
];

clave.addEventListener("input", () => {
    requisitos.forEach(r => {
        const li = document.getElementById(r.id);
        li.style.color = r.patron.test(clave.value) ? "green" : "gray";
    });
});
```

> ✍️ **Tu turno 3** — En el hueco 3 hay un campo para el código de un curso con el formato `DAW001/25` (3 letras, 3 cifras, una barra y 2 cifras del año). Haz que:
> 1. Se pase a mayúsculas **mientras se escribe**.
> 2. Debajo, un texto diga *"Faltan X caracteres"* mientras tenga menos de 9, y *"Formato correcto"* o *"Formato incorrecto: ej. DAW001/25"* cuando tenga 9.

---

## 🎯 Preguntas típicas

- *"Escribe una expresión regular que solo permita códigos de 9 caracteres: tres letras, tres números, el símbolo / y dos números del año."* → `/^[A-Z]{3}\d{3}\/\d{2}$/`.
- *"Escribe una expresión regular para un nombre que solo admita letras, con una longitud entre 5 y 100."*
- *"¿Cómo ayudarías al usuario a introducir correctamente los datos?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Registro en la web del club — `ej1_registro.html`
Usuario (letras, cifras y `_`, de 4 a 15), correo, móvil, contraseña con requisitos en vivo y **repetir contraseña** (debe coincidir). Cada campo se valida al salir y otra vez al enviar; los errores aparecen bajo cada campo. Si todo está bien, se muestra *"Bienvenido/a, usuario"*.

### Ejercicio 2 · Alta de un curso — `ej2_curso.html`
Código (`DAW001/25`, en mayúsculas mientras se escribe) y nombre (solo letras y espacios, de 5 a 100, con la primera letra en mayúscula al salir). Ayuda con `placeholder`, `title` y un texto bajo cada campo. Los campos resaltan su fondo al tener el foco. Los cursos válidos se añaden a una lista y no se admiten códigos repetidos.

### Ejercicio 3 · En papel
Escribe un patrón para cada caso:
1. Una matrícula española actual: 4 cifras y 3 consonantes mayúsculas (sin vocales ni Ñ ni Q).
2. Un precio con dos decimales opcionales: `12`, `12.5`, `12.50`.
3. Una hora válida de `00:00` a `23:59`.

---

## 🧪 Experimentos

1. En el Tu turno 1, quita el `^` del patrón del móvil y prueba con `abc600123456`.
2. Pon `pattern="^\d{5}$"` y `pattern="\d{5}"` en dos campos: ¿hay alguna diferencia?
3. En el `submit`, cambia el bucle para que haga `return` al primer error. ¿Qué mensajes se ven ahora?

---

## ❓ Preguntas

1. ¿Por qué en JavaScript hay que poner `^` y `$` y en `pattern` no?
2. ¿Qué ventaja tiene validar con JavaScript frente al atributo `pattern`?
3. ¿Por qué no hay que salir del bucle al primer error en el `submit`?
4. ¿Qué significa `(?=.*\d)` en el patrón de la contraseña?
5. Cita tres formas de ayudar al usuario a rellenar bien un campo.

---

## ✅ Conclusiones

- Mismo patrón, dos sitios: `pattern` (el navegador, al enviar) o `test` (tú, cuando quieras).
- Validar al salir, en vivo y al enviar; mensajes junto al campo.
- Ayudar con `placeholder`, `title`, textos de ayuda y transformaciones (`toUpperCase`, capitalizar).

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
function validar(campo, patron, mensaje) {
    const error = document.getElementById("error-" + campo.id);
    const correcto = patron.test(campo.value.trim());
    error.textContent = correcto ? "" : mensaje;
    campo.classList.toggle("incorrecto", !correcto);
    return correcto;
}

const reglas = {
    nombre: { patron: /^[\p{L} ]{3,40}$/u, mensaje: "Solo letras y espacios, de 3 a 40" },
    movil: { patron: /^[67]\d{8}$/, mensaje: "9 cifras, empezando por 6 o 7" },
    cp: { patron: /^\d{5}$/, mensaje: "5 cifras" }
};
for (const id in reglas) {
    const campo = document.getElementById(id);
    campo.addEventListener("blur", () => validar(campo, reglas[id].patron, reglas[id].mensaje));
}
```

**Tu turno 2**
```js
document.getElementById("formulario").addEventListener("submit", (e) => {
    e.preventDefault();
    let todoBien = true;
    for (const id in reglas) {
        if (!validar(document.getElementById(id), reglas[id].patron, reglas[id].mensaje)) todoBien = false;
    }
    document.getElementById("salida2").textContent = todoBien ? "Datos correctos" : "";
});
```

**Tu turno 3**
```js
const codigo = document.getElementById("codigo");
const ayuda = document.getElementById("ayuda");
codigo.addEventListener("input", () => {
    codigo.value = codigo.value.toUpperCase();
    const faltan = 9 - codigo.value.length;
    if (faltan > 0) ayuda.textContent = "Faltan " + faltan + " caracteres";
    else ayuda.textContent = /^[A-Z]{3}\d{3}\/\d{2}$/.test(codigo.value) ? "Formato correcto" : "Formato incorrecto: ej. DAW001/25";
});
```
(Con `maxlength="9"` en el HTML no se puede escribir más.)

## 🧭 Soluciones paso a paso

**Ejercicio 1.** Reglas en un objeto y la función `validar`. La de repetir contraseña no es un patrón: se compara con `===` en una función aparte. Ver `ej1_registro.html`.

**Ejercicio 2.** Los cursos se guardan en un array; antes de añadir, `cursos.some(c => c.codigo === codigo)` comprueba si ya existe. Ver `ej2_curso.html`.

**Ejercicio 3.** 1) `/^\d{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/` · 2) `/^\d+(\.\d{1,2})?$/` · 3) `/^([01]\d|2[0-3]):[0-5]\d$/`.

**Preguntas.** 1) Porque `pattern` siempre compara con el valor entero; `test`, si no hay anclas, acepta que el patrón aparezca en cualquier parte. 2) Decides cuándo validar, escribes los mensajes y puedes añadir lógica (comparar campos, transformar). 3) Para marcar todos los errores a la vez. 4) "En algún sitio hay una cifra", sin consumir caracteres. 5) `placeholder` con un ejemplo, `title`, texto de ayuda, mensajes concretos, colores, `maxlength`.
