// VISTA
function mostrarResultado(euros, dolares) {
    let p = document.getElementById("salida");
    p.style.color = "black";
    p.innerHTML = euros.toFixed(2) + " € = " + dolares.toFixed(2) + " $";
}

function mostrarError(texto) {
    let p = document.getElementById("salida");
    p.style.color = "red";
    p.innerHTML = texto;
}
