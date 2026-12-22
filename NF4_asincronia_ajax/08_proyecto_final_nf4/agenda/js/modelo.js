// MODELO: datos del servidor y lo que el usuario cambia (en localStorage).

class Modelo {
    static CLAVE = "agenda_apuntadas";
    static DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

    actividades = [];
    monitores = new Map();                          // id → nombre
    #apuntadas = new Set(JSON.parse(localStorage.getItem(Modelo.CLAVE)) || []);

    async #pedirJSON(url) {
        const r = await fetch(url);
        if (!r.ok) throw new Error(`No se pudo cargar ${url} (${r.status})`);
        return r.json();
    }

    // Los dos archivos a la vez
    async cargar() {
        const [actividades, monitores] = await Promise.all([
            this.#pedirJSON("datos/actividades.json"),
            this.#pedirJSON("datos/monitores.json")
        ]);
        this.actividades = actividades;
        this.monitores = new Map(monitores.map(m => [m.id, m.nombre]));
    }

    monitor(actividad) {
        return this.monitores.get(actividad.monitor) ?? "Sin monitor";
    }

    estaApuntado(id) {
        return this.#apuntadas.has(id);
    }

    libres(actividad) {
        return actividad.plazas - actividad.ocupadas - (this.estaApuntado(actividad.id) ? 1 : 0);
    }

    filtrar(dia, texto) {
        const t = texto.toLowerCase();
        return this.actividades.filter(a =>
            (dia === "" || a.dia === dia) &&
            (a.nombre.toLowerCase().includes(t) || this.monitor(a).toLowerCase().includes(t)));
    }

    // Envía la inscripción; solo si va bien se apunta
    async apuntar(id) {
        const actividad = this.actividades.find(a => a.id === id);
        if (this.libres(actividad) <= 0) throw new Error("No quedan plazas");
        const r = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title: actividad.nombre, body: "inscripción", userId: 1 })
        });
        if (!r.ok) throw new Error("No se pudo enviar la inscripción (" + r.status + ")");
        this.#apuntadas.add(id);
        this.#guardar();
    }

    desapuntar(id) {
        this.#apuntadas.delete(id);
        this.#guardar();
    }

    mias() {
        return this.actividades.filter(a => this.estaApuntado(a.id));
    }

    // Fecha de la próxima vez que se hace una actividad, a partir de ahora
    #siguienteFecha(actividad, ahora) {
        const [h, m] = actividad.hora.split(":").map(Number);
        const fecha = new Date(ahora);
        fecha.setHours(h, m, 0, 0);
        let dias = (Modelo.DIAS.indexOf(actividad.dia) - ahora.getDay() + 7) % 7;
        if (dias === 0 && fecha <= ahora) dias = 7;     // hoy, pero ya ha pasado: la semana que viene
        fecha.setDate(fecha.getDate() + dias);
        return fecha;
    }

    // { actividad, fecha } de la apuntada más cercana, o null
    proxima(ahora = new Date()) {
        return this.mias()
            .map(a => ({ actividad: a, fecha: this.#siguienteFecha(a, ahora) }))
            .sort((x, y) => x.fecha - y.fecha)[0] ?? null;
    }

    async tiempo() {
        const datos = await this.#pedirJSON("https://api.open-meteo.com/v1/forecast?latitude=41.39&longitude=2.17&current=temperature_2m");
        return datos.current.temperature_2m;
    }

    #guardar() {
        localStorage.setItem(Modelo.CLAVE, JSON.stringify([...this.#apuntadas]));
    }
}
