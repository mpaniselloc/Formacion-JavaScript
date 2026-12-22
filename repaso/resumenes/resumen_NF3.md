# Resumen NF3 · Lo imprescindible (RA5 y RA6)

Resumen para **repasar rápido** el módulo. Si dominas todo lo que hay aquí, tienes NF3 bien asentado.

---

## RA5 · Eventos

### Tres formas de asignar un manejador

| Forma | Ejemplo | Nota |
|---|---|---|
| En el HTML | `<button onclick="f()">` | Mezcla HTML y JS |
| Propiedad | `boton.onclick = f;` | Solo uno por evento |
| **`addEventListener`** | `boton.addEventListener("click", f);` | Varios, se quitan, opciones. **La buena** |

- `removeEventListener("click", f)` necesita **la misma** función (con nombre).
- Opciones: `{ once: true }` (una vez), `true` o `{ capture: true }` (captura).
- `DOMContentLoaded` o `defer` para que el HTML exista antes del script.

### Eventos más usados

| Tipo | Eventos |
|---|---|
| Ratón | `click`, `dblclick`, `mouseover`/`mouseout` (burbujean), `mouseenter`/`mouseleave` (no), `mousemove`, `contextmenu` |
| Teclado | `keydown`, `keyup` → `e.key`, `e.ctrlKey`… |
| Formulario | `submit`, `input` (cada cambio), `change` (al confirmar), `focus`/`blur`, `reset` |
| Ventana | `DOMContentLoaded`, `load`, `resize`, `scroll` |

### El objeto evento

| Propiedad / método | Qué da |
|---|---|
| `e.type` | El tipo: `"click"` |
| `e.target` | El elemento **exacto** donde ocurrió |
| `e.currentTarget` | El que **tiene** el manejador |
| `e.preventDefault()` | Cancela la acción del navegador (enviar, seguir el enlace) |
| `e.stopPropagation()` | Corta la propagación a los demás elementos |

### Propagación y delegación
- **Captura** (de `document` hacia abajo) → **destino** → **burbujeo** (hacia arriba). Por defecto se escucha en el burbujeo.
- **Delegación:** un manejador en el padre + `e.target.closest("li")`. Sirve para los elementos creados después.

```js
lista.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (li) li.classList.toggle("hecha");
});
```

## RA5 · Formularios y expresiones regulares

- HTML5: `required`, `minlength`/`maxlength`, `min`/`max`, `pattern`, `type="email"`… Se puede saltar: valida también con JS (y en el servidor).
- `form.addEventListener("submit", e => { if (!valido) e.preventDefault(); })`.
- `campo.value` es siempre **texto**: `Number(campo.value)`.

| Símbolo | Significado | | Símbolo | Significado |
|---|---|---|---|---|
| `^` / `$` | Inicio / final | | `+` | 1 o más |
| `\d` / `\D` | Cifra / no cifra | | `*` | 0 o más |
| `\w` | Letra, cifra o `_` | | `?` | 0 o 1 |
| `\s` | Espacio | | `{n,m}` | Entre n y m |
| `[abc]` / `[^abc]` | Uno de / ninguno de | | `( )` | Grupo |
| `.` | Cualquier carácter | | `\.` | Un punto de verdad |

Flags: `g` (todas), `i` (sin mayúsculas), `u` (Unicode: `\p{L}` = cualquier letra).

| Método | Devuelve |
|---|---|
| `regex.test(texto)` | `true` / `false` |
| `texto.match(regex)` | Coincidencia con grupos, o `null` |
| `texto.match(regex con g)` | Array con todas, o `null` |
| `texto.replace(regex, "nuevo")` | Texto nuevo (`$1` = grupo 1) |
| `texto.search(regex)` | Posición, o `-1` |
| `texto.split(regex)` | Array |

```js
/^[A-Z]{3}\d{3}\/\d{2}$/      // DAW001/25
/^[\p{L} ]{5,100}$/u          // nombre de 5 a 100 letras y espacios
/^[6789]\d{8}$/               // teléfono
/^\d{8}[A-Z]$/                // DNI (formato)
```

## RA6 · El DOM

### Nodos

| Tipo | `nodeType` | `nodeName` | `nodeValue` |
|---|---|---|---|
| Elemento | 1 | `"DIV"` (mayúsculas) | `null` |
| Texto | 3 | `"#text"` | El texto |
| Comentario | 8 | `"#comment"` | El texto |
| Documento | 9 | `"#document"` | `null` |

- Elemento: `tagName` (mayúsculas), `id` (único), `className` (texto con las clases), `classList`.
- `childNodes` / `firstChild` / `nextSibling` incluyen los textos (también los saltos de línea); `children` / `firstElementChild` / `nextElementSibling` / `parentElement`, solo elementos.

### Seleccionar

| Método | Devuelve |
|---|---|
| `getElementById("id")` | Uno o `null` |
| `getElementsByClassName` / `TagName` | `HTMLCollection` **viva**, sin `forEach` |
| `querySelector("css")` | El primero o `null` |
| `querySelectorAll("css")` | `NodeList` **estática**, con `forEach` |

### Modificar
- **Contenido:** `textContent` (texto, seguro) · `innerHTML` (HTML; nunca con datos del usuario → XSS).
- **Atributos:** `getAttribute`, `setAttribute`, `removeAttribute`, `hasAttribute`, o la propiedad (`img.src`, `boton.disabled`).
- **Datos propios:** `data-precio-hora` → `el.dataset.precioHora` (texto).
- **Estilo:** `el.style.backgroundColor = "red"` (camelCase) · mejor **`classList.add/remove/toggle/contains`**.

### Crear y eliminar

| Método | Qué hace |
|---|---|
| `document.createElement("li")` | Crea (aún no se ve) |
| `padre.appendChild(n)` / `append(…)` | Al final |
| `padre.prepend(n)` | Al principio |
| `padre.insertBefore(nuevo, ref)` | Delante de `ref` |
| `padre.replaceChild(nuevo, viejo)` | Sustituye en su sitio |
| `padre.removeChild(hijo)` / `el.remove()` | Elimina |
| `el.cloneNode(true)` | Copia con sus hijos (cambia el `id`) |

Insertar un nodo que ya está en la página **lo mueve**.

### MVC con DOM y eventos
- **Modelo:** array + reglas (regex), sin DOM. **Vista:** DOM + `addEventListener`. **Controlador:** conecta.
- La vista ofrece `alEnviar(funcion)`; el controlador le pasa flechas: `this.vista.alEnviar(d => this.anadir(d))`.
- Cada dato con un `id`; los botones con `data-id`.
- **Ocultar** (`visible: false`, sigue en el array) ≠ **eliminar** (`filter`).
