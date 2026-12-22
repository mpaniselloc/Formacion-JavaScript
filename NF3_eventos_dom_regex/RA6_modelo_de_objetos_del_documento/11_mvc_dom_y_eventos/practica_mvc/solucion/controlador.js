// CONTROLADOR: recibe los avisos de la vista y coordina.

class Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;

        // Flechas: dentro, "this" sigue siendo el controlador
        this.vista.alAnadir(nombre => this.anadir(nombre));
        this.vista.alPulsarEnLista((accion, id) => this.accion(accion, id));
        this.vista.alMostrarTodos(() => { this.modelo.mostrarTodos(); this.refrescar(); });
        this.vista.alOcultarTodos(() => { this.modelo.ocultarTodos(); this.refrescar(); });

        this.refrescar();
    }

    anadir(nombre) {
        const error = this.modelo.anadir(nombre);
        this.vista.mostrarError(error);
        if (error === "") {
            this.vista.limpiarCampo();
            this.refrescar();
        }
    }

    accion(accion, id) {
        if (accion === "ocultar") this.modelo.ocultar(id);
        if (accion === "eliminar") this.modelo.eliminar(id);
        this.refrescar();
    }

    refrescar() {
        this.vista.pintar(this.modelo.visibles());
        this.vista.mostrarContador(this.modelo.visibles().length, this.modelo.material.length);
    }
}
