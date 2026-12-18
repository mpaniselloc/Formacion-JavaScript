// CONTROLADOR de usuario.html

let nombre = prompt("Nombre de pila:");
let apellido = prompt("Primer apellido:");
let completo = "";

if (nombre && apellido) {                 // ni null ni vacío
    completo = guardarJugador(nombre, apellido);
}
mostrarSaludo(completo);
