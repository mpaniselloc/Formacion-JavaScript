// CONTROLADOR: espera al modelo.

class Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
        this.vista.alFiltrar(() => this.refrescar());
        this.vista.alReintentar(() => this.iniciar());
        this.vista.alFavorito(id => { this.modelo.alternar(id); this.refrescar(); });
        this.iniciar();
    }

    async iniciar() {
        this.vista.mostrarError("");
        this.vista.mostrarCargando(true);
        try {
            await this.modelo.cargar();
            this.refrescar();
        } catch (error) {
            this.vista.mostrarError(error.message);
        } finally {
            this.vista.mostrarCargando(false);
        }
    }

    refrescar() {
        this.vista.pintar(this.modelo.listar(this.vista.soloFavoritas()), this.modelo.favoritas);
    }
}
