// CONTROLADOR: conecta la vista con el modelo.

class Controlador {
    #categoria = "";      // filtro actual

    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;

        // Flechas: dentro, "this" sigue siendo el controlador
        this.vista.alInscribir(datos => this.inscribir(datos));
        this.vista.alPulsarTarjeta((accion, licencia) => this.accion(accion, licencia));
        this.vista.alMostrarTodas(() => { this.modelo.mostrarTodas(); this.refrescar(); });
        this.vista.alOcultarTodas(() => { this.modelo.ocultarTodas(); this.refrescar(); });
        this.vista.alMostrarLicencia(licencia => this.mostrarLicencia(licencia));
        this.vista.alFiltrar(categoria => { this.#categoria = categoria; this.refrescar(); });

        this.refrescar();
    }

    inscribir(datos) {
        const errores = this.modelo.inscribir(datos);
        this.vista.mostrarErrores(errores);
        if (Object.keys(errores).length === 0) {
            this.vista.limpiarFormulario();
            this.vista.avisar("Pareja inscrita.");
            this.refrescar();
        }
    }

    accion(accion, licencia) {
        if (accion === "ocultar") {
            this.modelo.ocultar(licencia);
            this.vista.avisar(`La pareja ${licencia} está oculta, pero sigue inscrita.`);
        } else if (accion === "eliminar" && this.vista.confirmar(`¿Eliminar la pareja ${licencia}?`)) {
            this.modelo.eliminar(licencia);
            this.vista.avisar(`La pareja ${licencia} se ha eliminado.`);
        }
        this.refrescar();
    }

    mostrarLicencia(licencia) {
        const existe = this.modelo.mostrar(licencia);
        this.vista.avisar(existe ? `Se muestra la pareja ${licencia}.` : `No hay ninguna pareja con la licencia "${licencia}".`);
        if (existe) this.vista.limpiarBusqueda();
        this.refrescar();
    }

    refrescar() {
        this.vista.pintar(this.modelo.listar(this.#categoria));
        this.vista.mostrarContador(this.modelo.listar().length, this.modelo.total);
    }
}
