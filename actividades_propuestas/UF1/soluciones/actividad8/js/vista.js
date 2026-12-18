// VISTA

function mostrarSaludo(nombre) {
    document.getElementById("saludo").innerHTML = nombre
        ? `<h3>¡Bienvenido/a al torneo, ${nombre}!</h3>`
        : `<p style="color:red">Debes introducir un nombre y un apellido.</p>`;
}

function mostrarResultado(texto) {
    document.getElementById("resultado").innerHTML = `<p><strong>${texto}</strong></p>`;
}
