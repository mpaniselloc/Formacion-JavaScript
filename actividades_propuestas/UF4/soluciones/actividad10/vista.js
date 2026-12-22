// VISTA: pinta y escucha.

class Vista {
    constructor() {
        this.galeria = document.getElementById("galeria");
        this.casilla = document.getElementById("soloFavoritas");
        this.estado = document.getElementById("estado");
        this.error = document.getElementById("error");
    }

    soloFavoritas() { return this.casilla.checked; }

    alFiltrar(funcion) { this.casilla.addEventListener("change", funcion); }
    alReintentar(funcion) { document.getElementById("reintentar").addEventListener("click", funcion); }

    alFavorito(funcion) {
        this.galeria.addEventListener("click", (e) => {
            if (e.target.matches(".fav")) funcion(Number(e.target.dataset.id));
        });
    }

    mostrarCargando(si) { this.estado.textContent = si ? "Cargando…" : ""; }

    mostrarError(texto) {
        this.error.hidden = texto === "";
        this.error.querySelector("span").textContent = texto;
    }

    pintar(fotos, favoritas) {
        this.galeria.innerHTML = fotos.length === 0 ? "<p>No hay fotos.</p>" : fotos.map(f => `
            <figure>
                <img src="${f.thumbnailUrl}" alt="${f.title}">
                <button class="fav" data-id="${f.id}">${favoritas.has(f.id) ? "★" : "☆"}</button>
                <figcaption>${f.title}</figcaption>
            </figure>`).join("");
    }
}
