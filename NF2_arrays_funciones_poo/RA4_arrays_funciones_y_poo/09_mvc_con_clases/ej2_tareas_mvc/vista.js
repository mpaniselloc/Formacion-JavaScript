// VISTA: lee el texto y dibuja la lista.
class VistaTareas {
    constructor() {
        this.entrada = document.getElementById("texto");
        this.resumen = document.getElementById("resumen");
        this.lista = document.getElementById("lista");
    }

    leerTexto() { return this.entrada.value; }

    vaciarTexto() { this.entrada.value = ""; }

    mostrar(tareas, pendientes) {
        this.resumen.innerHTML = `${pendientes} pendientes de ${tareas.length}`;
        this.lista.innerHTML = tareas
            .map(t => `<li>
                <span style="text-decoration: ${t.hecha ? "line-through" : "none"}">${this.escapar(t.texto)}</span>
                <button onclick="app.alternar(${t.id})">${t.hecha ? "Deshacer" : "Hecha"}</button>
                <button onclick="app.borrar(${t.id})">Borrar</button>
            </li>`)
            .join("");
    }

    mostrarError(texto) { this.resumen.textContent = texto; }

    // El texto lo escribe el usuario: se neutraliza < y & para que no se interprete como HTML
    escapar(texto) { return texto.replaceAll("&", "&amp;").replaceAll("<", "&lt;"); }
}
