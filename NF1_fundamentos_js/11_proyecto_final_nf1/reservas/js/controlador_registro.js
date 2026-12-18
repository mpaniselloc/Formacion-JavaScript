// ============ CONTROLADOR del registro ============

let nombre, apellido;

// !nombre cubre null (Cancelar) y "" (vacío)
do {
    nombre = prompt("Nombre:");
} while (!nombre || nombre.trim() === "");

do {
    apellido = prompt("Primer apellido:");
} while (!apellido || apellido.trim() === "");

let socio = confirm("¿Eres socio del club? (Aceptar = sí)");

let nombreCompleto = guardarJugador(nombre, apellido, socio);   // modelo
mostrarBienvenida(nombreCompleto, socio);                       // vista
