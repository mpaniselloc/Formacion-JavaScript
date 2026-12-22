// MODELO: es el único que pide datos al servidor.

class Modelo {
    cursos = [];

    async cargar() {
        const r = await fetch("datos/cursos.json");
        if (!r.ok) throw new Error("No se pudieron cargar los cursos (" + r.status + ")");
        this.cursos = await r.json();
    }

    filtrar(nivel) {
        return this.cursos.filter(c => nivel === "" || c.nivel === nivel);
    }
}
