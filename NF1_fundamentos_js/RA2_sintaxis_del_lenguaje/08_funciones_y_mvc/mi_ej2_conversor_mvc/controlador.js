// CONTROLADOR: convertir(), se ejecuta al pulsar el botón

function convertir() {
  let euros = parseFloat(document.getElementById("euros").value);

  if (isNaN(euros) || euros < 0) {
    return mostrarError("Valor inválido");
  } else {
    let dolares = eurosADolares(euros);
    mostrarResultado(euros, dolares);
  }
}
