// VISTA: solo muestra lo que le pasan.
class Vista {
    constructor() {
        this.marcador = document.getElementById("marcador");
        this.ganador = document.getElementById("ganador");
    }

    mostrar(puntos) { this.marcador.innerHTML = puntos.join(" - "); }

    mostrarGanador(numero) {
        this.ganador.innerHTML = numero === -1 ? "" : "Gana el equipo " + (numero + 1);
    }
}
