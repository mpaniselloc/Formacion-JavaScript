// CONTROLADOR de padel.html

let jugador = obtenerJugador();
if (!jugador) {                           // acceso directo sin pasar por usuario.html
    jugador = guardarJugador(prompt("Nombre:") || "", prompt("Apellido:") || "");
}

let edad = parseInt(prompt("Edad:"));
let sexo = (prompt("Sexo (M/F):") || "").toUpperCase();
let ranking = parseInt(prompt("Puesto en el ranking:"));

let a = calcularAsignacion(edad, sexo, ranking);
let texto = jugador + " jugará en la liguilla " + a.liguilla + (a.categoria ? " " + a.categoria : "") + ".";
mostrarResultado(texto);
