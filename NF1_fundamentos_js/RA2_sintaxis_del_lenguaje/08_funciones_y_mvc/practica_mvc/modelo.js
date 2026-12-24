// ✍️ Tu turno 4 · MODELO: CUOTA_MENSUAL y calcularCuota(meses)

const CUOTA_MENSUAL = 35;

function calcularCuota(meses) {
  let total = meses * CUOTA_MENSUAL;
  return meses >= 6 ? total * 0.9 : total; // 10% dto si son 6 meses o + (0,9)
}

// ✍️ Tu turno 5 · exportar constantes y funciones
