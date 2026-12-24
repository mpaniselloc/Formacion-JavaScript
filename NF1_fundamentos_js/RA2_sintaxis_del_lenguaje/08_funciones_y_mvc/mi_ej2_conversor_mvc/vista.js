// VISTA: mostrarResultado(euros, dolares) y mostrarError(texto)

function mostrarResultado(euros, dolares) {
  let salida = document.getElementById("salida");
  salida.style.color = "black";
  salida.innerHTML = `<b>${euros.toFixed(2)} € = ${dolares.toFixed(2)} $</b>`;
}

function mostrarError(texto) {
  let salida = document.getElementById("salida");
  salida.style.color = "red";
  salida.textContent = texto;
}
