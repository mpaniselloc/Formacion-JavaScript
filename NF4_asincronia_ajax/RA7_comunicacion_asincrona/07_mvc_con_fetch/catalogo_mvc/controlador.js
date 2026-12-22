// ✍️ Tu turno 1 · CONTROLADOR: completa los huecos.

class Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
        this.nivel = "";

        // 1. Al cambiar el filtro: guarda el nivel en this.nivel y refresca.


        // 2. Al pulsar Reintentar: vuelve a llamar a iniciar().


        // 3. Arranca (el constructor no puede ser async).

    }

    // 4. async iniciar(): Cargando… → await modelo.cargar() → ocultar error y refrescar;
    //    si falla, mostrar el error; al final, quitar el Cargando…


    // 5. refrescar(): pinta los cursos filtrados por this.nivel.

}
