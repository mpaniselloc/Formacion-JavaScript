// MODELO: datos y lógica
const CUOTA_MENSUAL = 35;

function calcularCuota(meses) {
    let total = CUOTA_MENSUAL * meses;
    return meses >= 6 ? total * 0.9 : total;   // 10 % de descuento desde 6 meses
}
