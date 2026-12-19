// CONTROLADOR: cada acción del usuario es un método.
class ControladorTareas {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }

    anadir() {
        if (this.modelo.anadir(this.vista.leerTexto())) {
            this.vista.vaciarTexto();
            this.actualizar();
        } else {
            this.vista.mostrarError("Escribe una tarea");
        }
    }

    alternar(id) {
        this.modelo.alternar(id);
        this.actualizar();
    }

    borrar(id) {
        this.modelo.borrar(id);
        this.actualizar();
    }

    actualizar() {
        this.vista.mostrar(this.modelo.tareas, this.modelo.pendientes);
    }
}
