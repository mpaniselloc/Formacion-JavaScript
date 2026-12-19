// CONTROLADOR: conecta los dos.
class ControladorNombre {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }

    convertir() {
        const nombre = this.vista.leerNombre();
        if (this.modelo.establecer(nombre)) {
            this.vista.mostrar("En mayúsculas: " + this.modelo.enMayusculas());
        } else {
            this.vista.mostrar("Escribe un nombre");
        }
    }
}
