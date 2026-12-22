// CONTROLADOR: coordina

class Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
        this.vista.alAnadir((nombre, telefono) => this.anadir(nombre, telefono));
        this.vista.alBorrar(id => { this.modelo.borrar(id); this.refrescar(); });
        this.vista.alBuscar(() => this.refrescar());
        this.refrescar();
    }

    anadir(nombre, telefono) {
        const error = this.modelo.anadir(nombre, telefono);
        this.vista.mostrarError(error);
        if (error === "") {
            this.vista.limpiar();
            this.refrescar();
        }
    }

    // Siempre se pinta lo que cumple la búsqueda actual
    refrescar() {
        this.vista.pintar(this.modelo.filtrar(this.vista.textoBuscado()));
    }
}
