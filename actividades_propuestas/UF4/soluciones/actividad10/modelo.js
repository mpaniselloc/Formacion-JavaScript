// MODELO: pide las fotos y guarda los favoritos.

class Modelo {
    static CLAVE = "galeria_favoritas";
    fotos = [];
    favoritas = new Set(JSON.parse(localStorage.getItem(Modelo.CLAVE)) || []);

    async cargar() {
        const r = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=12");
        if (!r.ok) throw new Error("No se pudieron cargar las fotos (" + r.status + ")");
        this.fotos = await r.json();
    }

    alternar(id) {
        this.favoritas.has(id) ? this.favoritas.delete(id) : this.favoritas.add(id);
        localStorage.setItem(Modelo.CLAVE, JSON.stringify([...this.favoritas]));
    }

    listar(soloFavoritas) {
        return this.fotos.filter(f => !soloFavoritas || this.favoritas.has(f.id));
    }
}
