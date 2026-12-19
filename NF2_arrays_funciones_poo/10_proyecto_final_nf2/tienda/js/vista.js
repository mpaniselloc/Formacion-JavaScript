// ============ VISTA: lee los desplegables y pinta. No calcula. ============

class VistaTienda {
    constructor() {
        this.categoria = document.getElementById("categoria");
        this.orden = document.getElementById("orden");
        this.catalogo = document.getElementById("catalogo");
        this.carrito = document.getElementById("carrito");
    }

    euros(n) { return n.toFixed(2).replace(".", ",") + " €"; }

    leerFiltros() {
        return { categoria: this.categoria.value, orden: this.orden.value };
    }

    mostrarCategorias(categorias) {
        this.categoria.innerHTML = "<option value=''>Todas</option>" +
            categorias.map(c => `<option>${c}</option>`).join("");
    }

    mostrarCatalogo(productos) {
        this.catalogo.innerHTML = productos.map(p => this.tarjeta(p)).join("");
    }

    tarjeta(p) {
        const oferta = p instanceof ProductoOferta
            ? `<span class="antes">${this.euros(p.precioAnterior)}</span>
               <span class="oferta">-${p.descuento} %</span>`
            : "";
        const boton = p.stock === 0
            ? "<button disabled>Agotado</button>"
            : `<button onclick="app.cambiar(${p.id}, 1)">Añadir</button>`;

        return `<div class="tarjeta">
                    <h3>${p.nombre}</h3>
                    <p class="categoria">${p.categoria}</p>
                    <p class="precio">${this.euros(p.precio)} ${oferta}</p>
                    ${boton}
                </div>`;
    }

    mostrarCarrito(r) {
        if (r.lineas.length === 0) {
            this.carrito.innerHTML = "<p>Está vacío.</p>";
            return;
        }

        const lineas = r.lineas.map(l => `
            <div class="linea">
                <b>${l.nombre}</b>: ${this.euros(l.importe)}<br>
                <button onclick="app.cambiar(${l.id}, -1)">−</button>
                ${l.cantidad}
                <button onclick="app.cambiar(${l.id}, 1)">+</button>
                <button onclick="app.quitar(${l.id})">Quitar</button>
            </div>`).join("");

        this.carrito.innerHTML = `${lineas}
            <p>Subtotal: ${this.euros(r.subtotal)}</p>
            <p>Descuento: ${this.euros(r.descuento)}</p>
            <p class="total">Total: ${this.euros(r.total)}</p>
            <button onclick="app.vaciar()">Vaciar</button>`;
    }
}
