// ============ CONTROLADOR de la reserva ============

let jugador = obtenerJugador();

if (!jugador) {
    mostrarAviso('No has iniciado sesión. <a href="index.html">Regístrate primero</a>.');
} else {
    // 1. Día válido
    let dia;
    do {
        dia = prompt("Día de la semana (lunes a domingo):") || "";
    } while (tarifaDia(dia) === 0);

    // 2. Hora de inicio entre 9 y 20
    let inicio;
    do {
        inicio = parseInt(prompt("Hora de inicio (9 a 20):"));
    } while (isNaN(inicio) || inicio < 9 || inicio > 20);

    // 3. Horas entre 1 y 3, sin pasar de las 22:00
    let horas;
    do {
        horas = parseInt(prompt("¿Cuántas horas? (1 a 3, cierre a las 22:00)"));
    } while (isNaN(horas) || horas < 1 || horas > 3 || inicio + horas > 22);

    let reserva = calcularReserva(dia.toLowerCase(), inicio, horas, jugador.socio);  // modelo
    let total = guardarEnHistorial(reserva);                                         // modelo
    mostrarResumen(jugador, reserva, total);                                          // vista
}
