// MODELO: guarda los puntos y sabe quién gana. No toca la página.
class Modelo {
    static META = 10;
    #puntos = [0, 0];

    get puntos() { return [...this.#puntos]; }   // copia, para proteger el original

    sumar(equipo) { this.#puntos[equipo]++; }

    reiniciar() { this.#puntos = [0, 0]; }

    // findIndex devuelve la posición del equipo que ha llegado, o -1 si ninguno
    ganador() { return this.#puntos.findIndex(p => p >= Modelo.META); }
}
