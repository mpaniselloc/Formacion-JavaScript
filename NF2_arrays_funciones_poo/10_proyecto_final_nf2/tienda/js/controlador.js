// ============ CONTROLADOR: recibe los clics y coordina. ============

class ControladorTienda {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }

    iniciar() {
        this.vista.mostrarCategorias(this.modelo.categorias);
        this.mostrarCatalogo();
        this.mostrarCarrito();
    }

    mostrarCatalogo() {
        const { categoria, orden } = this.vista.leerFiltros();
        this.vista.mostrarCatalogo(this.modelo.listar(categoria, orden));
    }

    mostrarCarrito() {
        this.vista.mostrarCarrito(this.modelo.resumen());
    }

    cambiar(id, unidades) {
        this.modelo.cambiar(id, unidades);
        this.mostrarCarrito();
    }

    quitar(id) {
        this.modelo.quitar(id);
        this.mostrarCarrito();
    }

    vaciar() {
        this.modelo.vaciar();
        this.mostrarCarrito();
    }
}
