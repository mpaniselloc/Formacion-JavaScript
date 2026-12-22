// MODELO: los préstamos, sus reglas y localStorage. Sin DOM.

class Modelo {
    static CLAVE = "biblioteca_prestamos";
    static REGLAS = {
        codigo: [/^LIB-\d{4}$/, "Formato: LIB, guion y cuatro cifras"],
        titulo: [/^.{2,60}$/, "De 2 a 60 caracteres"],
        socio: [/^[\p{L} ]{3,40}$/u, "Solo letras y espacios, de 3 a 40"]
    };

    prestamos = JSON.parse(localStorage.getItem(Modelo.CLAVE)) || [];

    // Devuelve un objeto con los errores ({} si todo va bien)
    prestar(datos) {
        const errores = {};
        for (const campo in Modelo.REGLAS) {
            const [regex, mensaje] = Modelo.REGLAS[campo];
            if (!regex.test(datos[campo])) errores[campo] = mensaje;
        }
        if (!errores.codigo && this.prestamos.some(p => p.codigo === datos.codigo)) errores.codigo = "Ese código ya está prestado";
        if (Object.keys(errores).length === 0) {
            this.prestamos.push({ ...datos, visible: true });
            this.#guardar();
        }
        return errores;
    }

    devolver(codigo) {
        this.prestamos = this.prestamos.filter(p => p.codigo !== codigo);
        this.#guardar();
    }

    ocultar(codigo) {
        this.prestamos.find(p => p.codigo === codigo).visible = false;
        this.#guardar();
    }

    todos(visible) {
        this.prestamos.forEach(p => p.visible = visible);
        this.#guardar();
    }

    visibles() {
        return this.prestamos.filter(p => p.visible);
    }

    #guardar() {
        localStorage.setItem(Modelo.CLAVE, JSON.stringify(this.prestamos));
    }
}
