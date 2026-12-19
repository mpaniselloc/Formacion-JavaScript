// CONTROLADOR: un método por cada botón.
class ControladorDestinos {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }

    iniciar() {
        this.vista.mostrarVisitas(this.modelo.contarVisita());
        this.pintar();
    }

    siguiente() {
        this.modelo.siguiente();
        this.pintar();
    }

    anterior() {
        this.modelo.anterior();
        this.pintar();
    }

    sortear() { this.vista.mostrarSorteo(this.modelo.sortear()); }

    pintar() {
        this.vista.mostrarDestino(this.modelo.actual, this.modelo.posicion, this.modelo.total);
    }
}
