// VISTA: pinta y escucha.

class Vista {
    constructor() {
        this.nivel = document.getElementById("nivel");
        this.soloFavoritos = document.getElementById("soloFavoritos");
        this.estado = document.getElementById("estado");
        this.error = document.getElementById("error");
        this.lista = document.getElementById("cursos");
        this.formulario = document.getElementById("inscripcion");
        this.selectCurso = document.getElementById("curso");
        this.mensaje = document.getElementById("mensaje");
        this.listaInscripciones = document.getElementById("inscripciones");
    }

    filtros() {
        return { nivel: this.nivel.value, soloFavoritos: this.soloFavoritos.checked };
    }

    alFiltrar(funcion) {
        this.nivel.addEventListener("change", funcion);
        this.soloFavoritos.addEventListener("change", funcion);
    }

    alReintentar(funcion) {
        document.getElementById("reintentar").addEventListener("click", funcion);
    }

    // Delegación: los botones de favorito se crean después
    alFavorito(funcion) {
        this.lista.addEventListener("click", (e) => {
            if (e.target.matches(".fav")) funcion(Number(e.target.dataset.id));
        });
    }

    alInscribir(funcion) {
        this.formulario.addEventListener("submit", (e) => {
            e.preventDefault();
            funcion(Number(this.selectCurso.value), document.getElementById("alumno").value.trim());
        });
    }

    mostrarCargando(si) {
        this.estado.textContent = si ? "Cargando…" : "";
        this.nivel.disabled = si;
    }

    mostrarError(texto) {
        this.error.hidden = texto === "";
        this.error.querySelector("span").textContent = texto;
    }

    pintar(cursos, favoritos) {
        this.lista.innerHTML = cursos.length === 0 ? "<p>No hay cursos.</p>" : cursos.map(c => `
            <article class="curso">
                <button class="fav" data-id="${c.id}" title="Favorito">${favoritos.has(c.id) ? "★" : "☆"}</button>
                <h3>${c.nombre}</h3>
                <p>${c.nivel} · ${c.horas} h</p>
                <p><b>${c.precio} €</b></p>
            </article>`).join("");
    }

    rellenarCursos(cursos) {
        this.selectCurso.innerHTML = cursos.map(c => `<option value="${c.id}">${c.nombre}</option>`).join("");
    }

    enviando(si) {
        this.formulario.querySelector("button").disabled = si;
        if (si) this.mostrarMensaje("Enviando…", "");
    }

    mostrarMensaje(texto, clase) {
        this.mensaje.textContent = texto;
        this.mensaje.className = clase;
    }

    pintarInscripciones(lista) {
        this.listaInscripciones.innerHTML = lista.map(i => `<li>Nº ${i.numero} · ${i.alumno} · ${i.curso}</li>`).join("");
    }

    limpiarFormulario() {
        document.getElementById("alumno").value = "";
    }
}
