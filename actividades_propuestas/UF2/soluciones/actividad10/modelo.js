// MODELO: destinos, posición actual, sorteo y visitas.
class ModeloDestinos {
    static DESCUENTO = 0.15;
    #indice = 0;
    #destinos = [
        { nombre: "Lisboa", precio: 220, icono: "🚋" },
        { nombre: "Roma", precio: 260, icono: "🏛️" },
        { nombre: "Atenas", precio: 310, icono: "🏺" },
        { nombre: "Tokio", precio: 980, icono: "🗼" },
        { nombre: "Nueva York", precio: 740, icono: "🗽" },
        { nombre: "El Cairo", precio: 520, icono: "🐪" }
    ];

    get actual() { return this.#destinos[this.#indice]; }
    get posicion() { return this.#indice + 1; }
    get total() { return this.#destinos.length; }

    // El resto de la división vuelve a 0 después del último
    siguiente() { this.#indice = (this.#indice + 1) % this.total; }

    // Se suma total para que nunca salga negativo: (0 - 1 + 6) % 6 = 5
    anterior() { this.#indice = (this.#indice - 1 + this.total) % this.total; }

    sortear() {
        const azar = Math.floor(Math.random() * this.total);
        const { nombre, precio } = this.#destinos[azar];
        return { nombre, antes: precio, ahora: precio * (1 - ModeloDestinos.DESCUENTO) };
    }

    contarVisita() {
        const visitas = (parseInt(localStorage.getItem("destinos_visitas")) || 0) + 1;
        localStorage.setItem("destinos_visitas", visitas);
        return visitas;
    }
}
