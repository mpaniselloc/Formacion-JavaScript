// VISTA: DOM y eventos.

class Vista {
    constructor() {
        this.formulario = document.getElementById("formulario");
        this.campos = ["codigo", "titulo", "socio"].map(id => document.getElementById(id));
        this.lista = document.getElementById("lista");
        this.contadores = document.getElementById("contadores");
        this.campos[0].addEventListener("input", e => e.target.value = e.target.value.toUpperCase());
    }

    alPrestar(funcion) {
        this.formulario.addEventListener("submit", (e) => {
            e.preventDefault();
            const datos = {};
            this.campos.forEach(c => datos[c.id] = c.value.trim());
            funcion(datos);
        });
    }

    alPulsarLista(funcion) {
        this.lista.addEventListener("click", (e) => {
            const b = e.target.closest("button[data-accion]");
            if (b) funcion(b.dataset.accion, b.dataset.codigo);
        });
    }

    alMostrarTodos(funcion) { document.getElementById("mostrarTodos").addEventListener("click", funcion); }
    alOcultarTodos(funcion) { document.getElementById("ocultarTodos").addEventListener("click", funcion); }

    #boton(texto, accion, codigo) {
        const b = document.createElement("button");
        b.textContent = texto;
        b.dataset.accion = accion;
        b.dataset.codigo = codigo;
        return b;
    }

    pintar(prestamos) {
        this.lista.replaceChildren();
        prestamos.forEach(p => {
            const li = document.createElement("li");
            li.textContent = `${p.codigo} · ${p.titulo} · ${p.socio}`;
            li.append(this.#boton("Ocultar", "ocultar", p.codigo), this.#boton("Devolver", "devolver", p.codigo));
            this.lista.appendChild(li);
        });
    }

    mostrarContadores(visibles, total) {
        this.contadores.textContent = `Visibles: ${visibles} · Prestados: ${total}`;
    }

    mostrarErrores(errores) {
        this.campos.forEach(c => document.querySelector(`[data-error="${c.id}"]`).textContent = errores[c.id] || "");
    }

    limpiar() { this.formulario.reset(); this.campos[0].focus(); }
}
