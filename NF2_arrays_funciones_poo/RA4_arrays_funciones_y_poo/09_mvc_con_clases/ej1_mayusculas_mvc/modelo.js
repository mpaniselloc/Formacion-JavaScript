// MODELO: guarda el nombre y lo transforma.
class ModeloNombre {
    #nombre = "";

    // Devuelve false si el nombre no es válido
    establecer(nombre) {
        if (nombre.trim() === "") { return false; }
        this.#nombre = nombre.trim();
        return true;
    }

    enMayusculas() { return this.#nombre.toUpperCase(); }
}
