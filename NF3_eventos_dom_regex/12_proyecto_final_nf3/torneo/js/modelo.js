// MODELO: las parejas inscritas, sus reglas y su almacenamiento. No toca el DOM.

class Modelo {
    static CLAVE = "torneo_parejas";

    // Todas las expresiones regulares en un único sitio
    static PATRONES = {
        licencia: { regex: /^[A-Z]{2}-\d{4}$/, mensaje: "Formato: dos letras, guion y cuatro cifras (PA-1234)" },
        jugador1: { regex: /^[\p{L} ]{3,40}$/u, mensaje: "Solo letras y espacios, de 3 a 40" },
        jugador2: { regex: /^[\p{L} ]{3,40}$/u, mensaje: "Solo letras y espacios, de 3 a 40" },
        categoria: { regex: /^.+$/, mensaje: "Elige una categoría" }
    };

    #parejas;

    constructor() {
        this.#parejas = JSON.parse(localStorage.getItem(Modelo.CLAVE)) || [
            { licencia: "PA-1001", jugador1: "Eva Ruiz", jugador2: "Leo Martín", categoria: "Intermedia", visible: true },
            { licencia: "PA-1002", jugador1: "Ana Gómez", jugador2: "Toni Vidal", categoria: "Avanzada", visible: true },
            { licencia: "PA-1003", jugador1: "Sara López", jugador2: "Juan Pérez", categoria: "Iniciación", visible: true }
        ];
    }

    get total() { return this.#parejas.length; }

    // "  eva   ruiz " → "Eva Ruiz"
    capitalizar(texto) {
        return texto.trim().replace(/\s+/g, " ").replace(/(^|\s)(\p{L})/gu, (_, espacio, letra) => espacio + letra.toUpperCase());
    }

    // Devuelve un objeto con un mensaje por cada campo incorrecto ({} si todo está bien)
    validar(datos) {
        const errores = {};
        for (const campo in Modelo.PATRONES) {
            const { regex, mensaje } = Modelo.PATRONES[campo];
            if (!regex.test(datos[campo] ?? "")) errores[campo] = mensaje;
        }
        if (!errores.licencia && this.#buscar(datos.licencia)) errores.licencia = "Esa licencia ya está inscrita";
        return errores;
    }

    inscribir(datos) {
        const pareja = {
            licencia: datos.licencia.toUpperCase(),
            jugador1: this.capitalizar(datos.jugador1),
            jugador2: this.capitalizar(datos.jugador2),
            categoria: datos.categoria,
            visible: true
        };
        const errores = this.validar(pareja);
        if (Object.keys(errores).length === 0) {
            this.#parejas.push(pareja);
            this.#guardar();
        }
        return errores;
    }

    #buscar(licencia) {
        return this.#parejas.find(p => p.licencia === licencia);
    }

    eliminar(licencia) {
        this.#parejas = this.#parejas.filter(p => p.licencia !== licencia);
        this.#guardar();
    }

    ocultar(licencia) { this.#cambiarVisible(licencia, false); }

    // Devuelve true si la licencia existe
    mostrar(licencia) {
        if (!this.#buscar(licencia)) return false;
        this.#cambiarVisible(licencia, true);
        return true;
    }

    mostrarTodas() { this.#parejas.forEach(p => p.visible = true); this.#guardar(); }
    ocultarTodas() { this.#parejas.forEach(p => p.visible = false); this.#guardar(); }

    #cambiarVisible(licencia, valor) {
        const pareja = this.#buscar(licencia);
        if (pareja) pareja.visible = valor;
        this.#guardar();
    }

    // Las visibles, y de una categoría si se indica
    listar(categoria = "") {
        return this.#parejas.filter(p => p.visible && (categoria === "" || p.categoria === categoria));
    }

    #guardar() {
        localStorage.setItem(Modelo.CLAVE, JSON.stringify(this.#parejas));
    }
}
