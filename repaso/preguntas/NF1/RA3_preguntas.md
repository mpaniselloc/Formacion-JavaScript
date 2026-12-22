# Repaso · RA3 · Objetos predefinidos y sesiones

Preguntas de **teoría** y de **código** de este RA, con las **soluciones al final**.

**Cómo usarlo:** contesta en papel y sin mirar, y después corrige con las **soluciones del final**. Las preguntas de código puedes comprobarlas en [`NF1_scripts.html`](../../scripts/NF1_scripts.html) (F12 → Consola). Cuando las domines, sigue con [**más preguntas de este RA**](../../mas_preguntas/NF1/RA3_mas_preguntas.md).

---

## RA3 · Objetos predefinidos y sesiones

**3.1** Responde a las siguientes cuestiones relacionadas con la gestión de sesiones:
a) Explica qué es una sesión en el contexto del desarrollo web y para qué se utiliza.
b) Cita las diferentes maneras de almacenar información temporal y explica las diferencias entre ellas en cuanto a su duración.

**3.2** Responde a las siguientes cuestiones relacionadas con los objetos predefinidos:
a) Explica qué son los objetos predefinidos (o nativos) y por qué resultan útiles en el desarrollo web.
b) Cita y explica la finalidad de algunos de los principales (`Math`, `Date`, `String`, `Array` o `JSON`), indicando para qué se utiliza cada uno y dando un ejemplo de uso.

**3.3** Explica la diferencia entre objetos predefinidos **nativos** y objetos predefinidos **asociados al navegador**. Cita tres de cada tipo con un ejemplo de uso.

**3.4**
a) ¿Qué valores puede mostrar el siguiente script? Explica cada parte de la expresión.
```js
let n = Math.floor(Math.random() * 6) + 1;
console.log(n);
```
b) Modifícalo para que muestre un número entero aleatorio entre 10 y 20 (ambos incluidos).

**3.5** Si hoy es **domingo 20 de diciembre de 2026**, ¿qué muestra cada línea? Explica las dos "trampas" del objeto `Date`.
```js
let hoy = new Date(2026, 11, 20);
console.log(hoy.getDate());
console.log(hoy.getMonth());
console.log(hoy.getDay());
console.log(hoy.getFullYear());
```

**3.6** Tenemos tres páginas. ¿Qué se muestra en `pagina3.html`? Explica cada línea.
```js
// pagina1.html
sessionStorage.setItem("Nombre", "Toni");
localStorage.setItem("Club", "Delta");

// pagina2.html
document.getElementById("msg").innerHTML = sessionStorage.getItem("Nombre");
sessionStorage.removeItem("Nombre");

// pagina3.html
console.log(sessionStorage.getItem("Nombre"));
console.log(localStorage.getItem("Club"));
console.log(sessionStorage.length);
```

**3.7** Completa el script para que guarde el objeto `socio` en `localStorage` y después lo recupere como objeto. Explica por qué hacen falta esas dos funciones.
```js
const socio = { nombre: "Ana", nivel: 3 };
localStorage.setItem("socio", ____________________);
const recuperado = ____________________;
console.log(recuperado.nombre);
```

**3.8** ¿Qué muestra cada línea?
```js
let s = "  Club de Pádel  ";
console.log(s.trim().length);
console.log(s.trim().toUpperCase());
console.log(s.indexOf("Pádel"));
console.log(s.trim().split(" "));
console.log(s.includes("club"));
console.log("7".padStart(3, "0"));
```

**3.9** Cita y explica la finalidad de los objetos `window`, `document`, `navigator`, `location` e `history`, con un ejemplo de propiedad o método de cada uno.

**3.10** Escribe un script que cuente cuántas veces ha visitado el usuario la página (aunque cierre el navegador) y lo muestre en un párrafo. Explica qué tipo de almacenamiento has elegido y por qué.

**3.11** Completa las líneas que faltan para que, al pulsar el botón, el `div` tenga un color de fondo aleatorio y muestre dentro el código del color. Explica qué hace `Math.floor(Math.random() * 256)`.
```html
<div id="capita"></div>
<button onclick="pintar()">Pintar</button>
<script>
    function pintar() {
        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);
        let color = "rgb(" + r + "," + g + "," + b + ")";
        // Línea que falta 1: poner el color de fondo
        // Línea que falta 2: escribir el color dentro del div
    }
</script>
```

---

# ✅ Soluciones

## RA3

**3.1** a) Una sesión es el mecanismo que permite **almacenar información temporal** sobre un usuario mientras navega por un sitio web. Permite mantenerlo identificado, guardar preferencias, recordar información entre páginas y controlar la interacción sin pedir los datos continuamente. b) **sessionStorage**: dura mientras la pestaña está abierta. **localStorage**: permanece hasta que se borra por código o desde el navegador. **Cookies**: pequeñas (~4 KB), tienen fecha de caducidad (o duran hasta cerrar el navegador si no la tienen) y se envían al servidor en cada petición.

**3.2** a) Son objetos que **ya vienen incorporados** en JavaScript o en el navegador, con propiedades y métodos listos para usar. Son útiles porque ahorran tiempo, son fiables y optimizados, y dan acceso a funcionalidades del navegador. b) **Math**: cálculos (`Math.round(4.6)` → 5, `Math.random()`). **Date**: fechas y horas (`new Date().getFullYear()`). **String**: manipular textos (`"hola".toUpperCase()`). **Array**: listas de valores (`lista.push(5)`, `lista.length`). **JSON**: convertir objetos a texto y al revés (`JSON.stringify(obj)`, `JSON.parse(txt)`).

**3.3** Los **nativos** pertenecen al lenguaje (ECMAScript) y existen en cualquier entorno: `Math` (`Math.sqrt(9)`), `Date` (`new Date()`), `String` (`s.length`). Los **asociados al navegador** (BOM) los proporciona el navegador para controlar la ventana y la página: `window` (`window.innerWidth`), `document` (`document.getElementById()`), `location` (`location.href`).

**3.4** a) Enteros del **1 al 6**. `Math.random()` da un decimal en [0, 1); `* 6` → [0, 6); `Math.floor` redondea abajo → 0…5; `+ 1` → 1…6. b) `Math.floor(Math.random() * 11) + 10`.

**3.5** `20`, `11`, `0`, `2026`. Trampas: `getMonth()` empieza en **0** (diciembre = 11) y `getDay()` empieza en **domingo = 0**. (El constructor `new Date(2026, 11, 20)` también usa el mes 0-11.)

**3.6** `null` (se borró en la página 2 con `removeItem`), `"Delta"` (localStorage persiste), `0` (no quedan claves en sessionStorage). Página 1 guarda un dato de sesión y uno permanente; página 2 lo muestra y lo borra; página 3 ya no lo encuentra.

**3.7** `JSON.stringify(socio)` y `JSON.parse(localStorage.getItem("socio"))`. El almacenamiento solo guarda **texto**: `stringify` convierte el objeto en texto JSON al guardar y `parse` lo vuelve a convertir en objeto al leer. Sin ellas se guardaría `"[object Object]"`.

**3.8** `13`, `"CLUB DE PÁDEL"`, `10`, `["Club", "de", "Pádel"]`, `false` (distingue mayúsculas), `"007"`.

**3.9** `window`: la ventana, objeto global (`window.alert()`, `innerWidth`). `document`: la página cargada (`document.title`, `getElementById`). `navigator`: información del navegador (`navigator.language`). `location`: la URL; permite redirigir (`location.href = "otra.html"`, `reload()`). `history`: historial de la pestaña (`history.back()`).

**3.10**
```js
let visitas = parseInt(localStorage.getItem("visitas")) || 0;
visitas++;
localStorage.setItem("visitas", visitas);
document.getElementById("msg").innerHTML = "Has visitado esta página " + visitas + " veces";
```
`localStorage`, porque los datos deben **persistir** aunque se cierre el navegador (sessionStorage se borraría al cerrar la pestaña).

**3.11**
```js
document.getElementById("capita").style.backgroundColor = color;   // 1
document.getElementById("capita").innerHTML = color;               // 2
```
`Math.random()` da un decimal en [0, 1); multiplicado por 256 → [0, 256); `Math.floor` lo redondea hacia abajo → un entero de **0 a 255**, el rango de cada canal RGB. La propiedad CSS `background-color` se escribe en camelCase: `backgroundColor`.
