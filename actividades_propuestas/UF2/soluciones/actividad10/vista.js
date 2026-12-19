// VISTA: pinta lo que recibe.
class VistaDestinos {
    poner(id, texto) { document.getElementById(id).textContent = texto; }

    mostrarDestino(destino, posicion, total) {
        this.poner("icono", destino.icono);
        this.poner("nombre", destino.nombre);
        this.poner("precio", destino.precio + " €");
        this.poner("posicion", "Destino " + posicion + " de " + total);
    }

    mostrarSorteo(premio) {
        this.poner("sorteo", `${premio.nombre}: antes ${premio.antes} €, ahora ${premio.ahora.toFixed(2)} €`);
    }

    mostrarVisitas(n) { this.poner("visitas", "Visitas: " + n); }
}
