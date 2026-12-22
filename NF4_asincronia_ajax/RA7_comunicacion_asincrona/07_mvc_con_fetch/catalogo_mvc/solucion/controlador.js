// CONTROLADOR: espera al modelo y decide qué pinta la vista.

class Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;

        this.vista.alFiltrar(() => this.refrescar());
        this.vista.alReintentar(() => this.iniciar());
        this.vista.alFavorito(id => { this.modelo.alternarFavorito(id); this.refrescar(); });
        this.vista.alInscribir((id, alumno) => this.inscribir(id, alumno));
        this.vista.pintarInscripciones(this.modelo.inscripciones);

        this.iniciar();
    }

    async iniciar() {
        this.vista.mostrarCargando(true);
        try {
            await this.modelo.cargar();
            this.vista.mostrarError("");
            this.vista.rellenarCursos(this.modelo.cursos);
            this.refrescar();
        } catch (error) {
            this.vista.mostrarError(error.message);
        } finally {
            this.vista.mostrarCargando(false);
        }
    }

    refrescar() {
        const { nivel, soloFavoritos } = this.vista.filtros();
        this.vista.pintar(this.modelo.filtrar(nivel, soloFavoritos), this.modelo.favoritos);
    }

    async inscribir(id, alumno) {
        this.vista.enviando(true);
        try {
            const inscripcion = await this.modelo.inscribir(id, alumno);
            this.vista.mostrarMensaje("Inscripción nº " + inscripcion.numero + " registrada", "ok");
            this.vista.pintarInscripciones(this.modelo.inscripciones);
            this.vista.limpiarFormulario();
        } catch (error) {
            this.vista.mostrarMensaje(error.message, "error");
        } finally {
            this.vista.enviando(false);
        }
    }
}
