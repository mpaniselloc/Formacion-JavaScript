// VISTA: DOM y eventos

class Vista {
    constructor() {
        this.formulario = document.getElementById("formulario");
        this.nombre = document.getElementById("nombre");
        this.telefono = document.getElementById("telefono");
        this.error = document.getElementById("error");
        this.buscar = document.getElementById("buscar");
        this.lista = document.getElementById("lista");
        this.total = document.getElementById("total");
    }

    alAnadir(funcion) {
        this.formulario.addEventListener("submit", (e) => {
            e.preventDefault();
            funcion(this.nombre.value.trim(), this.telefono.value.trim());
        });
    }

    alBorrar(funcion) {
        this.lista.addEventListener("click", (e) => {
            if (e.target.matches("button.borrar")) funcion(Number(e.target.dataset.id));
        });
    }

    alBuscar(funcion) {
        this.buscar.addEventListener("input", () => funcion(this.buscar.value.trim()));
    }

    textoBuscado() { return this.buscar.value.trim(); }

    pintar(contactos) {
        this.lista.replaceChildren();
        contactos.forEach(c => {
            const li = document.createElement("li");
            li.textContent = `${c.nombre} · ${c.telefono}`;
            const boton = document.createElement("button");
            boton.className = "borrar";
            boton.textContent = "Borrar";
            boton.dataset.id = c.id;
            li.appendChild(boton);
            this.lista.appendChild(li);
        });
        this.total.textContent = contactos.length + " contacto(s)";
    }

    mostrarError(texto) { this.error.textContent = texto; }
    limpiar() { this.formulario.reset(); this.nombre.focus(); }
}
