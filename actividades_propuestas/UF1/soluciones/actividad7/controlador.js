// CONTROLADOR: pide cálculos al modelo y se los pasa a la vista

function ejecutarAplicacion() {
    let subtotal = calcularSubtotal(precioUnitario, cantidad);
    let precioFinal = calcularPrecioFinal(subtotal);

    mostrarBienvenida(nombreTienda, producto);
    if (!hayStock) {
        console.log("Producto sin stock");
        return;
    }
    mostrarResultados(subtotal, precioFinal);
    mostrarTiposDeDatos(precioFinal, hayStock);
}

ejecutarAplicacion();
