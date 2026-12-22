// MODELO: datos y reglas. No toca el DOM.

class Modelo {
    #siguienteId = 1;
    material = [];

    constructor() {
        ["Pelotas", "Red de repuesto", "Conos"].forEach(n => this.anadir(n));
    }

    // Devuelve "" si se añade, o el texto del error
    anadir(nombre) {
        if (!/^[\p{L} ]{3,30}$/u.test(nombre)) return "Solo letras y espacios, de 3 a 30";
        if (this.material.some(m => m.nombre.toLowerCase() === nombre.toLowerCase())) return "Ya está en la lista";
        this.material.push({ id: this.#siguienteId++, nombre, visible: true });
        return "";
    }

    eliminar(id) {
        this.material = this.material.filter(m => m.id !== id);
    }

    #buscar(id) {
        return this.material.find(m => m.id === id);
    }

    ocultar(id) { this.#buscar(id).visible = false; }
    mostrar(id) { this.#buscar(id).visible = true; }
    mostrarTodos() { this.material.forEach(m => m.visible = true); }
    ocultarTodos() { this.material.forEach(m => m.visible = false); }

    visibles() {
        return this.material.filter(m => m.visible);
    }
}
