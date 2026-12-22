# Más preguntas · RA5 · Eventos y formularios

Preguntas nuevas para seguir practicando este RA. Continúan la numeración de las [preguntas del RA5](../../preguntas/NF3/RA5_preguntas.md) y las hay de todos los tipos: test, verdadero o falso, rellenar huecos, teoría, «¿qué muestra?», completar, buscar el error y escribir el código. Las **soluciones están al final**.

---

## Test

**5.14** Elige la respuesta correcta.
1. ¿Qué método impide que un formulario se envíe y recargue la página?
   a) `e.stopPropagation()` · b) `e.preventDefault()` · c) `return true` · d) `e.cancel()`
2. ¿Qué propiedad del evento indica el elemento en el que **se hizo** clic?
   a) `e.currentTarget` · b) `e.target` · c) `this.parent` · d) `e.source`
3. ¿Qué evento salta **cada vez que se escribe** una letra en un `<input>`?
   a) `change` · b) `input` · c) `submit` · d) `blur`
4. ¿Qué evento salta cuando un campo **pierde el foco**?
   a) `focus` · b) `blur` · c) `leave` · d) `out`
5. ¿Qué propiedad da la tecla pulsada en un evento `keydown`?
   a) `e.target` · b) `e.key` · c) `e.char` · d) `e.button`
6. ¿Qué evento salta cuando el HTML se ha leído y el DOM está listo (sin esperar a las imágenes)?
   a) `load` · b) `DOMContentLoaded` · c) `ready` · d) `start`
7. ¿En qué orden se recorre la fase de **burbuja**?
   a) De la ventana al elemento · b) **Del elemento hacia arriba**, hasta la ventana · c) Solo en el elemento · d) Al azar
8. ¿Qué tercer argumento de `addEventListener` hace que el manejador se ejecute **una sola vez**?
   a) `{ capture: true }` · b) `{ once: true }` · c) `true` · d) `{ single: true }`
9. ¿Qué atributo de HTML5 hace obligatorio un campo?
   a) `needed` · b) `required` · c) `mandatory` · d) `pattern`
10. ¿Qué devuelve `/^\d{3}$/.test("1234")`?
    a) `true` · b) `false` · c) `"123"` · d) `null`
11. ¿Qué significa `\s` en una expresión regular?
    a) Una letra · b) Un **espacio** (o tabulador, salto de línea) · c) Un símbolo · d) Una cifra
12. ¿Qué modificador hace que la expresión **no distinga mayúsculas**?
    a) `g` · b) `i` · c) `m` · d) `u`
13. ¿Qué método da el mensaje de error personalizado de un campo para la validación de HTML5?
    a) `setCustomValidity` · b) `setError` · c) `alertError` · d) `validate`
14. ¿Qué propiedad de un `<input type="checkbox">` dice si está marcado?
    a) `value` · b) `checked` · c) `selected` · d) `active`

## Verdadero o falso

**5.15** Indica si es verdadero (V) o falso (F) y corrige las falsas.
1. Con `addEventListener` se le pasa la función **sin paréntesis**.
2. Para quitar un manejador con `removeEventListener` hace falta la misma función (no una flecha nueva).
3. `e.target` y `e.currentTarget` son siempre el mismo elemento.
4. `stopPropagation` impide la acción por defecto del navegador.
5. El evento `change` de un `<input type="text">` salta al cambiar el valor y salir del campo.
6. `this` dentro de una función flecha usada como manejador es el elemento.
7. En una expresión regular, `+` significa "una o más veces".
8. `[^0-9]` significa "una cifra".
9. `^` y `$` obligan a que la expresión ocupe todo el texto.
10. El atributo `novalidate` del `<form>` desactiva la validación de HTML5.
11. `input.value` devuelve un número si el campo es `type="number"`.
12. La delegación de eventos aprovecha la fase de burbuja.

## Teoría

**5.16** Explica los tres modelos de registro de eventos (en línea en el HTML, propiedad `on…` y `addEventListener`), con un ejemplo y una ventaja o inconveniente de cada uno.

**5.17** Explica qué es el **objeto evento** y cita seis de sus propiedades o métodos.

**5.18** Explica las fases de **captura**, **objetivo** y **burbuja** con un dibujo de tres elementos anidados.

**5.19** Explica la diferencia entre `preventDefault()` y `stopPropagation()` con un ejemplo de cada uno.

**5.20** ¿Cómo se leen los valores de un formulario con JavaScript? Explica cómo obtener el valor de un campo de texto, un `select`, un grupo de `radio` y un `checkbox`.

**5.21** Explica la **API de validación** de HTML5: `checkValidity()`, `validity` (`valueMissing`, `patternMismatch`, `tooShort`…), `validationMessage` y `setCustomValidity()`.

**5.22** Haz una tabla con los símbolos más usados de las expresiones regulares: `^ $ . \d \w \s [abc] [^abc] * + ? {n} {n,m} ( ) |`.

**5.23** Explica los métodos `test`, `match`, `replace` y `split` con expresiones regulares, y para qué sirve el modificador `g`.

**5.24** ¿Por qué no basta con validar en el cliente? ¿Qué ventajas tiene validar con JavaScript además de con HTML5?

**5.25** Explica las pseudoclases CSS `:valid`, `:invalid`, `:focus` y `:required` y cómo ayudan a mostrar errores.

## ¿Qué muestra?

**5.26** ¿Qué devuelve cada línea?
```js
console.log(/^[A-Z]{2}-\d{4}$/.test("PA-1234"));
console.log(/^[A-Z]{2}-\d{4}$/.test("pa-1234"));
console.log(/^[A-Z]{2}-\d{4}$/i.test("pa-1234"));
console.log(/\d+/.test("Pista 3"));
console.log(/^\d+$/.test("Pista 3"));
console.log(/^.{3,5}$/.test("hola"));
```

**5.27** ¿Qué devuelve cada línea?
```js
const texto = "Pista 1: 12 €, pista 2: 15 €";
console.log(texto.match(/\d+/));
console.log(texto.match(/\d+/g));
console.log(texto.replace(/pista/gi, "P"));
console.log("a, b ,c".split(/\s*,\s*/));
console.log("2026-12-22".replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1"));
```

**5.28** ¿Qué se muestra en la consola al hacer clic en el `<span>`?
```html
<div id="caja"><p id="parrafo"><span id="texto">Clic</span></p></div>
<script>
    document.getElementById("caja").addEventListener("click", () => console.log("div"));
    document.getElementById("parrafo").addEventListener("click", () => console.log("p"));
    document.getElementById("texto").addEventListener("click", () => console.log("span"));
    document.getElementById("caja").addEventListener("click", () => console.log("div captura"), true);
</script>
```

**5.29** Con el mismo HTML, ¿qué se muestra al hacer clic en el `<span>`?
```js
document.getElementById("caja").addEventListener("click", function (e) {
    console.log(e.target.id, e.currentTarget.id, this.id);
});
```

**5.30** ¿Qué se muestra al pulsar el botón tres veces?
```js
const boton = document.getElementById("boton");
let clics = 0;
function contar() {
    clics++;
    console.log("Clic", clics);
    if (clics === 2) boton.removeEventListener("click", contar);
}
boton.addEventListener("click", contar);
```

**5.31** El usuario escribe `abc` en el campo y después sale de él. ¿Cuántas veces se escribe *"input"* y cuántas *"change"*?
```js
campo.addEventListener("input", () => console.log("input"));
campo.addEventListener("change", () => console.log("change"));
```

## Completa

**5.32** Completa para que el formulario no se envíe si el nombre está vacío.
```js
document.getElementById("formulario").addEventListener("______", (e) => {
    const nombre = document.getElementById("nombre").value.______();
    if (nombre === "") {
        e.______();
        alert("Escribe tu nombre");
    }
});
```

**5.33** Completa la expresión regular de un código postal español (cinco cifras que empiezan por 0-4 o por 5 seguido de 0-2).
```js
const cp = /^(______\d{4}|5[0-2]\d{3})$/;
```

**5.34** Completa para mostrar la tecla pulsada y, si es `Enter`, enviar el mensaje.
```js
document.addEventListener("______", (e) => {
    console.log(e.______);
    if (e.key === "______") enviar();
});
```

**5.35** Completa la delegación para borrar el `<li>` cuando se pulse su botón con clase `borrar`.
```js
lista.addEventListener("click", (e) => {
    if (e.target.______.contains("borrar")) {
        e.target.______("li").remove();
    }
});
```

## Busca el error

**5.36** La alerta sale al cargar la página y no al pulsar el botón. ¿Por qué?
```js
boton.addEventListener("click", alert("Hola"));
```

**5.37** El `removeEventListener` no quita el manejador. ¿Por qué?
```js
boton.addEventListener("click", () => console.log("clic"));
boton.removeEventListener("click", () => console.log("clic"));
```

**5.38** La expresión debería aceptar solo DNI (`12345678Z`) pero acepta `"xx12345678Zxx"`. Corrígela.
```js
const dni = /\d{8}[A-Z]/;
```

**5.39** La validación nunca da error aunque el campo esté vacío. ¿Por qué?
```js
const edad = document.getElementById("edad");
if (edad === "") alert("Falta la edad");
```

## Escribe el código

**5.40** Escribe un contador de caracteres para un `<textarea>` de máximo 140: muestra *"N / 140"* mientras se escribe y pone el texto en rojo si pasa de 120.

**5.41** Escribe la validación de una contraseña con una expresión regular: al menos 8 caracteres, una mayúscula, una minúscula y una cifra. Muestra *"Segura"* o *"Débil"* mientras se escribe.

**5.42** Escribe un formulario de reserva que valide con JavaScript: nombre (mínimo 3 letras), correo (expresión regular), teléfono (9 cifras que empiezan por 6, 7, 8 o 9) y pista (`select` obligatorio). Si hay errores, muestra cada uno bajo su campo; si no, muestra *"Reserva enviada"*.

**5.43** Escribe un script que cambie el color de fondo de una casilla de un tablero al pasar el ratón por encima y lo devuelva al salir, usando delegación en el contenedor.

**5.44** Escribe un juego de teclado: al pulsar las flechas, un `div` cuadrado se mueve 10 px en esa dirección (`position: absolute`).


## Rellena los huecos

**5.45** Para escuchar un evento se usa ______ y para dejar de escucharlo, ______.

**5.46** El evento ______ salta al enviar un formulario; para impedir el envío se llama a ______.

**5.47** En la fase de ______ el evento baja desde la ventana hasta el elemento; en la de ______ sube desde el elemento hasta la ventana.

**5.48** `e.______` es el elemento donde ocurrió el evento y `e.______`, el que tiene el manejador.

**5.49** En una expresión regular, `\d` equivale a ______ y `\w` a ______.

**5.50** El cuantificador ______ significa "cero o una vez" y ______, "cero o más veces".

**5.51** El atributo de HTML5 ______ obliga a que el valor de un campo cumpla una expresión regular.

**5.52** Los eventos ______ y ______ saltan al pulsar y al soltar una tecla.

## Más «¿qué muestra?»

**5.53** ¿Qué muestra?
```js
const r = /^(\d{2})\/(\d{2})\/(\d{4})$/;
const m = "16/01/2027".match(r);
console.log(m[0], m[1], m[3], m.length);
```

**5.54** ¿Qué muestra?
```js
console.log("aaa".replace(/a/, "b"));
console.log("aaa".replace(/a/g, "b"));
console.log("Hola Mundo".match(/[A-Z]/g));
```

**5.55** ¿Qué muestra?
```js
const tel = /^[679]\d{8}$/;
["612345678", "512345678", "61234567", "912 345 678"].forEach(t => console.log(t, tel.test(t)));
```

**5.56** ¿Qué muestra?
```js
console.log(/colou?r/.test("color"), /colou?r/.test("colour"));
console.log(/^ab*c$/.test("ac"), /^ab+c$/.test("ac"));
```

**5.57** ¿Qué muestra?
```js
console.log("12-34-56".split(/-/));
console.log("uno  dos   tres".split(/\s+/));
console.log("a1b2c3".replace(/\d/g, ""));
```

**5.58** ¿Qué pasa al hacer clic en el enlace?
```html
<a href="https://ejemplo.com" id="enlace">Ir</a>
<script>
    document.getElementById("enlace").addEventListener("click", e => {
        e.preventDefault();
        console.log("Clic en", e.target.textContent);
    });
</script>
```

**5.59** ¿Qué se muestra al pulsar el botón?
```html
<div id="tarjeta"><button id="borrar">Borrar</button></div>
<script>
    document.getElementById("tarjeta").addEventListener("click", () => console.log("Abrir tarjeta"));
    document.getElementById("borrar").addEventListener("click", e => {
        e.stopPropagation();
        console.log("Borrar");
    });
</script>
```

**5.60** ¿Qué se muestra al pulsar el botón?
```js
boton.addEventListener("click", () => console.log("A"));
boton.addEventListener("click", () => console.log("B"));
boton.onclick = () => console.log("C");
boton.onclick = () => console.log("D");
```

**5.61** El usuario mantiene pulsada la tecla *Mayús* izquierda y pulsa la `a`. ¿Qué se muestra?
```js
document.addEventListener("keydown", e => console.log(e.key, e.shiftKey, e.code));
```

## Más para completar

**5.62** Completa la expresión de una matrícula española `1234 BCD` (cuatro cifras, un espacio y tres consonantes mayúsculas).
```js
const matricula = /^\d{______} [BCDFGHJKLMNPRSTVWXYZ]{______}$/;
```

**5.63** Completa para mostrar el mensaje de error del navegador si el campo no es válido.
```js
if (!campo.______()) {
    error.textContent = campo.______;
}
```

**5.64** Completa para leer el `radio` marcado del grupo `nivel`.
```js
const nivel = document.querySelector('input[name="nivel"]:______').value;
```

**5.65** Completa para que el manejador se ejecute en la fase de captura y una sola vez.
```js
caja.addEventListener("click", f, { ______: true, ______: true });
```

**5.66** Completa el campo de edad obligatorio entre 18 y 99.
```html
<input type="______" name="edad" ______ min="______" max="99">
```

## Más errores

**5.67** El formulario se envía aunque no sea válido. ¿Por qué?
```js
formulario.addEventListener("submit", () => {
    if (!valido) return false;
});
```

**5.68** La expresión acepta `"eva@clubXes"` como correo válido. ¿Por qué?
```js
const correo = /^\w+@\w+.\w+$/;
```

**5.69** El contador de caracteres solo se actualiza al salir del campo. ¿Por qué?
```js
campo.addEventListener("change", () => contador.textContent = campo.value.length);
```

**5.70** Sale *"addEventListener is not a function"*. ¿Por qué? Da dos soluciones.
```js
document.querySelectorAll(".pista").addEventListener("click", reservar);
```

## Más código

**5.71** Escribe un formulario de registro con dos campos de contraseña: si no coinciden, usa `setCustomValidity` para que el navegador muestre *"Las contraseñas no coinciden"* y no deje enviarlo.

**5.72** Escribe una función `validarDNI(dni)` que compruebe el formato (8 cifras y una letra) y que la letra sea la correcta: `"TRWAGMYFPDXBNJZSQVHLCKE"[numero % 23]`.

**5.73** Escribe un script que muestre en un párrafo las coordenadas del ratón dentro de un `div` mientras se mueve por encima (`offsetX` y `offsetY`).

**5.74** Escribe un atajo de teclado: *Ctrl + S* guarda el texto de un `<textarea>` en `localStorage` sin que el navegador abra el diálogo de *Guardar como*.

---

# ✅ Soluciones

**5.14** 1-b · 2-b · 3-b · 4-b · 5-b · 6-b · 7-b · 8-b · 9-b · 10-b · 11-b · 12-b · 13-a · 14-b.

**5.15**
1. **V.** Con paréntesis se ejecutaría al momento y se pasaría su resultado.
2. **V.**
3. **F.** `target` es el elemento donde se hizo clic; `currentTarget`, el que tiene el manejador. Coinciden solo si se hace clic en ese mismo elemento.
4. **F.** Detiene la **propagación**; la acción por defecto se impide con `preventDefault`.
5. **V.**
6. **F.** Las flechas no tienen `this` propio: se usa `e.currentTarget`.
7. **V.**
8. **F.** Significa "cualquier carácter que **no** sea una cifra".
9. **V.**
10. **V.**
11. **F.** `value` siempre es texto; para el número se usa `Number(input.value)` o `input.valueAsNumber`.
12. **V.**

**5.16** **En línea:** `<button onclick="guardar()">` (rápido, pero mezcla HTML y JavaScript). **Propiedad:** `boton.onclick = guardar;` (separa el código, pero solo admite **un** manejador por evento). **`addEventListener`:** `boton.addEventListener("click", guardar);` (admite varios manejadores, se pueden quitar y elegir la fase; es el recomendado).

**5.17** Es el objeto que el navegador pasa al manejador con la información de lo que ha pasado. `type` (tipo de evento), `target` (elemento origen), `currentTarget` (elemento del manejador), `key` (tecla), `clientX`/`clientY` (posición del ratón), `preventDefault()` y `stopPropagation()`.

**5.18** Al hacer clic en un `span` dentro de un `p` dentro de un `div`: **captura** → el evento baja `window → document → div → p`; **objetivo** → llega al `span`; **burbuja** → sube `p → div → document → window`. Por defecto los manejadores se ejecutan en la burbuja; con `true` (o `{ capture: true }`), en la captura.

**5.19** `preventDefault()` cancela la acción **por defecto** del navegador: que un formulario se envíe o que un enlace navegue (`e.preventDefault()` en el `submit`). `stopPropagation()` impide que el evento **siga subiendo** a los elementos padre: un clic en un botón dentro de una tarjeta clicable que no debe abrir la tarjeta.

**5.20** Texto: `document.getElementById("nombre").value`. `select`: `select.value` (el `value` de la opción elegida). `radio`: `document.querySelector('input[name="nivel"]:checked').value` (o `null` si no hay ninguno). `checkbox`: `casilla.checked` (`true`/`false`). Con `new FormData(form)` también se pueden leer todos a la vez.

**5.21** `campo.checkValidity()` devuelve `true` si el campo (o `form.checkValidity()` el formulario entero) cumple sus atributos. `campo.validity` dice qué falla: `valueMissing` (`required` vacío), `patternMismatch` (no cumple `pattern`), `tooShort` (`minlength`), `typeMismatch` (correo mal escrito), `rangeUnderflow`… `validationMessage` es el mensaje del navegador. `setCustomValidity("texto")` pone un error propio (y `""` lo quita).

**5.22**

| Símbolo | Significado |
|---|---|
| `^` / `$` | Inicio / final del texto |
| `.` | Cualquier carácter |
| `\d` / `\w` / `\s` | Cifra / letra, cifra o `_` / espacio |
| `[abc]` / `[^abc]` | Uno de esos / cualquiera menos esos |
| `*` / `+` / `?` | 0 o más / 1 o más / 0 o 1 |
| `{n}` / `{n,m}` | Exactamente n / entre n y m |
| `( )` / `\|` | Grupo / "o" |

**5.23** `regex.test(texto)` → `true`/`false`. `texto.match(regex)` → la coincidencia (o todas con `g`) o `null`. `texto.replace(regex, nuevo)` → cambia la coincidencia (todas con `g`). `texto.split(regex)` → corta el texto donde coincide. El modificador `g` (*global*) busca **todas** las coincidencias en lugar de parar en la primera.

**5.24** El usuario puede desactivar JavaScript, cambiar el HTML con F12 o enviar la petición sin la página, así que el servidor debe validar siempre. JavaScript permite validaciones que HTML5 no hace (comparar dos contraseñas, comprobar una fecha futura), mensajes propios en el sitio que quieras y avisar **mientras** se escribe.

**5.25** `:valid` y `:invalid` se aplican a los campos que cumplen o no sus reglas de validación; `:focus`, al campo donde está el cursor; `:required`, a los obligatorios. Sirven para pintar el borde en verde o rojo sin JavaScript: `input:invalid:not(:placeholder-shown) { border-color: red; }`.

**5.26** `true` · `false` · `true` · `true` · `false` · `true`.

**5.27** `["1", index: 6, …]` (sin `g` solo da la primera coincidencia, el `1` de "Pista 1", con su posición) ·`["1", "12", "2", "15"]` · `"P 1: 12 €, P 2: 15 €"` · `["a", "b", "c"]` · `"22/12/2026"`.

**5.28** `div captura`, `span`, `p`, `div`. Primero la captura (de arriba abajo), después la burbuja (de abajo arriba).

**5.29** `texto caja caja`.

**5.30** `Clic 1`, `Clic 2`. En el segundo clic se quita el manejador, así que el tercero no hace nada.

**5.31** *"input"* 3 veces (una por letra) y *"change"* 1 vez (al salir del campo).

**5.32** `submit`, `trim` y `preventDefault`.

**5.33** `[0-4]`.

**5.34** `keydown`, `key` y `Enter`.

**5.35** `classList` y `closest`.

**5.36** `alert("Hola")` se **ejecuta** al registrar el manejador y se pasa su resultado (`undefined`). Hay que pasar una función: `boton.addEventListener("click", () => alert("Hola"));`.

**5.37** Son dos funciones flecha distintas aunque tengan el mismo código. Hay que guardar la función en una variable y usar la misma en los dos: `const f = () => …; addEventListener("click", f); removeEventListener("click", f);`.

**5.38** Faltan `^` y `$`: `/^\d{8}[A-Z]$/`.

**5.39** Compara el **elemento** con `""`, no su valor. Debe ser `if (edad.value.trim() === "")`.

**5.40**
```js
const area = document.getElementById("mensaje");
const contador = document.getElementById("contador");
area.addEventListener("input", () => {
    const n = area.value.length;
    contador.textContent = `${n} / 140`;
    contador.style.color = n > 120 ? "red" : "";
});
```
(con `maxlength="140"` en el `<textarea>`).

**5.41**
```js
const segura = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
clave.addEventListener("input", () => {
    aviso.textContent = segura.test(clave.value) ? "Segura" : "Débil";
});
```
`(?=.*[A-Z])` comprueba que haya una mayúscula en algún sitio sin "consumir" caracteres. Sin esa sintaxis se puede hacer con varias pruebas: `clave.value.length >= 8 && /[A-Z]/.test(v) && /[a-z]/.test(v) && /\d/.test(v)`.

**5.42**
```js
const reglas = {
    nombre: [/^[a-záéíóúñ ]{3,}$/i, "Mínimo 3 letras"],
    correo: [/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i, "Correo no válido"],
    telefono: [/^[6-9]\d{8}$/, "9 cifras que empiecen por 6, 7, 8 o 9"],
    pista: [/.+/, "Elige una pista"]
};
document.getElementById("reserva").addEventListener("submit", (e) => {
    e.preventDefault();
    let correcto = true;
    for (const campo in reglas) {
        const [regex, mensaje] = reglas[campo];
        const valor = document.getElementById(campo).value.trim();
        const ok = regex.test(valor);
        document.getElementById("error-" + campo).textContent = ok ? "" : mensaje;
        if (!ok) correcto = false;
    }
    if (correcto) document.getElementById("resultado").textContent = "Reserva enviada";
});
```

**5.43**
```js
const tablero = document.getElementById("tablero");
tablero.addEventListener("mouseover", (e) => {
    if (e.target.classList.contains("casilla")) e.target.style.background = "gold";
});
tablero.addEventListener("mouseout", (e) => {
    if (e.target.classList.contains("casilla")) e.target.style.background = "";
});
```

**5.44**
```js
const cuadro = document.getElementById("cuadro");
let x = 0, y = 0;
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") x += 10;
    else if (e.key === "ArrowLeft") x -= 10;
    else if (e.key === "ArrowDown") y += 10;
    else if (e.key === "ArrowUp") y -= 10;
    else return;
    e.preventDefault();   // que la página no haga scroll
    cuadro.style.left = x + "px";
    cuadro.style.top = y + "px";
});
```

**5.45** `addEventListener` · `removeEventListener`.

**5.46** `submit` · `e.preventDefault()`.

**5.47** captura · burbuja.

**5.48** `target` · `currentTarget`.

**5.49** `[0-9]` · `[A-Za-z0-9_]`.

**5.50** `?` · `*`.

**5.51** `pattern`.

**5.52** `keydown` · `keyup`.

**5.53** `16/01/2027 16 2027 4` (la coincidencia entera y los tres grupos).

**5.54** `"baa"` · `"bbb"` · `["H", "M"]`.

**5.55** `true`, `false` (empieza por 5), `false` (8 cifras), `false` (tiene espacios).

**5.56** `true true` · `true false` (`*` admite ninguna `b`; `+` exige al menos una).

**5.57** `["12", "34", "56"]` · `["uno", "dos", "tres"]` · `"abc"`.

**5.58** No se abre la página (se cancela la acción por defecto) y la consola muestra `Clic en Ir`.

**5.59** Solo `Borrar`: `stopPropagation` impide que el clic llegue a la tarjeta.

**5.60** `A`, `B` y `D`. Los de `addEventListener` se suman; `onclick` solo guarda **uno**, así que el segundo sustituye al primero.

**5.61** `Shift true ShiftLeft` y `A true KeyA` (`key` es el carácter escrito; `code`, la tecla física).

**5.62** `4` · `3`.

**5.63** `checkValidity` · `validationMessage`.

**5.64** `checked`.

**5.65** `capture` · `once`.

**5.66** `number` · `required` · `18`.

**5.67** Con `addEventListener`, `return false` no cancela nada. Hay que recibir el evento y llamar a `e.preventDefault()`.

**5.68** El punto sin escapar significa "cualquier carácter". Debe ser `\.`: `/^\w+@\w+\.\w+$/`.

**5.69** `change` salta al cambiar el valor **y salir** del campo. Para cada pulsación se usa `input`.

**5.70** `querySelectorAll` devuelve una `NodeList`, que no tiene `addEventListener`. Soluciones: recorrerla (`.forEach(p => p.addEventListener("click", reservar))`) o usar delegación en el contenedor.

**5.71**
```js
const clave = document.getElementById("clave");
const repetir = document.getElementById("repetir");
function comprobar() {
    repetir.setCustomValidity(clave.value === repetir.value ? "" : "Las contraseñas no coinciden");
}
clave.addEventListener("input", comprobar);
repetir.addEventListener("input", comprobar);
```

**5.72**
```js
function validarDNI(dni) {
    dni = dni.toUpperCase();
    if (!/^\d{8}[A-Z]$/.test(dni)) return false;
    const numero = Number(dni.slice(0, 8));
    return "TRWAGMYFPDXBNJZSQVHLCKE"[numero % 23] === dni[8];
}
console.log(validarDNI("12345678Z"), validarDNI("12345678A"));   // true false
```

**5.73**
```js
const zona = document.getElementById("zona");
zona.addEventListener("mousemove", e => {
    document.getElementById("coordenadas").textContent = `x: ${e.offsetX} · y: ${e.offsetY}`;
});
```

**5.74**
```js
document.addEventListener("keydown", e => {
    if (e.ctrlKey && e.key.toLowerCase() === "s") {
        e.preventDefault();
        localStorage.setItem("nota", document.getElementById("nota").value);
        console.log("Guardado");
    }
});
```
