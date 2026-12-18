// MODELO: sesión y reglas de asignación

function guardarJugador(nombre, apellido) {
    let completo = (nombre + " " + apellido).toUpperCase();
    sessionStorage.setItem("jugadorNombre", completo);
    return completo;
}

function obtenerJugador() {
    return sessionStorage.getItem("jugadorNombre");   // null si no hay
}

function calcularAsignacion(edad, sexo, ranking) {
    let genero = sexo === "M" ? "masculino" : "femenino";
    let liguilla, categoria = "";

    if (edad > 30) {
        liguilla = "Veteranos " + genero;
    } else {
        liguilla = "Senior " + genero;
        if (ranking >= 1 && ranking <= 50) categoria = "en 1ª categoría";
        else if (ranking <= 100) categoria = "en 2ª categoría";
        else categoria = "en 3ª categoría";
    }
    return { liguilla: liguilla, categoria: categoria };
}
