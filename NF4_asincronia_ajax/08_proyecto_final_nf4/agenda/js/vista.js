// VISTA: DOM y eventos.

class Vista {
    constructor() {
        this.dia = document.getElementById("dia");
        this.buscar = document.getElementById("buscar");
        this.total = document.getElementById("total");
        this.estado = document.getElementById("estado");
        this.error = document.getElementById("error");
        this.contenedor = document.getElementById("actividades");
        this.mias = document.getElementById("mias");
        this.horas = document.getElementById("horas");
        this.cuentaAtras = document.getElementById("cuentaAtras");
        this.tiempo = document.getElementById("tiempo");
    }

    filtros() {
        return { dia: this.dia.value, texto: this.buscar.value.trim() };
    }

    alFiltrar(funcion) {
        this.dia.addEventListener("change", funcion);
        this.buscar.addEventListener("input", funcion);
    }

    alReintentar(funcion) {
        document.getElementById("reintentar").addEventListener("click", funcion);
    }

    // Delegación: un manejador para todos los botones de las tarjetas
    alPulsar(funcion) {
        this.contenedor.addEventListener("click", (e) => {
            const boton = e.target.closest("button[data-accion]");
            if (boton && !boton.disabled) funcion(boton.dataset.accion, Number(boton.dataset.id));
        });
    }

    mostrarCargando(si) {
        this.estado.textContent = si ? "Cargando actividades…" : "";
    }

    mostrarError(texto) {
        this.error.hidden = texto === "";
        this.error.querySelector("span").textContent = texto;
    }

    avisar(texto) {
        this.estado.textContent = texto;
    }

    #crear(etiqueta, texto, clase) {
        const el = document.createElement(etiqueta);
        if (texto !== undefined) el.textContent = texto;
        if (clase) el.className = clase;
        return el;
    }

    // datos: [{ actividad, monitor, libres, apuntado }]
    pintar(datos) {
        this.contenedor.replaceChildren();
        this.total.textContent = datos.length + (datos.length === 1 ? " actividad" : " actividades");
        if (datos.length === 0) {
            this.contenedor.appendChild(this.#crear("p", "No hay actividades con esos filtros.", "vacio"));
            return;
        }
        for (const { actividad: a, monitor, libres, apuntado } of datos) {
            const tarjeta = this.#crear("article", undefined, "actividad" + (apuntado ? " apuntada" : ""));
            const ocupacion = Math.round((a.plazas - libres) / a.plazas * 100);
            const barra = this.#crear("div", undefined, "barra");
            const relleno = document.createElement("div");
            relleno.style.width = ocupacion + "%";
            barra.appendChild(relleno);

            const boton = this.#crear("button", apuntado ? "Desapuntarme" : libres > 0 ? "Apuntarme" : "Completa");
            boton.dataset.accion = apuntado ? "desapuntar" : "apuntar";
            boton.dataset.id = a.id;
            boton.disabled = !apuntado && libres <= 0;

            tarjeta.append(
                this.#crear("h3", a.nombre),
                this.#crear("p", `${a.dia} · ${a.hora} · ${a.duracion} h`),
                this.#crear("p", "Monitor: " + monitor),
                this.#crear("p", `${libres} plazas libres de ${a.plazas}`),
                barra
            );
            if (apuntado) tarjeta.appendChild(this.#crear("span", "Apuntado", "etiqueta"));
            tarjeta.appendChild(this.#crear("p"));
            tarjeta.lastChild.appendChild(boton);
            this.contenedor.appendChild(tarjeta);
        }
    }

    marcarEnviando(id) {
        const boton = this.contenedor.querySelector(`button[data-id="${id}"]`);
        if (boton) { boton.disabled = true; boton.textContent = "Enviando…"; }
    }

    pintarMias(actividades) {
        this.mias.replaceChildren();
        if (actividades.length === 0) this.mias.appendChild(this.#crear("li", "Todavía ninguna", "vacio"));
        actividades.forEach(a => this.mias.appendChild(this.#crear("li", `${a.dia} ${a.hora} · ${a.nombre}`)));
        const horas = actividades.reduce((s, a) => s + a.duracion, 0);
        this.horas.textContent = horas ? `Total: ${horas} h a la semana` : "";
    }

    pintarCuentaAtras(proxima, ahora) {
        if (!proxima) {
            this.cuentaAtras.textContent = "Apúntate a una actividad para ver cuánto falta.";
            return;
        }
        let s = Math.floor((proxima.fecha - ahora) / 1000);
        const d = Math.floor(s / 86400); s %= 86400;
        const h = Math.floor(s / 3600); s %= 3600;
        const m = Math.floor(s / 60); s %= 60;
        const dos = n => String(n).padStart(2, "0");
        this.cuentaAtras.textContent =
            `Próxima: ${proxima.actividad.nombre} en ${d ? d + " d " : ""}${dos(h)}:${dos(m)}:${dos(s)}`;
    }

    pintarTiempo(grados) {
        this.tiempo.textContent = Math.round(grados) + " °C";
    }
}
