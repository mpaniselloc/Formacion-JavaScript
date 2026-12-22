// CONTROLADOR: espera al modelo y decide qué pinta la vista.

class Controlador {
    #reloj = null;

    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;

        this.vista.alFiltrar(() => this.refrescar());
        this.vista.alReintentar(() => this.iniciar());
        this.vista.alPulsar((accion, id) => accion === "apuntar" ? this.apuntar(id) : this.desapuntar(id));

        // El tiempo va aparte y sin esperar: si falla, no pasa nada
        this.modelo.tiempo()
            .then(grados => this.vista.pintarTiempo(grados))
            .catch(() => {});

        this.iniciar();
    }

    async iniciar() {
        this.vista.mostrarError("");
        this.vista.mostrarCargando(true);
        try {
            await this.modelo.cargar();
            this.refrescar();
            this.#arrancarReloj();
        } catch (error) {
            this.vista.mostrarError(error.message);
        } finally {
            this.vista.mostrarCargando(false);
        }
    }

    refrescar() {
        const { dia, texto } = this.vista.filtros();
        this.vista.pintar(this.modelo.filtrar(dia, texto).map(a => ({
            actividad: a,
            monitor: this.modelo.monitor(a),
            libres: this.modelo.libres(a),
            apuntado: this.modelo.estaApuntado(a.id)
        })));
        this.vista.pintarMias(this.modelo.mias());
        this.#tic();
    }

    async apuntar(id) {
        this.vista.marcarEnviando(id);
        try {
            await this.modelo.apuntar(id);
            this.vista.avisar("¡Apuntado!");
        } catch (error) {
            this.vista.avisar(error.message);
        } finally {
            this.refrescar();
        }
    }

    desapuntar(id) {
        this.modelo.desapuntar(id);
        this.vista.avisar("Te has desapuntado.");
        this.refrescar();
    }

    #tic() {
        const ahora = new Date();
        this.vista.pintarCuentaAtras(this.modelo.proxima(ahora), ahora);
    }

    // Un solo intervalo, aunque se reintente la carga
    #arrancarReloj() {
        if (this.#reloj !== null) return;
        this.#reloj = setInterval(() => this.#tic(), 1000);
    }
}
