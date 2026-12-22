// VISTA: busca los elementos, crea nodos y escucha los eventos.

class Vista {
    constructor() {
        this.formulario = document.getElementById("formulario");
        this.campo = document.getElementById("nombre");
        this.error = document.getElementById("error");
        this.lista = document.getElementById("lista");
        this.contador = document.getElementById("contador");
        this.botonMostrar = document.getElementById("mostrarTodos");
        this.botonOcultar = document.getElementById("ocultarTodos");
    }

    alAnadir(funcion) {
        this.formulario.addEventListener("submit", (e) => {
            e.preventDefault();
            funcion(this.campo.value.trim());
        });
    }

    // Delegación: un solo manejador para todos los botones de la lista
    alPulsarEnLista(funcion) {
        this.lista.addEventListener("click", (e) => {
            const boton = e.target.closest("button[data-accion]");
            if (boton) funcion(boton.dataset.accion, Number(boton.dataset.id));
        });
    }

    alMostrarTodos(funcion) { this.botonMostrar.addEventListener("click", funcion); }
    alOcultarTodos(funcion) { this.botonOcultar.addEventListener("click", funcion); }

    #boton(texto, accion, id) {
        const b = document.createElement("button");
        b.textContent = texto;
        b.dataset.accion = accion;
        b.dataset.id = id;
        return b;
    }

    pintar(material) {
        this.lista.replaceChildren();
        material.forEach(m => {
            const li = document.createElement("li");
            li.textContent = m.nombre;
            li.append(this.#boton("Ocultar", "ocultar", m.id), this.#boton("Eliminar", "eliminar", m.id));
            this.lista.appendChild(li);
        });
    }

    mostrarContador(visibles, total) {
        this.contador.textContent = visibles + " visibles de " + total;
    }

    mostrarError(texto) { this.error.textContent = texto; }
    limpiarCampo() { this.campo.value = ""; this.campo.focus(); }
}
