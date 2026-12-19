// ============ MODELO: datos y cálculos. No toca la página. ============

class ModeloTienda {
    static CLAVE = "tienda_carrito";
    static MINIMO_DESCUENTO = 100;   // €
    static DESCUENTO = 0.10;

    #catalogo = [
        new Producto(1, "Pala Pro", "Palas", 89.90, 4),
        new ProductoOferta(2, "Pala Iniciación", "Palas", 45, 6, 20),
        new Producto(3, "Bote de pelotas", "Accesorios", 5.50, 30),
        new Producto(4, "Grip", "Accesorios", 3.95, 0),
        new ProductoOferta(5, "Zapatillas", "Ropa", 85, 3, 30),
        new Producto(6, "Camiseta", "Ropa", 19.95, 10)
    ];
    #carrito;   // Map: id del producto → cantidad

    constructor() {
        const guardado = JSON.parse(localStorage.getItem(ModeloTienda.CLAVE)) || [];
        this.#carrito = new Map(guardado);
    }

    // Set elimina las categorías repetidas
    get categorias() {
        return [...new Set(this.#catalogo.map(p => p.categoria))];
    }

    listar(categoria, orden) {
        const comparar = {
            nombre: (a, b) => a.nombre.localeCompare(b.nombre),
            barato: (a, b) => a.precio - b.precio,
            caro: (a, b) => b.precio - a.precio
        };
        // filter devuelve un array nuevo: sort no altera el catálogo
        return this.#catalogo
            .filter(p => categoria === "" || p.categoria === categoria)
            .sort(comparar[orden]);
    }

    // unidades puede ser positivo (añadir) o negativo (quitar)
    cambiar(id, unidades) {
        const producto = this.#catalogo.find(p => p.id === id);
        const nueva = (this.#carrito.get(id) || 0) + unidades;

        if (nueva > producto.stock) { return; }   // no hay más unidades
        if (nueva <= 0) {
            this.#carrito.delete(id);
        } else {
            this.#carrito.set(id, nueva);
        }
        this.#guardar();
    }

    quitar(id) {
        this.#carrito.delete(id);
        this.#guardar();
    }

    vaciar() {
        this.#carrito.clear();
        this.#guardar();
    }

    // Todo lo que la vista necesita para pintar el carrito
    resumen() {
        const lineas = [...this.#carrito].map(([id, cantidad]) => {
            const producto = this.#catalogo.find(p => p.id === id);
            return { id, nombre: producto.nombre, cantidad, importe: producto.precio * cantidad };
        });

        const subtotal = lineas.reduce((acc, l) => acc + l.importe, 0);
        const descuento = subtotal > ModeloTienda.MINIMO_DESCUENTO
            ? subtotal * ModeloTienda.DESCUENTO
            : 0;

        return { lineas, subtotal, descuento, total: subtotal - descuento };
    }

    // Un Map no se convierte a JSON directamente: se guarda como array de parejas
    #guardar() {
        localStorage.setItem(ModeloTienda.CLAVE, JSON.stringify([...this.#carrito]));
    }
}
