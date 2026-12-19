// VISTA: lee el input y muestra mensajes.
class VistaNombre {
    constructor() {
        this.entrada = document.getElementById("nombre");
        this.mensaje = document.getElementById("mensaje");
    }

    leerNombre() { return this.entrada.value; }

    mostrar(texto) { this.mensaje.textContent = texto; }
}
