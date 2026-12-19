// CONTROLADOR: recibe los clics y coordina.
class Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }

    punto(equipo) {
        if (this.modelo.ganador() !== -1) { return; }   // el partido ya ha terminado
        this.modelo.sumar(equipo);
        this.actualizar();
    }

    reiniciar() {
        this.modelo.reiniciar();
        this.actualizar();
    }

    actualizar() {
        this.vista.mostrar(this.modelo.puntos);
        this.vista.mostrarGanador(this.modelo.ganador());
    }
}
