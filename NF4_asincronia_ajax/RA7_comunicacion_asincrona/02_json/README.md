# NF4 · RA7 · Parte 02 — JSON

Cuando el navegador y el servidor se pasan datos, lo hacen como **texto**. El formato de texto más usado para eso es **JSON** (*JavaScript Object Notation*): se parece mucho a los objetos de JavaScript, pero con reglas más estrictas.

- **02-A:** El formato JSON.
- **02-B:** `JSON.stringify` y `JSON.parse`.
- **02-C:** Usos: `localStorage` y copias de objetos.

> ✍️ **Cómo trabajar esta lección:** abre [`practica.html`](practica.html) en tu editor y en el navegador (F12 → Consola). Cada vez que veas **✍️ Tu turno**, para, escribe el código en su hueco y recarga. Las soluciones están al final.

---

# 02-A · El formato

## 1. Un ejemplo

```json
{
    "club": "Pádel Norte",
    "fundado": 2015,
    "abierto": true,
    "pistas": ["Central", "Norte", "Sur"],
    "director": { "nombre": "Eva Ruiz", "telefono": null }
}
```

## 2. Las reglas

| Regla | En un objeto JS vale | En JSON |
|---|---|---|
| Claves | `{ nombre: "Eva" }` | Siempre entre **comillas dobles**: `{ "nombre": "Eva" }` |
| Textos | `'Eva'` o `"Eva"` | Solo **comillas dobles** |
| Coma al final | `[1, 2, 3,]` | **No** se permite |
| Comentarios | `// …` | **No** se permiten |
| Valores | Cualquier cosa | Solo: texto, número, `true`/`false`, `null`, array y objeto |
| `undefined`, funciones, fechas | Sí | **No** existen (las fechas se guardan como texto) |

> 📒
>
> - JSON es **texto** con forma de objeto, para intercambiar datos.
> - Claves y textos con comillas **dobles**, sin comas finales ni comentarios.
> - Tipos: texto, número, booleano, `null`, array, objeto.

---

# 02-B · `stringify` y `parse`

## 3. Las dos conversiones

| Método | De | A | Cuándo |
|---|---|---|---|
| `JSON.stringify(valor)` | Objeto / array de JS | Texto JSON | Para **enviar** o **guardar** |
| `JSON.parse(texto)` | Texto JSON | Objeto / array de JS | Al **recibir** o **leer** |

```js
const socio = { nombre: "Eva", nivel: 3, activo: true };

const texto = JSON.stringify(socio);
console.log(texto);                  // {"nombre":"Eva","nivel":3,"activo":true}
console.log(typeof texto);           // string

const copia = JSON.parse(texto);
console.log(copia.nombre);           // Eva
console.log(typeof copia);           // object
```

## 4. Detalles de `stringify`

```js
const datos = { nombre: "Leo", saludar() {}, edad: undefined, alta: new Date(2026, 0, 15) };
console.log(JSON.stringify(datos));
// {"nombre":"Leo","alta":"2026-01-14T23:00:00.000Z"}  → la fecha pasa a texto (en UTC)

// Con sangría, para leerlo mejor: tercer argumento
console.log(JSON.stringify({ a: 1, b: [2, 3] }, null, 2));
```

Las funciones y `undefined` desaparecen; las fechas se convierten en texto. Al leerlas con `parse` siguen siendo texto: hay que hacer `new Date(texto)`.

## 5. `parse` con un texto incorrecto: `try…catch`

Si el texto no es JSON válido, `JSON.parse` **lanza un error** y el programa se para. Cuando el texto viene de fuera, se protege:

```js
const recibido = "{nombre: 'Eva'}";      // claves sin comillas y comillas simples: no es JSON

try {
    const dato = JSON.parse(recibido);
    console.log(dato.nombre);
} catch (error) {
    console.log("JSON no válido: " + error.name);   // JSON no válido: SyntaxError
}
```

> ✍️ **Tu turno 1** — En `practica.html` hay un `<textarea>` con un JSON de pistas. Al pulsar *Leer*, conviértelo con `JSON.parse` y muestra en `#salida1` cuántas pistas hay y el nombre de cada una. Si el JSON está mal escrito, muestra *"JSON incorrecto"* en rojo. Prueba a quitar una comilla.

---

# 02-C · Usos

## 6. Guardar objetos en `localStorage`

`localStorage` solo guarda **textos**. Para guardar un array u objeto: `stringify` al guardar y `parse` al leer.

```js
const reservas = [{ pista: "Central", hora: "18:00" }];
localStorage.setItem("reservas", JSON.stringify(reservas));

const leidas = JSON.parse(localStorage.getItem("reservas")) || [];
```

Si no hay nada guardado, `getItem` devuelve `null`, `JSON.parse(null)` devuelve `null` y el `|| []` da un array vacío.

## 7. Copiar un objeto

`const b = a` no copia: las dos variables apuntan al **mismo** objeto. `JSON.parse(JSON.stringify(a))` crea una copia **profunda** e independiente (sin funciones ni fechas). La forma moderna es `structuredClone(a)`, que sí conserva las fechas.

> 📒
>
> - Enviar / guardar → `JSON.stringify`. Recibir / leer → `JSON.parse`.
> - `JSON.parse` de algo incorrecto lanza `SyntaxError`: usa `try…catch`.
> - `localStorage` + JSON = guardar arrays y objetos.

> ✍️ **Tu turno 2** — En el hueco 2: un formulario añade socios (nombre y nivel) a un array que se guarda en `localStorage` con `stringify`; al cargar la página, se leen con `parse` y se pintan en `#socios`.

---

## 🎯 Preguntas típicas

- *"¿Qué hace `JSON.parse`? ¿Y `JSON.stringify`? ¿Cuándo usas cada uno?"*
- *"¿Qué diferencias hay entre un objeto de JavaScript y un texto JSON?"*
- *"¿Qué ocurre si `JSON.parse` recibe un texto incorrecto? ¿Cómo lo controlas?"*

---

## 📝 Ejercicios

### Ejercicio 1 · Validador de JSON — `ej1_validador.html`
Un `<textarea>` donde se pega un JSON. Al pulsar *Validar*: si es correcto, se muestra *"JSON válido"*, el tipo (objeto o array), cuántos elementos o claves tiene y el JSON formateado con sangría de 2; si no, el mensaje del error en rojo.

### Ejercicio 2 · Catálogo de cursos — `ej2_cursos.html`
Los cursos están en un texto JSON dentro de la página (como si hubieran llegado del servidor). Se convierten con `parse` y se pintan como tarjetas, con un filtro por nivel y la media de precio de los que se ven.

### Ejercicio 3 · En papel
¿Qué sale en cada línea?
```js
JSON.stringify([1, "dos", true, null])
JSON.stringify({ a: undefined, b: 2 })
typeof JSON.parse("42")
JSON.parse('{"x": [1, 2]}').x.length
JSON.parse("[1, 2,]")
```

---

## 🧪 Experimentos

1. `JSON.parse("'hola'")` y `JSON.parse('"hola"')`. ¿Cuál funciona?
2. Guarda un objeto en `localStorage` **sin** `stringify` y léelo. ¿Qué se guardó?
3. Mira la pestaña Aplicación → Local Storage después del Tu turno 2.

---

## ❓ Preguntas

1. ¿Por qué se intercambian los datos como texto?
2. Cita tres cosas que valen en un objeto de JS y no en JSON.
3. ¿Qué devuelve `JSON.parse(null)`? ¿Por qué se usa `|| []`?
4. ¿Qué tipo de dato es el resultado de `JSON.stringify`?

---

## ✅ Conclusiones

- JSON es el formato de texto con el que viajan los datos entre cliente y servidor.
- `stringify` convierte a texto; `parse`, de texto a objeto (protegido con `try…catch`).
- Con `localStorage`, siempre en pareja: `stringify` al guardar y `parse` al leer.

---

## 🧭 Soluciones de «Tu turno»

**Tu turno 1**
```js
document.getElementById("leer").addEventListener("click", () => {
    const salida = document.getElementById("salida1");
    try {
        const pistas = JSON.parse(document.getElementById("json").value);
        salida.style.color = "";
        salida.textContent = pistas.length + " pistas: " + pistas.map(p => p.nombre).join(", ");
    } catch (error) {
        salida.style.color = "red";
        salida.textContent = "JSON incorrecto";
    }
});
```

**Tu turno 2**
```js
const socios = JSON.parse(localStorage.getItem("socios")) || [];
const pintar = () => document.getElementById("socios").innerHTML =
    socios.map(s => `<li>${s.nombre} (nivel ${s.nivel})</li>`).join("");

document.getElementById("formSocio").addEventListener("submit", (e) => {
    e.preventDefault();
    socios.push({ nombre: document.getElementById("nombre").value, nivel: Number(document.getElementById("nivel").value) });
    localStorage.setItem("socios", JSON.stringify(socios));
    pintar();
    e.target.reset();
});
pintar();
```

## 🧭 Soluciones paso a paso

**Ejercicio 1.** `try { const dato = JSON.parse(texto) … } catch (e) { e.message }`. El tipo: `Array.isArray(dato) ? "array" : typeof dato`. El tamaño: `dato.length` u `Object.keys(dato).length`. Formateado: `JSON.stringify(dato, null, 2)` en un `<pre>`. Ver `ej1_validador.html`.

**Ejercicio 2.** `const cursos = JSON.parse(TEXTO)`; `filter` por nivel, `map` a tarjetas y `reduce` para la media. Ver `ej2_cursos.html`.

**Ejercicio 3.** `'[1,"dos",true,null]'` · `'{"b":2}'` · `"number"` · `2` · `SyntaxError` (coma final).

**Preguntas.** 1) Porque por la red solo viaja texto, y así cualquier lenguaje puede leerlo. 2) Claves sin comillas, comillas simples, comas finales, comentarios, funciones, `undefined`. 3) `null`; el `|| []` da un array vacío cuando todavía no hay nada guardado. 4) Un texto (`string`).
