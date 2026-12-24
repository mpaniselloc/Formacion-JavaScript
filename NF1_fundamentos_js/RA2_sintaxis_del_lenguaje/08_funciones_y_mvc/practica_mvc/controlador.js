// ✍️ Tu turno 4 · CONTROLADOR: pedir meses, llamar al modelo y a la vista

//Pedimos los meses

let meses;
do {
  meses = parseInt(prompt("Introduce los meses: (1-12)"));
} while (isNaN(meses) || meses < 1 || meses > 12);
//Llamamos al modelo para calcular el total y guardamos el resultado en una variable

let total = calcularCuota(meses);

// Llamamos a la funcion de MostrarCuota para mostrar el resultado

mostrarCuota(meses, total);
