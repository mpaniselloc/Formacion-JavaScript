// ============ PRODUCTOS ============

class Producto {
    #precio;   // privado: se lee con el getter

    constructor(id, nombre, categoria, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.categoria = categoria;
        this.#precio = precio;
        this.stock = stock;
    }

    get precio() { return this.#precio; }
}

// Un producto en oferta ES UN producto, con un descuento
class ProductoOferta extends Producto {
    constructor(id, nombre, categoria, precio, stock, descuento) {
        super(id, nombre, categoria, precio, stock);
        this.descuento = descuento;   // en %
    }

    get precioAnterior() { return super.precio; }

    // Sobrescribe el getter: quien use .precio recibe ya el rebajado
    get precio() { return super.precio * (1 - this.descuento / 100); }
}
