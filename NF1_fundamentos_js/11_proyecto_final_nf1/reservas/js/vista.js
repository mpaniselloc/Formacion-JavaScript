// ============ VISTA: solo pinta. No calcula. ============

function contenedor() {
    return document.getElementById("contenido");
}

function mostrarBienvenida(nombre, socio) {
    contenedor().innerHTML = `
        <h2>¡Bienvenido/a, ${nombre}!</h2>
        <p>${socio ? "Eres socio: tienes un 20 % de descuento." : "No eres socio: tarifa normal."}</p>
        <p><a href="reserva.html">Reservar pista →</a></p>`;
}

function mostrarAviso(texto) {
    contenedor().innerHTML = `<p class="aviso">${texto}</p>`;
}

function mostrarResumen(jugador, r, totalReservas) {
    let filas = "";
    for (let linea of r.desglose) {
        filas += `<tr class="${linea.punta ? "punta" : ""}">
                    <td>${linea.franja}</td>
                    <td>${linea.punta ? "Hora punta" : "Normal"}</td>
                    <td>${linea.precio.toFixed(2)} €</td>
                  </tr>`;
    }

    contenedor().innerHTML = `
        <h2>Reserva confirmada</h2>
        <p><b>${jugador.nombre}</b> · ${r.dia} · Pista <b>${r.pista}</b> · ${r.horas} h desde las ${r.inicio}:00</p>
        <table>
            <tr><th>Franja</th><th>Tipo</th><th>Precio</th></tr>
            ${filas}
        </table>
        <p>Subtotal: ${r.subtotal.toFixed(2)} €</p>
        <p>Descuento socio: −${r.descuento.toFixed(2)} €</p>
        <p class="total">Total: ${r.total.toFixed(2)} €</p>
        <p><small>Reservas guardadas en este navegador: ${totalReservas}</small></p>`;
}
