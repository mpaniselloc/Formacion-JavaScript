// ============ MODELO: datos y cálculos. No toca la página. ============

const SUPLEMENTO_PUNTA = 2;     // €/hora a partir de las 18:00
const HORA_PUNTA = 18;
const DESCUENTO_SOCIO = 0.20;   // 20 %

// --- Sesión del jugador (sessionStorage) ---
function guardarJugador(nombre, apellido, socio) {
    let nombreCompleto = (nombre.trim() + " " + apellido.trim()).toUpperCase();
    sessionStorage.setItem("jugador", nombreCompleto);
    sessionStorage.setItem("socio", socio);          // se guarda como "true" / "false"
    return nombreCompleto;
}

function obtenerJugador() {
    let nombre = sessionStorage.getItem("jugador");
    if (!nombre) return null;
    return { nombre: nombre, socio: sessionStorage.getItem("socio") === "true" };
}

// --- Tarifas ---
function tarifaDia(dia) {
    switch (dia.toLowerCase()) {
        case "lunes":
        case "martes":
        case "miercoles":
        case "miércoles":
        case "jueves":
            return 8;
        case "viernes":
            return 10;
        case "sabado":
        case "sábado":
        case "domingo":
            return 12;
        default:
            return 0;    // día no válido
    }
}

// --- Cálculo de la reserva con desglose hora a hora ---
function calcularReserva(dia, inicio, horas, socio) {
    let base = tarifaDia(dia);
    let subtotal = 0;
    let desglose = [];

    for (let h = inicio; h < inicio + horas; h++) {
        let punta = h >= HORA_PUNTA;
        let precioHora = punta ? base + SUPLEMENTO_PUNTA : base;
        subtotal += precioHora;
        desglose.push({ franja: `${h}:00 - ${h + 1}:00`, punta: punta, precio: precioHora });
    }

    let descuento = socio ? subtotal * DESCUENTO_SOCIO : 0;

    return {
        dia: dia,
        inicio: inicio,
        horas: horas,
        pista: Math.floor(Math.random() * 6) + 1,   // pista aleatoria 1-6
        desglose: desglose,
        subtotal: subtotal,
        descuento: descuento,
        total: subtotal - descuento,
        fecha: new Date().toLocaleString()
    };
}

// --- Historial permanente (localStorage + JSON) ---
function guardarEnHistorial(reserva) {
    let historial = JSON.parse(localStorage.getItem("historial")) || [];
    historial.push(reserva);
    localStorage.setItem("historial", JSON.stringify(historial));
    return historial.length;
}
