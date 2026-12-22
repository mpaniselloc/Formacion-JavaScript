// VISTA: todo el DOM y los eventos. No guarda datos ni decide nada.

class Vista {
    constructor() {
        this.formulario = document.getElementById("formulario");
        this.campos = ["licencia", "jugador1", "jugador2", "categoria"].map(id => document.getElementById(id));
        this.contenedor = document.getElementById("parejas");
        this.contador = document.getElementById("contador");
        this.aviso = document.getElementById("aviso");
        this.licenciaBuscada = document.getElementById("licenciaBuscada");
        this.filtro = document.getElementById("filtro");

        // Campo activo: fondo destacado con el foco, normal al perderlo
        this.campos.forEach(campo => {
            campo.addEventListener("focus", () => campo.classList.add("activo"));
            campo.addEventListener("blur", () => campo.classList.remove("activo"));
        });

        // Las licencias, en mayúsculas mientras se escriben
        [this.campos[0], this.licenciaBuscada].forEach(campo => {
            campo.addEventListener("input", () => campo.value = campo.value.toUpperCase());
        });
    }

    // ---------- Eventos: el controlador pasa la función que hay que ejecutar ----------

    alInscribir(funcion) {
        this.formulario.addEventListener("submit", (e) => {
            e.preventDefault();
            const datos = {};
            this.campos.forEach(c => datos[c.id] = c.value.trim());
            funcion(datos);
        });
    }

    // Delegación: un único manejador para los botones de todas las tarjetas
    alPulsarTarjeta(funcion) {
        this.contenedor.addEventListener("click", (e) => {
            const boton = e.target.closest("button[data-accion]");
            if (boton) funcion(boton.dataset.accion, boton.dataset.licencia);
        });
    }

    alMostrarTodas(funcion) { document.getElementById("mostrarTodas").addEventListener("click", funcion); }
    alOcultarTodas(funcion) { document.getElementById("ocultarTodas").addEventListener("click", funcion); }

    alMostrarLicencia(funcion) {
        document.getElementById("mostrarLicencia").addEventListener("click", () => funcion(this.licenciaBuscada.value.trim()));
        this.licenciaBuscada.addEventListener("keydown", (e) => {
            if (e.key === "Enter") funcion(this.licenciaBuscada.value.trim());
        });
    }

    alFiltrar(funcion) {
        this.filtro.addEventListener("change", () => funcion(this.filtro.value));
    }

    // ---------- Pintar ----------

    #crear(etiqueta, texto, clase) {
        const el = document.createElement(etiqueta);
        if (texto) el.textContent = texto;
        if (clase) el.className = clase;
        return el;
    }

    #boton(texto, accion, licencia) {
        const b = this.#crear("button", texto);
        b.dataset.accion = accion;
        b.dataset.licencia = licencia;
        return b;
    }

    pintar(parejas) {
        this.contenedor.replaceChildren();
        if (parejas.length === 0) {
            this.contenedor.appendChild(this.#crear("p", "No hay parejas visibles.", "vacio"));
            return;
        }
        parejas.forEach(p => {
            const tarjeta = this.#crear("article", "", "tarjeta");
            const botones = this.#crear("div", "", "botones");
            botones.append(this.#boton("Ocultar", "ocultar", p.licencia), this.#boton("Eliminar", "eliminar", p.licencia));
            tarjeta.append(
                this.#crear("h3", p.licencia),
                this.#crear("p", p.jugador1),
                this.#crear("p", p.jugador2),
                this.#crear("span", p.categoria, "categoria"),
                botones
            );
            this.contenedor.appendChild(tarjeta);
        });
    }

    mostrarContador(visibles, total) {
        this.contador.textContent = `Visibles: ${visibles} · Inscritas: ${total}`;
    }

    // Un mensaje bajo cada campo; los que no tienen error se limpian
    mostrarErrores(errores) {
        this.campos.forEach(campo => {
            const mensaje = errores[campo.id] || "";
            document.querySelector(`[data-error="${campo.id}"]`).textContent = mensaje;
            campo.classList.toggle("incorrecto", mensaje !== "");
        });
    }

    avisar(texto) { this.aviso.textContent = texto; }
    confirmar(texto) { return confirm(texto); }
    limpiarFormulario() { this.formulario.reset(); this.campos[0].focus(); }
    limpiarBusqueda() { this.licenciaBuscada.value = ""; }
}
