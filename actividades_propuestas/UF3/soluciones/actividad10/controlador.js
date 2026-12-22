// CONTROLADOR: conecta.

class Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
        this.vista.alPrestar(datos => this.prestar(datos));
        this.vista.alPulsarLista((accion, codigo) => {
            if (accion === "ocultar") this.modelo.ocultar(codigo);
            if (accion === "devolver") this.modelo.devolver(codigo);
            this.refrescar();
        });
        this.vista.alMostrarTodos(() => { this.modelo.todos(true); this.refrescar(); });
        this.vista.alOcultarTodos(() => { this.modelo.todos(false); this.refrescar(); });
        this.refrescar();
    }

    prestar(datos) {
        const errores = this.modelo.prestar(datos);
        this.vista.mostrarErrores(errores);
        if (Object.keys(errores).length === 0) {
            this.vista.limpiar();
            this.refrescar();
        }
    }

    refrescar() {
        const visibles = this.modelo.visibles();
        this.vista.pintar(visibles);
        this.vista.mostrarContadores(visibles.length, this.modelo.prestamos.length);
    }
}
