# NF2 · Parte 10 — Proyecto final: la tienda del club

Proyecto que junta **todo NF2**: arrays de objetos y sus métodos (`filter`, `map`, `find`, `reduce`, `sort`), `Set` y `Map`, funciones flecha, clases con herencia, propiedades privadas y `static`, y **MVC con clases**. Además, recupera `localStorage` del NF1.

Código en la carpeta [`tienda/`](tienda). Ábrelo con doble clic en `tienda/index.html`.

---

## 📋 Enunciado

Una página con un **catálogo** y un **carrito**.

### Catálogo
1. Muestra los productos en tarjetas: nombre, categoría y precio.
2. Los productos **en oferta** enseñan el precio anterior tachado y el porcentaje de descuento.
3. Un desplegable filtra por **categoría**; sus opciones salen de los propios productos, sin repetir.
4. Otro desplegable ordena por **nombre** o por **precio**.
5. Si un producto no tiene stock, el botón aparece desactivado con el texto *"Agotado"*.

### Carrito
1. **Añadir** suma una unidad, sin pasar nunca del stock.
2. Botones **+**, **−** y **Quitar** en cada línea. Si se llega a 0, la línea desaparece.
3. Muestra el subtotal, un **10 % de descuento** si el subtotal supera los 100 € y el total.
4. Se guarda en **`localStorage`**: al recargar la página sigue ahí.
5. **Vaciar** lo deja a cero.

### Estructura
- `js/producto.js` → clases `Producto` y `ProductoOferta` (hereda de `Producto`).
- `js/modelo.js` → catálogo y carrito: datos y cálculos.
- `js/vista.js` → todo lo que se pinta.
- `js/controlador.js` → recibe los clics y coordina.

---

## 🧭 Solución explicada paso a paso

### 1. Los productos (`producto.js`)
- `Producto` tiene un getter `precio`. `ProductoOferta` lo **sobrescribe** y calcula el precio rebajado a partir de `super.precio`.
- El resto del programa solo usa `producto.precio`, sin preguntar si está en oferta: cada objeto responde a su manera (**polimorfismo**).

### 2. El modelo (`modelo.js`)
- `#catalogo` es un **array** de objetos; `#carrito` es un **`Map`** de `id → cantidad`. Con un `Map` es inmediato saber cuántas unidades hay de un producto y no se puede repetir la línea.
- `categorias` → `[...new Set(this.#catalogo.map(p => p.categoria))]`: una línea para sacar las categorías sin repetir.
- `listar(categoria, orden)` → `filter` y luego `sort`. Como `filter` ya devuelve un array nuevo, ordenar no altera el catálogo.
- `cambiar(id, unidades)` → suma o resta, comprueba el stock y borra la línea si queda a 0.
- `resumen()` → `reduce` para el subtotal, y ahí se aplica el descuento.
- `#guardar()` → un `Map` no se convierte directamente a JSON: se guarda `[...this.#carrito]` y se recupera con `new Map(JSON.parse(…))`.

### 3. La vista (`vista.js`)
- Recibe los datos ya preparados y construye el HTML con `map` y `join("")`.
- Los botones llaman a `app.cambiar(id, 1)`, `app.cambiar(id, -1)`, `app.quitar(id)`…

### 4. El controlador (`controlador.js`)
- Cada acción es un método corto: **cambiar el modelo y volver a pintar**.
- Recibe el modelo y la vista en el constructor.

---

## 🧪 Experimentos

1. Añade un producto nuevo al catálogo con una categoría que no exista. ¿Aparece sola en el desplegable?
2. F12 → Aplicación → Local Storage → mira la clave `tienda_carrito`: es un array de parejas `[id, cantidad]`.
3. Añade la pala (89,90 €) y las zapatillas (59,50 €, ya rebajadas). Comprueba a mano: 149,40 € → −10 % = **134,46 €**.
4. Escribe `app.modelo.resumen()` en la consola: puedes probar el modelo sin tocar la página.

## 🚀 Para ampliar

- Un buscador por nombre (`includes`).
- Una clase `ProductoPack`, formada por varios productos, cuyo precio sea la suma con un 15 % menos.
- Mostrar cuántas unidades hay en el carrito junto al título.
