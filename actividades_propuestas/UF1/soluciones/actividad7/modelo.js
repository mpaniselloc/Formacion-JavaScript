// MODELO: datos y cálculos

const nombreTienda = "Tiendecilla";   // no cambia → const
let producto = "Raqueta";
let precioUnitario = 100;
let cantidad = 2;
let hayStock = true;

function calcularSubtotal(precio, cant) {
    return precio * cant;
}

function calcularPrecioFinal(subtotal) {
    return subtotal * 1.21;           // +21 % IVA
}
