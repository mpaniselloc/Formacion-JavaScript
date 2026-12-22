// VISTA: pinta y escucha.

class Vista {
    constructor() {
        this.nivel = document.getElementById("nivel");
        this.estado = document.getElementById("estado");
        this.error = document.getElementById("error");
        this.lista = document.getElementById("cursos");
    }

    alFiltrar(funcion) {
        this.nivel.addEventListener("change", () => funcion(this.nivel.value));
    }

    alReintentar(funcion) {
        document.getElementById("reintentar").addEventListener("click", funcion);
    }

    mostrarCargando(si) {
        this.estado.textContent = si ? "Cargando…" : "";
        this.nivel.disabled = si;
    }

    // Texto vacío = ocultar el error
    mostrarError(texto) {
        this.error.hidden = texto === "";
        this.error.querySelector("span").textContent = texto;
    }

    pintar(cursos) {
        this.lista.innerHTML = cursos.length === 0 ? "<p>No hay cursos.</p>" : cursos.map(c => `
            <article class="curso">
                <h3>${c.nombre}</h3>
                <p>${c.nivel} · ${c.horas} h</p>
                <p><b>${c.precio} €</b></p>
            </article>`).join("");
    }
}
