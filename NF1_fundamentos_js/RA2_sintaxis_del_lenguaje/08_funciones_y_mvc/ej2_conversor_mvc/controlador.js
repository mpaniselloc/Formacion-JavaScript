// CONTROLADOR: se ejecuta al pulsar el botón
function convertir() {
    let euros = parseFloat(document.getElementById("euros").value);
    if (isNaN(euros) || euros < 0) {
        mostrarError("Introduce una cantidad válida");
    } else {
        mostrarResultado(euros, eurosADolares(euros));
    }
}
