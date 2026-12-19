// MODELO: array de tareas { id, texto, hecha } guardado en localStorage.
class ModeloTareas {
    static CLAVE = "nf2_tareas";
    #tareas;

    constructor() {
        // Si no hay nada guardado, getItem devuelve null y se usa []
        this.#tareas = JSON.parse(localStorage.getItem(ModeloTareas.CLAVE)) || [];
    }

    get tareas() { return [...this.#tareas]; }

    get pendientes() { return this.#tareas.filter(t => !t.hecha).length; }

    anadir(texto) {
        if (texto.trim() === "") { return false; }
        // Date.now() sirve de identificador: la posición cambiaría al borrar
        this.#tareas.push({ id: Date.now(), texto: texto.trim(), hecha: false });
        this.#guardar();
        return true;
    }

    alternar(id) {
        const tarea = this.#tareas.find(t => t.id === id);
        tarea.hecha = !tarea.hecha;
        this.#guardar();
    }

    borrar(id) {
        this.#tareas = this.#tareas.filter(t => t.id !== id);
        this.#guardar();
    }

    // Los métodos también pueden ser privados
    #guardar() {
        localStorage.setItem(ModeloTareas.CLAVE, JSON.stringify(this.#tareas));
    }
}
