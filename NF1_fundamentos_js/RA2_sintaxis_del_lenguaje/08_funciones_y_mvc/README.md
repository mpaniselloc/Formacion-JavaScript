# NF1 · RA2 · Parte 08 — Funciones básicas y patrón MVC

En las actividades de NF1 (la Tiendecilla y la liguilla de pádel) el código ya se organiza en **funciones** y en **Modelo-Vista-Controlador**. Aquí tienes lo justo para entenderlo. Las funciones se estudian a fondo en NF2 (RA4).

- **08-A:** Funciones: declarar, parámetros, `return` y llamar.
- **08-B:** Funciones flecha (introducción).
- **08-C:** El patrón MVC.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para de leer, escribe el código en el hueco que le corresponde y recarga. Las soluciones están al final.

---

# 08-A · Funciones

## 1. Qué es una función

Una **función** es un bloque de código **con nombre** que hace una tarea y que se puede **ejecutar (llamar) tantas veces como quieras**. Evita repetir código y lo organiza.

```js
// DECLARAR la función (todavía no se ejecuta nada)
function saludar() {
    console.log("¡Hola, bienvenido al club!");
}

// LLAMAR a la función (ahora sí se ejecuta)
saludar();
saludar();   // se puede llamar las veces que haga falta
```

## 2. Parámetros y `return`

```js
function sumar(a, b) {      // a y b son PARÁMETROS: datos que recibe
    return a + b;           // return DEVUELVE un resultado y termina la función
}

let resultado = sumar(10, 3);   // 10 y 3 son ARGUMENTOS: los valores concretos
console.log(resultado);         // 13
console.log(sumar(2, 2));       // 4
```

- **Parámetros:** las variables que aparecen en la declaración (`a`, `b`).
- **Argumentos:** los valores que se pasan al llamarla (`10`, `3`).
- **`return`:** devuelve el valor a quien llamó. Lo que haya después de `return` **no se ejecuta**. Si una función no tiene `return`, devuelve `undefined`.

> 📒
>
> - `function nombre(parámetros) { … return valor; }`
> - Declarar ≠ ejecutar: la función solo se ejecuta cuando se **llama** con `nombre()`.
> - Las variables declaradas dentro de una función son **locales** (Parte 04).
> - Las funciones declaradas se **elevan** (hoisting): se pueden llamar antes de escribirlas.

> ✍️ **Tu turno 1** — En `practica.html`, hueco 1: crea una función `calcularIVA(precio)` que **devuelva** el precio con un 21 % de IVA. Llámala con 100 y con 35.50 y muestra los resultados en la consola con 2 decimales.

## 3. Llamar a una función desde un botón

Es la forma de reaccionar a lo que hace el usuario en NF1 (en NF3 verás `addEventListener`):

```html
<input type="number" id="precio">
<button onclick="calcular()">Calcular</button>
<p id="resultado"></p>

<script>
    function calcular() {
        let precio = parseFloat(document.getElementById("precio").value);
        document.getElementById("resultado").innerHTML = "Con IVA: " + calcularIVA(precio).toFixed(2) + " €";
    }
</script>
```

> ✍️ **Tu turno 2** — En `practica.html` ya tienes un `input` con id `precio`, un botón y un párrafo `resultado`. En el hueco 2 escribe la función `calcular()` que use tu `calcularIVA` y muestre el resultado en el párrafo.

---

# 08-B · Funciones flecha (introducción)

Desde ES6 hay una forma más corta de escribir funciones, muy usada:

```js
// Función "clásica"
function sumar(a, b) { return a + b; }

// Función flecha
const sumar2 = (a, b) => {
    return a + b;
};

// Si solo tiene una línea que devuelve algo: sin llaves ni return
const sumar3 = (a, b) => a + b;

// Con un solo parámetro, los paréntesis son opcionales
const doble = n => n * 2;

console.log(sumar3(5, 1));   // 6
console.log(doble(4));       // 8
```

> 📒 `(parámetros) => expresión`. Se guardan en una **constante** y **no se elevan** (como cualquier `const`): hay que declararlas antes de usarlas.

> ✍️ **Tu turno 3** — Hueco 3: reescribe `calcularIVA` como función flecha de **una sola línea** llamada `conIVA` y comprueba que da lo mismo que la tuya.

---

# 08-C · El patrón MVC (Modelo-Vista-Controlador)

## 4. Qué es

**MVC** es un **patrón de arquitectura** que organiza una aplicación en **tres capas independientes**, para separar la **lógica de los datos** de la **presentación**.

| Capa | Responsabilidad | Qué NO hace | En la Tiendecilla (actividad RA2) |
|---|---|---|---|
| **Modelo** | Los **datos** y la **lógica de negocio**: cálculos, reglas, guardar y leer datos. | No sabe cómo se muestran los datos. | Variables `producto`, `precioUnitario`… y funciones `calcularSubtotal()`, `calcularPrecioFinal()` |
| **Vista** | La **presentación**: mostrar los datos al usuario (HTML, consola…). | No calcula ni toma decisiones de negocio. | `mostrarBienvenida()`, `mostrarResultados()` |
| **Controlador** | El **intermediario**: recibe las acciones del usuario, pide los datos al modelo y se los pasa a la vista. | No calcula ni pinta él mismo. | `ejecutarAplicacion()` |

## 5. Cómo funciona (flujo)

```
  Usuario ──(1) acción──▶ CONTROLADOR ──(2) pide datos──▶ MODELO
                               ▲                             │
                               └────(3) devuelve datos───────┘
                               │
                               └──(4) manda mostrar──▶ VISTA ──(5) ve el resultado──▶ Usuario
```

1. El usuario interactúa (pulsa un botón, rellena un `prompt`).
2. El controlador recibe la acción y llama al modelo.
3. El modelo procesa los datos y devuelve el resultado.
4. El controlador pasa el resultado a la vista.
5. La vista lo muestra.

## 6. Ventajas

- **Separación de responsabilidades:** cada parte hace una sola cosa.
- **Mantenimiento** más fácil: puedes cambiar la vista (por ejemplo, de consola a HTML) sin tocar el modelo.
- **Reutilización:** el mismo modelo sirve para varias vistas.
- **Trabajo en equipo:** diseño (vistas) y programación (modelo) en paralelo.
- **Organización** clara en proyectos grandes.

## 7. MVC en JavaScript con varios archivos

```html
<!-- El ORDEN importa: el controlador usa cosas del modelo y de la vista -->
<script src="modelo.js"></script>
<script src="vista.js"></script>
<script src="controlador.js"></script>
```

```js
// modelo.js
const IVA = 0.21;
function calcularTotal(precio, cantidad) { return precio * cantidad * (1 + IVA); }

// vista.js
function mostrarTotal(total) {
    document.getElementById("total").innerHTML = "Total: " + total.toFixed(2) + " €";
}

// controlador.js
function iniciar() {
    let total = calcularTotal(25, 2);   // pide al modelo
    mostrarTotal(total);                // manda a la vista
}
iniciar();
```

> 📒
>
> - **Modelo** = datos + lógica. **Vista** = mostrar. **Controlador** = coordina.
> - El modelo **nunca** toca el HTML; la vista **nunca** calcula.
> - Orden de carga: **modelo → vista → controlador**.

> ✍️ **Tu turno 4** — En la carpeta [`practica_mvc/`](practica_mvc) tienes `index.html` y tres archivos `.js` **vacíos**. Construye una mini app de **cuota de socio**:
> - **Modelo:** `const CUOTA_MENSUAL = 35;` y una función `calcularCuota(meses)` que aplique un 10 % de descuento si son 6 meses o más.
> - **Vista:** `mostrarCuota(meses, total)` que escriba *"6 meses: 189.00 €"* en el párrafo `#salida`.
> - **Controlador:** pide los meses con `prompt`, llama al modelo y a la vista.

---

## 🎯 Preguntas típicas

- *"¿Qué es el patrón MVC? Explica sus ventajas y su funcionamiento."* → tabla de las 3 capas + flujo + ventajas.
- *"¿Por qué los scripts deben cargarse en el orden modelo, vista, controlador?"*
- Código: *"¿Qué devuelve esta función?"*, *"¿Qué pasa si llamo a la función flecha antes de declararla?"* (→ hoisting, Parte 04).

---

## 📝 Ejercicios

### Ejercicio 1 · Biblioteca de funciones — `ej1_funciones.html`
Crea estas funciones y pruébalas en la consola:
- `esPar(n)` → devuelve `true`/`false`.
- `mayor(a, b, c)` → devuelve el mayor de los tres (sin `Math.max`).
- `precioPista(dia, socio)` → usa un `switch` para la tarifa (lunes-jueves 8, viernes 10, fin de semana 12) y aplica un 20 % de descuento si es socio.
- `repetir(texto, veces)` → devuelve el texto repetido con un bucle.

### Ejercicio 2 · Conversor en MVC — carpeta `ej2_conversor_mvc/`
Un conversor de **euros a dólares** organizado en MVC: un `input`, un botón y un párrafo. El modelo guarda el tipo de cambio (`const CAMBIO = 1.08`) y convierte; la vista muestra *"50.00 € = 54.00 $"* o un error en rojo si el dato no es válido; el controlador lee el `input` cuando se pulsa el botón.

---

## 🧪 Experimentos

1. En `practica.html`, quita el `return` de `calcularIVA` y mira qué sale en la consola (`undefined`).
2. Llama a `conIVA(100)` **antes** de la línea donde la declaras. Error: `Cannot access 'conIVA' before initialization`.
3. En `ej2_conversor_mvc/index.html`, pon el `<script>` del controlador el primero. ¿Qué error sale al pulsar el botón? ¿Y al cargar?

---

## ❓ Preguntas

1. ¿Qué diferencia hay entre un parámetro y un argumento?
2. ¿Qué devuelve una función que no tiene `return`?
3. ¿Qué diferencia hay entre declarar y llamar a una función?
4. ¿Qué responsabilidad tiene cada capa del MVC?
5. ¿Por qué el modelo no debería usar `document.getElementById`?

---

## ✅ Conclusiones

- Función = bloque con nombre: se **declara** una vez y se **llama** cuando se necesite; recibe **parámetros** y **devuelve** con `return`.
- Flecha: `const f = (a, b) => a + b;` (no se eleva).
- **MVC**: modelo (datos y lógica) · vista (presentación) · controlador (coordina). Ventajas: separación, mantenimiento, reutilización, trabajo en equipo.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
function calcularIVA(precio) {
    return precio * 1.21;
}
console.log(calcularIVA(100).toFixed(2));    // "121.00"
console.log(calcularIVA(35.50).toFixed(2));  // "42.96"
```

**Tu turno 2**
```js
function calcular() {
    let precio = parseFloat(document.getElementById("precio").value);
    document.getElementById("resultado").innerHTML = "Con IVA: " + calcularIVA(precio).toFixed(2) + " €";
}
```

**Tu turno 3**
```js
const conIVA = precio => precio * 1.21;
console.log(conIVA(100) === calcularIVA(100));   // true
```

**Tu turno 4** — solución completa en [`practica_mvc/solucion/`](practica_mvc/solucion).
```js
// modelo.js
const CUOTA_MENSUAL = 35;
function calcularCuota(meses) {
    let total = CUOTA_MENSUAL * meses;
    return meses >= 6 ? total * 0.9 : total;
}
// vista.js
function mostrarCuota(meses, total) {
    document.getElementById("salida").innerHTML = meses + " meses: " + total.toFixed(2) + " €";
}
// controlador.js
let meses = parseInt(prompt("¿Cuántos meses?"));
mostrarCuota(meses, calcularCuota(meses));
```

## 🧭 Soluciones de los ejercicios

**Ejercicio 1.** Ver `ej1_funciones.html`. `mayor`: guarda `a` en una variable `m` y compárala con `b` y con `c` con dos `if`.

**Ejercicio 2.** Ver `ej2_conversor_mvc/`. El controlador valida con `isNaN` y decide si llama a `mostrarResultado` o a `mostrarError`.

**Experimentos.** (3) Al cargar no sale nada si el controlador solo define funciones; al pulsar el botón funciona igualmente, porque para entonces todos los scripts ya están cargados. Pero si el controlador **ejecuta** algo nada más cargar (como `iniciar()`), sale `ReferenceError: … is not defined`.

**Preguntas.** 1) El parámetro es la variable de la declaración; el argumento, el valor que se pasa al llamar. 2) `undefined`. 3) Declarar es definirla; llamar es ejecutarla con `()`. 4) Modelo: datos y lógica; vista: mostrar; controlador: recibe acciones y coordina. 5) Porque mostrar datos es tarea de la vista; si el modelo toca el HTML se pierde la separación y no se puede reutilizar.
