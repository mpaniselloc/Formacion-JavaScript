// CONTROLADOR: pide el dato, llama al modelo y a la vista
let meses = parseInt(prompt("¿Cuántos meses?", "6"));
if (isNaN(meses) || meses < 1) {
    document.getElementById("salida").innerHTML = "Número de meses no válido";
} else {
    mostrarCuota(meses, calcularCuota(meses));
}
