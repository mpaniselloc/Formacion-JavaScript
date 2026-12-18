// VISTA: solo muestra (en la consola)

function mostrarBienvenida(tienda, prod) {
    console.log("¡Bienvenido a " + tienda + "! Has seleccionado: " + prod);
}

function mostrarResultados(subtotal, precioFinal) {
    console.log("Subtotal (sin IVA): " + subtotal + " €");
    console.log("Precio final (21 % IVA): " + precioFinal.toFixed(2) + " €");
}

function mostrarTiposDeDatos(precioFinal, stock) {
    console.log("typeof precioFinal: " + typeof precioFinal);   // number
    console.log("typeof hayStock: " + typeof stock);            // boolean
}
