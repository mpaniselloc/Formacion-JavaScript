// MODELO: datos del servidor + lo que el usuario cambia, en localStorage.

class Modelo {
    cursos = [];
    favoritos = new Set(JSON.parse(localStorage.getItem("cursos_favoritos")) || []);
    inscripciones = JSON.parse(localStorage.getItem("cursos_inscripciones")) || [];

    async cargar() {
        const r = await fetch("../datos/cursos.json");
        if (!r.ok) throw new Error("No se pudieron cargar los cursos (" + r.status + ")");
        this.cursos = await r.json();
    }

    filtrar(nivel, soloFavoritos) {
        return this.cursos.filter(c =>
            (nivel === "" || c.nivel === nivel) && (!soloFavoritos || this.favoritos.has(c.id)));
    }

    alternarFavorito(id) {
        this.favoritos.has(id) ? this.favoritos.delete(id) : this.favoritos.add(id);
        localStorage.setItem("cursos_favoritos", JSON.stringify([...this.favoritos]));
    }

    // Envía la inscripción al servidor de pruebas y la guarda en local
    async inscribir(idCurso, alumno) {
        const curso = this.cursos.find(c => c.id === idCurso);
        const r = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title: curso.nombre, body: alumno, userId: 1 })
        });
        if (!r.ok) throw new Error("No se pudo enviar la inscripción (" + r.status + ")");
        const respuesta = await r.json();
        const inscripcion = { numero: respuesta.id + this.inscripciones.length, curso: curso.nombre, alumno };
        this.inscripciones.push(inscripcion);
        localStorage.setItem("cursos_inscripciones", JSON.stringify(this.inscripciones));
        return inscripcion;
    }
}
