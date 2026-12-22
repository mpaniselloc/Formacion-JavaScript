// MODELO: los contactos y sus reglas

class Modelo {
    #siguienteId = 1;
    contactos = [];

    constructor() {
        this.anadir("Eva Ruiz", "600111222");
        this.anadir("Leo Martín", "722333444");
    }

    // Devuelve "" si todo va bien o el mensaje de error
    anadir(nombre, telefono) {
        if (!/^[\p{L} ]{3,40}$/u.test(nombre)) return "Nombre: solo letras y espacios, de 3 a 40";
        if (!/^[6789]\d{8}$/.test(telefono)) return "Teléfono: 9 cifras, empezando por 6, 7, 8 o 9";
        this.contactos.push({ id: this.#siguienteId++, nombre, telefono });
        return "";
    }

    borrar(id) {
        this.contactos = this.contactos.filter(c => c.id !== id);
    }

    filtrar(texto) {
        const t = texto.toLowerCase();
        return this.contactos.filter(c => c.nombre.toLowerCase().includes(t) || c.telefono.includes(t));
    }
}
